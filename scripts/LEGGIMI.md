# scripts

Costruzione, controlli e generatori. Bastano Node.js 22 e, per la costruzione, `npm install`.

| File | Comando | Che cosa fa |
|---|---|---|
| `serve.mjs` | `npm start` | Mostra il sito in locale: i sorgenti, o `dist/` con `--dist` |
| `build.mjs` | `npm run build` | Costruisce `dist/` |
| `check.mjs` | `npm run check` | Controlla contenuti e risorse |

| Cartella | Contenuto |
|---|---|
| `controlli/` | I controlli, uno per file: moduli, riferimenti nei documenti, risorse, percorsi guidati, missioni, distribuzione, sito pubblicato; `regole.mjs` contiene le regole di ESLint scritte per GAIA |
| `pubblica/` | L'unione dei moduli e la politica di sicurezza delle pagine |
| `indici/` | I generatori degli indici che il sito legge; `tutti.mjs` li lancia nell'ordine giusto (`npm run indici`) |
| `documenti/` | I generatori dei documenti di `docs/generati/` e le misure delle prestazioni |
| `lingua/` | L'edizione inglese: lettura dei testi, dizionari, traduzione dei contenuti ([guida](../lingue/LEGGIMI.md)) |
