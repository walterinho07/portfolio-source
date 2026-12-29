import { useState } from "react";
import { Server, Monitor, Layers, MapPin, CheckCircle2, Database, Shield } from "lucide-react";
import { Reveal, SpotlightSurface } from "@/components/ui/MotionPrimitives";

type StackDomain = "backend" | "frontend" | "desktop";

interface StackTech {
  name: string;
  domain: StackDomain;
}

const stackList: StackTech[] = [
  { name: "Java 21", domain: "backend" },
  { name: "Spring Boot 3", domain: "backend" },
  { name: "PostgreSQL & SQL", domain: "backend" },
  { name: "REST APIs", domain: "backend" },
  { name: "JavaFX", domain: "desktop" },
  { name: "Angular", domain: "frontend" },
  { name: "TypeScript", domain: "frontend" },
  { name: "React", domain: "frontend" },
  { name: "Tailwind CSS", domain: "frontend" },
  { name: "Git & GitHub", domain: "desktop" },
];

export function BentoAbout() {
  const [activeDomain, setActiveDomain] = useState<StackDomain | null>(null);

  return (
    <section id="about" className="relative bg-background border-b border-border scroll-mt-16">
      {/* Full-Bleed Asymmetric Masthead */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-border">
        <div className="lg:col-span-7 lg:border-r border-border p-6 sm:p-10 lg:p-14 xl:p-16">
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
            03 // PROFILO &amp; STACK
          </p>
          <h2 className="text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold tracking-[-0.04em] leading-[0.92] text-foreground">
            Ingegneria essenziale,
            <br />
            risultati concreti.
          </h2>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-6 bg-card/30 border-t lg:border-t-0 border-border">
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[50ch]">
            Studente al terzo anno di{" "}
            <span className="text-foreground font-medium">Informatica</span> con focus sullo
            sviluppo full-stack e desktop. Seguo l&apos;intero ciclo di vita del software: dalla
            modellazione del database e delle API backend fino a interfacce web reattive e
            applicativi nativi.
          </p>

          <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-2 text-foreground">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
              Calabria, Italia · Remoto
            </span>
            <span className="inline-flex items-center gap-1.5 text-success">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Disponibile subito
            </span>
          </div>
        </div>
      </div>

      {/* Full-Bleed 3-Pillar Domain Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border border-b border-border">
        <Reveal delayMs={0}>
          <SpotlightSurface
            as="article"
            className={`h-full p-6 sm:p-10 flex flex-col justify-between gap-8 transition-colors ${
              activeDomain === "backend" ? "bg-surface-hover" : "hover:bg-card/50"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  01 / BACKEND
                </span>
                <Server
                  className={`w-4 h-4 transition-colors ${
                    activeDomain === "backend" ? "text-accent" : "text-muted-foreground"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-foreground mb-3">
                Java &amp; Spring Boot
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[44ch]">
                Logica di business transazionale, Spring Security, REST API e database relazionali
                PostgreSQL.
              </p>
            </div>
            <div className="pt-4 border-t border-border flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <Database className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
              <span>Java 21 LTS · PostgreSQL</span>
            </div>
          </SpotlightSurface>
        </Reveal>

        <Reveal delayMs={60}>
          <SpotlightSurface
            as="article"
            className={`h-full p-6 sm:p-10 flex flex-col justify-between gap-8 transition-colors ${
              activeDomain === "desktop" ? "bg-surface-hover" : "hover:bg-card/50"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  02 / DESKTOP &amp; OSINT
                </span>
                <Monitor
                  className={`w-4 h-4 transition-colors ${
                    activeDomain === "desktop" ? "text-accent" : "text-muted-foreground"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-foreground mb-3">
                JavaFX &amp; Tools Nativi
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[44ch]">
                Applicativi desktop locali ad alte prestazioni per intelligence geospaziale e
                gestionali offline.
              </p>
            </div>
            <div className="pt-4 border-t border-border flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <Shield className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
              <span>Zero browser overhead</span>
            </div>
          </SpotlightSurface>
        </Reveal>

        <Reveal delayMs={120}>
          <SpotlightSurface
            as="article"
            className={`h-full p-6 sm:p-10 flex flex-col justify-between gap-8 transition-colors ${
              activeDomain === "frontend" ? "bg-surface-hover" : "hover:bg-card/50"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  03 / FRONTEND
                </span>
                <Layers
                  className={`w-4 h-4 transition-colors ${
                    activeDomain === "frontend" ? "text-accent" : "text-muted-foreground"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-foreground mb-3">
                Angular, React &amp; TypeScript
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[44ch]">
                Interfacce web tipizzate, veloci e accessibili, con attenzione a Core Web Vitals e
                leggibilità su ogni dispositivo.
              </p>
            </div>
            <div className="pt-4 border-t border-border font-mono text-[11px] text-muted-foreground">
              TypeScript Strict · Tailwind CSS
            </div>
          </SpotlightSurface>
        </Reveal>
      </div>

      {/* Full-Width Interactive Stack Strip */}
      <div className="px-6 sm:px-10 lg:px-14 py-6 flex flex-wrap items-center gap-2 bg-card/20">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mr-3">
          STACK
        </span>
        {stackList.map((tech) => {
          const isActive = activeDomain === tech.domain;
          return (
            <button
              key={tech.name}
              type="button"
              onMouseEnter={() => setActiveDomain(tech.domain)}
              onFocus={() => setActiveDomain(tech.domain)}
              onMouseLeave={() => setActiveDomain(null)}
              onClick={() => setActiveDomain(isActive ? null : tech.domain)}
              className={`font-mono text-xs px-3 py-1.5 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isActive
                  ? "bg-surface-hover border-accent/60 text-foreground"
                  : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-border-hover"
              }`}
            >
              {tech.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
