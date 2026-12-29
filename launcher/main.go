// Broto.exe (portable, arquivo unico e leve)
// O payload (app Electron) vai embutido como tar.zst (Zstd -19).
// Na primeira abertura prepara o app em %LOCALAPPDATA%\Broto\app (silencioso, ~2s).
// Nas proximas, abre direto. Se algo falhar, mostra um aviso na tela (nunca morre em silencio).
package main

import (
	"archive/tar"
	"bytes"
	_ "embed"
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"github.com/klauspost/compress/zstd"
)

//go:embed payload.tar.zst
var payload []byte

const version = "1.7.0"

func cacheDir() string {
	if v := strings.TrimSpace(os.Getenv("LOCALAPPDATA")); v != "" {
		return filepath.Join(v, "Broto", "app")
	}
	if v, err := os.UserCacheDir(); err == nil && v != "" {
		return filepath.Join(v, "Broto", "app")
	}
	return filepath.Join(os.TempDir(), "Broto", "app")
}

func ready(dir string) bool {
	b, err := os.ReadFile(filepath.Join(dir, ".version"))
	if err != nil || strings.TrimSpace(string(b)) != version {
		return false
	}
	_, err = os.Stat(filepath.Join(dir, "Broto.exe"))
	return err == nil
}

func extract(dir string) error {
	stage := fmt.Sprintf("%s.tmp-%d", dir, os.Getpid())
	_ = os.RemoveAll(stage)
	if err := os.MkdirAll(stage, 0o755); err != nil {
		return err
	}
	dec, err := zstd.NewReader(bytes.NewReader(payload))
	if err != nil {
		return err
	}
	defer dec.Close()
	tr := tar.NewReader(dec)
	for {
		hdr, err := tr.Next()
		if err == io.EOF {
			break
		}
		if err != nil {
			return err
		}
		target := filepath.Join(stage, hdr.Name)
		if !strings.HasPrefix(target, stage) {
			continue
		}
		if hdr.Typeflag == tar.TypeDir {
			if err := os.MkdirAll(target, 0o755); err != nil {
				return err
			}
			continue
		}
		if hdr.Typeflag != tar.TypeReg && hdr.Typeflag != tar.TypeRegA {
			continue
		}
		if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
			return err
		}
		out, err := os.Create(target)
		if err != nil {
			return err
		}
		_, err = io.Copy(out, tr)
		out.Close()
		if err != nil {
			return err
		}
	}
	defer os.RemoveAll(stage)
	if err := os.WriteFile(filepath.Join(stage, ".version"), []byte(version), 0o644); err != nil {
		return err
	}
	if err := os.Rename(stage, dir); err != nil {
		_ = os.RemoveAll(dir)
		if err2 := os.Rename(stage, dir); err2 != nil {
			return err2
		}
	}
	return nil
}

func main() {
	dir := cacheDir()
	if !ready(dir) {
		if err := extract(dir); err != nil {
			_ = os.WriteFile(filepath.Join(os.TempDir(), "broto-launch.log"), []byte(err.Error()), 0o644)
			showError("O Broto nao conseguiu preparar os arquivos do aplicativo.\n\n" +
				"Detalhe do erro:\n" + err.Error() +
				"\n\nTente abrir de novo. Se continuar, apague a pasta Broto dentro de %LOCALAPPDATA% e abra novamente.")
			return
		}
	}
	cmd := exec.Command(filepath.Join(dir, "Broto.exe"))
	cmd.Dir = dir
	started := time.Now()
	if err := cmd.Start(); err != nil {
		showError("O Broto nao conseguiu abrir.\n\nDetalhe:\n" + err.Error() +
			"\n\nApague a pasta Broto dentro de %LOCALAPPDATA% (ou %TEMP%) e abra de novo.")
		return
	}
	if err := cmd.Wait(); err != nil && time.Since(started) < 15*time.Second {
		code := ""
		var ee *exec.ExitError
		if errors.As(err, &ee) {
			code = fmt.Sprintf("\nCodigo de saida: %d", ee.ExitCode())
		}
		showError("O Broto fechou logo ao abrir." + code +
			"\n\nTente apagar a pasta Broto dentro de %LOCALAPPDATA% e abrir de novo. Se o problema continuar, baixe o Broto.exe novamente da Release mais recente no GitHub.")
	}
}
