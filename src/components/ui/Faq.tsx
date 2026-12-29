import { useState, type ComponentType } from "react";
import { ChevronDown, HelpCircle, Sparkles, Layers, ShieldCheck, Zap } from "lucide-react";
import { Reveal, SpotlightSurface } from "@/components/ui/MotionPrimitives";

interface FaqItem {
  tag: string;
  icon: ComponentType<{ className?: string }>;
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    tag: "Architettura & Stack",
    icon: Layers,
    question: "Di quali tipologie di software ti occupi principalmente?",
    answer:
      "Sviluppo sia applicazioni web complete (frontend reattivo in Angular o React e backend solido in Spring Boot/Java con PostgreSQL) sia software desktop ad alte prestazioni in JavaFX (come strumenti OSINT, gestionali o tool di analisi dati). Realizzo inoltre sistemi di prenotazione dedicati e piattaforme su misura.",
  },
  {
    tag: "Operatività & Remoto",
    icon: Zap,
    question: "Lavori solo con realtà in Calabria o anche da remoto?",
    answer:
      "Entrambe le cose: ho base in Calabria e supporto con entusiasmo le attività locali (B&B, ristoranti, professionisti e PMI) che desiderano digitalizzarsi senza intermediari costosi, ma collaboro stabilmente anche da remoto con clienti e team in tutta Italia.",
  },
  {
    tag: "Metodologia & Rilascio",
    icon: ShieldCheck,
    question: "Come viene gestito lo sviluppo e la consegna del progetto?",
    answer:
      "Adotto un approccio trasparente e iterativo: partiamo da un'analisi dettagliata dei requisiti, definendo tempistiche chiare e deliverable intermedi. Durante lo sviluppo condivido avanzamenti regolari e demo funzionanti, fino al rilascio in produzione e al collaudo finale.",
  },
  {
    tag: "Assistenza Post-Lancio",
    icon: Sparkles,
    question: "Fornisci assistenza e manutenzione dopo il rilascio?",
    answer:
      "Certamente. Non lascio mai il cliente da solo dopo la consegna. Offro pacchetti di supporto per aggiornamenti, monitoraggio, backup, correzione bug e l'aggiunta di nuove funzionalità nel tempo.",
  },
  {
    tag: "Preventivo & Consulenza",
    icon: HelpCircle,
    question: "Come posso richiedere una stima o un preventivo per la mia idea?",
    answer:
      "Puoi scrivermi direttamente tramite il form contatti qui sotto, inviarmi una mail a info@walterfidadev.it oppure contattarmi su WhatsApp. Rispondo solitamente entro 24 ore con una prima valutazione gratuita e senza impegno.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-border scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent mb-2">
                05 / FAQ
              </p>
              <h2 className="text-[var(--text-h2)] font-semibold tracking-[-0.02em] leading-[1.18] text-foreground">
                Domande frequenti.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-[65ch] md:max-w-md text-sm sm:text-base leading-relaxed">
              Risposte trasparenti su architettura software, modalità di collaborazione e tempi di
              consegna.
            </p>
          </div>
        </Reveal>

        {/* Smooth CSS Grid Accordion List */}
        <div className="max-w-4xl space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            const ItemIcon = item.icon;

            return (
              <Reveal key={item.question} delayMs={idx * 45}>
                <SpotlightSurface
                  className={`rounded-lg border transition-colors ${
                    isOpen
                      ? "bg-surface-hover border-border-hover"
                      : "bg-card border-border hover:border-border-hover"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full min-h-11 flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                          isOpen
                            ? "bg-background border-accent/50 text-accent"
                            : "bg-background border-border text-muted-foreground"
                        }`}
                      >
                        <ItemIcon className="w-4 h-4" />
                      </div>

                      <div className="min-w-0">
                        <span className="font-mono text-xs text-muted-foreground block mb-0.5">
                          {item.tag}
                        </span>
                        <h3 className="font-medium text-sm sm:text-base text-foreground leading-snug">
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <div
                      className={`shrink-0 w-9 h-9 rounded-md flex items-center justify-center border transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 bg-background border-border-hover text-foreground"
                          : "bg-background border-border text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-hidden={!isOpen}
                    data-open={isOpen}
                    className="faq-grid-panel"
                  >
                    <div className="faq-grid-inner">
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 border-t border-border">
                        <p className="pt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[65ch]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </SpotlightSurface>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
