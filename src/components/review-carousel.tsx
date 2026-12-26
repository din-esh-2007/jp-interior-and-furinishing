import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

const pixelsPerSecond = 45;
const resumeAfterMs = 2500;

type ReviewCarouselProps = {
  children: ReactNode;
  /** The same cards again, so the row can loop without a visible jump. */
  copy: ReactNode;
};

// An endless row of review cards that glides by itself and pauses while a visitor is using it.
export function ReviewCarousel({ children, copy }: ReviewCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);

  const pause = () => {
    pausedUntil.current = performance.now() + resumeAfterMs;
  };

  // Width of one full set of cards, including the gap after it.
  const loopWidth = (track: HTMLElement) => {
    const first = track.children[0] as HTMLElement;
    const firstCopy = track.children[track.children.length / 2] as HTMLElement;
    return firstCopy.offsetLeft - first.offsetLeft;
  };

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    pause();
    const step = (track.children[1] as HTMLElement).offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
    const loop = loopWidth(track);
    if (direction === -1 && track.scrollLeft < step) track.scrollLeft += loop;
    if (direction === 1 && track.scrollLeft >= loop) track.scrollLeft -= loop;
    // Land on a whole card.
    const index = track.scrollLeft / step;
    const target = direction === 1 ? Math.floor(index + 0.05) + 1 : Math.ceil(index - 0.05) - 1;
    track.scrollTo({ left: target * step, behavior: "smooth" });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canHover = window.matchMedia("(hover: hover)").matches;
    let frame = 0;
    let last = performance.now();
    // Kept separately because browsers round scrollLeft.
    let position = track.scrollLeft;

    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 100);
      last = now;
      const inUse =
        now < pausedUntil.current ||
        (canHover && track.matches(":hover")) ||
        track.querySelector(".is-flipped, :focus-visible") !== null;
      if (Math.abs(track.scrollLeft - position) > 2) position = track.scrollLeft;
      if (!inUse) {
        position += (pixelsPerSecond * elapsed) / 1000;
        const loop = loopWidth(track);
        if (position >= loop) position -= loop;
        track.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="review-carousel">
      <div className="review-track" ref={trackRef} role="region" aria-label="Customer reviews" tabIndex={0} onPointerDown={pause} onTouchMove={pause} onTouchEnd={pause} onWheel={pause} onKeyDown={pause}>
        {children}
        {copy}
      </div>
      <div className="review-arrows">
        <button type="button" className="gallery-icon-button" aria-label="Previous reviews" onClick={() => move(-1)}>
          <ArrowLeft size={19} />
        </button>
        <button type="button" className="gallery-icon-button" aria-label="Next reviews" onClick={() => move(1)}>
          <ArrowRight size={19} />
        </button>
      </div>
    </div>
  );
}
