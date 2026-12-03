export const FACEBOOK_URL = "https://www.facebook.com/share/1EC7QBZ72u/";
export const LESSON_PRICE = 6;
export const ORIGINAL_LESSON_PRICE = 8;

export type ProgramId = "quran" | "ijazah" | "arabic" | "islamic";
export type Audience = "all" | "children" | "adults";
export type PricingPlanId = "starter" | "balanced" | "intensive";
export type PricingPlan = {
  id: PricingPlanId;
  name: string;
  weeklySchedule: string;
  lessons: number;
  monthlyPrice: number;
  duration: number;
  description: string;
  features: { text: string; accent?: boolean }[];
  button: string;
  featured?: boolean;
};

// Monthly packages supplied in the user's reference cards. Prices apply to
// 30-minute lessons; longer custom lessons are quoted separately.
export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "باقة البداية",
    weeklySchedule: "حصة واحدة أسبوعياً",
    lessons: 4,
    monthlyPrice: 4 * LESSON_PRICE,
    duration: 30,
    description: "مناسبة للجدول المزدحم والمراجعة الأسبوعية",
    features: [
      { text: "معلمون ومعلمات مجازون يتحدثون الإنجليزية" },
      { text: "تقرير متابعة شهري ومرونة في المواعيد" },
    ],
    button: "ابدأ بحصة مجانية ثم اشترك",
  },
  {
    id: "balanced",
    name: "الباقة المتوازنة",
    weeklySchedule: "حصتان أسبوعياً",
    lessons: 8,
    monthlyPrice: 8 * LESSON_PRICE,
    duration: 30,
    description: "الخيار المثالي للتقدم المنتظم في الحفظ والتجويد",
    features: [
      { text: "تأسيس القراءة العربية والتجويد من الصفر" },
      { text: "تقارير تقييم دورية وشهادات اجتياز" },
      { text: "إمكانية تعويض الحصص المعتذر عنها", accent: true },
    ],
    button: "احجز حصتك التجريبية لهذه الباقة",
    featured: true,
  },
  {
    id: "intensive",
    name: "الباقة المكثفة",
    weeklySchedule: "3 حصص أسبوعياً",
    lessons: 12,
    monthlyPrice: 12 * LESSON_PRICE,
    duration: 30,
    description: "لإنجاز أسرع في ختم القرآن وتعلم اللغة العربية",
    features: [
      { text: "خطة حفظ ومراجعة تراكمية مخصصة" },
      { text: "تأهيل متكامل لنيل الإجازة بالسند المتصل" },
    ],
    button: "ابدأ بحصة مجانية ثم اشترك",
  },
];
export const lessonCount = (count: number) =>
  `${count} ${count >= 11 ? "حصة" : "حصص"}`;
export type Program = {
  id: ProgramId;
  title: string;
  english: string;
  description: string;
  label: string;
  audience: Audience[];
  topics: string[];
};

export const programs: Program[] = [
  {
    id: "quran",
    title: "تلاوة القرآن وأحكام التجويد",
    english: "QURAN & TAJWEED",
    description:
      "تعلم قراءة القرآن من البداية، تصحيح مخارج الحروف، تطبيق أحكام التجويد عملياً، وحفظ السور والأجزاء بإتقان.",
    label: "القرآن والتجويد",
    audience: ["children", "adults"],
    topics: [
      "تأسيس القراءة وتصحيح مخارج الحروف",
      "تطبيق أحكام التجويد أثناء التلاوة",
      "خطة للحفظ والمراجعة تناسب مستواك",
    ],
  },
  {
    id: "ijazah",
    title: "برنامج الإجازة بالسند المتصل",
    english: "QURAN IJAZAH",
    description:
      "تسميع ومراجعة متقنة للقرآن الكريم على يد مجازين لإتمام الختمة ونيل الإجازة وفق الضوابط الشرعية والفنية.",
    label: "إجازة القرآن",
    audience: ["adults"],
    topics: [
      "تقييم التلاوة والحفظ قبل بدء المسار",
      "تسميع ومراجعة القرآن على يد مجازين",
      "الإعداد لختمة الإجازة وفق شروطها",
    ],
  },
  {
    id: "arabic",
    title: "اللغة العربية",
    english: "ARABIC LANGUAGE",
    description:
      "لغة القرآن أقرب إليك. مسار متدرّج يجمع القراءة والكتابة والمحادثة وفهم النصوص.",
    label: "من البداية إلى الإتقان",
    audience: ["children", "adults"],
    topics: [
      "الحروف والقراءة والكتابة للمبتدئين",
      "بناء المفردات وممارسة المحادثة",
      "فهم التراكيب والنصوص العربية",
    ],
  },
  {
    id: "islamic",
    title: "الدراسات الإسلامية",
    english: "ISLAMIC STUDIES",
    description:
      "معرفة تُثمر في حياتك. تعرّف على أصول دينك والسيرة والآداب بأسلوب واضح ومبسّط.",
    label: "للصغار والكبار",
    audience: ["children", "adults"],
    topics: [
      "أساسيات العقيدة والعبادات",
      "السيرة النبوية والقصص الهادف",
      "الآداب والأخلاق في الحياة اليومية",
    ],
  },
];

export const faqs = [
  {
    question: "هل تناسب الدروس من لا يتحدث العربية؟",
    answer:
      "نعم، صُمّمت برامج الأكاديمية لغير الناطقين بالعربية. نبدأ بتقييم المستوى ثم نختار نقطة البداية والمنهج المناسبين، من تعلّم الحروف إلى المسارات المتقدمة.",
  },
  {
    question: "كيف تتم الحصة التجريبية المجانية؟",
    answer:
      "جهّز طلبك من نموذج الحجز وأرسله إلى صفحة الأكاديمية على فيسبوك. نتفق معك على الموعد، ثم نتعرّف على مستوى الطالب وأهدافه ونقترح المسار المناسب. لا يتطلب طلب الحصة أي دفع.",
  },
  {
    question: "هل الدروس فردية؟ وهل توجد معلمات؟",
    answer:
      "الدروس فردية ومباشرة عبر الإنترنت. تضم الأكاديمية معلمين ومعلمات، ويمكنك توضيح تفضيلك عند التواصل لترتيب الحصة المناسبة.",
  },
  {
    question: "ما مدة الحصص وكيف تُحدَّد تكلفة الباقة؟",
    answer:
      "باقات الحصص ذات الـ30 دقيقة هي: 4 حصص مقابل 24 دولارًا، أو 8 حصص مقابل 48 دولارًا، أو 12 حصة مقابل 72 دولارًا شهريًا، بسعر 6 دولارات للحصة بدلًا من 8 دولارات لفترة محدودة. ويمكن تخصيص خطة بحصص مدتها 45 أو 60 دقيقة، وتأكيد تكلفتها مع الأكاديمية قبل الاشتراك.",
  },
  {
    question: "هل يمكن للأطفال الالتحاق بالأكاديمية؟",
    answer:
      "نعم، تتاح مسارات القرآن واللغة العربية والدراسات الإسلامية للأطفال. نراعي عمر الطالب ومستواه عند وضع خطة التعلّم، ويمكن لولي الأمر توضيح احتياجاته عند حجز الحصة التجريبية.",
  },
];
