---
id: m10
titolo: La macchina delle differenze
sottotitolo: Biografia di uno strumento raccontata accanto a una sonda atmosferica, la cui tabella di taratura conteneva un errore di stampa, per seguire la macchina con cui Charles Babbage voleva calcolare tavole di polinomi usando soltanto addizioni, e per capire perché le differenze successive di un polinomio diventano costanti
tipo: strumento
livello: applica
minuti: 30
luogo: sito:sonda
concetti: polinomi e grado; operazioni fra monomi e polinomi; identità e verifica per sviluppo
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafo «Monomi e polinomi»; D. Swade, The Cogwheel Brain, Little, Brown, 2000; Science Museum di Londra, schede della Difference Engine No. 2, costruita fra il 1985 e il 2000
---
## Una tabella con un errore {#tabella}

La Bolis Oraar fu lanciata da {{colonia}} per studiare l'atmosfera. Ventisei anni fa perse il contatto e scese con il paracadute, misurando pressione e temperatura fino al suolo, dove registrò {{pBar|2}} bar e {{Tc|0}} °C. Nella memoria di bordo, recuperata dai tecnici, c'è anche la tabella di taratura del sensore di pressione: una colonna di numeri che convertiva il segnale elettrico in bar, calcolata prima del lancio con un polinomio. Ermanno Castelvetro la ricopia per Lucilla Arcangeli, e le chiede di cercare un errore che, secondo lui, qualcuno ha introdotto trascrivendo i valori.

Lucilla non conosce il polinomio. Ermanno le insegna un metodo che non lo richiede, lo stesso con cui, duecento anni fa, un matematico inglese voleva costruire una macchina.

## Le differenze successive {#differenze}

Si prenda il polinomio $P(n)=n^2$ e se ne calcolino i valori per $n=0,1,2,3,4,5$: 0, 1, 4, 9, 16, 25. Le differenze fra valori consecutivi, chiamate differenze prime, sono 1, 3, 5, 7, 9. Le differenze fra queste, le differenze seconde, sono 2, 2, 2, 2: costanti.

Non è un caso. Per un polinomio di secondo grado $P(n)=an^2+bn+c$ la differenza prima vale
$$P(n+1)-P(n)=a(2n+1)+b=2an+(a+b),$$
un polinomio di primo grado, e la differenza seconda vale $2a$, una costante. In generale ogni differenza abbassa il grado di uno, e per un polinomio di grado $k$ le differenze di ordine $k$ sono costanti. Il calcolo usa soltanto lo sviluppo di $(n+1)^2$, cioè un prodotto notevole.

La proprietà funziona anche al contrario, e qui sta il colpo di genio. Se si conoscono il primo valore, la prima differenza prima e la differenza seconda costante, si può ricostruire l'intera tabella con sole addizioni: si aggiunge la differenza seconda alla differenza prima, e la differenza prima al valore. Per $n^2$: partendo da 0, con differenza prima 1 e differenza seconda 2, si ottengono $0+1=1$, poi la differenza diventa $1+2=3$ e il valore $1+3=4$, poi $3+2=5$ e $4+5=9$, e così via, senza alcuna moltiplicazione.

## Il controllo della tabella {#controllo-tabella}

Lucilla applica il metodo alla tabella della sonda. Calcola le differenze prime, poi le seconde, poi le terze. Le differenze terze sono quasi tutte uguali, tranne quattro valori consecutivi, che oscillano: uno più grande, uno più piccolo, di nuovo uno più grande, di nuovo uno più piccolo. Un singolo valore sbagliato nella tabella produce proprio questo disegno nelle differenze terze, con coefficienti 1, −3, 3, −1, gli stessi della terza riga del triangolo di Tartaglia con segni alterni. Dalla posizione del disegno Lucilla risale al valore errato: due cifre invertite nella trascrizione. Il polinomio di taratura era di terzo grado, e lei lo ha scoperto senza conoscerne i coefficienti.

## Le differenze al contrario: le somme {#somme}

Le differenze successive hanno un'operazione inversa, la somma, e il metodo di Babbage funziona anche in quel verso. Lucilla scopre con un esempio un fatto che le era stato presentato come una formula da ricordare. La somma dei primi $n$ quadrati, $S(n)=1^2+2^2+\dots+n^2$, ha differenze prime $S(n+1)-S(n)=(n+1)^2$, che sono un polinomio di secondo grado. Le differenze di $S$ diventano costanti al terzo ordine, e quindi $S$ è un polinomio di terzo grado in $n$.

Per trovarlo basta conoscerne quattro valori, per il principio di identità: $S(0)=0$, $S(1)=1$, $S(2)=5$, $S(3)=14$. Cercando $an^3+bn^2+cn$, Lucilla ottiene un sistema facile, e trova la formula
$$S(n)=\frac{n(n+1)(2n+1)}{6}.$$
Controlla con $n=4$: $4\cdot5\cdot9/6=30$, e infatti $1+4+9+16=30$. La formula, che sui libri compare già pronta, è diventata un risultato da scoprire con le differenze e con il teorema sui polinomi determinati da pochi valori. Babbage avrebbe potuto calcolare con la sua macchina la tabella di $S(n)$ per mille valori, con sole addizioni, a partire da quattro numeri iniziali.

## Charles Babbage e gli errori delle tavole {#babbage}

Nel 1821 Charles Babbage, un matematico di Cambridge, controllava con l'amico astronomo John Herschel alcune tavole astronomiche calcolate a mano. Gli errori erano così numerosi che Babbage, secondo il suo stesso racconto, esclamò che avrebbe voluto vederle calcolate dal vapore. Le tavole numeriche, di logaritmi, di funzioni trigonometriche, di posizioni astronomiche, erano allora strumenti indispensabili per la navigazione e per l'ingegneria, e ogni errore di calcolo o di stampa poteva far naufragare una nave.

Babbage osservò che molte funzioni usate nelle tavole si possono approssimare, su un intervallo, con polinomi, e che i polinomi si tabulano con sole addizioni grazie al metodo delle differenze. Nel 1822 propose una macchina che eseguisse quelle addizioni con ingranaggi, e che stampasse direttamente i risultati, eliminando sia gli errori di calcolo sia quelli di trascrizione. La chiamò macchina delle differenze. Ottenne finanziamenti dal governo britannico e fece costruire migliaia di pezzi, ma il progetto si arenò per costi, dispute con il costruttore e la difficoltà di lavorare i metalli con la precisione richiesta. Nel 1832 ne fu assemblata soltanto una piccola parte dimostrativa, che funzionava.

Fra il 1847 e il 1849 Babbage progettò una seconda versione, più semplice ed elegante, che non costruì mai. Nel frattempo, in Svezia, Georg Scheutz e il figlio Edvard, ispirati da un articolo sulle idee di Babbage, costruirono una macchina delle differenze funzionante, completata nel 1853.

## La macchina costruita dopo centocinquant'anni {#londra}

Per verificare se il progetto di Babbage fosse realizzabile con le tecniche del suo tempo, il Science Museum di Londra costruì la seconda macchina delle differenze seguendo i disegni originali, con tolleranze ottenibili nell'Ottocento. La parte di calcolo fu completata nel 1991, in tempo per il bicentenario della nascita di Babbage, e la stampante nel 2000. La macchina ha circa ottomila pezzi, pesa circa cinque tonnellate, e tabula polinomi fino al settimo grado con numeri di trentuno cifre. Funziona: girando una manovella, calcola e stampa le tavole come Babbage aveva previsto.

Babbage nel frattempo aveva immaginato una macchina molto più ambiziosa, la macchina analitica, programmabile con schede perforate, che molti considerano l'antenata dei calcolatori moderni; Ada Lovelace ne descrisse le possibilità in note pubblicate nel 1843. Ma il cuore matematico della prima macchina era più semplice, e stava tutto in un'osservazione sulle differenze dei polinomi.

## Che cosa resta {#bilancio}

Le differenze successive di un polinomio di grado $k$ diventano costanti all'ordine $k$. La proprietà permette di riconoscere il grado di un polinomio da una tabella di valori equidistanti, di scoprire un valore sbagliato e di ricostruire la tabella intera con sole addizioni. Su questa idea Babbage progettò la sua macchina, che il Science Museum ha dimostrato costruibile. Ermanno corregge la tabella della sonda e la archivia con una nota di Lucilla sul metodo usato.

## Domande di controllo {#controllo}

::: esercizio Il grado dalla tabella [medio]
Una tabella dà i valori 2, 5, 10, 17, 26, 37 per $n=0,1,2,3,4,5$. Di che grado è il polinomio che la genera? Ricostruisci il valore per $n=6$ con sole addizioni.
>>> soluzione
Le differenze prime sono 3, 5, 7, 9, 11, le seconde tutte 2: il polinomio è di secondo grado, e infatti la tabella è quella di $n^2+2n+2$. La differenza prima successiva è $11+2=13$, e il valore per $n=6$ è $37+13=50$, lo stesso che dà la formula, $36+12+2$. Le sole addizioni bastano anche senza conoscere il polinomio, purché si sappia quali differenze sono costanti.
:::

::: esercizio La firma di un errore [avanzato]
Nella tabella di $n^3$ per $n=0,\dots,6$, cioè 0, 1, 8, 27, 64, 125, 216, il valore 64 viene trascritto come 65. Che cosa accade alle differenze terze?
>>> soluzione
Senza errori le differenze prime sono 1, 7, 19, 37, 61, 91, le seconde 6, 12, 18, 24, 30, le terze tutte 6. Con l'errore le prime diventano 1, 7, 19, 38, 60, 91, le seconde 6, 12, 19, 22, 31, le terze 6, 7, 3, 9. Gli scarti rispetto a 6 sono +1, −3, +3, e con un valore in più nella tabella comparirebbe anche −1: è la firma 1, −3, 3, −1 di un errore di una unità, che permette di risalire al valore sbagliato.
:::
