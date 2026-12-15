---
id: m12
titolo: Quanti atomi in un granello di polvere
sottotitolo: Stima di Fermi degli atomi di un granello di regolito e degli atomi di elio che il vento della stella vi conficca in un anno
tipo: stima
livello: base
minuti: 25
luogo: minore:meteorite
concetti: unità di massa atomica; massa atomica media; ioni; isotopi come traccianti; dimensioni dell'atomo e del nucleo
fonti: BIPM, The International System of Units (SI Brochure), 9ª edizione, 2019, per il valore esatto del numero di Avogadro; R. Wieler, Noble gases in the solar system, Reviews in Mineralogy and Geochemistry 47 (2002) 21-70; Libro della galassia, capitolo «Atomi, isotopi e massa media»; le dimensioni del granello e i flussi sono ipotesi dichiarate
c-d: 50e-6
c-vg: pi/6*d^3
c-mg: 3100*vg*1000
c-na: mg/20.5*6.02214076e23
c-fsw: 1/a^2
c-fhe: 0.04*2.5e8*fsw
c-ar: pi*(d*100/2)^2
c-nhe: fhe*ar*3.156e7
c-rat: nhe/na
c-y1: 0.01/(rat*100)
c-dat: (vg/na)^(1/3)*1e12
---
## La domanda {#domanda}

Vicino a un piccolo meteorite caduto nella piana, a mezz'ora di cammino da {{colonia}}, Matteo Brizzi raccoglie un pizzico di polvere fine con una spatola e lo guarda alla lente: granelli grigi e trasparenti, ciascuno largo qualche decina di micrometri. Gli viene in mente la frase di Ingrid sul neon e sull'elio conficcati nei granelli dal vento della stella, e si chiede due cose. Quanti atomi ci sono in uno di quei granelli? E quanti atomi di elio vi arrivano in un anno? Le due risposte, confrontate, diranno se l'elio del vento stellare è una traccia minima o una parte importante del granello.

## Le ipotesi {#ipotesi}

1. Un granello tipico è una sferetta di {{d}} metri di diametro, cioè cinquanta micrometri. Il suo volume è $\pi d^3/6 \approx {{vg}}$ metri cubi.
2. Il granello è un silicato con densità di circa 3,1 grammi per centimetro cubo, come i minerali dei basalti. Gli atomi dei silicati sono soprattutto ossigeno, silicio, magnesio, ferro e alluminio; la loro massa media, pesata con le proporzioni tipiche, è di circa 20,5 unità di massa atomica.
3. Il vento della stella arriva alla distanza della Terra dal Sole con circa $2{,}5\cdot10^8$ protoni per centimetro quadrato al secondo, e l'elio vi rappresenta circa il 4% delle particelle. Il flusso scala con l'inverso del quadrato della distanza: su {{pianeta}}, a {{a|2}} unità astronomiche, è circa {{fsw|1}} volte più intenso.
4. Il granello sta in superficie, esposto, e intercetta il vento con una sezione pari a quella di un cerchio del suo diametro.

## Gli atomi del granello {#atomi}

La massa del granello è di circa {{mg}} grammi. Dividendo per la massa media di un atomo, espressa in grammi per mole, si ottiene il numero di moli di atomi, e moltiplicando per il numero di Avogadro il numero di atomi:

$$N \approx \frac{{{mg}}\un{g}}{20{,}5\un{g/mol}} \times 6{,}022\cdot10^{23}\un{mol^{-1}} \approx {{na}} .$$

Un granello di polvere appena visibile contiene quindi alcuni milioni di miliardi di atomi. Se fossero disposti in fila lungo il diametro, ce ne starebbero circa la radice cubica di questo numero, qualche centinaio di migliaia, e la distanza media fra due atomi vicini risulterebbe di circa {{dat|0}} picometri: il valore tipico delle distanze fra gli atomi nei minerali, un buon controllo della stima.

## L'elio che arriva {#elio}

Su {{pianeta}} il flusso di elio del vento stellare è di circa {{fhe}} atomi per centimetro quadrato al secondo. La sezione del granello è di circa {{ar}} centimetri quadrati. In un anno, cioè circa $3{,}16\cdot10^7$ secondi, il granello riceve quindi circa

$$N_{\mathrm{He}} \approx {{fhe}} \times {{ar}} \times 3{,}16\cdot10^{7} \approx {{nhe}}\ \text{atomi di elio} .$$

Sono circa {{rat}} atomi di elio per ogni atomo del granello, cioè pochi milionesimi. In mille anni di esposizione continua il rapporto salirebbe a qualche millesimo. Gli ioni, però, restano vicini alla superficie del granello: si fermano nei primi decimi di micrometro, uno strato che contiene circa un centesimo degli atomi del granello. In quello strato la concentrazione di elio diventa cento volte maggiore della media, e raggiungerebbe l'uno per cento in circa {{y1|0}} anni.

## Che cosa dice la stima {#conclusione}

La stima mostra un fatto che le misure confermano sulla Luna: lo strato superficiale dei granelli esposti si satura rapidamente dei gas del vento, in tempi di esposizione diretta dell'ordine delle decine o centinaia di anni, brevissimi rispetto all'età delle superfici. Oltre la saturazione, l'elio che arriva in più ne fa uscire altrettanto, e la concentrazione resta costante. Per questo la quantità di gas stellare in un granello dice da quanto tempo è esposto soltanto finché il granello è lontano dalla saturazione.

C'è un altro fattore che la stima ignora. I granelli del regolito passano in superficie soltanto una parte del loro tempo: i micrometeoriti rimescolano continuamente lo strato superficiale, e un granello passa la maggior parte del suo tempo sepolto, al riparo dal vento, e soltanto una frazione esposto. Il tempo di esposizione effettivo è quindi una parte del tempo trascorso nel regolito, e la stima dell'arricchimento va divisa per un fattore che dipende dalla velocità del rimescolamento.

## Quanto ci si può fidare {#incertezza}

Le ipotesi più incerte sono il flusso del vento stellare, che varia nel tempo di un fattore due o tre con l'attività della stella, e la frazione di tempo che il granello passa in superficie. Il diametro del granello conta molto per il numero di atomi, che cresce con il cubo del diametro, e poco per il rapporto fra elio e atomi del granello, perché l'elio arriva sulla superficie e il rapporto superficie su volume diminuisce con il diametro: i granelli più fini sono, in proporzione, i più ricchi di gas stellare. Questa è una previsione verificabile, e infatti le analisi del regolito lunare mostrano che le frazioni più fini sono le più ricche di gas nobili del vento solare.

## Domande di controllo {#controllo}

::: esercizio Un granello più grande [base]
Ripeti la stima del numero di atomi per un granello di 500 micrometri, dieci volte più largo. E il rapporto fra elio ricevuto in un anno e atomi del granello?
>>> soluzione
Il numero di atomi cresce con il cubo del diametro: mille volte di più, circa $6\cdot10^{18}$. L'elio ricevuto cresce con la sezione, cioè cento volte. Il rapporto fra elio e atomi diminuisce quindi di dieci volte: i granelli grossi sono più poveri di gas stellare.
:::

::: esercizio Lontano dalla stella [medio]
Come cambierebbe la stima dell'elio ricevuto su un pianeta a 1,5 unità astronomiche dalla stessa stella?
>>> soluzione
Il flusso scala con l'inverso del quadrato della distanza: rispetto alla distanza terrestre, $1/1{,}5^2 \approx 0{,}44$ volte. Su {{pianeta}}, dove il flusso è circa {{fsw|1}} volte quello terrestre, arriva quindi circa cinque volte e mezzo più elio che sul pianeta più lontano.
:::
