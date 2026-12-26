import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PhotoLightbox } from "@/components/photo-lightbox";
import type { GalleryPhoto, GalleryVideo } from "@/lib/service-galleries";

type ServiceGalleryProps = {
  photos: GalleryPhoto[];
  video?: GalleryVideo | undefined;
};

export function ServiceGallery({ photos, video }: ServiceGalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [soundBlocked, setSoundBlocked] = useState(false);

  // Play on arrival. Browsers can refuse sound until the visitor has clicked something on the site,
  // so then it plays silently and offers a sound button.
  useEffect(() => {
    const player = videoRef.current;
    if (!player || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let left = false;
    player.play().catch((error: unknown) => {
      if (left || !(error instanceof DOMException) || error.name !== "NotAllowedError") return;
      player.muted = true;
      player.play().then(
        () => setSoundBlocked(true),
        () => { player.muted = false; },
      );
    });
    return () => {
      left = true;
      player.pause();
    };
  }, []);

  const turnSoundOn = () => {
    const player = videoRef.current;
    if (!player) return;
    player.muted = false;
    void player.play();
  };

  // Stop the music when a photo is opened over the video.
  useEffect(() => {
    if (active !== null) videoRef.current?.pause();
  }, [active]);

  return (
    <>
      {video && (
        <div className="gallery-video">
          <div className="video-frame">
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              width={1280}
              height={720}
              controls
              playsInline
              preload="none"
              aria-label={video.title}
              onVolumeChange={(event) => { if (!event.currentTarget.muted) setSoundBlocked(false); }}
            />
            {soundBlocked && (
              <button type="button" className="video-sound" onClick={turnSoundOn}>
                <Volume2 size={18} aria-hidden="true" /> Tap for sound
              </button>
            )}
          </div>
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
            <img src={photo.thumb} alt={photo.alt} width={600} height={450} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <p className="gallery-credit">Inspiration imagery via Unsplash.</p>

      <PhotoLightbox photos={photos} active={active} onChange={setActive} />
    </>
  );
}
