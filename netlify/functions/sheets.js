import { verifySessionToken } from './passcodeStore.js';
import {
  getRoster,
  getAllRosterCounts,
  reconcileSheetRoster,
  updateStudentInStore,
  addStudentInStore,
  deleteStudentInStore,
  resetSimulatedStudentData,
  getSimulatedAttendanceStore,
  saveSimulatedAttendanceDay,
  getSimulatedAssignmentRecord,
  saveSimulatedAssignmentUpdates
} from './rosterStore.js';

function getScriptUrl(classKey, section, mode) {
  const cKey = String(classKey || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const sec = String(section || '').toUpperCase().trim();
  const m = String(mode || '').toLowerCase();

  const DEFAULT_CSIT_A1_ATT = "https://script.google.com/macros/s/AKfycbz3WvTIHJS8ugTDhMAFyqh9Ksnc3u-HRQX7qH6iG75Fk5B51K--xYJqvEKeLCSE3wVh/exec";
  const DEFAULT_CSIT_A2_ATT = "https://script.google.com/macros/s/AKfycbzv9Ei1yBHx_NAHxZB8YLhS293ylH5m4awlPDvuXEBjx4QHi7IZpHvKnWaPn_q-XKQCnw/exec";
  const DEFAULT_CSIT_A1_ASSIGN = "https://script.google.com/macros/s/AKfycbyK0GawIatsps0SM0lD7MfCY_PT3eJ8sf7WQQpvcGA8pJNo48V_sztdi0hQ5a7RXQIuBQ/exec";
  const DEFAULT_CSIT_A2_ASSIGN = "https://script.google.com/macros/s/AKfycbyq5MDgXJtxMjdRXJk4ZyO0DerZCyRtj3nyackl_2nBjYh-FqdlAYRvjDuQqzTgTPGI/exec";

  if (cKey.includes('csit')) {
    if (m === 'attendance') {
      if (sec === 'A2') {
        return process.env.API_CSIT_ATT_A2 || DEFAULT_CSIT_A2_ATT;
      }
      return process.env.API_CSIT_ATT_A1 || process.env.API_CSIT_ATT || DEFAULT_CSIT_A1_ATT;
    } else {
      if (sec === 'A2') {
        return process.env.API_CSIT_ASSIGN_A2 || DEFAULT_CSIT_A2_ASSIGN;
      }
      return process.env.API_CSIT_ASSIGN_A1 || process.env.API_CSIT_ASSIGN || DEFAULT_CSIT_ASSIGN_A1_ASSIGN;
    }
  }

  if (cKey.includes('bca')) {
    if (m === 'attendance') {
      return process.env.API_BCA_ATT || '';
    } else {
      return process.env.API_BCA_ASSIGN || '';
    }
  }

  if (cKey.includes('xi') || cKey.includes('11')) {
    if (m === 'attendance') {
      return process.env.API_XI_ATT || process.env[`API_XI_ATT_${sec}`] || '';
    } else {
      return process.env.API_XI_ASSIGN || process.env[`API_XI_ASSIGN_${sec}`] || '';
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
      if (v !== undefined && v !== null) {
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
      return { ok: false, raw: text };
    }
  } catch (err) {
    console.warn('Script GET failed:', err.message);
    return null;
  }
}

async function postJsonToScript(url, payload) {
  if (!isValidUrl(url)) return { skipped: true, ok: false };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow'
    });
    const text = await res.text();
    try {
      const parsed = JSON.parse(text);
      return { ok: Boolean(parsed.ok || parsed.success || parsed.status === 'success'), data: parsed };
    } catch {
      return { ok: res.ok, raw: text };
    }
  } catch (err) {
    console.warn('Script POST failed:', err.message);
    return { ok: false, error: err.message };
  }
}

function extractStudentsFromResponse(data) {
  if (!data || typeof data !== 'object') return null;
  const list = Array.isArray(data.students)
    ? data.students
    : Array.isArray(data.roster)
      ? data.roster
      : null;
  if (!list || list.length === 0) return null;
  // Ensure entries have at least a name or id
  const valid = list.filter(item => item && (item.name || item.id || item.symbol));
  return valid.length > 0 ? valid : null;
}

async function pushToBothSheets(classKey, section, payload) {
  const attUrl = getScriptUrl(classKey, section, 'attendance');
  const assignUrl = getScriptUrl(classKey, section, 'assignment');
  const uniqueUrls = new Map();
  if (isValidUrl(attUrl)) uniqueUrls.set('attendance', attUrl);
  if (isValidUrl(assignUrl)) uniqueUrls.set('assignment', assignUrl);

  const results = { attendance: false, assignment: false };
  const tasks = [];
  for (const [modeKey, url] of uniqueUrls.entries()) {
    tasks.push(
      postJsonToScript(url, { ...payload, section }).then(res => {
        results[modeKey] = Boolean(res.ok && res.data && (res.data.actionHandled !== false));
      })
    );
  }
  await Promise.all(tasks);
  return results;
}

async function syncChangesToSheets(classKey, section, changes, sourceMode) {
  const attUrl = getScriptUrl(classKey, section, 'attendance');
  const assignUrl = getScriptUrl(classKey, section, 'assignment');
  if (!changes || changes.length === 0) return;

  for (const ch of changes) {
    // 1. For replaced or newly added students, erase previous data so they start from 0
    if (ch.resetToZero && (ch.type === 'replaced' || ch.type === 'added')) {
      const resetPayload = {
        action: 'resetStudentData',
        section,
        roll: ch.roll,
        id: ch.newId || ch.id || '',
        name: ch.newName || ch.name || ''
      };
      await Promise.all([
        isValidUrl(attUrl) ? postJsonToScript(attUrl, resetPayload) : Promise.resolve(),
        isValidUrl(assignUrl) ? postJsonToScript(assignUrl, resetPayload) : Promise.resolve()
      ]);
    }

    // 2. Mirror student identity changes to the paired sheet so Attendance & Assignment sheets stay aligned
    const targetUrl = sourceMode === 'attendance' ? assignUrl : sourceMode === 'assignment' ? attUrl : null;
    if (targetUrl && isValidUrl(targetUrl)) {
      if (ch.type === 'renamed' || ch.type === 'idUpdated' || ch.type === 'replaced') {
        await postJsonToScript(targetUrl, {
          action: 'updateStudent',
          section,
          roll: ch.roll,
          id: ch.newId || ch.id || '',
          name: ch.newName || ch.name || '',
          resetData: Boolean(ch.resetToZero)
        });
      } else if (ch.type === 'added') {
        await postJsonToScript(targetUrl, {
          action: 'addStudent',
          section,
          roll: ch.roll,
          id: ch.id || '',
          name: ch.name || ''
        });
      } else if (ch.type === 'removed') {
        await postJsonToScript(targetUrl, {
          action: 'deleteStudent',
          section,
          roll: ch.roll
        });
      }
    }
  }
}

async function handleGetRoster(classKey, section, preferredMode) {
  const attUrl = getScriptUrl(classKey, section, 'attendance');
  const assignUrl = getScriptUrl(classKey, section, 'assignment');
  const hasRealSheet = isValidUrl(attUrl) || isValidUrl(assignUrl);

  // Order sheet lookups based on preferredMode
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
      section
    });
    const sheetStudents = extractStudentsFromResponse(sheetData);
    if (sheetStudents) {
      const reconciled = reconcileSheetRoster(classKey, section, sheetStudents, 'sheet');
      if (reconciled.changes.length > 0) {
        await syncChangesToSheets(classKey, section, reconciled.changes, cand.mode);
      }
      return {
        ok: true,
        source: 'sheet',
        sheetMode: cand.mode,
        sheetSyncSupported: true,
        needsScriptUpdate: false,
        students: reconciled.students,
        changes: reconciled.changes,
        counts: getAllRosterCounts()
      };
    }
  }

  // Fallback to persistent local roster store (when no sheet URL or sheet is still on v3 Apps Script)
  const localStudents = getRoster(classKey, section);
  return {
    ok: true,
    source: hasRealSheet ? 'local_v3_fallback' : 'local',
    sheetSyncSupported: false,
    needsScriptUpdate: hasRealSheet,
    students: localStudents,
    changes: [],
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
    // assignments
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

    // ===== ROSTER & SYNC ENDPOINTS =====
    if (event.httpMethod === 'GET' && action === 'getRosterCounts') {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ ok: true, counts: getAllRosterCounts() })
      };
    }

    if (event.httpMethod === 'GET' && action === 'getRoster') {
      const result = await handleGetRoster(classKey, section, mode);
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(result)
      };
    }

    if (event.httpMethod === 'POST' && action === 'updateStudent') {
      const result = updateStudentInStore(classKey, section, {
        roll: body.roll,
        name: body.name,
        id: body.id,
        resetData: Boolean(body.resetData)
      });

      const sheetSynced = await pushToBothSheets(classKey, section, {
        action: 'updateStudent',
        roll: result.student.roll,
        id: result.student.id,
        name: result.student.name,
        resetData: result.dataReset
      });

      if (result.dataReset) {
        await pushToBothSheets(classKey, section, {
          action: 'resetStudentData',
          roll: result.student.roll,
          id: result.student.id,
          name: result.student.name
        });
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: true,
          student: result.student,
          students: result.students,
          dataReset: result.dataReset,
          sheetSynced,
          counts: getAllRosterCounts()
        })
      };
    }

    if (event.httpMethod === 'POST' && action === 'addStudent') {
      const result = addStudentInStore(classKey, section, {
        id: body.id,
        name: body.name
      });

      const sheetSynced = await pushToBothSheets(classKey, section, {
        action: 'addStudent',
        roll: result.student.roll,
        id: result.student.id,
        name: result.student.name
      });

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: true,
          student: result.student,
          students: result.students,
          dataReset: true,
          sheetSynced,
          counts: getAllRosterCounts()
        })
      };
    }

    if (event.httpMethod === 'POST' && action === 'deleteStudent') {
      const result = deleteStudentInStore(classKey, section, body.roll);

      const sheetSynced = await pushToBothSheets(classKey, section, {
        action: 'deleteStudent',
        roll: Number(body.roll)
      });

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: true,
          removed: result.removed,
          students: result.students,
          sheetSynced,
          counts: getAllRosterCounts()
        })
      };
    }

    if (event.httpMethod === 'POST' && action === 'resetStudentData') {
      const roll = Number(body.roll);
      resetSimulatedStudentData(classKey, section, roll);
      const rosterList = getRoster(classKey, section);
      const student = rosterList[roll - 1] || { id: '', name: '' };

      const sheetSynced = await pushToBothSheets(classKey, section, {
        action: 'resetStudentData',
        roll,
        id: student.id,
        name: student.name
      });

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: true,
          roll,
          sheetSynced
        })
      };
    }

    if (event.httpMethod === 'POST' && action === 'syncBulkRoster') {
      if (!Array.isArray(body.students) || body.students.length === 0) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ ok: false, error: 'Provide at least one student row to sync.' })
        };
      }
      const reconciled = reconcileSheetRoster(classKey, section, body.students, 'sheet_import');
      if (reconciled.changes.length > 0) {
        await syncChangesToSheets(classKey, section, reconciled.changes, 'bulk');
        // Push full roster update for sheets that support it
        await pushToBothSheets(classKey, section, {
          action: 'syncRoster',
          students: reconciled.students,
          rollsToReset: reconciled.rollsToReset
        });
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: true,
          source: 'sheet_import',
          students: reconciled.students,
          changes: reconciled.changes,
          counts: getAllRosterCounts()
        })
      };
    }

    // ===== STANDARD ATTENDANCE & ASSIGNMENT PROXY =====
    const targetUrl = getScriptUrl(classKey, section, mode);

    // If no real Google Apps Script URL is configured yet for this class/section, use persistent simulated store
    const isRealUrl = isValidUrl(targetUrl);
    if (!isRealUrl) {
      const mockResult = handleMockFallback(classKey, section, mode, event.httpMethod, query, body);
      return {
        statusCode: mockResult.statusCode,
        headers,
        body: JSON.stringify(mockResult.body)
      };
    }

    // Forward to private Google Apps Script
    if (event.httpMethod === 'GET') {
      const urlObj = new URL(targetUrl);
      for (const [key, value] of Object.entries(query)) {
        if (!['classKey', 'mode'].includes(key)) {
          urlObj.searchParams.set(key, String(value));
        }
      }
      if (section && !urlObj.searchParams.has('section')) {
        urlObj.searchParams.set('section', section);
      }
      if (!urlObj.searchParams.has('t')) {
        urlObj.searchParams.set('t', String(Date.now()));
      }

      const response = await fetch(urlObj.toString(), {
        method: 'GET',
        redirect: 'follow'
      });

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
        const reconciled = reconcileSheetRoster(classKey, section, sheetStudents, 'sheet');
        if (reconciled.changes.length > 0) {
          await syncChangesToSheets(classKey, section, reconciled.changes, mode);
        }
        responseData.students = reconciled.students;
        responseData.rosterChanges = reconciled.changes;
      } else if (action === 'getStudent' && responseData && responseData.ok && (responseData.name || responseData.id)) {
        // If a v4 assignment script returned updated name/id for this single roll, reconcile it!
        const roll = Number(query.roll || responseData.roll);
        const currentList = getRoster(classKey, section);
        if (roll >= 1 && roll <= currentList.length) {
          const prev = currentList[roll - 1];
          const incomingName = String(responseData.name || prev.name).trim();
          const incomingId = String(responseData.id || prev.id).trim();
          const idChanged = prev.id.trim().toUpperCase() !== incomingId.toUpperCase();
          const nameChanged = prev.name.trim().toUpperCase() !== incomingName.toUpperCase();
          if (idChanged || nameChanged) {
            const shouldReset = idChanged && nameChanged;
            updateStudentInStore(classKey, section, {
              roll,
              id: incomingId,
              name: incomingName,
              resetData: shouldReset
            });
            if (shouldReset) {
              await pushToBothSheets(classKey, section, {
                action: 'resetStudentData',
                roll,
                id: incomingId,
                name: incomingName
              });
              responseData.marks = Array(8).fill('');
              responseData.notes = Array(8).fill('');
              responseData.dataReset = true;
            }
          }
        }
      }

      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify(responseData)
      };
    } else if (event.httpMethod === 'POST') {
      // Clean body to forward to Google Apps Script
      const payload = { ...body };
      delete payload.classKey;
      if (section) {
        payload.section = section;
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
