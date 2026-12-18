/* ==================================================================
   BUTTON (the one button for the whole site)
   ------------------------------------------------------------------
   <Button href="/contact">Book a time</Button>
   <Button variant="light" href={whatsappHref()} external>WhatsApp us</Button>
   <Button type="submit" variant="mint">Send</Button>

   Props: href (makes it a link), external (new tab), variant
   ("solid" | "mint" | "light" | "ghost"), size ("md" | "lg"),
   onClick, type, className, children.

   Look, from the round logo: a pill in sentence case with a small
   round "clock face" at its end; on hover the face turns a quarter,
   like a hand moving on.
   ================================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "solid" | "mint" | "light" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

const V = {
  solid: "bg-brand text-white hover:bg-brand-hover",
  mint: "bg-accent text-foreground hover:bg-accent-hover",
  light: "bg-white text-foreground hover:bg-surface",
  ghost: "bg-transparent text-foreground ring-2 ring-inset ring-foreground/15 hover:ring-foreground/40",
};
const DOT = {
  solid: "bg-white text-brand",
  mint: "bg-foreground text-accent",
  light: "bg-brand text-white",
  ghost: "bg-foreground text-white",
};

export function buttonClasses(variant: Props["variant"] = "solid", size: Props["size"] = "md") {
  return `group inline-flex items-center gap-3 rounded-control font-semibold transition-colors duration-300 ease-site ${
    size === "lg" ? "min-h-14 pl-7 pr-2 text-[17px]" : "min-h-12 pl-5 pr-1.5 text-[15px]"
  } ${V[variant]}`;
}

export default function Button({ children, href, external, variant = "solid", size = "md", type = "button", onClick, className = "", arrow = true }: Props) {
  const inner = (
    <>
      <span className="py-2">{children}</span>
      {arrow ? (
        <span aria-hidden="true" className={`grid place-items-center rounded-full ${size === "lg" ? "size-10" : "size-9"} ${DOT[variant]}`}>
          <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-500 ease-site group-hover:rotate-90" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <path d="M12 12V6M12 12h4" />
          </svg>
        </span>
      ) : (
        <span className="w-3" />
      )}
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${className}`;
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
