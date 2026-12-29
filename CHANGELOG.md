# 📋 Changelog — Broto

Todas as atualizações da loja **Broto** (jogos & apps open source), da mais recente para a mais antiga.

---

## v1.9.0 — Big Picture, cartinhas, perfil & status · 29 dez 2026
- **Modo Big Picture:** tela cheia estilo TV/console com grade grande de jogos (sua biblioteca primeiro), navegação completa por setas do teclado, Enter para jogar/abrir e Esc para sair.
- **Cartinhas colecionáveis:** ao jogar, cartinhas caem (comuns, incomuns e raras — rara vem com aviso especial). Junte 9 de um jogo para completar o **distintivo** dele.
- **Perfil:** clique no avatar no topo para ver nível, conquistas, tempo de jogo, favoritos, capturas, progresso dos distintivos e inventário de cartinhas por raridade.
- **Capturas do jogador:** durante uma sessão, o botão "Capturar momento" salva uma imagem na galeria do jogo (marcada como SUA CAPTURA).
- **Status online:** clique no seu status na barra lateral para alternar Online/Ocupado/Ausente/**Offline** — offline pausa a fila de downloads, igual à Steam.
- **Busca com sugestões automáticas** (capa, nome e downloads) ao digitar, ignorando acentos.
- **Tags clicáveis e "Jogos parecidos"** na página de cada jogo.
- Correção: texto do banner de destaques agora é por jogo (o 4º slide mostrava texto errado).

## v1.8.2 — Os gigantes chegaram (capas reais) · 29 dez 2026
- **14 jogos gigantes famosos** entraram no catálogo com imagem real, nome e descrição em português: Minecraft, Roblox, Free Fire, GTA V, Fortnite, RuneScape, Tibia, Among Us, League of Legends, PUBG: Battlegrounds, Pokémon GO, Candy Crush Saga, Valorant e Genshin Impact — downloads de milhões a bilhões, tamanhos reais e avaliações da comunidade como qualquer outro título da loja. Por enquanto é vitrine: capas e fichas para deixar a Broto com cara de loja gigante.
- **Minecraft no carrossel de destaques** da tela inicial.
- Contador de downloads agora mostra **B** (bilhões) para os gigantes.

## v1.8.1 — Correção: erro "Access is denied" ao abrir · 29 dez 2026
- **Launcher robusto na atualização:** ao trocar os arquivos da versão anterior, o Broto agora tenta a troca com repetidas tentativas (aguarda liberações de antivírus/appcompat anterior) e, se a pasta antiga continuar travada, **abre direto da cópia temporária já extraída** — nada de janela de erro nesse caminho. Pastas temporárias/antigas esquecidas são limpas nas próximas aberturas.

## v1.8.0 — Funções estilo Steam & barra ponta a ponta · 29 dez 2026
- **Barra superior de ponta a ponta:** a barra de busca/fechar agora preenche a largura inteira da janela (sem margens laterais) e a busca ocupa todo o espaço disponível.
- **Fila de downloads:** vários downloads entram na fila e baixam um por vez, com velocidade (MB/s), tempo restante, posição na fila, pausar/continuar e cancelar — igual ao gerenciador da Steam.
- **JOGAR de verdade:** botão verde grande na página do jogo abre a sessão, acumula tempo de jogo, registra a última vez jogada e mostra o resumo (tempo total, última sessão, conquistas). Status "jogando X" no seu perfil.
- **Conquistas:** 6 por jogo (Primeiro Passo, De Olho, Explorador Verde, Dedicado, Veterano, Perfeccionista) com toast e notificação ao desbloquear.
- **Avaliações da comunidade:** resenhas de outros jogadores, publicar a sua (salva no aparelho) e votar em "Útil".
- **Continuar Jogando** na tela inicial (recentes com progresso de conquistas) e **Atividade dos amigos** com o que a comunidade está jogando/conquistando.
- **Biblioteca organizada:** coleções (Todos, Favoritos, Instalados, Recentes, Já joguei), ordenação (recentes, A–Z, tempo de jogo, avaliação, tamanho), espaço ocupado total com barra de disco e tempo jogado em cada card.
- **Notificações:** sino com contador no topo — downloads concluídos, conquistas, sessões e avisos do app.

## v1.7.1 — Correções da página do jogo · 29 dez 2026
- **Capturas corrigidas:** a primeira imagem da página do jogo (e do modal) aparecia quebrada — agora usa a URL real da capa.
- **Lista de recursos limpa:** marcador quadrado verde alinhado em cada item, sem fragmento solto na borda.
- **Topo organizado:** título do jogo só na aba (sem duplicar no miolo da barra) e aba alinhada ao conteúdo.

## v1.7.0 — Abas de jogo, barra que segue você & brotinho nascendo · 29 dez 2026
- **Barra superior grudada:** a barra de busca agora acompanha a rolagem (com sombra suave ao rolar), no estilo da navegação fixa da Steam.
- **Jogos em abas novas estilo navegador:** abrir um jogo cria uma aba no topo (dá pra abrir vários, trocar entre eles, fechar com o × e voltar com o botão Voltar). A página do jogo tem hero, preço GRÁTIS com selo −100%, requisitos e capturas clicáveis com zoom (lightbox).
- **Abertura nova:** fundo transparente só com o brotinho nascendo — a terra se forma, o caule cresce, as folhas se abrem com física elástica, as veinhas se desenham e partículas sobem, junto da barra de carregamento com brilho.
- **Reflexos e animações:** varredura de brilho nos cards e botões ao passar o mouse, zoom lento no banner do jogo, abas e página entrando com movimento.

## v1.6.0 — Visual Steam de verdade · 29 dez 2026
- O tema **Original** foi refeito para ficar o mais parecido possível com a Steam: fundo escuro azul-petróleo em gradiente (`#171a21`/`#1b2838`), textos em `#c7d5e0`, busca escura estilo Steam, aba selecionada em azul (`#66c0f4`) e botões verdes no estilo dos botões de download da Steam.
- Hero em formato de carrossel de destaque, cápsulas de jogo com selo verde de desconto (`-100%`-style), coração de wishlist no canto da cápsula e títulos de seção em caixa-alta com filete azul.
- Os temas **Todo Branco** e **Noite** continuam disponíveis pelos ícones na barra superior.

## v1.5.2 — Correção: app não abria · 29 dez 2026
- **Correção crítica:** a v1.5.1 removeu o `ffmpeg.dll` do pacote, mas o Chromium/Electron carrega esse DLL já na inicialização — sem ele o app nem abria. Restaurado o `ffmpeg.dll` e, por segurança, também os demais arquivos de runtime (SwiftShader/Vulkan).
- O launcher portátil agora **mostra um aviso na tela** se a extração ou a abertura falhar, em vez de fechar em silêncio.

## v1.5.1 — Abre rápido & leve · 28 dez 2026
Otimização de desempenho para PCs fracos, sem remover nenhuma função:
- Splash de carregamento cortada pela metade (~0,9s)
- **Renderização sob demanda:** as páginas (Jogos, Apps, Mods, Atualizações, Publicar) só são montadas na primeira vez que são abertas, e o resto da tela inicial só monta quando você rola até lá (IntersectionObserver)
- Imagens dos cards com `decoding="async"` (não travam a CPU ao carregar)
- `content-visibility` nas grades e na timeline: seções fora da tela custam zero processamento
- Spellcheck desligado no Electron e limpeza de código duplicado
- Removido `ffmpeg.dll` do pacote (o app não usa vídeo/áudio)

## v1.5.0 — Temas Branco, Original e Noite · 28 dez 2026
- **Três temas completos:** Todo Branco (a loja inteira branca, incluindo a sidebar), Original (verde + branco, o padrão) e Noite (modo escuro completo)
- Troca rápida pelos ícones na barra superior (broto = Original, sol = Branco, lua = Noite) ou nas Configurações; a escolha fica salva
- **Mais configurações:** densidade da grade (Confortável/Compacta), banner contínuo, tela de carregamento, notificações, confirmação ao remover da biblioteca, pasta de downloads editável e “Restaurar padrões”

## v1.4.2 — Mais leve · 28 dez 2026
- Pacote do `.exe` comprimido com **Zstd nível 19** (tar.zst embutido no launcher Go) no lugar do zip: 104 MB → 77 MB
- Imagens das capas otimizadas de PNG (~6,5 MB) para JPG na mesma resolução (~0,6 MB)
- Removidos arquivos não usados pelo app (SwiftShader/Vulkan e idiomas extras do Chromium)

## v1.4.1 — Correção da barra superior · 28 dez 2026
- A barra de busca **não fica mais travada (sticky)** por cima do banner ao rolar a página — ela rola junto com o conteúdo
- Removida a faixa separada da barra de título: minimizar/maximizar/fechar agora ficam **dentro da própria barra de busca**, que também serve como área de arrastar a janela (estilo Steam)

## v1.4.0 — Capa nova & barra própria · 28 dez 2026
- **Capa oficial do Broto:** brotinho enviado pelo autor, recortado com fundo transparente (flood-fill a partir das bordas) e aplicado na splash, sidebar, ícone do app e no `.exe`
- Janela sem moldura do Windows com barra de título própria transparente e arrastável, botões minimizar/maximizar/fechar estilo Steam (depois integrada à barra de busca na v1.4.1)

## v1.3.0 — Quadrada & limpa · 28 dez 2026
- Design refeito: **zero cantos arredondados** em tudo (quadrados perfeitos)
- **Zero emojis:** conjunto de ícones SVG originais desenhados para o app (casa, controle, quebra-cabeça, download, busca, coração, trem, carro, mira etc.)
- Visual plano e minimalista inspirado na Steam: sidebar sólida, botões retos em caixa-alta, sem sombras suaves

## v1.2.0 — Downloads estilo Steam · 28 dez 2026
- Tela de carregamento (splash) animada com o brotinho
- Gerenciador de downloads estilo Steam (velocidade, pausar, cancelar, concluir → Biblioteca)
- Aba de Mods com instalação em 1 clique, Biblioteca com itens instalados e favoritos
- Busca instantânea em todo o catálogo (tecla `/`)

## v1.1.0 — Biblioteca & favoritos · 28 dez 2026
- Biblioteca dos jogos/apps baixados, com Jogar/Abrir e remover
- Favoritos (coração) e ordenação do catálogo

## v1.0.0 — Primeira versão · 28 dez 2026
- Loja open source estilo itch.io, verde & branco, com abas Descobrir, Jogos, Apps, Mods, Biblioteca, Atualizações e Publicar projeto
- Catálogo inicial: Mindustry, OpenMW, OpenTTD, OpenRSC (estilo RuneScape clássico), Godot, Blender e outros projetos reais de código aberto, com botão para o código-fonte
