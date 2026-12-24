# La frontiera

Dalla 3.2.0 il sito passa da una galassia a molte. La prima resta quella del catalogo (`content/catalogue.json`), con i suoi 125 pianeti. Le altre cinque formano la frontiera: Numerantia (matematica universitaria), Logimachina (informatica), Cogitastra (dati e IA), Quantumbra (quantum), Vallarcana (cybersecurity). I nomi sono parole latine inventate, uguali nelle due lingue; il registro ne scrive l'origine. Hanno stazioni al posto dei pianeti, quattro lezioni per stazione e nessuna prova con voto: la spiegazione viene prima.

## Il registro

`content/frontiera/index.json` elenca galassie, settori e 128 stazioni. Una stazione ha `id`, `titolo` e `lezioni`; finché l'elenco delle lezioni è vuoto la stazione resta fuori dalle pagine. Una lezione ha `id` (`<stazione>-<passo>`), `passo` da 1 a 4 (intuizione, formalismo, metodo, applicazioni), `titolo` e `file`. `src/frontiera/ammasso.js` legge il registro e risponde alle domande del sito: quale galassia ospita un'unità, quali stazioni sono pronte, quale indirizzo ha una lezione. I nomi inglesi stanno in `lingue/en/contenuti/frontiera/frontiera.json`.

Indirizzi, uguali nel sito 3D e nella versione leggera: `#/frontiera` (l'ammasso; nella versione leggera l'elenco), `#/frontiera?vista=elenco`, `#/frontiera?galassia=quantum&stazione=qubit`, `#/frontiera?lab=circuiti`, `#/frontiera?lezione=autovalori-1&s=esercizi`. `luogo()` in `ammasso.js` dice quale voce vince quando ce n'è più d'una.

## L'ammasso e le mappe

Il sito 3D mostra sei galassie insieme, la prima e le cinque della frontiera, e una mappa per ciascuna delle cinque. Un solo codice le genera: `src/frontiera/forme.js` ha una funzione per forma (`stelle`), una per i posti delle stazioni (`posti`), una per la disposizione delle galassie sullo schermo (`griglia`) e una per la mappa piana (`mappa`). Una galassia nuova chiede una voce in ciascuna delle prime due. La forma di una stazione dice il suo stato: un anello acceso con quattro bracci, uno per lezione, che si riempiono con la lettura; un cerchio spento finché la stazione è in allestimento, cioè finché nel registro il suo elenco `lezioni` è vuoto.

`src/frontiera/scena.js` disegna le stelle e i segni sul canvas, muove la camera e dice che cosa c'è sotto il puntatore; si carica alla prima visita. Le stelle nascono un tratto di 40.000 per quadro e solo la galassia aperta ne tiene più di uno, fino a sei secondo la qualità grafica. `src/frontiera/pagina.js` mette la barra e il pannello ai lati della scena, con l'elenco delle stazioni per chi usa la tastiera o un lettore di schermo; nella versione leggera la stessa pagina mostra la mappa disegnata in SVG.

I livelli sono stazione, galassia, ammasso, sito: Esc, il pulsante ◂ e la rotella oltre il limite risalgono di uno. La prima galassia, allontanandosi oltre la distanza massima, lascia il posto all'ammasso. La frontiera riapre l'ultima galassia visitata (`preferences.galassia` nel diario), e dall'ingresso a qualunque lezione bastano tre tocchi: Frontiera, Elenco, lezione. `tests/frontiera-ammasso.test.mjs` prova forme, posti, disposizione e camera su undici schermi.

## Come si scrive una lezione

Un file in `content/frontiera/lezioni/` e la sua versione inglese nella stessa posizione di `lingue/en/contenuti/frontiera/lezioni/`. Il testo usa il dialetto del libro (`docs/LIBRO.md`) con questi blocchi in più, definiti in `src/frontiera/lezione.js`.

| Blocco | Contenuto |
|---|---|
| `::: problema Titolo` | la domanda che apre la lezione |
| `::: idea Titolo` | l'idea in lingua ordinaria |
| `::: laboratorio nome` | una riga JSON di configurazione, `---`, la guida per lo studente |
| `::: lettura Titolo` | una figura JSON facoltativa, `---`, una formula, poi righe `[chiave] $simbolo$ : significato` |
| `::: previsione Titolo` | domanda, alternative, `>>> esito` con la spiegazione |
| `::: domanda Titolo` | tre alternative `( ) testo \| perché`, con una sola `(x)` |

Fra tre apici inversi, con `python` oppure `cpp` e un titolo sulla stessa riga, si scrive un programma; dopo `>>> uscita` va ciò che stampa. `tests/frontiera-codice.test.mjs` lo esegue davvero nelle due lingue e confronta l'uscita, quindi un programma si cambia insieme al suo risultato. I programmi italiani e inglesi hanno la stessa struttura e nomi tradotti.

I rimandi `[testo](unit:autovalori-3)` portano a un'altra lezione, `[testo](unit:physics-28)` a un'unità della prima galassia; il collaudo rifiuta quelli che non esistono.

Nella lettura la chiave lega tre cose: la riga dell'elenco, `\parte{chiave}{…}` nella formula e gli elementi della figura che hanno `"parte":"chiave"`. Toccandone una si accendono tutte. Una forma con del testo dentro porta `"vuoto":true`, così resta un contorno colorato e la scritta si legge.

In un esercizio, dentro `>>> soluzione`, le righe `---` dividono lo svolgimento in passi che si scoprono uno alla volta.

In testa al file, `applica` e `approfondisci` elencano le sezioni dei due livelli di lettura più alti; le altre appartengono al livello Base.

Le sezioni hanno sempre gli stessi nomi interni, in quest'ordine: `problema`, `idea`, `esperimento`, `formalismo`, `esempi`, `errori`, `esercizi`, `domande`, `sintesi`; `dimostrazione` è facoltativa. Una lezione ha cinque esercizi e tre domande. `tests/frontiera-lezioni.test.mjs` controlla tutto questo nelle due lingue, comprese formule, figure e risposte giuste uguali. `tests/frontiera-conti.test.mjs` rifà con i motori i numeri che le lezioni affermano e apre ogni configurazione dei laboratori.

In fondo a ogni lezione compaiono la precedente e la seguente della stessa stazione; la pagina della frontiera raccoglie le lezioni per stazione e segna quelle lette.

## I motori e i laboratori

I conti stanno in moduli puri, provati da `tests/frontiera-motori.test.mjs`:

- `calcolo.js`: frazioni e radici esatte, numeri complessi, matrici, autovalori 2×2, eliminazione di Gauss, scrittura in LaTeX;
- `automi.js`: automi finiti anche con ε, trasformazione in deterministico, automa minimo, macchine di Turing;
- `circuiti.js`: circuiti fino a otto qubit, ampiezze, sfera di Bloch, misure con seme, codice Qiskit. Il primo qubit è quello a sinistra nel ket, come in Nielsen-Chuang; Qiskit usa l'ordine opposto e il codice generato lo dice;
- `bloch.js`: la sfera di Bloch, con le porte come rotazioni, le probabilità lungo un asse e la proiezione sullo schermo;
- `tracce.js`: sette funzioni ricorsive eseguite una mossa alla volta.

I laboratori in `src/frontiera/laboratori/` li disegnano in HTML e SVG. Ognuno esporta `crea(contenitore, configurazione)` e restituisce `{ chiudi }`; `indice.js` li elenca e li carica quando servono. Un laboratorio dentro una lezione si apre con una riga JSON. Oltre agli esempi già pronti:

- `autovettori`: `{"matrice":[[2,1],[1,2]],"angolo":15,"direzioni":true}`;
- `ricorsione`: `{"algoritmo":"potenza","valori":{"b":2,"e":13},"scelte":["potenza"]}`;
- `automi`: `{"esempio":"tornello","parola":"1100"}` oppure un automa scritto lì, `{"automa":{"alfabeto":"01","finali":["q1"],"delta":{"q0":{"0":"q0","1":["q0","q1"]},"q1":{}}},"parola":"01"}`, che parte dal primo stato dell'elenco;
- `circuiti`: `{"qubit":1,"porte":"H 0; P(pi/3) 0; H 0","strumenti":["ampiezze","misure"]}`;
- `bloch`: `{"theta":60,"phi":0}`, in gradi.

Per aggiungerne uno servono il modulo, la voce nell'indice, i testi inglesi e i controlli in `tools/qa_frontiera_browser.py`.
