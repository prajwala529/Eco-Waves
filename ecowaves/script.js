(() => {
  // Easy-to-edit CO2 factors (kg CO2 per unit) and average CO2 baselines (kg)
  const ACTIVITY_CONFIG = {
    car_km: {
      label: "Car travel",
      unit: "km",
      value: 0.21,
      baseline: 25,
      icon: "🚗",
      category: "Transport",
      userCategories: ["Individual"]
    },
    bus_metro_km: {
      label: "Bus / Metro travel",
      unit: "km",
      value: 0.05,
      baseline: 12,
      icon: "🚌",
      category: "Transport",
      userCategories: ["Individual"]
    },
    bus_km: {
      label: "Bus travel",
      unit: "km",
      value: 0.05,
      baseline: 40,
      icon: "🚌",
      category: "Transport",
      userCategories: ["Institution"]
    },
    electricity_units: {
      label: "Electricity",
      unit: "units",
      value: 0.82,
      baseline: 205,
      icon: "⚡",
      category: "Energy",
      userCategories: ["Individual", "Institution", "Business"]
    },
    cooking_gas_kg: {
      label: "Cooking gas",
      unit: "kg",
      value: 2.98,
      baseline: 42,
      icon: "🔥",
      category: "Energy",
      userCategories: ["Individual"]
    },
    meat_meals: {
      label: "Meat meals",
      unit: "meals",
      value: 2.5,
      baseline: 15,
      icon: "🍲",
      category: "Food",
      userCategories: ["Individual"]
    },
    paper_sheets: {
      label: "Paper sheets",
      unit: "sheets",
      value: 0.005,
      baseline: 5,
      icon: "📄",
      category: "Waste",
      userCategories: ["Institution"]
    },
    water_liters: {
      label: "Water usage",
      unit: "liters",
      value: 0.0003,
      baseline: 1.5,
      icon: "💧",
      category: "Water",
      userCategories: ["Institution"]
    },
    fuel_liters: {
      label: "Fuel",
      unit: "liters",
      value: 2.31,
      baseline: 115,
      icon: "⛽",
      category: "Transport",
      userCategories: ["Business"]
    },
    shipping_km: {
      label: "Shipping",
      unit: "km",
      value: 0.12,
      baseline: 60,
      icon: "📦",
      category: "Transport",
      userCategories: ["Business"]
    },
    waste_kg: {
      label: "Waste",
      unit: "kg",
      value: 0.58,
      baseline: 20,
      icon: "🗑️",
      category: "Waste",
      userCategories: ["Business"]
    }
  };

  // Easy-to-edit free/cheap tips for students, renters & middle-income families in India
  const ACTIVITY_TIPS = {
    car_km: [
      "Take the bus or metro once this week",
      "Walk or cycle for short errands under 2 km",
      "Share a ride with a classmate or colleague"
    ],
    bus_metro_km: [
      "Walk the last stretch from the bus stop or metro station",
      "Combine nearby errands into a single trip",
      "Share an auto or carpool when public transit isn't available"
    ],
    bus_km: [
      "Encourage shared campus or group bus passes",
      "Plan routes to avoid half-empty off-peak trips",
      "Promote cycling or walking for short campus distances"
    ],
    electricity_units: [
      "Switch off devices at the plug",
      "Dry clothes in the sun instead of using a dryer",
      "Keep AC at 24°C–26°C and use a ceiling fan"
    ],
    cooking_gas_kg: [
      "Keep a lid on pots while boiling or simmering",
      "Soak dal and rice before cooking to cut gas time",
      "Use a pressure cooker instead of an open pan"
    ],
    meat_meals: [
      "Try one veg meal today",
      "Swap one meat dish this week for dal, chana, or rajma",
      "Cook seasonal local vegetables to reduce food waste"
    ],
    paper_sheets: [
      "Print double-sided and reuse one-sided sheets as rough paper",
      "Share notes and notices digitally instead of printing",
      "Keep a box for clean scrap paper near desks"
    ],
    water_liters: [
      "Turn off the tap while soaping hands or washing dishes",
      "Use a bucket and mug instead of a running hose",
      "Fix dripping taps or report leaks right away"
    ],
    fuel_liters: [
      "Turn off the engine at red lights longer than 30 seconds",
      "Check tyre air pressure regularly for better mileage",
      "Club deliveries into one trip instead of multiple small runs"
    ],
    shipping_km: [
      "Batch orders into fewer, fuller dispatches",
      "Avoid rush trips by planning stock a few days ahead",
      "Use local suppliers when available to shorten routes"
    ],
    waste_kg: [
      "Segregate wet and dry waste",
      "Reuse glass jars, tins, and carry bags at home or work",
      "Compost kitchen peels in a simple pot or bin"
    ]
  };

  const firebaseConfig = {
    apiKey: "AIzaSyDX_WWVW6HiQFYA4cgF2YmRFfSLrVUCphs",
    authDomain: "eco-waves.firebaseapp.com",
    projectId: "eco-waves",
    storageBucket: "eco-waves.firebasestorage.app",
    messagingSenderId: "920743024720",
    appId: "1:920743024720:web:25c2ae5345dc32f7649955",
    measurementId: "G-4K3DJ9Z4JF"
  };

  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();

  // Screen & Auth DOM elements
  const authScreen = document.getElementById("auth-screen");
  const categoryScreen = document.getElementById("category-screen");
  const appScene = document.getElementById("app-scene");
  const topBar = document.getElementById("top-bar");
  const topLeft = document.getElementById("top-left");
  const topRight = document.getElementById("top-right");
  const floatingWorkspace = document.getElementById("floating-workspace");
  const coinPill = document.getElementById("coin-pill");
  const dataCard = document.getElementById("data-card");
  const addAnotherBillBtn = document.getElementById("add-another-bill-btn");
  const plantSvg = document.getElementById("plant-svg");

  const emailAuthForm = document.getElementById("email-auth-form");
  const authNameInput = document.getElementById("auth-name");
  const authEmailInput = document.getElementById("auth-email");
  const authPasswordInput = document.getElementById("auth-password");
  const emailSubmitBtn = document.getElementById("email-submit-btn");
  const authMessageEl = document.getElementById("auth-message");

  const categoryBtns = document.querySelectorAll(".category-btn");
  const userNameEl = document.getElementById("user-name");
  const logoutBtn = document.getElementById("logout-btn");
  const billDateInput = document.getElementById("bill-date");

  const coinCountEl = document.getElementById("coin-count");
  const coinPopupEl = document.getElementById("coin-popup");
  const stageToastEl = document.getElementById("stage-toast");
  const celebrationLayer = document.getElementById("celebration-layer");

  // Data entry, Bill OCR, Result, Tips & Dashboard DOM elements
  const modeUploadBtn = document.getElementById("mode-upload-btn");
  const modeManualBtn = document.getElementById("mode-manual-btn");
  const uploadPanel = document.getElementById("upload-panel");
  const manualPanel = document.getElementById("manual-panel");
  const billFileInput = document.getElementById("bill-file-input");
  const scanLoading = document.getElementById("scan-loading");
  const scanConfirmBox = document.getElementById("scan-confirm-box");
  const scanFoundText = document.getElementById("scan-found-text");
  const scanAmountInput = document.getElementById("scan-amount-input");
  const scanTypeSelect = document.getElementById("scan-type-select");
  const scanConfirmBtn = document.getElementById("scan-confirm-btn");
  const scanFallbackMsg = document.getElementById("scan-fallback-msg");

  const activitySelect = document.getElementById("activity-select");
  const activityUnitHint = document.getElementById("activity-unit-hint");
  const activityAmountInput = document.getElementById("activity-amount");

  const resultCard = document.getElementById("result-card");
  const resultIcon = document.getElementById("result-icon");
  const resultActivityName = document.getElementById("result-activity-name");
  const resultCategory = document.getElementById("result-category");
  const resultLevel = document.getElementById("result-level");
  const resultUsed = document.getElementById("result-used");
  const resultSaved = document.getElementById("result-saved");
  const tipsList = document.getElementById("tips-list");

  const tipConfirmModal = document.getElementById("tip-confirm-modal");
  const tipConfirmText = document.getElementById("tip-confirm-text");
  const tipConfirmYes = document.getElementById("tip-confirm-yes");
  const tipConfirmNo = document.getElementById("tip-confirm-no");

  const openDashboardBtn = document.getElementById("open-dashboard-btn");
  const dashboardModal = document.getElementById("dashboard-modal");
  const closeDashboardBtn = document.getElementById("close-dashboard-btn");
  const dashTotalUsed = document.getElementById("dash-total-used");
  const dashTotalSaved = document.getElementById("dash-total-saved");
  const dashTipsCount = document.getElementById("dash-tips-count");
  const dashCoins = document.getElementById("dash-coins");
  const dashCategoryCanvas = document.getElementById("dash-category-chart");
  const dashCategoryEmpty = document.getElementById("dash-category-empty");
  const dashTasksCanvas = document.getElementById("dash-tasks-chart");
  const dashTasksPct = document.getElementById("dash-tasks-pct");
  const dashTasksSub = document.getElementById("dash-tasks-sub");
  const dashTimelineCanvas = document.getElementById("dash-timeline-chart");
  const dashTimelineEmpty = document.getElementById("dash-timeline-empty");
  const dashActivities = document.getElementById("dash-activities");

  const seedGroup = document.getElementById("seed-group");
  const seedBody = document.getElementById("seed-body");
  const seedCrack = document.getElementById("seed-crack");
  const seedRoot = document.getElementById("seed-root");

  const stemPath = document.getElementById("stem-path");
  const trunkPath = document.getElementById("trunk-path");
  const branchesGroup = document.getElementById("branches-group");
  const leavesGroup = document.getElementById("leaves-group");
  const canopyBack = document.getElementById("canopy-back");
  const canopyFront = document.getElementById("canopy-front");
  const flowersGroup = document.getElementById("flowers-group");

  const SVG_NS = "http://www.w3.org/2000/svg";

  const STAGES = [
    { id: 0, min: 0, name: "Seed", message: "" },
    {
      id: 1,
      min: 10,
      name: "Small Sprout",
      message: "Your plant reached the Small Sprout stage!"
    },
    {
      id: 2,
      min: 30,
      name: "Young Plant",
      message: "Your plant reached the Young Plant stage!"
    },
    {
      id: 3,
      min: 60,
      name: "Taller Plant",
      message: "Your plant reached the Taller Plant stage!"
    },
    {
      id: 4,
      min: 100,
      name: "Big Plant",
      message: "Your plant reached the Big Plant with buds stage!"
    },
    {
      id: 5,
      min: 150,
      name: "Full Tree",
      message: "Your plant reached the Full Tree with flowers! Level completed!"
    }
  ];

  // Helper math utilities
  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
  const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);
  const progress = (val, start, end) =>
    end === start ? 1 : clamp((val - start) / (end - start), 0, 1);
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  // Piecewise linear height curve driven by coins (0 -> 150+)
  function getPlantHeight(c) {
    if (c <= 10) return lerp(0, 22, progress(c, 5, 10));
    if (c <= 30) return lerp(22, 110, progress(c, 10, 30));
    if (c <= 60) return lerp(110, 225, progress(c, 30, 60));
    if (c <= 100) return lerp(225, 320, progress(c, 60, 100));
    return lerp(320, 398, progress(c, 100, 150));
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  // Build reusable branch definitions (emerge 60 -> 130)
  const BRANCH_DEFS = [
    { startCoin: 60, fullCoin: 88, yRatio: 0.56, dx: -72, dy: -46, width: 8 },
    { startCoin: 66, fullCoin: 94, yRatio: 0.62, dx: 76, dy: -48, width: 8 },
    { startCoin: 76, fullCoin: 106, yRatio: 0.74, dx: -92, dy: -56, width: 9 },
    { startCoin: 82, fullCoin: 112, yRatio: 0.78, dx: 92, dy: -54, width: 9 },
    { startCoin: 96, fullCoin: 126, yRatio: 0.88, dx: -52, dy: -52, width: 7 },
    { startCoin: 100, fullCoin: 130, yRatio: 0.9, dx: 54, dy: -50, width: 7 }
  ];

  const branchEls = BRANCH_DEFS.map(() => {
    const path = createSvgEl("path", {
      fill: "none",
      stroke: "url(#trunkGrad)",
      "stroke-linecap": "round",
      opacity: "0"
    });
    branchesGroup.appendChild(path);
    return path;
  });

  // Build reusable leaf definitions (sprout cotyledons + stem/branch leaves)
  const LEAF_DEFS = [
    // Sprout baby leaves at the tip (follow tip height until small plant, then stay as lower leaves)
    { type: "tip", start: 10, end: 22, angle: -42, size: 1.0, dark: false },
    { type: "tip", start: 11, end: 23, angle: 42, size: 1.0, dark: true },

    // Stem leaves (appear 24 -> 52)
    { type: "stem", yRatio: 0.34, xOff: -4, start: 24, end: 34, angle: -52, size: 1.15, dark: false },
    { type: "stem", yRatio: 0.42, xOff: 4, start: 28, end: 38, angle: 50, size: 1.2, dark: true },
    { type: "stem", yRatio: 0.54, xOff: -4, start: 33, end: 43, angle: -46, size: 1.3, dark: false },
    { type: "stem", yRatio: 0.64, xOff: 4, start: 37, end: 47, angle: 46, size: 1.35, dark: true },
    { type: "stem", yRatio: 0.76, xOff: -3, start: 42, end: 52, angle: -40, size: 1.25, dark: false },
    { type: "stem", yRatio: 0.86, xOff: 3, start: 46, end: 56, angle: 40, size: 1.2, dark: true },

    // Branch / upper leaves (appear 50 -> 84)
    { type: "fixed", x: -58, y: -235, start: 50, end: 60, angle: -65, size: 1.35, dark: false },
    { type: "fixed", x: 62, y: -255, start: 54, end: 64, angle: 62, size: 1.35, dark: true },
    { type: "fixed", x: -82, y: -285, start: 58, end: 68, angle: -45, size: 1.4, dark: true },
    { type: "fixed", x: 84, y: -292, start: 62, end: 72, angle: 48, size: 1.4, dark: false },
    { type: "fixed", x: -110, y: -335, start: 66, end: 76, angle: -70, size: 1.45, dark: false },
    { type: "fixed", x: 112, y: -338, start: 68, end: 78, angle: 70, size: 1.45, dark: true },
    { type: "fixed", x: -45, y: -380, start: 74, end: 84, angle: -35, size: 1.3, dark: true },
    { type: "fixed", x: 48, y: -382, start: 76, end: 86, angle: 35, size: 1.3, dark: false }
  ];

  const leafEls = LEAF_DEFS.map((def) => {
    const g = createSvgEl("g", { opacity: "0" });
    const leafPath = createSvgEl("path", {
      d: "M 0 0 C -12 -10, -14 -28, 0 -40 C 14 -28, 12 -10, 0 0 Z",
      fill: def.dark ? "url(#leafDarkGrad)" : "url(#leafGrad)"
    });
    const vein = createSvgEl("path", {
      d: "M 0 -3 L 0 -33",
      stroke: "rgba(255,255,255,0.35)",
      "stroke-width": "1.3",
      "stroke-linecap": "round",
      fill: "none"
    });
    g.appendChild(leafPath);
    g.appendChild(vein);
    leavesGroup.appendChild(g);
    return g;
  });

  // Build flowers & buds (buds appear 98 -> 125, full flowers bloom 135 -> 150)
  const FLOWER_DEFS = [
    { x: -92, y: -345, start: 98, end: 150, color: "#fff1f2", scale: 1.0 },
    { x: 96, y: -340, start: 100, end: 150, color: "#ffe4e6", scale: 0.95 },
    { x: -48, y: -405, start: 104, end: 150, color: "#ffffff", scale: 1.05 },
    { x: 54, y: -400, start: 108, end: 150, color: "#fff1f2", scale: 1.0 },
    { x: 0, y: -455, start: 112, end: 150, color: "#ffe4e6", scale: 1.1 },
    { x: -125, y: -295, start: 118, end: 150, color: "#ffffff", scale: 0.9 },
    { x: 122, y: -292, start: 122, end: 150, color: "#fff1f2", scale: 0.92 },
    { x: -16, y: -348, start: 126, end: 150, color: "#ffe4e6", scale: 0.95 },
    { x: 34, y: -328, start: 130, end: 150, color: "#ffffff", scale: 0.88 }
  ];

  const flowerEls = FLOWER_DEFS.map((def) => {
    const g = createSvgEl("g", { opacity: "0" });
    for (let i = 0; i < 5; i++) {
      const angle = i * 72;
      const petal = createSvgEl("ellipse", {
        cx: "0",
        cy: "-8",
        rx: "5.2",
        ry: "7.5",
        fill: def.color,
        transform: `rotate(${angle})`
      });
      g.appendChild(petal);
    }
    const center = createSvgEl("circle", {
      cx: "0",
      cy: "0",
      r: "4.2",
      fill: "#ffd54f"
    });
    g.appendChild(center);
    flowersGroup.appendChild(g);
    return g;
  });

  // Render the plant for any continuous coin value c
  function renderPlant(c) {
    const clampedC = Math.max(0, c);

    // 1. Seed (0 -> 14)
    const seedFade = 1 - progress(clampedC, 10, 14);
    const seedScale = lerp(0.85, 1.18, progress(clampedC, 0, 10));
    seedGroup.setAttribute("opacity", seedFade.toFixed(3));
    seedBody.setAttribute("transform", `scale(${seedScale.toFixed(3)})`);
    seedRoot.setAttribute("opacity", progress(clampedC, 3, 10).toFixed(3));
    seedCrack.setAttribute("opacity", progress(clampedC, 5, 10).toFixed(3));

    // 2. Main stem & trunk
    const h = getPlantHeight(clampedC);
    const curveX = lerp(0, 10, progress(clampedC, 10, 80));
    const stemD =
      h <= 0.5
        ? "M 0 0 L 0 0"
        : `M 0 0 C ${(-curveX).toFixed(1)} ${(-h * 0.34).toFixed(1)}, ${curveX.toFixed(1)} ${(-h * 0.68).toFixed(1)}, 0 ${(-h).toFixed(1)}`;

    const stemWidth = lerp(3.5, 24, progress(clampedC, 10, 150));
    const stemVisible = clampedC >= 7 ? progress(clampedC, 7, 10) : 0;

    stemPath.setAttribute("d", stemD);
    stemPath.setAttribute("stroke-width", stemWidth.toFixed(2));
    stemPath.setAttribute("opacity", stemVisible.toFixed(3));

    const trunkBlend = progress(clampedC, 68, 120);
    trunkPath.setAttribute("d", stemD);
    trunkPath.setAttribute("stroke-width", stemWidth.toFixed(2));
    trunkPath.setAttribute("opacity", (stemVisible * trunkBlend).toFixed(3));

    // 3. Branches
    BRANCH_DEFS.forEach((def, idx) => {
      const p = easeOutCubic(progress(clampedC, def.startCoin, def.fullCoin));
      const el = branchEls[idx];
      if (p <= 0.01) {
        el.setAttribute("opacity", "0");
        return;
      }
      const startY = -h * def.yRatio;
      const endX = def.dx * p;
      const endY = startY + def.dy * p;
      const ctrlX = endX * 0.45;
      const ctrlY = startY + def.dy * 0.15 * p;
      el.setAttribute(
        "d",
        `M 0 ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`
      );
      el.setAttribute("stroke-width", (def.width * lerp(0.4, 1, p)).toFixed(2));
      el.setAttribute("opacity", Math.min(1, p * 1.4).toFixed(3));
    });

    // 4. Leaves
    LEAF_DEFS.forEach((def, idx) => {
      const p = easeOutCubic(progress(clampedC, def.start, def.end));
      const el = leafEls[idx];
      if (p <= 0.01) {
        el.setAttribute("opacity", "0");
        return;
      }

      let lx = 0;
      let ly = 0;
      let fadeOut = 1;

      if (def.type === "tip") {
        // Stay near tip during sprout (10->30), then remain at ~95px height as lower leaves and gently fade when tree canopy matures
        const tipY = Math.min(h, 95);
        ly = -tipY + 4;
        lx = 0;
        fadeOut = 1 - progress(clampedC, 65, 85);
      } else if (def.type === "stem") {
        ly = -h * def.yRatio;
        lx = def.xOff;
        fadeOut = 1 - progress(clampedC, 72, 92);
      } else {
        lx = def.x;
        ly = def.y;
      }

      const scale = def.size * p;
      const rot = def.angle * lerp(0.35, 1, p);
      el.setAttribute(
        "transform",
        `translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(3)})`
      );
      el.setAttribute("opacity", (Math.min(1, p * 1.6) * fadeOut).toFixed(3));
    });

    // 5. Canopy layers (92 -> 146)
    const backP = easeOutCubic(progress(clampedC, 92, 140));
    const frontP = easeOutCubic(progress(clampedC, 102, 146));

    canopyBack.setAttribute("opacity", backP.toFixed(3));
    canopyBack.setAttribute(
      "transform",
      `translate(0, ${lerp(40, 0, backP).toFixed(1)}) scale(${lerp(0.6, 1, backP).toFixed(3)})`
    );

    canopyFront.setAttribute("opacity", frontP.toFixed(3));
    canopyFront.setAttribute(
      "transform",
      `translate(0, ${lerp(35, 0, frontP).toFixed(1)}) scale(${lerp(0.6, 1, frontP).toFixed(3)})`
    );

    // 6. Buds & Flowers (98 -> 150)
    FLOWER_DEFS.forEach((def, idx) => {
      const p = easeOutCubic(progress(clampedC, def.start, def.end));
      const el = flowerEls[idx];
      if (p <= 0.01) {
        el.setAttribute("opacity", "0");
        return;
      }
      const s = def.scale * lerp(0.35, 1, p);
      el.setAttribute(
        "transform",
        `translate(${def.x}, ${def.y}) scale(${s.toFixed(3)})`
      );
      el.setAttribute("opacity", Math.min(1, p * 1.5).toFixed(3));
    });
  }

  // Stage helpers
  function getStageForCoins(c) {
    let current = STAGES[0];
    for (const stage of STAGES) {
      if (c >= stage.min) {
        current = stage;
      }
    }
    return current;
  }

  let toastTimer = null;
  function showStageMessage(message, duration = 3600) {
    if (!message) return;
    stageToastEl.textContent = message;
    stageToastEl.classList.add("visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      stageToastEl.classList.remove("visible");
    }, duration);
  }

  function spawnCelebration(isLevelComplete = false) {
    const count = isLevelComplete ? 36 : 22;
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (let i = 0; i < count; i++) {
      const isLeaf = i % 2 === 1;
      const el = document.createElement("div");
      el.className = `particle ${isLeaf ? "particle-leaf" : "particle-sparkle"}`;

      const startX = w * (0.25 + Math.random() * 0.5);
      const startY = h * (0.22 + Math.random() * 0.42);
      const driftX = (Math.random() - 0.5) * 180;
      const driftY = isLeaf ? 110 + Math.random() * 140 : -60 - Math.random() * 110;
      const rot = (Math.random() - 0.5) * 320;
      const duration = 1400 + Math.random() * 1100;

      el.style.left = `${startX}px`;
      el.style.top = `${startY}px`;
      celebrationLayer.appendChild(el);

      const anim = el.animate(
        [
          { transform: "translate(0, 0) scale(0.4) rotate(0deg)", opacity: 0 },
          { transform: `translate(${driftX * 0.35}px, ${driftY * 0.35}px) scale(1.1) rotate(${rot * 0.35}deg)`, opacity: 1, offset: 0.25 },
          { transform: `translate(${driftX}px, ${driftY}px) scale(0.75) rotate(${rot}deg)`, opacity: 0 }
        ],
        {
          duration,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards"
        }
      );

      anim.onfinish = () => el.remove();
    }
  }

  // Per-user storage keys
  let currentUser = null;

  function userKey(uid, suffix) {
    return `ecowaves_user_${uid}_${suffix}`;
  }

  function getSavedCategory(uid) {
    return localStorage.getItem(userKey(uid, "category"));
  }

  function saveCategory(uid, category) {
    localStorage.setItem(userKey(uid, "category"), category);
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getActivities(uid) {
    if (!uid) return [];
    try {
      const list = JSON.parse(localStorage.getItem(userKey(uid, "activities")) || "[]");
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function recordActivity(entry) {
    if (!currentUser) return;
    const list = getActivities(currentUser.uid);
    list.push(entry);
    localStorage.setItem(userKey(currentUser.uid, "activities"), JSON.stringify(list));
  }

  function getCompletedTips(uid) {
    if (!uid) return [];
    try {
      const list = JSON.parse(localStorage.getItem(userKey(uid, "completed_tips")) || "[]");
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function saveCompletedTip(uid, tipId) {
    if (!uid) return;
    const list = getCompletedTips(uid);
    if (!list.includes(tipId)) {
      list.push(tipId);
      localStorage.setItem(userKey(uid, "completed_tips"), JSON.stringify(list));
    }
  }

  // State & smooth animation loop
  let coins = 0;
  let displayCoins = 0;
  let lastStageId = 0;
  let animFrameId = null;

  function loadState(uid) {
    if (!uid) return;
    const savedCoins = Number.parseInt(
      localStorage.getItem(userKey(uid, "coins")) || "0",
      10
    );
    coins = Number.isFinite(savedCoins) && savedCoins >= 0 ? savedCoins : 0;

    const savedStage = Number.parseInt(
      localStorage.getItem(userKey(uid, "last_stage")) || "-1",
      10
    );
    const currentStage = getStageForCoins(coins);
    lastStageId =
      Number.isFinite(savedStage) && savedStage >= 0
        ? savedStage
        : currentStage.id;

    if (animFrameId !== null) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
    displayCoins = coins;
    coinCountEl.textContent = String(coins);
    renderPlant(displayCoins);
  }

  function saveState() {
    if (!currentUser) return;
    localStorage.setItem(userKey(currentUser.uid, "coins"), String(coins));
    localStorage.setItem(
      userKey(currentUser.uid, "last_stage"),
      String(lastStageId)
    );
  }

  function animateToTarget() {
    if (animFrameId !== null) {
      cancelAnimationFrame(animFrameId);
    }

    const startVal = displayCoins;
    const targetVal = coins;
    const diff = targetVal - startVal;

    if (Math.abs(diff) < 0.01) {
      displayCoins = targetVal;
      renderPlant(displayCoins);
      animFrameId = null;
      return;
    }

    const duration = Math.min(850, Math.max(320, Math.abs(diff) * 45));
    const startTime = performance.now();

    function step(now) {
      const t = clamp((now - startTime) / duration, 0, 1);
      displayCoins = startVal + diff * easeOutCubic(t);
      renderPlant(displayCoins);

      if (t < 1) {
        animFrameId = requestAnimationFrame(step);
      } else {
        displayCoins = targetVal;
        renderPlant(displayCoins);
        animFrameId = null;
      }
    }

    animFrameId = requestAnimationFrame(step);
  }

  function pulsePlant() {
    if (!plantSvg) return;
    plantSvg.classList.remove("pulse");
    void plantSvg.offsetWidth;
    plantSvg.classList.add("pulse");
  }

  function setCoins(newCoins) {
    const prevCoins = coins;
    coins = Math.max(0, Math.round(newCoins));
    coinCountEl.textContent = String(coins);

    const newStage = getStageForCoins(coins);
    if (newStage.id > lastStageId) {
      lastStageId = newStage.id;
      const isComplete = newStage.id === STAGES[STAGES.length - 1].id;
      spawnCelebration(isComplete);
      showStageMessage(newStage.message, isComplete ? 5200 : 3800);
    } else if (newStage.id < lastStageId) {
      lastStageId = newStage.id;
    }

    if (coins > prevCoins) {
      pulsePlant();
    }

    saveState();
    animateToTarget();
  }

  // Expose helper for future real-action integrations
  window.ecoWaves = {
    getCoins: () => coins,
    setCoins,
    addCoins: (amount) => {
      setCoins(coins + amount);
    }
  };

  // --- Bill, Date, Results, Tips & Dashboard ---
  if (billDateInput) {
    billDateInput.value = getTodayISO();
  }

  function setEntryMode(mode) {
    const isUpload = mode === "upload";
    modeUploadBtn.classList.toggle("active", isUpload);
    modeManualBtn.classList.toggle("active", !isUpload);
    modeUploadBtn.setAttribute("aria-selected", String(isUpload));
    modeManualBtn.setAttribute("aria-selected", String(!isUpload));
    uploadPanel.hidden = !isUpload;
    manualPanel.hidden = isUpload;
  }

  modeUploadBtn.addEventListener("click", () => setEntryMode("upload"));
  modeManualBtn.addEventListener("click", () => setEntryMode("manual"));

  function populateActivitySelect(userCategory) {
    const entries = Object.entries(ACTIVITY_CONFIG).filter(([, cfg]) =>
      !userCategory || cfg.userCategories.includes(userCategory)
    );
    activitySelect.innerHTML = "";
    entries.forEach(([key, cfg]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `${cfg.icon} ${cfg.label}`;
      activitySelect.appendChild(opt);
    });
    updateUnitHint();
  }

  function updateUnitHint() {
    const cfg = ACTIVITY_CONFIG[activitySelect.value];
    activityUnitHint.textContent = cfg ? `(${cfg.unit})` : "";
  }

  activitySelect.addEventListener("change", updateUnitHint);

  function showCoinPopup(text = "+10 coins") {
    coinPopupEl.textContent = text;
    coinPopupEl.classList.add("show");
    setTimeout(() => {
      coinPopupEl.classList.remove("show");
    }, 1500);
  }

  function animateFlyingCoin(sourceEl, onArrive) {
    const targetRect = coinPill.getBoundingClientRect();
    const srcRect = sourceEl
      ? sourceEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 20, height: 20 };

    const startX = srcRect.left + srcRect.width - 28;
    const startY = srcRect.top + srcRect.height / 2 - 10;
    const endX = targetRect.left + 14;
    const endY = targetRect.top + 8;

    const coinEl = document.createElement("span");
    coinEl.className = "flying-coin";
    coinEl.textContent = "🪙";
    coinEl.style.left = `${startX}px`;
    coinEl.style.top = `${startY}px`;
    document.body.appendChild(coinEl);

    const anim = coinEl.animate(
      [
        { transform: "translate(0, 0) scale(0.9)", opacity: 1 },
        { transform: `translate(${(endX - startX) * 0.45}px, ${(endY - startY) * 0.45 - 36}px) scale(1.35)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.85)`, opacity: 0.9 }
      ],
      { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );

    anim.onfinish = () => {
      coinEl.remove();
      coinPill.classList.remove("bounce");
      void coinPill.offsetWidth;
      coinPill.classList.add("bounce");
      if (typeof onArrive === "function") onArrive();
    };
  }

  let pendingTip = null;

  function renderTips(type) {
    const tips = ACTIVITY_TIPS[type] || [];
    const completed = currentUser ? getCompletedTips(currentUser.uid) : [];
    tipsList.innerHTML = "";

    tips.forEach((tipText, idx) => {
      const tipId = `${type}_${idx}`;
      const isDone = completed.includes(tipId);

      const li = document.createElement("li");
      li.className = `tip-item${isDone ? " done" : ""}`;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "tip-checkbox";
      checkbox.id = `tip-cb-${tipId}`;
      checkbox.checked = isDone;
      checkbox.disabled = isDone;

      const label = document.createElement("label");
      label.className = "tip-label";
      label.setAttribute("for", checkbox.id);
      label.textContent = tipText;

      const rewardBadge = document.createElement("span");
      rewardBadge.className = isDone ? "tip-done-tag" : "tip-reward-pill";
      rewardBadge.textContent = isDone ? "Done +10 🪙" : "+10 🪙";

      checkbox.addEventListener("change", () => {
        if (!checkbox.checked) return;
        checkbox.checked = false;
        pendingTip = { tipId, tipText, li, checkbox, rewardBadge };
        tipConfirmText.textContent = tipText;
        tipConfirmModal.hidden = false;
      });

      li.appendChild(checkbox);
      li.appendChild(label);
      li.appendChild(rewardBadge);

      tipsList.appendChild(li);
    });
  }

  tipConfirmNo.addEventListener("click", () => {
    pendingTip = null;
    tipConfirmModal.hidden = true;
  });

  tipConfirmYes.addEventListener("click", () => {
    if (!pendingTip || !currentUser) {
      tipConfirmModal.hidden = true;
      return;
    }
    const { tipId, li, checkbox, rewardBadge } = pendingTip;
    const alreadyDone = getCompletedTips(currentUser.uid).includes(tipId);
    pendingTip = null;
    tipConfirmModal.hidden = true;
    if (alreadyDone) return;

    saveCompletedTip(currentUser.uid, tipId);
    checkbox.checked = true;
    checkbox.disabled = true;
    li.classList.add("done");
    rewardBadge.className = "tip-done-tag";
    rewardBadge.textContent = "Done +10 🪙";

    const prevStageId = lastStageId;
    setCoins(coins + 10);
    showCoinPopup("+10 coins");
    animateFlyingCoin(li);

    if (lastStageId > prevStageId) {
      const reached = STAGES.find((s) => s.id === lastStageId);
      const stageMsg = reached && reached.message ? ` ${reached.message}` : "";
      showStageMessage(`Congratulations! You earned 10 coins!${stageMsg}`, 4600);
    } else {
      showStageMessage("Congratulations! You earned 10 coins!", 3600);
    }
  });

  function showCalculationResult(type, amount) {
    const cfg = ACTIVITY_CONFIG[type];
    if (!cfg || !Number.isFinite(amount) || amount <= 0) return;

    const co2Used = amount * cfg.value;
    const co2Saved = Math.max(0, cfg.baseline - co2Used);
    const date = (billDateInput && billDateInput.value) || getTodayISO();

    let levelText = "Low";
    let levelClass = "level-low";
    if (co2Used > cfg.baseline * 1.15) {
      levelText = "High";
      levelClass = "level-high";
    } else if (co2Used > cfg.baseline * 0.7) {
      levelText = "Medium";
      levelClass = "level-medium";
    }

    recordActivity({
      type,
      label: cfg.label,
      category: cfg.category,
      amount,
      unit: cfg.unit,
      co2Used,
      co2Saved,
      date,
      at: Date.now()
    });

    resultIcon.textContent = cfg.icon;
    resultActivityName.textContent = `${cfg.label} (${amount} ${cfg.unit})`;
    resultCategory.textContent = `${cfg.category} • ${date}`;
    resultLevel.textContent = levelText;
    resultLevel.className = `level-badge ${levelClass}`;
    resultUsed.textContent = `${co2Used.toFixed(2)} kg`;
    resultSaved.textContent = `${co2Saved.toFixed(2)} kg`;

    renderTips(type);
    dataCard.hidden = true;
    appScene.classList.add("split-mode");
    resultCard.hidden = false;
  }

  addAnotherBillBtn.addEventListener("click", () => {
    appScene.classList.remove("split-mode");
    resultCard.hidden = true;
    dataCard.hidden = false;
    activityAmountInput.value = "";
    scanConfirmBox.hidden = true;
    scanFallbackMsg.hidden = true;
  });

  manualPanel.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = activitySelect.value;
    const amount = Number.parseFloat(activityAmountInput.value);
    if (!type || !Number.isFinite(amount) || amount <= 0) {
      activityAmountInput.focus();
      return;
    }
    showCalculationResult(type, amount);
  });

  // Bill OCR (image + PDF)
  function detectBillTypeAndAmount(text) {
    const lower = (text || "").toLowerCase();
    let detectedType = "electricity_units";
    if (/\b(gas|lpg|cylinder|png|cooking)\b/.test(lower)) {
      detectedType = "cooking_gas_kg";
    } else if (/\b(fuel|petrol|diesel|litre|liter|ltr)\b/.test(lower)) {
      detectedType = "fuel_liters";
    }

    const unitMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:kwh|units?|kg|liters?|litres?|ltrs?)\b/);
    if (unitMatch) {
      return { type: detectedType, amount: Number.parseFloat(unitMatch[1]) };
    }

    const numMatches = (text || "").match(/\b\d{1,5}(?:\.\d{1,2})?\b/g) || [];
    const nums = numMatches.map(Number).filter((n) => Number.isFinite(n) && n > 0 && n < 50000);
    return {
      type: detectedType,
      amount: nums.length ? nums[0] : null
    };
  }

  async function extractTextFromFile(file) {
    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        let fullText = "";
        const pages = Math.min(pdf.numPages, 2);
        for (let i = 1; i <= pages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          fullText += " " + content.items.map((item) => item.str).join(" ");
        }
        if (fullText.trim()) return fullText;
      }
    }

    if (window.Tesseract) {
      const res = await window.Tesseract.recognize(file, "eng");
      return res && res.data ? res.data.text : "";
    }
    return "";
  }

  billFileInput.addEventListener("change", async () => {
    const file = billFileInput.files && billFileInput.files[0];
    if (!file) return;

    scanConfirmBox.hidden = true;
    scanFallbackMsg.hidden = true;
    scanLoading.hidden = false;

    try {
      const text = await extractTextFromFile(file);
      const { type, amount } = detectBillTypeAndAmount(text);

      if (amount && amount > 0) {
        scanFoundText.textContent = "We found these bill details. Edit if needed:";
        scanAmountInput.value = String(amount);
        scanTypeSelect.value = type;
        scanConfirmBox.hidden = false;
      } else {
        scanFallbackMsg.textContent = "Could not read the amount automatically. Please enter it below.";
        scanFallbackMsg.hidden = false;
        setEntryMode("manual");
      }
    } catch {
      scanFallbackMsg.textContent = "Could not scan that file. Please enter your activity below.";
      scanFallbackMsg.hidden = false;
      setEntryMode("manual");
    } finally {
      scanLoading.hidden = true;
      billFileInput.value = "";
    }
  });

  scanConfirmBtn.addEventListener("click", () => {
    const type = scanTypeSelect.value;
    const amount = Number.parseFloat(scanAmountInput.value);
    if (!Number.isFinite(amount) || amount <= 0) {
      scanAmountInput.focus();
      return;
    }
    scanConfirmBox.hidden = true;
    showCalculationResult(type, amount);
  });

  // Dashboard with Chart.js
  let categoryChartInst = null;
  let tasksChartInst = null;
  let timelineChartInst = null;

  function renderDashboard() {
    if (!currentUser) return;
    const activities = getActivities(currentUser.uid);
    const completedTips = getCompletedTips(currentUser.uid);

    let totalUsed = 0;
    let totalSaved = 0;
    const byCategory = {};
    const byDate = {};

    activities.forEach((act) => {
      const used = Number(act.co2Used) || 0;
      const saved = Number(act.co2Saved) || 0;
      totalUsed += used;
      totalSaved += saved;

      const cat = act.category || "Other";
      byCategory[cat] = (byCategory[cat] || 0) + used;

      const dateKey = act.date || getTodayISO();
      if (!byDate[dateKey]) byDate[dateKey] = { used: 0, saved: 0 };
      byDate[dateKey].used += used;
      byDate[dateKey].saved += saved;
    });

    dashTotalUsed.textContent = `${totalUsed.toFixed(1)} kg`;
    dashTotalSaved.textContent = `${totalSaved.toFixed(1)} kg`;
    dashTipsCount.textContent = String(completedTips.length);
    dashCoins.textContent = String(coins);

    if (categoryChartInst) {
      categoryChartInst.destroy();
      categoryChartInst = null;
    }
    if (tasksChartInst) {
      tasksChartInst.destroy();
      tasksChartInst = null;
    }
    if (timelineChartInst) {
      timelineChartInst.destroy();
      timelineChartInst = null;
    }

    const totalPossibleTasks = Object.values(ACTIVITY_TIPS).reduce((sum, arr) => sum + arr.length, 0) || 1;
    const doneTasks = completedTips.length;
    const taskPct = Math.min(100, Math.round((doneTasks / totalPossibleTasks) * 100));
    dashTasksPct.textContent = `${taskPct}%`;
    dashTasksSub.textContent = `${doneTasks} done`;

    if (window.Chart) {
      // 1. Doughnut chart: CO2 by category
      const catEntries = Object.entries(byCategory);
      if (catEntries.length === 0) {
        dashCategoryCanvas.hidden = true;
        dashCategoryEmpty.hidden = false;
      } else {
        dashCategoryCanvas.hidden = false;
        dashCategoryEmpty.hidden = true;
        categoryChartInst = new window.Chart(dashCategoryCanvas, {
          type: "doughnut",
          data: {
            labels: catEntries.map(([cat]) => cat),
            datasets: [
              {
                data: catEntries.map(([, val]) => Number(val.toFixed(2))),
                backgroundColor: ["#2d6a4f", "#52b788", "#95d5b2", "#f4a261", "#e76f51"],
                borderWidth: 2,
                borderColor: "#ffffff"
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "60%",
            plugins: {
              legend: {
                position: "bottom",
                labels: { boxWidth: 10, font: { size: 11 } }
              }
            }
          }
        });
      }

      // 2. Progress ring: Tasks completed
      tasksChartInst = new window.Chart(dashTasksCanvas, {
        type: "doughnut",
        data: {
          labels: ["Completed", "Remaining"],
          datasets: [
            {
              data: [doneTasks, Math.max(0, totalPossibleTasks - doneTasks)],
              backgroundColor: ["#2d6a4f", "rgba(45, 106, 79, 0.14)"],
              borderWidth: 0
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "74%",
          plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
          }
        }
      });

      // 3. Bar chart: CO2 used vs CO2 saved over dates
      const sortedDates = Object.keys(byDate).sort();
      if (sortedDates.length === 0) {
        dashTimelineCanvas.hidden = true;
        dashTimelineEmpty.hidden = false;
      } else {
        dashTimelineCanvas.hidden = false;
        dashTimelineEmpty.hidden = true;
        timelineChartInst = new window.Chart(dashTimelineCanvas, {
          type: "bar",
          data: {
            labels: sortedDates,
            datasets: [
              {
                label: "CO2 used (kg)",
                data: sortedDates.map((d) => Number(byDate[d].used.toFixed(2))),
                backgroundColor: "rgba(231, 111, 81, 0.85)",
                borderRadius: 6
              },
              {
                label: "CO2 saved (kg)",
                data: sortedDates.map((d) => Number(byDate[d].saved.toFixed(2))),
                backgroundColor: "rgba(45, 106, 79, 0.88)",
                borderRadius: 6
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: { beginAtZero: true, grid: { color: "rgba(0,0,0,0.06)" } },
              x: { grid: { display: false } }
            },
            plugins: {
              legend: {
                position: "bottom",
                labels: { boxWidth: 10, font: { size: 11 } }
              }
            }
          }
        });
      }
    }

    dashActivities.innerHTML = "";
    if (activities.length === 0) {
      dashActivities.innerHTML = `<li class="dash-empty">Your logged bills and activities will appear here.</li>`;
    } else {
      [...activities].reverse().forEach((act) => {
        const li = document.createElement("li");
        li.className = "dash-activity-item";
        const dateStr = act.date || new Date(act.at || Date.now()).toLocaleDateString();
        li.innerHTML = `
          <div class="dash-activity-meta">
            <strong>${act.label || act.type} (${act.amount} ${act.unit || ""})</strong>
            <span class="dash-activity-date">${dateStr}</span>
          </div>
          <strong>${(Number(act.co2Used) || 0).toFixed(2)} kg</strong>
        `;
        dashActivities.appendChild(li);
      });
    }
  }

  openDashboardBtn.addEventListener("click", () => {
    renderDashboard();
    dashboardModal.hidden = false;
  });

  closeDashboardBtn.addEventListener("click", () => {
    dashboardModal.hidden = true;
  });

  dashboardModal.addEventListener("click", (e) => {
    if (e.target === dashboardModal) {
      dashboardModal.hidden = true;
    }
  });

  // --- Auth & Category UI helpers ---
  function showAuthMessage(text, type = "error") {
    if (!text) {
      authMessageEl.hidden = true;
      authMessageEl.textContent = "";
      authMessageEl.className = "auth-message";
      return;
    }
    authMessageEl.textContent = text;
    authMessageEl.className = `auth-message ${type}`;
    authMessageEl.hidden = false;
  }

  function setButtonLoading(btn, isLoading, loadingText, defaultText) {
    btn.disabled = isLoading;
    btn.textContent = isLoading ? loadingText : defaultText;
  }

  function getFriendlyAuthError(err) {
    const code = err && err.code ? err.code : "";
    switch (code) {
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/user-disabled":
        return "This account has been disabled.";
      case "auth/user-not-found":
        return "No account found with that email.";
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "Incorrect email or password. Please try again.";
      case "auth/email-already-in-use":
        return "An account with this email already exists.";
      case "auth/weak-password":
        return "Password should be at least 6 characters.";
      case "auth/too-many-requests":
        return "Too many attempts. Please wait a moment and try again.";
      case "auth/network-request-failed":
        return "Network error. Please check your connection and try again.";
      case "auth/operation-not-allowed":
        return "This sign-in method is not enabled in Firebase Console yet.";
      default:
        return err && err.message ? err.message : "Something went wrong. Please try again.";
    }
  }

  // Email / Password Create Account or Sign In
  emailAuthForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    showAuthMessage("");

    const name = authNameInput.value.trim();
    const email = authEmailInput.value.trim();
    const password = authPasswordInput.value;

    if (!name) {
      showAuthMessage("Please enter your username.", "error");
      authNameInput.focus();
      return;
    }
    if (!email) {
      showAuthMessage("Please enter your email address.", "error");
      authEmailInput.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAuthMessage("Please enter a valid email address.", "error");
      authEmailInput.focus();
      return;
    }
    if (!password) {
      showAuthMessage("Please enter your password.", "error");
      authPasswordInput.focus();
      return;
    }
    if (password.length < 6) {
      showAuthMessage("Password should be at least 6 characters.", "error");
      authPasswordInput.focus();
      return;
    }

    setButtonLoading(emailSubmitBtn, true, "Please wait...", "Continue");
    try {
      const cred = await auth.createUserWithEmailAndPassword(email, password);
      await cred.user.updateProfile({ displayName: name });
      userNameEl.textContent = name;
    } catch (err) {
      if (err && err.code === "auth/email-already-in-use") {
        try {
          const cred = await auth.signInWithEmailAndPassword(email, password);
          if (name && cred.user && cred.user.displayName !== name) {
            await cred.user.updateProfile({ displayName: name });
          }
          userNameEl.textContent = name || (cred.user && cred.user.displayName) || email;
        } catch (signInErr) {
          showAuthMessage(getFriendlyAuthError(signInErr), "error");
        }
      } else {
        showAuthMessage(getFriendlyAuthError(err), "error");
      }
    } finally {
      setButtonLoading(emailSubmitBtn, false, "Please wait...", "Continue");
    }
  });

  // Category selection (always shown on login/refresh, then goes to Upload bill / Enter activity)
  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!currentUser) return;
      const category = btn.getAttribute("data-category");
      if (!category) return;

      categoryBtns.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");

      saveCategory(currentUser.uid, category);
      populateActivitySelect(category);

      setTimeout(() => {
        categoryScreen.hidden = true;
        topLeft.hidden = false;
        topRight.hidden = false;
        floatingWorkspace.hidden = false;
        dataCard.hidden = false;
        resultCard.hidden = true;
        appScene.classList.remove("split-mode");
        renderPlant(coins);
      }, 220);
    });
  });

  // Log out
  logoutBtn.addEventListener("click", async () => {
    logoutBtn.disabled = true;
    try {
      if (toastTimer) clearTimeout(toastTimer);
      stageToastEl.classList.remove("visible");
      await auth.signOut();
    } finally {
      logoutBtn.disabled = false;
    }
  });

  // Auth state listener (persists login across refreshes, always shows Category screen after login)
  auth.onAuthStateChanged((user) => {
    currentUser = user;
    appScene.classList.remove("split-mode");

    if (!user) {
      topLeft.hidden = true;
      topRight.hidden = true;
      floatingWorkspace.hidden = true;
      categoryScreen.hidden = true;
      resultCard.hidden = true;
      dashboardModal.hidden = true;
      tipConfirmModal.hidden = true;
      authScreen.hidden = false;
      emailAuthForm.reset();
      showAuthMessage("");
      categoryBtns.forEach((b) => b.classList.remove("selected"));
      renderPlant(18);
      return;
    }

    const displayName = user.displayName || user.email || "Friend";
    userNameEl.textContent = displayName;

    loadState(user.uid);
    authScreen.hidden = true;
    topLeft.hidden = true;
    topRight.hidden = true;
    floatingWorkspace.hidden = true;
    resultCard.hidden = true;
    dataCard.hidden = false;

    const savedCategory = getSavedCategory(user.uid);
    categoryBtns.forEach((b) => {
      b.classList.toggle("selected", b.getAttribute("data-category") === savedCategory);
    });
    renderPlant(18);
    categoryScreen.hidden = false;
  });
})();
