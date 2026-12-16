(function () {
  "use strict";

  const STORAGE_KEY = "coachdusty_state_v1";
  const LEGACY_STORAGE_KEY = "iron_and_fuel_state_v1";
  const SYNC_STORAGE_KEY = "coachdusty_sync_v1";
  const LEGACY_SYNC_STORAGE_KEY = "iron_and_fuel_sync_v1";
  const SYNC_GIST_FILENAME = "dusty-sync.json";
  const LEGACY_SYNC_FILENAMES = ["coachdusty-sync.json", "iron-and-fuel-sync.json"];
  const {
    STARTER_WEIGHTS_KG,
    GOAL_WEIGHTS_KG,
    ACCESSORY_WEIGHTS_KG,
    PROGRAM_DAYS,
    EXERCISE_ANIMATIONS,
    FORM_GUIDES,
    ONION_GARLIC_SWAPS,
    RECIPES
  } = window.APP_DATA;

  const DEFAULT_STATE = {
    unit: "kg",
    theme: "light",
    activeTab: "home",
    activeDay: "A",
    nextDay: "A",
    rampMode: "steady",
    targetsVersion: 2,
    bannerRecipeIdx: 0,
    bannerDateKey: "",
    weights: { ...STARTER_WEIGHTS_KG },
    goalWeights: { ...GOAL_WEIGHTS_KG },
    accessoryWeights: { ...ACCESSORY_WEIGHTS_KG },
    history: [],
    shoppingList: [],
    dustyWalks: [],
    reformerSessions: [],
    cycleRides: [],
    gymClasses: [],
    favoriteRecipes: [],
    savedFavoriteObjects: {},
    dislikedRecipes: [],
    dislikedTitles: [],
    mealFilter: "all",
    recipeFilter: "all",
    recipeSearch: "",
    updatedAt: ""
  };

  let state = loadState();
  let syncConfig = loadSyncConfig();
  let syncUiState = { status: syncConfig.token ? "connected" : "idle", errorMsg: "" };
  let syncPushTimer = null;
  let syncInFlight = false;
  let lastPullCheckMs = 0;
  let draftSets = {}; // keyed by `${day}:${exId}` -> [{ weight, reps, done }]
  let draftMeta = {}; // keyed by `${day}` -> { warmupDone: [], conditioningDone: false }
  let timerState = {
    mode: "rest", // rest | emom | interval
    totalSec: 120,
    remainingSec: 120,
    round: 1,
    totalRounds: 1,
    workSec: 40,
    restSec: 20,
    phase: "work", // work | rest
    running: false,
    intervalId: null
  };

  // ---------- Storage & Helpers ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return structuredCloneCompat(DEFAULT_STATE);
      return sanitizeMergedState(JSON.parse(raw));
    } catch {
      return structuredCloneCompat(DEFAULT_STATE);
    }
  }

  function loadSyncConfig() {
    try {
      const raw = localStorage.getItem(SYNC_STORAGE_KEY) || localStorage.getItem(LEGACY_SYNC_STORAGE_KEY);
      if (!raw) return { token: "", gistId: "", lastSyncedAt: "" };
      const parsed = JSON.parse(raw);
      return {
        token: typeof parsed.token === "string" ? parsed.token.trim() : "",
        gistId: typeof parsed.gistId === "string" ? parsed.gistId.trim() : "",
        lastSyncedAt: typeof parsed.lastSyncedAt === "string" ? parsed.lastSyncedAt : ""
      };
    } catch {
      return { token: "", gistId: "", lastSyncedAt: "" };
    }
  }

  function saveSyncConfig() {
    localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(syncConfig));
  }

  function sanitizeMergedState(parsed) {
    const validDay = (d) => (d === "A" || d === "B" ? d : "A");
    const needsV2TargetGoals = (parsed.targetsVersion || 1) < 2;
    return {
      ...structuredCloneCompat(DEFAULT_STATE),
      ...parsed,
      targetsVersion: 2,
      activeDay: validDay(parsed.activeDay),
      nextDay: validDay(parsed.nextDay),
      weights: { ...STARTER_WEIGHTS_KG, ...(parsed.weights || {}) },
      goalWeights: needsV2TargetGoals ? { ...GOAL_WEIGHTS_KG } : { ...GOAL_WEIGHTS_KG, ...(parsed.goalWeights || {}) },
      accessoryWeights: { ...ACCESSORY_WEIGHTS_KG, ...(parsed.accessoryWeights || {}) },
      history: Array.isArray(parsed.history) ? parsed.history : [],
      shoppingList: Array.isArray(parsed.shoppingList) ? parsed.shoppingList : [],
      dustyWalks: Array.isArray(parsed.dustyWalks) ? parsed.dustyWalks : [],
      reformerSessions: Array.isArray(parsed.reformerSessions) ? parsed.reformerSessions : [],
      cycleRides: Array.isArray(parsed.cycleRides) ? parsed.cycleRides : [],
      gymClasses: Array.isArray(parsed.gymClasses) ? parsed.gymClasses : [],
      favoriteRecipes: Array.isArray(parsed.favoriteRecipes) ? parsed.favoriteRecipes : [],
      savedFavoriteObjects:
        parsed.savedFavoriteObjects && typeof parsed.savedFavoriteObjects === "object" ? parsed.savedFavoriteObjects : {},
      dislikedRecipes: Array.isArray(parsed.dislikedRecipes) ? parsed.dislikedRecipes : [],
      dislikedTitles: Array.isArray(parsed.dislikedTitles) ? parsed.dislikedTitles : [],
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : ""
    };
  }

  function structuredCloneCompat(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState(options = {}) {
    if (!options.skipTimestamp) {
      state.updatedAt = new Date().toISOString();
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (!options.skipSyncPush && syncConfig.token) {
      scheduleSyncPush();
    }
  }

  function toDisplayWeight(kgVal, isBarbell = true) {
    if (state.unit === "lb") {
      return Math.round((kgVal * 2.20462) / 2.5) * 2.5;
    }
    if (!isBarbell) {
      return Math.round(kgVal * 2) / 2;
    }
    return Math.round(kgVal / 1.25) * 1.25;
  }

  function toKgWeight(displayVal, fallbackKg = 20) {
    const num = parseFloat(displayVal);
    if (Number.isNaN(num) || num <= 0) return fallbackKg;
    if (state.unit === "lb") {
      return num / 2.20462;
    }
    return num;
  }

  function roundStep(kgVal, isBarbell = true) {
    if (state.unit === "lb") {
      const lbs = isBarbell
        ? Math.round((kgVal * 2.20462) / 5) * 5
        : Math.round((kgVal * 2.20462) / 2.5) * 2.5;
      return Math.max(isBarbell ? 45 : 5, lbs);
    }
    if (!isBarbell) {
      return Math.max(2, Math.round(kgVal * 2) / 2);
    }
    const kgs = Math.round(kgVal / 2.5) * 2.5;
    return Math.max(20, kgs);
  }

  function formatWeight(kgVal, isBarbell = true) {
    return `${toDisplayWeight(kgVal, isBarbell)} ${state.unit}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ---------- Theme & Units ----------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    if (state.theme === "dark") {
      sun.classList.add("hidden");
      moon.classList.remove("hidden");
    } else {
      sun.classList.remove("hidden");
      moon.classList.add("hidden");
    }
  }

  function syncUnitLabels() {
    document.querySelectorAll(".unit-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.unit === state.unit);
    });
    document.querySelectorAll(".unit-label").forEach((el) => {
      el.textContent = state.unit;
    });
  }

  // ---------- Navigation ----------
  function switchTab(tabName, persist = true) {
    state.activeTab = tabName;
    if (persist) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });
    document.querySelectorAll(".nav-btn, .mobile-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    const banner = document.getElementById("recipe-banner");
    if (banner) {
      banner.classList.toggle("hidden", tabName !== "recipes" && tabName !== "shop");
    }

    if (tabName === "recipes" || tabName === "shop") {
      refreshDailyRecipesIfNeeded();
    }

    if (tabName === "home") {
      renderHomeTab();
    } else if (tabName === "lifts") {
      renderLiftsTab();
    } else if (tabName === "calendar") {
      renderCalendarTab();
    } else if (tabName === "cycle") {
      renderCycleTab();
    } else if (tabName === "dusty") {
      renderDustyTab();
    } else if (tabName === "recipes") {
      renderRecipesTab();
    } else if (tabName === "shop") {
      renderShopTab();
    } else if (tabName === "train") {
      renderTrainTab();
    }
  }

  function refreshDailyRecipesIfNeeded() {
    if (
      typeof window.APP_DATA.getEffectiveBatchDateStr !== "function" ||
      typeof window.APP_DATA.generateDailyRecipesForDate !== "function"
    ) {
      return;
    }
    const targetDate = window.APP_DATA.getEffectiveBatchDateStr();
    if (window.APP_DATA.RECIPES_BATCH_DATE !== targetDate) {
      const fresh = window.APP_DATA.generateDailyRecipesForDate(targetDate);
      RECIPES.splice(0, RECIPES.length, ...fresh);
      window.APP_DATA.RECIPES_BATCH_DATE = targetDate;
      renderBanner();
      if (state.activeTab === "recipes") renderRecipesTab();
    }
  }

  // ---------- Recipe Spotlight Banner ----------
  function getNonDislikedRecipes() {
    const active = RECIPES.filter((r) => !isDislikedRecipe(r.id));
    return active.length > 0 ? active : RECIPES;
  }

  function getCurrentBannerRecipe() {
    const list = getNonDislikedRecipes();
    const todayKey = toDateKey(new Date());
    if (state.bannerDateKey !== todayKey) {
      state.bannerDateKey = todayKey;
      const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
      state.bannerRecipeIdx = dayOfYear % list.length;
      saveState();
    }
    const idx = ((state.bannerRecipeIdx % list.length) + list.length) % list.length;
    return list[idx];
  }

  function renderBanner() {
    const recipe = getCurrentBannerRecipe();
    document.getElementById("banner-recipe-title").textContent = recipe.title;
    document.getElementById("banner-recipe-meta").innerHTML =
      `<strong>${recipe.protein}g Protein</strong> · ${recipe.calories} kcal · ${recipe.prepMin} min · Swap: ${escapeHtml(recipe.swapNote)}`;
    const bannerFavBtn = document.getElementById("banner-fav-btn");
    if (bannerFavBtn) {
      const saved = isFavoriteRecipe(recipe.id);
      bannerFavBtn.textContent = saved ? "♥ Saved Favourite" : "☆ Save Favourite";
    }
  }

  // ---------- Train Tab (Workout Checklist) ----------
  function getExerciseTargetKg(ex) {
    if (ex.liftKey) {
      return (state.weights[ex.liftKey] || STARTER_WEIGHTS_KG[ex.liftKey]) * ex.multiplier;
    }
    if (state.accessoryWeights && state.accessoryWeights[ex.id] !== undefined) {
      return state.accessoryWeights[ex.id];
    }
    return ex.fixedKg || 20;
  }

  function ensureDraftSets(dayKey) {
    const day = PROGRAM_DAYS[dayKey];
    day.exercises.forEach((ex) => {
      const key = `${dayKey}:${ex.id}`;
      const targetKg = getExerciseTargetKg(ex);
      const targetDisplay = roundStep(targetKg, ex.isBarbell !== false);
      if (!draftSets[key]) {
        draftSets[key] = Array.from({ length: ex.sets }, () => ({
          weight: targetDisplay,
          reps: ex.reps,
          done: false
        }));
      }
    });
    if (!draftMeta[dayKey]) {
      draftMeta[dayKey] = {
        warmupDone: day.warmup.map(() => false),
        conditioningDone: false
      };
    }
  }

  function resetDraftSetsForDay(dayKey) {
    const day = PROGRAM_DAYS[dayKey];
    day.exercises.forEach((ex) => {
      delete draftSets[`${dayKey}:${ex.id}`];
    });
    delete draftMeta[dayKey];
  }

  function getTargetDiffInfo(actualDisplay, targetDisplay, hasDone) {
    const diff = Math.round((actualDisplay - targetDisplay) * 100) / 100;
    if (!hasDone && diff === 0) {
      return { diff: 0, text: `Target ${targetDisplay} ${state.unit}`, cls: "diff-neutral" };
    }
    if (diff === 0) {
      return { diff: 0, text: `Hit Target (${targetDisplay} ${state.unit}) ✓`, cls: "diff-hit" };
    }
    if (diff > 0) {
      return { diff, text: `+${diff} ${state.unit} vs Target`, cls: "diff-ahead" };
    }
    return { diff, text: `${diff} ${state.unit} vs Target`, cls: "diff-under" };
  }

  function getExerciseActualDisplay(sets) {
    const doneSets = sets.filter((s) => s.done);
    const activeSets = doneSets.length > 0 ? doneSets : sets;
    if (activeSets.length === 0) return 0;
    return Math.max(...activeSets.map((s) => Number(s.weight) || 0));
  }

  function getSessionsThisWeekCount() {
    const now = new Date();
    const dayOfWeek = (now.getDay() + 6) % 7; // Mon = 0 .. Sun = 6
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);
    return state.history.filter((h) => new Date(h.date) >= weekStart).length;
  }

  function computeChecklistProgress(dayKey) {
    const day = PROGRAM_DAYS[dayKey];
    const meta = draftMeta[dayKey] || { warmupDone: [], conditioningDone: false };
    let total = day.warmup.length + 1;
    let done = meta.warmupDone.filter(Boolean).length + (meta.conditioningDone ? 1 : 0);
    day.exercises.forEach((ex) => {
      const sets = draftSets[`${dayKey}:${ex.id}`] || [];
      total += sets.length;
      done += sets.filter((s) => s.done).length;
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function renderCoachDustySvg(variant = "weights") {
    if (variant === "chef") {
      return `
      <svg viewBox="0 0 92 64" width="70" height="48" aria-hidden="true">
        <g class="dog-wag-tail"><path d="M18 44 Q9 36 13 30" fill="none" stroke="#5c341d" stroke-width="4" stroke-linecap="round"/></g>
        <!-- Pot & Rising Steam -->
        <path d="M68 30 Q71 25 68 20" fill="none" stroke="#1e6f78" stroke-width="1.8" stroke-linecap="round" class="dog-steam-1"/>
        <path d="M74 28 Q77 23 74 18" fill="none" stroke="#d9532f" stroke-width="1.8" stroke-linecap="round" class="dog-steam-2"/>
        <rect x="61" y="38" width="20" height="14" rx="4" fill="#1e6f78"/>
        <line x1="59" y1="38" x2="83" y2="38" stroke="#261d17" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="65" y1="38" x2="72" y2="25" stroke="#b46a2c" stroke-width="3" stroke-linecap="round" class="dog-chef-spoon"/>
        <!-- Body -->
        <rect x="20" y="34" width="36" height="16" rx="8" fill="#6d3e23"/>
        <ellipse cx="38" cy="44" rx="11" ry="5" fill="#d98a42" opacity="0.85"/>
        <rect x="24" y="48" width="6" height="9" rx="3" fill="#d98a42"/>
        <rect x="46" y="48" width="6" height="9" rx="3" fill="#d98a42"/>
        <circle cx="52" cy="28" r="9" fill="#6d3e23"/>
        <rect x="55" y="25" width="12" height="6.5" rx="3.2" fill="#d98a42"/>
        <circle cx="67" cy="27" r="2" fill="#1e1815"/>
        <ellipse cx="47" cy="30" rx="3.4" ry="6.5" transform="rotate(14 47 30)" fill="#4a2815" class="dog-ear-bob"/>
        <!-- Tall White Chef Hat -->
        <path d="M44 21 C41 12, 49 9, 52 12 C55 9, 63 12, 60 21 Z" fill="#fffdf8" stroke="#ddd2bc" stroke-width="1.5"/>
        <rect x="45" y="19" width="14" height="4" rx="1.5" fill="#d9532f"/>
      </svg>`;
    }
    if (variant === "shop") {
      return `
      <svg viewBox="0 0 100 64" width="76" height="48" aria-hidden="true">
        <g class="dog-wag-tail"><path d="M12 44 Q5 35 9 29" fill="none" stroke="#5c341d" stroke-width="4" stroke-linecap="round"/></g>
        <!-- Rolling Grocery Trolley with Fresh Greens -->
        <g class="dog-trolley-roll">
          <ellipse cx="77" cy="24" rx="5" ry="7" fill="#2a7b5c"/>
          <ellipse cx="83" cy="25" rx="4" ry="6" fill="#43aa83"/>
          <path d="M62 27 H90 L86 44 H65 Z" fill="none" stroke="#1e6f78" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="69" y1="27" x2="70" y2="44" stroke="#1e6f78" stroke-width="1.5"/>
          <line x1="76" y1="27" x2="76" y2="44" stroke="#1e6f78" stroke-width="1.5"/>
          <line x1="83" y1="27" x2="82" y2="44" stroke="#1e6f78" stroke-width="1.5"/>
          <path d="M57 22 H62 L65 44" fill="none" stroke="#d9532f" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="68" cy="51" r="3.5" fill="#261d17"/>
          <circle cx="84" cy="51" r="3.5" fill="#261d17"/>
        </g>
        <!-- Body pushing trolley -->
        <rect x="14" y="34" width="36" height="15" rx="7.5" fill="#6d3e23"/>
        <ellipse cx="32" cy="43" rx="11" ry="5" fill="#d98a42" opacity="0.85"/>
        <rect x="18" y="47" width="6" height="9" rx="3" fill="#d98a42"/>
        <rect x="40" y="47" width="6" height="9" rx="3" fill="#d98a42"/>
        <circle cx="46" cy="27" r="8.5" fill="#6d3e23"/>
        <rect x="49" y="24" width="12" height="6" rx="3" fill="#d98a42"/>
        <circle cx="61" cy="26" r="1.9" fill="#1e1815"/>
        <ellipse cx="42" cy="29" rx="3.4" ry="6.5" transform="rotate(14 42 29)" fill="#4a2815" class="dog-ear-bob"/>
        <path d="M39 31 L50 31 L44.5 39 Z" fill="#d9532f"/>
      </svg>`;
    }
    if (variant === "lifts") {
      return `
      <svg viewBox="0 0 92 64" width="70" height="48" aria-hidden="true">
        <g class="dog-wag-tail"><path d="M14 45 Q6 37 10 30" fill="none" stroke="#5c341d" stroke-width="4" stroke-linecap="round"/></g>
        <!-- Animated Deadlift Pull + Gold Trophy -->
        <g class="dog-deadlift-pull">
          <line x1="48" y1="45" x2="86" y2="45" stroke="#5b524a" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="51" cy="45" r="7" fill="#d9532f"/>
          <circle cx="83" cy="45" r="7" fill="#d9532f"/>
          <rect x="16" y="31" width="36" height="15" rx="7.5" fill="#6d3e23"/>
          <ellipse cx="34" cy="40" rx="11" ry="4.8" fill="#d98a42" opacity="0.85"/>
          <circle cx="48" cy="24" r="8.5" fill="#6d3e23"/>
          <rect x="51" y="21" width="12" height="6" rx="3" fill="#d98a42"/>
          <circle cx="63" cy="23" r="1.9" fill="#1e1815"/>
          <ellipse cx="43" cy="26" rx="3.3" ry="6.4" transform="rotate(14 43 26)" fill="#4a2815" class="dog-ear-bob"/>
          <rect x="40" y="17" width="15" height="3.2" rx="1.6" fill="#1e6f78"/>
        </g>
        <rect x="20" y="47" width="6" height="9" rx="3" fill="#d98a42"/>
        <rect x="42" y="47" width="6" height="9" rx="3" fill="#d98a42"/>
      </svg>`;
    }
    if (variant === "calendar") {
      return `
      <svg viewBox="0 0 92 64" width="70" height="48" aria-hidden="true">
        <g class="dog-wag-tail"><path d="M16 44 Q8 35 12 29" fill="none" stroke="#5c341d" stroke-width="4" stroke-linecap="round"/></g>
        <!-- Coach Whistle + Clipboard -->
        <rect x="66" y="31" width="16" height="21" rx="2.5" fill="#fffdf8" stroke="#1e6f78" stroke-width="2"/>
        <line x1="70" y1="38" x2="78" y2="38" stroke="#2a7b5c" stroke-width="2" stroke-linecap="round"/>
        <line x1="70" y1="43" x2="76" y2="43" stroke="#d9532f" stroke-width="2" stroke-linecap="round"/>
        <rect x="18" y="34" width="38" height="16" rx="8" fill="#6d3e23"/>
        <ellipse cx="37" cy="44" rx="12" ry="5" fill="#d98a42" opacity="0.85"/>
        <rect x="22" y="48" width="6" height="9" rx="3" fill="#d98a42"/>
        <rect x="45" y="48" width="6" height="9" rx="3" fill="#d98a42"/>
        <circle cx="52" cy="27" r="9" fill="#6d3e23"/>
        <rect x="55" y="24" width="13" height="6.5" rx="3.2" fill="#d98a42"/>
        <circle cx="68" cy="26" r="2" fill="#1e1815"/>
        <ellipse cx="47" cy="29" rx="3.5" ry="6.8" transform="rotate(14 47 29)" fill="#4a2815" class="dog-ear-bob"/>
        <!-- Coach Headband & Whistle -->
        <rect x="44" y="20" width="16" height="3.5" rx="1.7" fill="#d9532f"/>
        <circle cx="54" cy="36" r="2.6" fill="#d99a1c"/>
      </svg>`;
    }
    if (variant === "cycle") {
      return `
      <svg viewBox="0 0 96 64" width="74" height="48" aria-hidden="true">
        <circle cx="24" cy="46" r="11" fill="none" stroke="#1e6f78" stroke-width="2.5" class="dog-bike-wheel"/>
        <circle cx="72" cy="46" r="11" fill="none" stroke="#1e6f78" stroke-width="2.5" class="dog-bike-wheel"/>
        <path d="M24 46 L46 32 L72 46 M46 32 L46 46 L24 46 M64 25 L72 46" fill="none" stroke="#d9532f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="dog-wag-tail"><path d="M26 27 Q17 19 21 13" fill="none" stroke="#5c341d" stroke-width="3.6" stroke-linecap="round"/></g>
        <rect x="26" y="21" width="32" height="13" rx="6.5" fill="#6d3e23"/>
        <ellipse cx="42" cy="29" rx="10" ry="4" fill="#d98a42" opacity="0.88"/>
        <circle cx="56" cy="17" r="7.5" fill="#6d3e23"/>
        <rect x="59" y="15" width="10" height="5" rx="2.5" fill="#d98a42"/>
        <circle cx="69" cy="16.5" r="1.7" fill="#1e1815"/>
        <ellipse cx="51" cy="18" rx="3" ry="6" transform="rotate(14 51 18)" fill="#4a2815" class="dog-ear-bob"/>
        <path d="M49 12 A7.5 7.5 0 0 1 63 12 Z" fill="#1e6f78"/>
      </svg>`;
    }
    return renderMiniWeightDogSvg();
  }

  const COACH_PERSONAS = {
    calendar: { title: "Planner Dusty", badge: "T · Tracking" },
    weights: { title: "Coach Dusty", badge: "S · Strength" },
    lifts: { title: "Strongman Dusty", badge: "U · Understanding" },
    cycle: { title: "Cyclist Dusty", badge: "Cardio · Rides" },
    chef: { title: "Chef Dusty", badge: "D · Diet" },
    shop: { title: "Shopper Dusty", badge: "D · Pantry Trolley" }
  };

  function setCoachDustyBar(containerId, variant, text) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const p = COACH_PERSONAS[variant] || { title: "Coach Dusty", badge: "D·U·S·T·Y" };
    el.innerHTML = `
      <div class="coach-dusty-svg">${renderCoachDustySvg(variant)}</div>
      <div class="coach-dusty-content">
        <div class="coach-dusty-meta">
          <span class="coach-persona-tag">${escapeHtml(p.title)}</span>
          <span class="pill pill-soft-accent">${escapeHtml(p.badge)}</span>
        </div>
        <p class="small">${escapeHtml(text)}</p>
      </div>`;
  }

  function getCoachDustyLine(pct) {
    if (pct === 0) return "Coach Dusty: Short legs, big lifts — let's make some paw-gress! Tap sets off as you go.";
    if (pct < 50) return "Coach Dusty: Sniffed out a strong start! Keep that tail wagging and brace tight.";
    if (pct < 100) return "Coach Dusty: Past halfway — don't paws now, drive through mid-foot!";
    return "Coach Dusty: Un-fur-gettable session! Hit Complete & Save for a job well-done, hound.";
  }

  function renderMiniWeightDogSvg() {
    return `
      <svg viewBox="0 0 92 64" width="70" height="48" aria-hidden="true">
        <g class="dog-barbell-press">
          <line x1="14" y1="22" x2="78" y2="22" stroke="#5b524a" stroke-width="3" stroke-linecap="round"/>
          <rect x="10" y="14" width="6" height="16" rx="2" fill="#d9532f"/>
          <rect x="17" y="16" width="4" height="12" rx="1.5" fill="#2a7b5c"/>
          <rect x="76" y="14" width="6" height="16" rx="2" fill="#d9532f"/>
          <rect x="71" y="16" width="4" height="12" rx="1.5" fill="#2a7b5c"/>
          <circle cx="31" cy="22" r="3.2" fill="#d98a42"/>
          <circle cx="61" cy="22" r="3.2" fill="#d98a42"/>
        </g>
        <g class="dog-wag-tail">
          <path d="M22 47 Q12 40 16 34" fill="none" stroke="#5c341d" stroke-width="4" stroke-linecap="round"/>
        </g>
        <rect x="28" y="34" width="36" height="18" rx="9" fill="#6d3e23"/>
        <ellipse cx="46" cy="44" rx="10" ry="6" fill="#d98a42" opacity="0.88"/>
        <rect x="33" y="49" width="6" height="10" rx="3" fill="#d98a42"/>
        <rect x="53" y="49" width="6" height="10" rx="3" fill="#d98a42"/>
        <circle cx="46" cy="29" r="9.5" fill="#6d3e23"/>
        <ellipse cx="38" cy="30" rx="3.4" ry="6.5" transform="rotate(14 38 30)" fill="#4a2815" class="dog-ear-bob"/>
        <ellipse cx="54" cy="30" rx="3.4" ry="6.5" transform="rotate(-14 54 30)" fill="#4a2815" class="dog-ear-bob"/>
        <ellipse cx="46" cy="32" rx="5.5" ry="4" fill="#d98a42"/>
        <circle cx="46" cy="30.5" r="2" fill="#1e1815"/>
        <circle cx="42.5" cy="26.5" r="1.4" fill="#1e1815"/>
        <circle cx="49.5" cy="26.5" r="1.4" fill="#1e1815"/>
        <rect x="37" y="37" width="18" height="3.5" rx="1.7" fill="#d9532f"/>
      </svg>`;
  }

  function updateChecklistProgressUI(dayKey) {
    const { done, total, pct } = computeChecklistProgress(dayKey);
    const pill = document.getElementById("workout-sets-progress");
    const bar = document.getElementById("checklist-progress-fill");
    const coachText = document.getElementById("coach-dusty-text");
    if (pill) pill.textContent = `${done} / ${total} checked (${pct}%)`;
    if (bar) bar.style.width = `${pct}%`;
    if (coachText) coachText.textContent = getCoachDustyLine(pct);
  }

  function renderTrainTab() {
    const weekCount = getSessionsThisWeekCount();
    const weekEl = document.getElementById("stat-week-progress");
    if (weekEl) weekEl.textContent = `${Math.min(weekCount, 2)} / 2`;
    document.getElementById("stat-sessions").textContent = state.history.length;
    document.getElementById("stat-next-day").textContent = state.nextDay === "B" ? "Session 2" : "Session 1";

    document.querySelectorAll(".day-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.day === state.activeDay);
    });

    const dayKey = state.activeDay;
    const day = PROGRAM_DAYS[dayKey];
    ensureDraftSets(dayKey);
    const meta = draftMeta[dayKey];
    const { done: doneTotal, total: allTotal, pct } = computeChecklistProgress(dayKey);

    const card = document.getElementById("workout-card");

    const warmupHtml = day.warmup
      .map((w, idx) => {
        const isDone = Boolean(meta.warmupDone[idx]);
        return `
        <button type="button" class="checklist-row ${isDone ? "done" : ""}" data-warmup="${idx}">
          <span class="check-box ${isDone ? "done" : ""}" aria-hidden="true">${isDone ? "✓" : ""}</span>
          <span class="checklist-row-text">${escapeHtml(w)}</span>
        </button>`;
      })
      .join("");

    const exercisesHtml = day.exercises
      .map((ex) => {
        const key = `${dayKey}:${ex.id}`;
        const sets = draftSets[key];
        const targetKg = getExerciseTargetKg(ex);
        const targetDisplay = roundStep(targetKg, ex.isBarbell !== false);
        const allDone = sets.length > 0 && sets.every((s) => s.done);
        const anyDone = sets.some((s) => s.done);
        const actualTop = getExerciseActualDisplay(sets);
        const diffInfo = getTargetDiffInfo(actualTop, targetDisplay, anyDone);

        const barW = state.unit === "lb" ? 45 : 20;
        const warmup50 = roundStep(targetKg * 0.5);
        const warmup75 = roundStep(targetKg * 0.75);

        const rowsHtml = sets
          .map((s, i) => {
            const setDiff = getTargetDiffInfo(Number(s.weight) || 0, targetDisplay, s.done);
            return `
            <div class="set-row checklist-set-row ${s.done ? "done" : ""}" data-set-row="${ex.id}:${i}">
              <button type="button" class="set-check-btn ${s.done ? "done" : ""}"
                data-ex="${ex.id}" data-set="${i}" title="Mark set complete">${s.done ? "✓" : ""}</button>
              <div class="set-info-col">
                <span class="set-label">Set ${i + 1}</span>
                <span class="set-target-hint">Target: ${targetDisplay} ${state.unit} × ${ex.reps}</span>
              </div>
              <div class="set-actual-inputs">
                <label class="actual-field">
                  <span class="actual-tag">Actual</span>
                  <input class="set-input" type="number" step="${ex.isBarbell === false ? (state.unit === "lb" ? 2.5 : 1) : state.unit === "lb" ? 5 : 2.5}" min="0"
                    data-ex="${ex.id}" data-set="${i}" data-field="weight"
                    value="${s.weight}" aria-label="Set ${i + 1} actual weight (${state.unit})" />
                  <span class="actual-unit">${state.unit}</span>
                </label>
                <span class="actual-times">×</span>
                <label class="actual-field actual-reps-field">
                  <input class="set-input" type="number" min="0"
                    data-ex="${ex.id}" data-set="${i}" data-field="reps"
                    value="${s.reps}" aria-label="Set ${i + 1} actual reps" />
                  <span class="actual-unit">reps</span>
                </label>
              </div>
              <span class="set-diff-tag ${setDiff.cls}" id="set-diff-${ex.id}-${i}">${setDiff.diff === 0 ? (s.done ? "✓" : "=") : (setDiff.diff > 0 ? `+${setDiff.diff}` : setDiff.diff)}</span>
            </div>`;
          })
          .join("");

        return `
        <div class="exercise-block ${allDone ? "ex-done" : ""}" id="ex-block-${ex.id}">
          <div class="exercise-top">
            <div class="exercise-check-title">
              <button type="button" class="ex-check-all-btn ${allDone ? "done" : ""}" data-ex-all="${ex.id}" title="Check or uncheck all sets for this exercise">
                ${allDone ? "✓" : ""}
              </button>
              <div>
                <h3 class="exercise-name">${escapeHtml(ex.name)}</h3>
                <p class="exercise-cue">${escapeHtml(ex.cue)}</p>
              </div>
            </div>
            <div class="exercise-actions-inline">
              <span class="exercise-target">${ex.sets} × ${ex.reps} @ ${targetDisplay} ${state.unit}</span>
              <span class="diff-pill ${diffInfo.cls}" id="ex-diff-${ex.id}">${diffInfo.text}</span>
              ${ex.animKey ? `<button type="button" class="watch-anim-btn" data-anim="${ex.animKey}">▶ Demo</button>` : ""}
              ${
                ex.isBarbell !== false && ex.liftKey !== null
                  ? `<button type="button" class="btn btn-sm btn-secondary load-plate-btn" data-weight="${targetDisplay}">Plates</button>`
                  : ""
              }
            </div>
          </div>
          ${
            ex.isBarbell !== false && ex.liftKey !== null
              ? `<div class="ramp-note">
                   <span>Warm-up ramp: Bar (${barW} ${state.unit}) × 5 → ${warmup50} ${state.unit} × 5 → ${warmup75} ${state.unit} × 3</span>
                 </div>`
              : ""
          }
          <div class="sets-table">
            ${rowsHtml}
          </div>
        </div>`;
      })
      .join("");

    card.innerHTML = `
      <div class="workout-header">
        <div>
          <span class="eyebrow">${day.code} ${state.nextDay === dayKey ? "· Recommended Next" : ""}</span>
          <h2 class="card-title">${escapeHtml(day.title)}</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="pill pill-soft-emerald" id="workout-sets-progress">${doneTotal} / ${allTotal} checked (${pct}%)</span>
          <button type="button" class="btn btn-sm btn-secondary" id="reset-day-sets-btn">Reset</button>
        </div>
      </div>

      <div class="checklist-progress-track" aria-hidden="true">
        <div class="checklist-progress-fill" id="checklist-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="coach-dusty-bar">
        <div class="coach-dusty-svg">${renderMiniWeightDogSvg()}</div>
        <div class="coach-dusty-content">
          <div class="coach-dusty-meta">
            <span class="coach-persona-tag">Coach Dusty</span>
            <span class="pill pill-soft-accent">S · Strength</span>
          </div>
          <p class="small" id="coach-dusty-text">${escapeHtml(getCoachDustyLine(pct))}</p>
        </div>
      </div>

      <div class="checklist-section">
        <div class="checklist-section-head">
          <h4>1. Warm-Up Checklist (5–7 min)</h4>
          <span class="muted-text small">Tap each step as you go</span>
        </div>
        <div class="checklist-rows">
          ${warmupHtml}
        </div>
      </div>

      <div class="checklist-section">
        <div class="checklist-section-head">
          <h4>2. Working Sets · Target vs Actual</h4>
          <span class="muted-text small">Targets come from your Lifts tab</span>
        </div>
        ${exercisesHtml}
      </div>

      <div class="conditioning-block ${meta.conditioningDone ? "done" : ""}" id="cond-block">
        <div class="conditioning-top">
          <div class="exercise-check-title">
            <button type="button" class="ex-check-all-btn ${meta.conditioningDone ? "done" : ""}" id="cond-check-btn" title="Mark conditioning complete">
              ${meta.conditioningDone ? "✓" : ""}
            </button>
            <div>
              <span class="eyebrow">3. Conditioning Finisher</span>
              <h3>${escapeHtml(day.conditioning.title)}</h3>
            </div>
          </div>
          <div class="exercise-actions-inline">
            ${day.conditioning.animKey ? `<button type="button" class="watch-anim-btn" data-anim="${day.conditioning.animKey}">▶ Moves</button>` : ""}
            <button type="button" class="btn btn-sm btn-primary" id="load-cond-timer-btn" data-preset="${day.conditioning.preset}">
              Load Timer
            </button>
          </div>
        </div>
        <p class="small"><strong>Work:</strong> ${escapeHtml(day.conditioning.prescription)}</p>
      </div>

      <div class="workout-footer">
        <div class="rpe-notes-row">
          <div class="field-group">
            <label for="session-rpe">Session RPE (1–10)</label>
            <select id="session-rpe">
              <option value="6">6 — Easy / Crisp</option>
              <option value="7" selected>7 — Solid (3 reps left)</option>
              <option value="8">8 — Challenging (2 reps left)</option>
              <option value="9">9 — Hard (hold weights)</option>
              <option value="10">10 — Max effort (hold/deload)</option>
            </select>
          </div>
          <div class="field-group">
            <label for="session-notes">Session Notes (optional)</label>
            <input type="text" id="session-notes" placeholder="e.g. Felt strong on squats, bumped row weight" />
          </div>
        </div>
        <div class="workout-complete-bar">
          <div>
            <strong>All done?</strong>
            <p class="muted-text small">Logs Target vs Actual to Lifts &amp; Calendar and advances clean barbell lifts.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="mark-all-sets-btn">Check All Done</button>
            <button type="button" class="btn btn-primary" id="complete-workout-btn">Complete ${day.code} &amp; Save</button>
          </div>
        </div>
      </div>
    `;

    // Warmup checklist toggles
    card.querySelectorAll(".checklist-row").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const idx = Number(e.currentTarget.dataset.warmup);
        meta.warmupDone[idx] = !meta.warmupDone[idx];
        e.currentTarget.classList.toggle("done", meta.warmupDone[idx]);
        const box = e.currentTarget.querySelector(".check-box");
        if (box) {
          box.classList.toggle("done", meta.warmupDone[idx]);
          box.textContent = meta.warmupDone[idx] ? "✓" : "";
        }
        updateChecklistProgressUI(dayKey);
      });
    });

    // Helper to sync live Target vs Actual UI for an exercise without losing input focus
    function syncExerciseLiveUI(exId) {
      const exDef = day.exercises.find((item) => item.id === exId);
      if (!exDef) return;
      const sets = draftSets[`${dayKey}:${exId}`] || [];
      const targetKg = getExerciseTargetKg(exDef);
      const targetDisplay = roundStep(targetKg, exDef.isBarbell !== false);
      const anyDone = sets.some((s) => s.done);
      const allDone = sets.length > 0 && sets.every((s) => s.done);
      const actualTop = getExerciseActualDisplay(sets);
      const diffInfo = getTargetDiffInfo(actualTop, targetDisplay, anyDone);

      const exDiffEl = document.getElementById(`ex-diff-${exId}`);
      if (exDiffEl) {
        exDiffEl.textContent = diffInfo.text;
        exDiffEl.className = `diff-pill ${diffInfo.cls}`;
      }
      const exBlock = document.getElementById(`ex-block-${exId}`);
      if (exBlock) exBlock.classList.toggle("ex-done", allDone);
      const allBtn = card.querySelector(`.ex-check-all-btn[data-ex-all="${exId}"]`);
      if (allBtn) {
        allBtn.classList.toggle("done", allDone);
        allBtn.textContent = allDone ? "✓" : "";
      }

      sets.forEach((s, i) => {
        const setDiff = getTargetDiffInfo(Number(s.weight) || 0, targetDisplay, s.done);
        const sDiffEl = document.getElementById(`set-diff-${exId}-${i}`);
        if (sDiffEl) {
          sDiffEl.className = `set-diff-tag ${setDiff.cls}`;
          sDiffEl.textContent = setDiff.diff === 0 ? (s.done ? "✓" : "=") : (setDiff.diff > 0 ? `+${setDiff.diff}` : setDiff.diff);
        }
      });
      updateChecklistProgressUI(dayKey);
    }

    // Bind actual weight & reps inputs
    card.querySelectorAll(".set-input").forEach((input) => {
      input.addEventListener("input", (e) => {
        const { ex, set, field } = e.target.dataset;
        const val = parseFloat(e.target.value);
        draftSets[`${dayKey}:${ex}`][Number(set)][field] = Number.isNaN(val) ? 0 : val;
        syncExerciseLiveUI(ex);
      });
    });

    // Individual set check toggle
    card.querySelectorAll(".set-check-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const { ex, set } = e.currentTarget.dataset;
        const row = draftSets[`${dayKey}:${ex}`][Number(set)];
        row.done = !row.done;
        e.currentTarget.classList.toggle("done", row.done);
        e.currentTarget.textContent = row.done ? "✓" : "";
        const rowEl = card.querySelector(`.set-row[data-set-row="${ex}:${set}"]`);
        if (rowEl) rowEl.classList.toggle("done", row.done);

        if (row.done) {
          const exDef = day.exercises.find((item) => item.id === ex);
          if (exDef && exDef.restSec) {
            setTimerPreset(`rest:${exDef.restSec}`);
          }
        }
        syncExerciseLiveUI(ex);
      });
    });

    // Check/uncheck all sets in one exercise
    card.querySelectorAll(".ex-check-all-btn[data-ex-all]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const exId = e.currentTarget.dataset.exAll;
        const sets = draftSets[`${dayKey}:${exId}`] || [];
        const nextDone = !sets.every((s) => s.done);
        sets.forEach((s, i) => {
          s.done = nextDone;
          const setBtn = card.querySelector(`.set-check-btn[data-ex="${exId}"][data-set="${i}"]`);
          const rowEl = card.querySelector(`.set-row[data-set-row="${exId}:${i}"]`);
          if (setBtn) {
            setBtn.classList.toggle("done", nextDone);
            setBtn.textContent = nextDone ? "✓" : "";
          }
          if (rowEl) rowEl.classList.toggle("done", nextDone);
        });
        syncExerciseLiveUI(exId);
      });
    });

    // Conditioning finisher check toggle
    const condBtn = document.getElementById("cond-check-btn");
    if (condBtn) {
      condBtn.addEventListener("click", () => {
        meta.conditioningDone = !meta.conditioningDone;
        condBtn.classList.toggle("done", meta.conditioningDone);
        condBtn.textContent = meta.conditioningDone ? "✓" : "";
        const condBlock = document.getElementById("cond-block");
        if (condBlock) condBlock.classList.toggle("done", meta.conditioningDone);
        updateChecklistProgressUI(dayKey);
      });
    }

    card.querySelectorAll(".load-plate-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const w = e.currentTarget.dataset.weight;
        document.getElementById("plate-target-weight").value = w;
        renderPlateCalculator();
      });
    });

    card.querySelectorAll(".watch-anim-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => openExerciseModal(e.currentTarget.dataset.anim));
    });

    document.getElementById("reset-day-sets-btn").addEventListener("click", () => {
      resetDraftSetsForDay(dayKey);
      renderTrainTab();
    });

    document.getElementById("load-cond-timer-btn").addEventListener("click", (e) => {
      setTimerPreset(e.currentTarget.dataset.preset);
      showToast("Conditioning timer loaded!");
    });

    document.getElementById("complete-workout-btn").addEventListener("click", completeWorkoutSession);
    document.getElementById("mark-all-sets-btn").addEventListener("click", () => {
      meta.warmupDone = meta.warmupDone.map(() => true);
      meta.conditioningDone = true;
      day.exercises.forEach((ex) => {
        (draftSets[`${dayKey}:${ex.id}`] || []).forEach((s) => (s.done = true));
      });
      renderTrainTab();
      showToast("Entire checklist marked complete!");
    });

    renderPlateCalculator();
  }

  function completeWorkoutSession() {
    const dayKey = state.activeDay;
    const day = PROGRAM_DAYS[dayKey];
    const rpe = parseInt(document.getElementById("session-rpe").value, 10) || 7;
    const notes = document.getElementById("session-notes").value.trim();

    const loggedExercises = day.exercises.map((ex) => {
      const sets = draftSets[`${dayKey}:${ex.id}`] || [];
      const doneSets = sets.filter((s) => s.done);
      const effectiveSets = doneSets.length > 0 ? doneSets : sets;
      const targetKg = getExerciseTargetKg(ex);
      const targetDisplay = roundStep(targetKg, ex.isBarbell !== false);
      const topDisplayWeight = Math.max(...effectiveSets.map((s) => Number(s.weight) || 0));
      const actualKg = toKgWeight(topDisplayWeight, targetKg);
      const metTarget =
        sets.length > 0 &&
        sets.every((s) => s.done && Number(s.reps) >= ex.reps && Number(s.weight) >= targetDisplay);

      return {
        id: ex.id,
        name: ex.name,
        liftKey: ex.liftKey,
        isBarbell: ex.isBarbell !== false,
        targetWeightKg: targetKg,
        actualWeightKg: actualKg,
        topWeightKg: actualKg,
        setsDone: doneSets.length || sets.length,
        targetSets: ex.sets,
        targetReps: ex.reps,
        metTarget
      };
    });

    // Auto-progression for primary lifts in this session
    const progressed = [];
    const checkedLifts = new Set();
    loggedExercises.forEach((entry) => {
      if (!entry.liftKey || checkedLifts.has(entry.liftKey)) return;
      const exDef = day.exercises.find((e) => e.id === entry.id);
      if (!exDef || exDef.multiplier < 1.0) return;
      checkedLifts.add(entry.liftKey);

      if (entry.metTarget && rpe <= 8) {
        let incKg = state.unit === "lb" ? 5 / 2.20462 : 2.5;
        if (state.rampMode === "gentle" && (entry.liftKey === "cleanpress" || entry.liftKey === "overheadpress")) {
          incKg = state.unit === "lb" ? 2.5 / 2.20462 : 1.25;
        }
        const baseKg = Math.max(state.weights[entry.liftKey], entry.actualWeightKg || 0);
        state.weights[entry.liftKey] = Math.round((baseKg + incKg) * 100) / 100;
        const liftLabels = {
          squat: "Squat",
          deadlift: "Deadlift",
          cleanpress: "Clean & Press",
          overheadpress: "Overhead Press"
        };
        progressed.push(`${liftLabels[entry.liftKey] || entry.liftKey} → ${formatWeight(state.weights[entry.liftKey])}`);
      }
    });

    state.history.unshift({
      id: Date.now().toString(36),
      date: new Date().toISOString(),
      day: dayKey,
      title: day.title,
      rpe,
      notes,
      snapshotWeightsKg: { ...state.weights },
      exercises: loggedExercises
    });

    const order = ["A", "B"];
    const nextIdx = (order.indexOf(dayKey) + 1) % order.length;
    state.nextDay = order[nextIdx];
    state.activeDay = state.nextDay;

    resetDraftSetsForDay(dayKey);
    saveState();
    renderTrainTab();

    const sessionLabel = dayKey === "B" ? "Session 2" : "Session 1";
    const celebSub =
      progressed.length > 0
        ? `Saved ${sessionLabel}! New targets unlocked: ${progressed.join(" · ")}`
        : `${sessionLabel} logged cleanly — Target vs Actual saved to Lifts & Calendar!`;
    showDustyCelebration({
      scene: "weights",
      badge: `${sessionLabel} Complete!`,
      title: "Un-fur-gettable Workout!",
      subtitle: celebSub,
      actionLabel: "View Calendar",
      actionTab: "calendar"
    });
  }

  // ---------- Plate Calculator ----------
  function renderPlateCalculator() {
    const input = document.getElementById("plate-target-weight");
    const target = parseFloat(input.value) || (state.unit === "lb" ? 135 : 60);
    const barWeight = state.unit === "lb" ? 45 : 20;
    const visualEl = document.getElementById("plate-visual");
    const textEl = document.getElementById("plate-text");

    if (target <= barWeight) {
      visualEl.innerHTML = `<div class="bar-shaft"></div><div class="bar-collar"></div><span class="muted-text small" style="margin-left:8px;">Empty bar only</span>`;
      textEl.textContent = `Load the empty ${barWeight} ${state.unit} barbell (no plates needed).`;
      return;
    }

    const perSide = (target - barWeight) / 2;
    const denom =
      state.unit === "lb"
        ? [
            { w: 45, h: 42, color: "#2563eb" },
            { w: 35, h: 38, color: "#ca8a04" },
            { w: 25, h: 34, color: "#16a34a" },
            { w: 10, h: 28, color: "#4b5563" },
            { w: 5, h: 24, color: "#6b7280" },
            { w: 2.5, h: 20, color: "#9ca3af" }
          ]
        : [
            { w: 25, h: 42, color: "#dc2626" },
            { w: 20, h: 40, color: "#2563eb" },
            { w: 15, h: 36, color: "#ca8a04" },
            { w: 10, h: 32, color: "#16a34a" },
            { w: 5, h: 27, color: "#4b5563" },
            { w: 2.5, h: 23, color: "#6b7280" },
            { w: 1.25, h: 19, color: "#9ca3af" }
          ];

    let rem = perSide;
    const chosen = [];
    denom.forEach((p) => {
      while (rem + 0.001 >= p.w) {
        chosen.push(p);
        rem -= p.w;
      }
    });

    const discsHtml = chosen
      .map(
        (p) => `<div class="plate-disc" style="height:${p.h}px;background:${p.color};">${p.w}</div>`
      )
      .join("");

    visualEl.innerHTML = `<div class="bar-shaft"></div><div class="bar-collar"></div>${discsHtml}`;

    if (chosen.length === 0) {
      textEl.textContent = `Target is very close to empty bar (${barWeight} ${state.unit}).`;
    } else {
      const summary = chosen.map((c) => c.w).join(" + ");
      textEl.textContent = `Per side: ${summary} ${state.unit}${rem > 0.2 ? ` (${rem.toFixed(1)} ${state.unit} remainder)` : ""}`;
    }
  }

  // ---------- Gym Clock Timer ----------
  function playBeep(freq = 660, duration = 0.14) {
    if (!document.getElementById("timer-sound").checked) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore if audio context blocked
    }
  }

  function setTimerPreset(presetStr) {
    stopTimer();
    const parts = presetStr.split(":");
    if (parts[0] === "rest") {
      const sec = Number(parts[1]) || 120;
      timerState = { ...timerState, mode: "rest", totalSec: sec, remainingSec: sec, round: 1, totalRounds: 1, phase: "rest", running: false };
    } else if (parts[0] === "emom") {
      const mins = Number(parts[1]) || 10;
      timerState = { ...timerState, mode: "emom", totalSec: 60, remainingSec: 60, round: 1, totalRounds: mins, phase: "work", running: false };
    } else if (parts[0] === "interval") {
      const work = Number(parts[1]) || 40;
      const rest = Number(parts[2]) || 20;
      const rounds = Number(parts[3]) || 5;
      timerState = { ...timerState, mode: "interval", workSec: work, restSec: rest, totalSec: work, remainingSec: work, round: 1, totalRounds: rounds, phase: "work", running: false };
    }
    renderTimer();
  }

  function startTimer() {
    if (timerState.running) return;
    timerState.running = true;
    playBeep(740, 0.1);
    timerState.intervalId = setInterval(() => {
      if (timerState.remainingSec > 1) {
        timerState.remainingSec -= 1;
        if (timerState.remainingSec <= 3) playBeep(520, 0.07);
      } else {
        // Phase or round transition
        if (timerState.mode === "rest") {
          timerState.remainingSec = 0;
          stopTimer();
          playBeep(880, 0.35);
          showToast("Rest complete — hit your next set!");
        } else if (timerState.mode === "emom") {
          if (timerState.round < timerState.totalRounds) {
            timerState.round += 1;
            timerState.remainingSec = 60;
            playBeep(880, 0.2);
          } else {
            timerState.remainingSec = 0;
            stopTimer();
            playBeep(960, 0.4);
            showToast("EMOM complete! Great engine work.");
          }
        } else if (timerState.mode === "interval") {
          if (timerState.phase === "work") {
            timerState.phase = "rest";
            timerState.remainingSec = timerState.restSec;
            playBeep(440, 0.25);
          } else if (timerState.round < timerState.totalRounds) {
            timerState.round += 1;
            timerState.phase = "work";
            timerState.remainingSec = timerState.workSec;
            playBeep(880, 0.22);
          } else {
            timerState.remainingSec = 0;
            stopTimer();
            playBeep(960, 0.4);
            showToast("Intervals finished!");
          }
        }
      }
      renderTimer();
    }, 1000);
    renderTimer();
  }

  function stopTimer() {
    if (timerState.intervalId) {
      clearInterval(timerState.intervalId);
      timerState.intervalId = null;
    }
    timerState.running = false;
    renderTimer();
  }

  function resetTimer() {
    stopTimer();
    if (timerState.mode === "rest") {
      timerState.remainingSec = timerState.totalSec;
    } else if (timerState.mode === "emom") {
      timerState.round = 1;
      timerState.remainingSec = 60;
    } else {
      timerState.round = 1;
      timerState.phase = "work";
      timerState.remainingSec = timerState.workSec;
    }
    renderTimer();
  }

  function renderTimer() {
    const mins = String(Math.floor(timerState.remainingSec / 60)).padStart(2, "0");
    const secs = String(timerState.remainingSec % 60).padStart(2, "0");
    document.getElementById("timer-clock").textContent = `${mins}:${secs}`;

    const modeLbl = document.getElementById("timer-mode-label");
    const roundLbl = document.getElementById("timer-round-info");
    if (timerState.mode === "rest") {
      modeLbl.textContent = "REST TIMER";
      roundLbl.textContent = timerState.running ? "Recovering..." : timerState.remainingSec === 0 ? "Done!" : "Ready";
    } else if (timerState.mode === "emom") {
      modeLbl.textContent = "EMOM CONDITIONING";
      roundLbl.textContent = `Minute ${timerState.round} of ${timerState.totalRounds}`;
    } else {
      modeLbl.textContent = timerState.phase === "work" ? "INTERVAL — WORK" : "INTERVAL — REST";
      roundLbl.textContent = `Round ${timerState.round} of ${timerState.totalRounds}`;
    }
  }

  // ---------- Lifts & Form Tab ----------
  function findLatestActualForLift(liftKey) {
    for (const h of state.history) {
      const dayDef = PROGRAM_DAYS[h.day];
      const match = (h.exercises || []).find((e) => {
        if (e.liftKey !== liftKey) return false;
        const exDef = dayDef?.exercises?.find((d) => d.id === e.id);
        return !exDef || exDef.multiplier >= 1.0;
      });
      if (match) return { entry: match, date: h.date };
    }
    return null;
  }

  function saveTargetsFromLiftsInputs(showFeedback = false) {
    ["squat", "deadlift", "cleanpress", "overheadpress"].forEach((key) => {
      const workInput = document.querySelector(`.lift-target-input[data-lift-target="${key}"]`);
      const goalInput = document.querySelector(`.lift-goal-input[data-lift-goal="${key}"]`);
      if (workInput) {
        state.weights[key] = toKgWeight(workInput.value, STARTER_WEIGHTS_KG[key]);
      }
      if (goalInput) {
        state.goalWeights[key] = toKgWeight(goalInput.value, GOAL_WEIGHTS_KG[key]);
      }
    });

    Object.keys(ACCESSORY_WEIGHTS_KG).forEach((accId) => {
      const el = document.getElementById(`target-${accId}`);
      if (el) {
        state.accessoryWeights[accId] = toKgWeight(el.value, ACCESSORY_WEIGHTS_KG[accId]);
      }
    });

    const rampEl = document.getElementById("ramp-mode");
    if (rampEl) state.rampMode = rampEl.value;

    draftSets = {}; // re-sync Train checklist targets cleanly
    saveState();
    renderLiftsTab();
    if (state.activeTab === "train") renderTrainTab();

    if (showFeedback) {
      const fb = document.getElementById("targets-feedback");
      if (fb) {
        fb.textContent = "Targets saved! Updated in Workout Checklist.";
        setTimeout(() => {
          if (fb) fb.textContent = "";
        }, 2500);
      }
      showToast("Targets updated! Ready in Workout Checklist.");
    }
  }

  function renderTargetVsActualCard() {
    const container = document.getElementById("target-vs-actual-card");
    if (!container) return;
    if (state.history.length === 0) {
      container.innerHTML = `
        <div class="card-head-toggle">
          <div>
            <span class="eyebrow">Workout Comparison</span>
            <h2 class="card-title">Target vs Actual (Latest Workout)</h2>
          </div>
        </div>
        <p class="muted-text small" style="margin-top:8px;">Complete your first workout in the Train checklist to compare your Target weights against Actual weights lifted.</p>`;
      return;
    }

    const latest = state.history[0];
    const dateStr = new Date(latest.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    const rowsHtml = (latest.exercises || [])
      .map((ex) => {
        const isBarbell = ex.isBarbell !== false;
        const targetKg = ex.targetWeightKg !== undefined ? ex.targetWeightKg : ex.topWeightKg;
        const actualKg = ex.actualWeightKg !== undefined ? ex.actualWeightKg : ex.topWeightKg;
        const targetDisp = roundStep(targetKg, isBarbell);
        const actualDisp = toDisplayWeight(actualKg, isBarbell);
        const diff = getTargetDiffInfo(actualDisp, targetDisp, true);
        return `
        <div class="tva-row">
          <div>
            <strong>${escapeHtml(ex.name.split(" (")[0])}</strong>
            <span class="muted-text small" style="display:block;">${ex.setsDone}/${ex.targetSets} sets × ${ex.targetReps} reps</span>
          </div>
          <div class="tva-nums">
            <span>Target: <strong>${targetDisp} ${state.unit}</strong></span>
            <span>Actual: <strong>${actualDisp} ${state.unit}</strong></span>
            <span class="diff-pill ${diff.cls}">${diff.text}</span>
          </div>
        </div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="card-head-toggle" style="margin-bottom:10px;">
        <div>
          <span class="eyebrow">Workout Comparison · ${dateStr}</span>
          <h2 class="card-title">Target vs Actual (${latest.day === "B" ? "Session 2" : "Session 1"})</h2>
        </div>
        <span class="pill pill-soft-emerald">RPE ${latest.rpe}/10</span>
      </div>
      <div class="tva-list">
        ${rowsHtml}
      </div>`;
  }

  function renderLiftsTab() {
    const grid = document.getElementById("lift-summary-grid");
    const cards = [
      { key: "squat", name: "Back Squat", note: "Session 1 (3×5) & Session 2 Pause (3×4)" },
      { key: "deadlift", name: "Deadlift", note: "Session 2 (3×5) & Hinge Progression" },
      { key: "cleanpress", name: "Clean & Press", note: "Session 1 (4×3)" },
      { key: "overheadpress", name: "Overhead Press", note: "Session 2 (3×5 Strict Press)" }
    ];
    const stepVal = state.unit === "lb" ? "5" : "2.5";

    grid.innerHTML = cards
      .map((c) => {
        const workDisp = toDisplayWeight(state.weights[c.key]);
        const goalKg = state.goalWeights?.[c.key] || GOAL_WEIGHTS_KG[c.key];
        const goalDisp = toDisplayWeight(goalKg);
        const pctToGoal = goalDisp > 0 ? Math.min(100, Math.round((workDisp / goalDisp) * 100)) : 0;
        const latest = findLatestActualForLift(c.key);
        let latestLine = `Starter baseline: ${formatWeight(STARTER_WEIGHTS_KG[c.key])}`;
        if (latest) {
          const tKg = latest.entry.targetWeightKg !== undefined ? latest.entry.targetWeightKg : latest.entry.topWeightKg;
          const aKg = latest.entry.actualWeightKg !== undefined ? latest.entry.actualWeightKg : latest.entry.topWeightKg;
          const diff = getTargetDiffInfo(toDisplayWeight(aKg), roundStep(tKg), true);
          latestLine = `Last workout: Actual ${formatWeight(aKg)} vs Target ${formatWeight(tKg)} (${diff.text})`;
        }

        return `
        <div class="lift-stat-card">
          <span class="eyebrow">${c.note}</span>
          <h3>${c.name}</h3>
          <div class="lift-target-inputs">
            <div class="field-group">
              <label>Workout Target (${state.unit})</label>
              <input type="number" class="lift-target-input" data-lift-target="${c.key}"
                min="10" step="${stepVal}" value="${workDisp}" />
            </div>
            <div class="field-group">
              <label>Milestone Goal (${state.unit})</label>
              <input type="number" class="lift-goal-input" data-lift-goal="${c.key}"
                min="10" step="${stepVal}" value="${goalDisp}" />
            </div>
          </div>
          <div class="goal-progress-wrap">
            <div class="goal-progress-meta">
              <span>${workDisp} / ${goalDisp} ${state.unit}</span>
              <span>${pctToGoal}% of goal</span>
            </div>
            <div class="goal-progress-track">
              <div class="goal-progress-fill" style="width:${pctToGoal}%"></div>
            </div>
          </div>
          <p class="muted-text small" style="margin-top:8px;">${latestLine}</p>
        </div>`;
      })
      .join("");

    grid.querySelectorAll(".lift-target-input, .lift-goal-input").forEach((input) => {
      input.addEventListener("change", () => saveTargetsFromLiftsInputs(true));
    });

    const avgGoalPct = Math.round(
      cards.reduce((sum, c) => {
        const w = toDisplayWeight(state.weights[c.key]);
        const g = toDisplayWeight(state.goalWeights?.[c.key] || GOAL_WEIGHTS_KG[c.key]);
        return sum + (g > 0 ? Math.min(100, (w / g) * 100) : 0);
      }, 0) / cards.length
    );
    const liftsMsg =
      state.history.length === 0
        ? `Coach Dusty: Targets locked & loaded (${avgGoalPct}% there already) — slow and steady wins the sausage race!`
        : `Coach Dusty: ${state.history.length} session(s) in the bag — ${avgGoalPct}% toward Milestone Goals. Raising the bar-k!`;
    setCoachDustyBar("lifts-coach-dusty", "lifts", liftsMsg);

    // Populate accessory inputs & ramp pace
    Object.keys(ACCESSORY_WEIGHTS_KG).forEach((accId) => {
      const el = document.getElementById(`target-${accId}`);
      if (el) {
        const kg = state.accessoryWeights?.[accId] ?? ACCESSORY_WEIGHTS_KG[accId];
        el.value = toDisplayWeight(kg, false);
        el.step = accId.startsWith("db_") ? (state.unit === "lb" ? "2.5" : "1") : state.unit === "lb" ? "5" : "2.5";
      }
    });
    const rampEl = document.getElementById("ramp-mode");
    if (rampEl) rampEl.value = state.rampMode;

    renderTargetVsActualCard();
    renderProgressChart();

    document.getElementById("form-guides-grid").innerHTML = FORM_GUIDES.map(
      (g) => `
      <div class="card form-guide-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="pill pill-soft-accent">${escapeHtml(g.badge)}</span>
          ${g.animKey ? `<button type="button" class="watch-anim-btn" data-anim="${g.animKey}">▶ Watch Animation</button>` : ""}
        </div>
        <h3 class="card-title" style="margin-top:8px;">${escapeHtml(g.lift)}</h3>
        <p class="muted-text small">${escapeHtml(g.subtitle)}</p>
        <ul>
          ${g.cues.map((cue) => `<li>${escapeHtml(cue)}</li>`).join("")}
        </ul>
      </div>`
    ).join("");

    document.querySelectorAll("#form-guides-grid .watch-anim-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => openExerciseModal(e.currentTarget.dataset.anim));
    });

    const histEl = document.getElementById("workout-history-list");
    if (state.history.length === 0) {
      histEl.innerHTML = `<p class="muted-text small">No completed sessions yet. Finish Session 1 or Session 2 in the Train checklist to build your progression chart.</p>`;
    } else {
      histEl.innerHTML = state.history
        .map((h) => {
          const d = new Date(h.date);
          const dateStr = d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
          const exSummary = h.exercises
            .map((e) => {
              const isBarbell = e.isBarbell !== false;
              const actualKg = e.actualWeightKg !== undefined ? e.actualWeightKg : e.topWeightKg;
              const targetKg = e.targetWeightKg !== undefined ? e.targetWeightKg : actualKg;
              const actualTxt = formatWeight(actualKg, isBarbell);
              const targetTxt = formatWeight(targetKg, isBarbell);
              const cmp = actualKg !== targetKg ? ` vs ${targetTxt} target` : " (on target)";
              return `${e.name.split(" (")[0]}: ${actualTxt}${cmp} (${e.setsDone}/${e.targetSets} sets)`;
            })
            .join(" · ");
          return `
          <div class="history-item">
            <div>
              <strong>${h.day === "B" ? "Session 2" : "Session 1"} — ${escapeHtml(h.title)}</strong>
              <p class="muted-text small">${dateStr} · RPE ${h.rpe}/10</p>
              <p class="small" style="margin-top:4px;">${escapeHtml(exSummary)}</p>
              ${h.notes ? `<p class="muted-text small" style="margin-top:3px;">Note: "${escapeHtml(h.notes)}"</p>` : ""}
            </div>
            <button type="button" class="btn btn-sm btn-secondary delete-hist-btn" data-id="${h.id}">Remove</button>
          </div>`;
        })
        .join("");

      histEl.querySelectorAll(".delete-hist-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const id = e.currentTarget.dataset.id;
          state.history = state.history.filter((x) => x.id !== id);
          saveState();
          renderLiftsTab();
        });
      });
    }
  }

  function renderProgressChart() {
    const container = document.getElementById("lift-chart-container");
    const points = [...state.history].reverse();

    if (points.length === 0) {
      container.innerHTML = `
        <div style="padding:26px;text-align:center;background:var(--surface-alt);border-radius:10px;">
          <p class="muted-text small">Complete your first workout session to plot Squat, Deadlift, Clean &amp; Press, and Overhead Press progression over time.</p>
        </div>`;
      return;
    }

    const w = 680;
    const h = 220;
    const pad = { top: 20, right: 24, bottom: 32, left: 46 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const seriesKeys = [
      { key: "squat", color: "#d9532f" },
      { key: "deadlift", color: "#2a7b5c" },
      { key: "cleanpress", color: "#1e6f78" },
      { key: "overheadpress", color: "#d99a1c" }
    ];

    const allVals = points.flatMap((p) =>
      seriesKeys.map((s) => toDisplayWeight(p.snapshotWeightsKg?.[s.key] || state.weights[s.key]))
    );
    const minV = Math.max(0, Math.floor(Math.min(...allVals) * 0.85));
    const maxV = Math.ceil(Math.max(...allVals) * 1.1) || 100;

    const xFor = (i) =>
      points.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (points.length - 1)) * plotW;
    const yFor = (val) => pad.top + plotH - ((val - minV) / Math.max(1, maxV - minV)) * plotH;

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((frac) => {
        const val = Math.round(minV + frac * (maxV - minV));
        const y = yFor(val);
        return `
        <line x1="${pad.left}" y1="${y}" x2="${w - pad.right}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" />
        <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${val}</text>`;
      })
      .join("");

    const pathsHtml = seriesKeys
      .map((s) => {
        const coords = points.map((p, i) => {
          const val = toDisplayWeight(p.snapshotWeightsKg?.[s.key] || state.weights[s.key]);
          return { x: xFor(i), y: yFor(val), val };
        });
        const d = coords.map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
        const dots = coords
          .map((pt) => `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="4" fill="${s.color}" />`)
          .join("");
        return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linecap="round" />${dots}`;
      })
      .join("");

    const xLabels = points
      .map((p, i) => `<text x="${xFor(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="var(--muted)">#${i + 1} (${p.day})</text>`)
      .join("");

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" style="min-width:460px;display:block;">
        ${gridLines}
        ${pathsHtml}
        ${xLabels}
      </svg>`;
  }

  // ---------- Recipes Tab ----------
  function getAllKnownRecipes() {
    const byId = new Map();
    RECIPES.forEach((r) => byId.set(r.id, r));
    Object.values(state.savedFavoriteObjects || {}).forEach((fav) => {
      if (fav && fav.id && !byId.has(fav.id)) {
        byId.set(fav.id, fav);
      }
    });
    return Array.from(byId.values());
  }

  function findKnownRecipe(recipeId) {
    return RECIPES.find((r) => r.id === recipeId) || (state.savedFavoriteObjects && state.savedFavoriteObjects[recipeId]) || null;
  }

  function isFavoriteRecipe(recipeId) {
    return state.favoriteRecipes.includes(recipeId) || Boolean(state.savedFavoriteObjects && state.savedFavoriteObjects[recipeId]);
  }

  function isDislikedRecipe(recipeId) {
    if (state.dislikedRecipes.includes(recipeId)) return true;
    const obj = findKnownRecipe(recipeId);
    if (!obj) return false;
    return state.dislikedTitles.includes(obj.title.toLowerCase());
  }

  function toggleFavoriteRecipe(recipeId) {
    if (isFavoriteRecipe(recipeId)) {
      state.favoriteRecipes = state.favoriteRecipes.filter((id) => id !== recipeId);
      if (state.savedFavoriteObjects) delete state.savedFavoriteObjects[recipeId];
      showToast("Removed from Favourites");
    } else {
      const recipeObj = findKnownRecipe(recipeId);
      state.dislikedRecipes = state.dislikedRecipes.filter((id) => id !== recipeId);
      if (recipeObj) {
        state.dislikedTitles = state.dislikedTitles.filter((t) => t !== recipeObj.title.toLowerCase());
      }
      if (!state.favoriteRecipes.includes(recipeId)) state.favoriteRecipes.push(recipeId);
      if (recipeObj) {
        if (!state.savedFavoriteObjects) state.savedFavoriteObjects = {};
        state.savedFavoriteObjects[recipeId] = recipeObj;
      }
      showToast("Saved to Favourites ♥ (stays across daily updates)");
    }
    saveState();
    renderBanner();
    if (state.activeTab === "recipes") renderRecipesTab();
  }

  function toggleDislikeRecipe(recipeId) {
    const recipeObj = findKnownRecipe(recipeId);
    const titleKey = recipeObj ? recipeObj.title.toLowerCase() : "";
    if (isDislikedRecipe(recipeId)) {
      state.dislikedRecipes = state.dislikedRecipes.filter((id) => id !== recipeId);
      if (titleKey) {
        state.dislikedTitles = state.dislikedTitles.filter((t) => t !== titleKey);
      }
      if (state.recipeFilter === "disliked" && state.dislikedRecipes.length === 0 && state.dislikedTitles.length === 0) {
        state.recipeFilter = "all";
      }
      showToast("Recipe restored to recommendations");
    } else {
      if (!state.dislikedRecipes.includes(recipeId)) state.dislikedRecipes.push(recipeId);
      if (titleKey && !state.dislikedTitles.includes(titleKey)) state.dislikedTitles.push(titleKey);
      state.favoriteRecipes = state.favoriteRecipes.filter((id) => id !== recipeId);
      if (state.savedFavoriteObjects) delete state.savedFavoriteObjects[recipeId];
      showToast("Hidden — won't recommend this recipe again");
    }
    saveState();
    renderBanner();
    if (state.activeTab === "recipes") renderRecipesTab();
  }

  function parseSearchTokens(rawQuery) {
    const stopWords = new Set(["and", "or", "with", "the", "a", "an", "in", "on", "of"]);
    return rawQuery
      .toLowerCase()
      .split(/[\s,;]+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2 && !stopWords.has(t));
  }

  function scoreRecipeForTokens(recipe, tokens) {
    if (tokens.length === 0) return { matched: [], missingCount: 0 };
    const ingText = recipe.ingredients.map((i) => i.name.toLowerCase()).join(" | ");
    const fullText = `${recipe.title} ${recipe.swapNote} ${ingText} ${recipe.tags.join(" ")}`.toLowerCase();

    const aliases = {
      scallion: ["scallion", "spring onion"],
      scallions: ["scallion", "spring onion"],
      yogurt: ["yoghurt", "yogurt"],
      yoghurt: ["yoghurt", "yogurt"],
      canned: ["tinned", "canned"],
      tinned: ["tinned", "canned"],
      arugula: ["rocket", "arugula"],
      rocket: ["rocket", "arugula"],
      oatmeal: ["porridge", "oats", "oatmeal"],
      porridge: ["porridge", "oats"],
      potato: ["potato", "potatoes"],
      egg: ["egg", "eggs"],
      prawn: ["prawn", "prawns"],
      onion: ["spring onion", "chives"],
      garlic: ["garlic-infused"]
    };

    const matched = [];
    tokens.forEach((tok) => {
      const variants = aliases[tok] || [tok];
      if (variants.some((v) => fullText.includes(v))) {
        matched.push(tok);
      }
    });
    return { matched, missingCount: tokens.length - matched.length };
  }

  function openSwapGuideModal() {
    document.getElementById("swap-grid").innerHTML = ONION_GARLIC_SWAPS.map(
      (s) => `
      <div class="swap-box">
        <div class="swap-from">Avoid: ${escapeHtml(s.avoid)}</div>
        <div class="swap-to">Use: ${escapeHtml(s.use)}</div>
        <p class="muted-text small">${escapeHtml(s.note)}</p>
      </div>`
    ).join("");
    document.getElementById("swap-guide-modal").classList.remove("hidden");
  }

  function closeSwapGuideModal() {
    document.getElementById("swap-guide-modal").classList.add("hidden");
  }

  function renderRecipesTab() {
    const batchDateEl = document.getElementById("recipes-batch-date");
    if (batchDateEl) batchDateEl.textContent = window.APP_DATA.RECIPES_BATCH_DATE || "Today";

    const allKnown = getAllKnownRecipes();
    // Backfill savedFavoriteObjects for any legacy IDs still present in RECIPES
    state.favoriteRecipes.forEach((id) => {
      if (!state.savedFavoriteObjects[id]) {
        const found = RECIPES.find((r) => r.id === id);
        if (found) state.savedFavoriteObjects[id] = found;
      }
    });

    const visiblePool = allKnown.filter((r) => !isDislikedRecipe(r.id));
    const favCount = visiblePool.filter((r) => isFavoriteRecipe(r.id)).length;
    const favCountEl = document.getElementById("fav-count-badge");
    if (favCountEl) favCountEl.textContent = favCount;

    const countAllEl = document.getElementById("meal-count-all");
    const countBEl = document.getElementById("meal-count-breakfast");
    const countLEl = document.getElementById("meal-count-lunch");
    const countDEl = document.getElementById("meal-count-dinner");
    if (countAllEl) countAllEl.textContent = visiblePool.length;
    if (countBEl) countBEl.textContent = visiblePool.filter((r) => r.mealType === "breakfast").length;
    if (countLEl) countLEl.textContent = visiblePool.filter((r) => r.mealType === "lunch").length;
    if (countDEl) countDEl.textContent = visiblePool.filter((r) => r.mealType === "dinner").length;

    document.querySelectorAll("#meal-type-filters .meal-pill-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.meal === state.mealFilter);
    });

    const dislikedChip = document.getElementById("disliked-filter-chip");
    const dislikedCountEl = document.getElementById("disliked-count-badge");
    if (dislikedCountEl) dislikedCountEl.textContent = state.dislikedRecipes.length;
    if (dislikedChip) dislikedChip.classList.toggle("hidden", state.dislikedRecipes.length === 0 && state.recipeFilter !== "disliked");

    document.querySelectorAll("#recipe-filters .chip-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.recipeFilter);
    });

    const tokens = parseSearchTokens(state.recipeSearch);
    const clearBtn = document.getElementById("clear-ing-search-btn");
    if (clearBtn) clearBtn.classList.toggle("hidden", tokens.length === 0);

    document.querySelectorAll("#ingredient-quick-chips .chip-btn").forEach((btn) => {
      const ing = btn.dataset.ing.toLowerCase();
      btn.classList.toggle("active", tokens.includes(ing));
    });

    const recBanner = document.getElementById("recipe-recommendation-banner");
    const restrictedNotes = [];
    if (tokens.some((t) => t.includes("chicken"))) {
      restrictedNotes.push("Chicken is excluded by your preference — showing high-protein beef, pork, seafood & tofu alternatives.");
    }
    if (tokens.some((t) => t.includes("mushroom"))) {
      restrictedNotes.push("Mushrooms are excluded by your preference — all recipes below are 100% mushroom-free.");
    }
    if (tokens.some((t) => t === "onion" || t === "garlic")) {
      restrictedNotes.push("Low-FODMAP tip: Use garlic-infused olive oil, spring onion green tops, or chives instead of onion/garlic bulbs.");
    }

    let pool = allKnown.filter((r) => {
      const f = state.recipeFilter;
      if (f === "disliked") return isDislikedRecipe(r.id);
      if (isDislikedRecipe(r.id)) return false;
      if (state.mealFilter !== "all" && r.mealType !== state.mealFilter) return false;
      if (f === "favorites" && !isFavoriteRecipe(r.id)) return false;
      if (f === "40plus" && r.protein < 40) return false;
      if (f === "quick" && r.prepMin > 20) return false;
      if (f === "beef-pork" && r.category !== "beef-pork") return false;
      if (f === "seafood" && r.category !== "seafood") return false;
      if (f === "plant-dairy" && r.category !== "plant-dairy") return false;
      return true;
    });

    let scored = pool.map((r) => ({ recipe: r, ...scoreRecipeForTokens(r, tokens) }));

    if (tokens.length > 0) {
      const matchedAny = scored.filter((item) => item.matched.length > 0);
      if (matchedAny.length > 0) {
        matchedAny.sort((a, b) => b.matched.length - a.matched.length || b.recipe.protein - a.recipe.protein);
        scored = matchedAny;
        const best = matchedAny[0];
        recBanner.innerHTML = `<strong>Recommended for "${escapeHtml(tokens.join(", "))}":</strong> Top pick is <strong>${escapeHtml(best.recipe.title)}</strong> (${best.matched.length}/${tokens.length} ingredient match${best.matched.length > 1 ? "es" : ""}).${restrictedNotes.length ? ` <span class="muted-text">${escapeHtml(restrictedNotes.join(" "))}</span>` : ""}`;
        recBanner.classList.remove("hidden");
      } else {
        // Fallback: recommend highest-protein recipes when searched ingredients don't match directly
        scored = scored.sort((a, b) => b.recipe.protein - a.recipe.protein).slice(0, 3);
        recBanner.innerHTML = `<strong>No exact match for "${escapeHtml(tokens.join(", "))}"</strong> — here are top high-protein Low-FODMAP recommendations instead.${restrictedNotes.length ? ` <span>${escapeHtml(restrictedNotes.join(" "))}</span>` : ""}`;
        recBanner.classList.remove("hidden");
      }
    } else {
      recBanner.classList.add("hidden");
    }

    const favStrip = document.getElementById("saved-favorites-strip");
    if (favStrip) {
      const favRecipes = allKnown.filter((r) => isFavoriteRecipe(r.id) && !isDislikedRecipe(r.id));
      if (favRecipes.length > 0) {
        favStrip.innerHTML =
          `<strong class="small">♥ Your Favourites:</strong>` +
          favRecipes
            .map(
              (r) =>
                `<button type="button" class="chip-btn chip-sm fav-quick-open" data-id="${r.id}">${escapeHtml(r.title)}</button>`
            )
            .join("");
        favStrip.classList.remove("hidden");
        favStrip.querySelectorAll(".fav-quick-open").forEach((btn) => {
          btn.addEventListener("click", (e) => openRecipeModal(e.currentTarget.dataset.id));
        });
      } else {
        favStrip.classList.add("hidden");
      }
    }

    const grid = document.getElementById("recipes-grid");
    let chefMsg = `Chef Dusty: ${visiblePool.length} bone-appétit UK meals today — high-protein & 100% chicken/mushroom-free (sausage-dog approved!).`;
    if (tokens.length > 0) {
      chefMsg = `Chef Dusty: Nose to the floor — sniffed out ${scored.length} paw-some meal(s) from your cupboard!`;
    } else if (state.recipeFilter === "favorites") {
      chefMsg = `Chef Dusty: Guarding your ${favCount} top-dog favourite recipe(s)!`;
    } else if (state.mealFilter !== "all") {
      chefMsg = `Chef Dusty: Serving ${scored.length} ${state.mealFilter} pick(s) — hot off the sausage-dog stove!`;
    }
    setCoachDustyBar("recipes-coach-dusty", "chef", chefMsg);

    if (scored.length === 0) {
      const msg =
        state.recipeFilter === "favorites"
          ? "No favourite recipes saved yet. Tap \"☆ Save Favourite\" on any meal to keep your go-to favourites here."
          : "No recipes matched your filter. Try switching back to All Meals.";
      grid.innerHTML = `<div class="card"><p class="muted-text">${msg}</p></div>`;
      return;
    }

    grid.innerHTML = scored
      .map(({ recipe: r, matched }) => {
        const saved = isFavoriteRecipe(r.id);
        const disliked = isDislikedRecipe(r.id);
        const matchHtml =
          tokens.length > 0 && matched.length > 0
            ? `<div class="match-pill">Matches ${matched.length}/${tokens.length}: ${escapeHtml(matched.join(", "))}</div>`
            : "";
        const mealLbl = r.mealType ? r.mealType[0].toUpperCase() + r.mealType.slice(1) : "Meal";
        const mealClass = r.mealType ? `meal-${r.mealType}` : "meal-dinner";
        return `
      <article class="recipe-card">
        <div class="recipe-card-clickable" data-open-id="${r.id}">
          <div class="recipe-card-badges">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="meal-type-badge ${mealClass}">${mealLbl}</span>
              <span class="protein-badge">${r.protein}g Protein</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
              ${
                disliked
                  ? `<button type="button" class="fav-btn" data-dislike-id="${r.id}">↺ Restore</button>`
                  : `<button type="button" class="fav-btn ${saved ? "saved" : ""}" data-fav-id="${r.id}" aria-label="Save ${escapeHtml(r.title)} to favourites">${saved ? "♥ Saved" : "☆ Save Favourite"}</button>
                     <button type="button" class="dislike-btn" data-dislike-id="${r.id}" title="Don't recommend this recipe again">✕ Not for me</button>`
              }
            </div>
          </div>
          <h3 class="card-title">${escapeHtml(r.title)}</h3>
          <p class="muted-text small">${r.prepMin} min</p>
          ${matchHtml}

          <div class="macro-strip">
            <div><span class="macro-val">${r.protein}g</span><span class="macro-lbl">Protein</span></div>
            <div><span class="macro-val">${r.carbs}g</span><span class="macro-lbl">Carbs</span></div>
            <div><span class="macro-val">${r.fat}g</span><span class="macro-lbl">Fat</span></div>
            <div><span class="macro-val">${r.calories}</span><span class="macro-lbl">kcal</span></div>
          </div>

          <div class="swap-callout">
            Low-FODMAP Swap: ${escapeHtml(r.swapNote)}
          </div>
        </div>

        <div class="recipe-card-actions">
          <button type="button" class="btn btn-secondary btn-sm view-recipe-btn" data-id="${r.id}">View Recipe</button>
          <button type="button" class="btn btn-primary btn-sm add-recipe-shop-btn" data-id="${r.id}">+ Shopping List</button>
        </div>
      </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavoriteRecipe(e.currentTarget.dataset.favId);
      });
    });
    grid.querySelectorAll("[data-dislike-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleDislikeRecipe(e.currentTarget.dataset.dislikeId);
      });
    });
    grid.querySelectorAll(".recipe-card-clickable").forEach((el) => {
      el.addEventListener("click", (e) => openRecipeModal(e.currentTarget.dataset.openId));
    });
    grid.querySelectorAll(".view-recipe-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => openRecipeModal(e.currentTarget.dataset.id));
    });
    grid.querySelectorAll(".add-recipe-shop-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => addRecipeToShoppingList(e.currentTarget.dataset.id));
    });
  }

  function openRecipeModal(recipeId) {
    const r = findKnownRecipe(recipeId);
    if (!r) return;
    const modal = document.getElementById("recipe-modal");
    const content = document.getElementById("modal-recipe-content");
    const saved = isFavoriteRecipe(r.id);
    const disliked = isDislikedRecipe(r.id);
    const mealLbl = r.mealType ? r.mealType[0].toUpperCase() + r.mealType.slice(1) : "Meal";

    content.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-right:34px;">
        <span class="meal-type-badge meal-${r.mealType || "dinner"}">${mealLbl}</span>
        <button type="button" class="fav-btn ${saved ? "saved" : ""}" id="modal-fav-btn">${saved ? "♥ Saved to Favourites" : "☆ Save Favourite"}</button>
        <button type="button" class="dislike-btn" id="modal-dislike-btn">${disliked ? "↺ Restore Recipe" : "✕ Not for me (Hide)"}</button>
      </div>
      <h2 id="modal-recipe-title" style="margin-top:8px;">${escapeHtml(r.title)}</h2>
      <p class="muted-text small" style="margin-top:4px;">${r.prepMin} min · ${r.protein}g Protein · ${r.carbs}g Carbs · ${r.fat}g Fat · ${r.calories} kcal</p>

      <div class="swap-callout" style="margin-top:12px;">
        <strong>Onion &amp; Garlic Swap:</strong> ${escapeHtml(r.swapNote)}
      </div>

      <div class="modal-section">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <h4>Ingredients (1 Serving)</h4>
          <button type="button" class="btn btn-sm btn-primary" id="modal-add-all-btn">Add All to Shopping List</button>
        </div>
        ${r.ingredients
          .map(
            (ing, idx) => `
          <div class="ingredient-row">
            <span><strong>${escapeHtml(ing.name)}</strong> — <span class="muted-text">${escapeHtml(ing.qty)}</span></span>
            <button type="button" class="btn btn-sm btn-secondary modal-add-one-btn" data-idx="${idx}">+ List</button>
          </div>`
          )
          .join("")}
      </div>

      <div class="modal-section">
        <h4>Method</h4>
        <ol class="steps-list">
          ${r.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ol>
      </div>
    `;

    document.getElementById("modal-fav-btn").addEventListener("click", () => {
      toggleFavoriteRecipe(r.id);
      openRecipeModal(r.id);
    });
    document.getElementById("modal-dislike-btn").addEventListener("click", () => {
      toggleDislikeRecipe(r.id);
      closeRecipeModal();
    });
    document.getElementById("modal-add-all-btn").addEventListener("click", () => addRecipeToShoppingList(r.id));
    content.querySelectorAll(".modal-add-one-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const ing = r.ingredients[Number(e.currentTarget.dataset.idx)];
        addItemToShoppingList({ name: ing.name, qty: ing.qty, category: ing.cat, source: r.title });
        showToast(`Added "${ing.name}" to shopping list`);
      });
    });

    modal.classList.remove("hidden");
  }

  function closeRecipeModal() {
    document.getElementById("recipe-modal").classList.add("hidden");
  }

  // ---------- Shopping List ----------
  function addItemToShoppingList({ name, qty = "", category = "Household & Other", source = "Custom item" }) {
    const cleanName = name.trim();
    if (!cleanName) return;

    const existing = state.shoppingList.find(
      (item) => item.name.toLowerCase() === cleanName.toLowerCase() && !item.checked
    );

    if (existing) {
      if (qty && !existing.qty.includes(qty)) {
        existing.qty = existing.qty ? `${existing.qty} + ${qty}` : qty;
      }
      if (source && !existing.sources.includes(source)) {
        existing.sources.push(source);
      }
    } else {
      state.shoppingList.push({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: cleanName,
        qty: qty.trim(),
        category,
        sources: [source],
        checked: false
      });
    }
    saveState();
    updateShopBadges();
  }

  function addRecipeToShoppingList(recipeId) {
    const r = findKnownRecipe(recipeId);
    if (!r) return;
    r.ingredients.forEach((ing) => {
      addItemToShoppingList({
        name: ing.name,
        qty: ing.qty,
        category: ing.cat,
        source: r.title
      });
    });
    if (state.activeTab === "shop") renderShopTab();
    showToast(`Added ${r.ingredients.length} ingredients from "${r.title}"`);
  }

  function updateShopBadges() {
    const uncheckedCount = state.shoppingList.filter((i) => !i.checked).length;
    document.getElementById("nav-shop-badge").textContent = uncheckedCount;
    document.getElementById("mobile-shop-badge").textContent = uncheckedCount;
  }

  function renderShopTab() {
    updateShopBadges();

    const total = state.shoppingList.length;
    const checked = state.shoppingList.filter((i) => i.checked).length;
    const pct = total === 0 ? 0 : Math.round((checked / total) * 100);

    document.getElementById("shop-progress-text").textContent = `${checked} of ${total} items checked`;
    document.getElementById("shop-progress-fill").style.width = `${pct}%`;

    const recipeSources = new Set();
    state.shoppingList.forEach((item) =>
      item.sources.forEach((s) => {
        if (s !== "Custom item") recipeSources.add(s);
      })
    );
    document.getElementById("shop-recipe-count").textContent =
      recipeSources.size > 0 ? `${recipeSources.size} recipe(s) included` : "";

    const remainingShop = total - checked;
    let shopMsg = "Shopper Dusty: Basket's looking a little bare-bones — tap '+ Shopping List' on a meal or add bits below!";
    if (total > 0 && remainingShop === 0) {
      shopMsg = `Shopper Dusty: All ${total} item(s) ticked off — top dog! Treat time?`;
    } else if (total > 0) {
      shopMsg = `Shopper Dusty: ${remainingShop} item(s) left to fetch (${checked}/${total} in the trolley)!`;
    }
    setCoachDustyBar("shop-coach-dusty", "shop", shopMsg);

    const container = document.getElementById("shopping-categories");
    if (total === 0) {
      container.innerHTML = `
        <div class="card" style="grid-column:1/-1;text-align:center;padding:28px;">
          <h3>Your shopping list is empty</h3>
          <p class="muted-text small" style="margin:6px 0 14px;">Add custom items above (groceries, toiletries, gym supplies) or tap "+ Shopping List" on any Low-FODMAP recipe.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="add-pantry-basics-btn">
            + Add Low-FODMAP Pantry Essentials (Garlic-Infused Oil, Smoked Paprika, Chives, Spring Onions)
          </button>
        </div>`;
      document.getElementById("add-pantry-basics-btn").addEventListener("click", () => {
        [
          { name: "Garlic-infused olive oil", qty: "1 bottle", category: "Pantry & Infused Oils" },
          { name: "Smoked paprika", qty: "1 jar", category: "Pantry & Infused Oils" },
          { name: "Fresh chives", qty: "1 bunch", category: "Produce & Herbs" },
          { name: "Spring onions (use green tops)", qty: "1 bunch", category: "Produce & Herbs" }
        ].forEach((b) => addItemToShoppingList({ ...b, source: "Low-FODMAP Starter" }));
        renderShopTab();
        showToast("Added Low-FODMAP kitchen essentials!");
      });
      return;
    }

    const grouped = {};
    state.shoppingList.forEach((item) => {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    });

    container.innerHTML = Object.entries(grouped)
      .map(([cat, items]) => {
        const itemsHtml = items
          .map(
            (item) => `
          <div class="shop-item ${item.checked ? "checked" : ""}">
            <label class="shop-item-left">
              <input type="checkbox" class="shop-checkbox" data-id="${item.id}" ${item.checked ? "checked" : ""} />
              <div>
                <div class="shop-item-name">${escapeHtml(item.name)} ${item.qty ? `<span class="muted-text">(${escapeHtml(item.qty)})</span>` : ""}</div>
                <div class="shop-item-meta">${escapeHtml(item.sources.join(" · "))}</div>
              </div>
            </label>
            <button type="button" class="shop-del-btn" data-id="${item.id}" aria-label="Remove ${escapeHtml(item.name)}">&times;</button>
          </div>`
          )
          .join("");

        return `
        <div class="shop-cat-card">
          <div class="shop-cat-header">
            <h3>${escapeHtml(cat)}</h3>
            <span class="pill pill-soft-emerald">${items.filter((i) => !i.checked).length} left</span>
          </div>
          <div class="shop-items-list">${itemsHtml}</div>
        </div>`;
      })
      .join("");

    container.querySelectorAll(".shop-checkbox").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const target = state.shoppingList.find((i) => i.id === e.target.dataset.id);
        if (target) {
          target.checked = e.target.checked;
          saveState();
          const allCheckedNow = state.shoppingList.length > 0 && state.shoppingList.every((i) => i.checked);
          renderShopTab();
          if (e.target.checked && allCheckedNow) {
            showDustyCelebration({
              scene: "shop",
              badge: "Trolley Cleared!",
              title: "Top-Dog Shopping Trip!",
              subtitle: "Every item in your basket is ticked off. Time to put the kettle on — or give Dusty a treat!",
              actionLabel: "Open Recipes",
              actionTab: "recipes"
            });
          }
        }
      });
    });

    container.querySelectorAll(".shop-del-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        state.shoppingList = state.shoppingList.filter((i) => i.id !== id);
        saveState();
        renderShopTab();
      });
    });
  }

  // ---------- Exercise Visual Animation Engine ----------
  let animPlayer = {
    def: null,
    playing: true,
    speed: 1,
    rafId: null,
    lastTs: 0,
    progress: 0
  };

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function interpolatePose(frames, progress) {
    let f0 = frames[0];
    let f1 = frames[frames.length - 1];
    for (let i = 0; i < frames.length - 1; i++) {
      if (progress >= frames[i].t && progress <= frames[i + 1].t) {
        f0 = frames[i];
        f1 = frames[i + 1];
        break;
      }
    }
    const span = Math.max(0.0001, f1.t - f0.t);
    const localT = easeInOut(Math.min(1, Math.max(0, (progress - f0.t) / span)));
    const keys = ["ankle", "knee", "hip", "shoulder", "head", "elbow", "hand", "bar"];
    const pose = { label: f0.label };
    keys.forEach((k) => {
      pose[k] = [lerp(f0[k][0], f1[k][0], localT), lerp(f0[k][1], f1[k][1], localT)];
    });
    return pose;
  }

  function renderAnimSvgFrame(def, pose) {
    const svg = document.getElementById("anim-svg");
    if (!svg) return;

    const [ax, ay] = pose.ankle;
    const [kx, ky] = pose.knee;
    const [hx, hy] = pose.hip;
    const [sx, sy] = pose.shoulder;
    const [headX, headY] = pose.head;
    const [ex, ey] = pose.elbow;
    const [handX, handY] = pose.hand;
    const [bx, by] = pose.bar;

    let propMarkup = "";
    if (def.propType === "barbell") {
      propMarkup = `
        <line x1="${(bx - 24).toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx + 24).toFixed(1)}" y2="${by.toFixed(1)}" stroke="#2a7b5c" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="15" fill="rgba(30, 111, 120, 0.22)" stroke="#1e6f78" stroke-width="3.5" />
        <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5" fill="#d9532f" />
      `;
    } else if (def.propType === "kettlebell") {
      propMarkup = `
        <path d="M ${(bx - 5).toFixed(1)} ${(by - 4).toFixed(1)} A 5 5 0 0 1 ${(bx + 5).toFixed(1)} ${(by - 4).toFixed(1)}" fill="none" stroke="#1e6f78" stroke-width="3" />
        <circle cx="${bx.toFixed(1)}" cy="${(by + 6).toFixed(1)}" r="10" fill="#1e6f78" stroke="#d9532f" stroke-width="2" />
      `;
    }

    const footEnd = def.propType === "bodyweight" && pose.ankle[0] < 130 ? ax : ax + 16;
    const footEndY = def.propType === "bodyweight" && pose.ankle[0] < 130 ? ay + 12 : ay + 6;

    svg.innerHTML = `
      <!-- Mid-century geometric backdrop -->
      <circle cx="88" cy="150" r="68" fill="rgba(30, 111, 120, 0.10)" />
      <path d="M 245 206 A 56 56 0 0 1 357 206 Z" fill="rgba(42, 123, 92, 0.10)" />
      <line x1="20" y1="206" x2="340" y2="206" stroke="var(--border)" stroke-width="3" stroke-linecap="round" />

      <!-- Back leg shadow -->
      <line x1="${(ax - 7).toFixed(1)}" y1="${ay.toFixed(1)}" x2="${(kx - 7).toFixed(1)}" y2="${ky.toFixed(1)}" stroke="var(--muted)" stroke-width="7" stroke-linecap="round" opacity="0.45" />
      <line x1="${(kx - 7).toFixed(1)}" y1="${ky.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="var(--muted)" stroke-width="8" stroke-linecap="round" opacity="0.45" />

      <!-- Front leg -->
      <line x1="${ax.toFixed(1)}" y1="${(ay + 6).toFixed(1)}" x2="${footEnd.toFixed(1)}" y2="${footEndY.toFixed(1)}" stroke="var(--ink)" stroke-width="6" stroke-linecap="round" />
      <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${kx.toFixed(1)}" y2="${ky.toFixed(1)}" stroke="var(--ink)" stroke-width="8.5" stroke-linecap="round" />
      <line x1="${kx.toFixed(1)}" y1="${ky.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="var(--ink)" stroke-width="9.5" stroke-linecap="round" />

      <!-- Torso & Head -->
      <line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#1e6f78" stroke-width="11" stroke-linecap="round" />
      <circle cx="${headX.toFixed(1)}" cy="${headY.toFixed(1)}" r="12.5" fill="var(--ink)" />

      <!-- Arm -->
      <line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#d9532f" stroke-width="7" stroke-linecap="round" />
      <line x1="${ex.toFixed(1)}" y1="${ey.toFixed(1)}" x2="${handX.toFixed(1)}" y2="${handY.toFixed(1)}" stroke="#d9532f" stroke-width="6" stroke-linecap="round" />

      <!-- Joint markers -->
      <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="4.5" fill="#2a7b5c" />
      <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="4" fill="#2a7b5c" />
      <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4.5" fill="#fffdf8" stroke="#d9532f" stroke-width="2" />

      <!-- Barbell / Kettlebell -->
      ${propMarkup}
    `;

    document.getElementById("anim-phase-label").textContent = pose.label;
    document.getElementById("anim-progress-fill").style.width = `${Math.round(animPlayer.progress * 100)}%`;
  }

  function stepAnimation(ts) {
    if (!animPlayer.def) return;
    if (!animPlayer.lastTs) animPlayer.lastTs = ts;
    const dt = ts - animPlayer.lastTs;
    animPlayer.lastTs = ts;

    if (animPlayer.playing) {
      animPlayer.progress = (animPlayer.progress + (dt * animPlayer.speed) / animPlayer.def.cycleMs) % 1;
    }

    const pose = interpolatePose(animPlayer.def.frames, animPlayer.progress);
    renderAnimSvgFrame(animPlayer.def, pose);

    if (!document.getElementById("exercise-modal").classList.contains("hidden")) {
      animPlayer.rafId = requestAnimationFrame(stepAnimation);
    }
  }

  function openExerciseModal(animKey) {
    const def = EXERCISE_ANIMATIONS[animKey];
    if (!def) return;
    if (animPlayer.rafId) cancelAnimationFrame(animPlayer.rafId);

    animPlayer.def = def;
    animPlayer.playing = true;
    animPlayer.progress = 0;
    animPlayer.lastTs = 0;

    document.getElementById("anim-modal-badge").textContent = def.badge;
    document.getElementById("modal-exercise-title").textContent = def.title;
    document.getElementById("modal-exercise-sub").textContent = "Animated form guide — click Pause or Slow-Mo anytime.";
    document.getElementById("anim-equipment-note").textContent = def.equipment;
    document.getElementById("anim-play-pause-btn").textContent = "Pause";
    document.getElementById("anim-speed-btn").textContent = animPlayer.speed < 1 ? "Speed: 0.6×" : "Speed: 1×";
    document.getElementById("modal-exercise-cues").innerHTML = def.cues
      .map((c) => `<li>${escapeHtml(c)}</li>`)
      .join("");

    document.getElementById("exercise-modal").classList.remove("hidden");
    animPlayer.rafId = requestAnimationFrame(stepAnimation);
  }

  function closeExerciseModal() {
    if (animPlayer.rafId) {
      cancelAnimationFrame(animPlayer.rafId);
      animPlayer.rafId = null;
    }
    document.getElementById("exercise-modal").classList.add("hidden");
  }

  function toggleAnimPlay() {
    animPlayer.playing = !animPlayer.playing;
    animPlayer.lastTs = 0;
    document.getElementById("anim-play-pause-btn").textContent = animPlayer.playing ? "Pause" : "Play";
  }

  function toggleAnimSpeed() {
    animPlayer.speed = animPlayer.speed === 1 ? 0.6 : 1;
    document.getElementById("anim-speed-btn").textContent = animPlayer.speed < 1 ? "Speed: 0.6×" : "Speed: 1×";
  }

  // ---------- Dusty Walk Tracker, Meet the Dustys Hub & Sausage Dog Animations ----------
  let activeDustyScene = "weights";

  function buildDustySceneMarkup(scene = "weights", maxWidth = 340) {
    const mcmDecor = `
      <!-- Mid-Century Atomic Starbursts & Shapes -->
      <g opacity="0.32" fill="#d99a1c">
        <path d="M36 24 L38 32 L46 34 L38 36 L36 44 L34 36 L26 34 L34 32 Z"/>
        <path d="M284 22 L285.5 28 L291.5 29.5 L285.5 31 L284 37 L282.5 31 L276.5 29.5 L282.5 28 Z"/>
      </g>
      <circle cx="52" cy="136" r="18" fill="rgba(30, 111, 120, 0.14)" />
      <circle cx="272" cy="130" r="24" fill="rgba(217, 83, 47, 0.12)" />
      <line x1="22" y1="142" x2="298" y2="142" stroke="var(--border)" stroke-width="3" stroke-linecap="round" />
    `;
    const svgHead = `<svg viewBox="0 0 320 162" width="100%" style="max-width:${maxWidth}px;display:block;">`;

    let sceneSvg = "";
    let caption = "";
    if (scene === "weights") {
      caption = "Short arms, long torso, maximum bark-bell power!";
      sceneSvg = `${svgHead}${mcmDecor}
          <ellipse cx="160" cy="142" rx="64" ry="7" fill="rgba(217, 154, 28, 0.28)" />
          <rect x="128" y="118" width="13" height="22" rx="6.5" fill="#d98a42"/>
          <rect x="179" y="118" width="13" height="22" rx="6.5" fill="#d98a42"/>
          <g class="dog-press-body">
            <g class="dog-wag-tail"><path d="M116 112 Q92 98 102 82" fill="none" stroke="#5c341d" stroke-width="8" stroke-linecap="round"/></g>
            <rect x="118" y="88" width="84" height="36" rx="18" fill="#6d3e23"/>
            <ellipse cx="160" cy="108" rx="26" ry="12" fill="#d98a42" opacity="0.9"/>
            <rect x="142" y="90" width="36" height="6.5" rx="3.2" fill="#d9532f"/>
            <circle cx="160" cy="98" r="3.5" fill="#d99a1c"/>
            <circle cx="160" cy="74" r="19" fill="#6d3e23"/>
            <ellipse cx="143" cy="76" rx="6.5" ry="13" transform="rotate(14 143 76)" fill="#4a2815" class="dog-ear-bob"/>
            <ellipse cx="177" cy="76" rx="6.5" ry="13" transform="rotate(-14 177 76)" fill="#4a2815" class="dog-ear-bob"/>
            <ellipse cx="160" cy="80" rx="10.5" ry="7.5" fill="#d98a42"/>
            <circle cx="160" cy="77" r="4" fill="#1e1815"/>
            <circle cx="153" cy="69" r="2.5" fill="#1e1815"/>
            <circle cx="167" cy="69" r="2.5" fill="#1e1815"/>
          </g>
          <g class="dog-barbell-press">
            <line x1="78" y1="42" x2="242" y2="42" stroke="#5b524a" stroke-width="5" stroke-linecap="round"/>
            <rect x="64" y="24" width="11" height="36" rx="3" fill="#d9532f"/>
            <rect x="78" y="28" width="7" height="28" rx="2.5" fill="#2a7b5c"/>
            <rect x="245" y="24" width="11" height="36" rx="3" fill="#d9532f"/>
            <rect x="235" y="28" width="7" height="28" rx="2.5" fill="#2a7b5c"/>
            <rect x="129" y="42" width="10" height="24" rx="5" fill="#d98a42"/>
            <rect x="181" y="42" width="10" height="24" rx="5" fill="#d98a42"/>
            <path d="M52 24 L54 29 L59 31 L54 33 L52 38 L50 33 L45 31 L50 29 Z" fill="#d99a1c" class="dog-sparkle"/>
            <path d="M268 24 L270 29 L275 31 L270 33 L268 38 L266 33 L261 31 L266 29 Z" fill="#d99a1c" class="dog-sparkle"/>
          </g>
        </svg>`;
    } else if (scene === "deadlift") {
      caption = "Strongman Dusty pulling 100 kg deadlifts with flat sausage back!";
      sceneSvg = `${svgHead}${mcmDecor}
          <rect x="114" y="114" width="12" height="26" rx="6" fill="#d98a42"/>
          <rect x="172" y="114" width="12" height="26" rx="6" fill="#d98a42"/>
          <g class="dog-deadlift-pull">
            <g class="dog-wag-tail"><path d="M98 92 Q78 76 86 62" fill="none" stroke="#5c341d" stroke-width="7.5" stroke-linecap="round"/></g>
            <rect x="98" y="80" width="96" height="34" rx="17" fill="#6d3e23"/>
            <ellipse cx="146" cy="99" rx="32" ry="10" fill="#d98a42" opacity="0.88"/>
            <circle cx="192" cy="68" r="18" fill="#6d3e23"/>
            <rect x="200" y="64" width="25" height="13" rx="6.5" fill="#d98a42"/>
            <circle cx="225" cy="68" r="3.8" fill="#1e1815"/>
            <circle cx="201" cy="63" r="2.4" fill="#1e1815"/>
            <ellipse cx="183" cy="72" rx="6" ry="12" transform="rotate(14 183 72)" fill="#4a2815" class="dog-ear-bob"/>
            <rect x="175" y="75" width="8" height="19" rx="4" transform="rotate(-14 175 75)" fill="#1e6f78"/>
            <line x1="94" y1="120" x2="236" y2="120" stroke="#5b524a" stroke-width="5" stroke-linecap="round"/>
            <circle cx="102" cy="120" r="18" fill="#d9532f"/>
            <circle cx="102" cy="120" r="5" fill="#d99a1c"/>
            <circle cx="228" cy="120" r="18" fill="#d9532f"/>
            <circle cx="228" cy="120" r="5" fill="#d99a1c"/>
            <rect x="148" y="96" width="11" height="24" rx="5.5" fill="#d98a42"/>
            <path d="M248 56 L250 61 L255 63 L250 65 L248 70 L246 65 L241 63 L246 61 Z" fill="#d99a1c" class="dog-sparkle"/>
          </g>
        </svg>`;
    } else if (scene === "reformer") {
      caption = "Reformer Dusty gliding smoothly — core tight, tail wagging!";
      sceneSvg = `${svgHead}${mcmDecor}
          <rect x="52" y="114" width="216" height="14" rx="4" fill="#1e6f78"/>
          <rect x="64" y="128" width="12" height="14" rx="2" fill="#261d17"/>
          <rect x="244" y="128" width="12" height="14" rx="2" fill="#261d17"/>
          <line x1="56" y1="108" x2="56" y2="122" stroke="#d9532f" stroke-width="5" stroke-linecap="round"/>
          <line x1="58" y1="108" x2="108" y2="108" stroke="#d99a1c" stroke-width="2.5" stroke-dasharray="4 3"/>
          <g class="dog-reformer-slide">
            <rect x="94" y="102" width="118" height="12" rx="4" fill="#d99a1c"/>
            <rect x="98" y="92" width="10" height="12" rx="3" fill="#2a7b5c"/>
            <g class="dog-wag-tail"><path d="M106 82 Q88 68 96 54" fill="none" stroke="#5c341d" stroke-width="7.5" stroke-linecap="round"/></g>
            <rect x="108" y="72" width="96" height="28" rx="14" fill="#6d3e23"/>
            <ellipse cx="156" cy="88" rx="34" ry="8.5" fill="#d98a42" opacity="0.88"/>
            <rect x="116" y="94" width="10" height="10" rx="5" fill="#d98a42"/>
            <rect x="188" y="94" width="10" height="10" rx="5" fill="#d98a42"/>
            <circle cx="204" cy="64" r="15.5" fill="#6d3e23"/>
            <rect x="210" y="61" width="22" height="11" rx="5.5" fill="#d98a42"/>
            <circle cx="232" cy="65" r="3.4" fill="#1e1815"/>
            <ellipse cx="196" cy="68" rx="5.5" ry="11" transform="rotate(14 196 68)" fill="#4a2815" class="dog-ear-bob"/>
            <rect x="190" y="70" width="7" height="16" rx="3.5" transform="rotate(-14 190 70)" fill="#d9532f"/>
          </g>
        </svg>`;
    } else if (scene === "squat") {
      caption = "Dachshund depth check: already low to the floor, still squatting clean!";
      sceneSvg = `${svgHead}${mcmDecor}
          <ellipse cx="136" cy="139" rx="10" ry="4.5" fill="#d98a42"/>
          <ellipse cx="184" cy="139" rx="10" ry="4.5" fill="#d98a42"/>
          <g class="dog-squat-body">
            <g class="dog-wag-tail"><path d="M112 96 Q90 82 98 68" fill="none" stroke="#5c341d" stroke-width="7.5" stroke-linecap="round"/></g>
            <rect x="112" y="82" width="84" height="32" rx="16" fill="#6d3e23"/>
            <ellipse cx="154" cy="100" rx="26" ry="10" fill="#d98a42" opacity="0.88"/>
            <rect x="129" y="108" width="12" height="19" rx="6" fill="#d98a42"/>
            <rect x="177" y="108" width="12" height="19" rx="6" fill="#d98a42"/>
            <line x1="72" y1="74" x2="248" y2="74" stroke="#5b524a" stroke-width="5" stroke-linecap="round"/>
            <rect x="58" y="55" width="12" height="38" rx="3" fill="#1e6f78"/>
            <rect x="73" y="60" width="7" height="28" rx="2.5" fill="#d99a1c"/>
            <rect x="250" y="55" width="12" height="38" rx="3" fill="#1e6f78"/>
            <rect x="240" y="60" width="7" height="28" rx="2.5" fill="#d99a1c"/>
            <circle cx="198" cy="70" r="17" fill="#6d3e23"/>
            <rect x="206" y="66" width="24" height="13" rx="6.5" fill="#d98a42"/>
            <circle cx="230" cy="70" r="3.8" fill="#1e1815"/>
            <circle cx="206" cy="65" r="2.3" fill="#1e1815"/>
            <ellipse cx="189" cy="74" rx="6" ry="12" transform="rotate(14 189 74)" fill="#4a2815" class="dog-ear-bob"/>
            <rect x="180" y="79" width="8" height="17" rx="4" transform="rotate(-16 180 79)" fill="#d9532f"/>
          </g>
        </svg>`;
    } else if (scene === "walk") {
      caption = "Long doggo on a brisk stroll — short legs, full zoomie pace!";
      sceneSvg = `${svgHead}${mcmDecor}
          <rect x="44" y="96" width="5" height="46" fill="#6b5d52" opacity="0.45"/>
          <ellipse cx="46.5" cy="74" rx="18" ry="26" fill="rgba(42, 123, 92, 0.25)"/>
          <g class="dog-paw-drift" fill="#2a7b5c"><circle cx="84" cy="128" r="3"/><circle cx="96" cy="134" r="2.6"/></g>
          <g class="dog-walk-body">
            <g class="dog-wag-tail"><path d="M98 92 Q78 72 86 58" fill="none" stroke="#5c341d" stroke-width="7.5" stroke-linecap="round"/></g>
            <rect x="108" y="112" width="11" height="25" rx="5.5" fill="#b46a2c" class="dog-leg-b"/>
            <rect x="192" y="112" width="11" height="25" rx="5.5" fill="#b46a2c" class="dog-leg-a"/>
            <rect x="98" y="82" width="118" height="34" rx="17" fill="#6d3e23"/>
            <ellipse cx="157" cy="102" rx="42" ry="11" fill="#d98a42" opacity="0.88"/>
            <rect x="116" y="113" width="11" height="25" rx="5.5" fill="#d98a42" class="dog-leg-a"/>
            <rect x="200" y="113" width="11" height="25" rx="5.5" fill="#d98a42" class="dog-leg-b"/>
            <rect x="196" y="80" width="9" height="24" rx="4.5" transform="rotate(-18 196 80)" fill="#d9532f"/>
            <circle cx="208" cy="105" r="3.5" fill="#d99a1c"/>
            <circle cx="216" cy="70" r="18" fill="#6d3e23"/>
            <rect x="224" y="66" width="27" height="14" rx="7" fill="#d98a42"/>
            <circle cx="251" cy="70" r="4" fill="#1e1815"/>
            <circle cx="225" cy="65" r="2.4" fill="#1e1815"/>
            <ellipse cx="206" cy="74" rx="7" ry="14" transform="rotate(18 206 74)" fill="#4a2815" class="dog-ear-bob"/>
          </g>
        </svg>`;
    } else if (scene === "chef") {
      caption = "Chef Dusty stirring a quick Low-FODMAP feast — bone appétit!";
      sceneSvg = `${svgHead}${mcmDecor}
          <rect x="206" y="106" width="58" height="34" rx="5" fill="#1e6f78"/>
          <rect x="210" y="90" width="50" height="22" rx="4" fill="#d9532f"/>
          <line x1="206" y1="90" x2="264" y2="90" stroke="#261d17" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M224 78 Q230 68 224 58" fill="none" stroke="#1e6f78" stroke-width="2.5" stroke-linecap="round" class="dog-steam-1"/>
          <path d="M242 75 Q248 65 242 55" fill="none" stroke="#d99a1c" stroke-width="2.5" stroke-linecap="round" class="dog-steam-2"/>
          <line x1="212" y1="88" x2="232" y2="54" stroke="#b46a2c" stroke-width="4.5" stroke-linecap="round" class="dog-chef-spoon"/>
          <g class="dog-wag-tail"><path d="M76 96 Q58 80 65 66" fill="none" stroke="#5c341d" stroke-width="7.5" stroke-linecap="round"/></g>
          <rect x="76" y="88" width="96" height="32" rx="16" fill="#6d3e23"/>
          <ellipse cx="124" cy="106" rx="34" ry="10" fill="#d98a42" opacity="0.88"/>
          <rect x="88" y="116" width="11" height="23" rx="5.5" fill="#d98a42"/>
          <rect x="150" y="116" width="11" height="23" rx="5.5" fill="#d98a42"/>
          <circle cx="172" cy="76" r="17" fill="#6d3e23"/>
          <rect x="179" y="72" width="24" height="13" rx="6.5" fill="#d98a42"/>
          <circle cx="203" cy="76" r="3.8" fill="#1e1815"/>
          <circle cx="180" cy="71" r="2.3" fill="#1e1815"/>
          <ellipse cx="163" cy="80" rx="6" ry="12" transform="rotate(14 163 80)" fill="#4a2815" class="dog-ear-bob"/>
          <rect x="157" y="82" width="7" height="20" rx="3.5" transform="rotate(-14 157 82)" fill="#d9532f"/>
          <path d="M155 62 C148 44, 165 38, 172 44 C179 38, 195 44, 188 62 Z" fill="#fffdf8" stroke="#ddd2bc" stroke-width="2"/>
          <rect x="157" y="59" width="29" height="6" rx="2" fill="#d9532f"/>
        </svg>`;
    } else if (scene === "shop") {
      caption = "Shopper Dusty pushing the pantry trolley!";
      sceneSvg = `${svgHead}${mcmDecor}
          <g class="dog-trolley-roll">
            <ellipse cx="222" cy="60" rx="12" ry="18" fill="#2a7b5c"/>
            <ellipse cx="238" cy="63" rx="10" ry="14" fill="#43aa83"/>
            <rect x="200" y="68" width="54" height="44" rx="6" fill="none" stroke="#1e6f78" stroke-width="4.5"/>
            <line x1="218" y1="68" x2="218" y2="112" stroke="#1e6f78" stroke-width="2.5"/>
            <line x1="236" y1="68" x2="236" y2="112" stroke="#1e6f78" stroke-width="2.5"/>
            <path d="M188 58 H200 L204 112" fill="none" stroke="#d9532f" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="208" cy="128" r="8" fill="#261d17"/>
            <circle cx="246" cy="128" r="8" fill="#261d17"/>
          </g>
          <g class="dog-wag-tail"><path d="M74 96 Q56 80 63 66" fill="none" stroke="#5c341d" stroke-width="7.5" stroke-linecap="round"/></g>
          <rect x="74" y="86" width="90" height="32" rx="16" fill="#6d3e23"/>
          <ellipse cx="119" cy="104" rx="32" ry="9.5" fill="#d98a42" opacity="0.88"/>
          <rect x="86" y="114" width="11" height="24" rx="5.5" fill="#d98a42"/>
          <rect x="144" y="114" width="11" height="24" rx="5.5" fill="#d98a42"/>
          <circle cx="164" cy="74" r="17" fill="#6d3e23"/>
          <rect x="171" y="70" width="24" height="13" rx="6.5" fill="#d98a42"/>
          <circle cx="195" cy="74" r="3.8" fill="#1e1815"/>
          <circle cx="172" cy="69" r="2.4" fill="#1e1815"/>
          <ellipse cx="155" cy="78" rx="6" ry="12" transform="rotate(14 155 78)" fill="#4a2815" class="dog-ear-bob"/>
          <path d="M150 82 L172 82 L161 98 Z" fill="#d9532f"/>
        </svg>`;
    } else if (scene === "cycle") {
      caption = "Cyclist Dusty out on the road — ears flapping in the breeze!";
      sceneSvg = `${svgHead}${mcmDecor}
          <!-- Outdoor Breeze Lines -->
          <line x1="34" y1="54" x2="72" y2="54" stroke="#1e6f78" stroke-width="3" stroke-linecap="round" class="dog-breeze-1"/>
          <line x1="28" y1="74" x2="62" y2="74" stroke="#d99a1c" stroke-width="2.5" stroke-linecap="round" class="dog-breeze-2"/>
          <!-- Spinning Multi-Spoke Bicycle Wheels -->
          <g class="dog-bike-wheel">
            <circle cx="96" cy="116" r="24" fill="none" stroke="#1e6f78" stroke-width="5"/>
            <line x1="96" y1="92" x2="96" y2="140" stroke="#1e6f78" stroke-width="2" opacity="0.55"/>
            <line x1="72" y1="116" x2="120" y2="116" stroke="#1e6f78" stroke-width="2" opacity="0.55"/>
            <line x1="79" y1="99" x2="113" y2="133" stroke="#1e6f78" stroke-width="1.6" opacity="0.45"/>
            <line x1="113" y1="99" x2="79" y2="133" stroke="#1e6f78" stroke-width="1.6" opacity="0.45"/>
          </g>
          <g class="dog-bike-wheel">
            <circle cx="222" cy="116" r="24" fill="none" stroke="#1e6f78" stroke-width="5"/>
            <line x1="222" y1="92" x2="222" y2="140" stroke="#1e6f78" stroke-width="2" opacity="0.55"/>
            <line x1="198" y1="116" x2="246" y2="116" stroke="#1e6f78" stroke-width="2" opacity="0.55"/>
            <line x1="205" y1="99" x2="239" y2="133" stroke="#1e6f78" stroke-width="1.6" opacity="0.45"/>
            <line x1="239" y1="99" x2="205" y2="133" stroke="#1e6f78" stroke-width="1.6" opacity="0.45"/>
          </g>
          <circle cx="154" cy="116" r="10" fill="none" stroke="#261d17" stroke-width="3" class="dog-bike-wheel"/>
          <path d="M96 116 L154 78 L222 116 M154 78 L154 116 L96 116 M198 62 L222 116" fill="none" stroke="#d9532f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="188" y1="62" x2="206" y2="62" stroke="#261d17" stroke-width="4.5" stroke-linecap="round"/>
          <g class="dog-walk-body">
            <g class="dog-wag-tail"><path d="M104 66 Q84 52 92 38" fill="none" stroke="#5c341d" stroke-width="7.5" stroke-linecap="round"/></g>
            <rect x="104" y="54" width="84" height="30" rx="15" fill="#6d3e23"/>
            <ellipse cx="146" cy="70" rx="28" ry="9" fill="#d98a42" opacity="0.88"/>
            <rect x="148" y="80" width="10" height="24" rx="5" fill="#d98a42" class="dog-leg-a"/>
            <rect x="176" y="70" width="10" height="20" rx="5" transform="rotate(-35 176 70)" fill="#d98a42"/>
            <circle cx="186" cy="44" r="16" fill="#6d3e23"/>
            <rect x="193" y="40" width="22" height="12" rx="6" fill="#d98a42"/>
            <circle cx="215" cy="44" r="3.6" fill="#1e1815"/>
            <circle cx="195" cy="40" r="2.2" fill="#1e1815"/>
            <ellipse cx="176" cy="48" rx="6" ry="12" transform="rotate(24 176 48)" fill="#4a2815" class="dog-ear-bob"/>
            <path d="M170 36 A16 14 0 0 1 202 36 Z" fill="#d99a1c"/>
            <rect x="173" y="49" width="7" height="16" rx="3.5" transform="rotate(-14 173 49)" fill="#d9532f"/>
          </g>
        </svg>`;
    } else if (scene === "calendar") {
      caption = "Planner Dusty keeping workouts, reformer & walkies on track!";
      sceneSvg = `${svgHead}${mcmDecor}
          <rect x="206" y="64" width="52" height="62" rx="8" fill="#fffdf8" stroke="#1e6f78" stroke-width="3.5"/>
          <rect x="206" y="64" width="52" height="16" rx="5" fill="#1e6f78"/>
          <circle cx="222" cy="96" r="5" fill="#d9532f"/>
          <circle cx="242" cy="96" r="5" fill="#2a7b5c"/>
          <circle cx="222" cy="112" r="5" fill="#d99a1c"/>
          <circle cx="242" cy="112" r="5" fill="#2a7b5c"/>
          <g class="dog-wag-tail"><path d="M74 96 Q56 80 63 66" fill="none" stroke="#5c341d" stroke-width="7.5" stroke-linecap="round"/></g>
          <rect x="74" y="86" width="94" height="32" rx="16" fill="#6d3e23"/>
          <ellipse cx="121" cy="104" rx="33" ry="9.5" fill="#d98a42" opacity="0.88"/>
          <rect x="86" y="114" width="11" height="24" rx="5.5" fill="#d98a42"/>
          <rect x="148" y="114" width="11" height="24" rx="5.5" fill="#d98a42"/>
          <circle cx="166" cy="74" r="17" fill="#6d3e23"/>
          <rect x="173" y="70" width="24" height="13" rx="6.5" fill="#d98a42"/>
          <circle cx="197" cy="74" r="3.8" fill="#1e1815"/>
          <circle cx="174" cy="69" r="2.4" fill="#1e1815"/>
          <ellipse cx="157" cy="78" rx="6" ry="12" transform="rotate(14 157 78)" fill="#4a2815" class="dog-ear-bob"/>
          <rect x="150" y="58" width="32" height="6.5" rx="3.2" fill="#d9532f"/>
          <circle cx="174" cy="94" r="5" fill="#d99a1c"/>
        </svg>`;
    } else {
      caption = "Snug as a sausage in a blanket — recharging those short legs!";
      sceneSvg = `${svgHead}${mcmDecor}
          <ellipse cx="160" cy="132" rx="88" ry="15" fill="#d99a1c" opacity="0.35"/>
          <ellipse cx="160" cy="128" rx="78" ry="12" fill="#d99a1c"/>
          <g class="dog-nap-breathe">
            <rect x="100" y="96" width="116" height="32" rx="16" fill="#6d3e23"/>
            <ellipse cx="158" cy="116" rx="40" ry="9" fill="#d98a42" opacity="0.82"/>
            <path d="M102 110 Q88 104 94 122" fill="none" stroke="#5c341d" stroke-width="7" stroke-linecap="round"/>
            <circle cx="214" cy="106" r="17" fill="#6d3e23"/>
            <rect x="220" y="109" width="24" height="11" rx="5.5" fill="#d98a42"/>
            <circle cx="244" cy="113" r="3.6" fill="#1e1815"/>
            <path d="M217 104 Q222 108 227 104" fill="none" stroke="#1e1815" stroke-width="2.2" stroke-linecap="round"/>
            <ellipse cx="204" cy="110" rx="6.5" ry="13" transform="rotate(10 204 110)" fill="#4a2815"/>
            <rect x="197" y="98" width="7" height="22" rx="3.5" transform="rotate(-14 197 98)" fill="#d9532f"/>
          </g>
          <text x="234" y="84" font-family="var(--font-display)" font-weight="700" font-size="16" fill="#1e6f78" class="dog-zzz-1">Z</text>
          <text x="249" y="68" font-family="var(--font-display)" font-weight="700" font-size="12" fill="#d9532f" class="dog-zzz-2">z</text>
        </svg>`;
    }

    return { sceneSvg, caption };
  }

  function renderDustyStage(scene = activeDustyScene) {
    activeDustyScene = scene;
    const stageBox = document.getElementById("dusty-stage-box");
    if (!stageBox) return;

    document.querySelectorAll("#dusty-scene-tabs .chip-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.dustyScene === scene);
    });

    const { sceneSvg, caption } = buildDustySceneMarkup(scene, 340);
    stageBox.innerHTML = `
      ${sceneSvg}
      <p class="muted-text small" style="margin-top:2px;font-weight:600;">${caption}</p>`;
  }

  function showDustyCelebration({ scene = "weights", badge = "Top Dog!", title = "Paw-some!", subtitle = "", actionLabel = "", actionTab = "" }) {
    const modal = document.getElementById("celebration-modal");
    if (!modal) {
      showToast(title);
      return;
    }
    const { sceneSvg } = buildDustySceneMarkup(scene, 270);
    document.getElementById("celebrate-svg-box").innerHTML = sceneSvg;
    document.getElementById("celebrate-badge").textContent = badge;
    document.getElementById("celebrate-title").textContent = title;
    document.getElementById("celebrate-sub").textContent = subtitle;

    const actionsEl = document.getElementById("celebrate-actions");
    actionsEl.innerHTML = `
      ${actionLabel && actionTab ? `<button type="button" class="btn btn-primary" id="celebrate-jump-btn">${escapeHtml(actionLabel)} →</button>` : ""}
      <button type="button" class="btn ${actionLabel ? "btn-secondary" : "btn-primary"}" id="celebrate-ok-btn">Woof! Nice!</button>`;

    document.getElementById("celebrate-ok-btn").addEventListener("click", closeCelebrationModal);
    const jumpBtn = document.getElementById("celebrate-jump-btn");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        closeCelebrationModal();
        switchTab(actionTab);
      });
    }
    modal.classList.remove("hidden");
  }

  function closeCelebrationModal() {
    const modal = document.getElementById("celebration-modal");
    if (modal) modal.classList.add("hidden");
  }

  function renderHomeTab() {
    const grid = document.getElementById("dusty-hub-grid");
    if (!grid) return;

    const now = new Date();
    const hour = now.getHours();
    const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const subEl = document.getElementById("home-greeting-sub");
    if (subEl) {
      subEl.textContent = `${greet}! Tap any sausage dog below to jump straight into your plan.`;
    }

    const weekLifts = getSessionsThisWeekCount();
    const todayWalks = state.dustyWalks.filter((w) => sameCalendarDay(new Date(w.date), now)).length;
    const liftsStat = document.getElementById("home-stat-lifts");
    const walksStat = document.getElementById("home-stat-walks");
    if (liftsStat) liftsStat.textContent = `${Math.min(weekLifts, 2)} / 2`;
    if (walksStat) walksStat.textContent = todayWalks;

    const thisMonthWorkouts = state.history.filter((h) => {
      const d = new Date(h.date);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;
    const thisMonthRef = state.reformerSessions.filter((r) => {
      const d = new Date(r.date);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;
    const thisMonthWalks = state.dustyWalks.filter((w) => {
      const d = new Date(w.date);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;
    const thisMonthCycles = state.cycleRides.filter((c) => {
      const d = new Date(c.date);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;

    const liftKeys = ["squat", "deadlift", "cleanpress", "overheadpress"];
    const avgGoalPct = Math.round(
      liftKeys.reduce((sum, key) => {
        const w = toDisplayWeight(state.weights[key]);
        const g = toDisplayWeight(state.goalWeights?.[key] || GOAL_WEIGHTS_KG[key]);
        return sum + (g > 0 ? Math.min(100, (w / g) * 100) : 0);
      }, 0) / liftKeys.length
    );

    const favCount = getAllKnownRecipes().filter((r) => !isDislikedRecipe(r.id) && isFavoriteRecipe(r.id)).length;
    const shopTotal = state.shoppingList.length;
    const shopLeft = state.shoppingList.filter((i) => !i.checked).length;
    const lastWalkText = state.dustyWalks.length > 0 ? formatWalkDayLabel(state.dustyWalks[0].date) : "Waiting by lead";

    const cards = [
      {
        tab: "calendar",
        scene: "calendar",
        tone: "tone-teal",
        name: "Planner Dusty",
        role: "Monthly Calendar",
        quote: "\"Everything in one spot — let's keep the tail-wag streak alive!\"",
        stat: `${thisMonthWorkouts} lifts · ${thisMonthRef} reformer · ${thisMonthWalks} walks`,
        cta: "Calendar"
      },
      {
        tab: "train",
        scene: "weights",
        tone: "",
        name: "Coach Dusty",
        role: "2×/Week Workout Checklist",
        quote: "\"Short legs, big lifts — tap sets off as you go!\"",
        stat: `Next: ${state.nextDay === "B" ? "Session 2" : "Session 1"} · ${Math.min(weekLifts, 2)}/2 this week`,
        cta: "Train"
      },
      {
        tab: "lifts",
        scene: "deadlift",
        tone: "tone-mustard",
        name: "Strongman Dusty",
        role: "Targets, Progress & Form",
        quote: "\"Slow & steady wins the sausage race — raising the bar-k!\"",
        stat: `${avgGoalPct}% toward Milestone Goals`,
        cta: "Lifts & Form"
      },
      {
        tab: "cycle",
        scene: "cycle",
        tone: "tone-teal",
        name: "Cyclist Dusty",
        role: "Bike Ride Tracker",
        quote: "\"Wind in the floppy ears — out on the open road!\"",
        stat: `${thisMonthCycles} ride(s) this month`,
        cta: "Cycle"
      },
      {
        tab: "recipes",
        scene: "chef",
        tone: "tone-emerald",
        name: "Chef Dusty",
        role: "50 Daily Low-FODMAP Meals",
        quote: "\"Quick recipes, zero chicken, zero mushrooms — bone appétit!\"",
        stat: `${RECIPES.length} meals today · ${favCount} favourites`,
        cta: "Recipes"
      },
      {
        tab: "shop",
        scene: "shop",
        tone: "tone-teal",
        name: "Shopper Dusty",
        role: "Smart Shopping List",
        quote: "\"All your recipe ingredients + extras in one tidy trolley.\"",
        stat: shopTotal === 0 ? "Basket empty" : `${shopLeft} left of ${shopTotal} items`,
        cta: "Shopping List"
      },
      {
        tab: "dusty",
        scene: "walk",
        tone: "tone-mustard",
        name: "Walkies Dusty",
        role: "Walk Tracker",
        quote: "\"Got my lead ready — let's get those daily steps in!\"",
        stat: `${todayWalks} walk(s) today · Last: ${lastWalkText}`,
        cta: "Dusty"
      }
    ];

    grid.innerHTML = cards
      .map((c) => {
        const { sceneSvg } = buildDustySceneMarkup(c.scene, 240);
        return `
        <button type="button" class="dusty-hub-card ${c.tone}" data-hub-tab="${c.tab}">
          <div class="dusty-hub-top">
            <div class="dusty-hub-title-row">
              <div>
                <h2 class="card-title">${escapeHtml(c.name)}</h2>
                <span class="dusty-hub-role">${escapeHtml(c.role)}</span>
              </div>
            </div>
          </div>
          <div class="dusty-hub-stage">${sceneSvg}</div>
          <p class="dusty-hub-quote">${escapeHtml(c.quote)}</p>
          <div class="dusty-hub-footer">
            <span class="muted-text">${escapeHtml(c.stat)}</span>
            <span class="dusty-hub-go">Open ${escapeHtml(c.cta)} →</span>
          </div>
        </button>`;
      })
      .join("");

    grid.querySelectorAll(".dusty-hub-card").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.hubTab));
    });
  }

  function triggerDustyCelebrate() {
    const stageBox = document.getElementById("dusty-stage-box");
    if (!stageBox) return;
    stageBox.classList.remove("celebrate");
    void stageBox.offsetWidth;
    stageBox.classList.add("celebrate");
  }

  function toLocalDateValue(dateObj) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())}`;
  }

  function formatWalkDayLabel(isoDate) {
    const d = new Date(isoDate);
    const now = new Date();
    const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (sameCalendarDay(d, now)) return "Today";
    if (sameCalendarDay(d, yesterday)) return "Yesterday";
    return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  }

  function sameCalendarDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function logDustyWalk({ datetimeIso, duration, type, notes }) {
    state.dustyWalks.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      date: datetimeIso || new Date().toISOString(),
      duration: Number(duration) || 25,
      type: type || "Neighborhood Loop",
      notes: (notes || "").trim()
    });
    state.dustyWalks.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveState();
    renderDustyTab();
    triggerDustyCelebrate();
    const walkEntry = state.dustyWalks[0];
    showDustyCelebration({
      scene: "walk",
      badge: "Walkies Logged!",
      title: "Tail-Wagging Trailblazer!",
      subtitle: `${walkEntry.duration} min · ${walkEntry.type} (${formatWalkDayLabel(walkEntry.date)}). Dusty's stubby legs are beaming!`
    });
  }

  function renderDustyTab() {
    renderDustyStage(activeDustyScene);

    const dateInput = document.getElementById("dusty-walk-date");
    if (dateInput && !dateInput.value) {
      dateInput.value = toLocalDateValue(new Date());
    }

    const now = new Date();
    const todayWalks = state.dustyWalks.filter((w) => sameCalendarDay(new Date(w.date), now));
    const sevenDaysAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
    const weekWalks = state.dustyWalks.filter((w) => new Date(w.date) >= sevenDaysAgo);

    document.getElementById("dusty-today-count").textContent = todayWalks.length;
    document.getElementById("dusty-week-count").textContent = weekWalks.length;

    const statusEl = document.getElementById("dusty-last-walk-status");
    const subEl = document.getElementById("dusty-last-walk-sub");
    if (state.dustyWalks.length === 0) {
      statusEl.textContent = "Waiting by the lead...";
      subEl.textContent = "Tap a quick walk below — Dusty's tail is already wagging!";
    } else {
      const latest = state.dustyWalks[0];
      statusEl.textContent = `Walked ${formatWalkDayLabel(latest.date)}`;
      subEl.textContent = `${latest.duration} min · ${latest.type}${latest.notes ? ` · "${latest.notes}"` : ""}`;
    }

    // 7-day consistency strip
    const stripEl = document.getElementById("dusty-week-strip");
    const daysHtml = [];
    for (let offset = 6; offset >= 0; offset--) {
      const dayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
      const count = state.dustyWalks.filter((w) => sameCalendarDay(new Date(w.date), dayDate)).length;
      const dayLbl = dayDate.toLocaleDateString(undefined, { weekday: "short" });
      const isToday = offset === 0;
      daysHtml.push(`
        <div class="dusty-day-pill ${count > 0 ? "walked" : ""} ${isToday ? "today" : ""}">
          <span class="dusty-day-name">${isToday ? "Today" : dayLbl}</span>
          <span class="dusty-day-count">${count > 0 ? `${count} 🐾` : "—"}</span>
        </div>`);
    }
    stripEl.innerHTML = daysHtml.join("");

    // Walk history list (date only, no clock time)
    const listEl = document.getElementById("dusty-history-list");
    if (state.dustyWalks.length === 0) {
      listEl.innerHTML = `<p class="muted-text small">No walks logged yet for Dusty. Use the quick buttons above whenever you get back!</p>`;
    } else {
      listEl.innerHTML = state.dustyWalks
        .map((w) => {
          const dayLabel = formatWalkDayLabel(w.date);
          return `
          <div class="history-item">
            <div>
              <strong>${escapeHtml(w.type)} · ${w.duration} min</strong>
              <p class="muted-text small">${escapeHtml(dayLabel)}</p>
              ${w.notes ? `<p class="small" style="margin-top:4px;">"${escapeHtml(w.notes)}"</p>` : ""}
            </div>
            <button type="button" class="btn btn-sm btn-secondary delete-walk-btn" data-id="${w.id}">Remove</button>
          </div>`;
        })
        .join("");

      listEl.querySelectorAll(".delete-walk-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const id = e.currentTarget.dataset.id;
          state.dustyWalks = state.dustyWalks.filter((w) => w.id !== id);
          saveState();
          renderDustyTab();
        });
      });
    }
  }

  // ---------- Cycle (Bike Ride) Tracker ----------
  function formatCycleMetaParts(c) {
    const parts = [];
    if (Number(c.duration) > 0) parts.push(`${c.duration} min`);
    if (Number(c.distanceKm) > 0) parts.push(`${c.distanceKm} km`);
    return parts;
  }

  function logCycleRide({ dateIso, duration = 0, distanceKm = 0, type, notes, celebrate = true }) {
    state.cycleRides.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      date: dateIso || new Date().toISOString(),
      duration: Number(duration) || 0,
      distanceKm: Number(distanceKm) || 0,
      type: type || "Bike Ride",
      notes: (notes || "").trim()
    });
    state.cycleRides.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveState();
    renderCycleTab();
    if (celebrate) {
      const latest = state.cycleRides[0];
      const parts = formatCycleMetaParts(latest);
      const extraTxt = parts.length > 0 ? ` (${parts.join(" · ")})` : "";
      showDustyCelebration({
        scene: "cycle",
        badge: "Ride Logged!",
        title: "Wheely Good Pedal Session!",
        subtitle: `${latest.type}${extraTxt} saved and added to your Calendar!`
      });
    }
  }

  function renderCycleTab() {
    const dateInput = document.getElementById("cycle-date");
    if (dateInput && !dateInput.value) {
      dateInput.value = toLocalDateValue(new Date());
    }

    const now = new Date();
    const sevenDaysAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
    const weekRides = state.cycleRides.filter((c) => new Date(c.date) >= sevenDaysAgo);
    const monthRides = state.cycleRides.filter((c) => {
      const d = new Date(c.date);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    });
    const totalKm = Math.round(state.cycleRides.reduce((s, c) => s + (Number(c.distanceKm) || 0), 0) * 10) / 10;

    const weekEl = document.getElementById("cycle-week-count");
    const monthEl = document.getElementById("cycle-month-count");
    const kmEl = document.getElementById("cycle-total-km");
    if (weekEl) weekEl.textContent = weekRides.length;
    if (monthEl) monthEl.textContent = monthRides.length;
    if (kmEl) kmEl.textContent = `${totalKm} km`;

    const cycleMsg =
      state.cycleRides.length === 0
        ? "Cyclist Dusty: Helmet on! Log an outdoor bike ride and I'll pop it straight onto your Calendar."
        : `Cyclist Dusty: ${state.cycleRides.length} ride(s) logged (${totalKm} km total) — keep those wheels spinning!`;
    setCoachDustyBar("cycle-coach-dusty", "cycle", cycleMsg);

    const statusEl = document.getElementById("cycle-last-status");
    const subEl = document.getElementById("cycle-last-sub");
    if (statusEl && subEl) {
      if (state.cycleRides.length === 0) {
        statusEl.textContent = "No bike rides logged yet";
        subEl.textContent = "Tap a quick ride below or add custom ride details.";
      } else {
        const latest = state.cycleRides[0];
        const parts = formatCycleMetaParts(latest);
        statusEl.textContent = `${latest.type} — ${formatWalkDayLabel(latest.date)}`;
        subEl.textContent = [
          ...parts,
          latest.notes ? `"${latest.notes}"` : parts.length === 0 ? "Logged to Calendar" : ""
        ]
          .filter(Boolean)
          .join(" · ");
      }
    }

    const listEl = document.getElementById("cycle-history-list");
    if (!listEl) return;
    if (state.cycleRides.length === 0) {
      listEl.innerHTML = `<p class="muted-text small">No cycles logged yet. Pick a quick outdoor ride above or add a ride!</p>`;
      return;
    }

    listEl.innerHTML = state.cycleRides
      .map((c) => {
        const parts = formatCycleMetaParts(c);
        const titleTxt = parts.length > 0 ? `${c.type} · ${parts.join(" · ")}` : c.type;
        return `
        <div class="history-item">
          <div>
            <strong>${escapeHtml(titleTxt)}</strong>
            <p class="muted-text small">${escapeHtml(formatWalkDayLabel(c.date))}</p>
            ${c.notes ? `<p class="small" style="margin-top:4px;">"${escapeHtml(c.notes)}"</p>` : ""}
          </div>
          <button type="button" class="btn btn-sm btn-secondary delete-cycle-btn" data-id="${c.id}">Remove</button>
        </div>`;
      })
      .join("");

    listEl.querySelectorAll(".delete-cycle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        state.cycleRides = state.cycleRides.filter((x) => x.id !== id);
        saveState();
        renderCycleTab();
      });
    });
  }

  // ---------- Monthly Calendar Overview ----------
  const nowInit = new Date();
  let calendarState = {
    year: nowInit.getFullYear(),
    month: nowInit.getMonth(), // 0-11
    selectedKey: toDateKey(nowInit),
    filter: "all" // all | workouts | walks
  };

  function toDateKey(d) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function renderCalendarTab() {
    const { year, month, selectedKey, filter } = calendarState;
    const monthStart = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (monthStart.getDay() + 6) % 7; // Mon=0 .. Sun=6
    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
    const todayKey = toDateKey(new Date());

    document.getElementById("cal-month-title").textContent = monthStart.toLocaleDateString(undefined, {
      month: "long",
      year: "numeric"
    });

    document.querySelectorAll("[data-cal-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.calFilter === filter);
    });

    // Group workouts and Dusty walks by YYYY-MM-DD
    const workoutsByDay = {};
    state.history.forEach((h) => {
      const k = toDateKey(new Date(h.date));
      if (!workoutsByDay[k]) workoutsByDay[k] = [];
      workoutsByDay[k].push(h);
    });

    const walksByDay = {};
    state.dustyWalks.forEach((w) => {
      const k = toDateKey(new Date(w.date));
      if (!walksByDay[k]) walksByDay[k] = [];
      walksByDay[k].push(w);
    });

    const reformerByDay = {};
    state.reformerSessions.forEach((r) => {
      const k = toDateKey(new Date(r.date));
      if (!reformerByDay[k]) reformerByDay[k] = [];
      reformerByDay[k].push(r);
    });

    const classesByDay = {};
    state.gymClasses.forEach((gc) => {
      const k = toDateKey(new Date(gc.date));
      if (!classesByDay[k]) classesByDay[k] = [];
      classesByDay[k].push(gc);
    });

    const cyclesByDay = {};
    state.cycleRides.forEach((c) => {
      const k = toDateKey(new Date(c.date));
      if (!cyclesByDay[k]) cyclesByDay[k] = [];
      cyclesByDay[k].push(c);
    });

    let monthWorkoutCount = 0;
    let monthReformerCount = 0;
    let monthClassCount = 0;
    let monthCycleCount = 0;
    let monthWalkCount = 0;
    let monthActiveDays = 0;

    const showWorkouts = filter === "all" || filter === "workouts";
    const showReformer = filter === "all" || filter === "reformer";
    const showClasses = filter === "all" || filter === "classes";
    const showCycles = filter === "all" || filter === "cycles";
    const showWalks = filter === "all" || filter === "walks";

    const cells = [];
    for (let idx = 0; idx < totalCells; idx++) {
      const dayNumFromStart = idx - startOffset + 1;
      const cellDate = new Date(year, month, dayNumFromStart);
      const isOutside = cellDate.getMonth() !== month;
      const key = toDateKey(cellDate);
      const dayWorkouts = workoutsByDay[key] || [];
      const dayReformer = reformerByDay[key] || [];
      const dayClasses = classesByDay[key] || [];
      const dayCycles = cyclesByDay[key] || [];
      const dayWalks = walksByDay[key] || [];

      if (!isOutside) {
        monthWorkoutCount += dayWorkouts.length;
        monthReformerCount += dayReformer.length;
        monthClassCount += dayClasses.length;
        monthCycleCount += dayCycles.length;
        monthWalkCount += dayWalks.length;
        if (dayWorkouts.length > 0 || dayReformer.length > 0 || dayClasses.length > 0 || dayCycles.length > 0 || dayWalks.length > 0) {
          monthActiveDays += 1;
        }
      }

      const eventBars = [];
      if (showWorkouts) {
        dayWorkouts.forEach((w) => {
          const lbl = w.day === "B" ? "Session 2 · Deadlift" : "Session 1 · Squat";
          eventBars.push(`<span class="cal-event-bar cal-event-workout" title="${escapeHtml(w.title)}">${lbl}</span>`);
        });
      }
      if (showReformer) {
        dayReformer.forEach(() => {
          eventBars.push(
            `<span class="cal-event-bar cal-event-reformer" title="Reformer">Reformer</span>`
          );
        });
      }
      if (showClasses) {
        dayClasses.forEach((gc) => {
          eventBars.push(
            `<span class="cal-event-bar cal-event-class" title="${escapeHtml(gc.name || "Gym Class")}">${escapeHtml(gc.name || "Gym Class")}</span>`
          );
        });
      }
      if (showCycles) {
        dayCycles.forEach((c) => {
          const parts = [];
          if (Number(c.duration) > 0) parts.push(`${c.duration}m`);
          if (Number(c.distanceKm) > 0) parts.push(`${c.distanceKm}k`);
          const barLabel = parts.length > 0 ? `Cycle · ${parts.join(" · ")}` : "Cycle";
          eventBars.push(
            `<span class="cal-event-bar cal-event-cycle" title="${escapeHtml(c.type)}">${escapeHtml(barLabel)}</span>`
          );
        });
      }
      if (showWalks) {
        dayWalks.forEach((w) => {
          const shortType = w.type.split(" ")[0];
          eventBars.push(
            `<span class="cal-event-bar cal-event-walk" title="${escapeHtml(w.type)} (${w.duration} min)">Dusty · ${w.duration}m ${escapeHtml(shortType)}</span>`
          );
        });
      }

      const visibleBars = eventBars.slice(0, 3).join("");
      const overflowNote =
        eventBars.length > 3 ? `<span class="cal-more-note">+${eventBars.length - 3} more</span>` : "";

      cells.push(`
        <button type="button"
          class="cal-cell ${isOutside ? "outside" : ""} ${key === todayKey ? "today" : ""} ${key === selectedKey ? "selected" : ""}"
          data-cal-date="${key}"
          data-cal-month="${cellDate.getMonth()}"
          data-cal-year="${cellDate.getFullYear()}">
          <div class="cal-day-head">
            <span class="cal-day-num">${cellDate.getDate()}</span>
            <span class="cal-cell-plus" aria-hidden="true">+</span>
          </div>
          ${visibleBars}
          ${overflowNote}
        </button>`);
    }

    document.getElementById("cal-month-workouts").textContent = monthWorkoutCount;
    const refCountEl = document.getElementById("cal-month-reformer");
    if (refCountEl) refCountEl.textContent = monthReformerCount;
    const clsCountEl = document.getElementById("cal-month-classes");
    if (clsCountEl) clsCountEl.textContent = monthClassCount;
    const cycCountEl = document.getElementById("cal-month-cycles");
    if (cycCountEl) cycCountEl.textContent = monthCycleCount;
    document.getElementById("cal-month-walks").textContent = monthWalkCount;
    document.getElementById("cal-month-active-days").textContent = monthActiveDays;

    const calTotalActs = monthWorkoutCount + monthReformerCount + monthClassCount + monthCycleCount + monthWalkCount;
    const calMsg =
      calTotalActs === 0
        ? "Coach Dusty: Fresh month! Let's start on the right paw — tap any day to log Lifts, reformer, Classes, Cycles, or Walkies."
        : `Coach Dusty: ${monthWorkoutCount} workout(s), ${monthReformerCount} reformer, ${monthClassCount} class(es), ${monthCycleCount} cycle(s) & ${monthWalkCount} walk(s) this month!`;
    setCoachDustyBar("cal-coach-dusty", "calendar", calMsg);

    const grid = document.getElementById("calendar-grid");
    grid.innerHTML = cells.join("");

    grid.querySelectorAll("[data-cal-date]").forEach((cell) => {
      cell.addEventListener("click", (e) => {
        const el = e.currentTarget;
        calendarState.selectedKey = el.dataset.calDate;
        calendarState.month = Number(el.dataset.calMonth);
        calendarState.year = Number(el.dataset.calYear);
        renderCalendarTab();
      });
    });

    renderCalendarDayDetail(
      selectedKey,
      workoutsByDay[selectedKey] || [],
      reformerByDay[selectedKey] || [],
      classesByDay[selectedKey] || [],
      cyclesByDay[selectedKey] || [],
      walksByDay[selectedKey] || []
    );
  }

  function logReformerOnDate(dateKey) {
    const [y, m, d] = dateKey.split("-").map(Number);
    const entryDate = new Date(y, m - 1, d, 10, 0, 0);
    state.reformerSessions.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      date: entryDate.toISOString()
    });
    state.reformerSessions.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveState();
    renderCalendarTab();
    showDustyCelebration({
      scene: "reformer",
      badge: "Reformer Logged!",
      title: "Long & Strong Sausage Stretch!",
      subtitle: `Reformer saved for ${dateKey}. Dusty's core is cheering you on!`
    });
  }

  function logGymClassOnDate(dateKey, className = "") {
    const [y, m, d] = dateKey.split("-").map(Number);
    const entryDate = new Date(y, m - 1, d, 18, 0, 0);
    const cleanName = (className || "").trim() || "Gym Class";
    state.gymClasses.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      date: entryDate.toISOString(),
      name: cleanName
    });
    state.gymClasses.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveState();
    renderCalendarTab();
    showToast(`Logged ${cleanName} on ${dateKey}`);
  }

  function quickLogWorkoutOnDate(dayKey, dateKey) {
    const day = PROGRAM_DAYS[dayKey];
    if (!day) return;
    const [y, m, d] = dateKey.split("-").map(Number);
    const entryDate = new Date(y, m - 1, d, 17, 0, 0);

    const loggedExercises = day.exercises.map((ex) => {
      const targetKg = getExerciseTargetKg(ex);
      return {
        id: ex.id,
        name: ex.name,
        liftKey: ex.liftKey,
        isBarbell: ex.isBarbell !== false,
        targetWeightKg: targetKg,
        actualWeightKg: targetKg,
        topWeightKg: targetKg,
        setsDone: ex.sets,
        targetSets: ex.sets,
        targetReps: ex.reps,
        metTarget: true
      };
    });

    state.history.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      date: entryDate.toISOString(),
      day: dayKey,
      title: day.title,
      rpe: 7,
      notes: "Logged from Calendar",
      snapshotWeightsKg: { ...state.weights },
      exercises: loggedExercises
    });
    state.history.sort((a, b) => new Date(b.date) - new Date(a.date));
    state.nextDay = dayKey === "A" ? "B" : "A";
    saveState();
    renderCalendarTab();
    showToast(`Logged ${day.code} on ${dateKey}`);
  }

  function renderCalendarDayDetail(dateKey, dayWorkouts, dayReformer, dayClasses, dayCycles, dayWalks) {
    const [y, m, d] = dateKey.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    const prettyDate = dateObj.toLocaleDateString(undefined, {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric"
    });

    const workoutsHtml =
      dayWorkouts.length === 0
        ? `<p class="muted-text small">No workouts logged on this day.</p>`
        : dayWorkouts
            .map((h) => {
              const exText = h.exercises
                .map((e) => `${e.name.split(" (")[0]}: ${formatWeight(e.topWeightKg)}`)
                .join(" · ");
              return `
              <div class="cal-entry-row">
                <div>
                  <strong>${h.day === "B" ? "Session 2" : "Session 1"} — ${escapeHtml(h.title)}</strong>
                  <p class="muted-text small">RPE ${h.rpe}/10 · ${escapeHtml(exText)}</p>
                  ${h.notes ? `<p class="small" style="margin-top:2px;">"${escapeHtml(h.notes)}"</p>` : ""}
                </div>
                <button type="button" class="shop-del-btn cal-del-workout" data-id="${h.id}" title="Remove workout">&times;</button>
              </div>`;
            })
            .join("");

    const reformerHtml =
      dayReformer.length === 0
        ? `<p class="muted-text small">No reformer session logged on this day.</p>`
        : dayReformer
            .map(
              (r) => `
              <div class="cal-entry-row">
                <div>
                  <strong>Reformer</strong>
                  <p class="muted-text small">Completed</p>
                </div>
                <button type="button" class="shop-del-btn cal-del-reformer" data-id="${r.id}" title="Remove Reformer">&times;</button>
              </div>`
            )
            .join("");

    const classesHtml =
      dayClasses.length === 0
        ? `<p class="muted-text small">No gym class logged on this day.</p>`
        : dayClasses
            .map(
              (gc) => `
              <div class="cal-entry-row">
                <div>
                  <strong>${escapeHtml(gc.name || "Gym Class")}</strong>
                  <p class="muted-text small">Gym Class</p>
                </div>
                <button type="button" class="shop-del-btn cal-del-class" data-id="${gc.id}" title="Remove gym class">&times;</button>
              </div>`
            )
            .join("");

    const cyclesHtml =
      dayCycles.length === 0
        ? `<p class="muted-text small">No bike ride logged on this day.</p>`
        : dayCycles
            .map((c) => {
              const parts = formatCycleMetaParts(c);
              const titleTxt = parts.length > 0 ? `${c.type} · ${parts.join(" · ")}` : c.type;
              const subTxt = c.notes ? `"${c.notes}"` : "Ride completed";
              return `
              <div class="cal-entry-row">
                <div>
                  <strong>${escapeHtml(titleTxt)}</strong>
                  <p class="muted-text small">${escapeHtml(subTxt)}</p>
                </div>
                <button type="button" class="shop-del-btn cal-del-cycle" data-id="${c.id}" title="Remove ride">&times;</button>
              </div>`;
            })
            .join("");

    const walksHtml =
      dayWalks.length === 0
        ? `<p class="muted-text small">No Dusty walks logged on this day.</p>`
        : dayWalks
            .map((w) => `
              <div class="cal-entry-row">
                <div>
                  <strong>${escapeHtml(w.type)} · ${w.duration} min</strong>
                  <p class="muted-text small">${w.notes ? `"${escapeHtml(w.notes)}"` : "Walk completed"}</p>
                </div>
                <button type="button" class="shop-del-btn cal-del-walk" data-id="${w.id}" title="Remove walk">&times;</button>
              </div>`)
            .join("");

    const detailEl = document.getElementById("cal-day-detail");
    detailEl.innerHTML = `
      <span class="eyebrow">Day Inspector</span>
      <h2 class="card-title">${escapeHtml(prettyDate)}</h2>

      <div class="cal-inspector-section">
        <h3>Strength Workouts (${dayWorkouts.length})</h3>
        ${workoutsHtml}
        <div class="cal-quick-actions">
          <button type="button" class="btn btn-sm btn-secondary cal-quick-workout-btn" data-day="A">+ Quick-Log Session 1 (Squat &amp; Press)</button>
          <button type="button" class="btn btn-sm btn-secondary cal-quick-workout-btn" data-day="B">+ Quick-Log Session 2 (Deadlift &amp; Press)</button>
          <button type="button" class="btn btn-sm btn-primary" id="cal-go-train-btn">Open Full Workout in Train Tab</button>
        </div>
      </div>

      <div class="cal-inspector-section">
        <h3>Reformer (${dayReformer.length})</h3>
        ${reformerHtml}
        <div class="cal-quick-actions">
          <button type="button" class="btn btn-sm btn-secondary cal-quick-reformer-btn">+ Log Reformer</button>
        </div>
      </div>

      <div class="cal-inspector-section">
        <h3>Gym Class (${dayClasses.length})</h3>
        ${classesHtml}
        <form class="cal-class-inline-form" id="cal-gym-class-form" style="margin-top:8px;">
          <input type="text" id="cal-gym-class-name" placeholder="Class name (optional, e.g. Circuits, HIIT)" />
          <button type="submit" class="btn btn-sm btn-secondary">+ Log Gym Class</button>
        </form>
      </div>

      <div class="cal-inspector-section">
        <h3>Cycle (${dayCycles.length})</h3>
        ${cyclesHtml}
        <div class="cal-quick-actions">
          <button type="button" class="btn btn-sm btn-secondary cal-quick-cycle-btn" data-type="Bike Ride">+ Log Bike Ride</button>
        </div>
      </div>

      <div class="cal-inspector-section">
        <h3>Dusty's Walks (${dayWalks.length})</h3>
        ${walksHtml}
        <div class="cal-quick-actions">
          <button type="button" class="btn btn-sm btn-secondary cal-quick-walk-btn" data-dur="15" data-type="Quick Potty / Sniff">+ Log 15m Quick Sniff</button>
          <button type="button" class="btn btn-sm btn-secondary cal-quick-walk-btn" data-dur="25" data-type="Neighborhood Loop">+ Log 25m Neighborhood Loop</button>
          <button type="button" class="btn btn-sm btn-secondary cal-quick-walk-btn" data-dur="45" data-type="Park / Trail Walk">+ Log 45m Park Walk</button>
        </div>
      </div>`;

    document.getElementById("cal-go-train-btn").addEventListener("click", () => switchTab("train"));

    detailEl.querySelectorAll(".cal-quick-workout-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => quickLogWorkoutOnDate(e.currentTarget.dataset.day, dateKey));
    });

    detailEl.querySelectorAll(".cal-quick-reformer-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        logReformerOnDate(dateKey);
      });
    });

    const classForm = document.getElementById("cal-gym-class-form");
    if (classForm) {
      classForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameEl = document.getElementById("cal-gym-class-name");
        logGymClassOnDate(dateKey, nameEl ? nameEl.value : "");
      });
    }

    detailEl.querySelectorAll(".cal-quick-cycle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const type = e.currentTarget.dataset.type || "Bike Ride";
        const rideDate = new Date(y, m - 1, d, 11, 0, 0);
        logCycleRide({
          dateIso: rideDate.toISOString(),
          duration: 0,
          distanceKm: 0,
          type,
          notes: "",
          celebrate: true
        });
        renderCalendarTab();
      });
    });

    detailEl.querySelectorAll(".cal-quick-walk-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const dur = Number(e.currentTarget.dataset.dur) || 25;
        const type = e.currentTarget.dataset.type || "Neighborhood Loop";
        const walkDate = new Date(y, m - 1, d, 9, 0, 0);
        logDustyWalk({
          datetimeIso: walkDate.toISOString(),
          duration: dur,
          type,
          notes: ""
        });
        renderCalendarTab();
        showToast(`Logged Dusty ${dur}m walk on ${dateKey}`);
      });
    });

    detailEl.querySelectorAll(".cal-del-workout").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        state.history = state.history.filter((x) => x.id !== id);
        saveState();
        renderCalendarTab();
      });
    });

    detailEl.querySelectorAll(".cal-del-reformer").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        state.reformerSessions = state.reformerSessions.filter((r) => r.id !== id);
        saveState();
        renderCalendarTab();
      });
    });

    detailEl.querySelectorAll(".cal-del-class").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        state.gymClasses = state.gymClasses.filter((gc) => gc.id !== id);
        saveState();
        renderCalendarTab();
      });
    });

    detailEl.querySelectorAll(".cal-del-cycle").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        state.cycleRides = state.cycleRides.filter((c) => c.id !== id);
        saveState();
        renderCalendarTab();
      });
    });

    detailEl.querySelectorAll(".cal-del-walk").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        state.dustyWalks = state.dustyWalks.filter((w) => w.id !== id);
        saveState();
        renderCalendarTab();
      });
    });
  }

  // ---------- Cross-Device Private GitHub Gist Sync ----------
  function hasMeaningfulUserData(s) {
    if (!s) return false;
    return (
      (s.history && s.history.length > 0) ||
      (s.dustyWalks && s.dustyWalks.length > 0) ||
      (s.reformerSessions && s.reformerSessions.length > 0) ||
      (s.cycleRides && s.cycleRides.length > 0) ||
      (s.gymClasses && s.gymClasses.length > 0) ||
      (s.shoppingList && s.shoppingList.length > 0) ||
      (s.favoriteRecipes && s.favoriteRecipes.length > 0) ||
      (s.dislikedRecipes && s.dislikedRecipes.length > 0) ||
      s.weights?.squat !== STARTER_WEIGHTS_KG.squat ||
      s.weights?.deadlift !== STARTER_WEIGHTS_KG.deadlift ||
      s.weights?.cleanpress !== STARTER_WEIGHTS_KG.cleanpress ||
      s.weights?.overheadpress !== STARTER_WEIGHTS_KG.overheadpress
    );
  }

  function buildSyncPayload() {
    return {
      ...state,
      updatedAt: state.updatedAt || new Date().toISOString()
    };
  }

  function applyRemoteStatePayload(remoteObj) {
    const keepActiveTab = state.activeTab || "home";
    state = sanitizeMergedState(remoteObj);
    state.activeTab = keepActiveTab;
    draftSets = {};
    saveState({ skipTimestamp: true, skipSyncPush: true });
    applyTheme();
    syncUnitLabels();
    renderBanner();
    updateShopBadges();
    if (state.activeTab === "home") renderHomeTab();
    else if (state.activeTab === "calendar") renderCalendarTab();
    else if (state.activeTab === "cycle") renderCycleTab();
    else if (state.activeTab === "train") renderTrainTab();
    else if (state.activeTab === "lifts") renderLiftsTab();
    else if (state.activeTab === "dusty") renderDustyTab();
    else if (state.activeTab === "recipes") renderRecipesTab();
    else if (state.activeTab === "shop") renderShopTab();
  }

  async function githubGistFetch(url, options = {}) {
    const resp = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${syncConfig.token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });
    if (!resp.ok) {
      let msg = `GitHub API error (${resp.status})`;
      try {
        const err = await resp.json();
        if (err && err.message) msg = err.message;
      } catch {
        // ignore parse failure
      }
      throw new Error(msg);
    }
    return resp.json();
  }

  async function findOrCreateSyncGist() {
    const hasKnownSyncFile = (g) =>
      Boolean(
        g &&
          g.files &&
          (Object.prototype.hasOwnProperty.call(g.files, SYNC_GIST_FILENAME) ||
            LEGACY_SYNC_FILENAMES.some((f) => Object.prototype.hasOwnProperty.call(g.files, f)))
      );

    if (syncConfig.gistId) {
      try {
        const existing = await githubGistFetch(`https://api.github.com/gists/${encodeURIComponent(syncConfig.gistId)}`);
        if (hasKnownSyncFile(existing)) {
          return { gist: existing, created: false };
        }
      } catch {
        syncConfig.gistId = "";
      }
    }

    const list = await githubGistFetch("https://api.github.com/gists?per_page=100");
    const matched = (Array.isArray(list) ? list : []).find(hasKnownSyncFile);
    if (matched) {
      syncConfig.gistId = matched.id;
      saveSyncConfig();
      const full = await githubGistFetch(`https://api.github.com/gists/${encodeURIComponent(matched.id)}`);
      return { gist: full, created: false };
    }

    const payload = buildSyncPayload();
    const created = await githubGistFetch("https://api.github.com/gists", {
      method: "POST",
      body: JSON.stringify({
        description: "Dusty Cross-Device Sync State (Private)",
        public: false,
        files: {
          [SYNC_GIST_FILENAME]: {
            content: JSON.stringify(payload, null, 2)
          }
        }
      })
    });
    syncConfig.gistId = created.id;
    syncConfig.lastSyncedAt = new Date().toISOString();
    saveSyncConfig();
    return { gist: created, created: true };
  }

  function parseGistState(gist) {
    const fileObj =
      gist?.files?.[SYNC_GIST_FILENAME] ||
      LEGACY_SYNC_FILENAMES.map((f) => gist?.files?.[f]).find(Boolean);
    if (!fileObj || !fileObj.content) return null;
    try {
      return JSON.parse(fileObj.content);
    } catch {
      return null;
    }
  }

  async function pushLocalStateToGist() {
    if (!syncConfig.token || syncInFlight) return;
    syncInFlight = true;
    syncUiState = { status: "syncing", errorMsg: "" };
    updateSyncUI();
    try {
      if (!syncConfig.gistId) {
        const { created } = await findOrCreateSyncGist();
        if (created) {
          syncUiState = { status: "connected", errorMsg: "" };
          updateSyncUI();
          return;
        }
      }
      const payload = buildSyncPayload();
      await githubGistFetch(`https://api.github.com/gists/${encodeURIComponent(syncConfig.gistId)}`, {
        method: "PATCH",
        body: JSON.stringify({
          files: {
            [SYNC_GIST_FILENAME]: {
              content: JSON.stringify(payload, null, 2)
            }
          }
        })
      });
      syncConfig.lastSyncedAt = new Date().toISOString();
      saveSyncConfig();
      syncUiState = { status: "connected", errorMsg: "" };
    } catch (err) {
      syncUiState = { status: "error", errorMsg: err.message || "Sync failed" };
    } finally {
      syncInFlight = false;
      updateSyncUI();
    }
  }

  function scheduleSyncPush() {
    clearTimeout(syncPushTimer);
    syncPushTimer = setTimeout(() => {
      pushLocalStateToGist();
    }, 1200);
  }

  async function syncWithGist({ forceDirection = null, userInitiated = false } = {}) {
    if (!syncConfig.token || syncInFlight) return;
    syncInFlight = true;
    syncUiState = { status: "syncing", errorMsg: "" };
    updateSyncUI();
    try {
      const { gist, created } = await findOrCreateSyncGist();
      lastPullCheckMs = Date.now();
      if (created) {
        syncUiState = { status: "connected", errorMsg: "" };
        if (userInitiated) showToast("Private cloud sync created & saved!");
        return;
      }

      const remoteObj = parseGistState(gist);
      const localTs = Date.parse(state.updatedAt || "") || 0;
      const remoteTs = Date.parse(remoteObj?.updatedAt || "") || 0;
      const localHasData = hasMeaningfulUserData(state);

      if (forceDirection === "pull" || (!forceDirection && remoteObj && ((!localHasData && hasMeaningfulUserData(remoteObj)) || remoteTs > localTs + 500))) {
        applyRemoteStatePayload(remoteObj);
        syncConfig.lastSyncedAt = new Date().toISOString();
        saveSyncConfig();
        syncUiState = { status: "connected", errorMsg: "" };
        if (userInitiated) showToast("Synced latest data from cloud!");
      } else if (forceDirection === "push" || (!forceDirection && (localTs > remoteTs + 500 || !remoteObj))) {
        const payload = buildSyncPayload();
        await githubGistFetch(`https://api.github.com/gists/${encodeURIComponent(syncConfig.gistId)}`, {
          method: "PATCH",
          body: JSON.stringify({
            files: {
              [SYNC_GIST_FILENAME]: {
                content: JSON.stringify(payload, null, 2)
              }
            }
          })
        });
        syncConfig.lastSyncedAt = new Date().toISOString();
        saveSyncConfig();
        syncUiState = { status: "connected", errorMsg: "" };
        if (userInitiated) showToast("Uploaded this device's data to cloud!");
      } else {
        syncConfig.lastSyncedAt = new Date().toISOString();
        saveSyncConfig();
        syncUiState = { status: "connected", errorMsg: "" };
        if (userInitiated) showToast("Already up to date!");
      }
    } catch (err) {
      syncUiState = { status: "error", errorMsg: err.message || "Could not connect to GitHub Gist" };
      if (userInitiated) showToast(`Sync error: ${syncUiState.errorMsg}`);
    } finally {
      syncInFlight = false;
      updateSyncUI();
    }
  }

  function pullRemoteSyncIfNewer(userInitiated = false) {
    if (!syncConfig.token) return;
    if (!userInitiated && Date.now() - lastPullCheckMs < 10000) return;
    syncWithGist({ userInitiated });
  }

  function updateSyncUI() {
    const dot = document.getElementById("sync-status-dot");
    const label = document.getElementById("sync-btn-label");
    const titleEl = document.getElementById("sync-modal-state-title");
    const subEl = document.getElementById("sync-modal-state-sub");
    const nowBtn = document.getElementById("sync-now-btn");
    const advRow = document.getElementById("sync-connected-actions");
    const tokenInput = document.getElementById("sync-token-input");

    if (dot) {
      dot.className = "sync-dot";
      if (syncUiState.status === "connected") dot.classList.add("connected");
      else if (syncUiState.status === "syncing") dot.classList.add("syncing");
      else if (syncUiState.status === "error") dot.classList.add("error");
    }
    if (label) {
      if (syncUiState.status === "syncing") label.textContent = "Syncing";
      else if (syncUiState.status === "connected") label.textContent = "Synced";
      else if (syncUiState.status === "error") label.textContent = "Sync !";
      else label.textContent = "Sync";
    }
    if (tokenInput && document.activeElement !== tokenInput && syncConfig.token) {
      tokenInput.value = syncConfig.token;
    }

    const isConnected = Boolean(syncConfig.token);
    if (nowBtn) nowBtn.classList.toggle("hidden", !isConnected);
    if (advRow) advRow.classList.toggle("hidden", !isConnected);

    if (titleEl && subEl) {
      if (!isConnected) {
        titleEl.textContent = "Not connected on this device";
        subEl.textContent = "Paste a free GitHub Gist token below to auto-sync across devices.";
      } else if (syncUiState.status === "error") {
        titleEl.textContent = "Sync needs attention";
        subEl.textContent = syncUiState.errorMsg || "Check your token permissions (needs 'gist' scope).";
      } else if (syncUiState.status === "syncing") {
        titleEl.textContent = "Syncing with private GitHub Gist...";
        subEl.textContent = "Checking for changes across devices.";
      } else {
        titleEl.textContent = "Auto-Sync Connected";
        const timeTxt = syncConfig.lastSyncedAt
          ? new Date(syncConfig.lastSyncedAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })
          : "Just now";
        subEl.textContent = `Last synced ${timeTxt}${syncConfig.gistId ? ` · Gist ${syncConfig.gistId.slice(0, 8)}` : ""}`;
      }
    }
  }

  function openSyncModal() {
    updateSyncUI();
    document.getElementById("sync-modal").classList.remove("hidden");
  }

  function closeSyncModal() {
    document.getElementById("sync-modal").classList.add("hidden");
  }

  // ---------- Event Wiring ----------
  function init() {
    applyTheme();
    syncUnitLabels();
    renderBanner();
    updateShopBadges();
    updateSyncUI();
    switchTab("home", false);
    if (syncConfig.token) {
      pullRemoteSyncIfNewer(false);
    }

    // Nav tabs & brand logo home button
    const brandHomeBtn = document.getElementById("brand-home-btn");
    if (brandHomeBtn) brandHomeBtn.addEventListener("click", () => switchTab("home"));
    document.querySelectorAll(".nav-btn, .mobile-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Unit toggle
    document.querySelectorAll(".unit-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.unit === btn.dataset.unit) return;
        state.unit = btn.dataset.unit;
        draftSets = {}; // re-compute display weights cleanly
        document.getElementById("plate-target-weight").value = state.unit === "lb" ? 135 : 60;
        saveState();
        syncUnitLabels();
        if (state.activeTab === "train") renderTrainTab();
        if (state.activeTab === "lifts") renderLiftsTab();
      });
    });

    // Theme toggle
    document.getElementById("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyTheme();
    });

    // Banner actions
    document.getElementById("banner-next-btn").addEventListener("click", () => {
      const list = getNonDislikedRecipes();
      state.bannerRecipeIdx = (state.bannerRecipeIdx + 1) % list.length;
      saveState();
      renderBanner();
    });
    document.getElementById("banner-fav-btn").addEventListener("click", () => {
      toggleFavoriteRecipe(getCurrentBannerRecipe().id);
    });
    document.getElementById("banner-dislike-btn").addEventListener("click", () => {
      toggleDislikeRecipe(getCurrentBannerRecipe().id);
    });
    document.getElementById("banner-view-btn").addEventListener("click", () => {
      openRecipeModal(getCurrentBannerRecipe().id);
    });
    document.getElementById("banner-add-shop-btn").addEventListener("click", () => {
      addRecipeToShoppingList(getCurrentBannerRecipe().id);
    });
    document.getElementById("banner-swaps-btn").addEventListener("click", openSwapGuideModal);
    document.getElementById("open-swap-guide-btn").addEventListener("click", openSwapGuideModal);

    // Lifts target configuration & Train<->Lifts navigation
    document.getElementById("go-to-lifts-targets-btn").addEventListener("click", () => switchTab("lifts"));
    document.getElementById("go-to-train-checklist-btn").addEventListener("click", () => switchTab("train"));

    document.getElementById("save-targets-btn").addEventListener("click", () => saveTargetsFromLiftsInputs(true));
    document.querySelectorAll("#accessory-targets-card input, #accessory-targets-card select").forEach((el) => {
      el.addEventListener("change", () => saveTargetsFromLiftsInputs(true));
    });

    document.getElementById("preset-fresh-btn").addEventListener("click", () => {
      state.weights = { ...STARTER_WEIGHTS_KG };
      state.goalWeights = { ...GOAL_WEIGHTS_KG };
      state.accessoryWeights = { ...ACCESSORY_WEIGHTS_KG };
      draftSets = {};
      saveState();
      renderLiftsTab();
      if (state.activeTab === "train") renderTrainTab();
      showToast("Reset to conservative starter targets!");
    });

    // Day selector
    document.querySelectorAll(".day-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDay = btn.dataset.day;
        saveState();
        renderTrainTab();
      });
    });

    // Timer controls
    document.querySelectorAll(".timer-presets .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => setTimerPreset(btn.dataset.timer));
    });
    document.getElementById("timer-start-btn").addEventListener("click", startTimer);
    document.getElementById("timer-pause-btn").addEventListener("click", stopTimer);
    document.getElementById("timer-reset-btn").addEventListener("click", resetTimer);
    renderTimer();

    // Plate calc input
    document.getElementById("plate-target-weight").addEventListener("input", renderPlateCalculator);

    // Clear history
    document.getElementById("clear-history-btn").addEventListener("click", () => {
      if (state.history.length === 0) return;
      state.history = [];
      saveState();
      renderLiftsTab();
      showToast("Workout history cleared");
    });

    // Recipe meal-time tabs, filters & search
    document.querySelectorAll("#meal-type-filters .meal-pill-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mealFilter = btn.dataset.meal;
        saveState();
        renderRecipesTab();
      });
    });
    document.querySelectorAll("#recipe-filters .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.recipeFilter = btn.dataset.filter;
        saveState();
        renderRecipesTab();
      });
    });
    document.getElementById("recipe-search").addEventListener("input", (e) => {
      state.recipeSearch = e.target.value;
      renderRecipesTab();
    });

    document.querySelectorAll("#ingredient-quick-chips .chip-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const ing = e.currentTarget.dataset.ing.toLowerCase();
        const searchEl = document.getElementById("recipe-search");
        const tokens = parseSearchTokens(searchEl.value);
        const nextTokens = tokens.includes(ing) ? tokens.filter((t) => t !== ing) : [...tokens, ing];
        searchEl.value = nextTokens.join(", ");
        state.recipeSearch = searchEl.value;
        renderRecipesTab();
      });
    });

    document.getElementById("clear-ing-search-btn").addEventListener("click", () => {
      const searchEl = document.getElementById("recipe-search");
      searchEl.value = "";
      state.recipeSearch = "";
      renderRecipesTab();
    });

    // Modal close
    document.getElementById("modal-close-btn").addEventListener("click", closeRecipeModal);
    document.getElementById("recipe-modal").addEventListener("click", (e) => {
      if (e.target.id === "recipe-modal") closeRecipeModal();
    });
    document.getElementById("swap-modal-close-btn").addEventListener("click", closeSwapGuideModal);
    document.getElementById("swap-guide-modal").addEventListener("click", (e) => {
      if (e.target.id === "swap-guide-modal") closeSwapGuideModal();
    });

    // Exercise animation modal controls
    document.getElementById("exercise-modal-close-btn").addEventListener("click", closeExerciseModal);
    document.getElementById("exercise-modal").addEventListener("click", (e) => {
      if (e.target.id === "exercise-modal") closeExerciseModal();
    });
    document.getElementById("anim-play-pause-btn").addEventListener("click", toggleAnimPlay);
    document.getElementById("anim-speed-btn").addEventListener("click", toggleAnimSpeed);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeRecipeModal();
        closeSwapGuideModal();
        closeExerciseModal();
        closeSyncModal();
        closeCelebrationModal();
      }
    });

    // Celebration modal close
    document.getElementById("celebrate-close-btn").addEventListener("click", closeCelebrationModal);
    document.getElementById("celebration-modal").addEventListener("click", (e) => {
      if (e.target.id === "celebration-modal") closeCelebrationModal();
    });

    // Cross-device Sync modal & backup events
    document.getElementById("sync-open-btn").addEventListener("click", openSyncModal);
    document.getElementById("sync-modal-close-btn").addEventListener("click", closeSyncModal);
    document.getElementById("sync-modal").addEventListener("click", (e) => {
      if (e.target.id === "sync-modal") closeSyncModal();
    });

    document.getElementById("sync-connect-btn").addEventListener("click", () => {
      const tokenVal = document.getElementById("sync-token-input").value.trim();
      if (!tokenVal) {
        showToast("Please paste a GitHub Gist token first.");
        return;
      }
      syncConfig.token = tokenVal;
      syncConfig.gistId = "";
      saveSyncConfig();
      syncWithGist({ userInitiated: true });
    });

    document.getElementById("sync-now-btn").addEventListener("click", () => syncWithGist({ userInitiated: true }));
    document.getElementById("sync-force-pull-btn").addEventListener("click", () => {
      syncWithGist({ forceDirection: "pull", userInitiated: true });
    });
    document.getElementById("sync-force-push-btn").addEventListener("click", () => {
      syncWithGist({ forceDirection: "push", userInitiated: true });
    });
    document.getElementById("sync-disconnect-btn").addEventListener("click", () => {
      clearTimeout(syncPushTimer);
      syncConfig = { token: "", gistId: "", lastSyncedAt: "" };
      saveSyncConfig();
      syncUiState = { status: "idle", errorMsg: "" };
      document.getElementById("sync-token-input").value = "";
      updateSyncUI();
      showToast("Disconnected sync on this device.");
    });

    document.getElementById("sync-copy-backup-btn").addEventListener("click", async () => {
      const jsonStr = JSON.stringify(buildSyncPayload());
      const box = document.getElementById("sync-backup-box");
      const applyBtn = document.getElementById("sync-apply-backup-btn");
      box.value = jsonStr;
      box.classList.remove("hidden");
      applyBtn.classList.add("hidden");
      try {
        await navigator.clipboard.writeText(jsonStr);
        showToast("Backup copied to clipboard!");
      } catch {
        box.select();
        showToast("Backup shown below — copy the text.");
      }
    });

    document.getElementById("sync-import-backup-btn").addEventListener("click", () => {
      const box = document.getElementById("sync-backup-box");
      const applyBtn = document.getElementById("sync-apply-backup-btn");
      box.value = "";
      box.classList.remove("hidden");
      applyBtn.classList.remove("hidden");
      box.focus();
    });

    document.getElementById("sync-apply-backup-btn").addEventListener("click", () => {
      const box = document.getElementById("sync-backup-box");
      try {
        const parsed = JSON.parse(box.value.trim());
        applyRemoteStatePayload({ ...parsed, updatedAt: new Date().toISOString() });
        if (syncConfig.token) scheduleSyncPush();
        box.classList.add("hidden");
        document.getElementById("sync-apply-backup-btn").classList.add("hidden");
        showToast("Backup restored cleanly!");
      } catch {
        showToast("Invalid backup code — please paste the full JSON.");
      }
    });

    // Shopping list custom add & actions
    document.getElementById("add-shop-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const nameEl = document.getElementById("custom-item-name");
      const qtyEl = document.getElementById("custom-item-qty");
      const catEl = document.getElementById("custom-item-cat");
      if (!nameEl.value.trim()) return;
      addItemToShoppingList({
        name: nameEl.value,
        qty: qtyEl.value,
        category: catEl.value,
        source: "Custom item"
      });
      nameEl.value = "";
      qtyEl.value = "";
      renderShopTab();
      showToast("Added to shopping list");
    });

    document.getElementById("clear-checked-btn").addEventListener("click", () => {
      state.shoppingList = state.shoppingList.filter((i) => !i.checked);
      saveState();
      renderShopTab();
    });

    document.getElementById("clear-all-shop-btn").addEventListener("click", () => {
      state.shoppingList = [];
      saveState();
      renderShopTab();
    });

    document.getElementById("copy-shop-btn").addEventListener("click", async () => {
      if (state.shoppingList.length === 0) {
        showToast("Shopping list is empty");
        return;
      }
      const lines = state.shoppingList.map(
        (i) => `${i.checked ? "[x]" : "[ ]"} ${i.name}${i.qty ? ` (${i.qty})` : ""} — ${i.category}`
      );
      try {
        await navigator.clipboard.writeText(lines.join("\n"));
        showToast("Copied shopping list to clipboard!");
      } catch {
        showToast("Could not access clipboard in this browser");
      }
    });

    // Dusty Walk Tracker & Sausage Dog Scene Switcher
    document.querySelectorAll("#dusty-scene-tabs .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderDustyStage(btn.dataset.dustyScene);
      });
    });

    document.querySelectorAll(".dusty-quick-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const dur = Number(e.currentTarget.dataset.dur) || 25;
        const type = e.currentTarget.dataset.type || "Neighborhood Loop";
        const nowD = new Date();
        const middayIso = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate(), 12, 0, 0).toISOString();
        logDustyWalk({
          datetimeIso: middayIso,
          duration: dur,
          type,
          notes: ""
        });
        showToast(`Logged Dusty's ${dur} min ${type}!`);
      });
    });

    document.getElementById("dusty-walk-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const dateVal = document.getElementById("dusty-walk-date").value;
      const durVal = document.getElementById("dusty-walk-duration").value;
      const typeVal = document.getElementById("dusty-walk-type").value;
      const notesEl = document.getElementById("dusty-walk-notes");
      let entryIso = new Date().toISOString();
      if (dateVal && /^\d{4}-\d{2}-\d{2}$/.test(dateVal)) {
        const [yy, mm, dd] = dateVal.split("-").map(Number);
        entryIso = new Date(yy, mm - 1, dd, 12, 0, 0).toISOString();
      }
      logDustyWalk({
        datetimeIso: entryIso,
        duration: durVal,
        type: typeVal,
        notes: notesEl.value
      });
      notesEl.value = "";
      document.getElementById("dusty-walk-date").value = toLocalDateValue(new Date());
      showToast("Logged Dusty's walk!");
    });

    document.getElementById("dusty-clear-btn").addEventListener("click", () => {
      if (state.dustyWalks.length === 0) return;
      state.dustyWalks = [];
      saveState();
      renderDustyTab();
      showToast("Dusty's walk log cleared");
    });

    // Cycle Tracker events
    document.querySelectorAll(".cycle-quick-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const type = e.currentTarget.dataset.type || "Bike Ride";
        const nowD = new Date();
        const middayIso = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate(), 12, 0, 0).toISOString();
        logCycleRide({
          dateIso: middayIso,
          duration: 0,
          distanceKm: 0,
          type,
          notes: ""
        });
      });
    });

    document.getElementById("cycle-log-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const dateVal = document.getElementById("cycle-date").value;
      const typeVal = document.getElementById("cycle-type").value;
      const durVal = document.getElementById("cycle-duration").value;
      const distVal = document.getElementById("cycle-distance").value;
      const notesEl = document.getElementById("cycle-notes");
      let entryIso = new Date().toISOString();
      if (dateVal && /^\d{4}-\d{2}-\d{2}$/.test(dateVal)) {
        const [yy, mm, dd] = dateVal.split("-").map(Number);
        entryIso = new Date(yy, mm - 1, dd, 12, 0, 0).toISOString();
      }
      logCycleRide({
        dateIso: entryIso,
        duration: durVal,
        distanceKm: distVal,
        type: typeVal,
        notes: notesEl.value
      });
      notesEl.value = "";
      document.getElementById("cycle-distance").value = "";
      document.getElementById("cycle-date").value = toLocalDateValue(new Date());
    });

    document.getElementById("cycle-clear-btn").addEventListener("click", () => {
      if (state.cycleRides.length === 0) return;
      state.cycleRides = [];
      saveState();
      renderCycleTab();
      showToast("Cycle log cleared");
    });

    // Calendar navigation & filters
    document.getElementById("cal-prev-btn").addEventListener("click", () => {
      if (calendarState.month === 0) {
        calendarState.month = 11;
        calendarState.year -= 1;
      } else {
        calendarState.month -= 1;
      }
      renderCalendarTab();
    });

    document.getElementById("cal-next-btn").addEventListener("click", () => {
      if (calendarState.month === 11) {
        calendarState.month = 0;
        calendarState.year += 1;
      } else {
        calendarState.month += 1;
      }
      renderCalendarTab();
    });

    document.getElementById("cal-today-btn").addEventListener("click", () => {
      const today = new Date();
      calendarState.year = today.getFullYear();
      calendarState.month = today.getMonth();
      calendarState.selectedKey = toDateKey(today);
      renderCalendarTab();
    });

    document.querySelectorAll("[data-cal-filter]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        calendarState.filter = e.currentTarget.dataset.calFilter;
        renderCalendarTab();
      });
    });

    window.addEventListener("focus", () => {
      refreshDailyRecipesIfNeeded();
      if (syncConfig.token) pullRemoteSyncIfNewer(false);
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        refreshDailyRecipesIfNeeded();
        if (syncConfig.token) pullRemoteSyncIfNewer(false);
      }
    });
    setInterval(() => {
      if (!document.hidden && syncConfig.token) {
        pullRemoteSyncIfNewer(false);
      }
    }, 45000);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
