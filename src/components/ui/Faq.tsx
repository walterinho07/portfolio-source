import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal, SpotlightSurface } from "@/components/ui/MotionPrimitives";

interface FaqItem {
  tag: string;
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    tag: "Architettura & Stack",
    question: "Di quali tipologie di software ti occupi principalmente?",
    answer:
      "Sviluppo sia applicazioni web complete (frontend reattivo in Angular o React e backend solido in Spring Boot/Java con PostgreSQL) sia software desktop ad alte prestazioni in JavaFX (come strumenti OSINT, gestionali o tool di analisi dati). Realizzo inoltre sistemi di prenotazione dedicati e piattaforme su misura.",
  },
  {
    tag: "Operatività & Remoto",
    question: "Lavori solo con realtà in Calabria o anche da remoto?",
    answer:
      "Entrambe le cose: ho base in Calabria e supporto con entusiasmo le attività locali (B&B, ristoranti, professionisti e PMI) che desiderano digitalizzarsi senza intermediari costosi, ma collaboro stabilmente anche da remoto con clienti e team in tutta Italia.",
  },
  {
    tag: "Metodologia & Rilascio",
    question: "Come viene gestito lo sviluppo e la consegna del progetto?",
    answer:
      "Adotto un approccio trasparente e iterativo: partiamo da un'analisi dettagliata dei requisiti, definendo tempistiche chiare e deliverable intermedi. Durante lo sviluppo condivido avanzamenti regolari e demo funzionanti, fino al rilascio in produzione e al collaudo finale.",
  },
  {
    tag: "Assistenza Post-Lancio",
    question: "Fornisci assistenza e manutenzione dopo il rilascio?",
    answer:
      "Certamente. Non lascio mai il cliente da solo dopo la consegna. Offro pacchetti di supporto per aggiornamenti, monitoraggio, backup, correzione bug e l'aggiunta di nuove funzionalità nel tempo.",
  },
  {
    tag: "Preventivo & Consulenza",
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
    <section id="faq" className="relative bg-background border-b border-border scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky Column (4 cols) */}
        <div className="lg:col-span-4 lg:border-r border-border p-6 sm:p-10 lg:p-14 xl:p-16">
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
              05 // FAQ
            </p>
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold tracking-[-0.04em] leading-[0.92] text-foreground">
              Domande
              <br />
              frequenti.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground max-w-[38ch] leading-relaxed">
              Risposte trasparenti su architettura software, modalità di collaborazione e tempi di
              consegna.
            </p>
          </div>
        </div>

        {/* Right Full-Bleed Hairline Accordion Rows (8 cols) */}
        <div className="lg:col-span-8 divide-y divide-border border-t lg:border-t-0 border-border">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <Reveal key={item.question} delayMs={idx * 40}>
                <SpotlightSurface
                  className={`transition-colors ${isOpen ? "bg-card/60" : "hover:bg-card/40"}`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full min-h-11 flex items-center justify-between gap-6 p-6 sm:p-8 lg:px-12 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                  >
                    <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                      <span className="font-mono text-xs text-accent pt-1 shrink-0">
                        {`0${idx + 1}`}
                      </span>
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground block mb-1.5">
                          {item.tag}
                        </span>
                        <h3 className="font-semibold text-base sm:text-lg text-foreground tracking-tight leading-snug">
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <div
                      className={`shrink-0 w-9 h-9 flex items-center justify-center border transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 bg-surface-hover border-border-hover text-foreground"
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
                      <div className="px-6 pb-6 sm:px-8 sm:pb-8 lg:px-12 pl-14 sm:pl-18 lg:pl-22">
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[62ch]">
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
