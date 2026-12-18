# Serekego Dental (demo site)

Concept website for Serekego Dental, Room 204, Medicyn Forum, 52 Bok Street, Welkom.
Built by onestweb for a pitch: every unconfirmed detail uses a sensible demo value and is
marked `CONFIRM` in the code.

Next.js 16 (App Router, static export) + Tailwind 4 + GSAP + Lenis + Three.js.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

**Deploy:** import the repo into Vercel (framework: Next.js, no settings needed). It is a
static export, so `out/` can also be zipped into `public_html` like the other onestweb sites.

No backend, no CRM: the time picker, enquiry form and assistant all hand off to WhatsApp.

## Pages

- `/` Home: hero (Three.js clock ring + live time picker), the practice, why patients choose
  us, care and services, meet the dentist, your first visit, FAQ, location, booking band.
- `/treatments`: general, preventive, restorative, cosmetic, additional, how treatment works,
  treatment FAQ, booking band.
- `/contact`: request form (#book), direct contact, find us, hours, new patients, FAQ, band.
- `/privacy`: POPIA notice for the form and assistant.

Testimonials are left out on purpose: the practice's public reviews are complaints about
queues, and reviews are never invented. Add real ones when they exist.

## Design direction

- Idea: Welkom is the Circle City and the logo is a clock. The site promises one thing,
  "Book your time. Skip the queue.", answering every bad review (5 to 6 hour waits).
- Brand source: logo circle #2364AA → `--brand`; mint sweep #4CB98A → `--accent`;
  ink #0F1E33 (dark sections), ice #EAF2FB (`--surface`).
- Type: Sora 600 headings (round geometric, like the wordmark), Lexend body. Sentence case.
- Shape: round mark → pill controls, 28px cards, 22px media.
- Buttons: pill with a small clock face whose hand turns on hover.
- Headings: a mint quarter-filled clock dot before the title, words rise; no labels above.
- Navbar: floating pill inset from the edges, see-through over the hero, live "open now"
  line; phone menu is a sheet rising from the bottom.
- Hero: Three.js ring of 12 cards (photos alternating with appointment times) like a clock
  face around the headline, a mint sweep for how much of today has gone, slow spin, pointer
  lean, scroll flattens it. Live time picker below → WhatsApp request.
- Sections: image-led throughout, no icons. Why: expanding photo panels. Services: index
  with swapping photo. First visit: pinned photo that changes per step, with times instead
  of step numbers. Photos unmask from a circle (the clock face) as they enter.
- Footer: navy, "Your time is kept." with the mark slowly turning.
- 404: "This page isn't on the schedule."
- Assistant: "Ask us anything" launcher (instant answers from the site's facts + WhatsApp).
- Motion: expo.out, word rise, firm scroll (lerp 0.11). Reduced motion respected.

## Demo content to confirm (search `CONFIRM`)

- WhatsApp number (the landline is used), email address, opening hours
- Dentist's full name, qualification, focus areas and a real portrait
- Treatment list (lib/content.ts), payment methods and medical aids
- Photos: Pexels (free licence) stand-ins until the practice sends its own
- Final domain (site.ts `url`) and `verified` (turns on indexing)
