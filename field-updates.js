/* ==========================================================
   BECTIM — Actualités & Missions (Field Updates)
   Fetches live posts from the Cloudflare Worker feed and renders
   them as native cards, with category filters and a lightbox.
   Loaded after script.js; follows the site language via <html lang>.
   ========================================================== */
(() => {
  "use strict";

  const ENDPOINT = "https://misty-recipe-d515.kennedyaymengaming.workers.dev/posts";
  const FETCH_TIMEOUT_MS = 10000;
  const SKELETON_COUNT = 3;
  const CATEGORIES = ["all", "cnd", "apl", "agreage"];

  const I18N = {
    fr: {
      locale: "fr-FR",
      eyebrow: "ACTUALITÉS & MISSIONS · TERRAIN",
      title: "Sur le terrain avec BECTIM.",
      desc: "Les dernières interventions de nos inspecteurs : contrôles non destructifs, vérification d’appareils de levage et agréage commercial, en direct de nos missions.",
      filters: { all: "Tous", cnd: "CND", apl: "APL", agreage: "Agréage" },
      filterAria: "Filtrer les actualités par catégorie",
      loading: "Chargement des actualités…",
      emptyFilter: "Aucune publication dans cette catégorie pour le moment.",
      readMore: "Lire la suite",
      openAria: "Ouvrir la publication du {date}",
      close: "Fermer la publication",
      dialogLabel: "Publication terrain BECTIM",
      untitled: "Mission terrain",
      imageAlt: "Photo de mission BECTIM du {date}",
      toastBadge: "Dernière actualité",
      toastRegion: "Notification : dernière actualité BECTIM",
      toastOpen: "Voir la dernière actualité du {date}",
      toastClose: "Masquer la notification"
    },
    en: {
      locale: "en-GB",
      eyebrow: "NEWS & MISSIONS · FIELD UPDATES",
      title: "In the field with BECTIM.",
      desc: "The latest work from our inspectors: non-destructive testing, lifting equipment inspections and commercial grading, straight from our missions.",
      filters: { all: "All", cnd: "NDT", apl: "Lifting", agreage: "Grading" },
      filterAria: "Filter updates by category",
      loading: "Loading updates…",
      emptyFilter: "No posts in this category yet.",
      readMore: "Read more",
      openAria: "Open the post from {date}",
      close: "Close post",
      dialogLabel: "BECTIM field update",
      untitled: "Field mission",
      imageAlt: "BECTIM mission photo from {date}",
      toastBadge: "Latest update",
      toastRegion: "Notification: latest BECTIM update",
      toastOpen: "View the latest update from {date}",
      toastClose: "Dismiss notification"
    },
    ar: {
      locale: "ar-DZ",
      eyebrow: "المستجدات والمهام · من الميدان",
      title: "في الميدان مع BECTIM.",
      desc: "آخر تدخلات مفتشينا: الفحص غير الإتلافي، معاينة أجهزة الرفع والمعاينة التجارية، مباشرة من مهامنا الميدانية.",
      filters: { all: "الكل", cnd: "الفحص غير الإتلافي", apl: "أجهزة الرفع", agreage: "المعاينة التجارية" },
      filterAria: "تصفية المستجدات حسب الفئة",
      loading: "جارٍ تحميل المستجدات…",
      emptyFilter: "لا توجد منشورات في هذه الفئة حاليًا.",
      readMore: "اقرأ المزيد",
      openAria: "فتح منشور {date}",
      close: "إغلاق المنشور",
      dialogLabel: "مستجدات ميدانية من BECTIM",
      untitled: "مهمة ميدانية",
      imageAlt: "صورة مهمة BECTIM بتاريخ {date}",
      toastBadge: "آخر المستجدات",
      toastRegion: "إشعار: آخر مستجدات BECTIM",
      toastOpen: "عرض آخر منشور بتاريخ {date}",
      toastClose: "إخفاء الإشعار"
    }
  };

  const section = document.getElementById("actualites");
  const grid = document.getElementById("updatesGrid");
  const filtersEl = document.getElementById("updatesFilters");
  const statusEl = document.getElementById("updatesStatus");
  const modal = document.getElementById("updateModal");
  if (!section || !grid || !filtersEl || !modal) return;

  const modalImageWrap = document.getElementById("updateModalMedia");
  const modalImage = document.getElementById("updateModalImage");
  const modalDate = document.getElementById("updateModalDate");
  const modalTags = document.getElementById("updateModalTags");
  const modalText = document.getElementById("updateModalText");
  const modalClose = document.getElementById("closeUpdateModal");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const hasGsap = Boolean(gsap && ScrollTrigger) && !reducedMotion;

  let posts = [];
  let activeCategory = "all";
  let lastFocus = null;
  let openPostId = null;

  const lang = () => (I18N[document.documentElement.lang] ? document.documentElement.lang : "fr");
  const dict = () => I18N[lang()];
  const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
  const escapeHtml = value => String(value ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  // "Agréage", "#agreage", "AGREAGE" → "agreage"
  const normalizeTag = tag => String(tag || "")
    .replace(/^#/, "")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .trim().toLowerCase();

  const formatDate = (timestamp, style = "long") => {
    const date = new Date(timestamp);
    if (Number.isNaN(date.getTime())) return "";
    const options = style === "long"
      ? { day: "numeric", month: "long", year: "numeric" }
      : { day: "2-digit", month: "short", year: "numeric" };
    try {
      return new Intl.DateTimeFormat(dict().locale, options).format(date);
    } catch (error) {
      return date.toLocaleDateString();
    }
  };

  const tagLabel = key => dict().filters[key] || key.toUpperCase();

  function sanitizePosts(raw) {
    if (!Array.isArray(raw)) return [];
    return raw
      .map(post => ({
        id: post && post.id != null ? String(post.id) : "",
        date: Number(post && post.date) || 0,
        text: typeof (post && post.text) === "string" ? post.text.trim() : "",
        image: typeof (post && post.image) === "string" && /^https?:\/\//i.test(post.image.trim()) ? post.image.trim() : "",
        tags: Array.isArray(post && post.tags)
          ? [...new Set(post.tags.map(normalizeTag).filter(tag => CATEGORIES.includes(tag) && tag !== "all"))]
          : []
      }))
      .filter(post => post.id && (post.text || post.image))
      .sort((a, b) => b.date - a.date);
  }

  // ---------- Rendering ----------
  function renderSkeletons() {
    grid.setAttribute("aria-busy", "true");
    grid.innerHTML = Array.from({ length: SKELETON_COUNT }, () => `
      <li class="update-card update-card--skeleton" aria-hidden="true">
        <span class="update-media"></span>
        <span class="update-body">
          <span class="skeleton-line skeleton-line--short"></span>
          <span class="skeleton-line"></span>
          <span class="skeleton-line"></span>
          <span class="skeleton-line skeleton-line--mid"></span>
        </span>
      </li>`).join("");
    if (statusEl) statusEl.textContent = dict().loading;
  }

  function renderHeading() {
    const d = dict();
    section.querySelectorAll("[data-updates-i18n]").forEach(el => {
      const value = d[el.dataset.updatesI18n];
      if (typeof value === "string") el.textContent = value;
    });
  }

  function renderFilters() {
    const d = dict();
    filtersEl.setAttribute("aria-label", d.filterAria);
    filtersEl.innerHTML = CATEGORIES.map(key => `
      <button class="updates-filter${key === activeCategory ? " is-active" : ""}" type="button"
        data-category="${key}" aria-pressed="${key === activeCategory}">${escapeHtml(d.filters[key])}</button>`).join("");
  }

  function placeholderMedia() {
    return `<span class="update-media update-media--placeholder" aria-hidden="true">
        <span class="reg reg-tl"></span><span class="reg reg-tr"></span><span class="reg reg-bl"></span><span class="reg reg-br"></span>
        <span class="update-placeholder-mark">BECTIM</span>
      </span>`;
  }

  function cardMarkup(post) {
    const d = dict();
    const longDate = formatDate(post.date, "long");
    const shortDate = formatDate(post.date, "short");
    const tags = post.tags.map(tag => `<span class="update-tag" data-tag="${tag}">${escapeHtml(tagLabel(tag))}</span>`).join("");
    const media = post.image
      ? `<span class="update-media">
          <img src="${escapeHtml(post.image)}" alt="${escapeHtml(fill(d.imageAlt, { date: longDate }))}" loading="lazy" decoding="async">
          <span class="reg reg-tl"></span><span class="reg reg-br"></span>
        </span>`
      : placeholderMedia();
    const text = post.text || d.untitled;

    return `
      <li class="update-card-item">
        <button class="update-card" type="button" data-post-id="${escapeHtml(post.id)}"
          aria-haspopup="dialog" aria-label="${escapeHtml(fill(d.openAria, { date: longDate }))}">
          ${media}
          <span class="update-body">
            <span class="update-meta">
              <time class="update-date ltr-num" datetime="${new Date(post.date).toISOString()}">${escapeHtml(shortDate)}</time>
              ${tags ? `<span class="update-tags">${tags}</span>` : ""}
            </span>
            <span class="update-text" dir="auto">${escapeHtml(text)}</span>
            <span class="update-more">${escapeHtml(d.readMore)} <span class="dir-arrow" aria-hidden="true">→</span></span>
          </span>
        </button>
      </li>`;
  }

  function renderGrid({ animate = false } = {}) {
    const visible = activeCategory === "all" ? posts : posts.filter(post => post.tags.includes(activeCategory));
    grid.removeAttribute("aria-busy");
    if (statusEl) statusEl.textContent = "";

    if (!visible.length) {
      grid.innerHTML = `<li class="updates-empty">${escapeHtml(dict().emptyFilter)}</li>`;
    } else {
      grid.innerHTML = visible.map(cardMarkup).join("");
      grid.querySelectorAll(".update-media img").forEach(img => {
        img.addEventListener("error", () => {
          const media = img.closest(".update-media");
          if (media) media.outerHTML = placeholderMedia();
        }, { once: true });
      });
    }

    if (hasGsap && animate) {
      const cards = grid.querySelectorAll(".update-card-item");
      gsap.fromTo(cards, { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" });
    }
    if (ScrollTrigger) ScrollTrigger.refresh();
  }

  function revealOnScroll() {
    if (!hasGsap) return;
    const cards = [...grid.querySelectorAll(".update-card-item")];
    if (!cards.length) return;
    gsap.set(cards, { y: 44, opacity: 0 });
    ScrollTrigger.batch(cards, {
      start: "top 96%",
      once: true,
      onEnter: group => gsap.to(group, { y: 0, opacity: 1, duration: 0.95, stagger: 0.09, ease: "power3.out", overwrite: "auto", clearProps: "transform,opacity" })
    });
    gsap.fromTo(filtersEl, { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: filtersEl, start: "top 92%", once: true } });
  }

  function hideSection() {
    section.hidden = true;
    section.setAttribute("aria-hidden", "true");
    if (ScrollTrigger) ScrollTrigger.refresh();
  }

  // ---------- Lightbox ----------
  function setScrollLocked(locked) {
    if (typeof window.bectimSetScrollLocked === "function") window.bectimSetScrollLocked(locked);
    else document.body.classList.toggle("modal-open", locked);
  }

  function populateModal(post) {
    const d = dict();
    const longDate = formatDate(post.date, "long");
    modal.setAttribute("aria-label", d.dialogLabel);
    modalClose.setAttribute("aria-label", d.close);
    modalDate.textContent = longDate;
    modalDate.setAttribute("datetime", new Date(post.date).toISOString());
    modalTags.innerHTML = post.tags.map(tag => `<span class="update-tag" data-tag="${tag}">${escapeHtml(tagLabel(tag))}</span>`).join("");
    modalText.textContent = post.text;
    modalText.hidden = !post.text;
    if (post.image) {
      modalImage.src = post.image;
      modalImage.alt = fill(d.imageAlt, { date: longDate });
      modalImageWrap.hidden = false;
    } else {
      modalImage.removeAttribute("src");
      modalImage.alt = "";
      modalImageWrap.hidden = true;
    }
    modal.classList.toggle("update-modal--text-only", !post.image);
  }

  function openModal(postId, returnFocusTo) {
    const post = posts.find(item => item.id === postId);
    if (!post) return;
    openPostId = postId;
    lastFocus = returnFocusTo || document.activeElement;
    populateModal(post);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    setScrollLocked(true);
    modal.querySelector(".update-panel").scrollTop = 0;
    window.requestAnimationFrame(() => modalClose.focus());
  }

  function closeModal() {
    if (!modal.classList.contains("is-open")) return;
    openPostId = null;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    setScrollLocked(false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function trapFocus(event) {
    const focusables = [...modal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')]
      .filter(el => !el.hidden && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }


  // ---------- Floating corner toast: latest post ----------
  // Reuses the posts fetched above (no second request). Hidden for good once
  // the visitor dismisses or opens it, until a newer post id is published.
  const TOAST_STORAGE_KEY = "bectim_last_seen_post";
  const TOAST_DELAY_MS = 3000;
  const toast = document.getElementById("newsToast");
  const toastOpenBtn = document.getElementById("newsToastOpen");
  const toastCloseBtn = document.getElementById("newsToastClose");
  const toastThumb = document.getElementById("newsToastThumb");
  const toastBadge = document.getElementById("newsToastBadge");
  const toastText = document.getElementById("newsToastText");
  let toastPost = null;
  let toastHideTimer = null;

  const readSeenId = () => {
    try { return localStorage.getItem(TOAST_STORAGE_KEY); } catch (error) { return null; }
  };
  const markSeen = id => {
    try { localStorage.setItem(TOAST_STORAGE_KEY, String(id)); } catch (error) { /* storage blocked */ }
  };
  // Numeric ids: only a strictly higher id counts as newer. Other ids: any change.
  const isNewer = (id, seenId) => {
    if (seenId === null || seenId === "") return true;
    const a = Number(id);
    const b = Number(seenId);
    return Number.isFinite(a) && Number.isFinite(b) ? a > b : String(id) !== String(seenId);
  };

  function renderToast() {
    if (!toast || !toastPost) return;
    const d = dict();
    const longDate = formatDate(toastPost.date, "long");
    toast.setAttribute("aria-label", d.toastRegion);
    toastBadge.textContent = d.toastBadge;
    toastText.textContent = toastPost.text || d.untitled;
    toastOpenBtn.setAttribute("aria-label", `${d.toastBadge} — ${toastPost.text ? toastPost.text.slice(0, 120) : fill(d.toastOpen, { date: longDate })}`);
    toastCloseBtn.setAttribute("aria-label", d.toastClose);
  }

  function hideToast() {
    if (!toast || toast.hidden) return;
    toast.classList.remove("is-visible");
    window.clearTimeout(toastHideTimer);
    toastHideTimer = window.setTimeout(() => { toast.hidden = true; }, reducedMotion ? 0 : 500);
  }

  function showToast() {
    if (!toast || !toastPost) return;
    // Never pop over an open modal or the mobile menu: wait and retry.
    if (document.querySelector(".modal-layer.is-open") || document.documentElement.classList.contains("menu-open")) {
      window.setTimeout(showToast, 2000);
      return;
    }
    renderToast();
    toast.hidden = false;
    void toast.offsetWidth; // commit the hidden state so the slide-up transition runs
    toast.classList.add("is-visible");
  }

  // Resolves when the intro splash is gone (or immediately if it never plays).
  function whenIntroDone() {
    const curtain = document.getElementById("introCurtain");
    const done = () => !curtain || curtain.classList.contains("is-hidden");
    if (done()) return Promise.resolve();
    return new Promise(resolve => {
      const observer = new MutationObserver(() => {
        if (done()) {
          observer.disconnect();
          resolve();
        }
      });
      observer.observe(curtain, { attributes: true, attributeFilter: ["class"] });
    });
  }

  const whenPageLoaded = () => (document.readyState === "complete"
    ? Promise.resolve()
    : new Promise(resolve => window.addEventListener("load", resolve, { once: true })));

  function initToast() {
    if (!toast || !posts.length) return;
    const latest = posts[0];
    if (!isNewer(latest.id, readSeenId())) return;
    toastPost = latest;

    if (latest.image) {
      toastThumb.src = latest.image;
      toastThumb.hidden = false;
      toastThumb.addEventListener("error", () => { toastThumb.hidden = true; }, { once: true });
    } else {
      toastThumb.hidden = true;
    }
    renderToast();

    toastOpenBtn.addEventListener("click", () => {
      markSeen(toastPost.id);
      hideToast();
      // After closing the lightbox, return focus to the matching card (the toast is gone).
      const card = grid.querySelector(`.update-card[data-post-id="${CSS.escape(toastPost.id)}"]`);
      const heading = section.querySelector("h2");
      if (!card && heading) heading.setAttribute("tabindex", "-1");
      openModal(toastPost.id, card || heading);
    });
    toastCloseBtn.addEventListener("click", () => {
      markSeen(toastPost.id);
      hideToast();
    });

    Promise.all([whenPageLoaded(), whenIntroDone()])
      .then(() => window.setTimeout(showToast, TOAST_DELAY_MS));
  }

  // ---------- Events ----------
  filtersEl.addEventListener("click", event => {
    const btn = event.target.closest(".updates-filter");
    if (!btn || btn.dataset.category === activeCategory) return;
    activeCategory = btn.dataset.category;
    filtersEl.querySelectorAll(".updates-filter").forEach(el => {
      const active = el === btn;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", String(active));
    });
    renderGrid({ animate: true });
  });

  grid.addEventListener("click", event => {
    const card = event.target.closest(".update-card[data-post-id]");
    if (card) openModal(card.dataset.postId);
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", event => {
    if (!modal.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
    } else if (event.key === "Tab") {
      trapFocus(event);
    }
  });

  // Re-render labels and dates whenever script.js switches the language.
  new MutationObserver(() => {
    if (section.hidden) return;
    renderHeading();
    renderFilters();
    if (posts.length) renderGrid();
    else renderSkeletons();
    renderToast();
    if (openPostId) {
      const post = posts.find(item => item.id === openPostId);
      if (post) populateModal(post);
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // ---------- Boot ----------
  async function load() {
    renderHeading();
    renderFilters();
    renderSkeletons();
    const controller = "AbortController" in window ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS) : null;
    try {
      const response = await fetch(ENDPOINT, { headers: { Accept: "application/json" }, signal: controller ? controller.signal : undefined });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      posts = sanitizePosts(await response.json());
      if (!posts.length) {
        hideSection();
        return;
      }
      renderGrid();
      revealOnScroll();
      initToast();
    } catch (error) {
      hideSection();
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  }

  load();
})();
