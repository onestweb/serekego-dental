"use client";

/* ==================================================================
   ASK + WHATSAPP (Serekego Dental)
   ------------------------------------------------------------------
   The button is the clock from the logo. The words travel round the dial,
   the mint hand sweeps to the next quarter, and the tooth at the centre
   changes to WhatsApp.

   The logic is in AskWidget.tsx, the answers in answers.ts and the
   look in ask.css (THEME). Only the words and the button live here.
   ================================================================== */

import { Mark } from "@/components/ui/brand/Logo";
import AskWidget, { WaGlyph, type AskConfig, type AskLang } from "./AskWidget";
import "./ask.css";

const TOOTH =
  "M30 28 C30 16 44 12 52 18 C56 21 64 21 68 18 C76 12 90 16 90 28 C90 44 84 54 82 70 C80 86 78 104 70 104 C62 104 64 80 60 80 C56 80 58 104 50 104 C42 104 40 86 38 70 C36 54 30 44 30 28 Z";

function Launcher({ lang }: { lang: AskLang }) {
  const ask = lang === "af" ? "VRA SEREKEGO" : "ASK SEREKEGO";
  return (
    <span className="sk-dial">
      <svg viewBox="0 0 112 112" aria-hidden="true">
        <defs>
          <path id="sk-round" d="M56 56 m0 41.5 a41.5 41.5 0 1 1 0.01 0" />
        </defs>
        <circle cx="56" cy="56" r="55" fill="#ffffff" />
        <circle className="sk-band" cx="56" cy="56" r="44.5" />
        <circle className="sk-band wa" cx="56" cy="56" r="44.5" />
        <g className="sk-words">
          <text textLength="256">
            <textPath href="#sk-round">{`${ask} • ${ask} • `}</textPath>
          </text>
        </g>
        <g className="sk-words wa">
          <text textLength="256">
            <textPath href="#sk-round">WHATSAPP US • WHATSAPP US • </textPath>
          </text>
        </g>
        <path className="sk-sweep" d="M56 23 A33 33 0 0 1 89 56" />
        <g className="sk-tooth">
          <path d={TOOTH} transform="translate(29 28) scale(.45)" />
        </g>
      </svg>
      <span className="sk-wa">
        <WaGlyph />
      </span>
    </span>
  );
}

const CONFIG: AskConfig = {
  id: "sk",
  mark: <Mark />,
  en: {
    assistant: "Ask Serekego",
    greet: "Hello! Ask me about our hours, a treatment or asking for a time. I answer from our website.",
    quick: ["When are you open?", "Where are you?"],
  },
  af: {
    assistant: "Vra Serekego",
    greet: "Hallo! Vra my oor ons ure, 'n behandeling of hoe om 'n tyd te vra. Ek antwoord uit ons webwerf.",
    quick: ["Wanneer is julle oop?", "Waar is julle?"],
  },
  launcher: ({ lang }) => <Launcher lang={lang} />,
};

export default function AskSite() {
  return <AskWidget config={CONFIG} />;
}
