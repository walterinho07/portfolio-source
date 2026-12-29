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
