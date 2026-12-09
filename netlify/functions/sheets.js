import { getPasscode, verifySessionToken } from './passcodeStore.js';
import {
  getRoster,
  getAllRosterCounts,
  normalizeStudentList,
  replaceSectionFromSheet,
  updateSingleStudentIdentity,
  getSimulatedAttendanceStore,
  saveSimulatedAttendanceDay,
  getSimulatedAssignmentRecord,
  saveSimulatedAssignmentUpdates
} from './rosterStore.js';

function getScriptUrl(classKey, section, mode) {
  const cKey = String(classKey || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const sec = String(section || '').toUpperCase().trim();
  const m = String(mode || '').toLowerCase();

  if (cKey.includes('csit')) {
    if (m === 'attendance') {
      if (sec === 'A2') {
        return process.env.API_CSIT_ATT_A2 || process.env.API_CSIT_ATT || '';
      }
      return process.env.API_CSIT_ATT_A1 || process.env.API_CSIT_ATT || '';
    } else {
      if (sec === 'A2') {
        return process.env.API_CSIT_ASSIGN_A2 || process.env.API_CSIT_ASSIGN || '';
      }
      return process.env.API_CSIT_ASSIGN_A1 || process.env.API_CSIT_ASSIGN || '';
    }
  }

  if (cKey.includes('bca')) {
    if (m === 'attendance') {
      return process.env.API_BCA_ATT || '';
    } else {
      return process.env.API_BCA_ASSIGN || '';
    }
  }

  if (cKey.includes('bbs')) {
    if (m === 'attendance') {
      return process.env.API_BBS_ATT || process.env.API_BBS || '';
    } else {
      return process.env.API_BBS_ASSIGN || '';
    }
  }

  return '';
}

function isValidUrl(url) {
  return Boolean(url && (url.startsWith('https://') || url.startsWith('http://')));
}

async function fetchJsonFromScript(url, params = {}) {
  if (!isValidUrl(url)) return null;
  try {
    const urlObj = new URL(url);
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') {
        urlObj.searchParams.set(k, String(v));
      }
    }
    if (!urlObj.searchParams.has('t')) {
      urlObj.searchParams.set('t', String(Date.now()));
    }
    const res = await fetch(urlObj.toString(), { method: 'GET', redirect: 'follow' });
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      return { ok: false, raw: text, httpStatus: res.status };
    }
  } catch (err) {
    console.warn('Script GET failed:', err.message);
    return null;
  }
}

function extractStudentsFromResponse(data) {
  if (!data) return null;
  const candidate = Array.isArray(data)
    ? data
    : Array.isArray(data.students)
      ? data.students
      : Array.isArray(data.roster)
        ? data.roster
        : Array.isArray(data.rows)
          ? data.rows
          : Array.isArray(data.data)
            ? data.data
            : null;
  if (!candidate || candidate.length === 0) return null;

  const valid = candidate.filter(item => {
    if (Array.isArray(item)) return item.length >= 2 && (item[0] || item[1] || item[2]);
    if (item && typeof item === 'object') {
      return Boolean(
        item.name || item.studentName || item.fullName ||
        item.id || item.symbol || item.studentId || item.regNo
      );
    }
    return false;
  });

  if (valid.length === 0) return null;
  return normalizeStudentList(valid);
}

function rostersEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (
      String(a[i].id || '').trim().toUpperCase() !== String(b[i].id || '').trim().toUpperCase() ||
      String(a[i].name || '').trim().toUpperCase() !== String(b[i].name || '').trim().toUpperCase()
    ) {
      return false;
    }
  }
  return true;
}

function isHtmlResponse(data) {
  return Boolean(data && typeof data.raw === 'string' && /^\s*</.test(data.raw));
}

async function probeStudentsFromAssignmentScript(assignUrl, section) {
  if (!isValidUrl(assignUrl)) return null;
  const first = await fetchJsonFromScript(assignUrl, {
    action: 'getStudent',
    roll: 1,
    section
  });
  if (!first || !first.ok) return null;
  const firstName = String(first.name ?? first.studentName ?? first.fullName ?? '').trim();
  const firstId = String(first.id ?? first.symbol ?? first.studentId ?? '').trim();
  if (!firstName && !firstId) return null;

  const students = [{
    roll: 1,
    id: firstId || 'ROLL-001',
    name: firstName || 'Student 1'
  }];
  const assignments = {
    1: {
      marks: Array.isArray(first.marks) ? first.marks : Array(8).fill(''),
      notes: Array.isArray(first.notes) ? first.notes : Array(8).fill('')
    }
  };

  const MAX_ROLL = 80;
  const BATCH_SIZE = 10;
  for (let start = 2; start <= MAX_ROLL; start += BATCH_SIZE) {
    const rolls = [];
    for (let r = start; r < start + BATCH_SIZE && r <= MAX_ROLL; r++) {
      rolls.push(r);
    }
    const results = await Promise.all(
      rolls.map(roll =>
        fetchJsonFromScript(assignUrl, { action: 'getStudent', roll, section }).then(d => ({ roll, d }))
      )
    );
    let hitEnd = false;
    for (const { roll, d } of results) {
      const name = String(d?.name ?? d?.studentName ?? d?.fullName ?? '').trim();
      const id = String(d?.id ?? d?.symbol ?? d?.studentId ?? '').trim();
      if (!d || !d.ok || (!name && !id)) {
        hitEnd = true;
        break;
      }
      students.push({
        roll,
        id: id || `ROLL-${String(roll).padStart(3, '0')}`,
        name: name || `Student ${roll}`
      });
      assignments[roll] = {
        marks: Array.isArray(d.marks) ? d.marks : Array(8).fill(''),
        notes: Array.isArray(d.notes) ? d.notes : Array(8).fill('')
      };
    }
    if (hitEnd) break;
  }

  return { students, assignments };
}

async function handleSyncAsSheet(classKey, section) {
  const attUrl = getScriptUrl(classKey, section, 'attendance');
  const assignUrl = getScriptUrl(classKey, section, 'assignment');
  const hasAtt = isValidUrl(attUrl);
  const hasAssign = isValidUrl(assignUrl);

  if (!hasAtt && !hasAssign) {
    const cKey = String(classKey || '').toLowerCase();
    const hint = cKey.includes('bbs')
      ? 'Set API_BBS_ATT in Netlify Environment variables and trigger a new deploy.'
      : cKey.includes('bca')
        ? 'Set API_BCA_ATT / API_BCA_ASSIGN in Netlify Environment variables and trigger a new deploy.'
        : 'Set API_CSIT_ATT / API_CSIT_ASSIGN in Netlify Environment variables and trigger a new deploy.';
    return {
      statusCode: 400,
      body: {
        ok: false,
        error: `No Google Sheet API URL is configured in environment variables for this class. ${hint}`
      }
    };
  }

  // Fetch from Attendance Sheet & Assignment Sheet in 1 fast parallel round-trip
  const [attRosterRes, assignRosterRes] = await Promise.all([
    hasAtt ? fetchJsonFromScript(attUrl, { action: 'getRoster', mode: 'attendance', section }) : Promise.resolve(null),
    hasAssign ? fetchJsonFromScript(assignUrl, { action: 'getRoster', mode: 'assignment', section, includeMarks: '1' }) : Promise.resolve(null)
  ]);

  let attData = attRosterRes;
  if (hasAtt && (!attData || (!extractStudentsFromResponse(attData) && attData.lastDay === undefined))) {
    const fallbackAtt = await fetchJsonFromScript(attUrl, { mode: 'attendance', section });
    if (fallbackAtt) attData = fallbackAtt;
  }

  let assignData = assignRosterRes;
  if (hasAssign && (!assignData || !extractStudentsFromResponse(assignData))) {
    const fallbackAssign = await fetchJsonFromScript(assignUrl, { mode: 'assignment', section, includeMarks: '1' });
    if (fallbackAssign) assignData = fallbackAssign;
  }

  const attStudents = extractStudentsFromResponse(attData);
  const assignStudents = extractStudentsFromResponse(assignData);
  const lastDay = (attData && attData.lastDay !== undefined) ? Number(attData.lastDay) : null;

  const prevStudents = getRoster(classKey, section);
  let finalStudents = null;
  let attTabMismatch = false;
  if (attStudents && assignStudents) {
    const isCsitA2 = String(classKey).toLowerCase().includes('csit') && String(section).toUpperCase() === 'A2';
    let isAttReturningA1 = false;
    if (isCsitA2 && !rostersEqual(attStudents, assignStudents)) {
      const a1AttUrl = getScriptUrl(classKey, 'A1', 'attendance');
      if (a1AttUrl && a1AttUrl === attUrl) {
        const a1Data = await fetchJsonFromScript(a1AttUrl, { action: 'getRoster', mode: 'attendance', section: 'A1' });
        const a1AttStudents = extractStudentsFromResponse(a1Data);
        if (a1AttStudents && rostersEqual(attStudents, a1AttStudents)) {
          isAttReturningA1 = true;
          attTabMismatch = true;
        }
      }
      if (!isAttReturningA1) {
        const a1Students = getRoster(classKey, 'A1');
        if (rostersEqual(attStudents, a1Students) && !rostersEqual(assignStudents, a1Students)) {
          isAttReturningA1 = true;
          attTabMismatch = true;
        }
      }
    }

    if (isAttReturningA1) {
      finalStudents = assignStudents;
    } else if (rostersEqual(attStudents, prevStudents) && !rostersEqual(assignStudents, prevStudents)) {
      finalStudents = assignStudents;
    } else {
      finalStudents = attStudents;
    }
  } else {
    finalStudents = attStudents || assignStudents;
  }

  let assignments = (assignData && assignData.assignments && typeof assignData.assignments === 'object')
    ? assignData.assignments
    : {};

  if (!finalStudents && hasAssign) {
    const probed = await probeStudentsFromAssignmentScript(assignUrl, section);
    if (probed && probed.students.length > 0) {
      finalStudents = probed.students;
      assignments = probed.assignments;
    }
  }

  if (!finalStudents || finalStudents.length === 0) {
    if (isHtmlResponse(attData) || isHtmlResponse(assignData)) {
      return {
        statusCode: 502,
        body: {
          ok: false,
          needsScriptPermission: true,
          error: 'Google Apps Script returned a login/HTML page instead of JSON. Ensure your Web App is deployed with access set to "Anyone" and the URL ends in /exec.'
        }
      };
    }
    return {
      statusCode: 422,
      body: {
        ok: false,
        needsScriptUpdate: true,
        error: 'Connected to Google Sheet, but its Apps Script is still using the old version that does not return student names. Update the script in this Google Sheet and deploy a New version.'
      }
    };
  }

  const cleanStudents = replaceSectionFromSheet(classKey, section, {
    students: finalStudents,
    lastDay,
    assignments
  });

  return {
    statusCode: 200,
    body: {
      ok: true,
      source: 'sheet',
      students: cleanStudents,
      lastDay: attTabMismatch ? undefined : (lastDay ?? 0),
      assignments,
      attTabMismatch,
      warning: attTabMismatch
        ? 'Section A2 students synced from Assignments_A2, but your CSIT Google Sheet Apps Script is still returning Attendence_A1 for Section A2 attendance. Update the script in your CSIT Google Sheet (Extensions → Apps Script) and Deploy → Manage deployments → Edit → New version.'
        : undefined,
      counts: getAllRosterCounts(),
      syncedAt: new Date().toISOString()
    }
  };
}

async function handleGetRoster(classKey, section, preferredMode) {
  const attUrl = getScriptUrl(classKey, section, 'attendance');
  const assignUrl = getScriptUrl(classKey, section, 'assignment');
  const hasRealSheet = isValidUrl(attUrl) || isValidUrl(assignUrl);
  const isCsitA2 = String(classKey).toLowerCase().includes('csit') && String(section).toUpperCase() === 'A2';

  const candidates = preferredMode === 'assignment'
    ? [
        { mode: 'assignment', url: assignUrl },
        { mode: 'attendance', url: attUrl }
      ]
    : [
        { mode: 'attendance', url: attUrl },
        { mode: 'assignment', url: assignUrl }
      ];

  for (const cand of candidates) {
    if (!isValidUrl(cand.url)) continue;
    const sheetData = await fetchJsonFromScript(cand.url, {
      action: 'getRoster',
      mode: cand.mode,
      section
    });
    const sheetStudents = extractStudentsFromResponse(sheetData);
    if (sheetStudents) {
      if (isCsitA2 && cand.mode === 'attendance') {
        const a1AttUrl = getScriptUrl(classKey, 'A1', 'attendance');
        if (a1AttUrl && a1AttUrl === cand.url) {
          const a1Data = await fetchJsonFromScript(a1AttUrl, { action: 'getRoster', mode: 'attendance', section: 'A1' });
          const a1Students = extractStudentsFromResponse(a1Data);
          if (a1Students && rostersEqual(sheetStudents, a1Students)) {
            continue;
          }
        }
      }
      const cleanStudents = replaceSectionFromSheet(classKey, section, {
        students: sheetStudents,
        lastDay: sheetData?.lastDay !== undefined ? Number(sheetData.lastDay) : null
      });
      return {
        ok: true,
        source: 'sheet',
        sheetSyncSupported: true,
        students: cleanStudents,
        counts: getAllRosterCounts()
      };
    }
  }

  return {
    ok: true,
    source: hasRealSheet ? 'local_fallback' : 'local',
    sheetSyncSupported: false,
    students: getRoster(classKey, section),
    counts: getAllRosterCounts()
  };
}

function handleMockFallback(classKey, section, mode, method, query, body) {
  if (mode === 'attendance') {
    const store = getSimulatedAttendanceStore(classKey, section);

    if (method === 'GET') {
      return {
        statusCode: 200,
        body: {
          ok: true,
          lastDay: store.lastDay,
          students: getRoster(classKey, section),
          isSimulated: true
        }
      };
    } else if (method === 'POST') {
      const savedDay = saveSimulatedAttendanceDay(
        classKey,
        section,
        body.targetDay,
        body.attendance || [],
        body.comment || ''
      );
      return {
        statusCode: 200,
        body: { ok: true, success: true, savedDay, isSimulated: true }
      };
    }
  } else {
    if (method === 'GET') {
      const roll = Number(query.roll || 1);
      const studentData = getSimulatedAssignmentRecord(classKey, section, roll);
      const rosterList = getRoster(classKey, section);
      const student = rosterList[roll - 1] || null;
      return {
        statusCode: 200,
        body: {
          ok: true,
          roll,
          id: student?.id || '',
          name: student?.name || '',
          marks: studentData.marks,
          notes: studentData.notes,
          isSimulated: true
        }
      };
    } else if (method === 'POST') {
      const roll = Number(body.roll || 1);
      saveSimulatedAssignmentUpdates(classKey, section, roll, body.updates);
      return {
        statusCode: 200,
        body: { ok: true, success: true, isSimulated: true }
      };
    }
  }

  return { statusCode: 200, body: { ok: true, isSimulated: true } };
}

export const handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  // 1. Authenticate Request
  const authHeader = event.headers.authorization || event.headers.Authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ ok: false, error: 'Unauthorized: Missing or invalid token' })
    };
  }

  const token = authHeader.replace(/^Bearer\s+/, '').trim();
  const session = verifySessionToken(token);
  if (!session) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ ok: false, error: 'Unauthorized: Session expired or invalid' })
    };
  }

  try {
    const query = event.queryStringParameters || {};
    let body = {};
    if (event.body) {
      body = typeof event.body === 'string' ? JSON.parse(event.body) : event.body;
    }

    const classKey = query.classKey || body.classKey || 'csit';
    const section = query.section || body.section || 'A1';
    const mode = query.mode || body.mode || 'attendance';
    const action = query.action || body.action || '';

    // ===== ROSTER COUNTS =====
    if (event.httpMethod === 'GET' && action === 'getRosterCounts') {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: true,
          counts: getAllRosterCounts(),
          capabilities: {
            bbsAssignments: isValidUrl(process.env.API_BBS_ASSIGN)
          }
        })
      };
    }

    // ===== GET ROSTER =====
    if (event.httpMethod === 'GET' && action === 'getRoster') {
      const result = await handleGetRoster(classKey, section, mode);
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(result)
      };
    }

    // ===== ONE-CLICK PASSCODE-PROTECTED "SYNC AS SHEET" =====
    if (event.httpMethod === 'POST' && action === 'syncAsSheet') {
      const inputPasscode = String(body.passcode || '').trim();
      const currentPasscode = String(getPasscode()).trim();
      if (!inputPasscode || inputPasscode !== currentPasscode) {
        return {
          statusCode: 403,
          headers,
          body: JSON.stringify({
            ok: false,
            error: 'Incorrect passcode. Try again.'
          })
        };
      }

      const syncResult = await handleSyncAsSheet(classKey, section);
      return {
        statusCode: syncResult.statusCode,
        headers,
        body: JSON.stringify(syncResult.body)
      };
    }

    // ===== STANDARD ATTENDANCE & ASSIGNMENT PROXY =====
    const targetUrl = getScriptUrl(classKey, section, mode);

    if (!isValidUrl(targetUrl)) {
      const mockResult = handleMockFallback(classKey, section, mode, event.httpMethod, query, body);
      return {
        statusCode: mockResult.statusCode,
        headers,
        body: JSON.stringify(mockResult.body)
      };
    }

    if (event.httpMethod === 'GET') {
      const urlObj = new URL(targetUrl);
      for (const [key, value] of Object.entries(query)) {
        if (key !== 'classKey') {
          urlObj.searchParams.set(key, String(value));
        }
      }
      if (mode && !urlObj.searchParams.has('mode')) {
        urlObj.searchParams.set('mode', mode);
      }
      if (section && !urlObj.searchParams.has('section')) {
        urlObj.searchParams.set('section', section);
      }
      if (!urlObj.searchParams.has('t')) {
        urlObj.searchParams.set('t', String(Date.now()));
      }

      const isCsitA2Attendance = String(classKey).toLowerCase().includes('csit') &&
        String(section).toUpperCase() === 'A2' &&
        String(mode).toLowerCase() === 'attendance';
      const a1AttUrl = isCsitA2Attendance ? getScriptUrl(classKey, 'A1', 'attendance') : '';

      const [response, a1CheckData] = await Promise.all([
        fetch(urlObj.toString(), { method: 'GET', redirect: 'follow' }),
        (isCsitA2Attendance && a1AttUrl && a1AttUrl === targetUrl)
          ? fetchJsonFromScript(a1AttUrl, { action: 'getRoster', mode: 'attendance', section: 'A1' })
          : Promise.resolve(null)
      ]);

      const responseText = await response.text();
      let responseData;
      try {
        responseData = JSON.parse(responseText);
      } catch {
        responseData = { ok: true, raw: responseText };
      }

      // Auto-sync roster if the sheet response includes live students list
      const sheetStudents = extractStudentsFromResponse(responseData);
      if (sheetStudents) {
        const a1LiveStudents = extractStudentsFromResponse(a1CheckData);
        const a1StoredStudents = isCsitA2Attendance ? getRoster(classKey, 'A1') : null;
        const curA2Students = isCsitA2Attendance ? getRoster(classKey, 'A2') : null;
        const hitA1Fallback = isCsitA2Attendance && (
          (a1LiveStudents && rostersEqual(sheetStudents, a1LiveStudents)) ||
          (a1StoredStudents && rostersEqual(sheetStudents, a1StoredStudents) && curA2Students && !rostersEqual(curA2Students, a1StoredStudents))
        );

        if (hitA1Fallback) {
          const assignUrl = getScriptUrl(classKey, 'A2', 'assignment');
          let a2AssignStudents = null;
          if (isValidUrl(assignUrl)) {
            const a2AssignData = await fetchJsonFromScript(assignUrl, { action: 'getRoster', mode: 'assignment', section: 'A2' });
            a2AssignStudents = extractStudentsFromResponse(a2AssignData);
          }
          if (a2AssignStudents && (!a1LiveStudents || !rostersEqual(a2AssignStudents, a1LiveStudents))) {
            responseData.students = replaceSectionFromSheet(classKey, section, { students: a2AssignStudents });
          } else {
            responseData.students = curA2Students;
          }
          delete responseData.lastDay;
          responseData.sheetTabMismatch = true;
          responseData.warning = 'Your CSIT Google Sheet Apps Script is returning Attendence_A1 for Section A2. Update the script in your CSIT Google Sheet (Extensions → Apps Script) and Deploy → Manage deployments → Edit → New version.';
        } else {
          const cleanStudents = replaceSectionFromSheet(classKey, section, {
            students: sheetStudents,
            lastDay: responseData?.lastDay !== undefined ? Number(responseData.lastDay) : null
          });
          responseData.students = cleanStudents;
        }
      } else if (action === 'getStudent' && responseData && responseData.ok && (responseData.name || responseData.id)) {
        const roll = Number(query.roll || responseData.roll);
        if (roll >= 1) {
          updateSingleStudentIdentity(classKey, section, roll, responseData.id, responseData.name);
        }
      }

      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify(responseData)
      };
    } else if (event.httpMethod === 'POST') {
      const payload = { ...body };
      delete payload.classKey;
      if (section) {
        payload.section = section;
      }

      // Guard CSIT A2 attendance uploads: block writing if sheet script falls back to Attendence_A1
      const isCsitA2AttPost = String(classKey).toLowerCase().includes('csit') &&
        String(section).toUpperCase() === 'A2' &&
        String(mode).toLowerCase() === 'attendance';
      if (isCsitA2AttPost) {
        const a1AttUrl = getScriptUrl(classKey, 'A1', 'attendance');
        if (a1AttUrl && a1AttUrl === targetUrl) {
          const [a1Res, a2Res] = await Promise.all([
            fetchJsonFromScript(targetUrl, { action: 'getRoster', mode: 'attendance', section: 'A1' }),
            fetchJsonFromScript(targetUrl, { action: 'getRoster', mode: 'attendance', section: 'A2' })
          ]);
          const a1List = extractStudentsFromResponse(a1Res);
          const a2List = extractStudentsFromResponse(a2Res);
          if (a1List && a2List && rostersEqual(a1List, a2List)) {
            return {
              statusCode: 422,
              headers,
              body: JSON.stringify({
                ok: false,
                needsScriptUpdate: true,
                error: 'Upload blocked to protect Attendence_A1! Your CSIT Google Sheet Apps Script is returning Attendence_A1 when Section A2 is requested. Paste the Combined (1 Sheet) script into your CSIT Google Sheet and Deploy → Manage deployments → Edit → New version.'
              })
            };
          }
        }
      }

      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload),
        redirect: 'follow'
      });

      const responseText = await response.text();
      let responseData;
      try {
        responseData = JSON.parse(responseText);
      } catch {
        responseData = { ok: true, raw: responseText };
      }

      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify(responseData)
      };
    } else {
      return {
        statusCode: 405,
        headers,
        body: JSON.stringify({ ok: false, error: 'Method Not Allowed' })
      };
    }
  } catch (err) {
    console.error('Sheets proxy error:', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'Proxy Error: ' + err.message
      })
    };
  }
};
