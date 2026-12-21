/* ==================================================================
   PHOTO (one photo, cropped to its box)
   ------------------------------------------------------------------
   <Photo src="/photos/x.webp" alt="..." className="aspect-[4/5]" />
   Props: src, alt, className (sets the box), position (object-position),
   priority, sizes, reveal (adds data-img so <Reveal> unmasks it).

   Demo photos: these come from Pexels (free licence) until the
   practice sends its own. CONFIRM before launch.
   ================================================================== */

import Image from "next/image";

type Props = { src: string; alt: string; className?: string; position?: string; priority?: boolean; sizes?: string; reveal?: boolean; rounded?: boolean };

export default function Photo({ src, alt, className = "", position = "50% 50%", priority, sizes = "(min-width: 1024px) 50vw, 100vw", reveal = true, rounded = true }: Props) {
  return (
    <div data-img={reveal ? "" : undefined} className={`${/\babsolute\b/.test(className) ? "" : "relative"} overflow-hidden bg-surface ${rounded ? "rounded-media" : ""} ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
