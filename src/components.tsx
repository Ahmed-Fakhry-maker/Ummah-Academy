import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Check, CheckCheck, Copy, Facebook, Leaf, Send, X } from "lucide-react";
import { FACEBOOK_URL, LESSON_PRICE, ORIGINAL_LESSON_PRICE } from "./data";
import type { PricingPlan, PricingPlanId, ProgramId } from "./data";
import { useLanguage } from "./language";
import { originalContent } from "./content";

export function Brand({ light = false }: { light?: boolean; }) {
  const { language, t, content } = useLanguage();
  return (
    <a
      className={`brand ${light ? "brand-light" : ""}`}
      href="#top"
      aria-label={t("أكاديمية أمة، الرئيسية")}
    >
      <span className="brand-mark">
        <img
          src="/images/ummah-logo.jpeg"
          alt={t("شعار أكاديمية أمة — Ummah Academy")}
          width="523"
          height="446"
        />
      </span>
      <span className="brand-type">
        <strong>{content.brand.arabic}</strong>
        <span lang={language === "ar" ? "en" : "ar"} dir={language === "ar" ? "ltr" : "rtl"}>
          {language === "ar" ? content.brand.english : originalContent.brand.arabic}
        </span>
      </span>
    </a>
  );
}

export function Ornament({ className = "" }: { className?: string; }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [regions, setRegions] = useState<{
    x: number; y: number; width: number; height: number; radius: number; color: string;
  }[]>([]);
  const crossesRegions = /(?:^|\s)(?:section|footer)-ornament(?:\s|$)/.test(className);

  useEffect(() => {
    const ornament = ref.current;
    if (!ornament || !crossesRegions) return;
    const surfaces = [...document.querySelectorAll<HTMLElement>("[data-ornament-region]")];
    let frame = 0;
    function measure() {
      if (!ornament) return;
      const bounds = ornament.getBoundingClientRect();
      if (!bounds.width) return;
      const scale = 100 / bounds.width;
      const next = surfaces.flatMap((surface) => {
        const box = surface.getBoundingClientRect();
        // Include the rotating points outside the unrotated SVG viewport.
        const margin = bounds.width * 0.25;
        if (box.right < bounds.left - margin || box.left > bounds.right + margin ||
            box.bottom < bounds.top - margin || box.top > bounds.bottom + margin) return [];
        const style = getComputedStyle(surface);
        return [{
          x: (box.left - bounds.left) * scale,
          y: (box.top - bounds.top) * scale,
          width: box.width * scale,
          height: box.height * scale,
          radius: (parseFloat(style.borderTopLeftRadius) || 0) * scale,
          color: style.getPropertyValue("--ornament-region-color").trim(),
        }];
      });
      setRegions(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    }
    function scheduleMeasure() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(scheduleMeasure);
    // Root height changes include accordion, font, language and filter changes.
    for (const element of [ornament, document.getElementById("root"), ...surfaces]) {
      if (element) observer.observe(element);
    }
    window.addEventListener("resize", scheduleMeasure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      cancelAnimationFrame(frame);
    };
  }, [crossesRegions]);
  useEffect(() => {
    const ornament = ref.current;
    if (!ornament || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      ornament.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(ornament);
    return () => observer.disconnect();
  }, []);
  return (
    <svg
      ref={ref}
      className={`islamic-ornament ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
      <g id={`${id}-shape`} className="ornament-motion">
      <path
        d="m50 2 14 14h20v20l14 14-14 14v20H64L50 98 36 84H16V64L2 50l14-14V16h20L50 2Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="m50 16 24 10 10 24-10 24-24 10-24-10-10-24 10-24 24-10Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M50 2v96M2 50h96M16 16l68 68m0-68L16 84"
        stroke="currentColor"
        strokeWidth=".5"
      />
      </g>
      {regions.map((region, index) => (
        <clipPath key={index} id={`${id}-region-${index}`} clipPathUnits="userSpaceOnUse">
          <rect x={region.x} y={region.y} width={region.width} height={region.height} rx={region.radius} />
        </clipPath>
      ))}
      </defs>
      <use href={`#${id}-shape`} />
      {/* Clip the shared rotating geometry in page space, never rotate the color boundaries. */}
      {regions.map((region, index) => (
        <g key={index} clipPath={`url(#${id}-region-${index})`} style={{ color: region.color }}>
          <use href={`#${id}-shape`} />
        </g>
      ))}
    </svg>
  );
}

export function Modal({
  title,
  children,
  onClose,
  className = "",
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby="modal-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-inner">
        <Ornament className="modal-ornament" />
        <button
          type="button"
          className="icon-button modal-close"
          onClick={onClose}
          aria-label={t("إغلاق النافذة")}
        >
          <X size={22} />
        </button>
        <span className="eyebrow">
          <Leaf size={16} /> {t("خطوتك الأولى تبدأ هنا")} </span>
        <h2 id="modal-title">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

export type BookingSelection = {
  program?: ProgramId;
  duration: number;
  frequency: number;
  planId?: PricingPlanId;
};

export function LessonPrice() {
  const { t } = useLanguage();
  return (
    <span className="lesson-offer">
      <s><bdi dir="ltr">${ORIGINAL_LESSON_PRICE}</bdi></s>
      <b><bdi dir="ltr">${LESSON_PRICE}</bdi></b>
      <span className="lesson-offer-label">{t("لفترة محدودة")}</span>
    </span>
  );
}

export function PricingCard({
  plan,
  onBook,
}: {
  plan: PricingPlan;
  onBook: (plan: PricingPlan) => void;
}) {
  const { language, t, lessonCount } = useLanguage();
  return (
    <article
      className="pricing-card"
      aria-labelledby={`plan-${plan.id}`}
    >
      <div className="pricing-card-top">
        <span className="pricing-plan-name">{plan.name}</span>
        <span className="pricing-schedule">{plan.weeklySchedule}</span>
      </div>
      <h3 id={`plan-${plan.id}`}>
        <strong>{plan.lessons}</strong>{" "}
        {language === "en" ? "lessons" : plan.lessons === 12 ? "حصة" : "حصص"}{" "}
        {t("شهرياً")}
      </h3>
      <p className="pricing-description">{plan.description}</p>
      <div
        className="pricing-price"
        aria-label={language === "en"
          ? `Originally ${plan.lessons * ORIGINAL_LESSON_PRICE}, now ${plan.monthlyPrice} US dollars per month`
          : `قبل الخصم ${plan.lessons * ORIGINAL_LESSON_PRICE}، بعد الخصم ${plan.monthlyPrice} دولارًا أمريكيًا شهريًا`}
      >
        <s dir="ltr">{plan.lessons * ORIGINAL_LESSON_PRICE}</s>
        <strong dir="ltr">{plan.monthlyPrice}</strong>
        <span>
          <bdi lang="en" dir="ltr">
            USD
          </bdi>{" "} {t("/ شهرياً")} </span>
      </div>
      <ul className="pricing-features">
        <li>
          <span className="pricing-check">
            <Check size={13} strokeWidth={2.8} />
          </span>
          <span>
            {language === "en" ? `${plan.lessons} live lessons per month (one-to-one` : `${lessonCount(plan.lessons)} مباشرة شهرياً (فردية`}{" "}
            <bdi dir="ltr">1:1</bdi>)
          </span>
        </li>
        <li>
          <span className="pricing-check">
            <Check size={13} strokeWidth={2.8} />
          </span>
          <span> {t("مدة الحصة:")} <strong>{plan.duration} {t("دقيقة")}</strong>
            <span className="pricing-lesson-offer"><LessonPrice /> {t("للحصة")}</span>
          </span>
        </li>
        {plan.features.map((feature) => (
          <li key={feature.text}>
            <span className="pricing-check">
              <Check size={13} strokeWidth={2.8} />
            </span>
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>
      <button
        className="button button-primary full-width pricing-cta"
        onClick={() => onBook(plan)}
      >
        {t("احجز حصة مجانية")}
      </button>
    </article>
  );
}

export function BookingModal({
  selection,
  onClose,
}: {
  selection: BookingSelection;
  onClose: () => void;
}) {
  const { language, t, content, programs, pricingPlans, lessonCount } = useLanguage();
  const selectedPlan = pricingPlans.find(
    (plan) => plan.id === selection.planId,
  );
  const [request, setRequest] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [draft, setDraft] = useState({
    name: "",
    age: "adult",
    program: selection.program ?? "quran",
    duration: String(selection.duration),
    notes: "",
  });
  const readyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (request) readyRef.current?.focus();
  }, [request]);
  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name")).trim();
    if (name.length < 2) {
      const input = event.currentTarget.elements.namedItem(
        "name",
      ) as HTMLInputElement;
      input.setCustomValidity(t("يرجى كتابة اسم الطالب بحرفين على الأقل."));
      input.reportValidity();
      return;
    }
    setDraft({
      name,
      age: String(values.get("age")),
      program: values.get("program") as ProgramId,
      duration: String(values.get("duration")),
      notes: String(values.get("notes")),
    });
    const program = programs.find((item) => item.id === values.get("program"))!;
    const ageLabels: Record<string, string> = {
      child: t("طفل (أقل من 12 سنة)"),
      teen: t("يافع (12–17 سنة)"),
      adult: t("بالغ"),
    };
    const age = ageLabels[String(values.get("age"))];
    setRequest(
      language === "en"
        ? `Assalamu alaikum, I would like to book a free trial lesson at Ummah Academy.\nStudent name: ${name}\nAge group: ${age}\nProgram: ${program.title}\n${selectedPlan ? `Requested plan: ${selectedPlan.name}\nPlan price after the trial: ${selectedPlan.monthlyPrice} USD per month\n` : ""}Preferred lesson length: ${values.get("duration")} minutes\nSuggested frequency: ${lessonCount(selection.frequency)} per month\nNotes and preferred times: ${String(values.get("notes")).trim() || t("نتفق عليها مع الأكاديمية")}\nPlease confirm the time ${selectedPlan ? "and enrollment details" : "and the price of a suitable plan"}. Thank you.`
        : `السلام عليكم، أرغب في حجز حصة تجريبية مجانية في أكاديمية أمة (Ummah Academy).\nاسم الطالب: ${name}\nالفئة: ${age}\nالمسار: ${program.title}\n${selectedPlan ? `الباقة المطلوبة: ${selectedPlan.name}\nسعر الباقة بعد التجربة: ${selectedPlan.monthlyPrice} USD شهريًا\n` : ""}مدة الحصة المطلوبة: ${values.get("duration")} دقيقة\nعدد الحصص المقترح: ${lessonCount(selection.frequency)} شهريًا\nالملاحظات والمواعيد المناسبة: ${String(values.get("notes")).trim() || t("نتفق عليها مع الأكاديمية")}\nأرجو تأكيد الموعد ${selectedPlan ? "وتفاصيل الاشتراك" : "وتكلفة الباقة المناسبة"}. شكرًا لكم.`,
    );
  }
  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(request);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <Modal
      title={request ? t("طلبك جاهز للإرسال") : content.trial.title}
      onClose={onClose}
    >
      {request ? (
        <div className="request-ready" ref={readyRef} tabIndex={-1}>
          <div className="success-icon">
            <CheckCheck size={28} />
          </div>
          <p> {t("انسخ طلبك وأرسله في رسالة إلى صفحة الأكاديمية على فيسبوك. سيتأكد حجزك بعد الاتفاق مع فريق الأكاديمية على الموعد.")} </p>
          <label htmlFor="request-message">{t("نص الطلب")}</label>
          <textarea
            id="request-message"
            className="request-message"
            value={request}
            readOnly
            rows={8}
            onFocus={(event) => event.target.select()}
          />
          <div className="request-actions">
            <button className="button button-primary" onClick={copyRequest}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? t("تم نسخ الطلب") : t("نسخ الطلب")}
            </button>
            <a
              className="button button-outline"
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
            >
              <Facebook size={18} /> {t("فتح صفحة الأكاديمية")} </a>
          </div>
          <p className="form-note" role="status">
            {copyError
              ? t("يمكنك تحديد نص الطلب ونسخه يدويًا من المربع أعلاه.")
              : t("لم يتم إرسال بياناتك تلقائيًا. أرسل النص إلى الأكاديمية لإكمال الطلب.")}
          </p>
          <button
            className="text-button"
            onClick={() => {
              setRequest("");
              setCopied(false);
              setCopyError(false);
            }}
          > {t("تعديل بيانات الطلب")} </button>
        </div>
      ) : (
        <>
          <p className="modal-intro">{content.trial.description}</p>
          {selectedPlan && (
            <div className="booking-package">
              <div>
                <strong>{selectedPlan.name}</strong>
                <span>
                  {lessonCount(selectedPlan.lessons)} {t("شهريًا ·")}{" "}
                  {selectedPlan.duration} {t("دقيقة للحصة")} </span>
              </div>
              <div className="booking-package-price">
                <strong>
                  <bdi dir="ltr">{selectedPlan.monthlyPrice} USD</bdi>
                </strong>
                <span>{t("شهريًا بعد التجربة المجانية")}</span>
              </div>
            </div>
          )}
          <form onSubmit={prepareRequest} className="booking-form">
            <label> {t("اسم الطالب")} <input
              name="name"
              defaultValue={draft.name}
              placeholder={t("اكتب اسم الطالب")}
              required
              minLength={2}
              maxLength={80}
              autoComplete="given-name"
              onInput={(event) => event.currentTarget.setCustomValidity("")}
            />
            </label>
            <div className="form-row">
              <label> {t("الفئة العمرية")} <select name="age" defaultValue={draft.age}>
                <option value="child">{t("طفل (أقل من 12 سنة)")}</option>
                <option value="teen">{t("يافع (12–17 سنة)")}</option>
                <option value="adult">{t("بالغ")}</option>
              </select>
              </label>
              <label> {t("مدة الحصة")} <select name="duration" defaultValue={draft.duration}>
                {(selectedPlan ? [selectedPlan.duration] : [30, 45, 60]).map(
                  (value) => (
                    <option key={value} value={value}>
                      {value} {t("دقيقة")} </option>
                  ),
                )}
              </select>
              </label>
            </div>
            <label> {t("المسار الذي يهمك")} <select name="program" defaultValue={draft.program}>
              {programs.map((program) => (
                <option key={program.id} value={program.id}>
                  {program.title}
                </option>
              ))}
            </select>
            </label>
            <label> {t("ما الذي تودّ أن نعرفه؟")} <span className="optional">{t("(اختياري)")}</span>
              <textarea
                name="notes"
                defaultValue={draft.notes}
                rows={3}
                maxLength={600}
                placeholder={t("مستوى الطالب، هدفك من التعلّم، أو المواعيد والمنطقة الزمنية المناسبة لك…")}
              />
            </label>
            <div className="privacy-note">
              <Check size={17} />
              <span>{t("حصة تجريبية مجانية، دون أي التزام بالدفع.")}</span>
            </div>
            <button type="submit" className="button button-primary full-width">
              <Send size={18} /> {t("تجهيز طلب الحصة المجانية")} </button>
            <p className="form-note"> {t("ستراجع طلبك ثم تنسخه وترسله إلى صفحتنا على فيسبوك لتأكيد الموعد.")} </p>
          </form>
        </>
      )}
    </Modal>
  );
}
