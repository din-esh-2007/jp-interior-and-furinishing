import { useEffect } from "react";

type Effect = "up" | "left" | "right" | "zoom";

// What moves into view as the visitor scrolls, and how.
// Leave out elements that links jump to (#contact etc.): moving them makes the jump land off target.
const targets: [selector: string, effect: Effect][] = [
  [".trust-grid > div, .section-heading-row, .swatch-item, .process-grid li, .reviews-intro, .review-carousel, .star-reviews li, .contact-panel > *, .footer-main > *", "up"],
  [".service-tile, .portfolio-item, .gallery-thumb, .gallery-video", "up"],
  [".about-grid > .section-copy, .map-wrap", "left"],
  [".materials-copy, .visit-details", "right"],
  [".about-image, .materials-photo", "zoom"],
];

// Content is visible by default; only items still below the screen are hidden, then shown once on arrival.
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const finish = (element: HTMLElement) => {
      delete element.dataset["reveal"];
      delete element.dataset["revealed"];
      element.style.removeProperty("--reveal-delay");
    };
    const timers = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        // Items arriving together follow one another.
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            const element = entry.target as HTMLElement;
            const delay = Math.min(order, 5) * 90;
            observer.unobserve(element);
            element.style.setProperty("--reveal-delay", `${delay}ms`);
            element.dataset["revealed"] = "";
            // Remove the animation styles afterwards so hover effects work as usual.
            timers.add(window.setTimeout(() => finish(element), delay + 900));
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const hidden: HTMLElement[] = [];
    for (const [selector, effect] of targets) {
      for (const element of document.querySelectorAll<HTMLElement>(selector)) {
        if (element.getBoundingClientRect().top < window.innerHeight) continue;
        element.dataset["reveal"] = effect;
        hidden.push(element);
        observer.observe(element);
      }
    }
    return () => {
      observer.disconnect();
      timers.forEach((timer) => clearTimeout(timer));
      hidden.forEach(finish);
    };
  }, []);
}
