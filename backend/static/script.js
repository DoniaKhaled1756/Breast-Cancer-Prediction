const API_URL = "/api/v1/cases/predict";

const groups = [
  {
    id: "mean",
    fields: [
      { key: "mean radius", ar: ["متوسط حجم الخلية", "متوسط نصف قطر الخلايا في العينة."], en: ["Average cell size", "Average radius of the cells in the sample."] },
      { key: "mean texture", ar: ["متوسط ملمس الخلية", "قياس يصف اختلاف درجات اللون والملمس داخل الخلايا."], en: ["Average cell texture", "Describes variation in shade and texture inside the cells."] },
      { key: "mean perimeter", ar: ["متوسط محيط الخلية", "متوسط طول الحدود الخارجية للخلايا."], en: ["Average cell perimeter", "Average length of the cells' outer boundary."] },
      { key: "mean area", ar: ["متوسط مساحة الخلية", "متوسط المساحة التي تشغلها الخلايا."], en: ["Average cell area", "Average area occupied by the cells."] },
      { key: "mean smoothness", ar: ["نعومة حدود الخلية", "قياس مدى انتظام أو نعومة حدود الخلايا."], en: ["Cell edge smoothness", "How regular or smooth the cell edges are."] },
      { key: "mean compactness", ar: ["تماسك شكل الخلية", "قياس يصف مدى تماسك شكل الخلايا."], en: ["Cell shape compactness", "How compact the shape of the cells is."] },
      { key: "mean concavity", ar: ["تقعر حدود الخلية", "قياس الانحناءات الداخلية في حدود الخلايا."], en: ["Cell edge concavity", "Measures the inward curves along the cell edges."] },
      { key: "mean concave points", ar: ["نقاط التقعر", "قياس عدد/درجة نقاط الانحناء الداخلي في حدود الخلايا."], en: ["Concave points", "Measures the number and degree of inward curve points on the cell edges."] },
      { key: "mean symmetry", ar: ["تماثل الخلية", "قياس مدى تماثل شكل الخلايا."], en: ["Cell symmetry", "How symmetrical the shape of the cells is."] },
      { key: "mean fractal dimension", ar: ["تفاصيل حدود الخلية", "قياس رياضي لتعقيد حدود الخلايا."], en: ["Cell edge detail", "A mathematical measure of how complex the cell edges are."] }
    ]
  },
  {
    id: "error",
    fields: [
      { key: "radius error", ar: ["تغير نصف القطر", "مقدار الاختلاف في قياس نصف القطر."], en: ["Radius variation", "How much the radius measurement varies."] },
      { key: "texture error", ar: ["تغير الملمس", "مقدار الاختلاف في قياس الملمس."], en: ["Texture variation", "How much the texture measurement varies."] },
      { key: "perimeter error", ar: ["تغير المحيط", "مقدار الاختلاف في قياس المحيط."], en: ["Perimeter variation", "How much the perimeter measurement varies."] },
      { key: "area error", ar: ["تغير المساحة", "مقدار الاختلاف في قياس المساحة."], en: ["Area variation", "How much the area measurement varies."] },
      { key: "smoothness error", ar: ["تغير النعومة", "مقدار الاختلاف في قياس نعومة الحدود."], en: ["Smoothness variation", "How much the edge smoothness measurement varies."] },
      { key: "compactness error", ar: ["تغير التماسك", "مقدار الاختلاف في قياس تماسك الشكل."], en: ["Compactness variation", "How much the shape compactness measurement varies."] },
      { key: "concavity error", ar: ["تغير التقعر", "مقدار الاختلاف في قياس تقعر الحدود."], en: ["Concavity variation", "How much the edge concavity measurement varies."] },
      { key: "concave points error", ar: ["تغير نقاط التقعر", "مقدار الاختلاف في قياس نقاط التقعر."], en: ["Concave points variation", "How much the concave points measurement varies."] },
      { key: "symmetry error", ar: ["تغير التماثل", "مقدار الاختلاف في قياس التماثل."], en: ["Symmetry variation", "How much the symmetry measurement varies."] },
      { key: "fractal dimension error", ar: ["تغير تفاصيل الحدود", "مقدار الاختلاف في قياس تعقيد الحدود."], en: ["Edge detail variation", "How much the edge complexity measurement varies."] }
    ]
  },
  {
    id: "worst",
    fields: [
      { key: "worst radius", ar: ["أكبر قياس لنصف القطر", "أعلى قيمة مسجلة لنصف قطر الخلية."], en: ["Largest radius", "The highest recorded cell radius."] },
      { key: "worst texture", ar: ["أعلى قياس للملمس", "أعلى قيمة مسجلة لاختلاف الملمس."], en: ["Highest texture value", "The highest recorded texture variation."] },
      { key: "worst perimeter", ar: ["أكبر قياس للمحيط", "أعلى قيمة مسجلة لمحيط الخلية."], en: ["Largest perimeter", "The highest recorded cell perimeter."] },
      { key: "worst area", ar: ["أكبر قياس للمساحة", "أعلى قيمة مسجلة لمساحة الخلية."], en: ["Largest area", "The highest recorded cell area."] },
      { key: "worst smoothness", ar: ["أعلى قياس للنعومة", "أعلى قيمة مسجلة لنعومة حدود الخلية."], en: ["Highest smoothness value", "The highest recorded cell edge smoothness."] },
      { key: "worst compactness", ar: ["أعلى قياس للتماسك", "أعلى قيمة مسجلة لتماسك شكل الخلية."], en: ["Highest compactness value", "The highest recorded cell shape compactness."] },
      { key: "worst concavity", ar: ["أعلى قياس للتقعر", "أعلى قيمة مسجلة لتقعر حدود الخلية."], en: ["Highest concavity value", "The highest recorded cell edge concavity."] },
      { key: "worst concave points", ar: ["أعلى قياس لنقاط التقعر", "أعلى قيمة مسجلة لنقاط التقعر."], en: ["Highest concave points value", "The highest recorded concave points value."] },
      { key: "worst symmetry", ar: ["أعلى قياس للتماثل", "أعلى قيمة مسجلة لتماثل الخلايا."], en: ["Highest symmetry value", "The highest recorded cell symmetry."] },
      { key: "worst fractal dimension", ar: ["أعلى قياس لتفاصيل الحدود", "أعلى قيمة مسجلة لتعقيد حدود الخلايا."], en: ["Highest edge detail value", "The highest recorded cell edge complexity."] }
    ]
  }
];

const i18n = {
  ar: {
    "nav.home": "الرئيسية",
    "nav.prediction": "التنبؤ",
    "nav.result": "النتيجة",
    "nav.about": "عن المشروع",
    "nav.start": "ابدئي الآن",
    "trust.one": "خصوصية البيانات",
    "trust.oneSub": "أدخلي بيانات العينة بنفسك",
    "trust.two": "تحليل ذكي",
    "trust.twoSub": "تصنيف آلي للقياسات",
    "trust.three": "واجهة سهلة",
    "trust.threeSub": "خطوات واضحة وبسيطة",
    "about.eyebrow": "عن BreastCare",
    "about.title": "التوعية تبدأ بالمعرفة",
    "about.text": "BreastCare واجهة تعليمية لمشروع OncoSense، تهدف إلى توضيح كيفية استخدام تقنيات تعلم الآلة في تصنيف بيانات قياسات عينات الثدي. صُممت التجربة لتكون سهلة وواضحة وتعرض نتيجة النموذج بطريقة مبسطة.",
    "about.point1": "واجهة سهلة الاستخدام",
    "about.point2": "تصنيف آلي للبيانات",
    "about.point3": "نتائج واضحة",
    "page.title": "BreastCare | تحليل عينة الثدي",
    "lang.switch": "English",
    "header.label": "خدمة تحليل تجريبية",
    "hero.eyebrow": "تحليل بيانات عينة الثدي",
    "hero.h1a": "خطوة أوضح لفهم",
    "hero.h1b": "نتيجة تحليل العينة",
    "hero.p": "أدخلي القياسات الموجودة في تقرير تحليل الخلايا، ثم اعرضي نتيجة التصنيف التي يقدمها النظام.",
    "hero.note1": "واجهة سهلة وواضحة",
    "hero.note2": "نتيجة فورية بعد إرسال البيانات",
    "notice.title": "قبل البدء",
    "notice.text": "هذه القياسات لا تُستنتج بالتخمين أو من الأعراض. يجب نقلها من تقرير تحليل العينة أو من المختص الذي جهّز بيانات الفحص. هذا الموقع نموذج تعليمي ولا يُستخدم لاتخاذ قرار طبي.",
    "form.eyebrow": "بيانات العينة",
    "form.title": "أدخلي قياسات العينة",
    "form.subtitle": "أكملي الحقول الثلاثين كما تظهر في تقرير القياسات.",
    "form.count": "30 قياسًا",
    "form.reset": "مسح البيانات",
    "form.submit": "عرض النتيجة",
    "form.sending": "جارٍ التحليل...",
    "form.placeholder": "اكتبي القيمة هنا",
    "progress": "تم إدخال {n} من {total}",
    "group.mean.title": "القياسات الأساسية",
    "group.mean.desc": "متوسط القياسات المسجلة للخلايا",
    "group.error.title": "مدى اختلاف القياسات",
    "group.error.desc": "مقدار التغير في القياسات المختلفة",
    "group.worst.title": "أعلى القياسات المسجلة",
    "group.worst.desc": "أكبر القيم التي تم تسجيلها في العينة",
    "help.aria": "شرح الحقل",
    "result.label": "نتيجة التصنيف",
    "result.status": "الحالة",
    "result.note": "النتيجة آلية وتعليمية فقط، ولا تُعد تشخيصًا طبيًا أو بديلًا عن رأي الطبيب.",
    "status.ready": "جاهز",
    "status.loading": "جارٍ التحليل",
    "status.done": "اكتمل التحليل",
    "status.failed": "تعذّر الإكمال",
    "state.idle.title": "في انتظار البيانات",
    "state.idle.text": "بعد إدخال القياسات وإرسالها، ستظهر نتيجة التصنيف هنا.",
    "state.loading.title": "جارٍ تحليل البيانات",
    "state.loading.text": "نراجع القياسات التي أدخلتِها، انتظري لحظات.",
    "state.benign.title": "التصنيف: حميد (Benign)",
    "state.benign.text": "صنّف النموذج البيانات المُدخلة ضمن الفئة الحميدة. هذه نتيجة آلية من نموذج تعليمي وليست تشخيصًا طبيًا، ويُفضّل دائمًا مراجعة الطبيب.",
    "state.malignant.title": "التصنيف: خبيث (Malignant)",
    "state.malignant.text": "صنّف النموذج البيانات المُدخلة ضمن الفئة الخبيثة. هذه نتيجة آلية من نموذج تعليمي وليست تشخيصًا طبيًا، ننصحك بمراجعة طبيب مختص لتقييم الحالة.",
    "state.unknown.title": "نتيجة التصنيف",
    "state.unknown.text": "وصلتنا نتيجة غير معروفة من النظام. حاولي مرة أخرى بعد قليل.",
    "state.error.title": "لم نتمكن من إظهار النتيجة",
    "err.invalid": "راجعي الحقول المميزة باللون الأحمر وتأكدي من إدخال أرقام صحيحة فقط.",
    "err.connect": "تعذّر الاتصال بالخدمة حاليًا. تأكدي من اتصالك بالإنترنت وحاولي مرة أخرى بعد قليل.",
    "err.generic": "حدث خطأ غير متوقع أثناء التحليل. حاولي مرة أخرى بعد قليل.",
    "steps.title": "طريقة الاستخدام",
    "steps.s1": "انقلي القياسات من تقرير العينة.",
    "steps.s2": "راجعي البيانات ثم اضغطي «عرض النتيجة».",
    "steps.s3": "ستظهر نتيجة التصنيف في هذه الصفحة.",
    "footer.left": "OncoSense · مشروع تصنيف بيانات عينة الثدي",
    "footer.right": "لأغراض تعليمية فقط"
  },
  en: {
    "nav.home": "Home",
    "nav.prediction": "Prediction",
    "nav.result": "Result",
    "nav.about": "About",
    "nav.start": "Get Started",
    "trust.one": "Data privacy",
    "trust.oneSub": "Enter your sample data",
    "trust.two": "Smart analysis",
    "trust.twoSub": "Automated measurement classification",
    "trust.three": "Easy experience",
    "trust.threeSub": "Clear and simple steps",
    "about.eyebrow": "ABOUT BREASTCARE",
    "about.title": "Awareness begins with knowledge",
    "about.text": "BreastCare is an educational interface for the OncoSense project. It demonstrates how machine-learning techniques can classify breast sample measurement data through a simple experience that presents the model output clearly.",
    "about.point1": "Easy-to-use interface",
    "about.point2": "Automated data classification",
    "about.point3": "Clear results",
    "page.title": "BreastCare | Breast Sample Analysis",
    "lang.switch": "العربية",
    "header.label": "Demo analysis service",
    "hero.eyebrow": "Breast sample data analysis",
    "hero.h1a": "A clearer way to understand",
    "hero.h1b": "your sample analysis result",
    "hero.p": "Enter the measurements from your cell analysis report, then view the classification result provided by the system.",
    "hero.note1": "Simple and clear interface",
    "hero.note2": "Instant result after you submit",
    "notice.title": "Before you start",
    "notice.text": "These measurements can't be guessed or worked out from symptoms. They must be copied from your sample analysis report or from the specialist who prepared your test data. This site is an educational model and must not be used to make medical decisions.",
    "form.eyebrow": "Sample data",
    "form.title": "Enter the sample measurements",
    "form.subtitle": "Complete all 30 fields exactly as they appear in your measurements report.",
    "form.count": "30 measurements",
    "form.reset": "Clear data",
    "form.submit": "View result",
    "form.sending": "Analyzing...",
    "form.placeholder": "Enter value",
    "progress": "{n} of {total} entered",
    "group.mean.title": "Core measurements",
    "group.mean.desc": "Average measurements recorded for the cells",
    "group.error.title": "Measurement variation",
    "group.error.desc": "How much the different measurements vary",
    "group.worst.title": "Highest recorded measurements",
    "group.worst.desc": "The largest values recorded in the sample",
    "help.aria": "Field explanation",
    "result.label": "Classification result",
    "result.status": "Status",
    "result.note": "This is an automated, educational result only. It is not a medical diagnosis or a substitute for a doctor's opinion.",
    "status.ready": "Ready",
    "status.loading": "Analyzing",
    "status.done": "Analysis complete",
    "status.failed": "Couldn't complete",
    "state.idle.title": "Waiting for data",
    "state.idle.text": "Once you enter the measurements and submit them, the classification result will appear here.",
    "state.loading.title": "Analyzing your data",
    "state.loading.text": "We're reviewing the measurements you entered. This will only take a moment.",
    "state.benign.title": "Classification: Benign",
    "state.benign.text": "The model classified the entered data as benign. This is an automated result from an educational model, not a medical diagnosis. Please always consult your doctor.",
    "state.malignant.title": "Classification: Malignant",
    "state.malignant.text": "The model classified the entered data as malignant. This is an automated result from an educational model, not a medical diagnosis. We recommend seeing a specialist doctor to evaluate your case.",
    "state.unknown.title": "Classification result",
    "state.unknown.text": "The system returned a result we don't recognize. Please try again in a moment.",
    "state.error.title": "We couldn't show the result",
    "err.invalid": "Please check the fields highlighted in red and make sure you've entered valid numbers only.",
    "err.connect": "We can't reach the service right now. Please check your internet connection and try again in a moment.",
    "err.generic": "Something unexpected went wrong during the analysis. Please try again in a moment.",
    "steps.title": "How to use",
    "steps.s1": "Copy the measurements from your sample report.",
    "steps.s2": "Review the values, then press “View result”.",
    "steps.s3": "The classification result will appear on this page.",
    "footer.left": "OncoSense · Breast sample data classification project",
    "footer.right": "For educational purposes only"
  }
};

const form = document.getElementById("predictionForm");
const groupContainer = document.getElementById("measurementGroups");
const submitButton = document.getElementById("submitBtn");
const resultCard = document.getElementById("resultCard");

let lang = "ar";
try { lang = localStorage.getItem("oncosense-lang") === "en" ? "en" : "ar"; } catch (e) {}

let resultState = { kind: "idle" };
let busy = false;

const t = key => (i18n[lang] && i18n[lang][key]) || key;

function fieldId(key) {
  return "field-" + key.replace(/[^a-z0-9]+/gi, "-");
}

function renderForm() {
  groups.forEach(group => {
    const section = document.createElement("section");
    const title = document.createElement("h3");
    title.className = "group-title";
    title.dataset.i18n = `group.${group.id}.title`;
    const description = document.createElement("p");
    description.className = "group-description";
    description.dataset.i18n = `group.${group.id}.desc`;
    const grid = document.createElement("div");
    grid.className = "field-grid";

    group.fields.forEach(field => {
      const id = fieldId(field.key);
      const wrapper = document.createElement("div");
      wrapper.className = "field";

      const row = document.createElement("div");
      row.className = "label-row";

      const label = document.createElement("label");
      label.htmlFor = id;
      label.dataset.field = field.key;
      label.dataset.part = "label";

      const help = document.createElement("button");
      help.type = "button";
      help.className = "help";
      help.textContent = "؟";
      help.setAttribute("aria-expanded", "false");
      help.dataset.i18nAria = "help.aria";

      const tip = document.createElement("span");
      tip.className = "tip";
      tip.setAttribute("role", "tooltip");
      tip.dataset.field = field.key;
      tip.dataset.part = "help";

      help.addEventListener("click", event => {
        event.stopPropagation();
        const open = !row.classList.contains("tip-open");
        closeTips();
        row.classList.toggle("tip-open", open);
        help.setAttribute("aria-expanded", String(open));
      });

      row.append(label, help, tip);

      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "decimal";
      input.name = field.key;
      input.id = id;
      input.autocomplete = "off";
      input.dataset.i18nPlaceholder = "form.placeholder";
      input.addEventListener("input", () => {
        input.classList.remove("invalid");
        updateProgress();
      });

      wrapper.append(row, input);
      grid.appendChild(wrapper);
    });

    section.append(title, description, grid);
    groupContainer.appendChild(section);
  });
}

function closeTips() {
  document.querySelectorAll(".label-row.tip-open").forEach(row => {
    row.classList.remove("tip-open");
    const btn = row.querySelector(".help");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
}
document.addEventListener("click", closeTips);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeTips(); });

function parseNumber(raw) {
  const normalized = raw
    .trim()
    .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0))
    .replace(/[\u066B\u066C,،]/g, ".");
  if (!/^\d*\.?\d+$|^\d+\.$/.test(normalized)) return NaN;
  return Number(normalized);
}

function updateProgress() {
  const inputs = [...form.querySelectorAll("input")];
  const completed = inputs.filter(input => input.value.trim() !== "").length;
  const percent = Math.round(completed / inputs.length * 100);
  document.getElementById("progressText").textContent =
    t("progress").replace("{n}", completed).replace("{total}", inputs.length);
  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("progressBar").style.width = percent + "%";
}

function renderResult() {
  const map = {
    idle:      { sym: "✳", cls: "",            status: "status.ready" },
    loading:   { sym: "…", cls: "is-loading",  status: "status.loading" },
    benign:    { sym: "✓", cls: "is-benign",   status: "status.done" },
    malignant: { sym: "!", cls: "is-malignant", status: "status.done" },
    unknown:   { sym: "✳", cls: "",            status: "status.done" },
    error:     { sym: "!", cls: "is-error",    status: "status.failed" }
  };
  const view = map[resultState.kind];
  resultCard.className = "result-card " + view.cls;
  document.getElementById("resultSymbol").textContent = view.sym;
  document.getElementById("resultTitle").textContent = t(`state.${resultState.kind}.title`);
  document.getElementById("resultText").textContent =
    resultState.kind === "error" ? t(resultState.messageKey) : t(`state.${resultState.kind}.text`);
  document.getElementById("requestStatus").textContent = t(view.status);
}

function renderSubmit() {
  submitButton.disabled = busy;
  submitButton.innerHTML = busy
    ? `<span>${t("form.sending")}</span>`
    : `<span>${t("form.submit")}</span><span class="arrow" aria-hidden="true">←</span>`;
}

function applyLanguage() {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t("page.title");

  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });

  const fieldMap = {};
  groups.forEach(g => g.fields.forEach(f => { fieldMap[f.key] = f; }));
  document.querySelectorAll("[data-field]").forEach(el => {
    const f = fieldMap[el.dataset.field];
    el.textContent = f[lang][el.dataset.part === "label" ? 0 : 1];
  });

  document.querySelectorAll(".help").forEach(btn => { btn.textContent = lang === "ar" ? "؟" : "?"; });
  document.getElementById("langBtnText").textContent = t("lang.switch");
  document.getElementById("langBtn").setAttribute("lang", lang === "ar" ? "en" : "ar");
  renderResult();
  renderSubmit();
  updateProgress();
}

document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  try { localStorage.setItem("oncosense-lang", lang); } catch (e) {}
  closeTips();
  applyLanguage();
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 4000);
}

function collectData() {
  const payload = {};
  let firstInvalid = null;
  for (const group of groups) {
    for (const field of group.fields) {
      const input = form.elements.namedItem(field.key);
      const value = parseNumber(input.value);
      if (!Number.isFinite(value)) {
        input.classList.add("invalid");
        if (!firstInvalid) firstInvalid = input;
      } else {
        payload[field.key] = value;
      }
    }
  }
  if (firstInvalid) {
    firstInvalid.scrollIntoView({ block: "center", behavior: "smooth" });
    firstInvalid.focus({ preventScroll: true });
    return null;
  }
  return payload;
}

function readPrediction(data) {
  const value = data.prediction ?? data.diagnosis ?? data.result ?? data.predicted_class ?? data.class;
  if (value === undefined || value === null) return "unknown";
  const label = String(value).trim().toLowerCase();
  if (label === "m" || label.includes("malignant")) return "malignant";
  if (label === "b" || label.includes("benign")) return "benign";
  return "unknown";
}

document.getElementById("resetBtn").addEventListener("click", () => {
  form.reset();
  form.querySelectorAll(".invalid").forEach(input => input.classList.remove("invalid"));
  resultState = { kind: "idle" };
  updateProgress();
  renderResult();
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (busy) return;

  const payload = collectData();
  if (!payload) { showToast(t("err.invalid")); return; }

  busy = true;
  resultState = { kind: "loading" };
  renderSubmit();
  renderResult();

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({features: payload})
    });
    if (!response.ok) throw new Error(response.status >= 502 ? "network" : "generic");
    const raw = await response.text();
    let data;
    try { data = raw ? JSON.parse(raw) : {}; } catch { throw new Error("generic"); }
    resultState = { kind: readPrediction(data) };
  } catch (error) {
    const isNetwork = error instanceof TypeError || error.message === "network";
    resultState = { kind: "error", messageKey: isNetwork ? "err.connect" : "err.generic" };
    showToast(t(resultState.messageKey));
  } finally {
    busy = false;
    renderSubmit();
    renderResult();
    if (window.matchMedia("(max-width: 850px)").matches) {
      resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

renderForm();
applyLanguage();
