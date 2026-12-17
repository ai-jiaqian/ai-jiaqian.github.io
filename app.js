(() => {
  const DATA = window.SITE_DATA;
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  let lang = (urlLang === "zh" || urlLang === "en") ? urlLang : (localStorage.getItem("site_lang") || "en");
  let pubFilter = "all";
  let activeBibtex = "";

  const $ = (sel) => document.querySelector(sel);

  function getInitialTheme() {
    const urlTheme = params.get("theme");
    if (urlTheme === "dark" || urlTheme === "light") return urlTheme;
    const saved = localStorage.getItem("site_theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("site_theme", theme);
    const btn = $("#theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML =
        theme === "dark"
          ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
          : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  function render() {
    const t = DATA.ui[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;

    // Header nav
    $("#brand-name").textContent = t.hero.namePrimary;
    $("#nav-about").textContent = t.nav.about;
    $("#nav-news").textContent = t.nav.news;
    $("#nav-publications").textContent = t.nav.publications;
    $("#nav-systems").textContent = t.nav.systems;
    $("#nav-honors").textContent = t.nav.honors;
    $("#lang-toggle").textContent = lang === "en" ? "中文" : "EN";

    // Hero
    $("#hero-name").textContent = t.hero.namePrimary;
    $("#hero-name-sub").textContent = t.hero.nameSecondary;
    $("#hero-roles").innerHTML = t.hero.roleLines.map((line) => `<li>${line}</li>`).join("");
    $("#hero-bio").innerHTML = t.hero.bio;
    $("#hero-open").textContent = t.hero.openNote;
    $("#hero-tags").innerHTML = t.hero.tags
      .map((tag) => `<span class="focus-tag">${tag}</span>`)
      .join("");

    $("#hero-actions").innerHTML = `
      <a class="action-link primary" href="${DATA.meta.scholar}" target="_blank" rel="noopener">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
        <span>${t.hero.actions.scholar}</span>
        <span class="action-meta">${t.hero.actions.scholarMeta}</span>
      </a>
      <a class="action-link" href="${DATA.meta.github}" target="_blank" rel="noopener">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
        <span>${t.hero.actions.github}</span>
      </a>
      <button class="action-link" id="copy-email-btn" type="button" title="${DATA.meta.email}">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        <span>${DATA.meta.email}</span>
      </button>
      <a class="action-link" href="${DATA.meta.bilibiliTalk}" target="_blank" rel="noopener">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>
        <span>${t.hero.actions.talk}</span>
      </a>
    `;

    $("#copy-email-btn").addEventListener("click", () => {
      copyText(DATA.meta.email, t.hero.actions.copied);
    });

    $("#hero-location").textContent = lang === "zh" ? "西安 / 上海" : "Xi'an / Shanghai";

    // News
    $("#news-heading").textContent = t.sections.news;
    $("#news-list").innerHTML = DATA.news
      .map(
        (item) => `
        <li class="news-item">
          <span class="news-date">${item.date}</span>
          <span class="news-text">${item[lang]}</span>
        </li>`
      )
      .join("");

    // Publications
    $("#pub-heading").textContent = t.sections.publications;
    $("#pub-note").textContent = t.sections.pubNote;
    $("#pub-filters").innerHTML = ["all", "published", "preprint"]
      .map(
        (key) => `
        <button type="button" class="filter-btn ${pubFilter === key ? "active" : ""}" data-filter="${key}">
          ${t.filters[key]}
        </button>`
      )
      .join("");

    $("#pub-filters").querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        pubFilter = btn.dataset.filter;
        renderPublications();
        $("#pub-filters").querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.filter === pubFilter);
        });
      });
    });

    renderPublications();

    // Systems
    $("#systems-heading").textContent = t.sections.systems;
    $("#systems-grid").innerHTML = DATA.systems
      .map((sys) => {
        const linksHtml = sys.links
          .map(
            (lk) =>
              `<a class="mini-btn" href="${lk.url}" target="_blank" rel="noopener">${lk.label[lang]} ↗</a>`
          )
          .join("");
        const stackHtml = sys.stack
          .map((s) => `<span class="stack-tag">${s}</span>`)
          .join("");
        return `
          <article class="sys-card">
            <div>
              <div class="sys-head">
                <h3 class="sys-name">${sys.name[lang]}</h3>
                <span class="sys-badge">${sys.badge[lang]}</span>
              </div>
              <p class="sys-summary">${sys.summary[lang]}</p>
            </div>
            <div class="sys-footer">
              <div class="stack-row">${stackHtml}</div>
              ${linksHtml ? `<div class="pub-links">${linksHtml}</div>` : ""}
            </div>
          </article>`;
      })
      .join("");

    // Education, Grants, Honors
    $("#edu-heading").textContent = t.sections.education;
    $("#edu-list").innerHTML = DATA.education
      .map(
        (ed) => `
        <li class="timeline-item">
          <span class="timeline-period">${ed.period}</span>
          <div>
            <div class="timeline-title">${ed.school[lang]}</div>
            <div class="timeline-detail">${ed.detail[lang]}</div>
          </div>
        </li>`
      )
      .join("");

    $("#grants-heading").textContent = t.sections.grants;
    $("#grants-list").innerHTML = DATA.grants
      .map(
        (g) => `
        <li class="timeline-item">
          <span class="timeline-period">${g.year}</span>
          <div>
            <div class="timeline-title">${g.title[lang]}</div>
            <div class="timeline-detail">${g.detail[lang]}</div>
          </div>
        </li>`
      )
      .join("");

    $("#honors-heading").textContent = t.sections.honors;
    $("#honors-list").innerHTML = DATA.honors
      .map(
        (h) => `
        <li class="timeline-item">
          <span class="timeline-period">${h.year}</span>
          <div>
            <div class="timeline-title">${h.title[lang]}</div>
            <div class="timeline-detail">${h.detail[lang]}</div>
            ${
              h.link
                ? `<a class="inline-link" href="${h.link.url}" target="_blank" rel="noopener">${h.link.label[lang]} ↗</a>`
                : ""
            }
          </div>
        </li>`
      )
      .join("");

    // Modal labels & Footer
    $("#bib-copy-btn").textContent = t.bibCopy;
    $("#bib-close-btn").textContent = t.bibClose;
    $("#footer-text").textContent = `${t.footer} ${DATA.meta.updatedAt}`;
  }

  function renderPublications() {
    const items = DATA.publications.filter((p) =>
      pubFilter === "all" ? true : p.category === pubFilter
    );

    $("#pub-list").innerHTML = items
      .map((p) => {
        const metricsHtml = p.metrics[lang]
          .map((m) => `<span class="metric-chip">${m}</span>`)
          .join("");
        const linksHtml = p.links
          .map(
            (lk) =>
              `<a class="mini-btn" href="${lk.url}" target="_blank" rel="noopener">${lk.label} ↗</a>`
          )
          .join("");
        return `
          <article class="pub-card ${p.highlight ? "highlight" : ""}">
            <div class="pub-top">
              <span class="venue-badge ${p.venueTone}">${p.venueBadge}</span>
              ${metricsHtml}
            </div>
            <h3 class="pub-title">${p.title}</h3>
            <p class="pub-authors">${p.authorsHtml[lang]}</p>
            <p class="pub-summary">${p.summary[lang]}</p>
            <div class="pub-links">
              ${linksHtml}
              <button type="button" class="mini-btn" data-bib="${p.id}">BibTeX</button>
            </div>
          </article>`;
      })
      .join("");

    $("#pub-list").querySelectorAll("[data-bib]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pub = DATA.publications.find((p) => p.id === btn.dataset.bib);
        if (!pub) return;
        activeBibtex = pub.bibtex;
        $("#bib-modal-title").textContent = pub.title;
        $("#bib-code").textContent = pub.bibtex;
        $("#bib-modal").classList.add("open");
      });
    });
  }

  // Init
  applyTheme(getInitialTheme());
  render();

  $("#lang-toggle").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    localStorage.setItem("site_lang", lang);
    render();
  });

  $("#theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  $("#bib-copy-btn").addEventListener("click", () => {
    copyText(activeBibtex, DATA.ui[lang].bibCopied);
  });

  function closeModal() {
    $("#bib-modal").classList.remove("open");
  }

  $("#bib-close-btn").addEventListener("click", closeModal);
  $("#bib-modal").addEventListener("click", (e) => {
    if (e.target === $("#bib-modal")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();
