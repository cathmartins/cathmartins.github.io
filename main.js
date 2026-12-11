/* main.js — cabeçalho/rodapé, relógio ao vivo e listagem de projetos.
   Requer que content.js (array PROJECTS) seja carregado antes deste arquivo. */

(function () {
  const NAV_ITEMS = [
    { href: "index.html", label: "Início" },
    { href: "sobre.html", label: "Sobre" },
    { href: "projetos.html", label: "Projetos" }
  ];

  function currentFile() {
    const path = window.location.pathname.split("/").pop();
    return path === "" ? "index.html" : path;
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const file = currentFile();

    const links = NAV_ITEMS.map(
      (item) =>
        `<a href="${item.href}"${item.href === file ? ' aria-current="page"' : ""}>${item.label}</a>`
    ).join("");

    mount.innerHTML = `
      <div class="inner">
        <a class="logo" href="index.html">cath</a>
        <nav class="main-nav" id="main-nav">${links}</nav>
        <div class="clock" id="live-clock"><span class="dot"></span><span>Belo Horizonte, BR</span><span id="clock-time">--:--</span></div>
        <button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="main-nav">Menu</button>
      </div>
    `;

    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    mount.innerHTML = `
      <div class="container">
        <div class="footer-top">
          <div>
            <a class="logo" href="index.html">cath</a>
            <p class="tagline">Leveza para criar com impacto.</p>
          </div>
          <div class="footer-col">
            <h4>Navegação</h4>
            <a href="index.html">Início</a>
            <a href="sobre.html">Sobre</a>
            <a href="projetos.html">Projetos</a>
          </div>
          <div class="footer-col">
            <h4>Contato</h4>
            <a href="mailto:ola@cathmartins.com">ola@cathmartins.com</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Behance</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>Cath Martins — Design</span>
          <span>Belo Horizonte, MG</span>
        </div>
      </div>
    `;
  }

  function startClock() {
    const el = document.getElementById("clock-time");
    if (!el) return;
    function tick() {
      const now = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date());
      el.textContent = now;
    }
    tick();
    setInterval(tick, 1000 * 15);
  }

  function mediaPlaceholder(label) {
    return `<div class="media-placeholder" role="img" aria-label="Imagem do projeto: ${label}"><span>imagem do projeto</span></div>`;
  }

  // Lista editorial (usada na home e em projetos.html)
  function renderProjectRows(containerId, projects) {
    const mount = document.getElementById(containerId);
    if (!mount || typeof PROJECTS === "undefined") return;
    mount.innerHTML = projects
      .map(
        (p, i) => `
        <div class="project-row">
          <span class="num">${String(i + 1).padStart(2, "0")}</span>
          <div class="project-body">
            ${mediaPlaceholder(p.title)}
            <div>
              <h3>${p.title}</h3>
              <span class="project-category">${p.category}</span>
            </div>
            <a class="project-link" href="projeto.html?slug=${p.slug}">Ver projeto</a>
          </div>
        </div>`
      )
      .join("");
  }

  // Grade de cards (usada em projetos.html)
  function renderProjectGrid(containerId, projects) {
    const mount = document.getElementById(containerId);
    if (!mount || typeof PROJECTS === "undefined") return;
    mount.innerHTML = projects
      .map(
        (p) => `
        <a class="project-card" href="projeto.html?slug=${p.slug}">
          ${mediaPlaceholder(p.title)}
          <h3>${p.title}</h3>
          <span class="project-category">${p.category}</span>
          <p class="desc">${p.description}</p>
        </a>`
      )
      .join("");
  }

  function renderProjectDetail(containerId) {
    const mount = document.getElementById(containerId);
    if (!mount || typeof PROJECTS === "undefined") return;
    const slug = new URLSearchParams(window.location.search).get("slug");
    const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];

    document.title = `${project.title} — Cath Martins`;
    mount.innerHTML = `
      <div class="container detail-hero">
        <a class="back-link" href="projetos.html">&larr; Todos os projetos</a>
        <h1>${project.title}</h1>
        <div class="detail-meta">
          <div><span>Cliente</span>${project.client}</div>
          <div><span>Serviço</span>${project.service}</div>
          <div><span>Categoria</span>${project.category}</div>
        </div>
      </div>
      <div class="container detail-media">${mediaPlaceholder(project.title)}</div>
      <div class="container detail-body"><p>${project.description}</p></div>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    startClock();

    if (document.getElementById("featured-projects")) {
      renderProjectRows("featured-projects", PROJECTS.slice(0, 3));
    }
    if (document.getElementById("all-projects-grid")) {
      renderProjectGrid("all-projects-grid", PROJECTS);
    }
    if (document.getElementById("project-detail")) {
      renderProjectDetail("project-detail");
    }
  });
})();
