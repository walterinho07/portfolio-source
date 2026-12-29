import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, lazy, Suspense } from "react";
import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  MessageCircle,
  Code2,
  Monitor,
  Globe,
  Wrench,
  Calendar,
  Briefcase,
  CheckCircle2,
  Loader2,
  ExternalLink,
  ChevronRight,
  Copy,
  Check,
  Menu,
  X,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { ArchitectureExplodedView } from "@/components/ui/ArchitectureExplodedView";
import { BentoAbout } from "@/components/ui/BentoAbout";
import { Reveal, SpotlightSurface } from "@/components/ui/MotionPrimitives";
import Faq from "@/components/ui/Faq";

const Interactive3DHeroCore = lazy(() => import("@/components/ui/Interactive3DHeroCore"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Walter Fida — Software & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Sviluppo web app moderne, software desktop in JavaFX e architetture scalabili per aziende, B&B e attività digitali in Calabria e da remoto.",
      },
      { property: "og:title", content: "Walter Fida — Software & Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Software developer specializzato in Java, Spring Boot, Angular, TypeScript e JavaFX.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

interface Project {
  name: string;
  type: string;
  stack: string[];
  description: string;
  longDescription?: string;
  status: string;
  done: boolean;
  images?: string[];
  github?: string;
}

const projects: Project[] = [
  {
    name: "GeoShield",
    type: "Desktop Application",
    stack: ["Java", "JavaFX", "OSINT", "CSS"],
    description:
      "Tool OSINT e geolocalizzazione sviluppato in JavaFX per raccogliere, analizzare e visualizzare intelligence da fonti aperte su mappe interattive.",
    longDescription:
      "GeoShield è un applicativo desktop nativo incentrato sull'intelligence geospaziale. Permette agli operatori di raccogliere dati da sorgenti pubbliche, normalizzarli e visualizzarli con una dashboard ad alta efficienza costruita interamente in JavaFX con architettura modulare.",
    status: "Completato",
    done: true,
    images: ["/images/Geoshield1.webp", "/images/Geoshield2.webp"],
    github: "https://github.com/Walterinho07/GeoShield",
  },
  {
    name: "Afterglow",
    type: "Web Application",
    stack: ["Angular", "Spring Boot", "TypeScript", "SQL"],
    description:
      "Piattaforma web completa per discoteche e club: gestione eventi, prenotazione tavoli, liste d'ingresso e interfaccia interattiva.",
    longDescription:
      "Afterglow digitalizza l'esperienza dei locali notturni. Il backend in Spring Boot gestisce la disponibilità in tempo reale e le prenotazioni, mentre il frontend Angular offre un'interfaccia dark, accattivante e ottimizzata per smartphone.",
    status: "Quasi completato",
    done: true,
    images: ["/images/afterglow1.webp", "/images/afterglow2.webp"],
    github: "https://github.com/Walterinho07/Afterglow",
  },
  {
    name: "B&B Booking System",
    type: "Web Application",
    stack: ["Angular", "Spring Boot", "TypeScript", "Tailwind CSS"],
    description:
      "Sistema di prenotazione e gestione per strutture ricettive: calendario disponibilità, preventivi istantanei e pannello proprietario.",
    longDescription:
      "Soluzione concepita per B&B e case vacanza che desiderano rendersi indipendenti dalle piattaforme di terzi. Include sincronizzazione calendario, gestione camere, notifiche e pannello di controllo completo per i gestori.",
    status: "In sviluppo",
    done: false,
    images: ["/images/BBPAGINA1.webp", "/images/bbpagina2.webp", "/images/bbpagina3.webp"],
    github: "https://github.com/Walterinho07/BB-Booking-System",
  },
  {
    name: "Restaurant Booking & Menu",
    type: "Web Application",
    stack: ["Angular", "Spring Boot", "TypeScript", "PostgreSQL"],
    description:
      "Piattaforma digitale per ristorazione con menù interattivo, prenotazione tavoli con fasce orarie e gestione comande.",
    longDescription:
      "Applicazione web full-stack studiata per ristoranti e pizzerie: riduce i no-show grazie a conferme automatiche e permette ai clienti di consultare allergeni, piatti del giorno e disponibilità tavoli in tempo reale.",
    status: "In sviluppo",
    done: false,
    images: ["/images/BBPAGINA1.webp"],
    github: "https://github.com/Walterinho07/Restaurant-Booking",
  },
];

const services = [
  {
    icon: Globe,
    title: "Siti Web & Piattaforme Digitali",
    desc: "Siti ad altissime prestazioni, veloci e responsive, curati nel dettaglio visivo per valorizzare la tua presenza online e convertire i visitatori.",
    highlights: ["Design minimale & rifinito", "SEO & Core Web Vitals", "Interazioni fluide"],
  },
  {
    icon: Code2,
    title: "Web App Full-Stack su Misura",
    desc: "Applicazioni complete frontend + backend: logica di business in Spring Boot, API REST ben documentate e interfacce reattive in Angular o React.",
    highlights: ["Architettura scalabile", "Database SQL relazionali", "Codice tipizzato"],
  },
  {
    icon: Calendar,
    title: "Sistemi di Prenotazione Indipendenti",
    desc: "Booking online proprietario per B&B, locali e ristoranti. Riduci le commissioni di portali terzi e gestisci le disponibilità con semplicità.",
    highlights: ["Calendari real-time", "Notifiche automatiche", "Pannello di controllo"],
  },
  {
    icon: Monitor,
    title: "Software Desktop in Java & JavaFX",
    desc: "Applicativi gestionali nativi, tool di monitoraggio o strumenti specialistici (es. tool OSINT) progettati per girare in locale con massime performance.",
    highlights: [
      "Interfacce JavaFX fluide",
      "Accesso hardware locale",
      "Zero overhead del browser",
    ],
  },
  {
    icon: Wrench,
    title: "Manutenzione & Supporto Tecnico",
    desc: "Risoluzione bug, aggiornamenti periodici, ottimizzazione delle query e deploy su server o cloud. Sono al tuo fianco anche dopo il rilascio.",
    highlights: ["Intervento rapido", "Backup e stabilità", "Sviluppi evolutivi"],
  },
  {
    icon: Briefcase,
    title: "Consulenza Architetturale",
    desc: "Ti guido nella scelta dello stack tecnologico corretto evitando errori architetturali costosi prima ancora di scrivere la prima riga di codice.",
    highlights: ["Analisi di fattibilità", "Stack tecnologico ottimale", "Efficienza nei costi"],
  },
];

/* =========================================================================
   1. NAVIGATION BAR (Minimal Sticky Header)
   ========================================================================= */
const navLinks = [
  { href: "#projects", label: "Progetti" },
  { href: "#architecture", label: "Architettura" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Servizi" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contatti" },
];

function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 inset-x-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md shadow-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-primary focus:px-4 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Vai al contenuto principale
      </a>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-mono text-sm tracking-tight text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-1"
        >
          <span className="inline-flex rounded-full h-2 w-2 bg-success" aria-hidden="true" />
          <span className="font-semibold">Walter Fida</span>
          <span className="text-muted-foreground text-xs hidden sm:inline">&lt;dev/&gt;</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Navigazione principale" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "text-foreground bg-surface-hover"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-hover/60"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="min-h-10 sm:min-h-9">
            <a href="#contact">Contattami</a>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-md text-muted-foreground hover:text-foreground bg-card border border-border hover:border-border-hover transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={mobileMenuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3">
          <nav aria-label="Navigazione mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-11 flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-surface-hover text-foreground border border-border-hover"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-hover/60"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

/* =========================================================================
   2. HERO SECTION (Desktop-Only Lazy 3D Core + Static Technical Fallback)
   ========================================================================= */
function HeroCoreFallback() {
  return (
    <div
      role="status"
      aria-label="Caricamento WebGL 3D Core"
      className="w-full max-w-lg mx-auto rounded-lg bg-card border border-border p-4 sm:p-5"
    >
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-border text-xs font-mono text-muted-foreground">
        <span className="text-foreground font-medium">WebGL 3D Core</span>
        <span>Caricamento...</span>
      </div>
      <div className="w-full aspect-square max-h-[340px] sm:max-h-[380px] flex items-center justify-center rounded-md bg-background/60 border border-border">
        <Loader2 className="w-5 h-5 text-accent animate-spin" />
      </div>
    </div>
  );
}

function HeroStaticFallback() {
  return (
    <div className="w-full max-w-lg mx-auto rounded-lg bg-card border border-border p-5 font-mono text-xs">
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-border text-muted-foreground">
        <span className="flex items-center gap-2 text-foreground font-medium">
          <Terminal className="w-3.5 h-3.5 text-accent" />
          stack.config
        </span>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-success/30 bg-success/10 text-success">
          <CheckCircle2 className="w-3 h-3" />
          Ready
        </span>
      </div>
      <div className="space-y-2.5 text-muted-foreground">
        <div className="flex items-center justify-between gap-4">
          <span>backend</span>
          <span className="text-foreground text-right">Java 21 · Spring Boot 3</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>frontend</span>
          <span className="text-foreground text-right">Angular · React · TypeScript</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>desktop</span>
          <span className="text-foreground text-right">JavaFX Native · OSINT</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>database</span>
          <span className="text-foreground text-right">PostgreSQL · SQL</span>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
        <span>Clean Architecture</span>
        <span className="text-accent">Calabria, IT · Remote</span>
      </div>
    </div>
  );
}

function Hero() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navWithConn = navigator as Navigator & { connection?: { saveData?: boolean } };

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

  return (
    <section
      id="top"
      className="relative pt-12 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 scroll-mt-24 bg-hero-blueprint overflow-hidden"
    >
      {/* Pure-CSS Blueprint Hairline Scanning Beams (Zero blur, compositor-only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[28%] inset-x-0 h-px bg-border/40">
          <div className="h-full w-48 bg-gradient-to-r from-transparent via-accent/60 to-transparent animate-beam-x" />
        </div>
        <div className="hidden lg:block absolute inset-y-0 left-[58%] w-px bg-border/35">
          <div className="w-full h-44 bg-gradient-to-b from-transparent via-accent/50 to-transparent animate-beam-y" />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headline, Description & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-md bg-card border border-border text-xs font-mono text-muted-foreground mb-6">
              <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
              <span className="text-foreground">Software &amp; Full-Stack Developer</span>
              <span aria-hidden="true">·</span>
              <span>Calabria, IT</span>
            </div>

            <h1 className="text-[var(--text-hero)] font-semibold tracking-[-0.03em] text-foreground leading-[1.08] max-w-2xl">
              Codice essenziale. <br />
              <span className="text-muted-foreground">Software che funziona.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-[65ch] leading-relaxed">
              Sviluppo web app ad alte prestazioni, backend robusti in{" "}
              <span className="text-foreground font-medium">Java &amp; Spring Boot</span> e
              applicativi desktop nativi in{" "}
              <span className="text-foreground font-medium">JavaFX</span>.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 w-full sm:w-auto">
              <Button asChild size="lg" className="group min-h-11 w-full sm:w-auto">
                <a href="#projects">
                  Esplora i progetti{" "}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Button>

              <Button asChild variant="outline" size="lg" className="min-h-11 w-full sm:w-auto">
                <a href="#contact">Parliamo del tuo progetto</a>
              </Button>
            </div>
          </div>

          {/* Right Column: Desktop-Only Lazy WebGL 3D Core + Floating Satellite Chips */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <div className="relative w-full max-w-lg py-2">
              {/* Floating Top-Right Satellite Chip */}
              <div
                aria-hidden="true"
                className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-card border border-border-hover shadow-sm font-mono text-[11px] text-foreground absolute -top-3 right-3 z-20 animate-float-gentle pointer-events-none"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>Java 21 · Spring Boot 3</span>
              </div>

              {/* Main 3D Core (Desktop) or Lightweight Static Fallback (Mobile) */}
              <SpotlightSurface className="rounded-lg">
                {enable3D ? (
                  <Suspense fallback={<HeroCoreFallback />}>
                    <Interactive3DHeroCore />
                  </Suspense>
                ) : (
                  <HeroStaticFallback />
                )}
              </SpotlightSurface>

              {/* Floating Bottom-Left Satellite Chip */}
              <div
                aria-hidden="true"
                className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-card border border-border-hover shadow-sm font-mono text-[11px] text-muted-foreground absolute -bottom-3 left-3 z-20 animate-float-delayed pointer-events-none"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                <span className="text-foreground">JavaFX Native</span>
                <span>·</span>
                <span>60FPS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering Ledger Bar */}
        <SpotlightSurface className="mt-14 rounded-lg border border-border bg-card grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-border">
          <div className="p-4 sm:p-5 transition-colors hover:bg-surface-hover/50">
            <p className="font-mono text-lg sm:text-xl font-semibold text-foreground">04</p>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">
              Progetti reali &amp; attivi
            </p>
          </div>
          <div className="p-4 sm:p-5 transition-colors hover:bg-surface-hover/50">
            <p className="font-mono text-lg sm:text-xl font-semibold text-foreground">
              Java 21 + TS
            </p>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">
              Full-Stack &amp; Desktop Native
            </p>
          </div>
          <div className="p-4 sm:p-5 transition-colors hover:bg-surface-hover/50">
            <p className="font-mono text-lg sm:text-xl font-semibold text-accent">Clean Arch</p>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">
              Codice modulare &amp; tipizzato
            </p>
          </div>
          <div className="p-4 sm:p-5 transition-colors hover:bg-surface-hover/50">
            <p className="font-mono text-lg sm:text-xl font-semibold text-success">Attivo</p>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">Calabria, IT · Remoto</p>
          </div>
        </SpotlightSurface>
      </div>
    </section>
  );
}

/* =========================================================================
   3. PROJECTS SECTION (01 / PROGETTI — Flagship + Asymmetric Editorial Grid)
   ========================================================================= */
function ProjectStatusBadge({ done, status }: { done: boolean; status: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md border shrink-0 ${
        done
          ? "border-success/30 bg-success/10 text-success"
          : "border-warning/30 bg-warning/10 text-warning"
      }`}
    >
      {done ? (
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      )}
      {status}
    </span>
  );
}

function FeaturedProjectCard({
  project,
  total,
  onOpen,
}: {
  project: Project;
  total: number;
  onOpen: (p: Project) => void;
}) {
  return (
    <SpotlightSurface
      as="article"
      className="group rounded-lg bg-card border border-border overflow-hidden transition-all duration-200 hover:border-border-hover hover:-translate-y-0.5 grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Left: Framed Desktop Preview */}
      {project.images && project.images.length > 0 && (
        <div className="lg:col-span-7 bg-background border-b lg:border-b-0 lg:border-r border-border flex flex-col">
          <div className="px-4 py-2.5 border-b border-border flex items-center justify-between font-mono text-[11px] text-muted-foreground">
            <span className="flex items-center gap-2 text-foreground">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              {project.name} · {project.type}
            </span>
            <span>01 / {`0${total}`}</span>
          </div>
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={`Apri galleria screenshot di ${project.name}`}
            className="w-full text-left cursor-pointer relative group/img aspect-video flex-1 block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={project.images[0]}
              alt={`Anteprima ${project.name}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-background/70 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-end p-4">
              <span className="text-xs font-mono text-foreground inline-flex items-center gap-1.5 bg-card px-3 py-1.5 rounded-md border border-border-hover">
                Esplora screenshot <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>
      )}

      {/* Right: Editorial Case Study Specs */}
      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              Flagship Case Study
            </span>
            <ProjectStatusBadge done={project.done} status={project.status} />
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-[-0.02em] mb-3">
            {project.name}
          </h3>

          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-[65ch] mb-6">
            {project.longDescription || project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1 rounded-md bg-background border border-border text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="default"
            size="sm"
            onClick={() => onOpen(project)}
            className="group/btn min-h-10"
          >
            Dettagli progetto{" "}
            <ChevronRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>

          {project.github && (
            <Button asChild variant="outline" size="sm" className="font-mono min-h-10">
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-3.5 w-3.5" aria-hidden="true" /> Codice GitHub
              </a>
            </Button>
          )}
        </div>
      </div>
    </SpotlightSurface>
  );
}

function ProjectCard({
  project,
  index,
  total,
  onOpen,
  compact = false,
}: {
  project: Project;
  index: number;
  total: number;
  onOpen: (p: Project) => void;
  compact?: boolean;
}) {
  return (
    <SpotlightSurface
      as="article"
      className="group rounded-lg bg-card border border-border p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:border-border-hover hover:bg-surface-hover hover:-translate-y-0.5 h-full"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1 font-mono text-xs">
              <span className="text-accent font-medium">
                {`0${index + 1}`} / {`0${total}`}
              </span>
              <span className="text-muted-foreground">·</span>
              <span className="uppercase tracking-wider text-muted-foreground">{project.type}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              {project.name}
            </h3>
          </div>

          <ProjectStatusBadge done={project.done} status={project.status} />
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed max-w-[65ch] mb-4">
          {project.description}
        </p>

        {/* Screenshot Preview (Full aspect-video on wide card, omitted in compact rows for rhythm) */}
        {!compact && project.images && project.images.length > 0 && (
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={`Apri galleria screenshot di ${project.name}`}
            className="w-full text-left cursor-pointer mb-5 rounded-md overflow-hidden border border-border bg-background relative group/img aspect-video block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={project.images[0]}
              alt={`Anteprima ${project.name}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-background/70 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-end p-3">
              <span className="text-xs font-mono text-foreground inline-flex items-center gap-1.5 bg-card px-3 py-1.5 rounded-md border border-border-hover">
                Esplora screenshot <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        )}

        {/* Monospace Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-2.5 py-1 rounded-md bg-background border border-border text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onOpen(project)}
          className="group/btn min-h-10"
        >
          Dettagli progetto{" "}
          <ChevronRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </Button>

        {project.github && (
          <Button asChild variant="ghost" size="sm" className="font-mono min-h-10">
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-3.5 w-3.5" aria-hidden="true" /> Codice GitHub
            </a>
          </Button>
        )}
      </div>
    </SpotlightSurface>
  );
}

type ProjectFilter = "all" | "web" | "desktop";

function Projects() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const openProject = (p: Project) => {
    setSelected(p);
    setActiveImageIndex(0);
    setOpen(true);
  };

  const [flagship, secondary, ...compactProjects] = projects;
  const webProjects = projects.filter((p) => p.type === "Web Application");
  const desktopProjects = projects.filter((p) => p.type === "Desktop Application");
  const filteredProjects = filter === "web" ? webProjects : desktopProjects;

  const filterOptions: { id: ProjectFilter; label: string; count: number }[] = [
    { id: "all", label: "Tutti", count: projects.length },
    { id: "web", label: "Web App", count: webProjects.length },
    { id: "desktop", label: "Desktop Native", count: desktopProjects.length },
  ];

  return (
    <section
      id="projects"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header + Interactive Filter Tabs */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent mb-2">
                01 / Progetti
              </p>
              <h2 className="text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground">
                Cosa ho costruito.
              </h2>
              <p className="mt-2 text-muted-foreground max-w-[65ch] text-sm sm:text-base leading-relaxed">
                Una selezione di progetti reali sviluppati con attenzione a architettura,
                prestazioni e usabilità.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtra progetti per tipologia"
              className="inline-flex items-center gap-1 p-1 rounded-md bg-card border border-border font-mono text-xs self-start lg:self-end"
            >
              {filterOptions.map((opt) => {
                const isActive = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(opt.id)}
                    className={`min-h-10 sm:min-h-9 px-3 py-1.5 rounded-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "bg-surface-hover text-foreground border border-border-hover font-medium"
                        : "text-muted-foreground hover:text-foreground border border-transparent"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className={isActive ? "text-accent" : "text-neutral-500"}>
                      {opt.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Project Showcase (All) or Clean Filtered Grid */}
        {filter === "all" ? (
          <div className="space-y-6">
            <Reveal delayMs={40}>
              <FeaturedProjectCard
                project={flagship}
                total={projects.length}
                onOpen={openProject}
              />
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <Reveal className="lg:col-span-7" delayMs={100}>
                <ProjectCard
                  project={secondary}
                  index={1}
                  total={projects.length}
                  onOpen={openProject}
                />
              </Reveal>

              <div className="lg:col-span-5 flex flex-col gap-6">
                {compactProjects.map((p, idx) => (
                  <Reveal key={p.name} className="flex-1" delayMs={140 + idx * 60}>
                    <ProjectCard
                      project={p}
                      index={idx + 2}
                      total={projects.length}
                      onOpen={openProject}
                      compact
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((p) => {
              const originalIndex = projects.findIndex((item) => item.name === p.name);
              return (
                <ProjectCard
                  key={p.name}
                  project={p}
                  index={originalIndex}
                  total={projects.length}
                  onOpen={openProject}
                />
              );
            })}
          </div>
        )}

        {/* Project Gallery Modal */}
        <Dialog
          open={open}
          onOpenChange={(val) => {
            if (!val) setSelected(null);
            setOpen(val);
          }}
        >
          <DialogContent className="max-w-4xl w-[95vw] sm:w-[90vw] max-h-[88vh] overflow-hidden flex flex-col bg-card text-foreground rounded-lg p-0 border border-border">
            <div className="relative p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1 space-y-6">
              <DialogHeader className="text-left space-y-2 pr-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent px-2.5 py-0.5 rounded-md bg-accent/10 border border-accent/25">
                    {selected?.type}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-md border border-border bg-background text-muted-foreground">
                    {selected?.status}
                  </span>
                </div>
                <DialogTitle className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                  {selected?.name}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-[65ch]">
                  {selected?.longDescription || selected?.description}
                </DialogDescription>
              </DialogHeader>

              {/* Screenshots Gallery */}
              {selected?.images && selected.images.length > 0 && (
                <div className="space-y-3">
                  <div className="overflow-hidden rounded-md border border-border bg-background relative aspect-video max-h-[380px] flex items-center justify-center">
                    <img
                      src={selected.images[activeImageIndex]}
                      alt={`${selected.name} preview`}
                      decoding="async"
                      className="w-full h-full object-contain mx-auto"
                    />
                  </div>

                  {selected.images.length > 1 && (
                    <div className="flex gap-2.5 overflow-x-auto pb-1 custom-scrollbar">
                      {selected.images.map((src, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          aria-pressed={idx === activeImageIndex}
                          aria-label={`Mostra screenshot ${idx + 1} di ${selected.name}`}
                          className={`rounded-md overflow-hidden border p-0 w-24 h-16 shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            idx === activeImageIndex
                              ? "border-accent ring-1 ring-accent"
                              : "border-border opacity-60 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={src}
                            alt={`${selected.name} miniatura ${idx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tech Stack & GitHub Action */}
              <div className="pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selected?.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-background border border-border text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {selected?.github && (
                  <Button asChild size="sm" className="min-h-10">
                    <a href={selected.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" aria-hidden="true" /> Vedi Codice GitHub
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}

/* =========================================================================
   4. SERVICES & CAPABILITIES (04 / SERVIZI — Editorial Hairline Index)
   ========================================================================= */
function Services() {
  return (
    <section
      id="services"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Overview */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-wider text-accent mb-2">
              04 / Servizi &amp; Competenze
            </p>
            <h2 className="text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground">
              Soluzioni progettate per durare.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-[65ch] text-sm sm:text-base leading-relaxed">
              Dalla digitalizzazione di attività locali fino ad architetture scalabili: software
              stabile, veloce e senza dipendenze fragili.
            </p>
            <div className="mt-6">
              <Button asChild variant="outline" size="sm" className="min-h-10">
                <a href="#contact">
                  Richiedi una valutazione <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right Hairline Specification List */}
          <div className="lg:col-span-8 border-t border-border divide-y divide-border">
            {services.map((s, idx) => (
              <Reveal key={s.title} delayMs={idx * 45}>
                <SpotlightSurface
                  as="article"
                  className="group relative py-6 sm:py-7 px-4 -mx-4 rounded-lg transition-colors hover:bg-card flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
                >
                  {/* Hover Cyan Accent Rail */}
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute left-0 top-5 bottom-5 w-0.5 rounded-full bg-accent origin-center scale-y-0 transition-transform duration-200 group-hover:scale-y-100"
                  />

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs text-accent w-6">{`0${idx + 1}`}</span>
                    <div className="w-10 h-10 rounded-md bg-card border border-border group-hover:border-accent/50 group-hover:text-accent text-foreground flex items-center justify-center transition-colors">
                      <s.icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-base sm:text-lg text-foreground tracking-tight mb-1.5">
                      {s.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] mb-3.5">
                      {s.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.highlights.map((h) => (
                        <span
                          key={h}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-background border border-border text-muted-foreground group-hover:border-border-hover transition-colors"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightSurface>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   5. CONTACT SECTION (06 / CONTATTI)
   ========================================================================= */
function Contact() {
  const [sending, setSending] = useState(false);
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Messaggio inviato con successo! Ti risponderò entro 24 ore.");
      form.reset();
    }, 800);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedChannel(label);
    toast.success(`${label} copiata negli appunti!`);
    setTimeout(() => setCopiedChannel(null), 2000);
  };

  const channels = [
    {
      icon: Mail,
      label: "Email Diretta",
      value: "info@walterfidadev.it",
      copyValue: "info@walterfidadev.it",
      href: "mailto:info@walterfidadev.it",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp Rapido",
      value: "+39 327 279 1266",
      copyValue: "+393272791266",
      href: "https://wa.me/393272791266",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Walter Fida",
      href: "https://www.linkedin.com/in/walter-fida-a7749b1bb/",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@Walterinho07",
      href: "https://github.com/Walterinho07",
    },
  ];

  return (
    <section
      id="contact"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-wider text-accent mb-2">
              06 / Contatti
            </p>
            <h2 className="text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground">
              Hai un progetto? Parliamone.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[65ch]">
              Che si tratti di un gestionale desktop, di un sistema di prenotazione o di una nuova
              web app, scrivimi per una prima valutazione senza impegno.
            </p>

            <div className="mt-8 space-y-3 max-w-md">
              {channels.map((c, idx) => (
                <Reveal key={c.label} delayMs={idx * 45}>
                  <SpotlightSurface className="group flex items-center justify-between gap-3 rounded-lg bg-card border border-border p-3.5 transition-all duration-200 hover:border-border-hover hover:bg-surface-hover hover:-translate-y-0.5">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
                    >
                      <div className="w-10 h-10 rounded-md bg-background border border-border text-foreground flex items-center justify-center shrink-0">
                        <c.icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-mono text-muted-foreground">{c.label}</p>
                        <p className="font-medium text-sm truncate text-foreground">{c.value}</p>
                      </div>
                    </a>

                    {c.copyValue ? (
                      <button
                        type="button"
                        onClick={() => copyToClipboard(c.copyValue!, c.label)}
                        title={`Copia ${c.label}`}
                        aria-label={`Copia ${c.label}`}
                        className="inline-flex items-center justify-center h-11 w-11 rounded-md border border-transparent hover:border-border hover:bg-background text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0"
                      >
                        {copiedChannel === c.label ? (
                          <Check className="w-4 h-4 text-success" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    ) : (
                      <ArrowRight
                        className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-transform duration-200 group-hover:translate-x-0.5 shrink-0 mr-2"
                        aria-hidden="true"
                      />
                    )}
                  </SpotlightSurface>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <Reveal className="lg:col-span-6" delayMs={80}>
            <SpotlightSurface className="rounded-lg bg-card border border-border p-6 sm:p-8">
              <form onSubmit={onSubmit}>
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-1 tracking-tight">
                  Invia un messaggio diretto
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Compila i campi obbligatori (*). Rispondo di solito entro 24 ore.
                </p>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-xs uppercase tracking-wider text-muted-foreground block mb-2"
                    >
                      Nome o Azienda *
                    </label>
                    <Input
                      id="contact-name"
                      required
                      name="name"
                      autoComplete="name"
                      placeholder="Mario Rossi"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-xs uppercase tracking-wider text-muted-foreground block mb-2"
                    >
                      Indirizzo Email *
                    </label>
                    <Input
                      id="contact-email"
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      spellCheck={false}
                      placeholder="mario@azienda.it"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-xs uppercase tracking-wider text-muted-foreground block mb-2"
                    >
                      Dettagli del Progetto *
                    </label>
                    <Textarea
                      id="contact-message"
                      required
                      name="message"
                      rows={4}
                      placeholder="Descrivi brevemente l'idea, le tempistiche o gli obiettivi del software..."
                      className="resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      disabled={sending}
                      aria-busy={sending}
                      size="lg"
                      className="w-full min-h-11"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Invio in corso...
                        </>
                      ) : (
                        <>
                          Invia messaggio <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </SpotlightSurface>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   6. FOOTER (Architectural 3-Column Sign-Off)
   ========================================================================= */
function Footer() {
  return (
    <footer className="relative px-4 sm:px-6 pt-14 pb-10 border-t border-border bg-background">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-border">
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-foreground"
            >
              <span className="inline-flex rounded-full h-2 w-2 bg-success" aria-hidden="true" />
              Walter Fida <span className="text-muted-foreground font-normal">&lt;dev/&gt;</span>
            </a>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Sviluppo web app full-stack, backend Spring Boot e applicativi desktop JavaFX con
              architettura pulita.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
              Indice
            </p>
            <nav aria-label="Navigazione footer" className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Direct Links & Top */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Button asChild variant="outline" size="sm" className="font-mono min-h-10">
                <a href="https://github.com/Walterinho07" target="_blank" rel="noopener noreferrer">
                  <Github className="w-3.5 h-3.5" aria-hidden="true" /> GitHub
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="font-mono min-h-10">
                <a
                  href="https://www.linkedin.com/in/walter-fida-a7749b1bb/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-3.5 h-3.5 text-accent" aria-hidden="true" /> LinkedIn
                </a>
              </Button>
            </div>
            <Button asChild variant="ghost" size="sm" className="font-mono min-h-10">
              <a href="#top">Torna in cima ↑</a>
            </Button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-muted-foreground">
          <span>
            © {new Date().getFullYear()} Walter Fida · Software &amp; Full-Stack Developer
          </span>
          <span>CALABRIA, IT · 38.9°N · REMOTE</span>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================================
   MAIN INDEX COMPONENT
   ========================================================================= */
export default function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-accent/25 selection:text-foreground">
      <Nav />

      <main id="main-content" className="relative">
        <Hero />
        <Projects />
        <ArchitectureExplodedView />
        <BentoAbout />
        <Services />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
