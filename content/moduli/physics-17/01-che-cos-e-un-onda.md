---
id: m01
titolo: Che cos'è un'onda
sottotitolo: Capitolo di campo sulle onde meccaniche, dalla fune scossa fra due piloni della colonia alla molla allungata nel corridoio, dalla relazione fra lunghezza d'onda, frequenza e velocità alla velocità su una corda tesa, fino all'energia che un'onda trasporta senza trasportare la corda
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: onda meccanica; onde trasversali e longitudinali; lunghezza d'onda, frequenza e velocità; velocità su una corda; energia e potenza di un'onda; velocità del suono
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafo «Onde meccaniche: propagazione e trasporto di energia»
c-tw: 30*g
c-vr: sqrt(30*g/0.2)
c-ve: sqrt(30*9.81/0.2)
c-l2: sqrt(30*g/0.2)/2
c-pw: 0.5*0.2*(2*pi*2)^2*0.1^2*sqrt(30*g/0.2)
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-ls: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/440
---
## La fune fra i piloni {#fune}

I blocchi abitativi di {{colonia}} stanno su piloni, alti abbastanza da restare sopra la neve che il vento accumula d'inverno, e sono collegati da passerelle chiuse. Fra due piloni, in un cortile riparato, la scuola tiene una fune lunga venti metri, fissata a un anello da una parte e, dall'altra, passata su una carrucola e tesa da un sacco di sabbia di 30 kg. Davi Brandão vi conduce il suo primo esperimento sulle onde, con la tuta a pressione e i guanti pesanti.

Davi solleva di scatto l'estremità della fune vicina all'anello e la riabbassa. Un'increspatura, una gobba della fune, parte dalla sua mano e corre lungo la fune fino alla carrucola, dove si rovescia e torna indietro capovolta. A metà della fune Davi ha legato un nastro rosso. Quando la gobba passa, il nastro sale e scende; ma resta sempre alla stessa distanza dall'anello. Ciò che corre lungo la fune è la forma della perturbazione; la fune, punto per punto, si limita a sollevarsi e riabbassarsi.

## Che cos'è un'onda {#definizione}

Un'[onda meccanica](unit:physics-17#s-5-9) è una perturbazione che si propaga in un mezzo materiale, come una corda, l'aria, l'acqua o la roccia. Ogni porzione del mezzo, quando la perturbazione la raggiunge, si sposta dalla sua posizione di riposo, tira o spinge le porzioni vicine e torna indietro; le porzioni vicine fanno lo stesso con le loro vicine, e la perturbazione avanza. L'onda trasporta energia e informazione da un punto all'altro; il mezzo, nel suo insieme, resta dov'è.

L'idea che un'onda trasporti materia è l'equivoco più comune su questo argomento. Una boa nel mare si alza e si abbassa al passaggio delle onde, ma non viaggia con loro verso la riva; la folla di uno stadio che fa la «ola» manda un'onda da un lato all'altro delle tribune, ma ogni spettatore resta al suo posto. Quello che si muove è il disegno della perturbazione.

## Trasversali e longitudinali {#tipi}

Nella fune del cortile, la perturbazione avanza lungo la fune e la fune si sposta perpendicolarmente a essa, in su e in giù: è un'onda trasversale. Nel corridoio di un blocco, Davi allunga sul pavimento una lunga molla a spirale, tenuta da un compagno all'altra estremità, e le dà un colpo secco lungo l'asse. Una zona di spire compresse corre lungo la molla, seguita da una zona di spire distanziate: le spire si spostano avanti e indietro nella stessa direzione in cui la perturbazione avanza. È un'onda longitudinale.

Il suono nell'aria è un'onda longitudinale: l'aria, al passaggio del suono, si comprime e si rarefà nella direzione di propagazione. Nei solidi possono propagarsi entrambi i tipi, perché un solido resiste sia alla compressione sia al taglio: i terremoti, e i tremori della banchisa che Kwabena Ofori registra con i suoi geofoni, producono onde longitudinali, più veloci, e onde trasversali, più lente, che arrivano agli strumenti in due momenti diversi. I liquidi e i gas resistono soltanto alla compressione, e al loro interno si propagano soltanto onde longitudinali.

## Lunghezza d'onda, frequenza e velocità {#periodiche}

Se Davi scuote la fune su e giù con regolarità, invece che una volta sola, lungo la fune corre una successione di creste e di valli: un'onda periodica. Due creste successive distano una lunghezza d'onda, $\lambda$. Il numero di oscillazioni che ogni punto della fune compie in un secondo è la frequenza, $f$, misurata in hertz; il tempo di un'oscillazione è il periodo, $T = 1/f$. In un periodo l'onda avanza di una lunghezza d'onda, e la sua velocità vale

$$v = \frac{\lambda}{T} = \lambda f.$$

La relazione è semplice e fondamentale. La velocità dipende dal mezzo, la frequenza dalla sorgente; la lunghezza d'onda si adegua. Se Davi scuote la fune più in fretta, le creste si avvicinano, e l'onda corre alla stessa velocità.

Un'onda periodica il cui profilo ha la forma di una sinusoide si chiama onda armonica. Lo spostamento di un punto della fune, alla posizione $x$ e al tempo $t$, si scrive

$$y(x, t) = A \sin(kx - \omega t),$$

con l'ampiezza $A$, il numero d'onda $k = 2\pi/\lambda$ e la pulsazione $\omega = 2\pi f$. Il profilo si sposta verso le $x$ crescenti con velocità $\omega/k$, che è di nuovo $\lambda f$.

## La velocità su una corda {#corda}

Quanto corre un'onda sulla fune? La velocità dipende da due proprietà della fune: la tensione $T$, che tira ogni tratto verso la posizione di riposo e accelera il moto, e la massa per unità di lunghezza $\mu$, che con la sua inerzia lo frena. Un'analisi con la seconda legge di Newton, svolta in un altro modulo di questo pianeta, dà

$$v = \sqrt{\frac{T}{\mu}}.$$

La fune del cortile ha una massa di 0,2 kg per metro. La tensione è il peso del sacco di sabbia, che sul pianeta, con la sua gravità, vale circa {{tw|0}} newton. La velocità delle onde vale circa {{vr|1}} m/s, e la gobba di Davi impiega meno di mezzo secondo a percorrere i venti metri. Sulla Terra lo stesso sacco tirerebbe di meno, e l'onda correrebbe a circa {{ve|1}} m/s: sul pianeta, a parità di massa del contrappeso, le corde sono più tese.

Se Davi scuote la fune due volte al secondo, la lunghezza d'onda vale $v/f$, circa {{l2|1}} metri: sulla fune di venti metri ci sta poco meno di un'onda intera.

## L'energia di un'onda {#energia}

Per scuotere la fune Davi deve faticare: ogni oscillazione della sua mano fornisce alla fune energia, che l'onda porta via lungo la corda. Ogni tratto della fune, al passaggio dell'onda, ha un'energia cinetica, perché si muove, e un'energia potenziale elastica, perché è deformato. Per un'onda armonica su una corda, la potenza media trasportata vale

$$\bar P = \tfrac12\, \mu\, \omega^2 A^2\, v.$$

La potenza cresce con il quadrato dell'ampiezza e con il quadrato della frequenza. Un'onda di 10 centimetri d'ampiezza e di due oscillazioni al secondo, sulla fune del cortile, trasporta in media circa {{pw|0}} watt. Raddoppiare l'ampiezza quadruplica la potenza, e raddoppiare la frequenza la quadruplica di nuovo. Per questo i suoni acuti, a parità di ampiezza dello spostamento dell'aria, trasportano molta più energia di quelli gravi.

## Un'onda nell'aria sottile {#aria}

Il suono, fuori dai blocchi, viaggia in un mezzo molto diverso dall'aria della Terra. L'aria del pianeta è sottilissima e fredda, e fatta in gran parte di anidride carbonica. La velocità del suono in un gas dipende dalla temperatura e dalla massa molare del gas, e qui vale circa {{cs|0}} metri al secondo, molto meno dei 343 dell'aria terrestre. Un diapason che vibra a 440 hertz produce all'aperto un'onda lunga circa {{ls|2}} metri. Dentro i blocchi pressurizzati, dove l'aria è simile a quella della Terra, lo stesso diapason produce un'onda lunga circa 78 centimetri: la frequenza è la stessa, il mezzo è diverso, e la lunghezza d'onda si adegua.

All'aperto, però, il suono del diapason si sente a fatica anche a pochi passi. L'aria sottile trasmette male le vibrazioni: per la stessa ampiezza di vibrazione della sorgente, porta via molta meno energia, e la assorbe in fretta. La ragione, legata alla densità dell'aria e a una grandezza chiamata impedenza, è il tema di un capitolo successivo.

## Onde nel ghiaccio e nella roccia {#solidi}

Kwabena Ofori, passando nel cortile, aggiunge a Davi un'osservazione dal suo mestiere. La banchisa davanti alla colonia scricchiola di continuo, e ogni scricchiolio è una piccola frattura che manda nel ghiaccio due onde: una di compressione, che corre a quasi quattro chilometri al secondo, e una di taglio, che corre a circa la metà. I geofoni della stazione, a qualche chilometro, le ricevono separate da un intervallo che cresce con la distanza della frattura. Le stesse due onde attraversano la roccia sotto la colonia, più veloci ancora.

In tutti questi mezzi vale la stessa regola: la velocità di un'onda cresce con la rigidità del mezzo, che richiama ogni porzione verso la posizione di riposo, e diminuisce con la sua inerzia, cioè con la densità. Per la corda la rigidità è la tensione; per un gas è la resistenza alla compressione; per un solido sono le sue costanti elastiche. Davi nota che la formula della corda, $\sqrt{T/\mu}$, ha la stessa struttura di tutte le altre: la radice di una rigidità divisa per un'inerzia.

## Riassunto {#riassunto}

Un'onda meccanica è una perturbazione che si propaga in un mezzo, trasportando energia e informazione senza trasportare il mezzo. Nelle onde trasversali il mezzo si sposta perpendicolarmente alla direzione di propagazione, in quelle longitudinali parallelamente; nei solidi si propagano entrambe, nei fluidi soltanto le longitudinali. In un'onda periodica la velocità è il prodotto della lunghezza d'onda per la frequenza; la velocità dipende dal mezzo e la frequenza dalla sorgente. Su una corda tesa la velocità vale $\sqrt{T/\mu}$, e la potenza trasportata da un'onda armonica cresce con il quadrato dell'ampiezza e della frequenza. Nell'aria sottile e fredda del pianeta il suono è più lento che sulla Terra.

## Domande di controllo {#controllo}

::: esercizio Il nastro rosso [base]
Quando la gobba passa sotto il nastro rosso, in quale direzione si muove il nastro? E dove si trova dopo che la gobba è passata?
>>> soluzione
Si muove in su e poi in giù, perpendicolarmente alla fune; dopo il passaggio della gobba torna nella posizione di partenza, alla stessa distanza dall'anello.
:::

::: esercizio La fune più tesa [base]
Se Davi sostituisce il sacco di 30 kg con uno di 120 kg, come cambia la velocità delle onde sulla fune?
>>> soluzione
La tensione quadruplica e la velocità, che cresce con la radice della tensione, raddoppia.
:::

::: esercizio Il diapason dentro e fuori [medio]
Perché la frequenza di un diapason resta la stessa dentro e fuori dai blocchi, mentre la lunghezza d'onda cambia?
>>> soluzione
La frequenza è fissata dalla sorgente, che vibra 440 volte al secondo in entrambi i casi. La velocità del suono dipende dal mezzo, e la lunghezza d'onda, uguale al rapporto fra velocità e frequenza, cambia con essa.
:::

::: esercizio La potenza raddoppiata [medio]
Davi vuole raddoppiare la potenza dell'onda sulla fune senza cambiare la frequenza. Di quanto deve aumentare l'ampiezza?
>>> soluzione
La potenza cresce con il quadrato dell'ampiezza: l'ampiezza va moltiplicata per $\sqrt 2$, circa 1,41.
:::

::: esercizio La frattura lontana [avanzato]
Un geofono riceve l'onda di compressione di una frattura della banchisa e, 1,5 secondi dopo, l'onda di taglio. Con velocità di 3,8 e 1,9 km/s, a che distanza è avvenuta la frattura?
>>> soluzione
La differenza dei tempi vale $d(1/1{,}9 - 1/3{,}8) = d/3{,}8$ secondi per chilometro, e uguagliata a 1,5 s dà $d \approx 5{,}7$ km.
:::
