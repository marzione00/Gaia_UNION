# Guida editoriale dei quiz a risposta multipla

Questa guida fissa le regole con cui si scrivono le banche di quesiti a risposta multipla delle unità e delle discipline. L'elenco delle banche scritte, con i numeri di ciascuna, è in `docs/generati/QUIZ.md`, generato da `node scripts/indici/quiz.mjs`; `tests/quiz/quiz.test.mjs` controlla le regole misurabili.

## Che cosa sono

I quesiti hanno il formato dei test di ammissione universitari: consegna breve, cinque alternative con una sola risposta corretta, nessun passaggio da scrivere. Affiancano l'autovalutazione dei moduli, che chiede invece risposte aperte con lo svolgimento, e servono alla verifica rapida e all'allenamento al tempo.

| Banca | Dove | Quesiti |
|---|---|---:|
| Unità | `content/quizzes/<unità>.json`, una per ciascuno dei 125 pianeti con moduli | 30 |
| Disciplina | `content/quizzes/materia-<disciplina>.json`, una per materia | 60 |

La banca di un'unità resta dentro l'argomento di quell'unità. La banca di una disciplina attraversa le sue unità e dichiara in ogni quesito quali unità servono per rispondere, quindi vale come verifica complessiva di fine percorso.

`content/quizzes/math-c08.json` viene dal corso a stampa, ha quattro alternative e resta fuori da questo programma: lo script la esclude e un test ne controlla il formato proprio.

## Il punteggio

Una risposta corretta vale un punto, una omessa zero e una errata meno un quarto di punto. La penalità rende conveniente omettere una risposta quando si può escludere meno di una alternativa su quattro, e questo va detto a chi si allena.

## Come è fatto un quesito

| Campo | Contenuto |
|---|---|
| `id` | identificativo progressivo, nella forma `<banca>-01` |
| `prompt` | la consegna, con le formule fra `\(` e `\)` |
| `options` | cinque alternative con identificativo da `A` a `E` |
| `correctOptionId` | l'alternativa corretta |
| `explanation` | la via più breve alla risposta, con i passaggi |
| `distractors` | una spiegazione per ciascuna delle quattro alternative errate |
| `topic` | l'argomento preciso dentro l'unità |
| `difficulty` | `base`, `media` oppure `alta` |
| `seconds` | il tempo suggerito, da 30 a 300 secondi |
| `units` | soltanto nelle banche di disciplina, le unità che il quesito richiede |

## Le regole che i test controllano

| Regola | Soglia |
|---|---|
| Quesiti per banca | 30 per un'unità, 60 per una disciplina |
| Alternative | cinque, con testi tutti diversi fra loro |
| Risposta corretta | una sola |
| Spiegazione dei distrattori | una per ciascuna delle quattro alternative errate |
| Posizione della risposta corretta | distribuita fra le cinque lettere, con scarto massimo di un sesto dei quesiti |
| Difficoltà | tutte e tre presenti, con la media almeno quanto le altre due |
| Tempo per quesito | fra 30 e 300 secondi |
| Formule | delimitatori `\(` e `\)` bilanciati |
| Segnaposti | nessun `NaN`, `undefined` o `Infinity` nel testo |
| Stile | nessuna lineetta lunga e nessuna costruzione contrapposta |
| Quesiti ripetuti | nessuna consegna uguale fra due banche |

## Come si scrive un distrattore

Un distrattore utile nasce da un errore che uno studente commette davvero, quindi dal calcolo sbagliato invece che da un numero a caso. Le quattro spiegazioni dicono quale errore porta a quella alternativa, così che la correzione insegni qualcosa anche a chi ha risposto bene.

| Famiglia di errore | Esempio |
|---|---|
| Segno sbagliato | la somma delle radici letta come \(\dfrac{b}{a}\) invece che \(-\dfrac{b}{a}\) |
| Passaggio dimenticato | un termine noto non moltiplicato per il denominatore comune |
| Formula confusa | il prodotto delle radici scambiato con la somma |
| Condizione trascurata | una soluzione che annulla un denominatore e va scartata |
| Risposta intermedia | il valore corretto di un passaggio presentato come risultato finale |

Un'alternativa che si riconosce come errata per la sola forma, come un'unità di misura fuori posto, va evitata: il quesito deve distinguere chi sa da chi tira a indovinare.

## Le proporzioni di una banca

| Grandezza | Valore atteso per una banca di unità |
|---|---|
| Difficoltà base | circa un terzo dei quesiti |
| Difficoltà media | circa metà dei quesiti |
| Difficoltà alta | circa un quinto dei quesiti |
| Argomenti distinti | almeno dieci |
| Tempo complessivo | fra 40 e 70 minuti |

## Lo stile della prosa

Valgono le regole dei moduli, in `docs/didattica/GUIDA_MODULI.md`: niente lineette lunghe, niente costruzioni a contrasto artificiale, nessuna formula di riempimento. Le consegne restano asciutte e prive di narrazione, perché il quesito misura una competenza invece di raccontare un pianeta; la narrazione dei pianeti resta nei moduli.

I numeri delle consegne sono scelti per dare risultati leggibili e vanno verificati prima di scrivere il quesito. Ogni valore che compare in una spiegazione di distrattore corrisponde al risultato effettivo dell'errore descritto, quindi va calcolato anch'esso.
