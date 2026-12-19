/* ==================================================================
   WHATSAPP HAND-OFF
   ------------------------------------------------------------------
   openWhatsApp(["line one", "line two"])  opens WhatsApp in a new tab
   with the lines written out as one message. Every form on the site
   ends here: nothing is stored and nothing is sent to a server or CRM.
   ================================================================== */

import { whatsappHref } from "@/components/ui/site";

export function openWhatsApp(lines: (string | false | undefined | null)[]) {
  const msg = lines.filter(Boolean).join("\n");
  window.open(whatsappHref(msg), "_blank", "noopener");
}
