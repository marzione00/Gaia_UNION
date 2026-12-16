---
id: m14
titolo: Dal sasso al pianeta
sottotitolo: La densità come ponte fra la chimica, la geologia dei pianeti, la biologia e l'astronomia, a partire da un meteorite trovato vicino a {{colonia}}
tipo: ponte
livello: approfondisci
minuti: 35
luogo: minore:meteorite
concetti: definizione di densità; densità dei miscugli; stati di aggregazione; galleggiamento e densità relativa; densità dei gas
fonti: J. T. Wasson, Meteorites. Classification and Properties, Springer, 1974, per le densità dei meteoriti; A. M. Dziewonski, D. L. Anderson, Preliminary reference Earth model, Physics of the Earth and Planetary Interiors 25 (1981) 297-356; NASA, Planetary Fact Sheet, National Space Science Data Center; Libro della galassia, capitolo «Materia, proprietà e densità»
c-vp: 4/3*pi*(R*1000)^3
c-rp: M/vp
c-x3: (rp-4500)/(11000-4500)
c-xc: x3^(1/3)
c-rcore: xc*R
c-rpg: rp/1000
---
## Un sasso caduto dal cielo {#meteorite}

A un'ora di cammino da {{colonia}} un gruppo di cercatori ha trovato due meteoriti a pochi metri di distanza l'uno dall'altro. Il primo è una roccia scura, con piccole sfere grigie incastonate, che pesa più di un sasso comune della stessa grandezza; il secondo è un blocco di metallo con una crosta bruna, pesantissimo. In laboratorio la pesata idrostatica dà per il primo una densità di 3,5 grammi per centimetro cubo, per il secondo di 7,8. Sono i valori tipici di una condrite ordinaria, un meteorite roccioso con granuli di metallo, e di un meteorite ferroso, una lega di ferro e nichel.

I due numeri bastano per aprire un discorso che va molto oltre la chimica di laboratorio. La densità è una delle poche proprietà che si possono misurare allo stesso modo su un granulo, su una persona, su un pianeta e su una stella, e i suoi valori collegano discipline lontane.

## La geologia: che cosa c'è dentro {{pianeta}} {#pianeta}

La densità media di un pianeta si ricava da due numeri: la massa, che si misura dal moto dei satelliti o delle sonde che gli orbitano intorno, e il raggio. Per {{pianeta}}, con una massa di {{M|3}} chilogrammi e un raggio di {{R|0}} chilometri, il volume è $\tfrac{4}{3}\pi R^3 \approx {{vp|3}}$ metri cubi e la densità media è

$$\bar\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx {{rp|0}}\un{kg/m^3} ,$$

cioè {{rpg|2}} grammi per centimetro cubo. Le rocce della superficie, come quelle dell'affioramento vicino alla colonia, hanno densità intorno a 2,7. Se il pianeta fosse fatto interamente di quelle rocce, la sua densità media sarebbe molto più bassa. La conclusione è che all'interno deve esserci materiale molto più denso.

Un modello a due strati rende il ragionamento quantitativo. Si supponga un nucleo di ferro, che compresso dalle pressioni interne ha una densità media di circa 11 grammi per centimetro cubo, avvolto da un mantello di rocce compresse con densità media di circa 4,5. Se il nucleo ha raggio $x R$, la densità media del pianeta è la media dei due strati pesata con i volumi:

$$\bar\rho = \rho_m\,(1 - x^3) + \rho_c\, x^3 \quad\Rightarrow\quad x^3 = \frac{\bar\rho - \rho_m}{\rho_c - \rho_m} .$$

Con i numeri di {{pianeta}} si ottiene $x \approx {{xc|2}}$: il nucleo avrebbe un raggio di circa {{rcore|0}} chilometri. Per la Terra, con densità media 5,51 grammi per centimetro cubo, lo stesso modello dà un nucleo con un raggio pari a poco più di metà di quello del pianeta, in buon accordo con il valore misurato dalla sismologia, circa 3480 chilometri su 6371. È la regola delle miscele del laboratorio, applicata a un intero pianeta.

## I meteoriti come campioni dell'interno {#campioni}

I due meteoriti dei cercatori sono qualcosa di più di una curiosità. Secondo l'interpretazione oggi più accettata, i meteoriti ferrosi sono frammenti dei nuclei di piccoli corpi che si sono fusi e differenziati nei primi milioni di anni del sistema planetario: il ferro, più denso, è sceso al centro, le rocce più leggere sono rimaste fuori. Le condriti sono invece frammenti di corpi che non si sono mai fusi, e conservano la miscela originaria di roccia e metallo. In un museo di meteoriti la densità permette quindi di vedere, in piccolo, la stessa separazione per densità che ha prodotto i nuclei dei pianeti.

## La biologia: galleggiare da vivi {#biologia}

Il corpo umano ha una densità media molto vicina a quella dell'acqua, poco sopra o poco sotto a seconda della quantità d'aria nei polmoni e del rapporto fra grasso e muscolo: il grasso ha una densità di circa 0,9, il muscolo di circa 1,06. Con i polmoni pieni quasi tutti galleggiano in acqua dolce, a polmoni vuoti molti affondano. In un'acqua molto salata, come quella di un lago salato terrestre con densità superiore a 1,2, si galleggia senza sforzo con una parte notevole del corpo fuori dall'acqua.

Molti pesci regolano la propria densità con la vescica natatoria, un sacco pieno di gas di cui variano il volume: aumentandolo, la densità media del pesce diminuisce e il pesce sale. Su {{pianeta}}, con una gravità di {{g|2}} metri al secondo quadrato, un nuotatore galleggerebbe con la stessa frazione del corpo fuori dall'acqua che sulla Terra, perché la frazione immersa dipende soltanto dal rapporto fra le densità. La gravità cambia invece il peso e la spinta in proporzione, e quindi la fatica di nuotare in verticale o di uscire dall'acqua.

## L'astronomia: da Saturno alle stelle morte {#astronomia}

Le densità degli oggetti astronomici coprono un intervallo vastissimo. Saturno, un gigante fatto soprattutto di idrogeno ed elio, ha una densità media di circa 0,69 grammi per centimetro cubo, minore di quella dell'acqua. Il Sole ne ha circa 1,41, poco più dell'acqua, anche se al centro, compresso dal proprio peso, il gas raggiunge densità di oltre cento grammi per centimetro cubo. Una nana bianca, il residuo di una stella come il Sole, ha densità di circa una tonnellata per centimetro cubo; una stella di neutroni arriva a centinaia di milioni di tonnellate per centimetro cubo, una densità paragonabile a quella dei nuclei atomici.

In tutti questi casi la definizione è la stessa del laboratorio di {{colonia}}, massa divisa per volume. Cambia il modo di misurare le due grandezze: con una bilancia e un cilindro graduato per un sasso, con le orbite e i telescopi per un pianeta o una stella.

## Domande di controllo {#controllo}

::: esercizio Un pianeta di sola roccia [medio]
Che densità media avrebbe un pianeta delle dimensioni di {{pianeta}} fatto soltanto di rocce come quelle della superficie, con 2,7 grammi per centimetro cubo, trascurando la compressione? Che massa avrebbe?
>>> soluzione
La densità sarebbe 2,7 grammi per centimetro cubo, e la massa $2700 \times {{vp|3}} \approx 3{,}2\cdot10^{24}$ chilogrammi, circa la metà di quella vera. La differenza mostra che l'interno contiene materiale più denso, o che le rocce sono fortemente compresse, o entrambe le cose.
:::

::: esercizio Il nucleo più denso [avanzato]
Nel modello a due strati, come cambia il raggio stimato del nucleo se si suppone che il ferro abbia una densità media di 12 invece di 11, a parità del resto?
>>> soluzione
Il denominatore $\rho_c - \rho_m$ cresce da 6,5 a 7,5, quindi $x^3$ diminuisce di circa il 13% e $x$ di circa il 5%. Un nucleo più denso basta a spiegare la stessa densità media con un volume minore.
:::
