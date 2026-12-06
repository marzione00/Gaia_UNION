# Collaudo GAIA 1.92.0

Eseguito il 6 dicembre 2026 sul ramo `feat/navigazione-1-20261206`, costruito sopra `main` alla versione 1.91.0 (pull request #97), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 809 / 809 |
| Ricerca nel sito e «Riprendi»: indice delle sezioni e di quattro zone confrontato con il codice, voci di ogni tipo, gruppi e punteggi, accenti, luoghi e specie, ultima attività nel diario, collegamenti nell'app | `node --test tests/ricerca.test.mjs` | 5 / 5 |
| Indici aggiornati | `node scripts/ricerca.mjs --check` e `node scripts/moduli.mjs --check` | `content/ricerca/indice.json`, `content/moduli/index.json`, `content/moduli/ricerca.json` e `docs/MODULI.md` corrispondono ai file |
| Riferimenti e risorse | `node scripts/check.mjs` | 4266 / 4266 |
| Distribuzione `dist/` servita via HTTP | `node scripts/http_smoke.mjs` | 330 controlli |
| Flussi applicativi | `node tools/qa_application_curriculum.mjs` | 283 controlli |
| Atlante in Chromium | `python3 tools/qa_atlas_browser.py --root dist` | 23 controlli, 125 pianeti esplorabili, nessun errore WebGL |
| Ricerca e «Riprendi» in Chromium | 1280 × 800 e 390 × 844: tasto / e pulsante CERCA, campo vuoto, «keplero» (29 risultati in quattro gruppi), «felce» fino a una specie del pianeta 2 raggiunta con il viaggio rapido, «entropia» fino a una sezione del capitolo di termodinamica, pulsante «Riprendi» con il capitolo e poi con il modulo, percorsi tematici con «Comincia» e Esc di nuovo sulla pagina | nessun errore di pagina |
| Barra, menu e percorsi in Chromium | 1280 × 800, 900 × 700, 320 × 568 e 844 × 390: tutti i comandi dentro lo schermo nella mappa, nel menu dei telefoni e nelle due schede di PERCORSI | nessun errore di pagina |

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; elenco dei moduli in `MODULI.md` e guida editoriale in `GUIDA_MODULI.md`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione aggiunge la ricerca in tutto il sito, il pulsante «Riprendi» e l'unica pagina dei percorsi; è descritta nella sezione «Ricerca nel sito, «Riprendi» e pagina dei percorsi (1.92.0)» di `docs/GRAPHICS.md`. I contenuti didattici restano quelli della 1.91.0; si aggiunge l'indice della ricerca `content/ricerca/indice.json`.

Collaudo precedente, 1.91.0 (6 dicembre 2026, ramo `feat/biblioteca-moduli-20261206`): 804 test Node, 4257 controlli di riferimenti e risorse, 327 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; biblioteca e segnali in Chromium senza errori.

## Integrazione continua

Il workflow `.github/workflows/pages.yml` esegue su `main` test, controllo delle risorse, build, verifiche HTTP, interazioni reali dell’atlante e pubblicazione su GitHub Pages. Dal 22 novembre 2026, dopo la pull request #66, le pull request non avviano più il workflow, per ridurre il consumo di GitHub Actions. Ogni versione è collaudata in locale con gli stessi comandi prima di aprire la pull request, e l'esecuzione su `main` dopo l'unione resta la condizione per pubblicare. Il passo finale scarica dal sito pubblico `build-info.json` e il curriculum e verifica che corrispondano al commit appena pubblicato e ai corsi del curriculum, 125 dalla 1.26.0. L'ultima esecuzione su `main`, per l'unione della pull request #97 (`cc939aa`), è riuscita, con la verifica del sito pubblicato.

## Controllo del repository

- `main` ha un solo commit radice. Dei 101 rami presenti su GitHub con quello di questo collaudo, 100 sono interamente contenuti in `main`; l'unico con commit propri è il ramo di questo collaudo. Due rami senza pull request (`feat/accessible-atlas-20261115` e `feat/atlas-accessible-navigation-20261115`) puntano allo stesso commit, l’unione della pull request #3.
- Nessuna pull request o segnalazione aperta.
- Gli autori dei commit usano indirizzi noreply, di GitHub e di Anthropic.
- Due esecuzioni fallite nella storia di `main`, entrambe superate dai commit successivi: il primo tentativo di pubblicazione (`bacea5c`, errore in `configure-pages`) e l’unione della pull request #5 (`1d6c911`, verifica del sito pubblicato con un numero di versione fisso, corretta in `b7dc1e8`).
- Avvisi dell’integrazione continua sulla 1.20.0: quattro azioni giravano ancora su Node.js 20, deprecato. Nella 1.20.1 usano versioni su Node.js 24 (`configure-pages@v6`, `deploy-pages@v5`, `upload-artifact@v7`, `upload-pages-artifact@v5`).

## Limiti

- Nessuna prova su GPU fisiche, Safari o telefoni reali. I tempi per fotogramma misurati con SwiftShader, un renderer software, non rappresentano un dispositivo reale; la grafica che si adatta alleggerisce le immagini dove i fotogrammi restano lenti.
- Nessuna certificazione formale di accessibilità.
- Il replay dei comandi del renderer su EGL / OpenGL ES è stato eseguito l’ultima volta sulla 1.4.0: risultati e catture sono in `history-v1.4.0/`.
