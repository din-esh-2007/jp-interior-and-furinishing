import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GalleryPhoto, GalleryVideo } from "@/lib/service-galleries";

type ServiceGalleryProps = {
  photos: GalleryPhoto[];
  video?: GalleryVideo | undefined;
};

export function ServiceGallery({ photos, video }: ServiceGalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const count = photos.length;
  const videoRef = useRef<HTMLVideoElement>(null);

  const step = (delta: number) =>
    setActive((current) => (current === null ? current : (current + delta + count) % count));

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Stop the music when a photo is opened over the video.
  useEffect(() => {
    if (active !== null) videoRef.current?.pause();
  }, [active]);

  const current = active === null ? undefined : photos[active];

  return (
    <>
      {video && (
        <div className="gallery-video">
          <video ref={videoRef} src={video.src} poster={video.poster} width={1280} height={720} controls playsInline preload="none" aria-label={video.title} />
          <div>
            <p className="eyebrow">See how it works</p>
            <h3>{video.title}</h3>
            <p>{video.text}</p>
            <small>Illustrative video made with AI.</small>
          </div>
        </div>
      )}

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <button
            type="button"
            key={photo.full}
            className="gallery-thumb"
            onClick={() => setActive(index)}
            aria-label={`View larger: ${photo.alt}`}
          >
            <img src={photo.thumb} alt={photo.alt} width={600} height={450} loading="lazy" />
          </button>
        ))}
      </div>
      <p className="gallery-credit">Inspiration imagery via Unsplash.</p>

      <DialogPrimitive.Root open={current !== undefined} onOpenChange={(open) => !open && setActive(null)}>
        <DialogPrimitive.Portal>
          {current && (
            <DialogPrimitive.Content className="gallery-lightbox" aria-describedby={undefined}>
              <DialogPrimitive.Title className="sr-only">{current.alt}</DialogPrimitive.Title>
              <div className="gallery-lightbox-bar">
                <button type="button" className="gallery-back" onClick={() => setActive(null)}>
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
    </>
  );
}
