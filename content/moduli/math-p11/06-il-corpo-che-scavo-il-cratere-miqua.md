---
id: m06
titolo: Il corpo che scavò il cratere Miqua
sottotitolo: Stima della massa e dell'energia del corpo che ha scavato un cratere recente nel ghiaccio, e della legge che lega l'energia al diametro, ricavata con l'analisi delle dimensioni; l'equivalente in esplosivo, la costante tarata sul cratere stesso, il confronto con la Terra, il tempo di formazione e i limiti di una legge con un solo gruppo adimensionale
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: gruppi adimensionali e teorema di Buckingham; dimensioni e omogeneità delle leggi; similitudine e numero di Reynolds; energia orbitale, vis viva e legge dei periodi
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «Le dimensioni di una legge», «Gli esponenti formano un sistema lineare» ed «Energia ed eccentricità»; le densità del corpo e del ghiaccio sono valori tipici assunti per la stima
---
## Un bordo ancora netto {#cratere}

Il cratere Miqua si apre nel ghiaccio a qualche chilometro dalla colonia {{colonia}}: è largo 69 metri e profondo 7, e il suo bordo è ancora netto, segno che l'impatto è recente. Intorno al bordo la classe raccoglie piccoli frammenti metallici di ferro e nichel. Gregorio Cavazzuti vi porta la classe di Tecla Pedrazzini con due domande. Quanto era grande, e quanta energia portava, il corpo che ha scavato il cratere? E se un altro corpo cadesse domani, quanto sarebbe largo il suo cratere? Per rispondere servono pochi dati e molte stime, e l'analisi delle dimensioni fa la parte principale del lavoro.

## La velocità minima {#velocita}

Un corpo che arriva da lontano e cade sul pianeta raggiunge il suolo almeno alla velocità di fuga, 9,4 chilometri al secondo: è la velocità che avrebbe acquistato cadendo da distanza infinita partendo da fermo, per la conservazione dell'energia. La sua energia cinetica per chilogrammo è quindi almeno $\frac12v^2\approx44$ megajoule, circa dieci volte l'energia liberata da un chilogrammo di tritolo. L'aria del pianeta, con una pressione di {{pBar|2}} bar, è troppo rada per frenare in modo apprezzabile un corpo di qualche metro, che arriva al suolo con quasi tutta la sua velocità. Corpi provenienti da orbite intorno alla stella arrivano di solito più veloci, perché alla velocità di fuga dal pianeta si aggiunge quella relativa fra le due orbite; la stima con il valore minimo dà dunque un limite inferiore dell'energia.

## La massa e l'energia {#energia}

I geologi usano una regola empirica: un impatto scava una cavità circa venti volte più larga del corpo che la produce. Per il cratere Miqua il corpo misurava quindi intorno ai 3,5 metri. Se era di ferro e nichel, come suggeriscono i frammenti, la sua densità era vicina a 7800 chilogrammi per metro cubo, e una sfera di 3,5 metri di diametro ha un volume di circa $\frac\pi6\cdot3{,}5^3\approx22{,}4$ metri cubi. La massa è dunque circa 175 tonnellate, e l'energia cinetica all'impatto almeno
$$E\approx\tfrac12\cdot1{,}75\cdot10^5\ \mathrm{kg}\cdot(9{,}36\cdot10^3\ \mathrm{m/s})^2\approx7{,}7\cdot10^{12}\ \mathrm J.$$
Una tonnellata di tritolo libera convenzionalmente $4{,}184\cdot10^9$ joule, e l'impatto equivale quindi a circa 1,8 chilotoni di esplosivo. Arcangelo Iacobelli nota che un errore del 20 per cento sul diametro del corpo diventa un errore del 70 per cento sulla massa, perché il volume cresce con il cubo; per una stima va bene, ma il numero va dato con una sola cifra significativa sicura.

## Una legge con un solo gruppo {#legge}

Per la seconda domanda Gregorio propone un modello semplice: il diametro $D$ del cratere dipenda soltanto dall'energia $E$ dell'impatto, dalla densità $\rho$ del ghiaccio colpito e dalla gravità $g$, che determina quanto lavoro serve per sollevare il materiale scavato. Le dimensioni sono $[E]=ML^2T^{-2}$, $[\rho]=ML^{-3}$, $[g]=LT^{-2}$ e $[D]=L$. Le grandezze sono quattro e la matrice delle dimensioni ha rango tre, quindi esiste un solo gruppo adimensionale. Cercando $D^aE^b\rho^cg^d$ privo di dimensioni, la massa dà $b+c=0$, il tempo $-2b-2d=0$, la lunghezza $a+2b-3c+d=0$. Con $a=1$ si ottiene $b=-1/4$, $c=1/4$, $d=1/4$, e la legge deve avere la forma
$$D=K\left(\frac E{\rho g}\right)^{1/4},$$
con $K$ numero puro. È un risultato notevole: il diametro cresce soltanto con la radice quarta dell'energia. Un impatto sedici volte più energetico produce un cratere largo il doppio.

## La costante tarata sul cratere {#costante}

Il valore di $K$ resta fuori dall'analisi delle dimensioni, e lo si può stimare con il cratere stesso. Con $E\approx7{,}7\cdot10^{12}$ joule, una densità del ghiaccio di circa 920 chilogrammi per metro cubo e $g=8{,}21$ metri al secondo quadrato, la grandezza $(E/\rho g)^{1/4}$ vale circa 180 metri. Il diametro osservato, 69 metri, dà $K\approx0{,}39$. Con questa costante la classe può prevedere il cratere di un altro impatto nello stesso ghiaccio: un corpo di ferro di 7 metri, con otto volte la massa e la stessa velocità, produrrebbe un cratere largo $69\cdot8^{1/4}\approx116$ metri.

La legge permette anche un confronto fra pianeti. Lo stesso corpo, alla stessa velocità, su un ghiaccio uguale ma con la gravità terrestre, scaverebbe un cratere più piccolo di un fattore $(8{,}21/9{,}81)^{1/4}\approx0{,}96$: circa 66 metri. La gravità ridotta del pianeta allarga i crateri, ma di poco, perché entra con la radice quarta. Arcangelo osserva che la velocità di impatto sulla Terra sarebbe però maggiore, almeno 11,2 chilometri al secondo, e l'energia crescerebbe di circa il 43 per cento; il confronto corretto richiede di cambiare tutte le grandezze che cambiano.

## Il tempo di formazione {#tempo}

L'analisi delle dimensioni dà anche una stima del tempo che il cratere impiega a formarsi. Il materiale scavato viene lanciato verso l'alto e ricade sotto l'azione della gravità, e con il diametro e la gravità si può costruire un solo tempo: $\sqrt{D/g}=\sqrt{69/8{,}21}\approx2{,}9$ secondi. Il cratere si forma dunque in qualche secondo, il tempo di un volo balistico dei frammenti. Anche qui un fattore numerico sconosciuto separa la stima dal valore vero, ma l'ordine di grandezza è affidabile: un cratere di settanta metri non si forma né in un millesimo di secondo né in un minuto.

## Che cosa la stima trascura {#limiti}

Gregorio elenca le ipotesi nascoste nella legge. Il diametro dipende davvero soltanto dall'energia? Due corpi con la stessa energia, uno piccolo e velocissimo e uno grande e lento, trasferiscono al ghiaccio quantità di moto diverse, e la profondità a cui depositano l'energia cambia. I planetologi usano leggi con più gruppi adimensionali e con esponenti un po' diversi da un quarto, tarati su esperimenti di laboratorio e su esplosioni. Per crateri piccoli conta anche la resistenza del materiale, che il modello ignora; per crateri molto grandi le pareti crollano e il cratere finale è più largo e meno profondo di quello scavato inizialmente. Per un cratere di settanta metri nel ghiaccio la legge della gravità resta una prima approssimazione ragionevole, e la costante tarata su un cratere vero ne assorbe in parte i difetti; usarla per crateri molto diversi richiederebbe nuove tarature.

## Per verificare la stima {#esercizi}

::: esercizio L'equivalente in tritolo [base]
Un corpo di 50 tonnellate colpisce il pianeta a 9,4 chilometri al secondo. A quante tonnellate di tritolo equivale l'impatto?
>>> soluzione
L'energia è $\frac12\cdot5\cdot10^4\cdot(9{,}4\cdot10^3)^2\approx2{,}2\cdot10^{12}$ joule, cioè circa $2{,}2\cdot10^{12}/4{,}184\cdot10^9\approx530$ tonnellate di tritolo.
:::

::: esercizio Il cratere di un corpo più piccolo [medio]
Con la legge $D=K(E/\rho g)^{1/4}$ e la costante tarata sul cratere Miqua, quanto sarebbe largo il cratere prodotto da un corpo di ferro di 1,75 metri, cioè di metà diametro, alla stessa velocità?
>>> soluzione
La massa, e quindi l'energia, diventa un ottavo. Il diametro si moltiplica per $(1/8)^{1/4}\approx0{,}59$: circa 41 metri.
:::

::: esercizio Il gruppo con la velocità [medio]
Supponi che il diametro dipenda dalla massa $m$ e dalla velocità $v$ del corpo separatamente, oltre che da $\rho$ e $g$. Quanti gruppi adimensionali ci sono? Scrivine due.
>>> soluzione
Le grandezze sono cinque, $D$, $m$, $v$, $\rho$, $g$, con rango tre: i gruppi sono due. Una scelta è $\Pi_1=D(\rho/m)^{1/3}$, il rapporto fra il diametro del cratere e una dimensione del corpo, e $\Pi_2=gm^{1/3}/(\rho^{1/3}v^2)$, che confronta la gravità con l'inerzia dell'impatto. La legge ha la forma $\Pi_1=F(\Pi_2)$, e la funzione $F$ va trovata con gli esperimenti.
:::
