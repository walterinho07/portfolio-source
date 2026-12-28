# Design Notes & Regole UX/UI Vincolanti
*(Derivato dai principi di User Interface Design — Contesto, Obiettivi, Schemi Comportamentali, Usabilità e Accessibilità)*

## 1. Due Contesti d'Uso Distinti (Non mischiarli)
Il sito serve due tipi di utenti con aspettative opposte:
- **Portfolio Pubblico (Utente occasionale / recruiter / cliente):**
  - Non dare per scontate conoscenze pregresse; focus su chiarezza, semplificazione e aiuto contestuale.
  - Obiettivi tipici: esplorare i progetti, valutare le competenze, trovare un modo rapido per contattarti.
  - Deve funzionare bene anche in **micropause** (scansione veloce, caricamento rapido, contenuti subito visibili).
- **Sezione `/admin` (Utente esperto / tu ogni giorno):**
  - Ottimizza per **efficienza e velocità delle operazioni**, non per il tutorial.
  - Zero animazioni decorative o WebGL; focus su tabelle, filtri, azioni rapide e chiarezza operativa.

## 2. Schemi Comportamentali Obbligatori (Checklist per ogni nuova schermata)

### Navigazione ed Esplorazione
- **Esplorazione sicura:** L'utente deve sempre sapere *dove si trova*, *cosa sta succedendo* e *come tornare indietro* senza conseguenze negative.
- **Minima soddisfazione (Satisficing):** Progetta per la scansione rapida. Usa etichette brevi e significative, evidenzia subito la CTA principale e usa forme/colori coerenti per comunicare lo stato.
- **Memoria spaziale:** Mantieni stabile la posizione degli elementi di navigazione, toolbar e azioni ricorrenti tra una pagina e l'altra e tra un rilascio e l'altro. Non riordinare automaticamente gli elementi senza azione dell'utente.

### Form, Flussi e Contatti
- **Gratifica immediata:** Offri un punto d'ingresso ovvio e mostra subito un riscontro visibile alle azioni dell'utente. Non chiedere registrazioni o dati inutili prima di mostrare il valore.
- **Scelte ritardate:** Separa chiaramente campi obbligatori e opzionali nei form (es. richiesta preventivo/contatto). Riduci al minimo i campi iniziali; permetti di saltare i dettagli secondari e aggiungerli dopo.
- **Cambi di idee & Costruzione incrementale:** Se un flusso si interrompe (es. modale chiuso per sbaglio o compilazione di una bozza in `/admin`), preserva i dati inseriti quando possibile e mostra un feedback immediato dopo ogni salvataggio.
- **Memoria potenziale (soprattutto in `/admin`):** Permetti di lasciare task/bozze incompiute e riprenderle comodamente. Non chiudere pannelli o resettare filtri automaticamente.

### Abitudini, Azioni Critiche e Tastiera
- **Abitudini e Consistenza:** Rispetta le convenzioni universali (es. scorciatoie standard, comportamento dei pulsanti indietro/salva) e mantieni identica la posizione di pulsanti simili in tutto il sito.
- **Operazioni delicate o irreversibili:** Non affidarti a un semplice clic "OK". Per azioni distruttive (es. eliminare un cliente, un rinnovo o una task in `/admin`) richiedi una conferma esplicita chiara o un'azione dedicata (es. modale Radix con doppio passaggio).
- **Ripetizione in sequenza (`/admin`):** Per liste di task, messaggi o rinnovi, prevedi azioni rapide sia sul singolo elemento sia in blocco (selezione multipla) quando la logica di business lo richiede.
- **Solo tastiera:** Garantisci un ordine di navigazione con `Tab` logico e visibile, chiusura modali con `Esc` e scorciatoie per le azioni più frequenti in `/admin`.

### Fiducia e Social Proof (Portfolio Pubblico)
- **Approvazione sociale:** Dove opportuno, dai spazio visivo chiaro a recensioni, testimonianze, risultati reali o link condivisibili dei progetti per rafforzare la fiducia.

## 3. Usabilità e Accessibilità (Hard Rules)
- **Non affidarti mai al solo colore:** Ogni stato (errore, successo, scadenza rinnovo) deve essere comunicato anche tramite testo, icona (Lucide) o forma.
- **Bilanciamento flessibilità/usabilità:** Non aggiungere opzioni o pannelli "tanto per" che complicano l'interfaccia. Ogni controllo visibile deve rispondere a un obiettivo concreto dell'utente.
- **Vocabolario:** Usa i termini che userebbe l'utente finale (o tu nel lavoro quotidiano in `/admin`), evitando gergo tecnico interno non necessario.

## 4. Criteri di Valutazione UI prima di chiudere un task
Ogni componente o pagina nuova deve essere valutata mentalmente su questi 5 assi:
1. **Curva di apprendimento:** Un nuovo visitatore capisce cosa fare in pochi secondi?
2. **Velocità delle operazioni:** Le azioni principali richiedono il minimo numero di clic/passi?
3. **Robustezza:** L'interfaccia gestisce stati vuoti, errori di rete e input imprevisti senza rompersi?
4. **Recupero:** È semplice annullare o correggere un errore (es. toast Sonner con feedback chiaro)?
5. **Adattabilità:** Funziona in modo coerente su desktop, tablet e mobile?
