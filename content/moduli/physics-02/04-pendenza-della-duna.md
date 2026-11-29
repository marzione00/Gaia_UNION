---
id: m04
titolo: La pendenza della duna
sottotitolo: Misurare l'angolo del versante sottovento di una barcana e scomporre il peso di un granello lungo il pendio
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:barcane
concetti: scomposizione lungo direzioni oblique; cambio di assi e rotazioni; equilibrio di forze; incertezza delle misure vettoriali; modulo, direzione e verso; trigonometria e radianti
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafo «Versori, proiezioni e componenti lungo direzioni oblique»; R. A. Bagnold, The Physics of Blown Sand and Desert Dunes (1941); M. G. Kleinhans e altri, Static and dynamic angles of repose in loose granular materials under reduced gravity, Journal of Geophysical Research 116 (2011) E11004; le misure sono di fantasia
c-hm: (3.30+3.36+3.28+3.41+3.33+3.35)/6
c-tm: asin(hm/6)*180/pi
c-sh: sqrt(((3.30-hm)^2+(3.36-hm)^2+(3.28-hm)^2+(3.41-hm)^2+(3.33-hm)^2+(3.35-hm)^2)/5)
c-se: sh/sqrt(6)
c-dt: se/(6*cos(tm*pi/180))*180/pi
c-gp: g*sin(tm*pi/180)
c-gq: g*cos(tm*pi/180)
c-mu: tan(tm*pi/180)
c-gs: g*sin(9*pi/180)
---
## Una duna come banderuola {#banderuola}

A una mezz'ora di rover dalla colonia comincia il campo delle barcane, dune isolate a forma di mezzaluna che si muovono sulla pianura dura come un gregge. Ogni barcana ha due versanti. Quello esposto al vento sale dolce, con una pendenza di pochi gradi; quello sottovento è ripido e liscio, un piano inclinato su cui la sabbia scivola a piccole valanghe. Le due punte della mezzaluna, le corna, si allungano nel verso in cui soffia il vento. Lo aveva descritto nel 1941 l'ingegnere britannico Ralph Bagnold, che studiò la sabbia del deserto libico e la riprodusse in una galleria del vento.

Una barcana è quindi una banderuola naturale. La retta che passa per la cima della duna e per il punto di mezzo fra le corna indica la direzione del vento dominante, e le corna ne indicano il verso. Selin Aydın usa le barcane per orientarsi nelle giornate in cui la sabbia sollevata nasconde la stella. La squadra di Ada Ferri, con quattro ragazzi della scuola, misura quel giorno l'asse di una barcana alta una decina di metri: le corna puntano verso una rotta di circa 70 gradi, e il vento dominante soffia quindi da circa 250 gradi, da ovest-sud-ovest verso est-nord-est.

La seconda misura è più delicata, e riguarda il versante ripido. La sabbia secca resta ferma su un pendio soltanto fino a un certo angolo, detto angolo di riposo; oltre quell'angolo scivola. L'esperimento vuole misurarlo su {{pianeta}} e capire, con i vettori, perché esiste.

## Materiale e metodo {#metodo}

La squadra porta due paletti, una corda graduata, una livella da muratore lunga un metro, un filo a piombo e un metro rigido. Il metodo usa un triangolo rettangolo. Un paletto si pianta in cima al versante sottovento, un secondo più in basso, lungo la linea di massima pendenza. La corda tesa fra i due paletti, appoggiata sulla sabbia, segue il pendio: la sua lunghezza fra due tacche, sei metri esatti, è l'ipotenusa del triangolo. Il dislivello fra le due tacche è il cateto verticale, e si misura con la livella e il filo a piombo. Il seno dell'angolo del pendio vale il rapporto fra dislivello e ipotenusa.

La squadra sceglie sei linee di massima pendenza diverse, distanti alcuni metri l'una dall'altra, e ripete la misura su ciascuna. La scelta serve a separare due fonti di variabilità: quella della misura, dovuta alla lettura della livella e alle piccole irregolarità della superficie, e quella vera del pendio, che può essere un poco più ripido in un punto che in un altro. Con sei misure si possono stimare la media e la dispersione.

## Le misure {#misure}

| Linea | Ipotenusa (m) | Dislivello (m) | Angolo |
|---|---|---|---|
| 1 | 6,00 | 3,30 | 33,4° |
| 2 | 6,00 | 3,36 | 34,1° |
| 3 | 6,00 | 3,28 | 33,1° |
| 4 | 6,00 | 3,41 | 34,6° |
| 5 | 6,00 | 3,33 | 33,7° |
| 6 | 6,00 | 3,35 | 33,9° |

Il dislivello medio vale {{hm|3}} m, con una deviazione standard di circa {{sh|3}} m e un'incertezza della media di circa {{se|3}} m. L'angolo corrispondente al dislivello medio vale circa {{tm|1}} gradi. L'incertezza della media sul dislivello si traduce in un'incertezza sull'angolo: poiché $h = L\sin\theta$, una variazione piccola di $h$ produce una variazione di $\theta$ pari a $\Delta h/(L\cos\theta)$, in radianti. Con i numeri della squadra si ottiene circa {{dt|1}} gradi. La misura si scrive quindi $\theta = ({{tm|1}} \pm {{dt|1}})^\circ$, con la sola incertezza statistica.

A questa incertezza vanno aggiunte quelle sistematiche. La corda appoggiata sulla sabbia si incurva leggermente nelle piccole conche del pendio, e la sua lunghezza misura allora più dell'ipotenusa vera; la livella ha una sua tolleranza; il filo a piombo oscilla nel vento. La squadra stima che insieme valgano qualche decimo di grado. Il versante esposto al vento, misurato con lo stesso metodo, ha una pendenza di circa 9 gradi.

## Il peso di un granello sul pendio {#scomposizione}

Per capire perché la sabbia si ferma proprio a quell'angolo, Ada fa disegnare ai ragazzi le forze che agiscono su un granello appoggiato al pendio. Sono tre: il peso, diretto verticalmente verso il basso; la forza normale, che il pendio esercita perpendicolarmente alla sua superficie; l'attrito, parallelo alla superficie e diretto verso l'alto del pendio, che si oppone allo scivolamento.

Con gli assi orizzontale e verticale, il peso ha una sola componente, mentre la normale e l'attrito ne hanno due ciascuna. Conviene ruotare gli assi in modo che l'asse $x$ sia parallelo al pendio, diretto verso il basso, e l'asse $y$ perpendicolare a esso. In questi assi la normale e l'attrito hanno una sola componente ciascuno, e il peso si scompone in due: la componente lungo il pendio vale $mg\sin\theta$, quella perpendicolare vale $mg\cos\theta$. Con la gravità di {{pianeta}}, {{g|2}} m/s², e l'angolo misurato, le due componenti dell'accelerazione di gravità valgono circa {{gp|2}} m/s² lungo il pendio e {{gq|2}} m/s² perpendicolarmente.

Un controllo utile è verificare che il modulo si conservi: $\sqrt{{{gp|2}}^2 + {{gq|2}}^2}$ deve tornare a ${{g|2}}$. Il cambio di assi ha cambiato le componenti, e il vettore è rimasto lo stesso.

## Il confronto con il modello {#confronto}

Il granello resta fermo se l'attrito riesce a equilibrare la componente del peso lungo il pendio. Nel modello più semplice l'attrito statico massimo vale $\mu N$, dove $\mu$ è il coefficiente di attrito e $N = mg\cos\theta$ è la forza normale. La condizione di equilibrio diventa

$$ mg\sin\theta \le \mu\, mg\cos\theta \qquad\Rightarrow\qquad \tan\theta \le \mu . $$

L'angolo di riposo è quindi l'angolo per cui $\tan\theta = \mu$: con l'angolo misurato, il coefficiente di attrito efficace della sabbia vale circa {{mu|2}}. La massa e la gravità compaiono da entrambe le parti della disuguaglianza e si semplificano: secondo il modello, l'angolo di riposo dipende soltanto dal materiale, e una duna della stessa sabbia avrebbe lo stesso pendio sulla Terra, su {{pianeta}} o su una luna.

Il valore misurato è in buon accordo con quello delle dune terrestri, dove il versante sottovento delle barcane sta di solito intorno ai 30-35 gradi. La squadra annota però che il modello trascura molte cose: la forma dei granelli, la loro umidità, il fatto che una sabbia in movimento e una sabbia ferma si comportino in modo diverso. Le valanghe cominciano quando il pendio supera un angolo statico, e si fermano a un angolo dinamico più basso.

## Che cosa resta da capire {#resta}

Nel 2011 Maarten Kleinhans e i suoi colleghi misurarono gli angoli di riposo di diversi materiali in cilindri rotanti a bordo di un aereo in volo parabolico, con gravità efficaci da un decimo di quella terrestre fino a quella terrestre. Trovarono che a gravità molto ridotta l'angolo statico cresce di circa 5 gradi e quello dinamico diminuisce di circa 10: il modello semplice, con un attrito indipendente dalla gravità, è un'approssimazione. Su {{pianeta}} la gravità è più alta di quella terrestre, e nessuna misura nota dice in che verso e di quanto cambino gli angoli in queste condizioni.

La squadra propone quindi un seguito dell'esperimento: misurare con lo stesso metodo l'angolo statico, appena prima di una valanga, e l'angolo dinamico, appena dopo, e confrontarli con quelli della stessa sabbia misurati sulla Terra dai campioni conservati in colonia. Se i due pianeti dessero angoli diversi oltre le incertezze, la differenza sarebbe un'informazione nuova sulla fisica dei materiali granulari.

## Domande di controllo {#controllo}

::: esercizio Il versante esposto al vento [base]
Il versante esposto al vento ha una pendenza di 9°. Quanto vale la componente dell'accelerazione di gravità lungo questo pendio su {{pianeta}}? Perché la sabbia su questo versante resta ferma?
>>> soluzione
$g\sin 9^\circ \approx {{gs|2}}$ m/s². La sabbia resta ferma perché $\tan 9^\circ \approx 0{,}16$ è molto minore del coefficiente di attrito, circa {{mu|2}}: l'attrito basta a equilibrare il peso.
:::

::: esercizio Corde troppo lunghe [medio]
Se la corda, incurvandosi nelle conche, misurasse 6,00 m quando l'ipotenusa vera è di 5,95 m, l'angolo calcolato sarebbe troppo grande o troppo piccolo? Stima l'errore per un dislivello di 3,34 m.
>>> soluzione
Il seno calcolato, $3{,}34/6{,}00 \approx 0{,}557$, è minore di quello vero, $3{,}34/5{,}95 \approx 0{,}561$, e l'angolo risulta troppo piccolo: circa $33{,}8^\circ$ invece di $34{,}1^\circ$, un errore di circa tre decimi di grado.
:::
