/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (onestweb's own number is used for the demo)
     - opening hours (typical practice hours are used for the demo)
     - email address, dentist's full name and qualifications
     - which treatments the practice offers (lib/content.ts)

   Sections in this file:
     1. BUSINESS
     2. LINKS
   ================================================================== */

/* ==================================================================
   1. BUSINESS
   ================================================================== */

export const SITE = {
  name: "Serekego Dental",
  short: "Serekego",
  tagline: "Request an appointment time that suits you.",
  description: "Serekego Dental, Room 204, Medicyn Forum, 52 Bok Street, Welkom. Choose a preferred day and time, send your request and wait for the practice to confirm. Call 057 352 4716.",
  url: "https://serekego.onestweb.co.za", // CONFIRM the final domain
  verified: false, // demo: keeps search engines out until the practice approves

  street: "Room 204, Medicyn Forum Building",
  streetLine2: "52 Bok Street",
  town: "Welkom",
  province: "Free State",
  postal: "9459", // CONFIRM
  addressLine: "Room 204, Medicyn Forum, 52 Bok Street, Welkom",
  maps: "https://www.google.com/maps/search/?api=1&query=Medicyn+Forum+52+Bok+Street+Welkom",
  mapEmbed: "https://www.google.com/maps?q=Medicyn+Forum,+52+Bok+Street,+Welkom&output=embed",
  landmark: "Inside the Medicyn Forum building on Bok Street, in the centre of Welkom", // CONFIRM

  phone: { display: "057 352 4716", tel: "+27573524716" },
  email: "reception@serekegodental.co.za", // CONFIRM: demo address
  whatsapp: {
    number: "27672993797", // DEMO: onestweb's own number, so no message reaches the practice. CONFIRM the practice's before launch (was 27573524716)
    message: "Hi Serekego Dental, I have a question.",
  },

  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    { days: "Mon-Fri", open: "08:00", close: "17:00" },
    { days: "Sat", open: "08:00", close: "12:00" },
    { days: "Sun", closed: true },
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Please call to check public holiday hours.", // CONFIRM

  dentist: {
    name: "Dr Serekego", // CONFIRM full name
    title: "Dentist", // CONFIRM: add the exact qualification and HPCSA registration
  },

  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
] as const;

/** The one main action, in the navbar, the phone menu and the pages. */
export const CTA = { label: "Book Appointment", href: "/#book" } as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  ...NAV_LINKS,
  { label: "Finding Room 204", href: "/#building" },
  { label: "Hours and map", href: "/#find-us" },
  CTA,
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
