// @ts-check
/* عيادة مِرقاة — الهيدر والفوتر والقائمة المشتركة بين كل الصفحات */
(function () {
  const LINKS = [
    ['index.html', 'nav_home', 'home'],
    ['patients.html', 'nav_patients', 'patients'],
    ['appointments.html', 'nav_appointments', 'calendar'],
    ['services.html', 'nav_services', 'grid'],
    ['earnings.html', 'nav_money', 'chart'],
    ['doctors.html', 'nav_doctor', 'doctor'],
    ['contact.html', 'nav_contact', 'phone']
  ];
  const TABS = [
    ['index.html', 'nav_home_short', 'home'],
    ['patients.html', 'nav_patients_short', 'patients'],
    ['appointments.html', 'nav_appt_short', 'calendar'],
    ['earnings.html', 'nav_money_short', 'chart']
  ];
  const ICONS = {
    home: '<path d="M4 11l8-7 8 7"/><path d="M6.5 10.5V20h11v-9.5"/>',
    patients: '<circle cx="9.5" cy="8" r="3.2"/><path d="M3.5 20c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6"/><path d="M16.5 5.6a2.9 2.9 0 0 1 0 5.5"/><path d="M18.5 20c0-2.6-.8-4.3-2.4-5.3"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3.5v3M16 3.5v3M3.5 10h17"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.7"/><rect x="13" y="4" width="7" height="7" rx="1.7"/><rect x="4" y="13" width="7" height="7" rx="1.7"/><rect x="13" y="13" width="7" height="7" rx="1.7"/>',
    chart: '<path d="M4 19.5V5"/><path d="M4 19.5h16"/><path d="M8 15.5l4-5.5 3 3 4-6"/>',
    doctor: '<circle cx="12" cy="7.6" r="3.4"/><path d="M5.2 20c0-3.6 3-6 6.8-6s6.8 2.4 6.8 6"/>',
    phone: '<path d="M5.2 4h3.6l1.9 4.6-2.3 1.5a11.5 11.5 0 0 0 5.5 5.5l1.5-2.3L20 15.2v3.6a2 2 0 0 1-2.2 2A16.2 16.2 0 0 1 3.2 6.2 2 2 0 0 1 5.2 4z"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>'
  };
  const PAGE_TITLE = {
    home: 'app_name',
    patients: 'patients_title',
    appointments: 'nav_appointments',
    services: 'nav_services',
    service: 'nav_services',
    earnings: 'nav_money',
    doctors: 'nav_doctor',
    contact: 'nav_contact',
    patient: 'patient_file'
  };

  function here() {
    const f = location.pathname.split('/').pop();
    return f ? f : 'index.html';
  }
  function icon(name) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }
  /** تاريخ النهاردة مكتوب بالعربي */
  function todayLine() {
    const lang = (document.documentElement.getAttribute('lang') || 'ar');
    const loc = lang === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn';
    try {
      return new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
    } catch (e) {
      return new Date().toLocaleDateString();
    }
  }

  /* شيل تنبيه التخزين من فوق كل صفحة — مكانه الفوتر وصفحة «عن التطبيق» */
  function clearTopNotice() {
    const boxes = document.querySelectorAll('main .demo[role=note]');
    for (let i = 0; i < boxes.length; i++) boxes[i].remove();
  }

  function renderPageHead() {
    const main = document.querySelector('main.page');
    if (!main) return;
    const old = document.getElementById('pageHead');
    if (old) old.remove();
    const page = document.body.dataset.page || 'home';
    const titleKey = PAGE_TITLE[page] || 'app_name';
    const head = document.createElement('div');
    head.className = 'pagehead';
    head.id = 'pageHead';
    const sub = page === 'home'
      ? `<span>${t('doc_name')}</span><span class="dot"></span><span>${t('app_specialty')}</span><span class="dot"></span><span>${todayLine()}</span>`
      : `<span>${t('doc_name')}</span><span class="dot"></span><span>${todayLine()}</span>`;
    head.innerHTML = `
      <div class="ph-main">
        <h1 data-i18n="${titleKey}">${t(/** @type {any} */ (titleKey))}</h1>
        <div class="ph-sub">${sub}</div>
      </div>
      <div class="ph-actions">
        <button class="btn" type="button" data-act="new-patient">${icon('plus')}<span data-i18n="quick_patient">${t('quick_patient')}</span></button>
      </div>`;
    main.insertBefore(head, main.firstChild);
    /* لو الصفحة فيها نفس العنوان جوه البانل، مش محتاجينه مرتين */
    const titleTxt = t(/** @type {any} */ (titleKey)).trim();
    const cands = main.querySelectorAll('h1[data-i18n],h2[data-i18n]');
    for (let i = 0; i < cands.length; i++) {
      if (head.contains(cands[i])) continue;
      if (cands[i].textContent.trim() === titleTxt) { cands[i].classList.add('hide'); break; }
    }
  }

  /* صفحة «عن التطبيق»: نفس كلام التخزين اللي كان فوق */
  function renderAbout() {
    const main = document.querySelector('main.page');
    if (!main) return;
    const page = document.body.dataset.page;
    const old = document.getElementById('aboutPanel');
    if (old) old.remove();
    if (page !== 'contact' && page !== 'doctors') return;
    const box = document.createElement('div');
    box.className = 'panel';
    box.id = 'aboutPanel';
    box.innerHTML = `
      <h2 data-i18n="about_title">${t('about_title')}</h2>
      <p class="hint" data-i18n="note_local_only">${t('note_local_only')}</p>
      <p class="hint" data-i18n="note_local_only_en">${t('note_local_only_en')}</p>
      <p class="hint" data-i18n="foot_saved">${t('foot_saved')}</p>
      <p class="hint" data-i18n="foot_offline">${t('foot_offline')}</p>`;
    main.appendChild(box);
  }

  function renderNav() {
    const cur = here();
    clearTopNotice();
    const nav = document.getElementById('navHost');
    if (nav) {
      nav.className = 'topbar';
      nav.innerHTML = `
        <div class="tb-in">
          <a class="tb-brand" href="index.html">
            <b>${t('app_name')}</b><i>${t('doc_name')}</i>
          </a>
          <nav class="tb-nav">
            ${LINKS.map(([href, key]) => `<a href="${href}" class="${href === cur ? 'on' : ''}">${t(/** @type {any} */ (key))}</a>`).join('')}
          </nav>
          <button class="tb-lang" id="langBtnTop" type="button">${t('lang_btn')}</button>
        </div>`;
      const b = document.getElementById('langBtnTop');
      if (b) b.addEventListener('click', () => { const w = /** @type {any} */ (window); if (w.toggleLang) w.toggleLang(); });
    }

    const side = document.getElementById('sideHost');
    if (side) {
      side.innerHTML = `
        <div class="side-inner">
          <a class="brand" href="index.html">
            <b>${t('app_name')}</b>
            <span>${t('doc_name')}</span>
          </a>
          <nav>
            ${LINKS.map(([href, key, ic]) => `<a href="${href}" class="${href === cur ? 'on' : ''}">${icon(ic)}<span>${t(/** @type {any} */ (key))}</span></a>`).join('')}
          </nav>
          <button class="side-lang" id="langBtnSide" type="button">${t('lang_btn')}</button>
          <div class="side-foot">${t('foot_saved')}<br>${t('foot_offline')}</div>
        </div>`;
      const sb = document.getElementById('langBtnSide');
      if (sb) sb.addEventListener('click', () => { const w = /** @type {any} */ (window); if (w.toggleLang) w.toggleLang(); });
    }

    const tabs = document.getElementById('tabsHost');
    if (tabs) {
      tabs.className = 'tabs';
      tabs.innerHTML = TABS.map(([href, key, ic]) => `<a href="${href}" class="${href === cur ? 'on' : ''}">${icon(ic)}<span>${t(/** @type {any} */ (key))}</span></a>`).join('');
    }

    const foot = document.getElementById('footHost');
    if (foot) {
      foot.className = 'pagefoot';
      foot.innerHTML = `
        <div class="foot-in">
          <div class="foot-links">${LINKS.map(([href, key]) => `<a href="${href}">${t(/** @type {any} */ (key))}</a>`).join('')}</div>
          <div class="foot-note"><span data-i18n="foot_demo">${t('foot_demo')}</span></div>
          <div class="foot-contact" style="margin-top:12px;display:flex;flex-direction:column;gap:8px;align-items:flex-start">
            <p style="margin:0;max-width:46ch;font-size:12.5px;line-height:1.6;opacity:.85">${(document.documentElement.lang === 'ar'
              ? 'الرقم اللي تحت بيوصل للمطوّر اللي عمل الديمو ده، مش للعيادة. ده موقع تجريبي ببيانات وهمية — من فضلك متبعتش بيانات مرضى أو حجوزات أو بيانات شخصية من خلاله.'
              : 'The number below reaches the developer who built this demo, not the clinic. This is a sample site with made-up data - please do not send patient, booking or personal details through it.')}</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
              <a href="https://wa.me/201063705088" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:7px;padding:9px 16px;border-radius:999px;background:#25D366;color:#fff;font-weight:600;text-decoration:none">${(document.documentElement.lang === 'ar' ? 'اسأل عن الديمو على واتساب' : 'Ask about this demo on WhatsApp')}</a>
              <a href="tel:+201063705088" dir="ltr" style="display:inline-flex;flex-direction:column;align-items:center;padding:7px 16px;border-radius:999px;border:1px solid currentColor;font-weight:600;text-decoration:none;line-height:1.15">
                <span>+20 106 370 5088</span>
                <span style="font-size:9.5px;font-weight:500;opacity:.7">${(document.documentElement.lang === 'ar' ? 'مطوّر الديمو' : 'demo developer')}</span>
              </a>
            </div>
          </div>
        </div>`;
    }

    renderPageHead();
    renderAbout();
  }

  /** @type {any} */ (window).renderNav = renderNav;
  document.addEventListener('DOMContentLoaded', renderNav);
})();
