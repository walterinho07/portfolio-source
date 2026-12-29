import { useState, type ComponentType } from "react";
import { Layers, Server, Cpu, Database, Monitor, Radar, Workflow, HardDrive } from "lucide-react";
import { Reveal, SpotlightSurface } from "@/components/ui/MotionPrimitives";

type ArchitectureProjectId = "afterglow" | "geoshield";

interface ArchitectureLayer {
  code: string;
  name: string;
  tech: string;
  summary: string;
  protocol: string;
  responsibility: string;
  icon: ComponentType<{ className?: string }>;
}

interface ArchitectureBlueprint {
  id: ArchitectureProjectId;
  label: string;
  subtitle: string;
  layers: ArchitectureLayer[];
}

const blueprints: Record<ArchitectureProjectId, ArchitectureBlueprint> = {
  afterglow: {
    id: "afterglow",
    label: "Afterglow",
    subtitle: "Architettura a 4 livelli per prenotazioni real-time, eventi e gestione club.",
    layers: [
      {
        code: "01",
        name: "UI / Client",
        tech: "Angular · TypeScript · Tailwind",
        summary: "Interfaccia dark responsive per prenotazione tavoli, liste ed eventi.",
        protocol: "HTTPS / JSON",
        responsibility: "Stato locale, validazione form, UX mobile-first",
        icon: Layers,
      },
      {
        code: "02",
        name: "API & Security",
        tech: "Spring Boot 3 · REST · JWT",
        summary: "Gateway applicativo con autenticazione, ruoli e protezione endpoint.",
        protocol: "REST + Bearer",
        responsibility: "Routing, DTO mapping, Spring Security filter chain",
        icon: Server,
      },
      {
        code: "03",
        name: "Domain Logic",
        tech: "Java 21 · Services · Clean Arch",
        summary: "Regole di disponibilità tavoli, conferme e gestione concorrenza.",
        protocol: "ACID Transactions",
        responsibility: "Orchestrazione dominio, lock prenotazioni, notifiche",
        icon: Cpu,
      },
      {
        code: "04",
        name: "Data & Infra",
        tech: "PostgreSQL · SQL · Linux",
        summary: "Persistenza relazionale indicizzata, backup automatici e deploy isolato.",
        protocol: "JDBC / Pool",
        responsibility: "Integrità referenziale, query ottimizzate, logging",
        icon: Database,
      },
    ],
  },
  geoshield: {
    id: "geoshield",
    label: "GeoShield",
    subtitle: "Architettura desktop nativa in JavaFX per raccolta e analisi geospaziale.",
    layers: [
      {
        code: "01",
        name: "JavaFX UI",
        tech: "JavaFX · FXML · CSS",
        summary: "Dashboard desktop ad alta reattività con mappe interattive e filtri live.",
        protocol: "Scene Graph 60FPS",
        responsibility: "Rendering mappe, vista nodi, zero browser overhead",
        icon: Monitor,
      },
      {
        code: "02",
        name: "OSINT Collectors",
        tech: "Java 21 · Async HTTP · Parsers",
        summary: "Connettori modulari per acquisire dati da fonti pubbliche e feed aperti.",
        protocol: "Async Workers",
        responsibility: "Fetch concorrente, rate-limit, gestione timeout",
        icon: Radar,
      },
      {
        code: "03",
        name: "Geo Pipeline",
        tech: "Java Core · Normalizer",
        summary: "Correlazione, deduplicazione e georeferenziazione dei record raccolti.",
        protocol: "In-Memory Stream",
        responsibility: "Normalizzazione coordinate, scoring e aggregazione",
        icon: Workflow,
      },
      {
        code: "04",
        name: "Local Storage",
        tech: "SQLite / FS · JSON & CSV",
        summary: "Archivio locale cifrabile per operatività offline e report esportabili.",
        protocol: "Local I/O",
        responsibility: "Persistenza locale veloce, snapshot sessioni, export",
        icon: HardDrive,
      },
    ],
  },
};

export function ArchitectureExplodedView() {
  const [activeProject, setActiveProject] = useState<ArchitectureProjectId>("afterglow");
  const current = blueprints[activeProject];

  return (
    <section
      id="architecture"
      className="relative bg-background border-b border-border scroll-mt-16"
    >
      {/* Full-Bleed Asymmetric Masthead */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-border">
        <div className="lg:col-span-8 lg:border-r border-border p-6 sm:p-10 lg:p-14 xl:p-16">
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
            02 // ARCHITETTURA
          </p>
          <h2 className="text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold tracking-[-0.04em] leading-[0.92] text-foreground">
            Come funziona
            <br />
            sotto il cofano.
          </h2>
        </div>

        <div className="lg:col-span-4 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 bg-card/30 border-t lg:border-t-0 border-border">
          <p className="text-sm text-muted-foreground max-w-[42ch] leading-relaxed">
            {current.subtitle}
          </p>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2.5">
              PROGETTO
            </p>
            <div
              role="tablist"
              aria-label="Seleziona architettura progetto"
              className="grid grid-cols-2 border border-border divide-x divide-border bg-background font-mono text-[11px] uppercase tracking-[0.16em]"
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
                    className={`min-h-11 px-3 py-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "bg-surface-hover text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-card"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed 4-Column Structural Matrix (Zero overlap on any viewport) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
        {current.layers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <Reveal key={`${current.id}-${layer.code}`} delayMs={idx * 55}>
              <SpotlightSurface
                as="article"
                className="group h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 transition-colors hover:bg-card/50 border-b md:border-b-0 lg:border-b-0 border-border"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-8">
                    <span className="font-mono text-4xl sm:text-5xl font-semibold tracking-tighter leading-none text-index-ghost group-hover:text-accent transition-colors">
                      {layer.code}
                    </span>
                    <div className="w-10 h-10 bg-card border border-border group-hover:border-accent/50 flex items-center justify-center text-muted-foreground group-hover:text-accent transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground mb-2">
                    {layer.name}
                  </h3>
                  <p className="font-mono text-[11px] text-muted-foreground mb-4">{layer.tech}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {layer.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-border space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-muted-foreground">CANALE</span>
                    <span className="text-foreground">{layer.protocol}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {layer.responsibility}
                  </p>
                </div>
              </SpotlightSurface>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
