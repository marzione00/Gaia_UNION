# Guida editoriale dei moduli didattici

Questa guida fissa le regole con cui si scrivono i moduli didattici dei pianeti, introdotti con la versione 1.82.0. L'elenco dei moduli scritti, con i numeri di ciascuno, è in `docs/generati/MODULI.md`, generato da `node scripts/indici/moduli.mjs`; il formato dei file è descritto in `src/moduli/moduli.js`; `tests/didattica/moduli.test.mjs` controlla le regole misurabili.

## Che cosa sono

Ogni pianeta della galassia ha un'unità con il suo percorso guidato in sei passi, aperto dalle quattro stazioni della base. I moduli lo affiancano: sono attività autonome, da 5 a 50 minuti, sull'argomento dell'unità, scritte per quel pianeta e collocate nei luoghi della sua zona. Un modulo si apre dall'elenco «Moduli del pianeta» alla base, oppure dalla scheda del luogo durante l'esplorazione. Il programma prevede circa 24 600 parole per pianeta, per un totale di circa 3,1 milioni sui 125 pianeti, distribuite in questo modo:

| Parte | Numero per pianeta | Parole |
|---|---:|---:|
| Capitoli di campo | 3 | circa 9600 |
| Moduli medi | da 8 a 10 | circa 9600 |
| Moduli brevi | da 4 a 6 | circa 2000 |
| Banca di problemi | 1 | circa 2600 |

## Ventiquattro tipi in sei famiglie

| Famiglia | Tipi |
|---|---|
| Spiegare | capitolo di campo, analogia guidata, glossario ragionato, sintesi |
| Calcolare | esempio svolto, banca di problemi, stima di Fermi, dimostrazione |
| Osservare e misurare | esperimento sul campo, lettura di dati, progetto di misura, laboratorio rapido |
| Ragionare | errore del colono, dialogo, modello e limiti, questione aperta |
| Raccontare | storia di una scoperta, diario del primo equipaggio, biografia di uno strumento, cronaca della colonia |
| Applicare e collegare | caso della colonia, ponte fra discipline, scienza e società, relazione di campo |

Ogni pianeta usa almeno 12 tipi e tutte le sei famiglie, con almeno tre moduli per ciascun livello (Base, Applica, Approfondisci). I tipi si scelgono secondo l'argomento: una dimostrazione serve dove l'unità ha una relazione da ricavare, una storia di una scoperta dove esiste una storia documentata, un esperimento sul campo dove la zona offre qualcosa da misurare.

## La carta editoriale e la mappa dei concetti

Prima di scrivere i moduli di un pianeta si compila la sua carta (`content/moduli/<unità>/carta.md`):

- l'angolo, cioè la domanda o l'immagine che tiene insieme i moduli di quel pianeta;
- le voci, cioè i personaggi della colonia che parlano nei moduli narrativi, ciascuno con un mestiere e un modo di ragionare;
- la mappa dei concetti, da 15 a 25 voci ricavate dall'unità, dal capitolo del libro e dalla scheda fisica del pianeta;
- il filo, due o tre paragrafi che presentano il pianeta e i suoi moduli in testa all'elenco.

Ogni concetto della mappa compare in almeno due moduli con angoli diversi (spiegazione, calcolo, misura, storia, errore). Le parole si distribuiscono sui concetti: un modulo più lungo deve trattare più concetti o trattarli più a fondo, mai ripetere quelli già spiegati con altre parole.

## Il formato

Un modulo è un file `NN-nome.md` nel dialetto del libro (`src/book/markdown.js`): sezioni `##`, formule fra dollari, blocchi `::: definizione`, `::: legge`, `::: esempio`, `::: errore`, `::: storia`, `::: metodo`, `::: nota`, `::: approfondimento`, `::: sintesi`, figure. L'intestazione dichiara identificativo, titolo, tipo, livello, minuti, luoghi preferiti della zona, concetti e fonti, e i calcoli: righe `c-nome: espressione` che usano le variabili del pianeta (`g`, `pBar`, `T`, `Tc`, `R`, `dayH`, `year` e le altre di `planetVars`) e i calcoli precedenti. Nel testo un segnaposto `{{nome}}` scrive il risultato con tre cifre significative, `{{nome|2}}` con due decimali; `{{pianeta}}`, `{{colonia}}`, `{{villaggio}}` e `{{stella}}` scrivono i nomi. In questo modo ogni numero che dipende dal pianeta viene dal codice e i test lo ricalcolano. Le unità delle variabili vanno controllate prima di scrivere un calcolo: `M` è la massa del pianeta in chilogrammi, `R` il raggio in chilometri, `pPa` la pressione in pascal, `T` la temperatura in kelvin, `year` l'anno in giorni terrestri, `a` il semiasse in unità astronomiche.

I luoghi si indicano per tipo, in ordine di preferenza: `sito:osservatorio`, `raro:sorgente`, `minore:cippo`, `colonia`, `villaggio`, `base`. Il codice sceglie per ogni modulo il primo tipo con un luogo libero e, di quel tipo, il luogo più vicino alla piazzola, così ogni luogo ospita al più un modulo.

## L'autovalutazione

L'autovalutazione occupa circa il 15% delle parole di un pianeta, fra il 12% e il 18%: la banca di problemi, da 12 a 20 problemi su tre livelli con le soluzioni complete, e due o tre domande di controllo alla fine di ogni altro modulo, ciascuna con la risposta spiegata. Le domande di controllo verificano il ragionamento del modulo appena letto, e la loro soluzione spiega anche perché le risposte sbagliate più probabili sono sbagliate. Le soluzioni numeriche usano i segnaposto, quindi coincidono con i calcoli dell'intestazione.

## Lo stile

- Prosa accademica italiana, chiara e diretta, con frasi complete. Ogni paragrafo porta un'informazione nuova.
- Niente lineette lunghe; niente costruzioni a contrasto artificiale («non solo… ma anche», «non X, ma Y», «non… : …»); niente formule di riempimento o di enfasi.
- Unità del Sistema internazionale, virgola decimale, simboli in corsivo nelle formule, unità in tondo (`\un{m/s^2}`).
- Le grandezze si nominano e si definiscono la prima volta che compaiono; le formule si commentano con parole.
- Le voci narrative cambiano da pianeta a pianeta e da modulo a modulo: rapporto tecnico, lettera, diario, verbale, intervista, dialogo, lezione. Nessuna frase di oltre 40 caratteri si ripete fra due pianeti.
- I fatti storici (nomi, date, strumenti, esperimenti) si verificano su fonti citate nell'intestazione; dove una data è incerta il testo lo dice.
- I personaggi, la colonia e i fatti del pianeta sono di fantasia e il testo lo lascia capire; i numeri della fisica sono quelli della scheda del pianeta.

## I controlli

`tests/didattica/moduli.test.mjs` controlla per ogni pianeta con moduli: almeno 17 moduli, tre capitoli di campo in apertura con almeno 1500 parole ciascuno e una banca di almeno 12 problemi in chiusura, almeno 12 tipi e tutte le famiglie, almeno tre moduli per livello, almeno 22 000 parole, l'autovalutazione fra il 12% e il 18%, che ogni esercizio abbia un livello e una soluzione, che i concetti dei moduli siano quelli della carta, i segnaposto e i calcoli, le fonti, i luoghi nella zona, i rimandi ai paragrafi del libro, lo stile, l'assenza di caratteri di controllo e le frasi ripetute fra pianeti; e che `content/moduli/index.json` e `docs/generati/MODULI.md` corrispondano ai file.
