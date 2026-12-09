/**
 * Class Register · Production Frontend Client
 */

// ================= CONSTANTS & DEFAULT ROSTERS =================
const TOTAL_ASSIGNMENTS = 8;
const SYNC_STORAGE_KEY = "class_register_synced_v1";

// CSIT A1 Default Roster (32 Students)
const STUDENTS_CSIT_A1 = [
  { id: "IT-25-1-001", name: "AASHIK HABIB" },
  { id: "IT-25-1-002", name: "AJAY RAY" },
  { id: "IT-25-1-003", name: "AMRIT SWAR" },
  { id: "IT-25-1-004", name: "ANIL BUDHA" },
  { id: "IT-25-1-005", name: "ANJANA NEPALI SARKI" },
  { id: "IT-25-1-006", name: "ANJEELA KHATIWADA" },
  { id: "IT-25-1-007", name: "ASAL PANDIT" },
  { id: "IT-25-1-008", name: "ASHIM THARU" },
  { id: "IT-25-1-067", name: "ASHISH GAUTAM" },
  { id: "IT-25-1-009", name: "BIMOCHAN LIMBU" },
  { id: "IT-25-1-010", name: "MANDIP CHAUDHARY" },
  { id: "IT-25-1-011", name: "MANIRAJ RAY CHAUDHARY" },
  { id: "IT-25-1-012", name: "MANOJ KOHAR" },
  { id: "IT-25-1-013", name: "MOBISHA POKHREL" },
  { id: "IT-25-1-066", name: "MOHAMAD ASLAM" },
  { id: "IT-25-1-064", name: "MUKUNDA JOSHI" },
  { id: "IT-25-1-015", name: "NISHANT RANA" },
  { id: "IT-25-1-063", name: "PAMFA DEVI KARKI" },
  { id: "IT-25-1-016", name: "PRAFUL THAKUR" },
  { id: "IT-25-1-017", name: "PRASHANT DHAKAL" },
  { id: "IT-25-1-018", name: "PRASHANT KARKI" },
  { id: "IT-25-1-019", name: "PRASHIL KHATRI" },
  { id: "IT-25-1-020", name: "RAJESH KUMAR BOHARA" },
  { id: "IT-25-1-021", name: "RAM NARAYAN CHAUDHARY" },
  { id: "IT-25-1-022", name: "ROSHIKA RIMAL" },
  { id: "IT-25-1-023", name: "RUSHMA RASAILI" },
  { id: "IT-25-1-024", name: "SABINDRA PARAJULI" },
  { id: "IT-25-1-026", name: "SHITAL BALAMI" },
  { id: "IT-25-1-027", name: "SHYAMBABU PRASAD THARU" },
  { id: "IT-25-1-029", name: "SUJAN GYAWALI" },
  { id: "IT-25-1-030", name: "SWOSTIKA SHRESTHA" },
  { id: "IT-25-1-031", name: "VANSHIKA CHAUHAN" }
];

// CSIT A2 Default Roster (30 Students)
const STUDENTS_CSIT_A2 = [
  { id: "IT-25-1-032", name: "AMAN JUNG THAPA" },
  { id: "IT-25-1-035", name: "ARMAN MANIHAR" },
  { id: "IT-25-1-036", name: "BINDU SEDAI" },
  { id: "IT-25-1-037", name: "BISHAL NEUPANE" },
  { id: "IT-25-1-038", name: "DEV KUMAR KUSHWAHA" },
  { id: "IT-25-1-039", name: "DIKSHAN NEPALI" },
  { id: "IT-25-1-040", name: "DIPESH KHATRI" },
  { id: "IT-25-1-041", name: "GAYATRI KUMARI SAH" },
  { id: "IT-25-1-042", name: "JANBI THAKUR" },
  { id: "IT-25-1-043", name: "JAY KUMAR MUKHIYA BIN" },
  { id: "IT-25-1-044", name: "JIBAN BHANDARI" },
  { id: "IT-25-1-045", name: "KAPIL KHADKA" },
  { id: "IT-25-1-046", name: "KISHAN THAKUR" },
  { id: "IT-25-1-047", name: "MANOJ CHAND" },
  { id: "IT-25-1-014", name: "MUKESH SINGH" },
  { id: "IT-25-1-048", name: "NIKITA ROKA" },
  { id: "IT-25-1-049", name: "NIRAJAN K.C." },
  { id: "IT-25-1-050", name: "PANKAJ BHATTA" },
  { id: "IT-25-1-051", name: "PRADIP BHATT" },
  { id: "IT-25-1-052", name: "PRINCE YADAV" },
  { id: "IT-25-1-065", name: "PRITHIVI RAJ YADAV" },
  { id: "IT-25-1-053", name: "PUNIT SADA" },
  { id: "IT-25-1-054", name: "PURNIMA POKHERAL" },
  { id: "IT-25-1-055", name: "RANJANA SHRESTHA" },
  { id: "IT-25-1-056", name: "ROJINA POKHERAL" },
  { id: "IT-25-1-057", name: "SAGAR SHRESTHA" },
  { id: "IT-25-1-058", name: "SAKSHAM GHIMIRE" },
  { id: "IT-25-1-059", name: "SAMYAM RIJAL" },
  { id: "IT-25-1-060", name: "SHOBHA SHRESTHA" },
  { id: "IT-25-1-062", name: "UJJWAL SHARMA" }
];

// BCA RJU Default Roster (28 Students: Rolls 1–28)
const STUDENTS_BCA = [
  { id: "BCA-25-001", name: "AADITYA SHARMA" },
  { id: "BCA-25-002", name: "AAYUSH POUDYAL" },
  { id: "BCA-25-003", name: "ABHISHEK KARKI" },
  { id: "BCA-25-004", name: "ALOK CHAUDHARY" },
  { id: "BCA-25-005", name: "ANUP SUBEDI" },
  { id: "BCA-25-006", name: "AYUSHMAN JOSHI" },
  { id: "BCA-25-007", name: "BIBEK ADHIKARI" },
  { id: "BCA-25-008", name: "BIKASH REGMI" },
  { id: "BCA-25-009", name: "DEEPAK BASNET" },
  { id: "BCA-25-010", name: "DIPEN SHRESTHA" },
  { id: "BCA-25-011", name: "GAURAV THAPA" },
  { id: "BCA-25-012", name: "HEMANT BOHARA" },
  { id: "BCA-25-013", name: "KRISHNA PRASAD SAH" },
  { id: "BCA-25-014", name: "MADHAV ACHARYA" },
  { id: "BCA-25-015", name: "MANISH TAMANG" },
  { id: "BCA-25-016", name: "NIMESH PANDEY" },
  { id: "BCA-25-017", name: "PRAKASH MAHARJAN" },
  { id: "BCA-25-018", name: "PRASHANT SILWAL" },
  { id: "BCA-25-019", name: "RABIN GYAWALI" },
  { id: "BCA-25-020", name: "RAHUL YADAV" },
  { id: "BCA-25-021", name: "ROHAN TIMILSINA" },
  { id: "BCA-25-022", name: "SANDESH KHATRI" },
  { id: "BCA-25-023", name: "SAROJ BHANDARI" },
  { id: "BCA-25-024", name: "SAURABH DEVKOTA" },
  { id: "BCA-25-025", name: "SHREEYA BHATTARAI" },
  { id: "BCA-25-026", name: "SULAV TIWARI" },
  { id: "BCA-25-027", name: "SUSMITA DAHAL" },
  { id: "BCA-25-028", name: "YUBRAJ BASNET" }
];

// BBS TU Default Roster (loaded from Google Sheet)
const STUDENTS_BBS = [];

// Class registry definitions
const CLASSES_CONFIG = {
  csit: {
    key: "csit",
    name: "Bsc Csit RJU",
    dept: "Computer Science & IT",
    hasSections: true,
    hasAssignments: true,
    sections: {
      A1: { name: "Section A1", roster: STUDENTS_CSIT_A1 },
      A2: { name: "Section A2", roster: STUDENTS_CSIT_A2 }
    }
  },
  bca: {
    key: "bca",
    name: "BCA RJU",
    dept: "Bachelor of Computer Application",
    hasSections: false,
    hasAssignments: true,
    defaultSection: "Main",
    roster: STUDENTS_BCA
  },
  bbs: {
    key: "bbs",
    name: "BBS TU",
    dept: "Bachelor of Business Studies",
    hasSections: false,
    hasAssignments: false,
    defaultSection: "Main",
    roster: STUDENTS_BBS
  }
};

// ================= STATE =================
let sessionToken = null;
let currentClassKey = "";
let currentSection = "";
let currentMode = ""; // 'attendance' | 'assignment'
let roster = [];
let todayEnglishDate = "";

// Attendance state
let attIndex = 0;
let attRecords = [];
let targetCol = 0;
let nextCol = 1;

// Assignment state
let currentRoll = 0;
let recordOriginal = { marks: [], notes: [] };
let editedRows = new Set();

// Synced local cache
let rosterCounts = {};

// ================= LOCAL SYNC CACHE =================
function makeSecCacheKey(classKey, section) {
  if (classKey === "bca") return "bca_Main";
  if (classKey === "bbs") return "bbs_Main";
  return `${classKey}_${String(section || "A1").toUpperCase()}`;
}

function readSyncedCache() {
  try {
    const raw = localStorage.getItem(SYNC_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeSyncedCache(cache) {
  try {
    localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota errors
  }
}

function saveSectionSyncCache(classKey, section, patch) {
  const secKey = makeSecCacheKey(classKey, section);
  const cache = readSyncedCache();
  cache[secKey] = {
    ...(cache[secKey] || {}),
    ...patch
  };
  writeSyncedCache(cache);
}

function getSectionSyncCache(classKey, section) {
  const secKey = makeSecCacheKey(classKey, section);
  const cache = readSyncedCache();
  return cache[secKey] || null;
}

function hydrateRostersFromCache() {
  const cache = readSyncedCache();
  for (const [secKey, entry] of Object.entries(cache)) {
    if (!entry || !Array.isArray(entry.students) || entry.students.length === 0) continue;
    const [classKey, section] = secKey.split("_");
    if (CLASSES_CONFIG[classKey]) {
      setSectionRosterRef(classKey, section, entry.students, false);
    }
  }
  updateClassCardCounts();
}

// ================= INITIALIZATION =================
document.addEventListener("DOMContentLoaded", () => {
  const t = new Date();
  todayEnglishDate =
    String(t.getDate()).padStart(2, "0") + "/" +
    String(t.getMonth() + 1).padStart(2, "0") + "/" +
    t.getFullYear();
  document.getElementById("dateChip").innerText = todayEnglishDate;

  hydrateRostersFromCache();

  // Populate Apps Script v4 templates (shown only if sheet script needs updating)
  const combinedCodeEl = document.getElementById("combinedScriptCode");
  const attCodeEl = document.getElementById("attScriptCode");
  const assignCodeEl = document.getElementById("assignScriptCode");
  if (combinedCodeEl) combinedCodeEl.textContent = APPS_SCRIPT_COMBINED_V4;
  if (attCodeEl) attCodeEl.textContent = APPS_SCRIPT_ATTENDANCE_V4;
  if (assignCodeEl) assignCodeEl.textContent = APPS_SCRIPT_ASSIGNMENT_V4;

  // Restore session if available
  const storedToken = sessionStorage.getItem("register_session_token");
  if (storedToken) {
    sessionToken = storedToken;
    document.getElementById("userSettingsBtn").classList.remove("hidden");
    go("scr-classes");
    fetchRosterCounts();
  } else {
    go("scr-login");
  }

  // Keybindings
  onEnter("passcode", checkCode);
  onEnter("customDayInput", () => startAttendance("custom"));
  onEnter("rollInput", openRoll);
  onEnter("newPasscodeInput", submitResetPassword);
  onEnter("syncPasscodeInput", confirmSyncAsSheet);
});

function onEnter(id, fn) {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        fn();
      }
    });
  }
}

// ================= NAVIGATION =================
const SCREENS = [
  "scr-login",
  "scr-classes",
  "scr-section",
  "scr-home",
  "scr-day",
  "scr-att",
  "scr-note",
  "scr-roll",
  "scr-record",
  "scr-done"
];

function go(id) {
  SCREENS.forEach(s => {
    const el = document.getElementById(s);
    if (el) el.classList.remove("active");
  });
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  updateCrumbs(id);
  window.scrollTo(0, 0);
}

function updateCrumbs(id) {
  const c = document.getElementById("crumbs");
  if (!c) return;

  if (id === "scr-login" || id === "scr-classes") {
    c.innerText = "";
    return;
  }

  const parts = [];
  if (currentClassKey && CLASSES_CONFIG[currentClassKey]) {
    parts.push(CLASSES_CONFIG[currentClassKey].name.toUpperCase());
  }

  if (currentSection && id !== "scr-section") {
    parts.push("SEC " + currentSection);
  }

  if (currentMode) {
    if (currentMode === "attendance") parts.push("ATTENDANCE");
    else if (currentMode === "assignment") parts.push("ASSIGNMENTS");
  }

  if (id === "scr-att" || id === "scr-note") {
    parts.push("COL " + targetCol);
  }

  if (id === "scr-record") {
    parts.push("ROLL " + currentRoll);
  }

  c.innerText = parts.join("  ·  ");
}

function goHome() {
  currentMode = "";
  attIndex = 0;
  attRecords = [];
  targetCol = 0;
  nextCol = 1;
  currentRoll = 0;
  editedRows.clear();
  updateActiveSectionLabels();
  renderHomeModeVisibility();
  renderHomeSyncSummary();
  go("scr-home");
}

function goClasses() {
  currentClassKey = "";
  currentSection = "";
  currentMode = "";
  roster = [];
  go("scr-classes");
  fetchRosterCounts();
}

// ================= UI HELPERS =================
function busy(show, title, sub) {
  const b = document.getElementById("busy");
  if (show) {
    document.getElementById("busyTitle").innerText = title || "Working…";
    document.getElementById("busySub").innerText = sub || "Please wait.";
    b.classList.remove("hidden");
  } else {
    b.classList.add("hidden");
  }
}

let toastTimer = null;
function toast(msg) {
  const t = document.getElementById("toast");
  t.innerText = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

function showErr(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  if (msg !== undefined) el.innerText = msg;
  el.classList.remove("hidden");
}

function hideErr(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

// ================= AUTHENTICATION =================
async function checkCode() {
  hideErr("loginErr");
  const passcode = document.getElementById("passcode").value.trim();
  if (!passcode) {
    showErr("loginErr", "Please enter your passcode.");
    return;
  }

  busy(true, "Authenticating…", "Verifying passcode.");

  try {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode })
    });

    const data = await res.json();
    busy(false);

    if (res.ok && data.success && data.token) {
      sessionToken = data.token;
      sessionStorage.setItem("register_session_token", sessionToken);
      document.getElementById("passcode").value = "";
      document.getElementById("userSettingsBtn").classList.remove("hidden");
      toast("✓ Unlocked successfully");
      go("scr-classes");
      fetchRosterCounts();
    } else {
      showErr("loginErr", data.error || "Incorrect passcode. Try again.");
    }
  } catch (err) {
    busy(false);
    showErr("loginErr", "Connection error. Unable to reach authentication server.");
  }
}

function logout() {
  sessionToken = null;
  sessionStorage.removeItem("register_session_token");
  document.getElementById("userSettingsBtn").classList.add("hidden");
  closePasscodeModal();
  closeSyncAuthModal();
  toast("Logged out");
  go("scr-login");
}

// ================= PASSCODE RESET MODAL =================
function openPasscodeModal() {
  hideErr("resetModalErr");
  document.getElementById("oldPasscodeInput").value = "";
  document.getElementById("newPasscodeInput").value = "";
  document.getElementById("passcodeModal").classList.remove("hidden");
}

function closePasscodeModal() {
  document.getElementById("passcodeModal").classList.add("hidden");
}

async function submitResetPassword() {
  hideErr("resetModalErr");
  const oldPasscode = document.getElementById("oldPasscodeInput").value.trim();
  const newPasscode = document.getElementById("newPasscodeInput").value.trim();

  if (!oldPasscode || !newPasscode) {
    showErr("resetModalErr", "Both current and new passcode are required.");
    return;
  }

  if (newPasscode.length < 4) {
    showErr("resetModalErr", "New passcode must be at least 4 digits.");
    return;
  }

  busy(true, "Updating passcode…", "Applying new security credentials.");

  try {
    const res = await fetch("/api/reset-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${sessionToken}`
      },
      body: JSON.stringify({ oldPasscode, newPasscode })
    });

    const data = await res.json();
    busy(false);

    if (res.ok && data.success) {
      if (data.token) {
        sessionToken = data.token;
        sessionStorage.setItem("register_session_token", sessionToken);
      }
      closePasscodeModal();
      toast("✓ Passcode updated successfully");
    } else {
      showErr("resetModalErr", data.error || "Failed to update passcode.");
    }
  } catch (err) {
    busy(false);
    showErr("resetModalErr", "Network error while updating passcode.");
  }
}

// ================= CLASS & SECTION SELECTION =================
function getSectionRosterRef(classKey, section) {
  const cfg = CLASSES_CONFIG[classKey];
  if (!cfg) return [];
  if (!cfg.hasSections) return cfg.roster || [];
  return cfg.sections[section]?.roster || [];
}

function setSectionRosterRef(classKey, section, nextList, persistCache = true) {
  const cfg = CLASSES_CONFIG[classKey];
  if (!cfg) return;
  const clean = nextList.map((s, idx) => ({
    roll: idx + 1,
    id: s.id,
    name: s.name
  }));
  if (!cfg.hasSections) {
    cfg.roster = clean;
  } else if (cfg.sections[section]) {
    cfg.sections[section].roster = clean;
  }
  const secKey = makeSecCacheKey(classKey, section);
  rosterCounts[secKey] = clean.length;

  if (persistCache) {
    saveSectionSyncCache(classKey, section, { students: clean });
  }

  if (currentClassKey === classKey && currentSection === section) {
    roster = clean;
    updateActiveSectionLabels();
  }
  updateClassCardCounts();
}

function updateClassCardCounts() {
  const cA1 = rosterCounts.csit_A1 ?? CLASSES_CONFIG.csit.sections.A1.roster.length;
  const cA2 = rosterCounts.csit_A2 ?? CLASSES_CONFIG.csit.sections.A2.roster.length;
  const cBca = rosterCounts.bca_Main ?? CLASSES_CONFIG.bca.roster.length;
  const cBbs = rosterCounts.bbs_Main ?? CLASSES_CONFIG.bbs.roster.length;

  const elCsit = document.getElementById("classCountCsit");
  if (elCsit) elCsit.innerText = `Computer Science & IT · Sections A1 & A2 (${cA1 + cA2} students)`;
  const elBca = document.getElementById("classCountBca");
  if (elBca) elBca.innerText = `Bachelor of Computer Application · Direct Roster (${cBca} students)`;
  const elBbs = document.getElementById("classCountBbs");
  if (elBbs) {
    elBbs.innerText = cBbs > 0
      ? `Bachelor of Business Studies · Attendance Roster (${cBbs} students)`
      : `Bachelor of Business Studies · Attendance Roster (Sync from sheet)`;
  }
}

function updateActiveSectionLabels() {
  if (!currentClassKey || !CLASSES_CONFIG[currentClassKey]) return;
  const cfg = CLASSES_CONFIG[currentClassKey];
  if (!cfg.hasSections) {
    document.getElementById("modeClassLabel").innerText = cfg.name;
    document.getElementById("modeSectionLabel").innerText = roster.length > 0
      ? `${roster.length} students enrolled`
      : `Tap Sync as Sheet to load students`;
  } else {
    document.getElementById("modeClassLabel").innerText = `${cfg.name} · Section ${currentSection}`;
    document.getElementById("modeSectionLabel").innerText = `${roster.length} students`;
  }
}

function renderHomeModeVisibility() {
  const cfg = CLASSES_CONFIG[currentClassKey];
  const assignCard = document.getElementById("assignModeCard");
  if (assignCard && cfg) {
    assignCard.classList.toggle("hidden", cfg.hasAssignments === false);
  }
}

function renderHomeSyncSummary() {
  const el = document.getElementById("homeSyncSummary");
  if (!el || !currentClassKey) return;
  const cached = getSectionSyncCache(currentClassKey, currentSection);
  if (cached && cached.syncedAt) {
    const dayPart = cached.lastDay !== undefined ? ` · Day ${cached.lastDay}` : "";
    const countPart = Array.isArray(cached.students) ? `${cached.students.length} students` : `${roster.length} students`;
    el.innerText = `✓ Synced as Google Sheet · ${countPart}${dayPart}`;
    el.classList.remove("hidden");
  } else {
    el.classList.add("hidden");
    el.innerText = "";
  }
}

async function fetchRosterCounts() {
  if (!sessionToken) return;
  try {
    const res = await fetch(`/api/sheets?action=getRosterCounts&t=${Date.now()}`, {
      headers: { "Authorization": `Bearer ${sessionToken}` }
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.ok && data.counts) {
      if (data.capabilities && typeof data.capabilities.bbsAssignments === "boolean") {
        CLASSES_CONFIG.bbs.hasAssignments = data.capabilities.bbsAssignments;
        renderHomeModeVisibility();
      }
      // Preserve localStorage synced counts if server cold-started to defaults
      const cache = readSyncedCache();
      const merged = { ...data.counts };
      for (const [secKey, entry] of Object.entries(cache)) {
        if (entry && Array.isArray(entry.students) && entry.students.length > 0 && entry.syncedAt) {
          merged[secKey] = entry.students.length;
        }
      }
      rosterCounts = { ...rosterCounts, ...merged };
      updateClassCardCounts();
    }
  } catch {
    // Non-critical background count refresh
  }
}

async function chooseClass(classKey) {
  currentClassKey = classKey;

  if (classKey === "csit") {
    currentSection = "";
    roster = [];
    await fetchRosterCounts();
    renderSectionSelection(CLASSES_CONFIG.csit);
    go("scr-section");
    return;
  }

  if (classKey === "bca" || classKey === "bbs") {
    currentSection = "Main";
    roster = getSectionRosterRef(classKey, "Main");
    updateActiveSectionLabels();
    renderHomeModeVisibility();
    renderHomeSyncSummary();
    go("scr-home");
    await syncRosterBackground();
    return;
  }
}

function renderSectionSelection(cfg) {
  document.getElementById("sectionClassTitle").innerText = cfg.name;
  const container = document.getElementById("sectionListContainer");
  container.innerHTML = "";

  const sectionKeys = Object.keys(cfg.sections);
  sectionKeys.forEach(secKey => {
    const secData = cfg.sections[secKey];
    const countKey = `${cfg.key}_${secKey}`;
    const count = rosterCounts[countKey] ?? secData.roster.length;

    const btn = document.createElement("button");
    btn.className = "section-card";
    btn.onclick = () => chooseSection(secKey);

    const b = document.createElement("b");
    b.innerText = secData.name;

    const small = document.createElement("small");
    small.innerText = count + " students";

    btn.appendChild(b);
    btn.appendChild(small);
    container.appendChild(btn);
  });
}

async function chooseSection(secKey) {
  currentSection = secKey;
  roster = getSectionRosterRef(currentClassKey, secKey);
  updateActiveSectionLabels();
  renderHomeModeVisibility();
  renderHomeSyncSummary();
  go("scr-home");
  await syncRosterBackground();
}

function isA1RosterLeakForA2(students) {
  if (currentClassKey !== "csit" || currentSection !== "A2" || !Array.isArray(students)) return false;
  const a1 = getSectionRosterRef("csit", "A1");
  const curA2 = getSectionRosterRef("csit", "A2");
  if (!Array.isArray(a1) || a1.length === 0 || students.length !== a1.length) return false;
  const matchesA1 = students.every((s, idx) =>
    String(s.id || "").trim().toUpperCase() === String(a1[idx].id || "").trim().toUpperCase() &&
    String(s.name || "").trim().toUpperCase() === String(a1[idx].name || "").trim().toUpperCase()
  );
  if (!matchesA1) return false;
  if (!Array.isArray(curA2) || curA2.length === 0) return true;
  const curMatchesA1 = curA2.length === a1.length && curA2.every((s, idx) =>
    String(s.id || "").trim().toUpperCase() === String(a1[idx].id || "").trim().toUpperCase() &&
    String(s.name || "").trim().toUpperCase() === String(a1[idx].name || "").trim().toUpperCase()
  );
  return !curMatchesA1;
}

async function syncRosterBackground() {
  if (!sessionToken || !currentClassKey) return;
  try {
    const query = new URLSearchParams({
      classKey: currentClassKey,
      section: currentSection,
      mode: "attendance",
      action: "getRoster",
      t: Date.now().toString()
    });
    const res = await fetch(`/api/sheets?${query.toString()}`, {
      headers: { "Authorization": `Bearer ${sessionToken}` }
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.ok && data.sheetSyncSupported && Array.isArray(data.students) && data.students.length > 0) {
      if (!isA1RosterLeakForA2(data.students)) {
        setSectionRosterRef(currentClassKey, currentSection, data.students, true);
      }
    }
  } catch {
    // Non-critical background refresh
  }
}

// ================= ONE-CLICK PASSCODE SYNC AS SHEET =================
function openSyncAuthModal() {
  hideErr("syncAuthErr");
  const input = document.getElementById("syncPasscodeInput");
  if (input) input.value = "";
  document.getElementById("syncAuthModal").classList.remove("hidden");
  setTimeout(() => input && input.focus(), 80);
}

function closeSyncAuthModal() {
  document.getElementById("syncAuthModal").classList.add("hidden");
}

async function confirmSyncAsSheet() {
  hideErr("syncAuthErr");
  const passcode = document.getElementById("syncPasscodeInput").value.trim();
  if (!passcode) {
    showErr("syncAuthErr", "Enter your login passcode to sync.");
    return;
  }

  closeSyncAuthModal();
  busy(true, "Syncing as Google Sheet…", "Pulling student names, attendance & assignment marks.");

  try {
    const res = await fetch("/api/sheets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${sessionToken}`
      },
      body: JSON.stringify({
        classKey: currentClassKey,
        section: currentSection,
        action: "syncAsSheet",
        passcode
      })
    });

    if (res.status === 401) {
      busy(false);
      toast("Session expired. Please log in again.");
      logout();
      return;
    }

    const data = await res.json();
    busy(false);

    if (res.status === 403) {
      openSyncAuthModal();
      showErr("syncAuthErr", data.error || "Incorrect passcode. Try again.");
      return;
    }

    if (res.ok && data.ok && Array.isArray(data.students)) {
      if (data.counts) {
        rosterCounts = { ...rosterCounts, ...data.counts };
      }
      setSectionRosterRef(currentClassKey, currentSection, data.students, true);
      const cachePatch = {
        students: roster,
        assignments: data.assignments || {},
        syncedAt: data.syncedAt || new Date().toISOString()
      };
      if (data.lastDay !== undefined && data.lastDay !== null) {
        cachePatch.lastDay = Number(data.lastDay);
      }
      saveSectionSyncCache(currentClassKey, currentSection, cachePatch);
      renderHomeSyncSummary();

      if (data.attTabMismatch && data.warning) {
        toast(`✓ Synced ${roster.length} A2 students — update sheet script for Attendance`);
        openScriptHelpModal(data.warning);
        return;
      }

      const dayText = data.lastDay !== undefined ? `Day ${data.lastDay}` : "Attendance";
      toast(`✓ Synced ${roster.length} students & ${dayText} from sheet`);
      return;
    }

    if (data && data.needsScriptUpdate) {
      openScriptHelpModal(data.error);
      return;
    }

    openSyncAuthModal();
    showErr("syncAuthErr", (data && data.error) ? data.error : "Could not sync from Google Sheet.");
  } catch (err) {
    busy(false);
    openSyncAuthModal();
    showErr("syncAuthErr", "Network error while syncing with Google Sheet.");
  }
}

function openScriptHelpModal(msg) {
  const msgEl = document.getElementById("scriptHelpMsg");
  if (msgEl && msg) {
    msgEl.innerText = msg + " Copy the Combined (1 Sheet) script below into Extensions → Apps Script in that Google Sheet, save, then Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy.";
  }
  switchScriptHelpTab("combined");
  document.getElementById("scriptHelpModal").classList.remove("hidden");
}

function closeScriptHelpModal() {
  document.getElementById("scriptHelpModal").classList.add("hidden");
}

function switchScriptHelpTab(tab) {
  document.getElementById("tabBtnCombined")?.classList.toggle("active", tab === "combined");
  document.getElementById("tabBtnAtt")?.classList.toggle("active", tab === "att");
  document.getElementById("tabBtnAssign")?.classList.toggle("active", tab === "assign");
  document.getElementById("syncTabCombined")?.classList.toggle("hidden", tab !== "combined");
  document.getElementById("syncTabAtt")?.classList.toggle("hidden", tab !== "att");
  document.getElementById("syncTabAssign")?.classList.toggle("hidden", tab !== "assign");
}

async function copyScriptCode(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  try {
    await navigator.clipboard.writeText(el.textContent || "");
    toast("✓ Apps Script copied to clipboard");
  } catch {
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    toast("Code selected — press Ctrl+C / Cmd+C to copy");
  }
}

// ================= MODE SELECTION =================
function chooseMode(mode) {
  currentMode = mode;

  if (mode === "attendance") {
    attIndex = 0;
    attRecords = [];
    syncAttendanceDay();
  } else if (mode === "assignment") {
    openRollScreen();
  }
}

// ================= ATTENDANCE =================
async function syncAttendanceDay() {
  busy(true, "Syncing with sheet…", "Checking the last recorded day.");

  try {
    const query = new URLSearchParams({
      classKey: currentClassKey,
      section: currentSection,
      mode: "attendance",
      t: Date.now().toString()
    });

    const res = await fetch(`/api/sheets?${query.toString()}`, {
      headers: {
        "Authorization": `Bearer ${sessionToken}`
      }
    });

    if (res.status === 401) {
      busy(false);
      toast("Session expired. Please log in again.");
      logout();
      return;
    }

    const data = await res.json();
    // Only overwrite roster if sheet returned real students (and never overwrite A2 with leaked A1 roster)
    if (data && !data.isSimulated && Array.isArray(data.students) && data.students.length > 0) {
      if (!isA1RosterLeakForA2(data.students)) {
        setSectionRosterRef(currentClassKey, currentSection, data.students, true);
      }
    }
    busy(false);

    const cached = getSectionSyncCache(currentClassKey, currentSection);
    const lastCol = (data && data.lastDay !== undefined)
      ? Number(data.lastDay)
      : (cached && cached.lastDay !== undefined ? Number(cached.lastDay) : 0);

    saveSectionSyncCache(currentClassKey, currentSection, { lastDay: lastCol });
    nextCol = lastCol + 1;
    document.getElementById("lastDayNumber").innerText = lastCol > 0 ? lastCol : "--";
    document.getElementById("btnNextDay").innerText = "Start day " + nextCol;
    go("scr-day");
    if (data && data.sheetTabMismatch && data.warning) {
      openScriptHelpModal(data.warning);
    }
  } catch (err) {
    busy(false);
    const cached = getSectionSyncCache(currentClassKey, currentSection);
    const lastCol = cached && cached.lastDay !== undefined ? Number(cached.lastDay) : 0;
    toast("Could not sync with sheet. Using last known column.");
    nextCol = lastCol + 1;
    document.getElementById("lastDayNumber").innerText = lastCol > 0 ? lastCol : "--";
    document.getElementById("btnNextDay").innerText = "Start day " + nextCol;
    go("scr-day");
  }
}

function startAttendance(type) {
  hideErr("dayErr");

  if (!Array.isArray(roster) || roster.length === 0) {
    toast("No students loaded yet. Tap Sync as Sheet first.");
    go("scr-home");
    return;
  }

  if (type === "next") {
    targetCol = nextCol;
  } else {
    const v = parseInt(document.getElementById("customDayInput").value, 10);
    if (!v || v < 1) {
      showErr("dayErr");
      return;
    }
    targetCol = v;
  }

  document.getElementById("finalDayDisplay").innerText = targetCol;
  attIndex = 0;
  attRecords = [];
  go("scr-att");
  loadAttStudent();
}

function loadAttStudent() {
  if (attIndex < roster.length) {
    const pct = (attIndex / roster.length) * 100;
    document.getElementById("progressFill").style.width = pct + "%";
    document.getElementById("progressText").innerText =
      "STUDENT " + (attIndex + 1) + " OF " + roster.length;
    document.getElementById("attStudentId").innerText = roster[attIndex].id;
    document.getElementById("attStudentName").innerText = roster[attIndex].name;
    document.getElementById("btnUndo").disabled = (attIndex === 0);
  } else {
    prepareAttFinal();
  }
}

function recordAttendance(value) {
  attRecords.push(value);
  attIndex++;
  loadAttStudent();
}

function undoAttendance() {
  if (attIndex > 0) {
    attIndex--;
    attRecords.pop();
    loadAttStudent();
  }
}

function prepareAttFinal() {
  document.getElementById("commentBox").value = "Date: " + todayEnglishDate + " AD\n";
  const present = attRecords.filter(s => s === 1).length;
  document.getElementById("dataSummary").innerText =
    "Present: " + present + " / " + roster.length + " students";
  go("scr-note");
}

async function submitAttendance() {
  busy(true, "Saving records…", "Uploading attendance to sheet.");

  const payload = {
    classKey: currentClassKey,
    section: currentSection,
    mode: "attendance",
    targetDay: targetCol,
    attendance: attRecords,
    comment: document.getElementById("commentBox").value
  };

  try {
    const res = await fetch("/api/sheets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${sessionToken}`
      },
      body: JSON.stringify(payload)
    });

    if (res.status === 401) {
      busy(false);
      toast("Session expired. Please log in again.");
      logout();
      return;
    }

    const data = await res.json();
    busy(false);

    if (!res.ok || !data || data.ok === false) {
      if (data && data.needsScriptUpdate) {
        openScriptHelpModal(data.error);
      } else {
        toast((data && data.error) ? data.error : "Upload failed. Check the sheet and retry.");
      }
      return;
    }

    const cached = getSectionSyncCache(currentClassKey, currentSection);
    const prevLastDay = cached && cached.lastDay ? Number(cached.lastDay) : 0;
    saveSectionSyncCache(currentClassKey, currentSection, {
      lastDay: Math.max(prevLastDay, Number(targetCol))
    });

    const classLabel = CLASSES_CONFIG[currentClassKey].name;
    const secLabel = currentSection && CLASSES_CONFIG[currentClassKey].hasSections ? ` (${currentSection})` : "";
    document.getElementById("doneMsg").innerText =
      `Attendance for column ${targetCol} ${classLabel}${secLabel} saved to the sheet.`;
    go("scr-done");
  } catch (err) {
    busy(false);
    toast("Network error during submission. Verify sheet entries.");
    document.getElementById("doneMsg").innerText =
      `Submission finished — please verify column ${targetCol} in the sheet.`;
    go("scr-done");
  }
}

// ================= ASSIGNMENTS =================
function openRollScreen() {
  const classLabel = CLASSES_CONFIG[currentClassKey].name;
  const secText = currentSection && currentClassKey !== "bca" ? `${currentSection} · ` : "";
  document.getElementById("rollRange").innerText =
    `${classLabel.toUpperCase()} · ${secText}ROLLS 1–${roster.length}`;

  const input = document.getElementById("rollInput");
  input.value = "";
  input.max = roster.length;
  hideErr("rollErr");
  go("scr-roll");
  setTimeout(() => input.focus(), 150);
}

async function openRoll() {
  hideErr("rollErr");
  const roll = parseInt(document.getElementById("rollInput").value, 10);

  if (!roll || roll < 1 || roll > roster.length) {
    showErr("rollErr", `Enter a roll number between 1 and ${roster.length}.`);
    return;
  }

  currentRoll = roll;
  const student = roster[roll - 1];

  busy(true, "Opening record…", `Roll ${roll} · ${student.name}`);

  try {
    const query = new URLSearchParams({
      classKey: currentClassKey,
      section: currentSection,
      mode: "assignment",
      action: "getStudent",
      roll: roll.toString(),
      id: student.id,
      t: Date.now().toString()
    });

    const res = await fetch(`/api/sheets?${query.toString()}`, {
      headers: {
        "Authorization": `Bearer ${sessionToken}`
      }
    });

    if (res.status === 401) {
      busy(false);
      toast("Session expired. Please log in again.");
      logout();
      return;
    }

    const data = await res.json();
    busy(false);

    const cached = getSectionSyncCache(currentClassKey, currentSection);
    const cachedRollRec = cached?.assignments?.[roll];

    if (data && data.ok && Array.isArray(data.marks) && Array.isArray(data.notes)) {
      if (!data.isSimulated && (data.name || data.id)) {
        const updated = {
          roll,
          id: data.id ? String(data.id).trim() : student.id,
          name: data.name ? String(data.name).trim() : student.name
        };
        roster[roll - 1] = updated;
        setSectionRosterRef(currentClassKey, currentSection, roster, true);
      }

      const useMarks = (data.isSimulated && cachedRollRec?.marks) ? cachedRollRec.marks : data.marks;
      const useNotes = (data.isSimulated && cachedRollRec?.notes) ? cachedRollRec.notes : data.notes;

      if (!data.isSimulated) {
        const nextAssignments = { ...(cached?.assignments || {}), [roll]: { marks: useMarks, notes: useNotes } };
        saveSectionSyncCache(currentClassKey, currentSection, { assignments: nextAssignments });
      }

      buildRecordScreen(roster[roll - 1], useMarks, useNotes);
    } else if (data && Array.isArray(data.comments)) {
      showErr("rollErr", "The sheet is running an older v2 script. Update to assignment-api v3/v4 for notes & sync support.");
    } else {
      showErr("rollErr", (data && data.error) ? data.error : "Could not retrieve student record from sheet.");
    }
  } catch (err) {
    busy(false);
    showErr("rollErr", "Network error — couldn't connect to server.");
  }
}

function buildRecordScreen(student, marks, notes) {
  document.getElementById("recRoll").innerText = currentRoll;
  document.getElementById("recName").innerText = student.name;
  document.getElementById("recId").innerText = student.id;
  hideErr("recordErr");

  recordOriginal = {
    marks: marks.map(m => (m == null ? "" : String(m))),
    notes: notes.map(n => (n == null ? "" : String(n)))
  };
  editedRows = new Set();

  const tbody = document.getElementById("recordRows");
  tbody.innerHTML = "";

  for (let i = 0; i < TOTAL_ASSIGNMENTS; i++) {
    const tr = document.createElement("tr");
    tr.dataset.row = i;

    const tdNo = document.createElement("td");
    tdNo.className = "c-no";
    tdNo.innerText = (i + 1);

    const tdMark = document.createElement("td");
    tdMark.className = "c-mark";
    const mark = document.createElement("input");
    mark.type = "number";
    mark.inputMode = "numeric";
    mark.min = 0;
    mark.max = 100;
    mark.placeholder = "–";
    mark.className = "mark-input";
    mark.value = recordOriginal.marks[i] || "";
    mark.disabled = true;
    tdMark.appendChild(mark);

    const tdNote = document.createElement("td");
    const note = document.createElement("input");
    note.type = "text";
    note.placeholder = "—";
    note.className = "note-input";
    note.value = recordOriginal.notes[i] || "";
    note.disabled = true;
    tdNote.appendChild(note);

    const tdEdit = document.createElement("td");
    tdEdit.className = "c-edit";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "edit-btn";
    btn.innerText = "Edit";
    btn.onclick = () => toggleEdit(i);
    tdEdit.appendChild(btn);

    tr.appendChild(tdNo);
    tr.appendChild(tdMark);
    tr.appendChild(tdNote);
    tr.appendChild(tdEdit);
    tbody.appendChild(tr);
  }

  updateEditStatus();
  go("scr-record");
}

function rowEls(i) {
  const tr = document.querySelector(`#recordRows tr[data-row="${i}"]`);
  return {
    tr,
    mark: tr.querySelector(".mark-input"),
    note: tr.querySelector(".note-input"),
    btn: tr.querySelector(".edit-btn")
  };
}

function toggleEdit(i) {
  const { tr, mark, note, btn } = rowEls(i);
  hideErr("recordErr");

  if (editedRows.has(i)) {
    editedRows.delete(i);
    mark.value = recordOriginal.marks[i] || "";
    note.value = recordOriginal.notes[i] || "";
    mark.disabled = true;
    note.disabled = true;
    mark.classList.remove("invalid");
    note.placeholder = "—";
    tr.classList.remove("editing");
    btn.innerText = "Edit";
    btn.classList.remove("active");
  } else {
    editedRows.add(i);
    mark.disabled = false;
    note.disabled = false;
    note.placeholder = "Add note";
    tr.classList.add("editing");
    btn.innerText = "Cancel";
    btn.classList.add("active");
    mark.focus();
  }

  updateEditStatus();
}

function updateEditStatus() {
  const el = document.getElementById("editStatus");
  const n = editedRows.size;
  if (n === 0) {
    el.innerText = "All rows locked — press Edit to change one.";
    el.classList.remove("has-edits");
  } else {
    const list = [...editedRows].sort((a, b) => a - b).map(i => i + 1).join(", ");
    el.innerText = `${n} assignment${n > 1 ? "s" : ""} will be uploaded: #${list}`;
    el.classList.add("has-edits");
  }
}

function collectUpdates() {
  if (editedRows.size === 0) {
    showErr("recordErr", "Nothing is unlocked. Press Edit on the assignment you want to change first.");
    return null;
  }

  const updates = [];
  let valid = true;

  [...editedRows].sort((a, b) => a - b).forEach(i => {
    const { mark, note } = rowEls(i);
    mark.classList.remove("invalid");

    const raw = mark.value.trim();
    let markValue = "";
    if (raw !== "") {
      const num = Number(raw);
      if (isNaN(num) || num < 0 || num > 100) {
        mark.classList.add("invalid");
        valid = false;
      } else {
        markValue = num;
      }
    }
    updates.push({ index: i + 1, mark: markValue, note: note.value.trim() });
  });

  if (!valid) {
    showErr("recordErr", "Marks must be between 0 and 100 — or left blank.");
    return null;
  }
  hideErr("recordErr");
  return updates;
}

async function saveRecord(nextAction) {
  const updates = collectUpdates();
  if (!updates) return;

  const student = roster[currentRoll - 1];
  busy(true, "Uploading to sheet…", `Roll ${currentRoll} · ${updates.length} assignment(s)`);

  const payload = {
    classKey: currentClassKey,
    section: currentSection,
    mode: "assignment",
    action: "saveStudent",
    roll: currentRoll,
    id: student.id,
    name: student.name,
    updates: updates
  };

  try {
    const res = await fetch("/api/sheets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${sessionToken}`
      },
      body: JSON.stringify(payload)
    });

    if (res.status === 401) {
      busy(false);
      toast("Session expired. Please log in again.");
      logout();
      return;
    }

    const data = await res.json();
    busy(false);

    if (data && data.ok) {
      // Update cached marks locally
      const cached = getSectionSyncCache(currentClassKey, currentSection);
      const nextMarks = [...recordOriginal.marks];
      const nextNotes = [...recordOriginal.notes];
      updates.forEach(u => {
        const idx = Number(u.index) - 1;
        if (idx >= 0 && idx < TOTAL_ASSIGNMENTS) {
          nextMarks[idx] = u.mark === "" ? "" : String(u.mark);
          nextNotes[idx] = u.note || "";
        }
      });
      const nextAssignments = {
        ...(cached?.assignments || {}),
        [currentRoll]: { marks: nextMarks, notes: nextNotes }
      };
      saveSectionSyncCache(currentClassKey, currentSection, { assignments: nextAssignments });

      toast(`✓ Roll ${currentRoll} — assignment ${updates.map(u => u.index).join(", ")} saved`);
      if (nextAction === "redo") {
        openRollScreen();
      } else {
        goHome();
      }
    } else {
      showErr("recordErr", (data && data.error) ? data.error : "The sheet rejected this save.");
    }
  } catch (err) {
    busy(false);
    showErr("recordErr", "Network error — the save was not confirmed. Check the sheet before retrying.");
  }
}

// ================= GOOGLE APPS SCRIPT v4 TEMPLATES =================
const APPS_SCRIPT_COMBINED_V4 = `// Class Register — Combined Attendance + Assignment API v4
// Works for all sheets: CSIT A1, CSIT A2, BCA (Attendance + Assignments), and BBS (Attendance)
const CFG = {
  firstStudentRow: 2,
  rollCol: 1,
  symbolCol: 2,
  nameCol: 3,
  firstDayCol: 5,
  firstAssignmentCol: 5,
  totalAssignments: 8
};

function getSheetForMode(mode, section) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = ss.getSheets();
  const sec = String(section || '').trim().toLowerCase();
  const isAssign = String(mode || '').toLowerCase() === 'assignment';
  const modeWords = isAssign
    ? ['assignment', 'assignments', 'assign', 'marks', 'mark']
    : ['attendance', 'attendence', 'att'];

  if (sec && sec !== 'main') {
    for (let i = 0; i < sheets.length; i++) {
      const name = sheets[i].getName().toLowerCase();
      if (modeWords.some(w => name.indexOf(w) !== -1) && name.indexOf(sec) !== -1) {
        return sheets[i];
      }
    }
  }
  for (let i = 0; i < sheets.length; i++) {
    const name = sheets[i].getName().toLowerCase();
    if (modeWords.some(w => name.indexOf(w) !== -1)) {
      return sheets[i];
    }
  }
  if (sec && sec !== 'main') {
    for (let i = 0; i < sheets.length; i++) {
      if (sheets[i].getName().toLowerCase().indexOf(sec) !== -1) {
        return sheets[i];
      }
    }
  }
  if (isAssign && sheets.length >= 2) {
    return sheets[1];
  }
  return sheets[0];
}

function getFirstDataCol(sheet, fallbackCol) {
  const lastCol = sheet.getLastColumn();
  if (lastCol < 4) return fallbackCol;
  const h4 = String(sheet.getRange(1, 4).getValue() || '').trim().toLowerCase();
  if (/^(day\\s*)?1$/.test(h4) || /^(a|assign|assignment)\\s*1$/.test(h4)) {
    return 4;
  }
  return fallbackCol;
}

function isNonStudentRow(rollCell, id, name) {
  const r = String(rollCell || '').trim().toLowerCase();
  const n = String(name || '').trim().toLowerCase();
  if (!id && !name) return true;
  if (r.indexOf('total') !== -1 || r.indexOf('date') !== -1 || r.indexOf('note') !== -1 || r.indexOf('log') !== -1) return true;
  if (n === 'total' || n.indexOf('date / note') !== -1) return true;
  return false;
}

function readRoster(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < CFG.firstStudentRow) return [];
  const rows = sheet.getRange(CFG.firstStudentRow, 1, lastRow - CFG.firstStudentRow + 1, 3).getValues();
  const students = [];
  for (let i = 0; i < rows.length; i++) {
    const rollCell = rows[i][CFG.rollCol - 1];
    const id = String(rows[i][CFG.symbolCol - 1] || '').trim();
    const name = String(rows[i][CFG.nameCol - 1] || '').trim();
    if (isNonStudentRow(rollCell, id, name)) continue;
    students.push({ roll: students.length + 1, id, name });
  }
  return students;
}

function readAllAssignments(sheet, studentCount) {
  const assignments = {};
  if (studentCount <= 0) return assignments;
  const startCol = getFirstDataCol(sheet, CFG.firstAssignmentCol);
  const range = sheet.getRange(CFG.firstStudentRow, startCol, studentCount, CFG.totalAssignments);
  const vals = range.getValues();
  const notes = range.getNotes();
  for (let i = 0; i < vals.length; i++) {
    assignments[i + 1] = {
      marks: vals[i].map(v => v === '' ? '' : String(v)),
      notes: notes[i].map(n => n || '')
    };
  }
  return assignments;
}

function getLastDay(sheet) {
  const startCol = getFirstDataCol(sheet, CFG.firstDayCol);
  const lastCol = sheet.getLastColumn();
  if (lastCol < startCol) return 0;
  const studentCount = readRoster(sheet).length;
  if (studentCount === 0) return 0;
  const headers = sheet.getRange(1, startCol, 1, lastCol - startCol + 1).getValues()[0];
  const grid = sheet.getRange(CFG.firstStudentRow, startCol, studentCount, lastCol - startCol + 1).getValues();
  let maxDay = 0;
  for (let c = 0; c < headers.length; c++) {
    const h = String(headers[c] || '').trim().replace(/^Day\\s*/i, '');
    if (!/^\\d+$/.test(h)) continue;
    const dayNum = Number(h);
    const hasData = grid.some(row => row[c] !== '' && row[c] !== null && row[c] !== undefined);
    if (hasData && dayNum > maxDay) maxDay = dayNum;
  }
  return maxDay;
}

function writeNoteLogRowIfPresent(sheet, col, comment) {
  if (!comment) return;
  const lastRow = sheet.getLastRow();
  if (lastRow < CFG.firstStudentRow) return;
  const colA = sheet.getRange(1, 1, lastRow, 1).getValues();
  for (let r = 0; r < colA.length; r++) {
    const txt = String(colA[r][0] || '').trim().toLowerCase();
    if (txt.indexOf('note log') !== -1 || txt.indexOf('date / note') !== -1) {
      sheet.getRange(r + 1, col).setValue(comment);
      return;
    }
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'getStudent' && p.roll) {
    const sheet = getSheetForMode('assignment', p.section);
    const startCol = getFirstDataCol(sheet, CFG.firstAssignmentCol);
    const roll = Number(p.roll);
    const row = CFG.firstStudentRow + roll - 1;
    const id = String(sheet.getRange(row, CFG.symbolCol).getValue() || '').trim();
    const name = String(sheet.getRange(row, CFG.nameCol).getValue() || '').trim();
    const range = sheet.getRange(row, startCol, 1, CFG.totalAssignments);
    const marks = range.getValues()[0].map(v => v === '' ? '' : String(v));
    const notes = range.getNotes()[0].map(n => n || '');
    return jsonOut({ ok: true, roll, id, name, marks, notes });
  }

  const attSheet = getSheetForMode('attendance', p.section);
  const modeSheet = p.mode === 'assignment' ? getSheetForMode('assignment', p.section) : attSheet;
  const students = readRoster(modeSheet);
  const lastDay = getLastDay(attSheet);
  const out = { ok: true, status: 'success', lastDay, students };
  if (p.includeMarks === '1') {
    const assignSheet = getSheetForMode('assignment', p.section);
    out.assignments = readAllAssignments(assignSheet, students.length);
  }
  return jsonOut(out);
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents || '{}');
  if (Array.isArray(body.updates) || body.action === 'saveStudent' || body.mode === 'assignment') {
    const sheet = getSheetForMode('assignment', body.section);
    const startCol = getFirstDataCol(sheet, CFG.firstAssignmentCol);
    const row = CFG.firstStudentRow + Number(body.roll) - 1;
    (body.updates || []).forEach(u => {
      const col = startCol + Number(u.index) - 1;
      const cell = sheet.getRange(row, col);
      cell.setValue(u.mark === '' ? '' : Number(u.mark));
      cell.setNote(u.note || '');
    });
    return jsonOut({ ok: true, actionHandled: true });
  }

  const sheet = getSheetForMode('attendance', body.section);
  const startCol = getFirstDataCol(sheet, CFG.firstDayCol);
  const col = startCol + Number(body.targetDay) - 1;
  const headerCell = sheet.getRange(1, col);
  if (!String(headerCell.getValue() || '').trim()) {
    headerCell.setValue(Number(body.targetDay));
  }
  const att = body.attendance || [];
  for (let i = 0; i < att.length; i++) {
    sheet.getRange(CFG.firstStudentRow + i, col).setValue(att[i]);
  }
  if (body.comment) {
    headerCell.setNote(body.comment);
    writeNoteLogRowIfPresent(sheet, col, body.comment);
  }
  return jsonOut({ ok: true, status: 'success', savedDay: body.targetDay });
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}`;

const APPS_SCRIPT_ATTENDANCE_V4 = `// Class Register — Attendance Sheet API v4
const CFG = { firstStudentRow: 2, rollCol: 1, symbolCol: 2, nameCol: 3, firstDayCol: 5 };

function getTargetSheet(section) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = ss.getSheets();
  const sec = String(section || '').trim().toLowerCase();
  if (sec && sec !== 'main') {
    for (let i = 0; i < sheets.length; i++) {
      const n = sheets[i].getName().toLowerCase();
      if ((n.indexOf('attendance') !== -1 || n.indexOf('attendence') !== -1) && n.indexOf(sec) !== -1) return sheets[i];
    }
    for (let i = 0; i < sheets.length; i++) {
      if (sheets[i].getName().toLowerCase().indexOf(sec) !== -1) return sheets[i];
    }
  }
  return sheets[0];
}

function getFirstDataCol(sheet) {
  if (sheet.getLastColumn() < 4) return CFG.firstDayCol;
  const h4 = String(sheet.getRange(1, 4).getValue() || '').trim().toLowerCase();
  return /^(day\\s*)?1$/.test(h4) ? 4 : CFG.firstDayCol;
}

function readRoster(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < CFG.firstStudentRow) return [];
  const rows = sheet.getRange(CFG.firstStudentRow, 1, lastRow - CFG.firstStudentRow + 1, 3).getValues();
  const students = [];
  for (let i = 0; i < rows.length; i++) {
    const rollCell = String(rows[i][CFG.rollCol - 1] || '').trim().toLowerCase();
    const id = String(rows[i][CFG.symbolCol - 1] || '').trim();
    const name = String(rows[i][CFG.nameCol - 1] || '').trim();
    if (rollCell.indexOf('total') !== -1 || rollCell.indexOf('date') !== -1 || rollCell.indexOf('note') !== -1 || rollCell.indexOf('log') !== -1 || name.toLowerCase() === 'total' || (!id && !name)) continue;
    students.push({ roll: students.length + 1, id, name });
  }
  return students;
}

function getLastDay(sheet) {
  const startCol = getFirstDataCol(sheet);
  const lastCol = sheet.getLastColumn();
  if (lastCol < startCol) return 0;
  const studentCount = readRoster(sheet).length;
  if (studentCount === 0) return 0;
  const headers = sheet.getRange(1, startCol, 1, lastCol - startCol + 1).getValues()[0];
  const grid = sheet.getRange(CFG.firstStudentRow, startCol, studentCount, lastCol - startCol + 1).getValues();
  let maxDay = 0;
  for (let c = 0; c < headers.length; c++) {
    const h = String(headers[c] || '').trim().replace(/^Day\\s*/i, '');
    if (!/^\\d+$/.test(h)) continue;
    const dayNum = Number(h);
    const hasData = grid.some(row => row[c] !== '' && row[c] !== null && row[c] !== undefined);
    if (hasData && dayNum > maxDay) maxDay = dayNum;
  }
  return maxDay;
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  const sheet = getTargetSheet(p.section);
  const students = readRoster(sheet);
  const lastDay = getLastDay(sheet);
  return jsonOut({ ok: true, status: 'success', lastDay, students });
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents || '{}');
  const sheet = getTargetSheet(body.section);
  const startCol = getFirstDataCol(sheet);
  const col = startCol + Number(body.targetDay) - 1;
  const headerCell = sheet.getRange(1, col);
  if (!String(headerCell.getValue() || '').trim()) {
    headerCell.setValue(Number(body.targetDay));
  }
  const att = body.attendance || [];
  for (let i = 0; i < att.length; i++) {
    sheet.getRange(CFG.firstStudentRow + i, col).setValue(att[i]);
  }
  if (body.comment) headerCell.setNote(body.comment);
  return jsonOut({ ok: true, status: 'success', savedDay: body.targetDay });
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}`;

const APPS_SCRIPT_ASSIGNMENT_V4 = `// Class Register — Assignment Sheet API v4
const CFG = { firstStudentRow: 2, rollCol: 1, symbolCol: 2, nameCol: 3, firstAssignmentCol: 5, totalAssignments: 8 };

function getTargetSheet(section) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = ss.getSheets();
  const sec = String(section || '').trim().toLowerCase();
  if (sec && sec !== 'main') {
    for (let i = 0; i < sheets.length; i++) {
      const n = sheets[i].getName().toLowerCase();
      if (n.indexOf('assignment') !== -1 && n.indexOf(sec) !== -1) return sheets[i];
    }
    for (let i = 0; i < sheets.length; i++) {
      if (sheets[i].getName().toLowerCase().indexOf(sec) !== -1) return sheets[i];
    }
  }
  return sheets[0];
}

function getFirstDataCol(sheet) {
  if (sheet.getLastColumn() < 4) return CFG.firstAssignmentCol;
  const h4 = String(sheet.getRange(1, 4).getValue() || '').trim().toLowerCase();
  return /^(a|assign|assignment)?\\s*1$/.test(h4) ? 4 : CFG.firstAssignmentCol;
}

function readRoster(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < CFG.firstStudentRow) return [];
  const rows = sheet.getRange(CFG.firstStudentRow, 1, lastRow - CFG.firstStudentRow + 1, 3).getValues();
  const students = [];
  for (let i = 0; i < rows.length; i++) {
    const rollCell = String(rows[i][CFG.rollCol - 1] || '').trim().toLowerCase();
    const id = String(rows[i][CFG.symbolCol - 1] || '').trim();
    const name = String(rows[i][CFG.nameCol - 1] || '').trim();
    if (rollCell.indexOf('total') !== -1 || rollCell.indexOf('date') !== -1 || rollCell.indexOf('note') !== -1 || rollCell.indexOf('log') !== -1 || name.toLowerCase() === 'total' || (!id && !name)) continue;
    students.push({ roll: students.length + 1, id, name });
  }
  return students;
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  const sheet = getTargetSheet(p.section);
  const startCol = getFirstDataCol(sheet);

  if (p.action === 'getStudent' && p.roll) {
    const roll = Number(p.roll);
    const row = CFG.firstStudentRow + roll - 1;
    const id = String(sheet.getRange(row, CFG.symbolCol).getValue() || '').trim();
    const name = String(sheet.getRange(row, CFG.nameCol).getValue() || '').trim();
    const range = sheet.getRange(row, startCol, 1, CFG.totalAssignments);
    const marks = range.getValues()[0].map(v => v === '' ? '' : String(v));
    const notes = range.getNotes()[0].map(n => n || '');
    return jsonOut({ ok: true, roll, id, name, marks, notes });
  }

  return jsonOut({ ok: true, api: 'assignment-api v4', students: readRoster(sheet) });
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents || '{}');
  const sheet = getTargetSheet(body.section);
  const startCol = getFirstDataCol(sheet);
  const row = CFG.firstStudentRow + Number(body.roll) - 1;
  (body.updates || []).forEach(u => {
    const col = startCol + Number(u.index) - 1;
    const cell = sheet.getRange(row, col);
    cell.setValue(u.mark === '' ? '' : Number(u.mark));
    cell.setNote(u.note || '');
  });
  return jsonOut({ ok: true, actionHandled: true });
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}`;

// Global functions exposed for HTML click handlers
window.checkCode = checkCode;
window.chooseClass = chooseClass;
window.chooseSection = chooseSection;
window.chooseMode = chooseMode;
window.startAttendance = startAttendance;
window.recordAttendance = recordAttendance;
window.undoAttendance = undoAttendance;
window.submitAttendance = submitAttendance;
window.openRoll = openRoll;
window.toggleEdit = toggleEdit;
window.saveRecord = saveRecord;
window.go = go;
window.goHome = goHome;
window.goClasses = goClasses;
window.logout = logout;
window.openPasscodeModal = openPasscodeModal;
window.closePasscodeModal = closePasscodeModal;
window.submitResetPassword = submitResetPassword;
window.openSyncAuthModal = openSyncAuthModal;
window.closeSyncAuthModal = closeSyncAuthModal;
window.confirmSyncAsSheet = confirmSyncAsSheet;
window.closeScriptHelpModal = closeScriptHelpModal;
window.switchScriptHelpTab = switchScriptHelpTab;
window.copyScriptCode = copyScriptCode;
