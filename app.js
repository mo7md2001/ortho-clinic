/* عيادة الجزار — منطق الواجهة (المرحلة الأولى: الغلاف + المرضى والحالات) */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const money = n => n.toLocaleString('en-US') + ' ج.م';
  const byId = id => PATIENTS.find(p => p.id === id);
  const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dayDiff = iso => Math.round((new Date(iso) - new Date(todayISO())) / 86400000);
  const initials = n => n.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('');

  const state = { q: '', type: '' };

  function tag(c) {
    const t = CASE_TYPES[c.type];
    return `<span class="case-tag sev${c.severity}" style="background:${t.color}">${t.name}</span>`;
  }

  function stats() {
    const today = todayISO();
    const appts = APPOINTMENTS.filter(a => a.date === today).length;
    const open = CASES.filter(c => c.status !== 'closed').length;
    const due = CASES.filter(c => c.next && dayDiff(c.next) <= 7).length;
    const moneyPaid = VISITS.filter(v => v.paid).reduce((a, v) => a + v.fee, 0);
    $('#statToday').textContent = appts || APPOINTMENTS.filter(a => dayDiff(a.date) >= 0).length;
    $('#statActive').textContent = open;
    $('#statDue').textContent = due;
    $('#statMoney').textContent = moneyPaid.toLocaleString('en-US');
    $('#statMoneyUnit').textContent = 'ج.م محصلة من ' + VISITS.filter(v => v.paid).length + ' زيارة';
  }

  function legend() {
    $('#legend').innerHTML = Object.keys(CASE_TYPES).map(k => {
      const t = CASE_TYPES[k];
      return `<span><i style="background:${t.color}"></i>${t.name}</span>`;
    }).join('');
    $('#typeChips').innerHTML = '<button class="chip on" data-type="">كل الحالات</button>' +
      Object.keys(CASE_TYPES).map(k => `<button class="chip" data-type="${k}">${CASE_TYPES[k].name}</button>`).join('');
  }

  function patientCase(p) {
    const cases = CASES.filter(c => c.patientId === p.id);
    const open = cases.filter(c => c.status !== 'closed');
    const primary = (open[0] || cases[0]);
    const next = open.map(c => c.next).filter(Boolean).sort()[0];
    return { cases, open, primary, next };
  }

  function render() {
    const q = state.q.trim();
    const list = PATIENTS.filter(p => {
      const { open, primary } = patientCase(p);
      if (state.type && !open.some(c => c.type === state.type) && !(primary && primary.type === state.type)) return false;
      if (!q) return true;
      return (p.name + ' ' + p.phone + ' ' + p.notes).indexOf(q) > -1;
    });
    $('#ptCount').textContent = list.length + ' مريض';
    $('#plist').innerHTML = list.map(p => {
      const { open, next } = patientCase(p);
      const dd = next ? dayDiff(next) : null;
      const dueTxt = next ? (dd < 0 ? 'متأخر ' + Math.abs(dd) + ' يوم' : dd === 0 ? 'متابعة النهاردة' : 'متابعة بعد ' + dd + ' يوم') : 'مفيش متابعة مطلوبة';
      return `<div class="prow" data-id="${p.id}">
        <div class="av">${initials(p.name)}</div>
        <div class="who"><b>${p.name}</b><span>${p.age} سنة · ${p.phone} · ${open.length} حالة مفتوحة</span></div>
        <div class="tags">${open.slice(0, 2).map(tag).join('')}</div>
        <div class="due ${dd !== null && dd < 0 ? 'late' : ''}">${dueTxt}</div>
      </div>`;
    }).join('') || '<div class="panel">مفيش نتايج بالبحث ده.</div>';
  }

  function openPatient(id) {
    const p = byId(id);
    const cases = CASES.filter(c => c.patientId === id);
    const visits = VISITS.filter(v => v.patientId === id).sort((a, b) => b.date.localeCompare(a.date));
    const paid = visits.filter(v => v.paid).reduce((a, v) => a + v.fee, 0);
    $('#sheet').innerHTML = `
      <button class="close" id="sheetClose">إغلاق</button>
      <h2>${p.name}</h2>
      <div class="meta">${p.age} سنة · ${p.sex} · ${p.job} · مريض من ${p.since}</div>
      <div class="panel">
        <div class="kv"><span>التليفون</span><b>${p.phone}</b></div>
        <div class="kv"><span>ملاحظات</span><b style="text-align:left">${p.notes}</b></div>
        <div class="kv"><span>إجمالي محصل</span><b>${money(paid)}</b></div>
      </div>
      <div class="panel">
        <h2 style="margin-bottom:10px">الحالات</h2>
        ${cases.map(c => {
          const t = CASE_TYPES[c.type];
          return `<div style="border-inline-start:4px solid ${t.color};padding-inline-start:12px;margin-bottom:14px">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px">
              ${tag(c)}<span class="case-tag sev${c.severity}" style="background:${t.color}">${SEVERITY[c.severity]}</span>
              <span style="font-size:11.5px;color:var(--muted)">${STATUS[c.status]}</span>
            </div>
            <div style="font-size:13.5px"><b>${c.dx}</b></div>
            <div style="font-size:12.5px;color:var(--muted)">الخطة: ${c.plan}</div>
            ${c.next ? `<div style="font-size:12px;color:var(--clay);margin-top:3px">المتابعة القادمة: ${c.next}</div>` : ''}
          </div>`;
        }).join('')}
      </div>
      <div class="panel">
        <h2 style="margin-bottom:8px">الزيارات</h2>
        ${visits.map(v => `<div class="visit">
          <span class="d">${v.date}</span>
          <span class="k">${VISIT_KIND[v.kind]}</span>
          <span class="f ${v.paid ? '' : 'unpaid'}">${v.fee} ${v.paid ? '' : '(غير محصلة)'}</span>
        </div>`).join('')}
      </div>`;
    $('#drawer').classList.add('open');
    $('#sheetClose').addEventListener('click', () => $('#drawer').classList.remove('open'));
  }

  function wire() {
    $('#ptSearch').addEventListener('input', e => { state.q = e.target.value; render(); });
    $('#typeChips').addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      state.type = b.dataset.type;
      $$('#typeChips .chip').forEach(x => x.classList.toggle('on', x === b));
      render();
    });
    $('#plist').addEventListener('click', e => {
      const r = e.target.closest('.prow'); if (!r) return;
      openPatient(Number(r.dataset.id));
    });
    $('#drawer').addEventListener('click', e => { if (e.target.id === 'drawer') $('#drawer').classList.remove('open'); });
  }

  /* install */
  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferred = e;
    const b = $('#installBtn'); if (b) { b.hidden = false; }
    const h = $('#installHint'); if (h) h.textContent = 'التطبيق جاهز للتثبيت على الجهاز.';
  });
  window.addEventListener('appinstalled', () => {
    const h = $('#installHint'); if (h) h.textContent = 'تم تثبيت التطبيق على الجهاز.';
    const b = $('#installBtn'); if (b) b.hidden = true;
  });

  document.addEventListener('DOMContentLoaded', () => {
    stats(); legend(); wire(); render();
    const b = $('#installBtn');
    if (b) b.addEventListener('click', async () => {
      if (!deferred) { const h = $('#installHint'); if (h) h.textContent = 'التثبيت من قائمة المتصفح: «إضافة إلى الشاشة الرئيسية».'; return; }
      deferred.prompt();
      const { outcome } = await deferred.userChoice;
      const h = $('#installHint'); if (h) h.textContent = outcome === 'accepted' ? 'بدأ التثبيت.' : 'تم إلغاء التثبيت.';
      deferred = null; b.hidden = true;
    });
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  });
})();
