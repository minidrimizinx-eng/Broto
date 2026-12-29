# 🌱 Broto — Loja Open Source de Jogos & Apps

**[⬇ Baixar o Broto.exe (Release mais recente)](https://github.com/minidrimizinx-eng/Broto/releases)**

Loja estilo itch.io + Steam, verde & branco, quadrada e minimalista, para **jogos e apps 100% open source**: baixe, jogue, edite o código-fonte e crie mods. Sem DRM, grátis para sempre.

> **Versão atual: v1.9.0** — veja o [CHANGELOG.md](CHANGELOG.md) com todas as atualizações e updates.

## 🎨 Temas
- **Original (estilo Steam)** — visual escuro da Steam: fundo azul-petróleo, busca escura, cápsulas com selo verde de desconto e botões verdes
- **Todo Branco** — a loja inteira branca, inclusive a sidebar
- **Noite** — modo escuro completo

Troque pelos ícones na barra superior (broto / sol / lua) ou nas Configurações. A escolha fica salva no PC.

## ✨ Funcionalidades
- **Abas:** Descobrir, Jogos, Apps & Ferramentas, Mods, Biblioteca, Atualizações e Publicar projeto
- **Catálogo real open source:** Mindustry, OpenMW, OpenTTD, OpenRSC (MMORPG estilo RuneScape clássico), SuperTuxKart, 0 A.D., Endless Sky, Cataclysm DDA, Godot Engine, Blender, Krita, OBS, GIMP e mais — jogos grandes e pequenos, com botão para baixar **e** para o código-fonte
- **Downloads estilo Steam:** gerenciador com velocidade, pausar/cancelar; ao concluir, o jogo entra na Biblioteca
- **Mods da comunidade** com instalação em 1 clique
- **Publicar projeto:** envie seu próprio jogo open source para a loja (com capa escolhida entre as artes do projeto)
- Busca instantânea (tecla `/`), categorias, favoritos, ordenação
- Otimizado para PCs fracos: splash curta, páginas montadas sob demanda, imagens com decode assíncrono, grade compacta opcional nas configurações
- Barra de título própria estilo Steam integrada à barra de busca: arraste a janela por ela, minimizar/maximizar/fechar no canto

## 📥 Como usar no PC (arquivo único)
1. Baixe `Broto.exe` na **[página de Releases](https://github.com/minidrimizinx-eng/Broto/releases)** (77 MB).
2. Dê **2 cliques** — nenhuma extração manual, nenhum arquivo solto na pasta.
3. Na **primeira abertura** ele se prepara em silêncio em `%LOCALAPPDATA%\Broto\app` (~2s); nas próximas abre direto.
4. Para atualizar, troque o `Broto.exe` por uma versão nova: ele compara a versão guardada e se atualiza sozinho.

Se o Windows mostrar o aviso azul do SmartScreen (app sem assinatura digital), clique em **“Mais informações → Executar mesmo assim”**.

## 🛠️ Desenvolvimento

### Pré-visualização web / Electron
```bash
npm install
npm start          # abre a loja no Electron (janela própria, sem moldura do Windows)
```

### Gerar o app Windows
```bash
npm run build:win  # electron-builder (no Windows; no Linux precisa de Wine)
```

O `.exe` distribuído usa um **launcher portátil em Go** (`launcher/main.go`) que embute o app compactado em `tar.zst` (Zstd -19) e só extrai para `%LOCALAPPDATA%\Broto\app` quando a versão muda — por isso é um arquivo único que abre direto.

Build manual do launcher (resumo):
```bash
# 1) gerar o payload
npx electron-builder --win portable --x64   # gera dist/win-unpacked (no Linux, sem Wine, use o que for gerado antes da etapa de assinatura)
# 2) podar o desnecessário (locales extras, LICENSES.chromium.html, vk_swiftshader*, vulkan-1.dll, ffmpeg.dll)
# 3) compactar
tar -cf - -C dist/win-unpacked . | zstd -19 -o launcher/payload.tar.zst
# 4) compilar o launcher (Windows, GUI, sem console)
cd launcher && GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -ldflags "-s -w -H=windowsgui" -o ../Broto.exe .
```

## 🗂️ Estrutura
```
index.html          # loja (páginas, splash, barra da janela, configurações)
css/style.css       # design quadrado + temas (Original, Todo Branco, Noite)
js/app.js           # catálogo, downloads, biblioteca, temas e configurações
main.js / preload.js# janela Electron sem moldura + controles próprios
images/             # capas (JPG otimizadas) + brotinho recortado (sprout.png)
icon.png/.ico/.svg  # ícone do app (brotinho enviado pelo autor)
launcher/main.go    # launcher portátil Go (arquivo único do .exe)
CHANGELOG.md        # todas as atualizações e updates
```

## 📋 Últimas atualizações
- **v1.9.0** — Big Picture em tela cheia, cartinhas colecionáveis + perfil com distintivos, capturas durante a sessão, status online/offline, sugestões na busca e tags/jogos parecidos
- **v1.8.2** — 14 jogos gigantes famosos com capas reais (Minecraft, Roblox, Free Fire, GTA V, RuneScape, Tibia…) e contador em bilhões
- **v1.8.1** — Correção do erro 'Access is denied' ao abrir/atualizar (launcher abre da cópia temporária se a pasta anterior estiver travada)
- **v1.8.0** — Funções estilo Steam: fila de downloads, JOGAR com tempo de jogo, conquistas, avaliações da comunidade, Continuar Jogando, atividade dos amigos, coleções da biblioteca, notificações e barra superior de ponta a ponta
- **v1.7.1** — Correções: capturas da página do jogo, lista de recursos e topo sem duplicação
- **v1.7.0** — Barra superior que acompanha a rolagem, jogos em abas estilo navegador, brotinho nascendo na abertura e reflexos/animações
- **v1.6.0** — Visual Steam de verdade no tema Original (fundo escuro, cápsulas com desconto, botões verdes)
- **v1.5.2** — Correção crítica: app não abria por falta do `ffmpeg.dll` (restaurado) + aviso visível se falhar
- **v1.5.1** — Abre mais rápido e leve: splash menor, render sob demanda, decode assíncrono de imagens
- **v1.5.0** — Temas Todo Branco / Original / Noite + configurações expandidas (densidade, confirmação ao remover, pasta, restaurar padrões)
- **v1.4.2** — Pacote menor com Zstd -19 e imagens otimizadas (104 MB → 77 MB)
- **v1.4.1** — Barra de busca sem ficar travada sobre o banner; botões da janela integrados a ela
- **v1.4.0** — Capa oficial do brotinho recortado + barra de título própria estilo Steam
- **v1.3.0** — Design quadrado, zero emojis, ícones SVG originais estilo Steam

Histórico completo no **[CHANGELOG.md](CHANGELOG.md)**.

Licença do projeto: MIT (código da loja). Os jogos e apps do catálogo seguem suas próprias licenças open source (GPL, MIT, CC etc.), indicadas em cada card.
