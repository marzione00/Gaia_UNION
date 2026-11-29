# Collaudo GAIA 1.81.0

Eseguito il 29 novembre 2026 sul ramo `feat/costruzione-fette-20261129`, costruito sopra `main` alla versione 1.80.0 (pull request #86), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 785 / 785 |
| Arrivo: superficie, terreno, maglie e modelli del worker uguali a quelli del thread principale, coda dei lavori, mondo con il worker, misure | `node --test tests/arrivo.test.mjs` | 4 / 4 |
| Riferimenti e risorse | `node scripts/check.mjs` | 4232 / 4232 |
| Distribuzione `dist/` servita via HTTP | `node scripts/http_smoke.mjs` | 317 controlli |
| Flussi applicativi | `node tools/qa_application_curriculum.mjs` | 283 controlli |
| Atlante in Chromium | `python3 tools/qa_atlas_browser.py --root dist` | 23 controlli, 125 pianeti esplorabili, nessun errore WebGL |
| Arrivo in Chromium | a 1280 × 800, orbita di «Oscillazioni armoniche» (pianeta 41) e atterraggio, una volta con il worker della zona e una volta con il worker rifiutato | con il worker la superficie arriva già fatta e 27 lavori tornano dal worker; l'attività più lunga del thread principale dopo l'atterraggio scende da 1872 ms a 1107 ms, con il rendering software SwiftShader che da solo richiede circa 0,6 s per fotogramma; le due immagini della superficie sono uguali pixel per pixel; nessun errore WebGL e nessun errore di pagina |

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione prepara la superficie di un pianeta in un worker del browser mentre si guarda la sua orbita, e i modelli dei luoghi della zona via via che la camera si avvicina; è descritta nella sezione «Niente scatti all'arrivo (1.81.0)» di `docs/GRAPHICS.md`. Il codice della scena cambia (`src/scene/world.js`), quindi `PRESTAZIONI_MONDI.md` è stato misurato di nuovo: in Node le maglie si costruiscono sul thread principale come nella 1.80.0, e chiamate di disegno, triangoli e istanze restano gli stessi. L'atterraggio con il worker è misurato in `ARRIVO.md`. Nel browser i messaggi del driver sullo stallo di `ReadPixels` sono avvisi di SwiftShader, presenti in entrambe le prove.

Collaudo precedente, 1.80.0 (28 novembre 2026, ramo `feat/navigazione-20261128`): 781 test Node, 4214 controlli di riferimenti e risorse, 314 controlli HTTP, 283 flussi applicativi, 23 controlli dell’atlante; navigazione in Chromium senza errori.

## Integrazione continua

Il workflow `.github/workflows/pages.yml` esegue su `main` test, controllo delle risorse, build, verifiche HTTP, interazioni reali dell’atlante e pubblicazione su GitHub Pages. Dal 22 novembre 2026, dopo la pull request #66, le pull request non avviano più il workflow, per ridurre il consumo di GitHub Actions. Ogni versione è collaudata in locale con gli stessi comandi prima di aprire la pull request, e l'esecuzione su `main` dopo l'unione resta la condizione per pubblicare. Il passo finale scarica dal sito pubblico `build-info.json` e il curriculum e verifica che corrispondano al commit appena pubblicato e ai corsi del curriculum, 125 dalla 1.26.0. L'ultima esecuzione su `main`, per l'unione della pull request #86 (`bc48206`), è riuscita, con la verifica del sito pubblicato.

## Controllo del repository

- `main` ha un solo commit radice. Dei 90 rami presenti su GitHub con quello di questo collaudo, 89 sono interamente contenuti in `main`; l'unico con commit propri è il ramo di questo collaudo. Due rami senza pull request (`feat/accessible-atlas-20261115` e `feat/atlas-accessible-navigation-20261115`) puntano allo stesso commit, l’unione della pull request #3.
- Nessuna pull request o segnalazione aperta.
- Gli autori dei commit usano indirizzi noreply, di GitHub e di Anthropic.
- Due esecuzioni fallite nella storia di `main`, entrambe superate dai commit successivi: il primo tentativo di pubblicazione (`bacea5c`, errore in `configure-pages`) e l’unione della pull request #5 (`1d6c911`, verifica del sito pubblicato con un numero di versione fisso, corretta in `b7dc1e8`).
- Avvisi dell’integrazione continua sulla 1.20.0: quattro azioni giravano ancora su Node.js 20, deprecato. Nella 1.20.1 usano versioni su Node.js 24 (`configure-pages@v6`, `deploy-pages@v5`, `upload-artifact@v7`, `upload-pages-artifact@v5`).

## Limiti

- Nessuna prova su GPU fisiche, Safari o telefoni reali. I tempi per fotogramma misurati con SwiftShader, un renderer software, non rappresentano un dispositivo reale; la grafica che si adatta alleggerisce le immagini dove i fotogrammi restano lenti.
- Nessuna certificazione formale di accessibilità.
- Il replay dei comandi del renderer su EGL / OpenGL ES è stato eseguito l’ultima volta sulla 1.4.0: risultati e catture sono in `history-v1.4.0/`.
