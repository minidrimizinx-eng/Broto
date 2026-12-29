/* ================= BROTO — Loja Open Source ================= */
const IMG = {
  gears:"images/gears.jpg", cubes:"images/cubes.jpg", pillars:"images/pillars.jpg",
  frost:"images/frost.jpg", train:"images/train.jpg", terrain:"images/terrain.jpg",
  minecraft:"images/minecraft.jpg", roblox:"images/roblox.jpg", freefire:"images/freefire.jpg",
  gtav:"images/gtav.jpg", fortnite:"images/fortnite.jpg", runescape:"images/runescape.jpg",
  tibia:"images/tibia.jpg", amongus:"images/amongus.jpg", lol:"images/lol.jpg",
  pubg:"images/pubg.jpg", pokemongo:"images/pokemongo.jpg", candycrush:"images/candycrush.jpg",
  valorant:"images/valorant.jpg", genshin:"images/genshin.jpg"
};
const IMG_LIST = Object.values(IMG);

let CATALOG = [
 // ---------- JOGOS GRANDES ----------
 {id:"mindustry",title:"Mindustry",type:"game",cat:"Estratégia",img:"cubes",pos:"50% 40%",size:118,license:"GPL-3.0",rating:4.9,downloads:2400000,lang:"Java",repo:"https://github.com/Anuken/Mindustry",
  desc:"Automatize sua fábrica, construa redes gigantes de produção, defenda sua base com torres e conquiste planetas inteiros em esquadrões.",
  features:["Código-fonte completo — crie seus próprios blocos, unidades e planetas","Multijogador com servidores dedicados gratuitos","Funciona em PC fraco: é leve e roda até em celular","Mods com 1 clique direto pela comunidade"]},
 {id:"openmw",title:"OpenMW",type:"game",cat:"RPG & MMORPG",img:"pillars",pos:"50% 35%",size:860,license:"GPL-3.0",rating:4.8,downloads:1800000,lang:"C++",repo:"https://github.com/OpenMW/openmw",
  desc:"Engine open source que recria Morrowind da Bethesda com gráficos modernos, suporte a mods e sem precisar do launcher original.",
  features:["Jogue Morrowind com engine moderna e código aberto","Suporte a milhares de mods da comunidade","Edite quests, diálogos e o mundo inteiro","Linux, Windows e macOS"]},
 {id:"openttd",title:"OpenTTD",type:"game",cat:"Simulação",img:"train",pos:"50% 45%",size:52,license:"GPL-2.0",rating:4.9,downloads:3100000,lang:"C++",repo:"https://github.com/OpenTTD/OpenTTD",
  desc:"O clássico Transport Tycoon recriado e expandido: trens, navios, aviões e ônibus ligando cidades inteiras em impérios de logística.",
  features:["Multijogador online com centenas de jogadores","Milhares de mods gráficos (GRFs) gratuitos","Código aberto: compile e crie seus próprios veículos","Só 52 MB — um dos maiores jogos pequenos da loja"]},
 {id:"supertuxkart",title:"SuperTuxKart",type:"game",cat:"Corrida",img:"gears",pos:"60% 40%",size:640,license:"GPL-3.0",rating:4.7,downloads:2700000,lang:"C++",repo:"https://github.com/supertuxkart/stk-code",
  desc:"Kart maluco com mascotes open source, pistas completas, power-ups e multiplayer online gratuito para toda a família.",
  features:["Multiplayer online e tela dividida local","Crie suas próprias pistas com o editor incluso","Personagens e itens 100% open source","Grátis para sempre, sem compras dentro do jogo"]},
 {id:"zeroad",title:"0 A.D.",type:"game",cat:"Estratégia",img:"terrain",pos:"45% 55%",size:1200,license:"GPL-2.0",rating:4.6,downloads:1500000,lang:"C++ / JS",repo:"https://github.com/0ad/0ad",
  desc:"RTS histórico gratuito: comande civilizações antigas como Roma, Grécia e Egito em batalhas enormes com unidades em formação.",
  features:["Jogo histórico completo e gratuito","Editor de mapas open source incluso","Multijogador e partidas contra IA","Arte e música sob licenças livres"]},
 {id:"wesnoth",title:"Battle for Wesnoth",type:"game",cat:"Estratégia",img:"frost",pos:"55% 45%",size:390,license:"GPL-2.0",rating:4.8,downloads:1400000,lang:"C++ / WML",repo:"https://github.com/wesnoth/wesnoth",
  desc:"Estratégia por turnos com elfos, orcs e magos. Campanhas enormes criadas pela comunidade há mais de 20 anos.",
  features:["Dezenas de campanhas gratuitas","Editor de campanhas: crie sua própria história","Multijogador online e por turnos","Tudo em português e código aberto"]},
 {id:"openra",title:"OpenRA",type:"game",cat:"Estratégia",img:"gears",pos:"30% 60%",size:210,license:"GPL-3.0",rating:4.7,downloads:1200000,lang:"C#",repo:"https://github.com/OpenRA/OpenRA",
  desc:"Command & Conquer recriado em código aberto, com Rede Alert e Tiberian Dawn refeitos para jogar online hoje em dia.",
  features:["Multijogador online gratuito","Replays, torneios e ranking da comunidade","Mods e mapas personalizados simples de fazer","Sem launcher, sem DRM, sem enrolação"]},
 {id:"endlesssky",title:"Endless Sky",type:"game",cat:"RPG & MMORPG",img:"terrain",pos:"65% 30%",size:540,license:"GPL-3.0",rating:4.9,downloads:980000,lang:"C++",repo:"https://github.com/endless-sky/endless-sky",
  desc:"Explore uma galáxia viva: comercie, lute, recrute tripulações e decida o destino de planetas inteiros num RPG espacial solo.",
  features:["Mundo aberto enorme criado pela comunidade","Plugins/mod kolay: naves e missões novas","Jogue no seu ritmo, 100% offline","Código aberto + arte sob CC"]},
 {id:"cdda",title:"Cataclysm: Dark Days Ahead",type:"game",cat:"RPG & MMORPG",img:"frost",pos:"35% 65%",size:690,license:"CC BY-SA",rating:4.8,downloads:760000,lang:"C++",repo:"https://github.com/CleverRaven/Cataclysm-DDA",
  desc:"O roguelike de sobrevivência mais profundo que existe: dirija, construa, fabrique e sobreviva ao apocalipse zumbi em mundo aberto.",
  features:["Mundo aberto procedural gigante","Veículos montáveis peça por peça","Centenas de mods oficiais na pasta do jogo","Atualizações constantes da comunidade"]},
 {id:"openrsc",title:"OpenRSC — RuneScape Clássico",type:"game",cat:"RPG & MMORPG",img:"pillars",pos:"65% 55%",size:45,license:"GPL-3.0",rating:4.6,downloads:890000,lang:"Java",repo:"https://github.com/OpenRSC/OpenRSC",
  desc:"Servidor e cliente open source inspirados no RuneScape Classic. Baixe, hospede seu próprio servidor e edite o jogo inteiro — do jeito que os MMORPGs antigos eram.",
  features:["Servidor completo: crie o seu mundo MMORPG","Código em Java legível para estudar e modificar","Itens, NPCs, quests e mapas editáveis","Perfeito para aprender a programar jogos online"]},
 {id:"sauerbraten",title:"Sauerbraten (Cube 2)",type:"game",cat:"FPS & Ação",img:"cubes",pos:"70% 35%",size:98,license:"ZLIB",rating:4.5,downloads:1100000,lang:"C++",repo:"https://github.com/sauerbraten/sauerbraten",
  desc:"FPS multiplayer rapidíssimo com editor de mapas em tempo real: enquanto joga, você pode construir o mapa junto com os amigos.",
  features:["Editor de mapas em tempo real, único no gênero","Multijogador online leve para qualquer PC","Código-fonte C++ para criar seus próprios FPS","Servidores gratuitos da comunidade"]},
 {id:"ddnet",title:"DDNet (Teeworlds)",type:"game",cat:"FPS & Ação",img:"gears",pos:"45% 30%",size:36,license:"GPL-2.0",rating:4.6,downloads:1300000,lang:"C++",repo:"https://github.com/ddnet/ddnet",
  desc:"Plataforma multiplayer com gancho (grappling hook): coopere, corra contra o tempo e faça speedruns malucos com amigos.",
  features:["Multijogador online com ranking global","Mapas criados pela comunidade há anos","Só 36 MB e roda em qualquer computador","Código aberto para criar seus próprios mapas"]},
 // ---------- JOGOS PEQUENOS ----------
 {id:"supertux",title:"SuperTux",type:"game",cat:"Plataforma",img:"terrain",pos:"40% 40%",size:28,license:"GPL-3.0",rating:4.5,downloads:1700000,lang:"C++",repo:"https://github.com/SuperTux/supertux",
  desc:"Plataforma 2D estilo clássico com o pinguim Tux: pule, colete moedas e explore níveis feitos pela comunidade.",
  features:["Level editor incluso para criar fases","Níveis novos toda semana na comunidade","Estilo retrô, leve e viciante","100% código aberto"]},
 {id:"opensurge",title:"Open Surge",type:"game",cat:"Plataforma",img:"cubes",pos:"40% 65%",size:16,license:"MIT",rating:4.3,downloads:540000,lang:"C / Lua",repo:"https://github.com/alemart/opensurge",
  desc:"Engine de plataforma 2D inspirada nos clássicos 16-bit, para você criar seus próprios jogos de corrida e pulo com scripts.",
  features:["Engine completa e leve para fazer jogos 2D","Scripts em Lua para personalizar tudo","Exemplos prontos para começar em minutos","Licença MIT: use até em projeto comercial"]},
 {id:"game2048",title:"2048",type:"game",cat:"Puzzle",img:"frost",pos:"60% 55%",size:2,license:"MIT",rating:4.4,downloads:2900000,lang:"JavaScript",repo:"https://github.com/gabrielecirulli/2048",
  desc:"O quebra-cabeça numérico mais famoso do mundo: deslize, some e tente chegar no bloco 2048. Só 2 MB!",
  features:["Só 2 MB — abre instantaneamente","Código-fonte super simples para estudar","Faça sua própria versão em uma tarde","Jogue offline no navegador ou no app"]},
 {id:"brotinho",title:"Brotinho Run",type:"game",cat:"Plataforma",img:"terrain",pos:"55% 60%",size:8,license:"MIT",rating:4.7,downloads:120000,lang:"Godot / GDScript",repo:"https://github.com/godotengine/godot",
  desc:"Mini-jogo da comunidade Broto: ajude o brotinho a atravessar manhãs, poças e lesmas. Criado para mostrar como publicar o seu aqui.",
  features:["Feito com Godot Engine (também na Broto)","Código aberto: troque fases, sprites e física","Modificável em menos de 8 MB","Publique seu jogo usando este como modelo"]},
 // ---------- APPS ----------
 {id:"godot",title:"Godot Engine",type:"app",cat:"Apps & Ferramentas",img:"gears",pos:"50% 50%",size:145,license:"MIT",rating:4.9,downloads:4200000,lang:"C++",repo:"https://github.com/godotengine/godot",
  desc:"A engine de jogos open source mais amada do mundo. Crie jogos 2D e 3D completos, exporte para PC, celular e web — sem pagar nada.",
  features:["Engine gratuita e open source (MIT)","Editor visual completo + linguagem GDScript","Exporte para Windows, Linux, Android e Web","Comunidade gigante em português"]},
 {id:"blender",title:"Blender",type:"app",cat:"Apps & Ferramentas",img:"terrain",pos:"50% 45%",size:290,license:"GPL-2.0",rating:4.9,downloads:6800000,lang:"C++",repo:"https://github.com/blender/blender",
  desc:"Modelagem 3D, animação, render e vídeo em um dos programas open source mais poderosos do planeta. Padrão da indústria.",
  features:["Modelagem, escultura e animação 3D completas","Render Cycles gratuito e poderoso","Perfeito para assets dos seus jogos","100% gratuito, sem versão paga escondida"]},
 {id:"krita",title:"Krita",type:"app",cat:"Apps & Ferramentas",img:"frost",pos:"50% 50%",size:185,license:"GPL-3.0",rating:4.8,downloads:3900000,lang:"C++",repo:"https://github.com/KDE/krita",
  desc:"Pintura digital profissional para criar sprites, artes conceituais e texturas dos seus jogos — com suporte a camadas e mesa digitalizadora.",
  features:["Pincéis profissionais para pixel art e pintura","Animação quadro a quadro incluso","Suporte a tablets e canetas","Grátis e open source (GPL)"]},
 {id:"obs",title:"OBS Studio",type:"app",cat:"Apps & Ferramentas",img:"cubes",pos:"55% 55%",size:135,license:"GPL-2.0",rating:4.9,downloads:9100000,lang:"C++",repo:"https://github.com/obsproject/obs-studio",
  desc:"Grave e transmita suas lives de gameplay com qualidade profissional. O programa de streaming mais usado do mundo.",
  features:["Live na Twitch, YouTube e qualquer lugar","Plugins gratuitos da comunidade","Gravação sem marca d'água","Código aberto e sempre atualizado"]},
 {id:"gimp",title:"GIMP",type:"app",cat:"Apps & Ferramentas",img:"pillars",pos:"45% 45%",size:215,license:"GPL-3.0",rating:4.6,downloads:5600000,lang:"C",repo:"https://github.com/GNOME/gimp",
  desc:"Editor de imagens completo para tratar texturas, montar spritesheets e criar a arte dos seus projetos.",
  features:["Edição de imagens nível profissional","Suporte a camadas, máscaras e plugins","Edite texturas e sprites dos jogos","Grátis e open source há décadas"]},
 // ---------- MODS ----------
 {id:"mod-openmw",title:"Morrowind Rebirth p/ OpenMW",type:"mod",cat:"RPG & MMORPG",img:"pillars",pos:"55% 40%",size:320,license:"CC BY-SA",rating:4.8,downloads:640000,lang:"Mod",repo:"https://github.com/OpenMW/openmw",forGame:"OpenMW",
  desc:"Mod gigante que revisa Morrowind inteiro: cidades, balanceamento, criaturas e quests novas — feito para rodar no OpenMW.",
  features:["Centenas de quests e lugares revisados","Balanceamento completo do jogo","Instalação com 1 clique pela Broto","Requer OpenMW instalado"]},
 {id:"mod-mindustry",title:"Mindustry: Novos Planetas",type:"mod",cat:"Estratégia",img:"cubes",pos:"50% 55%",size:46,license:"MIT",rating:4.6,downloads:380000,lang:"Mod",repo:"https://github.com/Anuken/Mindustry",forGame:"Mindustry",
  desc:"Adiciona 3 planetas procedurais, blocos novos de produção e chefes inéditos ao Mindustry. Feito pela comunidade brasileira.",
  features:["3 planetas novos para conquistar","Blocos e unidades exclusivas","Funciona no multiplayer","Atualizado para a versão atual"]},
 {id:"mod-openttd",title:"OpenTTD Mega GRF Pack",type:"mod",cat:"Simulação",img:"train",pos:"55% 50%",size:88,license:"GPL-2.0",rating:4.7,downloads:520000,lang:"Mod",repo:"https://github.com/OpenTTD/OpenTTD",forGame:"OpenTTD",
  desc:"Pacotão com trens, navios e estações brasileiras e europeias para turbinar suas linhas no OpenTTD.",
  features:["120+ veículos novos com sons","Estações e trilhos estilos BR","Ativa e desativa quando quiser","1 clique, sem configurar nada"]},
 {id:"mod-wesnoth",title:"Wesnoth: A Era do Broto",type:"mod",cat:"Estratégia",img:"frost",pos:"45% 50%",size:12,license:"GPL-2.0",rating:4.5,downloads:96000,lang:"Mod / WML",repo:"https://github.com/wesnoth/wesnoth",forGame:"Battle for Wesnoth",
  desc:"Campanha nova de 10 cenários com elfos jardineiros defendendo a Grande Árvore. Criada em WML — o código vai junto para você aprender.",
  features:["Campanha completa com história própria","Código WML aberto para estudar","Em português brasileiro","Só 12 MB"]},
 {id:"mod-stk",title:"SuperTuxKart: Pistas do Brasil",type:"mod",cat:"Corrida",img:"gears",pos:"65% 45%",size:64,license:"GPL-3.0",rating:4.6,downloads:210000,lang:"Mod",repo:"https://github.com/supertuxkart/stk-code",forGame:"SuperTuxKart",
  desc:"6 pistas novas inspiradas em cidades brasileiras, do litoral ao interior, com atalhos escondidos e música livre.",
  features:["6 pistas inéditas completas","Atalhos secretos para veteranos","Funciona no multiplayer","Música sob licença CC"]},
 {id:"mod-cdda",title:"CDDA Graphics Overhaul",type:"mod",cat:"RPG & MMORPG",img:"terrain",pos:"40% 50%",size:120,license:"CC BY-SA",rating:4.4,downloads:150000,lang:"Mod",repo:"https://github.com/CleverRaven/Cataclysm-DDA",forGame:"Cataclysm: Dark Days Ahead",
  desc:"Pacote gráfico que deixa o Cataclysm muito mais bonito, com tiles novos para veículos, construções e criaturas.",
  features:["Tiles novos para tudo no jogo","Mais fácil de enxergar o mundo","Performance continua ótima","Arte sob CC BY-SA"]},
 // ---------- GIGANTES FAMOSOS (capas reais) ----------
 {id:"minecraft",title:"Minecraft",type:"game",cat:"Simulação",img:"minecraft",pos:"50% 50%",size:1800,license:"Comercial",rating:4.8,downloads:350000000,lang:"Java/C++",repo:"https://www.minecraft.net",
  desc:"O jogo mais vendido de todos os tempos: construa, explore e sobreviva em mundos infinitos de blocos — no Criativo, na Sobrevivência ou com a galera no multiplayer.",
  features:["Mundos infinitos gerados proceduralmente","Modo Sobrevivência, Criativo e Aventura","Multiplayer com servidores e Realms","Comunidade de mods gigante"]},
 {id:"roblox",title:"Roblox",type:"game",cat:"Simulação",img:"roblox",pos:"50% 50%",size:1400,license:"Comercial",rating:4.5,downloads:2400000000,lang:"Lua",repo:"https://www.roblox.com",
  desc:"Bilhões de mundos criados pelos próprios jogadores: obbies, simuladores, RPGs e minijogos novos toda hora numa plataforma gigante de criação.",
  features:["Jogue milhões de experiências","Crie seus próprios mundos com Roblox Studio","Jogue com amigos em qualquer plataforma","Roupas, acessórios e eventos todo dia"]},
 {id:"freefire",title:"Free Fire",type:"game",cat:"FPS & Ação",img:"freefire",pos:"50% 40%",size:1900,license:"Comercial",rating:4.4,downloads:1200000000,lang:"C++",repo:"https://ff.garena.com",
  desc:"Battle royale mobile de 50 jogadores em partidas de 10 minutos: caia no mapa, looteie, monte seu squad e seja o último de pé rumo ao Booyah!",
  features:["Partidas rápidas de 10 minutos","Modos ranqueados e de 4v4","Personagens com habilidades únicas","Guilda, skins e eventos toda semana"]},
 {id:"gtav",title:"Grand Theft Auto V",type:"game",cat:"FPS & Ação",img:"gtav",pos:"50% 45%",size:110000,license:"Comercial",rating:4.9,downloads:215000000,lang:"C++ (RAGE)",repo:"https://www.rockstargames.com/games",
  desc:"Los Santos inteira para explorar: três protagonistas, mundo aberto gigantesco, missões insanas e o GTA Online com milhões de jogadores.",
  features:["Campanha com 3 protagonistas","Mundo aberto gigantesco e vivo","GTA Online com corridas e golpes","Atualizações constantes há uma década"]},
 {id:"fortnite",title:"Fortnite",type:"game",cat:"FPS & Ação",img:"fortnite",pos:"50% 45%",size:34000,license:"Comercial",rating:4.6,downloads:650000000,lang:"C++ (Unreal)",repo:"https://www.fortnite.com",
  desc:"Battle royale gigante com construção, eventos ao vivo e crossovers de toda a cultura pop: 100 jogadores caem, um só vence.",
  features:["Battle Royale, Zero Build e Criativo","Eventos ao vivo com shows e histórias","Crossovers com filmes e séries","Temporadas com mapa novo toda hora"]},
 {id:"runescape",title:"RuneScape",type:"game",cat:"RPG & MMORPG",img:"runescape",pos:"50% 45%",size:9000,license:"Comercial",rating:4.6,downloads:320000000,lang:"Java/C++",repo:"https://www.runescape.com",
  desc:"O MMORPG clássico desde 2001: mundo aberto de fantasia em Gielinor, 23 habilidades para treinar, missões épicas e chefes lendários.",
  features:["23+ habilidades para maximizar","Missões de história gigantescas","Chefes mundiais e raids em grupo","Old School RuneScape incluso na conta"]},
 {id:"tibia",title:"Tibia",type:"game",cat:"RPG & MMORPG",img:"tibia",pos:"50% 45%",size:2600,license:"Comercial",rating:4.4,downloads:120000000,lang:"C++",repo:"https://www.tibia.com",
  desc:"Um dos MMORPGs mais antigos em atividade: explore o continente de Tibia desde 1997, suba de nível, caça bosses e jogue com clãs inteiros.",
  features:["4 vocações clássicas (Knight, Druid, Sorcerer, Monk)","Mundo aberto enorme desde 1997","Guerras de clãs e dominando cidades","PvP e PvE com caça em grupo"]},
 {id:"amongus",title:"Among Us",type:"game",cat:"Estratégia",img:"amongus",pos:"50% 50%",size:350,license:"Comercial",rating:4.3,downloads:540000000,lang:"C# (Unity)",repo:"https://www.innersloth.com",
  desc:"Tripulantes numa nave… e um impostor entre eles. Complete as tarefas, debata na reunião e expulse o sabotador antes que seja tarde.",
  features:["Partidas sociais de dedução","Mapas: nave, base e skeld","Crossplay mobile, PC e console","Modos de jogo com papéis especiais"]},
 {id:"lol",title:"League of Legends",type:"game",cat:"Estratégia",img:"lol",pos:"50% 45%",size:23000,license:"Comercial",rating:4.6,downloads:190000000,lang:"C++",repo:"https://www.leagueoflegends.com",
  desc:"O MOBA mais jogado do planeta: escolha seu campeão entre mais de 160, destrua o Nexus inimigo e suba nas ranqueadas com seu time de 5.",
  features:["Mais de 160 campeões únicos","Modo ranqueado competitivo global","Campeonatos mundiais gigantescos","Skins e eventos o ano todo"]},
 {id:"pubg",title:"PUBG: Battlegrounds",type:"game",cat:"FPS & Ação",img:"pubg",pos:"50% 45%",size:47000,license:"Comercial",rating:4.4,downloads:1100000000,lang:"Unreal Engine",repo:"https://pubg.com",
  desc:"O battle royale que popularizou o gênero: 100 jogadores numa ilha imensa, loot realista e tiroteios tensos até o último círculo.",
  features:["100 jogadores por partida","Ilhas enormes com veículos e loot realista","Modos ranqueados solo, duo e squad","Versão mobile jogadíssima no Brasil"]},
 {id:"pokemongo",title:"Pokémon GO",type:"game",cat:"RPG & MMORPG",img:"pokemongo",pos:"50% 45%",size:1300,license:"Comercial",rating:4.3,downloads:1000000000,lang:"C# (Unity)",repo:"https://pokemongo.com",
  desc:"Saia de casa e capture Pokémon no mundo real com realidade aumentada: batalhe em ginásios, choque ovos e complete a Pokédex.",
  features:["Realidade aumentada no celular","Batalhas em ginásios e reides","Dia Comunitário todo mês","Troca de Pokémon com amigos"]},
 {id:"candycrush",title:"Candy Crush Saga",type:"game",cat:"Puzzle",img:"candycrush",pos:"50% 50%",size:450,license:"Comercial",rating:4.6,downloads:1100000000,lang:"C++",repo:"https://www.king.com",
  desc:"O puzzle de combinar doces mais jogado do mundo: milhares de fases açucaradas, combos explosivos e açúcar para todo lado.",
  features:["Mais de 15 mil fases","Combos e doces especiais explosivos","Eventos e missões diárias","Joga offline em qualquer celular"]},
 {id:"valorant",title:"Valorant",type:"game",cat:"FPS & Ação",img:"valorant",pos:"50% 45%",size:22000,license:"Comercial",rating:4.5,downloads:85000000,lang:"Unreal Engine",repo:"https://playvalorant.com",
  desc:"FPS tático 5v5 da Riot: agentes com habilidades únicas, mira cirúrgica e rounds onde cada bala decide a partida.",
  features:["Agentes com habilidades únicas","Partidas ranqueadas competitivas","Mapas táticos pensados ao pixel","Liga profissional mundial"]},
 {id:"genshin",title:"Genshin Impact",type:"game",cat:"RPG & MMORPG",img:"genshin",pos:"50% 45%",size:36000,license:"Comercial",rating:4.7,downloads:80000000,lang:"C# (Unity)",repo:"https://genshin.hoyoverse.com",
  desc:"RPG de mundo aberto com visual anime: explore Teyvat inteiro, monte seu time de elementos e desvende os segredos dos Arcontes.",
  features:["Mundo aberto gigante e bonito","Combate por reação elemental","Coop com amigos em chefes","Novas regiões a cada atualização"]}
];

function safeGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function safeSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* recuperar projetos publicados pelo usuário */
try{
  const custom = JSON.parse(safeGet("broto_custom")||"[]");
  if(Array.isArray(custom) && custom.length) CATALOG = [...custom, ...CATALOG];
}catch(e){}

/* ================= ESTADO ================= */
let notifOn = safeGet("broto_notif")!=="0";
let bannerOn = safeGet("broto_banner")!=="0";
let confirmOn = safeGet("broto_confirm")!=="0";
let library = new Set(JSON.parse(safeGet("broto_library")||"[]"));
let wishlist = new Set(JSON.parse(safeGet("broto_wish")||"[]"));
let playtime = JSON.parse(safeGet("broto_playtime")||"{}");
let lastPlayed = JSON.parse(safeGet("broto_lastplayed")||"{}");
let opens = JSON.parse(safeGet("broto_opens")||"{}");
let unlockedAch = new Set(JSON.parse(safeGet("broto_ach")||"[]"));
let userReviews = JSON.parse(safeGet("broto_myreviews")||"{}");
let helpfulVotes = new Set(JSON.parse(safeGet("broto_helpful")||"[]"));
let notifs = JSON.parse(safeGet("broto_notifs")||"[]");
let playingNow = null; // {id, mins}
let cards = JSON.parse(safeGet("broto_cards")||"[]"); // {g,r,ts}
let userShots = JSON.parse(safeGet("broto_usershots")||"{}"); // id -> [src]
let userStatusMode = safeGet("broto_status")||"online";
let downloads = {}; // id -> {pct,paused,done,timer}
let currentPage = "home";
let currentCat = "Todos";
let currentDetailId = null;
let heroIndex = 0;
const FEATURED = ["mindustry","minecraft","openmw","openttd"];
const $ = s=>document.querySelector(s);
const $$ = s=>[...document.querySelectorAll(s)];
const byId = id=>CATALOG.find(x=>x.id===id);
const fmtDL = n=> n>=1e9 ? (n/1e9).toFixed(1).replace(".0","")+"B" : n>=1e6 ? (n/1e6).toFixed(1).replace(".0","")+"M" : n>=1e3 ? Math.round(n/1e3)+"k" : n;
const fmtSize = mb=> mb>=1024 ? (mb/1024).toFixed(1).replace(".0","")+" GB" : mb+" MB";
const starsHTML = r=>"★".repeat(Math.round(r)) + `<span style="color:#cbd5c9">${"★".repeat(5-Math.round(r))}</span> ${r.toFixed(1)}`;
function saveState(){
  safeSet("broto_library", JSON.stringify([...library]));
  safeSet("broto_wish", JSON.stringify([...wishlist]));
  safeSet("broto_playtime", JSON.stringify(playtime));
  safeSet("broto_lastplayed", JSON.stringify(lastPlayed));
  safeSet("broto_opens", JSON.stringify(opens));
  safeSet("broto_ach", JSON.stringify([...unlockedAch]));
  safeSet("broto_myreviews", JSON.stringify(userReviews));
  safeSet("broto_helpful", JSON.stringify([...helpfulVotes]));
  safeSet("broto_notifs", JSON.stringify(notifs));
  safeSet("broto_cards", JSON.stringify(cards));
  safeSet("broto_usershots", JSON.stringify(userShots));
}

/* ================= TOAST ================= */
function toast(msg){
  if(!notifOn) return;
  const t=document.createElement("div"); t.className="toast"; t.innerHTML=msg;
  $("#toasts").appendChild(t);
  setTimeout(()=>{ t.classList.add("out"); setTimeout(()=>t.remove(),380); }, 3400);
}

/* ================= CARDS ================= */
function cardHTML(item, i){
  const installed = library.has(item.id);
  const wished = wishlist.has(item.id);
  return `<article class="card" style="animation-delay:${(i%9)*60}ms" data-open="${item.id}">
    <div class="card-cover">
      <img src="${IMG[item.img]}" style="object-position:${item.pos||'50% 50%'}" alt="${item.title}" loading="lazy" decoding="async"/>
      <span class="free-tag">${item.type==="mod"?"MOD":"GRÁTIS"}</span>
      <span class="lic-tag">${item.license}</span>
      <span class="size-tag"><svg class="ic xs"><use href="#i-download"/></svg> ${fmtSize(item.size)}</span>
      <button class="wish-btn ${wished?'on':''}" data-wish="${item.id}" title="Favoritar"><svg class="ic"><use href="#i-heart"/></svg></button>
    </div>
    <div class="card-body">
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
      <div class="card-meta"><span class="stars">${starsHTML(item.rating)}</span><span class="meta-ic"><svg class="ic xs"><use href="#i-download"/></svg> ${fmtDL(item.downloads)}</span><span>${item.cat}</span></div>
      <div class="card-actions">
        <button class="btn ${installed?'btn-primary installed':'btn-primary'}" data-download="${item.id}">${installed?`<svg class="ic sm"><use href="#i-check"/></svg> Na biblioteca`:`<svg class="ic sm"><use href="#i-download"/></svg> Baixar`}</button>
        <button class="btn btn-code" data-code="${item.id}" title="Ver código-fonte">&lt;/&gt;</button>
      </div>
    </div>
  </article>`;
}
function libCardHTML(item,i){
  return `<article class="card lib-card" style="animation-delay:${i*70}ms">
    <div class="card-cover" data-open="${item.id}" style="cursor:pointer">
      <img src="${IMG[item.img]}" style="object-position:${item.pos||'50% 50%'}" alt="${item.title}" loading="lazy" decoding="async"/>
      <span class="free-tag">INSTALADO ✓</span><span class="lic-tag">${item.license}</span>
      <span class="size-tag"><svg class="ic xs"><use href="#i-download"/></svg> ${fmtSize(item.size)}</span>
    </div>
    <div class="card-body">
      <h4>${item.title}</h4>
      <p>${item.type==="mod" ? "Mod de "+(item.forGame||"jogo")+" · pronto para ativar" : item.desc}</p>
      <div class="card-meta"><span class="stars">${starsHTML(item.rating)}</span><span>${item.cat}</span>${(playtime[item.id]||0)>0?`<span class="lib-playtime">${fmtPlaytime(playtime[item.id])} jogados</span>`:""}</div>
      <div class="card-actions">
        <button class="btn play-btn" data-play="${item.id}"><svg class="ic sm"><use href="#i-play"/></svg> ${item.type==="mod"?"Ativar mod":"Jogar / Abrir"}</button>
        <button class="btn uninstall-btn" data-uninstall="${item.id}"><svg class="ic sm"><use href="#i-x"/></svg> Remover</button>
      </div>
    </div>
  </article>`;
}

/* ================= RENDER HOME ================= */
let homeRestRendered = false;
function renderHomeRest(){
  if(homeRestRendered) return; homeRestRendered = true;
  const games = CATALOG.filter(x=>x.type==="game");
  const big = games.filter(x=>x.size>=300).slice(0,6);
  $("#bigGrid").innerHTML = big.map(cardHTML).join("");
  const small = games.filter(x=>x.size<=60).slice(0,6);
  $("#smallGrid").innerHTML = small.map(cardHTML).join("");
}
function renderHome(){
  const games = CATALOG.filter(x=>x.type==="game");
  const trending = [...games].sort((a,b)=>b.downloads-a.downloads).slice(0,8);
  $("#trendingRow").innerHTML = trending.map(cardHTML).join("");

  const cats = [
    ["RPG & MMORPG","shield","Mundos abertos e MMORPGs"],
    ["Estratégia","flag","RTS, turnos e fábricas"],
    ["Plataforma","platform","Pule e explore"],
    ["Corrida","car","Velocidade total"],
    ["FPS & Ação","target","Tiro e adrenalina"],
    ["Simulação","train","Trens, cidades e mais"],
    ["Puzzle","puzzle","Para pensar"],
    ["Leves","leaf","Abaixo de 60 MB"]
  ];
  $("#catRow").innerHTML = cats.map(([c,ic,d])=>{
    const n = c==="Leves" ? games.filter(x=>x.size<=60).length : games.filter(x=>x.cat===c).length;
    return `<button class="cat-chip" data-catgo="${c}"><span class="cat-ic"><svg class="ic lg"><use href="#i-${ic}"/></svg></span><strong>${c}</strong><small>${n} ${d}</small></button>`;
  }).join("");
  renderContinue(); renderFriends();
}

/* ================= RENDER LISTAS ================= */
const GAME_CATS = ["Todos","RPG & MMORPG","Estratégia","Plataforma","Corrida","FPS & Ação","Simulação","Puzzle","Leves"];
function renderGameCats(){
  $("#gameCats").innerHTML = GAME_CATS.map(c=>`<button class="pill ${c===currentCat?'on':''}" data-cat="${c}">${c==="Leves"?"Leves (<60MB)":c}</button>`).join("");
}
function filteredGames(){
  const q = ($("#globalSearch").value||"").toLowerCase().trim();
  let list = CATALOG.filter(x=>x.type==="game");
  if(currentCat==="Leves") list = list.filter(x=>x.size<=60);
  else if(currentCat!=="Todos") list = list.filter(x=>x.cat===currentCat);
  if(q) list = list.filter(x=>(x.title+" "+x.desc+" "+x.cat).toLowerCase().includes(q));
  const sort = $("#sortSelect").value;
  if(sort==="downloads") list.sort((a,b)=>b.downloads-a.downloads);
  if(sort==="rating") list.sort((a,b)=>b.rating-a.rating);
  if(sort==="sizeAsc") list.sort((a,b)=>a.size-b.size);
  if(sort==="name") list.sort((a,b)=>a.title.localeCompare(b.title));
  return list;
}
function renderGames(){
  renderGameCats();
  const list = filteredGames();
  $("#gamesGrid").innerHTML = list.map(cardHTML).join("");
  $("#gamesEmpty").classList.toggle("hidden", list.length>0);
  $("#gamesCount").textContent = list.length ? `${list.length} jogo(s) open source encontrado(s) · todos com código-fonte incluso` : "";
}
function renderApps(){ $("#appsGrid").innerHTML = CATALOG.filter(x=>x.type==="app").map(cardHTML).join(""); }
function renderMods(){ $("#modsGrid").innerHTML = CATALOG.filter(x=>x.type==="mod").map(cardHTML).join(""); }
function renderLibrary(){
  const all = CATALOG.filter(x=>library.has(x.id));
  const total = all.length;
  const collN = id => id==="all" ? total
    : id==="fav" ? all.filter(x=>wishlist.has(x.id)).length
    : id==="recent" ? all.filter(x=>lastPlayed[x.id]).length
    : id==="played" ? all.filter(x=>(playtime[x.id]||0)>0).length
    : total;
  const cc = $("#libCollections");
  if(cc) cc.innerHTML = COLLECTIONS.map(([id,name])=>`<button class="lib-chip ${libCollection===id?'on':''}" data-coll="${id}">${name}<b>${collN(id)}</b></button>`).join("");
  let list = [...all];
  if(libCollection==="fav") list = list.filter(x=>wishlist.has(x.id));
  else if(libCollection==="recent") list = list.filter(x=>lastPlayed[x.id]);
  else if(libCollection==="played") list = list.filter(x=>(playtime[x.id]||0)>0);
  if(libSortVal==="az") list.sort((a,b)=>a.title.localeCompare(b.title));
  else if(libSortVal==="playtime") list.sort((a,b)=>(playtime[b.id]||0)-(playtime[a.id]||0));
  else if(libSortVal==="rating") list.sort((a,b)=>b.rating-a.rating);
  else if(libSortVal==="size") list.sort((a,b)=>b.size-a.size);
  else list.sort((a,b)=>(lastPlayed[b.id]||0)-(lastPlayed[a.id]||0));
  const allMB = all.reduce((sm,x)=>sm+x.size,0);
  const stEl = $("#libStorage");
  if(stEl) stEl.innerHTML = `<span><svg class="ic sm"><use href="#i-download"/></svg> <strong>${fmtSize(Math.round(allMB))}</strong> ocupados · ${total} ${total===1?"item":"itens"} instalados</span><div class="storage-bar"><span style="width:${Math.max(2,Math.min(100,allMB/(512*1024)*100))}%"></span></div><span>Disco Broto · 512 GB</span>`;
  const empty = $("#libraryEmpty");
  const h3 = empty ? empty.querySelector("h3") : null, pp = empty ? empty.querySelector("p") : null;
  if(h3) h3.textContent = total===0 ? "Sua biblioteca está vazia" : "Nada nesta coleção";
  if(pp) pp.textContent = total===0 ? "Baixe um jogo open source e ele brotará aqui." : "Jogue algo ou favorite um item para ele aparecer aqui.";
  empty.classList.toggle("hidden", list.length>0);
  const grid = $("#libraryGrid");
  grid.classList.toggle("hidden", list.length===0);
  grid.innerHTML = list.map(libCardHTML).join("");
  $("#libBadge").textContent = total;
  $("#topLibCount").textContent = total;
}
function renderUpdates(){
  const U = [
    ["Broto v1.9.0 — Big Picture, cartinhas, perfil e status online","Hoje","Chegou o Modo Big Picture em tela cheia com navegação por setas do teclado, cartinhas colecionáveis que caem enquanto você joga (comuns, incomuns e raras) e seu perfil com nível, distintivos por jogo e inventário. Jogando um jogo, dá para capturar momentos para a galeria dele. Clique no seu status na barra lateral para ficar Online, Ocupado, Ausente ou Offline (offline pausa os downloads). A busca ganhou sugestões automáticas e as páginas dos jogos têm tags clicáveis e jogos parecidos.",["App Broto","Big Picture"]],
    ["Broto v1.8.2 — Os gigantes chegaram (capas reais)","Hoje","Minecraft, Roblox, Free Fire, GTA V, Fortnite, RuneScape, Tibia, Among Us, League of Legends, PUBG, Pokémon GO, Candy Crush, Valorant e Genshin Impact entraram na loja com artes reais, nomes e descrições em português — os maiorais do mundo dos jogos, só pra enfeitar a Broto enquanto as versões open source não chegam.",["Catálogo","Capas"]],
    ["Broto v1.8.1 — Correção: o Broto abre mesmo com a pasta anterior travada","Hoje","Se a atualização travava no erro 'Access is denied' ao trocar os arquivos, esta versão resolve: o Broto tenta a instalação com calma e, se a pasta anterior estiver em uso (app aberto ou antivírus), abre direto da cópia temporária completa. Nenhuma janela de erro nesse caminho.",["Correção","Abertura"]],
    ["Broto v1.8.0 — Funções estilo Steam de verdade","Hoje","Barra superior agora preenche a tela de ponta a ponta (sem margens laterais) e a busca ocupa todo o espaço. Chegaram também: fila de downloads com velocidade e tempo restante, botão JOGAR com tempo de jogo e última sessão, conquistas por jogo, avaliações da comunidade com voto útil, prateleira Continuar Jogando, atividade dos amigos, coleções e ordenação na Biblioteca, gerenciador de espaço ocupado e sino de notificações.",["App Broto","Steam","Novidades"]],
    ["Broto v1.7.1 — Correções da página do jogo","Hoje","Primeira captura da página do jogo corrigida (aparecia quebrada), lista de recursos com marcador limpo e título sem duplicar entre a barra e a aba, aba alinhada ao conteúdo.",["Correção","Página do jogo"]],
    ["Broto v1.7.0 — Abas de jogo & brotinho nascendo","Hoje","A barra superior agora acompanha a rolagem (com sombra ao rolar), os jogos abrem em abas novas estilo navegador com botão voltar, e a abertura mostra o brotinho nascendo sobre fundo transparente — terra, caule, folhas e veinhas — junto da barra de carregamento. Reflexos e animações novos em cards, botões e capturas.",["App Broto","Abas","Animação"]],
    ["Broto v1.6.0 — Visual Steam de verdade","Hoje","O tema Original foi refeito no visual da Steam: fundo escuro azul-petróleo, barra de busca escura estilo Steam, destaque em carrossel com botões verdes, cápsulas de jogo com selo verde-limão e título em fonte leve. Os temas Todo Branco e Noite continuam nos ícones do topo.",["App Broto","Visual","Steam"]],
    ["Broto v1.5.2 — Correção: app não abria","Hoje","A v1.5.1 removeu o ffmpeg.dll, que o Chromium exige já na inicialização, e o Broto nem abria. Restaurado o ffmpeg.dll (e os demais DLLs de runtime) e o launcher agora mostra um aviso na tela se a abertura falhar, em vez de fechar em silêncio.",["App Broto","Correção","Crítico"]],
    ["Broto v1.5.1 — Abre rápido & leve","Hoje","Otimização de desempenho para PCs fracos: splash mais curta, páginas montadas só quando você abre, imagens com decode assíncrono e seções fora da tela que não custam CPU. Pacote menor, sem tirar nada que você usa.",["App Broto","Performance","Leve"]],
    ["Broto v1.5.0 — Temas Branco, Original e Noite","Hoje","Três temas para a loja toda (Todo Branco, Original e Noite) com troca rápida pelos ícones na barra superior, mais configurações: densidade da grade, banner contínuo, confirmação ao remover, pasta de downloads e restaurar padrões.",["App Broto","Temas","Configurações"]],
    ["Broto v1.4.2 — Mais leve","Hoje","Enxugamos o pacote: compressão Zstd nível 19 no lugar do zip, imagens das capas otimizadas (PNG para JPG) e remoção de arquivos não usados pelo app. Mesmo visual, arquivo bem menor.",["App Broto","Leve","Otimização"]],
    ["Broto v1.4.1 — Correção da barra superior","Hoje","A busca não fica mais travada (sticky) por cima do banner ao rolar a página, e a faixa separada da barra de título foi removida: minimizar/maximizar/fechar agora ficam na própria barra de busca, que também serve para arrastar a janela.",["App Broto","Correção","Janela"]],
    ["Broto v1.4.0 — Capa nova & barra própria","Hoje","Nova capa oficial do Broto (brotinho recortado com fundo transparente) e barra de título transparente estilo Steam: arraste a janela por ela e use minimizar/maximizar/fechar no canto.",["App Broto","Capa","Janela"]],
    ["Broto v1.3.0 — Quadrada & limpa","Hoje","Design refeito do zero: zero cantos arredondados, emojis removidos e ícones SVG originais, visual plano e limpo estilo Steam.",["App Broto","Design","Ícones SVG"]],
    ["Broto v1.2.0 — Downloads estilo Steam","Há 2 dias","Gerenciador de downloads com velocidade, pausar/cancelar, splash de carregamento animado e aba de Mods com instalação em 1 clique.",["App Broto","Downloads","Mods"]],
    ["Mindustry 7.0 — Novos planetas","Ontem","Atualização gigante do Mindustry com planetas procedurais, novos blocos de produção e chefes. Disponível de graça aqui na Broto.",["Mindustry","Estratégia"]],
    ["OpenTTD 14.0 — Trens mais rápidos","Há 3 dias","Nova versão do OpenTTD com pathfinding melhorado, estações novas e correções de multiplayer para partidas enormes sem lag.",["OpenTTD","Simulação"]],
    ["OpenMW 0.49 — Sombras dinâmicas","Há 1 semana","O OpenMW ganhou sombras em tempo real e melhorias de performance. Morrowind nunca esteve tão bonito para jogar de novo.",["OpenMW","RPG"]],
    ["Godot 4.3 — Editor mais rápido","Há 2 semanas","A engine Godot recebeu melhorias enormes no editor 3D e no sistema de animação. Perfeito para o seu próximo projeto open source.",["Godot","Engine"]],
    ["Broto v1.1.0 — Biblioteca & Favoritos","Há 3 semanas","Estreia da Biblioteca com itens instalados, sistema de favoritos com coração e busca instantânea em todo o catálogo.",["App Broto","Biblioteca"]]
  ];
  $("#updatesList").innerHTML = U.map((u,i)=>`<div class="tl-item" style="animation-delay:${i*80}ms">
    <span class="when">${u[1]}</span><h4>${u[0]}</h4><p>${u[2]}</p>
    <div class="tl-tags">${u[3].map(t=>`<span>${t}</span>`).join("")}</div></div>`).join("");
}

/* ================= HERO ================= */
function renderHeroDots(){
  $("#heroDots").innerHTML = FEATURED.map((_,i)=>`<button class="${i===heroIndex?'on':''}" data-hero="${i}" aria-label="Destaque ${i+1}"></button>`).join("");
  $("#heroThumbs").innerHTML = FEATURED.map((id,i)=>`<img src="${IMG[byId(id).img]}" class="${i===heroIndex?'on':''}" data-hero="${i}" alt="${byId(id).title}"/>`).join("");
}
function showHero(i){
  heroIndex = i;
  const it = byId(FEATURED[i]);
  const img = $("#heroImg");
  img.style.opacity=0;
  setTimeout(()=>{ img.src=IMG[it.img]; img.style.objectPosition=it.pos||"50% 50%"; img.style.opacity=1; },180);
  img.style.transition="opacity .35s";
  $("#heroKicker").textContent = it.id==="mindustry" ? "★ Destaque da semana · Estratégia / Fábrica" : it.id==="minecraft" ? "★ O jogo mais vendido do mundo · Mundo aberto" : "★ Destaque · "+it.cat+(it.size<60?" · Só "+fmtSize(it.size):"");
  $("#heroTitle").textContent = it.title;
  $("#heroDesc").textContent = it.desc;
  $("#heroMeta").innerHTML = `<span class="tag green">GRÁTIS · ${it.license}</span><span class="tag"><svg class="ic xs"><use href="#i-download"/></svg> ${fmtDL(it.downloads)} downloads</span><span class="tag">${fmtSize(it.size)}</span><span class="tag">★ ${it.rating.toFixed(1)}</span>`;
  const dlBtn = $("#heroDownload");
  dlBtn.dataset.download = it.id;
  dlBtn.innerHTML = library.has(it.id) ? '<svg class="ic"><use href="#i-check"/></svg> Na sua biblioteca' : '<svg class="ic"><use href="#i-download"/></svg> Baixar grátis';
  $("#heroDetails").dataset.open = it.id;
  renderHeroDots();
}
setInterval(()=>{ if(bannerOn && currentPage==="home" && !document.hidden) showHero((heroIndex+1)%FEATURED.length); }, 6500);

/* ================= NAVEGAÇÃO ================= */
const PAGE_LABELS = {game:"jogo", home:"descobrir", games:"jogos", apps:"apps & ferramentas", mods:"mods", library:"biblioteca", updates:"atualizações", create:"publicar projeto"};
const lazyRendered = {apps:false, mods:false, updates:false, cover:false};
function switchPage(page, cat){
  currentPage = page;
  const tb = document.getElementById("tbPage"); if(tb) tb.textContent = PAGE_LABELS[page] || page;
  $$(".page").forEach(p=>p.classList.toggle("active", p.id==="page-"+page));
  $$(".nav-item").forEach(n=>n.classList.toggle("active", n.dataset.page===page));
  if(cat){ currentCat = cat; }
  if(page==="games") renderGames();
  if(page==="library") renderLibrary();
  if(page==="apps" && !lazyRendered.apps){ renderApps(); lazyRendered.apps=true; }
  if(page==="mods" && !lazyRendered.mods){ renderMods(); lazyRendered.mods=true; }
  if(page==="updates" && !lazyRendered.updates){ renderUpdates(); lazyRendered.updates=true; }
  if(page==="create" && !lazyRendered.cover){ renderCoverPicker(); lazyRendered.cover=true; }
  window.scrollTo({top:0, behavior:"smooth"});
}

/* ===== Abas de jogo estilo navegador ===== */
let gameTabs = [], activeGameTab = null, lastPageBeforeGame = "home";
function renderGameTabs(){
  const strip = $("#tabStrip"); if(!strip) return;
  strip.classList.toggle("show", gameTabs.length>0);
  strip.innerHTML = gameTabs.map(id=>{
    const it=byId(id); if(!it) return "";
    return `<div class="gametab ${id===activeGameTab?'active':''}" data-gametab="${id}"><img src="${IMG[it.img]}" style="object-position:${it.pos||'50% 50%'}" alt=""/><span>${it.title}</span><button class="tab-x" data-closetab="${id}" title="Fechar aba"><svg class="ic xs"><use href="#i-x"/></svg></button></div>`;
  }).join("");
}
function updateGameButtons(){
  const it=byId(activeGameTab); if(!it) return;
  const dl=$("#gDownload"); dl.dataset.download=it.id;
  dl.innerHTML = library.has(it.id) ? '<svg class="ic"><use href="#i-check"/></svg> Na biblioteca' : '<svg class="ic"><use href="#i-download"/></svg> Baixar grátis';
  const w=wishlist.has(it.id);
  const gw=$("#gWish"); gw.classList.toggle("on", w);
  gw.innerHTML='<svg class="ic"><use href="#i-heart"/></svg> '+(w?"Favoritado":"Favoritar");
  updatePlayButtons();
  fillSummary(it);
}
function fillGamePage(it){
  if(!it) return;
  activeGameTab=it.id;
  $("#gImg").src=IMG[it.img]; $("#gImg").style.objectPosition=it.pos||"50% 50%";
  $("#gCat").textContent=(it.type==="mod"?"MOD para "+(it.forGame||""):it.type==="app"?"APP / FERRAMENTA":"JOGO")+" · "+it.cat;
  $("#gTitle").textContent=it.title;
  $("#gMeta").textContent=`★ ${it.rating.toFixed(1)} · ${fmtDL(it.downloads)} downloads · ${it.license}`;
  $("#gDesc").textContent=it.desc;
  $("#gFeatures").innerHTML=it.features.map(f=>`<li>${f}</li>`).join("");
  const shots=[IMG[it.img], ...IMG_LIST.filter(u=>u!==IMG[it.img])].slice(0,3);
  $("#gShots").innerHTML=shots.map(sh=>`<img src="${sh}" data-shot="1" alt="Captura de ${it.title}"/>`).join("");
  $("#gRepo").href=it.repo;
  $("#gSpecs").innerHTML=[["Licença",it.license],["Tamanho",fmtSize(it.size)],["Categoria",it.cat],["Linguagem",it.lang],["Downloads",fmtDL(it.downloads)],["Avaliação","★ "+it.rating.toFixed(1)],["Plataforma","Windows · Linux · macOS"]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  updateGameButtons();
  fillGameExtras(it);
}
function openGameTab(id){
  const it=byId(id); if(!it) return;
  if(currentPage!=="game") lastPageBeforeGame=currentPage;
  opens[id]=(opens[id]||0)+1; saveState(); checkAchievements(id);
  if(!gameTabs.includes(id)) gameTabs.push(id);
  activeGameTab=id;
  switchPage("game");
  fillGamePage(it);
  renderGameTabs();
}
function closeGameTab(id){
  const wasActive = activeGameTab===id;
  gameTabs=gameTabs.filter(t=>t!==id);
  if(wasActive){
    activeGameTab = gameTabs.length ? gameTabs[gameTabs.length-1] : null;
    if(currentPage==="game"){
      if(activeGameTab){ switchPage("game"); fillGamePage(byId(activeGameTab)); }
      else switchPage(lastPageBeforeGame||"home");
    }
  }
  renderGameTabs();
}

/* ================= DETALHES ================= */
function openDetail(id){
  const it = byId(id); if(!it) return;
  currentDetailId = id;
  $("#dImg").src = IMG[it.img]; $("#dImg").style.objectPosition = it.pos||"50% 50%";
  $("#dCat").textContent = (it.type==="mod"?"MOD para "+(it.forGame||""):it.type==="app"?"APP / FERRAMENTA":"JOGO")+" · "+it.cat;
  $("#dTitle").textContent = it.title;
  $("#dMeta").textContent = `★ ${it.rating.toFixed(1)} · ${fmtDL(it.downloads)} downloads · ${it.license}`;
  $("#dDesc").textContent = it.desc;
  $("#dFeatures").innerHTML = it.features.map(f=>`<li>${f}</li>`).join("");
  const shots = [IMG[it.img], ...IMG_LIST.filter(u=>u!==IMG[it.img])].slice(0,3);
  $("#dShots").innerHTML = shots.map(s=>`<img src="${s}" alt="Captura de ${it.title}"/>`).join("");
  const dl = $("#dDownload");
  dl.dataset.download = it.id;
  dl.innerHTML = library.has(it.id) ? '<svg class="ic"><use href="#i-check"/></svg> Já está na biblioteca' : '<svg class="ic"><use href="#i-download"/></svg> Baixar grátis';
  $("#dRepo").href = it.repo;
  $("#dSpecs").innerHTML = [
    ["Licença",it.license],["Tamanho",fmtSize(it.size)],["Categoria",it.cat],
    ["Linguagem",it.lang],["Downloads",fmtDL(it.downloads)],["Avaliação","★ "+it.rating.toFixed(1)],
    ["Plataforma","Windows · Linux · macOS"]
  ].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#detailModal").classList.remove("hidden");
  document.body.style.overflow="hidden";
}
function closeDetail(){ $("#detailModal").classList.add("hidden"); document.body.style.overflow=""; }

/* ================= DOWNLOADS (estilo Steam) ================= */
let dlTimer=null;
function dlSpeedFor(it){ const dur=Math.max(5,Math.min(45,it.size/14)); return it.size/dur; }
function fmtETA(d){
  const it=byId(d.id); if(!it) return "—";
  const rem=it.size*(1-d.pct/100), sp=d.speedNow||d.speedMBs||1;
  const sec=Math.max(1,Math.round(rem/sp));
  return sec<60 ? sec+"s" : Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");
}
function promoteNext(){
  if(Object.values(downloads).some(d=>d.status==="active")) return;
  const q=Object.keys(downloads).find(id=>downloads[id].status==="queued");
  if(q){ downloads[q].status="active"; const it=byId(q); toast(`<svg class="ic sm"><use href="#i-download"/></svg> Fila: baixando <b>${it.title}</b> agora.`); }
}
function ensureDlTimer(){ if(dlTimer) return; dlTimer=setInterval(dlTick,220); }
function dlTick(){
  if(userStatusMode==="offline"){ renderDock(); return; }
  const act=Object.keys(downloads).find(id=>downloads[id].status==="active");
  if(act){
    const d=downloads[act], it=byId(act);
    if(!d.paused){
      d.speedNow=d.speedMBs*(0.75+Math.random()*0.5);
      d.pct=Math.min(100, d.pct + d.speedNow*0.22/it.size*100);
      if(d.pct>=100){
        d.status="done"; d.paused=false;
        library.add(act); saveState(); it.downloads++;
        pushNotif("i-download",`<b>${it.title}</b> instalado — pronto para jogar na Biblioteca.`);
        toast(`<b>${it.title}</b> instalado! Ele brotou na sua Biblioteca.`);
        refreshAllButtons();
        promoteNext();
      }
    }
  }
  renderDock();
  if(!Object.values(downloads).some(d=>d.status!=="done")){ clearInterval(dlTimer); dlTimer=null; }
}
function startDownload(id){
  const it=byId(id); if(!it) return;
  if(library.has(id)){ toast(`<b>${it.title}</b> já está na sua Biblioteca!`); switchPage("library"); return; }
  const ex=downloads[id];
  if(ex && ex.status!=="done"){ toast(`<b>${it.title}</b> já está ${ex.status==="queued"?"na fila":"baixando"}… veja o painel abaixo.`); return; }
  const busy=Object.values(downloads).some(d=>d.status==="active");
  downloads[id]={id,pct:0,paused:false,status:busy?"queued":"active",speedMBs:dlSpeedFor(it),speedNow:0};
  $("#downloadDock").classList.remove("hidden");
  $("#downloadDock").classList.remove("closed");
  toast(busy? `<b>${it.title}</b> entrou na fila de downloads.` : `Baixando <b>${it.title}</b> (${fmtSize(it.size)}) — código-fonte incluso!`);
  ensureDlTimer(); renderDock();
}
function togglePause(id){
  const d=downloads[id]; if(!d||d.status==="done") return;
  d.paused=!d.paused; renderDock();
}
function cancelDownload(id){
  const d=downloads[id]; if(!d) return;
  const wasActive=d.status==="active";
  delete downloads[id];
  if(wasActive) promoteNext();
  renderDock(); toast("Download cancelado.");
}
function renderDock(){
  const dock=$("#downloadDock"); if(!dock) return;
  const ids=Object.keys(downloads);
  if(!ids.length){ dock.classList.add("hidden"); return; }
  dock.classList.remove("hidden");
  const pending=ids.filter(id=>downloads[id].status!=="done");
  const activeId=pending.find(id=>downloads[id].status==="active");
  const queuedN=pending.filter(id=>downloads[id].status==="queued").length;
  const parts=[];
  if(activeId) parts.push("1 baixando");
  if(queuedN) parts.push(queuedN+" na fila");
  $("#dockSummary").textContent=parts.length? parts.join(" · ") : "tudo pronto";
  const ordered=[...pending.filter(id=>id===activeId), ...pending.filter(id=>id!==activeId), ...ids.filter(id=>downloads[id].status==="done")];
  const queueOrder=pending.filter(id=>downloads[id].status==="queued");
  $("#dockList").innerHTML=ordered.map(id=>{
    const it=byId(id), d=downloads[id];
    const mbDone=(it.size*d.pct/100).toFixed(it.size>=100?0:1);
    let meta, actions;
    if(d.status==="done"){
      meta="Na biblioteca";
      actions=`<button class="mini-btn" data-play="${it.id}"><svg class="ic xs"><use href="#i-play"/></svg> Jogar</button><button class="mini-btn" data-closedl="${it.id}"><svg class="ic xs"><use href="#i-x"/></svg></button>`;
    } else if(d.status==="queued"){
      meta=`<span class="dl-queue-tag">Na fila · posição ${queueOrder.indexOf(id)+1}</span>`;
      actions=`<button class="mini-btn" data-canceldl="${it.id}">Cancelar</button>`;
    } else {
      meta=userStatusMode==="offline"? "Offline — download pausado" : d.paused? `Pausado · ${mbDone} / ${fmtSize(it.size)}` : `${mbDone} / ${fmtSize(it.size)} · <span class="dl-eta">${(d.speedNow||d.speedMBs).toFixed(1)} MB/s</span> · restam ${fmtETA(d)}`;
      actions=`<button class="mini-btn" data-pausedl="${it.id}">${d.paused?'<svg class="ic xs"><use href="#i-play"/></svg> Continuar':'<svg class="ic xs"><use href="#i-pause"/></svg> Pausar'}</button><button class="mini-btn" data-canceldl="${it.id}">Cancelar</button>`;
    }
    const pctLabel=d.status==="done"?`<span class="dl-done"><svg class="ic xs"><use href="#i-check"/></svg> Concluído</span>`:`<span class="dl-pct">${Math.floor(d.pct)}%</span>`;
    return `<div class="dl-item">
      <div class="dl-top"><strong>${it.title}</strong>${pctLabel}</div>
      <div class="dl-bar"><span style="width:${d.pct}%"></span></div>
      <div class="dl-meta"><span>${meta}</span><span class="dl-actions">${actions}</span></div></div>`;
  }).join("");
}
function refreshAllButtons(){
  renderHome();
  if(homeRestRendered){ homeRestRendered=false; renderHomeRest(); }
  if(currentPage==="games") renderGames();
  if(lazyRendered.apps) renderApps();
  if(lazyRendered.mods) renderMods();
  if(currentPage==="game" && activeGameTab) updateGameButtons();
  renderLibrary();
  if(currentDetailId) openDetailSilent(currentDetailId);
  showHero(heroIndex);
}
function openDetailSilent(id){
  const it=byId(id); const dl=$("#dDownload");
  dl.innerHTML = library.has(id) ? '<svg class="ic"><use href="#i-check"/></svg> Já está na biblioteca' : '<svg class="ic"><use href="#i-download"/></svg> Baixar grátis';
}

/* ================= EVENTOS GLOBAIS (delegação) ================= */
document.addEventListener("click", e=>{
  const open = e.target.closest("[data-open]");
  const dl = e.target.closest("[data-download]");
  const code = e.target.closest("[data-code]");
  const wish = e.target.closest("[data-wish]");
  const goto = e.target.closest("[data-goto]");
  const catgo = e.target.closest("[data-catgo]");
  const heroBtn = e.target.closest("[data-hero]");
  const pauseBtn = e.target.closest("[data-pausedl]");
  const cancelBtn = e.target.closest("[data-canceldl]");
  const closeDl = e.target.closest("[data-closedl]");
  const play = e.target.closest("[data-play]");
  const closetab = e.target.closest("[data-closetab]");
  const gametab = e.target.closest("[data-gametab]");
  const shot = e.target.closest("[data-shot]");
  const uninstall = e.target.closest("[data-uninstall]");
  const helpful = e.target.closest("[data-helpful]");

  if(helpful){ const hk=helpful.dataset.helpful; if(helpfulVotes.has(hk)){helpfulVotes.delete(hk);}else{helpfulVotes.add(hk);} saveState(); if(activeGameTab) renderReviews(byId(activeGameTab)); return; }
  if(wish){
    e.stopPropagation();
    const id=wish.dataset.wish, it=byId(id);
    if(wishlist.has(id)){ wishlist.delete(id); wish.classList.remove("on"); }
    else{ wishlist.add(id); wish.classList.add("on"); toast(`<b>${it.title}</b> salvo nos favoritos!`); }
    saveState(); return;
  }
  if(closetab){ e.stopPropagation(); closeGameTab(closetab.dataset.closetab); return; }
  if(shot){ $("#lightboxImg").src=shot.src; $("#lightbox").classList.remove("hidden"); return; }
  if(gametab){ activeGameTab=gametab.dataset.gametab; switchPage("game"); fillGamePage(byId(activeGameTab)); renderGameTabs(); return; }
  if(code){ e.stopPropagation(); window.open(byId(code.dataset.code).repo,"_blank"); return; }
  if(dl){ e.stopPropagation(); startDownload(dl.dataset.download); return; }
  if(pauseBtn){ togglePause(pauseBtn.dataset.pausedl); return; }
  if(cancelBtn){ cancelDownload(cancelBtn.dataset.canceldl); return; }
  if(closeDl){ delete downloads[closeDl.dataset.closedl]; renderDock(); return; }
  if(play){ launchGame(play.dataset.play); return; }
  if(uninstall){
    const id=uninstall.dataset.uninstall, it=byId(id);
    if(confirmOn && !uninstall.dataset.armed){
      uninstall.dataset.armed="1"; uninstall.innerHTML="Confirmar remoção?";
      setTimeout(()=>{ delete uninstall.dataset.armed; uninstall.innerHTML="Remover"; },2600);
      return;
    }
    library.delete(id); saveState(); renderLibrary(); refreshAllButtons();
    toast(`<b>${it.title}</b> removido da biblioteca.`); return;
  }
  if(catgo){ currentCat=catgo.dataset.catgo; switchPage("games"); return; }
  if(goto){ switchPage(goto.dataset.goto, goto.dataset.cat||undefined); return; }
  if(heroBtn){ showHero(+heroBtn.dataset.hero); return; }
  if(open){ openGameTab(open.dataset.open); return; }
});
$$(".nav-item").forEach(n=>n.addEventListener("click",()=>switchPage(n.dataset.page)));
$$("[data-close-detail]").forEach(el=>el.addEventListener("click",closeDetail));
$$("[data-close-settings]").forEach(el=>el.addEventListener("click",()=>$("#settingsModal").classList.add("hidden")));
$("#settingsBtn").addEventListener("click",()=>$("#settingsModal").classList.remove("hidden"));
$("#dModBtn").addEventListener("click",()=>{ closeDetail(); switchPage("mods"); toast("Estes são os mods mais populares da comunidade!"); });
$("#gameBack").addEventListener("click",()=>{ if(activeGameTab) closeGameTab(activeGameTab); });
$("#gMods").addEventListener("click",()=>{ switchPage("mods"); const it=byId(activeGameTab); if(it) toast("Mods para "+it.title); });
$("#gWish").addEventListener("click",()=>{
  const it=byId(activeGameTab); if(!it) return;
  if(wishlist.has(it.id)){ wishlist.delete(it.id); } else { wishlist.add(it.id); toast(`<b>${it.title}</b> salvo nos favoritos!`); }
  saveState(); updateGameButtons();
});
$("#lightbox").addEventListener("click",()=>$("#lightbox").classList.add("hidden"));
$("#topUpdatesBtn").addEventListener("click",()=>switchPage("updates"));
$("#topLibBtn").addEventListener("click",()=>switchPage("library"));
$("#dockToggle").addEventListener("click",()=>$("#downloadDock").classList.toggle("closed"));
$("#sortSelect").addEventListener("change",renderGames);
document.addEventListener("click",e=>{
  const pill=e.target.closest("[data-cat]");
  if(pill){ currentCat=pill.dataset.cat; renderGames(); }
});
let searchTimer;
$("#globalSearch").addEventListener("input",()=>{
  clearTimeout(searchTimer);
  searchTimer=setTimeout(()=>{
    if(currentPage!=="games") switchPage("games"); else renderGames();
  },220);
});
document.addEventListener("keydown",e=>{
  if(e.key==="/" && document.activeElement.tagName!=="INPUT" && document.activeElement.tagName!=="TEXTAREA"){ e.preventDefault(); $("#globalSearch").focus(); }
  if(e.key==="Escape"){ $("#lightbox").classList.add("hidden"); closeDetail(); $("#settingsModal").classList.add("hidden"); }
});
/* configuracoes: tema, densidade e opcoes */
function applyTheme(t){
  document.body.dataset.theme=t;
  safeSet("broto_theme", t);
  $$("[data-set-theme]").forEach(b=>b.classList.toggle("on", b.dataset.setTheme===t));
}
function applyDensity(d){
  document.body.classList.toggle("compact", d==="compact");
  safeSet("broto_density", d);
  $$("[data-set-density]").forEach(b=>b.classList.toggle("on", b.dataset.setDensity===d));
}
document.addEventListener("click", e=>{
  const tb=e.target.closest("[data-set-theme]");
  if(tb){ applyTheme(tb.dataset.setTheme); return; }
  const db=e.target.closest("[data-set-density]");
  if(db){ applyDensity(db.dataset.setDensity); return; }
});
$("#setAnim").addEventListener("change",e=>{ document.body.classList.toggle("no-anim",!e.target.checked); safeSet("broto_anim", e.target.checked?"1":"0"); });
$("#setSplash").addEventListener("change",e=>safeSet("broto_splash", e.target.checked?"1":"0"));
$("#setNotif").addEventListener("change",e=>{ notifOn=e.target.checked; safeSet("broto_notif", e.target.checked?"1":"0"); });
$("#setBanner").addEventListener("change",e=>{ bannerOn=e.target.checked; safeSet("broto_banner", e.target.checked?"1":"0"); });
$("#setConfirm").addEventListener("change",e=>{ confirmOn=e.target.checked; safeSet("broto_confirm", e.target.checked?"1":"0"); });
$("#setFolder").addEventListener("change",e=>safeSet("broto_folder", e.target.value));
$("#resetSettings").addEventListener("click",()=>{
  ["broto_theme","broto_density","broto_anim","broto_splash","broto_notif","broto_banner","broto_confirm","broto_folder"].forEach(k=>{try{localStorage.removeItem(k)}catch(err){}});
  location.reload();
});
function applySettings(){
  applyTheme(safeGet("broto_theme")||"original");
  applyDensity(safeGet("broto_density")||"comfortable");
  const animOn=safeGet("broto_anim")!=="0", splashOn=safeGet("broto_splash")!=="0";
  $("#setAnim").checked=animOn; document.body.classList.toggle("no-anim",!animOn);
  $("#setSplash").checked=splashOn;
  $("#setNotif").checked=notifOn;
  $("#setBanner").checked=bannerOn;
  $("#setConfirm").checked=confirmOn;
  $("#setFolder").value=safeGet("broto_folder")||"C:\\Broto\\Jogos";
}

/* publicar projeto */
let chosenCover = IMG_LIST[0];
function renderCoverPicker(){
  $("#coverPicker").innerHTML = IMG_LIST.map((src,i)=>`<img src="${src}" data-cover="${src}" class="${src===chosenCover?'sel':''}" alt="Capa ${i+1}"/>`).join("");
}
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-cover]");
  if(c){ chosenCover=c.dataset.cover; renderCoverPicker(); }
});
$("#createForm").addEventListener("submit",e=>{
  e.preventDefault();
  const title=$("#fTitle").value.trim(); if(!title) return;
  const cat=$("#fCat").value;
  const imgKey = Object.keys(IMG).find(k=>IMG[k]===chosenCover) || "cubes";
  const item={
    id:"custom-"+Date.now(), title, type: cat==="Apps & Ferramentas"?"app":"game", cat,
    img:imgKey, pos:"50% 50%", size:Math.max(1,parseInt($("#fSize").value||"25",10)),
    license:$("#fLicense").value, rating:5.0, downloads:1, lang:"—",
    repo:"https://github.com/godotengine/godot",
    desc:$("#fDesc").value.trim(),
    features:["Publicado por você na Broto ","Código aberto para baixar, editar e criar mods","Baixe, jogue e personalize à vontade","Compartilhe com a comunidade"]
  };
  CATALOG.unshift(item);
  try{
    const custom=JSON.parse(safeGet("broto_custom")||"[]");
    custom.unshift(item);
    safeSet("broto_custom", JSON.stringify(custom));
  }catch(err){}
  library.add(item.id); saveState();
  toast(`<b>${title}</b> publicado na Broto e já está na sua Biblioteca!`);
  refreshAllButtons();
  switchPage(item.type==="app"?"apps":"games");
  e.target.reset(); $("#fSize").value=25;
});

/* ================= SPLASH ================= */
function runSplash(){
  const splash=$("#splash"), fill=$("#splashFill"), pct=$("#splashPct"), st=$("#splashStatus"), tip=$("#splashTip");
  const tips=[
    "Dica: todo jogo aqui tem código aberto. Baixe e modifique à vontade.",
    "Dica: na aba Mods você instala modificações com 1 clique.",
    "Dica: OpenRSC é um MMORPG estilo RuneScape clássico, open source!",
    "Dica: aperte / para buscar qualquer jogo ou app."
  ];
  const statuses=["Semeando arquivos…","Regando módulos…","Ligando o gerenciador de downloads…","Checando atualizações…","Pronto! Bem-vindo à Broto "];
  let p=0, ti=0;
  const tipIv=setInterval(()=>{ ti=(ti+1)%tips.length; tip.textContent=tips[ti]; },1100);
  const iv=setInterval(()=>{
    p+=Math.random()*5+4;
    if(p>100)p=100;
    fill.style.width=p+"%"; pct.textContent=Math.floor(p)+"%";
    st.textContent=statuses[Math.min(statuses.length-1,Math.floor(p/26))];
    if(p>=100){
      clearInterval(iv); clearInterval(tipIv);
      setTimeout(()=>{
        splash.classList.add("done");
        const app=$("#app"); app.classList.remove("hidden-init");
        setTimeout(()=>toast("Bem-vindo à <b>Broto</b>! Baixe jogos open source e crie mods."),650);
      },120);
    }
  },90);
}

/* barra de titulo propria (somente no app .exe) */
if(window.brotoDesktop){
  document.body.classList.add("electron");
  const B = window.brotoDesktop;
  document.getElementById("winMin").addEventListener("click", ()=>B.minimize());
  document.getElementById("winClose").addEventListener("click", ()=>B.close());
  const maxBtn = document.getElementById("winMax");
  maxBtn.addEventListener("click", ()=>B.toggleMax());
  B.onMaximizeChange(maxed=>{
    maxBtn.querySelector("#winMaxRestore").classList.toggle("hidden", !maxed);
    maxBtn.querySelector("svg").classList.toggle("hidden", maxed);
  });
  document.querySelector(".topbar").addEventListener("dblclick", e=>{
    if(!e.target.closest(".win-controls")) B.toggleMax();
  });
}

/* ================= INIT ================= */
/* ================= STEAM FEATURES (v1.8) ================= */
let libCollection="all", libSortVal="recent";
const COLLECTIONS=[["all","Todos"],["fav","Favoritos"],["installed","Instalados"],["recent","Recentes"],["played","Já joguei"]];
const ACH_T=[
 {k:"primeiro",n:"Primeiro Passo",d:"Jogue {g} pela primeira vez",ic:"i-sprout"},
 {k:"visitante",n:"De Olho",d:"Abra a página de {g} 3 vezes",ic:"i-search"},
 {k:"explorador",n:"Explorador Verde",d:"Jogue 10 minutos em {g}",ic:"i-flag"},
 {k:"dedicado",n:"Dedicado",d:"Jogue 30 minutos em {g}",ic:"i-clock"},
 {k:"veterano",n:"Veterano",d:"Jogue 60 minutos em {g}",ic:"i-trophy"},
 {k:"perfeccionista",n:"Perfeccionista",d:"Desbloqueie todas as conquistas de {g}",ic:"i-check"},
];
const REVIEW_POOL=[
 {a:"LunaDev",t:"Roda leve no meu PC fraco e o código é limpo demais. Já modifiquei duas coisas só de curioso.",r:5,h:132},
 {a:"PixelVerde",t:"Projeto sério, comunidade ativa e atualizações constantes. Um dos melhores open source que já vi.",r:5,h:98},
 {a:"SrBroto",t:"Baixei, joguei e fui ler o código depois. Aprendi mais assim do que em qualquer tutorial.",r:4,h:64},
 {a:"GaelK",t:"Funciona offline, sem DRM e sem conta. Exatamente como software deveria ser.",r:5,h:87},
 {a:"MikaTan",t:"Tradução e suporte ótimos. A comunidade responde rápido nos fóruns e nas issues.",r:4,h:41},
 {a:"RafOpen",t:"Leve, estável e viciante. Recomendo pra qualquer PC, do mais fraco ao mais potente.",r:5,h:76},
];
const FRIENDS=[
 {n:"Luna",g:"mindustry",s:"jogando agora · 42 min nesta sessão",a:"desbloqueou 'Lenda Verde'"},
 {n:"Gael",g:"openttd",s:"jogou ontem · 1 h 20 min",a:"bateu 100 mil de lucro numa partida"},
 {n:"Mika",g:"openmw",s:"jogando agora · 15 min",a:"desbloqueou 'Explorador Verde'"},
 {n:"Raf",g:"supertuxkart",s:"jogou hoje · 35 min",a:"venceu a Copa Brasil"},
 {n:"Ivo",g:"godot",s:"usou hoje · 2 h 05 min",a:"publicou um mod novo"},
];
function fmtPlaytime(m){
  m=Math.floor(m||0);
  if(m<=0) return "0 min";
  if(m<60) return m+" min";
  const h=Math.floor(m/60), r=m%60;
  return r? `${h} h ${String(r).padStart(2,"0")} min` : h+" h";
}
function relTime(ts){
  if(!ts) return "—";
  const sec=(Date.now()-ts)/1000;
  if(sec<60) return "agora";
  const m=Math.floor(sec/60); if(m<60) return "há "+m+" min";
  const hrs=Math.floor(m/60); if(hrs<24) return "há "+hrs+" h";
  const d=Math.floor(hrs/24); if(d===1) return "ontem";
  if(d<30) return "há "+d+" dias";
  return "há "+Math.floor(d/30)+" mês(es)";
}
function achState(id){
  const pt=playtime[id]||0, op=opens[id]||0;
  const st={"primeiro":pt>=1,"visitante":op>=3,"explorador":pt>=10,"dedicado":pt>=30,"veterano":pt>=60};
  st["perfeccionista"]=Object.values(st).filter(Boolean).length>=5;
  return st;
}
function checkAchievements(id){
  const it=byId(id); if(!it) return;
  const st=achState(id);
  ACH_T.forEach(a=>{
    const key=id+":"+a.k;
    if(st[a.k] && !unlockedAch.has(key)){
      unlockedAch.add(key); saveState();
      pushNotif("i-trophy",`Conquista desbloqueada em <b>${it.title}</b>: ${a.n}`);
      toast(`<svg class="ic sm"><use href="#i-trophy"/></svg> Conquista: <b>${a.n}</b> em ${it.title}`);
    }
  });
}
function renderAch(it){
  const el=$("#gAch"); if(!el||!it) return;
  const st=achState(it.id); const done=Object.values(st).filter(Boolean).length;
  const c=$("#gAchCount"); if(c) c.textContent=`· ${done}/${ACH_T.length} desbloqueadas`;
  el.innerHTML=ACH_T.map(a=>{
    const un=st[a.k];
    return `<div class="ach ${un?"":"locked"}" title="${un?"Desbloqueada":"Bloqueada"}"><svg class="ic"><use href="#${un?a.ic:"i-trophy"}"/></svg><strong>${a.n}</strong><p>${a.d.split("{g}").join(it.title)}</p><p style="margin-top:5px;font-weight:700;color:${un?"var(--green)":"var(--muted)"}">${un?"DESBLOQUEADA":"BLOQUEADA"}</p></div>`;
  }).join("");
}
function seedReviews(id){
  let h=0; for(const ch of id) h=(h*31+ch.charCodeAt(0))>>>0;
  const out=[], used=new Set();
  for(let i=0;i<3;i++){ let idx=(h+i*2)%REVIEW_POOL.length; while(used.has(idx)) idx=(idx+1)%REVIEW_POOL.length; used.add(idx); out.push(REVIEW_POOL[idx]); }
  return out;
}
function renderReviews(it){
  const box=$("#gReviews"); if(!box||!it) return;
  const items=[];
  const mine=userReviews[it.id];
  if(mine) items.push({a:"Você",t:mine.text,r:mine.rate,h:0,mine:true,key:it.id+":mine"});
  seedReviews(it.id).forEach((r,idx)=>items.push({a:r.a,t:r.t,r:r.r,h:r.h,mine:false,key:it.id+"-"+idx}));
  box.innerHTML=items.map(rv=>{
    const voted=helpfulVotes.has(rv.key);
    return `<div class="review-item ${rv.mine?"mine":""}"><div class="review-head"><strong>${rv.a}</strong><span class="stars">${"★".repeat(rv.r)}<span style="color:#cbd5c9">${"★".repeat(5-rv.r)}</span></span><span class="dl-queue-tag">${rv.r>=4?"Recomendo":"Não recomendo"}</span></div><p>${rv.t}</p><button class="mini-btn" data-helpful="${rv.key}"><svg class="ic xs"><use href="#i-check"/></svg> Útil (${rv.h+(voted?1:0)})</button></div>`;
  }).join("");
}
function fillSummary(it){
  const el=$("#gSummary"); if(!el||!it) return;
  const pt=playtime[it.id]||0;
  if(pt<=0 && !lastPlayed[it.id]){ el.classList.add("hidden"); el.innerHTML=""; return; }
  const st=achState(it.id); const done=Object.values(st).filter(Boolean).length;
  const sess=playingNow&&playingNow.id===it.id? `<span><b>Sessão em andamento…</b></span>`:"";
  el.classList.remove("hidden");
  el.innerHTML=`<span><svg class="ic sm"><use href="#i-clock"/></svg> Tempo total: <b>${fmtPlaytime(pt)}</b></span><span>Última vez: <b>${relTime(lastPlayed[it.id])}</b></span><span><svg class="ic sm"><use href="#i-trophy"/></svg> Conquistas: <b>${done}/${ACH_T.length}</b></span>${sess}`;
}
function fillGameExtras(it){
  if(!it) return;
  fillSummary(it); renderAch(it); renderReviews(it); updatePlayButtons(); renderTags(it); renderSimilar(it); updateCaptureBtn(); prependUserShots(it);
  const mine=userReviews[it.id];
  const ta=$("#gReviewText"), sel=$("#gReviewRate");
  if(ta) ta.value=mine? mine.text : "";
  if(sel&&mine) sel.value=String(mine.rate);
}
function updatePlayButtons(){
  const gp=$("#gPlay"), gu=$("#gUninstall"); if(!gp) return;
  const it=byId(activeGameTab);
  if(!it){ gp.classList.add("hidden"); if(gu) gu.classList.add("hidden"); return; }
  const inst=library.has(it.id);
  gp.classList.toggle("hidden", !inst);
  if(gu) gu.classList.toggle("hidden", !inst);
  if(inst){
    const isPlaying=playingNow&&playingNow.id===it.id;
    gp.classList.toggle("playing", !!isPlaying);
    const lbl=it.type==="game"?"JOGAR":it.type==="app"?"ABRIR":"ATIVAR MOD";
    gp.innerHTML=isPlaying? `<svg class="ic"><use href="#i-pause"/></svg> PARAR · ${playingNow.mins} min` : `<svg class="ic"><use href="#i-play"/></svg> ${lbl}`;
  }
  updateCaptureBtn();
}
function setUserStatus(){
  const el=$("#userStatus"); if(!el) return;
  if(playingNow){ const it=byId(playingNow.id); el.textContent="jogando "+(it?it.title:""); el.style.color=""; }
  else { const st=statusObj(); el.textContent=st.label.toLowerCase()+" · conta local"; el.style.color=st.color; }
}
let playTimer=null;
function launchGame(id){
  const it=byId(id); if(!it) return;
  if(playingNow && playingNow.id===id){ stopSession(true); return; }
  if(playingNow) stopSession(false);
  if(!library.has(id)){ toast(`Baixe <b>${it.title}</b> primeiro — leva só alguns segundos!`); return; }
  playingNow={id,mins:0};
  lastPlayed[id]=Date.now(); saveState();
  toast(it.type==="mod"? `Mod <b>${it.title}</b> ativado! Boa jogatina.` : `<b>${it.title}</b> ${it.type==="game"?"rodando":"aberto"}! (clique no botão de novo para encerrar a sessão)`);
  setUserStatus(); updatePlayButtons(); renderContinue();
  playTimer=setInterval(()=>{
    playtime[id]=(playtime[id]||0)+1;
    if(playingNow) playingNow.mins++;
    lastPlayed[id]=Date.now(); saveState(); checkAchievements(id); if(Math.random()<0.35) earnCard(id);
    updatePlayButtons();
    if(currentPage==="game"&&activeGameTab===id){ fillSummary(it); renderAch(it); }
  },8000);
}
function stopSession(manual){
  if(!playingNow) return;
  const id=playingNow.id, mins=playingNow.mins, it=byId(id);
  clearInterval(playTimer); playTimer=null; playingNow=null;
  saveState(); setUserStatus(); updatePlayButtons();
  if(it&&mins>=2) pushNotif("i-clock",`Sessão em <b>${it.title}</b>: ${mins} min registrados no histórico.`);
  toast(`Sessão de <b>${it?it.title:""}</b> encerrada · ${mins} min jogados.`);
  renderContinue(); renderLibrary();
}
function renderContinue(){
  const wrap=$("#continueWrap"), row=$("#continueRow"); if(!wrap||!row) return;
  const list=CATALOG.filter(x=>library.has(x.id)).sort((a,b)=>(lastPlayed[b.id]||0)-(lastPlayed[a.id]||0));
  wrap.classList.toggle("hidden", list.length===0);
  row.innerHTML=list.slice(0,8).map(it=>{
    const st=achState(it.id); const done=Object.values(st).filter(Boolean).length;
    const pct=Math.round(done/ACH_T.length*100);
    const pt=playtime[it.id]||0;
    const lbl=it.type==="game"?"JOGAR":it.type==="app"?"ABRIR":"ATIVAR";
    return `<article class="card cont-card"><div class="card-cover" data-open="${it.id}"><img src="${IMG[it.img]}" style="object-position:${it.pos||'50% 50%'}" alt="${it.title}" loading="lazy" decoding="async"/><span class="free-tag">${pt>0?"RECENTE":"INSTALADO"}</span></div><div class="card-body"><h4>${it.title}</h4><p>${pt>0?`${fmtPlaytime(pt)} jogados · ${relTime(lastPlayed[it.id])}`:"Pronto para jogar"}</p><div class="cont-prog"><span style="width:${pct}%"></span></div><button class="btn btn-primary wide-btn" data-play="${it.id}"><svg class="ic sm"><use href="#i-play"/></svg> ${lbl}</button></div></article>`;
  }).join("");
}
function renderFriends(){
  const el=$("#friendsRow"); if(!el) return;
  el.innerHTML=FRIENDS.map(f=>{
    const it=byId(f.g); if(!it) return "";
    return `<div class="friend-row" data-open="${it.id}"><span class="friend-av">${f.n.charAt(0)}</span><div><strong>${f.n}</strong><p>${f.s} · <b>${it.title}</b> — ${f.a}</p></div><button class="mini-btn" data-open="${it.id}"><svg class="ic xs"><use href="#i-play"/></svg> Ver</button></div>`;
  }).join("");
}
function pushNotif(icon,text){
  notifs.unshift({icon,text,ts:Date.now(),read:false});
  if(notifs.length>40) notifs.length=40;
  saveState(); renderNotifs();
}
function renderNotifs(){
  const badge=$("#notifBadge"), panel=$("#notifPanel"); if(!badge||!panel) return;
  const unread=notifs.filter(n=>!n.read).length;
  badge.textContent=unread; badge.classList.toggle("hidden", unread===0);
  panel.innerHTML=`<div class="notif-head">Notificações</div>`+(notifs.length? notifs.map(n=>`<div class="notif-item"><svg class="ic"><use href="#${n.icon}"/></svg><div>${n.text}<small>${relTime(n.ts)}</small></div></div>`).join("") : `<div class="notif-empty">Nenhuma notificação por aqui… ainda.</div>`);
}
const _nb=$("#notifBtn");
if(_nb) _nb.addEventListener("click",e=>{
  e.stopPropagation();
  const panel=$("#notifPanel"); if(!panel) return;
  const opening=panel.classList.contains("hidden");
  panel.classList.toggle("hidden");
  if(opening){ notifs.forEach(n=>n.read=true); saveState(); renderNotifs(); }
});
document.addEventListener("click",e=>{
  if(!e.target.closest(".notif-wrap")){ const pn=$("#notifPanel"); if(pn) pn.classList.add("hidden"); }
});
const _gp=$("#gPlay");
if(_gp) _gp.addEventListener("click",()=>{ if(activeGameTab) launchGame(activeGameTab); });
const _gu=$("#gUninstall");
if(_gu) _gu.addEventListener("click",()=>{
  const it=byId(activeGameTab); if(!it) return;
  if(confirmOn && !_gu.dataset.armed){
    _gu.dataset.armed="1"; _gu.innerHTML="Confirmar desinstalação?";
    setTimeout(()=>{ delete _gu.dataset.armed; _gu.innerHTML='<svg class="ic sm"><use href="#i-trash"/></svg> Desinstalar'; },2600);
    return;
  }
  if(playingNow&&playingNow.id===it.id) stopSession(false);
  library.delete(it.id); saveState();
  toast(`<b>${it.title}</b> desinstalado da biblioteca.`);
  refreshAllButtons(); updateGameButtons();
});
const _gra=$("#gReviewAdd");
if(_gra) _gra.addEventListener("click",()=>{
  const it=byId(activeGameTab); if(!it) return;
  const ta=$("#gReviewText"); const txt=ta? ta.value.trim() : "";
  if(txt.length<3){ toast("Escreva um pouquinho sobre o jogo primeiro!"); return; }
  userReviews[it.id]={text:txt,rate:+($("#gReviewRate").value||5),ts:Date.now()};
  saveState(); renderReviews(it);
  pushNotif("i-tag",`Você avaliou <b>${it.title}</b>. Obrigado por compartilhar!`);
  toast(`Avaliação de <b>${it.title}</b> publicada!`);
});
const _ls=$("#libSort");
if(_ls) _ls.addEventListener("change",()=>{ libSortVal=_ls.value; renderLibrary(); });
const _lc=$("#libCollections");
if(_lc) _lc.addEventListener("click",e=>{
  const chip=e.target.closest("[data-coll]");
  if(chip){ libCollection=chip.dataset.coll; renderLibrary(); }
});
if(!notifs.length){
  notifs=[
    {icon:"i-sprout",text:"Bem-vindo à <b>v1.8.0</b>: fila de downloads, conquistas, avaliações da comunidade e notificações!",ts:Date.now(),read:false},
    {icon:"i-refresh",text:"A Broto v1.8.0 chegou — com a barra superior preenchendo a tela toda.",ts:Date.now()-3600e3,read:false}
  ];
  saveState();
}
renderNotifs();


/* ================= V1.9: STATUS, CARTINHAS, PERFIL, BIG PICTURE, BUSCA ================= */
const USER_STATUSES=[
 {id:"online",label:"Online",color:"#8ee06a"},
 {id:"busy",label:"Ocupado",color:"#f5c542"},
 {id:"away",label:"Ausente",color:"#aab4c4"},
 {id:"offline",label:"Offline",color:"#ff7a7a"},
];
function statusObj(){ return USER_STATUSES.find(x=>x.id===userStatusMode)||USER_STATUSES[0]; }
function cycleStatus(){
  const i=USER_STATUSES.findIndex(x=>x.id===userStatusMode);
  userStatusMode=USER_STATUSES[(i+1)%USER_STATUSES.length].id;
  safeSet("broto_status",userStatusMode);
  setUserStatus(); renderDock();
  toast(userStatusMode==="offline"? "Você ficou <b>offline</b> — downloads pausados." : `Seu status agora é <b>${statusObj().label}</b>`);
  if(userStatusMode!=="offline") ensureDlTimer();
}
const _us=$("#userStatus");
if(_us) _us.addEventListener("click",cycleStatus);
setUserStatus();

function earnCard(id){
  const it=byId(id); if(!it) return;
  const r=Math.random();
  const rarity=r<0.6?"comum":r<0.9?"incomum":"rara";
  cards.push({g:id,r:rarity,ts:Date.now()});
  saveState();
  if(rarity==="rara"){
    toast(`<svg class="ic sm"><use href="#i-trophy"/></svg> Cartinha <b>RARA</b> de ${it.title}! Veja no seu perfil.`);
    pushNotif("i-trophy",`Cartinha <b>rara</b> de <b>${it.title}</b> no seu inventário!`);
  } else if(rarity==="incomum"){
    pushNotif("i-trophy",`Cartinha incomum de <b>${it.title}</b> obtida.`);
  }
}
function tagsFor(it){
  const base=[it.cat, it.type==="game"?"Jogo":it.type==="app"?"Ferramenta":"Mod", it.size<=60?"Leve":"Gigante", "Grátis"];
  if(it.lang) base.push(it.lang);
  return [...new Set(base)];
}
function renderTags(it){
  const el=$("#gTags"); if(!el||!it) return;
  el.innerHTML=tagsFor(it).map(t=>`<button class="tag-chip" data-tag="${t}">#${t}</button>`).join("");
}
function renderSimilar(it){
  const el=$("#gSimilar"); if(!el||!it) return;
  const sim=CATALOG.filter(x=>x.id!==it.id&&x.cat===it.cat).sort((a,b)=>b.downloads-a.downloads).slice(0,6);
  el.innerHTML=sim.length? sim.map(x=>`<div class="similar-card" data-open="${x.id}"><img src="${IMG[x.img]}" style="object-position:${x.pos||'50% 50%'}" alt="${x.title}" loading="lazy" decoding="async"/><div class="sim-body"><h5>${x.title}</h5><p>★ ${x.rating.toFixed(1)} · ${fmtDL(x.downloads)} downloads</p></div></div>`).join("") : `<p style="color:var(--muted)">Sem similares nesta categoria ainda.</p>`;
}
function updateCaptureBtn(){
  const b=$("#gCaptureBtn"); if(!b) return;
  b.classList.toggle("hidden", !(playingNow && activeGameTab===playingNow.id));
}
function prependUserShots(it){
  const box=$("#gShots"); if(!box||!it) return;
  const mine=userShots[it.id]||[];
  if(mine.length) box.innerHTML=mine.map(src=>`<div class="user-shot"><img src="${src}" data-shot="1" alt="Sua captura de ${it.title}"/><span class="user-shot-tag">SUA CAPTURA</span></div>`).join("")+box.innerHTML;
}
function captureMoment(id){
  const it=byId(id); if(!it) return;
  const pool=[IMG[it.img],...IMG_LIST.filter(u=>u!==IMG[it.img])];
  const src=pool[Math.floor(Math.random()*pool.length)];
  userShots[id]=[src,...(userShots[id]||[])].slice(0,6);
  saveState();
  toast(`Captura salva na galeria de <b>${it.title}</b>!`);
  fillGamePage(it);
}
const _cap=$("#gCaptureBtn");
if(_cap) _cap.addEventListener("click",()=>{ if(activeGameTab) captureMoment(activeGameTab); });
document.addEventListener("click",e=>{
  const tg=e.target.closest("[data-tag]"); if(!tg) return;
  const t=tg.dataset.tag, gs=$("#globalSearch");
  if(GAME_CATS.includes(t)){ if(gs) gs.value=""; currentCat=t; switchPage("games"); }
  else { if(gs) gs.value=t; switchPage("games"); }
});

/* perfil + distintivos */
function renderProfile(){
  const box=$("#profileBody"); if(!box) return;
  const totalAch=unlockedAch.size, achMax=CATALOG.length*6;
  const totalMin=Object.values(playtime).reduce((a,b)=>a+b,0);
  const lvl=1+Math.floor(totalAch/12)+Math.floor(cards.length/20);
  const byGame={}; cards.forEach(c=>{ byGame[c.g]=(byGame[c.g]||0)+1; });
  const badges=Object.entries(byGame).map(([g,n])=>({it:byId(g),n})).filter(x=>x.it).sort((a,b)=>b.n-a.n);
  const rc={comum:0,incomum:0,rara:0}; cards.forEach(c=>{ if(rc[c.r]!==undefined) rc[c.r]++; });
  const shotsN=Object.values(userShots).reduce((a,v)=>a+v.length,0);
  const st=statusObj();
  const playingTxt=playingNow? " · jogando "+(byId(playingNow.id)||{}).title : "";
  box.innerHTML=`
   <div class="profile-head">
     <div class="profile-av"><img src="images/sprout.png" alt=""/></div>
     <div><h2>Visitante</h2><p>conta local broto · status <b style="color:${st.color}">${st.label}</b>${playingTxt}</p><span class="level-pill">NÍVEL ${lvl}</span></div>
   </div>
   <div class="stat-grid">
     <div class="stat-box"><strong>${totalAch}/${achMax}</strong><small>Conquistas</small></div>
     <div class="stat-box"><strong>${cards.length}</strong><small>Cartinhas</small></div>
     <div class="stat-box"><strong>${fmtPlaytime(totalMin)}</strong><small>Tempo de jogo</small></div>
     <div class="stat-box"><strong>${library.size}</strong><small>Na biblioteca</small></div>
     <div class="stat-box"><strong>${shotsN}</strong><small>Capturas</small></div>
     <div class="stat-box"><strong>${wishlist.size}</strong><small>Favoritos</small></div>
   </div>
   <h4>Distintivos (cartinhas por jogo)</h4>
   ${badges.length? badges.map(b=>`<div class="badge-row"><div class="badge-top"><span><b>${b.it.title}</b></span><span>${Math.min(b.n,9)}/9${b.n>=9?" · DISTINTIVO COMPLETO":""}</span></div><div class="badge-bar"><span style="width:${Math.min(100,b.n/9*100)}%"></span></div></div>`).join("") : `<p style="color:var(--muted)">Nenhuma cartinha ainda — jogue qualquer jogo da biblioteca para ganhar a primeira!</p>`}
   <h4>Inventário de cartinhas</h4>
   <div class="rarity-row"><span class="rarity-chip r-comum">Comum · ${rc.comum}</span><span class="rarity-chip r-incomum">Incomum · ${rc.incomum}</span><span class="rarity-chip r-rara">Rara · ${rc.rara}</span></div>`;
  $("#profileModal").classList.remove("hidden");
}
const _av=$("#avatarBtn");
if(_av) _av.addEventListener("click",renderProfile);
$$("[data-close-profile]").forEach(el=>el.addEventListener("click",()=>$("#profileModal").classList.add("hidden")));

/* busca com sugestoes */
function normTxt(t){ return (t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""); }
const _gs=$("#globalSearch"), _sug=$("#searchSuggest");
function renderSuggest(){
  if(!_sug||!_gs) return;
  const q=normTxt(_gs.value.trim());
  if(q.length<2){ _sug.classList.add("hidden"); _sug.innerHTML=""; return; }
  const m=CATALOG.filter(x=>normTxt(x.title+" "+x.cat).includes(q)).slice(0,6);
  if(!m.length){ _sug.classList.add("hidden"); return; }
  _sug.innerHTML=m.map(x=>`<div class="suggest-row" data-open="${x.id}"><img src="${IMG[x.img]}" alt=""/><div><strong>${x.title}</strong><small>${x.cat} · ${fmtDL(x.downloads)} downloads</small></div></div>`).join("");
  _sug.classList.remove("hidden");
}
if(_gs){
  _gs.addEventListener("input",renderSuggest);
  _gs.addEventListener("focus",renderSuggest);
  _gs.addEventListener("blur",()=>setTimeout(()=>_sug&&_sug.classList.add("hidden"),180));
  _gs.addEventListener("keydown",e=>{ if(e.key==="Escape"&&_sug) _sug.classList.add("hidden"); });
}

/* Big Picture */
let bpOpen=false, bpIndex=0, bpItems=[];
function renderBP(){
  const lib=CATALOG.filter(x=>library.has(x.id)).sort((a,b)=>(lastPlayed[b.id]||0)-(lastPlayed[a.id]||0));
  const trend=[...CATALOG].sort((a,b)=>b.downloads-a.downloads);
  const seen=new Set(); bpItems=[];
  [...lib,...trend].forEach(x=>{ if(!seen.has(x.id)&&bpItems.length<12){ seen.add(x.id); bpItems.push(x); } });
  const grid=$("#bpGrid"); if(!grid) return;
  grid.innerHTML=bpItems.map((x,i)=>`<div class="bp-tile" data-bp="${i}"><img src="${IMG[x.img]}" style="object-position:${x.pos||'50% 50%'}" alt=""/><span class="bp-now">${library.has(x.id)?(x.type==="game"?"JOGAR":x.type==="app"?"ABRIR":"ATIVAR"):"VER NA LOJA"}</span><div class="bp-meta"><strong>${x.title}</strong><small>${x.cat} · ★ ${x.rating.toFixed(1)} · ${fmtDL(x.downloads)}</small></div></div>`).join("");
  bpIndex=0; markBP();
}
function markBP(){
  $$(".bp-tile").forEach((t,i)=>t.classList.toggle("focused", i===bpIndex));
  const el=document.querySelector(`.bp-tile[data-bp="${bpIndex}"]`);
  if(el) el.scrollIntoView({block:"nearest"});
  const now=bpItems[bpIndex];
  const h=$("#bpNowTitle"); if(h&&now) h.textContent=now.title;
}
function openBP(){ bpOpen=true; const bp=$("#bigPicture"); if(bp) bp.classList.remove("hidden"); renderBP(); }
function closeBP(){ bpOpen=false; const bp=$("#bigPicture"); if(bp) bp.classList.add("hidden"); }
function bpActivate(){
  const it=bpItems[bpIndex]; if(!it) return;
  closeBP();
  if(library.has(it.id)&&it.type!=="mod") launchGame(it.id); else openGameTab(it.id);
}
const _bp=$("#bpBtn");
if(_bp) _bp.addEventListener("click",openBP);
const _bpc=$("#bpCloseBtn");
if(_bpc) _bpc.addEventListener("click",closeBP);
const _bpg=$("#bpGrid");
if(_bpg) _bpg.addEventListener("click",e=>{ const t=e.target.closest("[data-bp]"); if(t){ bpIndex=+t.dataset.bp; markBP(); bpActivate(); } });
document.addEventListener("keydown",e=>{
  if(!bpOpen) return;
  const tiles=$$(".bp-tile"); if(!tiles.length) return;
  const top0=tiles[0].offsetTop;
  const cols=Math.max(1,tiles.filter(t=>t.offsetTop===top0).length);
  if(e.key==="ArrowRight") bpIndex=Math.min(bpItems.length-1,bpIndex+1);
  else if(e.key==="ArrowLeft") bpIndex=Math.max(0,bpIndex-1);
  else if(e.key==="ArrowDown") bpIndex=Math.min(bpItems.length-1,bpIndex+cols);
  else if(e.key==="ArrowUp") bpIndex=Math.max(0,bpIndex-cols);
  else if(e.key==="Enter"){ e.preventDefault(); bpActivate(); return; }
  else if(e.key==="Escape"){ closeBP(); return; }
  else return;
  e.preventDefault(); markBP();
});

applySettings();
window.addEventListener("scroll",()=>{ const tw=document.getElementById("topWrap"); if(tw) tw.classList.toggle("scrolled", window.scrollY>8); }, {passive:true});
renderHome(); renderLibrary(); showHero(0);
/* resto da home so monta quando o usuario comeca a descer a pagina */
if("IntersectionObserver" in window){
  const io = new IntersectionObserver(es=>{ es.forEach(en=>{ if(en.isIntersecting){ renderHomeRest(); io.disconnect(); } }); }, {rootMargin:"700px"});
  io.observe(document.getElementById("bigGrid"));
  setTimeout(()=>{ renderHomeRest(); io.disconnect(); }, 2500);
}else{
  setTimeout(renderHomeRest, 800);
}
if(safeGet("broto_splash")==="0"){
  $("#setSplash").checked=false;
  $("#splash").classList.add("done"); $("#app").classList.remove("hidden-init");
}else{
  runSplash();
}
