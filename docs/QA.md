# Collaudo GAIA 3.6.0, probabilità

Eseguito il 24 dicembre 2026 sul ramo `feat/3.6.0-probabilita`, costruito sopra `main` (3.5.0 con la correzione del collaudo, pull request #141), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1071 / 1071 |
| Programmi delle lezioni eseguiti, uscite confrontate | `node --test tests/frontiera/codice.test.mjs` | 3 / 3 |
| Numeri delle lezioni rifatti con i motori, configurazioni dei laboratori | `node --test tests/frontiera/conti.test.mjs` | 12 / 12 |
| Motori dei laboratori, con probabilità e informazione | `node --test tests/frontiera/motori.test.mjs` | 12 / 12 |
| Formato delle 72 lezioni nelle due lingue, rimandi, tabelle | `node --test tests/frontiera/lezioni.test.mjs` | 7 / 7 |
| Frontiera in Chromium, nelle due lingue: quattordici laboratori, 72 lezioni sul telefono con tutto aperto, ammasso e mappe, sito 3D | `python3 tools/collaudo/frontiera.py` | 757 controlli |
| Riferimenti e risorse | `node scripts/check.mjs` | 5232 / 5232 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 377 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Traduzione inglese | `node scripts/lingua/stato.mjs` | 4.127.967 parole, 0 da tradurre |
| Edizione inglese in Chromium | `python3 tools/collaudo/inglese.py` | 48 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Avvio e ingresso in Chromium | `python3 tools/collaudo/ingresso.py` | 55 controlli |
| Console in Chromium | `python3 tools/collaudo/console.py` | 123 controlli |
| Versione leggera in Chromium | `python3 tools/collaudo/leggera.py` | 84 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 45 controlli |

I numeri di esempi, esercizi e domande sono stati rifatti con un calcolo indipendente in Python prima di entrare nelle lezioni. Le 72 domande
nuove sono state risolte una seconda volta da un elenco privo delle risposte: tutte coincidono. Restano da fare una rilettura umana delle
lezioni e una prova su telefoni veri.

# Collaudo GAIA 3.5.0, algebra lineare

Eseguito il 24 dicembre 2026 sul ramo `feat/3.5.0-algebra-lineare`, costruito sopra la 3.4.0 (pull request #139), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1065 / 1065 |
| Programmi delle lezioni eseguiti, uscite confrontate | `node --test tests/frontiera/codice.test.mjs` | 3 / 3 |
| Numeri delle lezioni rifatti con i motori, configurazioni dei laboratori | `node --test tests/frontiera/conti.test.mjs` | 9 / 9 |
| Motori dei laboratori, con eliminazione di Gauss e valori singolari | `node --test tests/frontiera/motori.test.mjs` | 9 / 9 |
| Formato delle 48 lezioni nelle due lingue, rimandi, tabelle | `node --test tests/frontiera/lezioni.test.mjs` | 7 / 7 |
| Frontiera in Chromium, nelle due lingue: nove laboratori, 48 lezioni sul telefono con tutto aperto, ammasso e mappe, sito 3D | `python3 tools/collaudo/frontiera.py` | 581 controlli |
| Riferimenti e risorse | `node scripts/check.mjs` | 5204 / 5204 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 377 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Traduzione inglese | `node scripts/lingua/stato.mjs` | 4.085.672 parole, 0 da tradurre |
| Edizione inglese in Chromium | `python3 tools/collaudo/inglese.py` | 48 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Avvio e ingresso in Chromium | `python3 tools/collaudo/ingresso.py` | 55 controlli |
| Console in Chromium | `python3 tools/collaudo/console.py` | 123 controlli |
| Versione leggera in Chromium | `python3 tools/collaudo/leggera.py` | 84 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 45 controlli |

Prima di entrare nelle lezioni i numeri di esempi, esercizi e domande sono stati rifatti con un sistema di calcolo simbolico
(218 verifiche), e le 96 domande sono state risolte una seconda volta da un elenco privo delle risposte: tutte coincidono. Restano da
fare una rilettura umana delle lezioni e una prova su telefoni veri.

# Collaudo GAIA 3.4.0, l'ammasso

Eseguito il 24 dicembre 2026 sul ramo `feat/3.4.0-ammasso`, costruito sopra la 3.3.0 (pull request #138), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1060 / 1060 |
| Forme, posti delle stazioni, disposizione su undici schermi, camera su quattro, livelli e ritorni | `node --test tests/frontiera/ammasso.test.mjs` | 6 / 6 |
| Frontiera in Chromium, nelle due lingue: ammasso e mappe, laboratori, lezioni, versione leggera e sito 3D | `python3 tools/collaudo/frontiera.py` | 437 controlli |
| Riferimenti e risorse | `node scripts/check.mjs` | 5192 / 5192 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 377 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Traduzione inglese | `node scripts/lingua/stato.mjs` | 4.027.614 parole, 0 da tradurre |
| Edizione inglese in Chromium | `python3 tools/collaudo/inglese.py` | 48 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Avvio e ingresso in Chromium | `python3 tools/collaudo/ingresso.py` | 55 controlli |
| Console in Chromium | `python3 tools/collaudo/console.py` | 123 controlli |
| Versione leggera in Chromium | `python3 tools/collaudo/leggera.py` | 84 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 45 controlli |

Le viste sono state guardate a 1600 × 900, 1366 × 768, 844 × 390 e 390 × 844, anche con il testo ingrandito. La macchina
del collaudo disegna senza scheda grafica: la fluidità dei voli su un telefono vero resta da provare. WebKit si prova alla
pubblicazione.

# Collaudo GAIA 3.3.0, quattro stazioni campione

Eseguito il 24 dicembre 2026 sul ramo `feat/3.3.0-stazioni-campione`, costruito sopra la 3.2.0 (pull request #137), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1054 / 1054 |
| Programmi delle lezioni eseguiti, uscite confrontate, stessi programmi nelle due lingue | `node --test tests/frontiera/codice.test.mjs` | 3 / 3 |
| Numeri delle lezioni rifatti con i motori, configurazioni dei laboratori | `node --test tests/frontiera/conti.test.mjs` | 6 / 6 |
| Registro, indirizzi, formato delle sedici lezioni nelle due lingue, rimandi | `node --test tests/frontiera/lezioni.test.mjs` | 7 / 7 |
| Frontiera in Chromium, nelle due lingue: sei laboratori, sedici lezioni sul telefono con tutto aperto, sito 3D | `python3 tools/collaudo/frontiera.py` | 326 controlli |
| Riferimenti e risorse | `node scripts/check.mjs` | 5181 / 5181 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 377 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Traduzione inglese | `node scripts/lingua/stato.mjs` | 4.027.481 parole, 0 da tradurre |
| Edizione inglese in Chromium | `python3 tools/collaudo/inglese.py` | 48 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Avvio e ingresso in Chromium | `python3 tools/collaudo/ingresso.py` | 55 controlli |
| Console in Chromium | `python3 tools/collaudo/console.py` | 123 controlli |
| Versione leggera in Chromium | `python3 tools/collaudo/leggera.py` | 84 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 45 controlli |

La prima corsa della console, a macchina carica, ha segnato un trascinamento mancato; ripetuta da sola è passata per intero.
Le 48 domande sono state risolte una seconda volta da un foglio senza le risposte, con 48 concordanze. Le pagine composte
sono state guardate a 1366 e a 390 pixel. WebKit si prova alla pubblicazione.

# Collaudo GAIA 3.2.0, il motore della frontiera

Eseguito il 23 e 24 dicembre 2026 sul ramo `feat/3.2.0-motore`, costruito sopra la 3.1.0 (pull request #136), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1045 / 1045 |
| Motori: frazioni, matrici, automi, macchine, circuiti, ricorsione, anche su casi casuali | `node --test tests/frontiera/motori.test.mjs` | 7 / 7 |
| Registro, indirizzi, formato delle lezioni nelle due lingue, conti della prima lezione | `node --test tests/frontiera/lezioni.test.mjs` | 7 / 7 |
| Frontiera in Chromium, nelle due lingue, su computer, telefono e sito 3D | `python3 tools/collaudo/frontiera.py` | 238 controlli |
| Riferimenti e risorse | `node scripts/check.mjs` | 5173 / 5173 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 377 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Edizione inglese in Chromium | `python3 tools/collaudo/inglese.py` | 48 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Avvio e ingresso in Chromium | `python3 tools/collaudo/ingresso.py` | 55 controlli |
| Console in Chromium | `python3 tools/collaudo/console.py` | 123 controlli |
| Versione leggera in Chromium | `python3 tools/collaudo/leggera.py` | 84 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 45 controlli |

I laboratori e la lezione sono stati guardati a 1366 × 900 e 390 × 844, e misurati a 320 pixel. WebKit si prova alla
pubblicazione.

# Collaudo GAIA 3.1.0, un'interfaccia che si legge

Eseguito il 23 dicembre 2026 sul ramo `feat/3.1.0-interfaccia`, costruito sopra la 3.0.0 (pull request #135), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1031 / 1031 |
| Fogli: 125 relazioni composte, scheda del quesito, elenco degli argomenti, quadro dello studio, fascia dei messaggi | `node --test tests/app/fogli.test.mjs` | 5 / 5 |
| Edizione inglese in Chromium, su computer e telefono | `python3 tools/collaudo/inglese.py` | 48 controlli |
| Riferimenti e risorse | `node scripts/check.mjs` | 5119 / 5119 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 377 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Avvio e ingresso in Chromium | `python3 tools/collaudo/ingresso.py` | 55 controlli |
| Console in Chromium | `python3 tools/collaudo/console.py` | 123 controlli |
| Versione leggera in Chromium | `python3 tools/collaudo/leggera.py` | 84 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 45 controlli |

Le 125 relazioni composte sono state confrontate una per una con la forma semplice del modello, su un foglio unico. Le
viste cambiate sono state guardate a 1440 × 900, 390 × 844, 844 × 390 e 820 × 1180. Su un telefono tenuto in orizzontale le
pagine di studio restano strette, e il sito continua a consigliare di girarlo. WebKit si prova alla pubblicazione.

# Collaudo GAIA 3.0.0, le due lingue

Eseguito il 22 dicembre 2026 sul ramo `feat/3.0.0-bilingue`, costruito sopra la 2.8.0 (pull request #134), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1025 / 1025 |
| Edizione inglese: lettore del codice, traduzioni complete, segnaposto, glifi, struttura dei contenuti e dei capitoli, pagine disegnate | `node --test tests/app/lingua.test.mjs` | 15 / 15 |
| Capitoli inglesi: ancore, figure, esercizi, rimandi e formule uguali all'originale | `node scripts/lingua/capitoli.mjs controlla` | 100 / 100 |
| Edizione inglese in Chromium, su computer e telefono: sedici viste, avvisi, cambio di lingua, diario comune | `python3 tools/collaudo/inglese.py` | 48 controlli |
| Riferimenti e risorse | `node scripts/check.mjs` | 5092 / 5092 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 377 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Avvio e ingresso in Chromium | `python3 tools/collaudo/ingresso.py` | 55 controlli |
| Console in Chromium | `python3 tools/collaudo/console.py` | 116 controlli |
| Versione leggera in Chromium | `python3 tools/collaudo/leggera.py` | 83 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 44 controlli |
| Versione leggera e sito 3D in WebKitGTK 2.52 | `xvfb-run -a python3 tools/collaudo/webkit.py` | 13 controlli |

Il controllo delle viste cerca nelle scritte le parole che compaiono soltanto nei testi italiani dell'interfaccia: trova
una frase dimenticata, e lascia alla lettura il giudizio sulla qualità dell'inglese. Le traduzioni sono state riviste dai
controlli automatici; la rilettura di un madrelingua resta da fare.

# Collaudo GAIA 2.8.0

Eseguito il 22 dicembre 2026 sul ramo `feat/2.7.0-ripasso`, che porta insieme la 2.7.0 e la 2.8.0, con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1011 / 1011 |
| Avvio: spirale della mappa, bracci accesi, fasi, barra accessibile | `node --test tests/app/avvio.test.mjs` | 4 / 4 |
| Ingresso: tredici schermi, tre misure del testo, azioni, camera, lettore di schermo | `node --test tests/app/ingresso.test.mjs` | 5 / 5 |
| Avvio e ingresso in Chromium, a 1440 × 900, 390 × 844 e 844 × 390, con un file mancante | `python3 tools/collaudo/ingresso.py` | 55 controlli |
| Riferimenti e risorse | `node scripts/check.mjs` | 4474 / 4474 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 363 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Console in Chromium | `python3 tools/collaudo/console.py` | 116 controlli |
| Versione leggera in Chromium | `python3 tools/collaudo/leggera.py` | 83 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 44 controlli |
| Versione leggera e sito 3D in WebKitGTK 2.52 | `xvfb-run -a python3 tools/collaudo/webkit.py` | 13 controlli |

L'avvio scarica due file e 32 kilobyte più di prima, su 37,5 megabyte. Su una macchina senza scheda grafica, con sei
aperture per parte, la mediana fino al sito pronto passa da 3,3 a 3,9 secondi: il disegno della galassia pesa sul
processore, e per questo in quel caso l'animazione si ferma. Su una scheda grafica vera la misura resta da fare, come
la prova su un telefono.

# Collaudo GAIA 2.7.0

Eseguito il 22 dicembre 2026 sul ramo `feat/2.7.0-ripasso`, costruito sopra la 2.6.0 (pull request #133), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 1002 / 1002 |
| Prova condivisa, impronta, fogli, codice QR, diario fra due schede | `node --test tests/app/leggera.test.mjs` | 10 / 10 |
| Figure nei moduli: scelte, calcoli, didascalie, SVG presenti | `node --test tests/didattica/figure-moduli.test.mjs` | 4 / 4 |
| Indici aggiornati | `node scripts/indici/quiz-modelli.mjs --check`, `node scripts/indici/ricerca.mjs --check`, `node scripts/indici/moduli.mjs --check`, `node scripts/documenti/varieta-moduli.mjs --check` | i file corrispondono al codice |
| Segni accostati, coefficienti unitari, testo e spiegazione | `node tools/collaudo/segni-quiz.mjs` | nessuno |
| Riferimenti e risorse, nessun Canvas 2D e nessun file di carattere | `node scripts/check.mjs` | 4463 / 4463 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 363 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Console in Chromium: figure, STUDIA, PADRONANZA, RECUPERO, ripresa con la rete lenta, DOCENTE | `python3 tools/collaudo/console.py` | 116 controlli |
| Versione leggera e pagina del docente in Chromium, a 1280 × 900 e 390 × 844 | `python3 tools/collaudo/leggera.py` | 83 controlli |
| Versione leggera, pagina del docente e sito 3D in WebKitGTK 2.52 | `xvfb-run -a python3 tools/collaudo/webkit.py` | 13 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 44 controlli |

Oltre alle suite, una passata unica ha aperto l'elenco dei moduli di tutte le 125 unità nella versione leggera e ha
composto un quesito per ciascuno dei 2598 modelli a 390 pixel di larghezza: nessun errore di TeX, nessun comando rimasto
nel testo, nessun quesito più largo dello schermo. I codici QR sono stati letti con ZXing in 67 lunghezze fra 1 e 2300
caratteri, tutte esatte; OpenCV ne legge 53, perché sui codici grandi il suo lettore si ferma. axe 4.14 non segnala
violazioni nelle pagine della versione leggera, tranne una cella d'intestazione che contiene soltanto una formula, che
il lettore di schermo trova in MathML.

Le 394 figure portate nei moduli sono state rilette a campione, oltre duecento coppie di didascalia e sezione, fra cui
tutte quelle con il punteggio più basso: ne sono uscite undici, per didascalie generiche, etichette sovrapposte o
sezioni poco pertinenti. Le 25 figure di matematica confrontano i propri calcoli con i numeri del testo prima di
disegnare.

L'avvio del sito 3D scarica gli stessi file di prima più due moduli di codice: 255 richieste e 37,58 megabyte, contro 253
e 37,56. WebKitGTK condivide con Safari il motore delle pagine; una prova su iPhone resta da fare.

# Collaudo GAIA 2.6.0

Eseguito il 21 dicembre 2026 sul ramo `feat/2.6.0-biologia`, costruito sopra la 2.5.0 (pull request #132), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 976 / 976 |
| Banche: forma, estrazioni verificate, riserva, copertura dei concetti, articoli davanti ai numeri | `node --test tests/quiz/quiz-modelli.test.mjs` | 9 / 9 |
| Comandi delle banche convertiti in simboli | `node --test tests/quiz/testo.test.mjs` | 6 / 6 |
| Scelta della prova con la biologia accesa | `node --test tests/quiz/scelta.test.mjs` | 6 / 6 |
| Indici aggiornati | `node scripts/indici/quiz-modelli.mjs --check`, `node scripts/indici/ricerca.mjs --check`, `node scripts/indici/moduli.mjs --check`, `node scripts/documenti/varieta-moduli.mjs --check` | i file corrispondono al codice |
| Segni accostati, coefficienti unitari, testo e spiegazione | `node tools/collaudo/segni-quiz.mjs` | nessuno |
| Riferimenti e risorse, nessun Canvas 2D e nessun file di carattere | `node scripts/check.mjs` | 4425 / 4425 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 363 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Console in Chromium, a 1600 × 1000 e 390 × 844, con le quattro discipline accese | `python3 tools/collaudo/console.py` | 92 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 44 controlli |
| Risultato in PDF di prove di biologia | `qpdf --check`, `pdffonts`, `pdftotext` su prove di quaranta quesiti della disciplina e delle unità 24 e 33 | nessun errore; Helvetica, Helvetica-Bold e Symbol per riferimento |

Ogni banca di biologia è stata chiusa singolarmente: estrazioni valide per ogni modello, nessuna alternativa con
quattro o più decimali, nessuna alternativa mostrata come zero, spiegazioni di almeno venti caratteri, nessuna
costruzione vietata dalle regole di stile e tutti i concetti della carta coperti. Una scansione di quattrocento
estrazioni per modello non trova più articoli in disaccordo con il numero che segue. I risultati in PDF di quaranta
quesiti occupano quattordici pagine e circa 55 kilobyte.

# Collaudo GAIA 2.5.0

Eseguito il 21 dicembre 2026 sul ramo `feat/2.5.0-terminale`, costruito sopra la 2.4.0 (pull request #131), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 976 / 976 |
| Console: comandi, mappa, barra di stato, scorrimento, risultato in PDF | `node --test tests/quiz/terminale.test.mjs tests/quiz/vista.test.mjs tests/quiz/mappa.test.mjs tests/quiz/referto.test.mjs` | 34 / 34 |
| Formule in testo semplice, comandi delle banche convertiti | `node --test tests/quiz/testo.test.mjs` | 6 / 6 |
| Indici aggiornati | `node scripts/indici/quiz-modelli.mjs --check`, `node scripts/indici/ricerca.mjs --check`, `node scripts/indici/moduli.mjs --check`, `node scripts/documenti/varieta-moduli.mjs --check` | i file corrispondono al codice |
| Segni accostati, coefficienti unitari, testo e spiegazione | `node tools/collaudo/segni-quiz.mjs` | nessuno |
| Riferimenti e risorse, nessun Canvas 2D e nessun file di carattere | `node scripts/check.mjs` | 4425 / 4425 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 363 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Console in Chromium, a 1600 × 1000 e 390 × 844: mappa, salto a un quesito, correzione, rotella, trascinamento, Inizio, pastiglia del fondo, PDF scaricato | `python3 tools/collaudo/console.py` | 92 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 44 controlli |
| Risultato in PDF: struttura e caratteri | `qpdf --check`, `pdffonts`, `pdftotext` su prove di quaranta quesiti di matematica, fisica e chimica | nessun errore; Helvetica, Helvetica-Bold e Symbol per riferimento |

Il risultato in PDF di una prova di venti quesiti scaricato da Chromium pesa 27 kilobyte per otto pagine; quelli di
quaranta quesiti composti in Node fra 50 e 53 kilobyte per quattordici pagine. Le pagine sono state lette anche come
immagini, a 100 punti per pollice, per controllare margini, alternative segnate e simboli della matematica.

# Collaudo GAIA 2.4.0

Eseguito il 21 dicembre 2026 sul ramo `feat/2.4.0-chimica`, costruito sopra la 2.3.0 (pull request #130), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 966 / 966 |
| Modelli parametrici: estrazioni verificate, riserva, concetti coperti, pianeta di ogni banca | `node --test tests/quiz/quiz-modelli.test.mjs` | 9 / 9 |
| Banche di matematica, fisica e chimica | `node scripts/indici/quiz-modelli.mjs --check` | 90 banche, 1564 modelli, 10.814.635 quesiti |
| Indici aggiornati | `node scripts/indici/ricerca.mjs --check`, `node scripts/indici/moduli.mjs --check`, `node scripts/documenti/varieta-moduli.mjs --check` e `node scripts/indici/quiz-modelli.mjs --check` | i file corrispondono al codice |
| Segni accostati, coefficienti unitari, testo e spiegazione | `node tools/collaudo/segni-quiz.mjs` | nessuno |
| Riferimenti e risorse | `node scripts/check.mjs` | 4417 / 4417 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 362 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Console e scelta della prova in Chromium, a 1600 × 1000 e 390 × 844 | `python3 tools/collaudo/console.py` | 68 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 44 controlli |

Ogni banca di chimica è passata, appena scritta, per gli stessi controlli: tutti i concetti della carta coperti,
almeno venti varianti valide per modello e novecento per banca, cinque alternative distinte a ogni estrazione, nessuna
alternativa con quattro o più cifre decimali e nessun motivo d'errore più corto di venti caratteri.

# Collaudo GAIA 2.3.0

Eseguito il 20 dicembre 2026 sul ramo `feat/2.3.0-scelta`, costruito sopra la 2.2.0 (pull request #129), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 965 / 965 |
| Scelta della prova: discipline, caselle, avanzati, ambito, elenco di unità nel diario e nell'indirizzo | `node --test tests/quiz/scelta.test.mjs` | 6 / 6 |
| Riferimenti e risorse | `node scripts/check.mjs` | nessun errore |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 362 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Console e scelta della prova in Chromium, a 1600 × 1000 e 390 × 844 | `python3 tools/collaudo/console.py` | 68 controlli |
| Coerenza del sito in Chromium | `python3 tools/collaudo/coerenza.py` | 44 controlli |

I dodici controlli nuovi della console percorrono la scelta con tocchi veri, sulle due misure: la pagina si apre
sulla scelta, le discipline sono quattro e la biologia è spenta, due caselle di fisica prese a mano danno l'ambito
`physics-02,physics-07`, la prova che parte ha quaranta quesiti presi soltanto da quelle due unità, e `SCEGLI` riapre
la scelta come era stata lasciata. Sul telefono il collaudo sfoglia le pagine finché la casella compare.

# Collaudo GAIA 2.2.0

Eseguito il 20 dicembre 2026 sul ramo `feat/2.2.0-fisica`, costruito sopra la 2.1.0 (pull request #128), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 959 / 959 |
| Pioggia di glifi: seme ripetibile, celle dentro la griglia, rientro dall'alto, diradamento | `node --test tests/pioggia.test.mjs` | 4 / 4 |
| Vista della console, comandi, scena dentro il sito | `node --test tests/quiz/vista.test.mjs tests/quiz/terminale.test.mjs tests/quiz/console.test.mjs` | 29 / 29 |
| Modelli parametrici: ogni estrazione verificata, testo e spiegazione al loro posto | `node --test tests/quiz/quiz-modelli.test.mjs` | 8 / 8 |
| Banche di fisica e chimica: concetti coperti, riserva, distrattori distinti | `node scripts/indici/quiz-modelli.mjs --check` | 66 banche, 1084 modelli, 9.183.011 quesiti |
| Indici aggiornati | `node scripts/indici/ricerca.mjs --check`, `node scripts/indici/moduli.mjs --check`, `node scripts/documenti/varieta-moduli.mjs --check` e `node scripts/indici/quiz-modelli.mjs --check` | i file corrispondono al codice |
| Segni accostati e coefficienti unitari nei modelli | `node tools/collaudo/segni-quiz.mjs` | nessuno |
| Riferimenti e risorse | `node scripts/check.mjs` | 4410 / 4410 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 361 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Console delle simulazioni in Chromium, sorgenti e distribuzione, a 1600 × 1000 e 390 × 844 | `python3 tools/collaudo/console.py` | 56 controlli |
| Coerenza del sito in Chromium, barra e benvenuto compresi | `python3 tools/collaudo/coerenza.py` | 44 controlli |

I sei controlli nuovi della console riguardano la scena: la pioggia di glifi gira sulla stessa griglia del testo,
quindi nessun glifo cade dove una riga è scritta; la telescrivente arriva in fondo al referto entro un secondo e
mezzo; il referto resta dentro la sua cornice. Passano alle due misure, sui sorgenti e sulla cartella `dist/`.

Le quaranta banche di fisica sono verificate una per una: il generatore estrae quattromila volte da ciascun modello,
scarta i parametri che violano i vincoli e conta le estrazioni valide, quindi un modello entra nel registro soltanto
se ne regge almeno venti e una banca soltanto se la sua riserva supera i novecento quesiti. Per ogni estrazione la
verifica indipendente si annulla sulla risposta, le cinque alternative restano distinte come valore e come testo, i
numeri non portano più di due decimali e la spiegazione di ciascun distrattore nomina l'errore da cui nasce. Il
controllo della copertura confronta i concetti citati dai modelli con quelli dichiarati dalla carta editoriale
dell'unità: tutte e quaranta le unità li coprono per intero, e così la prima unità di chimica.

I quattro controlli nuovi della coerenza seguono la strada che porta alle prove: la barra del sito offre la voce
SIMULAZIONI su ogni pagina, il menù del telefono la ripete, il benvenuto mette la prova fra le sue scelte e la prova
di una unità esce con venti quesiti. La console ne guadagna sei: la prova parte senza scadenza e con il suo tempo
indicativo, e i comandi UNITA e DISCIPLINE spiegano le due strade con i codici delle unità e i nomi delle materie.

# Collaudo GAIA 2.1.0

Eseguito il 20 dicembre 2026 sul ramo `feat/2.1.0-quiz`, costruito sopra la 2.0.0 (pull request #127), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 954 / 954 |
| Modelli parametrici: segnaposti, estrazioni, riserva, numeri puliti, copertura dei concetti | `node --test tests/quiz/quiz-modelli.test.mjs` | 7 / 7 |
| Simulazioni: composizione, giri, punteggio, ripasso | `node --test tests/quiz/simulazione.test.mjs` | 11 / 11 |
| Console: comandi, cronometro, ripresa dal diario | `node --test tests/quiz/terminale.test.mjs` | 13 / 13 |
| Testo delle formule, vista a spaziatura fissa, caricamento delle banche, scena dentro il sito | `node --test tests/quiz/testo.test.mjs tests/quiz/vista.test.mjs tests/quiz/banche.test.mjs tests/quiz/console.test.mjs` | 26 / 26 |
| Dispensa nuova: pagine, lezioni e quesiti verificati sul PDF distribuito | `node --test tests/didattica/content.test.mjs` | 12 / 12 |
| Segni accostati e coefficienti unitari nei modelli | `node tools/collaudo/segni-quiz.mjs` | nessuno |
| Indici aggiornati | `node scripts/indici/ricerca.mjs --check`, `node scripts/indici/moduli.mjs --check`, `node scripts/documenti/varieta-moduli.mjs --check` e `node scripts/indici/quiz-modelli.mjs --check` | i file corrispondono al codice |
| Riferimenti e risorse | `node scripts/check.mjs` | 4381 / 4381 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 360 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Console delle simulazioni in Chromium, sorgenti e distribuzione, a 1600 × 1000 e 390 × 844 | `python3 tools/collaudo/console.py` | 42 controlli |
| Coerenza del sito in Chromium: pagine della dispensa, entrate e uscite della console, verifica, taccuino e ricerca | `python3 tools/collaudo/coerenza.py` | 40 controlli |

La console in Chromium sostiene una prova intera: apre la pagina, chiede l'aiuto, avvia la simulazione, risponde alle cinque lettere, consegna, legge il referto, ripassa un errore, controlla che l'indirizzo porti la prova e che il diario ne conservi l'esito, poi ricarica la pagina e verifica che la prova aperta riprenda dal quesito giusto, ricostruita dal seme. Controlla anche la divisione fra le due parti della dispensa, cioè che gli ambiti elenchino le sole unità di base finché `AVANZATI` non aggiunge la parte seconda, e che toccare un'alternativa registri la risposta e passi al quesito seguente. Gli stessi quarantadue controlli passano sui sorgenti e sulla cartella `dist/`. `tools/collaudo/anteprime_quiz.py` raccoglie le schermate delle pagine dei quiz alle due misure.

Il controllo di coerenza percorre il sito come uno studente, alle due misure: apre la scheda di un'unità, ne apre la
dispensa e verifica che la pagina sia la prima del capitolo, avvia da lì la simulazione dell'unità e torna indietro,
riapre la console dal catalogo e trova la prova lasciata aperta, controlla che la verifica di «Funzioni» e il taccuino
si aprano ancora e che la ricerca trovi le venticinque unità di matematica, senza un errore in console.

I modelli sono descritti in `QUIZ_MODELLI.md` e la console in `SIMULAZIONI.md`.

La dispensa «Matematica di base» è quella della versione 1.0 r2 del 17 dicembre 2026, presa dalla repository dei sorgenti (`marzione00/UniOn_Math`, `edizione/libro.pdf`, impronta `a42d3a3e…`): 793 pagine rigenerate, pagine delle unità, delle lezioni e dei quesiti rimappate e verificate sul documento stesso.

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`.

Collaudo precedente, 2.0.0 (19 dicembre 2026, ramo `feat/2.0.0-collaudo-moduli`): 891 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; collaudo del programma dei moduli, misure di varietà e guida per il docente.

# Collaudo GAIA 2.0.0

Eseguito il 19 dicembre 2026 sul ramo `feat/2.0.0-collaudo-moduli`, costruito sopra la 1.117.0 (pull request #126), con Node.js 22.

| Controllo | Comando | Risultato |
|---|---|---:|
| Test Node | `node --test tests/*.test.mjs` | 891 / 891 |
| Moduli: tipi e famiglie, soglie dei centoventicinque pianeti con moduli, intestazioni e segnaposti, esercizi, luoghi, rimandi al libro, stile, caratteri di controllo, frasi ripetute fra pianeti, indice e documento | `node --test tests/didattica/moduli.test.mjs` | 15 / 15 |
| Collaudo della serie: misure di varietà, numeri del riassunto, sedici percorsi tematici, pagine della serie e della guida | `node --test tests/didattica/collaudo-moduli.test.mjs` | 4 / 4 |
| Indici aggiornati | `node scripts/indici/ricerca.mjs --check`, `node scripts/indici/moduli.mjs --check` e `node scripts/documenti/varieta-moduli.mjs --check` | i file corrispondono al codice |
| Riferimenti e risorse | `node scripts/check.mjs` | 4360 / 4360 |
| Distribuzione `dist/` servita via HTTP | `node scripts/controlli/distribuzione.mjs` | 350 controlli |
| Flussi applicativi | `node tools/collaudo/applicazione.mjs` | 283 controlli |
| Atlante in Chromium con WebGL 2 | `python3 tools/collaudo/atlas.py --root dist` | 23 controlli |
| Moduli e percorsi in Chromium | biblioteca dei moduli e apertura di moduli di «Equilibrio chimico» (pianeta 69) e «Linguaggio e ragionamento matematico» (pianeta 1) a 1280 × 800, di «Biofirme e falsi positivi» (pianeta 108) e «Tecnofirme, SETI ed equazione di Drake» (pianeta 110) a 390 × 844, più la pagina dei percorsi tematici alle due misure: nessun segnaposto irrisolto, formule rese, nessun errore in console | 6 casi |

Le misure di eterogeneità sono in `VARIETA_MODULI.md`, la pagina della serie in `MODULI_PROGRAMMA.md` e la guida per il docente in `GUIDA_DOCENTE_MODULI.md`.

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; elenco dei moduli in `MODULI.md` e guida editoriale in `GUIDA_MODULI.md`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`.

La versione chiude il programma dei moduli didattici con il collaudo della serie, le misure di varietà, la guida per il docente e sei percorsi tematici di chimica e biologia; è descritta nella sezione «Collaudo del programma dei moduli» di `GRAFICA.md`.

Collaudo precedente, 1.117.0 (19 dicembre 2026, ramo `feat/1.117.0-biologia-5`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; quinto lotto dei moduli di biologia, che completa il volume.

Collaudo precedente, 1.116.0 (19 dicembre 2026, ramo `feat/1.116.0-biologia-4`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; quarto lotto dei moduli di biologia.

Collaudo precedente, 1.115.0 (19 dicembre 2026, ramo `feat/1.115.0-biologia-3`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; terzo lotto dei moduli di biologia.

Collaudo precedente, 1.114.0 (16 dicembre 2026, ramo `feat/1.114.0-biologia-2`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; secondo lotto dei moduli di biologia.

Collaudo precedente, 1.113.0 (16 dicembre 2026, ramo `feat/1.113.0-biologia-1`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; primo lotto dei moduli di biologia.

Collaudo precedente, 1.112.0 (16 dicembre 2026, ramo `feat/1.112.0-chimica-3`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; terzo lotto dei moduli di chimica, che completa le venticinque unità della disciplina.

Collaudo precedente, 1.111.0 (16 dicembre 2026, ramo `feat/1.111.0-chimica-2`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; secondo lotto dei moduli di chimica.

Collaudo precedente, 1.110.0 (15 dicembre 2026, ramo `feat/1.110.0-chimica-1`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; primo lotto dei moduli di chimica.

Collaudo precedente, 1.109.0 (15 dicembre 2026, ramo `fix/1.109.0-fase5`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; copertura dichiarata e rimandi del libro in Chromium.

Collaudo precedente, 1.108.0 (15 dicembre 2026, ramo `fix/1.108.0-fase4`): 887 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi; libro di fisica e prerequisiti.

Collaudo precedente, 1.107.0 (15 dicembre 2026, ramo `fix/1.107.0-fase3`): 886 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; missioni e laboratori in Chromium.

Collaudo precedente, 1.106.0 (15 dicembre 2026, ramo `fix/1.106.0-fase2`): 886 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; navigazione provata in Chromium.

Collaudo precedente, 1.105.0 (15 dicembre 2026, ramo `fix/1.105.0-fase1`): 884 test Node, 4360 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; laboratori dei segni, di Daisyworld e delle funzioni provati in Chromium.

Collaudo precedente, 1.104.3 (15 dicembre 2026, ramo `fix/dispositivi-20261215`): 875 test Node, 4356 controlli di riferimenti e risorse, 350 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; prove su un computer vero, su WebKit e con i profili di dispositivi di Chrome.

Log: `TEST_NODE.log`, `CHECK.log`, `BUILD.log`, `CHECK.json`, `HTTP_SMOKE.json`; elenco dei moduli in `MODULI.md` e guida editoriale in `GUIDA_MODULI.md`; misure in `ARRIVO.md`, `PRESTAZIONI_MONDI.md` e `VARIETA_MONDI.md`, la serie in `MONDI_APERTI.md`, il meteo dei pianeti in `METEO.md`, luoghi minori in `LUOGHI_MINORI.md`, luoghi rari in `LUOGHI_RARI.md`, siti e storie in `SITI.md`, biomi e loro vita in `BIOMI.md`, modelli dei mondi in `CATALOGO_MONDI.md`.

La versione dà a ogni pagina il ritorno alla vista da cui è stata aperta, con la camminata, il volo e l'incrociatore dove erano. I contenuti didattici restano quelli della 1.103.0. La prova su una scheda grafica vera resta da fare a mano: il collaudo automatico usa un rendering software.

Collaudo precedente, 1.104.2 (8 dicembre 2026, ramo `fix/indietro-20261208`): 872 test Node, 4354 controlli di riferimenti e risorse, 349 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; ritorno da ogni pagina alla vista di partenza in Chromium senza errori.

Collaudo precedente, 1.104.1 (8 dicembre 2026, ramo `fix/attracco-ritorno-20261208`): 872 test Node, 4354 controlli di riferimenti e risorse, 349 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; ritorno all'incrociatore attraccato o in volo in Chromium senza errori.

Collaudo precedente, 1.104.0 (8 dicembre 2026, ramo `feat/tasti-1-20261208`): 870 test Node, 4354 controlli di riferimenti e risorse, 349 controlli HTTP, 283 flussi applicativi, 23 controlli dell'atlante; tasti sui pulsanti, guida e percorsi da tastiera in Chromium senza errori; prova di navigazione come nuovo utente con un agente separato.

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
