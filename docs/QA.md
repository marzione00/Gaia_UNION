# Collaudo GAIA 1.86.0

Eseguito il 30 novembre 2026 sul ramo `feat/moduli-fisica-4-20261130`, costruito sopra `main` alla versione 1.85.0 (pull request #91), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 796 / 796 |
| Moduli: tipi e famiglie, soglie dei trentasei pianeti con moduli, intestazioni e segnaposti, esercizi, luoghi, rimandi al libro, stile, caratteri di controllo, frasi ripetute fra pianeti, indice e documento, calcoli, vista nell'app | `node --test tests/moduli.test.mjs` | 11 / 11 |
| Indice dei moduli aggiornato | `node scripts/moduli.mjs --check` | `content/moduli/index.json` e `docs/MODULI.md` corrispondono ai file |
| Riferimenti e risorse | `node scripts/check.mjs` | 4242 / 4242 |
| Distribuzione `dist/` servita via HTTP | `node scripts/http_smoke.mjs` | 322 controlli |
| Flussi applicativi | `node tools/qa_application_curriculum.mjs` | 283 controlli |
| Atlante in Chromium | `python3 tools/qa_atlas_browser.py --root dist` | 23 controlli, 125 pianeti esplorabili, nessun errore WebGL |
| Moduli in Chromium | superficie di «Particelle cariche nei campi magnetici» (pianeta 117) a 1280 × 800 e di «Correnti, dipoli e dinamo dei pianeti» (pianeta 118) a 390 × 844: pulsante MODULI DEL PIANETA, elenco, apertura di un capitolo di campo, lettura a metà pagina, Esc dal modulo all'elenco e dall'elenco alla scena | 18 moduli per pianeta, numeri e nomi del pianeta nel testo, formule composte, fonti senza sintassi di collegamento, nessun errore di pagina |

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; elenco dei moduli in `MODULI.md` e guida editoriale in `GUIDA_MODULI.md`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione aggiunge i moduli di otto pianeti di fisica, da «Onde elettromagnetiche e pressione della luce» a «Correnti, dipoli e dinamo dei pianeti», e corregge i nomi degli insediamenti scritti due volte in ventidue moduli già pubblicati; è descritta nella sezione «Moduli di fisica, quarto lotto (1.86.0)» di `docs/GRAPHICS.md`. Il codice dell'app, del mondo e della scena resta quello della 1.85.0, a parte il numero di versione; cambiano i contenuti in `content/moduli/`, l'indice generato e la documentazione. I fatti storici e scientifici citati nei moduli sono stati verificati sulle fonti indicate o su fonti pubbliche controllate durante la scrittura.

Collaudo precedente, 1.85.0 (30 novembre 2026, ramo `feat/moduli-fisica-3-20261129`): 796 test Node, 4242 controlli di riferimenti e risorse, 322 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; moduli dei pianeti 46 e 50 in Chromium senza errori.

## Integrazione continua

Il workflow `.github/workflows/pages.yml` esegue su `main` test, controllo delle risorse, build, verifiche HTTP, interazioni reali dell’atlante e pubblicazione su GitHub Pages. Dal 22 novembre 2026, dopo la pull request #66, le pull request non avviano più il workflow, per ridurre il consumo di GitHub Actions. Ogni versione è collaudata in locale con gli stessi comandi prima di aprire la pull request, e l'esecuzione su `main` dopo l'unione resta la condizione per pubblicare. Il passo finale scarica dal sito pubblico `build-info.json` e il curriculum e verifica che corrispondano al commit appena pubblicato e ai corsi del curriculum, 125 dalla 1.26.0. L'ultima esecuzione su `main`, per l'unione della pull request #91 (`1d61b0a`), è riuscita, con la verifica del sito pubblicato.

## Controllo del repository

- `main` ha un solo commit radice. Dei 95 rami presenti su GitHub con quello di questo collaudo, 94 sono interamente contenuti in `main`; l'unico con commit propri è il ramo di questo collaudo. Due rami senza pull request (`feat/accessible-atlas-20261115` e `feat/atlas-accessible-navigation-20261115`) puntano allo stesso commit, l’unione della pull request #3.
- Nessuna pull request o segnalazione aperta.
- Gli autori dei commit usano indirizzi noreply, di GitHub e di Anthropic.
- Due esecuzioni fallite nella storia di `main`, entrambe superate dai commit successivi: il primo tentativo di pubblicazione (`bacea5c`, errore in `configure-pages`) e l’unione della pull request #5 (`1d6c911`, verifica del sito pubblicato con un numero di versione fisso, corretta in `b7dc1e8`).
- Avvisi dell’integrazione continua sulla 1.20.0: quattro azioni giravano ancora su Node.js 20, deprecato. Nella 1.20.1 usano versioni su Node.js 24 (`configure-pages@v6`, `deploy-pages@v5`, `upload-artifact@v7`, `upload-pages-artifact@v5`).

## Limiti

- Nessuna prova su GPU fisiche, Safari o telefoni reali. I tempi per fotogramma misurati con SwiftShader, un renderer software, non rappresentano un dispositivo reale; la grafica che si adatta alleggerisce le immagini dove i fotogrammi restano lenti.
- Nessuna certificazione formale di accessibilità.
- Il replay dei comandi del renderer su EGL / OpenGL ES è stato eseguito l’ultima volta sulla 1.4.0: risultati e catture sono in `history-v1.4.0/`.
