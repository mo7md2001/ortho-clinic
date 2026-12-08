/* عيادة الجزار — تعريفات الحالات + بيانات العينة
   بيانات العينة دي مش هي البيانات الحية: بتتحول لتخزين المتصفح أول مرة بس.
   كل نص فيها مكتوب بالعربي والإنجليزي عبر b(ar, en)، والواجهة بتختار اللغة. */

const CASE_TYPES = {
  knee:        { key: 'type_knee',        color: '#2F6E8F' },
  spine:       { key: 'type_spine',       color: '#7A5AA6' },
  shoulder:    { key: 'type_shoulder',    color: '#2E8B6F' },
  fracture:    { key: 'type_fracture',    color: '#C4694A' },
  sports:      { key: 'type_sports',      color: '#B8862B' },
  replacement: { key: 'type_replacement', color: '#8C3A5B' }
};
const SEVERITY_KEYS = { 1: 'sev_1', 2: 'sev_2', 3: 'sev_3' };
const VISIT_KIND_KEYS = { first: 'kind_first', followup: 'kind_followup', procedure: 'kind_procedure' };
const STATUS_KEYS = { active: 'status_active', followup: 'status_followup', closed: 'status_closed' };

/* العينة بتتحسب بالنسبة لتاريخ أول فتح، عشان اللوحة تبان حية النهاردة
   (مواعيد النهاردة، متابعة متأخرة، وإيراد الشهر ده والشهر اللي فات). */
function buildSeed() {
  const pad = n => String(n).padStart(2, '0');
  const isoOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const shift = n => { const d = new Date(today.getTime()); d.setDate(d.getDate() + n); return isoOf(d); };
  const monthDay = (off, day) => {
    const d = new Date(today.getFullYear(), today.getMonth() + off, 1);
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, last));
    if (off === 0 && d.getTime() > today.getTime()) d.setTime(today.getTime());
    return isoOf(d);
  };

  const patients = [
    { id: 1, name: b('أحمد سيد عبد الحميد', 'Ahmed Sayed Abdel Hamid'), phone: '01001234567', age: 54,
      sex: b('ذكر', 'Male'), since: '2024-03-11', job: b('موظف بنك', 'Bank employee'),
      notes: b('سكر نوع ثاني — متابعة مع الباطنة. حساسية من البنسلين.', 'Type 2 diabetes, followed by internal medicine. Penicillin allergy.') },
    { id: 2, name: b('منى إبراهيم الشاذلي', 'Mona Ibrahim El-Shazly'), phone: '01112345678', age: 61,
      sex: b('أنثى', 'Female'), since: '2025-01-08', job: b('مدرسة', 'Teacher'),
      notes: b('خشونة الركبة اليمنى — بدأت العلاج التحفظي.', 'Right knee osteoarthritis — started conservative treatment.') },
    { id: 3, name: b('كريم مصطفى فهمي', 'Karim Mostafa Fahmy'), phone: '01223456789', age: 27,
      sex: b('ذكر', 'Male'), since: '2025-09-02', job: b('لاعب كرة قدم', 'Football player'),
      notes: b('إصابة رباط صليبي أثناء المباراة — بعد الجراحة.', 'ACL injury during a match — after surgery.') },
    { id: 4, name: b('هدى كمال الدين', 'Hoda Kamal El-Din'), phone: '01534567890', age: 48,
      sex: b('أنثى', 'Female'), since: '2024-11-19', job: b('صيدلانية', 'Pharmacist'),
      notes: b('ديسك أسفل الظهر — تجنب الجلوس الطويل.', 'Lower back disc — avoid sitting for long stretches.') },
    { id: 5, name: b('محمود عبد العال', 'Mahmoud Abdel Aal'), phone: '01045678901', age: 39,
      sex: b('ذكر', 'Male'), since: '2025-06-27', job: b('نجار', 'Carpenter'),
      notes: b('كسر الساق الأيسر — شريحة ومسامير، متابعة أسبوعية.', 'Left leg fracture — plate and screws, weekly follow-up.') },
    { id: 6, name: b('سلمى رأفت حجازي', 'Salma Raafat Hegazy'), phone: '01156789012', age: 33,
      sex: b('أنثى', 'Female'), since: '2026-02-14', job: b('مصممة', 'Designer'),
      notes: b('التهاب أوتار الكتف بسبب الكمبيوتر.', 'Shoulder tendonitis from computer work.') },
    { id: 7, name: b('عمر فتحي الجندي', 'Omar Fathy El-Gendy'), phone: '01267890123', age: 67,
      sex: b('ذكر', 'Male'), since: '2024-08-05', job: b('متقاعد', 'Retired'),
      notes: b('تغيير مفصل الركبة اليسرى — تمت الجراحة بنجاح.', 'Left knee replacement — surgery went well.') },
    { id: 8, name: b('نور الدين حسن', 'Nour El-Din Hassan'), phone: '01578901234', age: 22,
      sex: b('ذكر', 'Male'), since: '2026-01-21', job: b('طالب', 'Student'),
      notes: b('التواء كاحل متكرر من الجري.', 'Recurrent ankle sprain from running.') },
    { id: 9, name: b('فاطمة السيد عوض', 'Fatma El-Sayed Awad'), phone: '01089012345', age: 58,
      sex: b('أنثى', 'Female'), since: '2025-04-16', job: b('ربة منزل', 'Homemaker'),
      notes: b('هشاشة عظام — متابعة كثافة العظام كل ٦ شهور.', 'Osteoporosis — bone density check every 6 months.') },
    { id: 10, name: b('يوسف طارق الشرقاوي', 'Youssef Tarek El-Sharkawy'), phone: '01190123456', age: 45,
      sex: b('ذكر', 'Male'), since: '2026-03-02', job: b('مهندس', 'Engineer'),
      notes: b('انزلاق غضروفي عنقي — علاج طبيعي مع المتابعة.', 'Cervical disc — physiotherapy with follow-up.') }
  ].map(p => Object.assign({}, p, { addedAt: p.since + 'T09:00:00' }));

  const cases = [
    { id: 101, patientId: 1, type: 'knee', severity: 2, opened: '2025-11-04', status: 'followup', next: shift(7),
      dx: b('خشونة الركبة اليمنى درجة ثانية', 'Grade 2 osteoarthritis, right knee'),
      plan: b('حقن هيالورونيك + علاج طبيعي مرتين أسبوعياً', 'Hyaluronic acid injections + physiotherapy twice a week') },
    { id: 102, patientId: 2, type: 'knee', severity: 3, opened: '2025-01-08', status: 'active', next: shift(2),
      dx: b('خشونة الركبة اليسرى درجة ثالثة', 'Grade 3 osteoarthritis, left knee'),
      plan: b('تقييم لتغيير المفصل بعد انتهاء الكورس الدوائي', 'Assess for joint replacement after the medication course') },
    { id: 103, patientId: 3, type: 'sports', severity: 3, opened: '2025-09-02', status: 'followup', next: shift(3),
      dx: b('إصلاح الرباط الصليبي الأمامي', 'Anterior cruciate ligament repair'),
      plan: b('تأهيل ٤ شهور — المرحلة الثالثة الآن', 'Four-month rehab — phase three now') },
    { id: 104, patientId: 4, type: 'spine', severity: 2, opened: '2024-11-19', status: 'followup', next: shift(-4),
      dx: b('انزلاق غضروفي L4-L5', 'L4-L5 disc herniation'),
      plan: b('علاج تحفظي + إرشادات جلوس وتمارين كور', 'Conservative treatment + sitting advice and core exercises') },
    { id: 105, patientId: 5, type: 'fracture', severity: 2, opened: '2025-06-27', status: 'followup', next: shift(1),
      dx: b('كسر قصبة الساق الأيسر', 'Left tibia fracture'),
      plan: b('تثبيت داخلي — متابعة أشعة كل أسبوعين', 'Internal fixation — X-ray every two weeks') },
    { id: 106, patientId: 6, type: 'shoulder', severity: 1, opened: '2026-02-14', status: 'followup', next: shift(10),
      dx: b('التهاب أوتار الكفة المدورة', 'Rotator cuff tendonitis'),
      plan: b('علاج طبيعي + تصحيح وضعية المكتب', 'Physiotherapy + desk posture correction') },
    { id: 107, patientId: 7, type: 'replacement', severity: 3, opened: '2024-08-05', status: 'followup', next: shift(14),
      dx: b('خشونة متقدمة — تغيير مفصل الركبة اليسرى', 'Advanced osteoarthritis — left knee replacement'),
      plan: b('تمت الجراحة ٢٠٢٥/٠٣ — متابعة سنوية', 'Surgery done 03/2025 — yearly follow-up') },
    { id: 108, patientId: 8, type: 'sports', severity: 1, opened: '2026-01-21', status: 'active', next: shift(0),
      dx: b('التواء الكاحل الخارجي المتكرر', 'Recurrent lateral ankle sprain'),
      plan: b('تأهيل توازن + دعامة أثناء الجري', 'Balance rehab + brace while running') },
    { id: 109, patientId: 9, type: 'fracture', severity: 2, opened: '2025-04-16', status: 'followup', next: shift(-2),
      dx: b('هشاشة عظام — كسر ضغطي بالفقرة', 'Osteoporosis — vertebral compression fracture'),
      plan: b('كالسيوم وفيتامين د + متابعة كثافة العظام', 'Calcium and vitamin D + bone density follow-up') },
    { id: 110, patientId: 10, type: 'spine', severity: 2, opened: '2026-03-02', status: 'active', next: shift(5),
      dx: b('انزلاق غضروفي عنقي C5-C6', 'C5-C6 cervical disc herniation'),
      plan: b('علاج طبيعي + متابعة رنين بعد ٦ أسابيع', 'Physiotherapy + MRI review in six weeks') },
    { id: 111, patientId: 1, type: 'shoulder', severity: 1, opened: '2026-10-06', status: 'closed', next: null,
      dx: b('شد في عضلة الكتف بعد مجهود', 'Shoulder muscle strain after exertion'),
      plan: b('انتهى — تحسن كامل', 'Closed — fully recovered') },
    { id: 112, patientId: 2, type: 'spine', severity: 1, opened: '2026-05-12', status: 'closed', next: null,
      dx: b('آلام أسفل الظهر الميكانيكية', 'Mechanical lower back pain'),
      plan: b('انتهى — تمارين منزلية', 'Closed — home exercises') }
  ];

  /* الزيارات المسجلة — الإيراد بيتحسب من دي بس (المدفوعة) */
  const visitSeed = [
    { id: 1, patientId: 1, caseId: 101, m: 0, day: 2, fee: 400, paid: true, kind: 'first' },
    { id: 2, patientId: 1, caseId: 101, m: 0, day: 6, fee: 250, paid: true, kind: 'followup' },
    { id: 3, patientId: 1, caseId: 111, m: -3, day: 6, fee: 400, paid: true, kind: 'first' },
    { id: 4, patientId: 2, caseId: 102, m: -3, day: 21, fee: 400, paid: true, kind: 'first' },
    { id: 5, patientId: 2, caseId: 102, m: 0, day: 3, fee: 250, paid: true, kind: 'followup' },
    { id: 6, patientId: 2, caseId: 102, m: -1, day: 16, fee: 250, paid: false, kind: 'followup' },
    { id: 7, patientId: 3, caseId: 103, m: -4, day: 4, fee: 500, paid: true, kind: 'first' },
    { id: 8, patientId: 3, caseId: 103, m: -2, day: 15, fee: 300, paid: true, kind: 'followup' },
    { id: 9, patientId: 3, caseId: 103, m: -1, day: 10, fee: 300, paid: true, kind: 'followup' },
    { id: 10, patientId: 4, caseId: 104, m: -3, day: 28, fee: 400, paid: true, kind: 'first' },
    { id: 11, patientId: 4, caseId: 104, m: 0, day: 4, fee: 250, paid: true, kind: 'followup' },
    { id: 12, patientId: 5, caseId: 105, m: -5, day: 30, fee: 450, paid: true, kind: 'first' },
    { id: 13, patientId: 5, caseId: 105, m: -2, day: 14, fee: 200, paid: true, kind: 'followup' },
    { id: 14, patientId: 5, caseId: 105, m: -4, day: 11, fee: 200, paid: true, kind: 'followup' },
    { id: 15, patientId: 5, caseId: 105, m: -1, day: 3, fee: 200, paid: true, kind: 'followup' },
    { id: 16, patientId: 6, caseId: 106, m: -3, day: 8, fee: 400, paid: true, kind: 'first' },
    { id: 17, patientId: 6, caseId: 106, m: 0, day: 5, fee: 250, paid: true, kind: 'followup' },
    { id: 18, patientId: 7, caseId: 107, m: -7, day: 19, fee: 400, paid: true, kind: 'first' },
    { id: 19, patientId: 7, caseId: 107, m: -1, day: 1, fee: 250, paid: true, kind: 'followup' },
    { id: 20, patientId: 8, caseId: 108, m: -2, day: 13, fee: 350, paid: true, kind: 'first' },
    { id: 21, patientId: 8, caseId: 108, m: -1, day: 17, fee: 200, paid: false, kind: 'followup' },
    { id: 22, patientId: 9, caseId: 109, m: -6, day: 9, fee: 400, paid: true, kind: 'first' },
    { id: 23, patientId: 9, caseId: 109, m: -2, day: 20, fee: 250, paid: true, kind: 'followup' },
    { id: 24, patientId: 10, caseId: 110, m: -4, day: 25, fee: 450, paid: true, kind: 'first' },
    { id: 25, patientId: 10, caseId: 110, m: -2, day: 6, fee: 250, paid: true, kind: 'followup' },
    { id: 26, patientId: 10, caseId: 110, m: -1, day: 24, fee: 250, paid: true, kind: 'followup' },
    { id: 27, patientId: 2, caseId: 112, m: -5, day: 12, fee: 400, paid: true, kind: 'first' }
  ];
  const visits = visitSeed.map(v => ({
    id: v.id, patientId: v.patientId, caseId: v.caseId, date: monthDay(v.m, v.day),
    fee: v.fee, paid: v.paid, kind: v.kind
  }));

  const appointments = [
    { id: 1, patientId: 8, caseId: 108, date: shift(0), time: '17:30', kind: b('متابعة', 'Follow-up'), status: 'confirmed' },
    { id: 2, patientId: 5, caseId: 105, date: shift(0), time: '19:00', kind: b('أشعة متابعة', 'Follow-up X-ray'), status: 'confirmed' },
    { id: 3, patientId: 2, caseId: 102, date: shift(0), time: '20:00', kind: b('متابعة', 'Follow-up'), status: 'confirmed' },
    { id: 4, patientId: 3, caseId: 103, date: shift(1), time: '16:00', kind: b('تأهيل', 'Rehab'), status: 'confirmed' },
    { id: 5, patientId: 10, caseId: 110, date: shift(2), time: '17:00', kind: b('متابعة', 'Follow-up'), status: 'confirmed' },
    { id: 6, patientId: 6, caseId: 106, date: shift(4), time: '18:30', kind: b('متابعة', 'Follow-up'), status: 'confirmed' }
  ];

  return { patients, cases, visits, appointments };
}
