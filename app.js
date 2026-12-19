(() => {
  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    location: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    office: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M16 10h.01M8 10h.01M12 14h.01M16 14h.01M8 14h.01"/></svg>`,
    email: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm0 13.5L5.5 13v4.2C5.5 19.3 8.4 21 12 21s6.5-1.7 6.5-3.8V13L12 16.5z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.13-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    orcid: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-3.2 14.5H7.2V9.2h1.6zm-.8-8.3a1 1 0 1 1 1-1 1 1 0 0 1-1 1zm6.1 8.3h-3.4V9.2h3.4c2.4 0 3.7 1.5 3.7 3.65s-1.3 3.65-3.7 3.65zm-.1-5.8h-1.7v4.3h1.7c1.4 0 2.1-.8 2.1-2.15s-.7-2.15-2.1-2.15z"/></svg>`,
    pdf: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M14 2H6.5A1.5 1.5 0 0 0 5 3.5v17A1.5 1.5 0 0 0 6.5 22h11a1.5 1.5 0 0 0 1.5-1.5V7.5L14 2Z" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 2v5.5h5" stroke="#dc2626" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 13h7M8.5 16.5h4.5" stroke="#b91c1c" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    code: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none"><rect x="2" y="3.5" width="20" height="17" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.7"/><polyline points="9 9 6 12 9 15" stroke="#2563eb" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><polyline points="15 9 18 12 15 15" stroke="#2563eb" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><line x1="13.2" y1="8.5" x2="10.8" y2="15.5" stroke="#0d9488" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    flame: `<svg class="flame-icon" viewBox="0 0 24 24" width="13.5" height="13.5" fill="none"><path d="M12.3 2.2c.6 3.1-1.4 5.2-2.6 6.8-1 1.4-1.4 2.5-1.1 3.7-1.1-.8-1.7-2-1.7-3.4-2.2 1.8-3.4 4.3-3.4 6.7 0 4.2 3.5 7 8.5 7 4.7 0 8.5-3.2 8.5-7.8 0-3.5-2.1-6.7-4.7-9.1-.3 1.5-1 2.6-2 3.4.6-2.5-.1-5.2-1.5-7.3Z" fill="#f97316" stroke="#dc2626" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 20.6c-2.2 0-3.8-1.4-3.8-3.4 0-1.6 1.1-3 2.5-4.1.2 1.1.9 1.9 1.8 2.2-.2-1.3.3-2.5 1.1-3.4 1.3 1.4 2.2 3.1 2.2 5 0 2.2-1.6 3.7-3.8 3.7Z" fill="#fde047"/></svg>`,
    download: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
  };

  const sectionIcons = {
    about: `<svg class="line-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><path d="M4.5 20.5v-1a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v1" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    interests: `<svg class="line-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/><polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6" fill="#f59e0b" stroke="#0f766e" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
    news: `<svg class="line-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M3 9.5h4.5L19 4.5v15l-11.5-5H3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.5 9.5v5M5 14.5l1.8 5h3.2l-1.8-5" stroke="#e11d48" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 9.5c.8.8.8 4.2 0 5" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    publications: `<svg class="line-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 6.2C9.5 4.5 5.5 4.2 2.5 5.3v13.4c3-1.1 7-.8 9.5.9 2.5-1.7 6.5-2 9.5-.9V5.3c-3-1.1-7-.8-9.5.9Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6.2v13.4" stroke="#1d4ed8" stroke-width="1.8"/><path d="M5.5 9.5h3.5M5.5 12.8h3.5M15 9.5h3.5M15 12.8h3.5" stroke="#3b82f6" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    experience: `<svg class="line-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M2 9.5 12 4.5l10 5-10 5-10-5Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 11.8v5.2c0 1.4 2.7 3 6 3s6-1.6 6-3v-5.2" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 10v6" stroke="#f59e0b" stroke-width="1.9" stroke-linecap="round"/><circle cx="21" cy="17" r="1.3" fill="#f59e0b"/></svg>`,
    awards: `<svg class="line-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M8.5 13.8 6.5 21.5l5.5-2.6 5.5 2.6-2-7.7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="9" r="5.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><circle cx="12" cy="9" r="2.2" fill="#f59e0b"/></svg>`,
    service: `<svg class="line-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M11 20.5H5.5a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1H14l4.5 4.5v3.5" fill="#d1fae5" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 3.5V8h4.5" stroke="#059669" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 12h4.5M8 15.5h2.5" stroke="#10b981" stroke-width="1.6" stroke-linecap="round"/><path d="m13.5 17.5 2.4 2.4 5.1-5.4" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const calendarIcon = `<svg class="line-icon news-cal-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2.5" fill="#f8fafc" stroke="#64748b" stroke-width="1.7"/><path d="M3 9.5h18V7.5A2.5 2.5 0 0 0 18.5 5h-13A2.5 2.5 0 0 0 3 7.5v2Z" fill="#ef4444"/><path d="M3 9.5h18M8 3v3.5M16 3v3.5" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/></svg>`;

  let currentLang = localStorage.getItem("academic_lang") || data.defaultLang || "zh";
  if (currentLang !== "zh" && currentLang !== "en") currentLang = "zh";
  let currentFilter = "all";
  const pageType = document.body.dataset.page || "home";
  const isPubPage = pageType === "publications";
  const isSubPage = pageType !== "home";

  const $ = (id) => document.getElementById(id);

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("academic_theme", theme);
  }

  function initTheme() {
    const saved = localStorage.getItem("academic_theme");
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  function renderProfile(lang) {
    const p = data.profile[lang];
    $("profile-avatar").src = data.avatar;
    $("profile-avatar").alt = p.name;
    $("profile-name").textContent = p.name;
    const nameSubEl = $("profile-name-sub");
    nameSubEl.textContent = p.nameSub;
    nameSubEl.hidden = !p.nameSub;
    $("profile-role").textContent = p.role;
    $("profile-affiliation").textContent = p.affiliation;

    const metaEl = $("profile-meta");
    const metaHtml = [
      p.location ? `<div class="meta-item">${ICONS.location}<span>${p.location}</span></div>` : "",
      p.office ? `<div class="meta-item">${ICONS.office}<span>${p.office}</span></div>` : "",
      p.email ? `<div class="meta-item">${ICONS.email}<a href="mailto:${p.email}">${p.email}</a></div>` : ""
    ].join("");
    metaEl.innerHTML = metaHtml;
    metaEl.hidden = !metaHtml;

    const socialEl = $("social-links");
    socialEl.innerHTML = p.socials
      .map(
        (s) =>
          `<a class="social-link" href="${s.url}" ${
            s.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'
          }>${ICONS[s.icon] || ""}<span>${s.label}</span></a>`
      )
      .join("");

    const cvBtn = $("cv-btn");
    cvBtn.style.display = p.cvUrl ? "" : "none";
    cvBtn.href = p.cvUrl;
    cvBtn.innerHTML = `${ICONS.download}<span>${p.cvLabel}</span>`;
  }

  function renderNavAndTitles(lang) {
    const ui = data.ui[lang];
    document.title =
      pageType === "publications"
        ? ui.pubPageTitle || ui.pageTitle
        : pageType === "experience"
          ? ui.expPageTitle || ui.pageTitle
          : ui.pageTitle;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const navBrand = $("nav-brand");
    if (navBrand) navBrand.textContent = ui.brand;

    for (const id of ["news", "experience", "awards", "service"]) {
      const secEl = $(id);
      if (secEl) secEl.hidden = !data[id][lang].length;
    }
    $("nav-links").innerHTML = ui.nav
      .filter(({ id }) => id === "about" || id === "publications" || (data[id] && data[id][lang].length))
      .map((item) => {
        const href = item.href
          ? item.href
          : isSubPage
            ? item.id === "about"
              ? "index.html"
              : `index.html#${item.id}`
            : `#${item.id}`;
        const activeClass = isSubPage && item.id === pageType ? " active" : "";
        return `<a class="nav-link${activeClass}" href="${href}" data-section="${item.id}">${item.label}</a>`;
      })
      .join("");

    for (const [id, iconHtml] of Object.entries(sectionIcons)) {
      const heading = $("title-" + id);
      if (!heading) continue;
      heading.innerHTML = iconHtml;
      const titleText = id === "publications" && !isPubPage ? ui.titles.selectedWork : ui.titles[id];
      heading.append(titleText);
    }
    const allPubsLink = $("all-pubs-link");
    if (allPubsLink) allPubsLink.textContent = ui.allPubsLink || "";
    const pubNoteEl = $("pub-note");
    if (pubNoteEl) {
      pubNoteEl.textContent = ui.pubNote || "";
      pubNoteEl.hidden = !ui.pubNote;
    }
    $("copy-bibtex-btn").textContent = ui.copyBtn;
    $("footer").textContent = ui.footer;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  function renderAbout(lang) {
    const aboutEl = $("about-body");
    if (aboutEl) aboutEl.innerHTML = data.about[lang].map((p) => `<p>${p}</p>`).join("");
    const tagsEl = $("interest-tags");
    if (tagsEl) {
      tagsEl.innerHTML = data.interests[lang]
        .map((tag) => `<span class="tag">${tag}</span>`)
        .join("");
    }
  }

  function renderNews(lang) {
    const newsEl = $("news-list");
    if (!newsEl) return;
    newsEl.innerHTML = data.news[lang]
      .map(
        (n) =>
          `<li class="news-item"><span class="news-date">${n.date}</span><span class="news-text">${n.text}</span></li>`
      )
      .join("");
  }

  function renderPubFilters(lang) {
    const container = $("pub-filters");
    if (!container) return;
    const filters = data.ui[lang].filters.filter(({ key }) =>
      data.publications.some((pub) => matchesFilter(pub, key))
    );
    container.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="filter-btn ${
            currentFilter === f.key ? "active" : ""
          }" data-filter="${f.key}">${f.label}</button>`
      )
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        renderPubFilters(currentLang);
        renderPublications(currentLang);
      });
    });
  }

  function matchesFilter(pub, key) {
    if (key === "all") return true;
    if (key === "selected") return pub.selected;
    return pub.type === key;
  }

  function renderPublications(lang) {
    const listEl = $("pub-list");
    if (!listEl) return;
    const filtered = isPubPage
      ? data.publications.filter((pub) => matchesFilter(pub, currentFilter))
      : data.publications.filter((pub) => pub.selected);

    listEl.innerHTML = filtered
      .map((pub, idx) => {
        const awardHtml =
          pub.award && pub.award[lang]
            ? pub.hot
              ? `<span class="pub-award-badge hot">${ICONS.flame}<span>${pub.award[lang]}</span></span>`
              : `<span class="pub-award-badge">★ ${pub.award[lang]}</span>`
            : "";
        const linksHtml = pub.links
          .map((l) => {
            const labelText = typeof l.label === "object" ? l.label[lang] || l.label.en || "" : l.label;
            const iconKey = l.icon || labelText.toLowerCase();
            const iconHtml = ICONS[iconKey] || "";
            const isExternal = l.url && /^https?:\/\//.test(l.url);
            const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
            return `<a class="pub-link-btn" href="${l.url || "#"}"${attrs}>${iconHtml}<span>${labelText}</span></a>`;
          })
          .join("");
        const bibBtn = pub.bibtex
          ? `<button type="button" class="pub-link-btn bib-btn" data-idx="${data.publications.indexOf(
              pub
            )}">BibTeX</button>`
          : "";

        const illustration = lang === "zh" ? "论文主题示意图" : "Concept illustration";
        const venueBadge = `<span class="venue-badge ${pub.type}">${pub.venueShort}</span>`;
        const thumbnail = pub.thumbnail
          ? `<div class="pub-thumb-wrap">
               ${venueBadge}
               <img class="pub-thumbnail" src="${pub.thumbnail}" width="320" height="200" loading="lazy" alt="${illustration}" title="${illustration}">
             </div>`
          : "";
        const topRow = !pub.thumbnail || awardHtml
          ? `<div class="pub-top">${!pub.thumbnail ? venueBadge : ""}${awardHtml}</div>`
          : "";

        return `
          <article class="pub-item">
            <div class="pub-body">
              ${thumbnail}
              <div class="pub-details">
                ${topRow}
                <h3 class="pub-title">${pub.title}</h3>
                ${pub.authors ? `<p class="pub-authors">${pub.authors}</p>` : ""}
                <p class="pub-venue">${pub.venue}</p>
                ${pub.note?.[lang] ? `<p class="pub-note-inline">${pub.note[lang]}</p>` : ""}
                ${linksHtml || bibBtn ? `<div class="pub-links">${linksHtml}${bibBtn}</div>` : ""}
              </div>
            </div>
          </article>`;
      })
      .join("");

    listEl.querySelectorAll(".bib-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pub = data.publications[Number(btn.dataset.idx)];
        if (pub && pub.bibtex) openBibtexModal(pub.bibtex);
      });
    });
  }

  function renderExperience(lang) {
    const el = $("experience-list");
    if (!el) return;
    el.innerHTML = data.experience[lang]
      .map(
        (item) => `
          <div class="timeline-item">
            <div class="timeline-head">
              <h3 class="timeline-role">${item.role}</h3>
              <span class="timeline-period">${item.period}</span>
            </div>
            <p class="timeline-org">${item.org}</p>
            <p class="timeline-desc">${item.desc}</p>
          </div>`
      )
      .join("");
  }

  function renderAwards(lang) {
    const el = $("award-list");
    if (!el) return;
    el.innerHTML = data.awards[lang]
      .map(
        (a) =>
          `<li class="award-item"><span class="award-year">${a.year}</span><span class="award-text">${a.text}</span></li>`
      )
      .join("");
  }

  function renderService(lang) {
    const el = $("service-list");
    if (!el) return;
    el.textContent = data.service[lang];
  }

  function openBibtexModal(bibtex) {
    $("bibtex-code").textContent = bibtex;
    $("copy-hint").textContent = "";
    $("bibtex-modal").hidden = false;
  }

  function closeBibtexModal() {
    $("bibtex-modal").hidden = true;
  }

  function setupEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang === currentLang) return;
        currentLang = nextLang;
        localStorage.setItem("academic_lang", currentLang);
        renderAll(currentLang);
      });
    });

    $("theme-toggle").addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme");
      setTheme(curr === "dark" ? "light" : "dark");
    });

    $("modal-close").addEventListener("click", closeBibtexModal);
    $("bibtex-modal").addEventListener("click", (e) => {
      if (e.target === $("bibtex-modal")) closeBibtexModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("bibtex-modal").hidden) closeBibtexModal();
    });

    $("copy-bibtex-btn").addEventListener("click", async () => {
      const text = $("bibtex-code").textContent;
      try {
        await navigator.clipboard.writeText(text);
        $("copy-hint").textContent = data.ui[currentLang].copiedHint;
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        $("copy-hint").textContent = data.ui[currentLang].copiedHint;
      }
    });

    // Highlight active section in top navbar while scrolling
    const topbar = document.querySelector(".topbar");
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const onScroll = () => {
      if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 8);
      if (isSubPage) {
        document.querySelectorAll(".nav-link").forEach((link) => {
          link.classList.toggle("active", link.dataset.section === pageType);
        });
        return;
      }
      const pos = window.scrollY + 120;
      let activeId = sections[0]?.id || "";
      for (const sec of sections) {
        if (
          !sec.hidden &&
          sec.id !== "news" &&
          sec.id !== "publications" &&
          sec.id !== "experience" &&
          sec.offsetTop <= pos
        ) {
          activeId = sec.id;
        }
      }
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.toggle("active", link.dataset.section === activeId);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  let globeInitialized = false;

  function initVisitorGlobe() {
    if (globeInitialized) return;
    const container = $("visitor-widget");
    if (!container) return;
    globeInitialized = true;

    const cmId = data.visitorGlobe?.clustrmapsId?.trim();
    if (cmId) {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.id = "clstr_globe";
      script.src = `https://clustrmaps.com/globe.js?d=${encodeURIComponent(cmId)}`;
      container.appendChild(script);
      return;
    }

    container.innerHTML = `
      <div class="visitor-globe-box">
        <canvas class="visitor-globe-canvas" id="visitor-globe-canvas" width="272" height="272" aria-label="Visitor Globe"></canvas>
      </div>
      <div class="visitor-stats">
        <span class="visitor-stat"><span id="visitor-pv-label"></span> <strong id="busuanzi_value_site_pv">--</strong></span>
        <span class="visitor-sep">·</span>
        <span class="visitor-stat"><span id="visitor-uv-label"></span> <strong id="busuanzi_value_site_uv">--</strong></span>
      </div>`;

    const canvas = $("visitor-globe-canvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    // Simplified world landmass clusters (lat, lon) + pulsing academic hub markers
    const landClusters = [
      // Asia & China
      [44, 125], [40, 116], [31, 121], [23, 113], [35, 104], [36, 139], [37, 127],
      [28, 77], [19, 73], [1, 104], [14, 101], [56, 93], [60, 115], [52, 105], [48, 88],
      // Europe
      [51, 0], [49, 2], [52, 13], [47, 8], [41, 12], [40, -4], [59, 18], [55, 37], [52, 21],
      // North America
      [37, -122], [34, -118], [40, -74], [42, -71], [41, -88], [49, -123], [45, -75], [30, -97], [19, -99], [55, -105],
      // South America
      [-23, -46], [-34, -58], [-12, -77], [4, -74], [-3, -60], [-15, -48],
      // Africa & Oceania
      [30, 31], [-1, 37], [-26, 28], [6, 3], [33, -7], [-34, 151], [-37, 145], [-27, 153], [-32, 116], [-37, 175]
    ];
    const hubs = [
      [43.8, 125.3], // Changchun (JLU)
      [39.9, 116.4], // Beijing
      [31.2, 121.5], // Shanghai
      [37.4, -122.1], // Bay Area
      [51.5, -0.1], // London
      [1.3, 103.8], // Singapore
      [35.7, 139.7] // Tokyo
    ];

    // Dense surface points around land clusters for a crisp dotted globe
    const dots = [];
    landClusters.forEach(([lat, lon], idx) => {
      dots.push([lat, lon]);
      for (let k = 0; k < 4; k++) {
        const a = (idx * 1.7 + k * 1.57);
        dots.push([lat + Math.sin(a) * 5.2, lon + Math.cos(a) * 7.5]);
      }
    });

    let rot = -2.1; // Start facing East Asia / China
    let dragging = false;
    let lastX = 0;

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      rot += (e.clientX - lastX) * 0.012;
      lastX = e.clientX;
    });
    const endDrag = () => {
      dragging = false;
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    function project(latDeg, lonDeg, r, cx, cy, angle) {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180 + angle;
      const tilt = 0.24; // Slight axial tilt
      const x = Math.cos(lat) * Math.sin(lon);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon);
      const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
      return { x: cx + x * r, y: cy - y * r, z };
    }

    let t = 0;
    function draw() {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = w * 0.43;

      ctx.clearRect(0, 0, w, h);

      // Sphere shading
      const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.12, cx, cy, r);
      if (dark) {
        grad.addColorStop(0, "#243a54");
        grad.addColorStop(1, "#121b26");
      } else {
        grad.addColorStop(0, "#f4f8fc");
        grad.addColorStop(1, "#d9e6f4");
      }
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = dark ? "rgba(116,169,230,0.32)" : "rgba(21,63,114,0.22)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Subtle latitude & longitude graticule
      ctx.strokeStyle = dark ? "rgba(148,184,224,0.12)" : "rgba(21,63,114,0.1)";
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(lat, lon, r, cx, cy, rot);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = project(lat, lon, r, cx, cy, rot);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Landmass dots
      for (const [lat, lon] of dots) {
        const p = project(lat, lon, r, cx, cy, rot);
        if (p.z > 0.02) {
          const alpha = 0.25 + 0.65 * p.z;
          ctx.fillStyle = dark
            ? `rgba(134, 186, 240, ${alpha.toFixed(2)})`
            : `rgba(21, 63, 114, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8 + p.z * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Pulsing visitor pins
      t += 0.035;
      hubs.forEach(([lat, lon], idx) => {
        const p = project(lat, lon, r, cx, cy, rot);
        if (p.z > 0.08) {
          const pulse = (Math.sin(t + idx * 1.1) + 1) * 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4 + pulse * 4.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(234, 88, 12, ${(0.12 + 0.22 * (1 - pulse)).toFixed(2)})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.1, 0, Math.PI * 2);
          ctx.fillStyle = idx === 0 ? "#dc2626" : "#ea580c";
          ctx.fill();
        }
      });

      if (!dragging) rot += 0.0042;
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function updateVisitorLabels(lang) {
    const pvLabel = $("visitor-pv-label");
    const uvLabel = $("visitor-uv-label");
    if (pvLabel) pvLabel.textContent = lang === "zh" ? "访问量" : "Views";
    if (uvLabel) uvLabel.textContent = lang === "zh" ? "访客" : "Visitors";
  }

  function renderAll(lang) {
    renderNavAndTitles(lang);
    renderProfile(lang);
    initVisitorGlobe();
    updateVisitorLabels(lang);
    renderAbout(lang);
    renderNews(lang);
    renderPubFilters(lang);
    renderPublications(lang);
    renderExperience(lang);
    renderAwards(lang);
    renderService(lang);
  }

  initTheme();
  renderAll(currentLang);
  setupEvents();
})();
