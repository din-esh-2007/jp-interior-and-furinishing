import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";
import type { GalleryPhoto } from "@/lib/service-galleries";

type PhotoLightboxProps = {
  photos: GalleryPhoto[];
  /** Index of the photo on show, or null when closed. */
  active: number | null;
  onChange: (index: number | null) => void;
};

export function PhotoLightbox({ photos, active, onChange }: PhotoLightboxProps) {
  const count = photos.length;
  const current = active === null ? undefined : photos[active];

  const step = (delta: number) =>
    active !== null && onChange((active + delta + count) % count);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <DialogPrimitive.Root open={current !== undefined} onOpenChange={(open) => !open && onChange(null)}>
      <DialogPrimitive.Portal>
        {current && (
          <DialogPrimitive.Content className="gallery-lightbox" aria-describedby={undefined}>
            <DialogPrimitive.Title className="sr-only">{current.alt}</DialogPrimitive.Title>
            <div className="gallery-lightbox-bar">
              <button type="button" className="gallery-back" onClick={() => onChange(null)}>
                <ArrowLeft size={17} /> All photos
              </button>
              <span>
                {active! + 1} / {count}
              </span>
              <DialogPrimitive.Close className="gallery-icon-button" aria-label="Close photo">
                <X size={20} />
              </DialogPrimitive.Close>
            </div>
            <figure className="gallery-figure">
              <img key={current.full} src={current.full} alt={current.alt} />
              <figcaption>{current.alt}</figcaption>
            </figure>
            <button type="button" className="gallery-nav gallery-prev" onClick={() => step(-1)} aria-label="Previous photo">
              <ChevronLeft size={26} />
            </button>
            <button type="button" className="gallery-nav gallery-next" onClick={() => step(1)} aria-label="Next photo">
              <ChevronRight size={26} />
            </button>
          </DialogPrimitive.Content>
        )}
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
