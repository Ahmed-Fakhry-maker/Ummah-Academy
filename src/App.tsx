import { useEffect, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Facebook,
  GraduationCap,
  Heart,
  Leaf,
  Menu,
  MessageCircle,
  Minus,
  MonitorPlay,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  Brand,
  BookingModal,
  Modal,
  Ornament,
  PricingCard,
  LessonPrice,
} from "./components";
import type { BookingSelection } from "./components";
import { FACEBOOK_URL } from "./data";
import type { Audience, PricingPlan, Program } from "./data";
import { LanguageToggle, useLanguage } from "./language";
import { useAmbientMotion } from "./useAmbientMotion";

const aboutIcons = [GraduationCap, Users, Clock3];
const programIcons = {
  quran: BookOpen,
  ijazah: Award,
  arabic: MessageCircle,
  islamic: Sparkles,
};
export default function App() {
  const { language, t, content, programs, pricingPlans, faqs, lessonCount } = useLanguage();
  const navigation = content.navigation;
  const filters: { id: Audience; label: string; }[] = [
    { id: "all", label: t("جميع البرامج") },
    { id: "children", label: t("للأطفال") },
    { id: "adults", label: t("للكبار") },
  ];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const [audience, setAudience] = useState<Audience>("all");
  const [detailId, setDetail] = useState<Program["id"] | null>(null);
  const detail = programs.find((program) => program.id === detailId);
  const [booking, setBooking] = useState<BookingSelection | null>(null);
  const [duration, setDuration] = useState(30);
  const [frequency, setFrequency] = useState(8);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [motionPaused, setMotionPaused] = useState(false);
  useAmbientMotion(motionPaused);

  useEffect(() => {
    if (!menuOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggle.current?.focus();
      }
    }
    const query = window.matchMedia("(min-width: 1080px)");
    function closeOnDesktop() {
      if (query.matches) setMenuOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    query.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      query.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  function book(program?: Program["id"], plan?: PricingPlan) {
    setDetail(null);
    setMenuOpen(false);
    setBooking({
      program,
      duration: plan?.duration ?? duration,
      frequency: plan?.lessons ?? frequency,
      planId: plan?.id,
    });
  }

  return (
    <>
      <a className="skip-link" href="#main"> {t("انتقل إلى المحتوى")} </a>
      <div className="announcement">
        <Ornament className="announcement-ornament" />
        <span>{content.trial.title}</span>
        <button onClick={() => book()}>{content.trial.button}</button>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label={t("التنقل الرئيسي")}>
            {navigation.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <LanguageToggle />
            <a
              className="header-note"
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={t("صفحة أكاديمية أمة على فيسبوك")}
              title={content.facebook.mobile}
            >
              <Facebook size={22} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            </a>
            <button
              className="button button-primary header-cta"
              onClick={() => book()}
            >
              {content.trial.button}
            </button>
            <button
              ref={menuToggle}
              className="icon-button menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? t("إغلاق القائمة") : t("فتح القائمة")}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            className="mobile-nav container"
            id="mobile-nav"
            aria-label={t("قائمة الجوال")}
          >
            {navigation.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
              {content.facebook.mobile}
            </a>
            <button className="button button-primary" onClick={() => book()}>
              {content.trial.button}
            </button>
          </nav>
        )}
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow hero-eyebrow">
                <Ornament className="mini-ornament" />
                {content.hero.eyebrow}
              </span>
              <h1 id="hero-heading">
                {content.hero.heading} <span>{content.brand.arabic}</span>
              </h1>
              <p className="hero-description">{content.hero.description}</p>
              <div className="hero-actions">
                <button
                  className="button button-primary button-large"
                  onClick={() => book()}
                >
                  <BookOpen size={20} /> {content.trial.heroButton}
                </button>
                <a
                  className="button button-outline button-large"
                  href="#pricing"
                >
                  {content.hero.pricingButton} <ChevronDown size={17} />
                </a>
              </div>
              <div className="hero-social">
                <a
                  className="text-button"
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Facebook size={16} /> {content.facebook.hero}
                </a>
              </div>
              <div className="hero-highlights">
                {content.hero.highlights.map((highlight) => (
                  <div key={highlight.label}>
                    <strong>
                      {highlight.value === t("من $6") ? (
                        <LessonPrice />
                      ) : (
                        highlight.value
                      )}
                    </strong>
                    <span>{highlight.label}</span>
                  </div>
                ))}
              </div>
              <div className="hero-footnote">
                <span className="small-book">
                  <BookOpen size={23} strokeWidth={1.4} />
                </span>
                <div>
                  <strong>{content.trial.title}</strong>
                  <span>{content.trial.description}</span>
                </div>
              </div>
            </div>
            <div className="hero-art">
              <Ornament className="hero-ornament" />
              <div className="arch-frame">
                <div className="arch-photo">
                  <img
                    src="/images/quran.jpg"
                    alt={t("مصحف كريم بزخارف ذهبية في ضوء دافئ")}
                    width="1200"
                    height="800"
                    fetchPriority="high"
                  />
                  <div className="photo-shade" />
                  <div className="photo-caption">
                    <span>{content.brand.arabic}</span>
                    <p>{content.hero.subjects}</p>
                  </div>
                </div>
              </div>
              <div className="hero-notes">
                <div className="floating-note">
                  <span className="note-icon">
                    <MonitorPlay size={23} strokeWidth={1.5} />
                  </span>
                  <div>
                    <strong>{content.hero.highlights[0].label}</strong>
                    <span lang="en" dir="ltr">
                      {content.hero.englishEyebrow}
                    </span>
                  </div>
                </div>
                <div className="floating-note">
                  <span className="note-icon gold-icon">
                    <GraduationCap size={25} strokeWidth={1.5} />
                  </span>
                  <div>
                    <strong>{content.hero.highlights[1].value}</strong>
                    <span>{content.hero.highlights[1].label}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="values-strip">
          <div className="container values-inner">
            <div>
              <ShieldCheck />
              <span>{t("منهج أصيل ومتدرّج")}</span>
            </div>
            <div>
              <Users />
              <span>{t("معلمون ومعلمات متخصصون")}</span>
            </div>
            <div>
              <CalendarDays />
              <span>{t("مواعيد تناسب حياتك")}</span>
            </div>
            <div>
              <Heart />
              <span>{t("بيئة آمنة ومحفّزة")}</span>
            </div>
          </div>
        </div>

        <section
          className="programs-section section-space"
          id="programs"
          aria-labelledby="programs-heading"
        >
          <Ornament className="section-ornament" />
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  <Leaf size={16} /> {content.programs.eyebrow}
                </span>
                <h2 id="programs-heading">{content.programs.heading}</h2>
              </div>
              <p>{content.programs.description}</p>
            </div>
            <div className="program-toolbar">
              <div className="filter-tabs" aria-label={t("تصفية البرامج حسب الفئة")}>
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    className={audience === filter.id ? "active" : ""}
                    aria-pressed={audience === filter.id}
                    onClick={() => setAudience(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
              <span className="program-count" aria-live="polite">
                {
                  programs.filter(
                    (program) =>
                      audience === "all" || program.audience.includes(audience),
                  ).length
                }{" "} {t("مسارات تعليمية")} </span>
            </div>
            <div className="program-grid">
              {programs
                .filter(
                  (program) =>
                    audience === "all" || program.audience.includes(audience),
                )
                .map((program) => {
                  const Icon = programIcons[program.id];
                  return (
                    <article
                      id={`program-${program.id}`}
                      className={`program-card program-${program.id}`}
                      key={program.id}
                    >
                      <div className="program-card-art">
                        <Ornament className="card-ornament" />
                        <div className="program-icon">
                          {program.id === "arabic" ? (
                            <span className="arabic-letter">ض</span>
                          ) : (
                            <Icon size={52} strokeWidth={1.15} />
                          )}
                        </div>
                        <span className="program-label">{program.label}</span>
                      </div>
                      <div className="program-card-body">
                        <span className="english-label" lang="en" dir="ltr">
                          {program.english}
                        </span>
                        <h3>{program.title}</h3>
                        <p>{program.description}</p>
                        <details>
                          <summary>{program.title}</summary>
                          <ul>
                            {program.topics.map((topic) => <li key={topic}>{topic}</li>)}
                          </ul>
                        </details>
                        <button
                          className="program-link"
                          onClick={() => book(program.id)}
                        >
                          {content.programs.button}{" "}
                          <span className="plus" aria-hidden="true">
                            +
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
            </div>
            <div className="programs-help">
              <span>
                <Sparkles size={18} /> {t("لم تختر مسارك بعد؟ نساعدك على اكتشاف البداية المناسبة.")} </span>
              <button className="text-button" onClick={() => book()}> {t("احجز تقييمًا مجانيًا")} </button>
            </div>
          </div>
        </section>

        <section
          className="about-section section-space"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-arch">
                <Ornament className="about-ornament" />
                <span className="about-calligraphy"> {t("عِلْمٌ")} <br />
                  <span>{t("يُزْهِرُ")}</span>
                  <br /> {t("فِي القَلْبِ")} </span>
              </div>
              <div className="about-label">
                <BookOpen size={22} />
                <span> {t("أصالةُ المنهج")} <br />
                  <strong>{t("وروحُ العصر")}</strong>
                </span>
              </div>
            </div>
            <div className="about-copy">
              <span className="eyebrow">
                <Leaf size={16} /> {content.about.eyebrow}
              </span>
              <h2 id="about-heading">{content.about.heading}</h2>
              <p>{content.about.description}</p>
              <div className="about-features">
                {content.about.features.map((feature, index) => {
                  const Icon = aboutIcons[index];
                  return (
                    <div key={feature.title}>
                      <span className="feature-icon">
                        <Icon size={23} />
                      </span>
                      <div>
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          className="journey-section section-space"
          aria-labelledby="journey-heading"
        >
          <Ornament className="section-ornament" />
          <div className="container">
            <div className="center-heading">
              <span className="eyebrow">{t("بداية بسيطة، وأفق واسع")}</span>
              <h2 id="journey-heading">{t("ثلاث خطوات إلى رحلتك الجديدة")}</h2>
              <p>{t("نرافقك من التعرّف على مستواك إلى بناء عادتك في التعلّم.")}</p>
            </div>
            <div className="journey-grid">
              <div className="journey-step">
                <span className="journey-icon">
                  <MessageCircle size={28} />
                </span>
                <h3>{t("تواصل وتعرّف علينا")}</h3>
                <p>{t("أخبرنا عن أهدافك، واختر موعدًا لحصتك التجريبية المجانية.")}</p>
              </div>
              <div className="journey-step">
                <span className="journey-icon">
                  <BookOpen size={28} />
                </span>
                <h3>{t("اكتشف نقطة بدايتك")}</h3>
                <p>{t("نتعرّف على مستواك ونقترح المسار والمعلم المناسبين لك.")}</p>
              </div>
              <div className="journey-step">
                <span className="journey-icon">
                  <Leaf size={28} />
                </span>
                <h3>{t("تعلّم وانمُ بثقة")}</h3>
                <p>{t("ابدأ خطتك الفردية، خطوة بخطوة، مع متابعة مستمرة.")}</p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="plan-section section-space"
          id="pricing"
          aria-labelledby="plan-heading"
        >
          <Ornament className="section-ornament" />
          <div className="container">
            <div className="section-heading pricing-heading">
              <div>
                <span className="eyebrow">
                  <CalendarDays size={16} /> {navigation[2].label}
                </span>
                <h2 id="plan-heading">{content.about.features[2].title}</h2>
              </div>
              <p> {t("باقات شهرية لحصص فردية مباشرة.")} <br /> {t("ابدأ بحصة تجريبية مجانية، ثم اختر ما يناسبك.")} </p>
            </div>
            <div className="pricing-grid">
              {pricingPlans.map((plan) => (
                <PricingCard
                  key={plan.id}
                  plan={plan}
                  onBook={(selected) => book(undefined, selected)}
                />
              ))}
            </div>
            <details className="custom-plan">
              <summary>
                <span>
                  <Clock3 size={20} /> {t("تحتاج مدة أطول؟ خصّص خطتك الدراسية")} </span>
                <ChevronDown size={19} />
              </summary>
              <div className="plan-grid">
                <div className="plan-copy">
                  <span className="eyebrow">
                    <CalendarDays size={16} /> {navigation[2].label}
                  </span>
                  <h2>{t("خطة أقرب إلى يومك")}</h2>
                  <p>{content.about.features[2].description}</p>
                  <ul className="check-list">
                    <li>
                      <Check size={18} /> {t("حصص فردية مباشرة مع معلمك")} </li>
                    <li>
                      <Check size={18} /> {t("مسار مخصص لمستواك وهدفك")} </li>
                    <li>
                      <Check size={18} /> {t("حصة تقييم وتجربة مجانية")} </li>
                  </ul>
                  <span className="plan-small-note"> {t("تُؤكَّد المواعيد وتكلفة الخطط المخصصة مع الأكاديمية قبل الاشتراك.")} </span>
                </div>
                <div className="plan-builder">
                  <div className="plan-builder-heading">
                    <span className="feature-icon">
                      <CalendarDays size={23} />
                    </span>
                    <div>
                      <h3>{t("خطتك، على مهلِك")}</h3>
                      <p>{t("اختر ما يناسبك كبداية")}</p>
                    </div>
                    <span className="free-tag">{t("تجربة مجانية")}</span>
                  </div>
                  <fieldset>
                    <legend>{t("كم تحب أن تكون مدة حصتك؟")}</legend>
                    <div className="duration-options">
                      {[30, 45, 60].map((value) => (
                        <button
                          type="button"
                          key={value}
                          className={duration === value ? "selected" : ""}
                          onClick={() => setDuration(value)}
                          aria-pressed={duration === value}
                        >
                          <strong>{value}</strong>
                          <span>{t("دقيقة")}</span>
                          {duration === value && <Check size={15} />}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend>{t("كم مرة نلتقي في الشهر؟")}</legend>
                    <div className="frequency-options">
                      {[4, 8, 12].map((value) => (
                        <button
                          type="button"
                          key={value}
                          className={frequency === value ? "selected" : ""}
                          onClick={() => setFrequency(value)}
                          aria-pressed={frequency === value}
                        >
                          {lessonCount(value)}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <div className="plan-summary" aria-live="polite">
                    <span>{t("بدايتك المقترحة")}</span>
                    <strong>
                      {lessonCount(frequency)} {t("شهريًا")} <span>·</span> {duration}{" "} {t("دقيقة للحصة")} </strong>
                    <small> {t("ما يعادل")}{" "}
                      {new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US", {
                        style: "unit",
                        unit: "hour",
                        unitDisplay: "long",
                        maximumFractionDigits: 1,
                      }).format((duration * frequency) / 60)}{" "} {t("من التعلّم الفردي شهريًا")} </small>
                  </div>
                  <button
                    className="button button-primary full-width"
                    onClick={() =>
                      book(
                        undefined,
                        duration === 30
                          ? pricingPlans.find(
                            (plan) => plan.lessons === frequency,
                          )
                          : undefined,
                      )
                    }
                  > {t("جرّب خطوتك الأولى مجانًا")} </button>
                  <p className="builder-note">
                    <ShieldCheck size={14} /> {t("تعرّف على مستواك قبل اختيار باقتك")} </p>
                </div>
              </div>
            </details>
          </div>
        </section>

        <section
          className="faq-section section-space"
          aria-labelledby="faq-heading"
        >
          <Ornament className="section-ornament" />
          <div className="container faq-grid">
            <div>
              <span className="eyebrow">
                <MessageCircle size={16} /> {t("نجيب عن تساؤلاتك")} </span>
              <h2 id="faq-heading"> {t("كل بدايةٍ تحمل")} <br />
                <span>{t("بعض الأسئلة.")}</span>
              </h2>
              <p>{t("لم تجد إجابتك؟ يسعدنا أن نتحدث معك.")}</p>
              <a
                className="text-button"
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
              >
                <Facebook size={17} /> {t("تواصل معنا على فيسبوك")} </a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className={`faq-item ${openFaq === index ? "is-open" : ""}`}
                >
                  <h3>
                    <button
                      aria-expanded={openFaq === index}
                      aria-controls={`faq-answer-${index}`}
                      id={`faq-question-${index}`}
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                    >
                      {faq.question}
                      <span aria-hidden="true">
                        {openFaq === index ? (
                          <Minus size={16} strokeWidth={2.5} />
                        ) : (
                          <Plus size={16} strokeWidth={2.5} />
                        )}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-answer-${index}`}
                    aria-labelledby={`faq-question-${index}`}
                    role="region"
                    hidden={openFaq !== index}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="community-section"
          id="community"
          aria-labelledby="community-heading"
        >
          <div className="container">
            <div className="community-banner">
              <Ornament className="community-ornament" />
              <div>
                <span className="eyebrow">{navigation[3].label}</span>
                <h2 id="community-heading">{content.brand.arabic}</h2>
                <p>{content.hero.subjects}</p>
              </div>
              <div className="community-actions">
                <button
                  className="button button-gold button-large"
                  onClick={() => book()}
                >
                  <BookOpen size={19} /> {content.trial.button}
                </button>
                <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
                  <Facebook size={17} /> {content.facebook.hero}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Ornament className="footer-ornament" />
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand />
              <p>{content.hero.subjects}</p>
            </div>
            <div>
              <h3>{t("اكتشف أُمّة")}</h3>
              <nav aria-label={t("روابط تذييل الصفحة")}>
                {navigation.slice(0, 3).map((link) => (
                  <a href={link.href} key={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <div>
              <h3>{t("مسارات التعلّم")}</h3>
              <nav aria-label={t("البرامج التعليمية")}>
                {programs.map((program) => (
                  <button key={program.id} onClick={() => setDetail(program.id)}>
                    {program.title}
                  </button>
                ))}
              </nav>
            </div>
            <div className="footer-contact">
              <h3>{t("لنبدأ حديثًا")}</h3>
              <p> {t("يسعدنا مساعدتك في اختيار")} <br /> {t("بداية تناسبك.")} </p>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label={t("صفحة أكاديمية أمة على فيسبوك")}
              >
                <Facebook size={19} />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {content.brand.arabic}{t(". جميع الحقوق محفوظة.")} </span>
            <span lang="en" dir="ltr">
              {content.brand.english}
            </span>
            <a href="#top">{t("العودة إلى الأعلى")}</a>
            <button
              className="motion-toggle"
              type="button"
              aria-pressed={motionPaused}
              onClick={() => setMotionPaused((value) => !value)}
            >
              {language === "ar" ? "إيقاف حركة الزخارف" : "Pause decorative motion"}
            </button>
          </div>
        </div>
      </footer>

      {detail && (
        <Modal title={detail.title} onClose={() => setDetail(null)}>
          <p className="modal-intro">{detail.description}</p>
          <ul className="check-list detail-topics">
            {detail.topics.map((topic) => (
              <li key={topic}>
                <Check size={18} />
                {topic}
              </li>
            ))}
          </ul>
          <div className="detail-info">
            <MonitorPlay size={20} />
            <span>{t("حصص فردية عبر الإنترنت · خطة حسب مستواك")}</span>
          </div>
          <button
            className="button button-primary full-width"
            onClick={() => book(detail.id)}
          > {t("جرّب هذا المسار مجانًا")} </button>
        </Modal>
      )}
      {booking && (
        <BookingModal selection={booking} onClose={() => setBooking(null)} />
      )}
    </>
  );
}
