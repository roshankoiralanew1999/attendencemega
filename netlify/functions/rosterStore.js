import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_ROSTERS = {
  csit_A1: [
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
  ],
  csit_A2: [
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
  ],
  bca_Main: [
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
  ],
  bbs_Main: []
};

let memoryStore = null;

function getStorePath() {
  if (process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return '/tmp/.roster_store.json';
  }
  return path.resolve(process.cwd(), '.roster_store.json');
}

export function makeSectionKey(classKey, section) {
  const cKey = String(classKey || 'csit').toLowerCase().replace(/[^a-z0-9]/g, '');
  const sec = String(section || ((cKey.includes('bca') || cKey.includes('bbs')) ? 'Main' : 'A1')).trim();
  if (cKey.includes('bca')) return 'bca_Main';
  if (cKey.includes('bbs')) return 'bbs_Main';
  return `${cKey}_${sec.toUpperCase()}`;
}

export function normalizeStudentList(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((item, idx) => {
      if (Array.isArray(item)) {
        // Support [roll, id, name] or [id, name]
        const idVal = item.length >= 3 ? item[1] : item[0];
        const nameVal = item.length >= 3 ? item[2] : item[1];
        return {
          roll: idx + 1,
          id: String(idVal ?? '').trim(),
          name: String(nameVal ?? '').trim()
        };
      }
      const rawId = item?.id ?? item?.symbol ?? item?.studentId ?? item?.regNo ?? item?.rollNo ?? '';
      const rawName = item?.name ?? item?.studentName ?? item?.fullName ?? '';
      return {
        roll: idx + 1,
        id: String(rawId).trim(),
        name: String(rawName).trim()
      };
    })
    .filter(s => s.name.length > 0 || s.id.length > 0)
    .map((s, idx) => ({
      roll: idx + 1,
      id: s.id || `ROLL-${String(idx + 1).padStart(3, '0')}`,
      name: s.name || `Student ${idx + 1}`
    }));
}

function loadStore() {
  if (memoryStore) return memoryStore;
  const emptyStore = {
    rosters: {},
    simulatedData: {
      attendance: {},
      assignments: {}
    }
  };

  try {
    const filePath = getStorePath();
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        memoryStore = {
          rosters: parsed.rosters || {},
          simulatedData: {
            attendance: parsed.simulatedData?.attendance || {},
            assignments: parsed.simulatedData?.assignments || {}
          }
        };
        return memoryStore;
      }
    }
  } catch (err) {
    console.warn('Could not read roster store, initializing defaults:', err.message);
  }

  memoryStore = emptyStore;
  return memoryStore;
}

function saveStore() {
  if (!memoryStore) return;
  try {
    const filePath = getStorePath();
    fs.writeFileSync(filePath, JSON.stringify(memoryStore, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not persist roster store:', err.message);
  }
}

export function getRoster(classKey, section) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  if (!store.rosters[key]) {
    const defaults = DEFAULT_ROSTERS[key] || [];
    store.rosters[key] = {
      students: normalizeStudentList(defaults),
      lastSyncedAt: null,
      source: 'default'
    };
  }
  return store.rosters[key].students.map((s, idx) => ({
    roll: idx + 1,
    id: s.id,
    name: s.name
  }));
}

export function getAllRosterCounts() {
  const counts = {};
  for (const key of Object.keys(DEFAULT_ROSTERS)) {
    const [classKey, section] = key.split('_');
    counts[key] = getRoster(classKey, section).length;
  }
  return counts;
}

export function getSimulatedAttendanceStore(classKey, section) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  if (!store.simulatedData.attendance[key]) {
    store.simulatedData.attendance[key] = { lastDay: 0, records: [] };
  }
  return store.simulatedData.attendance[key];
}

export function saveSimulatedAttendanceDay(classKey, section, targetDay, attendance, comment) {
  const attStore = getSimulatedAttendanceStore(classKey, section);
  const dayNum = Number(targetDay) || (attStore.lastDay + 1);
  attStore.lastDay = Math.max(attStore.lastDay, dayNum);
  const existingIdx = attStore.records.findIndex(r => Number(r.targetDay) === dayNum);
  const entry = {
    targetDay: dayNum,
    attendance: Array.isArray(attendance) ? attendance : [],
    comment: comment || '',
    timestamp: new Date().toISOString()
  };
  if (existingIdx >= 0) {
    attStore.records[existingIdx] = entry;
  } else {
    attStore.records.push(entry);
  }
  saveStore();
  return dayNum;
}

export function getSimulatedAssignmentRecord(classKey, section, roll) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  if (!store.simulatedData.assignments[key]) {
    store.simulatedData.assignments[key] = {};
  }
  return store.simulatedData.assignments[key][roll] || {
    marks: Array(8).fill(null),
    notes: Array(8).fill('')
  };
}

export function saveSimulatedAssignmentUpdates(classKey, section, roll, updates) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  if (!store.simulatedData.assignments[key]) {
    store.simulatedData.assignments[key] = {};
  }
  if (!store.simulatedData.assignments[key][roll]) {
    store.simulatedData.assignments[key][roll] = {
      marks: Array(8).fill(null),
      notes: Array(8).fill('')
    };
  }
  const rec = store.simulatedData.assignments[key][roll];
  if (Array.isArray(updates)) {
    updates.forEach(u => {
      const idx = (Number(u.index) || 1) - 1;
      if (idx >= 0 && idx < 8) {
        rec.marks[idx] = (u.mark === '' || u.mark === null || u.mark === undefined) ? null : Number(u.mark);
        rec.notes[idx] = u.note || '';
      }
    });
  }
  saveStore();
  return rec;
}

/**
 * Replaces the entire section state with fresh data pulled directly from Google Sheets.
 */
export function replaceSectionFromSheet(classKey, section, { students, lastDay, assignments }) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  const cleanStudents = normalizeStudentList(students);

  store.rosters[key] = {
    students: cleanStudents,
    lastSyncedAt: new Date().toISOString(),
    source: 'sheet'
  };

  if (lastDay !== undefined && lastDay !== null && !Number.isNaN(Number(lastDay))) {
    if (!store.simulatedData.attendance[key]) {
      store.simulatedData.attendance[key] = { lastDay: 0, records: [] };
    }
    store.simulatedData.attendance[key].lastDay = Number(lastDay);
  }

  if (assignments && typeof assignments === 'object') {
    store.simulatedData.assignments[key] = assignments;
  }

  saveStore();
  return cleanStudents;
}

export function updateSingleStudentIdentity(classKey, section, roll, id, name) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  const students = getRoster(classKey, section);
  const idx = Number(roll) - 1;
  if (idx < 0 || idx >= students.length) return;
  students[idx] = {
    roll: idx + 1,
    id: String(id || students[idx].id).trim(),
    name: String(name || students[idx].name).trim()
  };
  store.rosters[key] = {
    students,
    lastSyncedAt: new Date().toISOString(),
    source: 'sheet'
  };
  saveStore();
}
