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

const version = "1.8.2"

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

// tryRename renomeia com tentativas: no Windows, arquivos podem estar
// momentaneamente travados por antivirus ou por uma instancia anterior.
func tryRename(src, dst string) error {
	var err error
	for i := 0; i < 10; i++ {
		if err = os.Rename(src, dst); err == nil {
			return nil
		}
		time.Sleep(500 * time.Millisecond)
	}
	return err
}

// extract extrai o payload e devolve a pasta de onde o app deve abrir.
// Normalmente troca a pasta antiga pela nova; se a antiga estiver travada
// (app anterior rodando, antivirus), abre direto da pasta temporaria —
// os arquivos la estao completos, entao o Broto abre de qualquer jeito.
func extract(dir string) (string, error) {
	parent := filepath.Dir(dir)
	// limpa restos de preparacoes anteriores (best effort)
	if entries, err := os.ReadDir(parent); err == nil {
		for _, e := range entries {
			name := e.Name()
			if strings.HasPrefix(name, "app.tmp-") || strings.HasPrefix(name, "app.old-") {
				_ = os.RemoveAll(filepath.Join(parent, name))
			}
		}
	}
	stage := fmt.Sprintf("%s.tmp-%d", dir, os.Getpid())
	_ = os.RemoveAll(stage)
	if err := os.MkdirAll(stage, 0o755); err != nil {
		return "", err
	}
	ok := false
	defer func() {
		if !ok {
			_ = os.RemoveAll(stage)
		}
	}()
	dec, err := zstd.NewReader(bytes.NewReader(payload))
	if err != nil {
		return "", err
	}
	defer dec.Close()
	tr := tar.NewReader(dec)
	for {
		hdr, err := tr.Next()
		if err == io.EOF {
			break
		}
		if err != nil {
			return "", err
		}
		target := filepath.Join(stage, hdr.Name)
		if !strings.HasPrefix(target, stage) {
			continue
		}
		if hdr.Typeflag == tar.TypeDir {
			if err := os.MkdirAll(target, 0o755); err != nil {
				return "", err
			}
			continue
		}
		if hdr.Typeflag != tar.TypeReg && hdr.Typeflag != tar.TypeRegA {
			continue
		}
		if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
			return "", err
		}
		out, err := os.Create(target)
		if err != nil {
			return "", err
		}
		_, err = io.Copy(out, tr)
		out.Close()
		if err != nil {
			return "", err
		}
	}
	if err := os.WriteFile(filepath.Join(stage, ".version"), []byte(version), 0o644); err != nil {
		return "", err
	}
	// troca a pasta antiga pela nova, se possivel
	if _, err := os.Stat(dir); err == nil {
		old := fmt.Sprintf("%s.old-%d", dir, os.Getpid())
		if err := tryRename(dir, old); err == nil {
			if err := tryRename(stage, dir); err == nil {
				ok = true
				_ = os.RemoveAll(old)
				return dir, nil
			}
			// nao conseguiu instalar a nova: restaura a antiga, se der
			_ = tryRename(old, dir)
			ok = true // nao apaga a temporaria: vamos abrir dela
			return stage, nil
		}
		// pasta antiga travada (app rodando/antivirus): abre da temporaria
		ok = true
		return stage, nil
	}
	if err := tryRename(stage, dir); err == nil {
		ok = true
		return dir, nil
	}
	// sem pasta antiga e mesmo assim nao renomeou: abre da temporaria
	ok = true
	return stage, nil
}

func main() {
	dir := cacheDir()
	launchDir := dir
	if !ready(dir) {
		d, err := extract(dir)
		if err != nil {
			_ = os.WriteFile(filepath.Join(os.TempDir(), "broto-launch.log"), []byte(err.Error()), 0o644)
			showError("O Broto nao conseguiu preparar os arquivos do aplicativo.\n\n" +
				"Detalhe do erro:\n" + err.Error() +
				"\n\nTente abrir de novo. Se continuar, apague a pasta Broto dentro de %LOCALAPPDATA% e abra novamente.")
			return
		}
		launchDir = d
	}
	cmd := exec.Command(filepath.Join(launchDir, "Broto.exe"))
	cmd.Dir = launchDir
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
