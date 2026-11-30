import Image from "next/image";
import type { Visual as VisualType } from "@/content/types";
import { cn } from "@/lib/utils";
import { GeoArt } from "./geo-art";

/**
 * Renders approved photography when supplied, otherwise the generated
 * geometric composition. Photography receives the same treatment everywhere
 * (desaturated, obsidian-graded) to keep the site visually consistent.
 */
export function Visual({
  visual,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
}: {
  visual: VisualType;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-obsidian", className)}>
      {visual.photo ? (
        <>
          <Image
            src={visual.photo.src}
            alt={visual.photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover saturate-[0.55] contrast-[1.05]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-obsidian/10 mix-blend-multiply" />
        </>
      ) : (
        <GeoArt variant={visual.art} seed={visual.seed} className="absolute inset-0 size-full" />
      )}
    </div>
  );
}
