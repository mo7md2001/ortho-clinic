/* عيادة الجزار — التخزين
   localStorage هو مصدر البيانات الوحيد بعد أول تشغيل.
   العينة بتتحول مرة واحدة، ولو مسحتها مابترجعش لوحدها. */

const Store = (function () {
  const KEY = 'jazzar-clinic.v2';
  let db = null;
  let memoryOnly = false;

  const pad = n => String(n).padStart(2, '0');
  const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };

  function blank() {
    return {
      version: 2, seededAt: null, clearedAt: null,
      patients: [], cases: [], visits: [], appointments: [],
      seq: { patient: 0, case: 0, visit: 0, appt: 0 }
    };
  }

  function normalize(o) {
    const d = blank();
    if (o && typeof o === 'object') {
      ['patients', 'cases', 'visits', 'appointments'].forEach(k => { if (Array.isArray(o[k])) d[k] = o[k]; });
      if (o.seq && typeof o.seq === 'object') d.seq = Object.assign(d.seq, o.seq);
      d.seededAt = o.seededAt || null;
      d.clearedAt = o.clearedAt || null;
    }
    const bump = (arr, key) => arr.forEach(x => {
      const n = Number(x && x.id);
      if (n > (Number(d.seq[key]) || 0)) d.seq[key] = n;
    });
    bump(d.patients, 'patient'); bump(d.cases, 'case'); bump(d.visits, 'visit'); bump(d.appointments, 'appt');
    return d;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); memoryOnly = false; }
    catch (e) { memoryOnly = true; }
  }

  function seed() {
    const s = buildSeed();
    db = normalize({
      patients: s.patients, cases: s.cases, visits: s.visits, appointments: s.appointments,
      seededAt: new Date().toISOString()
    });
    save();
    return db;
  }

  function init() {
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { memoryOnly = true; }
    if (raw) {
      try { db = normalize(JSON.parse(raw)); }
      catch (e) { db = null; }
    }
    if (!db) seed();
    return db;
  }

  const nextId = kind => { db.seq[kind] = (Number(db.seq[kind]) || 0) + 1; return db.seq[kind]; };

  function addPatient(input) {
    const p = {
      id: nextId('patient'),
      name: String(input.name || '').trim(),
      phone: String(input.phone || '').trim(),
      age: input.age === '' || input.age == null ? null : Number(input.age),
      sex: String(input.sex || '').trim(),
      job: String(input.job || '').trim(),
      notes: String(input.notes || '').trim(),
      since: input.since || todayISO(),
      addedAt: new Date().toISOString()
    };
    db.patients.push(p);
    let kase = null;
    if (input.type) {
      kase = {
        id: nextId('case'), patientId: p.id, type: input.type,
        severity: Number(input.severity) || 1, opened: todayISO(), status: 'active',
        next: input.next || null,
        dx: String(input.dx || '').trim(), plan: String(input.plan || '').trim()
      };
      db.cases.push(kase);
    }
    save();
    return { patient: p, kase };
  }

  function updatePatient(id, patch) {
    const p = db.patients.find(x => x.id === id);
    if (!p) return null;
    ['name', 'phone', 'sex', 'job', 'notes'].forEach(f => { if (patch[f] != null) p[f] = String(patch[f]).trim(); });
    if (patch.age !== undefined) p.age = patch.age === '' || patch.age == null ? null : Number(patch.age);
    if (patch.since) p.since = patch.since;

    let k = patch.caseId ? db.cases.find(c => c.id === Number(patch.caseId)) : null;
    if (k) {
      if (patch.type) k.type = patch.type;
      if (patch.severity) k.severity = Number(patch.severity);
      if (patch.dx !== undefined) k.dx = String(patch.dx).trim();
      if (patch.plan !== undefined) k.plan = String(patch.plan).trim();
      if (patch.next !== undefined) k.next = patch.next || null;
    } else if (patch.type) {
      k = {
        id: nextId('case'), patientId: id, type: patch.type,
        severity: Number(patch.severity) || 1, opened: todayISO(), status: 'active',
        next: patch.next || null,
        dx: String(patch.dx || '').trim(), plan: String(patch.plan || '').trim()
      };
      db.cases.push(k);
    }
    save();
    return p;
  }

  function deletePatient(id) {
    db.patients = db.patients.filter(p => p.id !== id);
    db.cases = db.cases.filter(c => c.patientId !== id);
    db.visits = db.visits.filter(v => v.patientId !== id);
    db.appointments = db.appointments.filter(a => a.patientId !== id);
    save();
  }

  function addVisit(patientId, input) {
    const v = {
      id: nextId('visit'), patientId,
      caseId: input.caseId ? Number(input.caseId) : null,
      date: input.date || todayISO(),
      fee: Number(input.fee) || 0,
      paid: !!input.paid,
      kind: input.kind || 'followup'
    };
    db.visits.push(v);
    // leaving the follow-up field empty keeps the case's existing follow-up date
    if (v.caseId && input.next) {
      const k = db.cases.find(c => c.id === v.caseId);
      if (k) k.next = input.next;
    }
    save();
    return v;
  }

  function addAppointment(patientId, input) {
    const a = {
      id: nextId('appt'), patientId,
      caseId: input.caseId ? Number(input.caseId) : null,
      date: input.date || todayISO(),
      time: input.time || '',
      kind: String(input.kind || 'متابعة').trim(),
      status: 'confirmed'
    };
    db.appointments.push(a);
    save();
    return a;
  }

  function clearAll() {
    db = normalize({ clearedAt: new Date().toISOString() });
    save();
  }

  return {
    init,
    data: () => db,
    memoryOnly: () => memoryOnly,
    isEmpty: () => !db.patients.length,
    addPatient, updatePatient, deletePatient, addVisit, addAppointment,
    clearAll,
    restoreSeed: seed
  };
})();
