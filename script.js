/* ==========================================================
   Lunar Neko · scripts
   ========================================================== */

/* ----------------------------------------------------------
   PROJETOS
   Para adicionar um projeto, copie um bloco abaixo e edite.
   tipo:   "jogo" ou "software"
   status: "dev" (em desenvolvimento), "breve" (em breve) ou "lancado"
   imagem: caminho da capa, ex. "assets/projetos/meu-jogo.png"
           (deixe vazio para usar a capa padrão com o logo)
   foco:   parte da imagem que aparece no card, ex. "center 70%" (opcional)
   reserva: imagem usada se a principal não carregar (opcional)
   pagina: página exclusiva do projeto, ex. "projetos/meu-jogo.html"
   traducoes: nome/descricao/tags em outros idiomas (en, es, ja, zh).
              O que faltar aparece em português.
   ---------------------------------------------------------- */
const GJ = "https://m.gjcdn.net/game-screenshot/";

/* ----------------------------------------------------------
   IDIOMAS
   O site principal é em português. As versões traduzidas ficam em
   /en/, /es/, /ja/ e /zh/ e são geradas por tools/i18n/build.py.
   LANG é o idioma da página atual; ROOT é a raiz do site (onde está este arquivo).
   ---------------------------------------------------------- */
const LANG = (document.documentElement.lang || "pt").slice(0, 2).toLowerCase();
const ROOT = new URL(".", (document.currentScript && document.currentScript.src) || location.href).href;
const LANG_NAMES = { pt: "Português", en: "English", es: "Español", ja: "日本語", zh: "中文" };
const UI = {
  pt: { status: { dev: "Em desenvolvimento", breve: "Em breve", lancado: "Lançado" }, tipo: { jogo: "Jogo", software: "Software" },
        capa: "Capa de", conhecer: "Conhecer o projeto →", embreve: "Em breve ✦", proxima: "Próxima estrela",
        proximaTexto: "Novos jogos e softwares estão a caminho. Fique de olho no nosso Discord!",
        abrir: "Abrir menu", fechar: "Fechar menu", lbFechar: "Fechar", lbAnt: "Anterior", lbProx: "Próxima",
        visitas: "visitas", idioma: "Idioma", sugestao: "Este site também está em português.", trocar: "Ver em português" },
  en: { status: { dev: "In development", breve: "Coming soon", lancado: "Released" }, tipo: { jogo: "Game", software: "Software" },
        capa: "Cover of", conhecer: "See the project →", embreve: "Coming soon ✦", proxima: "Next star",
        proximaTexto: "New games and software are on the way. Keep an eye on our Discord!",
        abrir: "Open menu", fechar: "Close menu", lbFechar: "Close", lbAnt: "Previous", lbProx: "Next",
        visitas: "visits", idioma: "Language", sugestao: "This site is also available in English.", trocar: "View in English" },
  es: { status: { dev: "En desarrollo", breve: "Próximamente", lancado: "Lanzado" }, tipo: { jogo: "Juego", software: "Software" },
        capa: "Portada de", conhecer: "Conocer el proyecto →", embreve: "Próximamente ✦", proxima: "Próxima estrella",
        proximaTexto: "Nuevos juegos y software están en camino. ¡No pierdas de vista nuestro Discord!",
        abrir: "Abrir menú", fechar: "Cerrar menú", lbFechar: "Cerrar", lbAnt: "Anterior", lbProx: "Siguiente",
        visitas: "visitas", idioma: "Idioma", sugestao: "Este sitio también está en español.", trocar: "Ver en español" },
  ja: { status: { dev: "開発中", breve: "近日公開", lancado: "公開中" }, tipo: { jogo: "ゲーム", software: "ソフトウェア" },
        capa: "カバー画像：", conhecer: "プロジェクトを見る →", embreve: "近日公開 ✦", proxima: "次の星",
        proximaTexto: "新しいゲームやソフトウェアを準備中です。Discordをチェックしてね！",
        abrir: "メニューを開く", fechar: "メニューを閉じる", lbFechar: "閉じる", lbAnt: "前へ", lbProx: "次へ",
        visitas: "回の訪問", idioma: "言語", sugestao: "このサイトは日本語でもご覧いただけます。", trocar: "日本語で見る" },
  zh: { status: { dev: "开发中", breve: "即将推出", lancado: "已发布" }, tipo: { jogo: "游戏", software: "软件" },
        capa: "封面：", conhecer: "查看项目 →", embreve: "即将推出 ✦", proxima: "下一颗星",
        proximaTexto: "新的游戏和软件正在路上。记得关注我们的 Discord！",
        abrir: "打开菜单", fechar: "关闭菜单", lbFechar: "关闭", lbAnt: "上一张", lbProx: "下一张",
        visitas: "次访问", idioma: "语言", sugestao: "本网站也有中文版。", trocar: "查看中文版" }
};
const T = UI[LANG] || UI.pt;
const PROJETOS = [
  {
    nome: "As coisas que não dizemos",
    traducoes: {
      en: { nome: "The Things We Don't Say", descricao: "Our biggest project: a psychological visual novel for PC set in Governador Valadares, Brazil, about a newly graduated psychologist, his patients and the things we hide.", tags: ["Visual Novel", "Drama", "Psychological"] },
      es: { nome: "Las cosas que no decimos", descricao: "Nuestro mayor proyecto: una novela visual psicológica para PC ambientada en Governador Valadares, Brasil, sobre un psicólogo recién graduado, sus pacientes y las cosas que escondemos.", tags: ["Novela visual", "Drama", "Psicológico"] },
      ja: { nome: "言わないこと", descricao: "私たちの一番大きなプロジェクト。ブラジル・ガヴァナドール・ヴァラダレスを舞台に、新米心理士と患者たち、そして私たちが隠していることを描くPC向け心理ビジュアルノベル。", tags: ["ビジュアルノベル", "ドラマ", "心理"] },
      zh: { nome: "我们不说的事", descricao: "我们最大的项目：一款以巴西瓦拉达里斯州长城为舞台的 PC 心理视觉小说，讲述一位刚毕业的心理咨询师、他的来访者，以及我们藏在心底的事。", tags: ["视觉小说", "剧情", "心理"] }
    },
    tipo: "jogo",
    status: "dev",
    descricao: "Nosso maior projeto: uma visual novel psicológica para PC em Governador Valadares, MG, sobre um psicólogo recém-formado, suas pacientes e as coisas que escondemos.",
    tags: ["Visual Novel", "Drama", "Psicológico"],
    imagem: "assets/projetos/as-coisas-que-nao-dizemos/rio_doce.jpg",
    pagina: "projetos/as-coisas-que-nao-dizemos.html"
  },
  {
    nome: "Quando as cortinas se fecham",
    traducoes: {
      en: { descricao: "Mystery and paranormal investigation: an actress is murdered in the middle of a play, and it's up to you to find the killer. (Game in Portuguese)", tags: ["Mystery", "Puzzle", "Adventure"] },
      es: { descricao: "Misterio e investigación paranormal: una actriz es asesinada en plena obra y te toca descubrir quién es el asesino. (Juego en portugués)", tags: ["Misterio", "Puzle", "Aventura"] },
      ja: { descricao: "ミステリーと超常調査。舞台の最中に女優が殺され、犯人を突き止めるのはあなた。（ゲームはポルトガル語）", tags: ["ミステリー", "パズル", "アドベンチャー"] },
      zh: { descricao: "悬疑与超自然调查：一位女演员在演出中途遇害，找出凶手的任务交给了你。（游戏为葡萄牙语）", tags: ["悬疑", "解谜", "冒险"] }
    },
    tipo: "jogo",
    status: "lancado",
    descricao: "Mistério e investigação paranormal: uma atriz é assassinada no meio da peça e cabe a você descobrir quem é o assassino.",
    tags: ["Mistério", "Puzzle", "Aventura"],
    imagem: GJ + "1000/30245063-czazzymb-v4.webp",
    reserva: GJ + "200/30245063-czazzymb-v4.webp",
    pagina: "projetos/quando-as-cortinas-se-fecham.html"
  },
  {
    nome: "A cavaleira da távola redonda",
    traducoes: {
      en: { descricao: "Our very first game! A medieval RPG in which Saber sets out on a dangerous journey to prove she is worthy of the throne. (Game in Portuguese)", tags: ["RPG", "Action", "Adventure"] },
      es: { descricao: "¡Nuestro primer juego! Un RPG medieval en el que Saber emprende un viaje peligroso para demostrar que es digna del trono. (Juego en portugués)", tags: ["RPG", "Acción", "Aventura"] },
      ja: { descricao: "私たちの最初のゲーム！セイバーが王位にふさわしいことを証明するため、危険な旅に出る中世RPG。（ゲームはポルトガル語）", tags: ["RPG", "アクション", "アドベンチャー"] },
      zh: { descricao: "我们的第一款游戏！一款中世纪 RPG，Saber 踏上危险的旅程，证明自己配得上王位。（游戏为葡萄牙语）", tags: ["RPG", "动作", "冒险"] }
    },
    tipo: "jogo",
    status: "lancado",
    descricao: "Nosso primeiro jogo! Um RPG medieval em que Saber parte em uma jornada perigosa para provar que é digna do trono.",
    tags: ["RPG", "Ação", "Aventura"],
    imagem: GJ + "1000/5142220-ettbiv2k-v4.webp",
    reserva: GJ + "200/5142220-ettbiv2k-v4.webp",
    pagina: "projetos/a-cavaleira-da-tavola-redonda.html"
  },
  {
    nome: "Ficha Lunar",
    traducoes: {
      en: { descricao: "A free D&D 5e character sheet maker, built for your phone: everything comes pre-selected, just tap Next. No sign-up, no ads.", tags: ["D&D 5e", "Tabletop RPG", "Web app"] },
      es: { descricao: "Un creador de fichas de D&D 5e gratis, hecho para el móvil: todo viene preseleccionado, solo toca Siguiente. Sin registro y sin anuncios.", tags: ["D&D 5e", "Rol de mesa", "App web"] },
      ja: { descricao: "スマホで使える無料のD&D 5eキャラクターシート作成ツール。すべて選択済みなので「次へ」を押すだけ。登録不要・広告なし。（英語・スペイン語・ポルトガル語）", tags: ["D&D 5e", "TRPG", "Webアプリ"] },
      zh: { descricao: "免费的 D&D 5e 角色卡制作工具，专为手机设计：所有选项都已预选，只需点“下一步”。无需注册，没有广告。（支持葡萄牙语、英语、西班牙语）", tags: ["D&D 5e", "桌面角色扮演", "网页应用"] }
    },
    tipo: "software",
    status: "lancado",
    descricao: "Criador de ficha de D&D 5e grátis e feito para o celular: tudo já vem pré-escolhido, é só apertar Próximo. Sem cadastro e sem anúncios.",
    tags: ["D&D 5e", "RPG de mesa", "Web app"],
    imagem: "assets/projetos/ficha-lunar/divulgacao.jpg",
    foco: "left center",
    pagina: "projetos/ficha-lunar.html"
  },
  {
    nome: "Tsumiki Bot",
    traducoes: {
      en: { descricao: "A Discord bot like no other: PvP duels, minigames, shipping, music, anime search and much more to liven up your server. (Bot in Portuguese)", tags: ["Discord bot", "Minigames", "Anime"] },
      es: { descricao: "Un bot de Discord distinto a todo: duelos PvP, minijuegos, ship, música, búsqueda de animes y mucho más para animar tu servidor. (Bot en portugués)", tags: ["Bot de Discord", "Minijuegos", "Anime"] },
      ja: { descricao: "ほかにはないDiscordボット。PvP対戦、ミニゲーム、相性占い、音楽、アニメ検索など、サーバーを盛り上げる機能がいっぱい。（ボットはポルトガル語）", tags: ["Discordボット", "ミニゲーム", "アニメ"] },
      zh: { descricao: "与众不同的 Discord 机器人：PvP 对决、小游戏、CP 配对、音乐、动漫搜索等等，让你的服务器热闹起来。（机器人为葡萄牙语）", tags: ["Discord 机器人", "小游戏", "动漫"] }
    },
    tipo: "software",
    status: "lancado",
    descricao: "Um bot de Discord diferente de tudo: duelos PvP, minijogos, ship, busca de animes do Mal Traduzido e muito mais para animar o seu servidor.",
    tags: ["Bot de Discord", "Minijogos", "Anime"],
    imagem: "assets/projetos/tsumiki-bot.jpg",
    foco: "center 65%",
    pagina: "projetos/tsumiki-bot.html"
  }
];

const STATUS_LABEL = T.status;
const TIPO_LABEL = T.tipo;

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  const cards = PROJETOS.map(orig => {
    const p = Object.assign({}, orig, (orig.traducoes || {})[LANG]);
    const asset = u => /^https?:/.test(u) ? u : new URL(u, ROOT).href;
    const cover = p.imagem
      ? `<img src="${escapeHtml(asset(p.imagem))}" alt="${T.capa} ${escapeHtml(p.nome)}" loading="lazy"${p.reserva ? ` data-fallback="${escapeHtml(asset(p.reserva))}"` : ""}${p.foco ? ` style="object-position:${escapeHtml(p.foco)}"` : ""}>`
      : `<img class="placeholder" src="${ROOT}assets/logo-simbolo.png" alt="">`;
    const tag = p.pagina ? "a" : "article";
    const href = p.pagina ? ` href="${escapeHtml(p.pagina)}"` : "";
    return `
      <${tag} class="project reveal" data-tipo="${escapeHtml(p.tipo)}"${href}>
        <div class="project-cover">
          ${cover}
          <span class="badge">${TIPO_LABEL[p.tipo] || escapeHtml(p.tipo)}</span>
          <span class="status ${escapeHtml(p.status)}">${STATUS_LABEL[p.status] || ""}</span>
        </div>
        <div class="project-body">
          <h3>${escapeHtml(p.nome)}</h3>
          <p>${escapeHtml(p.descricao)}</p>
          <div class="tags">${(p.tags || []).map(t => `<span>${escapeHtml(t)}</span>`).join("")}</div>
          ${p.pagina ? `<span class="project-link">${T.conhecer}</span>` : `<span class="project-link" aria-disabled="true">${T.embreve}</span>`}
        </div>
      </${tag}>`;
  });

  // card "em breve" no final da lista
  cards.push(`
      <article class="project project-teaser reveal">
        <div class="project-cover">
          <img class="placeholder" src="${ROOT}assets/logo-simbolo.png" alt="">
        </div>
        <div class="project-body">
          <h3>${T.proxima}</h3>
          <p>${T.proximaTexto}</p>
          <span class="project-link" aria-disabled="true">${T.embreve}</span>
        </div>
      </article>`);
  grid.innerHTML = cards.join("");

  // contadores da seção "Sobre"
  const [lancados, emDev] = document.querySelectorAll(".stats strong[data-count]");
  lancados.dataset.count = PROJETOS.filter(p => p.status === "lancado").length;
  emDev.dataset.count = PROJETOS.filter(p => p.status !== "lancado").length;
}

function setupFilters() {
  const chips = document.querySelectorAll(".chip");
  chips.forEach(chip => chip.addEventListener("click", () => {
    chips.forEach(c => { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
    chip.classList.add("is-active");
    chip.setAttribute("aria-selected", "true");
    const f = chip.dataset.filter;
    document.querySelectorAll(".project:not(.project-teaser)").forEach(card => {
      card.classList.toggle("is-hidden", f !== "todos" && card.dataset.tipo !== f);
    });
  }));
}

/* ---------- céu estrelado animado ---------- */
function startSky() {
  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const colors = ["#ffffff", "#ffd6f0", "#ff8fd0", "#d9a0ff", "#b57cff"];
  let stars = [], sparkles = [], shooting = null, w, h, dpr;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
    const n = Math.round((innerWidth * innerHeight) / 4500);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: (Math.random() * 1.2 + 0.2) * dpr,
      c: colors[Math.random() < 0.6 ? 0 : 1 + Math.floor(Math.random() * 4)],
      t: Math.random() * Math.PI * 2, s: 0.005 + Math.random() * 0.02
    }));
    sparkles = Array.from({ length: Math.round(n / 14) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: (Math.random() * 4 + 3) * dpr,
      c: colors[2 + Math.floor(Math.random() * 3)],
      t: Math.random() * Math.PI * 2, s: 0.01 + Math.random() * 0.02
    }));
  }

  function sparkle(x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.t += s.s;
      ctx.globalAlpha = 0.35 + Math.sin(s.t) * 0.35 + 0.3;
      ctx.fillStyle = s.c;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    for (const s of sparkles) {
      s.t += s.s;
      ctx.globalAlpha = 0.45 + Math.sin(s.t) * 0.45;
      ctx.fillStyle = s.c;
      ctx.shadowColor = s.c; ctx.shadowBlur = 10 * dpr;
      sparkle(s.x, s.y, s.r * (0.8 + Math.sin(s.t) * 0.2));
      ctx.shadowBlur = 0;
    }
    // estrela cadente ocasional
    if (!shooting && Math.random() < 0.003) {
      shooting = { x: Math.random() * w * 0.7 + w * 0.2, y: Math.random() * h * 0.3, life: 1 };
    }
    if (shooting) {
      const len = 120 * dpr;
      const g = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x + len, shooting.y - len * 0.4);
      g.addColorStop(0, "rgba(255,200,240,0.9)");
      g.addColorStop(1, "rgba(255,200,240,0)");
      ctx.globalAlpha = shooting.life;
      ctx.strokeStyle = g; ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath(); ctx.moveTo(shooting.x, shooting.y); ctx.lineTo(shooting.x + len, shooting.y - len * 0.4); ctx.stroke();
      shooting.x -= 9 * dpr; shooting.y += 3.6 * dpr; shooting.life -= 0.02;
      if (shooting.life <= 0) shooting = null;
    }
    ctx.globalAlpha = 1;
    if (!reduce) requestAnimationFrame(frame);
  }

  resize();
  addEventListener("resize", resize);
  frame();
  if (reduce) addEventListener("resize", frame);
}

/* ---------- navegação ---------- */
function setupNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? T.fechar : T.abrir);
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

/* ---------- animação ao rolar + contadores ---------- */
function setupReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

function countUp(el) {
  const target = +el.dataset.count;
  let n = 0;
  const step = () => { el.textContent = n; if (n++ < target) setTimeout(step, 120); };
  step();
}

/* ---------- galeria com zoom (páginas de projeto) ---------- */
function setupGallery() {
  const links = [...document.querySelectorAll(".gallery a")];
  if (!links.length) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = `<button class="lb-close" aria-label="${T.lbFechar}">×</button>
    <button class="lb-prev" aria-label="${T.lbAnt}">‹</button>
    <img alt="">
    <button class="lb-next" aria-label="${T.lbProx}">›</button>`;
  document.body.appendChild(box);
  const img = box.querySelector("img");
  let i = 0;
  const show = n => {
    i = (n + links.length) % links.length;
    const thumb = links[i].querySelector("img");
    img.src = links[i].href;
    img.dataset.fallback = thumb.dataset.fallback || thumb.src;
    img.alt = thumb.alt;
  };
  const close = () => box.classList.remove("open");
  links.forEach((a, n) => a.addEventListener("click", e => { e.preventDefault(); show(n); box.classList.add("open"); }));
  box.querySelector(".lb-close").onclick = close;
  box.querySelector(".lb-prev").onclick = e => { e.stopPropagation(); show(i - 1); };
  box.querySelector(".lb-next").onclick = e => { e.stopPropagation(); show(i + 1); };
  box.addEventListener("click", e => { if (e.target === box) close(); });
  addEventListener("keydown", e => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
}

// se uma imagem externa não carregar, usa a versão reserva (data-fallback)
document.addEventListener("error", e => {
  const el = e.target;
  if (el.tagName === "IMG" && el.dataset.fallback && el.src !== el.dataset.fallback) el.src = el.dataset.fallback;
}, true);

// contador de visitas (Abacus, gratuito): conta uma vez por sessão do navegador e mostra no rodapé
function setupVisitCounter() {
  const footer = document.querySelector(".footer");
  if (!footer) return;
  let counted = false;
  try { counted = sessionStorage.getItem("ln-visita") === "1"; } catch (e) {}
  const base = "https://abacus.jasoncameron.dev/";
  fetch(base + (counted ? "get" : "hit") + "/lunarneko-site/visitas")
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => {
      if (typeof d.value !== "number") return;
      try { sessionStorage.setItem("ln-visita", "1"); } catch (e) {}
      const p = document.createElement("p");
      p.className = "footer-small visit-counter";
      p.innerHTML = "✦ <strong>" + d.value.toLocaleString(document.documentElement.lang || "pt-BR") + "</strong> " + T.visitas;
      footer.appendChild(p);
    })
    .catch(() => {});
}

/* ---------- seletor de idioma ----------
   Monta o menu a partir das tags <link rel="alternate" hreflang> do <head>,
   que o tools/i18n/build.py escreve em todas as páginas. */
function setupLanguages() {
  const alts = [...document.querySelectorAll('link[rel="alternate"][hreflang]')]
    .filter(l => l.hreflang !== "x-default")
    .map(l => ({ code: l.hreflang.slice(0, 2).toLowerCase(), href: l.href }));
  if (alts.length < 2) return;
  const save = code => { try { localStorage.setItem("ln-lang", code); } catch (e) {} };
  // mantém a mesma seção (#ancora) ao trocar de idioma
  const withHash = href => href.split("#")[0] + location.hash;

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  if (nav && toggle) {
    const wrap = document.createElement("div");
    wrap.className = "lang-switch";
    wrap.innerHTML = `<button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${T.idioma}: ${LANG_NAMES[LANG]}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>
        <span>${LANG.toUpperCase()}</span></button>
      <div class="lang-menu" role="menu">${alts.map(a =>
        `<a role="menuitem" href="${a.href}" hreflang="${a.code}" lang="${a.code}" data-lang="${a.code}"${a.code === LANG ? ' aria-current="true"' : ""}>${LANG_NAMES[a.code] || a.code}</a>`).join("")}</div>`;
    const tools = document.createElement("div");
    tools.className = "nav-tools";
    tools.append(wrap, toggle);
    nav.appendChild(tools);
    const btn = wrap.querySelector(".lang-btn");
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const open = wrap.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", () => { wrap.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); });
    wrap.querySelectorAll("a").forEach(a => a.addEventListener("click", e => {
      save(a.dataset.lang);
      e.preventDefault();
      location.href = withHash(a.href);
    }));
  }

  // sugere o idioma do navegador uma vez (sem redirecionar sozinho)
  let saved = null;
  try { saved = localStorage.getItem("ln-lang"); } catch (e) {}
  if (saved) return;
  const wanted = (navigator.languages || [navigator.language || ""]).map(l => l.slice(0, 2).toLowerCase());
  const pick = wanted.find(c => alts.some(a => a.code === c));
  if (!pick || pick === LANG) return;
  const alt = alts.find(a => a.code === pick);
  const t = UI[pick];
  const bar = document.createElement("div");
  bar.className = "lang-suggest";
  bar.lang = pick;
  bar.innerHTML = `<span>${t.sugestao}</span> <a href="${alt.href}">${t.trocar} →</a><button type="button" aria-label="${t.lbFechar}">×</button>`;
  bar.querySelector("a").addEventListener("click", e => { save(pick); e.preventDefault(); location.href = withHash(alt.href); });
  bar.querySelector("button").addEventListener("click", () => { save(LANG); bar.remove(); });
  document.body.appendChild(bar);
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
renderProjects();
setupFilters();
setupNav();
setupReveal();
setupGallery();
setupVisitCounter();
setupLanguages();
startSky();
