"use client";

/* ==================================================================
   ASK + WHATSAPP (the shared logic, identical on every dentist site)
   ------------------------------------------------------------------
   Placed once in app/layout.tsx through the site's own AskSite.tsx.
   Only the words and the launcher (AskSite.tsx) and the look (the
   THEME part of ask.css) change per site. This file never does.

   Typed questions are answered by the AI in the shared chat Worker
   (repo onestweb/chat-worker), which holds this practice's knowledge
   file and picks it by this website's address. Safety, booking, price
   and medical aid questions are answered by answers.ts and never leave
   the browser, and answers.ts takes over when the AI can't answer.
   There is no CRM: bookings and unanswered questions leave through
   WhatsApp, sent by the visitor.

   NEXT_PUBLIC_CHAT_URL   another chat Worker, for testing; "off" turns
                          the AI off and leaves the built-in answers

   - One floating button keeps switching between an "Ask" face (3.6 s)
     and a "WhatsApp" face (2.6 s). It waits until the hero has scrolled
     off and, on phones, steps aside over the booking section.
   - Tapping it opens a small menu: Instant answers or WhatsApp.
   - The chat greets, offers three quick buttons (built-in answers, and
     the last one opens the request card) and answers typed questions in English or Afrikaans.
   - The request card asks for a name and a preferred time, then opens
     WhatsApp with the message written out.
   - The chat is kept for this browser tab only (sessionStorage).
   - On phones the chat sits above the keyboard, with 16px fields.

   Sections in this file:
     1. TYPES
     2. WORDS (English and Afrikaans)
     3. HELPERS AND ICONS
     4. WIDGET
     5. ACTIONS (the buttons under an answer)
     6. REQUEST CARD
   ================================================================== */

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { SITE, whatsappHref } from "@/components/ui/site";
import { answer, guessLang, PHONE_READY, WHATSAPP_READY, type AskAction, type AskLang } from "./answers";

/* ==================================================================
   1. TYPES
   ================================================================== */

export type { AskLang };
/** What one language needs: the greeting and the two instant questions. */
export type AskWords = { assistant: string; greet: string; quick: [string, string] };
export type AskConfig = {
  /** Short id, used for the ask-<id> theme class and the session key. */
  id: string;
  /** The practice's mark, for the menu, the chat header and the bubbles. */
  mark: ReactNode;
  en: AskWords;
  af: AskWords;
  /** Every dentist's name, where there is more than one. */
  team?: string[];
  /** The launcher's inside: this site's own idea, with both faces. */
  launcher: (p: { lang: AskLang }) => ReactNode;
};

type Msg = { id: string; role: "user" | "assistant"; text: string; actions?: AskAction[]; q?: string; typed?: boolean };
type View = null | "menu" | "chat";
type Saved = { msgs: Msg[]; card: boolean };

const CHAT_URL = (process.env.NEXT_PUBLIC_CHAT_URL ?? "https://chat.onestbuild.workers.dev").trim().replace(/\/$/, "");

/* ==================================================================
   2. WORDS
   ================================================================== */

const T = {
  en: {
    menu: "How would you like to chat?", aiTitle: "Instant answers", aiSub: "Ask our AI assistant, any time", waSub: "Send a message to the practice",
    sub: "AI assistant", strip: "Rather talk to a person? WhatsApp us", placeholder: "Type your question…",
    note: "AI answers can be wrong and aren't medical advice. Please don't share health details here.",
    book: "Request an appointment", bookAsk: "Fill this in and WhatsApp opens with your request written out.",
    name: "Your name", when: "Preferred day or time (optional)", whenPh: "e.g. Tuesday morning", errName: "Please enter your name.",
    send: "Open WhatsApp", later: "Not now", privacy: "Nothing is stored by this website. You press send in WhatsApp.", privacyLink: "Privacy",
    sent: (n: string) => `Thanks, ${n}. Your request is ready in WhatsApp: press send there. Your appointment is set once the practice confirms it.`,
    call: "Call", emergency: "Call 112", wa: "Ask on WhatsApp", maps: "Get directions", treatments: "See treatments", bookBtn: "Request a time",
    back: "Back", close: "Close", sendQ: "Send", open: `Ask ${SITE.name} a question, or WhatsApp us`, typing: "Typing",
    hi: `Hi ${SITE.name}`, iAsk: "I have a question", iWant: "I'd like to request an appointment.", nameIs: "Name", whenIs: "Preferred time", asked: "I also asked",
  },
  af: {
    menu: "Hoe wil jy gesels?", aiTitle: "Kitsantwoorde", aiSub: "Vra ons AI-assistent, enige tyd", waSub: "Stuur 'n boodskap aan die praktyk",
    sub: "AI-assistent", strip: "Eerder met iemand praat? WhatsApp ons", placeholder: "Tik jou vraag…",
    note: "AI-antwoorde kan verkeerd wees en is nie mediese raad nie. Moenie gesondheidsinligting hier deel nie.",
    book: "Vra 'n afspraak", bookAsk: "Vul dit in en WhatsApp maak oop met jou versoek klaar geskryf.",
    name: "Jou naam", when: "Watter dag of tyd pas jou? (opsioneel)", whenPh: "bv. Dinsdagoggend", errName: "Tik asseblief jou naam.",
    send: "Maak WhatsApp oop", later: "Nie nou nie", privacy: "Hierdie webwerf stoor niks nie. Jy druk self stuur in WhatsApp.", privacyLink: "Privaatheid",
    sent: (n: string) => `Dankie, ${n}. Jou versoek is gereed in WhatsApp: druk stuur daar. Jou afspraak is vas sodra die praktyk dit bevestig.`,
    call: "Bel", emergency: "Bel 112", wa: "Vra op WhatsApp", maps: "Kry aanwysings", treatments: "Sien behandelings", bookBtn: "Vra 'n tyd",
    back: "Terug", close: "Maak toe", sendQ: "Stuur", open: `Vra ${SITE.name} 'n vraag, of WhatsApp ons`, typing: "Tik",
    hi: `Hallo ${SITE.name}`, iAsk: "Ek het 'n vraag", iWant: "Ek wil graag 'n afspraak vra.", nameIs: "Naam", whenIs: "Tyd wat pas", asked: "Ek het ook gevra",
  },
};

/* ==================================================================
   3. HELPERS AND ICONS
   ================================================================== */

/** The practice's WhatsApp. Until its number is known, WhatsApp opens with the message and lets you pick the chat. */
const wa = (text = SITE.whatsapp.message) => (WHATSAPP_READY ? whatsappHref(text) : `https://wa.me/?text=${encodeURIComponent(text)}`);

/** The AI's answer, or null when it can't give one within 12 seconds. */
async function askAi(history: Pick<Msg, "role" | "text">[], lang: AskLang): Promise<{ text: string; lead: boolean } | null> {
  if (!CHAT_URL || CHAT_URL === "off") return null;
  const ctl = new AbortController();
  const timer = window.setTimeout(() => ctl.abort(), 12000);
  try {
    const res = await fetch(`${CHAT_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-8).map((m) => ({ role: m.role, content: m.text })), lang }),
      signal: ctl.signal,
      credentials: "omit",
    });
    const j = (await res.json()) as { ok?: boolean; reply?: string; lead?: boolean };
    return j.ok && j.reply ? { text: j.reply, lead: !!j.lead } : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const WaGlyph = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ask-ic"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41" /></svg>
);
const wait = (ms: number) => new Promise<null>((done) => window.setTimeout(() => done(null), ms));

/** The chat so far, without the questions that were answered in the browser (pain, medicine, booking) or their answers. */
const sendable = (msgs: Msg[], team?: string[]) => {
  let skip = true; // the greeting
  return msgs.filter((m) => {
    if (m.role === "user") skip = !!answer(m.text, "en", team).fixed || m.text === T.en.book || m.text === T.af.book;
    return !skip;
  });
};
const line = (d: string, extra = "") => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`ask-ic ${extra}`}><path fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" d={d} /></svg>
);
const ICON = { close: "M6 6l12 12M18 6 6 18", back: "M15 5l-7 7 7 7", send: "M5 12h14M13 6l6 6-6 6", go: "M9 5l7 7-7 7", ask: "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-5 4v-4.1A2.5 2.5 0 0 1 4 13.5zM8.5 8.5h7M8.5 11.7h4" };

/* ==================================================================
   4. WIDGET
   ================================================================== */

export default function AskWidget({ config: c }: { config: AskConfig }) {
  const pathname = usePathname();
  const [lang, setLang] = useState<AskLang>("en");
  const [view, setView] = useState<View>(null);
  const [face, setFace] = useState<"ask" | "wa">("ask");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [card, setCard] = useState(false);
  const [past, setPast] = useState(false);
  const [aside, setAside] = useState(false);
  const [kbOpen, setKbOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const loaded = useRef(false);
  const key = `ask:${c.id}`;
  const t = T[lang];
  const shown = (past && !aside) || !!view;

  // This tab's chat and language, once.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const s = JSON.parse(sessionStorage.getItem(key) ?? "null") as Saved | null;
        if (s) {
          setMsgs(s.msgs);
          setCard(s.card);
        }
        const l = localStorage.getItem("ask:lang");
        if (l === "af" || l === "en") setLang(l);
      } catch {}
      loaded.current = true;
    });
    return () => cancelAnimationFrame(id);
  }, [key]);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({ msgs, card } satisfies Saved));
    } catch {}
  }, [key, msgs, card]);

  // Wait for the hero to scroll away; on phones, step aside over the booking section.
  useEffect(() => {
    const hero = document.getElementById("hero");
    const contact = document.getElementById("contact");
    const phone = window.matchMedia("(max-width: 1023px)");
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.target === hero) setPast(!e.isIntersecting);
        if (e.target === contact) setAside(phone.matches && e.isIntersecting);
      }),
    );
    if (hero) io.observe(hero);
    else requestAnimationFrame(() => setPast(true));
    if (contact) io.observe(contact);
    return () => {
      io.disconnect();
      setAside(false);
    };
  }, [pathname]);

  // The Ask / WhatsApp loop: only while the button shows and nothing is open.
  useEffect(() => {
    if (view || !shown) return;
    const id = window.setTimeout(() => setFace((f) => (f === "ask" ? "wa" : "ask")), face === "ask" ? 3600 : 2600);
    return () => window.clearTimeout(id);
  }, [face, view, shown]);

  // Newest message always in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing, card, view]);

  // Phone keyboard: keep the chat above it.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv || view !== "chat") return;
    const fit = () => {
      const kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      rootRef.current?.style.setProperty("--ask-kb", `${kb}px`);
      rootRef.current?.style.setProperty("--ask-vh", `${vv.height}px`);
      setKbOpen(kb > 120);
    };
    fit();
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
    return () => {
      vv.removeEventListener("resize", fit);
      vv.removeEventListener("scroll", fit);
    };
  }, [view]);

  // Escape closes; tapping outside closes the menu.
  useEffect(() => {
    if (!view) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setView(null);
      launcherRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (view === "menu" && !rootRef.current?.contains(e.target as Node)) setView(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [view]);

  const pickLang = (l: AskLang) => {
    setLang(l);
    try {
      localStorage.setItem("ask:lang", l);
    } catch {}
    // Only the greeting so far: swap it, rather than greeting twice.
    setMsgs((m) => (m.length === 1 ? [{ ...m[0], text: c[l].greet }] : m));
  };

  const openChat = () => {
    setView("chat");
    if (!msgs.length) setMsgs([{ id: uid(), role: "assistant", text: c[lang].greet }]);
    // On phones the keyboard would cover the greeting, so only focus on computers.
    if (window.matchMedia("(pointer: fine)").matches) window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 80);
  };
  const close = () => {
    setView(null);
    launcherRef.current?.focus({ preventScroll: true });
  };

  const ask = async (text: string, typed: boolean) => {
    const q = text.trim().slice(0, 300);
    if (!q || typing) return;
    const l = typed ? guessLang(q, lang) : lang;
    if (l !== lang) setLang(l);
    setInput("");
    setCard(false);
    setMsgs((m) => [...m, { id: uid(), role: "user", text: q, typed }]);
    setTyping(true);
    const r = answer(q, l, c.team);
    // Quick buttons and fixed answers stay in the browser; so do earlier health questions.
    const ai = typed && !r.fixed ? await askAi([...sendable(msgs, c.team), { role: "user", text: q }], l) : await wait(520);
    setMsgs((m) => [...m, { id: uid(), role: "assistant", text: ai?.text ?? r.text, actions: r.actions, q }]);
    setTyping(false);
    if (r.lead || ai?.lead) setCard(true);
  };

  const startBooking = () => {
    setMsgs((m) => [...m, { id: uid(), role: "user", text: t.book }, { id: uid(), role: "assistant", text: t.bookAsk }]);
    setCard(true);
  };

  const sendRequest = (name: string, when: string) => {
    const asked = msgs.filter((m) => m.typed).slice(-3).map((m) => `- ${m.text}`);
    const text = [`${t.hi}. ${t.iWant}`, `${t.nameIs}: ${name}`, when && `${t.whenIs}: ${when}`, asked.length ? `\n${t.asked}:\n${asked.join("\n")}` : ""].filter(Boolean).join("\n");
    window.open(wa(text), "_blank", "noopener");
    setCard(false);
    setMsgs((m) => [...m, { id: uid(), role: "assistant", text: t.sent(name) }]);
  };

  const cls = ["ask-root", `ask-${c.id}`, shown && "is-ready", view && "is-open", view === "chat" && "chat-open", kbOpen && view === "chat" && "kb-open"].filter(Boolean).join(" ");
  const toggle = (
    <span className="ask-lt" role="group" aria-label="Language / Taal">
      <button type="button" aria-pressed={lang === "en"} onClick={() => pickLang("en")}>EN</button>
      <button type="button" aria-pressed={lang === "af"} onClick={() => pickLang("af")}>AF</button>
    </span>
  );

  return (
    <div ref={rootRef} className={cls} data-face={face} lang={lang === "af" ? "af" : undefined}>
      {view && <div className="ask-dim" aria-hidden="true" onClick={() => setView(null)} />}

      {view === "menu" && (
        <div className="ask-menu" role="dialog" aria-label={t.menu}>
          <div className="ask-menu-h">
            <span className="ask-av">{c.mark}</span>
            <p><b>{c[lang].assistant}</b><span>{t.menu}</span></p>
            {toggle}
          </div>
          <button type="button" className="ask-opt" onClick={openChat}>
            <span className="ask-oi">{line(ICON.ask)}</span>
            <span className="ask-ot"><b>{t.aiTitle}</b><span>{t.aiSub}</span></span>
            {line(ICON.go, "ask-arr")}
          </button>
          <a className="ask-opt wa" href={wa()} target="_blank" rel="noopener noreferrer" onClick={() => setView(null)}>
            <span className="ask-oi"><WaGlyph /></span>
            <span className="ask-ot"><b>WhatsApp</b><span>{t.waSub}</span></span>
            {line(ICON.go, "ask-arr")}
          </a>
        </div>
      )}

      {view === "chat" && (
        <div className="ask-chat" role="dialog" aria-label={c[lang].assistant}>
          <div className="ask-ch">
            <span className="ask-av">{c.mark}</span>
            <p className="ask-tt"><b>{c[lang].assistant}</b><span>{t.sub}</span></p>
            {toggle}
            <button type="button" className="ask-ibtn" onClick={close} aria-label={t.close}>{line(ICON.close)}</button>
          </div>
          <a className="ask-strip" href={wa()} target="_blank" rel="noopener noreferrer"><WaGlyph /><span>{t.strip}</span></a>

          <div className="ask-msgs" ref={listRef} aria-live="polite" data-lenis-prevent>
            {msgs.map((m) =>
              m.role === "user" ? (
                <p className="ask-b me" key={m.id}>{m.text}</p>
              ) : (
                <div className="ask-botrow" key={m.id}>
                  <span className="ask-mini" aria-hidden="true">{c.mark}</span>
                  <div className="ask-b bot">
                    <p>{m.text}</p>
                    {m.actions && <Actions list={m.actions} t={t} q={m.q ?? ""} onBook={startBooking} onLeave={() => setView(null)} />}
                  </div>
                </div>
              ),
            )}
            {typing && (
              <div className="ask-botrow">
                <span className="ask-mini" aria-hidden="true">{c.mark}</span>
                <p className="ask-b bot ask-dots" aria-label={t.typing}><i /><i /><i /></p>
              </div>
            )}
            {card && <RequestCard t={t} onSend={sendRequest} onLater={() => setCard(false)} />}
          </div>

          {!typing && !card && (
            <div className="ask-quick">
              {c[lang].quick.map((q) => (
                <button type="button" key={q} className="ask-q" onClick={() => ask(q, false)}>{q}</button>
              ))}
              <button type="button" className="ask-q lead" onClick={startBooking}>{t.book}</button>
            </div>
          )}
          <form className="ask-compose" onSubmit={(e: FormEvent) => { e.preventDefault(); ask(input, true); }}>
            <input ref={inputRef} type="text" value={input} maxLength={300} placeholder={t.placeholder} aria-label={t.placeholder} onChange={(e) => setInput(e.target.value)} enterKeyHint="send" autoComplete="off" />
            <button type="submit" className="ask-send" disabled={!input.trim() || typing} aria-label={t.sendQ}>{line(ICON.send)}</button>
          </form>
          <p className="ask-disc">{t.note}</p>
        </div>
      )}

      <button ref={launcherRef} type="button" className="ask-launcher" inert={!shown} aria-haspopup="dialog" aria-expanded={!!view} aria-label={t.open} onClick={() => (view ? setView(null) : msgs.length > 1 ? openChat() : setView("menu"))}>
        {c.launcher({ lang })}
      </button>
    </div>
  );
}

/* ==================================================================
   5. ACTIONS
   ================================================================== */

function Actions({ list, t, q, onBook, onLeave }: { list: AskAction[]; t: (typeof T)["en"]; q: string; onBook: () => void; onLeave: () => void }) {
  const out = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <span className="ask-acts">
      {list.map((a) => {
        if (a === "call") return PHONE_READY && <a key={a} href={`tel:${SITE.phone.tel}`}>{t.call} {SITE.phone.display}</a>;
        if (a === "emergency") return <a key={a} href="tel:112">{t.emergency}</a>;
        if (a === "wa") return <a key={a} className="wa" href={wa(`${t.hi}. ${t.iAsk}: ${q}`)} {...out}><WaGlyph />{t.wa}</a>;
        if (a === "maps") return <a key={a} href={SITE.maps} {...out}>{t.maps}</a>;
        if (a === "treatments") return <a key={a} href="/treatments/" onClick={onLeave}>{t.treatments}</a>;
        return <button key={a} type="button" onClick={onBook}>{t.bookBtn}</button>;
      })}
    </span>
  );
}

/* ==================================================================
   6. REQUEST CARD
   ================================================================== */

function RequestCard({ t, onSend, onLater }: { t: (typeof T)["en"]; onSend: (name: string, when: string) => void; onLater: () => void }) {
  const [name, setName] = useState("");
  const [when, setWhen] = useState("");
  const [err, setErr] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr(true);
    onSend(name.trim().slice(0, 80), when.trim().slice(0, 80));
  };
  return (
    <form className="ask-card" onSubmit={submit} noValidate>
      <b>{t.book}</b>
      <label>{t.name}<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={err} aria-describedby={err ? "ask-err" : undefined} /></label>
      {err && <span id="ask-err" className="ask-err" role="alert">{t.errName}</span>}
      <label>{t.when}<input value={when} onChange={(e) => setWhen(e.target.value)} placeholder={t.whenPh} autoComplete="off" /></label>
      <div className="ask-row">
        <button type="submit" className="ask-btn wa"><WaGlyph />{t.send}</button>
        <button type="button" className="ask-btn ghost" onClick={onLater}>{t.later}</button>
      </div>
      <small>{t.privacy} <a href="/privacy/">{t.privacyLink}</a></small>
    </form>
  );
}
