/* عيادة الجزار — واجهة التطبيق
   كل حاجة معروضة هنا محسوبة من التخزين، وأي إضافة أو تعديل بيكتب في التخزين على طول. */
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
  const dayDiff = s => {
    const d = parseISO(s), t = parseISO(todayISO());
    return d && t ? Math.round((d - t) / 86400000) : null;
  };
  const money = n => Number(n || 0).toLocaleString('en-US') + ' ج.م';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initials = n => String(n || '').trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('');
  const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const arDate = s => { const d = parseISO(s); return d ? d.getDate() + ' ' + MONTHS[d.getMonth()] : '—'; };
  const typeOf = k => CASE_TYPES[k] || { name: k || 'غير محدد', color: '#6E7480' };

  let DB = null;
  const state = { q: '', type: '' };

  const patientById = id => DB.patients.find(p => p.id === id) || null;
  const casesOf = id => DB.cases.filter(c => c.patientId === id);
  const openCasesOf = id => casesOf(id).filter(c => c.status !== 'closed');
  const openCases = () => DB.cases.filter(c => c.status !== 'closed');

  /* ---------- render: numbers ---------- */

  function monthEarnings() {
    const now = new Date();
    const y = now.getFullYear(), mo = now.getMonth();
    const prev = new Date(y, mo - 1, 1);
    const inMonth = (s, yy, mm) => { const d = parseISO(s); return !!d && d.getFullYear() === yy && d.getMonth() === mm; };
    let cur = 0, curN = 0, last = 0, lastN = 0;
    DB.visits.forEach(v => {
      if (!v.paid) return;
      if (inMonth(v.date, y, mo)) { cur += Number(v.fee) || 0; curN++; }
      else if (inMonth(v.date, prev.getFullYear(), prev.getMonth())) { last += Number(v.fee) || 0; lastN++; }
    });
    return { cur, curN, last, lastN };
  }

  function renderStats() {
    const today = todayISO();
    const appts = DB.appointments.filter(a => a.date === today).length;
    const open = openCases().length;
    const overdue = openCases().filter(c => c.next && dayDiff(c.next) < 0).length;
    const m = monthEarnings();
    $('#statToday').textContent = appts;
    $('#statActive').textContent = open;
    $('#statDue').textContent = overdue;
    $('#statMoney').textContent = m.cur.toLocaleString('en-US');
    $('#statMoneyUnit').textContent = 'ج.م محصلة في ' + MONTHS[new Date().getMonth()] + ' من ' + m.curN + ' زيارة';
  }

  function renderToday() {
    const today = todayISO();
    const list = DB.appointments.filter(a => a.date === today)
      .sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));
    $('#todayCount').textContent = list.length + ' موعد';
    $('#todayList').innerHTML = list.length ? list.map(a => {
      const p = patientById(a.patientId);
      return `<div class="srow">
        <span class="t">${esc(a.time || '—')}</span>
        <span class="n"><b>${esc(p ? p.name : 'مريض محذوف')}</b><span>${esc(a.kind || 'متابعة')}</span></span>
        ${p ? `<button class="chip mini" data-open="${p.id}">الملف</button>` : ''}
      </div>`;
    }).join('') : '<div class="empty">مفيش مواعيد مسجلة النهاردة. تضيف موعد من ملف المريض.</div>';
  }

  function renderOverdue() {
    const rows = openCases()
      .filter(c => c.next && dayDiff(c.next) < 0)
      .map(c => ({ c, d: dayDiff(c.next), p: patientById(c.patientId) }))
      .filter(x => x.p)
      .sort((a, b) => a.d - b.d);
    $('#dueCount').textContent = rows.length + ' حالة';
    $('#overdueList').innerHTML = rows.length ? rows.map(({ c, d, p }) => `<div class="srow">
        <span class="n"><b>${esc(p.name)}</b><span>${esc(typeOf(c.type).name)} · متأخر ${Math.abs(d)} يوم (${arDate(c.next)})</span></span>
        <button class="chip mini" data-open="${p.id}">الملف</button>
      </div>`).join('') : '<div class="empty">مفيش متابعات متأخرة دلوقتي.</div>';
  }

  function renderBars() {
    const open = openCases();
    const counts = Object.keys(CASE_TYPES).map(k => ({ k, n: open.filter(c => c.type === k).length }));
    const max = Math.max(1, ...counts.map(x => x.n));
    $('#barsTotal').textContent = open.length + ' حالة مفتوحة';
    $('#typeBars').innerHTML = counts.map(({ k, n }) => `<div class="bar">
        <span class="bl">${esc(CASE_TYPES[k].name)}</span>
        <span class="bt"><i style="width:${Math.round(n / max * 100)}%;background:${CASE_TYPES[k].color}"></i></span>
        <b>${n}</b>
      </div>`).join('');
  }

  function renderMoney() {
    const m = monthEarnings();
    $('#mNow').textContent = m.cur.toLocaleString('en-US');
    $('#mPrev').textContent = m.last.toLocaleString('en-US');
    const diff = m.cur - m.last;
    let txt;
    if (!m.cur && !m.last) txt = 'مفيش زيارات محصلة مسجلة في الشهرين.';
    else if (!m.last) txt = 'أول شهر فيه تحصيل مسجل.';
    else if (!diff) txt = 'نفس إيراد الشهر اللي فات.';
    else {
      const pct = Math.round(Math.abs(diff) / m.last * 100);
      txt = diff > 0
        ? `أعلى من الشهر اللي فات بنسبة ${pct}% (زيادة ${money(diff)}).`
        : `أقل من الشهر اللي فات بنسبة ${pct}% (نقص ${money(-diff)}).`;
    }
    $('#mDelta').textContent = txt;
    const paid = DB.visits.filter(v => v.paid).reduce((a, v) => a + (Number(v.fee) || 0), 0);
    const unpaid = DB.visits.filter(v => !v.paid).reduce((a, v) => a + (Number(v.fee) || 0), 0);
    $('#mTotal').textContent = money(paid);
    $('#mUnpaid').textContent = money(unpaid);
    const recent = DB.visits.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 5);
    $('#recentVisits').innerHTML = recent.length ? recent.map(v => {
      const p = patientById(v.patientId);
      return `<div class="srow">
        <span class="t">${arDate(v.date)}</span>
        <span class="n"><b>${esc(p ? p.name : 'مريض محذوف')}</b><span>${esc(VISIT_KIND[v.kind] || 'زيارة')}</span></span>
        <span class="amt${v.paid ? '' : ' unpaid'}">${Number(v.fee || 0).toLocaleString('en-US')} ج.م${v.paid ? '' : ' · غير محصلة'}</span>
      </div>`;
    }).join('') : '<div class="empty">مفيش زيارات مسجلة بعد.</div>';
  }

  function renderActivity() {
    const items = [];
    DB.visits.forEach(v => {
      const p = patientById(v.patientId);
      if (!p) return;
      items.push({
        key: String(v.date) + 'T00:00:00',
        title: `زيارة ${VISIT_KIND[v.kind] || ''} — ${p.name}`,
        sub: (Number(v.fee || 0).toLocaleString('en-US')) + ' ج.م · ' + (v.paid ? 'محصلة' : 'غير محصلة'),
        tag: arDate(v.date)
      });
    });
    DB.patients.forEach(p => {
      items.push({
        key: String(p.addedAt || p.since || '') + '',
        title: `ملف مريض جديد — ${p.name}`,
        sub: (p.age ? p.age + ' سنة · ' : '') + (p.phone || 'بدون تليفون'),
        tag: arDate(String(p.addedAt || p.since || '').slice(0, 10))
      });
    });
    items.sort((a, b) => b.key.localeCompare(a.key));
    const top = items.slice(0, 8);
    $('#activityList').innerHTML = top.length ? top.map(i => `<div class="srow">
        <span class="t">${esc(i.tag)}</span>
        <span class="n"><b>${esc(i.title)}</b><span>${esc(i.sub)}</span></span>
      </div>`).join('') : '<div class="empty">لسه مفيش حركة مسجلة.</div>';
  }

  function tagHtml(c) {
    const t = typeOf(c.type);
    return `<span class="case-tag sev${c.severity}" style="background:${t.color}">${esc(t.name)}</span>`;
  }

  function renderLegend() {
    $('#legend').innerHTML = Object.keys(CASE_TYPES).map(k => {
      const t = CASE_TYPES[k];
      return `<span><i style="background:${t.color}"></i>${t.name}</span>`;
    }).join('');
    $('#typeChips').innerHTML = '<button class="chip on" data-type="">كل الحالات</button>' +
      Object.keys(CASE_TYPES).map(k => `<button class="chip" data-type="${k}">${CASE_TYPES[k].name}</button>`).join('');
  }

  function renderList() {
    const q = state.q.trim();
    const list = DB.patients.filter(p => {
      const open = openCasesOf(p.id);
      const all = casesOf(p.id);
      if (state.type && !all.some(c => c.type === state.type)) return false;
      if (!q) return true;
      return (p.name + ' ' + (p.phone || '') + ' ' + (p.notes || '')).indexOf(q) > -1;
    });
    $('#ptCount').textContent = list.length + ' مريض';
    if (!DB.patients.length) {
      $('#plist').innerHTML = `<div class="empty">مفيش مرضى مسجلين. اضغط «+ مريض جديد» وتضيف أول حالة، أو رجّع بيانات العينة من تحت.</div>`;
      return;
    }
    $('#plist').innerHTML = list.map(p => {
      const open = openCasesOf(p.id);
      const nexts = open.map(c => c.next).filter(Boolean).sort();
      const next = nexts[0] || null;
      const dd = next ? dayDiff(next) : null;
      const dueTxt = next
        ? (dd < 0 ? 'متأخر ' + Math.abs(dd) + ' يوم' : dd === 0 ? 'متابعة النهاردة' : 'متابعة بعد ' + dd + ' يوم')
        : 'مفيش متابعة مطلوبة';
      return `<div class="prow" data-id="${p.id}">
        <div class="av">${esc(initials(p.name))}</div>
        <div class="who"><b>${esc(p.name)}</b><span>${p.age ? esc(p.age) + ' سنة · ' : ''}${esc(p.phone || 'بدون تليفون')} · ${open.length} حالة مفتوحة</span></div>
        <div class="tags">${open.slice(0, 2).map(tagHtml).join('')}</div>
        <div class="due ${dd !== null && dd < 0 ? 'late' : ''}">${dueTxt}</div>
      </div>`;
    }).join('') || '<div class="empty">مفيش نتايج بالبحث ده.</div>';
  }

  function renderDataTools() {
    const empty = !DB.patients.length;
    $('#dataTools').innerHTML = `
      <button class="btn clay" id="addBtn">+ مريض جديد</button>
      ${empty ? '<button class="btn ghost" id="restoreBtn">استعادة بيانات العينة</button>'
              : '<button class="btn ghost danger" id="clearBtn">مسح بيانات العينة والبدء نظيف</button>'}
      <span class="hint" style="margin:0;align-self:center">البيانات كلها محفوظة على الجهاز ده (localStorage) وباقية بعد إعادة التحميل.</span>`;
    const add = $('#addBtn'); if (add) add.addEventListener('click', () => openPatientForm());
    const clr = $('#clearBtn');
    if (clr) clr.addEventListener('click', e => {
      const b = e.currentTarget;
      if (b.dataset.armed !== '1') {
        b.dataset.armed = '1';
        b.textContent = 'متأكد؟ المسح بيشيل كل المرضى والزيارات';
        return;
      }
      Store.clearAll();
      state.q = ''; state.type = '';
      $('#ptSearch').value = '';
      renderAll();
      toast('تم مسح البيانات. ابدأ تضيف مرضاك.');
    });
    const rst = $('#restoreBtn');
    if (rst) rst.addEventListener('click', () => { Store.restoreSeed(); renderAll(); toast('رجّعت بيانات العينة.'); });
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
    const chips = $$('#typeChips .chip');
    chips.forEach(c => c.classList.toggle('on', (c.dataset.type || '') === state.type));
  }

  /* ---------- sheet ---------- */

  function showSheet(html) {
    $('#sheet').innerHTML = html;
    $('#drawer').classList.add('open');
    const close = $('#sheetClose');
    if (close) close.addEventListener('click', closeSheet);
    const cancel = $('#cancelBtn');
    if (cancel) cancel.addEventListener('click', closeSheet);
  }
  function closeSheet() { $('#drawer').classList.remove('open'); $('#sheet').innerHTML = ''; }

  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
  }

  function showErr(form, msgs) {
    const box = $('#formErr', form);
    if (!box) return;
    box.hidden = false;
    box.innerHTML = msgs.map(m => '• ' + esc(m)).join('<br>');
    box.scrollIntoView({ block: 'nearest' });
  }

  function readForm(form) {
    const out = {};
    new FormData(form).forEach((v, k) => { out[k] = typeof v === 'string' ? v : v; });
    out.paid = !!form.querySelector('[name=paid]') && form.querySelector('[name=paid]').checked;
    return out;
  }

  const typeOptions = sel => Object.keys(CASE_TYPES)
    .map(k => `<option value="${k}"${k === sel ? ' selected' : ''}>${CASE_TYPES[k].name}</option>`).join('');
  const sevOptions = sel => [1, 2, 3]
    .map(n => `<option value="${n}"${Number(sel) === n ? ' selected' : ''}>${SEVERITY[n]}</option>`).join('');
  const kindOptions = sel => Object.keys(VISIT_KIND)
    .map(k => `<option value="${k}"${k === sel ? ' selected' : ''}>${VISIT_KIND[k]}</option>`).join('');

  function openPatient(id) {
    const p = patientById(id);
    if (!p) return;
    const cs = casesOf(id);
    const visits = DB.visits.filter(v => v.patientId === id).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const appts = DB.appointments.filter(a => a.patientId === id && a.date >= todayISO())
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    const paid = visits.filter(v => v.paid).reduce((a, v) => a + (Number(v.fee) || 0), 0);
    showSheet(`
      <button class="close" id="sheetClose">إغلاق</button>
      <h2>${esc(p.name)}</h2>
      <div class="meta">${p.age ? esc(p.age) + ' سنة · ' : ''}${esc(p.sex || '')}${p.job ? ' · ' + esc(p.job) : ''} · مريض من ${arDate(p.since)}</div>
      <div class="toolbar">
        <button class="btn clay" id="editBtn">تعديل البيانات</button>
        <button class="btn ghost" id="visitBtn">إضافة زيارة</button>
        <button class="btn ghost" id="apptBtn">موعد جديد</button>
        <button class="btn ghost danger" id="delBtn">حذف المريض</button>
      </div>
      <div class="panel">
        <div class="kv"><span>التليفون</span><b dir="ltr">${esc(p.phone || '—')}</b></div>
        <div class="kv"><span>ملاحظات</span><b style="text-align:left">${esc(p.notes || '—')}</b></div>
        <div class="kv"><span>محصل من المريض</span><b>${money(paid)}</b></div>
      </div>
      <div class="panel">
        <h2 style="margin-bottom:10px">الحالات</h2>
        ${cs.length ? cs.map(c => {
          const t = typeOf(c.type);
          return `<div style="border-inline-start:4px solid ${t.color};padding-inline-start:12px;margin-bottom:14px">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px">
              ${tagHtml(c)}<span class="case-tag sev${c.severity}" style="background:${t.color}">${SEVERITY[c.severity] || ''}</span>
              <span style="font-size:11.5px;color:var(--muted)">${STATUS[c.status] || ''}</span>
            </div>
            <div style="font-size:13.5px"><b>${esc(c.dx || 'بدون تشخيص')}</b></div>
            <div style="font-size:12.5px;color:var(--muted)">الخطة: ${esc(c.plan || '—')}</div>
            ${c.next ? `<div style="font-size:12px;color:var(--clay);margin-top:3px">المتابعة القادمة: ${arDate(c.next)}</div>` : ''}
          </div>`;
        }).join('') : '<div class="empty">مفيش حالة مسجلة للمريض ده.</div>'}
      </div>
      <div class="panel">
        <h2 style="margin-bottom:8px">الزيارات</h2>
        ${visits.length ? visits.map(v => `<div class="visit">
          <span class="d">${arDate(v.date)}</span>
          <span class="k">${esc(VISIT_KIND[v.kind] || 'زيارة')}</span>
          <span class="f ${v.paid ? '' : 'unpaid'}">${Number(v.fee || 0).toLocaleString('en-US')} ${v.paid ? '' : '(غير محصلة)'}</span>
        </div>`).join('') : '<div class="empty">مفيش زيارات مسجلة.</div>'}
      </div>
      <div class="panel">
        <h2 style="margin-bottom:8px">مواعيد قادمة</h2>
        ${appts.length ? appts.map(a => `<div class="visit">
          <span class="d">${arDate(a.date)}</span>
          <span class="k">${esc(a.time || '')} · ${esc(a.kind || 'متابعة')}</span>
        </div>`).join('') : '<div class="empty">مفيش مواعيد قادمة.</div>'}
      </div>
    `);
    $('#editBtn').addEventListener('click', () => openPatientForm(id));
    $('#visitBtn').addEventListener('click', () => openVisitForm(id));
    $('#apptBtn').addEventListener('click', () => openApptForm(id));
    $('#delBtn').addEventListener('click', e => {
      const b = e.currentTarget;
      if (b.dataset.armed !== '1') {
        b.dataset.armed = '1';
        b.textContent = 'متأكد؟ الحذف نهائي';
        return;
      }
      Store.deletePatient(id);
      closeSheet();
      renderAll();
      toast('تم حذف المريض وكل زياراته.');
    });
  }

  function openPatientForm(id) {
    const p = id ? patientById(id) : null;
    const cs = p ? casesOf(id) : [];
    const c = cs.find(x => x.status !== 'closed') || cs[0] || null;
    showSheet(`
      <button class="close" id="sheetClose">إغلاق</button>
      <h2>${p ? 'تعديل بيانات المريض' : 'مريض جديد'}</h2>
      <div class="meta">${p ? 'عدّل اللي محتاج تعديله واحفظ.' : 'الاسم مطلوب. الباقي تقدر تكمله بعدين من ملف المريض.'}</div>
      <form id="pf" class="form" novalidate>
        ${p ? `<input type="hidden" name="caseId" value="${c ? c.id : ''}">` : ''}
        <label class="field"><span>اسم المريض *</span><input name="name" autocomplete="off" value="${p ? esc(p.name) : ''}" placeholder="الاسم بالكامل"></label>
        <div class="grid2 tight">
          <label class="field"><span>التليفون</span><input name="phone" inputmode="tel" value="${p ? esc(p.phone || '') : ''}" placeholder="01xxxxxxxxx"></label>
          <label class="field"><span>السن</span><input name="age" inputmode="numeric" value="${p && p.age != null ? esc(p.age) : ''}" placeholder="45"></label>
        </div>
        <div class="grid2 tight">
          <label class="field"><span>النوع</span><select name="sex">
            <option value="ذكر"${p && p.sex === 'ذكر' ? ' selected' : ''}>ذكر</option>
            <option value="أنثى"${p && p.sex === 'أنثى' ? ' selected' : ''}>أنثى</option>
          </select></label>
          <label class="field"><span>الوظيفة</span><input name="job" value="${p ? esc(p.job || '') : ''}" placeholder="اختياري"></label>
        </div>
        <label class="field"><span>ملاحظات طبية</span><textarea name="notes" rows="2" placeholder="حساسية، أمراض مزمنة، أدوية">${p ? esc(p.notes || '') : ''}</textarea></label>
        <div class="sec">الحالة</div>
        <div class="grid2 tight">
          <label class="field"><span>نوع الحالة</span><select name="type">${typeOptions(c ? c.type : 'knee')}</select></label>
          <label class="field"><span>الشدة</span><select name="severity">${sevOptions(c ? c.severity : 2)}</select></label>
        </div>
        <label class="field"><span>التشخيص</span><input name="dx" value="${c ? esc(c.dx || '') : ''}" placeholder="مثال: خشونة الركبة اليمنى درجة ثانية"></label>
        <label class="field"><span>الخطة</span><input name="plan" value="${c ? esc(c.plan || '') : ''}" placeholder="علاج طبيعي، حقن، جراحة..."></label>
        <label class="field"><span>المتابعة القادمة</span><input name="next" type="date" value="${c && c.next ? esc(c.next) : ''}"></label>
        <p class="err" id="formErr" hidden></p>
        <div class="actions">
          <button class="btn clay" type="submit">${p ? 'حفظ التعديلات' : 'حفظ المريض'}</button>
          <button class="btn ghost" type="button" id="cancelBtn">إلغاء</button>
        </div>
      </form>
    `);
    const form = $('#pf');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = readForm(form);
      const errs = [];
      if (!String(f.name || '').trim()) errs.push('اكتب اسم المريض.');
      if (String(f.phone || '').trim() && !/^[0-9+\s-]{6,}$/.test(String(f.phone).trim())) errs.push('التليفون لازم يكون أرقام.');
      if (String(f.age || '').trim() && (!/^\d{1,3}$/.test(String(f.age).trim()) || Number(f.age) > 120)) errs.push('السن لازم رقم بين 0 و120.');
      if (!f.type) errs.push('اختار نوع الحالة.');
      if (errs.length) { showErr(form, errs); return; }
      if (p) {
        Store.updatePatient(id, f);
        renderAll();
        openPatient(id);
        toast('تم حفظ التعديلات.');
      } else {
        const r = Store.addPatient(f);
        state.q = ''; state.type = '';
        $('#ptSearch').value = '';
        renderAll();
        openPatient(r.patient.id);
        toast('تم حفظ المريض ' + r.patient.name);
      }
    });
  }

  function openVisitForm(id) {
    const p = patientById(id);
    if (!p) return;
    const cs = openCasesOf(id).length ? openCasesOf(id) : casesOf(id);
    showSheet(`
      <button class="close" id="sheetClose">إغلاق</button>
      <h2>زيارة جديدة</h2>
      <div class="meta">${esc(p.name)} — الزيارة بتتسجل على الحالة، والرسوم المحصلة بتدخل في حساب الإيراد.</div>
      <form id="vf" class="form" novalidate>
        <div class="grid2 tight">
          <label class="field"><span>التاريخ *</span><input name="date" type="date" value="${todayISO()}"></label>
          <label class="field"><span>نوع الزيارة</span><select name="kind">${kindOptions('followup')}</select></label>
        </div>
        <div class="grid2 tight">
          <label class="field"><span>الحالة</span><select name="caseId">
            ${cs.length ? cs.map(c => `<option value="${c.id}">${esc(typeOf(c.type).name)} — ${esc(c.dx || 'بدون تشخيص')}</option>`).join('') : '<option value="">بدون حالة</option>'}
          </select></label>
          <label class="field"><span>الرسوم (ج.م) *</span><input name="fee" inputmode="numeric" value="250"></label>
        </div>
        <label class="field check"><input type="checkbox" name="paid" checked><span>الرسوم اتحصلت</span></label>
        <label class="field"><span>المتابعة القادمة بعد الزيارة</span><input name="next" type="date"></label>
        <p class="err" id="formErr" hidden></p>
        <div class="actions">
          <button class="btn clay" type="submit">تسجيل الزيارة</button>
          <button class="btn ghost" type="button" id="cancelBtn">إلغاء</button>
        </div>
      </form>
    `);
    const form = $('#vf');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = readForm(form);
      const errs = [];
      if (!f.date) errs.push('اختار تاريخ الزيارة.');
      if (!/^\d+$/.test(String(f.fee || '').trim())) errs.push('الرسوم لازم تكون رقم.');
      if (errs.length) { showErr(form, errs); return; }
      Store.addVisit(id, f);
      renderAll();
      openPatient(id);
      toast('تم تسجيل الزيارة.');
    });
  }

  function openApptForm(id) {
    const p = patientById(id);
    if (!p) return;
    showSheet(`
      <button class="close" id="sheetClose">إغلاق</button>
      <h2>موعد جديد</h2>
      <div class="meta">${esc(p.name)} — الموعد بيظهر في «مواعيد النهاردة» لما يجي يومه.</div>
      <form id="af" class="form" novalidate>
        <div class="grid2 tight">
          <label class="field"><span>التاريخ *</span><input name="date" type="date" value="${todayISO()}"></label>
          <label class="field"><span>الساعة</span><input name="time" type="time" value="18:00"></label>
        </div>
        <label class="field"><span>نوع الموعد</span><input name="kind" value="متابعة"></label>
        <p class="err" id="formErr" hidden></p>
        <div class="actions">
          <button class="btn clay" type="submit">حفظ الموعد</button>
          <button class="btn ghost" type="button" id="cancelBtn">إلغاء</button>
        </div>
      </form>
    `);
    const form = $('#af');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = readForm(form);
      if (!f.date) { showErr(form, ['اختار تاريخ الموعد.']); return; }
      Store.addAppointment(id, f);
      renderAll();
      openPatient(id);
      toast('تم حفظ الموعد.');
    });
  }

  /* ---------- wiring ---------- */

  function wire() {
    $('#ptSearch').addEventListener('input', e => { state.q = e.target.value; renderList(); });
    $('#typeChips').addEventListener('click', e => {
      const b = e.target.closest('.chip');
      if (!b) return;
      state.type = b.dataset.type || '';
      $$('#typeChips .chip').forEach(x => x.classList.toggle('on', x === b));
      renderList();
    });
    document.addEventListener('click', e => {
      const row = e.target.closest('.prow');
      if (row) { openPatient(Number(row.dataset.id)); return; }
      const openBtn = e.target.closest('[data-open]');
      if (openBtn) { openPatient(Number(openBtn.dataset.open)); return; }
    });
    $('#topAddBtn').addEventListener('click', () => openPatientForm());
    $('#drawer').addEventListener('click', e => { if (e.target.id === 'drawer') closeSheet(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
  }

  /* install */
  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferred = e;
    const b = $('#installBtn'); if (b) b.hidden = false;
    const h = $('#installHint'); if (h) h.textContent = 'التطبيق جاهز للتثبيت على الجهاز.';
  });
  window.addEventListener('appinstalled', () => {
    const h = $('#installHint'); if (h) h.textContent = 'تم تثبيت التطبيق على الجهاز.';
    const b = $('#installBtn'); if (b) b.hidden = true;
  });

  document.addEventListener('DOMContentLoaded', () => {
    Store.init();
    wire();
    renderAll();
    if (Store.memoryOnly()) {
      const h = $('#installHint');
      if (h) h.textContent = 'المتصفح مانع التخزين على الجهاز — التعديلات مش هتتحفظ بعد الإغلاق.';
    }
    const b = $('#installBtn');
    if (b) b.addEventListener('click', async () => {
      if (!deferred) {
        const h = $('#installHint');
        if (h) h.textContent = 'التثبيت من قائمة المتصفح: «إضافة إلى الشاشة الرئيسية».';
        return;
      }
      deferred.prompt();
      const { outcome } = await deferred.userChoice;
      const h = $('#installHint');
      if (h) h.textContent = outcome === 'accepted' ? 'بدأ التثبيت.' : 'تم إلغاء التثبيت.';
      deferred = null; b.hidden = true;
    });
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  });
})();
