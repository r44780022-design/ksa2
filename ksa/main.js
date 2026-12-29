/* ==========================================================================
   Khubra Al Hawa Co. — Multi-Page Corporate Logic & Bilingual RTL Engine
   Supports EN / AR with localStorage persistence across all active pages.
   ========================================================================== */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktopMotion = !prefersReduced && window.matchMedia("(min-width: 768px) and (pointer: fine)").matches;
  const LANG_KEY = "khubra_lang";

  const REGIONS = {
    central: {
      en: {
        title: "Central Region",
        desc: "Riyadh retail, airport, controlled-access and commercial destinations, plus regional branch networks.",
        cities: ["Riyadh", "Al Kharj", "Al Quwayiyah", "Al Majma’ah", "Diriyah", "Qassim", "Buraydah", "Unaizah"]
      },
      ar: {
        title: "المنطقة الوسطى",
        desc: "وجهات الرياض التجارية والمطارات والمواقع محدودة الدخول وشبكات الفروع الإقليمية.",
        cities: ["الرياض", "الخرج", "القويعية", "المجمعة", "الدرعية", "القصيم", "بريدة", "عنيزة"]
      }
    },
    western: {
      en: {
        title: "Western Region",
        desc: "Jeddah coastal malls, Makkah, Madinah, Taif, Yanbu, KAEC and university campus environments.",
        cities: ["Jeddah", "Makkah", "Madinah", "Taif", "Yanbu", "KAEC", "Thuwal / KAUST"]
      },
      ar: {
        title: "المنطقة الغربية",
        desc: "مجمعات جدة الساحلية ومكة المكرمة والمدينة المنورة والطائف وينبع ومدينة الملك عبدالله الاقتصادية وكاوست.",
        cities: ["جدة", "مكة المكرمة", "المدينة المنورة", "الطائف", "ينبع", "مدينة الملك عبدالله الاقتصادية", "ثول / كاوست"]
      }
    },
    eastern: {
      en: {
        title: "Eastern Region",
        desc: "Major commercial destinations, airports, university campuses and industrial hubs.",
        cities: ["Dammam", "Dhahran", "Al Khobar", "Jubail", "Ras Tanura", "Hafr Al Batin", "Al Khafji"]
      },
      ar: {
        title: "المنطقة الشرقية",
        desc: "الوجهات التجارية الرئيسية والمطارات والجامعات والمدن الصناعية في المنطقة الشرقية.",
        cities: ["الدمام", "الظهران", "الخبر", "جبيل", "رأس تنورة", "حفر الباطن", "الخفجي"]
      }
    },
    southern: {
      en: {
        title: "Southern Region",
        desc: "Multi-branch commercial and retail service coverage across Abha, Khamis Mushait, Jazan and Najran.",
        cities: ["Abha", "Khamis Mushait", "Jazan", "Najran", "Aseer Region"]
      },
      ar: {
        title: "المنطقة الجنوبية",
        desc: "تغطية المجمعات التجارية وشبكات الفروع في أبها وخميس مشيط وجازان ونجران وعسير.",
        cities: ["أبها", "خميس مشيط", "جازان", "نجران", "منطقة عسير"]
      }
    },
    north: {
      en: {
        title: "Northern & North-Western Region",
        desc: "Giga-project and regional commercial service across NEOM area, Tabuk, AlUla and Hail.",
        cities: ["Tabuk", "AlUla", "Hail", "NEOM area"]
      },
      ar: {
        title: "المنطقة الشمالية والشمالية الغربية",
        desc: "دعم المشاريع الكبرى وشبكات الفروع في نيوم وتبوك والعلا وحائل.",
        cities: ["تبوك", "العلا", "حائل", "منطقة نيوم"]
      }
    }
  };

  const I18N_AR = {
    "skip": "الانتقال إلى المحتوى الرئيسي",
    "brand.name": "شركة خبراء الهواء",
    "brand.sub": "لصيانة المعدات",
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.why": "لماذا نحن",
    "nav.services": "الخدمات",
    "nav.projects": "المشاريع",
    "nav.industries": "القطاعات",
    "nav.coverage": "المواقع",
    "nav.contact": "اتصل بنا",
    "nav.privacy": "سياسة الخصوصية",
    "srv.all": "جميع الخدمات",
    "srv.hvacr": "صيانة التكييف والتبريد HVAC/R",
    "srv.ppm": "الصيانة الوقائية (PPM)",
    "srv.corrective": "الصيانة التصحيحية والأعطال",
    "srv.install": "التركيب والاستبدال والإصلاح",
    "srv.refrig": "التبريد وغرف التبريد",
    "srv.elec": "التوزيع الكهربائي والتحكم",
    "srv.comm": "الاختبار والتشغيل والتشخيص",
    "srv.insp": "الفحص والتنظيف والتقارير",
    "ch.1": "أنظمة التكييف HVAC/R",
    "ch.2": "التبريد وغرف التبريد",
    "ch.3": "الكهرباء وأنظمة التحكم",
    "ch.4": "الميكانيكا والتشغيل",
    "cta.discuss": "ناقش مشروعك",
    "cta.explore": "استكشف خدماتنا",
    "cta.quote": "اتصل بنا",
    "cta.contact": "تواصل مع فريقنا",
    "cta.discover": "تعرّف على الشركة",
    "map.badge": "المملكة العربية السعودية · 5 مناطق",
    "map.reset": "إعادة الضبط",
    "hero.eyebrow": "شركة هندسية مسجلة في المملكة العربية السعودية",
    "hero.title": "<span class=\"line-mask\"><span class=\"line-inner\">موثوقية <span class=\"hl\">هندسية.</span></span></span><span class=\"line-mask\"><span class=\"line-inner\">أداء <span class=\"hl\">مستدام.</span></span></span>",
    "hero.desc": "تقدم شركة خبراء الهواء حلولاً متكاملة لصيانة أنظمة التكييف والتبريد والكهرباء والأنظمة الكهروميكانيكية (MEP) للمنشآت التجارية والمؤسسية في المملكة العربية السعودية.",
    "metric.loc": "موقع عميل تم خدمته حتى تاريخه",
    "metric.work": "طاقة الكوادر الفنية والمساندة",
    "metric.ksa": "تغطية متعددة المناطق في المملكة",
    "sec.about.ey": "عن الشركة",
    "sec.about.t": "شريك صيانة موثوق للمنشآت التشغيلية.",
    "sec.cap.ey": "القدرات الأساسية",
    "sec.cap.t": "أربعة تخصصات فنية متكاملة",
    "sec.maint.ey": "برامج الصيانة",
    "sec.maint.t": "الصيانة الوقائية والتصحيحية",
    "sec.proj.ey": "المشاريع والخبرات",
    "sec.proj.t": "خبرة ميدانية في بيئات تشغيلية عالية المتطلبات.",
    "sec.proc.ey": "منهجية العمل",
    "sec.proc.t": "خمس خطوات منضبطة لتقديم الخدمة",
    "sec.cov.ey": "التغطية الوطنية",
    "sec.cov.t": "نخدم المنشآت في جميع مناطق المملكة.",
    "final.title": "لنجعل منشآتكم تعمل بكفاءة دائمة.",
    "final.desc": "سواء كنتم بحاجة إلى صيانة دورية أو دعم فني أو خدمات هندسية لمشاريع محددة، تواصلوا مع فريقنا لمناقشة متطلباتكم.",
    "foot.company": "الشركة",
    "foot.services": "الخدمات",
    "foot.contact": "التواصل"
  };

  const originalEn = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (!(k in originalEn)) {
      originalEn[k] = k === "hero.title" ? el.innerHTML : el.textContent;
    }
  });

  let currentLang = "en";
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "ar" || saved === "en") currentLang = saved;
  } catch {
    // ignore storage errors
  }

  let currentRegion = "central";
  const regionTitle = document.getElementById("regionTitle");
  let leafletMap = null;
  let routeLayers = {};
  let cityMarkers = [];

  const REGION_VIEWS = {
    central: { center: [24.71, 46.67], zoom: 6 },
    western: { center: [22.6, 39.5], zoom: 6 },
    eastern: { center: [26.2, 49.6], zoom: 6 },
    southern: { center: [18.1, 43.2], zoom: 6 },
    north: { center: [27.8, 37.8], zoom: 6 }
  };

  const KSA_CITIES = [
    { region: "central", name: "Riyadh HQ", coords: [24.7136, 46.6753], hq: true, hub: true, dir: "right" },
    { region: "central", name: "Al Kharj", coords: [24.1556, 47.3346] },
    { region: "central", name: "Buraydah / Qassim", coords: [26.326, 43.975] },
    { region: "central", name: "Al Majma’ah", coords: [25.9041, 45.3446] },
    { region: "western", name: "Jeddah", coords: [21.4858, 39.1925], hub: true, dir: "left" },
    { region: "western", name: "Makkah", coords: [21.3891, 39.8579] },
    { region: "western", name: "Madinah", coords: [24.5247, 39.5692] },
    { region: "western", name: "Taif", coords: [21.2703, 40.4158] },
    { region: "western", name: "Yanbu", coords: [24.0232, 38.19] },
    { region: "western", name: "KAEC / KAUST", coords: [22.3095, 39.1047] },
    { region: "eastern", name: "Dammam", coords: [26.4207, 50.0888], hub: true, dir: "top" },
    { region: "eastern", name: "Dhahran / Al Khobar", coords: [26.2361, 50.0393] },
    { region: "eastern", name: "Jubail", coords: [27.0112, 49.6583] },
    { region: "eastern", name: "Hafr Al Batin", coords: [28.4328, 45.9708] },
    { region: "southern", name: "Abha / Khamis", coords: [18.2164, 42.5053], hub: true, dir: "bottom" },
    { region: "southern", name: "Jazan", coords: [16.8892, 42.5511] },
    { region: "southern", name: "Najran", coords: [17.4924, 44.1277] },
    { region: "north", name: "Tabuk", coords: [28.3838, 36.555] },
    { region: "north", name: "NEOM area", coords: [28.1, 35.1], hub: true, dir: "bottom" },
    { region: "north", name: "AlUla", coords: [26.6084, 37.9232] },
    { region: "north", name: "Hail", coords: [27.5114, 41.7208] }
  ];

  function renderRegion(key, fly = false) {
    if (!regionTitle || !REGIONS[key]) return;
    currentRegion = key;
    const loc = REGIONS[key][currentLang];
    regionTitle.textContent = loc.title;
    const descEl = document.getElementById("regionDesc");
    if (descEl) descEl.textContent = loc.desc;
    const citiesEl = document.getElementById("regionCities");
    if (citiesEl) {
      citiesEl.innerHTML = "";
      loc.cities.forEach((city) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "city-chip";
        chip.textContent = city;
        chip.addEventListener("click", () => {
          if (!leafletMap) return;
          const lower = city.toLowerCase();
          const match = KSA_CITIES.find((c) => lower.includes(c.name.toLowerCase().split(" /")[0].split(" area")[0].replace(" hq", "")) || c.name.toLowerCase().includes(lower.split(" /")[0]));
          if (match) {
            leafletMap.flyTo(match.coords, 7, { duration: 0.8 });
            const entry = cityMarkers.find((m) => m.name === match.name);
            if (entry) setTimeout(() => entry.marker.openPopup(), 450);
          }
        });
        citiesEl.appendChild(chip);
      });
      if (!prefersReduced && window.gsap) {
        const panel = regionTitle.closest(".region-panel");
        if (panel) {
          gsap.fromTo(panel, { opacity: 0.55, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform" });
        }
        gsap.fromTo(
          citiesEl.children,
          { opacity: 0, y: 10, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.32, stagger: 0.035, ease: "power2.out", clearProps: "transform" }
        );
      }
    }
    document.querySelectorAll(".region-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.region === key));

    const statusPill = document.getElementById("mapStatusPill");
    if (statusPill) {
      const compact = window.innerWidth <= 420;
      const shortTitle = loc.title
        .replace(" Region", "")
        .replace(" / NW", "")
        .replace("المنطقة ", "");
      statusPill.textContent = compact
        ? `${shortTitle} · ${loc.cities.length}`
        : (currentLang === "ar"
            ? `${loc.title} · ${loc.cities.length} مدن`
            : `${loc.title} · ${loc.cities.length} cities`);
    }

    if (leafletMap) {
      cityMarkers.forEach(({ marker, region }) => {
        const el = marker.getElement()?.querySelector(".kah-marker");
        if (el) el.classList.toggle("is-active", region === key);
      });
      Object.entries(routeLayers).forEach(([rKey, line]) => {
        line.setStyle({
          color: rKey === key ? "#38b6ff" : "rgba(56,182,255,0.22)",
          weight: rKey === key ? 2.4 : 1.2,
          dashArray: rKey === key ? null : "4 6"
        });
      });
      if (fly && REGION_VIEWS[key]) {
        leafletMap.flyTo(REGION_VIEWS[key].center, REGION_VIEWS[key].zoom, { duration: 0.85 });
      }
    }
  }

  const langToggle = document.getElementById("langToggle");
  let arabicFontLoaded = false;
  let arabicPackLoading = false;
  function ensureArabicFont() {
    if (!arabicFontLoaded) {
      arabicFontLoaded = true;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap";
      document.head.appendChild(link);
    }
    if (window.KAH_I18N_AR_PACK) {
      window.KAH_I18N_AR_PACK.apply(currentLang === "ar");
    } else if (!arabicPackLoading) {
      arabicPackLoading = true;
      const script = document.createElement("script");
      script.src = "i18n-ar.js?v=2";
      script.defer = true;
      script.onload = () => {
        arabicPackLoading = false;
        if (window.KAH_I18N_AR_PACK) {
          window.KAH_I18N_AR_PACK.apply(currentLang === "ar");
        }
      };
      script.onerror = () => { arabicPackLoading = false; };
      document.head.appendChild(script);
    }
  }
  function applyLanguage(lang) {
    currentLang = lang;
    const isAr = lang === "ar";
    if (isAr) {
      ensureArabicFont();
    } else if (window.KAH_I18N_AR_PACK) {
      window.KAH_I18N_AR_PACK.apply(false);
    }
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* noop */ }
    if (langToggle) {
      langToggle.textContent = isAr ? "EN" : "العربية";
      langToggle.setAttribute("aria-label", isAr ? "Switch to English" : "التبديل إلى العربية");
    }
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (isAr && I18N_AR[k]) {
        if (k === "hero.title") el.innerHTML = I18N_AR[k];
        else el.textContent = I18N_AR[k];
      } else if (originalEn[k]) {
        if (k === "hero.title") el.innerHTML = originalEn[k];
        else el.textContent = originalEn[k];
      }
    });
    renderRegion(currentRegion);
  }

  let mapPillResizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(mapPillResizeTimer);
    mapPillResizeTimer = setTimeout(() => {
      if (document.getElementById("mapStatusPill")) renderRegion(currentRegion);
    }, 150);
  }, { passive: true });

  if (langToggle) {
    langToggle.addEventListener("click", () => applyLanguage(currentLang === "en" ? "ar" : "en"));
  }
  applyLanguage(currentLang);

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(currentLang === "ar" ? `تم النسخ: ${val}` : `Copied: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // Accessible Header Services Dropdown (click, Enter/Space, Escape, outside click)
  document.querySelectorAll(".nav-dropdown").forEach((dd) => {
    const btn = dd.querySelector("button");
    if (!btn) return;
    const closeDropdown = (dismiss = false) => {
      dd.classList.remove("is-open");
      if (dismiss) dd.classList.add("is-dismissed");
      btn.setAttribute("aria-expanded", "false");
    };
    dd.addEventListener("mouseleave", () => dd.classList.remove("is-dismissed"));
    dd.addEventListener("focusout", (e) => {
      if (!dd.contains(e.relatedTarget)) dd.classList.remove("is-dismissed");
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      dd.classList.remove("is-dismissed");
      const willOpen = !dd.classList.contains("is-open");
      document.querySelectorAll(".nav-dropdown.is-open").forEach((other) => {
        if (other !== dd) {
          other.classList.remove("is-open");
          other.querySelector("button")?.setAttribute("aria-expanded", "false");
        }
      });
      dd.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
    dd.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDropdown(true);
        btn.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (!dd.contains(e.target)) closeDropdown();
    });
  });

  // Mobile drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const siteHeaderEl = document.getElementById("siteHeader");
  if (menuToggle && mobileDrawer) {
    const syncDrawerTop = () => {
      if (siteHeaderEl) {
        const bottom = Math.max(0, Math.round(siteHeaderEl.getBoundingClientRect().bottom));
        mobileDrawer.style.top = `${bottom}px`;
      }
    };
    const closeDrawer = (returnFocus = false) => {
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (returnFocus) menuToggle.focus();
    };
    menuToggle.addEventListener("click", () => {
      syncDrawerTop();
      const open = mobileDrawer.classList.toggle("is-open");
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        closeDrawer(true);
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && mobileDrawer.classList.contains("is-open")) {
        closeDrawer(false);
      } else if (mobileDrawer.classList.contains("is-open")) {
        syncDrawerTop();
      }
    }, { passive: true });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => closeDrawer(false));
    });
  }

  // Helper: Smooth quadratic curve points between two lat/lng coordinates for network arcs
  function buildArc(start, end, curveFactor) {
    const pts = [];
    const midLat = (start[0] + end[0]) / 2 + (end[1] - start[1]) * curveFactor;
    const midLng = (start[1] + end[1]) / 2 - (end[0] - start[0]) * curveFactor;
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lat = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * midLat + t * t * end[0];
      const lng = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * midLng + t * t * end[1];
      pts.push([lat, lng]);
    }
    return pts;
  }

  // Approximate crisp Kingdom of Saudi Arabia outline polygon for hero highlight
  const KSA_OUTLINE = [
    [32.15, 39.20], [31.50, 37.00], [30.10, 37.90], [29.35, 34.96], [28.05, 35.15],
    [26.20, 36.45], [24.00, 38.05], [21.50, 39.10], [19.50, 40.85], [16.90, 42.65],
    [16.38, 42.90], [17.40, 43.45], [17.45, 44.30], [16.95, 47.00], [19.00, 52.00],
    [21.95, 55.66], [22.90, 55.00], [24.20, 51.60], [24.60, 51.20], [25.95, 50.25],
    [26.85, 49.95], [28.50, 48.55], [29.05, 47.70], [29.30, 46.55], [30.10, 44.80],
    [31.05, 42.20], [32.15, 39.20]
  ];

  // Initialize Real Executive Leaflet Map (lazy-loaded on Home so initial paint stays instant)
  const mapEl = document.getElementById("ksaLeafletMap");
  let leafletLoading = false;
  let leafletInitialized = false;

  function initLeafletMap() {
    if (!mapEl || leafletInitialized || !window.L || typeof window.L.map !== "function") return;
    leafletInitialized = true;
    const isNarrowMap = (mapEl.clientWidth || window.innerWidth) < 480;
    const baseZoom = isNarrowMap ? 4 : 5;
    try {
      leafletMap = window.L.map(mapEl, {
        center: [24.1, 44.6],
        zoom: baseZoom,
        minZoom: 4,
        maxZoom: 12,
        scrollWheelZoom: false
      });

      // Clean base layer ONLY — zero cluttered competing background city/country labels
      window.L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri",
        maxZoom: 16
      }).addTo(leafletMap);

      // Highlight Kingdom of Saudi Arabia silhouette with subtle cyan glow halo
      window.L.polygon(KSA_OUTLINE, {
        color: "rgba(56, 182, 255, 0.58)",
        weight: 1.6,
        fillColor: "#0083cd",
        fillOpacity: 0.14,
        interactive: false
      }).addTo(leafletMap);

      const riyadh = [24.7136, 46.6753];
      const hubs = {
        western: { dest: [21.4858, 39.1925], curve: -0.18 },
        eastern: { dest: [26.4207, 50.0888], curve: 0.22 },
        southern: { dest: [18.2164, 42.5053], curve: 0.14 },
        north: { dest: [28.1, 35.1], curve: -0.14 }
      };
      Object.entries(hubs).forEach(([rKey, cfg]) => {
        routeLayers[rKey] = window.L.polyline(buildArc(riyadh, cfg.dest, cfg.curve), {
          color: "rgba(56,182,255,0.38)",
          weight: 1.7,
          dashArray: "4 6"
        }).addTo(leafletMap);
      });

      KSA_CITIES.forEach((city) => {
        const icon = window.L.divIcon({
          className: "",
          html: `<div class="kah-marker${city.hq ? " is-hq" : ""}${city.region === "central" ? " is-active" : ""}"></div>`,
          iconSize: city.hq ? [16, 16] : [11, 11],
          iconAnchor: city.hq ? [8, 8] : [5.5, 5.5]
        });
        const marker = window.L.marker(city.coords, { icon }).addTo(leafletMap);
        marker.bindPopup(`<strong>${city.name}</strong>${REGIONS[city.region].en.title}`);
        marker.bindTooltip(city.name, {
          permanent: Boolean(city.hub),
          direction: city.dir || "top",
          offset: city.dir === "left" ? [-10, 0] : city.dir === "right" ? [10, 0] : city.dir === "bottom" ? [0, 10] : [0, -10],
          className: city.hub ? "kah-map-label" : "kah-map-tooltip"
        });
        marker.on("click", () => renderRegion(city.region, false));
        cityMarkers.push({ marker, region: city.region, name: city.name });
      });

      const resetBtn = document.getElementById("mapResetBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          const rz = (mapEl.clientWidth || window.innerWidth) < 480 ? 4 : 5;
          leafletMap.flyTo([24.1, 44.6], rz, { duration: 0.75 });
        });
      }

      renderRegion(currentRegion, false);
      setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 250);
    } catch (err) {
      console.error("Leaflet map init failed:", err);
      leafletMap = null;
    }
  }

  function loadLeafletAndInit() {
    if (!mapEl || leafletInitialized || leafletLoading) return;
    if (window.L && typeof window.L.map === "function") {
      initLeafletMap();
      return;
    }
    leafletLoading = true;
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = () => initLeafletMap();
    script.onerror = () => { leafletLoading = false; };
    document.head.appendChild(script);
  }

  if (mapEl) {
    if (window.L && typeof window.L.map === "function") {
      initLeafletMap();
    } else if ("IntersectionObserver" in window) {
      const mapIo = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          mapIo.disconnect();
          loadLeafletAndInit();
        }
      }, { rootMargin: "480px 0px" });
      mapIo.observe(mapEl);
    } else {
      loadLeafletAndInit();
    }
  }

  // Region tab listeners
  if (regionTitle) {
    document.querySelectorAll(".region-tab").forEach((t) => {
      t.addEventListener("click", () => {
        loadLeafletAndInit();
        renderRegion(t.dataset.region, true);
      });
    });
  }

  // Dual-axis Project Filters (service + location)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const projectCount = document.getElementById("projectsCount");
  if (filterBtns.length && projectCards.length) {
    const state = { service: "all", location: "all" };
    const applyFilter = (animate = false) => {
      let shown = 0;
      const visible = [];
      projectCards.forEach((card) => {
        const sOk = state.service === "all" || (card.dataset.service || "").includes(state.service);
        const lOk = state.location === "all" || (card.dataset.location || "").includes(state.location);
        const show = sOk && lOk;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          shown += 1;
          visible.push(card);
        }
      });
      if (animate && !prefersReduced && window.gsap && visible.length) {
        gsap.fromTo(
          visible,
          { opacity: 0.01, y: 10 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.025, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
      if (projectCount) {
        projectCount.textContent = `Showing ${shown} of ${projectCards.length} documented environments`;
      }
    };
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.dataset.group || "service";
        const val = btn.dataset.filter;
        state[group] = val;
        document.querySelectorAll(`.filter-btn[data-group="${group}"]`).forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        applyFilter(true);
      });
    });
    applyFilter(false);
  }

  // Validated Quotation Form (Connected to SQLite + JSONL Backend /api/quote)
  const quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    const params = new URLSearchParams(window.location.search);
    const preset = params.get("service");
    const serviceSel = document.getElementById("qService");
    if (preset && serviceSel) {
      Array.from(serviceSel.options).forEach((o) => {
        if (o.value.toLowerCase().includes(preset.toLowerCase())) serviceSel.value = o.value;
      });
    }

    const feedback = document.getElementById("formFeedback");
    const fieldErrMap = {
      qName: "errName",
      qCompany: "errCompany",
      qEmail: "errEmail",
      qPhone: "errPhone",
      qCity: "errCity",
      qMessage: "errMessage"
    };
    Object.entries(fieldErrMap).forEach(([inputId, errId]) => {
      const inp = document.getElementById(inputId);
      const err = document.getElementById(errId);
      if (inp && err) {
        inp.addEventListener("input", () => {
          inp.classList.remove("is-invalid");
          inp.removeAttribute("aria-invalid");
          err.textContent = "";
          err.classList.remove("is-visible");
        });
      }
    });

    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // Spam honeypot check
      const hp = document.getElementById("qWebsite");
      if (hp && hp.value.trim() !== "") return;

      const isArForm = (document.documentElement.lang || "en").startsWith("ar");
      const name = document.getElementById("qName").value.trim();
      const company = document.getElementById("qCompany").value.trim();
      const email = document.getElementById("qEmail").value.trim();
      const phone = document.getElementById("qPhone").value.trim();
      const city = document.getElementById("qCity").value.trim();
      const service = serviceSel ? serviceSel.value : "";
      const desc = document.getElementById("qMessage").value.trim();

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      const phoneOk = !phone || /^[0-9+\-\s()./]{0,40}$/.test(phone);
      const checks = [
        ["qName", "errName", Boolean(name), isArForm ? "يرجى إدخال الاسم الكامل." : "Please enter your full name."],
        ["qCompany", "errCompany", Boolean(company), isArForm ? "يرجى إدخال اسم الشركة." : "Please enter your company name."],
        ["qEmail", "errEmail", emailOk, isArForm ? "يرجى إدخال بريد إلكتروني صحيح." : "Please enter a valid business email."],
        ["qPhone", "errPhone", phoneOk, isArForm ? "يرجى إدخال رقم هاتف صحيح." : "Please enter a valid phone number."],
        ["qCity", "errCity", Boolean(city), isArForm ? "يرجى تحديد المدينة." : "Please specify the city / location."],
        ["qMessage", "errMessage", desc.length >= 3, isArForm ? "يرجى كتابة رسالة مختصرة (3 أحرف على الأقل)." : "Please enter a short message (at least 3 characters)."]
      ];

      let invalid = false;
      let firstInvalidInput = null;
      checks.forEach(([id, errId, ok, msg]) => {
        const input = document.getElementById(id);
        const err = document.getElementById(errId);
        if (!input || !err) return;
        if (!ok) {
          invalid = true;
          if (!firstInvalidInput) firstInvalidInput = input;
          input.classList.add("is-invalid");
          input.setAttribute("aria-invalid", "true");
          err.textContent = msg;
          err.classList.add("is-visible");
        } else {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
          err.textContent = "";
          err.classList.remove("is-visible");
        }
      });

      if (invalid) {
        feedback.className = "form-feedback is-visible";
        feedback.textContent = isArForm
          ? "يرجى إكمال جميع الحقول المطلوبة الموضحة أعلاه."
          : "Please complete all required fields highlighted above.";
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const prevBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = isArForm ? "جاري الإرسال..." : "Submitting securely...";
      }

      const payload = {
        name,
        company,
        email,
        phone,
        city,
        service,
        message: desc,
        website: hp ? hp.value.trim() : ""
      };

      const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);
      const useLocalQuoteApi = localHosts.has(window.location.hostname);
      const submitRequest = useLocalQuoteApi
        ? fetch("/api/quote", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          })
        : fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(new FormData(quoteForm)).toString()
          });

      submitRequest
        .then(async (res) => {
          if (!res.ok) {
            throw new Error(isArForm
              ? "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى أو الاتصال بفريقنا."
              : "Unable to submit the enquiry. Please try again or contact our team directly.");
          }
          if (!useLocalQuoteApi) {
            return {
              ok: true,
              message: isArForm
                ? "شكراً لك. تم استلام طلبك وسيتواصل معك فريقنا."
                : "Thank you. Your enquiry has been received and our team will be in touch."
            };
          }
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            if (data.fields && typeof data.fields === "object") {
              const map = { name: "errName", company: "errCompany", email: "errEmail", phone: "errPhone", city: "errCity", message: "errMessage" };
              Object.entries(data.fields).forEach(([k, msg]) => {
                const errEl = document.getElementById(map[k]);
                if (errEl) {
                  errEl.textContent = msg;
                  errEl.classList.add("is-visible");
                }
              });
            }
            throw new Error(data.error || (isArForm ? "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى." : "Unable to submit enquiry. Please try again."));
          }
          feedback.className = "form-feedback is-visible is-success";
          feedback.textContent = isArForm
            ? `شكراً لك. تم استلام طلبك بنجاح (رقم المرجع: ${data.id}).`
            : (data.message || `Enquiry ${data.id} received by the server.`);
          quoteForm.reset();
          try { localStorage.removeItem("kah_quote_draft_v1"); } catch { /* noop */ }
          if (typeof updateMsgCounter === "function") updateMsgCounter();
          showToast(data.id
            ? (isArForm ? `تم الإرسال · ${data.id}` : `Submitted · Ref ${data.id}`)
            : (isArForm ? "تم استلام الطلب" : "Enquiry received"));
        })
        .catch((err) => {
          feedback.className = "form-feedback is-visible";
          feedback.textContent = err.message || (isArForm
            ? "تعذر الاتصال بالخادم. يرجى الاتصال على +966 56 316 7899."
            : "Server unreachable. Please call +966 56 316 7899 or email info@airmasters4hvac.com.");
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = prevBtnText;
          }
        });
    });
  }

  // Interactive Process Click/Hover Detail Bar (index.html)
  const interactiveProcess = document.getElementById("interactiveProcess");
  if (interactiveProcess) {
    const pSteps = Array.from(interactiveProcess.querySelectorAll(".process-step"));
    const pTitle = document.getElementById("processDetailTitle");
    const pText = document.getElementById("processDetailText");
    const pBar = document.getElementById("processDetailBar");
    const selectStep = (btn) => {
      pSteps.forEach((s) => s.classList.toggle("is-active-step", s === btn));
      if (pTitle && pText) {
        const num = btn.querySelector(".num")?.textContent || "";
        const h3 = btn.querySelector("h3")?.textContent || "";
        pTitle.textContent = `${num} · ${h3}`;
        pText.textContent = btn.dataset.detail || "";
        if (!prefersReduced && window.gsap && pBar) {
          gsap.fromTo(pBar, { opacity: 0.6, y: 6 }, { opacity: 1, y: 0, duration: 0.26, ease: "power2.out", clearProps: "transform" });
        }
      }
    };
    pSteps.forEach((btn) => {
      btn.addEventListener("click", () => selectStep(btn));
      btn.addEventListener("mouseenter", () => selectStep(btn));
    });
  }

  // Unified Quick-Actions Dock (Quick Search ⌘K + WhatsApp + Back to Top)
  const quickDock = document.createElement("div");
  quickDock.className = "quick-dock";
  quickDock.setAttribute("aria-label", "Quick actions");
  quickDock.innerHTML = `
    <button type="button" class="quick-dock__btn" id="cmdOpenBtn" aria-label="Quick search (Command K)" title="Quick search (⌘K)">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>
    </button>
    <a class="quick-dock__btn quick-dock__btn--wa" href="https://wa.me/966563167899?text=Hello%20Khubra%20Al%20Hawa%20Company%2C%20I%20would%20like%20to%20discuss%20a%20maintenance%20enquiry." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquiry" title="WhatsApp">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
    </a>
    <button type="button" class="quick-dock__btn scroll-top-fab" aria-label="Back to top" title="Back to top">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>
    </button>
  `;
  document.body.appendChild(quickDock);
  const scrollTopBtn = quickDock.querySelector(".scroll-top-fab");
  const cmdOpenBtn = quickDock.querySelector("#cmdOpenBtn");

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });

  // Header scroll & progress bar (rAF-throttled + cached scrollHeight to prevent layout thrashing)
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const hasHero = Boolean(document.getElementById("hero"));
  let scrollMax = 0;
  let scrollTicking = false;
  const updateScrollMax = () => {
    scrollMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  };
  const paintScroll = () => {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset;
    if (header && hasHero) header.classList.toggle("is-scrolled", y > 40);
    scrollTopBtn.classList.toggle("is-visible", y > 420);
    if (progress) {
      progress.style.transform = `scaleX(${scrollMax > 0 ? Math.min(1, y / scrollMax) : 0})`;
    }
  };
  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(paintScroll);
    }
  };
  updateScrollMax();
  window.addEventListener("resize", updateScrollMax, { passive: true });
  window.addEventListener("load", updateScrollMax, { once: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  paintScroll();

  // Zero cursor-tracking effects — pure native pointer & scroll/time-based animations

  // =========================================================================
  // Session-Gated concise cinematic logo reveal (Site Entry + First Click)
  // Exact Palette: #FFFFFF | #24262C | #087ACB | #075BBF | #32118D
  // =========================================================================
  const SITE_LOADER_KEY = "kah_site_loader_played_v1";
  const LOGO_INTRO_KEY = "kah_logo_intro_played_v2";
  const PAGE_TX_KEY = "kah_page_tx_in";
  const pathNorm = (window.location.pathname || "/").toLowerCase();
  const isHomePage = pathNorm === "/" || pathNorm.endsWith("/index.html") || pathNorm === "index.html";

  const hasSessionFlag = (key) => {
    try { return sessionStorage.getItem(key) === "1"; } catch { return false; }
  };
  const setSessionFlag = (key) => {
    try { sessionStorage.setItem(key, "1"); } catch { /* noop */ }
  };
  const getSessionValue = (key) => {
    try { return sessionStorage.getItem(key) || ""; } catch { return ""; }
  };
  const removeSessionKey = (key) => {
    try { sessionStorage.removeItem(key); } catch { /* noop */ }
  };
  const hasPendingPageTx = !prefersReduced && Boolean(getSessionValue(PAGE_TX_KEY));
  const shouldAutoPlaySiteLoader = isHomePage && desktopMotion && !hasSessionFlag(SITE_LOADER_KEY) && !hasPendingPageTx;

  // Smooth hero reveal hook (called immediately when loader is skipped, or right as curtain parts)

  // Projects Reset Filters + Grid / Ledger View Toggle
  const filterResetBtn = document.getElementById("filterResetBtn");
  const projViewToggle = document.getElementById("projViewToggle");
  const projectsGrid = document.getElementById("projectsGrid");
  if (filterResetBtn && filterBtns.length) {
    const syncResetVisibility = () => {
      const activeNonAll = Array.from(filterBtns).some((b) => b.classList.contains("is-active") && b.dataset.filter !== "all");
      filterResetBtn.hidden = !activeNonAll;
    };
    filterBtns.forEach((b) => b.addEventListener("click", syncResetVisibility));
    filterResetBtn.addEventListener("click", () => {
      document.querySelectorAll('.filter-btn[data-filter="all"]').forEach((b) => b.click());
      syncResetVisibility();
    });
  }
  if (projViewToggle && projectsGrid) {
    projViewToggle.querySelectorAll(".view-btn").forEach((vb) => {
      vb.addEventListener("click", () => {
        const isLedger = vb.dataset.view === "ledger";
        projectsGrid.classList.toggle("is-ledger", isLedger);
        projViewToggle.querySelectorAll(".view-btn").forEach((o) => {
          const active = o === vb;
          o.classList.toggle("is-active", active);
          o.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  // Industries Interactive Dark Sector Scope Panel (zero images)
  const indRows = document.querySelectorAll(".industry-row");
  const indPanelTitle = document.getElementById("industryPanelTitle");
  const indPanelTag = document.getElementById("industryPanelTag");
  const indPanelDesc = document.getElementById("industryPanelDesc");
  const indPanelScopes = document.getElementById("industryPanelScopes");
  const indPanelLink = document.getElementById("industryPanelLink");
  const indPanelBox = document.getElementById("industryPanelBox");
  if (indRows.length && indPanelTitle) {
    const activateRow = (row) => {
      indRows.forEach((r) => r.classList.toggle("is-active", r === row));
      if (indPanelTag) indPanelTag.textContent = row.dataset.tag || "Sector Scope";
      indPanelTitle.textContent = row.dataset.title || row.querySelector("h3")?.textContent || "";
      if (indPanelDesc) indPanelDesc.textContent = row.dataset.desc || row.querySelector("p")?.textContent || "";
      if (indPanelScopes) {
        const items = (row.dataset.scopes || "").split("|").map((s) => s.trim()).filter(Boolean);
        indPanelScopes.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
      }
      if (indPanelLink && row.getAttribute("href")) {
        indPanelLink.href = row.getAttribute("href");
      }
      if (indPanelBox && !prefersReduced) {
        indPanelBox.classList.remove("is-pulsing");
        void indPanelBox.offsetWidth;
        indPanelBox.classList.add("is-pulsing");
      }
    };
    indRows.forEach((row) => {
      row.addEventListener("mouseenter", () => activateRow(row));
      row.addEventListener("focus", () => activateRow(row));
    });
  }

  // Reusable Interactive Tab Switchers (Home Maintenance, About Inspector, Services Explorer)
  document.querySelectorAll("[data-tab-group]").forEach((groupEl) => {
    const groupId = groupEl.getAttribute("data-tab-group");
    const buttons = Array.from(groupEl.querySelectorAll("[data-tab-btn]"));
    const panels = Array.from(document.querySelectorAll(`[data-tab-panel="${groupId}"] [data-tab-pane]`));
    if (!buttons.length || !panels.length) return;
    const activateTab = (targetKey) => {
      buttons.forEach((b) => {
        const active = b.dataset.tabBtn === targetKey;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        const active = p.dataset.tabPane === targetKey;
        p.hidden = !active;
        p.classList.toggle("is-active", active);
      });
    };
    buttons.forEach((btn, i) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tabBtn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); const n = (i + 1) % buttons.length; buttons[n].focus(); activateTab(buttons[n].dataset.tabBtn); }
        if (e.key === "ArrowLeft") { e.preventDefault(); const p = (i - 1 + buttons.length) % buttons.length; buttons[p].focus(); activateTab(buttons[p].dataset.tabBtn); }
      });
    });
  });

  // Contact Quick-Topic Chips -> pre-select #qService & smoothly focus form
  const topicChips = document.querySelectorAll(".topic-chip");
  const qServiceSel = document.getElementById("qService");
  if (topicChips.length && qServiceSel) {
    topicChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        topicChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        const svc = chip.dataset.service || "";
        Array.from(qServiceSel.options).forEach((o) => {
          if (o.value.toLowerCase() === svc.toLowerCase() || o.value.toLowerCase().includes(svc.toLowerCase())) {
            qServiceSel.value = o.value;
          }
        });
        const nameField = document.getElementById("qName");
        if (nameField) {
          document.getElementById("enquirySection")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
          setTimeout(() => nameField.focus({ preventScroll: true }), 260);
        }
      });
    });
  }

  // Coverage Quick-Jump Pills & Interactive Region Cards -> activate & zoom map
  document.querySelectorAll("[data-jump-region]").forEach((el) => {
    el.addEventListener("click", () => {
      const reg = el.getAttribute("data-jump-region");
      const tab = document.querySelector(`.region-tab[data-region="${reg}"]`);
      if (tab) tab.click();
      document.getElementById("mapBox")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
    });
  });

  // Projects Spotlight Cards -> jump to #projectArchive and filter by region
  document.querySelectorAll("[data-jump-filter-loc]").forEach((el) => {
    el.addEventListener("click", () => {
      const loc = el.getAttribute("data-jump-filter-loc");
      const btn = document.querySelector(`.filter-btn[data-group="location"][data-filter="${loc}"]`);
      if (btn) btn.click();
    });
  });

  // Lightweight reveal motion for touch screens and browsers without GSAP.
  // Content remains visible by default and only receives motion after setup.
  if (!prefersReduced && (!desktopMotion || !window.gsap || !window.ScrollTrigger)) {
    const revealTargets = Array.from(document.querySelectorAll(
      ".section-head, .metric-item, .card, .service-cat-card, .proj-feat-card, .about-pillar-card, .about-stat-panel, .form-card, .cta-band, .map-box, .site-footer .footer-col"
    ));
    const pendingReveals = [];
    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
        el.classList.add("motion-revealed");
      } else {
        el.classList.add("motion-reveal");
        pendingReveals.push(el);
      }
    });
    if (pendingReveals.length && "IntersectionObserver" in window) {
      document.documentElement.classList.add("motion-system-ready");
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("motion-revealed");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
      pendingReveals.forEach((el) => revealObserver.observe(el));
    } else {
      pendingReveals.forEach((el) => el.classList.add("motion-revealed"));
    }
  }

  // Motion (respects prefers-reduced-motion; pure native 120Hz scrolling — Lenis ticker removed for zero lag)
  if (desktopMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance choreographed to fire immediately OR right as logo intro curtain lifts
    window.__playHeroReveal = () => {
      if (!document.getElementById("heroParallax")) return;
      gsap.fromTo(".hero-slides", { scale: 1.08 }, { scale: 1, duration: 1.25, ease: "power2.out", clearProps: "transform" });
      gsap.fromTo(
        ".site-header",
        { y: -18, opacity: 0.01 },
        { y: 0, opacity: 1, duration: 0.72, ease: "power3.out", clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".hero-title--cinema .line-inner",
        { yPercent: 108, opacity: 0.01 },
        { yPercent: 0, opacity: 1, duration: 0.92, stagger: 0.11, ease: "power4.out", delay: 0.06, clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".hero-kicker, .hero-meta-strip, .hero-actions",
        { y: 20, opacity: 0.01 },
        { y: 0, opacity: 1, duration: 0.68, stagger: 0.08, ease: "power3.out", delay: 0.14, clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".hero-chapter-desc",
        { y: 16, opacity: 0.01 },
        { y: 0, opacity: 1, duration: 0.68, ease: "power3.out", delay: 0.24, clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".hero-chapter",
        { y: 16, opacity: 0.01 },
        { y: 0, opacity: 1, duration: 0.58, stagger: 0.06, ease: "power3.out", delay: 0.30, clearProps: "transform,opacity" }
      );
    };

    if (document.getElementById("heroParallax")) {
      gsap.to("#heroParallax", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: ".hero--cinema", start: "top top", end: "bottom top", scrub: 0.8 }
      });
      gsap.to(".hero-inner", {
        y: -36,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: ".hero--cinema", start: "top top", end: "bottom top", scrub: 0.8 }
      });
      // Fire immediately only when the initial site-entry logo loader won't play
      if (!shouldAutoPlaySiteLoader) window.__playHeroReveal();
    }

    // Central dedupe guard so no element can EVER receive two competing GSAP reveals
    const revealedEls = new WeakSet();
    const claimReveal = (el) => {
      if (!el || revealedEls.has(el)) return false;
      revealedEls.add(el);
      return true;
    };

    // Smooth cinematic image unmask & subtle vertical parallax
    document.querySelectorAll(".media-frame img, .service-cat-media img").forEach((img) => {
      if (!claimReveal(img)) return;
      gsap.from(img, {
        scale: 1.08,
        opacity: 0.78,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: img, start: "top 90%", once: true }
      });
    });

    document.querySelectorAll(".split-2 .media-frame").forEach((frame) => {
      gsap.fromTo(
        frame,
        { y: 18 },
        {
          y: -18,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true }
        }
      );
    });

    // KPI metric underline draw + stagger
    document.querySelectorAll(".metric-item").forEach((item, idx) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 92%",
        once: true,
        onEnter: () => {
          setTimeout(() => item.classList.add("is-revealed"), idx * 120);
        }
      });
    });

    // Staggered checkmark cascades
    document.querySelectorAll(".check-list").forEach((list) => {
      gsap.from(list.children, {
        x: document.documentElement.dir === "rtl" ? 12 : -12,
        opacity: 0,
        duration: 0.42,
        stagger: 0.055,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: list, start: "top 88%", once: true }
      });
    });

    // Helper: never hide elements already visible above the fold (eliminates text-load lag/blink)
    const isAboveFold = (el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.96 && r.bottom > 0;
    };

    // Interior Page Hero Entrance (keeps text readable immediately at frame 1)
    const pageHero = document.querySelector(".page-hero");
    if (pageHero) {
      const items = Array.from(pageHero.querySelectorAll(".container > *")).filter(claimReveal);
      if (items.length) {
        gsap.fromTo(
          items,
          { y: 10, opacity: 0.92 },
          { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    }

    // Batched Cross-Page Scroll Reveals — ONLY animates cards entering from below the fold
    const batchTargets = Array.from(document.querySelectorAll(".card:not(.project-card), .project-card"))
      .filter((el) => !isAboveFold(el) && claimReveal(el));
    if (batchTargets.length) {
      ScrollTrigger.batch(batchTargets, {
        start: "top 94%",
        once: true,
        onEnter: (els) => {
          gsap.fromTo(
            els,
            { y: 14, opacity: 0.12 },
            { y: 0, opacity: 1, duration: 0.44, stagger: 0.035, ease: "power2.out", clearProps: "transform,opacity" }
          );
        }
      });
    }

    // Single unified reveal for below-the-fold standalone cards, notices, map, form & CTA bands
    document.querySelectorAll(".form-card, .notice-bar, .cta-band, .region-card, .coverage-layout, .service-cat, .compare-card, .map-box, .region-panel").forEach((el) => {
      if (isAboveFold(el) || !claimReveal(el)) return;
      gsap.from(el, {
        y: 14,
        opacity: 0.12,
        duration: 0.46,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 94%", once: true }
      });
    });

    // Single unified footer column subtle rise (stays readable at all times)
    const footerGrid = document.querySelector(".site-footer .footer-grid");
    if (footerGrid) {
      const fCols = Array.from(footerGrid.children).filter(claimReveal);
      if (fCols.length && !isAboveFold(footerGrid)) {
        gsap.from(fCols, {
          y: 12,
          duration: 0.42,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: footerGrid, start: "top 98%", once: true }
        });
      }
    }

    // Sequential scroll highlight + live drawing connector line across the 5 Operational Process steps
    const processGrid = document.querySelector(".process-grid");
    const processSteps = gsap.utils.toArray(".process-step");
    if (processSteps.length && processGrid) {
      ScrollTrigger.create({
        trigger: processGrid,
        start: "top 80%",
        end: "bottom 42%",
        scrub: true,
        onUpdate: (self) => {
          processGrid.style.setProperty("--proc-progress", self.progress.toFixed(3));
          const activeIdx = Math.min(processSteps.length, Math.max(1, Math.ceil(self.progress * processSteps.length)));
          processSteps.forEach((step, idx) => step.classList.toggle("is-active-step", idx < activeIdx));
        }
      });
    }

    // Smooth eyebrow hairline draw & gentle parallax depth on map + service rows
    document.querySelectorAll(".section-head").forEach((head) => {
      ScrollTrigger.create({
        trigger: head,
        start: "top 90%",
        once: true,
        onEnter: () => head.classList.add("is-eyebrow-drawn")
      });
    });

    document.querySelectorAll(".srv-panel, .proj-feat-card").forEach((panel, i) => {
      if (isAboveFold(panel)) return;
      gsap.from(panel, {
        y: 34,
        opacity: 0,
        duration: 0.72,
        delay: (i % 2) * 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: panel, start: "top 90%", once: true }
      });
    });

    document.querySelectorAll(".industry-row").forEach((row, i) => {
      if (isAboveFold(row)) return;
      gsap.from(row, {
        x: document.documentElement.dir === "rtl" ? 20 : -20,
        opacity: 0,
        duration: 0.48,
        delay: Math.min(i * 0.04, 0.24),
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: row, start: "top 92%", once: true }
      });
    });

    document.querySelectorAll(".milestone-item, .srv-thumb").forEach((item, i) => {
      if (isAboveFold(item)) return;
      gsap.from(item, {
        y: 24,
        opacity: 0,
        duration: 0.56,
        delay: i * 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: item, start: "top 92%", once: true }
      });
    });

    const heroEl = document.getElementById("hero");

    // Scroll-scrubbed Manifesto Word Reveal
    const manifestoQuote = document.getElementById("manifestoQuote");
    if (manifestoQuote) {
      const manifesto = document.getElementById("manifesto");
      const words = manifestoQuote.querySelectorAll("span, strong");
      if (manifesto) {
        ScrollTrigger.create({
          trigger: manifesto,
          start: "top 82%",
          once: true,
          onEnter: () => manifesto.classList.add("is-visible")
        });
      }
      gsap.fromTo(
        manifestoQuote,
        { y: 14, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: manifestoQuote, start: "top 84%", once: true }
        }
      );
      gsap.set(words, { opacity: 0.9 });
      gsap.to(words, {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: manifesto || manifestoQuote,
          start: "top 75%",
          end: "center 40%",
          scrub: true
        }
      });
    }

    // Architectural Chapter Rail on Homepage (wide desktop >= 1360px)
    if (heroEl && document.getElementById("manifesto")) {
      const chapters = [
        ["hero", "01 HERO"],
        ["manifesto", "02 ETHOS"],
        ["about", "03 ABOUT"],
        ["capabilities", "04 SYSTEMS"],
        ["maintenance", "05 PPM"],
        ["portfolio", "06 SITES"],
        ["process", "07 FLOW"],
        ["coverage", "08 KSA"]
      ];
      const rail = document.createElement("nav");
      rail.className = "chapter-rail";
      rail.setAttribute("aria-label", "Page sections");
      chapters.forEach(([id, label], idx) => {
        const a = document.createElement("a");
        a.href = `#${id}`;
        if (idx === 0) a.className = "is-active";
        a.innerHTML = `<span class="lbl">${label}</span><span class="tick"></span>`;
        rail.appendChild(a);
      });
      document.body.appendChild(rail);

      const railLinks = Array.from(rail.querySelectorAll("a"));
      if ("IntersectionObserver" in window) {
        const chObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                railLinks.forEach((lnk) =>
                  lnk.classList.toggle("is-active", lnk.getAttribute("href") === `#${entry.target.id}`)
                );
              }
            });
          },
          { rootMargin: "-42% 0px -48% 0px" }
        );
        chapters.forEach(([id]) => {
          const sec = document.getElementById(id);
          if (sec) chObs.observe(sec);
        });
      }
    }

    // Duplicate blocks removed — .compare-card/.notice-bar/.map-box/.region-panel/.form-card,
    // .page-hero, and .footer-grid are handled cleanly above via claimReveal().

    document.querySelectorAll(".section-head").forEach((head) => {
      const els = Array.from(head.querySelectorAll(".eyebrow, .section-title, .section-lead")).filter(claimReveal);
      if (!els.length) return;
      gsap.from(els, {
        y: 16,
        opacity: 0,
        duration: 0.54,
        stagger: 0.065,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: head, start: "top 90%", once: true }
      });
    });

    document.querySelectorAll(".js-count").forEach((el) => {
      const target = parseInt(el.dataset.target, 10);
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration: 1.25,
            ease: "power2.out",
            onUpdate: () => { el.textContent = Math.round(obj.val).toString(); }
          });
        }
      });
    });

    document.querySelectorAll(".js-stagger").forEach((group) => {
      const children = Array.from(group.children).filter(claimReveal);
      if (!children.length) return;
      gsap.from(children, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        stagger: 0.045,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: group, start: "top 90%", once: true }
      });
    });

    // Cinematic clip-path reveal on industry & service hero imagery
    document.querySelectorAll(".industry-card__media, .service-hero-media").forEach((frame) => {
      if (!claimReveal(frame)) return;
      gsap.from(frame, {
        clipPath: "inset(6% 0% 6% 0% round 8px)",
        opacity: 0.72,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "clipPath,opacity",
        scrollTrigger: { trigger: frame, start: "top 90%", once: true }
      });
    });

    // Refresh ScrollTrigger positions once fonts & images finish settling
    window.addEventListener("load", () => {
      setTimeout(() => ScrollTrigger.refresh(), 120);
    }, { once: true });

    // Clean GPU hover zoom + CSS transitions (GSAP 3D rotateX/Y tilt removed to eliminate transform conflicts)
  }

  // Hero Chapter Carousel (Continuous Autoplay, Keyboard Arrows, Touch Swipe & AR Copy)
  const heroCinema = document.querySelector(".hero--cinema");
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroChapterBtns = Array.from(document.querySelectorAll(".hero-chapter"));
  const heroChapterDesc = document.getElementById("heroChapterDesc");
  const heroChapterCta = document.getElementById("heroChapterCta");
  if (heroCinema && heroChapterBtns.length) {
    let slideIdx = 0;
    let slideTimer = null;
    let pointerInsideHero = false;
    let focusInsideHero = false;
    const SLIDE_MS = 6200;
    const restartBar = (btn) => {
      const bar = btn.querySelector(".hero-chapter__bar i");
      if (!bar) return;
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    };

    const goToSlide = (idx) => {
      slideIdx = (idx + heroChapterBtns.length) % heroChapterBtns.length;
      if (heroSlides.length) {
        heroSlides.forEach((img, i) => {
          if (i === slideIdx) {
            img.classList.remove("is-active");
            void img.offsetWidth;
            img.classList.add("is-active");
          } else {
            img.classList.remove("is-active");
          }
        });
      }
      heroChapterBtns.forEach((btn, i) => {
        const active = i === slideIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      const activeBtn = heroChapterBtns[slideIdx];
      restartBar(activeBtn);
      const descText = currentLang === "ar" ? (activeBtn.dataset.descAr || activeBtn.dataset.desc) : activeBtn.dataset.desc;
      if (heroChapterDesc && descText) {
        heroChapterDesc.classList.add("is-swapping");
        setTimeout(() => {
          heroChapterDesc.textContent = descText;
          heroChapterDesc.classList.remove("is-swapping");
        }, 180);
      }
      if (heroChapterCta && activeBtn.dataset.href) {
        heroChapterCta.href = activeBtn.dataset.href;
      }
    };

    const stopAuto = () => { clearInterval(slideTimer); slideTimer = null; };
    const startAuto = () => {
      stopAuto();
      if (!desktopMotion || document.hidden || pointerInsideHero || focusInsideHero) return;
      slideTimer = setInterval(() => goToSlide(slideIdx + 1), SLIDE_MS);
    };

    heroChapterBtns.forEach((btn, i) => {
      btn.addEventListener("click", () => { goToSlide(i); startAuto(); });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); const n = (i + 1) % heroChapterBtns.length; heroChapterBtns[n].focus(); goToSlide(n); startAuto(); }
        if (e.key === "ArrowLeft") { e.preventDefault(); const p = (i - 1 + heroChapterBtns.length) % heroChapterBtns.length; heroChapterBtns[p].focus(); goToSlide(p); startAuto(); }
      });
    });

    heroCinema.addEventListener("pointerenter", () => { pointerInsideHero = true; stopAuto(); });
    heroCinema.addEventListener("pointerleave", () => { pointerInsideHero = false; startAuto(); });
    heroCinema.addEventListener("focusin", () => { focusInsideHero = true; stopAuto(); });
    heroCinema.addEventListener("focusout", (e) => {
      if (!heroCinema.contains(e.relatedTarget)) { focusInsideHero = false; startAuto(); }
    });
    document.addEventListener("visibilitychange", startAuto);

    // Touch swipe support on mobile.
    let touchStartX = null;
    heroCinema.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    heroCinema.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 55) {
        goToSlide(slideIdx + (dx < 0 ? 1 : -1));
        startAuto();
      }
    }, { passive: true });

    window.__startHeroCarousel = () => {
      if (heroChapterBtns[0]) restartBar(heroChapterBtns[0]);
      startAuto();
    };
    if (!shouldAutoPlaySiteLoader) startAuto();
  }

  // =========================================================================
  // One-Time concise cinematic logo reveal (Site Entry & Click)
  // Exact Palette: #FFFFFF | #24262C | #087ACB | #075BBF | #32118D
  // =========================================================================
  let isLogoIntroRunning = false;

  const hasPlayedLogoIntro = () => hasSessionFlag(LOGO_INTRO_KEY);
  const markLogoIntroPlayed = () => setSessionFlag(LOGO_INTRO_KEY);

  function runCinematicLogoIntro(destUrl, instantCanvas = false, flagKey = LOGO_INTRO_KEY) {
    if (isLogoIntroRunning) return;
    isLogoIntroRunning = true;
    setSessionFlag(flagKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const isAr = (document.documentElement.lang || "en").startsWith("ar");
    const overlay = document.createElement("div");
    overlay.className = instantCanvas ? "cinema-logo-overlay is-playing" : "cinema-logo-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Khubra Al Hawa brand reveal");
    overlay.innerHTML = `
      <div class="cinema-logo-halo" aria-hidden="true"></div>
      <div class="cinema-logo-stage">
        <div class="cinema-logo-center">
          <svg class="cinema-logo-geo" viewBox="0 0 360 360" fill="none" aria-hidden="true">
            <circle class="geo-ring geo-ring--outer" cx="180" cy="180" r="148" stroke="#087ACB" stroke-width="1.5" stroke-dasharray="180 285" />
            <circle class="geo-ring geo-ring--mid" cx="180" cy="180" r="126" stroke="#32118D" stroke-width="1.5" stroke-dasharray="120 276" />
            <line class="geo-blade geo-blade--a" x1="20" y1="268" x2="340" y2="92" stroke="#075BBF" stroke-width="2" />
            <line class="geo-blade geo-blade--b" x1="48" y1="286" x2="312" y2="140" stroke="#24262C" stroke-width="1.2" opacity="0.45" />
          </svg>
          <div class="cinema-logo-emblem-wrap">
            <img src="assets/logo.webp" alt="Khubra Al Hawa Company" class="cinema-logo-emblem" decoding="sync" fetchpriority="high" />
            <div class="cinema-logo-sheen" aria-hidden="true"></div>
          </div>
        </div>
        <div class="cinema-logo-wordmark">
          <strong>KHUBRA AL HAWA CO.</strong>
          <span class="cinema-logo-rule" aria-hidden="true"></span>
          <span class="cinema-logo-ar">شركة خبراء الهواء لصيانة المعدات</span>
        </div>
      </div>
      <button type="button" class="cinema-logo-skip" aria-label="${isAr ? "تخطي المقدمة" : "Skip intro"}">${isAr ? "تخطي" : "SKIP"}</button>
    `;
    document.body.appendChild(overlay);

    let finished = false;
    let mainTimer = null;
    let exitTimer = null;

    const finish = (skipImmediate = false) => {
      if (finished) return;
      finished = true;
      clearTimeout(mainTimer);
      clearTimeout(exitTimer);
      document.removeEventListener("keydown", onEscSkip);

      const cleanup = () => {
        overlay.remove();
        document.body.style.overflow = prevOverflow;
        isLogoIntroRunning = false;
        if (destUrl) window.location.href = destUrl;
      };

      if (skipImmediate) {
        if (!destUrl && typeof window.__playHeroReveal === "function") window.__playHeroReveal();
        if (!destUrl && typeof window.__startHeroCarousel === "function") window.__startHeroCarousel();
        cleanup();
      } else {
        overlay.classList.add("is-exiting");
        // Trigger smooth synchronized hero unfolding right as the white curtain starts parting!
        if (!destUrl && typeof window.__playHeroReveal === "function") {
          setTimeout(() => window.__playHeroReveal(), 120);
        }
        if (!destUrl && typeof window.__startHeroCarousel === "function") {
          setTimeout(() => window.__startHeroCarousel(), 260);
        }
        exitTimer = setTimeout(cleanup, 560);
      }
    };

    const skipBtn = overlay.querySelector(".cinema-logo-skip");
    if (skipBtn) skipBtn.addEventListener("click", () => finish(true));

    const onEscSkip = (e) => {
      if (e.key === "Escape") finish(true);
    };
    document.addEventListener("keydown", onEscSkip);

    if (!instantCanvas) {
      requestAnimationFrame(() => {
        overlay.classList.add("is-playing");
      });
    }

    // Keep the brand reveal concise: a short reveal followed by a quick curtain exit.
    mainTimer = setTimeout(() => finish(false), 1040);
  }

  // =========================================================================
  // Zero-Flash Navigation Rail + Bespoke Engineering SVG Motion Graphics
  // Native @view-transition crossfade handles smooth page swaps with zero white flash
  // =========================================================================
  let isPageTxRunning = false;
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    document.querySelectorAll(".cinema-logo-overlay, .nav-progress-bar").forEach((el) => el.remove());
    document.body.style.overflow = "";
    isLogoIntroRunning = false;
    isPageTxRunning = false;
  });

  const getNavProgressBar = () => {
    let bar = document.querySelector(".nav-progress-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "nav-progress-bar";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    return bar;
  };

  if (hasPendingPageTx) {
    removeSessionKey(PAGE_TX_KEY);
    const bar = getNavProgressBar();
    requestAnimationFrame(() => bar.classList.add("is-done"));
    setTimeout(() => bar.remove(), 420);
  }

  // Never intercept or fade <main> down to white — let native @view-transition dissolve seamlessly
  document.addEventListener("click", (e) => {
    if (prefersReduced || isLogoIntroRunning || isPageTxRunning) return;
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const link = e.target.closest("a[href]");
    if (!link || link.closest("a.brand") || link.hasAttribute("download")) return;
    const targetAttr = (link.getAttribute("target") || "").toLowerCase();
    if (targetAttr && targetAttr !== "_self") return;

    const rawHref = (link.getAttribute("href") || "").trim();
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:") || rawHref.startsWith("javascript:")) return;

    let parsed;
    try { parsed = new URL(rawHref, window.location.href); } catch { return; }
    if (parsed.origin !== window.location.origin) return;
    if (parsed.pathname === window.location.pathname && parsed.search === window.location.search) return;
    if (!parsed.pathname.toLowerCase().endsWith(".html") && parsed.pathname !== "/") return;

    isPageTxRunning = true;
    try { sessionStorage.setItem(PAGE_TX_KEY, "1"); } catch { /* noop */ }
    const bar = getNavProgressBar();
    requestAnimationFrame(() => bar.classList.add("is-active"));
  });

  // Auto-play cinematic loading animation once per tab session when opening the homepage
  if (shouldAutoPlaySiteLoader) {
    try {
      runCinematicLogoIntro(null, true, SITE_LOADER_KEY);
    } catch (err) {
      console.error("Site loader failed; showing hero directly:", err);
      setSessionFlag(SITE_LOADER_KEY);
      isLogoIntroRunning = false;
      document.body.style.overflow = "";
      if (typeof window.__playHeroReveal === "function") window.__playHeroReveal();
    }
  }

  // =========================================================================
  // Lightweight BackgroundPaths canvas: restrained path count, modest DPR, and
  // automatic pause while offscreen or while the tab is hidden.
  // =========================================================================
  // Exact logo-matched palette: Electric Blue #087ACB | Deep Blue #075BBF | Violet #32118D | Silver #B8BEC8
  const PATHS_ACCENTS = {
    cyan: [8, 122, 203],
    ice: [8, 122, 203],
    blue: [7, 91, 191],
    indigo: [50, 17, 141],
    violet: [50, 17, 141]
  };

  const buildPathDefs = (position) => {
    const out = [];
    // Exact 36-curve cubic Bezier geometry matching the BackgroundPaths FloatingPaths specification
    for (let i = 0; i < 36; i += 1) {
      const p = i * 5 * position;
      const y = i * 6;
      out.push({
        i,
        x0: -(380 - p),
        y0: -(189 + y),
        x1: -(312 - p),
        y1: 216 - y,
        x2: 152 - p,
        y2: 343 - y,
        x3: 616 - p,
        y3: 470 - y,
        x4: 684 - p,
        y4: 875 - y,
        w: 0.5 + i * 0.03,
        baseAlpha: 0.044 + i * 0.0042,
        lightBaseAlpha: 0.034 + i * 0.003,
        pulseAlpha: Math.min(0.66, 0.22 + i * 0.011),
        lightPulseAlpha: Math.min(0.24, 0.09 + i * 0.0042),
        speed: 22 + ((i * 13) % 26),
        dashLen: 150 + ((i * 29) % 180),
        gapLen: 760 + ((i * 43) % 420),
        phase: (i * 137) % 1200
      });
    }
    return out;
  };

  const PATH_DEFS_A = buildPathDefs(1);
  const PATH_DEFS_B = buildPathDefs(-1);

  const pathMounts = document.querySelectorAll("#contactPathsBg, .js-paths-bg");
  if (pathMounts.length) {
    pathMounts.forEach((mount) => {
      if (mount.querySelector("canvas.paths-canvas")) return;
      const canvas = document.createElement("canvas");
      canvas.className = "paths-canvas";
      canvas.setAttribute("aria-hidden", "true");
      mount.appendChild(canvas);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const isLightTheme = mount.dataset.pathsTheme === "light";
      // Touch devices keep the same exact ribbon illustration as a static frame;
      // continuous animation runs on desktop fine pointers and respects reduced motion.
      const motionAllowed = desktopMotion;

      const host = isLightTheme ? mount : (mount.parentElement || mount);
      let width = 1;
      let height = 1;
      let scale = 1;
      let offsetX = 0;
      let offsetY = 0;
      let running = false;
      let inView = true;
      let rafId = 0;
      let lastDraw = 0;
      const startTs = performance.now();
      let pointerX = 0;
      let pointerY = 0;
      let smoothPX = 0;
      let smoothPY = 0;

      const initialKey = mount.dataset.pathsAccent || "cyan";
      let curRGB = [...(PATHS_ACCENTS[initialKey] || PATHS_ACCENTS.cyan)];
      let tgtRGB = [...curRGB];

      mount.__setAccent = (key) => {
        if (PATHS_ACCENTS[key]) {
          tgtRGB = [...PATHS_ACCENTS[key]];
        }
      };

      // Pre-rendered offscreen bitmap cache for the 72 static base curves (10x less CPU/frame)
      const BASE_PAD = 44;
      const baseCanvas = document.createElement("canvas");
      const baseCtx = baseCanvas.getContext("2d");

      const bakeBasePaths = () => {
        if (!baseCtx) return;
        const bw = width + BASE_PAD * 2;
        const bh = height + BASE_PAD * 2;
        baseCanvas.width = bw;
        baseCanvas.height = bh;
        baseCtx.setTransform(1, 0, 0, 1, 0, 0);
        baseCtx.clearRect(0, 0, bw, bh);
        baseCtx.save();
        baseCtx.translate(offsetX + BASE_PAD, offsetY + BASE_PAD);
        baseCtx.scale(scale, scale);
        baseCtx.lineCap = "round";
        const drawStatic = (defs, rgb) => {
          const [r, g, b] = rgb;
          for (let k = 0; k < defs.length; k += 1) {
            const d = defs[k];
            const alpha = isLightTheme ? d.lightBaseAlpha : d.baseAlpha;
            baseCtx.beginPath();
            baseCtx.moveTo(d.x0, d.y0);
            baseCtx.bezierCurveTo(d.x0, d.y0, d.x1, d.y1, d.x2, d.y2);
            baseCtx.bezierCurveTo(d.x3, d.y3, d.x4, d.y4, d.x4, d.y4);
            baseCtx.lineWidth = d.w;
            baseCtx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
            baseCtx.stroke();
          }
        };
        if (isLightTheme) {
          drawStatic(PATH_DEFS_A, [15, 23, 42]);
          drawStatic(PATH_DEFS_B, [8, 122, 203]);
        } else {
          drawStatic(PATH_DEFS_A, [226, 238, 255]);
          drawStatic(PATH_DEFS_B, [Math.round(curRGB[0]), Math.round(curRGB[1]), Math.round(curRGB[2])]);
        }
        baseCtx.restore();
      };

      const resize = () => {
        const rect = host.getBoundingClientRect();
        width = Math.max(1, Math.round(rect.width || window.innerWidth));
        height = Math.max(1, Math.round(rect.height || window.innerHeight));
        const dpr = isLightTheme ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Keep the dual opposing FloatingPaths ribbon bundles sweeping gracefully
        // across the full viewport (top-left through center to bottom-right)
        scale = Math.max(width / 960, height / 560);
        offsetX = width * 0.5 - 190 * scale;
        offsetY = height * 0.5 - 235 * scale;
        bakeBasePaths();
      };

      const tracePulses = (defs, shiftX, shiftY, rgbBase, tSec, isAlt) => {
        if (!motionAllowed) return;
        const [r, g, b] = rgbBase;
        // Pulse on every 2nd curve cuts stroke cost in half while staying fluid
        for (let k = 0; k < defs.length; k += 2) {
          const d = defs[k];
          const alpha = isLightTheme ? d.lightPulseAlpha : d.pulseAlpha;
          ctx.beginPath();
          ctx.moveTo(d.x0 + shiftX, d.y0 + shiftY);
          ctx.bezierCurveTo(d.x0 + shiftX, d.y0 + shiftY, d.x1 + shiftX, d.y1 + shiftY, d.x2 + shiftX, d.y2 + shiftY);
          ctx.bezierCurveTo(d.x3 + shiftX, d.y3 + shiftY, d.x4 + shiftX, d.y4 + shiftY, d.x4 + shiftX, d.y4 + shiftY);
          ctx.lineWidth = d.w * (isLightTheme ? 1.1 : 1.28);
          ctx.setLineDash([d.dashLen, d.gapLen]);
          ctx.lineDashOffset = (isAlt ? 1 : -1) * (d.phase + tSec * d.speed);
          ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
          ctx.stroke();
        }
        ctx.setLineDash([]);
      };

      const renderFrame = (now) => {
        if (motionAllowed && now - lastDraw < 33) {
          if (running && inView && !document.hidden) rafId = requestAnimationFrame(renderFrame);
          return;
        }
        lastDraw = now;
        const tSec = (now - startTs) * 0.001;
        smoothPX += (pointerX - smoothPX) * 0.05;
        smoothPY += (pointerY - smoothPY) * 0.05;
        curRGB[0] += (tgtRGB[0] - curRGB[0]) * 0.04;
        curRGB[1] += (tgtRGB[1] - curRGB[1]) * 0.04;
        curRGB[2] += (tgtRGB[2] - curRGB[2]) * 0.04;

        ctx.clearRect(0, 0, width, height);
        const driftX = Math.sin(tSec * 0.32) * 10 + smoothPX * (isLightTheme ? 10 : 20);
        const driftY = Math.cos(tSec * 0.25) * 8 + smoothPY * (isLightTheme ? 6 : 12);

        // Single GPU blit for all 72 static base curves
        if (baseCanvas.width > 0) {
          const pxDriftX = Math.max(-BASE_PAD, Math.min(BASE_PAD, driftX * scale * 0.35));
          const pxDriftY = Math.max(-BASE_PAD, Math.min(BASE_PAD, driftY * scale * 0.35));
          ctx.drawImage(baseCanvas, -BASE_PAD + pxDriftX, -BASE_PAD + pxDriftY);
        }

        if (motionAllowed) {
          ctx.save();
          ctx.translate(offsetX, offsetY);
          ctx.scale(scale, scale);
          ctx.lineCap = "round";
          if (isLightTheme) {
            tracePulses(PATH_DEFS_A, driftX, driftY, [15, 23, 42], tSec * 0.72, false);
            tracePulses(PATH_DEFS_B, -driftX * 0.7, -driftY * 0.65, [8, 122, 203], tSec * 0.85, true);
          } else {
            tracePulses(PATH_DEFS_A, driftX, driftY, [226, 238, 255], tSec, false);
            tracePulses(PATH_DEFS_B, -driftX * 0.8, -driftY * 0.7, [Math.round(curRGB[0]), Math.round(curRGB[1]), Math.round(curRGB[2])], tSec * 1.12, true);
          }
          ctx.restore();
        }

        if (motionAllowed && running && inView && !document.hidden) {
          rafId = requestAnimationFrame(renderFrame);
        } else {
          rafId = 0;
        }
      };

      const startLoop = () => {
        if (!motionAllowed) {
          renderFrame(performance.now());
          return;
        }
        if (running && rafId) return;
        running = true;
        if (!rafId && inView && !document.hidden) {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      const stopLoop = () => {
        running = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      if (motionAllowed && !isLightTheme) {
        host.addEventListener("pointermove", (e) => {
          const rect = host.getBoundingClientRect();
          pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        }, { passive: true });
        host.addEventListener("pointerleave", () => {
          pointerX = 0;
          pointerY = 0;
        }, { passive: true });
      } else if (motionAllowed && isLightTheme) {
        window.addEventListener("pointermove", (e) => {
          pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        }, { passive: true });
      }

      resize();
      window.addEventListener("resize", () => {
        resize();
        if (!motionAllowed || !rafId) renderFrame(performance.now());
      }, { passive: true });

      if (!isLightTheme && "IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          inView = entries[0].isIntersecting;
          if (inView) startLoop();
          else stopLoop();
        }, { rootMargin: "120px 0px" });
        io.observe(host);
      }

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) stopLoop();
        else if (inView) startLoop();
      });

      startLoop();
    });
  }

  // Spring-like letter stagger for English BackgroundPaths titles (preserves Arabic word shaping!)
  const pathTitles = document.querySelectorAll("#contactPathsTitle, .js-paths-title");
  if (pathTitles.length && !prefersReduced && (document.documentElement.lang || "en").startsWith("en")) {
    pathTitles.forEach((titleEl) => {
      const rawText = titleEl.textContent.trim();
      titleEl.dataset.rawTitle = rawText;
      const rawWords = rawText.split(/\s+/);
      titleEl.setAttribute("aria-label", rawText);
      titleEl.innerHTML = rawWords
        .map((word, wIdx) => {
          const letters = Array.from(word)
            .map((ch, lIdx) => {
              const delay = (wIdx * 0.06 + lIdx * 0.018).toFixed(3);
              return `<span class="cp-letter" aria-hidden="true" style="animation-delay:${delay}s">${ch}</span>`;
            })
            .join("");
          return `<span class="cp-word">${letters}</span>`;
        })
        .join(" ");

      const sectionHost = titleEl.closest(".contact-paths-hero, .service-hero--paths");
      const rect = (sectionHost || titleEl).getBoundingClientRect();
      if (rect.top >= window.innerHeight * 0.95 && "IntersectionObserver" in window) {
        titleEl.classList.add("is-awaiting-reveal");
        const titleObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                titleEl.classList.remove("is-awaiting-reveal");
                titleEl.classList.add("is-letters-active");
                titleObs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2 }
        );
        titleObs.observe(sectionHost || titleEl);
      }
    });
  }

  // Strict once-per-session click playback (Tests 1-8 compliant) + safe error fallback
  document.addEventListener("click", (e) => {
    const brandLink = e.target.closest("a.brand");
    if (!brandLink) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const destUrl = brandLink.getAttribute("href") || "index.html";

    // Block overlapping rapid clicks while animation is already running
    if (isLogoIntroRunning) {
      e.preventDefault();
      return;
    }

    // Reduced-motion or already played in this browser tab session -> navigate directly
    if (prefersReduced || hasPlayedLogoIntro()) {
      markLogoIntroPlayed();
      return;
    }

    e.preventDefault();
    try {
      runCinematicLogoIntro(destUrl, false, LOGO_INTRO_KEY);
    } catch (err) {
      console.error("Logo intro failed; navigating directly:", err);
      markLogoIntroPlayed();
      isLogoIntroRunning = false;
      document.body.style.overflow = "";
      window.location.href = destUrl;
    }
  });

  // =========================================================================
  // 1) Instant Hover / Touch / Focus Page Prefetcher (0ms navigation feel)
  // =========================================================================
  const prefetched = new Set();
  const canPrefetch = !(navigator.connection && navigator.connection.saveData);
  const prefetchLink = (anchor) => {
    if (!canPrefetch || !anchor) return;
    const raw = anchor.getAttribute("href");
    if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:") || raw.startsWith("javascript:")) return;
    if (anchor.target === "_blank") return;
    try {
      const url = new URL(raw, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      const key = url.pathname + url.search;
      if (prefetched.has(key)) return;
      prefetched.add(key);
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.as = "document";
      link.href = url.href;
      document.head.appendChild(link);
    } catch { /* noop */ }
  };

  document.addEventListener("pointerenter", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (a) prefetchLink(a);
  }, { capture: true, passive: true });
  document.addEventListener("touchstart", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (a) prefetchLink(a);
  }, { capture: true, passive: true });
  document.addEventListener("focusin", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (a) prefetchLink(a);
  }, { passive: true });

  // =========================================================================
  // 2) Contact Form Draft Auto-Save + Live Character Counter (contact.html)
  // =========================================================================
  let updateMsgCounter = null;
  if (quoteForm) {
    const DRAFT_KEY = "kah_quote_draft_v1";
    const draftFields = ["qName", "qCompany", "qEmail", "qPhone", "qCity", "qService", "qMessage"];
    const msgEl = document.getElementById("qMessage");
    if (msgEl) {
      const counterEl = document.createElement("div");
      counterEl.className = "field-counter";
      counterEl.setAttribute("aria-live", "polite");
      msgEl.parentElement.appendChild(counterEl);
      updateMsgCounter = () => {
        const len = (msgEl.value || "").length;
        counterEl.textContent = `${len} / 3000`;
        counterEl.classList.toggle("is-near-limit", len >= 2700);
      };
      msgEl.setAttribute("maxlength", "3000");
      msgEl.addEventListener("input", updateMsgCounter);
      updateMsgCounter();
    }
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
      if (saved && typeof saved === "object") {
        let restored = false;
        draftFields.forEach((id) => {
          const el = document.getElementById(id);
          if (el && !el.value && typeof saved[id] === "string" && saved[id]) {
            el.value = saved[id];
            restored = true;
          }
        });
        if (restored && updateMsgCounter) updateMsgCounter();
      }
    } catch { /* noop */ }
    let draftTimer = 0;
    const persistDraft = () => {
      clearTimeout(draftTimer);
      draftTimer = setTimeout(() => {
        const payload = {};
        draftFields.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.value) payload[id] = el.value;
        });
        try {
          if (Object.keys(payload).length) localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
          else localStorage.removeItem(DRAFT_KEY);
        } catch { /* noop */ }
      }, 280);
    };
    quoteForm.addEventListener("input", persistDraft);
    quoteForm.addEventListener("change", persistDraft);
  }

  // =========================================================================
  // 3) Global Command Palette (⌘K / Ctrl+K) — Fast Directory & Instant Actions
  // =========================================================================
  const CMD_ITEMS = [
    { group: "Pages", label: "Home", ar: "الرئيسية", meta: "Overview & hero", url: "index.html" },
    { group: "Pages", label: "About Us", ar: "من نحن", meta: "Company profile & story", url: "about.html" },
    { group: "Pages", label: "Why Us", ar: "لماذا نحن", meta: "Operational discipline", url: "why-us.html" },
    { group: "Pages", label: "All Services", ar: "جميع الخدمات", meta: "8 technical disciplines", url: "services.html" },
    { group: "Pages", label: "Projects & Experience", ar: "المشاريع والخبرات", meta: "16 documented sites", url: "projects.html" },
    { group: "Pages", label: "Locations & Coverage", ar: "مناطق التغطية", meta: "5 regions across KSA", url: "coverage.html" },
    { group: "Pages", label: "Industries We Serve", ar: "القطاعات", meta: "8 commercial sectors", url: "industries.html" },
    { group: "Pages", label: "Contact Us", ar: "تواصل معنا", meta: "Quotations & surveys", url: "contact.html" },
    { group: "Pages", label: "Privacy Policy", ar: "سياسة الخصوصية", meta: "Enquiry data notice", url: "privacy.html" },
    { group: "Services", label: "HVAC/R Maintenance", ar: "صيانة التكييف والتبريد", meta: "Package, VRF, chillers", url: "service-hvacr.html" },
    { group: "Services", label: "Preventive Maintenance (PPM)", ar: "الصيانة الوقائية", meta: "Scheduled upkeep", url: "service-ppm.html" },
    { group: "Services", label: "Corrective Maintenance", ar: "الصيانة التصحيحية", meta: "Fault diagnostics & repair", url: "service-corrective.html" },
    { group: "Services", label: "Installation & Rectification", ar: "التركيب والتصحيح", meta: "Replacement support", url: "service-installation.html" },
    { group: "Services", label: "Refrigeration & Cold Rooms", ar: "غرف التبريد والتجميد", meta: "Walk-in coolers & freezers", url: "service-refrigeration.html" },
    { group: "Services", label: "Electrical & Controls", ar: "الأنظمة الكهربائية والتحكم", meta: "Panels & switchgear", url: "service-electrical.html" },
    { group: "Services", label: "Testing & Commissioning", ar: "الاختبار والتشغيل", meta: "Startup verification", url: "service-commissioning.html" },
    { group: "Services", label: "Inspection & Reporting", ar: "الفحص والتقارير", meta: "Condition records", url: "service-inspection.html" },
    { group: "Actions", label: "Download Company Profile (PDF)", ar: "تحميل الملف التعريفي للشركة (PDF)", meta: "7.5 MB PDF dossier", url: "assets/khubra-al-hawa-company-profile.pdf", download: "Khubra-Al-Hawa-Company-Profile.pdf" },
    { group: "Actions", label: "Call +966 56 316 7899", ar: "اتصال +966 56 316 7899", meta: "Direct phone line", url: "tel:+966563167899" },
    { group: "Actions", label: "WhatsApp Enquiry", ar: "استفسار واتساب", meta: "Open WhatsApp chat", url: "https://wa.me/966563167899?text=Hello%20Khubra%20Al%20Hawa%20Company%2C%20I%20would%20like%20to%20discuss%20a%20maintenance%20enquiry.", external: true },
    { group: "Actions", label: "Copy Email", ar: "نسخ البريد الإلكتروني", meta: "info@airmasters4hvac.com", copy: "info@airmasters4hvac.com" },
    { group: "Actions", label: "Copy CR Number", ar: "نسخ السجل التجاري", meta: "1010656386", copy: "1010656386" },
    { group: "Actions", label: "Copy UNN Number", ar: "نسخ الرقم الوطني الموحد", meta: "7006766229", copy: "7006766229" },
    { group: "Actions", label: "Switch Language (EN / العربية)", ar: "تغيير اللغة (EN / العربية)", meta: "Toggle LTR / RTL", toggleLang: true }
  ];

  let cmdBackdrop = null;
  let cmdInput = null;
  let cmdList = null;
  let cmdActiveIdx = 0;
  let cmdFiltered = CMD_ITEMS;

  function renderCmdList() {
    if (!cmdList) return;
    const isAr = (document.documentElement.lang || "en").startsWith("ar");
    if (!cmdFiltered.length) {
      cmdList.innerHTML = `<div class="cmd-empty">${isAr ? "لا توجد نتائج مطابقة" : "No matching results"}</div>`;
      return;
    }
    let lastGroup = "";
    cmdList.innerHTML = cmdFiltered.map((item, idx) => {
      const grp = item.group !== lastGroup ? `<div class="cmd-group">${item.group}</div>` : "";
      lastGroup = item.group;
      const title = isAr ? item.ar : item.label;
      return `${grp}<button type="button" class="cmd-item${idx === cmdActiveIdx ? " is-active" : ""}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdActiveIdx}">
        <span class="cmd-item__title">${title}</span>
        <span class="cmd-item__meta">${item.meta}</span>
      </button>`;
    }).join("");
  }

  function executeCmd(item) {
    if (!item) return;
    closeCmdPalette();
    if (item.toggleLang) {
      applyLanguage(currentLang === "en" ? "ar" : "en");
      return;
    }
    if (item.copy) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(item.copy).then(() => showToast(`Copied ${item.copy}`)).catch(() => showToast(item.copy));
      } else {
        showToast(item.copy);
      }
      return;
    }
    if (item.download) {
      const a = document.createElement("a");
      a.href = item.url;
      a.download = item.download;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(currentLang === "ar" ? "جاري تحميل الملف التعريفي للشركة" : "Downloading Company Profile (PDF)");
      return;
    }
    if (item.external) {
      window.open(item.url, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.url) {
      window.location.href = item.url;
    }
  }

  function openCmdPalette() {
    if (!cmdBackdrop) {
      cmdBackdrop = document.createElement("div");
      cmdBackdrop.className = "cmd-backdrop";
      cmdBackdrop.setAttribute("role", "dialog");
      cmdBackdrop.setAttribute("aria-modal", "true");
      cmdBackdrop.setAttribute("aria-label", "Quick navigation search");
      cmdBackdrop.innerHTML = `
        <div class="cmd-modal">
          <div class="cmd-head">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>
            <input type="text" class="cmd-input" placeholder="Jump to page, service, CR, phone or action…" autocomplete="off" />
            <kbd class="cmd-kbd">ESC</kbd>
          </div>
          <div class="cmd-list" role="listbox"></div>
          <div class="cmd-foot">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>⌘K / Ctrl+K</span>
          </div>
        </div>
      `;
      document.body.appendChild(cmdBackdrop);
      cmdInput = cmdBackdrop.querySelector(".cmd-input");
      cmdList = cmdBackdrop.querySelector(".cmd-list");

      cmdBackdrop.addEventListener("click", (e) => {
        if (e.target === cmdBackdrop) closeCmdPalette();
        const btn = e.target.closest("[data-cmd-idx]");
        if (btn) executeCmd(cmdFiltered[Number(btn.dataset.cmdIdx)]);
      });

      cmdInput.addEventListener("input", () => {
        const q = (cmdInput.value || "").trim().toLowerCase();
        cmdFiltered = !q
          ? CMD_ITEMS
          : CMD_ITEMS.filter((it) => `${it.label} ${it.ar} ${it.meta} ${it.group}`.toLowerCase().includes(q));
        cmdActiveIdx = 0;
        renderCmdList();
      });

      cmdInput.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdActiveIdx = Math.min(cmdFiltered.length - 1, cmdActiveIdx + 1);
          renderCmdList();
          cmdList.querySelector(".cmd-item.is-active")?.scrollIntoView({ block: "nearest" });
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdActiveIdx = Math.max(0, cmdActiveIdx - 1);
          renderCmdList();
          cmdList.querySelector(".cmd-item.is-active")?.scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter") {
          e.preventDefault();
          executeCmd(cmdFiltered[cmdActiveIdx]);
        } else if (e.key === "Escape") {
          closeCmdPalette();
        }
      });
    }
    cmdFiltered = CMD_ITEMS;
    cmdActiveIdx = 0;
    cmdInput.value = "";
    renderCmdList();
    cmdBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
    setTimeout(() => cmdInput && cmdInput.focus(), 40);
  }

  function closeCmdPalette() {
    if (!cmdBackdrop || !cmdBackdrop.classList.contains("is-open")) return;
    cmdBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  // =========================================================================
  // 4) Field Archive Gallery Lightbox (Keyboard-Accessible, RTL-Aware)
  // =========================================================================
  const lbTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  if (lbTriggers.length) {
    let lbBackdrop = null;
    let lbImg = null;
    let lbTitle = null;
    let lbDesc = null;
    let lbCount = null;
    let lbIndex = 0;
    let lastTrigger = null;

    function renderLightbox(idx) {
      lbIndex = (idx + lbTriggers.length) % lbTriggers.length;
      const el = lbTriggers[lbIndex];
      const isAr = (document.documentElement.lang || "en").startsWith("ar");
      const title = (isAr && el.dataset.lightboxTitleAr) || el.dataset.lightboxTitle || "";
      const desc = (isAr && el.dataset.lightboxDescAr) || el.dataset.lightboxDesc || "";
      lbImg.src = el.dataset.lightboxSrc;
      lbImg.alt = title;
      lbTitle.textContent = title;
      lbDesc.textContent = desc;
      lbCount.textContent = `${lbIndex + 1} / ${lbTriggers.length}`;
    }

    function closeLightbox() {
      if (!lbBackdrop || !lbBackdrop.classList.contains("is-open")) return;
      lbBackdrop.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    }

    function openLightbox(idx, trigger) {
      lastTrigger = trigger || null;
      if (!lbBackdrop) {
        lbBackdrop = document.createElement("div");
        lbBackdrop.className = "lightbox-backdrop";
        lbBackdrop.setAttribute("role", "dialog");
        lbBackdrop.setAttribute("aria-modal", "true");
        lbBackdrop.setAttribute("aria-label", "Field archive photograph viewer");
        lbBackdrop.innerHTML = `
          <div class="lightbox-dialog">
            <div class="lightbox-stage">
              <button type="button" class="lightbox-close" aria-label="Close photograph viewer">&times;</button>
              <button type="button" class="lightbox-nav lightbox-nav--prev" aria-label="Previous photograph">&#8249;</button>
              <img class="lightbox-img" alt="" />
              <button type="button" class="lightbox-nav lightbox-nav--next" aria-label="Next photograph">&#8250;</button>
            </div>
            <div class="lightbox-meta">
              <div>
                <h3 class="lightbox-title"></h3>
                <p class="lightbox-desc"></p>
              </div>
              <span class="lightbox-count"></span>
            </div>
          </div>
        `;
        document.body.appendChild(lbBackdrop);
        lbImg = lbBackdrop.querySelector(".lightbox-img");
        lbTitle = lbBackdrop.querySelector(".lightbox-title");
        lbDesc = lbBackdrop.querySelector(".lightbox-desc");
        lbCount = lbBackdrop.querySelector(".lightbox-count");
        lbBackdrop.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
        lbBackdrop.querySelector(".lightbox-nav--prev").addEventListener("click", () => renderLightbox(lbIndex - 1));
        lbBackdrop.querySelector(".lightbox-nav--next").addEventListener("click", () => renderLightbox(lbIndex + 1));
        lbBackdrop.addEventListener("click", (e) => {
          if (e.target === lbBackdrop) closeLightbox();
        });
        document.addEventListener("keydown", (e) => {
          if (!lbBackdrop || !lbBackdrop.classList.contains("is-open")) return;
          const isRtl = document.documentElement.dir === "rtl";
          if (e.key === "Escape") closeLightbox();
          else if (e.key === "ArrowRight") renderLightbox(lbIndex + (isRtl ? -1 : 1));
          else if (e.key === "ArrowLeft") renderLightbox(lbIndex + (isRtl ? 1 : -1));
        });
      }
      renderLightbox(idx);
      lbBackdrop.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lbBackdrop.querySelector(".lightbox-close").focus();
    }

    lbTriggers.forEach((btn, idx) => {
      btn.addEventListener("click", () => openLightbox(idx, btn));
    });
  }

  // =========================================================================
  // 5) Horizontal Sticky White Workflow Timeline (GSAP ScrollTrigger Scrub)
  // =========================================================================
  const srvTimelines = document.querySelectorAll(".js-srv-timeline");
  if (srvTimelines.length && window.gsap && window.ScrollTrigger && !prefersReduced) {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const created = [];
      srvTimelines.forEach((section) => {
        const track = section.querySelector(".srv-timeline__track");
        const line = section.querySelector(".srv-timeline__line");
        const items = section.querySelectorAll(".srv-tl-item");
        if (!track) return;

        const isRtl = (document.documentElement.dir || "ltr") === "rtl";
        const getDistance = () => {
          const overflow = Math.max(0, track.scrollWidth - window.innerWidth + 48);
          return isRtl ? overflow : -overflow;
        };

        created.push(gsap.to(track, {
          x: getDistance,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
            invalidateOnRefresh: true
          }
        }));

        if (line) {
          created.push(gsap.fromTo(line, { scaleX: 0.04 }, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 18%",
              end: "bottom bottom",
              scrub: 0.45
            }
          }));
        }

        items.forEach((item, idx) => {
          const stem = item.querySelector(".srv-tl-stem");
          const dot = item.querySelector(".srv-tl-dot");
          const title = item.querySelector(".srv-tl-heading");
          const desc = item.querySelector(".srv-tl-desc");
          const step = item.querySelector(".srv-tl-step");

          const startPct = 6 + idx * 14;
          const endPct = Math.min(92, startPct + 26);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: `${startPct}% 55%`,
              end: `${endPct}% 55%`,
              scrub: 0.35
            }
          });
          if (stem) tl.fromTo(stem, { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: "power2.out" }, 0);
          if (dot) tl.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(1.6)" }, 0.05);
          if (step) tl.fromTo(step, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0.1);
          if (title) tl.fromTo(title, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }, 0.12);
          if (desc) tl.fromTo(desc, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" }, 0.18);
          created.push(tl);
        });
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize, { passive: true });
      return () => {
        window.removeEventListener("resize", onResize);
        created.forEach((tw) => { tw.scrollTrigger?.kill(); tw.kill(); });
      };
    });
  }

  // =========================================================================
  // 5) AnimatedTimelineBlock (IntersectionObserver alternating reveal)
  // =========================================================================
  const atlNodes = document.querySelectorAll(".js-atl-node");
  if (atlNodes.length) {
    if (prefersReduced || !("IntersectionObserver" in window)) {
      atlNodes.forEach((node) => node.classList.add("is-visible"));
    } else {
      const atlObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle("is-visible", entry.isIntersecting);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );
      atlNodes.forEach((node) => atlObs.observe(node));
    }
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener("click", openCmdPalette);
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.classList.contains("is-open")) closeCmdPalette();
      else openCmdPalette();
    } else if (e.key === "Escape" && cmdBackdrop && cmdBackdrop.classList.contains("is-open")) {
      closeCmdPalette();
    }
  });
})();
