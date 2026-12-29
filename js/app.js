/* ================= BROTO — Loja Open Source ================= */
const IMG = {
  gears:"images/gears.jpg", cubes:"images/cubes.jpg", pillars:"images/pillars.jpg",
  frost:"images/frost.jpg", train:"images/train.jpg", terrain:"images/terrain.jpg"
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
  features:["Tiles novos para tudo no jogo","Mais fácil de enxergar o mundo","Performance continua ótima","Arte sob CC BY-SA"]}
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
let downloads = {}; // id -> {pct,paused,done,timer}
let currentPage = "home";
let currentCat = "Todos";
let currentDetailId = null;
let heroIndex = 0;
const FEATURED = ["mindustry","openmw","openttd"];
const $ = s=>document.querySelector(s);
const $$ = s=>[...document.querySelectorAll(s)];
const byId = id=>CATALOG.find(x=>x.id===id);
const fmtDL = n=> n>=1e6 ? (n/1e6).toFixed(1).replace(".0","")+"M" : n>=1e3 ? Math.round(n/1e3)+"k" : n;
const fmtSize = mb=> mb>=1024 ? (mb/1024).toFixed(1).replace(".0","")+" GB" : mb+" MB";
const starsHTML = r=>"★".repeat(Math.round(r)) + `<span style="color:#cbd5c9">${"★".repeat(5-Math.round(r))}</span> ${r.toFixed(1)}`;
function saveState(){
  safeSet("broto_library", JSON.stringify([...library]));
  safeSet("broto_wish", JSON.stringify([...wishlist]));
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
      <div class="card-meta"><span class="stars">${starsHTML(item.rating)}</span><span>${item.cat}</span></div>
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
  const list = CATALOG.filter(x=>library.has(x.id));
  $("#libraryEmpty").classList.toggle("hidden", list.length>0);
  const grid = $("#libraryGrid");
  grid.classList.toggle("hidden", list.length===0);
  grid.innerHTML = list.map(libCardHTML).join("");
  $("#libBadge").textContent = list.length;
  $("#topLibCount").textContent = list.length;
}
function renderUpdates(){
  const U = [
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
  $("#heroKicker").textContent = ["★ Destaque da semana · Estratégia / Fábrica","★ RPG clássico · Engine open source","★ Simulação · Só 52 MB"][i];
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
}
function openGameTab(id){
  const it=byId(id); if(!it) return;
  if(currentPage!=="game") lastPageBeforeGame=currentPage;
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
function startDownload(id){
  const it = byId(id); if(!it) return;
  if(library.has(id)){ toast(`<b>${it.title}</b> já está na sua Biblioteca!`); switchPage("library"); return; }
  if(downloads[id] && !downloads[id].done){ toast(`<b>${it.title}</b> já está baixando… veja o painel abaixo.`); return; }
  downloads[id] = {pct:0, paused:false, done:false, speed:(2+Math.random()*5), timer:null};
  $("#downloadDock").classList.remove("hidden");
  $("#downloadDock").classList.remove("closed");
  toast(`Baixando <b>${it.title}</b> (${fmtSize(it.size)}) — código-fonte incluso!`);
  downloads[id].timer = setInterval(()=>{
    const d = downloads[id]; if(!d) return;
    if(!d.paused){
      d.pct = Math.min(100, d.pct + d.speed*(0.7+Math.random()*0.7));
      if(d.pct>=100){
        clearInterval(d.timer); d.done=true;
        library.add(id); saveState();
        it.downloads++;
        toast(`<b>${it.title}</b> instalado! Ele brotou na sua Biblioteca.`);
        refreshAllButtons();
      }
    }
    renderDock();
  }, 220);
  renderDock();
}
function renderDock(){
  const ids = Object.keys(downloads);
  const dock = $("#downloadDock");
  if(!ids.length){ dock.classList.add("hidden"); return; }
  const active = ids.filter(id=>!downloads[id].done).length;
  $("#dockSummary").textContent = active ? active+" baixando…" : "tudo pronto";
  $("#dockList").innerHTML = ids.map(id=>{
    const it=byId(id), d=downloads[id];
    const mbDone = (it.size*d.pct/100).toFixed(it.size>=100?0:1);
    return `<div class="dl-item">
      <div class="dl-top"><strong>${it.title}</strong>
      ${d.done?`<span class="dl-done"><svg class="ic xs"><use href="#i-check"/></svg> Concluído</span>`:`<span class="dl-pct">${Math.floor(d.pct)}%</span>`}</div>
      <div class="dl-bar"><span style="width:${d.pct}%"></span></div>
      <div class="dl-meta"><span>${d.done?"Na biblioteca":`${mbDone} / ${fmtSize(it.size)} · ${d.paused?"pausado":(8+d.speed*4).toFixed(0)+" MB/s"}`}</span>
      <span class="dl-actions">
        ${d.done?`<button class="mini-btn" data-play="${it.id}"><svg class="ic xs"><use href="#i-play"/></svg> Jogar</button><button class="mini-btn" data-closedl="${it.id}"><svg class="ic xs"><use href="#i-x"/></svg></button>`
                :`<button class="mini-btn" data-pausedl="${it.id}">${d.paused?'<svg class="ic xs"><use href="#i-play"/></svg> Continuar':'<svg class="ic xs"><use href="#i-pause"/></svg> Pausar'}</button><button class="mini-btn" data-canceldl="${it.id}">Cancelar</button>`}
      </span></div></div>`;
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
  if(pauseBtn){ const d=downloads[pauseBtn.dataset.pausedl]; if(d){d.paused=!d.paused; renderDock();} return; }
  if(cancelBtn){ const id=cancelBtn.dataset.canceldl; if(downloads[id]?.timer)clearInterval(downloads[id].timer); delete downloads[id]; renderDock(); toast("Download cancelado."); return; }
  if(closeDl){ delete downloads[closeDl.dataset.closedl]; renderDock(); return; }
  if(play){ const it=byId(play.dataset.play); toast(it.type==="mod"?`Mod <b>${it.title}</b> ativado! Boa jogatina `:`▶ Abrindo <b>${it.title}</b>… (no app .exe, o jogo baixado abre aqui)`); return; }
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
