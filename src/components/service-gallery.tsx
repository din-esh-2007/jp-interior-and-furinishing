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

  // Stop the music when a photo is opened over the video.
  useEffect(() => {
    if (active !== null) videoRef.current?.pause();
  }, [active]);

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
            <img src={photo.thumb} alt={photo.alt} width={600} height={450} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <p className="gallery-credit">Inspiration imagery via Unsplash.</p>

      <PhotoLightbox photos={photos} active={active} onChange={setActive} />
    </>
  );
}
