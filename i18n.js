/* ============ Cambio de idioma ES / EN ============
   El español está escrito en index.html y se toma de ahí al cargar.
   Aquí solo vive la traducción al inglés: cada clave coincide con un
   atributo data-i18n (texto) o data-i18n-attr="atributo:clave" del HTML. */

const EN = {
  "meta.title": "drixev · Portfolio",
  "meta.desc": "Portfolio of drixev, systems engineer and software engineer.",

  "nav.about": "About",
  "nav.exp": "What I do",
  "nav.projects": "Projects",
  "nav.skills": "Skills",
  "nav.ghTip": "See my GitHub profile",
  "nav.langTip": "Cambiar a español",

  "hero.role1": "Systems",
  "hero.role2": "Engineer.",
  "hero.intro": "I'm a systems engineer working as a senior software engineer, in backend and full-stack. I have more than 10 years of experience in finance, manufacturing and education. I use AI agents to deliver faster, both at work and in my own projects.",

  "about.title": "About",
  "about.p1": "I usually end up working on problems that have gone unsolved for a while, like processes that take hours or old systems the whole business depends on. Before touching anything, I try to understand how each part works and why it's still there.",
  "about.p2": "Outside work, I build my own tools for other developers. You can find them further down.",

  "exp.title": "What I do",
  "exp.lead": "This is how my experience spreads across the parts of a system. Pick an area or click a component.",
  "exp.areas": "Areas of experience",
  "exp.diagram": "Diagram of the system components I have worked on",
  "exp.chip.ai": "AI",
  "exp.chip.perf": "Performance",
  "exp.chip.back": "Migrations",
  "exp.chip.full": "Full-stack",
  "exp.chip.ldr": "Leadership",
  "exp.eg": "Examples",

  "exp.ai.title": "AI in development and in applications",
  "exp.ai.sum": "I use AI agents to build software from written specifications. I also build assistants that look for answers in a company's documents.",
  "exp.ai.1": "I set up an AI agent-based development workflow that starts from written specifications. With it, the team delivers in shorter cycles.",
  "exp.ai.2": "I also used LangGraph to build RAG assistants that combine semantic search with keyword search (pgvector and BM25) to answer questions about technical documentation.",

  "exp.perf.title": "Performance",
  "exp.perf.sum": "I look for where a system loses time, whether in the database or in the code, and fix it.",
  "exp.perf.1": "A reporting process took 6 hours. I rewrote it with parallel processing and optimized its database queries. It went down to 15 minutes.",
  "exp.perf.3": "I reorganized the React frontend of an app that re-rendered far too often. Unnecessary re-renders dropped by half.",

  "exp.back.title": "Migrating legacy systems",
  "exp.back.sum": "I've moved several legacy systems to the cloud or to the web without the business having to stop.",
  "exp.back.1": "I designed the SOAP and REST contracts for migrating several APIs and their integrations with other systems.",
  "exp.back.2": "I moved legacy APIs to AWS Lambda. I rebuilt a bulk data ingestion microservice from scratch.",
  "exp.back.3": "I moved a desktop application to the web while keeping its business logic intact.",

  "exp.full.title": "Full-stack development",
  "exp.full.sum": "I can take care of a whole application, from the database to the interface.",
  "exp.full.1": "I built two applications for an educational platform with more than 10,000 users. I designed the database and the architecture for both.",
  "exp.full.2": "I've worked on a data analysis platform, where I was involved from architecture decisions down to the code.",
  "exp.full.3": "At a consulting firm I maintained several enterprise applications and added improvements for their users.",

  "exp.ldr.title": "Technical leadership",
  "exp.ldr.sum": "I've led small teams. Teaching happens naturally in the team's day-to-day and I'm glad to do it, because explaining something helps me understand it better when it isn't clear yet. A good part of my work as a lead is reviewing code and unblocking people.",
  "exp.ldr.1": "I led 6 engineers through a migration and acted as the bridge to the business team.",
  "exp.ldr.2": "Through structured code reviews, I helped junior developers finish in 3 days tasks that had been estimated at a week.",
  "exp.ldr.3": "On another project I brought SonarQube's technical debt ratio below 5% by fixing the issues it flagged.",
  "exp.ldr.tag1": "Mentoring",

  "proj.title": "Projects",
  "proj.lead": "Personal projects. The code for all of them is on GitHub.",
  "proj.vsc.title": "VS Code extensions",
  "proj.vsc.atlas": "Draws a graph of a project's functions and their dependencies. Useful for understanding unfamiliar code and seeing what a change affects.",
  "proj.vsc.git": "Shows which Git command runs at each step.",
  "proj.vsc.time": "A timer for working in focused blocks that logs how long you code.",
  "proj.npm.title": "npm packages",
  "proj.npm.sage": "Writes your commit messages with AI.",
  "proj.npm.fetch": "A small wrapper around the Fetch API for making HTTP requests with less code.",
  "proj.npm.sort": "Classic sorting algorithms in TypeScript.",
  "proj.npm.tagAI": "AI",
  "proj.explorer": "A Windows desktop app that shows which folders take up the most disk space.",
  "proj.mailer": "A self-hosted tool for sending newsletters and announcements to your own contact list.",
  "proj.code": "Code ↗",
  "proj.more": "All repositories at",

  "skills.lang": "Languages",
  "skills.ai": "AI",
  "skills.cloud": "Cloud and data",
  "skills.arch": "Architecture and practices",
  "skills.micro": "Microservices",

};

(function () {
  const STORE = "lang";
  const ES = { "meta.title": document.title };

  // Guarda el texto original en español de cada elemento traducible.
  document.querySelectorAll("[data-i18n]").forEach(el => {
    ES[el.dataset.i18n] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(el => {
    el.dataset.i18nAttr.split(";").forEach(pair => {
      const [attr, key] = pair.split(":");
      ES[key] = el.getAttribute(attr);
    });
  });

  function apply(lang) {
    const dict = lang === "en" ? EN : ES;
    const t = key => dict[key] ?? ES[key];
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.innerHTML = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      el.dataset.i18nAttr.split(";").forEach(pair => {
        const [attr, key] = pair.split(":");
        el.setAttribute(attr, t(key));
      });
    });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  let saved = null;
  try { saved = localStorage.getItem(STORE); } catch (e) {}
  const initial = saved || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  if (initial !== "es") apply(initial);

  document.getElementById("lang-toggle").addEventListener("click", () => {
    apply(document.documentElement.lang === "es" ? "en" : "es");
  });
})();
