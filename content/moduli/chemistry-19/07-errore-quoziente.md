---
id: m07
titolo: La carica calcolata al contrario
sottotitolo: Un errore sul quoziente di reazione, e la correzione
tipo: errore
livello: applica
minuti: 35
luogo: sito:stazione
concetti: quoziente di reazione; costante di equilibrio; miscela di reazione; tabella delle quantità; conversione
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 15-4; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6B; O. Levenspiel, Chemical Reaction Engineering, 3ª edizione, Wiley, 1999, capitolo 1; Libro della galassia, capitolo «Equilibrio chimico», sezione «Il quoziente di reazione»
---

## Il lotto che andò all'indietro {#indietro}

Il registro degli equilibri riporta l'episodio alla pagina quarantuno, con la firma di Núria Bastida e la data del terzo anno della colonia.

La stazione di sintesi doveva produrre un lotto di acetato per la verniciatura dei pannelli solari. Il reattore conteneva ancora il fondo del lotto precedente, ricco di estere, e il tecnico di turno decise di recuperarlo aggiungendo la nuova carica sopra, risparmiando uno svuotamento.

Dopo dodici ore l'analisi mostrò meno estere di prima. Il reattore aveva lavorato all'indietro, idrolizzando una parte del prodotto che conteneva.

## Che cosa aveva calcolato il tecnico {#calcolato}

Il tecnico aveva fatto un conto, e il conto era giusto. Aveva calcolato la composizione all'equilibrio a partire dalla carica nuova, trovando una conversione del sessantasette per cento, e aveva concluso che il reattore avrebbe prodotto estere.

L'errore stava nel punto di partenza. Il calcolo della composizione di equilibrio dice dove il sistema andrà a finire, e il confronto fra quella composizione e quella di partenza dice in quale verso si muoverà. Il tecnico aveva calcolato il punto di arrivo trascurando il fondo del lotto precedente, cioè partendo da una composizione diversa da quella reale.

Rifatto il conto con il contenuto effettivo, la situazione era questa: 0,62 molari di estere, 0,48 di acqua, 0,18 di acido, 0,22 di alcol. Il quoziente valeva

$$Q = \frac{0{,}62 \times 0{,}48}{0{,}18 \times 0{,}22} = 7{,}5 ,$$

contro una costante di 4,1. Il quoziente superava la costante, quindi il sistema si sarebbe mosso verso i reagenti, idrolizzando l'estere fino a riportare il rapporto a 4,1.

## La forma generale dell'errore {#forma}

L'errore ha una forma che si ripresenta, e il registro la enuncia così: calcolare l'equilibrio dalla carica che si aggiunge invece che dal contenuto totale.

Si presenta ogni volta che un reattore non parte vuoto, cioè quasi sempre negli impianti in continuo o nei lotti consecutivi. La correzione è semplice da enunciare e facile da dimenticare: il quoziente si calcola sul contenuto complessivo del recipiente, comprese le quantità residue.

Una seconda forma dello stesso errore riguarda i riciclo. Quando una corrente di prodotto viene rimandata all'ingresso per recuperare il reagente non convertito, il reattore riceve una miscela già ricca di prodotti, e il verso della reazione all'ingresso dipende dal quoziente di quella miscela.

## Come il conto si fa bene {#bene}

Il procedimento corretto ha quattro passaggi, e nella stazione è scritto sul pannello accanto al reattore.

Si misura o si calcola il contenuto completo del recipiente dopo la carica, specie per specie, in concentrazione.

Si calcola il quoziente con quelle concentrazioni e lo si confronta con la costante alla temperatura di lavoro.

Si imposta la tabella delle quantità con quelle concentrazioni come riga iniziale, e il segno dell'avanzamento si sceglie in base al confronto: avanzamento positivo se $Q$ è minore di $K$, negativo se è maggiore.

Si risolve e si verifica che tutte le concentrazioni finali siano positive. Un risultato con una concentrazione negativa segnala un errore di segno nell'avanzamento.

Applicando i quattro passaggi al caso del registro: la tabella parte dalle concentrazioni misurate, l'avanzamento è negativo, e la soluzione dà 0,57 molari di estere e 0,43 di acqua all'equilibrio, con l'acido salito a 0,23 e l'alcol a 0,27. Il reattore avrebbe perso 0,05 molari di estere, ed è quello che fece.

## Che cosa si fece dopo {#dopo}

La soluzione adottata non fu svuotare il reattore. Núria calcolò che, aggiungendo alla carica un eccesso di alcol, il quoziente sarebbe sceso sotto la costante anche in presenza del fondo.

Con 0,62 di estere, 0,48 di acqua, 0,18 di acido e 1,10 di alcol, il quoziente vale $0{,}62 \times 0{,}48/(0{,}18 \times 1{,}10) = 1{,}50$, abbondantemente sotto 4,1: il reattore lavora verso i prodotti, e il fondo del lotto precedente viene recuperato invece che idrolizzato.

L'alcol in eccesso si distilla alla fine e torna in testa. Il procedimento costa una distillazione in più e risparmia uno svuotamento, e il bilancio, rifatto ogni anno, resta a favore.

## Un errore imparentato {#imparentato}

Il registro riporta, due pagine dopo, un episodio con la stessa radice e un aspetto diverso, perché la lezione si completa solo mettendoli accanto.

La stazione produceva un sale per cristallizzazione, e il tecnico voleva aumentare la resa aggiungendo un eccesso dello ione comune, cioè una sostanza che fornisse uno dei due ioni del sale. Il ragionamento era corretto, e l'esecuzione aggiunse l'eccesso prima della dissoluzione invece che dopo.

L'effetto fu che il sale di partenza si sciolse male, perché la soluzione era già satura rispetto a uno dei suoi ioni, e il lotto restò per metà indisciolto sul fondo. La resa calò invece di crescere.

La radice comune ai due episodi è la stessa: il quoziente di reazione dipende dal contenuto del recipiente nell'istante in cui si guarda, e un'aggiunta che è utile in un momento può essere dannosa in un altro. Il verso di una reazione non è una proprietà della reazione, è una proprietà della miscela.

Núria ne ricavò la regola che la stazione segue oggi: prima di ogni aggiunta si scrive il quoziente che si avrà dopo, e lo si confronta con la costante. Il conto costa un minuto e si fa con la calcolatrice del pannello.

## Domande {#esercizi}

::: esercizio Il contenuto totale [base]
Qual è la regola che l'episodio del registro ha prodotto?
>>> soluzione
Che il quoziente di reazione si calcola sul contenuto complessivo del recipiente dopo la carica, comprese le quantità residue del lotto precedente, invece che sulla sola carica aggiunta.
:::

::: esercizio Il segno dell'avanzamento [medio]
In una tabella delle quantità, come si decide se l'avanzamento sia positivo o negativo?
>>> soluzione
Confrontando $Q$ con $K$: se $Q$ è minore di $K$ la reazione procede verso i prodotti e l'avanzamento è positivo; se è maggiore, procede verso i reagenti e l'avanzamento è negativo.
:::

::: esercizio L'eccesso di alcol [avanzato]
Partendo da 0,62 molari di estere, 0,48 di acqua e 0,18 di acido, quanto alcol serve perché il quoziente scenda a 2,0?
>>> soluzione
$Q = 0{,}62 \times 0{,}48/(0{,}18 \times [\text{alcol}]) = 2{,}0$, da cui alcol $= 0{,}2976/0{,}36 = 0{,}83$ molari.
:::

::: esercizio La concentrazione negativa [medio]
Risolvendo una tabella delle quantità si ottiene una concentrazione finale di meno 0,05 molari. Che cosa è successo?
>>> soluzione
È stato scelto il segno sbagliato per l'avanzamento, oppure si è usata la radice sbagliata dell'equazione di secondo grado. Si ricontrolla il confronto fra $Q$ e $K$ e si rifà il calcolo con il segno corretto.
:::
