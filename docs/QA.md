# Collaudo GAIA 1.82.0

Eseguito il 29 novembre 2026 sul ramo `feat/moduli-pilota-20261129`, costruito sopra `main` alla versione 1.81.0 (pull request #87), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 796 / 796 |
| Moduli: tipi e famiglie, soglie dei quattro pianeti pilota, intestazioni e segnaposti, esercizi, luoghi, rimandi al libro, stile, frasi ripetute fra pianeti, indice e documento, calcoli, vista nell'app | `node --test tests/moduli.test.mjs` | 11 / 11 |
| Indice dei moduli aggiornato | `node scripts/moduli.mjs --check` | `content/moduli/index.json` e `docs/MODULI.md` corrispondono ai file |
| Riferimenti e risorse | `node scripts/check.mjs` | 4242 / 4242 |
| Distribuzione `dist/` servita via HTTP | `node scripts/http_smoke.mjs` | 322 controlli |
| Flussi applicativi | `node tools/qa_application_curriculum.mjs` | 283 controlli |
| Atlante in Chromium | `python3 tools/qa_atlas_browser.py --root dist` | 23 controlli, 125 pianeti esplorabili, nessun errore WebGL |
| Moduli in Chromium | a 1280 × 800 e a 390 × 844, superficie dei quattro pianeti pilota (6, 41, 71, 101): pulsante MODULI DEL PIANETA, elenco, apertura di un capitolo di campo, Esc dal modulo all'elenco e dall'elenco alla scena; esplorazione di «Acidi, basi e pH» a 1280 × 800 e di «Marte: acqua e abitabilità passata» a 390 × 844 con il pulsante MODULI, «Vai al luogo» e il pulsante MODULO della scheda | 18 moduli per pianeta, numeri e nomi del pianeta nel testo e nei titoli, formule composte, nessun segnaposto rimasto, nessun errore di pagina |

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; elenco dei moduli in `MODULI.md` e guida editoriale in `GUIDA_MODULI.md`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione aggiunge i moduli didattici dei pianeti, con quattro pianeti pilota; è descritta nella sezione «Moduli didattici nei pianeti (1.82.0)» di `docs/GRAPHICS.md`. Il codice del mondo e della scena resta quello della 1.81.0: cambiano soltanto l'interfaccia della superficie e dell'esplorazione (`src/app.js`), il lettore del libro (`src/book/reader.js`, etichette configurabili) e il limite delle voci lette del diario (`src/store.js`), quindi `PRESTAZIONI_MONDI.md` e `ARRIVO.md` non sono stati misurati di nuovo. I fatti storici e scientifici citati nei moduli sono stati verificati sulle fonti indicate nelle loro intestazioni.

Collaudo precedente, 1.81.0 (29 novembre 2026, ramo `feat/costruzione-fette-20261129`): 785 test Node, 4232 controlli di riferimenti e risorse, 317 controlli HTTP, 283 flussi applicativi, 23 controlli dell’atlante; arrivo in Chromium con il worker della zona senza errori.

## Integrazione continua

Il workflow `.github/workflows/pages.yml` esegue su `main` test, controllo delle risorse, build, verifiche HTTP, interazioni reali dell’atlante e pubblicazione su GitHub Pages. Dal 22 novembre 2026, dopo la pull request #66, le pull request non avviano più il workflow, per ridurre il consumo di GitHub Actions. Ogni versione è collaudata in locale con gli stessi comandi prima di aprire la pull request, e l'esecuzione su `main` dopo l'unione resta la condizione per pubblicare. Il passo finale scarica dal sito pubblico `build-info.json` e il curriculum e verifica che corrispondano al commit appena pubblicato e ai corsi del curriculum, 125 dalla 1.26.0. L'ultima esecuzione su `main`, per l'unione della pull request #86 (`bc48206`), è riuscita, con la verifica del sito pubblicato.

## Controllo del repository

- `main` ha un solo commit radice. Dei 91 rami presenti su GitHub con quello di questo collaudo, 90 sono interamente contenuti in `main`; l'unico con commit propri è il ramo di questo collaudo. Due rami senza pull request (`feat/accessible-atlas-20261115` e `feat/atlas-accessible-navigation-20261115`) puntano allo stesso commit, l’unione della pull request #3.
- Nessuna pull request o segnalazione aperta.
- Gli autori dei commit usano indirizzi noreply, di GitHub e di Anthropic.
- Due esecuzioni fallite nella storia di `main`, entrambe superate dai commit successivi: il primo tentativo di pubblicazione (`bacea5c`, errore in `configure-pages`) e l’unione della pull request #5 (`1d6c911`, verifica del sito pubblicato con un numero di versione fisso, corretta in `b7dc1e8`).
- Avvisi dell’integrazione continua sulla 1.20.0: quattro azioni giravano ancora su Node.js 20, deprecato. Nella 1.20.1 usano versioni su Node.js 24 (`configure-pages@v6`, `deploy-pages@v5`, `upload-artifact@v7`, `upload-pages-artifact@v5`).

## Limiti

- Nessuna prova su GPU fisiche, Safari o telefoni reali. I tempi per fotogramma misurati con SwiftShader, un renderer software, non rappresentano un dispositivo reale; la grafica che si adatta alleggerisce le immagini dove i fotogrammi restano lenti.
- Nessuna certificazione formale di accessibilità.
- Il replay dei comandi del renderer su EGL / OpenGL ES è stato eseguito l’ultima volta sulla 1.4.0: risultati e catture sono in `history-v1.4.0/`.
