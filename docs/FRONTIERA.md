# La frontiera

Dalla 3.2.0 il sito passa da una galassia a molte. La prima resta quella del catalogo (`content/catalogue.json`), con i suoi 125 pianeti. Le altre cinque formano la frontiera: Numerantia (matematica universitaria), Logimachina (informatica), Cogitastra (dati e IA), Quantumbra (quantum), Vallarcana (cybersecurity). I nomi sono parole latine inventate, uguali nelle due lingue; il registro ne scrive l'origine. Hanno stazioni al posto dei pianeti, quattro lezioni per stazione e nessuna prova con voto: la spiegazione viene prima.

## Il registro

`content/frontiera/index.json` elenca galassie, settori e 128 stazioni. Una stazione ha `id`, `titolo` e `lezioni`; finché l'elenco delle lezioni è vuoto la stazione resta fuori dalle pagine. Una lezione ha `id` (`<stazione>-<passo>`), `passo` da 1 a 4 (intuizione, formalismo, metodo, applicazioni), `titolo` e `file`. `src/frontiera/ammasso.js` legge il registro e risponde alle domande del sito: quale galassia ospita un'unità, quali stazioni sono pronte, quale indirizzo ha una lezione. I nomi inglesi stanno in `lingue/en/contenuti/frontiera/frontiera.json`.

Indirizzi, uguali nel sito 3D e nella versione leggera: `#/frontiera`, `#/frontiera?lab=circuiti`, `#/frontiera?lezione=autovalori-1&s=esercizi`.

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

Nella lettura la chiave lega tre cose: la riga dell'elenco, `\parte{chiave}{…}` nella formula e gli elementi della figura che hanno `"parte":"chiave"`. Toccandone una si accendono tutte.

In un esercizio, dentro `>>> soluzione`, le righe `---` dividono lo svolgimento in passi che si scoprono uno alla volta.

In testa al file, `applica` e `approfondisci` elencano le sezioni dei due livelli di lettura più alti; le altre appartengono al livello Base.

Le sezioni hanno sempre gli stessi nomi interni, in quest'ordine: `problema`, `idea`, `esperimento`, `formalismo`, `esempi`, `errori`, `esercizi`, `domande`, `sintesi`; `dimostrazione` è facoltativa. Una lezione ha cinque esercizi e tre domande. `tests/frontiera-lezioni.test.mjs` controlla tutto questo nelle due lingue, comprese formule, figure e risposte giuste uguali.

## I motori e i laboratori

I conti stanno in moduli puri, provati da `tests/frontiera-motori.test.mjs`:

- `calcolo.js`: frazioni e radici esatte, numeri complessi, matrici, autovalori 2×2, eliminazione di Gauss, scrittura in LaTeX;
- `automi.js`: automi finiti anche con ε, trasformazione in deterministico, automa minimo, macchine di Turing;
- `circuiti.js`: circuiti fino a otto qubit, ampiezze, sfera di Bloch, misure con seme, codice Qiskit. Il primo qubit è quello a sinistra nel ket, come in Nielsen-Chuang; Qiskit usa l'ordine opposto e il codice generato lo dice;
- `tracce.js`: sette funzioni ricorsive eseguite una mossa alla volta.

I laboratori in `src/frontiera/laboratori/` li disegnano in HTML e SVG. Ognuno esporta `crea(contenitore, configurazione)` e restituisce `{ chiudi }`; `indice.js` li elenca e li carica quando servono. Per aggiungerne uno servono il modulo, la voce nell'indice, i testi inglesi e i controlli in `tools/qa_frontiera_browser.py`.
