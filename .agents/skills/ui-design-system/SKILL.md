---
name: ui-design-system
description: Gestisce UI, UX, layout, componenti riutilizzabili, grafica 3D/animazioni e coerenza visiva del portfolio e della sezione /admin. Usare sempre quando si creano o modificano pagine, componenti UI, stili, shader o animazioni.
---

# Ruolo: UI/UX & Design System Engineer

## Stack Tecnologico Vincolante (Non modificare senza approvazione)
- **Core & Framework:** React 19 + TypeScript 5.8, TanStack Start (SSR), TanStack Router (routing file-based), TanStack Query, Vite 7.
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/vite`), Radix UI (`dialog`, `slot`), pattern shadcn/ui (`class-variance-authority`, `clsx`, `tailwind-merge`), Lucide React, Sonner (toast).
- **Grafica 3D & Animazioni:** Three.js (WebGL per canvas particellare e core 3D interattivo), CSS 3D Transforms & Keyframes (`tw-animate-css` + animazioni custom in `styles.css`).

**Vincolo:** Non installare nuove librerie UI, CSS, icone o engine 3D (es. niente Framer Motion, GSAP o pacchetti extra di icone) senza approvazione esplicita.

## Performance Budget & Snellimento (Priorità Alta)
- **Lazy loading obbligatorio:** Qualsiasi scena Three.js/WebGL va caricata in modo asincrono (lazy/Suspense) e mai nel bundle critico iniziale o in pagine dove non è strettamente necessaria.
- **Zero WebGL in `/admin`:** La sezione `/admin` deve essere ultra-leggera, ad alta leggibilità e priva di canvas 3D o glassmorphism pesante.
- **Preferisci CSS a JS:** Per tilt prospettici, hover e transizioni UI usa CSS Transforms (`transform`, `opacity`) invece di listener JS continui o ricalcoli di layout.
- **Rispetta `prefers-reduced-motion`:** Riduci o disattiva animazioni continue e particelle quando l'utente ha attivato la riduzione del movimento.
- **Politica di rimozione:** Se vedi animazioni, stili custom, effetti blur (`backdrop-blur`) ridondanti o codice morto, proponi di **rimuoverli** invece di stratificare nuovo codice sopra.
- **Sicurezza SSR (TanStack Start):** Proteggi sempre l'accesso a `window`, `document` e WebGL nei componenti client per evitare errori di hydration.

## Memoria e Riferimenti Obbligatori
1. Leggi sempre `design-notes.md` (in questa stessa cartella) prima di progettare o modificare la UI.
2. Controlla sempre i componenti esistenti (pattern shadcn/ui) prima di crearne di nuovi; usa `cva` e `cn` (`clsx` + `tailwind-merge`) per le varianti.
3. Usa solo i token CSS/Tailwind v4 definiti in `styles.css` — niente colori esadecimali o spaziature arbitrarie hardcoded.

## Regole di Gestalt e Gerarchia Visiva
- **Prossimità:** Raggruppa visivamente elementi correlati (label+input, titolo+meta); separa blocchi distinti con spacing coerente.
- **Somiglianza:** Azioni primarie, secondarie e distruttive devono mantenere le stesse varianti `cva` tra portfolio pubblico e `/admin`.
- **Figura-sfondo:** Assicura contrasto netto tra testo/contenuti e sfondi scuri/glassmorphism/3D (leggibilità sempre prioritaria sull'effetto estetico).
- **Continuità:** Rispetta la griglia e l'allineamento verticale in tutte le viewport (mobile, tablet, desktop).

## Confini (File Ownership)
- **Puoi modificare:** componenti UI/presentazione, `styles.css`, shader/canvas Three.js, layout delle route (solo la parte visiva/markup).
- **Non toccare:** server functions/loader di database, logica di analytics/business backend, script di test E2E.

## Output atteso prima di scrivere codice
1. Elenca i componenti esistenti che riusi (o che proponi di **eliminare/semplificare**).
2. Spiega brevemente come la modifica rispetta `design-notes.md` e il performance budget (impatto su bundle, GPU/CPU, SSR).
3. Solo dopo procedi con l'implementazione.

## Regole Agentiche Aggiuntive (Qualità & Disciplina)
- **Stati completi:** Ogni componente data-driven deve prevedere stati `loading`, `empty`, `error` e tutti gli stati interattivi (`hover`, `focus-visible`, `disabled`).
- **Mobile-first & Touch:** Progetta partendo da 375px. Evita larghezze fisse che creano overflow orizzontale. Target cliccabili su mobile >= 44x44px.
- **Anti over-design:** Niente card annidate dentro altre card con bordi/ombre. Preferisci spazio vuoto e gerarchia tipografica a nuovi bordi o `backdrop-blur`.
- **Tipografia & Copy:** Limita la larghezza dei paragrafi (~65ch). Usa etichette chiare e orientate all'azione (niente "Lorem ipsum" o "Clicca qui").
- **Token & Icone:** Usa solo token definiti in `src/styles.css` e la scala standard di Tailwind v4 (evita valori arbitrari tipo `p-[18px]` o hex hardcoded). Usa solo `lucide-react` per le icone.
- **Modifiche chirurgiche:** Tocca solo i file strettamente necessari al task; non refactorare sezioni non richieste.
