# Collaudo GAIA 1.91.0

Eseguito il 6 dicembre 2026 sul ramo `feat/biblioteca-moduli-20261206`, costruito sopra `main` alla versione 1.90.0 (pull request #96), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 804 / 804 |
| Biblioteca dei moduli e segnali: catalogo, ricerca e filtri, collegamenti fra pianeti, percorsi e loro stile, stato e avanzamento, diario dei moduli recenti e da rivedere, colonne dei luoghi, sottotitoli della ricerca, collegamenti nell'app | `node --test tests/biblioteca.test.mjs` | 8 / 8 |
| Indice dei moduli aggiornato | `node scripts/moduli.mjs --check` | `content/moduli/index.json`, `content/moduli/ricerca.json` e `docs/MODULI.md` corrispondono ai file |
| Riferimenti e risorse | `node scripts/check.mjs` | 4257 / 4257 |
| Distribuzione `dist/` servita via HTTP | `node scripts/http_smoke.mjs` | 327 controlli |
| Flussi applicativi | `node tools/qa_application_curriculum.mjs` | 283 controlli |
| Atlante in Chromium | `python3 tools/qa_atlas_browser.py --root dist` | 23 controlli, 125 pianeti esplorabili, nessun errore WebGL |
| Biblioteca in Chromium | 1280 × 800 e 390 × 844: voce MODULI, 1206 moduli su 67 pianeti, ricerca «risonanza» (35 moduli), filtro per disciplina, apertura di un modulo con la sezione «Lo stesso concetto altrove» e i pulsanti «Da rivedere», Esc dal modulo alla biblioteca, dieci percorsi, avanzamento con un modulo recente e un esercizio da rivedere, «Vai al luogo» fino al Faro Riis del pianeta 25 | nessun errore di pagina |
| Segnali in Chromium | pianeta 25 a 1280 × 800, 900 × 700 e 390 × 844: avviso d'arrivo, pannello o pulsante dei segnali nella vista delle stazioni, «Segui i segnali», colonne, segni dorati, bussola, colonna spenta sul posto | 17 luoghi, 16 con colonna; 89 chiamate di disegno nelle stazioni e 104 nell'esplorazione a 1280 × 800 |

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; elenco dei moduli in `MODULI.md` e guida editoriale in `GUIDA_MODULI.md`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione aggiunge la biblioteca dei moduli, i collegamenti fra moduli di pianeti diversi, dieci percorsi tematici, l'avanzamento della lettura e i segnali dei luoghi dei moduli sulle superfici; è descritta nella sezione «Biblioteca dei moduli e segnali sui pianeti (1.91.0)» di `docs/GRAPHICS.md`. I contenuti dei moduli restano quelli della 1.90.0; si aggiungono i percorsi in `content/moduli/percorsi.json` e i sottotitoli per la ricerca in `content/moduli/ricerca.json`.

Collaudo precedente, 1.90.0 (6 dicembre 2026, ramo `feat/moduli-matematica-3-20261206`): 796 test Node, 4242 controlli di riferimenti e risorse, 322 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; moduli dei pianeti 24 e 25 in Chromium senza errori.

## Integrazione continua

Il workflow `.github/workflows/pages.yml` esegue su `main` test, controllo delle risorse, build, verifiche HTTP, interazioni reali dell’atlante e pubblicazione su GitHub Pages. Dal 22 novembre 2026, dopo la pull request #66, le pull request non avviano più il workflow, per ridurre il consumo di GitHub Actions. Ogni versione è collaudata in locale con gli stessi comandi prima di aprire la pull request, e l'esecuzione su `main` dopo l'unione resta la condizione per pubblicare. Il passo finale scarica dal sito pubblico `build-info.json` e il curriculum e verifica che corrispondano al commit appena pubblicato e ai corsi del curriculum, 125 dalla 1.26.0. L'ultima esecuzione su `main`, per l'unione della pull request #96 (`bf67a09`), è riuscita, con la verifica del sito pubblicato.

## Controllo del repository

- `main` ha un solo commit radice. Dei 100 rami presenti su GitHub con quello di questo collaudo, 99 sono interamente contenuti in `main`; l'unico con commit propri è il ramo di questo collaudo. Due rami senza pull request (`feat/accessible-atlas-20261115` e `feat/atlas-accessible-navigation-20261115`) puntano allo stesso commit, l’unione della pull request #3.
- Nessuna pull request o segnalazione aperta.
- Gli autori dei commit usano indirizzi noreply, di GitHub e di Anthropic.
- Due esecuzioni fallite nella storia di `main`, entrambe superate dai commit successivi: il primo tentativo di pubblicazione (`bacea5c`, errore in `configure-pages`) e l’unione della pull request #5 (`1d6c911`, verifica del sito pubblicato con un numero di versione fisso, corretta in `b7dc1e8`).
- Avvisi dell’integrazione continua sulla 1.20.0: quattro azioni giravano ancora su Node.js 20, deprecato. Nella 1.20.1 usano versioni su Node.js 24 (`configure-pages@v6`, `deploy-pages@v5`, `upload-artifact@v7`, `upload-pages-artifact@v5`).

## Limiti

- Nessuna prova su GPU fisiche, Safari o telefoni reali. I tempi per fotogramma misurati con SwiftShader, un renderer software, non rappresentano un dispositivo reale; la grafica che si adatta alleggerisce le immagini dove i fotogrammi restano lenti.
- Nessuna certificazione formale di accessibilità.
- Il replay dei comandi del renderer su EGL / OpenGL ES è stato eseguito l’ultima volta sulla 1.4.0: risultati e catture sono in `history-v1.4.0/`.
