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
  xi_B1: [
    { id: "XI-B1-01", name: "AADARSH SHARMA" },
    { id: "XI-B1-02", name: "AAYUSHI POUDEL" },
    { id: "XI-B1-03", name: "ABHINAV THAPA" },
    { id: "XI-B1-04", name: "AMAN CHAUDHARY" },
    { id: "XI-B1-05", name: "ANITA SHRESTHA" },
    { id: "XI-B1-06", name: "ANKIT SUBEDI" },
    { id: "XI-B1-07", name: "ANUSHKA KARKI" },
    { id: "XI-B1-08", name: "ARJUN BASNET" },
    { id: "XI-B1-09", name: "AYUSH RAYAMAJHI" },
    { id: "XI-B1-10", name: "BIBEK BHATTARAI" },
    { id: "XI-B1-11", name: "BIKRAM ADHIKARI" },
    { id: "XI-B1-12", name: "CHIRAG REGMI" },
    { id: "XI-B1-13", name: "DEEPIKA KHATRI" },
    { id: "XI-B1-14", name: "DIPESH PANGENI" },
    { id: "XI-B1-15", name: "DIVYA MAHARJAN" },
    { id: "XI-B1-16", name: "GAURAV PANDEY" },
    { id: "XI-B1-17", name: "ISHAN JOSHI" },
    { id: "XI-B1-18", name: "KABITA CHHETRI" },
    { id: "XI-B1-19", name: "MANISH GIRI" },
    { id: "XI-B1-20", name: "NISHA TAMANG" },
    { id: "XI-B1-21", name: "PRAKASH DAHAL" },
    { id: "XI-B1-22", name: "PUJA ACHARYA" },
    { id: "XI-B1-23", name: "ROSHAN SAPKOTA" },
    { id: "XI-B1-24", name: "SAMIR RIJAL" },
    { id: "XI-B1-25", name: "SANDHYA RAWAT" },
    { id: "XI-B1-26", name: "SUJAN TIWARI" }
  ],
  xi_B2: [
    { id: "XI-B2-01", name: "AAKASH BOHARA" },
    { id: "XI-B2-02", name: "AARAV MAGAR" },
    { id: "XI-B2-03", name: "ALISHA SILWAL" },
    { id: "XI-B2-04", name: "AMIR NEUPANE" },
    { id: "XI-B2-05", name: "ANISH OLI" },
    { id: "XI-B2-06", name: "ANJU TIMILSINA" },
    { id: "XI-B2-07", name: "ASHMITA LAMICHHANE" },
    { id: "XI-B2-08", name: "BIPIN GHIMIRE" },
    { id: "XI-B2-09", name: "CHANDAN DEVKOTA" },
    { id: "XI-B2-10", name: "DEEPA REGMI" },
    { id: "XI-B2-11", name: "DINESH RAWAL" },
    { id: "XI-B2-12", name: "GANESH KHADKA" },
    { id: "XI-B2-13", name: "ISHWOR BHANDARI" },
    { id: "XI-B2-14", name: "JYOTI GYAWALI" },
    { id: "XI-B2-15", name: "KAMAL DANGOL" },
    { id: "XI-B2-16", name: "KRITIKA GAUTAM" },
    { id: "XI-B2-17", name: "MADHAV BURLAKOTI" },
    { id: "XI-B2-18", name: "NABIN SHAH" },
    { id: "XI-B2-19", name: "PRABHAT KANDEL" },
    { id: "XI-B2-20", name: "PREM PRASAD SAH" },
    { id: "XI-B2-21", name: "RITIKA POUDYAL" },
    { id: "XI-B2-22", name: "SAGAR CHAUDHARY" },
    { id: "XI-B2-23", name: "SANGITA BARAL" },
    { id: "XI-B2-24", name: "SHARAD MAINALI" },
    { id: "XI-B2-25", name: "SUDIP MARASINI" },
    { id: "XI-B2-26", name: "YOGESH KARKI" }
  ],
  xi_B3: [
    { id: "XI-B3-01", name: "ABHISHEK ADHIKARI" },
    { id: "XI-B3-02", name: "ALOK PARAJULI" },
    { id: "XI-B3-03", name: "ANITA SAPKOTA" },
    { id: "XI-B3-04", name: "ARCHANA BHATT" },
    { id: "XI-B3-05", name: "ASHISH PURI" },
    { id: "XI-B3-06", name: "BINAYA BASNET" },
    { id: "XI-B3-07", name: "BIPANA THAPA" },
    { id: "XI-B3-08", name: "CHETAN DAHAL" },
    { id: "XI-B3-09", name: "DEBENDRA MALLA" },
    { id: "XI-B3-10", name: "DIPENDRA KC" },
    { id: "XI-B3-11", name: "GARIMA SHRESTHA" },
    { id: "XI-B3-12", name: "HEMANT ACHARYA" },
    { id: "XI-B3-13", name: "JANAK PRASAD PANDEY" },
    { id: "XI-B3-14", name: "KALPANA NEPAL" },
    { id: "XI-B3-15", name: "KISHOR BHATTARAI" },
    { id: "XI-B3-16", name: "LAXMAN BHANDARI" },
    { id: "XI-B3-17", name: "MANISHA POUDEL" },
    { id: "XI-B3-18", name: "NIKHIL POUDYAL" },
    { id: "XI-B3-19", name: "PRADIP SHARMA" },
    { id: "XI-B3-20", name: "PRIYA KHADKA" },
    { id: "XI-B3-21", name: "ROHIT GUPTA" },
    { id: "XI-B3-22", name: "SALINA GHALE" },
    { id: "XI-B3-23", name: "SANJEEV THARU" },
    { id: "XI-B3-24", name: "SAROJ DHAKAL" },
    { id: "XI-B3-25", name: "SIMRAN RAY" },
    { id: "XI-B3-26", name: "UTTAM RANA" }
  ],
  xi_B4: [
    { id: "XI-B4-01", name: "AAYUSH SHARMA" },
    { id: "XI-B4-02", name: "AJAY KHATRI" },
    { id: "XI-B4-03", name: "AMRITA JOSHI" },
    { id: "XI-B4-04", name: "ANUP PANDIT" },
    { id: "XI-B4-05", name: "ASHWINI POKHREL" },
    { id: "XI-B4-06", name: "BINIT CHHETRI" },
    { id: "XI-B4-07", name: "BRINDA THAPA" },
    { id: "XI-B4-08", name: "DIPTI ACHARYA" },
    { id: "XI-B4-09", name: "GOVINDA SUBEDI" },
    { id: "XI-B4-10", name: "HARISH ADHIKARI" },
    { id: "XI-B4-11", name: "INDIRA DAHAL" },
    { id: "XI-B4-12", name: "JEEVAN TAMANG" },
    { id: "XI-B4-13", name: "KESHAV REGMI" },
    { id: "XI-B4-14", name: "KOPILA KARKI" },
    { id: "XI-B4-15", name: "MADAN TIMILSINA" },
    { id: "XI-B4-16", name: "MEENA GAUTAM" },
    { id: "XI-B4-17", name: "NIRAJ NEUPANE" },
    { id: "XI-B4-18", name: "PARAS KHADKA" },
    { id: "XI-B4-19", name: "PRATIMA SHRESTHA" },
    { id: "XI-B4-20", name: "RAJAN DEVKOTA" },
    { id: "XI-B4-21", name: "RESHMA RIJAL" },
    { id: "XI-B4-22", name: "SABIN BASNET" },
    { id: "XI-B4-23", name: "SAKSHI POUDYAL" },
    { id: "XI-B4-24", name: "SHAMBHU THAPA" },
    { id: "XI-B4-25", name: "SUNIL CHAUDHARY" },
    { id: "XI-B4-26", name: "YASHODA BHANDARI" }
  ],
  xi_B5: [
    { id: "XI-B5-01", name: "ADITYA SAPKOTA" },
    { id: "XI-B5-02", name: "ANAMIKA BHATTARAI" },
    { id: "XI-B5-03", name: "ARPAN GIRI" },
    { id: "XI-B5-04", name: "ASMITA CHAUDHARY" },
    { id: "XI-B5-05", name: "BIKASH SHARMA" },
    { id: "XI-B5-06", name: "BINOD PANDEY" },
    { id: "XI-B5-07", name: "CHHAYA ADHIKARI" },
    { id: "XI-B5-08", name: "DIPAK GHIMIRE" },
    { id: "XI-B5-09", name: "GANGA THAPA" },
    { id: "XI-B5-10", name: "HIMAL POUDEL" },
    { id: "XI-B5-11", name: "ISHITA NEPAL" },
    { id: "XI-B5-12", name: "KARAN KARKI" },
    { id: "XI-B5-13", name: "KRISHNA DAHAL" },
    { id: "XI-B5-14", name: "LOKESH RAWAT" },
    { id: "XI-B5-15", name: "MAMTA JOSHI" },
    { id: "XI-B5-16", name: "NARESH KHATRI" },
    { id: "XI-B5-17", name: "PRABIN ACHARYA" },
    { id: "XI-B5-18", name: "PRAMOD SHRESTHA" },
    { id: "XI-B5-19", name: "RABINA REGMI" },
    { id: "XI-B5-20", name: "RAJESH MAHATO" },
    { id: "XI-B5-21", name: "ROJINA BASNET" },
    { id: "XI-B5-22", name: "SACHIN SUBEDI" },
    { id: "XI-B5-23", name: "SAMJHANA SILWAL" },
    { id: "XI-B5-24", name: "SANTOSH OLI" },
    { id: "XI-B5-25", name: "SUSHIL TIWARI" },
    { id: "XI-B5-26", name: "TARA PRASAD BHATT" }
  ]
};

let memoryStore = null;

function getStorePath() {
  if (process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return '/tmp/.roster_store.json';
  }
  return path.resolve(process.cwd(), '.roster_store.json');
}

function makeSectionKey(classKey, section) {
  const cKey = String(classKey || 'csit').toLowerCase().replace(/[^a-z0-9]/g, '');
  const sec = String(section || (cKey === 'bca' ? 'Main' : 'A1')).trim();
  if (cKey.includes('bca')) return 'bca_Main';
  return `${cKey}_${sec.toUpperCase()}`;
}

function normalizeStudentList(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((item, idx) => ({
      roll: idx + 1,
      id: String(item?.id ?? item?.symbol ?? '').trim(),
      name: String(item?.name ?? '').trim()
    }))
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
  const store = loadStore();
  for (const key of Object.keys(store.rosters)) {
    counts[key] = (store.rosters[key]?.students || []).length;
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
  const studentData = store.simulatedData.assignments[key][roll] || {
    marks: Array(8).fill(null),
    notes: Array(8).fill('')
  };
  return studentData;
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
 * Erases all simulated attendance & assignment data for a given roll so the
 * student starts cleanly from 0.
 */
export function resetSimulatedStudentData(classKey, section, roll) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  const rollIdx = Number(roll) - 1;
  if (rollIdx < 0) return;

  // Reset simulated assignments to empty/0
  if (!store.simulatedData.assignments[key]) {
    store.simulatedData.assignments[key] = {};
  }
  store.simulatedData.assignments[key][roll] = {
    marks: Array(8).fill(null),
    notes: Array(8).fill('')
  };

  // Reset simulated attendance entries at rollIdx to 0 across all past days
  const att = store.simulatedData.attendance[key];
  if (att && Array.isArray(att.records)) {
    att.records.forEach(rec => {
      if (Array.isArray(rec.attendance)) {
        while (rec.attendance.length <= rollIdx) {
          rec.attendance.push(0);
        }
        rec.attendance[rollIdx] = 0;
      }
    });
  }

  saveStore();
}

/**
 * Removes a student's simulated data and shifts subsequent rolls down by 1.
 */
function deleteSimulatedStudentData(classKey, section, roll) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  const rollNum = Number(roll);
  const rollIdx = rollNum - 1;
  if (rollIdx < 0) return;

  // Shift assignment map down
  const assignMap = store.simulatedData.assignments[key];
  if (assignMap) {
    const newMap = {};
    for (const [rKey, val] of Object.entries(assignMap)) {
      const r = Number(rKey);
      if (r < rollNum) newMap[r] = val;
      else if (r > rollNum) newMap[r - 1] = val;
    }
    store.simulatedData.assignments[key] = newMap;
  }

  // Splice attendance arrays
  const att = store.simulatedData.attendance[key];
  if (att && Array.isArray(att.records)) {
    att.records.forEach(rec => {
      if (Array.isArray(rec.attendance) && rollIdx < rec.attendance.length) {
        rec.attendance.splice(rollIdx, 1);
      }
    });
  }

  saveStore();
}

/**
 * Reconciles an incoming student roster from Google Sheets (or bulk sync)
 * against the previously stored roster snapshot.
 *
 * Rules:
 * - Same ID, different Name -> "renamed" (sync name, preserve historical data)
 * - Different ID AND different Name at same roll -> "replaced" (erase previous data, start from 0!)
 * - Different ID, same Name -> "idUpdated" (sync ID, preserve historical data)
 * - New row added beyond previous length -> "added" (initialize at 0!)
 * - Row removed from end -> "removed" (erase stale data)
 */
export function reconcileSheetRoster(classKey, section, incomingList, source = 'sheet') {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  const prevStudents = getRoster(classKey, section);
  const nextStudents = normalizeStudentList(incomingList);

  const changes = [];
  const rollsToReset = [];
  const maxLen = Math.max(prevStudents.length, nextStudents.length);

  for (let i = 0; i < maxLen; i++) {
    const roll = i + 1;
    const prev = prevStudents[i];
    const curr = nextStudents[i];

    if (prev && curr) {
      const prevId = prev.id.trim().toUpperCase();
      const currId = curr.id.trim().toUpperCase();
      const prevName = prev.name.trim().toUpperCase();
      const currName = curr.name.trim().toUpperCase();

      const idChanged = prevId !== currId;
      const nameChanged = prevName !== currName;

      if (idChanged && nameChanged) {
        // Both student number/ID and name changed manually -> different student!
        // Erase previous student's data and start from 0.
        changes.push({
          type: 'replaced',
          roll,
          oldId: prev.id,
          oldName: prev.name,
          newId: curr.id,
          newName: curr.name,
          resetToZero: true
        });
        rollsToReset.push(roll);
        resetSimulatedStudentData(classKey, section, roll);
      } else if (nameChanged) {
        changes.push({
          type: 'renamed',
          roll,
          id: curr.id,
          oldName: prev.name,
          newName: curr.name,
          resetToZero: false
        });
      } else if (idChanged) {
        changes.push({
          type: 'idUpdated',
          roll,
          name: curr.name,
          oldId: prev.id,
          newId: curr.id,
          resetToZero: false
        });
      }
    } else if (!prev && curr) {
      // Newly added student manually -> start from 0!
      changes.push({
        type: 'added',
        roll,
        id: curr.id,
        name: curr.name,
        resetToZero: true
      });
      rollsToReset.push(roll);
      resetSimulatedStudentData(classKey, section, roll);
    } else if (prev && !curr) {
      // Student removed manually from sheet -> erase previous slot data
      changes.push({
        type: 'removed',
        roll,
        oldId: prev.id,
        oldName: prev.name,
        resetToZero: true
      });
      resetSimulatedStudentData(classKey, section, roll);
    }
  }

  store.rosters[key] = {
    students: nextStudents,
    lastSyncedAt: new Date().toISOString(),
    source
  };
  saveStore();

  return {
    students: nextStudents,
    changes,
    rollsToReset
  };
}

export function updateStudentInStore(classKey, section, { roll, name, id, resetData = false }) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  const students = getRoster(classKey, section);
  const idx = Number(roll) - 1;

  if (idx < 0 || idx >= students.length) {
    throw new Error(`Invalid roll number ${roll}. Must be between 1 and ${students.length}.`);
  }

  const prev = students[idx];
  const nextName = String(name ?? prev.name).trim();
  const nextId = String(id ?? prev.id).trim();

  if (!nextName) {
    throw new Error('Student name cannot be empty.');
  }
  if (!nextId) {
    throw new Error('Student number / ID cannot be empty.');
  }

  const idChanged = prev.id.trim().toUpperCase() !== nextId.toUpperCase();
  const nameChanged = prev.name.trim().toUpperCase() !== nextName.toUpperCase();
  const shouldReset = Boolean(resetData) || (idChanged && nameChanged);

  students[idx] = {
    roll: idx + 1,
    id: nextId,
    name: nextName
  };

  store.rosters[key] = {
    students,
    lastSyncedAt: new Date().toISOString(),
    source: store.rosters[key]?.source || 'local'
  };

  if (shouldReset) {
    resetSimulatedStudentData(classKey, section, idx + 1);
  } else {
    saveStore();
  }

  return {
    student: students[idx],
    students,
    previous: prev,
    dataReset: shouldReset
  };
}

export function addStudentInStore(classKey, section, { id, name }) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  const students = getRoster(classKey, section);

  const cleanName = String(name || '').trim();
  const cleanId = String(id || '').trim();

  if (!cleanName) {
    throw new Error('Student name is required.');
  }
  if (!cleanId) {
    throw new Error('Student number / ID is required.');
  }

  const newRoll = students.length + 1;
  const newStudent = {
    roll: newRoll,
    id: cleanId,
    name: cleanName
  };

  students.push(newStudent);
  store.rosters[key] = {
    students,
    lastSyncedAt: new Date().toISOString(),
    source: store.rosters[key]?.source || 'local'
  };

  // Start newly added student from 0 data
  resetSimulatedStudentData(classKey, section, newRoll);

  return {
    student: newStudent,
    students
  };
}

export function deleteStudentInStore(classKey, section, roll) {
  const store = loadStore();
  const key = makeSectionKey(classKey, section);
  const students = getRoster(classKey, section);
  const idx = Number(roll) - 1;

  if (idx < 0 || idx >= students.length) {
    throw new Error(`Invalid roll number ${roll}.`);
  }

  const [removed] = students.splice(idx, 1);
  const reindexed = students.map((s, i) => ({
    roll: i + 1,
    id: s.id,
    name: s.name
  }));

  store.rosters[key] = {
    students: reindexed,
    lastSyncedAt: new Date().toISOString(),
    source: store.rosters[key]?.source || 'local'
  };

  deleteSimulatedStudentData(classKey, section, idx + 1);

  return {
    removed,
    students: reindexed
  };
}
