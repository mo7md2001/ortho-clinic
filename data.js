/* بيانات تجريبية لعيادة جراحة العظام — الحالات والزيارات للعرض */
const CASE_TYPES = {
  knee:       { name: 'ركبة',          color: '#2F6E8F', hint: 'خشونة، غضروف، رباط صليبي' },
  spine:      { name: 'عمود فقري',     color: '#7A5AA6', hint: 'انزلاق غضروفي، ديسك، آلام أسفل الظهر' },
  shoulder:   { name: 'كتف',           color: '#2E8B6F', hint: 'التهاب أوتار، خلع متكرر، كتف متجمدة' },
  fracture:   { name: 'كسور',          color: '#C4694A', hint: 'كسور الأطراف والتئام العظام' },
  sports:     { name: 'إصابات رياضية', color: '#B8862B', hint: 'تمزق أربطة، إجهاد مفرط' },
  replacement:{ name: 'تغيير مفصل',    color: '#8C3A5B', hint: 'تغيير ركبة أو مفصل فخذ' }
};
const SEVERITY = { 1: 'بسيطة', 2: 'متوسطة', 3: 'شديدة' };

const PATIENTS = [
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
];

const CASES = [
  { id: 101, patientId: 1, type: 'knee',    severity: 2, opened: '2025-11-04', status: 'followup', next: '2026-12-15',
    dx: 'خشونة الركبة اليمنى درجة ثانية', plan: 'حقن هيالورونيك + علاج طبيعي مرتين أسبوعياً' },
  { id: 102, patientId: 2, type: 'knee',    severity: 3, opened: '2025-01-08', status: 'active', next: '2026-12-10',
    dx: 'خشونة الركبة اليسرى درجة ثالثة', plan: 'تقييم لتغيير المفصل بعد انتهاء الكورس الدوائي' },
  { id: 103, patientId: 3, type: 'sports',  severity: 3, opened: '2025-09-02', status: 'followup', next: '2026-12-12',
    dx: 'إصلاح الرباط الصليبي الأمامي', plan: 'تأهيل ٤ شهور — المرحلة الثالثة الآن' },
  { id: 104, patientId: 4, type: 'spine',   severity: 2, opened: '2024-11-19', status: 'followup', next: '2026-12-20',
    dx: 'انزلاق غضروفي L4-L5', plan: 'علاج تحفظي + إرشادات جلوس وتمارين كور' },
  { id: 105, patientId: 5, type: 'fracture',severity: 2, opened: '2025-06-27', status: 'followup', next: '2026-12-11',
    dx: 'كسر قصبة الساق الأيسر', plan: 'تثبيت داخلي — متابعة أشعة كل أسبوعين' },
  { id: 106, patientId: 6, type: 'shoulder',severity: 1, opened: '2026-02-14', status: 'followup', next: '2026-12-18',
    dx: 'التهاب أوتار الكفة المدورة', plan: 'علاج طبيعي + تصحيح وضعية المكتب' },
  { id: 107, patientId: 7, type: 'replacement', severity: 3, opened: '2024-08-05', status: 'followup', next: '2026-12-22',
    dx: 'خشونة متقدمة — تغيير مفصل الركبة اليسرى', plan: 'تمت الجراحة ٢٠٢٥/٠٣ — متابعة سنوية' },
  { id: 108, patientId: 8, type: 'sports',  severity: 1, opened: '2026-01-21', status: 'active', next: '2026-12-09',
    dx: 'التواء الكاحل الخارجي المتكرر', plan: 'تأهيل توازن + دعامة أثناء الجري' },
  { id: 109, patientId: 9, type: 'fracture',severity: 2, opened: '2025-04-16', status: 'followup', next: '2026-12-28',
    dx: 'هشاشة عظام — كسر ضغطي بالفقرة', plan: 'كالسيوم وفيتامين د + متابعة كثافة العظام' },
  { id: 110, patientId: 10, type: 'spine',  severity: 2, opened: '2026-03-02', status: 'active', next: '2026-12-14',
    dx: 'انزلاق غضروفي عنقي C5-C6', plan: 'علاج طبيعي + متابعة رنين بعد ٦ أسابيع' },
  { id: 111, patientId: 1, type: 'shoulder',severity: 1, opened: '2026-10-06', status: 'closed', next: null,
    dx: 'شد في عضلة الكتف بعد مجهود', plan: 'انتهى — تحسن كامل' },
  { id: 112, patientId: 2, type: 'spine',   severity: 1, opened: '2026-05-12', status: 'closed', next: null,
    dx: 'آلام أسفل الظهر الميكانيكية', plan: 'انتهى — تمارين منزلية' }
];

/* الزيارات المسجلة — الإيرادات تُحسب منها فقط */
const VISITS = [
  { id: 1,  patientId: 1,  caseId: 101, date: '2026-10-12', fee: 400, paid: true,  kind: 'first' },
  { id: 2,  patientId: 1,  caseId: 101, date: '2026-11-09', fee: 250, paid: true,  kind: 'followup' },
  { id: 3,  patientId: 1,  caseId: 111, date: '2026-10-06', fee: 400, paid: true,  kind: 'first' },
  { id: 4,  patientId: 2,  caseId: 102, date: '2026-09-21', fee: 400, paid: true,  kind: 'first' },
  { id: 5,  patientId: 2,  caseId: 102, date: '2026-10-19', fee: 250, paid: true,  kind: 'followup' },
  { id: 6,  patientId: 2,  caseId: 102, date: '2026-11-16', fee: 250, paid: false, kind: 'followup' },
  { id: 7,  patientId: 3,  caseId: 103, date: '2026-08-04', fee: 500, paid: true,  kind: 'first' },
  { id: 8,  patientId: 3,  caseId: 103, date: '2026-09-15', fee: 300, paid: true,  kind: 'followup' },
  { id: 9,  patientId: 3,  caseId: 103, date: '2026-11-10', fee: 300, paid: true,  kind: 'followup' },
  { id: 10, patientId: 4,  caseId: 104, date: '2026-07-28', fee: 400, paid: true,  kind: 'first' },
  { id: 11, patientId: 4,  caseId: 104, date: '2026-10-27', fee: 250, paid: true,  kind: 'followup' },
  { id: 12, patientId: 5,  caseId: 105, date: '2026-06-30', fee: 450, paid: true,  kind: 'first' },
  { id: 13, patientId: 5,  caseId: 105, date: '2026-07-14', fee: 200, paid: true,  kind: 'followup' },
  { id: 14, patientId: 5,  caseId: 105, date: '2026-08-11', fee: 200, paid: true,  kind: 'followup' },
  { id: 15, patientId: 5,  caseId: 105, date: '2026-11-03', fee: 200, paid: true,  kind: 'followup' },
  { id: 16, patientId: 6,  caseId: 106, date: '2026-09-08', fee: 400, paid: true,  kind: 'first' },
  { id: 17, patientId: 6,  caseId: 106, date: '2026-11-24', fee: 250, paid: true,  kind: 'followup' },
  { id: 18, patientId: 7,  caseId: 107, date: '2026-05-19', fee: 400, paid: true,  kind: 'first' },
  { id: 19, patientId: 7,  caseId: 107, date: '2026-09-01', fee: 250, paid: true,  kind: 'followup' },
  { id: 20, patientId: 8,  caseId: 108, date: '2026-10-13', fee: 350, paid: true,  kind: 'first' },
  { id: 21, patientId: 8,  caseId: 108, date: '2026-11-17', fee: 200, paid: false, kind: 'followup' },
  { id: 22, patientId: 9,  caseId: 109, date: '2026-06-09', fee: 400, paid: true,  kind: 'first' },
  { id: 23, patientId: 9,  caseId: 109, date: '2026-10-20', fee: 250, paid: true,  kind: 'followup' },
  { id: 24, patientId: 10, caseId: 110, date: '2026-08-25', fee: 450, paid: true,  kind: 'first' },
  { id: 25, patientId: 10, caseId: 110, date: '2026-10-06', fee: 250, paid: true,  kind: 'followup' },
  { id: 26, patientId: 10, caseId: 110, date: '2026-11-24', fee: 250, paid: true,  kind: 'followup' },
  { id: 27, patientId: 2,  caseId: 112, date: '2026-05-12', fee: 400, paid: true,  kind: 'first' }
];

const APPOINTMENTS = [
  { id: 1, patientId: 8,  caseId: 108, date: '2026-12-09', time: '17:30', kind: 'متابعة', status: 'confirmed' },
  { id: 2, patientId: 2,  caseId: 102, date: '2026-12-10', time: '18:00', kind: 'متابعة', status: 'confirmed' },
  { id: 3, patientId: 5,  caseId: 105, date: '2026-12-11', time: '19:00', kind: 'أشعة متابعة', status: 'confirmed' },
  { id: 4, patientId: 3,  caseId: 103, date: '2026-12-12', time: '16:00', kind: 'تأهيل', status: 'confirmed' },
  { id: 5, patientId: 10, caseId: 110, date: '2026-12-14', time: '17:00', kind: 'متابعة', status: 'confirmed' }
];

const VISIT_KIND = { first: 'أول زيارة', followup: 'متابعة', procedure: 'إجراء' };
const STATUS = { active: 'نشطة', followup: 'تحت المتابعة', closed: 'مغلقة' };
