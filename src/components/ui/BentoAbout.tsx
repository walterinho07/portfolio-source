import { useState } from "react";
import {
  Code2,
  Server,
  Monitor,
  MapPin,
  Layers,
  CheckCircle2,
  Database,
  Shield,
} from "lucide-react";
import { Reveal, SpotlightSurface } from "@/components/ui/MotionPrimitives";

type StackDomain = "backend" | "frontend" | "desktop";

interface StackTech {
  name: string;
  domain: StackDomain;
  role: string;
}

const stackList: StackTech[] = [
  { name: "Java 21", domain: "backend", role: "Runtime principale · Core & API" },
  { name: "Spring Boot 3", domain: "backend", role: "Microservizi, REST & Security" },
  { name: "PostgreSQL & SQL", domain: "backend", role: "Persistenza relazionale & query" },
  { name: "REST APIs", domain: "backend", role: "Contratti JSON tipizzati & auth" },
  { name: "JavaFX", domain: "desktop", role: "Applicativi desktop nativi 60FPS" },
  { name: "Angular", domain: "frontend", role: "Web app enterprise & booking" },
  { name: "TypeScript", domain: "frontend", role: "Strict typing end-to-end" },
  { name: "React", domain: "frontend", role: "Interfacce SSR & componenti UI" },
  { name: "Tailwind CSS", domain: "frontend", role: "Design system token-driven" },
  { name: "Git & GitHub", domain: "desktop", role: "Versioning, CI & delivery" },
];

export function BentoAbout() {
  const [activeTech, setActiveTech] = useState<StackTech | null>(null);

  const isHighlighted = (domain: StackDomain) => activeTech?.domain === domain;

  return (
    <section
      id="about"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent mb-2">
                03 / About &amp; Stack
              </p>
              <h2 className="text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground">
                Ingegneria essenziale, risultati concreti.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-[65ch] md:max-w-md text-sm sm:text-base leading-relaxed">
              Nessun sovraccarico. Progetto codice solido, manutenibile e orientato alla risoluzione
              di problemi reali.
            </p>
          </div>
        </Reveal>

        {/* Interactive 1px Bento Grid with Pointer Spotlight & Stagger Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Bento Tile 1: Main Profile (Spans 2 cols) */}
          <Reveal className="md:col-span-2 lg:col-span-2" delayMs={0}>
            <SpotlightSurface
              as="article"
              className="h-full rounded-lg bg-card border border-border p-6 flex flex-col justify-between transition-all duration-200 hover:border-border-hover hover:bg-surface-hover hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-accent">
                      <Code2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block">
                        Profilo
                      </span>
                      <h3 className="text-lg font-semibold text-foreground tracking-tight">
                        Walter Fida
                      </h3>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-success/10 border border-success/25 text-success text-xs font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Attivo</span>
                  </span>
                </div>

                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base max-w-[65ch] mb-6">
                  Studente al terzo anno di{" "}
                  <span className="text-foreground font-medium">Informatica</span> con focus sullo
                  sviluppo full-stack e desktop. Seguo l&apos;intero ciclo di vita del software:
                  dalla modellazione del database e delle API backend fino a interfacce web reattive
                  e applicativi nativi.
                </p>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5 text-foreground">
                  <CheckCircle2 className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                  Clean Architecture
                </span>
                <span aria-hidden="true">·</span>
                <span>Design patterns</span>
                <span aria-hidden="true">·</span>
                <span>Codice tipizzato &amp; documentato</span>
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* Bento Tile 2: Backend Architecture */}
          <Reveal delayMs={60}>
            <SpotlightSurface
              as="article"
              className={`h-full rounded-lg bg-card border p-6 flex flex-col justify-between transition-all duration-200 hover:bg-surface-hover hover:-translate-y-0.5 ${
                isHighlighted("backend")
                  ? "border-accent/60 bg-surface-hover"
                  : "border-border hover:border-border-hover"
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-accent mb-4">
                  <Server className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block">
                  Backend
                </span>
                <h3 className="text-base font-semibold text-foreground mt-1 mb-2 tracking-tight">
                  Java &amp; Spring Boot
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                  Logica di business transazionale, Spring Security, REST API e database relazionali
                  PostgreSQL.
                </p>
              </div>
              <div className="pt-3 border-t border-border flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <Database className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Java 21 LTS · SQL</span>
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* Bento Tile 3: Desktop Systems */}
          <Reveal delayMs={120}>
            <SpotlightSurface
              as="article"
              className={`h-full rounded-lg bg-card border p-6 flex flex-col justify-between transition-all duration-200 hover:bg-surface-hover hover:-translate-y-0.5 ${
                isHighlighted("desktop")
                  ? "border-success/60 bg-surface-hover"
                  : "border-border hover:border-border-hover"
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-success mb-4">
                  <Monitor className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block">
                  Desktop &amp; OSINT
                </span>
                <h3 className="text-base font-semibold text-foreground mt-1 mb-2 tracking-tight">
                  JavaFX &amp; Tools Nativi
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                  Applicativi desktop locali ad alte prestazioni per intelligence geospaziale e
                  gestionali offline.
                </p>
              </div>
              <div className="pt-3 border-t border-border flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <Shield className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                <span>Zero browser overhead</span>
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* Bento Tile 4: Frontend & Interactive Stack (Spans 2 cols) */}
          <Reveal className="md:col-span-2 lg:col-span-2" delayMs={160}>
            <SpotlightSurface
              as="article"
              className={`h-full rounded-lg bg-card border p-6 flex flex-col justify-between transition-all duration-200 hover:bg-surface-hover hover:-translate-y-0.5 ${
                isHighlighted("frontend")
                  ? "border-accent/60 bg-surface-hover"
                  : "border-border hover:border-border-hover"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-foreground">
                      <Layers className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block">
                        Frontend &amp; Tecnologie
                      </span>
                      <h3 className="text-base font-semibold text-foreground tracking-tight">
                        Angular, React &amp; TypeScript
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {activeTech ? activeTech.role : "Passa su un tag per ispezionare"}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-[65ch] mb-5">
                  Interfacce web tipizzate, veloci e accessibili, con attenzione a Core Web Vitals e
                  leggibilità su ogni dispositivo.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {stackList.map((tech) => {
                  const selected = activeTech?.name === tech.name;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      aria-pressed={selected}
                      onMouseEnter={() => setActiveTech(tech)}
                      onFocus={() => setActiveTech(tech)}
                      onMouseLeave={() => setActiveTech(null)}
                      onClick={() => setActiveTech(selected ? null : tech)}
                      className={`font-mono text-xs px-2.5 py-1.5 rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        selected
                          ? "bg-surface-hover border-accent/60 text-foreground"
                          : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-border-hover"
                      }`}
                    >
                      {tech.name}
                    </button>
                  );
                })}
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* Bento Tile 5: Location & Availability (Spans 2 cols) */}
          <Reveal className="md:col-span-2 lg:col-span-2" delayMs={220}>
            <SpotlightSurface
              as="article"
              className="h-full rounded-lg bg-card border border-border p-6 flex flex-col justify-between transition-all duration-200 hover:border-border-hover hover:bg-surface-hover hover:-translate-y-0.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-background border border-border flex items-center justify-center text-success">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block">
                      Base Operativa
                    </span>
                    <h3 className="text-base font-semibold text-foreground tracking-tight">
                      Calabria, Italia · Remoto
                    </h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-success/10 border border-success/25 text-success text-xs font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Disponibile subito
                </span>
              </div>
              <p className="mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
                Supporto attività locali e aziende su tutto il territorio nazionale con sviluppo
                dedicato da remoto, comunicazione costante e deliverable chiari.
              </p>
            </SpotlightSurface>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
