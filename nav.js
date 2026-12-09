// @ts-check
/* عيادة الأمل — الهيدر والفوتر والقائمة المشتركة بين كل الصفحات */
(function () {
  const LINKS = [
    ['index.html', 'nav_home'],
    ['patients.html', 'nav_patients'],
    ['appointments.html', 'nav_appointments'],
    ['services.html', 'nav_services'],
    ['earnings.html', 'nav_money'],
    ['doctors.html', 'nav_doctor'],
    ['contact.html', 'nav_contact']
  ];
  const TABS = [
    ['index.html', 'nav_home_short'],
    ['patients.html', 'nav_patients_short'],
    ['appointments.html', 'nav_appt_short'],
    ['earnings.html', 'nav_money_short']
  ];

  function here() {
    const f = location.pathname.split('/').pop();
    return f ? f : 'index.html';
  }

  /* الشريط العلوي في كل صفحة بيقول الحقيقة: البيانات على الجهاز ده بس */
  function renderNotice() {
    const box = document.querySelector('.demo[role=note]');
    if (!box) return;
    const b = box.querySelector('b');
    const en = box.querySelector('.en');
    if (b) b.textContent = t('note_local_only');
    if (en) en.textContent = t('note_local_only_en');
  }

  function renderNav() {
    const cur = here();
    renderNotice();
    const nav = document.getElementById('navHost');
    if (nav) {
      nav.className = 'topbar';
      nav.innerHTML = `
        <div class="tb-in">
          <a class="tb-brand" href="index.html">
            <span class="tb-mark"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>
            <span><b>${t('app_name')}</b><i>${t('doc_name')}</i></span>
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
            <span class="m"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>
            <div><b>${t('app_name')}</b><span>${t('doc_name')}</span></div>
          </a>
          <nav>
            ${LINKS.map(([href, key]) => `<a href="${href}" class="${href === cur ? 'on' : ''}">${t(/** @type {any} */ (key))}</a>`).join('')}
          </nav>
          <button class="side-lang" id="langBtnSide" type="button">${t('lang_btn')}</button>
          <div class="foot">${t('foot_saved')}<br>${t('foot_offline')}</div>
        </div>`;
      const sb = document.getElementById('langBtnSide');
      if (sb) sb.addEventListener('click', () => { const w = /** @type {any} */ (window); if (w.toggleLang) w.toggleLang(); });
    }

    const tabs = document.getElementById('tabsHost');
    if (tabs) {
      tabs.className = 'tabs';
      tabs.innerHTML = TABS.map(([href, key]) => `<a href="${href}" class="${href === cur ? 'on' : ''}">${t(/** @type {any} */ (key))}</a>`).join('');
    }

    const foot = document.getElementById('footHost');
    if (foot) {
      foot.className = 'pagefoot';
      foot.innerHTML = `
        <div class="foot-links">${LINKS.map(([href, key]) => `<a href="${href}">${t(/** @type {any} */ (key))}</a>`).join('')}</div>
        <div class="foot-note">${t('foot_saved')} · ${t('foot_offline')}</div>`;
    }
  }

  /** @type {any} */ (window).renderNav = renderNav;
  document.addEventListener('DOMContentLoaded', renderNav);
})();
