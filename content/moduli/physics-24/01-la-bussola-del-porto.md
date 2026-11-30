---
id: m01
titolo: La bussola del porto
sottotitolo: Capitolo di campo sul molo e nella sala centrale, dove una bussola di bordo impazzisce vicino al cavo d'alimentazione delle gru, sul campo magnetico e sulla forza di Lorentz, sul moto delle cariche che spiraleggiano lungo le linee del campo, sulle forze che il campo esercita sulle correnti, sulle correnti che producono il campo e sui materiali che si magnetizzano
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: campo magnetico e forza di Lorentz; moto di cariche nel campo magnetico; forze magnetiche sulle correnti; sorgenti del campo e legge di Ampère; materiali magnetici e magnetizzazione
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Magnetismo, forza di Lorentz e sorgenti del campo»
---
## La bussola che sbaglia {#bussola}

Sul molo di {{colonia}} le barche dei pescatori sono ormeggiate accanto alle gru che scaricano i cesti di alghe coltivate nel golfo. Tommaso Rizzi ha preso in prestito una bussola di bordo per una gita sulla costa, e mentre aspetta la barca la appoggia su una bitta. L'ago punta verso nord; ma quando Tommaso la sposta di qualche passo, vicino al grosso cavo che porta la corrente alle gru, l'ago ruota di quasi novanta gradi. Thandiwe Mokoena, l'ingegnera della centrale sul fiume, ride: la bussola funziona benissimo, gli spiega, e sta misurando due campi magnetici insieme, quello del pianeta e quello della corrente nel cavo.

## Il campo magnetico {#campo}

Un ago magnetico è un piccolo magnete, e si orienta lungo le linee di un campo che esiste nello spazio intorno ai magneti e alle correnti: il campo magnetico $\vec B$. Le linee del campo escono dal polo nord di un magnete ed entrano nel polo sud, e a differenza di quelle del campo elettrico si chiudono sempre su se stesse. Un magnete tagliato a metà dà due magneti, ciascuno con il suo nord e il suo sud: in natura non si sono mai trovati poli magnetici isolati. In forma matematica, il flusso del campo magnetico attraverso qualunque superficie chiusa è nullo.

Il pianeta, come la Terra, si comporta come un grande magnete, prodotto dalle correnti del suo nucleo di ferro fuso. Alla latitudine della colonia la stazione meteorologica misura un campo di circa 40 microtesla, inclinato verso il basso di una sessantina di gradi rispetto all'orizzonte: la bussola ne sente la componente orizzontale.

## La forza di Lorentz {#lorentz}

Il campo magnetico agisce sulle cariche in moto. Una carica $q$ con velocità $\vec v$, in un campo elettrico $\vec E$ e in un campo magnetico $\vec B$, subisce la forza di Lorentz

$$\vec F = q\,(\vec E + \vec v \times \vec B).$$

La parte magnetica, $q\,\vec v \times \vec B$, ha due proprietà singolari. È nulla per una carica ferma, o che si muove parallelamente al campo, ed è massima quando la velocità è perpendicolare al campo, con modulo $qvB$. Ed è sempre perpendicolare alla velocità, quindi devia la carica senza mai accelerarla o rallentarla: la forza magnetica non compie lavoro.

L'unità del campo magnetico è il tesla: una carica di un coulomb che si muove a un metro al secondo perpendicolarmente a un campo di un tesla subisce la forza di un newton. Il tesla è un campo intenso: i magneti delle macchine per la risonanza magnetica arrivano a pochi tesla, il campo del pianeta è di decine di milionesimi di tesla.

## Le spirali delle aurore {#spirali}

Una carica che entra con velocità $v$ perpendicolare a un campo uniforme percorre una circonferenza, perché la forza magnetica fa da forza centripeta: $qvB = mv^2/r$, cioè

$$r = \frac{mv}{qB}.$$

Se la velocità ha anche una componente lungo il campo, la carica avanza lungo le linee mentre gira intorno a esse, e la traiettoria è un'elica. È ciò che accade alle particelle cariche del vento stellare che arrivano vicino al pianeta: il campo magnetico le cattura e le guida lungo le sue linee verso le regioni polari, dove scendono nell'atmosfera e la fanno brillare. Un elettrone da un kiloelettronvolt, che si muove a circa $1{,}9 \times 10^7$ m/s, in un campo di 40 µT gira su una circonferenza di meno di tre metri di raggio; un protone del vento stellare a 400 km/s, su una di un centinaio di metri.

## La forza sulle correnti {#fili}

Un filo percorso da corrente è pieno di cariche in moto, e il campo magnetico agisce su ciascuna. Sommando le forze si trova che un tratto di filo rettilineo di lunghezza $L$, percorso dalla corrente $I$ in un campo $\vec B$, subisce la forza

$$\vec F = I\,\vec L \times \vec B,$$

di modulo $ILB$ quando filo e campo sono perpendicolari. Nel campo del pianeta un metro di cavo con 100 ampere sente appena quattro millinewton, ma dentro un motore elettrico, dove i magneti producono un tesla, la stessa corrente produce cento newton per ogni metro di filo. Una spira percorsa da corrente in un campo magnetico subisce una coppia che tende a orientarla, come un ago magnetico: è il principio dei motori elettrici e degli strumenti a bobina mobile.

## Le correnti producono il campo {#sorgenti}

Nel 1820 Hans Christian Ørsted vide un ago magnetico deviare vicino a un filo percorso da corrente, e mostrò che elettricità e magnetismo sono legati. Una corrente rettilinea produce intorno a sé un campo le cui linee sono circonferenze centrate sul filo, con verso dato dalla regola della mano destra: con il pollice nel verso della corrente, le dita chiuse indicano il verso del campo. A distanza $r$ da un filo lungo il campo vale

$$B = \frac{\mu_0 I}{2\pi r}, \qquad \mu_0 = 4\pi \times 10^{-7}\ \text{T·m/A}.$$

Un cavo con 10 ampere, a cinque centimetri, produce 40 µT, quanto il campo del pianeta: la bussola di Tommaso, vicina al cavo delle gru che ne porta molti di più, era destinata a impazzire. Per questo le bussole delle barche si montano lontano dai cavi e dai motori, e i cavi d'alimentazione si fanno con i due conduttori affiancati, in modo che i campi delle correnti di andata e di ritorno quasi si annullino.

## Due fili che si attraggono {#paralleli}

Se un filo percorso da corrente produce un campo magnetico, e un campo magnetico agisce su un filo percorso da corrente, due fili vicini devono esercitare forze l'uno sull'altro. Il primo filo, con la corrente $I_1$, produce alla distanza $d$ il campo $\mu_0 I_1/2\pi d$; il secondo, con la corrente $I_2$, ne sente per ogni metro di lunghezza la forza

$$\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}.$$

La regola della mano destra mostra che due correnti nello stesso verso si attraggono e due correnti in versi opposti si respingono, il contrario di quanto accade fra cariche dello stesso segno. Due conduttori affiancati a un centimetro, con cento ampere ciascuno, si attraggono con una forza di 0,2 newton per metro. Nei grandi quadri elettrici della centrale, durante un cortocircuito, le correnti possono arrivare a decine di migliaia di ampere, e le sbarre di rame si piegherebbero se non fossero fissate con robusti supporti isolanti.

Per molti decenni questa forza è servita a definire l'ampere: la corrente che, percorrendo due fili paralleli a un metro di distanza, produce fra loro una forza di $2 \times 10^{-7}$ newton per metro. Dal 2019 l'ampere è definito fissando il valore della carica elementare, e la costante $\mu_0$ è diventata una grandezza misurata, uguale al valore storico entro una parte su un miliardo.

::: esercizio Le sbarre del quadro [medio]
Due sbarre parallele distanti 5,0 cm portano ciascuna 20 000 A in versi opposti durante un cortocircuito. Quale forza per metro si esercitano, e in che verso?
>>> soluzione
$F/L = 2 \times 10^{-7} \cdot (2 \times 10^4)^2/0{,}050 = 1600$ N/m, repulsiva perché le correnti hanno versi opposti.
:::

## La legge di Ampère {#ampere}

André-Marie Ampère trovò la regola generale. Lungo un qualunque percorso chiuso, la somma dei prodotti del campo per i tratti di percorso, la circuitazione di $\vec B$, è proporzionale alla corrente che attraversa il percorso:

$$\oint \vec B \cdot \mathrm{d}\vec l = \mu_0 I.$$

Per un filo rettilineo, scegliendo come percorso una circonferenza intorno al filo, la legge dà subito $B \cdot 2\pi r = \mu_0 I$, cioè la formula di prima. Per un solenoide lungo, una bobina con $n$ spire per metro, dà un campo interno uniforme $B = \mu_0 nI$: con mille spire per metro e due ampere, circa 2,5 millitesla, sessanta volte il campo del pianeta.

## I materiali magnetici {#materiali}

Riempiendo il solenoide con un nucleo di ferro il campo cresce di centinaia o migliaia di volte. Gli atomi del ferro sono piccoli magneti, per il moto e soprattutto per lo spin dei loro elettroni, e in regioni microscopiche, i domini, sono già allineati fra loro. Il campo del solenoide fa crescere i domini orientati come lui a spese degli altri, e il materiale acquista una magnetizzazione, un momento magnetico per unità di volume, che aggiunge il suo campo a quello della corrente. Il ferro, il nichel e il cobalto sono ferromagnetici; quasi tutti gli altri materiali rispondono al campo in modo debolissimo, rafforzandolo appena, i paramagnetici, o indebolendolo appena, i diamagnetici. Scaldato oltre circa 770 gradi, il ferro perde il suo ordine magnetico, perché l'agitazione termica distrugge l'allineamento dei domini.

## Lo scudo del pianeta {#scudo}

Il campo magnetico del pianeta fa anche da scudo. La stella emette di continuo un vento di protoni ed elettroni che viaggia a centinaia di chilometri al secondo, e le particelle cariche che si avvicinano al pianeta vengono deviate dalla forza di Lorentz lungo le linee del suo campo. La maggior parte del vento scorre intorno al pianeta senza toccarne l'atmosfera; soltanto nelle regioni polari, dove le linee del campo scendono verso il suolo, le particelle possono penetrare, e lì accendono le aurore. Un pianeta senza campo magnetico resta esposto al vento della stella, che nel corso di miliardi di anni può strappargli una parte dell'atmosfera. L'aria densa di {{pianeta}} deve qualcosa anche alla bussola di Tommaso.

::: esercizio Il protone del vento [base]
Con quale raggio gira un protone a 400 km/s in un campo di 40 µT?
>>> soluzione
$r = mv/eB = 1{,}67 \times 10^{-27} \cdot 4 \times 10^5/(1{,}602 \times 10^{-19} \cdot 4 \times 10^{-5}) \approx 104$ m.
:::

## Riassunto {#riassunto}

Il campo magnetico agisce sulle cariche in moto con la forza $q\vec v \times \vec B$, perpendicolare alla velocità, che non compie lavoro; nella forza di Lorentz si somma alla forza elettrica. Le cariche in un campo uniforme percorrono circonferenze di raggio $mv/qB$, o eliche, come le particelle che producono le aurore. Un filo percorso da corrente subisce la forza $I\vec L \times \vec B$. Le correnti producono campi magnetici, e la legge di Ampère lega la circuitazione del campo alla corrente concatenata: un filo produce $\mu_0 I/2\pi r$, un solenoide $\mu_0 nI$. I materiali ferromagnetici moltiplicano il campo perché i loro domini magnetici si allineano.

## Domande di controllo {#controllo}

::: esercizio La forza sul cavo [base]
Un cavo lungo 2,0 m porta 50 A perpendicolarmente a un campo di 0,20 T. Quanto vale la forza?
>>> soluzione
$F = ILB = 50 \cdot 2{,}0 \cdot 0{,}20 = 20$ N.
:::

::: esercizio Il campo del filo [base]
Quale campo produce un filo con 20 A a 10 cm di distanza?
>>> soluzione
$B = \mu_0 I/2\pi r = 2 \times 10^{-7} \cdot 20/0{,}10 = 4{,}0 \times 10^{-5}$ T, cioè 40 µT.
:::

::: esercizio Il raggio del protone [medio]
Quale raggio ha la circonferenza di un protone a $1{,}0 \times 10^6$ m/s in un campo di 0,10 T?
>>> soluzione
$r = mv/qB = 1{,}67 \times 10^{-27} \cdot 10^6/(1{,}602 \times 10^{-19} \cdot 0{,}10) \approx 0{,}10$ m.
:::

::: esercizio Il lavoro della forza magnetica [medio]
Perché un elettrone che gira in un campo magnetico uniforme mantiene la stessa energia cinetica?
>>> soluzione
La forza magnetica è sempre perpendicolare alla velocità, quindi il suo lavoro è nullo: cambia la direzione del moto, e il modulo della velocità resta costante.
:::
