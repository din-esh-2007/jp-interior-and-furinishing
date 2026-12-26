import { useNavigate } from "@tanstack/react-router";
import { type MouseEvent, useEffect, useRef } from "react";

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

// Glides to the section when a link such as <a href="#services"> is clicked. Put the result on a wrapper's onClick.
// Done here rather than with CSS scroll-behavior, which would also animate moving between pages.
export function useSmoothAnchors() {
  const navigate = useNavigate();
  const cancel = useRef<() => void>(() => {});
  useEffect(() => () => cancel.current(), []);

  return (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const hash = (event.target as Element).closest?.('a[href^="#"]')?.getAttribute("href")?.slice(1);
    const section = hash ? document.getElementById(hash) : null;
    if (!hash || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    cancel.current();
    void navigate({ to: ".", hash, resetScroll: false, hashScrollIntoView: false });

    const from = window.scrollY;
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    // Measured on every frame, as images loading on the way can move the section.
    const target = () => {
      const end = document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(end, section.getBoundingClientRect().top + window.scrollY - margin));
    };
    const duration = Math.min(1500, 700 + Math.abs(target() - from) * 0.09);
    let elapsed = 0;
    let last = performance.now();
    let frame = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
    const tick = (now: number) => {
      // A slow frame, such as while a large photo is decoded, delays the glide rather than making it leap ahead.
      elapsed += Math.min(32, Math.max(0, now - last));
      last = now;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo({ top: from + (target() - from) * ease(progress), behavior: "instant" });
      if (progress < 1) frame = requestAnimationFrame(tick);
      else stop();
    };
    // The visitor can always take over.
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    cancel.current = stop;
    frame = requestAnimationFrame(tick);
  };
}
