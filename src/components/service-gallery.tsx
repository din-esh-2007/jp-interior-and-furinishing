import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GalleryPhoto, GalleryVideo } from "@/lib/service-galleries";

type ServiceGalleryProps = {
  title: string | null;
  photos: GalleryPhoto[];
  video?: GalleryVideo | undefined;
  onClose: () => void;
};

export function ServiceGallery({ title, photos, video, onClose }: ServiceGalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const count = photos.length;
  const videoRef = useRef<HTMLVideoElement>(null);

  // Start each gallery on the grid, not on the last photo viewed elsewhere.
  useEffect(() => setActive(null), [title]);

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

  const enquire = () => {
    onClose();
    // Let the dialog unmount and restore page scrolling before jumping.
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const current = active === null ? undefined : photos[active];

  return (
    <DialogPrimitive.Root open={title !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="gallery-overlay" />
        <DialogPrimitive.Content
          className="gallery-panel"
          aria-describedby={undefined}
          onEscapeKeyDown={(event) => {
            if (active !== null) {
              event.preventDefault();
              setActive(null);
            }
          }}
        >
          <header className="gallery-header">
            <div>
              <p className="eyebrow">Gallery · {count} photos</p>
              <DialogPrimitive.Title className="gallery-title">{title}</DialogPrimitive.Title>
            </div>
            <div className="gallery-actions">
              <button type="button" className="button-primary gallery-enquire" onClick={enquire}>
                Enquire about this <ArrowRight size={16} />
              </button>
              <DialogPrimitive.Close className="gallery-icon-button" aria-label="Close gallery">
                <X size={20} />
              </DialogPrimitive.Close>
            </div>
          </header>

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

          {current && (
            <div className="gallery-lightbox" role="group" aria-label={`Photo ${active! + 1} of ${count}`}>
              <div className="gallery-lightbox-bar">
                <button type="button" className="gallery-back" onClick={() => setActive(null)}>
                  <ArrowLeft size={17} /> All photos
                </button>
                <span>
                  {active! + 1} / {count}
                </span>
                <DialogPrimitive.Close className="gallery-icon-button" aria-label="Close gallery">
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
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
