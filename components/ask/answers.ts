/* ==================================================================
   BUILT-IN ANSWERS (safety first, and the backup for the AI)
   ------------------------------------------------------------------
   Runs in the visitor's browser: a typed question is matched to this
   website's own facts (site.ts and lib/content.ts), in English or
   Afrikaans. What it can't answer goes to the practice on WhatsApp,
   with the question already written out.

   AskWidget.tsx shows these answers itself when they are marked fixed
   (emergencies, pain, medicine, booking, prices, medical aid), and the
   question then never leaves the browser. Everything else goes to the
   AI, and the answer here is used when the AI is slow, down or over its
   daily limit.

   This file is identical on every dentist site.

   The order matters:
     1. Safety: trouble breathing or swallowing, then pain and injury
     2. Medical advice (never given)
     3. Booking, then the practice's own facts
     4. Treatments and the written questions, best match first
     5. Not on the website: offer WhatsApp

   Sections in this file:
     1. TYPES
     2. WORDS (what to listen for)
     3. FACTS (from site.ts and lib/content.ts)
     4. ANSWER
   ================================================================== */

import { SITE } from "@/components/ui/site";
import { EXAM_NOTE, HOME_FAQ, HOURS_LINE, TREATMENT_FAQ, TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. TYPES
   ================================================================== */

export type AskLang = "en" | "af";
/** Buttons under an answer. wa carries the visitor's question to WhatsApp. */
export type AskAction = "call" | "emergency" | "wa" | "maps" | "treatments" | "book";
export type AskReply = { text: string; actions?: AskAction[]; lead?: boolean; /** Always said word for word, never by the AI. */ fixed?: boolean };

/* ==================================================================
   2. WORDS
   ================================================================== */

const AF_WORDS = /\b(ek|jy|julle|ons|ny|nie|wat|waar|wanneer|hoe|hoeveel|kan|het|vir|dit|die|asseblief|dankie|tande?|tandarts|afspraak|seer|pyn|tandpyn|oop|kos|goeie|hallo|graag|doen|watter|behandelings?|kind|kinders|mediese|fonds)\b/gi;

const EMERGENCY =
  /(can(no|')?t|cannot|hard to|struggl\w*|trouble|difficult\w*|battl\w*|sukkel\w*|kan nie)[\w\s']{0,24}\b(breath\w*|swallow\w*|asem\w*|sluk\w*)|\b(choking|unconscious|passed out|bewusteloos)\b|bleed\w*[\w\s']{0,20}(won'?t|not|doesn'?t|does not) stop|(won'?t|not|can'?t) stop bleeding|hou nie op (met )?bloei/i;
const PAIN =
  /\b(pain|painful|sore|tooth ?ache|aches?|aching|hurts?|hurting|throbb\w*|swell\w*|swollen|puffy|bleed\w*|abscess|pus|infect\w*|fever|emergenc\w*|urgent\w*|knocked|broke|broken|cracked|chipped|fell out|accident|injur\w*|seer|pyn|tandpyn|swel\w*|geswel\w*|bloei\w*|gebreek\w*|afgebreek\w*|koors|noodgeval|dringend|bohloko|opela)\b/i;
/** "Will it hurt?" is a worry about treatment, not pain now. */
const WORRY = /\b(will|would|does|gaan|sal)\b.{0,40}\b(hurt|pain|painful|sore|seer|pyn)\b|\b(is|are) (it|a|an|the|getting|having|root canals?|extractions?|fillings?)\b.{0,30}\b(painful|sore)\b|\b(pain ?free|painless|pynloos)\b/i;
const MINE = /\b(my|i have|i've|i'm|i am|ek|myne|swell\w*|swollen|bleed\w*|knocked|broken?)\b/i;
const ADVICE =
  /\b(should i take|can i take|what (can|must|should) i (take|use)|medicines?|medication|antibiotics?|pain ?killers?|panado|ibuprofen|dosage|diagnos\w*|is it normal|what is wrong|what'?s wrong|home remed\w*|medisyne|antibiotika|pynstillers?|is dit normaal|wat is fout)\b/i;
const CHANGE = /\b(cancel|reschedul\w*|(change|move|shift)\b.{0,20}\b(appointment|booking|time)|kanselleer|skuif)\b/i;
const HOWBOOK = /\b(book\w*|appointments?|schedule|available|availability|slot|come in|see (a|the) dentist|call me|bespreek|besprekings?|afsprake?|afspraak)\b/i;
const AID = /\b(medical aid|medaid|discovery|bonitas|gems|polmed|momentum|medihelp|bestmed|insurance|mediese fonds|medies)\b/i;
const PRICE = /\b(prices?|pricing|costs?|how much|fees?|quote|rates?|pay|payment|cash|card|instal\w*|afford\w*|cheap|expensive|specials?|prys|pryse|kos dit|hoeveel|betaal\w*|koste)\b/i;
const HOURS = /\b(hours?|open|opens|opening|close(?! to)|closes|closing|closed|saturdays?|sundays?|weekends?|holidays?|today|tomorrow|tonight|evenings?|ure|oop|toe|saterda[eg]*|sonda[eg]*|naweek|vandag|môre)\b/i;
const WHERE = /\b(where|address|locat\w*|directions?|map|find you|near|parking|waar|adres|aanwysings|parkering)\b/i;
const PHONE = /\b(phone|number|contact|email|e-mail|telephone|bel|nommer|kontak|epos)\b/i;
const WHO = /\b(who|which dentist|the dentist'?s? name|doctor'?s? name|wie|tandarts is|dokters?)\b/i;
const NERVOUS = /\b(nervous|anxious|anxiety|scared|afraid|fear|phobia|bang|senuweeagtig)\b/i;
const FIRST = /\b(first (visit|time|appointment)|new patients?|what (should|must|do) i bring|bring with|eerste (besoek|afspraak)|nuwe pasi[eë]nt\w*|saambring)\b/i;
const KIDS = /\b(child|children|child'?s|kids?|baby|toddler|teen\w*|son|daughter|kind(?! of)|kinders|baba)\b/i;
const LIST = /\b(what|which|wat|watter)\b.{0,30}\b(treatments?|services?|offer|do you (do|treat)|behandelings?|dienste|doen julle|bied)\b|^(treatments?|services?|behandelings?|dienste)\??$/i;
const HUMAN = /\b(human|real person|speak to|talk to|receptionist|reception|iemand|ontvangs)\b/i;
const HI = /^(hi|hey|hello|hallo|good (morning|afternoon|evening)|goeie\w*|howzit|haai|dumela\w*|lumela\w*|sawubona|molo)\b/i;
const THANKS = /\b(thanks?|thank you|dankie|ke a leboha|great|perfect)\b|^ok(ay)?$/i;

/** Treatments people ask for that this website doesn't describe. */
const NOT_LISTED = /\b(implants?|braces|orthodont\w*|aligners?|invisalign|veneers?|wisdom t(oo|ee)th|botox|fillers?|gold t(oo|ee)th|grillz?|sedation|laughing gas|inplantings?|draadjies|verstandtand\w*)\b/i;

/** Everyday words for each treatment (both languages), and its Afrikaans answer. */
const TREAT: Record<string, { re: RegExp; af: string }> = {
  "check-up": { re: /\b(check.?ups?|examination|ondersoek\w*|roetine)\b/i, af: "'n Ondersoek van jou tande, tandvleis en byt, en 'n kans om te praat oor enigiets wat jou pla." },
  assessment: { re: /\b(assessments?|consultations?|don'?t know what|not sure what|konsultasies?|assessering)\b/i, af: "'n Eerste afspraak wat jou gesondheidsgeskiedenis en die toestand van jou tande en tandvleis opneem." },
  cleaning: { re: /\b(clean\w*|scale|scaling|polish\w*|tartar|plaque|skoonmaak|skoon|tandsteen|poleer\w*)\b/i, af: "'n Professionele skoonmaak wat verharde plaak (tandsteen) van die tande en langs die tandvleis verwyder." },
  gums: { re: /\b(gums?|gingivitis|tandvleis)\b/i, af: "Sorg vir die tandvleis en die dele wat jou tande in plek hou." },
  fillings: { re: /\b(fill\w*|cavit\w*|decay\w*|holes?|vulsels?|gaatjies?|gat)\b/i, af: "Materiaal wat in 'n tand geplaas word om skade deur bederf of slytasie te herstel." },
  crowns: { re: /\b(crowns?|bridges?|caps?|kroon|krone|brug|brue)\b/i, af: "'n Kroon is 'n kappie wat 'n beskadigde tand bedek. 'n Brug vul 'n gaping en word deur die tande langsaan gestut." },
  "root-canal": { re: /\b(root.?canals?|nerve|wortelkanaal\w*|senuwee)\b/i, af: "Behandeling van die sagte binneste deel van die tand wanneer dit ontsteek of erg beskadig is." },
  extractions: { re: /\b(extract\w*|remov\w* (a |my |the )?(tooth|teeth)|pull\w*|taken out|take out|trek|uithaal)\b/i, af: "Die verwydering van 'n tand, wanneer dit die ooreengekome opsie is." },
  dentures: { re: /\b(dentures?|false teeth|missing (tooth|teeth)|gap|gaps|replace\w*|kunsgebit\w*|kunstande|valstande|ontbrekende)\b/i, af: "Verwyderbare tande wat sommige of al jou natuurlike tande vervang." },
  whitening: { re: /\b(whiten\w*|white|whiter|bleach\w*|stain\w*|yellow|bleik\w*|witter|wit)\b/i, af: "'n Kosmetiese behandeling wat die kleur van natuurlike tande ligter maak. Dit pas nie almal nie." },
  children: { re: KIDS, af: "Ondersoeke, raad en alledaagse tandsorg vir kinders." },
};

/* ==================================================================
   3. FACTS
   ================================================================== */

/** A placeholder number (all zeros) is never given out or dialled. */
export const PHONE_READY = !/0{7}$/.test(SITE.phone.tel);
export const WHATSAPP_READY = !/0{7}$/.test(SITE.whatsapp.number);

const AFDAY: Record<string, string> = { "Mon-Fri": "Maandag tot Vrydag", Sat: "Saterdag", Sun: "Sondag" };
const HOURS_AF = (() => {
  const open = SITE.hours.filter((h) => !h.closed).map((h) => `${AFDAY[h.days]} ${h.open} tot ${h.close}`);
  const shut = SITE.hours.filter((h) => h.closed).map((h) => AFDAY[h.days]);
  return `${open.join(", ")}.${shut.length ? ` Toe op ${shut.join(" en ")}.` : ""}`;
})();

const list = (names: string[], and: string) => names.join(", ").replace(/, ([^,]*)$/, ` ${and} $1`);
const NAMES = list(TREATMENTS.map((t) => t.name.toLowerCase()), "and");

const STOP = new Set("the and for you your are can how what does with have about this that from will any our there their its who when where which would could should get got need want please dentist dental tooth teeth practice treatment tell more".split(" "));
const words = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => (w.length > 4 ? w.replace(/(ings|ing|es|s)$/, "") : w));

const FAQ = [...HOME_FAQ, ...TREATMENT_FAQ].map((f) => ({ ...f, head: new Set(words(f.q)), body: new Set(words(f.a)) }));

function closest(q: string): string | null {
  const want = [...new Set(words(q))];
  let best: string | null = null;
  let top = 0;
  for (const f of FAQ) {
    const heads = want.filter((w) => f.head.has(w)).length;
    const s = heads * 2 + want.filter((w) => !f.head.has(w) && f.body.has(w)).length * 0.5;
    // Two shared words with the question itself, or one when it is nearly all the visitor typed.
    if ((heads >= 2 || (heads === 1 && want.length <= 2)) && s > top) [top, best] = [s, f.a];
  }
  return best;
}

/* ==================================================================
   4. ANSWER
   ================================================================== */

/** Afrikaans when two or more of its everyday words are there, or one in a very short question. */
export function guessLang(q: string, now: AskLang): AskLang {
  const hits = new Set((q.match(AF_WORDS) ?? []).map((w) => w.toLowerCase())).size;
  const total = q.trim().split(/\s+/).length;
  if (hits >= 2 || (hits === 1 && total <= 2 && !/^(die|kan|het|more)$/i.test(q.trim()))) return "af";
  return /\b(the|is|are|do|does|what|where|how|my|you|your|i)\b/i.test(q) ? "en" : now;
}

/** team: every dentist's name, where the practice has more than one. */
export function answer(question: string, lang: AskLang, team: string[] = [SITE.dentist.name]): AskReply {
  const q = question.trim();
  const reply = pick(q, lang, team);
  return { ...reply, fixed: [EMERGENCY, ADVICE, WORRY, PAIN, CHANGE, AID, PRICE].some((re) => re.test(q)) || !!reply.lead };
}

function pick(q: string, lang: AskLang, team: string[]): AskReply {
  const af = lang === "af";
  const say = (en: string, afr: string, actions?: AskAction[], lead?: boolean): AskReply => ({ text: af ? afr : en, actions, lead });
  const reach: AskAction[] = PHONE_READY ? ["call"] : ["wa"];
  const on = PHONE_READY ? ` on ${SITE.phone.display}` : "";
  const by = PHONE_READY ? ` by ${SITE.phone.display}` : "";

  if (EMERGENCY.test(q))
    return say(
      "Please get help now: go to the nearest emergency unit, or call 112 from any cellphone.",
      "Kry asseblief nou hulp: gaan na die naaste noodeenheid, of bel 112 vanaf enige selfoon.",
      ["emergency"],
    );
  if (ADVICE.test(q))
    return say(
      `I can't give medical advice or suggest medicine. Please speak to the practice${on}. If you have serious swelling, trouble breathing or heavy bleeding, go to an emergency unit or call 112.`,
      `Ek kan nie mediese raad gee of medisyne voorstel nie. Praat asseblief met die praktyk${by}. As jy erge swelling, moeilike asemhaling of hewige bloeding het, gaan na 'n noodeenheid of bel 112.`,
      reach,
    );
  if (WORRY.test(q) && !MINE.test(q))
    return say(
      "Everyone feels things differently. Tell the dentist if you're worried, and ask what you may feel and how discomfort is managed.",
      "Almal ervaar dit anders. Sê vir die tandarts as jy bekommerd is, en vra wat jy kan voel en hoe ongemak hanteer word.",
    );
  if (PAIN.test(q))
    return say(
      `I'm sorry you're dealing with that. Please contact the practice now${on} and describe the problem. For serious swelling, trouble breathing, heavy bleeding or a bad injury, go to the nearest emergency unit or call 112.`,
      `Ek is jammer om dit te hoor. Kontak asseblief nou die praktyk${by} en beskryf die probleem. Vir erge swelling, moeilike asemhaling, hewige bloeding of 'n ernstige besering, gaan na die naaste noodeenheid of bel 112.`,
      [...reach, "emergency"],
    );
  if (CHANGE.test(q))
    return say(
      "Please let reception know as early as you can, and ask for another time.",
      "Laat weet asseblief ontvangs so vroeg as moontlik, en vra vir 'n ander tyd.",
      ["wa", ...(PHONE_READY ? (["call"] as AskAction[]) : [])],
    );
  if (AID.test(q))
    return say(
      "Please ask reception, with the name of your scheme and plan. They can tell you what applies before you come in.",
      "Vra asseblief vir ontvangs, met die naam van jou fonds en plan. Hulle kan sê wat geld voordat jy inkom.",
      ["wa"],
    );
  if (PRICE.test(q))
    return say(
      "There are no prices on the website, because the cost depends on what you need. Reception can tell you about consultation fees and ways to pay.",
      "Daar is nie pryse op die webwerf nie, want die koste hang af van wat jy nodig het. Ontvangs kan jou sê van konsultasiefooie en hoe jy kan betaal.",
      ["wa"],
    );
  if (HOWBOOK.test(q))
    return say(
      "Happy to help. Fill this in and WhatsApp opens with your request written out.",
      "Ek help graag. Vul dit in en WhatsApp maak oop met jou versoek klaar geskryf.",
      undefined,
      true,
    );
  if (FIRST.test(q)) {
    if (/bring/i.test(q))
      return say(
        "Your ID, your medical aid card if you have one, and a list of any medicines you take.",
        "Jou ID, jou mediese fonds-kaart as jy een het, en 'n lys van enige medisyne wat jy neem.",
        ["book"],
      );
    return say(
      "At a first visit you talk about your health and concerns, the dentist examines your teeth and gums, and you go through what was found and your options.",
      "By 'n eerste besoek praat jy oor jou gesondheid en bekommernisse, die tandarts ondersoek jou tande en tandvleis, en julle bespreek wat gevind is en jou opsies.",
      ["book"],
    );
  }
  if (NERVOUS.test(q))
    return say(
      "You're welcome to say so when you ask for an appointment. Tell the dentist what worries you before anything starts, and ask what each step involves.",
      "Jy is welkom om dit te sê wanneer jy 'n afspraak vra. Vertel die tandarts wat jou pla voordat enigiets begin, en vra wat elke stap behels.",
      ["book"],
    );
  if (NOT_LISTED.test(q))
    return say(
      "That isn't on our website, so I'd rather not guess. The practice can tell you if they do it.",
      "Dit is nie op ons webwerf nie, so ek wil nie raai nie. Die praktyk kan jou sê of hulle dit doen.",
      ["wa"],
    );
  if (LIST.test(q))
    return say(`This site covers ${NAMES}. ${EXAM_NOTE}`, "Ons webwerf beskryf onder andere ondersoeke, skoonmaak, vulsels, krone en brûe, wortelkanale, trek van tande en kunsgebitte. Net 'n ondersoek kan bepaal watter behandeling pas.", ["treatments"]);

  const t = TREATMENTS.find((x) => TREAT[x.id]?.re.test(q));
  if (t && /how often|hoe gereeld/i.test(q))
    return say("That differs from person to person. Ask the dentist at your visit how often you should come.", "Dit verskil van mens tot mens. Vra die tandarts by jou besoek hoe gereeld jy moet kom.", ["book"]);
  if (t) return say(`${t.long} ${EXAM_NOTE}`, `${TREAT[t.id].af} Net 'n ondersoek kan bepaal watter behandeling pas.`, ["treatments", "book"]);
  if (KIDS.test(q))
    return say("Please ask reception about appointments for children, and mention your child's age.", "Vra asseblief vir ontvangs oor afsprake vir kinders, en noem jou kind se ouderdom.", ["wa"]);

  if (WHERE.test(q))
    return say(
      `We're at ${SITE.addressLine}. ${SITE.landmark}.${/park/i.test(q) ? " Parking isn't on the website, so please ask reception." : ""}`,
      `Ons is by ${SITE.addressLine}.${/park/i.test(q) ? " Parkering is nie op die webwerf nie, so vra asseblief vir ontvangs." : ""}`,
      ["maps"],
    );
  if (HOURS.test(q))
    return say(
      `Our hours are: ${HOURS_LINE} Please check with reception for public holidays. Reception confirms every appointment time.`,
      `Ons ure is: ${HOURS_AF} Vra asseblief vir ontvangs oor openbare vakansiedae. Ontvangs bevestig elke afspraak.`,
      ["book"],
    );
  if (WHO.test(q))
    return team.length > 1
      ? say(`Our dentists are ${list(team, "and")}. You can read more on the About Us page.`, `Ons tandartse is ${list(team, "en")}. Jy kan meer lees op die bladsy About Us.`, ["book"])
      : say(`Our dentist is ${team[0]}. You can read more on the About Us page.`, `Ons tandarts is ${team[0]}. Jy kan meer lees op die bladsy About Us.`, ["book"]);
  if (HUMAN.test(q) || PHONE.test(q))
    return say(
      PHONE_READY ? `You can call us on ${SITE.phone.display}, or send a WhatsApp message.` : "You can send us a WhatsApp message.",
      PHONE_READY ? `Jy kan ons bel by ${SITE.phone.display}, of 'n WhatsApp stuur.` : "Jy kan vir ons 'n WhatsApp stuur.",
      ["wa", ...(PHONE_READY ? (["call"] as AskAction[]) : [])],
    );

  const near = closest(q);
  if (near && !af) return { text: near, actions: ["wa"] };
  if (HI.test(q))
    return say("Hello! Ask me about our hours, where we are, treatments or a first visit.", "Hallo! Vra my oor ons ure, waar ons is, behandelings of 'n eerste besoek.");
  if (THANKS.test(q)) return say("It's a pleasure. Anything else I can help with?", "Dis 'n plesier. Kan ek nog met iets help?");
  return say(
    "That isn't on our website, so I'd rather not guess. Send your question on WhatsApp and the practice can answer you.",
    "Dit is nie op ons webwerf nie, so ek wil nie raai nie. Stuur jou vraag op WhatsApp, dan kan die praktyk jou antwoord.",
    ["wa"],
  );
}
