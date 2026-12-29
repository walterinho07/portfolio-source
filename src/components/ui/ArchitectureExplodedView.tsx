import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import {
  Layers,
  Server,
  Cpu,
  Database,
  Monitor,
  Radar,
  Workflow,
  HardDrive,
  ArrowDown,
} from "lucide-react";

type ArchitectureProjectId = "afterglow" | "geoshield";

interface ArchitectureLayer {
  code: string;
  name: string;
  tech: string;
  summary: string;
  protocol: string;
  responsibility: string;
  icon: ComponentType<{ className?: string }>;
  compactY: string;
  compactScale: string;
  compactOpacity: string;
  calloutStart: string;
  zIndexClass: string;
}

interface ArchitectureBlueprint {
  id: ArchitectureProjectId;
  label: string;
  kind: string;
  subtitle: string;
  layers: ArchitectureLayer[];
}

const blueprints: Record<ArchitectureProjectId, ArchitectureBlueprint> = {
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
        zIndexClass: "z-40",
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
        zIndexClass: "z-30",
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
        zIndexClass: "z-20",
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
        zIndexClass: "z-10",
      },
    ],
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
        zIndexClass: "z-40",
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
        zIndexClass: "z-30",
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
        zIndexClass: "z-20",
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
        zIndexClass: "z-10",
      },
    ],
  },
};

export function ArchitectureExplodedView() {
  const [activeProject, setActiveProject] = useState<ArchitectureProjectId>("afterglow");
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const phaseLabelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const desktopMq = window.matchMedia("(min-width: 768px)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let isVisible = false;
    let listening = false;
    let rafId = 0;

    const setPhaseText = (p: number) => {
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
      const stickyTop = 64; // matches sticky Nav height (h-16 / top: 4rem)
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
      { rootMargin: "200px 0px 200px 0px" },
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

  return (
    <section
      id="architecture"
      className="relative px-4 sm:px-6 py-20 sm:py-24 md:py-0 border-t border-border scroll-mt-16"
    >
      <div ref={trackRef} className="exploded-track mx-auto max-w-6xl">
        <div
          ref={stageRef}
          className="exploded-stage md:py-8"
          style={{ "--scroll-progress": 0 } as CSSProperties}
        >
          {/* Header + Project Toggle */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent mb-1.5">
                02 / Architettura Exploded View
              </p>
              <h2 className="text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground">
                Come si scompone il sistema.
              </h2>
              <p className="mt-1.5 text-muted-foreground max-w-[65ch] text-sm leading-relaxed">
                {current.subtitle}
              </p>
            </div>

            {/* Project Switcher (Afterglow / GeoShield) */}
            <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
              <div
                role="tablist"
                aria-label="Seleziona architettura progetto"
                className="inline-flex items-center gap-1 p-1 rounded-md bg-card border border-border font-mono text-xs"
              >
                {(Object.keys(blueprints) as ArchitectureProjectId[]).map((key) => {
                  const item = blueprints[key];
                  const isActive = activeProject === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveProject(key)}
                      className={`min-h-11 md:min-h-9 px-3.5 py-2 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "bg-surface-hover text-foreground border border-border-hover font-medium"
                          : "text-muted-foreground hover:text-foreground border border-transparent"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Scroll Progress Rail (Desktop Only, GPU scaleX + DOM text ref) */}
              <div className="hidden md:flex items-center gap-3 text-[11px] font-mono text-muted-foreground">
                <span ref={phaseLabelRef}>Compatto · 0%</span>
                <div className="w-28 h-1 rounded-full bg-card border border-border overflow-hidden">
                  <div className="exploded-progress-fill h-full w-full bg-accent" />
                </div>
              </div>
            </div>
          </div>

          {/* 4-Layer Exploded Stack */}
          <div className="exploded-perspective">
            <div className="flex flex-col gap-2">
              {current.layers.map((layer, idx) => {
                const Icon = layer.icon;
                const isLast = idx === current.layers.length - 1;

                return (
                  <div
                    key={`${current.id}-${layer.code}`}
                    className={`relative ${layer.zIndexClass}`}
                  >
                    <div
                      className="exploded-layer grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-stretch"
                      style={
                        {
                          "--layer-compact-y": layer.compactY,
                          "--layer-compact-scale": layer.compactScale,
                          "--layer-compact-opacity": layer.compactOpacity,
                          "--layer-callout-start": layer.calloutStart,
                        } as CSSProperties
                      }
                    >
                      {/* Main Layer Plate */}
                      <article className="md:col-span-8 rounded-lg bg-card border border-border hover:border-border-hover transition-colors p-4 sm:p-5 flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-md bg-background border border-border flex items-center justify-center text-accent shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-mono text-xs text-accent font-medium">
                              {layer.code}
                            </span>
                            <h3 className="text-sm sm:text-base font-semibold text-foreground tracking-tight">
                              {layer.name}
                            </h3>
                            <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-background border border-border text-muted-foreground md:ml-auto">
                              {layer.tech}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
                            {layer.summary}
                          </p>
                        </div>
                      </article>

                      {/* Technical Callout (Staggered fade-in on desktop scroll, always visible on mobile) */}
                      <div className="exploded-callout md:col-span-4 rounded-lg bg-background border border-border p-4 flex flex-col justify-center">
                        <div className="flex items-center justify-between gap-2 mb-1 font-mono text-[11px]">
                          <span className="text-muted-foreground uppercase tracking-wider">
                            Canale
                          </span>
                          <span className="text-foreground">{layer.protocol}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {layer.responsibility}
                        </p>
                      </div>
                    </div>

                    {/* Vertical Data-Flow Connector */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="exploded-connector flex items-center pl-8 py-0.5 text-muted-foreground"
                      >
                        <ArrowDown className="w-3.5 h-3.5 text-accent/70" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
