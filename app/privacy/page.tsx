/* Privacy policy (POPIA): what the enquiry form and the assistant do with
   a visitor's details. CONFIRM with the practice before launch. */

import type { Metadata } from "next";
import { SITE } from "@/components/ui/site";

export const metadata: Metadata = { title: "Privacy policy" };

const POINTS = [
  ["What we collect", "Only what you type into the appointment form or the booking card in the chat: your name, number, optional email, preferred day and reason for your visit."],
  ["How it reaches us", "The appointment form and the booking card don't store or send anything themselves. When you press send, WhatsApp opens on your phone with your message written out, and you choose whether to send it."],
  ["What we use it for", "Only to reply to you and arrange your appointment. We never sell or share your details for marketing."],
  ["The chat assistant", "Questions you type may be answered by an AI service run by our website provider on Cloudflare. It receives only what you type in the chat, and does not save it. Questions about pain, medicine, prices and bookings are answered in your browser instead. Please don't type health details."],
  ["Your rights", `Under POPIA you may ask us what we hold about you, ask us to correct it or delete it. Contact ${SITE.email} or call ${SITE.phone.display}.`],
];

export default function PrivacyPage() {
  return (
    <section id="hero" className="bg-header-background pb-20 pt-40 text-white">
      <div className="wrap max-w-3xl">
        <h1 className="text-[clamp(2.6rem,6vw,4.6rem)]">Privacy policy</h1>
        <p className="mt-5 text-[18px] text-white/80">How {SITE.name} handles the details you share through this website.</p>
        <div className="mt-12 grid gap-4">
          {POINTS.map(([h, t]) => (
            <div key={h} className="rounded-card bg-white/8 p-7">
              <h2 className="text-[24px]">{h}</h2>
              <p className="mt-2 text-[17px] text-white/85">{t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
