/* عيادة الجزار — تعريفات الحالات + بيانات العينة
   بيانات العينة دي مش هي البيانات الحية: بتتحول لتخزين المتصفح أول مرة بس،
   وبعد كده كل حاجة بتتقرأ وتتكتب من التخزين. تقدر تمسحها من شاشة المرضى. */

const CASE_TYPES = {
  knee:       { name: 'ركبة',          color: '#2F6E8F', hint: 'خشونة، غضروف، رباط صليبي' },
  spine:      { name: 'عمود فقري',     color: '#7A5AA6', hint: 'انزلاق غضروفي، ديسك، آلام أسفل الظهر' },
  shoulder:   { name: 'كتف',           color: '#2E8B6F', hint: 'التهاب أوتار، خلع متكرر، كتف متجمدة' },
  fracture:   { name: 'كسور',          color: '#C4694A', hint: 'كسور الأطراف والتئام العظام' },
  sports:     { name: 'إصابات رياضية', color: '#B8862B', hint: 'تمزق أربطة، إجهاد مفرط' },
  replacement:{ name: 'تغيير مفصل',    color: '#8C3A5B', hint: 'تغيير ركبة أو مفصل فخذ' }
};
const SEVERITY = { 1: 'بسيطة', 2: 'متوسطة', 3: 'شديدة' };
const VISIT_KIND = { first: 'أول زيارة', followup: 'متابعة', procedure: 'إجراء' };
const STATUS = { active: 'نشطة', followup: 'تحت المتابعة', closed: 'مغلقة' };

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
    { id: 1, name: 'أحمد سيد عبد الحميد', phone: '01001234567', age: 54, sex: 'ذكر', since: '2024-03-11', job: 'موظف بنك',
      notes: 'سكر نوع ثاني — متابعة مع الباطنة. حساسية من البنسلين.' },
    { id: 2, name: 'منى إبراهيم الشاذلي', phone: '01112345678', age: 61, sex: 'أنثى', since: '2025-01-08', job: 'مدرسة',
      notes: 'خشونة الركبة اليمنى — بدأت العلاج التحفظي.' },
    { id: 3, name: 'كريم مصطفى فهمي', phone: '01223456789', age: 27, sex: 'ذكر', since: '2025-09-02', job: 'لاعب كرة قدم',
      notes: 'إصابة رباط صليبي أثناء المباراة — بعد الجراحة.' },
    { id: 4, name: 'هدى كمال الدين', phone: '01534567890', age: 48, sex: 'أنثى', since: '2024-11-19', job: 'صيدلانية',
      notes: 'ديسك أسفل الظهر — تجنب الجلوس الطويل.' },
    { id: 5, name: 'محمود عبد العال', phone: '01045678901', age: 39, sex: 'ذكر', since: '2025-06-27', job: 'نجار',
      notes: 'كسر الساق الأيسر — شريحة ومسامير، متابعة أسبوعية.' },
    { id: 6, name: 'سلمى رأفت حجازي', phone: '01156789012', age: 33, sex: 'أنثى', since: '2026-02-14', job: 'مصممة',
      notes: 'التهاب أوتار الكتف بسبب الكمبيوتر.' },
    { id: 7, name: 'عمر فتحي الجندي', phone: '01267890123', age: 67, sex: 'ذكر', since: '2024-08-05', job: 'متقاعد',
      notes: 'تغيير مفصل الركبة اليسرى — تمت الجراحة بنجاح.' },
    { id: 8, name: 'نور الدين حسن', phone: '01578901234', age: 22, sex: 'ذكر', since: '2026-01-21', job: 'طالب',
      notes: 'التواء كاحل متكرر من الجري.' },
    { id: 9, name: 'فاطمة السيد عوض', phone: '01089012345', age: 58, sex: 'أنثى', since: '2025-04-16', job: 'ربة منزل',
      notes: 'هشاشة عظام — متابعة كثافة العظام كل ٦ شهور.' },
    { id: 10, name: 'يوسف طارق الشرقاوي', phone: '01190123456', age: 45, sex: 'ذكر', since: '2026-03-02', job: 'مهندس',
      notes: 'انزلاق غضروفي عنقي — علاج طبيعي مع المتابعة.' }
  ].map(p => Object.assign({}, p, { addedAt: p.since + 'T09:00:00' }));

  const cases = [
    { id: 101, patientId: 1, type: 'knee',    severity: 2, opened: '2025-11-04', status: 'followup', next: shift(7),
      dx: 'خشونة الركبة اليمنى درجة ثانية', plan: 'حقن هيالورونيك + علاج طبيعي مرتين أسبوعياً' },
    { id: 102, patientId: 2, type: 'knee',    severity: 3, opened: '2025-01-08', status: 'active', next: shift(2),
      dx: 'خشونة الركبة اليسرى درجة ثالثة', plan: 'تقييم لتغيير المفصل بعد انتهاء الكورس الدوائي' },
    { id: 103, patientId: 3, type: 'sports',  severity: 3, opened: '2025-09-02', status: 'followup', next: shift(3),
      dx: 'إصلاح الرباط الصليبي الأمامي', plan: 'تأهيل ٤ شهور — المرحلة الثالثة الآن' },
    { id: 104, patientId: 4, type: 'spine',   severity: 2, opened: '2024-11-19', status: 'followup', next: shift(-4),
      dx: 'انزلاق غضروفي L4-L5', plan: 'علاج تحفظي + إرشادات جلوس وتمارين كور' },
    { id: 105, patientId: 5, type: 'fracture',severity: 2, opened: '2025-06-27', status: 'followup', next: shift(1),
      dx: 'كسر قصبة الساق الأيسر', plan: 'تثبيت داخلي — متابعة أشعة كل أسبوعين' },
    { id: 106, patientId: 6, type: 'shoulder',severity: 1, opened: '2026-02-14', status: 'followup', next: shift(10),
      dx: 'التهاب أوتار الكفة المدورة', plan: 'علاج طبيعي + تصحيح وضعية المكتب' },
    { id: 107, patientId: 7, type: 'replacement', severity: 3, opened: '2024-08-05', status: 'followup', next: shift(14),
      dx: 'خشونة متقدمة — تغيير مفصل الركبة اليسرى', plan: 'تمت الجراحة ٢٠٢٥/٠٣ — متابعة سنوية' },
    { id: 108, patientId: 8, type: 'sports',  severity: 1, opened: '2026-01-21', status: 'active', next: shift(0),
      dx: 'التواء الكاحل الخارجي المتكرر', plan: 'تأهيل توازن + دعامة أثناء الجري' },
    { id: 109, patientId: 9, type: 'fracture',severity: 2, opened: '2025-04-16', status: 'followup', next: shift(-2),
      dx: 'هشاشة عظام — كسر ضغطي بالفقرة', plan: 'كالسيوم وفيتامين د + متابعة كثافة العظام' },
    { id: 110, patientId: 10, type: 'spine',  severity: 2, opened: '2026-03-02', status: 'active', next: shift(5),
      dx: 'انزلاق غضروفي عنقي C5-C6', plan: 'علاج طبيعي + متابعة رنين بعد ٦ أسابيع' },
    { id: 111, patientId: 1, type: 'shoulder',severity: 1, opened: '2026-10-06', status: 'closed', next: null,
      dx: 'شد في عضلة الكتف بعد مجهود', plan: 'انتهى — تحسن كامل' },
    { id: 112, patientId: 2, type: 'spine',   severity: 1, opened: '2026-05-12', status: 'closed', next: null,
      dx: 'آلام أسفل الظهر الميكانيكية', plan: 'انتهى — تمارين منزلية' }
  ];

  /* الزيارات المسجلة — الإيراد بيتحسب من دي بس (المدفوعة) */
  const visitSeed = [
    { id: 1,  patientId: 1,  caseId: 101, m: 0,  day: 2,  fee: 400, paid: true,  kind: 'first' },
    { id: 2,  patientId: 1,  caseId: 101, m: 0,  day: 6,  fee: 250, paid: true,  kind: 'followup' },
    { id: 3,  patientId: 1,  caseId: 111, m: -3, day: 6,  fee: 400, paid: true,  kind: 'first' },
    { id: 4,  patientId: 2,  caseId: 102, m: -3, day: 21, fee: 400, paid: true,  kind: 'first' },
    { id: 5,  patientId: 2,  caseId: 102, m: 0,  day: 3,  fee: 250, paid: true,  kind: 'followup' },
    { id: 6,  patientId: 2,  caseId: 102, m: -1, day: 16, fee: 250, paid: false, kind: 'followup' },
    { id: 7,  patientId: 3,  caseId: 103, m: -4, day: 4,  fee: 500, paid: true,  kind: 'first' },
    { id: 8,  patientId: 3,  caseId: 103, m: -2, day: 15, fee: 300, paid: true,  kind: 'followup' },
    { id: 9,  patientId: 3,  caseId: 103, m: -1, day: 10, fee: 300, paid: true,  kind: 'followup' },
    { id: 10, patientId: 4,  caseId: 104, m: -3, day: 28, fee: 400, paid: true,  kind: 'first' },
    { id: 11, patientId: 4,  caseId: 104, m: 0,  day: 4,  fee: 250, paid: true,  kind: 'followup' },
    { id: 12, patientId: 5,  caseId: 105, m: -5, day: 30, fee: 450, paid: true,  kind: 'first' },
    { id: 13, patientId: 5,  caseId: 105, m: -2, day: 14, fee: 200, paid: true,  kind: 'followup' },
    { id: 14, patientId: 5,  caseId: 105, m: -4, day: 11, fee: 200, paid: true,  kind: 'followup' },
    { id: 15, patientId: 5,  caseId: 105, m: -1, day: 3,  fee: 200, paid: true,  kind: 'followup' },
    { id: 16, patientId: 6,  caseId: 106, m: -3, day: 8,  fee: 400, paid: true,  kind: 'first' },
    { id: 17, patientId: 6,  caseId: 106, m: 0,  day: 5,  fee: 250, paid: true,  kind: 'followup' },
    { id: 18, patientId: 7,  caseId: 107, m: -7, day: 19, fee: 400, paid: true,  kind: 'first' },
    { id: 19, patientId: 7,  caseId: 107, m: -1, day: 1,  fee: 250, paid: true,  kind: 'followup' },
    { id: 20, patientId: 8,  caseId: 108, m: -2, day: 13, fee: 350, paid: true,  kind: 'first' },
    { id: 21, patientId: 8,  caseId: 108, m: -1, day: 17, fee: 200, paid: false, kind: 'followup' },
    { id: 22, patientId: 9,  caseId: 109, m: -6, day: 9,  fee: 400, paid: true,  kind: 'first' },
    { id: 23, patientId: 9,  caseId: 109, m: -2, day: 20, fee: 250, paid: true,  kind: 'followup' },
    { id: 24, patientId: 10, caseId: 110, m: -4, day: 25, fee: 450, paid: true,  kind: 'first' },
    { id: 25, patientId: 10, caseId: 110, m: -2, day: 6,  fee: 250, paid: true,  kind: 'followup' },
    { id: 26, patientId: 10, caseId: 110, m: -1, day: 24, fee: 250, paid: true,  kind: 'followup' },
    { id: 27, patientId: 2,  caseId: 112, m: -5, day: 12, fee: 400, paid: true,  kind: 'first' }
  ];
  const visits = visitSeed.map(v => ({
    id: v.id, patientId: v.patientId, caseId: v.caseId, date: monthDay(v.m, v.day),
    fee: v.fee, paid: v.paid, kind: v.kind
  }));

  const appointments = [
    { id: 1, patientId: 8,  caseId: 108, date: shift(0), time: '17:30', kind: 'متابعة', status: 'confirmed' },
    { id: 2, patientId: 5,  caseId: 105, date: shift(0), time: '19:00', kind: 'أشعة متابعة', status: 'confirmed' },
    { id: 3, patientId: 2,  caseId: 102, date: shift(0), time: '20:00', kind: 'متابعة', status: 'confirmed' },
    { id: 4, patientId: 3,  caseId: 103, date: shift(1), time: '16:00', kind: 'تأهيل', status: 'confirmed' },
    { id: 5, patientId: 10, caseId: 110, date: shift(2), time: '17:00', kind: 'متابعة', status: 'confirmed' },
    { id: 6, patientId: 6,  caseId: 106, date: shift(4), time: '18:30', kind: 'متابعة', status: 'confirmed' }
  ];

  return { patients, cases, visits, appointments };
}
