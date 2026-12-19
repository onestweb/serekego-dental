/* ==================================================================
   CONTENT (treatments, questions and visit steps)
   ------------------------------------------------------------------
   Shared by the home page, the Treatments on the clock page, the Book a time page and
   the assistant, so a treatment or an answer only changes here.

   TO CONFIRM: the practice has not published its treatment list.
   These are the treatments a general dental practice usually offers,
   used for the demo. Each one is marked `confirm: true` until the
   practice says it offers it.
   ================================================================== */

import { SITE } from "@/components/ui/site";

export type Treatment = { id: string; group: "general" | "preventive" | "restorative" | "cosmetic" | "additional"; name: string; short: string; long: string; time: string; confirm?: boolean };

export const TREATMENTS: Treatment[] = [
  { id: "check-up", group: "general", name: "Check-ups and consultations", short: "A full look at your teeth and gums, with a plan in plain words.", long: "We check every tooth, your gums and your bite, take X-rays only when we need a closer look, and talk you through what we found before anything is done.", time: "30 minutes" },
  { id: "assessment", group: "general", name: "Oral health assessments", short: "For new patients, or when it has been a while.", long: "A longer first appointment that records your history and the state of each tooth, so every later visit starts from the same page.", time: "45 minutes", confirm: true },
  { id: "cleaning", group: "preventive", name: "Scale and polish", short: "Removes the build-up that brushing can't reach.", long: "Hardened plaque is removed above and just below the gum line, then the teeth are polished smooth so new plaque struggles to stick.", time: "30 minutes", confirm: true },
  { id: "gums", group: "preventive", name: "Gum care", short: "Bleeding or tender gums, treated early.", long: "Bleeding when you brush is the first sign of gum disease. Caught early it is easy to reverse with cleaning and the right home routine.", time: "30 minutes", confirm: true },
  { id: "fillings", group: "restorative", name: "Fillings", short: "Tooth-coloured fillings for cavities and chips.", long: "The decay is removed and the tooth rebuilt with a filling that matches its colour, usually in a single visit.", time: "30 to 60 minutes", confirm: true },
  { id: "crowns", group: "restorative", name: "Crowns and bridges", short: "Strengthen a weak tooth or replace a missing one.", long: "A crown caps a tooth that is cracked or heavily filled; a bridge fills a gap using the teeth on either side. Two visits, with a temporary in between.", time: "Two visits", confirm: true },
  { id: "whitening", group: "cosmetic", name: "Teeth whitening", short: "A brighter smile, safely supervised.", long: "Custom trays and a dentist-strength gel used at home, checked by us so the result is even and your gums stay comfortable.", time: "Two weeks at home", confirm: true },
  { id: "extractions", group: "additional", name: "Extractions", short: "Gentle removal when a tooth can't be saved.", long: "The area is numbed properly before we start, and you go home with clear aftercare steps and a number to call.", time: "30 minutes", confirm: true },
  { id: "root-canal", group: "additional", name: "Root canal treatment", short: "Saves an infected tooth instead of pulling it.", long: "The infected nerve is cleaned out and the tooth sealed, usually over one or two visits, then protected with a filling or crown.", time: "One or two visits", confirm: true },
  { id: "dentures", group: "additional", name: "Dentures", short: "Full or partial, fitted for comfort.", long: "Impressions, a try-in to check the fit and look, then the finished dentures with follow-up adjustments.", time: "Three to four visits", confirm: true },
  { id: "children", group: "additional", name: "Children's dentistry", short: "Calm first visits for small patients.", long: "Short, friendly appointments that get children used to the chair, with fissure sealants and fluoride where they help.", time: "20 minutes", confirm: true },
];

export const GROUPS: { id: Treatment["group"]; name: string; intro: string }[] = [
  { id: "general", name: "General dental care", intro: "Where every patient starts: a proper look, and a plan you understand." },
  { id: "preventive", name: "Preventive dentistry", intro: "Small, regular visits that keep big treatments away." },
  { id: "restorative", name: "Restorative dentistry", intro: "Repairing teeth that are decayed, cracked or missing." },
  { id: "cosmetic", name: "Cosmetic dentistry", intro: "For when your teeth are healthy and you want them to look their best." },
  { id: "additional", name: "Additional services", intro: "Extractions, root canals, dentures and care for children." },
];

export const VISIT_STEPS = [
  { title: "Choose a time", text: "Pick a day and a time slot on the site or call reception. Your time is held for you, so you don't wait in a queue." },
  { title: "Get a reminder", text: "We confirm on WhatsApp and remind you the day before. Need to move it? Reply to the message." },
  { title: "Arrive five minutes early", text: "Bring your ID, your medical aid card if you have one, and a list of any medicines you take." },
  { title: "Leave with a plan", text: "We explain what we found and what it costs before any treatment, and book your next visit if you need one." },
];

export const HOME_FAQ = [
  { q: "How do I book an appointment?", a: "Choose a day and time at the top of the home page, or on the Book a time page, and send it to us on WhatsApp. You can also call reception on " + SITE.phone.display + "." },
  { q: "Where is the practice?", a: `${SITE.addressLine}. ${SITE.landmark}.` },
  { q: "What are your hours?", a: "Monday to Friday 08:00 to 17:00, and Saturday 08:00 to 12:00. Closed on Sundays and public holidays." },
  { q: "Which treatments do you offer?", a: "Check-ups, cleaning, fillings, extractions, root canals, crowns and bridges, dentures, whitening and children's dentistry. See the Treatments on the clock page for each one." },
  { q: "Do I need to book in advance?", a: "Yes, please. Every patient gets a set time, which is how we keep the waiting room empty. For a sore tooth, call us and we'll find the earliest gap." },
  { q: "How can I pay?", a: "Cash, card and most medical aids. Ask reception to check your medical aid when you book." },
];

export const TREATMENT_FAQ = [
  { q: "What happens during a consultation?", a: "We ask about your health and any pain, check your teeth and gums, take X-rays if needed, then explain what we found and your options with their costs." },
  { q: "How do I know which treatment I need?", a: "You don't have to. Book a check-up and the dentist will recommend what you need, and why, before anything is done." },
  { q: "How long does treatment take?", a: "Most check-ups and fillings take 30 to 60 minutes. Crowns, root canals and dentures take two or more visits; we tell you upfront." },
  { q: "Will I need a follow-up appointment?", a: "Sometimes. If you do, we book it before you leave so you don't have to call again." },
  { q: "How can I keep my teeth healthy?", a: "Brush twice a day with fluoride toothpaste, clean between your teeth, cut down on sugary drinks and see us every six months." },
];

export const CONTACT_FAQ = [
  { q: "How can I request an appointment?", a: "Use the form on this page, choose a time at the top of the home page, or call reception." },
  { q: "Can I contact the practice on WhatsApp?", a: "Yes. WhatsApp is the quickest way to book, move or ask about an appointment." },
  { q: "Where is the practice?", a: `${SITE.addressLine}.` },
  { q: "What are the hours?", a: "Monday to Friday 08:00 to 17:00, and Saturday 08:00 to 12:00." },
  { q: "How can I reschedule?", a: "Reply to your reminder message on WhatsApp, or call reception, and we'll move you to another free time." },
  { q: "What if I can't make it?", a: "Please let us know as early as you can, so we can give your time to someone else who needs it." },
];
