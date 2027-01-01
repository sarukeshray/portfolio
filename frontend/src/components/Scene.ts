import { useEffect } from "react";
import { drawGlobe } from "./Globe";

// Only measure and animate scenes near the viewport. Scrolling stays native.
export function useScene(paused: boolean) {
  useEffect(() => {
    const globe = document.querySelector<HTMLCanvasElement>(".earth");
    if (paused || !("IntersectionObserver" in window)) {
      if (globe) drawGlobe(globe, 0);
      document.querySelectorAll(".reveal").forEach(el => el.classList.add("arrived"));
      return;
    }
    const scenes = document.querySelectorAll<HTMLElement>("#home, #about, #experience, .project, .reveal");
    const visible = new Set<HTMLElement>();
    let frame = 0;
    const animate = () => {
      frame = 0;
      // Read all layout information before changing styles.
      const rectangles = Array.from(visible, el => ({ el, rect: el.getBoundingClientRect() }));
      for (const { el, rect: { top, height } } of rectangles) {
        if (el.classList.contains("reveal")) {
          if (top < innerHeight * .94) {
            el.classList.add("arrived");
            observer.unobserve(el);
            visible.delete(el);
          }
          continue;
        }
        const progress = Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight + height)));
        const travel = 2 * progress - 1;
        if (globe && el.id === "experience") drawGlobe(globe, travel);
        else if (el.id === "home") el.style.setProperty("--exit", String(Math.min(1, Math.max(0, -top / height))));
        else el.style.setProperty("--travel", String(travel));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(animate); };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(el);
        else visible.delete(el);
        el.classList.toggle("visible", entry.isIntersecting);
      }
      schedule();
    }, { rootMargin: "10% 0px" });
    scenes.forEach(el => observer.observe(el));
    let previous: HTMLElement | null = null;
    const reset = () => {
      previous?.style.removeProperty("--x");
      previous?.style.removeProperty("--y");
      previous = null;
    };
    function point(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const region = (e.target as Element).closest<HTMLElement>(".depth, #home");
      if (region !== previous) reset();
      if (!region) return;
      previous = region;
      const box = region.getBoundingClientRect();
      region.style.setProperty("--x", String((e.clientX - box.left) / box.width - .5));
      region.style.setProperty("--y", String((e.clientY - box.top) / box.height - .5));
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pointermove", point, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reset();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", point);
      document.removeEventListener("pointerleave", reset);
      scenes.forEach(el => {
        el.style.removeProperty("--exit");
        el.style.removeProperty("--travel");
      });
    };
  }, [paused]);
}
