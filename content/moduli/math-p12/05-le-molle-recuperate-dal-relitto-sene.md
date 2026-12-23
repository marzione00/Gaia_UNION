---
id: m05
titolo: Le molle recuperate dal relitto Sene
sottotitolo: Un laboratorio con due carrelli e tre molle recuperate da una nave gru precipitata; la misura delle due pulsazioni dei modi normali, il passaggio dell'energia da un carrello all'altro, il calcolo delle costanti elastiche dai periodi e il problema generalizzato quando le masse diventano diverse
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:relitto
concetti: modi normali di oscillatori accoppiati; problema generalizzato e matrice delle masse; smorzamento e risposta libera
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Due masse e due movimenti collettivi» e «La matrice delle masse e il problema generalizzato»; l'apparato, le misure e i materiali recuperati sono di fantasia
---
## Il materiale {#materiale}

La nave gru Sene è precipitata quattordici anni fa durante la discesa verso la colonia {{colonia}}, e lo scafo giace spezzato in due a qualche chilometro dalla costa. Nei suoi magazzini Filiberto Ferrigno ha trovato una cassetta di molle d'acciaio, pensate per ammortizzare i ganci della gru, e due blocchi di contrappeso da mezzo chilogrammo ciascuno. Con una rotaia di alluminio e due carrelli a basso attrito, Clementina Bertolini ha montato in aula un apparato semplice: i due carrelli, ciascuno con un contrappeso, sono legati alle estremità della rotaia da due molle uguali e fra loro da una terza molla più morbida. Due sensori di posizione registrano gli spostamenti, e un programma ne traccia l'andamento nel tempo.

L'obiettivo è triplice: riconoscere i due modi normali, misurarne le pulsazioni e ricavarne le costanti delle molle, poi prevedere che cosa accade quando un carrello viene appesantito.

## Prima misura: una molla sola {#taratura}

Per cominciare Rosolino Landolfi aggancia un solo carrello, con la sua massa totale di 0,50 chilogrammi, a una delle molle esterne e lo fa oscillare. Il programma mostra una sinusoide con un'ampiezza che cala molto lentamente, e dieci oscillazioni durano 9,95 secondi. Il periodo di circa 0,995 secondi dà una pulsazione di 6,31 radianti al secondo e una costante elastica $k=m\omega^2$ di circa 20 newton al metro. L'ampiezza si dimezza in una trentina di oscillazioni: lo smorzamento c'è, e con un fattore di qualità di oltre cento cambia la pulsazione di una quantità trascurabile rispetto all'incertezza della misura.

## Seconda misura: i due modi {#modi}

Con i tre collegamenti montati, Rosolino sposta entrambi i carrelli di 4 centimetri nello stesso verso e li lascia insieme. I due tracciati restano identici, in fase, e dieci oscillazioni durano di nuovo 9,95 secondi. La molla centrale non si deforma mai, quindi il moto è quello di un carrello attaccato a una sola molla. È il primo modo normale.

Poi sposta i carrelli di 4 centimetri in versi opposti. I tracciati restano speculari, e dieci oscillazioni durano 8,13 secondi. Ora la molla centrale si allunga e si accorcia del doppio dello spostamento di ciascun carrello, e la forza di richiamo su ogni carrello vale $(k+2k_c)x$. Dalle due pulsazioni si ricava
$$\omega_1^2=\frac km,\qquad \omega_2^2=\frac{k+2k_c}m,\qquad k_c=\frac m2\left(\omega_2^2-\omega_1^2\right).$$
Con $\omega_2\approx7{,}73$ radianti al secondo si ottiene una molla centrale di circa 5 newton al metro, in accordo con la targhetta trovata nella cassetta.

## Quanto ci si può fidare {#incertezza}

Rosolino ha avviato e fermato il cronometro a mano, e stima un'incertezza di cinque centesimi di secondo su ogni gruppo di dieci oscillazioni, cioè cinque millesimi di secondo sul periodo. Sul quadrato della pulsazione l'errore relativo raddoppia: circa l'uno per cento per il modo lento e poco più per quello rapido. La costante $k$ è quindi nota all'uno per cento. Per la molla centrale la situazione peggiora, perché $k_c$ nasce dalla differenza di due numeri vicini, circa 59,7 e 39,9: i due errori assoluti, di circa 0,7 e 0,4, si combinano in quadratura e pesano su una differenza di appena 19,9. L'incertezza relativa su $k_c$ sale così a circa il quattro per cento. Clementina ne trae una regola pratica: quando una grandezza si ricava da una differenza, conviene misurare con più cura le due quantità che si sottraggono, per esempio cronometrando trenta oscillazioni invece di dieci.

## Terza misura: l'energia che passa {#battimenti}

Rosolino ferma tutto, sposta soltanto il primo carrello e lo lascia. All'inizio oscilla quasi da solo, poi la sua ampiezza cala mentre quella del secondo cresce; dopo circa 2,2 secondi il primo è quasi fermo e il secondo oscilla con l'ampiezza iniziale. Poi il processo si inverte.

La spiegazione viene dai modi. Lo spostamento iniziale $(a,0)$ è la somma di $(a/2,a/2)$ e di $(a/2,-a/2)$, cioè di metà del primo modo e metà del secondo. Ciascuno evolve con la propria pulsazione:
$$x_1=\frac a2(\cos\omega_1t+\cos\omega_2t)=a\cos\frac{(\omega_2-\omega_1)t}2\,\cos\frac{(\omega_1+\omega_2)t}2,$$
e in modo analogo $x_2$ contiene il seno della semidifferenza. Il primo carrello oscilla con la pulsazione media dentro un inviluppo lento, e l'energia passa interamente al secondo dopo un tempo $\pi/(\omega_2-\omega_1)$. Con le pulsazioni misurate la previsione è di 2,22 secondi, in accordo con quanto osservato. Clementina fa notare che nessun carrello oscilla con una frequenza propria in questo esperimento: le sole frequenze presenti sono quelle dei modi.

Il tempo di passaggio dipende dall'accoppiamento. Con una molla centrale più morbida le due pulsazioni si avvicinano, la differenza cala e il trasferimento diventa più lento; con una molla centrale nulla i carrelli sarebbero indipendenti e l'energia resterebbe dove è stata messa. Nazario Crisafulli, che assiste all'esperimento, ricorda che nelle molecole accade qualcosa di simile: i due legami dell'anidride carbonica si influenzano attraverso il carbonio centrale, e per questo ogni stiramento della molecola coinvolge sempre entrambe le estremità insieme.

## Quarta misura: masse diverse {#masse}

Infine Rosolino aggiunge al secondo carrello un altro contrappeso, portandone la massa a 1,00 chilogrammi. Ora le masse sono diverse, e la classe deve risolvere il problema generalizzato $Kv=\omega^2Mv$ con
$$M=\begin{pmatrix}0{,}5&0\\0&1{,}0\end{pmatrix},\qquad K=\begin{pmatrix}25&-5\\-5&25\end{pmatrix},$$
in chilogrammi e newton al metro. La condizione $\det(K-\omega^2M)=0$ diventa, con $\lambda=\omega^2$, l'equazione $\lambda^2-75\lambda+1200=0$, con radici circa 23,1 e 51,9. Le pulsazioni previste sono 4,81 e 7,20 radianti al secondo.

Gli autovettori raccontano i movimenti. Nel modo lento il secondo carrello, più pesante, si sposta 2,69 volte più del primo e nello stesso verso; nel modo rapido il primo carrello si muove molto e il secondo poco, in verso opposto, con un rapporto di circa $-0{,}19$. I due vettori, $(1;\,2{,}69)$ e $(1;\,-0{,}19)$, hanno un prodotto scalare ordinario di circa 0,5, mentre il prodotto pesato con le masse, $0{,}5\cdot1+1{,}0\cdot2{,}69\cdot(-0{,}19)$, risulta nullo entro gli arrotondamenti. Le misure confermano le due pulsazioni entro l'uno per cento.

## Che cosa si porta via {#conclusioni}

Il laboratorio mostra tre fatti. I modi normali si riconoscono preparando le condizioni iniziali giuste, e allora ogni coordinata oscilla con una sola frequenza. Uno spostamento qualsiasi è una combinazione di modi, e i battimenti rivelano la differenza delle loro frequenze. Con masse diverse i modi restano indipendenti nel prodotto pesato dalle masse, ed è quello il prodotto da usare per scomporre un moto nei suoi modi.

::: esercizio Le costanti dai periodi [base]
In un apparato analogo con carrelli di 0,40 chilogrammi il modo in fase ha periodo 1,20 secondi e quello in opposizione 0,90 secondi. Trova $k$ e $k_c$.
>>> soluzione
$\omega_1=5{,}24$ e $\omega_2=6{,}98$ radianti al secondo. $k=0{,}40\cdot27{,}4\approx11{,}0$ newton al metro, $k_c=0{,}20\,(48{,}7-27{,}4)\approx4{,}3$ newton al metro.
:::

::: esercizio Il tempo del passaggio [base]
Con le pulsazioni dell'esercizio precedente, stima dopo quanto tempo l'energia passa interamente dal primo al secondo carrello se si sposta soltanto il primo.
>>> soluzione
$\pi/(6{,}98-5{,}24)\approx1{,}8$ secondi.
:::

::: esercizio Scomporre nei modi [medio]
Con le masse diverse della quarta misura, scomponi lo spostamento iniziale $(1;\,0)$, in centimetri, nei due modi $(1;\,2{,}69)$ e $(1;\,-0{,}19)$ usando il prodotto pesato.
>>> soluzione
Il coefficiente del modo $v$ è $v^TMx/(v^TMv)$. Per il modo lento: $0{,}5/(0{,}5+7{,}24)\approx0{,}065$. Per quello rapido: $0{,}5/(0{,}5+0{,}036)\approx0{,}93$. Controllo: $0{,}065\cdot2{,}69-0{,}93\cdot0{,}19\approx0$, e $0{,}065+0{,}93\approx1$.
:::
