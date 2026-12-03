import { localizedContent } from "./language";
import type { ProgramId } from "./data";

export type NoorTopic = "welcome" | "programs" | "pricing" | "trial" | "children" | "teachers" | "schedule" | "beginners" | "contact" | "unknown" | ProgramId;
export type NoorReply = { topic: NoorTopic; text: string; program?: ProgramId };

export function normalizeQuestion(text: string) {
  return text.toLowerCase().normalize("NFKC").replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي");
}

export function answerNoor(question: string, language: "ar" | "en"): NoorReply {
  const q = normalizeQuestion(question);
  const { programs, pricingPlans, faqs } = localizedContent(language);
  const ar = language === "ar";
  const reply = (topic: NoorTopic, arabic: string, english: string): NoorReply => ({ topic, text: ar ? arabic : english });
  // Route specific requests before broad course keywords, e.g. "Quran prices".
  if (/price|cost|how much|pricing|package|fees|\bpay\b|سعر|اسعار|بكام|بكم|تكلف|باق|دولار|دفع/.test(q)) {
    return { topic: "pricing", text: [
      ar ? "باقاتنا الشهرية لحصص فردية مدتها 30 دقيقة:" : "Our monthly packages for individual 30-minute lessons:",
      ar ? "لفترة محدودة" : "Limited Time",
      ...pricingPlans.map(p => `${p.name}: ${p.lessons} ${ar ? "حصص" : "lessons"} · $${p.monthlyPrice} ${ar ? "شهريًا" : "/ month"}`),
      ar ? "سعر الحصة حاليًا 6 دولارات. حصص 45 أو 60 دقيقة متاحة بخطة مخصصة؛ تؤكد الأكاديمية تكلفتها قبل الاشتراك." : "Lessons currently cost $6 each. Custom 45- or 60-minute lessons are available; the academy confirms their price before you subscribe.",
    ].join("\n\n") };
  }
  if (/trial|book|register|sign up|enroll|تجريب|حجز|احجز|اشتر|تسجيل/.test(q)) return { topic: "trial", text: faqs[1].answer };
  if (/child|kid|son\b|daughter|طفل|اطفال|ابني|ابنتي|اولاد|صغار/.test(q)) return { topic: "children", text: faqs[4].answer };
  if (/teacher|female|woman|women|individual|one.to.one|معلم|مدرس|فردي|نساء/.test(q)) return { topic: "teachers", text: faqs[2].answer };
  if (/schedule|time|duration|minute|مواعيد|موعد|وقت|مده|مدة|دقيق/.test(q)) return reply("schedule", "الحصص فردية عبر الإنترنت، بمدة 30 أو 45 أو 60 دقيقة. أخبرنا بالمواعيد والمنطقة الزمنية المناسبة لك في طلب التجربة، وسنؤكد التوافر معك عبر فيسبوك.", "Lessons are individual and online, with 30-, 45- or 60-minute options. Include your preferred times and time zone in your trial request; the team will confirm availability on Facebook.");
  if (/beginner|non.arabic|speak.*arabic|مبتد|بدايه|البدايه|لا اتحدث|غير الناطق/.test(q)) return { topic: "beginners", text: faqs[0].answer };
  if (/contact|human|team|facebook|support|تواصل|فيس|موظف|انسان|مساعده|مساعدة/.test(q)) return reply("contact", "يسعد فريق أكاديمية أمة بمساعدتك على فيسبوك. يمكنك سؤالهم عن التوافر أو تفاصيل الاشتراك. لن يرسل نور أي رسالة نيابةً عنك.", "The Ummah Academy team can help on Facebook with availability and enrollment details. Noor will not send any message on your behalf.");
  const course: ProgramId | undefined = /ijaz|اجاز/.test(q) ? "ijazah" : /qur|tajw|قران|تجويد|حفظ/.test(q) ? "quran" : /arabic|عربي/.test(q) ? "arabic" : /islam|اسلام|دين/.test(q) ? "islamic" : undefined;
  if (course) {
    const program = programs.find(p => p.id === course)!;
    return { topic: course, program: course, text: `${program.title}\n\n${program.description}\n\n${program.topics.map(t => `• ${t}`).join("\n")}` };
  }
  if (/program|course|learn|study|offer|مسار|برنامج|برامج|دروس|تعلم|دراس/.test(q)) return { topic: "programs", text: (ar ? "أي مسار يهمك؟\n\n" : "Which course interests you?\n\n") + programs.map(p => `• ${p.title}`).join("\n") };
  if (/^(hi|hello|hey|salam|السلام عليكم|مرحبا|اهلا|شكرا|thanks)[!?.،\s]*$/.test(q)) return reply("welcome", "أهلًا بك! أنا نور، دليلك في أكاديمية أمة. أساعدك في معرفة البرامج والأسعار وتجهيز طلب حصتك التجريبية المجانية. بماذا أساعدك؟", "Assalamu alaikum! I’m Noor, your Ummah Academy guide. I can help with courses, pricing and preparing a free trial request. How can I help?");
  return reply("unknown", "أستطيع مساعدتك بمعلومات الأكاديمية: البرامج والأسعار والحصة التجريبية. لا أملك إجابة مؤكدة عن هذا السؤال؛ يمكنك اختيار موضوع أدناه أو التواصل مع الفريق على فيسبوك.", "I can help with academy courses, pricing and free trials. I don’t have a confirmed answer to that question. Choose a topic below or ask the team on Facebook.");
}
