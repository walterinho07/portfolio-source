import { useState, type ComponentType } from "react";
import { Layers, Server, Cpu, Database, Monitor, Radar, Workflow, HardDrive } from "lucide-react";
import { Reveal, SpotlightSurface } from "@/components/ui/MotionPrimitives";

type ArchitectureProjectId = "afterglow" | "geoshield";

interface ArchitectureLayer {
  role: string;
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
    subtitle: "Architettura a quattro livelli per prenotazioni real-time, eventi e gestione club.",
    layers: [
      {
        role: "Interfaccia",
        name: "UI / Client",
        tech: "Angular · TypeScript · Tailwind",
        summary: "Interfaccia dark responsive per prenotazione tavoli, liste ed eventi.",
        protocol: "HTTPS / JSON",
        responsibility: "Stato locale, validazione form, UX mobile-first",
        icon: Layers,
      },
      {
        role: "Gateway",
        name: "API & Security",
        tech: "Spring Boot 3 · REST · JWT",
        summary: "Gateway applicativo con autenticazione, ruoli e protezione endpoint.",
        protocol: "REST + Bearer",
        responsibility: "Routing, DTO mapping, Spring Security filter chain",
        icon: Server,
      },
      {
        role: "Motore",
        name: "Domain Logic",
        tech: "Java 21 · Services · Clean Arch",
        summary: "Regole di disponibilità tavoli, conferme e gestione concorrenza.",
        protocol: "ACID Transactions",
        responsibility: "Orchestrazione dominio, lock prenotazioni, notifiche",
        icon: Cpu,
      },
      {
        role: "Persistenza",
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
        role: "Interfaccia",
        name: "JavaFX UI",
        tech: "JavaFX · FXML · CSS",
        summary: "Dashboard desktop ad alta reattività con mappe interattive e filtri live.",
        protocol: "Scene Graph 60FPS",
        responsibility: "Rendering mappe, vista nodi, zero browser overhead",
        icon: Monitor,
      },
      {
        role: "Acquisizione",
        name: "OSINT Collectors",
        tech: "Java 21 · Async HTTP · Parsers",
        summary: "Connettori modulari per acquisire dati da fonti pubbliche e feed aperti.",
        protocol: "Async Workers",
        responsibility: "Fetch concorrente, rate-limit, gestione timeout",
        icon: Radar,
      },
      {
        role: "Elaborazione",
        name: "Geo Pipeline",
        tech: "Java Core · Normalizer",
        summary: "Correlazione, deduplicazione e georeferenziazione dei record raccolti.",
        protocol: "In-Memory Stream",
        responsibility: "Normalizzazione coordinate, scoring e aggregazione",
        icon: Workflow,
      },
      {
        role: "Archivio",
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
      className="relative bg-background/35 border-b border-border scroll-mt-24"
    >
      {/* Full-Bleed Asymmetric Masthead */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-border">
        <div className="lg:col-span-8 lg:border-r border-border p-6 sm:p-10 lg:p-14 xl:p-16">
          <h2 className="text-[clamp(2.05rem,5.2vw,4.75rem)] font-semibold tracking-[-0.04em] leading-[0.94] text-foreground">
            Come funziona
            <br />
            sotto il cofano.
          </h2>
        </div>

        <div className="lg:col-span-4 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 bg-card/45 border-t lg:border-t-0 border-border">
          <p className="font-editorial text-lg sm:text-[1.2rem] text-foreground/85 max-w-[40ch] leading-relaxed">
            {current.subtitle}
          </p>

          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2.5">Seleziona progetto</p>
            <div
              role="tablist"
              aria-label="Seleziona architettura progetto"
              className="grid grid-cols-2 border border-border divide-x divide-border bg-background/80 text-sm font-medium"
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
                        ? "bg-surface-hover text-foreground font-semibold"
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

      {/* Full-Bleed 4-Column Structural Matrix (Clean 1-col / 2x2 md / 4-col lg hairlines) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {current.layers.map((layer, idx) => {
          const Icon = layer.icon;
          const borderClasses = [
            idx < 3 ? "border-b" : "",
            idx < 2 ? "md:border-b" : "md:border-b-0",
            idx % 2 === 0 ? "md:border-r" : "md:border-r-0",
            "lg:border-b-0",
            idx < 3 ? "lg:border-r" : "lg:border-r-0",
            "border-border",
          ].join(" ");

          return (
            <Reveal
              key={`${current.id}-${layer.name}`}
              delayMs={idx * 55}
              className={`h-full ${borderClasses}`}
            >
              <SpotlightSurface
                as="article"
                className="group h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 transition-colors hover:bg-card/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-7">
                    <span className="text-xs font-medium text-accent tracking-wide">
                      {layer.role}
                    </span>
                    <div className="w-10 h-10 bg-card border border-border group-hover:border-accent/50 flex items-center justify-center text-muted-foreground group-hover:text-accent transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold tracking-[-0.015em] text-foreground mb-2">
                    {layer.name}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground mb-4">{layer.tech}</p>
                  <p className="text-base text-muted-foreground leading-relaxed mb-6">
                    {layer.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-border space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-muted-foreground font-medium">Canale</span>
                    <span className="font-mono text-foreground">{layer.protocol}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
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
