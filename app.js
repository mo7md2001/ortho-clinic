// @ts-check
/* عيادة الجزار — واجهة التطبيق
   كل النصوص من dict.js، وكل الأرقام من التخزين. أي إضافة أو تعديل بيكتب في التخزين على طول. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const pad = n => String(n).padStart(2, '0');
  const isoOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const todayISO = () => isoOf(new Date());
  const parseISO = s => {
    const a = String(s || '').split('-');
    if (a.length !== 3 || !a[0]) return null;
    const d = new Date(Number(a[0]), Number(a[1]) - 1, Number(a[2]));
    return isNaN(d.getTime()) ? null : d;
  };
  /** @returns {number|null} */
  const dayDiff = s => {
    const d = parseISO(s), t0 = parseISO(todayISO());
    if (!d || !t0) return null;
    return Math.round((d.getTime() - t0.getTime()) / 86400000);
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => Number(n || 0).toLocaleString('en-US') + ' ' + t('currency');
  const initials = n => String(n || '').trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('');
  /** @param {number} i */
  const monthName = i => t(/** @type {StrKey} */ ('month_' + (i + 1)));
  const arDate = s => { const d = parseISO(s); return d ? d.getDate() + ' ' + monthName(d.getMonth()) : '—'; };
  const hay = v => typeof v === 'object' && v ? [v.ar || '', v.en || ''].join(' ') : String(v || '');
  /* كتابة آمنة: الصفحة الواحدة مش فيها كل العناصر، فبنعدّي اللي مش موجود */
  const setText = (sel, val) => { const el = $(sel); if (el) el.textContent = String(val); };
  const setHtml = (sel, val) => { const el = $(sel); if (el) el.innerHTML = String(val); };

  const typeOf = k => CASE_TYPES[k] || { key: 'type_knee', color: '#6E7480' };
  const typeName = k => t(typeOf(k).key);
  const sevName = n => t(SEVERITY_KEYS[n] || 'sev_1');
  const kindName = k => t(VISIT_KIND_KEYS[k] || 'kind_followup');
  const statusName = s => t(STATUS_KEYS[s] || 'status_active');

  /** @type {any} */
  let DB = null;
  const state = { q: '', type: '' };
  /** @type {number} */
  let currentPatientId = 0;

  /* البحث والفلتر موجودين في صفحة المرضى بس — بننضفهم لو موجودين */
  function resetFilters() {
    state.q = ''; state.type = '';
    const inp = /** @type {HTMLInputElement|null} */ ($('#ptSearch'));
    if (inp) inp.value = '';
  }

  const patientById = id => DB.patients.find((/** @type {any} */ p) => p.id === id) || null;
  const casesOf = id => DB.cases.filter((/** @type {any} */ c) => c.patientId === id);
  const openCasesOf = id => casesOf(id).filter((/** @type {any} */ c) => c.status !== 'closed');
  const openCases = () => DB.cases.filter((/** @type {any} */ c) => c.status !== 'closed');

  /* ---------- numbers ---------- */

  function monthEarnings() {
    const now = new Date();
    const y = now.getFullYear(), mo = now.getMonth();
    const prev = new Date(y, mo - 1, 1);
    const inMonth = (s, yy, mm) => { const d = parseISO(s); return !!d && d.getFullYear() === yy && d.getMonth() === mm; };
    let cur = 0, curN = 0, last = 0, lastN = 0;
    DB.visits.forEach((/** @type {any} */ v) => {
      if (!v.paid) return;
      if (inMonth(v.date, y, mo)) { cur += Number(v.fee) || 0; curN++; }
      else if (inMonth(v.date, prev.getFullYear(), prev.getMonth())) { last += Number(v.fee) || 0; lastN++; }
    });
    return { cur, curN, last, lastN };
  }

  function renderStats() {
    if (!$('#statToday')) return;
    const today = todayISO();
    const appts = DB.appointments.filter((/** @type {any} */ a) => a.date === today).length;
    const open = openCases().length;
    const overdue = openCases().filter((/** @type {any} */ c) => c.next && dayDiff(c.next) < 0).length;
    const m = monthEarnings();
    $('#statToday').textContent = String(appts);
    $('#statActive').textContent = String(open);
    $('#statDue').textContent = String(overdue);
    setText('#statTodayCtx', t('count_appts', { n: appts }));
    setText('#statActiveCtx', t('count_open_cases', { n: open }));
    setText('#statDueCtx', t('count_cases', { n: overdue }));
    $('#statMoney').textContent = m.cur.toLocaleString('en-US');
    $('#statMoneyUnit').textContent = t('stat_money_ctx', { month: monthName(new Date().getMonth()), n: m.curN });
  }

  function renderToday() {
    if (!$('#todayList')) return;
    const today = todayISO();
    const list = DB.appointments.filter((/** @type {any} */ a) => a.date === today)
      .sort((/** @type {any} */ a, /** @type {any} */ b) => String(a.time || '').localeCompare(String(b.time || '')));
    setText('#todayCount', t('count_appts', { n: list.length }));
    $('#todayList').innerHTML = list.length ? list.map((/** @type {any} */ a) => {
      const p = patientById(a.patientId);
      return `<div class="srow">
        <span class="t">${esc(a.time || '—')}</span>
        <span class="n"><b>${esc(p ? pick(p.name) : '—')}</b><span>${esc(pick(a.kind))}</span></span>
        ${p ? `<span class="rowacts"><button class="chip mini" data-visit="${p.id}">${t('visit_btn')}</button><button class="chip mini" data-open="${p.id}">${t('file_btn')}</button></span>` : ''}
      </div>`;
    }).join('') : `<div class="empty">${t('empty_today')}</div>`;
  }

  function renderOverdue() {
    if (!$('#overdueList')) return;
    const rows = openCases()
      .filter((/** @type {any} */ c) => c.next && dayDiff(c.next) < 0)
      .map((/** @type {any} */ c) => ({ c, d: dayDiff(c.next) || 0, p: patientById(c.patientId) }))
      .filter((/** @type {any} */ x) => x.p)
      .sort((/** @type {any} */ a, /** @type {any} */ b) => a.d - b.d);
    setText('#dueCount', t('count_cases', { n: rows.length }));
    $('#overdueList').innerHTML = rows.length ? rows.map((/** @type {any} */ { c, d, p }) => `<div class="srow">
        <span class="n"><b>${esc(pick(p.name))}</b><span>${esc(typeName(c.type))} · ${esc(t('due_late', { n: Math.abs(d) }))} (${arDate(c.next)})</span></span>
        <span class="rowacts"><button class="chip mini clay" data-chase="${p.id}">${t('chase_btn')}</button><button class="chip mini" data-visit="${p.id}">${t('visit_btn')}</button><button class="chip mini" data-open="${p.id}">${t('file_btn')}</button></span>
      </div>`).join('') : `<div class="empty">${t('empty_overdue')}</div>`;
  }

  function renderBars() {
    if (!$('#typeBars')) return;
    const open = openCases();
    const counts = Object.keys(CASE_TYPES).map(k => ({ k, n: open.filter((/** @type {any} */ c) => c.type === k).length }));
    const max = Math.max(1, ...counts.map(x => x.n));
    setText('#barsTotal', t('count_open_cases', { n: open.length }));
    $('#typeBars').innerHTML = counts.map(({ k, n }) => `<div class="bar">
        <span class="bl">${esc(typeName(k))}</span>
        <span class="bt"><i style="width:${Math.round(n / max * 100)}%;background:${typeOf(k).color}"></i></span>
        <b>${n}</b>
      </div>`).join('');
  }

  function renderMoney() {
    if (!$('#mNow')) return;
    const m = monthEarnings();
    setText('#mNow', m.cur.toLocaleString('en-US'));
    setText('#mPrev', m.last.toLocaleString('en-US'));
    const diff = m.cur - m.last;
    let txt;
    if (!m.cur && !m.last) txt = t('delta_none');
    else if (!m.last) txt = t('delta_first');
    else if (!diff) txt = t('delta_same');
    else if (diff > 0) txt = t('delta_up', { pct: Math.round(diff / m.last * 100), amount: money(diff) });
    else txt = t('delta_down', { pct: Math.round(-diff / m.last * 100), amount: money(-diff) });
    setText('#mDelta', txt);
    const paid = DB.visits.filter((/** @type {any} */ v) => v.paid).reduce((a, v) => a + (Number(v.fee) || 0), 0);
    const unpaid = DB.visits.filter((/** @type {any} */ v) => !v.paid).reduce((a, v) => a + (Number(v.fee) || 0), 0);
    setText('#mTotal', money(paid));
    setText('#mUnpaid', money(unpaid));
    const recent = DB.visits.slice().sort((/** @type {any} */ a, /** @type {any} */ b) => String(b.date).localeCompare(String(a.date))).slice(0, 5);
    setHtml('#recentVisits', recent.length ? recent.map((/** @type {any} */ v) => {
      const p = patientById(v.patientId);
      return `<div class="srow">
        <span class="t">${arDate(v.date)}</span>
        <span class="n"><b>${esc(p ? pick(p.name) : '—')}</b><span>${esc(kindName(v.kind))}</span></span>
        <span class="amt${v.paid ? '' : ' unpaid'}">${money(v.fee)}${v.paid ? '' : ' · ' + t('unpaid')}</span>
      </div>`;
    }).join('') : `<div class="empty">${t('empty_visits')}</div>`);
  }

  function renderActivity() {
    if (!$('#activityList')) return;
    /** @type {any[]} */
    const items = [];
    DB.visits.forEach((/** @type {any} */ v) => {
      const p = patientById(v.patientId);
      if (!p) return;
      items.push({
        key: String(v.date) + 'T00:00:00',
        title: t('act_visit', { kind: kindName(v.kind), name: pick(p.name) }),
        sub: money(v.fee) + ' · ' + (v.paid ? t('paid') : t('unpaid')),
        tag: arDate(v.date)
      });
    });
    DB.patients.forEach((/** @type {any} */ p) => {
      items.push({
        key: String(p.addedAt || p.since || ''),
        title: t('act_new_patient', { name: pick(p.name) }),
        sub: (p.age ? t('years', { n: p.age }) + ' · ' : '') + (pick(p.phone) || t('no_phone')),
        tag: arDate(String(p.addedAt || p.since || '').slice(0, 10))
      });
    });
    items.sort((a, b) => b.key.localeCompare(a.key));
    const top = items.slice(0, 8);
    $('#activityList').innerHTML = top.length ? top.map(i => `<div class="srow">
        <span class="t">${esc(i.tag)}</span>
        <span class="n"><b>${esc(i.title)}</b><span>${esc(i.sub)}</span></span>
      </div>`).join('') : `<div class="empty">${t('empty_activity')}</div>`;
  }

  function tagHtml(/** @type {any} */ c) {
    const t0 = typeOf(c.type);
    return `<span class="case-tag sev${c.severity}" style="background:${t0.color}">${esc(typeName(c.type))}</span>`;
  }

  function renderLegend() {
    if (!$('#legend')) return;
    $('#legend').innerHTML = Object.keys(CASE_TYPES).map(k => `<span><i style="background:${typeOf(k).color}"></i>${esc(typeName(k))}</span>`).join('');
    $('#typeChips').innerHTML = `<button class="chip${state.type ? '' : ' on'}" data-type="">${t('chip_all')}</button>` +
      Object.keys(CASE_TYPES).map(k => `<button class="chip${state.type === k ? ' on' : ''}" data-type="${k}">${esc(typeName(k))}</button>`).join('');
  }

  function renderList() {
    if (!$('#plist')) return;
    const q = state.q.trim().toLowerCase();
    const list = DB.patients.filter((/** @type {any} */ p) => {
      const all = casesOf(p.id);
      if (state.type && !all.some((/** @type {any} */ c) => c.type === state.type)) return false;
      if (!q) return true;
      return (hay(p.name) + ' ' + hay(p.phone) + ' ' + hay(p.notes)).toLowerCase().indexOf(q) > -1;
    });
    setText('#ptCount', t('count_patients', { n: list.length }));
    if (!DB.patients.length) {
      $('#plist').innerHTML = `<div class="empty">${t('empty_patients')}</div>`;
      return;
    }
    $('#plist').innerHTML = list.map((/** @type {any} */ p) => {
      const open = openCasesOf(p.id);
      const nexts = open.map((/** @type {any} */ c) => c.next).filter(Boolean).sort();
      const next = nexts[0] || null;
      const dd = next ? dayDiff(next) : null;
      const dueTxt = !next ? t('due_none')
        : dd < 0 ? t('due_late', { n: Math.abs(dd) })
        : dd === 0 ? t('due_today')
        : t('due_in', { n: dd });
      return `<div class="prow" data-id="${p.id}">
        <div class="av">${esc(initials(pick(p.name)))}</div>
        <div class="who"><b>${esc(pick(p.name))}</b><span>${p.age ? esc(t('years', { n: p.age })) + ' · ' : ''}${esc(pick(p.phone) || t('no_phone'))} · ${esc(t('count_open_cases', { n: open.length }))}</span></div>
        <div class="tags">${open.slice(0, 2).map(tagHtml).join('')}</div>
        <div class="due ${dd !== null && dd < 0 ? 'late' : ''}">${esc(dueTxt)}</div>
      </div>`;
    }).join('') || `<div class="empty">${t('no_results')}</div>`;
  }

  function renderDataTools() {
    if (!$('#dataTools')) return;
    const empty = !DB.patients.length;
    $('#dataTools').innerHTML = `
      <button class="btn clay" id="addBtn">${t('add_patient_btn')}</button>
      ${empty ? `<button class="btn ghost" id="restoreBtn">${t('restore_btn')}</button>`
              : `<button class="btn ghost danger" id="clearBtn">${t('clear_btn')}</button>`}
      <button class="btn ghost" id="exportBtn">${t('export_btn')}</button>
      <button class="btn ghost" id="importBtn">${t('import_btn')}</button>
      <span class="hint" style="margin:0;align-self:center">${t('saved_note')}</span>
      <div class="demo inline" style="flex:1 0 100%;margin-top:10px" role="note"><b>${t('demo_export_note')}</b></div>`;
    const add = $('#addBtn'); if (add) add.addEventListener('click', () => openPatientForm(0));
    const exp = $('#exportBtn'); if (exp) exp.addEventListener('click', exportFile);
    const imp = $('#importBtn'); if (imp) imp.addEventListener('click', () => $('#importFile').click());
    const clr = $('#clearBtn');
    if (clr) clr.addEventListener('click', e => {
      const b0 = e.currentTarget;
      if (b0.dataset.armed !== '1') { b0.dataset.armed = '1'; b0.textContent = t('clear_armed'); return; }
      Store.clearAll();
      resetFilters();
      renderAll();
      toast(t('toast_cleared'));
    });
    const rst = $('#restoreBtn');
    if (rst) rst.addEventListener('click', () => { Store.restoreSeed(); renderAll(); toast(t('toast_restored')); });
  }

  function renderAll() {
    DB = Store.data();
    renderStats();
    renderToday();
    renderOverdue();
    renderBars();
    renderMoney();
    renderActivity();
    renderLegend();
    renderList();
    renderDataTools();
    renderUpcoming();
    renderServiceCards();
    renderServicePage();
    renderPatientPage();
  }

  /* ---------- language ---------- */

  function applyLang(/** @type {string} */ lang) {
    setLang(lang === 'en' ? 'en' : 'ar');
    Store.setLang(getLang());
    document.documentElement.lang = getLang();
    document.documentElement.dir = getLang() === 'en' ? 'ltr' : 'rtl';
    document.title = t('doc_title');
    $$('[data-i18n]').forEach(el => { el.textContent = t(/** @type {any} */ (el.dataset.i18n)); });
    $$('[data-i18n-ph]').forEach(el => { /** @type {HTMLInputElement} */ (el).placeholder = t(/** @type {any} */ (el.dataset.i18nPh)); });
    closeSheet();
    renderAll();
    if (/** @type {any} */ (window).renderNav) /** @type {any} */ (window).renderNav();
  }

  /** @type {any} */ (window).toggleLang = () => applyLang(getLang() === 'en' ? 'ar' : 'en');

  /* ---------- sheet ---------- */

  function showSheet(/** @type {string} */ html) {
    $('#sheet').innerHTML = html;
    $('#drawer').classList.add('open');
    const close = $('#sheetClose'); if (close) close.addEventListener('click', closeSheet);
    const cancel = $('#cancelBtn'); if (cancel) cancel.addEventListener('click', closeSheet);
  }
  function closeSheet() { $('#drawer').classList.remove('open'); $('#sheet').innerHTML = ''; }

  let toastTimer = /** @type {any} */ (null);
  function toast(/** @type {string} */ msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3400);
  }

  function showErr(/** @type {HTMLFormElement} */ form, /** @type {string[]} */ msgs) {
    const box = $('#formErr', form);
    if (!box) return;
    box.hidden = false;
    box.innerHTML = msgs.map(m => '• ' + esc(m)).join('<br>');
    box.scrollIntoView({ block: 'nearest' });
  }

  function readForm(/** @type {HTMLFormElement} */ form) {
    /** @type {any} */
    const out = {};
    new FormData(form).forEach((v, k) => { out[k] = v; });
    const paid = /** @type {HTMLInputElement|null} */ (form.querySelector('[name=paid]'));
    out.paid = !!(paid && paid.checked);
    return out;
  }

  const typeOptions = (/** @type {string} */ sel) => Object.keys(CASE_TYPES)
    .map(k => `<option value="${k}"${k === sel ? ' selected' : ''}>${esc(typeName(k))}</option>`).join('');
  const sevOptions = (/** @type {any} */ sel) => [1, 2, 3]
    .map(n => `<option value="${n}"${Number(sel) === n ? ' selected' : ''}>${esc(sevName(n))}</option>`).join('');
  const kindOptions = (/** @type {string} */ sel) => Object.keys(VISIT_KIND_KEYS)
    .map(k => `<option value="${k}"${k === sel ? ' selected' : ''}>${esc(kindName(k))}</option>`).join('');

  /* ---------- patient record ---------- */

  function recordHtml(/** @type {number} */ id) {
    const p = patientById(id);
    if (!p) return '';
    currentPatientId = id;
    const cs = casesOf(id);
    const visits = DB.visits.filter((/** @type {any} */ v) => v.patientId === id).sort((/** @type {any} */ a, /** @type {any} */ b) => String(b.date).localeCompare(String(a.date)));
    const appts = DB.appointments.filter((/** @type {any} */ a) => a.patientId === id && a.date >= todayISO())
      .sort((/** @type {any} */ a, /** @type {any} */ b) => (a.date + a.time).localeCompare(b.date + b.time));
    const paid = visits.filter((/** @type {any} */ v) => v.paid).reduce((a, v) => a + (Number(v.fee) || 0), 0);
    const meta = [
      p.age ? t('years', { n: p.age }) : '',
      pick(p.sex),
      pick(p.job),
      t('patient_since', { date: arDate(p.since) })
    ].filter(Boolean).join(' · ');
    return `
      <h2>${esc(pick(p.name))}</h2>
      <div class="meta">${esc(meta)}</div>
      <div class="toolbar">
        <button class="btn clay" id="editBtn">${t('edit_btn')}</button>
        <button class="btn ghost" id="visitBtn">${t('add_visit_btn')}</button>
        <button class="btn ghost" id="apptBtn">${t('new_appt_btn')}</button>
        <button class="btn ghost danger" id="delBtn">${t('delete_patient_btn')}</button>
      </div>
      <div class="panel">
        <div class="kv"><span>${t('phone')}</span><b dir="ltr">${esc(pick(p.phone) || '—')}</b></div>
        <div class="kv"><span>${t('notes')}</span><b style="text-align:start">${esc(pick(p.notes) || '—')}</b></div>
        <div class="kv"><span>${t('collected_from')}</span><b>${money(paid)}</b></div>
      </div>
      <div class="panel">
        <h2 style="margin-bottom:10px">${t('cases_heading')}</h2>
        ${cs.length ? cs.map((/** @type {any} */ c) => {
          const t0 = typeOf(c.type);
          return `<div class="caseblock" style="border-inline-start-color:${t0.color}">
            <div class="casehead">
              ${tagHtml(c)}<span class="case-tag sev${c.severity}" style="background:${t0.color}">${esc(sevName(c.severity))}</span>
              <span class="statustxt">${esc(statusName(c.status))}</span>
            </div>
            <div class="dx"><b>${esc(pick(c.dx) || t('no_dx'))}</b></div>
            <div class="plan">${esc(t('plan_label', { plan: pick(c.plan) || '—' }))}</div>
            ${c.next ? `<div class="nextline">${esc(t('next_followup', { date: arDate(c.next) }))}</div>` : ''}
          </div>`;
        }).join('') : `<div class="empty">${t('empty_cases')}</div>`}
      </div>
      <div class="panel">
        <h2 style="margin-bottom:8px">${t('visits_heading')}</h2>
        ${visits.length ? visits.map((/** @type {any} */ v) => `<div class="visit">
          <span class="d">${arDate(v.date)}</span>
          <span class="k">${esc(kindName(v.kind))}</span>
          <span class="f ${v.paid ? '' : 'unpaid'}">${Number(v.fee || 0).toLocaleString('en-US')}${v.paid ? '' : ' (' + t('unpaid') + ')'}</span>
          <span class="vact">
            <button class="mini" data-vedit="${v.id}">${t('visit_edit')}</button>
            <button class="mini danger" data-vdel="${v.id}">${t('visit_delete')}</button>
          </span>
        </div>`).join('') : `<div class="empty">${t('empty_visits')}</div>`}
      </div>
      <div class="panel">
        <h2 style="margin-bottom:8px">${t('upcoming_heading')}</h2>
        ${appts.length ? appts.map((/** @type {any} */ a) => `<div class="visit">
          <span class="d">${arDate(a.date)}</span>
          <span class="k">${esc((a.time || '') + ' · ' + pick(a.kind))}</span>
        </div>`).join('') : `<div class="empty">${t('empty_appts')}</div>`}
      </div>
    `;
  }

  /* الأزرار بتتربط جوه الحاوية بتاعتها بس: نفس الملف بيظهر في الصفحة وفي الشيت،
     ولو ربطنا بالـ id على مستوى الصفحة بيتعمل مستمعين على نفس الزرار والحذف يبقى بضغطة واحدة. */
  function bindRecord(/** @type {number} */ id, /** @type {Element} */ root) {
    const q = (/** @type {string} */ sel) => root.querySelector(sel);
    const eb = q('#editBtn'); if (eb) eb.addEventListener('click', () => openPatientForm(id));
    const vb = q('#visitBtn'); if (vb) vb.addEventListener('click', () => openVisitForm(id, 0));
    const ab = q('#apptBtn'); if (ab) ab.addEventListener('click', () => openApptForm(id));
    const db = q('#delBtn');
    if (db) db.addEventListener('click', e => {
      const b0 = /** @type {HTMLButtonElement} */ (e.currentTarget);
      if (b0.dataset.armed !== '1') { b0.dataset.armed = '1'; b0.textContent = t('delete_armed'); return; }
      Store.deletePatient(id);
      closeSheet();
      renderAll();
      toast(t('toast_deleted'));
      if (document.body.dataset.page === 'patient') location.href = 'patients.html';
    });
  }

  function openPatient(/** @type {number} */ id) {
    if (!patientById(id)) return;
    showSheet(`<button class="close" id="sheetClose">${t('close')}</button>` + recordHtml(id));
    bindRecord(id, $('#sheet'));
  }

  /* زيارة: تعديل أو حذف — مستمع واحد على الشيت، مش واحد لكل فتح */
  function onSheetClick(/** @type {MouseEvent} */ e) {
    const el = /** @type {HTMLElement} */ (e.target);
    const editId = el.getAttribute('data-vedit');
    const delId = el.getAttribute('data-vdel');
    if (!editId && !delId) return;
    const pid = currentPatientId;
    if (editId) { openVisitForm(pid, Number(editId)); return; }
    if (el.dataset.armed !== '1') { el.dataset.armed = '1'; el.textContent = t('visit_delete_armed'); return; }
    Store.deleteVisit(Number(delId));
    renderAll();
    openPatient(pid);
    toast(t('toast_visit_deleted'));
  }

  /* ---------- forms ---------- */

  function openPatientForm(/** @type {number} */ id) {
    const p = id ? patientById(id) : null;
    const cs = p ? casesOf(id) : [];
    const c = cs.find((/** @type {any} */ x) => x.status !== 'closed') || cs[0] || null;
    showSheet(`
      <button class="close" id="sheetClose">${t('close')}</button>
      <h2>${p ? t('edit_patient_title') : t('new_patient_title')}</h2>
      <div class="meta">${p ? t('form_edit_meta') : t('form_new_meta')}</div>
      <div class="demo inline" role="note"><b>${t('demo_form_note')}</b></div>
      <form id="pf" class="form" novalidate>
        ${p ? `<input type="hidden" name="caseId" value="${c ? c.id : ''}">` : ''}
        <label class="field"><span>${t('f_name')}</span><input name="name" autocomplete="off" value="${p ? esc(pick(p.name)) : ''}" placeholder="${t('f_name_ph')}"></label>
        <div class="grid2 tight">
          <label class="field"><span>${t('f_phone')}</span><input name="phone" inputmode="tel" value="${p ? esc(pick(p.phone)) : ''}" placeholder="01xxxxxxxxx"></label>
          <label class="field"><span>${t('f_age')}</span><input name="age" inputmode="numeric" value="${p && p.age != null ? esc(p.age) : ''}" placeholder="45"></label>
        </div>
        <div class="grid2 tight">
          <label class="field"><span>${t('f_sex')}</span><select name="sex">
            <option value="${t('f_male')}"${p && pick(p.sex) === t('f_male') ? ' selected' : ''}>${t('f_male')}</option>
            <option value="${t('f_female')}"${p && pick(p.sex) === t('f_female') ? ' selected' : ''}>${t('f_female')}</option>
          </select></label>
          <label class="field"><span>${t('f_job')}</span><input name="job" value="${p ? esc(pick(p.job)) : ''}" placeholder="${t('f_optional')}"></label>
        </div>
        <label class="field"><span>${t('f_notes')}</span><textarea name="notes" rows="2" placeholder="${t('f_notes_ph')}">${p ? esc(pick(p.notes)) : ''}</textarea></label>
        <div class="sec">${t('sec_case')}</div>
        <div class="grid2 tight">
          <label class="field"><span>${t('f_type')}</span><select name="type">${typeOptions(c ? c.type : 'knee')}</select></label>
          <label class="field"><span>${t('f_severity')}</span><select name="severity">${sevOptions(c ? c.severity : 2)}</select></label>
        </div>
        <label class="field"><span>${t('f_dx')}</span><input name="dx" value="${c ? esc(pick(c.dx)) : ''}" placeholder="${t('f_dx_ph')}"></label>
        <label class="field"><span>${t('f_plan')}</span><input name="plan" value="${c ? esc(pick(c.plan)) : ''}" placeholder="${t('f_plan_ph')}"></label>
        <label class="field"><span>${t('f_next')}</span><input name="next" type="date" value="${c && c.next ? esc(c.next) : ''}"></label>
        <p class="err" id="formErr" hidden></p>
        <div class="actions">
          <button class="btn clay" type="submit">${p ? t('save_edits') : t('save_patient')}</button>
          <button class="btn ghost" type="button" id="cancelBtn">${t('cancel')}</button>
        </div>
      </form>
    `);
    const form = /** @type {HTMLFormElement} */ ($('#pf'));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = readForm(form);
      /** @type {string[]} */
      const errs = [];
      if (!String(f.name || '').trim()) errs.push(t('err_name'));
      if (String(f.phone || '').trim() && !/^[0-9+\s-]{6,}$/.test(String(f.phone).trim())) errs.push(t('err_phone'));
      if (String(f.age || '').trim() && (!/^\d{1,3}$/.test(String(f.age).trim()) || Number(f.age) > 120)) errs.push(t('err_age'));
      if (!f.type) errs.push(t('err_type'));
      if (errs.length) { showErr(form, errs); return; }
      if (p) {
        Store.updatePatient(id, f);
        renderAll();
        openPatient(id);
        toast(t('toast_saved_edit'));
      } else {
        const r = Store.addPatient(f);
        resetFilters();
        renderAll();
        openPatient(r.patient.id);
        toast(t('toast_saved_patient', { name: pick(r.patient.name) }));
      }
    });
  }

  function openVisitForm(/** @type {number} */ id, /** @type {number} */ visitId) {
    const p = patientById(id);
    if (!p) return;
    const v = visitId ? DB.visits.find((/** @type {any} */ x) => x.id === visitId) : null;
    const cs = openCasesOf(id).length ? openCasesOf(id) : casesOf(id);
    showSheet(`
      <button class="close" id="sheetClose">${t('close')}</button>
      <h2>${v ? t('edit_visit_title') : t('visit_title')}</h2>
      <div class="meta">${esc(t('visit_meta', { name: pick(p.name) }))}</div>
      <form id="vf" class="form" novalidate>
        <div class="grid2 tight">
          <label class="field"><span>${t('f_date')}</span><input name="date" type="date" value="${v ? esc(v.date) : todayISO()}"></label>
          <label class="field"><span>${t('f_visit_kind')}</span><select name="kind">${kindOptions(v ? v.kind : 'followup')}</select></label>
        </div>
        <div class="grid2 tight">
          <label class="field"><span>${t('f_case')}</span><select name="caseId">
            ${cs.length ? cs.map((/** @type {any} */ c) => `<option value="${c.id}"${v && v.caseId === c.id ? ' selected' : ''}>${esc(typeName(c.type))} — ${esc(pick(c.dx) || t('no_dx'))}</option>`).join('') : `<option value="">${t('no_case')}</option>`}
          </select></label>
          <label class="field"><span>${t('f_fee')}</span><input name="fee" inputmode="numeric" value="${v ? v.fee : 250}"></label>
        </div>
        <label class="field check"><input type="checkbox" name="paid"${!v || v.paid ? ' checked' : ''}><span>${t('f_paid')}</span></label>
        <label class="field"><span>${t('f_next_after')}</span><input name="next" type="date" value=""></label>
        <p class="err" id="formErr" hidden></p>
        <div class="actions">
          <button class="btn clay" type="submit">${t('save_visit')}</button>
          <button class="btn ghost" type="button" id="cancelBtn">${t('cancel')}</button>
        </div>
      </form>
    `);
    const form = /** @type {HTMLFormElement} */ ($('#vf'));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = readForm(form);
      /** @type {string[]} */
      const errs = [];
      if (!f.date) errs.push(t('err_date'));
      if (!/^\d+$/.test(String(f.fee || '').trim())) errs.push(t('err_fee'));
      if (errs.length) { showErr(form, errs); return; }
      if (v) {
        Store.updateVisit(v.id, f);
        renderAll();
        openPatient(id);
        toast(t('toast_visit_edit'));
      } else {
        Store.addVisit(id, f);
        renderAll();
        openPatient(id);
        toast(t('toast_visit'));
      }
    });
  }

  function openApptForm(/** @type {number} */ id) {
    const p = patientById(id);
    if (!p) return;
    showSheet(`
      <button class="close" id="sheetClose">${t('close')}</button>
      <h2>${t('appt_title')}</h2>
      <div class="meta">${esc(t('appt_meta', { name: pick(p.name) }))}</div>
      <form id="af" class="form" novalidate>
        <div class="grid2 tight">
          <label class="field"><span>${t('f_date')}</span><input name="date" type="date" value="${todayISO()}"></label>
          <label class="field"><span>${t('f_time')}</span><input name="time" type="time" value="18:00"></label>
        </div>
        <label class="field"><span>${t('f_appt_kind')}</span><input name="kind" value="${esc(kindName('followup'))}"></label>
        <p class="err" id="formErr" hidden></p>
        <div class="actions">
          <button class="btn clay" type="submit">${t('save_appt')}</button>
          <button class="btn ghost" type="button" id="cancelBtn">${t('cancel')}</button>
        </div>
      </form>
    `);
    const form = /** @type {HTMLFormElement} */ ($('#af'));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = readForm(form);
      if (!f.date) { showErr(form, [t('err_appt_date')]); return; }
      Store.addAppointment(id, f);
      renderAll();
      openPatient(id);
      toast(t('toast_appt'));
    });
  }

  /* ---------- dashboard actions: pick a patient, chase ---------- */

  function phoneIntl(/** @type {string} */ phone) {
    const d = String(phone || '').replace(/[^\d+]/g, '');
    if (!d) return '';
    if (d.charAt(0) === '+') return d;
    if (d.slice(0, 2) === '00') return '+' + d.slice(2);
    if (d.charAt(0) === '0') return '+20' + d.slice(1);
    return d;
  }

  function chaseSheet(/** @type {number} */ id) {
    const p = patientById(id);
    if (!p) return;
    const tel = String(p.phone || '').replace(/[^\d+]/g, '');
    const wa = phoneIntl(p.phone).replace('+', '');
    const c = openCasesOf(id)[0];
    const late = c && c.next ? Math.abs(dayDiff(c.next) || 0) : 0;
    showSheet(`
      <button class="close" id="sheetClose">${t('close')}</button>
      <h2>${t('chase_title')}</h2>
      <div class="meta">${esc(pick(p.name))}${p.phone ? ' · ' + esc(p.phone) : ''}${late ? ' · ' + esc(t('due_late', { n: late })) : ''}</div>
      <div class="actions">
        ${tel ? `<a class="btn clay" href="tel:${esc(tel)}">${t('chase_call')}</a>` : ''}
        ${wa ? `<a class="btn ghost" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${t('chase_wa')}</a>` : ''}
        <button class="btn ghost" type="button" data-open="${p.id}">${t('file_btn')}</button>
      </div>
      <p class="hint" style="margin-top:14px">${t('chase_hint')}</p>
    `);
  }

  function pickPatient(/** @type {string} */ mode) {
    const ps = DB.patients.slice().sort((/** @type {any} */ a, /** @type {any} */ b) => pick(a.name).localeCompare(pick(b.name)));
    if (!ps.length) { toast(t('empty_patients')); openPatientForm(0); return; }
    showSheet(`
      <button class="close" id="sheetClose">${t('close')}</button>
      <h2>${mode === 'appt' ? t('pick_appt') : t('pick_visit')}</h2>
      <form id="pf" class="form" novalidate>
        <label class="field"><span>${t('f_patient')}</span>
          <select name="pid">${ps.map((/** @type {any} */ p) => `<option value="${p.id}">${esc(pick(p.name))}${p.phone ? ' — ' + esc(p.phone) : ''}</option>`).join('')}</select>
        </label>
        <div class="actions">
          <button class="btn clay" type="submit">${t('continue_btn')}</button>
          <button class="btn ghost" type="button" id="cancelBtn">${t('cancel')}</button>
        </div>
      </form>
    `);
    const form = /** @type {HTMLFormElement} */ ($('#pf'));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const pid = Number(new FormData(form).get('pid') || 0);
      if (!pid) return;
      if (mode === 'appt') openApptForm(pid); else openVisitForm(pid, 0);
    });
  }

  /* ---------- pages: upcoming, services, service detail, patient record ---------- */

  function renderUpcoming() {
    if (!$('#upcomingList')) return;
    const today = todayISO();
    const list = DB.appointments.filter((/** @type {any} */ a) => a.date > today)
      .sort((/** @type {any} */ a, /** @type {any} */ b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
    setText('#upcomingCount', t('count_appts', { n: list.length }));
    $('#upcomingList').innerHTML = list.length ? list.map((/** @type {any} */ a) => {
      const p = patientById(a.patientId);
      return `<div class="srow">
        <span class="t">${arDate(a.date)}</span>
        <span class="n"><b>${esc(p ? pick(p.name) : '—')}</b><span>${esc((a.time || '') + ' · ' + pick(a.kind))}</span></span>
        ${p ? `<span class="rowacts"><button class="chip mini" data-open="${p.id}">${t('file_btn')}</button></span>` : ''}
      </div>`;
    }).join('') : `<div class="empty">${t('empty_appts')}</div>`;
  }

  function renderServiceCards() {
    if (!$('#serviceCards')) return;
    const open = openCases();
    $('#serviceCards').innerHTML = Object.keys(CASE_TYPES).map(k => {
      const c = typeOf(k);
      const n = open.filter((/** @type {any} */ x) => x.type === k).length;
      return `<a class="scard" href="service.html?type=${encodeURIComponent(k)}">
        <span class="sdot" style="background:${c.color}"></span>
        <b>${esc(typeName(k))}</b>
        <span>${esc(t('count_cases', { n }))}</span>
      </a>`;
    }).join('');
  }

  function renderServicePage() {
    const host = $('#serviceBody');
    if (!host) return;
    const key = new URLSearchParams(location.search).get('type') || '';
    const c0 = typeOf(key);
    const cases = DB.cases.filter((/** @type {any} */ c) => c.type === key);
    const open = cases.filter((/** @type {any} */ c) => c.status !== 'closed');
    const head = $('#serviceTitle'); if (head) head.textContent = typeName(key);
    const meta = $('#serviceMeta'); if (meta) meta.textContent = t('count_cases', { n: open.length });
    host.innerHTML = cases.length ? cases.map((/** @type {any} */ c) => {
      const p = patientById(c.patientId);
      return `<div class="caseblock" style="border-inline-start-color:${c0.color}">
        <div class="casehead">
          <span class="case-tag" style="background:${c0.color}">${esc(typeName(c.type))}</span>
          <span class="case-tag sev${c.severity}">${esc(sevName(c.severity))}</span>
          <span class="statustxt">${esc(statusName(c.status))}</span>
        </div>
        <div class="dx"><b>${esc(p ? pick(p.name) : '—')}</b> — ${esc(pick(c.dx) || t('no_dx'))}</div>
        <div class="plan">${esc(t('plan_label', { plan: pick(c.plan) || '—' }))}</div>
        ${c.next ? `<div class="nextline">${esc(t('next_followup', { date: arDate(c.next) }))}</div>` : ''}
        ${p ? `<div class="rowacts" style="margin-top:8px"><a class="chip mini" href="patient.html?id=${p.id}">${t('file_btn')}</a></div>` : ''}
      </div>`;
    }).join('') : `<div class="empty">${t('service_none')}</div>`;
  }

  function renderPatientPage() {
    const host = $('#recordHost');
    if (!host) return;
    const id = Number(new URLSearchParams(location.search).get('id') || 0);
    if (!id || !patientById(id)) { host.innerHTML = `<div class="empty">${t('patient_missing')}</div>`; return; }
    host.innerHTML = recordHtml(id);
    bindRecord(id, host);
  }

  /* ---------- export / import ---------- */

  function exportFile() {
    const blob = new Blob([Store.exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jazzar-clinic-' + todayISO() + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    toast(t('toast_exported') + ' · ' + t('demo_export_note'));
  }

  function importPicked(/** @type {File} */ file) {
    const reader = new FileReader();
    reader.onload = () => {
      let obj = null;
      try { obj = JSON.parse(String(reader.result)); } catch (e) { obj = null; }
      if (!obj || !Array.isArray(obj.patients)) { toast(t('toast_import_failed')); return; }
      const nP = obj.patients.length, nV = Array.isArray(obj.visits) ? obj.visits.length : 0;
      showSheet(`
        <button class="close" id="sheetClose">${t('close')}</button>
        <h2>${t('import_confirm_title')}</h2>
        <div class="meta">${esc(file.name)}</div>
        <p class="hint" style="margin:0 0 16px">${esc(t('import_confirm_meta', { p: nP, v: nV }))}</p>
        <div class="actions">
          <button class="btn clay" id="importGo">${t('import_replace')}</button>
          <button class="btn ghost" type="button" id="cancelBtn">${t('import_cancel')}</button>
        </div>
      `);
      $('#importGo').addEventListener('click', () => {
        try {
          Store.importData(obj);
          resetFilters();
          closeSheet();
          renderAll();
          toast(t('toast_imported', { p: nP }));
        } catch (e) {
          closeSheet();
          toast(t('toast_import_failed'));
        }
      });
    };
    reader.onerror = () => toast(t('toast_import_failed'));
    reader.readAsText(file);
  }

  /* ---------- wiring ---------- */

  function wire() {
    const on = (/** @type {string} */ sel, /** @type {string} */ ev, /** @type {any} */ fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); };
    on('#ptSearch', 'input', e => { state.q = /** @type {HTMLInputElement} */ (e.target).value; renderList(); });
    on('#typeChips', 'click', e => {
      const b0 = /** @type {HTMLElement} */ (e.target);
      const chip = b0.closest('.chip');
      if (!chip) return;
      state.type = /** @type {HTMLElement} */ (chip).dataset.type || '';
      $$('#typeChips .chip').forEach(x => x.classList.toggle('on', x === chip));
      renderList();
    });
    document.addEventListener('click', e => {
      const el = /** @type {HTMLElement} */ (e.target);
      const actEl = el.closest('[data-act]');
      if (actEl) {
        const act = /** @type {HTMLElement} */ (actEl).dataset.act;
        if (act === 'new-patient') { openPatientForm(0); return; }
        if (act === 'new-appt') { pickPatient('appt'); return; }
        if (act === 'new-visit') { pickPatient('visit'); return; }
        if (act === 'money') { const mBox = $('#money'); if (mBox) mBox.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      }
      const vBtn = el.closest('[data-visit]');
      if (vBtn) { openVisitForm(Number(/** @type {HTMLElement} */ (vBtn).dataset.visit), 0); return; }
      const cBtn = el.closest('[data-chase]');
      if (cBtn) { chaseSheet(Number(/** @type {HTMLElement} */ (cBtn).dataset.chase)); return; }
      const row = el.closest('.prow');
      if (row) { openPatient(Number(/** @type {HTMLElement} */ (row).dataset.id)); return; }
      const openBtn = el.closest('[data-open]');
      if (openBtn) { openPatient(Number(/** @type {HTMLElement} */ (openBtn).dataset.open)); return; }
    });
    on('#topAddBtn', 'click', () => openPatientForm(0));
    on('#sheet', 'click', onSheetClick);
    on('#drawer', 'click', e => { if (/** @type {HTMLElement} */ (e.target).id === 'drawer') closeSheet(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
    on('#langBtn', 'click', () => applyLang(getLang() === 'en' ? 'ar' : 'en'));
    const fileInput = /** @type {HTMLInputElement|null} */ ($('#importFile'));
    if (fileInput) fileInput.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      if (f) importPicked(f);
      fileInput.value = '';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    Store.init();
    setLang(Store.getLang());
    wire();
    applyLang(getLang());
    const page = document.body.dataset.page || 'home';
    if (page === 'patient') renderPatientPage();
    if (page === 'service') renderServicePage();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  });
})();
