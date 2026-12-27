/**
 * Kitne States — Interactive Frontend Controller
 * Pure vanilla JS powering the minimal friends directory, pop-up animated
 * India map modal (desktop & mobile), group overview heatmap, and
 * Flourish-style category analytics.
 */

(function () {
  "use strict";

  const DATA = window.KITNE_STATES_DATA;
  const MAP_DATA = window.INDIA_MAP_DATA;
  if (!DATA || !MAP_DATA) return;

  // Color palette inspired by the USA dark map screenshot
  const PALETTE = {
    violet:   { fill: "#7B4EA3", glow: "rgba(123, 78, 163, 0.48)", darkText: false },
    indigo:   { fill: "#6D62D6", glow: "rgba(109, 98, 214, 0.48)", darkText: false },
    plum:     { fill: "#A64D8E", glow: "rgba(166, 77, 142, 0.48)", darkText: false },
    magenta:  { fill: "#D14E79", glow: "rgba(209, 78, 121, 0.48)", darkText: false },
    coral:    { fill: "#E86D52", glow: "rgba(232, 109, 82, 0.48)", darkText: true },
    orange:   { fill: "#F2994A", glow: "rgba(242, 153, 74, 0.48)", darkText: true },
    amber:    { fill: "#F5B84B", glow: "rgba(245, 184, 75, 0.50)", darkText: true },
    gold:     { fill: "#FBE067", glow: "rgba(251, 224, 103, 0.55)", darkText: true }
  };

  // Neighbor-aware coloring so adjacent states & UTs look distinct and vibrant
  const REGION_PALETTE_KEY = {
    "Ladakh": "violet",
    "Jammu & Kashmir": "coral",
    "Himachal Pradesh": "gold",
    "Punjab": "magenta",
    "Chandigarh": "indigo",
    "Uttarakhand": "orange",
    "Haryana": "indigo",
    "Delhi": "gold",
    "Rajasthan": "plum",
    "Uttar Pradesh": "violet",
    "Bihar": "coral",
    "Sikkim": "gold",
    "Arunachal Pradesh": "orange",
    "Assam": "magenta",
    "Meghalaya": "gold",
    "Nagaland": "violet",
    "Manipur": "amber",
    "Mizoram": "coral",
    "Tripura": "indigo",
    "West Bengal": "indigo",
    "Jharkhand": "amber",
    "Odisha": "plum",
    "Chhattisgarh": "gold",
    "Madhya Pradesh": "orange",
    "Gujarat": "gold",
    "Dadra & Nagar Haveli and Daman & Diu": "indigo",
    "Maharashtra": "magenta",
    "Telangana": "coral",
    "Andhra Pradesh": "violet",
    "Goa": "gold",
    "Karnataka": "amber",
    "Kerala": "plum",
    "Tamil Nadu": "orange",
    "Puducherry": "gold",
    "Lakshadweep": "coral",
    "Andaman & Nicobar Islands": "gold"
  };

  // Label coordinate nudges so tight northern/northeastern labels never collide
  const LABEL_OFFSETS = {
    "Haryana": { dx: -8, dy: 6 },
    "Punjab": { dx: -8, dy: 0 },
    "Himachal Pradesh": { dx: 4, dy: -2 },
    "Uttarakhand": { dx: 4, dy: 4 },
    "Tripura": { dx: -4, dy: 3 },
    "Sikkim": { dx: 0, dy: -8 },
    "Goa": { dx: -16, dy: 3 }
  };

  // 6 compact/island UTs rendered with crisp glowing UT circles
  const CIRCLE_UTS = new Set([
    "Chandigarh",
    "Delhi",
    "Dadra & Nagar Haveli and Daman & Diu",
    "Puducherry",
    "Lakshadweep",
    "Andaman & Nicobar Islands"
  ]);

  // Subtle pattern overlays echoing the textured editorial fills in the reference video
  const REGION_TEXTURE = {
    "Punjab": "stripes",
    "Rajasthan": "dots",
    "Madhya Pradesh": "dots",
    "Maharashtra": "dots",
    "Odisha": "stripes",
    "Karnataka": "stripes"
  };

  const UT_SHORT = {
    "Jammu & Kashmir": "J&K",
    "Ladakh": "Ladakh",
    "Chandigarh": "Chandigarh",
    "Delhi": "Delhi",
    "Dadra & Nagar Haveli and Daman & Diu": "DNH & DD",
    "Puducherry": "Puducherry",
    "Lakshadweep": "Lakshadweep",
    "Andaman & Nicobar Islands": "A&N Islands"
  };

  // Country ISO flag helper
  const COUNTRY_FLAGS = {
    "India": "🇮🇳", "Nepal": "🇳🇵", "United States": "🇺🇸", "United Kingdom": "🇬🇧",
    "United Arab Emirates": "🇦🇪", "France": "🇫🇷", "Switzerland": "🇨🇭", "Thailand": "🇹🇭",
    "Indonesia": "🇮🇩", "Sri Lanka": "🇱🇰", "Canada": "🇨🇦", "Singapore": "🇸🇬",
    "Malaysia": "🇲🇾", "Netherlands": "🇳🇱", "Japan": "🇯🇵", "Denmark": "🇩🇰",
    "Norway": "🇳🇴", "Italy": "🇮🇹", "Saudi Arabia": "🇸🇦", "Azerbaijan": "🇦🇿",
    "Hungary": "🇭🇺", "Germany": "🇩🇪", "Austria": "🇦🇹", "Poland": "🇵🇱",
    "Kazakhstan": "🇰🇿", "Vietnam": "🇻🇳", "Turkey": "🇹🇷"
  };

  // Precompute derived stats & ranks on members
  const members = DATA.members.map((m) => ({
    ...m,
    stateCount: m.states.length,
    utCount: m.uts.length,
    countryCount: m.countries.length,
    totalIndia: m.states.length + m.uts.length,
    totalVisited: m.states.length + m.uts.length + m.countries.length,
    initials: m.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("")
  }));

  const sortedByTotal = [...members].sort((a, b) => b.totalVisited - a.totalVisited || b.stateCount - a.stateCount || a.name.localeCompare(b.name));
  const rankById = new Map();
  sortedByTotal.forEach((m, i) => rankById.set(m.id, i + 1));

  // Precompute visitor lists for every State, UT, and Country
  const visitorsByRegion = new Map();
  DATA.regions.forEach((r) => visitorsByRegion.set(r.name, []));

  const visitorsByCountry = new Map();
  members.forEach((m) => {
    m.states.forEach((st) => {
      if (visitorsByRegion.has(st)) visitorsByRegion.get(st).push(m);
    });
    m.uts.forEach((ut) => {
      if (visitorsByRegion.has(ut)) visitorsByRegion.get(ut).push(m);
    });
    m.countries.forEach((co) => {
      if (!visitorsByCountry.has(co)) visitorsByCountry.set(co, []);
      visitorsByCountry.get(co).push(m);
    });
  });

  // App UI state
  const state = {
    searchQuery: "",
    sortBy: "total",
    filteredMembers: [...sortedByTotal],
    selectedGroupRegion: "Haryana",
    groupMapFilter: "all",
    flourishDim: "circle",
    flourishMetric: "states",
    selectedCategoryKey: null,
    placesTab: "states",
    modalMemberId: null,
    modalTimers: [],
    lastFocusEl: null
  };

  // DOM References
  const els = {
    navToggle: document.getElementById("nav-toggle"),
    primaryNav: document.getElementById("primary-nav"),
    heroEyebrowText: document.getElementById("hero-eyebrow-text"),
    heroFootprintNum: document.getElementById("hero-footprint-num"),
    heroFootprintMeta: document.getElementById("hero-footprint-meta"),
    heroFriendsNum: document.getElementById("hero-friends-num"),
    heroCountriesNum: document.getElementById("hero-countries-num"),
    heroLeaderName: document.getElementById("hero-leader-name"),
    heroLeaderMeta: document.getElementById("hero-leader-meta"),
    friendSearch: document.getElementById("friend-search"),
    searchClear: document.getElementById("search-clear"),
    sortSelect: document.getElementById("sort-select"),
    rosterCountLabel: document.getElementById("roster-count-label"),
    friendsGrid: document.getElementById("friends-grid"),
    friendsEmpty: document.getElementById("friends-empty"),
    groupSvg: document.getElementById("group-india-svg"),
    groupUtStrip: document.getElementById("group-ut-strip"),
    regionDropdown: document.getElementById("region-dropdown"),
    inspectorBadge: document.getElementById("inspector-badge"),
    inspectorName: document.getElementById("inspector-name"),
    inspectorCount: document.getElementById("inspector-count"),
    inspectorPct: document.getElementById("inspector-pct"),
    inspectorVisitors: document.getElementById("inspector-visitors"),
    unvisitedSummary: document.getElementById("unvisited-summary"),
    flourishMetricSelect: document.getElementById("flourish-metric-select"),
    flourishDimSelect: document.getElementById("flourish-dim-select"),
    flourishChart: document.getElementById("flourish-chart"),
    categoryInsight: document.getElementById("category-insight"),
    placesList: document.getElementById("places-list"),
    modal: document.getElementById("person-modal"),
    modalBody: document.getElementById("modal-body"),
    modalName: document.getElementById("modal-person-name"),
    modalSummary: document.getElementById("modal-person-summary"),
    modalSvg: document.getElementById("modal-india-svg"),
    modalStatesHeading: document.getElementById("modal-states-heading"),
    modalStatesList: document.getElementById("modal-states-list"),
    modalUtsHeading: document.getElementById("modal-uts-heading"),
    modalUtsList: document.getElementById("modal-uts-list"),
    modalCountriesHeading: document.getElementById("modal-countries-heading"),
    modalCountriesList: document.getElementById("modal-countries-list"),
    modalUnvisitedToggle: document.getElementById("modal-unvisited-toggle"),
    modalUnvisitedCount: document.getElementById("modal-unvisited-count"),
    modalUnvisitedCaret: document.getElementById("modal-unvisited-caret"),
    modalUnvisitedList: document.getElementById("modal-unvisited-list"),
    modalPrev: document.getElementById("modal-prev"),
    modalNext: document.getElementById("modal-next"),
    modalReplay: document.getElementById("modal-replay"),
    modalClose: document.getElementById("modal-close"),
    tooltip: document.getElementById("map-tooltip")
  };

  // =========================================================================
  // Initialization
  // =========================================================================
  function init() {
    renderHeroStats();
    setupNavigation();
    setupRosterControls();
    renderRoster();

    buildIndiaSvg(els.groupSvg, "group");
    buildIndiaSvg(els.modalSvg, "modal");
    buildUtStrips();
    populateRegionDropdown();
    setupGroupMapControls();
    updateGroupMap();
    selectGroupRegion("Haryana", false);

    setupFlourishControls();
    renderFlourishChart();
    setupPlacesControls();
    renderPlacesList();

    setupModalEvents();
  }

  // =========================================================================
  // Hero Summary Stats
  // =========================================================================
  function renderHeroStats() {
    const visitedRegions = DATA.regions.filter((r) => (visitorsByRegion.get(r.name) || []).length > 0);
    const unvisitedRegions = DATA.regions.filter((r) => (visitorsByRegion.get(r.name) || []).length === 0);
    const visitedStates = visitedRegions.filter((r) => r.type === "State").length;
    const visitedUTs = visitedRegions.filter((r) => r.type === "UT").length;

    if (els.heroEyebrowText) {
      els.heroEyebrowText.textContent = `${members.length} FRIENDS · 28 STATES · 8 UTS · GLOBAL`;
    }
    els.heroFootprintNum.textContent = `${visitedRegions.length} / ${DATA.regions.length}`;
    const unvisitedNames = unvisitedRegions.map((r) => r.name).join(", ") || "None";
    els.heroFootprintMeta.textContent = `${visitedStates} States & ${visitedUTs} UTs covered — only ${unvisitedNames} left!`;

    els.heroFriendsNum.textContent = `${members.length}`;
    els.heroCountriesNum.textContent = `${visitorsByCountry.size}`;

    const top = sortedByTotal[0];
    if (top) {
      els.heroLeaderName.textContent = top.name;
      els.heroLeaderMeta.textContent = `${top.stateCount} States · ${top.utCount} UTs · ${top.countryCount} Countries`;
    }

    if (els.unvisitedSummary) {
      els.unvisitedSummary.textContent = unvisitedRegions.length
        ? unvisitedRegions.map((r) => `${r.name} (0 / ${members.length})`).join(", ")
        : "All 36 Indian States & UTs explored!";
    }
  }

  // =========================================================================
  // Navigation
  // =========================================================================
  function setupNavigation() {
    if (!els.navToggle || !els.primaryNav) return;
    els.navToggle.addEventListener("click", () => {
      const open = els.primaryNav.classList.toggle("is-open");
      els.navToggle.setAttribute("aria-expanded", String(open));
    });

    els.primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.primaryNav.classList.remove("is-open");
        els.navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // =========================================================================
  // Minimal Friends Roster (#friends)
  // =========================================================================
  function setupRosterControls() {
    els.friendSearch.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      els.searchClear.hidden = state.searchQuery.length === 0;
      renderRoster();
    });

    els.searchClear.addEventListener("click", () => {
      els.friendSearch.value = "";
      state.searchQuery = "";
      els.searchClear.hidden = true;
      els.friendSearch.focus();
      renderRoster();
    });

    if (els.sortSelect) {
      els.sortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderRoster();
      });
    }
  }

  function renderRoster() {
    const q = state.searchQuery;
    let list = members.filter((m) => {
      if (!q) return true;
      if (m.name.toLowerCase().includes(q)) return true;
      if (m.states.some((s) => s.toLowerCase().includes(q))) return true;
      if (m.uts.some((u) => u.toLowerCase().includes(q))) return true;
      if (m.countries.some((c) => c.toLowerCase().includes(q))) return true;
      return false;
    });

    list.sort((a, b) => {
      if (state.sortBy === "states") return b.stateCount - a.stateCount || b.utCount - a.utCount || a.name.localeCompare(b.name);
      if (state.sortBy === "uts") return b.utCount - a.utCount || b.stateCount - a.stateCount || a.name.localeCompare(b.name);
      if (state.sortBy === "countries") return b.countryCount - a.countryCount || b.totalVisited - a.totalVisited || a.name.localeCompare(b.name);
      if (state.sortBy === "name") return a.name.localeCompare(b.name);
      return b.totalVisited - a.totalVisited || b.stateCount - a.stateCount || a.name.localeCompare(b.name);
    });

    state.filteredMembers = list;
    els.rosterCountLabel.textContent = q
      ? `${list.length} of ${members.length} friends`
      : `${list.length} friends`;

    els.friendsEmpty.hidden = list.length > 0;
    els.friendsGrid.innerHTML = "";

    const fragment = document.createDocumentFragment();
    list.forEach((m) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "friend-card";
      card.setAttribute("aria-label", `Open animated India map and travel details for ${m.name}`);

      const utWord = m.utCount === 1 ? "UT" : "UTs";
      const countryWord = m.countryCount === 1 ? "country" : "countries";
      const barPct = Math.max(10, Math.min(100, Math.round((m.totalIndia / 36) * 100)));

      // Video-style minimal card: bold name, compact counts, bottom spectrum bar
      card.innerHTML = `
        <div>
          <span class="friend-name">${escapeHtml(m.name)}</span>
          <span class="friend-counts">${m.stateCount} states, ${m.utCount} ${utWord}, ${m.countryCount} ${countryWord}</span>
        </div>
        <div class="friend-spectrum-track" aria-hidden="true">
          <span class="friend-spectrum-bar" style="width:${barPct}%"></span>
        </div>
      `;

      card.addEventListener("click", () => openPersonModal(m.id, card));
      fragment.appendChild(card);
    });

    els.friendsGrid.appendChild(fragment);
  }

  // =========================================================================
  // SVG Map Builder (Shared by Group Overview Map & Video-Style Pop-up Modal)
  // =========================================================================
  function appendMapPatterns(svgEl, ns) {
    const defs = document.createElementNS(ns, "defs");
    Object.entries(PALETTE).forEach(([key, pal]) => {
      const dots = document.createElementNS(ns, "pattern");
      dots.setAttribute("id", `pat-dots-${key}`);
      dots.setAttribute("width", "10");
      dots.setAttribute("height", "10");
      dots.setAttribute("patternUnits", "userSpaceOnUse");
      dots.innerHTML = `<rect width="10" height="10" fill="${pal.fill}"/><circle cx="3" cy="3" r="1.45" fill="rgba(255,255,255,0.22)"/><circle cx="8" cy="8" r="1.2" fill="rgba(11,10,14,0.18)"/>`;
      defs.appendChild(dots);

      const stripes = document.createElementNS(ns, "pattern");
      stripes.setAttribute("id", `pat-stripes-${key}`);
      stripes.setAttribute("width", "9");
      stripes.setAttribute("height", "9");
      stripes.setAttribute("patternTransform", "rotate(38)");
      stripes.setAttribute("patternUnits", "userSpaceOnUse");
      stripes.innerHTML = `<rect width="9" height="9" fill="${pal.fill}"/><rect width="3" height="9" fill="rgba(255,255,255,0.17)"/>`;
      defs.appendChild(stripes);
    });
    svgEl.appendChild(defs);
  }

  function buildIndiaSvg(svgEl, mode) {
    if (!svgEl) return;
    const ns = "http://www.w3.org/2000/svg";
    svgEl.innerHTML = "";

    if (mode === "modal") {
      appendMapPatterns(svgEl, ns);
    } else {
      // Subtle glowing island boundary pill frames on Group Overview Map
      const islandFrames = [
        { name: "Lakshadweep", x: 132, y: 794, w: 68, h: 66, rx: 16 },
        { name: "Andaman & Nicobar Islands", x: 632, y: 618, w: 62, h: 175, rx: 18 }
      ];
      const framesGroup = document.createElementNS(ns, "g");
      framesGroup.setAttribute("class", "island-frames");
      islandFrames.forEach((fr) => {
        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", fr.x);
        rect.setAttribute("y", fr.y);
        rect.setAttribute("width", fr.w);
        rect.setAttribute("height", fr.h);
        rect.setAttribute("rx", fr.rx);
        rect.setAttribute("fill", "rgba(255,255,255,0.025)");
        rect.setAttribute("stroke", "rgba(255,255,255,0.12)");
        rect.setAttribute("stroke-dasharray", "3 3");
        rect.setAttribute("stroke-width", "1");
        framesGroup.appendChild(rect);
      });
      svgEl.appendChild(framesGroup);
    }

    const shapesGroup = document.createElementNS(ns, "g");
    const markersGroup = document.createElementNS(ns, "g");
    const labelsGroup = document.createElementNS(ns, "g");

    MAP_DATA.regions.forEach((reg) => {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", reg.d);
      path.setAttribute("class", "state-shape");
      path.setAttribute("data-region", reg.name);
      path.setAttribute("tabindex", mode === "group" ? "0" : "-1");
      path.setAttribute("role", "button");
      path.setAttribute("aria-label", `${reg.name} (${reg.type})`);

      attachMapInteraction(path, reg, mode);
      shapesGroup.appendChild(path);

      // Union Territories rendered with crisp glowing circles (matching "Circles are union territories")
      if (CIRCLE_UTS.has(reg.name)) {
        const dot = document.createElementNS(ns, "circle");
        dot.setAttribute("cx", reg.cx);
        dot.setAttribute("cy", reg.cy);
        dot.setAttribute("r", mode === "modal" ? "6.8" : (reg.name === "Delhi" ? "6.5" : "5.8"));
        dot.setAttribute("class", "ut-marker-dot");
        dot.setAttribute("data-marker", reg.name);
        attachMapInteraction(dot, reg, mode);
        markersGroup.appendChild(dot);

        if (mode === "group") {
          const lbl = document.createElementNS(ns, "text");
          const off = reg.name === "Chandigarh" ? { x: reg.cx + 15, y: reg.cy + 1 }
            : reg.name === "Delhi" ? { x: reg.cx + 15, y: reg.cy + 3 }
            : reg.name === "Dadra & Nagar Haveli and Daman & Diu" ? { x: reg.cx - 18, y: reg.cy + 2 }
            : reg.name === "Puducherry" ? { x: reg.cx + 17, y: reg.cy + 2 }
            : reg.name === "Andaman & Nicobar Islands" ? { x: reg.cx, y: 776 }
            : { x: reg.cx, y: reg.cy + 19 };
          lbl.setAttribute("x", off.x);
          lbl.setAttribute("y", off.y);
          lbl.setAttribute("class", "state-code-label is-light-on-dark");
          lbl.setAttribute("data-label", reg.name);
          lbl.textContent = reg.code;
          labelsGroup.appendChild(lbl);
        }
      } else if (mode === "group") {
        const offset = LABEL_OFFSETS[reg.name] || { dx: 0, dy: 0 };
        const lbl = document.createElementNS(ns, "text");
        lbl.setAttribute("x", reg.cx + offset.dx);
        lbl.setAttribute("y", reg.cy + offset.dy);
        lbl.setAttribute("class", "state-code-label");
        lbl.setAttribute("data-label", reg.name);
        lbl.textContent = reg.code;
        labelsGroup.appendChild(lbl);
      }
    });

    svgEl.appendChild(shapesGroup);
    svgEl.appendChild(markersGroup);
    if (mode === "group") svgEl.appendChild(labelsGroup);
  }

  function attachMapInteraction(el, reg, mode) {
    el.addEventListener("mouseenter", (e) => showMapTooltip(e, reg.name, mode));
    el.addEventListener("mousemove", (e) => moveMapTooltip(e));
    el.addEventListener("mouseleave", hideMapTooltip);

    if (mode === "group") {
      el.addEventListener("click", () => selectGroupRegion(reg.name, false));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectGroupRegion(reg.name, false);
        }
      });
    }
  }

  function showMapTooltip(e, regionName, mode) {
    const reg = DATA.regions.find((r) => r.name === regionName);
    if (!reg) return;
    let info = "";
    if (mode === "group") {
      const count = (visitorsByRegion.get(regionName) || []).length;
      info = `${count} / ${members.length} friends`;
    } else if (state.modalMemberId) {
      const m = members.find((x) => x.id === state.modalMemberId);
      const visited = m && (m.states.includes(regionName) || m.uts.includes(regionName));
      info = visited ? "Visited ✓" : "Not visited yet";
    }
    els.tooltip.innerHTML = `<strong>${escapeHtml(regionName)}</strong> &middot; ${escapeHtml(reg.type)}<br><span style="color:#FBE067;">${escapeHtml(info)}</span>`;
    els.tooltip.hidden = false;
    moveMapTooltip(e);
  }

  function moveMapTooltip(e) {
    els.tooltip.style.left = `${e.clientX}px`;
    els.tooltip.style.top = `${e.clientY}px`;
  }

  function hideMapTooltip() {
    els.tooltip.hidden = true;
  }

  function buildUtStrips() {
    const uts = DATA.regions.filter((r) => r.type === "UT");
    if (!els.groupUtStrip) return;
    uts.forEach((ut) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.addEventListener("click", () => selectGroupRegion(ut.name, false));
      btn.className = "ut-chip";
      btn.setAttribute("data-ut-chip", ut.name);
      btn.innerHTML = `<span class="ut-chip-dot" aria-hidden="true"></span><span>${escapeHtml(UT_SHORT[ut.name] || ut.code)}</span>`;
      els.groupUtStrip.appendChild(btn);
    });
  }

  // =========================================================================
  // Group Overview Map & Inspector (#group-map)
  // =========================================================================
  function populateRegionDropdown() {
    const states = DATA.regions.filter((r) => r.type === "State").sort((a, b) => a.name.localeCompare(b.name));
    const uts = DATA.regions.filter((r) => r.type === "UT").sort((a, b) => a.name.localeCompare(b.name));

    const makeGroup = (label, items) => {
      const og = document.createElement("optgroup");
      og.label = label;
      items.forEach((r) => {
        const opt = document.createElement("option");
        opt.value = r.name;
        const cnt = (visitorsByRegion.get(r.name) || []).length;
        opt.textContent = `${r.name} (${cnt}/${members.length})`;
        og.appendChild(opt);
      });
      return og;
    };

    els.regionDropdown.appendChild(makeGroup("States (28)", states));
    els.regionDropdown.appendChild(makeGroup("Union Territories (8)", uts));
    els.regionDropdown.addEventListener("change", (e) => {
      selectGroupRegion(e.target.value, false);
    });
  }

  function setupGroupMapControls() {
    document.querySelectorAll("[data-map-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-map-filter]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.groupMapFilter = btn.dataset.mapFilter;
        updateGroupMap();
      });
    });
  }

  function getHeatmapColor(count) {
    if (count <= 0) return null;
    const ratio = count / members.length;
    if (ratio >= 0.78) return PALETTE.gold;
    if (ratio >= 0.56) return PALETTE.orange;
    if (ratio >= 0.36) return PALETTE.coral;
    if (ratio >= 0.20) return PALETTE.magenta;
    if (ratio >= 0.09) return PALETTE.plum;
    return PALETTE.violet;
  }

  function updateGroupMap() {
    const filter = state.groupMapFilter;
    DATA.regions.forEach((reg) => {
      const count = (visitorsByRegion.get(reg.name) || []).length;
      const color = getHeatmapColor(count);
      const shape = els.groupSvg.querySelector(`[data-region="${CSS.escape(reg.name)}"]`);
      const marker = els.groupSvg.querySelector(`[data-marker="${CSS.escape(reg.name)}"]`);
      const label = els.groupSvg.querySelector(`[data-label="${CSS.escape(reg.name)}"]`);
      const utChip = els.groupUtStrip.querySelector(`[data-ut-chip="${CSS.escape(reg.name)}"]`);

      const matchesFilter =
        filter === "all" ||
        (filter === "State" && reg.type === "State") ||
        (filter === "UT" && reg.type === "UT") ||
        (filter === "unvisited" && count === 0);

      if (shape) {
        shape.classList.toggle("is-dimmed", !matchesFilter);
        shape.classList.toggle("is-visited", Boolean(color));
        shape.classList.toggle("is-selected", reg.name === state.selectedGroupRegion);
        if (color) {
          shape.style.setProperty("--visit-fill", color.fill);
          shape.style.setProperty("--visit-glow", color.glow);
        } else {
          shape.style.removeProperty("--visit-fill");
          shape.style.removeProperty("--visit-glow");
        }
      }

      if (marker) {
        marker.classList.toggle("is-visited", Boolean(color));
        marker.style.opacity = matchesFilter ? "1" : "0.22";
        if (color) {
          marker.style.setProperty("--visit-fill", color.fill);
          marker.style.setProperty("--visit-glow", color.glow);
        }
      }

      if (label) {
        const isCircle = CIRCLE_UTS.has(reg.name);
        label.classList.toggle("is-visited", Boolean(color) && !isCircle && color.darkText);
        label.classList.toggle("is-light-on-dark", isCircle || (Boolean(color) && !color.darkText));
        label.style.opacity = matchesFilter ? "1" : "0.2";
      }

      if (utChip) {
        utChip.classList.toggle("is-visited", Boolean(color));
        utChip.classList.toggle("is-selected", reg.name === state.selectedGroupRegion);
        if (color) {
          utChip.style.setProperty("--visit-fill", color.fill);
          utChip.style.setProperty("--visit-glow", color.glow);
          utChip.style.color = color.darkText ? "#0B0A0E" : "#FFFFFF";
        }
      }
    });
  }

  function selectGroupRegion(regionName, scrollIntoView) {
    const reg = DATA.regions.find((r) => r.name === regionName);
    if (!reg) return;
    state.selectedGroupRegion = regionName;
    els.regionDropdown.value = regionName;
    updateGroupMap();

    const visitors = (visitorsByRegion.get(regionName) || []).slice().sort((a, b) => a.name.localeCompare(b.name));
    const pct = Math.round((visitors.length / members.length) * 100);

    els.inspectorBadge.textContent = reg.type;
    els.inspectorName.textContent = reg.name;
    els.inspectorCount.textContent = `${visitors.length}/${members.length}`;
    els.inspectorPct.textContent = `${pct}% of group`;

    els.inspectorVisitors.innerHTML = "";
    if (visitors.length === 0) {
      els.inspectorVisitors.innerHTML = `<span style="color: var(--ink-muted); font-size: 0.9rem;">No one in the group has visited ${escapeHtml(reg.name)} yet!</span>`;
    } else {
      const frag = document.createDocumentFragment();
      visitors.forEach((m) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "visitor-pill";
        pill.textContent = m.name;
        pill.addEventListener("click", () => openPersonModal(m.id, pill));
        frag.appendChild(pill);
      });
      els.inspectorVisitors.appendChild(frag);
    }

    if (scrollIntoView) {
      document.getElementById("group-map").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // =========================================================================
  // Flourish-Style Interactive Category Analytics (#insights)
  // =========================================================================
  function setupFlourishControls() {
    if (els.flourishDimSelect) {
      els.flourishDimSelect.value = state.flourishDim;
      els.flourishDimSelect.addEventListener("change", (e) => {
        state.flourishDim = e.target.value;
        state.selectedCategoryKey = null;
        renderFlourishChart();
      });
    }

    if (els.flourishMetricSelect) {
      els.flourishMetricSelect.value = state.flourishMetric;
      els.flourishMetricSelect.addEventListener("change", (e) => {
        state.flourishMetric = e.target.value;
        renderFlourishChart();
      });
    }
  }

  function getCategoryGroups(dim) {
    const order = {
      circle: ["Office", "Outside Office"],
      occupation: ["Government", "Non-Government"],
      gender: ["Female", "Male"],
      age: ["20-25", "25-30", "30-35", "35-40"]
    }[dim];

    return order.map((key) => {
      const groupMembers = members.filter((m) => m[dim] === key);
      const uniqueStates = new Set();
      const uniqueUTs = new Set();
      const uniqueCountries = new Set();
      groupMembers.forEach((m) => {
        m.states.forEach((s) => uniqueStates.add(s));
        m.uts.forEach((u) => uniqueUTs.add(u));
        m.countries.forEach((c) => uniqueCountries.add(c));
      });

      const avg = (fn) => groupMembers.length ? groupMembers.reduce((acc, m) => acc + fn(m), 0) / groupMembers.length : 0;
      return {
        key,
        members: groupMembers,
        count: groupMembers.length,
        avgStates: avg((m) => m.stateCount),
        avgUts: avg((m) => m.utCount),
        avgCountries: avg((m) => m.countryCount),
        avgTotal: avg((m) => m.totalVisited),
        uniqueIndiaCount: uniqueStates.size + uniqueUTs.size,
        uniqueStatesCount: uniqueStates.size,
        uniqueUTsCount: uniqueUTs.size,
        uniqueCountriesCount: uniqueCountries.size,
        uniqueStates
      };
    });
  }

  const CATEGORY_DOT_COLORS = ["#111214", "#6B9200", "#5A4CA6", "#C84B7A"];

  function renderFlourishChart() {
    const groups = getCategoryGroups(state.flourishDim);
    const metric = state.flourishMetric;

    const maxCountries = Math.max(11, ...members.map((m) => m.countryCount));
    const maxTotal = Math.max(33, ...members.map((m) => m.totalVisited));

    const metricCfg = {
      states: { getVal: (g) => g.avgStates, getDot: (m) => m.stateCount, max: 28, unit: "states", fmt: (v) => `avg ${v.toFixed(1)}` },
      uts: { getVal: (g) => g.avgUts, getDot: (m) => m.utCount, max: 8, unit: "UTs", fmt: (v) => `avg ${v.toFixed(1)}` },
      countries: { getVal: (g) => g.avgCountries, getDot: (m) => m.countryCount, max: maxCountries, unit: "countries", fmt: (v) => `avg ${v.toFixed(1)}` },
      total: { getVal: (g) => g.avgTotal, getDot: (m) => m.totalVisited, max: maxTotal, unit: "places", fmt: (v) => `avg ${v.toFixed(1)}` },
      coverage: { getVal: (g) => g.uniqueIndiaCount, getDot: (m) => m.totalIndia, max: 36, unit: "India regions", fmt: (v) => `${v} / 36` }
    }[metric];

    if (!state.selectedCategoryKey || !groups.some((g) => g.key === state.selectedCategoryKey)) {
      state.selectedCategoryKey = groups[0].key;
    }

    els.flourishChart.innerHTML = "";
    const frag = document.createDocumentFragment();

    groups.forEach((g, groupIdx) => {
      const val = metricCfg.getVal(g);
      const dotColor = CATEGORY_DOT_COLORS[groupIdx % CATEGORY_DOT_COLORS.length];
      const avgPct = Math.min(100, Math.max(0, (val / metricCfg.max) * 100));

      // Group members by integer score so dots stack cleanly without overlapping
      const buckets = new Map();
      g.members.forEach((m) => {
        const dv = metricCfg.getDot(m);
        if (!buckets.has(dv)) buckets.set(dv, []);
        buckets.get(dv).push(m);
      });

      const maxStack = Math.max(1, ...[...buckets.values()].map((arr) => arr.length));
      const canvasHeight = Math.max(46, maxStack * 14 + 10);

      const dotVals = g.members.map(metricCfg.getDot);
      const minV = dotVals.length ? Math.min(...dotVals) : 0;
      const maxV = dotVals.length ? Math.max(...dotVals) : 0;

      const row = document.createElement("div");
      row.className = `flourish-row${g.key === state.selectedCategoryKey ? " is-selected" : ""}`;

      row.innerHTML = `
        <div class="flourish-row-head">
          <div>
            <span class="flourish-cat-name">${escapeHtml(g.key)}</span>
            <span class="flourish-cat-count">${g.count} friends</span>
          </div>
          <span class="flourish-val-badge">${metricCfg.fmt(val)}</span>
        </div>
        <div class="dot-plot-box">
          <div class="dot-plot-canvas" style="height:${canvasHeight}px;"></div>
          <div class="dot-axis-row">
            <span class="dot-avg-tick" style="left:${avgPct.toFixed(1)}%;" title="Group average: ${val.toFixed(1)}"></span>
            <span>0</span>
            <span>${Math.round(metricCfg.max / 2)}</span>
            <span>${metricCfg.max}</span>
          </div>
          ${metric === "coverage" ? `<span class="coverage-bar-wrap" aria-hidden="true"><span class="coverage-bar-fill" style="width:${((g.uniqueIndiaCount / 36) * 100).toFixed(1)}%"></span></span>` : ""}
        </div>
        <div class="flourish-row-foot">
          <span>Range: <strong>${minV}&ndash;${maxV}</strong> ${metricCfg.unit}</span>
          <span>Footprint: <strong>${g.uniqueStatesCount}/28 states</strong> &middot; <strong>${g.uniqueUTsCount}/8 UTs</strong></span>
        </div>
      `;

      const canvas = row.querySelector(".dot-plot-canvas");
      [...buckets.entries()]
        .sort((a, b) => a[0] - b[0])
        .forEach(([score, bucketMembers]) => {
          const col = document.createElement("div");
          col.className = "dot-col";
          const pctX = Math.min(98, Math.max(2, (score / metricCfg.max) * 100));
          col.style.left = `${pctX.toFixed(2)}%`;

          bucketMembers
            .slice()
            .sort((a, b) => a.name.localeCompare(b.name))
            .forEach((m) => {
              const dotBtn = document.createElement("button");
              dotBtn.type = "button";
              dotBtn.className = "person-dot-btn";
              dotBtn.style.setProperty("--dot-color", dotColor);
              const unitLabel = score === 1 ? metricCfg.unit.replace(/s$/, "") : metricCfg.unit;
              dotBtn.setAttribute("aria-label", `${m.name}: ${score} ${unitLabel}. Tap to open map.`);

              dotBtn.addEventListener("mouseenter", (e) => {
                els.tooltip.innerHTML = `<strong>${escapeHtml(m.name)}</strong><br><span style="color:#FBE067;">${score} ${escapeHtml(unitLabel)} &middot; Click for map</span>`;
                els.tooltip.hidden = false;
                moveMapTooltip(e);
              });
              dotBtn.addEventListener("mousemove", moveMapTooltip);
              dotBtn.addEventListener("mouseleave", hideMapTooltip);
              dotBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                hideMapTooltip();
                openPersonModal(m.id, dotBtn);
              });

              col.appendChild(dotBtn);
            });

          canvas.appendChild(col);
        });

      row.addEventListener("click", () => {
        state.selectedCategoryKey = g.key;
        renderFlourishChart();
      });

      frag.appendChild(row);
    });

    els.flourishChart.appendChild(frag);
    renderCategoryInsight(groups.find((g) => g.key === state.selectedCategoryKey));
  }

  function renderCategoryInsight(group) {
    if (!group || !els.categoryInsight) return;
    // Compute top 5 most visited states inside this category
    const counts = new Map();
    group.members.forEach((m) => {
      m.states.forEach((s) => counts.set(s, (counts.get(s) || 0) + 1));
    });
    const topStates = [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6);

    const missingStates = DATA.regions
      .filter((r) => r.type === "State" && !group.uniqueStates.has(r.name))
      .map((r) => r.name);

    els.categoryInsight.innerHTML = `
      <h4>${escapeHtml(group.key)} Snapshot (${group.count} friends)</h4>
      <div style="font-size: 0.85rem; color: rgba(255,255,255,0.82);">
        Averages <strong>${group.avgStates.toFixed(1)} states</strong>, <strong>${group.avgUts.toFixed(1)} UTs</strong>, and <strong>${group.avgCountries.toFixed(1)} countries</strong> per person &middot; covers <strong>${group.uniqueCountriesCount}</strong> distinct countries overall.
      </div>
      <div class="insight-pills">
        ${topStates.map(([nm, c]) => `<span class="insight-pill">${escapeHtml(nm)}: ${c}/${group.count}</span>`).join("")}
      </div>
      <div style="font-size: 0.78rem; color: rgba(255,255,255,0.62);">
        ${missingStates.length ? `Unvisited states in this category (${missingStates.length}): ${escapeHtml(missingStates.join(", "))}` : "All 28 Indian states covered by this category!"}
      </div>
    `;
  }

  // =========================================================================
  // Most Visited Places Bar Race (#places-race)
  // =========================================================================
  function setupPlacesControls() {
    document.querySelectorAll("[data-places-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-places-tab]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.placesTab = btn.dataset.placesTab;
        renderPlacesList();
      });
    });
  }

  function renderPlacesList() {
    let rows = [];
    if (state.placesTab === "states") {
      rows = DATA.regions
        .filter((r) => r.type === "State")
        .map((r) => ({ name: r.name, count: (visitorsByRegion.get(r.name) || []).length, kind: "region" }));
    } else if (state.placesTab === "uts") {
      rows = DATA.regions
        .filter((r) => r.type === "UT")
        .map((r) => ({ name: r.name, count: (visitorsByRegion.get(r.name) || []).length, kind: "region" }));
    } else {
      rows = [...visitorsByCountry.entries()].map(([name, list]) => ({
        name,
        count: list.length,
        flag: COUNTRY_FLAGS[name] || "🌍",
        kind: "country",
        visitors: list
      }));
    }

    rows.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    els.placesList.innerHTML = "";
    const frag = document.createDocumentFragment();

    rows.forEach((row, idx) => {
      const pct = ((row.count / members.length) * 100).toFixed(1);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "place-row-btn";
      const labelPrefix = row.flag ? `${row.flag} ` : "";
      btn.innerHTML = `
        <span class="place-rank">#${idx + 1}</span>
        <span class="place-bar-col">
          <span class="place-name">${labelPrefix}${escapeHtml(row.name)}</span>
          <span class="place-mini-track">
            <span class="place-mini-fill" style="width:${pct}%"></span>
          </span>
        </span>
        <span class="place-count-chip">${row.count}/${members.length}</span>
      `;

      btn.addEventListener("click", () => {
        if (row.kind === "region") {
          selectGroupRegion(row.name, true);
        } else {
          showCountryVisitorsInInspector(row.name, row.visitors);
        }
      });
      frag.appendChild(btn);
    });

    els.placesList.appendChild(frag);
  }

  function showCountryVisitorsInInspector(countryName, visitors) {
    const flag = COUNTRY_FLAGS[countryName] || "🌍";
    const sorted = visitors.slice().sort((a, b) => a.name.localeCompare(b.name));
    const pct = Math.round((sorted.length / members.length) * 100);

    els.inspectorBadge.textContent = `Country ${flag}`;
    els.inspectorName.textContent = countryName;
    els.inspectorCount.textContent = `${sorted.length}/${members.length}`;
    els.inspectorPct.textContent = `${pct}% of group`;

    els.inspectorVisitors.innerHTML = "";
    const frag = document.createDocumentFragment();
    sorted.forEach((m) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "visitor-pill";
      pill.textContent = m.name;
      pill.addEventListener("click", () => openPersonModal(m.id, pill));
      frag.appendChild(pill);
    });
    els.inspectorVisitors.appendChild(frag);
    document.getElementById("group-map").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // =========================================================================
  // Pop-Up Modal (Desktop & Mobile Animated Person Map + Full Profile)
  // =========================================================================
  function setupModalEvents() {
    els.modalClose.addEventListener("click", closePersonModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closePersonModal();
    });

    els.modalReplay.addEventListener("click", () => {
      if (state.modalMemberId) animateModalMap(members.find((m) => m.id === state.modalMemberId));
    });

    els.modalPrev.addEventListener("click", () => navigateModal(-1));
    els.modalNext.addEventListener("click", () => navigateModal(1));

    els.modalUnvisitedToggle.addEventListener("click", () => {
      const expanded = els.modalUnvisitedToggle.getAttribute("aria-expanded") === "true";
      els.modalUnvisitedToggle.setAttribute("aria-expanded", String(!expanded));
      els.modalUnvisitedList.hidden = expanded;
      els.modalUnvisitedCaret.textContent = expanded ? "+" : "−";
    });

    document.addEventListener("keydown", (e) => {
      if (els.modal.hidden) return;
      if (e.key === "Escape") closePersonModal();
      else if (e.key === "ArrowLeft") navigateModal(-1);
      else if (e.key === "ArrowRight") navigateModal(1);
    });
  }

  function navigateModal(dir) {
    if (!state.modalMemberId) return;
    const pool = state.filteredMembers.length ? state.filteredMembers : sortedByTotal;
    const idx = pool.findIndex((m) => m.id === state.modalMemberId);
    const nextIdx = (idx + dir + pool.length) % pool.length;
    openPersonModal(pool[nextIdx].id, null);
  }

  function clearModalTimers() {
    state.modalTimers.forEach((id) => clearTimeout(id));
    state.modalTimers = [];
  }

  function openPersonModal(memberId, triggerEl) {
    const member = members.find((m) => m.id === memberId);
    if (!member) return;

    if (triggerEl) state.lastFocusEl = triggerEl;
    state.modalMemberId = member.id;

    // Header summary matching reference video style
    const ageLabel = member.ageNote ? `${member.ageNote} (${member.age})` : member.age;
    const utWord = member.utCount === 1 ? "UT" : "UTs";
    const countryWord = member.countryCount === 1 ? "country" : "countries";

    els.modalName.textContent = member.name;
    els.modalSummary.textContent = `${member.gender}. ${member.occupation}, age ${ageLabel}. ${member.circle}. ${member.stateCount} states, ${member.utCount} ${utWord}, ${member.countryCount} ${countryWord}, ${member.totalVisited} in total.`;

    // Visited States pills
    els.modalStatesHeading.textContent = `States (${member.stateCount})`;
    renderDarkTagList(els.modalStatesList, member.states, "No states recorded yet");

    // Visited UTs pills
    els.modalUtsHeading.textContent = `Union Territories (${member.utCount})`;
    renderDarkTagList(els.modalUtsList, member.uts, "No Union Territories recorded yet");

    // Visited Countries pills
    els.modalCountriesHeading.textContent = `Countries (${member.countryCount})`;
    els.modalCountriesList.innerHTML = "";
    member.countries
      .slice()
      .sort((a, b) => (a === "India" ? -1 : b === "India" ? 1 : a.localeCompare(b)))
      .forEach((c) => {
        const span = document.createElement("span");
        span.className = "dark-tag-pill";
        span.style.cursor = "default";
        span.innerHTML = `<span>${COUNTRY_FLAGS[c] || "🌍"}</span><span>${escapeHtml(c)}</span>`;
        els.modalCountriesList.appendChild(span);
      });

    // Unvisited India regions (collapsed by default)
    const visitedSet = new Set([...member.states, ...member.uts]);
    const unvisited = DATA.regions.filter((r) => !visitedSet.has(r.name));
    els.modalUnvisitedCount.textContent = `${unvisited.length}`;
    els.modalUnvisitedList.innerHTML = "";
    els.modalUnvisitedList.hidden = true;
    els.modalUnvisitedToggle.setAttribute("aria-expanded", "false");
    els.modalUnvisitedCaret.textContent = "+";
    unvisited.forEach((r) => {
      const span = document.createElement("span");
      span.className = "dark-tag-pill is-unvisited";
      span.textContent = `${r.name} (${r.type})`;
      els.modalUnvisitedList.appendChild(span);
    });

    // Show modal smoothly
    els.modal.hidden = false;
    if (els.modalBody) els.modalBody.scrollTop = 0;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      els.modal.classList.add("is-open");
      els.modalClose.focus();
    });

    animateModalMap(member);
  }

  function renderDarkTagList(container, items, emptyText) {
    container.innerHTML = "";
    if (!items.length) {
      container.innerHTML = `<span style="color: rgba(255,255,255,0.58); font-size: 0.85rem;">${escapeHtml(emptyText)}</span>`;
      return;
    }
    const sorted = items.slice().sort((a, b) => a.localeCompare(b));
    const frag = document.createDocumentFragment();
    sorted.forEach((name) => {
      const pal = PALETTE[REGION_PALETTE_KEY[name] || "coral"];
      const tag = document.createElement("button");
      tag.type = "button";
      tag.className = "dark-tag-pill";
      tag.innerHTML = `<span class="region-swatch" style="background:${pal.fill};"></span><span>${escapeHtml(name)}</span>`;
      tag.addEventListener("mouseenter", () => highlightModalRegion(name, true));
      tag.addEventListener("mouseleave", () => highlightModalRegion(name, false));
      tag.addEventListener("click", () => highlightModalRegion(name, true));
      frag.appendChild(tag);
    });
    container.appendChild(frag);
  }

  function highlightModalRegion(regionName, on) {
    const shape = els.modalSvg.querySelector(`[data-region="${CSS.escape(regionName)}"]`);
    const marker = els.modalSvg.querySelector(`[data-marker="${CSS.escape(regionName)}"]`);
    if (shape) shape.classList.toggle("is-selected", on);
    if (marker) marker.setAttribute("r", on ? "9.5" : "6.8");
  }

  function animateModalMap(member) {
    if (!member) return;
    clearModalTimers();

    // 1. Reset every region to unvisited dark base
    DATA.regions.forEach((reg) => {
      const shape = els.modalSvg.querySelector(`[data-region="${CSS.escape(reg.name)}"]`);
      const marker = els.modalSvg.querySelector(`[data-marker="${CSS.escape(reg.name)}"]`);

      if (shape) {
        shape.classList.remove("is-visited", "is-flashing", "is-selected");
        shape.style.removeProperty("--visit-fill");
        shape.style.removeProperty("--visit-glow");
      }
      if (marker) {
        marker.classList.remove("is-visited", "is-flashing");
        marker.style.removeProperty("--visit-fill");
        marker.style.removeProperty("--visit-glow");
      }
    });

    // 2. North-to-south wave sequence: crisp bright white flash -> vibrant textured/solid fill
    const visitedNames = [...member.states, ...member.uts];
    const visitedRegions = MAP_DATA.regions
      .filter((r) => visitedNames.includes(r.name))
      .sort((a, b) => a.cy - b.cy || a.cx - b.cx);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepMs = prefersReduced ? 0 : Math.max(38, Math.min(75, Math.round(1250 / Math.max(1, visitedRegions.length))));
    const flashDurationMs = prefersReduced ? 0 : 140;

    visitedRegions.forEach((reg, idx) => {
      const palKey = REGION_PALETTE_KEY[reg.name] || "coral";
      const pal = PALETTE[palKey];
      const tex = REGION_TEXTURE[reg.name];
      const shapeFill = tex ? `url(#pat-${tex}-${palKey})` : pal.fill;

      const applyFinalFill = () => {
        const shape = els.modalSvg.querySelector(`[data-region="${CSS.escape(reg.name)}"]`);
        const marker = els.modalSvg.querySelector(`[data-marker="${CSS.escape(reg.name)}"]`);

        if (shape) {
          shape.classList.remove("is-flashing");
          shape.style.setProperty("--visit-fill", shapeFill);
          shape.style.setProperty("--visit-glow", pal.glow);
          shape.classList.add("is-visited");
        }
        if (marker) {
          marker.classList.remove("is-flashing");
          marker.style.setProperty("--visit-fill", pal.fill);
          marker.style.setProperty("--visit-glow", pal.glow);
          marker.classList.add("is-visited");
        }
      };

      if (prefersReduced) {
        applyFinalFill();
        return;
      }

      const startTimer = setTimeout(() => {
        const shape = els.modalSvg.querySelector(`[data-region="${CSS.escape(reg.name)}"]`);
        const marker = els.modalSvg.querySelector(`[data-marker="${CSS.escape(reg.name)}"]`);
        if (shape) shape.classList.add("is-flashing");
        if (marker) marker.classList.add("is-flashing");

        const settleTimer = setTimeout(applyFinalFill, flashDurationMs);
        state.modalTimers.push(settleTimer);
      }, 90 + idx * stepMs);

      state.modalTimers.push(startTimer);
    });
  }

  function closePersonModal() {
    clearModalTimers();
    els.modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      els.modal.hidden = true;
      state.modalMemberId = null;
      if (state.lastFocusEl && typeof state.lastFocusEl.focus === "function") {
        state.lastFocusEl.focus();
      }
    }, 220);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
