import { createRootRoute, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, createRouter } from "@tanstack/react-router";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Toaster as Toaster$1, toast } from "sonner";
import * as React from "react";
import { useState, useRef, useEffect, Suspense, lazy } from "react";
import { X, Monitor, Radar, Workflow, HardDrive, Layers, Server, Cpu, Database, ArrowDown, Code2, CheckCircle2, Shield, MapPin, Zap, ShieldCheck, Sparkles, HelpCircle, ChevronDown, Menu, ArrowRight, ExternalLink, ChevronRight, Github, Globe, Calendar, Wrench, Briefcase, Mail, MessageCircle, Linkedin, Check, Copy, Loader2, Terminal } from "lucide-react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import * as DialogPrimitive from "@radix-ui/react-dialog";
const appCss = "/assets/styles-D72sVJoB.css";
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-surface-hover group-[.toaster]:text-foreground group-[.toaster]:border-border-hover group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-secondary group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("p", { className: "font-mono text-xs uppercase tracking-wider text-accent", children: "Errore 404" }),
    /* @__PURE__ */ jsx("h1", { className: "mt-2 font-mono text-6xl font-semibold tracking-tight text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold tracking-tight text-foreground", children: "Pagina non trovata" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "La risorsa richiesta non esiste oppure è stata spostata." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        children: "Torna alla home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "Impossibile caricare la pagina" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Si è verificato un errore imprevisto. Puoi riprovare oppure tornare alla home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-3", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          children: "Riprova"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          children: "Torna alla home"
        }
      )
    ] })
  ] }) });
}
const Route$1 = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#09090B" },
      { title: "Portfolio — Freelance Developer in Calabria" },
      {
        name: "description",
        content: "Sviluppo web app, software desktop e sistemi di prenotazione per attività locali e business digitali."
      },
      { property: "og:title", content: "Portfolio — Freelance Developer" },
      {
        property: "og:description",
        content: "Web app, software desktop e sistemi di prenotazione per attività locali."
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous"
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "it", className: "dark", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(Toaster, {})
  ] });
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-border bg-card text-foreground hover:border-border-hover hover:bg-surface-hover",
        secondary: "border border-border bg-secondary text-secondary-foreground hover:border-border-hover hover:bg-surface-hover",
        ghost: "text-muted-foreground hover:bg-surface-hover hover:text-foreground",
        link: "text-accent underline-offset-4 hover:underline"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3.5 text-xs",
        lg: "h-11 rounded-md px-6 text-sm",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
  }
);
Button.displayName = "Button";
const Input = React.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ jsx(
      "input",
      {
        type,
        className: cn(
          "flex min-h-11 w-full rounded-md border border-border bg-background px-3 py-2 text-base text-foreground transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-neutral-500 focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";
const Textarea = React.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsx(
      "textarea",
      {
        className: cn(
          "flex min-h-[88px] w-full rounded-md border border-border bg-background px-3 py-2 text-base text-foreground transition-colors placeholder:text-neutral-500 focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
const Dialog = DialogPrimitive.Root;
const DialogPortal = DialogPrimitive.Portal;
const DialogOverlay = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DialogPrimitive.Overlay,
  {
    ref,
    className: cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props
  }
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;
const DialogContent = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(DialogPortal, { children: [
  /* @__PURE__ */ jsx(DialogOverlay, {}),
  /* @__PURE__ */ jsxs(
    DialogPrimitive.Content,
    {
      ref,
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg max-h-[92vh] overflow-y-auto custom-scrollbar translate-x-[-50%] translate-y-[-50%] gap-4 border border-border-hover bg-card p-6 shadow-md duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 rounded-lg",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxs(DialogPrimitive.Close, { className: "absolute right-4 top-4 z-50 flex items-center justify-center h-11 w-11 sm:h-9 sm:w-9 rounded-md bg-secondary hover:bg-surface-hover border border-border hover:border-border-hover text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", children: [
          /* @__PURE__ */ jsx(X, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Chiudi" })
        ] })
      ]
    }
  )
] }));
DialogContent.displayName = DialogPrimitive.Content.displayName;
const DialogHeader = ({ className, ...props }) => /* @__PURE__ */ jsx("div", { className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className), ...props });
DialogHeader.displayName = "DialogHeader";
const DialogTitle = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DialogPrimitive.Title,
  {
    ref,
    className: cn("text-lg font-semibold leading-none tracking-tight", className),
    ...props
  }
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;
const DialogDescription = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DialogPrimitive.Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;
const blueprints = {
  afterglow: {
    id: "afterglow",
    label: "Afterglow",
    kind: "Full-Stack Web App",
    subtitle: "Architettura a 4 livelli per prenotazioni real-time, eventi e gestione club.",
    layers: [
      {
        code: "L1",
        name: "UI / Client Layer",
        tech: "Angular · TypeScript · Tailwind",
        summary: "Interfaccia dark responsive per prenotazione tavoli, liste ed eventi.",
        protocol: "HTTPS / JSON",
        responsibility: "Stato locale, validazione form, UX mobile-first",
        icon: Layers,
        compactY: "136px",
        compactScale: "0",
        compactOpacity: "1",
        calloutStart: "0.12",
        zIndexClass: "z-40"
      },
      {
        code: "L2",
        name: "API & Security Layer",
        tech: "Spring Boot 3 · REST · JWT",
        summary: "Gateway applicativo con autenticazione, ruoli e protezione endpoint.",
        protocol: "REST + Bearer Auth",
        responsibility: "Routing, DTO mapping, Spring Security filter chain",
        icon: Server,
        compactY: "20px",
        compactScale: "0.04",
        compactOpacity: "0.75",
        calloutStart: "0.28",
        zIndexClass: "z-30"
      },
      {
        code: "L3",
        name: "Domain & Business Logic",
        tech: "Java 21 · Services · Clean Arch",
        summary: "Regole di disponibilità tavoli, conferme e gestione concorrenza.",
        protocol: "ACID Transactions",
        responsibility: "Orchestrazione dominio, lock prenotazioni, notifiche",
        icon: Cpu,
        compactY: "-96px",
        compactScale: "0.08",
        compactOpacity: "0.52",
        calloutStart: "0.44",
        zIndexClass: "z-20"
      },
      {
        code: "L4",
        name: "Data & Infra Layer",
        tech: "PostgreSQL · SQL · Linux",
        summary: "Persistenza relazionale indicizzata, backup automatici e deploy isolato.",
        protocol: "JDBC / Pool",
        responsibility: "Integrità referenziale, query ottimizzate, logging",
        icon: Database,
        compactY: "-212px",
        compactScale: "0.12",
        compactOpacity: "0.32",
        calloutStart: "0.60",
        zIndexClass: "z-10"
      }
    ]
  },
  geoshield: {
    id: "geoshield",
    label: "GeoShield",
    kind: "Desktop Native OSINT",
    subtitle: "Architettura desktop nativa in JavaFX per raccolta e analisi geospaziale.",
    layers: [
      {
        code: "L1",
        name: "JavaFX Native UI",
        tech: "JavaFX · FXML · CSS",
        summary: "Dashboard desktop ad alta reattività con mappe interattive e filtri live.",
        protocol: "Scene Graph 60FPS",
        responsibility: "Rendering mappe, ispezione nodi, zero browser overhead",
        icon: Monitor,
        compactY: "136px",
        compactScale: "0",
        compactOpacity: "1",
        calloutStart: "0.12",
        zIndexClass: "z-40"
      },
      {
        code: "L2",
        name: "OSINT Collectors",
        tech: "Java 21 · Async HTTP · Parsers",
        summary: "Connettori modulari per acquisire dati da fonti pubbliche e feed aperti.",
        protocol: "Async Workers",
        responsibility: "Fetch concorrente, rate-limit, gestione timeout",
        icon: Radar,
        compactY: "20px",
        compactScale: "0.04",
        compactOpacity: "0.75",
        calloutStart: "0.28",
        zIndexClass: "z-30"
      },
      {
        code: "L3",
        name: "Normalization Engine",
        tech: "Java Core · Geo Pipeline",
        summary: "Correlazione, deduplicazione e georeferenziazione dei record raccolti.",
        protocol: "In-Memory Pipeline",
        responsibility: "Normalizzazione coordinate, scoring e aggregazione",
        icon: Workflow,
        compactY: "-96px",
        compactScale: "0.08",
        compactOpacity: "0.52",
        calloutStart: "0.44",
        zIndexClass: "z-20"
      },
      {
        code: "L4",
        name: "Local Storage & Export",
        tech: "SQLite / Local FS · JSON/CSV",
        summary: "Archivio locale cifrabile per operatività offline e report esportabili.",
        protocol: "Local I/O",
        responsibility: "Persistenza locale veloce, snapshot sessioni, export",
        icon: HardDrive,
        compactY: "-212px",
        compactScale: "0.12",
        compactOpacity: "0.32",
        calloutStart: "0.60",
        zIndexClass: "z-10"
      }
    ]
  }
};
function ArchitectureExplodedView() {
  const [activeProject, setActiveProject] = useState("afterglow");
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const phaseLabelRef = useRef(null);
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const desktopMq = window.matchMedia("(min-width: 768px)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    let listening = false;
    let rafId = 0;
    const setPhaseText = (p) => {
      const el = phaseLabelRef.current;
      if (!el) return;
      const pct = Math.round(p * 100);
      const label = p < 0.15 ? "Compatto" : p < 0.85 ? "Esploso" : "Ispezione";
      el.textContent = `${label} · ${pct}%`;
    };
    const updateProgress = () => {
      rafId = 0;
      if (!desktopMq.matches || reducedMotionMq.matches) {
        stage.style.setProperty("--scroll-progress", "1");
        setPhaseText(1);
        return;
      }
      const rect = track.getBoundingClientRect();
      const stickyTop = 64;
      const scrollableDistance = track.offsetHeight - stage.offsetHeight;
      if (scrollableDistance <= 0) {
        stage.style.setProperty("--scroll-progress", "1");
        setPhaseText(1);
        return;
      }
      const raw = (stickyTop - rect.top) / scrollableDistance;
      const clamped = Math.max(0, Math.min(1, raw));
      stage.style.setProperty("--scroll-progress", clamped.toFixed(4));
      setPhaseText(clamped);
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };
    const syncScrollListener = () => {
      const shouldListen = isVisible && desktopMq.matches && !reducedMotionMq.matches;
      if (shouldListen && !listening) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        listening = true;
      } else if (!shouldListen && listening) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        listening = false;
      }
      updateProgress();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncScrollListener();
      },
      { rootMargin: "200px 0px 200px 0px" }
    );
    observer.observe(track);
    desktopMq.addEventListener("change", syncScrollListener);
    reducedMotionMq.addEventListener("change", syncScrollListener);
    syncScrollListener();
    return () => {
      observer.disconnect();
      desktopMq.removeEventListener("change", syncScrollListener);
      reducedMotionMq.removeEventListener("change", syncScrollListener);
      if (listening) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);
  const current = blueprints[activeProject];
  return /* @__PURE__ */ jsx(
    "section",
    {
      id: "architecture",
      className: "relative px-4 sm:px-6 py-20 sm:py-24 md:py-0 border-t border-border scroll-mt-16",
      children: /* @__PURE__ */ jsx("div", { ref: trackRef, className: "exploded-track mx-auto max-w-6xl", children: /* @__PURE__ */ jsxs(
        "div",
        {
          ref: stageRef,
          className: "exploded-stage md:py-8",
          style: { "--scroll-progress": 0 },
          children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-8", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "font-mono text-xs uppercase tracking-wider text-accent mb-1.5", children: "02 / Architettura Exploded View" }),
                /* @__PURE__ */ jsx("h2", { className: "text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground", children: "Come si scompone il sistema." }),
                /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-muted-foreground max-w-[65ch] text-sm leading-relaxed", children: current.subtitle })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-start md:items-end gap-2.5 shrink-0", children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    role: "tablist",
                    "aria-label": "Seleziona architettura progetto",
                    className: "inline-flex items-center gap-1 p-1 rounded-md bg-card border border-border font-mono text-xs",
                    children: Object.keys(blueprints).map((key) => {
                      const item = blueprints[key];
                      const isActive = activeProject === key;
                      return /* @__PURE__ */ jsx(
                        "button",
                        {
                          type: "button",
                          role: "tab",
                          "aria-selected": isActive,
                          onClick: () => setActiveProject(key),
                          className: `min-h-11 md:min-h-9 px-3.5 py-2 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isActive ? "bg-surface-hover text-foreground border border-border-hover font-medium" : "text-muted-foreground hover:text-foreground border border-transparent"}`,
                          children: item.label
                        },
                        key
                      );
                    })
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "hidden md:flex items-center gap-3 text-[11px] font-mono text-muted-foreground", children: [
                  /* @__PURE__ */ jsx("span", { ref: phaseLabelRef, children: "Compatto · 0%" }),
                  /* @__PURE__ */ jsx("div", { className: "w-28 h-1 rounded-full bg-card border border-border overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "exploded-progress-fill h-full w-full bg-accent" }) })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "exploded-perspective", children: /* @__PURE__ */ jsx("div", { className: "flex flex-col gap-2", children: current.layers.map((layer, idx) => {
              const Icon = layer.icon;
              const isLast = idx === current.layers.length - 1;
              return /* @__PURE__ */ jsxs(
                "div",
                {
                  className: `relative ${layer.zIndexClass}`,
                  children: [
                    /* @__PURE__ */ jsxs(
                      "div",
                      {
                        className: "exploded-layer grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-stretch",
                        style: {
                          "--layer-compact-y": layer.compactY,
                          "--layer-compact-scale": layer.compactScale,
                          "--layer-compact-opacity": layer.compactOpacity,
                          "--layer-callout-start": layer.calloutStart
                        },
                        children: [
                          /* @__PURE__ */ jsxs("article", { className: "md:col-span-8 rounded-lg bg-card border border-border hover:border-border-hover transition-colors p-4 sm:p-5 flex items-start gap-3.5", children: [
                            /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-md bg-background border border-border flex items-center justify-center text-accent shrink-0", children: /* @__PURE__ */ jsx(Icon, { className: "w-4 h-4" }) }),
                            /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                              /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-1", children: [
                                /* @__PURE__ */ jsx("span", { className: "font-mono text-xs text-accent font-medium", children: layer.code }),
                                /* @__PURE__ */ jsx("h3", { className: "text-sm sm:text-base font-semibold text-foreground tracking-tight", children: layer.name }),
                                /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] px-2 py-0.5 rounded-md bg-background border border-border text-muted-foreground md:ml-auto", children: layer.tech })
                              ] }),
                              /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-[65ch]", children: layer.summary })
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxs("div", { className: "exploded-callout md:col-span-4 rounded-lg bg-background border border-border p-4 flex flex-col justify-center", children: [
                            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2 mb-1 font-mono text-[11px]", children: [
                              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground uppercase tracking-wider", children: "Canale" }),
                              /* @__PURE__ */ jsx("span", { className: "text-foreground", children: layer.protocol })
                            ] }),
                            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: layer.responsibility })
                          ] })
                        ]
                      }
                    ),
                    !isLast && /* @__PURE__ */ jsx(
                      "div",
                      {
                        "aria-hidden": "true",
                        className: "exploded-connector flex items-center pl-8 py-0.5 text-muted-foreground",
                        children: /* @__PURE__ */ jsx(ArrowDown, { className: "w-3.5 h-3.5 text-accent/70" })
                      }
                    )
                  ]
                },
                `${current.id}-${layer.code}`
              );
            }) }) })
          ]
        }
      ) })
    }
  );
}
function SpotlightSurface({ as = "div", children, className }) {
  const ref = useRef(null);
  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    ref.current.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
  };
  const Component = as;
  return /* @__PURE__ */ jsx(
    Component,
    {
      ref,
      onPointerMove: handlePointerMove,
      className: cn("spotlight-card", className),
      children
    }
  );
}
function Reveal({ children, className, delayMs = 0 }) {
  const ref = useRef(null);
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
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cn("reveal-item", className),
      style: { "--reveal-delay": `${delayMs}ms` },
      children
    }
  );
}
const stackList = [
  { name: "Java 21", domain: "backend", role: "Runtime principale · Core & API" },
  { name: "Spring Boot 3", domain: "backend", role: "Microservizi, REST & Security" },
  { name: "PostgreSQL & SQL", domain: "backend", role: "Persistenza relazionale & query" },
  { name: "REST APIs", domain: "backend", role: "Contratti JSON tipizzati & auth" },
  { name: "JavaFX", domain: "desktop", role: "Applicativi desktop nativi 60FPS" },
  { name: "Angular", domain: "frontend", role: "Web app enterprise & booking" },
  { name: "TypeScript", domain: "frontend", role: "Strict typing end-to-end" },
  { name: "React", domain: "frontend", role: "Interfacce SSR & componenti UI" },
  { name: "Tailwind CSS", domain: "frontend", role: "Design system token-driven" },
  { name: "Git & GitHub", domain: "desktop", role: "Versioning, CI & delivery" }
];
function BentoAbout() {
  const [activeTech, setActiveTech] = useState(null);
  const isHighlighted = (domain) => activeTech?.domain === domain;
  return /* @__PURE__ */ jsx(
    "section",
    {
      id: "about",
      className: "relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24",
      children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl", children: [
        /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-mono text-xs uppercase tracking-wider text-accent mb-2", children: "03 / About & Stack" }),
            /* @__PURE__ */ jsx("h2", { className: "text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground", children: "Ingegneria essenziale, risultati concreti." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground max-w-[65ch] md:max-w-md text-sm sm:text-base leading-relaxed", children: "Nessun sovraccarico. Progetto codice solido, manutenibile e orientato alla risoluzione di problemi reali." })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsx(Reveal, { className: "md:col-span-2 lg:col-span-2", delayMs: 0, children: /* @__PURE__ */ jsxs(
            SpotlightSurface,
            {
              as: "article",
              className: "h-full rounded-lg bg-card border border-border p-6 flex flex-col justify-between transition-all duration-200 hover:border-border-hover hover:bg-surface-hover hover:-translate-y-0.5",
              children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4 mb-5", children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-accent", children: /* @__PURE__ */ jsx(Code2, { className: "w-5 h-5", "aria-hidden": "true" }) }),
                      /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsx("span", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wider block", children: "Profilo" }),
                        /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold text-foreground tracking-tight", children: "Walter Fida" })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-success/10 border border-success/25 text-success text-xs font-mono", children: [
                      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                      /* @__PURE__ */ jsx("span", { children: "Attivo" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground leading-relaxed text-sm sm:text-base max-w-[65ch] mb-6", children: [
                    "Studente al terzo anno di",
                    " ",
                    /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: "Informatica" }),
                    " con focus sullo sviluppo full-stack e desktop. Seguo l'intero ciclo di vita del software: dalla modellazione del database e delle API backend fino a interfacce web reattive e applicativi nativi."
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "pt-4 border-t border-border flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-muted-foreground", children: [
                  /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5 text-foreground", children: [
                    /* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-success", "aria-hidden": "true" }),
                    "Clean Architecture"
                  ] }),
                  /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "·" }),
                  /* @__PURE__ */ jsx("span", { children: "Design patterns" }),
                  /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "·" }),
                  /* @__PURE__ */ jsx("span", { children: "Codice tipizzato & documentato" })
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ jsx(Reveal, { delayMs: 60, children: /* @__PURE__ */ jsxs(
            SpotlightSurface,
            {
              as: "article",
              className: `h-full rounded-lg bg-card border p-6 flex flex-col justify-between transition-all duration-200 hover:bg-surface-hover hover:-translate-y-0.5 ${isHighlighted("backend") ? "border-accent/60 bg-surface-hover" : "border-border hover:border-border-hover"}`,
              children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-accent mb-4", children: /* @__PURE__ */ jsx(Server, { className: "w-5 h-5", "aria-hidden": "true" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wider block", children: "Backend" }),
                  /* @__PURE__ */ jsx("h3", { className: "text-base font-semibold text-foreground mt-1 mb-2 tracking-tight", children: "Java & Spring Boot" }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4", children: "Logica di business transazionale, Spring Security, REST API e database relazionali PostgreSQL." })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "pt-3 border-t border-border flex items-center gap-2 text-xs font-mono text-muted-foreground", children: [
                  /* @__PURE__ */ jsx(Database, { className: "w-3.5 h-3.5 text-accent", "aria-hidden": "true" }),
                  /* @__PURE__ */ jsx("span", { children: "Java 21 LTS · SQL" })
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ jsx(Reveal, { delayMs: 120, children: /* @__PURE__ */ jsxs(
            SpotlightSurface,
            {
              as: "article",
              className: `h-full rounded-lg bg-card border p-6 flex flex-col justify-between transition-all duration-200 hover:bg-surface-hover hover:-translate-y-0.5 ${isHighlighted("desktop") ? "border-success/60 bg-surface-hover" : "border-border hover:border-border-hover"}`,
              children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-success mb-4", children: /* @__PURE__ */ jsx(Monitor, { className: "w-5 h-5", "aria-hidden": "true" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wider block", children: "Desktop & OSINT" }),
                  /* @__PURE__ */ jsx("h3", { className: "text-base font-semibold text-foreground mt-1 mb-2 tracking-tight", children: "JavaFX & Tools Nativi" }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4", children: "Applicativi desktop locali ad alte prestazioni per intelligence geospaziale e gestionali offline." })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "pt-3 border-t border-border flex items-center gap-2 text-xs font-mono text-muted-foreground", children: [
                  /* @__PURE__ */ jsx(Shield, { className: "w-3.5 h-3.5 text-success", "aria-hidden": "true" }),
                  /* @__PURE__ */ jsx("span", { children: "Zero browser overhead" })
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ jsx(Reveal, { className: "md:col-span-2 lg:col-span-2", delayMs: 160, children: /* @__PURE__ */ jsxs(
            SpotlightSurface,
            {
              as: "article",
              className: `h-full rounded-lg bg-card border p-6 flex flex-col justify-between transition-all duration-200 hover:bg-surface-hover hover:-translate-y-0.5 ${isHighlighted("frontend") ? "border-accent/60 bg-surface-hover" : "border-border hover:border-border-hover"}`,
              children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-4", children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-foreground", children: /* @__PURE__ */ jsx(Layers, { className: "w-5 h-5", "aria-hidden": "true" }) }),
                      /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsx("span", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wider block", children: "Frontend & Tecnologie" }),
                        /* @__PURE__ */ jsx("h3", { className: "text-base font-semibold text-foreground tracking-tight", children: "Angular, React & TypeScript" })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground", children: activeTech ? activeTech.role : "Passa su un tag per ispezionare" })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-[65ch] mb-5", children: "Interfacce web tipizzate, veloci e accessibili, con attenzione a Core Web Vitals e leggibilità su ogni dispositivo." })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: stackList.map((tech) => {
                  const selected = activeTech?.name === tech.name;
                  return /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      "aria-pressed": selected,
                      onMouseEnter: () => setActiveTech(tech),
                      onFocus: () => setActiveTech(tech),
                      onMouseLeave: () => setActiveTech(null),
                      onClick: () => setActiveTech(selected ? null : tech),
                      className: `font-mono text-xs px-2.5 py-1.5 rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected ? "bg-surface-hover border-accent/60 text-foreground" : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-border-hover"}`,
                      children: tech.name
                    },
                    tech.name
                  );
                }) })
              ]
            }
          ) }),
          /* @__PURE__ */ jsx(Reveal, { className: "md:col-span-2 lg:col-span-2", delayMs: 220, children: /* @__PURE__ */ jsxs(
            SpotlightSurface,
            {
              as: "article",
              className: "h-full rounded-lg bg-card border border-border p-6 flex flex-col justify-between transition-all duration-200 hover:border-border-hover hover:bg-surface-hover hover:-translate-y-0.5",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-success", children: /* @__PURE__ */ jsx(MapPin, { className: "w-5 h-5", "aria-hidden": "true" }) }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("span", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wider block", children: "Base Operativa" }),
                      /* @__PURE__ */ jsx("h3", { className: "text-base font-semibold text-foreground tracking-tight", children: "Calabria, Italia · Remoto" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-success/10 border border-success/25 text-success text-xs font-mono", children: [
                    /* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                    "Disponibile subito"
                  ] })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-[65ch]", children: "Supporto attività locali e aziende su tutto il territorio nazionale con sviluppo dedicato da remoto, comunicazione costante e deliverable chiari." })
              ]
            }
          ) })
        ] })
      ] })
    }
  );
}
const faqItems = [
  {
    tag: "Architettura & Stack",
    icon: Layers,
    question: "Di quali tipologie di software ti occupi principalmente?",
    answer: "Sviluppo sia applicazioni web complete (frontend reattivo in Angular o React e backend solido in Spring Boot/Java con PostgreSQL) sia software desktop ad alte prestazioni in JavaFX (come strumenti OSINT, gestionali o tool di analisi dati). Realizzo inoltre sistemi di prenotazione dedicati e piattaforme su misura."
  },
  {
    tag: "Operatività & Remoto",
    icon: Zap,
    question: "Lavori solo con realtà in Calabria o anche da remoto?",
    answer: "Entrambe le cose: ho base in Calabria e supporto con entusiasmo le attività locali (B&B, ristoranti, professionisti e PMI) che desiderano digitalizzarsi senza intermediari costosi, ma collaboro stabilmente anche da remoto con clienti e team in tutta Italia."
  },
  {
    tag: "Metodologia & Rilascio",
    icon: ShieldCheck,
    question: "Come viene gestito lo sviluppo e la consegna del progetto?",
    answer: "Adotto un approccio trasparente e iterativo: partiamo da un'analisi dettagliata dei requisiti, definendo tempistiche chiare e deliverable intermedi. Durante lo sviluppo condivido avanzamenti regolari e demo funzionanti, fino al rilascio in produzione e al collaudo finale."
  },
  {
    tag: "Assistenza Post-Lancio",
    icon: Sparkles,
    question: "Fornisci assistenza e manutenzione dopo il rilascio?",
    answer: "Certamente. Non lascio mai il cliente da solo dopo la consegna. Offro pacchetti di supporto per aggiornamenti, monitoraggio, backup, correzione bug e l'aggiunta di nuove funzionalità nel tempo."
  },
  {
    tag: "Preventivo & Consulenza",
    icon: HelpCircle,
    question: "Come posso richiedere una stima o un preventivo per la mia idea?",
    answer: "Puoi scrivermi direttamente tramite il form contatti qui sotto, inviarmi una mail a info@walterfidadev.it oppure contattarmi su WhatsApp. Rispondo solitamente entro 24 ore con una prima valutazione gratuita e senza impegno."
  }
];
function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };
  return /* @__PURE__ */ jsx(
    "section",
    {
      id: "faq",
      className: "relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24",
      children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl", children: [
        /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-mono text-xs uppercase tracking-wider text-accent mb-2", children: "05 / FAQ" }),
            /* @__PURE__ */ jsx("h2", { className: "text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground", children: "Domande frequenti." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground max-w-[65ch] md:max-w-md text-sm sm:text-base leading-relaxed", children: "Risposte trasparenti su architettura software, modalità di collaborazione e tempi di consegna." })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "max-w-4xl space-y-3", children: faqItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          const ItemIcon = item.icon;
          return /* @__PURE__ */ jsx(Reveal, { delayMs: idx * 45, children: /* @__PURE__ */ jsxs(
            SpotlightSurface,
            {
              className: `rounded-lg border transition-colors ${isOpen ? "bg-surface-hover border-border-hover" : "bg-card border-border hover:border-border-hover"}`,
              children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggle(idx),
                    className: "w-full min-h-11 flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg",
                    "aria-expanded": isOpen,
                    "aria-controls": `faq-panel-${idx}`,
                    children: [
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                        /* @__PURE__ */ jsx(
                          "div",
                          {
                            className: `w-9 h-9 rounded-md flex items-center justify-center shrink-0 border transition-colors ${isOpen ? "bg-background border-accent/50 text-accent" : "bg-background border-border text-muted-foreground"}`,
                            children: /* @__PURE__ */ jsx(ItemIcon, { className: "w-4 h-4" })
                          }
                        ),
                        /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsx("span", { className: "font-mono text-xs text-muted-foreground block mb-0.5", children: item.tag }),
                          /* @__PURE__ */ jsx("h3", { className: "font-medium text-sm sm:text-base text-foreground leading-snug", children: item.question })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsx(
                        "div",
                        {
                          className: `shrink-0 w-9 h-9 rounded-md flex items-center justify-center border transition-transform duration-200 ${isOpen ? "rotate-180 bg-background border-border-hover text-foreground" : "bg-background border-border text-muted-foreground"}`,
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsx(ChevronDown, { className: "w-4 h-4" })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    id: `faq-panel-${idx}`,
                    role: "region",
                    "aria-hidden": !isOpen,
                    "data-open": isOpen,
                    className: "faq-grid-panel",
                    children: /* @__PURE__ */ jsx("div", { className: "faq-grid-inner", children: /* @__PURE__ */ jsx("div", { className: "px-5 pb-5 sm:px-6 sm:pb-6 pt-0 border-t border-border", children: /* @__PURE__ */ jsx("p", { className: "pt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[65ch]", children: item.answer }) }) })
                  }
                )
              ]
            }
          ) }, item.question);
        }) })
      ] })
    }
  );
}
const Interactive3DHeroCore = lazy(() => import("./Interactive3DHeroCore-DrlYSWpO.js"));
const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Walter Fida — Software & Full-Stack Developer" },
      {
        name: "description",
        content: "Sviluppo web app moderne, software desktop in JavaFX e architetture scalabili per aziende, B&B e attività digitali in Calabria e da remoto."
      },
      { property: "og:title", content: "Walter Fida — Software & Full-Stack Developer" },
      {
        property: "og:description",
        content: "Software developer specializzato in Java, Spring Boot, Angular, TypeScript e JavaFX."
      },
      { property: "og:type", content: "website" }
    ]
  }),
  component: Index
});
const projects = [
  {
    name: "GeoShield",
    type: "Desktop Application",
    stack: ["Java", "JavaFX", "OSINT", "CSS"],
    description: "Tool OSINT e geolocalizzazione sviluppato in JavaFX per raccogliere, analizzare e visualizzare intelligence da fonti aperte su mappe interattive.",
    longDescription: "GeoShield è un applicativo desktop nativo incentrato sull'intelligence geospaziale. Permette agli operatori di raccogliere dati da sorgenti pubbliche, normalizzarli e visualizzarli con una dashboard ad alta efficienza costruita interamente in JavaFX con architettura modulare.",
    status: "Completato",
    done: true,
    images: ["/images/Geoshield1.webp", "/images/Geoshield2.webp"],
    github: "https://github.com/Walterinho07/GeoShield"
  },
  {
    name: "Afterglow",
    type: "Web Application",
    stack: ["Angular", "Spring Boot", "TypeScript", "SQL"],
    description: "Piattaforma web completa per discoteche e club: gestione eventi, prenotazione tavoli, liste d'ingresso e interfaccia interattiva.",
    longDescription: "Afterglow digitalizza l'esperienza dei locali notturni. Il backend in Spring Boot gestisce la disponibilità in tempo reale e le prenotazioni, mentre il frontend Angular offre un'interfaccia dark, accattivante e ottimizzata per smartphone.",
    status: "Quasi completato",
    done: true,
    images: ["/images/afterglow1.webp", "/images/afterglow2.webp"],
    github: "https://github.com/Walterinho07/Afterglow"
  },
  {
    name: "B&B Booking System",
    type: "Web Application",
    stack: ["Angular", "Spring Boot", "TypeScript", "Tailwind CSS"],
    description: "Sistema di prenotazione e gestione per strutture ricettive: calendario disponibilità, preventivi istantanei e pannello proprietario.",
    longDescription: "Soluzione concepita per B&B e case vacanza che desiderano rendersi indipendenti dalle piattaforme di terzi. Include sincronizzazione calendario, gestione camere, notifiche e pannello di controllo completo per i gestori.",
    status: "In sviluppo",
    done: false,
    images: ["/images/BBPAGINA1.webp", "/images/bbpagina2.webp", "/images/bbpagina3.webp"],
    github: "https://github.com/Walterinho07/BB-Booking-System"
  },
  {
    name: "Restaurant Booking & Menu",
    type: "Web Application",
    stack: ["Angular", "Spring Boot", "TypeScript", "PostgreSQL"],
    description: "Piattaforma digitale per ristorazione con menù interattivo, prenotazione tavoli con fasce orarie e gestione comande.",
    longDescription: "Applicazione web full-stack studiata per ristoranti e pizzerie: riduce i no-show grazie a conferme automatiche e permette ai clienti di consultare allergeni, piatti del giorno e disponibilità tavoli in tempo reale.",
    status: "In sviluppo",
    done: false,
    images: ["/images/BBPAGINA1.webp"],
    github: "https://github.com/Walterinho07/Restaurant-Booking"
  }
];
const services = [
  {
    icon: Globe,
    title: "Siti Web & Piattaforme Digitali",
    desc: "Siti ad altissime prestazioni, veloci e responsive, curati nel dettaglio visivo per valorizzare la tua presenza online e convertire i visitatori.",
    highlights: ["Design minimale & rifinito", "SEO & Core Web Vitals", "Interazioni fluide"]
  },
  {
    icon: Code2,
    title: "Web App Full-Stack su Misura",
    desc: "Applicazioni complete frontend + backend: logica di business in Spring Boot, API REST ben documentate e interfacce reattive in Angular o React.",
    highlights: ["Architettura scalabile", "Database SQL relazionali", "Codice tipizzato"]
  },
  {
    icon: Calendar,
    title: "Sistemi di Prenotazione Indipendenti",
    desc: "Booking online proprietario per B&B, locali e ristoranti. Riduci le commissioni di portali terzi e gestisci le disponibilità con semplicità.",
    highlights: ["Calendari real-time", "Notifiche automatiche", "Pannello di controllo"]
  },
  {
    icon: Monitor,
    title: "Software Desktop in Java & JavaFX",
    desc: "Applicativi gestionali nativi, tool di monitoraggio o strumenti specialistici (es. tool OSINT) progettati per girare in locale con massime performance.",
    highlights: [
      "Interfacce JavaFX fluide",
      "Accesso hardware locale",
      "Zero overhead del browser"
    ]
  },
  {
    icon: Wrench,
    title: "Manutenzione & Supporto Tecnico",
    desc: "Risoluzione bug, aggiornamenti periodici, ottimizzazione delle query e deploy su server o cloud. Sono al tuo fianco anche dopo il rilascio.",
    highlights: ["Intervento rapido", "Backup e stabilità", "Sviluppi evolutivi"]
  },
  {
    icon: Briefcase,
    title: "Consulenza Architetturale",
    desc: "Ti guido nella scelta dello stack tecnologico corretto evitando errori architetturali costosi prima ancora di scrivere la prima riga di codice.",
    highlights: ["Analisi di fattibilità", "Stack tecnologico ottimale", "Efficienza nei costi"]
  }
];
const navLinks = [
  { href: "#projects", label: "Progetti" },
  { href: "#architecture", label: "Architettura" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Servizi" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contatti" }
];
function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  useEffect(() => {
    const sections = ["contact", "faq", "services", "about", "architecture", "projects"];
    const handleScroll = () => {
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(`#${id}`);
            return;
          }
        }
      }
      setActiveSection("");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 inset-x-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md shadow-sm", children: [
    /* @__PURE__ */ jsx(
      "a",
      {
        href: "#main-content",
        className: "sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-primary focus:px-4 focus:text-sm focus:font-medium focus:text-primary-foreground",
        children: "Vai al contenuto principale"
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "#top",
          className: "flex items-center gap-2.5 font-mono text-sm tracking-tight text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-1",
          children: [
            /* @__PURE__ */ jsx("span", { className: "inline-flex rounded-full h-2 w-2 bg-success", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { className: "font-semibold", children: "Walter Fida" }),
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xs hidden sm:inline", children: "<dev/>" })
          ]
        }
      ),
      /* @__PURE__ */ jsx("nav", { "aria-label": "Navigazione principale", className: "hidden md:flex items-center gap-1", children: navLinks.map((link) => {
        const isActive = activeSection === link.href;
        return /* @__PURE__ */ jsx(
          "a",
          {
            href: link.href,
            "aria-current": isActive ? "location" : void 0,
            className: `px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isActive ? "text-foreground bg-surface-hover" : "text-muted-foreground hover:text-foreground hover:bg-surface-hover/60"}`,
            children: link.label
          },
          link.href
        );
      }) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Button, { asChild: true, size: "sm", className: "min-h-10 sm:min-h-9", children: /* @__PURE__ */ jsx("a", { href: "#contact", children: "Contattami" }) }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            onClick: () => setMobileMenuOpen((prev) => !prev),
            className: "md:hidden inline-flex items-center justify-center h-11 w-11 rounded-md text-muted-foreground hover:text-foreground bg-card border border-border hover:border-border-hover transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            "aria-label": mobileMenuOpen ? "Chiudi menu" : "Apri menu",
            "aria-expanded": mobileMenuOpen,
            children: mobileMenuOpen ? /* @__PURE__ */ jsx(X, { className: "w-5 h-5" }) : /* @__PURE__ */ jsx(Menu, { className: "w-5 h-5" })
          }
        )
      ] })
    ] }),
    mobileMenuOpen && /* @__PURE__ */ jsx("div", { className: "md:hidden border-t border-border bg-card px-4 py-3", children: /* @__PURE__ */ jsx("nav", { "aria-label": "Navigazione mobile", className: "flex flex-col gap-1", children: navLinks.map((link) => {
      const isActive = activeSection === link.href;
      return /* @__PURE__ */ jsx(
        "a",
        {
          href: link.href,
          "aria-current": isActive ? "location" : void 0,
          onClick: () => setMobileMenuOpen(false),
          className: `min-h-11 flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive ? "bg-surface-hover text-foreground border border-border-hover" : "text-muted-foreground hover:text-foreground hover:bg-surface-hover/60"}`,
          children: link.label
        },
        link.href
      );
    }) }) })
  ] });
}
function HeroCoreFallback() {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: "status",
      "aria-label": "Caricamento WebGL 3D Core",
      className: "w-full max-w-md mx-auto border border-border bg-card/80 p-4",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pb-3 mb-3 border-b border-border text-[10px] uppercase tracking-[0.2em] font-mono text-muted-foreground", children: [
          /* @__PURE__ */ jsx("span", { className: "text-foreground", children: "WEBGL // 3D CORE" }),
          /* @__PURE__ */ jsx("span", { children: "LOADING" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "w-full aspect-square max-h-[340px] flex items-center justify-center bg-background border border-border", children: /* @__PURE__ */ jsx(Loader2, { className: "w-5 h-5 text-accent animate-spin" }) })
      ]
    }
  );
}
function HeroStaticFallback() {
  return /* @__PURE__ */ jsxs("div", { className: "w-full border border-border bg-card/90 font-mono text-xs", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2 px-4 py-3 border-b border-border text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: [
      /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2 text-foreground", children: [
        /* @__PURE__ */ jsx(Terminal, { className: "w-3.5 h-3.5 text-accent", "aria-hidden": "true" }),
        "SYSTEM // STACK.CONFIG"
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 text-success", children: [
        /* @__PURE__ */ jsx(CheckCircle2, { className: "w-3 h-3", "aria-hidden": "true" }),
        "READY"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "divide-y divide-border", children: [
      /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "01 / BACKEND" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground text-right", children: "Java 21 · Spring Boot 3" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "02 / FRONTEND" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground text-right", children: "Angular · React · TypeScript" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "03 / DESKTOP" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground text-right", children: "JavaFX Native · OSINT" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "04 / DATA" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground text-right", children: "PostgreSQL · SQL" })
      ] })
    ] })
  ] });
}
function Hero() {
  const [enable3D, setEnable3D] = useState(false);
  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navWithConn = navigator;
    const update = () => {
      const saveData = Boolean(navWithConn.connection?.saveData);
      setEnable3D(desktopMq.matches && !motionMq.matches && !saveData);
    };
    update();
    desktopMq.addEventListener("change", update);
    motionMq.addEventListener("change", update);
    return () => {
      desktopMq.removeEventListener("change", update);
      motionMq.removeEventListener("change", update);
    };
  }, []);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "top",
      className: "relative border-b border-border bg-background scroll-mt-16 overflow-hidden",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "border-b border-border grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted-foreground", children: [
          /* @__PURE__ */ jsxs("div", { className: "px-4 sm:px-8 py-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-success shrink-0", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { className: "text-foreground", children: "DISPONIBILE PER PROGETTI" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "px-4 sm:px-8 py-3 flex items-center sm:justify-center gap-2", children: /* @__PURE__ */ jsx("span", { children: "LOC // CALABRIA, IT · 38.9°N" }) }),
          /* @__PURE__ */ jsx("div", { className: "px-4 sm:px-8 py-3 flex items-center sm:justify-end gap-2", children: /* @__PURE__ */ jsx("span", { className: "text-accent", children: "FULL-STACK + JAVAFX NATIVE" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100svh-7.25rem)]", children: [
          /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 lg:border-r border-border flex flex-col justify-between p-6 sm:p-10 lg:p-14 xl:p-16 relative", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted-foreground", children: [
              /* @__PURE__ */ jsx("span", { children: "[00] WALTER FIDA // PORTFOLIO" }),
              /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "SOFTWARE ENGINEER" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mt-14 sm:mt-20 lg:mt-auto", children: [
              /* @__PURE__ */ jsx("p", { className: "font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4", children: "SOFTWARE & FULL-STACK DEVELOPER" }),
              /* @__PURE__ */ jsxs("h1", { className: "text-[clamp(3.1rem,7.2vw,6.75rem)] font-semibold uppercase tracking-[-0.05em] leading-[0.92] text-foreground", children: [
                "Codice",
                /* @__PURE__ */ jsx("br", {}),
                "essenziale."
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-12 gap-6 items-end", children: [
                /* @__PURE__ */ jsxs("div", { className: "sm:col-span-7", children: [
                  /* @__PURE__ */ jsx("p", { className: "text-base sm:text-lg font-medium tracking-tight text-foreground mb-2", children: "Software che funziona." }),
                  /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground max-w-[46ch] leading-relaxed", children: [
                    "Sviluppo web app ad alte prestazioni, backend robusti in",
                    " ",
                    /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: "Java & Spring Boot" }),
                    " e applicativi desktop nativi in",
                    " ",
                    /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: "JavaFX" }),
                    "."
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "sm:col-span-5 flex flex-col gap-2.5", children: [
                  /* @__PURE__ */ jsx(Button, { asChild: true, size: "lg", className: "group min-h-11 w-full justify-between", children: /* @__PURE__ */ jsxs("a", { href: "#projects", children: [
                    /* @__PURE__ */ jsx("span", { children: "Esplora i progetti" }),
                    /* @__PURE__ */ jsx(
                      ArrowRight,
                      {
                        className: "h-4 w-4 transition-transform duration-200 group-hover:translate-x-1",
                        "aria-hidden": "true"
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", size: "lg", className: "min-h-11 w-full", children: /* @__PURE__ */ jsx("a", { href: "#contact", children: "Parliamo del tuo progetto" }) })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5 flex flex-col justify-between bg-hero-blueprint border-t lg:border-t-0 border-border relative", children: [
            /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "absolute top-[24%] inset-x-0 h-px bg-border/50", children: /* @__PURE__ */ jsx("div", { className: "h-full w-44 bg-gradient-to-r from-transparent via-accent/65 to-transparent animate-beam-x" }) }) }),
            /* @__PURE__ */ jsxs("div", { className: "relative flex-1 flex flex-col justify-center p-6 sm:p-10 lg:p-8 xl:p-10", children: [
              /* @__PURE__ */ jsxs(
                "div",
                {
                  "aria-hidden": "true",
                  className: "hidden sm:inline-flex items-center gap-2 px-2.5 py-1 bg-background border border-border-hover font-mono text-[10px] uppercase tracking-[0.18em] text-foreground self-start mb-4 animate-float-gentle",
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent" }),
                    "JAVA 21 // SPRING BOOT 3"
                  ]
                }
              ),
              /* @__PURE__ */ jsx(SpotlightSurface, { className: "w-full rounded-lg", children: enable3D ? /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx(HeroCoreFallback, {}), children: /* @__PURE__ */ jsx(Interactive3DHeroCore, {}) }) : /* @__PURE__ */ jsx(HeroStaticFallback, {}) }),
              /* @__PURE__ */ jsxs(
                "div",
                {
                  "aria-hidden": "true",
                  className: "hidden sm:inline-flex items-center gap-2 px-2.5 py-1 bg-background border border-border-hover font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground self-end mt-4 animate-float-delayed",
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-success" }),
                    /* @__PURE__ */ jsx("span", { className: "text-foreground", children: "JAVAFX NATIVE" }),
                    /* @__PURE__ */ jsx("span", { children: "· 60FPS" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "border-t border-border bg-background/95 grid grid-cols-2 divide-x divide-y divide-border font-mono", children: [
              /* @__PURE__ */ jsxs("div", { className: "p-4 sm:p-5", children: [
                /* @__PURE__ */ jsx("p", { className: "text-base sm:text-lg font-semibold text-foreground", children: "04" }),
                /* @__PURE__ */ jsx("p", { className: "mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "PROGETTI REALI" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "p-4 sm:p-5", children: [
                /* @__PURE__ */ jsx("p", { className: "text-base sm:text-lg font-semibold text-foreground", children: "JAVA 21 + TS" }),
                /* @__PURE__ */ jsx("p", { className: "mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "FULL-STACK & NATIVE" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "p-4 sm:p-5", children: [
                /* @__PURE__ */ jsx("p", { className: "text-base sm:text-lg font-semibold text-accent", children: "CLEAN ARCH" }),
                /* @__PURE__ */ jsx("p", { className: "mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "MODULARE & TIPIZZATO" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "p-4 sm:p-5", children: [
                /* @__PURE__ */ jsx("p", { className: "text-base sm:text-lg font-semibold text-success", children: "REMOTE IT" }),
                /* @__PURE__ */ jsx("p", { className: "mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "CALABRIA & REMOTO" })
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function ProjectStatusBadge({ done, status }) {
  return /* @__PURE__ */ jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-mono px-2.5 py-1 border shrink-0 ${done ? "border-success/35 bg-success/10 text-success" : "border-warning/35 bg-warning/10 text-warning"}`,
      children: [
        done ? /* @__PURE__ */ jsx(CheckCircle2, { className: "h-3 w-3", "aria-hidden": "true" }) : /* @__PURE__ */ jsx(Loader2, { className: "h-3 w-3 animate-spin", "aria-hidden": "true" }),
        status
      ]
    }
  );
}
function Projects() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [filter, setFilter] = useState("all");
  const openProject = (p) => {
    setSelected(p);
    setActiveImageIndex(0);
    setOpen(true);
  };
  const webProjects = projects.filter((p) => p.type === "Web Application");
  const desktopProjects = projects.filter((p) => p.type === "Desktop Application");
  const visibleProjects = filter === "all" ? projects : filter === "web" ? webProjects : desktopProjects;
  const [leadProject, ...ledgerProjects] = visibleProjects;
  const filterOptions = [
    { id: "all", label: "Tutti", count: projects.length },
    { id: "web", label: "Web App", count: webProjects.length },
    { id: "desktop", label: "Desktop", count: desktopProjects.length }
  ];
  const getIndexLabel = (project) => {
    const idx = projects.findIndex((item) => item.name === project.name);
    return `0${idx + 1}`;
  };
  return /* @__PURE__ */ jsxs("section", { id: "projects", className: "relative bg-background scroll-mt-16", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 border-b border-border", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8 lg:border-r border-border p-6 sm:p-10 lg:p-14 xl:p-16", children: [
        /* @__PURE__ */ jsx("p", { className: "font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4", children: "01 // SELECTED WORKS [2024–2026]" }),
        /* @__PURE__ */ jsxs("h2", { className: "text-[clamp(2.5rem,5.5vw,5rem)] font-semibold tracking-[-0.04em] leading-[0.92] text-foreground", children: [
          "Cosa ho",
          /* @__PURE__ */ jsx("br", {}),
          "costruito."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 bg-card/30 border-t lg:border-t-0 border-border", children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground max-w-[42ch] leading-relaxed", children: "Una selezione di progetti reali sviluppati con attenzione a architettura, prestazioni e usabilità." }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2.5", children: "FILTRO TIPOLOGIA" }),
          /* @__PURE__ */ jsx(
            "div",
            {
              role: "tablist",
              "aria-label": "Filtra progetti per tipologia",
              className: "grid grid-cols-3 border border-border divide-x divide-border bg-background font-mono text-[11px] uppercase tracking-[0.14em]",
              children: filterOptions.map((opt) => {
                const isActive = filter === opt.id;
                return /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": isActive,
                    onClick: () => setFilter(opt.id),
                    className: `min-h-11 px-2 py-2 transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isActive ? "bg-surface-hover text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-card"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { children: opt.label }),
                      /* @__PURE__ */ jsx("span", { className: isActive ? "text-accent" : "text-neutral-500", children: opt.count })
                    ]
                  },
                  opt.id
                );
              })
            }
          )
        ] })
      ] })
    ] }),
    leadProject && /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs(
      SpotlightSurface,
      {
        as: "article",
        className: "grid grid-cols-1 lg:grid-cols-12 border-b border-border group",
        children: [
          /* @__PURE__ */ jsx("div", { className: "lg:col-span-8 lg:border-r border-border bg-background relative overflow-hidden", children: leadProject.images && leadProject.images.length > 0 && /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => openProject(leadProject),
              "aria-label": `Apri galleria screenshot di ${leadProject.name}`,
              className: "w-full h-full min-h-[280px] sm:min-h-[400px] lg:min-h-[540px] text-left cursor-pointer relative group/img block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: leadProject.images[0],
                    alt: `Anteprima ${leadProject.name}`,
                    className: "w-full h-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.03]",
                    loading: "lazy",
                    decoding: "async"
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "absolute top-4 left-4 px-3 py-1.5 bg-background/90 border border-border-hover font-mono text-[10px] uppercase tracking-[0.2em] text-foreground", children: [
                  "[",
                  getIndexLabel(leadProject),
                  "] FLAGSHIP // ",
                  leadProject.type
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "absolute inset-x-0 bottom-0 p-4 sm:p-6 bg-gradient-to-t from-background/95 via-background/60 to-transparent flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxs("span", { className: "font-mono text-[11px] uppercase tracking-[0.18em] text-foreground inline-flex items-center gap-2", children: [
                    "Apri galleria screenshot",
                    " ",
                    /* @__PURE__ */ jsx(
                      ExternalLink,
                      {
                        className: "w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover/img:translate-x-0.5 group-hover/img:-translate-y-0.5",
                        "aria-hidden": "true"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground hidden sm:inline", children: [
                    leadProject.images.length,
                    " SCREENSHOT"
                  ] })
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 bg-card/40 border-t lg:border-t-0 border-border", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-4 mb-8", children: [
                /* @__PURE__ */ jsx("span", { className: "font-mono text-5xl sm:text-6xl font-semibold tracking-tighter leading-none text-neutral-700 group-hover:text-accent transition-colors", children: getIndexLabel(leadProject) }),
                /* @__PURE__ */ jsx(ProjectStatusBadge, { done: leadProject.done, status: leadProject.status })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2", children: leadProject.type }),
              /* @__PURE__ */ jsx("h3", { className: "text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.0] text-foreground mb-4", children: leadProject.name }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed max-w-[46ch] mb-6", children: leadProject.longDescription || leadProject.description }),
              /* @__PURE__ */ jsxs("div", { className: "pt-5 border-t border-border", children: [
                /* @__PURE__ */ jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3", children: "ARCHITETTURA & STACK" }),
                /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: leadProject.stack.map((tech) => /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "font-mono text-[11px] px-2.5 py-1 bg-background border border-border text-muted-foreground",
                    children: tech
                  },
                  tech
                )) })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "pt-5 border-t border-border flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxs(
                Button,
                {
                  variant: "default",
                  size: "lg",
                  onClick: () => openProject(leadProject),
                  className: "group/btn min-h-11 w-full justify-between",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Dettagli progetto" }),
                    /* @__PURE__ */ jsx(
                      ChevronRight,
                      {
                        className: "h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5",
                        "aria-hidden": "true"
                      }
                    )
                  ]
                }
              ),
              leadProject.github && /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", size: "lg", className: "font-mono min-h-11 w-full", children: /* @__PURE__ */ jsxs("a", { href: leadProject.github, target: "_blank", rel: "noopener noreferrer", children: [
                /* @__PURE__ */ jsx(Github, { className: "h-4 w-4", "aria-hidden": "true" }),
                " Codice GitHub"
              ] }) })
            ] })
          ] })
        ]
      }
    ) }),
    ledgerProjects.length > 0 && /* @__PURE__ */ jsx("div", { className: "divide-y divide-border border-b border-border", children: ledgerProjects.map((project, idx) => /* @__PURE__ */ jsx(Reveal, { delayMs: idx * 60, children: /* @__PURE__ */ jsxs(
      SpotlightSurface,
      {
        as: "article",
        className: "group grid grid-cols-1 lg:grid-cols-12 transition-colors hover:bg-card/50",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 lg:border-r border-border p-6 sm:p-8 flex lg:flex-col justify-between items-baseline lg:items-start gap-4", children: [
            /* @__PURE__ */ jsx("span", { className: "font-mono text-4xl sm:text-5xl font-semibold tracking-tighter leading-none text-neutral-700 group-hover:text-accent transition-colors", children: getIndexLabel(project) }),
            /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: project.type })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5 lg:border-r border-border p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 border-border", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-3", children: [
                /* @__PURE__ */ jsx("h3", { className: "text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.05] text-foreground", children: project.name }),
                /* @__PURE__ */ jsx(ProjectStatusBadge, { done: project.done, status: project.status })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed max-w-[52ch] mb-5", children: project.description }),
              /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: project.stack.map((tech) => /* @__PURE__ */ jsx(
                "span",
                {
                  className: "font-mono text-[11px] px-2.5 py-1 bg-background border border-border text-muted-foreground",
                  children: tech
                },
                tech
              )) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => openProject(project),
                  className: "group/btn min-h-10",
                  children: [
                    "Dettagli progetto",
                    " ",
                    /* @__PURE__ */ jsx(
                      ChevronRight,
                      {
                        className: "h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5",
                        "aria-hidden": "true"
                      }
                    )
                  ]
                }
              ),
              project.github && /* @__PURE__ */ jsx(Button, { asChild: true, variant: "ghost", size: "sm", className: "font-mono min-h-10", children: /* @__PURE__ */ jsxs("a", { href: project.github, target: "_blank", rel: "noopener noreferrer", children: [
                /* @__PURE__ */ jsx(Github, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                " Codice GitHub"
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "lg:col-span-5 bg-background relative overflow-hidden border-t lg:border-t-0 border-border", children: project.images && project.images.length > 0 && /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => openProject(project),
              "aria-label": `Apri galleria screenshot di ${project.name}`,
              className: "w-full h-full aspect-[16/10] lg:aspect-auto lg:min-h-[280px] text-left cursor-pointer relative group/img block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: project.images[0],
                    alt: `Anteprima ${project.name}`,
                    className: "w-full h-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.04]",
                    loading: "lazy",
                    decoding: "async"
                  }
                ),
                /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-background/60 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4", children: /* @__PURE__ */ jsxs("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-foreground bg-card px-3 py-1.5 border border-border-hover inline-flex items-center gap-1.5", children: [
                  "Esplora screenshot",
                  " ",
                  /* @__PURE__ */ jsx(ExternalLink, { className: "w-3 h-3 text-accent", "aria-hidden": "true" })
                ] }) })
              ]
            }
          ) })
        ]
      }
    ) }, project.name)) }),
    /* @__PURE__ */ jsx(
      Dialog,
      {
        open,
        onOpenChange: (val) => {
          if (!val) setSelected(null);
          setOpen(val);
        },
        children: /* @__PURE__ */ jsx(DialogContent, { className: "max-w-4xl w-[95vw] sm:w-[90vw] max-h-[88vh] overflow-hidden flex flex-col bg-card text-foreground rounded-lg p-0 border border-border", children: /* @__PURE__ */ jsxs("div", { className: "relative p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1 space-y-6", children: [
          /* @__PURE__ */ jsxs(DialogHeader, { className: "text-left space-y-2 pr-10", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsx("span", { className: "font-mono text-xs uppercase tracking-wider text-accent px-2.5 py-0.5 rounded-md bg-accent/10 border border-accent/25", children: selected?.type }),
              /* @__PURE__ */ jsx("span", { className: "text-xs font-mono px-2.5 py-0.5 rounded-md border border-border bg-background text-muted-foreground", children: selected?.status })
            ] }),
            /* @__PURE__ */ jsx(DialogTitle, { className: "text-2xl sm:text-3xl font-semibold tracking-tight text-foreground", children: selected?.name }),
            /* @__PURE__ */ jsx(DialogDescription, { className: "text-muted-foreground text-sm sm:text-base leading-relaxed max-w-[65ch]", children: selected?.longDescription || selected?.description })
          ] }),
          selected?.images && selected.images.length > 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-md border border-border bg-background relative aspect-video max-h-[380px] flex items-center justify-center", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: selected.images[activeImageIndex],
                alt: `${selected.name} preview`,
                decoding: "async",
                className: "w-full h-full object-contain mx-auto"
              }
            ) }),
            selected.images.length > 1 && /* @__PURE__ */ jsx("div", { className: "flex gap-2.5 overflow-x-auto pb-1 custom-scrollbar", children: selected.images.map((src, idx) => /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveImageIndex(idx),
                "aria-pressed": idx === activeImageIndex,
                "aria-label": `Mostra screenshot ${idx + 1} di ${selected.name}`,
                className: `rounded-md overflow-hidden border p-0 w-24 h-16 shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${idx === activeImageIndex ? "border-accent ring-1 ring-accent" : "border-border opacity-60 hover:opacity-100"}`,
                children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src,
                    alt: `${selected.name} miniatura ${idx + 1}`,
                    loading: "lazy",
                    decoding: "async",
                    className: "w-full h-full object-cover"
                  }
                )
              },
              idx
            )) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: selected?.stack.map((s) => /* @__PURE__ */ jsx(
              "span",
              {
                className: "font-mono text-xs px-2.5 py-1 rounded-md bg-background border border-border text-muted-foreground",
                children: s
              },
              s
            )) }),
            selected?.github && /* @__PURE__ */ jsx(Button, { asChild: true, size: "sm", className: "min-h-10", children: /* @__PURE__ */ jsxs("a", { href: selected.github, target: "_blank", rel: "noopener noreferrer", children: [
              /* @__PURE__ */ jsx(Github, { className: "h-4 w-4", "aria-hidden": "true" }),
              " Vedi Codice GitHub"
            ] }) })
          ] })
        ] }) })
      }
    )
  ] });
}
function Services() {
  return /* @__PURE__ */ jsx(
    "section",
    {
      id: "services",
      className: "relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24",
      children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-6xl", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 lg:sticky lg:top-24", children: [
          /* @__PURE__ */ jsx("p", { className: "font-mono text-xs uppercase tracking-wider text-accent mb-2", children: "04 / Servizi & Competenze" }),
          /* @__PURE__ */ jsx("h2", { className: "text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground", children: "Soluzioni progettate per durare." }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground max-w-[65ch] text-sm sm:text-base leading-relaxed", children: "Dalla digitalizzazione di attività locali fino ad architetture scalabili: software stabile, veloce e senza dipendenze fragili." }),
          /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", size: "sm", className: "min-h-10", children: /* @__PURE__ */ jsxs("a", { href: "#contact", children: [
            "Richiedi una valutazione ",
            /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
          ] }) }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg:col-span-8 border-t border-border divide-y divide-border", children: services.map((s, idx) => /* @__PURE__ */ jsx(Reveal, { delayMs: idx * 45, children: /* @__PURE__ */ jsxs(
          SpotlightSurface,
          {
            as: "article",
            className: "group relative py-6 sm:py-7 px-4 -mx-4 rounded-lg transition-colors hover:bg-card flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6",
            children: [
              /* @__PURE__ */ jsx(
                "span",
                {
                  "aria-hidden": "true",
                  className: "hidden sm:block absolute left-0 top-5 bottom-5 w-0.5 rounded-full bg-accent origin-center scale-y-0 transition-transform duration-200 group-hover:scale-y-100"
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
                /* @__PURE__ */ jsx("span", { className: "font-mono text-xs text-accent w-6", children: `0${idx + 1}` }),
                /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-md bg-card border border-border group-hover:border-accent/50 group-hover:text-accent text-foreground flex items-center justify-center transition-colors", children: /* @__PURE__ */ jsx(s.icon, { className: "h-4 w-4", "aria-hidden": "true" }) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsx("h3", { className: "font-semibold text-base sm:text-lg text-foreground tracking-tight mb-1.5", children: s.title }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed max-w-[65ch] mb-3.5", children: s.desc }),
                /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: s.highlights.map((h) => /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "font-mono text-[11px] px-2.5 py-1 rounded-md bg-background border border-border text-muted-foreground group-hover:border-border-hover transition-colors",
                    children: h
                  },
                  h
                )) })
              ] })
            ]
          }
        ) }, s.title)) })
      ] }) })
    }
  );
}
function Contact() {
  const [sending, setSending] = useState(false);
  const [copiedChannel, setCopiedChannel] = useState(null);
  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Messaggio inviato con successo! Ti risponderò entro 24 ore.");
      form.reset();
    }, 800);
  };
  const copyToClipboard = (text, label) => {
    navigator.clipboard?.writeText(text);
    setCopiedChannel(label);
    toast.success(`${label} copiata negli appunti!`);
    setTimeout(() => setCopiedChannel(null), 2e3);
  };
  const channels = [
    {
      icon: Mail,
      label: "Email Diretta",
      value: "info@walterfidadev.it",
      copyValue: "info@walterfidadev.it",
      href: "mailto:info@walterfidadev.it"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp Rapido",
      value: "+39 327 279 1266",
      copyValue: "+393272791266",
      href: "https://wa.me/393272791266"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Walter Fida",
      href: "https://www.linkedin.com/in/walter-fida-a7749b1bb/"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@Walterinho07",
      href: "https://github.com/Walterinho07"
    }
  ];
  return /* @__PURE__ */ jsx(
    "section",
    {
      id: "contact",
      className: "relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24",
      children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-6xl", children: /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-12 gap-10 lg:gap-12 items-start", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-6", children: [
          /* @__PURE__ */ jsx("p", { className: "font-mono text-xs uppercase tracking-wider text-accent mb-2", children: "06 / Contatti" }),
          /* @__PURE__ */ jsx("h2", { className: "text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground", children: "Hai un progetto? Parliamone." }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[65ch]", children: "Che si tratti di un gestionale desktop, di un sistema di prenotazione o di una nuova web app, scrivimi per una prima valutazione senza impegno." }),
          /* @__PURE__ */ jsx("div", { className: "mt-8 space-y-3 max-w-md", children: channels.map((c, idx) => /* @__PURE__ */ jsx(Reveal, { delayMs: idx * 45, children: /* @__PURE__ */ jsxs(SpotlightSurface, { className: "group flex items-center justify-between gap-3 rounded-lg bg-card border border-border p-3.5 transition-all duration-200 hover:border-border-hover hover:bg-surface-hover hover:-translate-y-0.5", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: c.href,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center gap-3 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-md bg-background border border-border text-foreground flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(c.icon, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsx("p", { className: "text-xs font-mono text-muted-foreground", children: c.label }),
                    /* @__PURE__ */ jsx("p", { className: "font-medium text-sm truncate text-foreground", children: c.value })
                  ] })
                ]
              }
            ),
            c.copyValue ? /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => copyToClipboard(c.copyValue, c.label),
                title: `Copia ${c.label}`,
                "aria-label": `Copia ${c.label}`,
                className: "inline-flex items-center justify-center h-11 w-11 rounded-md border border-transparent hover:border-border hover:bg-background text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0",
                children: copiedChannel === c.label ? /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 text-success" }) : /* @__PURE__ */ jsx(Copy, { className: "w-4 h-4" })
              }
            ) : /* @__PURE__ */ jsx(
              ArrowRight,
              {
                className: "h-4 w-4 text-muted-foreground group-hover:text-foreground transition-transform duration-200 group-hover:translate-x-0.5 shrink-0 mr-2",
                "aria-hidden": "true"
              }
            )
          ] }) }, c.label)) })
        ] }),
        /* @__PURE__ */ jsx(Reveal, { className: "lg:col-span-6", delayMs: 80, children: /* @__PURE__ */ jsx(SpotlightSurface, { className: "rounded-lg bg-card border border-border p-6 sm:p-8", children: /* @__PURE__ */ jsxs("form", { onSubmit, children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg sm:text-xl font-semibold text-foreground mb-1 tracking-tight", children: "Invia un messaggio diretto" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Compila i campi obbligatori (*). Rispondo di solito entro 24 ore." }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "contact-name",
                  className: "font-mono text-xs uppercase tracking-wider text-muted-foreground block mb-2",
                  children: "Nome o Azienda *"
                }
              ),
              /* @__PURE__ */ jsx(
                Input,
                {
                  id: "contact-name",
                  required: true,
                  name: "name",
                  autoComplete: "name",
                  placeholder: "Mario Rossi"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "contact-email",
                  className: "font-mono text-xs uppercase tracking-wider text-muted-foreground block mb-2",
                  children: "Indirizzo Email *"
                }
              ),
              /* @__PURE__ */ jsx(
                Input,
                {
                  id: "contact-email",
                  required: true,
                  type: "email",
                  name: "email",
                  autoComplete: "email",
                  spellCheck: false,
                  placeholder: "mario@azienda.it"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "contact-message",
                  className: "font-mono text-xs uppercase tracking-wider text-muted-foreground block mb-2",
                  children: "Dettagli del Progetto *"
                }
              ),
              /* @__PURE__ */ jsx(
                Textarea,
                {
                  id: "contact-message",
                  required: true,
                  name: "message",
                  rows: 4,
                  placeholder: "Descrivi brevemente l'idea, le tempistiche o gli obiettivi del software...",
                  className: "resize-none"
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsx(
              Button,
              {
                type: "submit",
                disabled: sending,
                "aria-busy": sending,
                size: "lg",
                className: "w-full min-h-11",
                children: sending ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
                  " Invio in corso..."
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  "Invia messaggio ",
                  /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
                ] })
              }
            ) })
          ] })
        ] }) }) })
      ] }) })
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsx("footer", { className: "relative px-4 sm:px-6 pt-14 pb-10 border-t border-border bg-background", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-border", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-5 space-y-3", children: [
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "#top",
            className: "inline-flex items-center gap-2 font-mono text-sm font-semibold text-foreground",
            children: [
              /* @__PURE__ */ jsx("span", { className: "inline-flex rounded-full h-2 w-2 bg-success", "aria-hidden": "true" }),
              "Walter Fida ",
              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground font-normal", children: "<dev/>" })
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground max-w-sm leading-relaxed", children: "Sviluppo web app full-stack, backend Spring Boot e applicativi desktop JavaFX con architettura pulita." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-4", children: [
        /* @__PURE__ */ jsx("p", { className: "font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3", children: "Indice" }),
        /* @__PURE__ */ jsx("nav", { "aria-label": "Navigazione footer", className: "grid grid-cols-2 gap-y-2 gap-x-4", children: navLinks.map((link) => /* @__PURE__ */ jsx(
          "a",
          {
            href: link.href,
            className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
            children: link.label
          },
          link.href
        )) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", size: "sm", className: "font-mono min-h-10", children: /* @__PURE__ */ jsxs("a", { href: "https://github.com/Walterinho07", target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ jsx(Github, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
            " GitHub"
          ] }) }),
          /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", size: "sm", className: "font-mono min-h-10", children: /* @__PURE__ */ jsxs(
            "a",
            {
              href: "https://www.linkedin.com/in/walter-fida-a7749b1bb/",
              target: "_blank",
              rel: "noopener noreferrer",
              children: [
                /* @__PURE__ */ jsx(Linkedin, { className: "w-3.5 h-3.5 text-accent", "aria-hidden": "true" }),
                " LinkedIn"
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsx(Button, { asChild: true, variant: "ghost", size: "sm", className: "font-mono min-h-10", children: /* @__PURE__ */ jsx("a", { href: "#top", children: "Torna in cima ↑" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-muted-foreground", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Walter Fida · Software & Full-Stack Developer"
      ] }),
      /* @__PURE__ */ jsx("span", { children: "CALABRIA, IT · 38.9°N · REMOTE" })
    ] })
  ] }) });
}
function Index() {
  return /* @__PURE__ */ jsxs("div", { className: "relative min-h-screen bg-background text-foreground selection:bg-accent/25 selection:text-foreground", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { id: "main-content", className: "relative", children: [
      /* @__PURE__ */ jsx(Hero, {}),
      /* @__PURE__ */ jsx(Projects, {}),
      /* @__PURE__ */ jsx(ArchitectureExplodedView, {}),
      /* @__PURE__ */ jsx(BentoAbout, {}),
      /* @__PURE__ */ jsx(Services, {}),
      /* @__PURE__ */ jsx(Faq, {}),
      /* @__PURE__ */ jsx(Contact, {})
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$1
});
const rootRouteChildren = {
  IndexRoute
};
const routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
