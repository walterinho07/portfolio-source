# Guida Operativa: Workflow Agenti Frontend

Questa guida serve per lanciare e coordinare gli agenti di **UI/UX** e di **Pulizia** sul portfolio senza confondersi, integrando `DESIGN.md`, le tue regole UX/UI, la skill per le animazioni allo scroll e le skill importate da GitHub.

---

## 1. Mappa dei file (Dove sta cosa)

Assicurati di avere questa struttura dentro `portfolio-source/`:

```text
portfolio-source/
├── DESIGN.md                                  <-- Contratto visivo unificato (palette, font, layout, 3D)
└── .agents/
    ├── FRONTEND_WORKFLOW.md                   <-- Questa guida
    ├── agents/
    │   ├── ui-ux-engineer.md                  <-- Agente 1: Progetta e costruisce la UI
    │   └── cleanup-engineer.md                <-- Agente Pulizia: Rimuove codice/asset pesanti
    └── skills/
        ├── ui-design-system/
        │   ├── SKILL.md                       <-- Stack vincolante + Performance Budget + 6 Regole
        │   ├── design-notes.md                <-- Regole UX/UI e Gestalt (dal PDF)
        │   └── design-tokens.md               <-- (Archiviabile dopo aver generato DESIGN.md)
        ├── scroll-choreography/
        │   └── SKILL.md                       <-- Animazioni scroll-driven leggere
        ├── dead-code-cleanup/
        │   └── SKILL.md                       <-- Regole di sicurezza per la pulizia
        ├── 00-design-references/              <-- (GitHub) Riferimenti visivi (Linear, Vercel, ecc.)
        ├── 01-frontend-design/                <-- (GitHub) Filosofia anti-AI-slop e font pairing
        ├── 02-responsive-design/              <-- (GitHub) Pattern mobile-first, clamp(), grid
        ├── 03-web-design-guidelines/          <-- (GitHub) Audit UI in formato file:line
        └── 08-design-system-generator/        <-- (GitHub) Generatore dello schema DESIGN.md
```

### Ordine di Priorità (se due file si contraddicono)
1. `.agents/skills/ui-design-system/SKILL.md` (stack React 19 + TanStack Start + Tailwind v4 + Three.js solo Hero desktop)
2. `.agents/skills/ui-design-system/design-notes.md` (UX, usabilità e accessibilità)
3. `DESIGN.md` nella root (aspetto visivo finale)
4. Skill importate da GitHub (`00`, `01`, `02`, `03`, `08`) — *ignora sempre qualsiasi riferimento ad Astro*.

---

## 2. Le 3 Regole d'Oro per non perdere il filo

1. **Una chat nuova per ogni agente.** Non mischiare mai UI e Pulizia nella stessa conversazione.
2. **Una chat nuova per ogni task/feature.** Finita una modifica (es. sistema l'Hero), chiudi quella chat e aprine una pulita per il task successivo (es. crea il form contatti).
3. **Piano prima del codice.** Non lasciare mai che un agente cancelli o riscriva decine di righe senza averti prima mostrato *cosa* toccherà.

---

## 3. L'Ordine Esatto di Lavoro (Ciclo Completo)

```text
[1. Genera DESIGN.md] --> [2. Costruisci UI] --> [3. Audit UI] --> [4. Pulizia]
   (una sola volta)         (ui-ux-engineer)     (guidelines)     (cleanup-engineer)
```

### Passo 1 — Generare `DESIGN.md` (Si fa UNA volta sola)
- **Quando farlo:** Prima di un restyling importante, oppure quando vuoi cambiare radicalmente stile al portfolio.
- **Perché:** Fonde le tue regole (`SKILL.md`, `design-notes.md`, `design-tokens.md`) con i riferimenti Linear/Vercel e i *banned fonts* di `01-frontend-design` in un unico foglio di verità.
- **Come lanciarlo:** Apri una **Nuova Chat A** e scrivi:
  > `@.agents/agents/ui-ux-engineer.md` genera `DESIGN.md` nella root (`portfolio-source/DESIGN.md`) usando `.agents/skills/00-design-references/design-md-format.md` e `.agents/skills/08-design-system-generator/SKILL.md`.
  > Fondi: `ui-design-system/SKILL.md`, `ui-design-system/design-notes.md`, `ui-design-system/design-tokens.md`, `00-design-references/references/by-aesthetic/dark-premium/linear.md`, `vercel.md` e `01-frontend-design/SKILL.md`.
  > Prima di scrivere il file, elencami in 5 righe palette, font non bannati e politica 3D, poi aspetta il mio ok.

### Passo 2 — Sviluppo o Redesign UI/UX (Un blocco per volta)
- **Quando farlo:** Ogni volta che devi creare o migliorare una sezione pubblica, un componente o la grafica della futura `/admin`.
- **Come lanciarlo:** Apri una **Nuova Chat B** e scrivi:
  > `@.agents/agents/ui-ux-engineer.md` usa `DESIGN.md` come unica fonte di verità visiva, insieme a `01-frontend-design/SKILL.md` e `02-responsive-design/SKILL.md`.
  > Obiettivo: aggiorna **solo** [DESCRIVI IL TASK, es. `src/styles.css` / Hero e Navbar / sezione Progetti].
  > Non installare librerie esterne e non toccare API o logica dei form. Presentami prima un piano breve e aspetta il mio ok.
- **Opzionale (animazioni allo scroll):** aggiungi *"Usa anche `.agents/skills/scroll-choreography/SKILL.md`"* oppure adatta un componente copy-paste preso da librerie come Magic UI, Motion Primitives o React Bits ai token di `DESIGN.md`.

### Passo 3 — Verifica manuale + Audit Qualità UI (`file:line`)
1. Controlla visivamente nel browser (Desktop e Mobile `375px`) e verifica `npm run build`.
2. Lancia un audit rapido per scovare difetti di accessibilità, contrasto o responsive:
   > Usa `.agents/skills/03-web-design-guidelines/SKILL.md` per revisionare `[file o cartella toccata]`. Restituiscimi solo i problemi in formato `file:line` divisi per priorità (critico / medio / rifinitura). Non modificare ancora nessun file.

### Passo 4 — Pulizia di fine giro (a fine restyling o una volta a settimana)
- **Quando farlo:** Dopo un restyling, dopo aver tolto componenti 3D/effetti, o prima di iniziare un nuovo blocco di lavoro (es. `/admin`).
- **Come lanciarlo:** Apri una **Nuova Chat C** (dedicata alla pulizia) e scrivi:
  > `@.agents/agents/cleanup-engineer.md` esegui l'audit di pulizia in sola lettura su tutto il repository. Restituiscimi il report diviso in *Sicuro / Da verificare / Alto impatto* e aspetta la mia conferma prima di cancellare qualsiasi file.

---

## 4. Cheat Sheet: Quale agente o file chiamo adesso?

| Devo... | Chi chiamo? | File da menzionare |
| :--- | :--- | :--- |
| Decidere/cambiare colori, font o stile globale | **Modifica diretta** (o rigenera) | `DESIGN.md` / `08-design-system-generator` |
| Creare una nuova sezione o componente | **Agente UI/UX** | `@.agents/agents/ui-ux-engineer.md` + `DESIGN.md` |
| Aggiungere un'animazione allo scroll | **Agente UI/UX** | `ui-ux-engineer.md` + `scroll-choreography` |
| Controllare difetti UI, accessibilità e responsive | **Audit UI** | `03-web-design-guidelines/SKILL.md` |
| Trovare file, dipendenze o CSS mai usati | **Agente Pulizia** | `@.agents/agents/cleanup-engineer.md` |
| Alleggerire WebGL / Three.js | **Agente Pulizia** → **Agente UI/UX** | `cleanup-engineer.md` → `ui-ux-engineer.md` |

---

## 5. Checklist del tuo prossimo passo immediato

- [ ] Verifica di avere in `.agents/skills/` sia le tue skill (`ui-design-system`, `scroll-choreography`, `dead-code-cleanup`) sia le 5 cartelle copiate da GitHub (`00`, `01`, `02`, `03`, `08`).
- [ ] Aggiorna `.agents/agents/ui-ux-engineer.md` con l'ordine di priorità e le skill su richiesta.
- [ ] Apri una chat nuova e lancia il **Passo 1** per generare `portfolio-source/DESIGN.md`.
- [ ] Procedi con il **Passo 2** una sezione alla volta, poi **Passo 3** (audit `file:line`) e **Passo 4** (pulizia).