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

      <div className="w-full px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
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
   2. HERO SECTION (Apple Dynamic Island Inspired — Centered Floating Monolith)
   ========================================================================= */
function HeroCoreFallback() {
  return (
    <div
      role="status"
      aria-label="Caricamento 3D Core"
      className="w-full h-full min-h-[290px] flex flex-col justify-between bg-background"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-border text-[10px] uppercase tracking-[0.18em] font-mono text-muted-foreground">
        <span className="text-foreground">3D Core</span>
        <span>Caricamento</span>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-5 h-5 text-accent animate-spin" />
      </div>
    </div>
  );
}

function HeroStaticFallback() {
  return (
    <div className="w-full h-full flex flex-col justify-between bg-background font-mono text-xs">
      <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-b border-border text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="flex items-center gap-2 text-foreground">
          <Terminal className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          stack.config
        </span>
        <span className="inline-flex items-center gap-1.5 text-success">
          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          Ready
        </span>
      </div>
      <div className="divide-y divide-border flex-1 flex flex-col justify-center">
        <div className="px-5 py-3.5 flex items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Backend
          </span>
          <span className="text-foreground text-right">Java 21 · Spring Boot 3</span>
        </div>
        <div className="px-5 py-3.5 flex items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Frontend
          </span>
          <span className="text-foreground text-right">Angular · React · TS</span>
        </div>
        <div className="px-5 py-3.5 flex items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Desktop
          </span>
          <span className="text-foreground text-right">JavaFX Native · OSINT</span>
        </div>
        <div className="px-5 py-3.5 flex items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Database
          </span>
          <span className="text-foreground text-right">PostgreSQL · SQL</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const [enable3D, setEnable3D] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  const copyQuickEmail = () => {
    navigator.clipboard?.writeText("info@walterfidadev.it");
    setCopiedEmail(true);
    toast.success("Email copiata negli appunti!");
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-16 lg:py-20 bg-hero-blueprint border-b border-border scroll-mt-16 overflow-hidden"
    >
      {/* Subtle Horizontal Blueprint Beam Across the Surrounding Dark Canvas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 inset-x-0 h-px bg-border/35">
          <div className="h-full w-48 bg-gradient-to-r from-transparent via-accent/55 to-transparent animate-beam-x" />
        </div>
      </div>

      {/* 1. Interactive Morphing Dynamic Island Status Capsule */}
      <div className="relative z-10 w-full flex justify-center mb-6 sm:mb-8">
        <div
          className={`dynamic-island-capsule border border-border-hover ${
            islandExpanded
              ? "w-full max-w-xl rounded-[24px] p-4 sm:p-5"
              : "w-fit max-w-full rounded-full px-3.5 py-2"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setIslandExpanded((prev) => !prev)}
              aria-expanded={islandExpanded}
              className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
            >
              <span
                className="inline-flex rounded-full h-2 w-2 bg-success shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
                Walter Fida
              </span>
              <span className="text-border-hover" aria-hidden="true">
                |
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                Disponibile · Calabria, IT
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIslandExpanded((prev) => !prev)}
              aria-label={islandExpanded ? "Comprimi Dynamic Island" : "Espandi Dynamic Island"}
              className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-card border border-border hover:border-border-hover text-muted-foreground hover:text-foreground transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  islandExpanded ? "rotate-90 text-accent" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Smooth Expanded Island Drawer */}
          <div data-open={islandExpanded} className="faq-grid-panel">
            <div className="faq-grid-inner">
              <div className="pt-4 mt-3.5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-accent">
                    FULL-STACK &amp; JAVAFX NATIVE
                  </p>
                  <p className="text-muted-foreground">Java 21 · Spring Boot · Angular · React</p>
                </div>

                <button
                  type="button"
                  onClick={copyQuickEmail}
                  className="inline-flex items-center justify-center gap-2 min-h-9 px-3.5 py-1.5 rounded-full bg-card border border-border hover:border-border-hover text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" />
                      <span>Copiata</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                      <span>info@walterfidadev.it</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Centered Floating Hero Island (~55-65% desktop width, Apple sculptural framing) */}
      <SpotlightSurface className="relative z-10 w-full max-w-4xl mx-auto rounded-[28px] sm:rounded-[32px] bg-card border border-border-hover dynamic-island-monolith overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column (7 cols): Compressed Editorial Copy & Apple Pill CTAs */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
                SOFTWARE &amp; FULL-STACK DEVELOPER
              </p>

              <h1 className="text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold tracking-[-0.04em] leading-[0.98] text-foreground">
                Codice essenziale.
                <br />
                <span className="text-muted-foreground">Software che funziona.</span>
              </h1>

              <p className="mt-5 text-sm sm:text-base text-muted-foreground max-w-[44ch] leading-relaxed">
                Sviluppo web app ad alte prestazioni, backend robusti in{" "}
                <span className="text-foreground font-medium">Java &amp; Spring Boot</span> e
                applicativi desktop nativi in{" "}
                <span className="text-foreground font-medium">JavaFX</span>.
              </p>
            </div>

            {/* Apple-Style Pill CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="group min-h-11 rounded-full px-6 w-full sm:w-auto"
              >
                <a href="#projects">
                  <span>Esplora i progetti</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-11 rounded-full px-6 w-full sm:w-auto bg-background"
              >
                <a href="#contact">Parliamo del tuo progetto</a>
              </Button>
            </div>
          </div>

          {/* Right Column (5 cols): Seamless Embedded 3D Core / Static Fallback */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-border bg-background flex flex-col">
            {enable3D ? (
              <Suspense fallback={<HeroCoreFallback />}>
                <Interactive3DHeroCore embedded />
              </Suspense>
            ) : (
              <HeroStaticFallback />
            )}
          </div>
        </div>

        {/* Integrated Island Base Bar */}
        <div className="border-t border-border bg-background/70 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-border font-mono">
          <div className="px-5 py-3.5">
            <p className="text-sm font-semibold text-foreground">04</p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Progetti reali
            </p>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-sm font-semibold text-foreground">Java 21 + TS</p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Full-Stack &amp; Native
            </p>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-sm font-semibold text-foreground">Clean Arch</p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Codice modulare
            </p>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-sm font-semibold text-foreground">Remote IT</p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Calabria &amp; Remoto
            </p>
          </div>
        </div>
      </SpotlightSurface>
    </section>
  );
}

/* =========================================================================
   3. PROJECTS SECTION (01 / PROGETTI — Full-Bleed Editorial Monograph + Blueprint Rows)
   ========================================================================= */
function ProjectStatusBadge({ done, status }: { done: boolean; status: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-mono px-2.5 py-1 border shrink-0 ${
        done
          ? "border-success/35 bg-success/10 text-success"
          : "border-info/35 bg-info/10 text-info"
      }`}
    >
      {done ? (
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
      ) : (
        <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
      )}
      {status}
    </span>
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

  const webProjects = projects.filter((p) => p.type === "Web Application");
  const desktopProjects = projects.filter((p) => p.type === "Desktop Application");
  const visibleProjects =
    filter === "all" ? projects : filter === "web" ? webProjects : desktopProjects;

  const [leadProject, ...ledgerProjects] = visibleProjects;

  const filterOptions: { id: ProjectFilter; label: string; count: number }[] = [
    { id: "all", label: "Tutti", count: projects.length },
    { id: "web", label: "Web App", count: webProjects.length },
    { id: "desktop", label: "Desktop", count: desktopProjects.length },
  ];

  const getIndexLabel = (project: Project) => {
    const idx = projects.findIndex((item) => item.name === project.name);
    return `0${idx + 1}`;
  };

  return (
    <section id="projects" className="relative bg-background scroll-mt-16">
      {/* Full-Bleed Asymmetric Masthead */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-border">
        <div className="lg:col-span-8 lg:border-r border-border p-6 sm:p-10 lg:p-14 xl:p-16">
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
            01 // PROGETTI
          </p>
          <h2 className="text-[clamp(2.5rem,5.5vw,5rem)] font-semibold tracking-[-0.04em] leading-[0.92] text-foreground">
            Cosa ho
            <br />
            costruito.
          </h2>
        </div>

        <div className="lg:col-span-4 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 bg-card/30 border-t lg:border-t-0 border-border">
          <p className="text-sm text-muted-foreground max-w-[42ch] leading-relaxed">
            Una selezione di progetti reali sviluppati con attenzione a architettura, prestazioni e
            usabilità.
          </p>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2.5">
              TIPOLOGIA
            </p>
            <div
              role="tablist"
              aria-label="Filtra progetti per tipologia"
              className="grid grid-cols-3 border border-border divide-x divide-border bg-background font-mono text-[11px] uppercase tracking-[0.14em]"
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
                    className={`min-h-11 px-2 py-2 transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "bg-surface-hover text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-card"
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
        </div>
      </div>

      {/* PART A: Monumental Full-Bleed Lead Monograph (8 / 4 Split) */}
      {leadProject && (
        <Reveal>
          <SpotlightSurface
            as="article"
            className="grid grid-cols-1 lg:grid-cols-12 border-b border-border group"
          >
            {/* Left 8 Cols: Clean Edge-to-Edge Preview (Zero overlapping text) */}
            <div className="lg:col-span-8 lg:border-r border-border bg-background relative overflow-hidden">
              {leadProject.images && leadProject.images.length > 0 && (
                <button
                  type="button"
                  onClick={() => openProject(leadProject)}
                  aria-label={`Apri galleria di ${leadProject.name}`}
                  className="w-full h-full min-h-[280px] sm:min-h-[400px] lg:min-h-[540px] text-left cursor-pointer relative group/img block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src={leadProject.images[0]}
                    alt={`Anteprima ${leadProject.name}`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              )}
            </div>

            {/* Right 4 Cols: Editorial Dossier */}
            <div className="lg:col-span-4 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 bg-card/40 border-t lg:border-t-0 border-border">
              <div>
                <div className="flex items-start justify-between gap-4 mb-8">
                  <span className="font-mono text-5xl sm:text-6xl font-semibold tracking-tighter leading-none text-index-ghost group-hover:text-accent transition-colors">
                    {getIndexLabel(leadProject)}
                  </span>
                  <ProjectStatusBadge done={leadProject.done} status={leadProject.status} />
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  {leadProject.type}
                </p>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.0] text-foreground mb-4">
                  {leadProject.name}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed max-w-[46ch] mb-6">
                  {leadProject.longDescription || leadProject.description}
                </p>

                <div className="pt-5 border-t border-border">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
                    ARCHITETTURA &amp; STACK
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {leadProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 bg-background border border-border text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-border flex flex-col gap-2.5">
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => openProject(leadProject)}
                  className="group/btn min-h-11 w-full justify-between"
                >
                  <span>Dettagli progetto</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>

                {leadProject.github && (
                  <Button asChild variant="outline" size="lg" className="font-mono min-h-11 w-full">
                    <a href={leadProject.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" aria-hidden="true" /> Codice GitHub
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </SpotlightSurface>
        </Reveal>
      )}

      {/* PART B: Full-Width Architectural Ledger Rows (Zero Card Grid) */}
      {ledgerProjects.length > 0 && (
        <div className="divide-y divide-border border-b border-border">
          {ledgerProjects.map((project, idx) => (
            <Reveal key={project.name} delayMs={idx * 60}>
              <SpotlightSurface
                as="article"
                className="group grid grid-cols-1 lg:grid-cols-12 transition-colors hover:bg-card/50"
              >
                {/* Col 1 (2 cols): Oversized Monospace Index */}
                <div className="lg:col-span-2 lg:border-r border-border p-6 sm:p-8 flex lg:flex-col justify-between items-baseline lg:items-start gap-4">
                  <span className="font-mono text-4xl sm:text-5xl font-semibold tracking-tighter leading-none text-index-ghost group-hover:text-accent transition-colors">
                    {getIndexLabel(project)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {project.type}
                  </span>
                </div>

                {/* Col 2 (5 cols): Editorial Copy, Stack & Actions */}
                <div className="lg:col-span-5 lg:border-r border-border p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 border-border">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.05] text-foreground">
                        {project.name}
                      </h3>
                      <ProjectStatusBadge done={project.done} status={project.status} />
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed max-w-[52ch] mb-5">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2.5 py-1 bg-background border border-border text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openProject(project)}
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
                </div>

                {/* Col 3 (5 cols): Clean Edge-to-Edge Visual Strip (Zero overlays) */}
                <div className="lg:col-span-5 bg-background relative overflow-hidden border-t lg:border-t-0 border-border">
                  {project.images && project.images.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`Apri galleria di ${project.name}`}
                      className="w-full h-full aspect-[16/10] lg:aspect-auto lg:min-h-[280px] text-left cursor-pointer relative group/img block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <img
                        src={project.images[0]}
                        alt={`Anteprima ${project.name}`}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.04]"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  )}
                </div>
              </SpotlightSurface>
            </Reveal>
          ))}
        </div>
      )}

      {/* Project Gallery Modal (Logic & Radix Dialog preserved intact) */}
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
    </section>
  );
}

/* =========================================================================
   4. SERVICES & CAPABILITIES (04 / SERVIZI — Full-Bleed Blueprint Split)
   ========================================================================= */
function Services() {
  return (
    <section id="services" className="relative bg-background border-b border-border scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky Column (4 cols) */}
        <div className="lg:col-span-4 lg:border-r border-border p-6 sm:p-10 lg:p-14 xl:p-16">
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
              04 // SERVIZI
            </p>
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold tracking-[-0.04em] leading-[0.92] text-foreground">
              Soluzioni
              <br />
              che durano.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground max-w-[38ch] leading-relaxed">
              Dalla digitalizzazione di attività locali fino ad architetture scalabili: software
              stabile, veloce e senza dipendenze fragili.
            </p>
            <div className="mt-8">
              <Button asChild variant="outline" size="lg" className="group min-h-11">
                <a href="#contact">
                  Richiedi una valutazione{" "}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Right Full-Bleed Hairline Rows (8 cols) */}
        <div className="lg:col-span-8 divide-y divide-border border-t lg:border-t-0 border-border">
          {services.map((s, idx) => (
            <Reveal key={s.title} delayMs={idx * 40}>
              <SpotlightSurface
                as="article"
                className="group relative p-6 sm:p-8 lg:px-12 lg:py-9 transition-colors hover:bg-card/50 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-8"
              >
                {/* Hover Cyan Accent Rail */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute left-0 top-0 bottom-0 w-0.5 bg-accent origin-top scale-y-0 transition-transform duration-200 group-hover:scale-y-100"
                />

                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono text-2xl font-semibold tracking-tighter text-index-ghost group-hover:text-accent transition-colors w-8">
                    {`0${idx + 1}`}
                  </span>
                  <div className="w-10 h-10 bg-card border border-border group-hover:border-accent/50 group-hover:text-accent text-foreground flex items-center justify-center transition-colors">
                    <s.icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-lg sm:text-xl text-foreground tracking-[-0.02em] mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[58ch] mb-4">
                    {s.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <span
                        key={h}
                        className="font-mono text-[11px] px-2.5 py-1 bg-background border border-border text-muted-foreground group-hover:border-border-hover transition-colors"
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
    </section>
  );
}

/* =========================================================================
   5. CONTACT SECTION (06 / CONTATTI — Full-Bleed Architectural Split)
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
    <section id="contact" className="relative bg-background border-b border-border scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column (6 cols): Monumental Heading + Full-Bleed Direct Channel Ledger */}
        <div className="lg:col-span-6 lg:border-r border-border flex flex-col justify-between">
          <div className="p-6 sm:p-10 lg:p-14 xl:p-16">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
              06 // CONTATTI
            </p>
            <h2 className="text-[clamp(2.75rem,5.5vw,5rem)] font-semibold tracking-[-0.04em] leading-[0.92] text-foreground">
              Hai un progetto?
              <br />
              Parliamone.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[46ch]">
              Che si tratti di un gestionale desktop, di un sistema di prenotazione o di una nuova
              web app, scrivimi per una prima valutazione senza impegno.
            </p>
          </div>

          <div className="border-t border-border divide-y divide-border">
            {channels.map((c) => (
              <SpotlightSurface
                key={c.label}
                className="group flex items-center justify-between gap-4 px-6 sm:px-10 lg:px-14 py-4 transition-colors hover:bg-card/60"
              >
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="w-10 h-10 bg-card border border-border group-hover:border-border-hover text-foreground flex items-center justify-center shrink-0">
                    <c.icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.18em] font-mono text-muted-foreground">
                      {c.label}
                    </p>
                    <p className="font-medium text-sm sm:text-base truncate text-foreground">
                      {c.value}
                    </p>
                  </div>
                </a>

                {c.copyValue ? (
                  <button
                    type="button"
                    onClick={() => copyToClipboard(c.copyValue!, c.label)}
                    title={`Copia ${c.label}`}
                    aria-label={`Copia ${c.label}`}
                    className="inline-flex items-center justify-center h-11 w-11 border border-transparent hover:border-border hover:bg-background text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0"
                  >
                    {copiedChannel === c.label ? (
                      <Check className="w-4 h-4 text-success" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                ) : (
                  <ArrowRight
                    className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-transform duration-200 group-hover:translate-x-1 shrink-0 mr-2"
                    aria-hidden="true"
                  />
                )}
              </SpotlightSurface>
            ))}
          </div>
        </div>

        {/* Right Column (6 cols): Direct Embedded Form */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-14 xl:p-16 bg-card/30 border-t lg:border-t-0 border-border flex flex-col justify-center">
          <form onSubmit={onSubmit} className="max-w-xl w-full">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
              MESSAGGIO DIRETTO
            </p>
            <h3 className="text-2xl font-semibold text-foreground tracking-[-0.02em] mb-2">
              Raccontami la tua idea.
            </h3>
            <p className="text-sm text-muted-foreground mb-8">
              Compila i campi obbligatori (*). Rispondo di solito entro 24 ore.
            </p>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground block mb-2"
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
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground block mb-2"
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
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground block mb-2"
                >
                  Dettagli del Progetto *
                </label>
                <Textarea
                  id="contact-message"
                  required
                  name="message"
                  rows={5}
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
                  className="group w-full min-h-11 justify-between"
                >
                  {sending ? (
                    <>
                      <span>Invio in corso...</span>
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      <span>Invia messaggio</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   6. FOOTER (Full-Bleed Architectural Sign-Off)
   ========================================================================= */
function Footer() {
  return (
    <footer className="relative bg-background">
      <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-border border-b border-border">
        {/* Identity */}
        <div className="md:col-span-5 p-6 sm:p-10 lg:p-12 space-y-3">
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
        <div className="md:col-span-4 p-6 sm:p-10 lg:p-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">
            INDICE
          </p>
          <nav aria-label="Navigazione footer" className="grid grid-cols-2 gap-y-2.5 gap-x-4">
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
        <div className="md:col-span-3 p-6 sm:p-10 lg:p-12 flex flex-col items-start md:items-end justify-between gap-4">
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
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" /> LinkedIn
              </a>
            </Button>
          </div>
          <Button asChild variant="ghost" size="sm" className="font-mono min-h-10">
            <a href="#top">Torna in cima ↑</a>
          </Button>
        </div>
      </div>

      <div className="px-6 sm:px-10 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-muted-foreground">
        <span>© {new Date().getFullYear()} Walter Fida · Software &amp; Full-Stack Developer</span>
        <span>CALABRIA, IT · 38.9°N · REMOTE</span>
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
