---
id: m13
titolo: I rilievi che scivolavano
sottotitolo: Caso di una miniera a cielo aperto dove i trasmettitori di posizione, sincronizzati in officina e poi montati a quote diverse, facevano scivolare i rilievi di qualche metro al giorno, per riconoscere un errore dovuto alla relatività generale in un sistema progettato come se il tempo scorresse allo stesso modo in alto e in basso
tipo: caso
livello: applica
minuti: 35
luogo: sito:miniera
concetti: relatività e navigazione satellitare; dilatazione dei tempi
fonti: Libro della galassia, capitolo «Relatività ristretta», paragrafi «La dilatazione dei tempi» e «La relatività in orbita: il GPS»; la storia della miniera è di fantasia
c-fr: g*2800/299792458^2
c-fr13: fr*1e13
c-ns: fr*86400*1e9
c-md: fr*86400*299792458
c-mw: md*7
---
## Il caso {#caso}

La miniera di Cato estrae rame da una grande fossa a cielo aperto, scavata a gradoni nel fianco di una montagna a nord di {{colonia}}. Il fondo della fossa sta trecento metri sotto il livello della piana, e le pareti sono così alte che dal fondo si vedono pochi satelliti della rete di navigazione, sempre nella stessa piccola fetta di cielo. Per guidare le perforatrici al centimetro, la miniera ha installato un sistema di posizione locale: sei trasmettitori a terra, ciascuno con un piccolo orologio atomico, che emettono segnali simili a quelli dei satelliti. Due stanno sul fondo della fossa, tre sui gradoni intermedi e uno sulla cresta della montagna, 2500 metri sopra la piana, dove serve a collegare il sistema con la rete dei satelliti.

Gli orologi dei trasmettitori furono sincronizzati con cura nell'officina della colonia, uno accanto all'altro, e poi montati al loro posto. Per qualche giorno tutto funzionò. Poi Gaspare Viscardi, il topografo della miniera, notò che le posizioni dei fori di perforazione, controllate con il metro a nastro, si allontanavano da quelle calcolate di qualche metro al giorno, sempre nella stessa direzione. Dopo una settimana l'errore superava i quaranta metri, e la perforazione fu sospesa.

## Un indizio nei dati {#indizio}

Prima di chiamare aiuto, Gaspare aveva guardato i dati grezzi. Il sistema ricava le posizioni in modo indiretto. Misura, per ogni trasmettitore, il tempo che il suo segnale impiega ad arrivare al ricevitore della perforatrice, e da quei tempi calcola le distanze e poi la posizione. Gaspare tracciò, per ogni trasmettitore, la differenza fra la distanza calcolata e quella vera, misurata a mano con il teodolite. Per i cinque trasmettitori della fossa le differenze restavano piccole e oscillavano attorno a zero. Per quello della cresta la differenza cresceva in linea retta, giorno dopo giorno, sempre con lo stesso segno: il suo segnale sembrava partire sempre un po' più tardi del dovuto, e quindi viaggiare meno, come se il trasmettitore si stesse avvicinando. Le posizioni calcolate scivolavano di conseguenza verso la cresta.



Gaspare considerò prima le spiegazioni ovvie. Un trasmettitore spostato da una frana? Le loro posizioni, rimisurate, erano quelle di sempre. Un guasto agli orologi? Ogni orologio, controllato da solo, batteva regolare. Un errore nel programma? Lo stesso programma funzionava bene nelle cave della piana. Chiamò allora Velio Gherardini, che cura gli orologi dei satelliti.

Velio chiese soltanto una cosa: a che quota stava ciascun trasmettitore. Poi fece un conto a mente.

## La spiegazione {#spiegazione}

Per la relatività generale, un orologio più in alto in un campo gravitazionale batte più in fretta di uno più in basso. Vicino alla superficie di un pianeta, la frazione di cui differiscono due orologi separati da una quota $h$ vale

$$\frac{\Delta f}{f}=\frac{g\,h}{c^2}.$$

Fra la cresta e il fondo della fossa la differenza di quota è di 2800 metri, e con la gravità del pianeta la frazione vale circa {{fr13|1}} parti su $10^{13}$. In un giorno l'orologio della cresta guadagna circa {{ns|0}} nanosecondi rispetto a quelli del fondo. Moltiplicato per la velocità della luce, è un errore di distanza di circa {{md|1}} metri al giorno, e in una settimana di circa {{mw|0}} metri: proprio l'errore che Gaspare aveva visto crescere.

Sincronizzati nella stessa stanza, gli orologi erano d'accordo; portati a quote diverse, ciascuno ha continuato a misurare correttamente il proprio tempo proprio, e i loro tempi si sono separati. Nessuno era guasto. L'errore stava nel progetto, che li trattava come se battessero tutti allo stesso ritmo.

## La prova {#prova}

Gaspare volle una conferma prima di cambiare il programma. Velio propose un esperimento semplice: portare l'orologio della cresta giù nella fossa, accanto a uno di quelli del fondo, e lasciarli lavorare insieme per due giorni. Fianco a fianco, i due orologi battevano allo stesso ritmo, entro un nanosecondo al giorno. Riportato in cresta, l'orologio riprese ad anticipare di circa {{ns|0}} nanosecondi al giorno. Nessun guasto poteva accendersi e spegnersi con la quota in quel modo: la relatività generale, misurata con gli strumenti di una miniera.

## La correzione {#correzione}

La soluzione è la stessa dei satelliti. Velio fece correggere il programma, che ora calcola per ogni trasmettitore lo spostamento atteso del suo orologio in base alla sua quota e lo sottrae prima di calcolare le posizioni. Fece anche risincronizzare gli orologi ogni ora con un segnale comune, trasmesso dalla cresta, così che piccoli errori residui non si accumulino. Da allora i fori di perforazione cadono entro due centimetri dal punto previsto.

Ivano Calamai, che ha seguito la vicenda, chiede se anche il moto dei veicoli conti. Velio risponde che la dilatazione dei tempi di un trasmettitore montato su un camion che viaggia a 15 metri al secondo è di circa una parte su $10^{15}$: duecento volte meno dell'effetto della quota, e trascurabile per una miniera. La relatività ristretta conta per i satelliti, che corrono a chilometri al secondo; la relatività generale conta anche per una montagna.

## La lezione {#lezione}

Il caso di Cato è entrato nei corsi per i tecnici della colonia. Gli orologi atomici sono abbastanza precisi da sentire la quota a cui si trovano, e ogni sistema che li confronta a distanza deve sapere dove si trovano. Sulla Terra lo stesso problema riguarda i laboratori che confrontano orologi ottici in città diverse, e le reti di trasmissione dell'ora: due orologi identici, uno al livello del mare e uno in montagna, dopo qualche tempo segnano sempre ore diverse. Nel 1976 Claudio Briatore e Sigfrido Leschiutta confrontarono per settimane due orologi al cesio, uno a Torino, a circa 250 metri di quota, e uno al Plateau Rosa, sopra Cervinia, a circa 3500 metri: quello in montagna anticipava di circa trenta nanosecondi al giorno, in accordo con la relatività generale. Gaspare ha aggiunto alle istruzioni della miniera una riga: prima di montare un orologio, scrivere la sua quota.

## Domande di controllo {#controllo}

::: esercizio La frazione [base]
Si calcoli $g\,h/c^2$ per $h=2800$ m e $g={{g|2}}$ m/s².
>>> soluzione
${{g|2}}\times2800/(3{,}0\times10^8)^2$, circa {{fr13|1}} parti su $10^{13}$.
:::

::: esercizio Il ritardo giornaliero [medio]
Con la frazione dell'esercizio precedente, di quanti nanosecondi si separano in un giorno i due orologi, e a quanti metri di errore di distanza corrisponde?
>>> soluzione
Moltiplicando per 86 400 s si ottengono circa {{ns|0}} ns; per $c$, circa {{md|1}} m al giorno.
:::

::: esercizio Il camion [avanzato]
Si confronti la frazione $v^2/(2c^2)$ per un trasmettitore su un camion a 15 m/s con la frazione dovuta alla quota.
>>> soluzione
$15^2/(2\times9{,}0\times10^{16})\approx1{,}3\times10^{-15}$, circa duecento volte meno di {{fr13|1}} parti su $10^{13}$.
:::

::: esercizio Il fondo della fossa [medio]
Il fondo della fossa sta 300 m sotto la piana della colonia. Di quanti nanosecondi al giorno un orologio sul fondo resta indietro rispetto a uno nella piana, con $g={{g|2}}$ m/s²?
>>> soluzione
La frazione vale $g\,h/c^2\approx{{g|2}}\times300/(3{,}0\times10^8)^2\approx2{,}9\times10^{-14}$; in 86 400 s sono circa 2,5 ns.
:::
