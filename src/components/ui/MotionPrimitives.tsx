import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightSurfaceProps {
  as?: "div" | "article" | "section";
  children: ReactNode;
  className?: string;
}

/**
 * Pointer-reactive surface that writes --mx / --my CSS variables directly to DOM.
 * Zero React re-renders on pointer move, zero backdrop-blur, desktop fine-pointer only.
 */
export function SpotlightSurface({ as = "div", children, className }: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    ref.current.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  const Component = as;
  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      onPointerMove={handlePointerMove}
      className={cn("spotlight-card", className)}
    >
      {children}
    </Component>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * SSR-safe scroll entrance reveal using IntersectionObserver + DOM data-attribute.
 * Zero scroll listeners, zero React re-renders after mount, honors prefers-reduced-motion.
 */
export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.reveal = "visible";
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.dataset.reveal = "visible";
      return;
    }

    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "visible";
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal-item", className)}
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

interface ScrollChoreoPlateProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-driven scrollytelling container writing --plate-p (0..1) and --plate-shift (-1..1)
 * directly to DOM via rAF-throttled passive scroll listeners.
 * Zero React re-renders during scroll, SSR-safe (defaults to settled state 1), honors reduced motion.
 */
export function ScrollChoreoPlate({ children, className }: ScrollChoreoPlateProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionMq.matches) {
      el.style.setProperty("--plate-p", "1");
      el.style.setProperty("--plate-shift", "0");
      return;
    }

    let isNear = true;
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // Entrance progress: 0 when top enters bottom of viewport, 1 once seated in reading zone
      const start = vh * 0.96;
      const end = vh * 0.28;
      const rawP = (start - rect.top) / Math.max(start - end, 1);
      const clampedP = Math.max(0, Math.min(1, rawP));
      // Smooth decisive ease-out cubic without playful bounce
      const easedP = 1 - Math.pow(1 - clampedP, 3);

      // Continuous viewport traversal shift (-1 at bottom, 0 at center, +1 at top) for media parallax
      const center = rect.top + rect.height * 0.5;
      const rawShift = (vh * 0.5 - center) / Math.max(vh * 0.75, 1);
      const clampedShift = Math.max(-1, Math.min(1, rawShift));

      el.style.setProperty("--plate-p", easedP.toFixed(4));
      el.style.setProperty("--plate-shift", clampedShift.toFixed(4));
    };

    const schedule = () => {
      if (!isNear || rafId) return;
      rafId = window.requestAnimationFrame(compute);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isNear = entry.isIntersecting;
        if (isNear) schedule();
      },
      { rootMargin: "220px 0px 220px 0px" },
    );
    observer.observe(el);

    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className={cn("scroll-plate", className)}>
      {children}
    </div>
  );
}

interface ScrollProgressRailProps {
  children: ReactNode;
  className?: string;
}

/**
 * Technical blueprint vertical progress line drawn strictly with transform: scaleY(--track-p).
 * Tracks scroll traversal through its container with zero React re-renders.
 */
export function ScrollProgressRail({ children, className }: ScrollProgressRailProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--track-p", "1");
      return;
    }

    let isNear = true;
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = Math.max(rect.height - vh * 0.45, 1);
      const traveled = vh * 0.42 - rect.top;
      const progress = Math.max(0, Math.min(1, traveled / total));
      el.style.setProperty("--track-p", progress.toFixed(4));
    };

    const schedule = () => {
      if (!isNear || rafId) return;
      rafId = window.requestAnimationFrame(compute);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isNear = entry.isIntersecting;
        if (isNear) schedule();
      },
      { rootMargin: "200px 0px 200px 0px" },
    );
    observer.observe(el);

    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {/* Blueprint vertical progress rail (desktop lg+ only) */}
      <div
        aria-hidden="true"
        className="hidden xl:block pointer-events-none absolute left-4 top-28 bottom-28 w-px bg-border"
      >
        <div className="scroll-track-fill h-full w-full bg-accent origin-top" />
      </div>
      {children}
    </div>
  );
}
