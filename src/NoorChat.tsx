import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUp, BookOpen, ExternalLink, MessageCircle, RotateCcw, X } from "lucide-react";
import { FACEBOOK_URL } from "./data";
import type { ProgramId } from "./data";
import { useLanguage } from "./language";
import { answerNoor } from "./noor";
import type { NoorReply, NoorTopic } from "./noor";
import "./noor.css";

type Message = NoorReply & { id: number; role: "user" | "assistant" };

export function NoorChat({ onBook }: { onBook: (program?: ProgramId) => void }) {
  const { language, programs } = useLanguage();
  const ar = language === "ar";
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const sequence = useRef(0);
  const greeting = answerNoor("hello", language);
  const latest = messages.at(-1) ?? greeting;

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [messages, open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }
  function send(question: string) {
    const text = question.trim().slice(0, 500);
    if (!text) return;
    const response = answerNoor(text, language);
    const userMessage: Message = { id: ++sequence.current, role: "user", topic: "unknown", text };
    const assistantMessage: Message = { ...response, id: ++sequence.current, role: "assistant" };
    setMessages(previous => [...previous, userMessage, assistantMessage].slice(-60));
    setDraft("");
    input.current?.focus();
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(draft);
  }
  const topics: { topic: NoorTopic; label: string }[] = [
    { topic: "programs", label: ar ? "استكشف البرامج" : "Explore courses" },
    { topic: "pricing", label: ar ? "الأسعار والباقات" : "Prices & packages" },
    { topic: "children", label: ar ? "التعلّم للأطفال" : "Learning for children" },
    { topic: "trial", label: ar ? "حصة تجريبية مجانية" : "Free trial lesson" },
  ];

  return <aside className="noor-widget" aria-label={ar ? "مساعد أكاديمية أمة" : "Ummah Academy assistant"}>
    {open && <section id="noor-chat" className="noor-panel" role="dialog" aria-modal="false" aria-labelledby="noor-title" dir={ar ? "rtl" : "ltr"} onKeyDown={event => {
      if (event.key === "Escape") { event.stopPropagation(); close(); }
    }}>
      <header className="noor-header">
        <span className="noor-avatar" aria-hidden="true"><BookOpen size={23} /></span>
        <div><h2 id="noor-title">{ar ? "نور" : "Noor"}</h2><p>{ar ? "دليلك في أكاديمية أمة" : "Your Ummah Academy guide"}</p></div>
        <button className="noor-icon" type="button" aria-label={ar ? "بدء محادثة جديدة" : "Start a new conversation"} onClick={() => { setMessages([]); setDraft(""); input.current?.focus(); }}><RotateCcw size={17} /></button>
        <button className="noor-icon" type="button" aria-label={ar ? "إغلاق المحادثة" : "Close chat"} onClick={close}><X size={21} /></button>
      </header>
      <p className="noor-notice">{ar ? "إجابات من معلومات الأكاديمية · دون إرسال بياناتك" : "Answers from academy information · No data sent"}</p>
      <div ref={transcript} className="noor-transcript" role="log" aria-live="polite" aria-relevant="additions text" aria-label={ar ? "المحادثة مع نور" : "Conversation with Noor"} tabIndex={0}>
        <div className="noor-message noor-assistant"><span className="noor-speaker">{ar ? "نور" : "Noor"}</span><p>{greeting.text}</p></div>
        {messages.map(message => <div key={message.id} className={`noor-message noor-${message.role}`}><span className="noor-speaker">{message.role === "user" ? (ar ? "أنت" : "You") : (ar ? "نور" : "Noor")}</span><p dir="auto">{message.text}</p></div>)}
      </div>
      <div className="noor-actions">
        {(latest.topic === "programs" || latest.topic === "children") && <div className="noor-topics">
          {programs.filter(p => latest.topic !== "children" || p.audience.includes("children")).map(p => <button key={p.id} type="button" onClick={() => send(p.title)}>{p.title}</button>)}
        </div>}
        <div className="noor-topics">{topics.map(item => <button key={item.topic} type="button" onClick={() => send(item.label)}>{item.label}</button>)}</div>
        {messages.length > 0 && <div className="noor-next">
          <button type="button" className="noor-book" onClick={() => { close(); onBook(latest.program); }}>{ar ? "جهّز طلب التجربة المجانية" : "Prepare a free trial request"}</button>
          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">{ar ? "تحدث مع الفريق" : "Talk to the team"}<ExternalLink size={13} /></a>
        </div>}
      </div>
      <form className="noor-form" onSubmit={submit}>
        <label className="noor-sr-only" htmlFor="noor-question">{ar ? "اكتب سؤالك لنور" : "Ask Noor a question"}</label>
        <input id="noor-question" ref={input} value={draft} onChange={event => setDraft(event.target.value)} maxLength={500} autoComplete="off" placeholder={ar ? "اسأل عن البرامج أو الأسعار…" : "Ask about courses or prices…"} />
        <button type="submit" disabled={!draft.trim()} aria-label={ar ? "إرسال السؤال" : "Send question"}><ArrowUp size={20} /></button>
      </form>
    </section>}
    <button ref={launcher} className="noor-launcher" type="button" aria-expanded={open} aria-controls="noor-chat" onClick={() => open ? close() : setOpen(true)} aria-label={open ? (ar ? "إغلاق نور" : "Close Noor") : (ar ? "اسأل نور" : "Ask Noor")}>
      {open ? <X size={23} /> : <MessageCircle size={23} />}<span>{ar ? "اسأل نور" : "Ask Noor"}</span>
    </button>
  </aside>;
}
