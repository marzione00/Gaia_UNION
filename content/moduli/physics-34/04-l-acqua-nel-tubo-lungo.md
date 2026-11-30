---
id: m04
titolo: L'acqua nel tubo lungo
sottotitolo: Analogia raccontata sotto l'arco di Tongi, durante una sosta del rover, con l'acqua che scorre in un tubo lungo e una massa appesa a una molla, per capire perché una bobina si oppone ai cambiamenti della corrente come un'acqua pesante si oppone ai cambiamenti della portata, perché un circuito con bobina e condensatore oscilla e in quali punti il paragone smette di funzionare
tipo: analogia
livello: base
minuti: 25
luogo: raro:arco
concetti: induttanza e circuiti RL; oscillazioni LC; energia del campo magnetico; legge di Lenz
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Induttanza e circuiti RL», «L'energia del campo magnetico» e «Oscillazioni LC»
---
L'arco di Tongi è un ponte di roccia scura, scavato da qualche antica erosione che il pianeta senz'aria non conosce più, sulla piana a sud di {{colonia}}. Duccio Vannini e Matilde Rovelli vi fermano il rover per controllare un cavo dell'osservatorio. Nell'attesa che il calcolatore del rover finisca un collegamento, Matilde chiede a Duccio di spiegarle un punto rimasto oscuro dopo la lezione, cioè perché la corrente in una bobina non può cambiare di colpo, e perché, se la si interrompe bruscamente, salta fuori una scintilla.

## L'acqua che non si ferma {#acqua}

Duccio le propone di pensare all'impianto dell'acqua della colonia, che porta l'acqua dai serbatoi alle serre attraverso un tubo lungo quasi un chilometro. Quando una valvola si apre, l'acqua raggiunge la velocità finale gradualmente, perché tutta la colonna d'acqua, migliaia di chilogrammi, deve essere accelerata, e la portata cresce un poco alla volta. Quando la valvola si chiude di colpo, l'acqua in moto ha bisogno di tempo per fermarsi, e la sua quantità di moto spinge contro la valvola e produce un picco di pressione, il colpo d'ariete, che fa vibrare il tubo con un rumore secco. Per questo le valvole della colonia si chiudono lentamente.

La bobina si comporta come quella colonna d'acqua. Quando la corrente cambia, il flusso magnetico della bobina cambia, e la legge di Faraday fa comparire nella bobina stessa una forza elettromotrice, $-L\,dI/dt$, che si oppone alla variazione. La grandezza $L$, l'**induttanza**, gioca il ruolo della massa dell'acqua: più è grande, più la corrente resiste ai cambiamenti. Chiudendo un circuito con una bobina, la corrente cresce gradualmente; aprendolo di colpo, la variazione $dI/dt$ diventa enorme, e la forza elettromotrice autoindotta può superare migliaia di volt, abbastanza per far saltare una scintilla fra i contatti dell'interruttore. È il colpo d'ariete della corrente.

## Il tempo di partenza {#tempo}

Matilde chiede quanto tempo impieghi la corrente ad arrivare al valore finale. Nel tubo, risponde Duccio, dipende dalla massa dell'acqua e dall'attrito delle pareti: un'acqua pesante e un tubo largo e liscio richiedono più tempo. In un circuito con una resistenza $R$ e un'induttanza $L$ la corrente sale verso il valore finale con una costante di tempo $L/R$: dopo un tempo $L/R$ ha raggiunto il 63 per cento del valore finale, dopo cinque volte quasi tutto. Una bobina da un henry con dieci ohm di resistenza ha una costante di tempo di un decimo di secondo. Più la resistenza è piccola, più la corrente ci mette ad arrivare, come l'acqua di un tubo liscio che accelera a lungo prima che l'attrito la equilibri.

## L'energia nella corrente {#energia}

L'acqua in moto porta con sé un'energia cinetica, $\tfrac12mv^2$, che è proprio quella che si scarica sulla valvola nel colpo d'ariete. Anche una bobina percorsa da corrente immagazzina un'energia, $\tfrac12LI^2$, con l'induttanza al posto della massa e la corrente al posto della velocità. Matilde chiede dove si trovi quell'energia. Nel tubo è nell'acqua in moto; nella bobina, spiega Duccio, è nel campo magnetico che la corrente produce, con una densità $B^2/(2\mu_0)$ per ogni metro cubo. Quando la corrente si interrompe, quell'energia deve andare da qualche parte, e la scintilla è la strada più rapida.

## La molla e la massa {#molla}

Duccio aggiunge un secondo pezzo all'analogia. Si immagini il tubo chiuso in fondo da una membrana elastica. L'acqua spinta contro la membrana la deforma, rallenta, si ferma, e poi la membrana la respinge indietro: l'acqua oscilla avanti e indietro, scambiando energia cinetica con energia elastica. È lo stesso moto di una massa appesa a una molla. Il **condensatore** fa la parte della membrana: la corrente lo carica, e la carica accumulata spinge la corrente nel verso opposto. Un circuito con una bobina e un condensatore oscilla con la frequenza $1/(2\pi\sqrt{LC})$, come la massa sulla molla oscilla con $1/(2\pi\sqrt{m/k})$: l'induttanza corrisponde alla massa, l'inverso della capacità alla rigidità della molla. Una bobina più grande rallenta l'oscillazione, come una massa più pesante; un condensatore più grande la rallenta anch'esso, come una molla più morbida.

## Lo smorzamento {#attrito}

Matilde chiede che cosa corrisponda, nel circuito, all'attrito che prima o poi ferma l'acqua che oscilla contro la membrana. Duccio indica la resistenza dei fili: a ogni oscillazione una parte dell'energia si trasforma in calore, come l'acqua che sfrega contro le pareti del tubo, e l'oscillazione si spegne in un certo numero di cicli. Un tubo liscio e largo lascia oscillare l'acqua a lungo; un circuito con poca resistenza oscilla a lungo, e si dice che ha un alto fattore di qualità. Nel tubo, aggiunge Duccio, si può anche spingere l'acqua al ritmo giusto, con una pompa che pulsa alla frequenza propria: piccole spinte ben sincronizzate producono grandi oscillazioni, come nella risonanza di un circuito.

## Dove l'acqua sbaglia {#limite}

Mentre il rover finisce il collegamento, Duccio elenca i limiti dell'analogia. L'acqua è una sostanza che si sposta davvero da un punto all'altro del tubo; in un filo gli elettroni si muovono lentissimi, a frazioni di millimetro al secondo, e l'energia viaggia nei campi intorno al filo, alla velocità della luce. L'inerzia dell'acqua è nell'acqua stessa; quella della corrente è nel campo magnetico, che si estende fuori dalla bobina e può indurre correnti in un'altra bobina vicina, cosa che un tubo d'acqua non fa con un tubo accanto. Infine il colpo d'ariete viaggia lungo il tubo alla velocità del suono nell'acqua, poco più di un chilometro al secondo, mentre un circuito della colonia si comporta come un tutto unico finché le sue dimensioni restano piccole rispetto alla lunghezza d'onda delle sue oscillazioni. Il paragone aiuta a capire perché la corrente in una bobina cambia con calma e perché un circuito con un condensatore oscilla; per i numeri e per le bobine accoppiate servono le leggi dell'induzione.

## Che cosa resta {#bilancio}

Una bobina si oppone ai cambiamenti della corrente come una colonna d'acqua pesante si oppone ai cambiamenti della portata: la forza elettromotrice autoindotta $-L\,dI/dt$ fa la parte dell'inerzia, e un'interruzione brusca produce una sovratensione, come il colpo d'ariete. In un circuito RL la corrente cambia con costante di tempo $L/R$, e l'energia $\tfrac12LI^2$ è immagazzinata nel campo magnetico. Con un condensatore, che fa da membrana elastica, il circuito oscilla con frequenza $1/(2\pi\sqrt{LC})$, come una massa su una molla. Il paragone sbaglia sulla natura di ciò che si muove, sulla posizione dell'energia e sugli accoppiamenti fra bobine vicine.

## Domande di controllo {#controllo}

::: esercizio La costante di tempo [base]
Una bobina di 0,50 H ha una resistenza di 25 Ω. Quanto vale la costante di tempo? Dopo quanto la corrente arriva a circa il 99 per cento del valore finale?
>>> soluzione
$\tau = L/R = 0{,}50/25 = 0{,}020$ s. Dopo circa cinque costanti di tempo, $0{,}10$ s, la corrente è al 99 per cento.
:::

::: esercizio L'energia della bobina [medio]
Quanta energia immagazzina la bobina dell'esercizio precedente con una corrente di 2,0 A? A quale velocità dovrebbe muoversi un chilogrammo d'acqua per avere la stessa energia cinetica?
>>> soluzione
$U = \tfrac12LI^2 = 0{,}5\times0{,}50\times4{,}0 = 1{,}0$ J. Con $\tfrac12mv^2 = 1{,}0$ J e $m = 1$ kg si ha $v = \sqrt{2} \approx 1{,}4$ m/s.
:::

::: esercizio La sovratensione [avanzato]
La corrente di 2,0 A nella bobina da 0,50 H viene interrotta in 10 µs. Quale forza elettromotrice media compare? Perché i circuiti con bobine hanno un diodo in parallelo?
>>> soluzione
$|\mathcal E| = L\,\Delta I/\Delta t = 0{,}50\times2{,}0/10^{-5} = 1{,}0\times10^{5}$ V. Il diodo offre alla corrente una strada attraverso cui continuare a scorrere e spegnersi con calma, e la sovratensione resta di pochi volt.
:::
