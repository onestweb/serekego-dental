/* ==================================================================
   SAMPLES (reviews, team, before and after)
   ------------------------------------------------------------------
   Everything in this file is made up for the pitch, and the page marks
   each entry "Sample". Swap it for the practice's own before launch:
     - REVIEWS  real reviews, used with the patient's permission
     - TEAM     real names, roles and portraits (now Pexels stock photos)
     - CASES    real before-and-after photos, with written consent (now
                drawn illustrations in public/samples, 1280 x 688)
   ================================================================== */

export type Case = { id: "clean" | "white" | "chip" | "gap"; name: string; text: string; before: string; after: string };

export const CASES: Case[] = [
  { id: "clean", name: "Scale and polish", text: "Hardened tartar and surface stains are cleaned off the teeth and along the gums.", before: "Illustration of teeth with brown tartar along the gums", after: "Illustration of the same teeth, clean" },
  { id: "white", name: "Teeth whitening", text: "The shade of natural teeth is lightened. Results differ from person to person.", before: "Illustration of yellowed teeth", after: "Illustration of the same teeth in a lighter shade" },
  { id: "chip", name: "Chipped tooth", text: "Tooth-coloured filling material rebuilds the corner that broke off.", before: "Illustration of a front tooth with a broken corner", after: "Illustration of the same tooth rebuilt" },
  { id: "gap", name: "Missing tooth", text: "A bridge fills the gap, held by the teeth on either side of it.", before: "Illustration of a gap where a tooth is missing", after: "Illustration of the gap filled by a bridge" },
];

export type Review = { name: string; about: string; text: string };

export const REVIEWS: Review[] = [
  { name: "Mosa J.", about: "Check-up", text: "I was told what would happen first, what would happen next, and where I could stop and ask." },
  { name: "Gerhard P.", about: "Crown", text: "Two visits were planned and I knew what each of them was for." },
  { name: "Lerato N.", about: "First visit", text: "Room 204 is easy to find, and he started by asking what brought me in." },
];

export type Person = { name: string; role: string; text: string; photo: string; pos: string };

export const TEAM: Person[] = [
  { name: "Nomsa V.", role: "Oral hygienist", text: "Cleaning, gum care and what to do at home between visits.", photo: "/samples/hygienist.webp", pos: "50% 22%" },
  { name: "Kelebogile R.", role: "Dental assistant", text: "Gets the room ready and works beside Dr Serekego at the chair.", photo: "/samples/assistant.webp", pos: "50% 20%" },
];
