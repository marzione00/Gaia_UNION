# Collaudo GAIA 1.104.0

Eseguito l'8 dicembre 2026 sul ramo `feat/tasti-1-20261208`, con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 870 / 870 |
| Tasti: tabella unica, pulsanti nominati presenti, tasti ascoltati dal gestore, luoghi, guida scritta con l'atlante, prime aperture salvate | `node --test tests/tasti.test.mjs` | 4 / 4 |
| Testi del volo, dell'incrociatore e dell'hangar | `node --test tests/volo.test.mjs tests/incrociatore.test.mjs tests/hangar.test.mjs` | tutti superati |
| Indici aggiornati | `node scripts/ricerca.mjs --check` e `node scripts/moduli.mjs --check` | i file corrispondono al codice |
| Riferimenti e risorse | `node scripts/check.mjs` | 4354 / 4354 |
| Distribuzione `dist/` servita via HTTP | `node scripts/http_smoke.mjs` | 349 controlli |
| Flussi applicativi | `node tools/qa_application_curriculum.mjs` | 283 controlli |
| Atlante in Chromium | `python3 tools/qa_atlas_browser.py --root dist` | 23 controlli, 125 pianeti esplorabili, nessun errore WebGL |
| Tasti in Chromium | 1280 × 800 e 390 × 844: orbita, guida (H), volo, sistema, incrociatore, stazione, esplorazione a piedi e in rover, pausa | tasti sui pulsanti solo sullo schermo largo; Invio scende dall'orbita alla stazione e all'esplorazione; Esc nell'incrociatore torna alla vista del sistema; il messaggio della pausa sale sopra i pulsanti; nessun errore della pagina |
| Prova di navigazione come nuovo utente | un agente separato sul sito pubblicato (1280 × 800 e 390 × 844) e sulla copia locale | sette percorsi, dall'apertura allo shuttle; le correzioni sono elencate nel CHANGELOG |

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; elenco dei moduli in `MODULI.md` e guida editoriale in `GUIDA_MODULI.md`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione aggiunge i tasti ai pulsanti e la guida dei tasti, e corregge i punti della navigazione emersi dalla prova. I contenuti didattici restano quelli della 1.103.0. La prova su una scheda grafica vera resta da fare a mano: il collaudo automatico usa un rendering software.

Collaudo precedente, 1.103.0 (8 dicembre 2026, ramo `feat/nomi-1-20261208`): 866 test Node, 4351 controlli di riferimenti e risorse, 348 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; nomi latini nella ricerca e nel catalogo in Chromium senza errori.

Collaudo precedente, 1.102.0 (8 dicembre 2026, ramo `feat/sbarco-1-20261208`): 866 test Node, 4351 controlli di riferimenti e risorse, 348 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; porto e navetta in Chromium senza errori.

Collaudo precedente, 1.101.0 (8 dicembre 2026, ramo `feat/attracco-1-20261208`): 858 test Node, 4342 controlli di riferimenti e risorse, 346 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; attracco in Chromium senza errori.

Collaudo precedente, 1.100.0 (8 dicembre 2026, ramo `feat/incrociatore-1-20261208`): 850 test Node, 4341 controlli di riferimenti e risorse, 346 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; incrociatore in Chromium senza errori.

Collaudo precedente, 1.99.0 (7 dicembre 2026, ramo `feat/hangar-1-20261207`): 843 test Node, 4331 controlli di riferimenti e risorse, 344 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; hangar e scelta delle navi in Chromium senza errori.

Collaudo precedente, 1.98.0 (7 dicembre 2026, ramo `feat/orbita-1-20261207`): 839 test Node, 4311 controlli di riferimenti e risorse, 339 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; passaggi fra orbita e suolo, rientro e volo secondo il pianeta in Chromium senza errori.

Collaudo precedente, 1.97.0 (7 dicembre 2026, ramo `feat/regioni-1-20261207`): 835 test Node, 4311 controlli di riferimenti e risorse, 339 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; colonne, scanner, carta e viaggio rapido in Chromium senza errori.

Collaudo precedente, 1.96.0 (7 dicembre 2026, ramo `feat/volo-1-20261207`): 831 test Node, 4304 controlli di riferimenti e risorse, 338 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; volo, regioni e nave Rondine in Chromium senza errori.

Collaudo precedente, 1.95.0 (7 dicembre 2026, ramo `feat/navigazione-4-20261207`): 820 test Node, 4279 controlli di riferimenti e risorse, 334 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; viaggi, voce e suoni in Chromium senza errori.

Collaudo precedente, 1.94.0 (6 dicembre 2026, ramo `feat/navigazione-3-20261206`): 816 test Node, 4273 controlli di riferimenti e risorse, 332 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; rotte e taccuino in Chromium senza errori.

## Integrazione continua

Il workflow `.github/workflows/pages.yml` esegue su `main` test, controllo delle risorse, build, verifiche HTTP, interazioni reali dell’atlante e pubblicazione su GitHub Pages. Dal 22 novembre 2026, dopo la pull request #66, le pull request non avviano più il workflow, per ridurre il consumo di GitHub Actions. Ogni versione è collaudata in locale con gli stessi comandi prima di aprire la pull request, e l'esecuzione su `main` dopo l'unione resta la condizione per pubblicare. Il passo finale scarica dal sito pubblico `build-info.json` e il curriculum e verifica che corrispondano al commit appena pubblicato e ai corsi del curriculum, 125 dalla 1.26.0. L'ultima esecuzione su `main`, per l'unione della pull request #104 (`913dfe4`), è riuscita, con la verifica del sito pubblicato.

## Controllo del repository

- `main` ha un solo commit radice. Dei 112 rami presenti su GitHub con quello di questo collaudo, 111 sono interamente contenuti in `main`; l'unico con commit propri è il ramo di questo collaudo. Due rami senza pull request (`feat/accessible-atlas-20261115` e `feat/atlas-accessible-navigation-20261115`) puntano allo stesso commit, l’unione della pull request #3.
- Nessuna pull request o segnalazione aperta.
- Gli autori dei commit usano indirizzi noreply, di GitHub e di Anthropic.
- Due esecuzioni fallite nella storia di `main`, entrambe superate dai commit successivi: il primo tentativo di pubblicazione (`bacea5c`, errore in `configure-pages`) e l’unione della pull request #5 (`1d6c911`, verifica del sito pubblicato con un numero di versione fisso, corretta in `b7dc1e8`).
- Avvisi dell’integrazione continua sulla 1.20.0: quattro azioni giravano ancora su Node.js 20, deprecato. Nella 1.20.1 usano versioni su Node.js 24 (`configure-pages@v6`, `deploy-pages@v5`, `upload-artifact@v7`, `upload-pages-artifact@v5`).

## Limiti

- Nessuna prova su GPU fisiche, Safari o telefoni reali. I tempi per fotogramma misurati con SwiftShader, un renderer software, non rappresentano un dispositivo reale; la grafica che si adatta alleggerisce le immagini dove i fotogrammi restano lenti.
- Nessuna certificazione formale di accessibilità.
- Il replay dei comandi del renderer su EGL / OpenGL ES è stato eseguito l’ultima volta sulla 1.4.0: risultati e catture sono in `history-v1.4.0/`.
