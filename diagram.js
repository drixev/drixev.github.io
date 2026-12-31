/* ============ "Lo que hago": diagrama de componentes ============
   Dibuja en #dg-svg los componentes de un sistema y sus conexiones.
   Al elegir un área se iluminan sus componentes y se muestra su panel.
   Los textos del diagrama viven aquí (ES y EN); los paneles usan data-i18n.
   Se vuelve a dibujar al cambiar el idioma (atributo lang de <html>). */

(function () {
  const svg = document.getElementById("dg-svg");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";

  // Iconos de trazo simple, en una cuadrícula de 24x24
  const ICON = {
    biz:    "M3 8h18v11H3z M8 8V5h8v3 M3 13h18",
    team:   "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6 M16 5.5a2.5 2.5 0 0 1 0 5 M18 14c2 .6 3.5 2.8 3.5 5.5",
    agent:  "M5 8h14v11H5z M12 4v4 M9.5 12.5v2 M14.5 12.5v2 M2.5 12v4 M21.5 12v4",
    docs:   "M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6",
    legacy: "M4 4h13l3 3v13H4z M8 4v5h7V4 M7 20v-6h10v6",
    ui:     "M3 4h18v12H3z M8 20h8 M12 16v4",
    api:    "M8 4C6 4 5 5 5 7v2c0 1.5-1 3-2 3 1 0 2 1.5 2 3v2c0 2 1 3 3 3 M16 4c2 0 3 1 3 3v2c0 1.5 1 3 2 3-1 0-2 1.5-2 3v2c0 2-1 3-3 3",
    cloud:  "M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.5 4.25 4.25 0 0 0 7 18z",
    db:     "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"
  };

  // Textos de cada componente: [título, subtítulo]
  const TEXT = {
    es: {
      biz: ["Negocio", "requisitos"], team: ["Equipo", "code review"],
      agent: ["Agentes IA", "Claude · Cursor"], docs: ["Documentos", "RAG · LangGraph"],
      legacy: ["Heredado", "escritorio · SOAP"], ui: ["Interfaz", "React · Angular"],
      api: ["API", ".NET · Node.js"], cloud: ["Nube", "AWS Lambda · S3"],
      db: ["Base de datos", "SQL · PostgreSQL"]
    },
    en: {
      biz: ["Business", "requirements"], team: ["Team", "code review"],
      agent: ["AI agents", "Claude · Cursor"], docs: ["Documents", "RAG · LangGraph"],
      legacy: ["Legacy system", "desktop · SOAP"], ui: ["Interface", "React · Angular"],
      api: ["API", ".NET · Node.js"], cloud: ["Cloud", "AWS Lambda · S3"],
      db: ["Database", "SQL · PostgreSQL"]
    }
  };

  // Datos que aparecen sobre un componente al elegir su área
  const BADGES = {
    es: {
      ai: [["docs", "pgvector + BM25"]],
      perf: [["db", "reportes: 6 h → 15 min"], ["ui", "renders de más: la mitad"]],
      back: [["legacy", "escritorio → web"], ["cloud", "APIs → Lambda"]],
      full: [["ui", "plataforma: 10.000+ usuarios"]],
      ldr: [["team", "6 ingenieros a cargo"]]
    },
    en: {
      ai: [["docs", "pgvector + BM25"]],
      perf: [["db", "reports: 6 h → 15 min"], ["ui", "extra renders: halved"]],
      back: [["legacy", "desktop → web"], ["cloud", "APIs → Lambda"]],
      full: [["ui", "platform: 10,000+ users"]],
      ldr: [["team", "led 6 engineers"]]
    }
  };

  // Área que se abre al hacer clic en cada componente
  const NODE_AREA = {
    biz: "ldr", team: "ldr", agent: "ai", docs: "ai",
    legacy: "back", ui: "full", api: "full", cloud: "back", db: "perf"
  };

  const EDGES = [
    ["biz", "team"], ["team", "agent"], ["agent", "docs"], ["agent", "api"],
    ["team", "ui"], ["legacy", "ui"], ["ui", "api"], ["api", "cloud"], ["api", "db"]
  ];

  // Qué se ilumina en cada área
  const AREAS = {
    ai:   { nodes: ["team", "agent", "docs", "api"], edges: ["team-agent", "agent-docs", "agent-api"] },
    perf: { nodes: ["ui", "api", "db"], edges: ["ui-api", "api-db"] },
    back: { nodes: ["legacy", "ui", "api", "cloud"], edges: ["legacy-ui", "api-cloud"] },
    full: { nodes: ["ui", "api", "db", "cloud"], edges: ["ui-api", "api-db", "api-cloud"] },
    ldr:  { nodes: ["biz", "team", "ui"], edges: ["biz-team", "team-ui"] }
  };

  // Dos distribuciones: ancha (3 filas) y estrecha para móvil (2 columnas)
  const LAYOUT = {
    wide: { vb: [920, 430], w: 176, h: 60, pos: {
      biz: [110, 70], team: [343, 70], agent: [576, 70], docs: [810, 70],
      legacy: [110, 220], ui: [343, 220], api: [576, 220], cloud: [810, 220],
      db: [576, 365] } },
    narrow: { vb: [400, 660], w: 168, h: 58, pos: {
      biz: [100, 50], team: [300, 50],
      docs: [100, 180], agent: [300, 180],
      ui: [100, 310], api: [300, 310],
      legacy: [100, 440], db: [300, 440],
      cloud: [100, 590] } }
  };

  const chips = [...document.querySelectorAll(".dg-chip")];
  const panels = [...document.querySelectorAll(".dg-panel")];
  const mq = matchMedia("(max-width: 600px)");
  let current = "ai";

  const lang = () => (document.documentElement.lang === "en" ? "en" : "es");
  const layout = () => (mq.matches ? LAYOUT.narrow : LAYOUT.wide);

  const el = (name, attrs) => {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  function draw() {
    const L = layout(), T = TEXT[lang()];
    svg.setAttribute("viewBox", `0 0 ${L.vb[0]} ${L.vb[1]}`);
    svg.textContent = "";

    const gEdges = el("g", {}), gNodes = el("g", {});
    svg.append(gEdges, gNodes, el("g", { class: "badges" }));

    EDGES.forEach(([a, b]) => {
      const [x1, y1] = L.pos[a], [x2, y2] = L.pos[b];
      gEdges.append(el("line", { class: "edge", "data-id": `${a}-${b}`, x1, y1, x2, y2 }));
    });

    Object.keys(L.pos).forEach(id => {
      const [cx, cy] = L.pos[id];
      const x = cx - L.w / 2, y = cy - L.h / 2;
      const [title, sub] = T[id];
      const g = el("g", { class: "node", "data-id": id, tabindex: 0, role: "button", "aria-label": `${title} (${sub})` });
      g.append(el("rect", { x, y, width: L.w, height: L.h, rx: 10 }));
      g.append(el("path", { class: "ico", d: ICON[id], transform: `translate(${x + 14} ${cy - 12})` }));
      const t = el("text", { class: "t", x: x + 50, y: cy - 3 }); t.textContent = title;
      const s = el("text", { class: "s", x: x + 50, y: cy + 14 }); s.textContent = sub;
      g.append(t, s);
      g.addEventListener("click", () => select(NODE_AREA[id]));
      g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(NODE_AREA[id]); }
      });
      gNodes.append(g);
    });

    paint();
  }

  function paint() {
    const L = layout(), A = AREAS[current];
    svg.querySelectorAll(".node").forEach(n => {
      const on = A.nodes.includes(n.dataset.id);
      n.classList.toggle("on", on);
      n.classList.toggle("dim", !on);
    });
    svg.querySelectorAll(".edge").forEach(e => e.classList.toggle("on", A.edges.includes(e.dataset.id)));

    const gB = svg.querySelector(".badges");
    gB.textContent = "";
    BADGES[lang()][current].forEach(([id, txt]) => {
      const [cx, cy] = L.pos[id];
      const g = el("g", { class: "badge" });
      const t = el("text", { x: cx, y: cy - L.h / 2 - 12, "text-anchor": "middle" });
      t.textContent = txt;
      g.append(t);
      gB.append(g);
      const b = t.getBBox();
      g.insertBefore(el("rect", { x: b.x - 7, y: b.y - 3, width: b.width + 14, height: b.height + 6, rx: 4 }), t);
    });
  }

  function select(area) {
    current = area;
    chips.forEach(c => {
      const on = c.dataset.area === area;
      c.setAttribute("aria-selected", on);
      c.tabIndex = on ? 0 : -1;
    });
    panels.forEach(p => { p.hidden = p.dataset.area !== area; });
    paint();
  }

  chips.forEach((c, i) => {
    c.addEventListener("click", () => select(c.dataset.area));
    c.addEventListener("keydown", e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!k) return;
      e.preventDefault();
      const next = chips[(i + k + chips.length) % chips.length];
      select(next.dataset.area);
      next.focus();
    });
  });

  mq.addEventListener("change", draw);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  draw();
  select(current);
})();
