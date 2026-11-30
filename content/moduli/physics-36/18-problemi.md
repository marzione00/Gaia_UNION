---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dai muoni che attraversano l'aria densa del pianeta agli orologi dei satelliti, dalle velocità che si compongono ai getti delle galassie lontane
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: postulati della relatività; relatività della simultaneità; dilatazione dei tempi; contrazione delle lunghezze; trasformazioni di Lorentz; intervallo e diagramma di Minkowski; composizione delle velocità; effetto Doppler relativistico; quantità di moto ed energia relativistiche; equivalenza fra massa ed energia; paradosso dei gemelli; relatività e navigazione satellitare
fonti: Libro della galassia, capitolo «Relatività ristretta», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-tl: 2*R*1000/299792458*1000
c-gm: g*(R*1000)^2
c-r2: R+20000
c-v2: sqrt(gm/(r2*1000))
c-sr2: v2^2/(2*299792458^2)*86400e6
c-gr2: gm/299792458^2*(1/(R*1000)-1/(r2*1000))*86400e6
c-n2: gr2-sr2
c-mar: g*300/299792458^2*86400e9
---
## I dati {#dati}

I problemi usano $c=3{,}00\times10^8$ m/s, la vita media propria del muone di 2,2 μs, l'energia di riposo del muone di 106 MeV, quella dell'elettrone di 0,511 MeV e quella del protone di 938 MeV. Il pianeta di {{colonia}} ha un raggio di {{R|0}} km e una gravità di {{g|2}} m/s². I muoni dei raggi cosmici nascono a circa 40 km di quota, e la stazione meteorologica di Marra sta 300 m sopra la piana della colonia. I satelliti della rete di navigazione orbitano a 15 000 km dal suolo, e i loro orologi, senza correzioni, anticiperebbero di alcune decine di microsecondi al giorno. Dove non è indicato altrimenti, i corpi si muovono lungo l'asse $x$ e le velocità positive puntano nel verso delle $x$ crescenti.

## Come verificare un risultato {#verifica}

In relatività il primo controllo è un limite. Ogni formula deve ridursi a quella di Galileo e di Newton quando $v$ è piccola rispetto a $c$: se un risultato relativistico per un rover o per un aereo differisce molto da quello classico, c'è un errore. Il secondo controllo è un tetto: nessuna velocità di un corpo, calcolata componendo velocità o dalla sua energia, può raggiungere o superare $c$, e un $\gamma$ minore di uno è impossibile.

Conviene poi chiedersi chi misura che cosa. Il tempo proprio è sempre il più breve fra i tempi misurati per due eventi, e la lunghezza propria la più lunga fra le lunghezze misurate per un oggetto; se il tempo dilatato esce minore di quello proprio, i due ruoli sono stati scambiati. Infine le unità: $\gamma$ e $\beta$ sono numeri puri, e un'energia in elettronvolt va convertita in joule prima di dividerla per $c^2$. Nelle trasformazioni di Lorentz conviene fissare all'inizio il verso positivo dell'asse $x$ e il segno di $v$: molti errori nascono da un sistema che si muove nel verso opposto a quello supposto, e si riconoscono perché portano a velocità composte superiori a $c$ o a intervalli che cambiano da un sistema all'altro.

## Livello base {#base}

::: esercizio Il muone a otto decimi [base]
Quanto vale $\gamma$ per $v=0{,}80\,c$, e quanto dura per un osservatore a terra la vita media di un muone a quella velocità?
>>> soluzione
$\gamma=1/\sqrt{1-0{,}64}=5/3\approx1{,}67$; la vita media misurata vale $1{,}67\times2{,}2\approx3{,}7$ μs.
:::

::: esercizio L'aria per un muone veloce [base]
Per un muone con $\gamma=100$, quanto è spesso lo strato di 40 km d'aria che deve attraversare?
>>> soluzione
$L=40/100=0{,}40$ km, cioè 400 m.
:::

::: esercizio Un grammo di massa [base]
Quanta energia corrisponde a una massa di 1,0 g?
>>> soluzione
$E=mc^2=1{,}0\times10^{-3}\times(3{,}00\times10^8)^2=9{,}0\times10^{13}$ J.
:::

::: esercizio Due sonde [base]
Una navetta si allontana a $0{,}60\,c$ e lancia in avanti una sonda a $0{,}60\,c$ rispetto a sé. Con quale velocità si muove la sonda rispetto al pianeta?
>>> soluzione
$u=1{,}20\,c/(1+0{,}36)\approx0{,}88\,c$.
:::

::: esercizio Attraverso il pianeta [base]
Quanto impiega un segnale radio a percorrere un tratto lungo quanto il diametro del pianeta?
>>> soluzione
$t=2\times{{R|0}}\times10^3/(3{,}00\times10^8)$, circa {{tl|1}} ms.
:::

## Livello medio {#medio}

::: esercizio I muoni che sopravvivono [medio]
Muoni con $\gamma=30$ nascono a 40 km di quota e scendono verticalmente quasi alla velocità della luce. Trascurando la perdita di energia, quale frazione arriva al suolo?
>>> soluzione
La distanza media di decadimento vale $\gamma c\tau=30\times3{,}00\times10^8\times2{,}2\times10^{-6}\approx19{,}8$ km; la frazione è $e^{-40/19{,}8}\approx0{,}13$.
:::

::: esercizio La galassia che fugge [medio]
Una sorgente si allontana a $0{,}50\,c$. Quanto vale il suo spostamento verso il rosso relativistico, e quanto darebbe la formula approssimata $z\approx\beta$?
>>> soluzione
$1+z=\sqrt{1{,}50/0{,}50}=\sqrt3\approx1{,}73$, quindi $z\approx0{,}73$; la formula approssimata darebbe 0,50.
:::

::: esercizio L'elettrone veloce [medio]
Si calcoli l'energia cinetica di un elettrone a $0{,}99\,c$ con la formula relativistica e con quella classica.
>>> soluzione
$\gamma\approx7{,}09$ e $K=(\gamma-1)\times0{,}511\approx3{,}1$ MeV; la formula classica dà $\tfrac12\times0{,}511\times0{,}99^2\approx0{,}25$ MeV.
:::

::: esercizio Un'orbita più alta [medio]
Un satellite orbita a 20 000 km dal suolo del pianeta. Il suo orologio perde {{sr2|1}} μs al giorno per la velocità e ne guadagna {{gr2|1}} per la quota. Quanto anticipa ogni giorno, e a quale errore di distanza corrisponde?
>>> soluzione
Anticipa di circa {{n2|1}} μs al giorno; moltiplicando per $c$, l'errore è di circa {{n2|1}} volte 300 m, cioè più di 9 km al giorno.
:::

::: esercizio Il viaggio a sei decimi [medio]
Una viaggiatrice va a una stella distante 4,0 anni luce a $0{,}60\,c$. Quanto dura l'andata per chi resta e per lei?
>>> soluzione
Per chi resta $4{,}0/0{,}60\approx6{,}7$ anni; per lei, con $\gamma=1{,}25$, circa 5,3 anni.
:::

## Livello avanzato {#avanzato}

::: esercizio I due lampi lontani [avanzato]
Due lampi avvengono nello stesso istante in due punti distanti 1,0 km lungo l'asse $x$ del sistema $S$. Quale intervallo di tempo li separa in un sistema che si muove a $0{,}60\,c$ lungo $x$?
>>> soluzione
$\Delta t'=\gamma(\Delta t-v\Delta x/c^2)=-1{,}25\times0{,}60\times1000/(3{,}00\times10^8)\approx-2{,}5$ μs: per quel sistema il lampo più avanti avviene prima.
:::

::: esercizio I protoni del grande acceleratore [avanzato]
Un protone ha un'energia totale di 6,8 TeV. Quanto vale il suo $\gamma$? Di quanti metri al secondo è più lento della luce, usando $1-\beta\approx1/(2\gamma^2)$?
>>> soluzione
$\gamma=6{,}8\times10^6/938\approx7{,}25\times10^3$; $c(1-\beta)\approx3{,}00\times10^8/(2\times5{,}26\times10^7)\approx2{,}9$ m/s.
:::

::: esercizio Il getto a quindici gradi [avanzato]
Un getto viaggia a $0{,}95\,c$ formando 15° con la linea di vista. Quanto vale la sua velocità apparente trasversale?
>>> soluzione
$\beta_{\rm app}=0{,}95\times\sin15°/(1-0{,}95\times\cos15°)\approx0{,}246/0{,}082\approx3{,}0$.
:::

::: esercizio La navetta da un chilogrammo [avanzato]
Quanta energia serve per portare una massa di 1,0 kg a $0{,}10\,c$? Si confronti con la formula classica.
>>> soluzione
$\gamma-1\approx0{,}00504$, quindi $K\approx0{,}00504\times9{,}0\times10^{16}\approx4{,}5\times10^{14}$ J. La formula classica dà $\tfrac12\times1{,}0\times(3{,}0\times10^7)^2=4{,}5\times10^{14}$ J: a un decimo di $c$ la differenza è ancora inferiore all'uno per cento.
:::

::: esercizio L'orologio di Marra [avanzato]
Un orologio alla stazione di Marra sta 300 m sopra uno nella colonia. Di quanti nanosecondi al giorno lo anticipa?
>>> soluzione
La frazione vale $g\,h/c^2$; moltiplicata per 86 400 s dà circa {{mar|1}} ns al giorno.
:::
