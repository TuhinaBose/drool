(() => {
  "use strict";

  const STORAGE_KEY = "drool_saved_creations_v1";

  const DISHES = [
    {
      id: "nashville-sando",
      name: "Honey-Butter Crunch Sando",
      vibes: ["crispy", "spicy"],
      vibeLabel: "Crispy · Sweet-Heat",
      shape: "sando",
      basePrice: 13.5,
      baseMinutes: 14,
      desc: "Shatter-crisp buttermilk thigh on pillowy toasted brioche with bread-and-butter pickles.",
      baseStats: { heat: 42, crunch: 78, umami: 55, richness: 68 },
      defaultSauce: "hot-honey",
      ingredients: ["Buttermilk crispy chicken", "Toasted brioche bun", "Thick-cut pickles", "Shredded slaw"],
    },
    {
      id: "truffle-ramen",
      name: "Smoked Truffle Miso Ramen",
      vibes: ["umami"],
      vibeLabel: "Deep Umami · Silky",
      shape: "ramen",
      basePrice: 15.0,
      baseMinutes: 12,
      desc: "Springy alkaline noodles bathed in 12-hour tare broth with blistered corn and jammy yolk.",
      baseStats: { heat: 22, crunch: 28, umami: 86, richness: 76 },
      defaultSauce: "black-garlic",
      ingredients: ["Springy ramen noodles", "Roasted miso broth", "Jammy soy egg", "Charred sweet corn"],
    },
    {
      id: "burrata-flatbread",
      name: "Blistered Burrata Flatbread",
      vibes: ["cheesy", "crispy"],
      vibeLabel: "Melty · Wood-Fired",
      shape: "flatbread",
      basePrice: 14.0,
      baseMinutes: 11,
      desc: "Bubbly sourdough crust pulled straight from the stone with torn burrata and charred tomatoes.",
      baseStats: { heat: 18, crunch: 56, umami: 64, richness: 82 },
      defaultSauce: "hot-honey",
      ingredients: ["48h sourdough crust", "Fresh burrata ball", "Blistered cherry tomatoes", "Cracked sea salt"],
    },
    {
      id: "birria-tacos",
      name: "Crispy Birria Smash Tacos",
      vibes: ["spicy", "cheesy", "umami"],
      vibeLabel: "Savory · Dip & Crunch",
      shape: "tacos",
      basePrice: 14.5,
      baseMinutes: 13,
      desc: "Consomé-dipped griddled corn shells packed with slow-braised beef and bubbling Oaxaca melt.",
      baseStats: { heat: 54, crunch: 62, umami: 78, richness: 74 },
      defaultSauce: "gochujang",
      ingredients: ["Consomé-seared tortillas", "Braised shredded beef", "Oaxaca melting cheese", "White onion & lime"],
    },
    {
      id: "gochujang-tots",
      name: "Loaded Gochujang Crunch Tots",
      vibes: ["crispy", "spicy", "cheesy"],
      vibeLabel: "Extra Crunch · Late-Night",
      shape: "tots",
      basePrice: 11.5,
      baseMinutes: 10,
      desc: "Golden double-fried potato barrels tumbled in scallion oil with crispy bites and melted cheese.",
      baseStats: { heat: 48, crunch: 84, umami: 62, richness: 70 },
      defaultSauce: "gochujang",
      ingredients: ["Double-fried potato tots", "Scallion aromatics", "Aged cheddar drizzle", "Toasted sesame"],
    },
    {
      id: "yuzu-poke",
      name: "Seared Salmon Crispy Rice",
      vibes: ["crispy", "umami"],
      vibeLabel: "Fresh · Torch-Kissed",
      shape: "rice",
      basePrice: 16.0,
      baseMinutes: 9,
      desc: "Crackling pan-seared sushi rice blocks crowned with torched salmon, avocado silk, and citrus zest.",
      baseStats: { heat: 26, crunch: 72, umami: 80, richness: 58 },
      defaultSauce: "yuzu-kosho",
      ingredients: ["Pan-seared rice cakes", "Torch-seared salmon", "Creamy avocado", "Crisp cucumber ribbons"],
    },
  ];

  const PORTIONS = [
    { id: "regular", name: "Solo Bite", note: "Standard", priceDelta: 0, timeDelta: 0, richnessDelta: 0 },
    { id: "double", name: "Double Stack", note: "+$3.50", priceDelta: 3.5, timeDelta: 2, richnessDelta: 12 },
    { id: "shareable", name: "Feast Tray", note: "+$7.00", priceDelta: 7.0, timeDelta: 4, richnessDelta: 18 },
  ];

  const SAUCES = [
    {
      id: "hot-honey",
      name: "Wild Hot Honey",
      note: "Floral sweet & chili sting",
      color: "#F4A226",
      stats: { heat: 14, crunch: 0, umami: 4, richness: 10 },
    },
    {
      id: "gochujang",
      name: "Gochujang Aioli",
      note: "Velvety roasted chili tang",
      color: "#E84A27",
      stats: { heat: 18, crunch: 0, umami: 12, richness: 12 },
    },
    {
      id: "black-garlic",
      name: "Black Garlic Tare",
      note: "Deep caramelized umami",
      color: "#3A251E",
      stats: { heat: 4, crunch: 0, umami: 20, richness: 8 },
    },
    {
      id: "yuzu-kosho",
      name: "Yuzu Herb Butter",
      note: "Bright citrus pepper glaze",
      color: "#439A63",
      stats: { heat: 10, crunch: 0, umami: 10, richness: 6 },
    },
  ];

  const HEAT_LEVELS = [
    { level: 1, label: "Mild Glow", short: "1 · Mild", delta: -12 },
    { level: 2, label: "Warm Buzz", short: "2 · Warm", delta: 0 },
    { level: 3, label: "Medium Kick", short: "3 · Kick", delta: 12 },
    { level: 4, label: "Fire Drip", short: "4 · Fire", delta: 24 },
    { level: 5, label: "Melt Your Face", short: "5 · Inferno", delta: 36 },
  ];

  const TOPPINGS = [
    {
      id: "chili-crisp",
      name: "Sichuan Chili Crisp",
      price: 1.25,
      stats: { heat: 14, crunch: 16, umami: 10, richness: 6 },
    },
    {
      id: "crispy-shallots",
      name: "Crispy Shallots",
      price: 1.0,
      stats: { heat: 0, crunch: 18, umami: 8, richness: 4 },
    },
    {
      id: "aged-cheddar",
      name: "Torched Cheddar Melt",
      price: 1.75,
      stats: { heat: 0, crunch: 2, umami: 10, richness: 18 },
    },
    {
      id: "jammy-egg",
      name: "6-Min Jammy Egg",
      price: 2.0,
      stats: { heat: 0, crunch: 0, umami: 12, richness: 16 },
    },
    {
      id: "pickled-jalapeno",
      name: "Pickled Jalapeños",
      price: 0.9,
      stats: { heat: 12, crunch: 8, umami: 2, richness: -4 },
    },
    {
      id: "furikake",
      name: "Toasted Sesame Furikake",
      price: 0.85,
      stats: { heat: 0, crunch: 12, umami: 14, richness: 2 },
    },
  ];

  const state = {
    currentStep: 1,
    highestStep: 1,
    vibeFilter: "all",
    selectedDishId: null,
    portionId: "regular",
    sauceId: "hot-honey",
    heatLevel: 3,
    toppingIds: ["crispy-shallots"],
    customName: "",
    devourMode: "order",
    trackerStage: 0,
    trackerIntervalId: null,
    cookTimers: {},
    savedCreations: [],
  };

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, Math.round(val)));
  }

  function formatMoney(amount) {
    return `$${amount.toFixed(2)}`;
  }

  function getSelectedDish() {
    return DISHES.find((d) => d.id === state.selectedDishId) || null;
  }

  function getSelectedPortion() {
    return PORTIONS.find((p) => p.id === state.portionId) || PORTIONS[0];
  }

  function getSelectedSauce() {
    return SAUCES.find((s) => s.id === state.sauceId) || SAUCES[0];
  }

  function getSelectedToppings() {
    return TOPPINGS.filter((t) => state.toppingIds.includes(t.id));
  }

  function computeMetrics() {
    const dish = getSelectedDish();
    if (!dish) {
      return {
        heat: 0,
        crunch: 0,
        umami: 0,
        richness: 0,
        droolScore: 0,
        price: 0,
        minutes: 0,
      };
    }

    const portion = getSelectedPortion();
    const sauce = getSelectedSauce();
    const heatObj = HEAT_LEVELS.find((h) => h.level === state.heatLevel) || HEAT_LEVELS[2];
    const toppings = getSelectedToppings();

    let heat = dish.baseStats.heat + sauce.stats.heat + heatObj.delta;
    let crunch = dish.baseStats.crunch + sauce.stats.crunch;
    let umami = dish.baseStats.umami + sauce.stats.umami;
    let richness = dish.baseStats.richness + sauce.stats.richness + portion.richnessDelta;

    let toppingsPrice = 0;
    for (const t of toppings) {
      heat += t.stats.heat;
      crunch += t.stats.crunch;
      umami += t.stats.umami;
      richness += t.stats.richness;
      toppingsPrice += t.price;
    }

    heat = clamp(heat, 10, 100);
    crunch = clamp(crunch, 15, 100);
    umami = clamp(umami, 20, 100);
    richness = clamp(richness, 20, 100);

    const droolScore = clamp(
      70 + (crunch + umami + richness) * 0.08 + toppings.length * 2.2 + (portion.id !== "regular" ? 2 : 0),
      74,
      99
    );

    const price = dish.basePrice + portion.priceDelta + toppingsPrice;
    const minutes = dish.baseMinutes + portion.timeDelta + (toppings.length >= 3 ? 1 : 0);

    return { heat, crunch, umami, richness, droolScore, price, minutes };
  }

  function getDisplayTitle() {
    const dish = getSelectedDish();
    if (!dish) return "";
    const trimmed = state.customName.trim();
    return trimmed ? trimmed : dish.name;
  }

  // Custom Layered SVG Illustrator for each dish + live customizations
  function renderDishSvg(dish, config = {}, width = 230, height = 180) {
    const sauce = SAUCES.find((s) => s.id === (config.sauceId || dish.defaultSauce)) || SAUCES[0];
    const toppings = config.toppingIds || [];
    const heatLevel = config.heatLevel || 2;
    const portionId = config.portionId || "regular";
    const scale = portionId === "shareable" ? 1.08 : portionId === "double" ? 1.03 : 0.96;

    let baseSvg = "";
    if (dish.shape === "sando") {
      baseSvg = `
        <ellipse cx="120" cy="144" rx="74" ry="15" fill="#DFC3A6" opacity="0.65"/>
        <path d="M58 118 Q120 132 182 118 L178 135 Q120 148 62 135 Z" fill="#D98B3A"/>
        <rect x="50" y="96" width="140" height="24" rx="10" fill="#B95220"/>
        <path d="M52 103 Q74 91 96 104 Q118 92 140 104 Q164 93 188 103" fill="none" stroke="${sauce.color}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="84" cy="95" r="7" fill="#599B42"/>
        <circle cx="154" cy="95" r="7" fill="#599B42"/>
        <path d="M58 92 Q62 46 120 46 Q178 46 182 92 Z" fill="#EE9E44"/>
        <ellipse cx="98" cy="63" rx="3" ry="1.8" fill="#FFF3DF"/>
        <ellipse cx="122" cy="57" rx="3" ry="1.8" fill="#FFF3DF"/>
        <ellipse cx="144" cy="65" rx="3" ry="1.8" fill="#FFF3DF"/>
      `;
    } else if (dish.shape === "ramen") {
      baseSvg = `
        <ellipse cx="120" cy="146" rx="70" ry="14" fill="#DFC3A6" opacity="0.65"/>
        <path d="M48 88 C48 136 82 148 120 148 C158 148 192 136 192 88 Z" fill="#1F140E"/>
        <ellipse cx="120" cy="88" rx="72" ry="22" fill="#E89A3C"/>
        <path d="M72 86 Q95 72 118 86 Q142 98 168 84" fill="none" stroke="#FFF1C7" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M78 96 Q104 82 130 96 Q152 106 164 92" fill="none" stroke="#FFE39E" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="148" cy="80" rx="16" ry="11" fill="#FFFDF7"/>
        <circle cx="148" cy="80" r="6" fill="#F4A226"/>
        <path d="M76 78 Q120 96 164 78" fill="none" stroke="${sauce.color}" stroke-width="4.5" stroke-linecap="round" opacity="0.9"/>
      `;
    } else if (dish.shape === "flatbread") {
      baseSvg = `
        <ellipse cx="120" cy="142" rx="82" ry="18" fill="#DFC3A6" opacity="0.6"/>
        <ellipse cx="120" cy="102" rx="82" ry="40" fill="#E6A453" stroke="#9D5A20" stroke-width="4"/>
        <ellipse cx="120" cy="102" rx="68" ry="30" fill="#D84D2C"/>
        <circle cx="94" cy="94" r="13" fill="#FFFDF8"/>
        <circle cx="136" cy="108" r="14" fill="#FFFDF8"/>
        <circle cx="144" cy="87" r="9" fill="#FFFDF8"/>
        <circle cx="86" cy="112" r="5" fill="#2E7D4F"/>
        <circle cx="118" cy="88" r="5" fill="#2E7D4F"/>
        <path d="M68 102 Q102 82 128 104 Q152 122 172 98" fill="none" stroke="${sauce.color}" stroke-width="4.5" stroke-linecap="round"/>
      `;
    } else if (dish.shape === "tacos") {
      baseSvg = `
        <ellipse cx="120" cy="144" rx="80" ry="15" fill="#DFC3A6" opacity="0.62"/>
        <path d="M52 122 C52 72 114 72 114 122 Z" fill="#F1B74A" stroke="#C8821D" stroke-width="3"/>
        <path d="M126 122 C126 72 188 72 188 122 Z" fill="#F1B74A" stroke="#C8821D" stroke-width="3"/>
        <path d="M84 128 C84 74 156 74 156 128 Z" fill="#E5A235" stroke="#B77213" stroke-width="3"/>
        <circle cx="106" cy="90" r="8" fill="#7A3621"/>
        <circle cx="124" cy="88" r="9" fill="#7A3621"/>
        <circle cx="138" cy="92" r="7" fill="#469349"/>
        <path d="M90 95 Q120 112 150 94" fill="none" stroke="${sauce.color}" stroke-width="5" stroke-linecap="round"/>
      `;
    } else if (dish.shape === "tots") {
      baseSvg = `
        <ellipse cx="120" cy="144" rx="76" ry="15" fill="#DFC3A6" opacity="0.65"/>
        <path d="M52 104 L188 104 L172 138 L68 138 Z" fill="#FFFDF9" stroke="#E2C7AE" stroke-width="3"/>
        <rect x="68" y="84" width="24" height="16" rx="6" fill="#E89D38" transform="rotate(-10 80 92)"/>
        <rect x="94" y="76" width="26" height="16" rx="6" fill="#F3AE47" transform="rotate(6 107 84)"/>
        <rect x="124" y="80" width="25" height="16" rx="6" fill="#DE8F2A" transform="rotate(-6 136 88)"/>
        <rect x="148" y="88" width="23" height="16" rx="6" fill="#F3AE47" transform="rotate(11 159 96)"/>
        <rect x="82" y="94" width="25" height="16" rx="6" fill="#D98624"/>
        <rect x="114" y="92" width="26" height="16" rx="6" fill="#EFA53B"/>
        <path d="M70 86 Q102 104 134 86 Q152 96 170 88" fill="none" stroke="${sauce.color}" stroke-width="5.5" stroke-linecap="round"/>
      `;
    } else {
      baseSvg = `
        <ellipse cx="120" cy="144" rx="78" ry="15" fill="#DFC3A6" opacity="0.65"/>
        <rect x="52" y="106" width="136" height="22" rx="10" fill="#2A201B"/>
        <rect x="64" y="88" width="46" height="24" rx="6" fill="#FFFDF7" stroke="#E8D8C3" stroke-width="2"/>
        <rect x="114" y="88" width="46" height="24" rx="6" fill="#FFFDF7" stroke="#E8D8C3" stroke-width="2"/>
        <path d="M68 88 C68 74 106 74 106 88 Z" fill="#F26B4F"/>
        <path d="M118 88 C118 74 156 74 156 88 Z" fill="#F26B4F"/>
        <circle cx="112" cy="80" r="8" fill="#6AA84F"/>
        <path d="M66 84 Q114 98 162 82" fill="none" stroke="${sauce.color}" stroke-width="4.5" stroke-linecap="round"/>
      `;
    }

    let toppingsSvg = "";
    if (toppings.includes("aged-cheddar")) {
      toppingsSvg += `<path d="M74 78 Q94 94 114 78 Q134 94 154 78" fill="none" stroke="#FFC83D" stroke-width="6" stroke-linecap="round" opacity="0.92"/>`;
    }
    if (toppings.includes("crispy-shallots")) {
      toppingsSvg += `
        <ellipse cx="88" cy="74" rx="5" ry="2" fill="#8C481E" transform="rotate(20 88 74)"/>
        <ellipse cx="116" cy="70" rx="5" ry="2" fill="#8C481E" transform="rotate(-18 116 70)"/>
        <ellipse cx="142" cy="74" rx="5" ry="2" fill="#8C481E" transform="rotate(14 142 74)"/>
      `;
    }
    if (toppings.includes("chili-crisp")) {
      toppingsSvg += `
        <circle cx="98" cy="78" r="2.6" fill="#B81D13"/>
        <circle cx="128" cy="74" r="2.6" fill="#B81D13"/>
        <circle cx="148" cy="82" r="2.4" fill="#B81D13"/>
      `;
    }
    if (toppings.includes("pickled-jalapeno")) {
      toppingsSvg += `
        <circle cx="102" cy="84" r="5" fill="none" stroke="#36803B" stroke-width="2.5"/>
        <circle cx="138" cy="82" r="5" fill="none" stroke="#36803B" stroke-width="2.5"/>
      `;
    }
    if (toppings.includes("furikake")) {
      toppingsSvg += `
        <circle cx="92" cy="72" r="1.6" fill="#1F140E"/>
        <circle cx="109" cy="68" r="1.6" fill="#FFFDF8"/>
        <circle cx="131" cy="69" r="1.6" fill="#1F140E"/>
        <circle cx="146" cy="74" r="1.6" fill="#FFFDF8"/>
      `;
    }
    if (toppings.includes("jammy-egg") && dish.shape !== "ramen") {
      toppingsSvg += `
        <ellipse cx="120" cy="66" rx="14" ry="9" fill="#FFFDF7" stroke="#EADBC8" stroke-width="1.5"/>
        <circle cx="120" cy="66" r="5.5" fill="#F4A226"/>
      `;
    }

    const steamSvg =
      heatLevel >= 2
        ? `
      <path class="steam-wisp" d="M88 40 Q82 28 90 18" fill="none" stroke="#D9BFA8" stroke-width="2.5" stroke-linecap="round"/>
      <path class="steam-wisp delay" d="M122 36 Q128 24 120 14" fill="none" stroke="#D9BFA8" stroke-width="2.5" stroke-linecap="round"/>
      <path class="steam-wisp" d="M152 42 Q146 30 154 20" fill="none" stroke="#D9BFA8" stroke-width="2.5" stroke-linecap="round"/>
    `
        : "";

    return `
      <svg viewBox="0 0 240 165" width="${width}" height="${height}" role="img" aria-label="${dish.name} illustration">
        ${steamSvg}
        <g transform="translate(120 96) scale(${scale}) translate(-120 -96)">
          ${baseSvg}
          ${toppingsSvg}
        </g>
      </svg>
    `;
  }

  // DOM References
  const el = {
    stepNavs: [1, 2, 3].map((n) => document.getElementById(`stepNav${n}`)),
    panels: [1, 2, 3].map((n) => document.getElementById(`panelStep${n}`)),
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    vibeChips: Array.from(document.querySelectorAll(".vibe-chip")),
    cravingGrid: document.getElementById("cravingGrid"),
    step1SelectionSummary: document.getElementById("step1SelectionSummary"),
    toStep2Btn: document.getElementById("toStep2Btn"),

    craftDishBadge: document.getElementById("craftDishBadge"),
    droolScoreValue: document.getElementById("droolScoreValue"),
    liveDishPreview: document.getElementById("liveDishPreview"),
    liveBiteCaption: document.getElementById("liveBiteCaption"),
    barHeat: document.getElementById("barHeat"),
    barCrunch: document.getElementById("barCrunch"),
    barUmami: document.getElementById("barUmami"),
    barRichness: document.getElementById("barRichness"),
    valHeat: document.getElementById("valHeat"),
    valCrunch: document.getElementById("valCrunch"),
    valUmami: document.getElementById("valUmami"),
    valRichness: document.getElementById("valRichness"),
    portionGroup: document.getElementById("portionGroup"),
    sauceGroup: document.getElementById("sauceGroup"),
    heatGroup: document.getElementById("heatGroup"),
    heatLabelText: document.getElementById("heatLabelText"),
    toppingsGroup: document.getElementById("toppingsGroup"),
    toppingsCounter: document.getElementById("toppingsCounter"),
    customNameInput: document.getElementById("customNameInput"),
    backToStep1Btn: document.getElementById("backToStep1Btn"),
    craftTotalPrice: document.getElementById("craftTotalPrice"),
    craftPrepTime: document.getElementById("craftPrepTime"),
    toStep3Btn: document.getElementById("toStep3Btn"),

    modeOrderTab: document.getElementById("modeOrderTab"),
    modeCookTab: document.getElementById("modeCookTab"),
    orderModeView: document.getElementById("orderModeView"),
    cookModeView: document.getElementById("cookModeView"),
    step3DishPreview: document.getElementById("step3DishPreview"),
    step3DroolBadge: document.getElementById("step3DroolBadge"),
    step3PortionBadge: document.getElementById("step3PortionBadge"),
    step3DishTitle: document.getElementById("step3DishTitle"),
    step3DishSummary: document.getElementById("step3DishSummary"),
    step3SpecsList: document.getElementById("step3SpecsList"),
    saveCreationBtn: document.getElementById("saveCreationBtn"),
    backToStep2Btn: document.getElementById("backToStep2Btn"),
    startFreshBtn: document.getElementById("startFreshBtn"),

    trackerStatusTitle: document.getElementById("trackerStatusTitle"),
    trackerEtaText: document.getElementById("trackerEtaText"),
    trackerProgressFill: document.getElementById("trackerProgressFill"),
    trackerStagesList: document.getElementById("trackerStagesList"),
    advanceStageBtn: document.getElementById("advanceStageBtn"),
    ringBellBtn: document.getElementById("ringBellBtn"),
    trackerFootnote: document.getElementById("trackerFootnote"),

    cookHeadline: document.getElementById("cookHeadline"),
    cookTimeBadge: document.getElementById("cookTimeBadge"),
    cookIngredientsList: document.getElementById("cookIngredientsList"),
    cookStepsList: document.getElementById("cookStepsList"),

    openSavedBtn: document.getElementById("openSavedBtn"),
    closeSavedBtn: document.getElementById("closeSavedBtn"),
    savedBackdrop: document.getElementById("savedBackdrop"),
    savedDrawer: document.getElementById("savedDrawer"),
    savedCountBadge: document.getElementById("savedCountBadge"),
    savedListContainer: document.getElementById("savedListContainer"),
    toastBanner: document.getElementById("toastBanner"),
  };

  let toastTimeout = null;
  function showToast(message) {
    el.toastBanner.textContent = message;
    el.toastBanner.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.toastBanner.hidden = true;
    }, 2800);
  }

  function loadSavedCreations() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.savedCreations = parsed;
        }
      }
    } catch {
      state.savedCreations = [];
    }
    updateSavedBadge();
  }

  function persistSavedCreations() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedCreations));
    } catch {
      // Ignore storage quota errors cleanly
    }
    updateSavedBadge();
  }

  function updateSavedBadge() {
    el.savedCountBadge.textContent = String(state.savedCreations.length);
  }

  function stopTrackerTimer() {
    if (state.trackerIntervalId) {
      clearInterval(state.trackerIntervalId);
      state.trackerIntervalId = null;
    }
  }

  function clearCookTimers() {
    Object.values(state.cookTimers).forEach((timerObj) => {
      if (timerObj.intervalId) clearInterval(timerObj.intervalId);
    });
    state.cookTimers = {};
  }

  function goToStep(stepNum) {
    if (stepNum > state.highestStep) {
      state.highestStep = stepNum;
    }
    state.currentStep = stepNum;

    el.panels.forEach((panel, idx) => {
      const isTarget = idx + 1 === stepNum;
      panel.hidden = !isTarget;
      panel.classList.toggle("is-visible", isTarget);
    });

    el.stepNavs.forEach((btn, idx) => {
      const n = idx + 1;
      btn.disabled = n > state.highestStep;
      btn.classList.toggle("is-active", n === stepNum);
      btn.classList.toggle("is-completed", n < state.highestStep && n !== stepNum);
    });

    if (stepNum !== 3) {
      stopTrackerTimer();
    }

    if (stepNum === 1) renderStep1();
    if (stepNum === 2) renderStep2();
    if (stepNum === 3) renderStep3();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // STEP 1 RENDER
  function renderStep1() {
    const filtered =
      state.vibeFilter === "all"
        ? DISHES
        : DISHES.filter((d) => d.vibes.includes(state.vibeFilter));

    el.cravingGrid.innerHTML = filtered
      .map((dish) => {
        const isSelected = dish.id === state.selectedDishId;
        return `
          <button type="button" class="craving-card ${isSelected ? "is-selected" : ""}" data-dish-id="${dish.id}">
            ${isSelected ? '<span class="card-selected-badge">Selected ✓</span>' : ""}
            <div class="card-art">
              ${renderDishSvg(dish, { sauceId: dish.defaultSauce, heatLevel: 2 }, 190, 140)}
            </div>
            <div class="card-vibe-tag">${dish.vibeLabel}</div>
            <h3 class="card-title">${dish.name}</h3>
            <p class="card-desc">${dish.desc}</p>
            <div class="card-meta-row">
              <span>⏱ ${dish.baseMinutes} min</span>
              <span class="card-price">${formatMoney(dish.basePrice)}</span>
            </div>
          </button>
        `;
      })
      .join("");

    const selected = getSelectedDish();
    if (selected) {
      el.step1SelectionSummary.innerHTML = `Picked: <strong>${selected.name}</strong> · Ready to customize`;
      el.toStep2Btn.disabled = false;
    } else {
      el.step1SelectionSummary.textContent = "Pick a dish above to start crafting";
      el.toStep2Btn.disabled = true;
    }
  }

  function selectDish(dishId) {
    const dish = DISHES.find((d) => d.id === dishId);
    if (!dish) return;
    const changed = state.selectedDishId !== dishId;
    state.selectedDishId = dishId;
    if (changed) {
      state.sauceId = dish.defaultSauce;
      state.portionId = "regular";
      state.heatLevel = dish.baseStats.heat >= 45 ? 3 : 2;
      state.toppingIds = ["crispy-shallots"];
      state.customName = "";
      state.highestStep = Math.max(state.highestStep, 2);
      el.stepNavs[1].disabled = false;
    }
    renderStep1();
  }

  // STEP 2 RENDER
  function renderStep2() {
    const dish = getSelectedDish();
    if (!dish) {
      goToStep(1);
      return;
    }

    el.craftDishBadge.textContent = `Base: ${dish.name}`;
    el.customNameInput.value = state.customName;

    // Portions
    el.portionGroup.innerHTML = PORTIONS.map(
      (p) => `
      <button type="button" class="seg-btn ${p.id === state.portionId ? "is-selected" : ""}" data-portion-id="${p.id}">
        ${p.name}
        <span>${p.note}</span>
      </button>
    `
    ).join("");

    // Sauces
    el.sauceGroup.innerHTML = SAUCES.map(
      (s) => `
      <button type="button" class="sauce-btn ${s.id === state.sauceId ? "is-selected" : ""}" data-sauce-id="${s.id}">
        <span class="sauce-swatch" style="background:${s.color}"></span>
        <span>
          <div class="sauce-name">${s.name}</div>
          <div class="sauce-note">${s.note}</div>
        </span>
      </button>
    `
    ).join("");

    // Heat
    const activeHeat = HEAT_LEVELS.find((h) => h.level === state.heatLevel) || HEAT_LEVELS[2];
    el.heatLabelText.textContent = activeHeat.label;
    el.heatGroup.innerHTML = HEAT_LEVELS.map(
      (h) => `
      <button type="button" class="heat-btn ${h.level === state.heatLevel ? "is-active" : ""}" data-heat="${h.level}">
        ${h.short}
      </button>
    `
    ).join("");

    // Toppings
    el.toppingsCounter.textContent = `${state.toppingIds.length} / 4 picked`;
    el.toppingsGroup.innerHTML = TOPPINGS.map((t) => {
      const picked = state.toppingIds.includes(t.id);
      return `
        <button type="button" class="topping-chip ${picked ? "is-selected" : ""}" data-topping-id="${t.id}">
          <span>${picked ? "✓" : "+"}</span>
          <span>${t.name}</span>
          <span>+$${t.price.toFixed(2)}</span>
        </button>
      `;
    }).join("");

    updateCraftLivePreview();
  }

  function updateCraftLivePreview() {
    const dish = getSelectedDish();
    if (!dish) return;
    const metrics = computeMetrics();
    const sauce = getSelectedSauce();
    const portion = getSelectedPortion();

    el.droolScoreValue.textContent = `${metrics.droolScore}%`;
    el.liveDishPreview.innerHTML = renderDishSvg(dish, state, 250, 195);
    el.liveBiteCaption.textContent = `${getDisplayTitle()} · ${portion.name} with ${sauce.name}`;

    el.barHeat.style.width = `${metrics.heat}%`;
    el.barCrunch.style.width = `${metrics.crunch}%`;
    el.barUmami.style.width = `${metrics.umami}%`;
    el.barRichness.style.width = `${metrics.richness}%`;

    el.valHeat.textContent = `${metrics.heat}%`;
    el.valCrunch.textContent = `${metrics.crunch}%`;
    el.valUmami.textContent = `${metrics.umami}%`;
    el.valRichness.textContent = `${metrics.richness}%`;

    el.craftTotalPrice.textContent = formatMoney(metrics.price);
    el.craftPrepTime.textContent = `${metrics.minutes} min`;
  }

  // STEP 3 RENDER
  function renderStep3() {
    const dish = getSelectedDish();
    if (!dish) {
      goToStep(1);
      return;
    }

    const metrics = computeMetrics();
    const portion = getSelectedPortion();
    const sauce = getSelectedSauce();
    const heatObj = HEAT_LEVELS.find((h) => h.level === state.heatLevel) || HEAT_LEVELS[2];
    const toppings = getSelectedToppings();

    el.step3DishPreview.innerHTML = renderDishSvg(dish, state, 210, 155);
    el.step3DroolBadge.textContent = `${metrics.droolScore}% Drool`;
    el.step3PortionBadge.textContent = portion.name;
    el.step3DishTitle.textContent = getDisplayTitle();
    el.step3DishSummary.textContent = dish.desc;

    const toppingsText = toppings.length ? toppings.map((t) => t.name).join(", ") : "None (pure base)";
    el.step3SpecsList.innerHTML = `
      <li><span>Base Dish</span><strong>${dish.name}</strong></li>
      <li><span>Drip &amp; Glaze</span><strong>${sauce.name}</strong></li>
      <li><span>Heat Level</span><strong>${heatObj.label} (${state.heatLevel}/5)</strong></li>
      <li><span>Crunch &amp; Finishers</span><strong>${toppingsText}</strong></li>
      <li><span>Total</span><strong>${formatMoney(metrics.price)} · ${metrics.minutes} min</strong></li>
    `;

    syncDevourModeUI();
  }

  function syncDevourModeUI() {
    const isOrder = state.devourMode === "order";
    el.modeOrderTab.classList.toggle("is-active", isOrder);
    el.modeOrderTab.setAttribute("aria-selected", String(isOrder));
    el.modeCookTab.classList.toggle("is-active", !isOrder);
    el.modeCookTab.setAttribute("aria-selected", String(!isOrder));

    el.orderModeView.hidden = !isOrder;
    el.cookModeView.hidden = isOrder;

    if (isOrder) {
      renderOrderTracker();
      startTrackerAutoAdvance();
    } else {
      stopTrackerTimer();
      renderCookMode();
    }
  }

  function getOrderStages() {
    const dish = getSelectedDish();
    const sauce = getSelectedSauce();
    const toppings = getSelectedToppings();
    const crunchText = toppings.length ? toppings.map((t) => t.name).join(" + ") : "final herbs";

    return [
      {
        title: "Firing Up the Skillet",
        note: `Prepping fresh ${dish.name} to order.`,
      },
      {
        title: `Dripping with ${sauce.name}`,
        note: `Coating every layer at heat level ${state.heatLevel}/5.`,
      },
      {
        title: "Crunch & Heat Check",
        note: `Layering ${crunchText} for maximum texture.`,
      },
      {
        title: "Hot & Ready to Devour!",
        note: "Sealed warm and waiting for your first bite.",
      },
    ];
  }

  function renderOrderTracker() {
    const metrics = computeMetrics();
    const stages = getOrderStages();
    const current = state.trackerStage;
    const pct = ((current + 1) / stages.length) * 100;

    el.trackerProgressFill.style.width = `${pct}%`;
    el.trackerStatusTitle.textContent = stages[current].title;

    const remainingMin = Math.max(0, Math.round(metrics.minutes * (1 - current / (stages.length - 1))));
    el.trackerEtaText.textContent = remainingMin === 0 ? "Ready!" : `${remainingMin} min`;

    el.trackerStagesList.innerHTML = stages
      .map((stage, idx) => {
        const cls = idx < current ? "is-done" : idx === current ? "is-active" : "";
        const icon = idx < current ? "✓" : String(idx + 1);
        return `
          <li class="tracker-stage ${cls}">
            <span class="stage-dot">${icon}</span>
            <div>
              <div class="stage-name">${stage.title}</div>
              <div class="stage-note">${stage.note}</div>
            </div>
          </li>
        `;
      })
      .join("");

    const finished = current >= stages.length - 1;
    el.advanceStageBtn.hidden = finished;
    el.ringBellBtn.hidden = !finished;
  }

  function startTrackerAutoAdvance() {
    stopTrackerTimer();
    if (state.trackerStage >= 3) return;
    state.trackerIntervalId = setInterval(() => {
      if (state.currentStep !== 3 || state.devourMode !== "order") {
        stopTrackerTimer();
        return;
      }
      if (state.trackerStage < 3) {
        state.trackerStage += 1;
        renderOrderTracker();
      } else {
        stopTrackerTimer();
      }
    }, 4500);
  }

  function renderCookMode() {
    const dish = getSelectedDish();
    const metrics = computeMetrics();
    const sauce = getSelectedSauce();
    const toppings = getSelectedToppings();

    el.cookHeadline.textContent = `${getDisplayTitle()} in 3 quick moves`;
    el.cookTimeBadge.textContent = `${metrics.minutes} min total`;

    const allIngredients = [
      ...dish.ingredients,
      sauce.name,
      ...toppings.map((t) => t.name),
    ];
    el.cookIngredientsList.innerHTML = allIngredients.map((item) => `<li>${item}</li>`).join("");

    const steps = [
      {
        id: "sear",
        title: "1. Sear & Crisp the Base",
        detail: `Bring skillet to medium-high heat and crisp up ${dish.ingredients[0].toLowerCase()} until golden.`,
        seconds: 180,
      },
      {
        id: "glaze",
        title: `2. Toss in ${sauce.name}`,
        detail: `Coat warm base generously with ${sauce.name} and dial chili spice to ${state.heatLevel}/5.`,
        seconds: 90,
      },
      {
        id: "finish",
        title: "3. Crunch Layer & Serve Hot",
        detail: `Plate immediately and finish with ${
          toppings.length ? toppings.map((t) => t.name.toLowerCase()).join(", ") : "a pinch of flaky salt"
        }.`,
        seconds: 60,
      },
    ];

    el.cookStepsList.innerHTML = steps
      .map((st) => {
        const timerState = state.cookTimers[st.id];
        const remaining = timerState ? timerState.remaining : st.seconds;
        const mins = Math.floor(remaining / 60);
        const secs = String(remaining % 60).padStart(2, "0");
        const isDone = timerState && timerState.remaining === 0;
        const isRunning = timerState && timerState.running;

        let btnLabel = `⏱ Start ${mins}:${secs}`;
        let btnClass = "timer-btn";
        if (isRunning) {
          btnLabel = `⏸ ${mins}:${secs}`;
          btnClass += " is-running";
        } else if (isDone) {
          btnLabel = "✓ Done!";
          btnClass += " is-finished";
        }

        return `
          <li class="cook-step-item ${isDone ? "is-done" : ""}">
            <div>
              <div class="cook-step-title">${st.title}</div>
              <div class="cook-step-detail">${st.detail}</div>
            </div>
            <button type="button" class="${btnClass}" data-timer-id="${st.id}" data-seconds="${st.seconds}">
              ${btnLabel}
            </button>
          </li>
        `;
      })
      .join("");
  }

  function toggleCookTimer(timerId, defaultSeconds) {
    const existing = state.cookTimers[timerId];
    if (!existing) {
      state.cookTimers[timerId] = { remaining: defaultSeconds, running: true, intervalId: null };
    } else if (existing.remaining === 0) {
      state.cookTimers[timerId].remaining = defaultSeconds;
      state.cookTimers[timerId].running = true;
    } else if (existing.running) {
      clearInterval(existing.intervalId);
      existing.running = false;
      renderCookMode();
      return;
    } else {
      existing.running = true;
    }

    const timerObj = state.cookTimers[timerId];
    clearInterval(timerObj.intervalId);
    timerObj.intervalId = setInterval(() => {
      timerObj.remaining -= 1;
      if (timerObj.remaining <= 0) {
        timerObj.remaining = 0;
        timerObj.running = false;
        clearInterval(timerObj.intervalId);
        showToast("Kitchen timer finished!");
      }
      if (state.currentStep === 3 && state.devourMode === "cook") {
        renderCookMode();
      }
    }, 1000);

    renderCookMode();
  }

  // SAVED LIST DRAWER
  function saveCurrentCreation() {
    const dish = getSelectedDish();
    if (!dish) return;
    const metrics = computeMetrics();
    const sauce = getSelectedSauce();
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: getDisplayTitle(),
      dishId: dish.id,
      portionId: state.portionId,
      sauceId: state.sauceId,
      heatLevel: state.heatLevel,
      toppingIds: [...state.toppingIds],
      customName: state.customName.trim(),
      sauceName: sauce.name,
      droolScore: metrics.droolScore,
      price: metrics.price,
    };

    state.savedCreations.unshift(entry);
    persistSavedCreations();
    showToast(`Saved "${entry.title}" to your Drool List!`);
  }

  function renderSavedDrawer() {
    if (state.savedCreations.length === 0) {
      el.savedListContainer.innerHTML = `
        <div class="saved-item-card">
          <div class="saved-item-title">No saved bites yet</div>
          <div class="saved-item-meta">Craft a dish through Step 3 and tap "Save to Drool List" to stash your favorite combos.</div>
        </div>
      `;
      return;
    }

    el.savedListContainer.innerHTML = state.savedCreations
      .map(
        (item) => `
        <div class="saved-item-card">
          <div class="saved-item-top">
            <div>
              <div class="saved-item-title">${item.title}</div>
              <div class="saved-item-meta">${item.sauceName} · Heat ${item.heatLevel}/5 · ${item.droolScore}% Drool</div>
            </div>
            <strong>${formatMoney(item.price)}</strong>
          </div>
          <div class="saved-item-actions">
            <button type="button" class="primary-cta" style="padding:8px 14px; font-size:0.82rem;" data-load-saved="${item.id}">
              Load Bite
            </button>
            <button type="button" class="ghost-cta" data-delete-saved="${item.id}">
              Remove
            </button>
          </div>
        </div>
      `
      )
      .join("");
  }

  function openSavedDrawer() {
    renderSavedDrawer();
    el.savedBackdrop.hidden = false;
    el.savedDrawer.hidden = false;
  }

  function closeSavedDrawer() {
    el.savedBackdrop.hidden = true;
    el.savedDrawer.hidden = true;
  }

  function loadSavedEntry(savedId) {
    const entry = state.savedCreations.find((s) => s.id === savedId);
    if (!entry) return;
    state.selectedDishId = entry.dishId;
    state.portionId = entry.portionId;
    state.sauceId = entry.sauceId;
    state.heatLevel = entry.heatLevel;
    state.toppingIds = [...entry.toppingIds];
    state.customName = entry.customName || "";
    state.trackerStage = 0;
    state.highestStep = 3;
    clearCookTimers();
    closeSavedDrawer();
    goToStep(2);
    showToast(`Loaded "${entry.title}" into Step 2!`);
  }

  // EVENT BINDINGS
  function bindEvents() {
    el.brandHomeBtn.addEventListener("click", () => goToStep(1));

    el.stepNavs.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const target = idx + 1;
        if (target <= state.highestStep) {
          goToStep(target);
        }
      });
    });

    el.vibeChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        state.vibeFilter = chip.dataset.vibe;
        el.vibeChips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle("is-selected", active);
          c.setAttribute("aria-selected", String(active));
        });
        renderStep1();
      });
    });

    el.cravingGrid.addEventListener("click", (evt) => {
      const card = evt.target.closest("[data-dish-id]");
      if (!card) return;
      selectDish(card.dataset.dishId);
    });

    el.toStep2Btn.addEventListener("click", () => {
      if (!state.selectedDishId) return;
      goToStep(2);
    });

    el.backToStep1Btn.addEventListener("click", () => goToStep(1));

    el.portionGroup.addEventListener("click", (evt) => {
      const btn = evt.target.closest("[data-portion-id]");
      if (!btn) return;
      state.portionId = btn.dataset.portionId;
      renderStep2();
    });

    el.sauceGroup.addEventListener("click", (evt) => {
      const btn = evt.target.closest("[data-sauce-id]");
      if (!btn) return;
      state.sauceId = btn.dataset.sauceId;
      renderStep2();
    });

    el.heatGroup.addEventListener("click", (evt) => {
      const btn = evt.target.closest("[data-heat]");
      if (!btn) return;
      state.heatLevel = Number(btn.dataset.heat);
      renderStep2();
    });

    el.toppingsGroup.addEventListener("click", (evt) => {
      const btn = evt.target.closest("[data-topping-id]");
      if (!btn) return;
      const id = btn.dataset.toppingId;
      if (state.toppingIds.includes(id)) {
        state.toppingIds = state.toppingIds.filter((t) => t !== id);
      } else {
        if (state.toppingIds.length >= 4) {
          showToast("Max 4 crunch & finishers so the bite stays balanced!");
          return;
        }
        state.toppingIds.push(id);
      }
      renderStep2();
    });

    el.customNameInput.addEventListener("input", (evt) => {
      state.customName = evt.target.value;
      updateCraftLivePreview();
    });

    el.toStep3Btn.addEventListener("click", () => {
      state.trackerStage = 0;
      clearCookTimers();
      state.highestStep = 3;
      goToStep(3);
    });

    el.modeOrderTab.addEventListener("click", () => {
      state.devourMode = "order";
      syncDevourModeUI();
    });

    el.modeCookTab.addEventListener("click", () => {
      state.devourMode = "cook";
      syncDevourModeUI();
    });

    el.advanceStageBtn.addEventListener("click", () => {
      if (state.trackerStage < 3) {
        state.trackerStage += 1;
        renderOrderTracker();
      }
    });

    el.ringBellBtn.addEventListener("click", () => {
      showToast("Drool achieved! Ready for another craving anytime.");
    });

    el.cookStepsList.addEventListener("click", (evt) => {
      const btn = evt.target.closest("[data-timer-id]");
      if (!btn) return;
      toggleCookTimer(btn.dataset.timerId, Number(btn.dataset.seconds));
    });

    el.saveCreationBtn.addEventListener("click", saveCurrentCreation);
    el.backToStep2Btn.addEventListener("click", () => goToStep(2));

    el.startFreshBtn.addEventListener("click", () => {
      stopTrackerTimer();
      clearCookTimers();
      state.selectedDishId = null;
      state.highestStep = 1;
      state.customName = "";
      state.trackerStage = 0;
      goToStep(1);
    });

    el.openSavedBtn.addEventListener("click", openSavedDrawer);
    el.closeSavedBtn.addEventListener("click", closeSavedDrawer);
    el.savedBackdrop.addEventListener("click", closeSavedDrawer);

    el.savedListContainer.addEventListener("click", (evt) => {
      const loadBtn = evt.target.closest("[data-load-saved]");
      if (loadBtn) {
        loadSavedEntry(loadBtn.dataset.loadSaved);
        return;
      }
      const delBtn = evt.target.closest("[data-delete-saved]");
      if (delBtn) {
        state.savedCreations = state.savedCreations.filter((s) => s.id !== delBtn.dataset.deleteSaved);
        persistSavedCreations();
        renderSavedDrawer();
      }
    });
  }

  function init() {
    loadSavedCreations();
    bindEvents();
    renderStep1();
  }

  init();
})();
