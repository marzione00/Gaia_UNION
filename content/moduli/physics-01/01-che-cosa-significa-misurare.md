---
id: m01
titolo: Che cosa significa misurare
sottotitolo: Grandezze, unità del Sistema internazionale, cifre significative e dimensioni nel laboratorio dei campioni
tipo: capitolo
livello: base
minuti: 40
luogo: colonia
concetti: grandezze fisiche e unità di misura; Sistema internazionale e costanti di definizione; notazione scientifica e ordini di grandezza; cifre significative; analisi dimensionale; tempo e frequenza
fonti: Bureau International des Poids et Mesures, The International System of Units (SI), 9ª edizione (2019); Libro della galassia, capitolo «Misure, unità e incertezza», paragrafi su numeri, unità e dimensioni; JCGM 200:2012, International vocabulary of metrology (VIM)
c-ds: dayH*3600
c-ys: year*86400
c-rm: R*1000
c-cir: 2*3.14159265*R
c-tf: sqrt(2*2/g)
c-tfe: sqrt(2*2/9.81)
---
## Una stanza piena di riferimenti {#laboratorio}

Nel cuore dell'habitat di {{colonia}} c'è una stanza in cui la temperatura non varia di più di un decimo di grado e in cui nessuno entra senza guanti. È il laboratorio dei campioni, affidato a Nora Lindqvist. Sugli scaffali ci sono un orologio atomico portato dalla Terra, una serie di masse di riferimento in acciaio inossidabile, blocchetti di lunghezza calibrati al millesimo di millimetro, un termometro a resistenza di platino con il suo certificato. Ogni strumento della colonia, dalle bilance della cucina ai cronometri dei laboratori, viene confrontato periodicamente con questi oggetti.

Il primo giorno di ogni corso Nora ripete la stessa definizione: misurare una grandezza significa confrontarla con una grandezza della stessa specie scelta come unità, e dire quante volte la contiene. Il risultato di una misura è quindi sempre un numero accompagnato da un'unità, e, come si vedrà nei moduli successivi, da una stima di quanto ci si può fidare di quel numero.

## Grandezze, numeri e unità {#grandezze}

Una grandezza fisica è una proprietà di un corpo o di un fenomeno che si può esprimere con un numero e un'unità: la lunghezza di una sbarra, la massa di una pietra, la durata di un giorno. La scrittura completa di una misura è un prodotto:

$$L = 2{,}35\ \mathrm{m} = 2{,}35 \times (1\ \mathrm{m}) .$$

Il numero, da solo, è privo di significato fisico. Dire che una sbarra «è lunga 2,35» non dice nulla, finché non si specifica se si tratta di metri, piedi o pollici. Cambiare unità cambia il numero e lascia invariata la grandezza: 2,35 metri sono 235 centimetri, ed è la stessa sbarra. Questa osservazione, banale in apparenza, è la base di ogni conversione di unità, e il modulo sull'errore delle unità mostra quanto costi dimenticarla.

## Le sette unità e le costanti {#si}

Il Sistema internazionale di unità, adottato dalla Conferenza generale dei pesi e delle misure nel 1960, si basa su sette unità fondamentali: il secondo per il tempo, il metro per la lunghezza, il chilogrammo per la massa, l'ampere per la corrente elettrica, il kelvin per la temperatura, la mole per la quantità di sostanza e la candela per l'intensità luminosa. Tutte le altre unità, come il newton, il joule o il pascal, si ottengono da queste per prodotti e quozienti.

Dal 20 maggio 2019 le sette unità sono definite fissando il valore esatto di sette costanti della natura. La velocità della luce nel vuoto vale per definizione 299 792 458 metri al secondo; la costante di Planck vale esattamente $6{,}626\,070\,15 \times 10^{-34}$ joule per secondo; la frequenza della transizione iperfine del cesio 133, che definisce il secondo, vale esattamente 9 192 631 770 hertz. Analogamente sono fissati la carica dell'elettrone, la costante di Boltzmann, il numero di Avogadro e l'efficienza luminosa di una certa radiazione verde. Prima del 2019 il chilogrammo era la massa di un cilindro di platino e iridio conservato in una cassaforte vicino a Parigi; oggi chiunque abbia gli strumenti adatti può realizzarlo in laboratorio partendo dalla costante di Planck.

Per una colonia lontana dalla Terra la differenza è enorme. Un campione materiale si può rompere, contaminare o perdere; una costante della natura è la stessa in ogni laboratorio dell'universo. L'orologio atomico del laboratorio di Nora realizza il secondo contando le oscillazioni della radiazione del cesio, e il metro si ricava dal secondo e dalla velocità della luce.

## Numeri grandi e piccoli {#notazione}

Le misure della fisica spaziano su decine di ordini di grandezza. Per scriverle senza errori si usa la notazione scientifica, un numero fra 1 e 10 moltiplicato per una potenza di dieci. I numeri del pianeta si scrivono così:

| Grandezza | Valore | In notazione scientifica |
|---|---|---|
| Raggio del pianeta | circa {{R|0}} km | ${{rm}}$ m |
| Durata del giorno | circa {{dayH|2}} ore | ${{ds}}$ s |
| Durata dell'anno | circa {{year|1}} giorni terrestri | ${{ys}}$ s |
| Gravità alla superficie | {{g|3}} m/s² | ${{g}}$ m/s² |

L'esponente della potenza di dieci dice l'ordine di grandezza. Il raggio del pianeta è dell'ordine di un milione di metri, la durata dell'anno dell'ordine di dieci milioni di secondi. Confrontare gli ordini di grandezza è il primo controllo di ogni calcolo: se una pietra lasciata cadere da due metri impiegasse un'ora per toccare terra, l'ordine di grandezza direbbe subito che c'è un errore. Su {{pianeta}} la caduta dura circa {{tf|2}} secondi, poco più che sulla Terra, dove dura circa {{tfe|2}} secondi.

## Le cifre significative {#cifre}

Il numero di cifre con cui si scrive una misura comunica la sua precisione. Scrivere che la gravità vale 8,2 metri al secondo quadrato significa che la seconda cifra è incerta; scrivere 8,218 significa che lo strumento ha permesso di distinguere i millesimi. Le cifre significative sono tutte le cifre di un numero a partire dalla prima diversa da zero: 0,0450 ha tre cifre significative, perché gli zeri iniziali indicano soltanto la posizione della virgola e lo zero finale dice che il millesimo è stato misurato.

Nei calcoli il risultato non può essere più preciso dei dati. Nelle moltiplicazioni e nelle divisioni si conserva il numero di cifre significative del dato meno preciso; nelle somme e nelle sottrazioni si conserva la posizione decimale del dato meno preciso. Il paragrafo [Numeri, scale, unità e cifre significative](unit:physics-01#s-0-2) del libro dà altri esempi. Queste regole sono un'approssimazione della propagazione delle incertezze, che il terzo capitolo di questo pianeta tratta in modo completo; servono a evitare l'errore più frequente, quello di copiare dal calcolatore otto cifre di cui sei sono prive di significato.

## Le dimensioni {#dimensioni}

Ogni grandezza ha una dimensione, cioè una combinazione delle grandezze fondamentali. Una velocità ha le dimensioni di una lunghezza divisa per un tempo, una forza quelle di una massa per una lunghezza divisa per un tempo al quadrato. Le dimensioni permettono un controllo prezioso delle formule, discusso nel paragrafo [Dimensioni fisiche e controllo delle equazioni](unit:physics-01#s-0-3) del libro: i due membri di un'equazione fisica devono avere le stesse dimensioni, e si possono sommare soltanto grandezze con le stesse dimensioni.

Si consideri la formula del tempo di caduta da un'altezza $h$, $t = \sqrt{2h/g}$. Sotto la radice c'è una lunghezza divisa per un'accelerazione, cioè un metro diviso per un metro al secondo quadrato, che dà un secondo al quadrato; la radice dà un secondo. La formula è dimensionalmente corretta. Un tecnico che scrivesse $t = \sqrt{2g/h}$ otterrebbe l'inverso di un secondo, e il controllo delle dimensioni scoprirebbe l'errore prima di qualunque misura. Il controllo dimensionale ha però un limite: non vede i fattori numerici puri, come il 2 della formula, che vanno ricavati dalla fisica.

## Multipli, sottomultipli e conversioni {#prefissi}

Per evitare numeri con troppi zeri il Sistema internazionale usa prefissi che moltiplicano l'unità per potenze di mille: chilo per mille, mega per un milione, giga per un miliardo; milli per un millesimo, micro per un milionesimo, nano per un miliardesimo. Nella colonia i prefissi si incontrano ovunque. I pannelli della centrale producono qualche centinaio di chilowatt; il cronometro delle fotocellule legge il millisecondo; il calibro di Emeka distingue i centesimi di millimetro, cioè dieci micrometri; la luce della stella ha la massima intensità intorno ai 750 nanometri, nel rosso, perché la stella è più fredda del Sole.

Una conversione di unità è sempre una moltiplicazione per un fattore uguale a uno, scritto in modo opportuno. Per passare da 72 chilometri all'ora a metri al secondo si moltiplica per un chilometro diviso mille metri, che vale uno, e per un'ora divisa per 3600 secondi, che vale ancora uno:

$$72\ \frac{\mathrm{km}}{\mathrm{h}} \times \frac{1000\ \mathrm{m}}{1\ \mathrm{km}} \times \frac{1\ \mathrm{h}}{3600\ \mathrm{s}} = 20\ \frac{\mathrm{m}}{\mathrm{s}} .$$

Scrivere le unità accanto ai numeri, e semplificarle come lettere algebriche, è il modo più sicuro di non sbagliare. Quando alla fine del calcolo restano unità sbagliate, per esempio metri quadrati dove ci si aspettava metri, l'errore è già stato scoperto.

## Che cosa si misura su questo pianeta {#pianeta}

Il primo equipaggio arrivò su {{pianeta}} con pochi dati dalle sonde e molte misure da fare. La gravità fu misurata con un pendolo e con la caduta di sassi da un monolite; la durata del giorno con l'ombra di un'asta piantata nel suolo; il raggio del pianeta con il tempo impiegato da una sonda in orbita per compiere un giro. Ciascuna di queste misure ha richiesto le idee di questo modulo: un'unità condivisa, il numero giusto di cifre, il controllo delle dimensioni e degli ordini di grandezza. La circonferenza del pianeta, circa {{cir|0}} chilometri, è oggi scritta sulla porta del laboratorio, accanto alla sua incertezza.

::: sintesi Che cosa portarsi via
- Misurare è confrontare con un'unità; il risultato è un numero con un'unità e un'incertezza.
- Dal 2019 le sette unità del Sistema internazionale sono definite da sette costanti della natura con valore esatto.
- La notazione scientifica mostra l'ordine di grandezza, primo controllo di ogni calcolo.
- Le cifre significative comunicano la precisione; il risultato di un calcolo non può essere più preciso dei dati.
- I due membri di un'equazione fisica hanno le stesse dimensioni; il controllo dimensionale scopre molti errori, ma non i fattori numerici.
:::

## Domande di controllo {#controllo}

::: esercizio Il giorno in secondi [base]
Esprimi in secondi, in notazione scientifica e con quattro cifre significative, la durata del giorno di {{pianeta}}, {{dayH|2}} ore.
>>> soluzione
${{dayH|2}} \times 3600 \approx {{ds}}$ secondi. Con quattro cifre significative si scrive $9{,}065 \times 10^4$ s.
:::

::: esercizio Quante cifre [base]
Quante cifre significative hanno 0,00820; 8,20 × 10⁴; 1200,0? Quale ambiguità presenta il numero 1200?
>>> soluzione
Tre, tre e cinque. Il numero 1200 è ambiguo, perché resta incerto se gli zeri finali siano stati misurati, e può avere da due a quattro cifre significative, e la notazione scientifica, per esempio 1,2 × 10³ o 1,200 × 10³, toglie il dubbio.
:::

::: esercizio La formula sbagliata [medio]
Un colono propone per la velocità di un sasso che cade da un'altezza $h$ la formula $v = 2gh$. Usa l'analisi dimensionale per mostrare che è sbagliata e proponi una correzione dimensionalmente coerente.
>>> soluzione
$gh$ ha le dimensioni di un metro al secondo quadrato per un metro, cioè di un metro quadrato al secondo quadrato: è il quadrato di una velocità. La formula corretta è $v = \sqrt{2gh}$, che ha le dimensioni di una velocità; il fattore 2 viene dalla fisica della caduta, che le dimensioni ignorano.
:::
