# Design Tokens & Identità Visiva (Mix: Dark Minimalist + Technical + Hero 3D)

## 1. Palette (Usa solo questi token in `src/styles.css`)
- **Background principale:** `#09090B` (nero profondo, non nero puro `#000000`)
- **Surface (card, pannelli, modali):** `#111114`
- **Surface hover / attiva:** `#18181D`
- **Border (linee strutturali):** `rgba(255, 255, 255, 0.08)` (`1px solid` netto)
- **Border hover / focus:** `rgba(255, 255, 255, 0.18)`
- **Testo primario:** `#F4F4F5`
- **Testo secondario / muted:** `#A1A1AA`
- **Accento primario (usato con parsimonia):** `#38BDF8` (cyan tecnico) oppure `#E4E4E7` (bianco ghiaccio per CTA primarie minimal)
- **Stati semantici (sempre accompagnati da icona + testo, mai solo colore):**
  - Successo: `#22C55E`
  - Attenzione / Scadenza: `#F59E0B`
  - Errore / Distruttivo: `#EF4444`

## 2. Tipografia
- **Sans (titoli, body, UI):** `Inter` o `Geist` (pesi 400, 500, 600).
- **Mono (indici `01 /`, tag tecnici, date, numeri in `/admin`):** `JetBrains Mono` o `Geist Mono`.
- **Regola:** I titoli sono puliti e compatti (`tracking-tight`); il corpo resta sotto i `65ch` di larghezza.

## 3. Geometria & Profondità
- **Raggio bordi:** contenuto e tecnico — `rounded-md` (`6px`) per pulsanti/input, `rounded-lg` (`8px`) per card e modali.
- **Ombre:** nessuna ombra diffusa o neon colorato; la separazione avviene tramite **differenza di superficie** e **bordo `1px`**.
- **Glassmorphism:** vietato sulle card e su `/admin`. Ammesso *al massimo* sulla navbar sticky se serve (`bg-[#09090B]/80 backdrop-blur-md`).
- **Texture di sfondo (Technical):** opzionale griglia sottilissima o dot-pattern in **CSS puro** (`background-image`) a bassissima opacità (`3-5%`), zero JS/GPU.

## 4. Politica 3D & Animazioni (Snellimento)
- **Portfolio pubblico (Desktop):** permesso **un solo** elemento WebGL (`Interactive3DHeroCore`) in Hero, caricato in lazy/Suspense.
- **Portfolio pubblico (Mobile):** disattiva il canvas 3D o sostituiscilo con un fallback statico/CSS leggero per proteggere batteria e FPS.
- **Sezione `/admin`:** **zero WebGL**, zero griglie decorative eccessive, zero animazioni di ingresso lente; priorità assoluta a leggibilità e velocità.
- **Da rimuovere/evitare:** `backdrop-blur` multipli, lenti glass sovrapposte, animazioni di scomposizione 3D su scroll.

## 5. Firma Visiva (Pattern ricorrenti)
- Usa indici numerici in monospace per le sezioni pubbliche (es. `01 / PROGETTI`, `02 / SERVIZI`, `03 / CONTATTI`).
- Usa badge minimali con bordo `1px` e testo monospace per lo stack tecnologico dei case study.
- Mantieni gli stessi bottoni (`Spatial3DButton` semplificato o `button.tsx` con varianti `cva`) e le stesse tabelle/form sia sul sito pubblico sia in `/admin`.
