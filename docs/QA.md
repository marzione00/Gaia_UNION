# Collaudo GAIA 1.96.0

Eseguito il 7 dicembre 2026 sul ramo `feat/volo-1-20261207`, costruito sopra `main` alla versione 1.95.0 (pull request #101), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 831 / 831 |
| Pianeta intero e volo: regioni che coprono la sfera, terreno uguale da ogni piano e identico nella zona della base, passaggio di punti e rotte fra piani, un solo sole, regioni selvagge con luoghi propri, modello di volo, rotondità, griglie fino a 8 km, mondo che apre, popola e lascia una regione, diario delle regioni e testi | `node --test tests/volo.test.mjs` | 9 / 9 |
| Nave Rondine: scafo di 50 m a facce piane, simmetrico, con le normali coerenti con i triangoli, due livelli di dettaglio, cuciture che emettono luce, ugelli, getti e riflessi della vernice e del vetro | `node --test tests/rondine.test.mjs` | 2 / 2 |
| Indici aggiornati | `node scripts/ricerca.mjs --check` e `node scripts/moduli.mjs --check` | i file corrispondono al codice |
| Riferimenti e risorse | `node scripts/check.mjs` | 4304 / 4304 |
| Distribuzione `dist/` servita via HTTP | `node scripts/http_smoke.mjs` | 338 controlli |
| Flussi applicativi | `node tools/qa_application_curriculum.mjs` | 283 controlli |
| Atlante in Chromium | `python3 tools/qa_atlas_browser.py --root dist` | 23 controlli, 125 pianeti esplorabili, nessun errore WebGL |
| Volo in Chromium | 1280 × 800 e 390 × 844: VOLA dall'orbita sui pianeti 7 e 30, volo a 1 km, a 40 m e a 3,8 km di quota, passaggio dalla regione della base alla regione z20 del pianeta 7, atterraggio in z20 con 26 gruppi di specie e un nuovo bioma nel diario; sul pianeta 36 PILOTA dalla rampa, atterraggio, nuovo decollo e salita fino all'orbita; la Rondine in volo sui pianeti 7 e 30 da sei punti di vista e posata sul pianeta 36 | nessun errore della pagina |

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; elenco dei moduli in `MODULI.md` e guida editoriale in `GUIDA_MODULI.md`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione rende percorribile tutto il pianeta e pilotabile la nave dell'esploratore; è descritta nella sezione «Il pianeta intero e la nave da pilotare (1.96.0)» di `docs/GRAPHICS.md`. I contenuti didattici restano quelli della 1.91.0. La prova su una scheda grafica vera, per la fluidità del volo e del passaggio fra le regioni, resta da fare a mano: il collaudo automatico usa un rendering software, con fotogrammi da 0,1 a 0,25 secondi.

Collaudo precedente, 1.95.0 (7 dicembre 2026, ramo `feat/navigazione-4-20261207`): 820 test Node, 4279 controlli di riferimenti e risorse, 334 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; viaggi, voce e suoni in Chromium senza errori.

Collaudo precedente, 1.94.0 (6 dicembre 2026, ramo `feat/navigazione-3-20261206`): 816 test Node, 4273 controlli di riferimenti e risorse, 332 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; rotte e taccuino in Chromium senza errori.

## Integrazione continua

Il workflow `.github/workflows/pages.yml` esegue su `main` test, controllo delle risorse, build, verifiche HTTP, interazioni reali dell’atlante e pubblicazione su GitHub Pages. Dal 22 novembre 2026, dopo la pull request #66, le pull request non avviano più il workflow, per ridurre il consumo di GitHub Actions. Ogni versione è collaudata in locale con gli stessi comandi prima di aprire la pull request, e l'esecuzione su `main` dopo l'unione resta la condizione per pubblicare. Il passo finale scarica dal sito pubblico `build-info.json` e il curriculum e verifica che corrispondano al commit appena pubblicato e ai corsi del curriculum, 125 dalla 1.26.0. L'ultima esecuzione su `main`, per l'unione della pull request #100 (`7cab086`), è riuscita, con la verifica del sito pubblicato.

## Controllo del repository

- `main` ha un solo commit radice. Dei 105 rami presenti su GitHub con quello di questo collaudo, 104 sono interamente contenuti in `main`; l'unico con commit propri è il ramo di questo collaudo. Due rami senza pull request (`feat/accessible-atlas-20261115` e `feat/atlas-accessible-navigation-20261115`) puntano allo stesso commit, l’unione della pull request #3.
- Nessuna pull request o segnalazione aperta.
- Gli autori dei commit usano indirizzi noreply, di GitHub e di Anthropic.
- Due esecuzioni fallite nella storia di `main`, entrambe superate dai commit successivi: il primo tentativo di pubblicazione (`bacea5c`, errore in `configure-pages`) e l’unione della pull request #5 (`1d6c911`, verifica del sito pubblicato con un numero di versione fisso, corretta in `b7dc1e8`).
- Avvisi dell’integrazione continua sulla 1.20.0: quattro azioni giravano ancora su Node.js 20, deprecato. Nella 1.20.1 usano versioni su Node.js 24 (`configure-pages@v6`, `deploy-pages@v5`, `upload-artifact@v7`, `upload-pages-artifact@v5`).

## Limiti

- Nessuna prova su GPU fisiche, Safari o telefoni reali. I tempi per fotogramma misurati con SwiftShader, un renderer software, non rappresentano un dispositivo reale; la grafica che si adatta alleggerisce le immagini dove i fotogrammi restano lenti.
- Nessuna certificazione formale di accessibilità.
- Il replay dei comandi del renderer su EGL / OpenGL ES è stato eseguito l’ultima volta sulla 1.4.0: risultati e catture sono in `history-v1.4.0/`.
