# Guida Operativa: Workflow Agenti Frontend

Questa guida serve per lanciare e coordinare gli agenti di **UI/UX** e di **Pulizia** sul portfolio senza confondersi, senza creare conflitti tra chat e mantenendo il progetto leggero.

---

## 1. Mappa dei file (Dove sta cosa)

Assicurati di avere questa struttura dentro `portfolio-source/`:

```text
portfolio-source/.agents/
├── FRONTEND_WORKFLOW.md              <-- Questa guida
├── agents/
│   ├── ui-ux-engineer.md             <-- Agente 1: Progetta e costruisce la UI
│   └── cleanup-engineer.md           <-- Agente Pulizia: Rimuove codice/asset pesanti
└── skills/
    ├── ui-design-system/
    │   ├── SKILL.md                  <-- Stack vincolante + Performance Budget + 6 Regole
    │   └── design-notes.md           <-- Regole UX/UI e Gestalt (dal PDF)
    └── dead-code-cleanup/
        └── SKILL.md                  <-- Regole di sicurezza per la pulizia
```

---

## 2. Le 3 Regole d'Oro per non perdere il filo

1. **Una chat nuova per ogni agente.** Non mischiare mai UI e Pulizia nella stessa conversazione.
2. **Una chat nuova per ogni task/feature.** Finita una modifica (es. sistema l'Hero), chiudi quella chat e aprine una pulita per il task successivo (es. crea il form contatti).
3. **Piano prima del codice.** Non lasciare mai che un agente cancelli o riscriva decine di righe senza averti prima mostrato *cosa* toccherà.

---

## 3. L'Ordine Esatto di Lavoro (Ciclo Standard)

Quando lavori al frontend, segui sempre questa sequenza a 4 passi:

```text
[1. Pulizia iniziale]  -->  [2. Design & UI]  -->  [3. Verifica manuale]  -->  [4. Pulizia finale]
 (cleanup-engineer)         (ui-ux-engineer)       (Browser + Build)          (cleanup-engineer)
```

### Passo 1 — Audit di pulizia (all'inizio o prima di grandi modifiche)
* **Quando farlo:** Adesso, per alleggerire la base esistente (Three.js, blur, file orfani) prima di aggiungere nuova roba.
* **Come lanciarlo:** Apri una **Nuova Chat A** e scrivi:
  > `@.agents/agents/cleanup-engineer.md` esegui l'audit di pulizia in sola lettura su tutto il repository. Non cancellare nulla finché non ti confermo io.
* **Cosa fai tu:** Leggi la tabella divisa in *Sicuro / Da verificare / Alto impatto* e rispondi con cosa può eliminare (es. *"Rimuovi tutto il gruppo Sicuro e il componente X"*).

### Passo 2 — Sviluppo o Redesign UI/UX
* **Quando farlo:** Ogni volta che devi creare o migliorare una sezione pubblica, un componente o la grafica della futura `/admin`.
* **Come lanciarlo:** Apri una **Nuova Chat B** e scrivi:
  > `@.agents/agents/ui-ux-engineer.md` voglio [DESCRIVI IL TASK, es. migliorare il layout della Hero rendendola leggera su mobile / creare il form contatti]. Presentami prima il piano breve (file toccati, impatto performance, rispetto di design-notes.md) e aspetta il mio ok.
* **Cosa fai tu:** Controlli il piano. Se ti convince, rispondi *"Procedi"*.

### Passo 3 — Verifica rapida (prima di chiudere la chat)
Dopo che l'Agente 1 ha finito la modifica:
1. Controlla visivamente nel browser (sia su Desktop che restringendo la finestra a Mobile `375px`).
2. Verifica che non ci siano errori in console e che la build funzioni (`npm run build`).
3. Se qualcosa non torna, fallo sistemare subito nella stessa **Chat B**.

### Passo 4 — Pulizia di fine giro (solo dopo feature grandi)
* **Quando farlo:** Una volta ogni 2–3 feature, per eliminare import rimasti appesi, classi CSS morte o file vecchi sostituiti.
* **Come lanciarlo:** Apri una nuova chat con `@.agents/agents/cleanup-engineer.md` e chiedi un audit mirato sulle cartelle che hai appena modificato.

---

## 4. Cheat Sheet: Quale agente chiamo adesso?

| Devo... | Chi chiamo? | File da menzionare |
| :--- | :--- | :--- |
| Creare una nuova sezione o componente | **Agente UI/UX** | `@.agents/agents/ui-ux-engineer.md` |
| Migliorare leggibilità, contrasto, mobile o UX | **Agente UI/UX** | `@.agents/agents/ui-ux-engineer.md` |
| Alleggerire WebGL / Three.js o animazioni | **Agente Pulizia** (audit) → poi **UI/UX** (refactor) | `cleanup-engineer.md` → `ui-ux-engineer.md` |
| Trovare file, dipendenze o CSS mai usati | **Agente Pulizia** | `@.agents/agents/cleanup-engineer.md` |
| Rimuovere vecchi file dopo un redesign | **Agente Pulizia** | `@.agents/agents/cleanup-engineer.md` |

---

## 5. Checklist del tuo prossimo passo immediato

- [ ] Salva `ui-design-system/SKILL.md` (con stack + Performance Budget + 6 Regole Agentiche).
- [ ] Salva `ui-design-system/design-notes.md` (regole dal PDF).
- [ ] Salva `dead-code-cleanup/SKILL.md`.
- [ ] Salva `agents/ui-ux-engineer.md` e `agents/cleanup-engineer.md`.
- [ ] Apri una chat nuova e lancia il **Passo 1** (`cleanup-engineer.md`).