/* ==================================================================
   CONTENT (treatments, questions and visit steps)
   ------------------------------------------------------------------
   Shared by the Home and Treatments pages and the assistant, so a
   treatment or an answer only changes here.

   TO CONFIRM: the practice has not given its treatment list yet, so
   these are sample entries (the demo bar at the top of the site says
   so). Before launch, keep only the treatments the practice offers.

   House rules for this text: no prices, no treatment times, no
   promises about results or pain, and no diagnosis. Every entry says
   what it is, why it may be discussed, what generally happens and
   what to ask.
   ================================================================== */

import { SITE } from "@/components/ui/site";

const DAYNAME: Record<string, string> = { "Mon-Fri": "Monday to Friday", Sat: "Saturday", Sun: "Sunday" };
/** "Monday to Friday 08:00 to 17:00, Saturday 08:00 to 12:00. Closed on Sundays." built from SITE.hours */
export const HOURS_LINE = (() => {
  const open = SITE.hours.filter((h) => !h.closed).map((h) => `${DAYNAME[h.days]} ${h.open} to ${h.close}`);
  const shut = SITE.hours.filter((h) => h.closed).map((h) => `${DAYNAME[h.days]}s`);
  return `${open.join(", ")}.${shut.length ? ` Closed on ${shut.join(" and ")}.` : ""}`;
})();

/** The line that belongs beside every treatment list. */
export const EXAM_NOTE = "Only a dental examination can determine the appropriate treatment.";

export type Group = "prevention" | "repair" | "pain" | "replace" | "appearance" | "children";

export type Treatment = {
  id: string;
  group: Group;
  name: string;
  short: string;
  /** What is it? */
  long: string;
  /** Why might it be recommended? */
  why: string;
  /** What generally happens? */
  happens: string;
  /** What should I ask at the consultation? */
  ask: string;
};

export const TREATMENTS: Treatment[] = [
  {
    id: "check-up",
    group: "prevention",
    name: "Check-ups and consultations",
    short: "A look at your teeth and gums, and a plan in plain words.",
    long: "An examination of your teeth, gums and bite, and a chance to talk about anything that worries you.",
    why: "For a regular check, a new concern, or when it has been a while since you saw a dentist.",
    happens: "The dentist asks about your health, examines your mouth and may suggest X-rays. Then you go through what was found and what your options are.",
    ask: "What did you find, what are my options, and what can wait?",
  },
  {
    id: "assessment",
    group: "prevention",
    name: "New patient assessments",
    short: "A fuller first look, for new patients.",
    long: "A first appointment that records your health history and the condition of your teeth and gums.",
    why: "When you are new to the practice, or not sure what you need.",
    happens: "You talk about your history and concerns, the dentist examines your mouth, and you leave knowing the suggested next steps.",
    ask: "What should I deal with first, and what will each step involve?",
  },
  {
    id: "cleaning",
    group: "prevention",
    name: "Scale and polish",
    short: "Removes the build-up that brushing can't reach.",
    long: "A professional clean that removes hardened plaque, called tartar, from the teeth and along the gum line.",
    why: "When there is build-up you can't brush away, or as part of looking after your gums.",
    happens: "The build-up is loosened and removed, and the teeth are polished. Some people notice sensitivity, so say if you need a break.",
    ask: "How often should I have this done, and what can I do better at home?",
  },
  {
    id: "gums",
    group: "prevention",
    name: "Gum care",
    short: "For gums that bleed, swell or feel tender.",
    long: "Care for the gums and the structures that hold your teeth in place.",
    why: "Bleeding, swollen or tender gums are worth having looked at, even if nothing hurts.",
    happens: "The dentist examines your gums, explains what they see and discusses cleaning, home care and any follow-up.",
    ask: "What is causing this, and how will we know if it is improving?",
  },
  {
    id: "fillings",
    group: "repair",
    name: "Fillings",
    short: "Repairs a tooth with a cavity or a small chip.",
    long: "A material placed in a tooth to repair damage from decay or wear.",
    why: "The dentist may suggest one for a cavity, a chip or an old filling that has worn out.",
    happens: "The tooth is examined, and the area can be numbed. The damaged part is removed and the tooth is built up again.",
    ask: "Which filling materials could suit this tooth, and what are the differences?",
  },
  {
    id: "crowns",
    group: "repair",
    name: "Crowns and bridges",
    short: "Covers a weak tooth, or fills a gap.",
    long: "A crown is a cap that covers a damaged tooth. A bridge fills a gap, supported by the teeth beside it.",
    why: "They may be discussed when a tooth is cracked or heavily filled, or when a tooth is missing.",
    happens: "The dentist checks the teeth involved and takes a scan or mould. The crown or bridge is made to fit and placed at a later visit.",
    ask: "Is a crown or bridge my only option, and what happens if I wait?",
  },
  {
    id: "root-canal",
    group: "pain",
    name: "Root canal treatment",
    short: "Treats the inside of a damaged or infected tooth.",
    long: "Treatment of the soft inner part of the tooth, called the pulp, when it is infected or badly damaged.",
    why: "The dentist may discuss it when an examination and X-rays show the inside of a tooth is affected and the tooth may still be restorable.",
    happens: "The area is numbed, the inside of the tooth is cleaned and sealed, and the tooth is then restored. It can take more than one visit.",
    ask: "Can this tooth be restored, and what are the alternatives?",
  },
  {
    id: "extractions",
    group: "pain",
    name: "Extractions",
    short: "Removing a tooth, when that is the agreed option.",
    long: "The removal of a tooth.",
    why: "It may be discussed when a tooth is too damaged to restore, or is causing other problems.",
    happens: "The dentist explains why it is suggested and what else could be done. The area is numbed, the tooth is removed and you are told how to care for the area.",
    ask: "Are there other options, and what happens to the gap afterwards?",
  },
  {
    id: "dentures",
    group: "replace",
    name: "Dentures",
    short: "Removable replacements for missing teeth.",
    long: "Removable teeth that replace some or all of your natural teeth.",
    why: "When missing teeth affect how you eat, speak or feel about your smile.",
    happens: "The dentist examines your mouth and takes moulds. Dentures are tried in, fitted and adjusted over a number of visits.",
    ask: "What are the other ways to replace my teeth, and how do I look after dentures?",
  },
  {
    id: "whitening",
    group: "appearance",
    name: "Teeth whitening",
    short: "For teeth that look stained or darker than you'd like.",
    long: "A cosmetic treatment that lightens the colour of natural teeth.",
    why: "If you would like to change the colour of your teeth. It doesn't suit everyone, and it doesn't change fillings or crowns.",
    happens: "The dentist first checks your teeth and gums and explains the methods, the possible sensitivity and what you can realistically expect.",
    ask: "Am I a good candidate, and how might my fillings or crowns look afterwards?",
  },
  {
    id: "children",
    group: "children",
    name: "Children's dentistry",
    short: "Check-ups and everyday care for children.",
    long: "Check-ups, advice and everyday dental care for children.",
    why: "For a first visit, a regular check, or if your child complains about a tooth.",
    happens: "The dentist looks at your child's teeth and talks to you both about brushing, food and anything that needs attention.",
    ask: "When should my child come back, and what should we do at home?",
  },
];

export const GROUPS: { id: Group; name: string; intro: string }[] = [
  { id: "prevention", name: "Check-ups and prevention", intro: "Regular looks, cleaning and gum care." },
  { id: "repair", name: "Fillings and repairs", intro: "For teeth that are decayed, chipped or cracked." },
  { id: "pain", name: "Tooth pain and extractions", intro: "For a tooth that hurts or is badly damaged." },
  { id: "replace", name: "Replacing missing teeth", intro: "Options for gaps, large and small." },
  { id: "appearance", name: "The look of your teeth", intro: "Cosmetic care, after an examination." },
  { id: "children", name: "Children", intro: "Everyday care for younger patients." },
];

export const VISIT_STEPS = [
  { title: "Choose a preferred time", text: "Pick the day and the part of the day that suit you best, and send your request." },
  { title: "Wait for confirmation", text: "Your appointment is set once reception replies with a confirmed time." },
  { title: "What to bring", text: "Your ID, your medical aid card if you have one, and a list of any medicines you take." },
  { title: "At your visit", text: "The dentist examines you and explains what was found. Ask about your options and costs." },
];

/** Questions on the Home page. */
export const HOME_FAQ = [
  { q: "Is my time booked when I send the request?", a: "Not yet. You're telling us what suits you. Your appointment is set when reception confirms a time." },
  { q: "I'm not sure what to book. What do I choose?", a: "Choose an assessment. The dentist examines you first and then explains the options." },
  { q: "Where is Room 204?", a: `${SITE.addressLine}. The steps on this page show the way.` },
  { q: "How do I move my appointment?", a: "Call or message reception as early as you can, and ask for another time." },
  { q: "How do I ask about costs or medical aid?", a: "Ask reception before your visit. They can tell you which payment options and medical aids apply." },
  { q: "What if it's urgent?", a: "Call the practice and describe the problem. For serious swelling, trouble breathing, heavy bleeding or an injury, go to the nearest emergency unit or call 112." },
];

/** Questions on the Treatments page. */
export const TREATMENT_FAQ = [
  { q: "What happens during a consultation?", a: "You talk about your health and concerns, the dentist examines your teeth and gums, and you go through what was found and the options." },
  { q: "How do I know which treatment I need?", a: "You don't need to know. Ask for an assessment. The dentist decides what is suitable after examining you, and explains why." },
  { q: "How long will treatment take?", a: "That depends on the treatment and on you. After the assessment, ask how many visits to plan for and how long each may take." },
  { q: "Will it hurt?", a: "Everyone feels things differently. Tell the dentist if you're worried, and ask what you may feel and how discomfort is managed." },
  { q: "Can every tooth be saved?", a: "No. The dentist examines the tooth, tells you whether it can be restored and discusses the alternatives." },
];
