"use client";

/* ==================================================================
   ASSISTANT ("Ask us anything" + WhatsApp)
   ------------------------------------------------------------------
   Rendered once in app/layout.tsx, in place of a plain WhatsApp
   button: the launcher opens a small menu with two ways in.

     Instant answers  a chat that answers ONLY from this website's own
                      facts (hours, where, treatments, first visit,
                      payment). Anything else: "I'd rather not guess",
                      with a WhatsApp link. Booking ends in a short
                      form that opens WhatsApp with the details.
     WhatsApp         opens a chat with the practice.

   Nothing is sent to a server or a CRM: answers are matched in the
   browser and every hand-off is a WhatsApp message the visitor sends.
   The launcher waits until the hero has scrolled off and steps aside
   while the contact section is on screen.

   Sections in this file:
     1. ANSWERS (from site.ts and lib/content.ts)
     2. WIDGET
   ================================================================== */

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { SITE, whatsappHref } from "@/components/ui/site";
import { TREATMENTS } from "@/lib/content";
import { WEEK } from "@/lib/hours";

/* ==================================================================
   1. ANSWERS
   ================================================================== */
const sat = WEEK[5];
const ANSWERS: Record<string, string> = {
  hours: `We're open Monday to Friday from ${WEEK[0].open} to ${WEEK[0].close}${sat.closed ? "" : `, and Saturday from ${sat.open} to ${sat.close}`}. We're closed on Sundays and public holidays.`,
  where: `We're at ${SITE.addressLine}. ${SITE.landmark}. Call us on ${SITE.phone.display}.`,
  pain: `I'm sorry you're sore. I can't give medical advice here, so please call the practice now on ${SITE.phone.display} and we'll find the earliest time. In a life-threatening emergency, call 10177 or 112 from a mobile.`,
  price: "Costs depend on what you need, so the dentist gives you the exact cost at your check-up, before any treatment. We take cash, card and most medical aids.",
  aid: "We accept most medical aids. Ask reception to check yours when you book, so you know what's covered before you come in.",
  treat: `We offer ${TREATMENTS.map((t) => t.name.toLowerCase()).slice(0, -1).join(", ")} and ${TREATMENTS[TREATMENTS.length - 1].name.toLowerCase()}.`,
  kids: "Yes, we see children. Short, friendly first visits get them used to the chair. Bring them by their first birthday or soon after the first tooth.",
  first: "At your first visit we ask about your health, check your teeth and gums, take X-rays only if we need a closer look, then explain what we found and what it costs.",
  queue: "Every patient gets a set time, so there's no queue. Choose a day and a half-hour time at the top of the home page, or let me help you book now.",
  advice: "I can't give medical advice in this chat. The best next step is a check-up, so the dentist can look properly. Want me to help you book?",
  unknown: "That isn't on our website, so I'd rather not guess. The team will answer you properly on WhatsApp.",
  hi: "Hello! Ask me about our hours, where we are, treatments or your first visit, or I can help you book a time.",
  thanks: "It's a pleasure. Anything else I can help with?",
};
const RULES: [string, RegExp][] = [
  ["pain", /(pain|sore|toothache|ache|hurt|swell|bleed|broke|broken|chipped|knocked|emergenc|abscess|urgent)/],
  ["book", /(book|appoint|consult|schedule|see (a|the) dentist|come in|available|slot|time slot)/],
  ["queue", /(queue|wait|waiting|walk.?in|how long)/],
  ["advice", /(should i|is it normal|what (pill|medic)|antibiotic|diagnos|infect)/],
  ["aid", /(medical aid|medaid|discovery|bonitas|gems|polmed|momentum|covered)/],
  ["price", /(price|cost|how much|fee|pay|cash|card|afford)/],
  ["hours", /(hour|open|close|saturday|sunday|weekend|holiday|today|tomorrow)/],
  ["where", /(where|address|locat|direction|near|phone|number|call|bok street|medicyn)/],
  ["kids", /(child|kid|baby|son|daughter|toddler|first tooth|teen)/],
  ["first", /(first visit|first time|what happens|new patient|bring)/],
  ["treat", /(treat|filling|crown|bridge|root canal|clean|whiten|implant|extract|denture|service|do you do|offer)/],
  ["hi", /^(hi|hey|hello|good (morning|afternoon|evening)|howzit|sawubona|dumela|lumela)\b/],
  ["thanks", /(thank|thanks|great|perfect|ok(ay)?$)/],
];
const pick = (q: string) => RULES.find(([, r]) => r.test(q.toLowerCase()))?.[0] ?? "unknown";
const QUICK: [string, string][] = [
  ["When are you open?", "hours"],
  ["Where are you?", "where"],
  ["Do you take medical aid?", "aid"],
];

type Msg = { who: "u" | "b"; text: string; wa?: string; lead?: boolean };

/* ==================================================================
   2. WIDGET
   ================================================================== */
export default function Assistant() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const [aside, setAside] = useState(false);
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState(false);
  const [typing, setTyping] = useState(false);
  const [log, setLog] = useState<Msg[]>([{ who: "b", text: `Hi! I can answer quick questions about ${SITE.name} from our website. What would you like to know?` }]);
  const [q, setQ] = useState("");
  const logRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // wait for the hero to scroll away; step aside over the contact form
  useEffect(() => {
    const hero = document.getElementById("hero");
    const contact = document.getElementById("contact");
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.target.id === "hero") setShown(!e.isIntersecting);
        if (e.target.id === "contact") setAside(e.isIntersecting);
      }),
    );
    if (hero) io.observe(hero);
    else requestAnimationFrame(() => setShown(true));
    if (contact) io.observe(contact);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [log, typing]);

  useEffect(() => {
    if (!chat && !menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setChat(false), setMenu(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chat, menu]);

  const reply = (key: string, text?: string) => {
    if (text) setLog((l) => [...l, { who: "u", text }]);
    setTyping(true);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      setTyping(false);
      if (key === "book") {
        setLog((l) => [...l, { who: "b", text: "Happy to help you book. Leave your name and number and we'll carry on in WhatsApp with reception." }, { who: "b", text: "", lead: true }]);
        return;
      }
      const a = ANSWERS[key] ?? ANSWERS.unknown;
      setLog((l) => [...l, { who: "b", text: a, wa: key === "unknown" ? whatsappHref(`Hi ${SITE.name}, I have a question: ${text ?? ""}`) : undefined }]);
    }, reduce ? 120 : 600 + Math.random() * 300);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = q.trim();
    if (!v) return;
    setQ("");
    reply(pick(v), v);
  };

  const openChat = () => {
    setMenu(false);
    setChat(true);
    setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 250);
  };

  const visible = (shown && !aside) || chat || menu;

  return (
    <div className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 transition-[opacity,transform] duration-500 ease-site sm:right-6 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      {chat && (
        <section role="dialog" aria-label={`Instant answers from ${SITE.name}`} /* taste-skill-ignore: floating dialog */ className="flex h-[min(34rem,calc(100svh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[28px] bg-white text-foreground shadow-[0_24px_80px_-20px_rgba(15,30,51,.45)]">
          <div className="flex items-center gap-3 bg-brand px-5 py-4 text-white">
            <span className="grid size-10 place-items-center rounded-full bg-white/15 font-semibold" aria-hidden="true">
              {SITE.short.slice(0, 1)}
            </span>
            <div className="flex-1 leading-tight">
              <p className="font-semibold">{SITE.name}</p>
              <p className="text-[13px] text-white/80">Instant answers from our website</p>
            </div>
            <button type="button" onClick={() => setChat(false)} aria-label="Close chat" className="grid size-10 place-items-center rounded-full hover:bg-white/15">
              <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" /></svg>
            </button>
          </div>
          <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {log.map((m, i) =>
              m.lead ? (
                <LeadCard key={i} done={(name) => setLog((l) => [...l.filter((x) => !x.lead), { who: "b", text: `Thanks, ${name}. WhatsApp is opening with your details, so just tap send and reception will reply with a time.` }])} />
              ) : (
                <p key={i} className={`max-w-[85%] whitespace-pre-line rounded-[20px] px-4 py-3 text-[15px] leading-snug ${m.who === "u" ? "ml-auto bg-foreground text-white" : "bg-surface"}`}>
                  {m.text}
                  {m.wa && (
                    <>
                      {" "}
                      <a href={m.wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline underline-offset-2">
                        Ask on WhatsApp
                      </a>
                    </>
                  )}
                </p>
              ),
            )}
            {typing && (
              <p className="flex w-16 gap-1 rounded-[20px] bg-surface px-4 py-4" aria-label="Typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </p>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
            {QUICK.map(([t, k]) => (
              <button key={k} type="button" onClick={() => reply(k, t)} className="shrink-0 rounded-control bg-surface px-3.5 py-2 text-[14px] font-medium hover:bg-surface-hover">
                {t}
              </button>
            ))}
            <button type="button" onClick={() => reply("book", "I'd like to book a time")} className="shrink-0 rounded-control bg-brand px-3.5 py-2 text-[14px] font-semibold text-white">
              Book a time
            </button>
          </div>
          <form onSubmit={submit} className="flex gap-2 p-4 pt-2">
            <label htmlFor="ask-q" className="sr-only">
              Your question
            </label>
            <input ref={inputRef} id="ask-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about hours, treatments, costs" className="min-h-12 flex-1 rounded-control bg-surface px-4 outline-none focus:ring-2 focus:ring-brand" autoComplete="off" />
            <button type="submit" aria-label="Send" className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-foreground">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </form>
          <p className="px-5 pb-3 text-[12px] text-muted">Answers come from our website and can be wrong. Times and costs are always confirmed by the practice.</p>
        </section>
      )}

      {menu && !chat && (
        <div role="menu" /* taste-skill-ignore: floating menu */ className="w-[min(21rem,calc(100vw-2rem))] rounded-[28px] bg-white p-3 text-foreground shadow-[0_24px_80px_-20px_rgba(15,30,51,.45)]">
          <p className="px-3 pb-2 pt-1 text-[18px] font-semibold">How can we help?</p>
          <button role="menuitem" type="button" onClick={openChat} className="flex w-full items-center gap-3 rounded-[20px] bg-surface p-3 text-left hover:bg-surface-hover">
            <span className="flex-1">
              <span className="block font-semibold">Instant answers</span>
              <span className="block text-[14px] text-muted">Hours, location, treatments and costs</span>
            </span>
          </button>
          <a role="menuitem" href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-3 rounded-[20px] bg-accent-light p-3 hover:bg-accent/25">
            <span className="flex-1">
              <span className="block font-semibold">WhatsApp</span>
              <span className="block text-[14px] text-muted">Chat with reception</span>
            </span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => (chat ? setChat(false) : setMenu((m) => !m))}
        aria-expanded={menu || chat}
        aria-haspopup="menu"
        aria-label={`Ask ${SITE.name}: instant answers or WhatsApp`}
         /* taste-skill-ignore: floating button */className="flex min-h-14 items-center gap-3 rounded-control bg-(--wa-bg) py-2 pl-2 pr-5 text-(--wa-fg) shadow-[0_14px_40px_-12px_rgba(15,30,51,.55)]"
      >
        <span className="grid size-10 place-items-center rounded-full bg-white/15" aria-hidden="true">
          <svg viewBox="0 0 32 32" className="size-5" fill="currentColor"><path d="M16 3C8.8 3 3 8.4 3 15c0 3.4 1.6 6.5 4.1 8.6L6 29l5.6-2.9c1.4.4 2.9.6 4.4.6 7.2 0 13-5.4 13-12S23.2 3 16 3Z" /></svg>
        </span>
        <span className="text-[16px] font-semibold">{chat || menu ? "Close" : "Ask us anything"}</span>
      </button>
    </div>
  );
}

/* The short booking card inside the chat: name and number, then WhatsApp. */
function LeadCard({ done }: { done: (name: string) => void }) {
  const [err, setErr] = useState("");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const n = String(f.get("n") ?? "").trim();
    const p = String(f.get("p") ?? "").trim();
    if (f.get("website")) return;
    if (n.length < 2 || p.replace(/\D/g, "").length < 9) return setErr("Please add your name and a number we can reply to.");
    window.open(whatsappHref(`Hi ${SITE.name}, I'd like to book a time.\nName: ${n}\nNumber: ${p}`), "_blank", "noopener");
    done(n);
  };
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-2 rounded-[20px] bg-surface p-4 text-[15px]">
      <p className="font-semibold">Let&rsquo;s book your time</p>
      <label className="grid gap-1">
        Your name
        <input name="n" autoComplete="name" className="min-h-11 rounded-xl bg-white px-3" />
      </label>
      <label className="grid gap-1">
        Phone or WhatsApp number
        <input name="p" type="tel" inputMode="tel" autoComplete="tel" className="min-h-11 rounded-xl bg-white px-3" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {err && (
        <p role="alert" className="text-[14px] text-red-700">
          {err}
        </p>
      )}
      <button type="submit" className="mt-1 min-h-12 rounded-control bg-brand font-semibold text-white">
        Send it on WhatsApp
      </button>
      <p className="text-[12px] text-muted">We only use these details to reply about your booking. Nothing is stored by this website.</p>
    </form>
  );
}
