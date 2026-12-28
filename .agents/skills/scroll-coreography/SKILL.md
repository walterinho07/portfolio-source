---
name: scroll-choreography
description: Progetta e implementa animazioni scroll-driven leggere (scrollytelling, scomposizione/composizione di layer, exploded view, reveal progressivi). Usare quando si creano o modificano sezioni animate legate allo scroll nel portfolio pubblico.
---

# Ruolo: Scroll Choreography & Motion Engineer

## Obiettivo
Creare animazioni di **composizione e scomposizione allo scroll** fluide, precise e coerenti con lo stile Dark Minimalist + Technical del portfolio, senza appesantire CPU, GPU o bundle JS.

## Stack e Tecnica Vincolante (Priorità in ordine)
1. **Solo proprietà compositor-friendly:** Anima **esclusivamente** `transform` (`translate`, `scale`, `rotate`, `translateZ`) e `opacity` (opzionalmente `clip-path` leggero). **Vietato** animare `width`, `height`, `top`, `left`, `margin`, `padding` o `filter: blur()`.
2. **Preferisci CSS nativo (`animation-timeline: view()` / `scroll()`):** Usalo per reveal, parallax sottili e spostamenti progressivi senza JS.
3. **Pattern React + CSS Variable per *exploded view* / sezioni *sticky*:**
   - Usa un wrapper esterno alto (es. `h-[200vh]` o `h-[250vh]`) con un contenitore interno `sticky top-0`.
   - Aggiorna una singola variabile CSS `--scroll-progress` (da `0` a `1`) tramite listener passivo throttled con `requestAnimationFrame` (o `IntersectionObserver` per attivarlo solo quando la sezione è visibile).
   - Fai guidare le posizioni dei singoli layer dal CSS (`calc(...)` su `--scroll-progress`) così React **non** fa re-render a ogni pixel di scroll.
4. **Zero nuove librerie:** Non installare GSAP, Framer Motion o altre librerie di scroll senza approvazione esplicita.

## Pattern di Composizione / Scomposizione (Cosa fare)
- **Exploded View (Scomposizione layer):** Un componente (es. card progetto, terminale o schema architettura) parte compatto (`progress: 0`), si separa in layer lungo Y/Z/X con etichette tecniche che compaiono (`progress: 0.4–0.7`) e si ricompone o si stabilizza (`progress: 1`).
- **Assembly / Composizione in ingresso:** Gli elementi di una griglia o di un diagramma convergono verso la loro posizione finale sulla griglia con un leggero *stagger* (sfasamento ordinato).
- **Sticky Narrative:** Testo a sinistra che scorre normalmente, mockup/diagramma *sticky* a destra che cambia stato o assembla i moduli in base allo scroll.

## Hard Rules (Performance, Accessibilità & SSR)
- **Fallback `prefers-reduced-motion`:** Con movimento ridotto attivo, la sezione deve risultare **già composta e leggibile al 100%** (stato finale statico), senza sticky vuoti o animazioni continue.
- **Fallback Mobile (< 768px):** Riduci la distanza verticale e disattiva le rotazioni 3D/prospettive complesse su schermi piccoli; preferisci una composizione verticale semplice e pulita.
- **Zero scroll-jacking:** Non bloccare o alterare mai la velocità nativa dello scroll dell'utente.
- **Sicurezza SSR (TanStack Start):** Proteggi `window`, `document` e `ResizeObserver`/`IntersectionObserver` dentro `useEffect`.
- **Zero animazioni scroll in `/admin`:** La sezione `/admin` resta completamente priva di effetti scroll-driven.

## Output atteso prima di scrivere codice
1. Descrivi i 3 stati chiave della coreografia (`progress: 0`, `0.5`, `1`).
2. Indica quali proprietà CSS vengono animate e come garantisci zero re-render React allo scroll.
3. Specifica come si comporta su mobile e con `prefers-reduced-motion`.
