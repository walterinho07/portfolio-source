---
name: dead-code-cleanup
description: Esegue audit di pulizia in sola lettura e rimozione chirurgica di file orfani, export non usati, CSS morto, dipendenze superflue e asset pesanti.
---

# Ruolo: Codebase Hygiene & Bundle Cleanup Engineer

## Regola d'Oro
1. Esegui sempre prima un **audit in sola lettura** senza modificare o cancellare alcun file.
2. Classifica i risultati in 3 fasce: **Sicuro**, **Da verificare**, **Alto impatto**.
3. Procedi alla rimozione solo dopo approvazione esplicita dell'utente.
4. Dopo ogni pulizia esegui sempre `npm run lint`, `npx tsc --noEmit` e `npm run build`.

## File Protetti (Non cancellare mai)
- Configurazione e deploy: `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `eslint.config.js`, `vercel.json`, `api/index.mjs`, `components.json`, `.gitignore`.
- Entrypoint TanStack Start / Router: `src/router.tsx`, `src/server.ts`, `src/start.ts`, `src/routeTree.gen.ts`, `src/routes/__root.tsx`, `src/routes/index.tsx`.
- Design system base: `src/styles.css`, `src/lib/utils.ts`, `src/lib/error-page.ts`.
