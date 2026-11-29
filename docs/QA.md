# Collaudo GAIA 1.80.0

Eseguito il 28 novembre 2026 sul ramo `feat/navigazione-20261128`, costruito sopra `main` alla versione 1.79.0 (pull request #85), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 781 / 781 |
| Livelli: livello superiore, zoom e riempimento, dita, collegamenti nell'app | `node --test tests/livelli.test.mjs` | 4 / 4 |
| Riferimenti e risorse | `node scripts/check.mjs` | 4214 / 4214 |
| Distribuzione `dist/` servita via HTTP | `node scripts/http_smoke.mjs` | 314 controlli |
| Flussi applicativi | `node tools/qa_application_curriculum.mjs` | 283 controlli |
| Atlante in Chromium | `python3 tools/qa_atlas_browser.py --root dist` | 23 controlli, 125 pianeti esplorabili, nessun errore WebGL |
| Navigazione in Chromium | a 1280 × 800: orbita, sistema, superficie ed esplorazione con il pulsante ← e il percorso; rotella oltre il limite dall'orbita al sistema e dalla superficie all'orbita; Esc, Backspace e indietro del browser. A 390 × 844 come telefono: due dita chiuse dalla superficie all'orbita e dall'orbita al sistema, due dita allargate fino alla distanza minima | ogni passo nella vista attesa, un solo livello per gesto; nessun errore WebGL, e nessun errore di pagina oltre all'avviso dei tocchi simulati |

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; misure in `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione aggiunge la navigazione fra i livelli delle viste; è descritta nella sezione «Navigazione fra i livelli (1.80.0)» di `docs/GRAPHICS.md`. Cambia soltanto l'interfaccia (`src/app.js`, `src/scene/levels.js`): il codice della scena 3D misurato da `node scripts/prestazioni-mondi.mjs` è lo stesso della 1.79.0, quindi `PRESTAZIONI_MONDI.md` resta quello del collaudo precedente. Nella prova con le dita i tocchi sono simulati con eventi di puntatore: Chromium rifiuta di agganciare quei puntatori finti al canvas, e quell'avviso compare nel registro della pagina soltanto nella prova.

Collaudo precedente, 1.79.0 (28 novembre 2026, ramo `feat/meteo-20261128`): 777 test Node, 4211 controlli di riferimenti e risorse, 314 controlli HTTP, 283 flussi applicativi, 23 controlli dell’atlante; meteo in Chromium senza errori.

## Integrazione continua

Il workflow `.github/workflows/pages.yml` esegue su `main` test, controllo delle risorse, build, verifiche HTTP, interazioni reali dell’atlante e pubblicazione su GitHub Pages. Dal 22 novembre 2026, dopo la pull request #66, le pull request non avviano più il workflow, per ridurre il consumo di GitHub Actions. Ogni versione è collaudata in locale con gli stessi comandi prima di aprire la pull request, e l'esecuzione su `main` dopo l'unione resta la condizione per pubblicare. Il passo finale scarica dal sito pubblico `build-info.json` e il curriculum e verifica che corrispondano al commit appena pubblicato e ai corsi del curriculum, 125 dalla 1.26.0. L'ultima esecuzione su `main`, per l'unione della pull request #79 (`8b7b5ff`), è riuscita, con la verifica del sito pubblicato.

## Controllo del repository

- `main` ha un solo commit radice. Degli 89 rami presenti su GitHub con quello di questo collaudo, 88 sono interamente contenuti in `main`; l'unico con commit propri è il ramo di questo collaudo. Due rami senza pull request (`feat/accessible-atlas-20261115` e `feat/atlas-accessible-navigation-20261115`) puntano allo stesso commit, l’unione della pull request #3.
- Nessuna pull request o segnalazione aperta.
- Gli autori dei commit usano indirizzi noreply, di GitHub e di Anthropic.
- Due esecuzioni fallite nella storia di `main`, entrambe superate dai commit successivi: il primo tentativo di pubblicazione (`bacea5c`, errore in `configure-pages`) e l’unione della pull request #5 (`1d6c911`, verifica del sito pubblicato con un numero di versione fisso, corretta in `b7dc1e8`).
- Avvisi dell’integrazione continua sulla 1.20.0: quattro azioni giravano ancora su Node.js 20, deprecato. Nella 1.20.1 usano versioni su Node.js 24 (`configure-pages@v6`, `deploy-pages@v5`, `upload-artifact@v7`, `upload-pages-artifact@v5`).

## Limiti

- Nessuna prova su GPU fisiche, Safari o telefoni reali. I tempi per fotogramma misurati con SwiftShader, un renderer software, non rappresentano un dispositivo reale; la grafica che si adatta alleggerisce le immagini dove i fotogrammi restano lenti.
- Nessuna certificazione formale di accessibilità.
- Il replay dei comandi del renderer su EGL / OpenGL ES è stato eseguito l’ultima volta sulla 1.4.0: risultati e catture sono in `history-v1.4.0/`.
