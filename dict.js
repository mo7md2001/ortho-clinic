// @ts-check
/* عيادة الجزار — القاموس / El-Gazzar Clinic — dictionary
   كل نص في الواجهة له مفتاح واحد هنا، والقيمتين [عربي, إنجليزي] إجباريين.
   النوع Record<StrKey, [string, string]> معناه إن أي مفتاح ناقص أو لغة ناقصة
   بتطلع خطأ في tsc (--checkJs)، مش كلمة إنجليزي بتتسرب للصفحة العربي. */

/**
 * @typedef {'app_name'|'app_specialty'|'doc_title'|'lang_btn'
 * |'nav_today'|'nav_patients'|'nav_appointments'|'nav_money'
 * |'nav_home'|'nav_home_short'|'nav_patients_short'|'nav_appt_short'|'nav_money_short'|'nav_services'|'nav_doctor'|'nav_contact'
 * |'home_intro'|'home_pages'|'home_pages_hint'|'home_actions'
 * |'card_patients_desc'|'card_appts_desc'|'card_services_desc'|'card_money_desc'|'card_doctor_desc'|'card_contact_desc'
 * |'upcoming_title'|'upcoming_hint'|'service_patients'|'service_none'|'patient_missing'|'doctor_note'|'contact_title'|'contact_body'|'back_patients'
 * |'foot_saved'|'foot_offline'|'h1_today'
 * |'install_hint'|'install_btn'|'install_ready'|'install_done'|'install_menu'|'install_started'|'install_cancelled'|'install_blocked'
 * |'stat_today'|'stat_active'|'stat_due'|'stat_money'|'stat_money_label'|'stat_money_ctx'|'patient_file'|'about_title'
 * |'today_title'|'today_hint'|'overdue_title'|'overdue_hint'
 * |'cases_title'|'cases_hint'|'patients_title'|'patients_hint'
 * |'money_title'|'money_hint'|'money_this_month'|'money_last_month'|'money_total'|'money_unpaid'|'money_recent'
 * |'activity_title'|'activity_hint'|'search_ph'|'chip_all'|'file_btn'
 * |'empty_today'|'empty_overdue'|'empty_patients'|'empty_visits'|'empty_activity'|'empty_cases'|'empty_appts'|'no_results'
 * |'count_patients'|'count_cases'|'count_appts'|'count_open_cases'
 * |'count_patients_one'|'count_cases_one'|'count_appts_one'|'count_open_cases_one'|'years_one'|'stat_money_ctx_one'
 * |'month_1'|'month_2'|'month_3'|'month_4'|'month_5'|'month_6'|'month_7'|'month_8'|'month_9'|'month_10'|'month_11'|'month_12'
 * |'due_late'|'due_today'|'due_in'|'due_none'|'years'|'no_phone'
 * |'act_visit'|'act_new_patient'|'paid'|'unpaid'
 * |'add_patient_btn'|'clear_btn'|'clear_armed'|'restore_btn'|'saved_note'
 * |'export_btn'|'import_btn'|'import_confirm_title'|'import_confirm_meta'|'import_replace'|'import_cancel'
 * |'delta_up'|'delta_down'|'delta_same'|'delta_first'|'delta_none'
 * |'toast_cleared'|'toast_restored'|'toast_saved_patient'|'toast_saved_edit'|'toast_deleted'|'toast_visit'|'toast_visit_edit'|'toast_visit_deleted'|'toast_appt'|'toast_exported'|'toast_imported'|'toast_import_failed'
 * |'close'|'edit_btn'|'add_visit_btn'|'new_appt_btn'|'delete_patient_btn'|'delete_armed'
 * |'phone'|'notes'|'collected_from'|'cases_heading'|'visits_heading'|'upcoming_heading'
 * |'next_followup'|'plan_label'|'no_dx'|'patient_since'
 * |'visit_edit'|'visit_delete'|'visit_delete_armed'
 * |'doc_name'|'quick_patient'|'quick_appt'|'quick_visit'|'quick_money'
 * |'chase_btn'|'chase_title'|'chase_call'|'chase_wa'|'chase_hint'
 * |'pick_appt'|'pick_visit'|'f_patient'|'continue_btn'|'visit_btn'|'demo_form_note'|'demo_export_note'
 * |'new_patient_title'|'edit_patient_title'|'form_new_meta'|'form_edit_meta'
 * |'f_name'|'f_name_ph'|'f_phone'|'f_age'|'f_sex'|'f_male'|'f_female'|'f_job'|'f_optional'|'f_notes'|'f_notes_ph'
 * |'sec_case'|'f_type'|'f_severity'|'f_dx'|'f_dx_ph'|'f_plan'|'f_plan_ph'|'f_next'
 * |'save_patient'|'save_edits'|'cancel'
 * |'err_name'|'err_phone'|'err_age'|'err_type'|'err_date'|'err_fee'|'err_appt_date'
 * |'visit_title'|'edit_visit_title'|'visit_meta'|'f_date'|'f_visit_kind'|'f_case'|'no_case'|'f_fee'|'f_paid'|'f_next_after'|'save_visit'
 * |'appt_title'|'appt_meta'|'f_time'|'f_appt_kind'|'save_appt'
 * |'type_knee'|'type_spine'|'type_shoulder'|'type_fracture'|'type_sports'|'type_replacement'
 * |'sev_1'|'sev_2'|'sev_3'|'kind_first'|'kind_followup'|'kind_procedure'
 * |'status_active'|'status_followup'|'status_closed'|'currency'
 * |'dash_money_title'|'dash_money_link'|'note_local_only'|'note_local_only_en'|'foot_demo'|'export_warn'} StrKey
 */

/** @type {Record<StrKey, [string, string]>} */
const STR = {
  app_name: ['عيادة مِرقاة — ديمو', 'Mirqat Clinic — Demo'],
  doc_name: ['د. سامي — طبيب افتراضي', 'Dr. Sami — fictional'],
  app_specialty: ['جراحة العظام والمفاصل', 'Orthopaedics & joints'],
  doc_title: ['عيادة الأمل — إدارة الحالات', 'Al Amal Clinic — Case management'],
  lang_btn: ['English', 'عربي'],

  nav_today: ['لوحة اليوم', 'Today'],
  nav_home: ['الرئيسية', 'Home'],
  nav_home_short: ['الرئيسية', 'Home'],
  nav_patients_short: ['المرضى', 'Patients'],
  nav_appt_short: ['المواعيد', 'Appts'],
  nav_money_short: ['الإيرادات', 'Money'],
  nav_services: ['الخدمات', 'Services'],
  nav_doctor: ['الطبيب', 'Doctor'],
  nav_contact: ['تواصل', 'Contact'],
  home_intro: ['نظام إدارة العيادة: المرضى والحالات، المتابعات والمواعيد، والإيرادات — كل حاجة محسوبة من اللي بتسجله.', 'Clinic management: patients and cases, follow-ups and appointments, and earnings — all computed from what you record.'],
  home_pages: ['كل قسم في صفحته', 'Every section on its own page'],
  home_pages_hint: ['اختار من الكروت أو من القائمة فوق.', 'Pick a card, or use the menu above.'],
  home_actions: ['الشغل اليومي', 'Daily work'],
  card_patients_desc: ['كل مريض وكل حالة بلون نوعها، مع البحث والفلتر.', 'Every patient and case, colour-coded by type, with search and filters.'],
  card_appts_desc: ['مواعيد النهاردة والمتابعات المتأخرة والمواعيد الجاية.', 'Today\u2019s appointments, overdue follow-ups and what is coming.'],
  card_services_desc: ['الحالات المفتوحة حسب النوع، وكل نوع في صفحته.', 'Open cases by type, each type on its own page.'],
  card_money_desc: ['المحصّل الشهر ده والشهر اللي فات، وآخر الزيارات.', 'This month and last month, and the latest visits.'],
  card_doctor_desc: ['بيانات الطبيب والتخصص.', 'The doctor and the specialty.'],
  card_contact_desc: ['بيانات التواصل — للعرض بس.', 'Contact details — for display only.'],
  upcoming_title: ['مواعيد جاية', 'Upcoming appointments'],
  upcoming_hint: ['كل المواعيد المسجلة بعد النهاردة.', 'Every appointment recorded after today.'],
  service_patients: ['الحالات المسجلة من النوع ده', 'Recorded cases of this type'],
  service_none: ['مفيش حالات مسجلة من النوع ده.', 'No cases of this type recorded.'],
  patient_missing: ['مفيش مريض بالرقم ده. ارجع لقائمة المرضى.', 'No patient with that id. Go back to the patients list.'],
  doctor_note: ['الطبيب والتخصص كما هما في بيانات العيادة.', 'The doctor and specialty as recorded in the clinic data.'],
  contact_title: ['تواصل', 'Contact'],
  contact_body: ['دي نسخة تجريبية للعرض — مفيش أرقام تواصل حقيقية هنا. الأرقام اللي في بيانات العينة وهمية.', 'This is a demo build — there are no real contact numbers here. The numbers in the sample data are placeholders.'],
  back_patients: ['رجوع للمرضى', 'Back to patients'],
  nav_patients: ['المرضى والحالات', 'Patients & cases'],
  nav_appointments: ['المواعيد', 'Appointments'],
  nav_money: ['الإيرادات', 'Earnings'],
  foot_saved: ['بياناتك محفوظة على الجهاز', 'Your data is saved on this device'],
  foot_offline: ['وتعمل بدون إنترنت بعد أول فتح', 'Works offline after the first visit'],
  h1_today: ['لوحة اليوم', 'Today'],

  install_hint: ['ثبّت التطبيق على الموبايل أو الكمبيوتر للعمل بدون إنترنت', 'Install the app on your phone or computer to work offline'],
  install_btn: ['تثبيت التطبيق', 'Install app'],
  install_ready: ['التطبيق جاهز للتثبيت على الجهاز.', 'The app is ready to install.'],
  install_done: ['تم تثبيت التطبيق على الجهاز.', 'The app is installed.'],
  install_menu: ['التثبيت من قائمة المتصفح: «إضافة إلى الشاشة الرئيسية».', 'Install from the browser menu: "Add to Home screen".'],
  install_started: ['بدأ التثبيت.', 'Installation started.'],
  install_cancelled: ['تم إلغاء التثبيت.', 'Installation cancelled.'],
  install_blocked: ['المتصفح مانع التخزين على الجهاز — التعديلات مش هتتحفظ بعد الإغلاق.', 'The browser is blocking storage — changes will not be saved after closing.'],

  stat_today: ['مواعيد النهاردة', "Appointments today"],
  stat_active: ['حالات مفتوحة', 'Open cases'],
  stat_due: ['متابعات متأخرة', 'Overdue follow-ups'],
  stat_money: ['ج.م محصلة في {month} من {n} زيارة', 'EGP collected in {month} from {n} visits'],
  stat_money_label: ['محصّل الشهر ده', 'Collected this month'],
  stat_money_ctx: ['من {n} زيارة مدفوعة في {month}', 'from {n} paid visits in {month}'],
  stat_money_ctx_one: ['من {n} زيارة مدفوعة في {month}', 'from {n} paid visit in {month}'],
  patient_file: ['ملف المريض', 'Patient file'],
  about_title: ['عن التطبيق', 'About this app'],

  today_title: ['مواعيد النهاردة', "Today's appointments"],
  today_hint: ['المواعيد المسجلة بتاريخ النهاردة، بالترتيب. تضيف موعد من ملف المريض.', 'Appointments recorded for today, in order. Add one from a patient file.'],
  overdue_title: ['متابعات متأخرة', 'Overdue follow-ups'],
  overdue_hint: ['حالات لسه مفتوحة وعدّت تاريخ المتابعة بتاعها.', 'Open cases whose follow-up date has passed.'],

  cases_title: ['الحالات المفتوحة حسب النوع', 'Open cases by type'],
  cases_hint: ['كل حالة لسه مفتوحة محسوبة على نوعها، من البيانات المسجلة فعلاً.', 'Every open case counted by its type, from the recorded data.'],

  patients_title: ['المرضى والحالات', 'Patients & cases'],
  patients_hint: ['كل حالة بلون نوعها، وكل ما زادت الشدة زاد وضوح اللون. دوس على أي مريض تشوف ملفه وزياراته.', 'Each case takes its type colour; the stronger the severity, the more solid the colour. Tap a patient to open their file and visits.'],

  money_title: ['الإيرادات', 'Earnings'],
  money_hint: ['المحصّل بيتحسب من الزيارات المسجلة «مدفوعة» بس — مفيش رقم بيتكتب بإيدك.', 'Collected is summed only from visits marked paid — no figure is typed in by hand.'],
  money_this_month: ['الشهر الحالي', 'This month'],
  money_last_month: ['الشهر اللي فات', 'Last month'],
  money_total: ['إجمالي محصل من أول تسجيل', 'Total collected since the first record'],
  money_unpaid: ['زيارات لسه غير محصلة', 'Visits not collected yet'],
  money_recent: ['آخر الزيارات', 'Recent visits'],

  delta_up: ['أعلى من الشهر اللي فات بنسبة {pct}% (زيادة {amount}).', 'Up {pct}% on last month (+{amount}).'],
  delta_down: ['أقل من الشهر اللي فات بنسبة {pct}% (نقص {amount}).', 'Down {pct}% on last month (−{amount}).'],
  delta_same: ['نفس إيراد الشهر اللي فات.', 'Same as last month.'],
  delta_first: ['أول شهر فيه تحصيل مسجل.', 'First month with recorded collections.'],
  delta_none: ['مفيش زيارات محصلة مسجلة في الشهرين.', 'No collected visits in either month.'],

  activity_title: ['آخر الحركة', 'Recent activity'],
  activity_hint: ['أحدث الزيارات والمرضى اللي اتسجلوا في العيادة.', 'The newest visits and patient files recorded in the clinic.'],

  search_ph: ['ابحث بالاسم أو التليفون', 'Search by name or phone'],
  chip_all: ['كل الحالات', 'All cases'],
  file_btn: ['الملف', 'File'],

  quick_patient: ['مريض جديد', 'New patient'],
  quick_appt: ['حجز موعد', 'Book appointment'],
  quick_visit: ['تسجيل زيارة', 'Record a visit'],
  quick_money: ['الإيرادات', 'Earnings'],
  chase_btn: ['تواصل', 'Contact'],
  chase_title: ['متابعة المريض', 'Follow up'],
  chase_call: ['اتصال', 'Call'],
  chase_wa: ['واتساب', 'WhatsApp'],
  chase_hint: ['بعد المكالمة سجّل الزيارة أو غيّر تاريخ المتابعة من ملف المريض.', 'After the call, record the visit or change the follow-up date in the patient file.'],
  pick_appt: ['تحجز موعد لمين؟', 'Book an appointment for'],
  pick_visit: ['تسجل زيارة لمين؟', 'Record a visit for'],
  f_patient: ['المريض', 'Patient'],
  continue_btn: ['كمّل', 'Continue'],
  demo_form_note: ['بيتحفظ على الجهاز ده على طول بعد الحفظ.', 'Saved on this device as soon as you save.'],
  demo_export_note: ['ملف نسخة احتياطية كامل — سيب نسخة منه بره الجهاز.', 'A full backup file — keep a copy off this device.'],
  note_local_only: ['بيانات المرضى بتتحفظ على الجهاز ده بس — مفيش سيرفر ولا حساب.', 'Patient data is saved on this device only — no server, no account.'],
  foot_demo: ['نسخة تجريبية على بيانات نموذجية — كل اللي بيتسجل بيتحفظ في المتصفح ده بس.', 'A demo on sample data — everything recorded stays in this browser only.'],
  export_warn: ['الملف ده فيه بيانات مرضى — متشاركوش مع حد، ومسح بيانات المتصفح بيمسح كل حاجة.', 'This file holds patient data — do not share it, and clearing browser data deletes everything.'],
  note_local_only_en: ['Patient data is saved on this device only — no server, no account.', 'Patient data is saved on this device only — no server, no account.'],
  dash_money_title: ['إيراد الشهر مقابل الشهر اللي فات', 'This month vs last month'],
  dash_money_link: ['كل الزيارات والإيرادات', 'All visits and earnings'],
  visit_btn: ['زيارة', 'Visit'],

  empty_today: ['مفيش مواعيد مسجلة النهاردة. تضيف موعد من ملف المريض.', 'No appointments recorded for today. Add one from a patient file.'],
  empty_overdue: ['مفيش متابعات متأخرة دلوقتي.', 'No overdue follow-ups right now.'],
  empty_patients: ['مفيش مرضى مسجلين. اضغط «+ مريض جديد» وتضيف أول حالة، أو رجّع بيانات العينة من تحت.', 'No patients yet. Tap "+ New patient" to add the first case, or restore the sample data below.'],
  empty_visits: ['مفيش زيارات مسجلة.', 'No visits recorded.'],
  empty_activity: ['لسه مفيش حركة مسجلة.', 'No activity recorded yet.'],
  empty_cases: ['مفيش حالة مسجلة للمريض ده.', 'No case recorded for this patient.'],
  empty_appts: ['مفيش مواعيد قادمة.', 'No upcoming appointments.'],
  no_results: ['مفيش نتايج بالبحث ده.', 'No results for this search.'],

  count_patients: ['{n} مريض', '{n} patients'],
  count_patients_one: ['{n} مريض', '{n} patient'],
  count_cases: ['{n} حالة', '{n} cases'],
  count_cases_one: ['{n} حالة', '{n} case'],
  count_appts: ['{n} موعد', '{n} appointments'],
  count_appts_one: ['{n} موعد', '{n} appointment'],
  count_open_cases: ['{n} حالة مفتوحة', '{n} open cases'],
  count_open_cases_one: ['{n} حالة مفتوحة', '{n} open case'],

  month_1: ['يناير', 'January'],
  month_2: ['فبراير', 'February'],
  month_3: ['مارس', 'March'],
  month_4: ['أبريل', 'April'],
  month_5: ['مايو', 'May'],
  month_6: ['يونيو', 'June'],
  month_7: ['يوليو', 'July'],
  month_8: ['أغسطس', 'August'],
  month_9: ['سبتمبر', 'September'],
  month_10: ['أكتوبر', 'October'],
  month_11: ['نوفمبر', 'November'],
  month_12: ['ديسمبر', 'December'],

  due_late: ['متأخر {n} يوم', '{n} days late'],
  due_today: ['متابعة النهاردة', 'Follow-up today'],
  due_in: ['متابعة بعد {n} يوم', 'Follow-up in {n} days'],
  due_none: ['مفيش متابعة مطلوبة', 'No follow-up due'],
  years: ['{n} سنة', '{n} years'],
  years_one: ['{n} سنة', '{n} year'],
  no_phone: ['بدون تليفون', 'No phone'],

  act_visit: ['زيارة {kind} — {name}', '{kind} visit — {name}'],
  act_new_patient: ['ملف مريض جديد — {name}', 'New patient file — {name}'],
  paid: ['محصلة', 'collected'],
  unpaid: ['غير محصلة', 'not collected'],

  add_patient_btn: ['+ مريض جديد', '+ New patient'],
  clear_btn: ['مسح بيانات العينة والبدء نظيف', 'Clear the sample data and start clean'],
  clear_armed: ['متأكد؟ المسح بيشيل كل المرضى والزيارات', 'Sure? This removes every patient and visit'],
  restore_btn: ['استعادة بيانات العينة', 'Restore the sample data'],
  saved_note: ['البيانات كلها محفوظة على الجهاز ده (localStorage) وباقية بعد إعادة التحميل.', 'Everything is saved on this device (localStorage) and stays after a reload.'],

  export_btn: ['تصدير البيانات (JSON)', 'Export data (JSON)'],
  import_btn: ['استيراد ملف', 'Import a file'],
  import_confirm_title: ['استيراد ملف بيانات', 'Import a data file'],
  import_confirm_meta: ['الملف فيه {p} مريض و {v} زيارة. الاستيراد بيستبدل كل البيانات الحالية على الجهاز ده.', 'The file holds {p} patients and {v} visits. Importing replaces all the data currently on this device.'],
  import_replace: ['استبدال البيانات', 'Replace the data'],
  import_cancel: ['إلغاء', 'Cancel'],

  toast_cleared: ['تم مسح البيانات. ابدأ تضيف مرضاك.', 'Data cleared. Start adding your patients.'],
  toast_restored: ['رجّعت بيانات العينة.', 'Sample data restored.'],
  toast_saved_patient: ['تم حفظ المريض {name}', 'Saved patient {name}'],
  toast_saved_edit: ['تم حفظ التعديلات.', 'Changes saved.'],
  toast_deleted: ['تم حذف المريض وكل زياراته.', 'Patient and all their visits deleted.'],
  toast_visit: ['تم تسجيل الزيارة.', 'Visit recorded.'],
  toast_visit_edit: ['تم تعديل الزيارة.', 'Visit updated.'],
  toast_visit_deleted: ['تم حذف الزيارة.', 'Visit deleted.'],
  toast_appt: ['تم حفظ الموعد.', 'Appointment saved.'],
  toast_exported: ['تم تصدير ملف البيانات.', 'Data file exported.'],
  toast_imported: ['تم استيراد البيانات: {p} مريض.', 'Data imported: {p} patients.'],
  toast_import_failed: ['الملف مش ملف بيانات صالح.', 'That file is not a valid data file.'],

  close: ['إغلاق', 'Close'],
  edit_btn: ['تعديل البيانات', 'Edit details'],
  add_visit_btn: ['إضافة زيارة', 'Add visit'],
  new_appt_btn: ['موعد جديد', 'New appointment'],
  delete_patient_btn: ['حذف المريض', 'Delete patient'],
  delete_armed: ['متأكد؟ الحذف نهائي', 'Sure? This cannot be undone'],

  phone: ['التليفون', 'Phone'],
  notes: ['ملاحظات', 'Notes'],
  collected_from: ['محصل من المريض', 'Collected from this patient'],
  cases_heading: ['الحالات', 'Cases'],
  visits_heading: ['الزيارات', 'Visits'],
  upcoming_heading: ['مواعيد قادمة', 'Upcoming appointments'],
  next_followup: ['المتابعة القادمة: {date}', 'Next follow-up: {date}'],
  plan_label: ['الخطة: {plan}', 'Plan: {plan}'],
  no_dx: ['بدون تشخيص', 'No diagnosis'],
  patient_since: ['مريض من {date}', 'Patient since {date}'],

  visit_edit: ['تعديل', 'Edit'],
  visit_delete: ['حذف', 'Delete'],
  visit_delete_armed: ['تأكيد الحذف', 'Confirm delete'],

  new_patient_title: ['مريض جديد', 'New patient'],
  edit_patient_title: ['تعديل بيانات المريض', 'Edit patient'],
  form_new_meta: ['الاسم مطلوب. الباقي تقدر تكمله بعدين من ملف المريض.', 'The name is required. The rest can be filled in later from the patient file.'],
  form_edit_meta: ['عدّل اللي محتاج تعديله واحفظ.', 'Change what needs changing and save.'],

  f_name: ['اسم المريض *', 'Patient name *'],
  f_name_ph: ['الاسم بالكامل', 'Full name'],
  f_phone: ['التليفون', 'Phone'],
  f_age: ['السن', 'Age'],
  f_sex: ['النوع', 'Sex'],
  f_male: ['ذكر', 'Male'],
  f_female: ['أنثى', 'Female'],
  f_job: ['الوظيفة', 'Job'],
  f_optional: ['اختياري', 'Optional'],
  f_notes: ['ملاحظات طبية', 'Medical notes'],
  f_notes_ph: ['حساسية، أمراض مزمنة، أدوية', 'Allergies, chronic conditions, medication'],

  sec_case: ['الحالة', 'Case'],
  f_type: ['نوع الحالة', 'Case type'],
  f_severity: ['الشدة', 'Severity'],
  f_dx: ['التشخيص', 'Diagnosis'],
  f_dx_ph: ['مثال: خشونة الركبة اليمنى درجة ثانية', 'e.g. Grade 2 osteoarthritis, right knee'],
  f_plan: ['الخطة', 'Plan'],
  f_plan_ph: ['علاج طبيعي، حقن، جراحة...', 'Physiotherapy, injections, surgery...'],
  f_next: ['المتابعة القادمة', 'Next follow-up'],

  save_patient: ['حفظ المريض', 'Save patient'],
  save_edits: ['حفظ التعديلات', 'Save changes'],
  cancel: ['إلغاء', 'Cancel'],

  err_name: ['اكتب اسم المريض.', "Enter the patient's name."],
  err_phone: ['التليفون لازم يكون أرقام.', 'The phone must be digits.'],
  err_age: ['السن لازم رقم بين 0 و120.', 'Age must be a number between 0 and 120.'],
  err_type: ['اختار نوع الحالة.', 'Choose a case type.'],
  err_date: ['اختار تاريخ الزيارة.', 'Choose the visit date.'],
  err_fee: ['الرسوم لازم تكون رقم.', 'The fee must be a number.'],
  err_appt_date: ['اختار تاريخ الموعد.', 'Choose the appointment date.'],

  visit_title: ['زيارة جديدة', 'New visit'],
  edit_visit_title: ['تعديل زيارة', 'Edit visit'],
  visit_meta: ['{name} — الزيارة بتتسجل على الحالة، والرسوم المحصلة بتدخل في حساب الإيراد.', '{name} — the visit is recorded against the case, and a collected fee counts towards earnings.'],
  f_date: ['التاريخ *', 'Date *'],
  f_visit_kind: ['نوع الزيارة', 'Visit type'],
  f_case: ['الحالة', 'Case'],
  no_case: ['بدون حالة', 'No case'],
  f_fee: ['الرسوم (ج.م) *', 'Fee (EGP) *'],
  f_paid: ['الرسوم اتحصلت', 'Fee collected'],
  f_next_after: ['المتابعة القادمة بعد الزيارة', 'Next follow-up after this visit'],
  save_visit: ['تسجيل الزيارة', 'Record visit'],

  appt_title: ['موعد جديد', 'New appointment'],
  appt_meta: ['{name} — الموعد بيظهر في «مواعيد النهاردة» لما يجي يومه.', '{name} — the appointment shows under "Today\'s appointments" on its day.'],
  f_time: ['الساعة', 'Time'],
  f_appt_kind: ['نوع الموعد', 'Appointment type'],
  save_appt: ['حفظ الموعد', 'Save appointment'],

  type_knee: ['ركبة', 'Knee'],
  type_spine: ['عمود فقري', 'Spine'],
  type_shoulder: ['كتف', 'Shoulder'],
  type_fracture: ['كسور', 'Fractures'],
  type_sports: ['إصابات رياضية', 'Sports injuries'],
  type_replacement: ['تغيير مفصل', 'Joint replacement'],

  sev_1: ['بسيطة', 'Mild'],
  sev_2: ['متوسطة', 'Moderate'],
  sev_3: ['شديدة', 'Severe'],
  kind_first: ['أول زيارة', 'First visit'],
  kind_followup: ['متابعة', 'Follow-up'],
  kind_procedure: ['إجراء', 'Procedure'],
  status_active: ['نشطة', 'Active'],
  status_followup: ['تحت المتابعة', 'Under follow-up'],
  status_closed: ['مغلقة', 'Closed'],
  currency: ['ج.م', 'EGP']
};

/** @type {'ar'|'en'} */
let LANG = 'ar';

/** @param {'ar'|'en'} l */
function setLang(l) { LANG = l === 'en' ? 'en' : 'ar'; }
/** @returns {'ar'|'en'} */
function getLang() { return LANG; }

/**
 * @param {StrKey} key
 * @param {Record<string, string|number>} [vars]
 */
function t(key, vars) {
  /* إنجليزي بس: صيغة المفرد لما العدد 1 (1 appointment مش 1 appointments) */
  const k = (LANG === 'en' && vars && Number(vars.n) === 1 && STR[key + '_one']) ? key + '_one' : key;
  const entry = STR[k];
  if (!entry) return String(key);
  let out = entry[LANG === 'en' ? 1 : 0];
  if (vars) {
    Object.keys(vars).forEach(k => { out = out.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k])); });
  }
  return out;
}

/**
 * قيمة بيانات ممكن تكون نص واحد (اللي كتبه الدكتور) أو {ar, en} لبيانات العينة.
 * @param {any} v
 * @returns {string}
 */
function pick(v) {
  if (v == null) return '';
  if (typeof v === 'string' || typeof v === 'number') return String(v);
  if (typeof v === 'object') {
    const s = v[LANG];
    if (s) return String(s);
    return String(v.ar || v.en || '');
  }
  return '';
}

/**
 * @param {string} ar
 * @param {string} en
 * @returns {{ar: string, en: string}}
 */
function b(ar, en) { return { ar, en }; }
