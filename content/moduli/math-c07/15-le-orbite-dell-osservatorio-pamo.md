---
id: m15
titolo: Le orbite dell'Observatorium Pamo
sottotitolo: Fra le pareti dell'osservatorio della prima spedizione, le coniche diventano traiettorie; la terza legge di Keplero dà la massa della stella, l'ellisse di una cometa si scrive con la stella in un fuoco, e la velocità di lancio decide se una sonda descrive un'ellisse, una parabola o un'iperbole
tipo: ponte
livello: applica
minuti: 35
luogo: sito:osservatorio
concetti: ellisse, fuochi e semiassi; eccentricità; parabola, fuoco e direttrice; iperbole e asintoti; classificazione delle coniche
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Ellisse: somma di distanze costante», «Iperbole: differenza di distanze costante» e «Classificazione delle coniche»; Isaac Newton, Philosophiae Naturalis Principia Mathematica, Londra 1687, libro I, sezione 3
c-Ms: pow(a,3)/pow(year/365.25,2)
c-yr: year/365.25
c-Tcm: sqrt(27/(pow(a,3)/pow(year/365.25,2)))
c-vc: vesc/sqrt(2)
c-vinf: sqrt(144-vesc*vesc)
c-vper: 2*3.14159265*3*sqrt(2.75)/sqrt(27/(pow(a,3)/pow(year/365.25,2)))/0.5*4.7406
c-vaf: 2*3.14159265*3*sqrt(2.75)/sqrt(27/(pow(a,3)/pow(year/365.25,2)))/5.5*4.7406
---
## Un osservatorio senza cupola {#osservatorio}

La prima spedizione costruì l'Observatorium Pamo su un rilievo lontano dalle luci del campo base. Quando {{colonia}} ebbe un osservatorio proprio, il telescopio fu smontato e trasferito; più tardi la cupola crollò, e oggi il cielo si vede direttamente dal pavimento circolare. In questo luogo furono misurate le due grandezze che fissano l'orbita del pianeta: la durata dell'anno, circa {{year|0}} giorni terrestri, e la distanza media dalla stella, circa {{a|2}} unità astronomiche.

Ludmilla Ghislieri porta qui la classe per collegare le coniche alla fisica. Le curve studiate finora come luoghi di punti, spiega, descrivono anche il moto dei corpi sotto la gravità, e i loro parametri hanno un significato fisico preciso: il semiasse maggiore fissa il periodo, l'eccentricità misura quanto l'orbita si allontana dal cerchio, il tipo di conica dipende dall'energia.

## Dalla durata dell'anno alla massa della stella {#massa}

La terza legge di Keplero lega il periodo $T$ e il semiasse maggiore $a$ dell'orbita alla massa $M$ della stella. Con il periodo in anni terrestri, il semiasse in unità astronomiche e la massa in masse solari, la legge prende la forma $T^2=a^3/M$. L'anno del pianeta dura {{yr|2}} anni terrestri, e quindi

$$M=\frac{a^3}{T^2}\approx{{Ms|2}}\ \text{masse solari}.$$

Fulvio Gherardesca osserva che il risultato è appena superiore a una massa solare, compatibile con una stella di tipo G0, un poco più calda e più massiccia del Sole. Ludmilla aggiunge che il modo più diretto di pesare una stella consiste nell'osservare il moto di un corpo che le gira intorno.

Newton dimostrò nei Principia, nel 1687, che la legge di Keplero discende dalla gravitazione universale, e che sotto una forza inversamente proporzionale al quadrato della distanza le orbite possibili sono coniche con il centro di attrazione in un fuoco. Nell'ellisse il fuoco è un punto speciale, e la stella occupa uno dei due fuochi, mentre l'altro resta vuoto.

## L'ellisse di una cometa {#cometa}

Ludmilla propone un esempio. Una cometa della stella di {{colonia}} passa al perielio a 0,5 unità astronomiche dalla stella e all'afelio si allontana fino a 5,5. Il perielio e l'afelio sono gli estremi dell'asse maggiore, quindi $2a=0{,}5+5{,}5=6$ e $a=3$. La stella sta in un fuoco, a distanza $c$ dal centro, con $a-c=0{,}5$: dunque $c=2{,}5$. Il semiasse minore viene da $b^2=a^2-c^2=9-6{,}25=2{,}75$, cioè $b\approx1{,}66$, e l'eccentricità è $e=c/a\approx0{,}83$, un'ellisse molto allungata.

Con il centro nell'origine e l'asse maggiore sull'asse $x$, l'orbita ha equazione

$$\frac{x^2}{9}+\frac{y^2}{2{,}75}=1,$$

con la stella nel fuoco $F(2{,}5;0)$. Il perielio è $(3,0)$, l'afelio $(-3,0)$. Fulvio controlla un punto facile: nell'estremo dell'asse minore, $(0;1{,}66)$, la distanza dalla stella vale $\sqrt{6{,}25+2{,}75}=3$, esattamente il semiasse maggiore. Il risultato vale per ogni ellisse, perché dai due fuochi l'estremo dell'asse minore dista lo stesso e la somma delle due distanze è $2a$.

Il periodo segue dalla legge di Keplero: $T=\sqrt{a^3/M}=\sqrt{27/M}\approx{{Tcm|1}}$ anni terrestri. La seconda legge di Keplero, quella delle aree uguali in tempi uguali, dice anche come varia la velocità: nei punti estremi dell'asse maggiore la velocità è inversamente proporzionale alla distanza dalla stella, e quindi al perielio la cometa corre undici volte più veloce che all'afelio.

## Le aree uguali {#aree}

Fulvio chiede come si ottiene il rapporto undici fra le velocità. Ludmilla parte dalla seconda legge: il segmento che unisce la stella alla cometa descrive aree uguali in tempi uguali. In un periodo il segmento spazza l'intera ellisse, la cui area vale $\pi ab=\pi\cdot3\cdot1{,}66\approx15{,}6$ unità astronomiche quadrate, e quindi in ogni anno ne spazza circa $15{,}6/{{Tcm|1}}$.

Al perielio la velocità è perpendicolare al segmento che va alla stella. In un tempo breve $\Delta t$ la cometa percorre un tratto quasi rettilineo lungo $v\,\Delta t$, e il segmento spazza un triangolo sottile di base $v\,\Delta t$ e altezza $r$, con area $\tfrac12 r v\,\Delta t$. Uguagliando questa area a quella spazzata nello stesso tempo si ricava $v=2\pi ab/(Tr)$. Con $r=0{,}5$ unità astronomiche al perielio e $r=5{,}5$ all'afelio, le due velocità valgono circa {{vper|0}} e {{vaf|1}} km/s, nel rapporto $5{,}5/0{,}5=11$.

Il calcolo usa soltanto i parametri dell'ellisse e il periodo. Fulvio nota che la cometa passa la maggior parte del tempo lontano dalla stella: vicino all'afelio si muove lentamente, e lì la stessa area richiede un arco molto più corto. Ludmilla aggiunge che le comete periodiche si osservano proprio così, brillanti e veloci per poche settimane intorno al perielio, poi lente e deboli per anni.

## Ellisse, parabola o iperbole {#lancio}

L'ultima domanda riguarda una sonda lanciata in orizzontale da un punto del pianeta, trascurando l'atmosfera e la rotazione. La conica descritta dipende dalla velocità di lancio $v$, e i valori di soglia vengono dal raggio del pianeta e dalla sua gravità.

1. Con $v=\sqrt{gR}\approx{{vc|1}}$ km/s la sonda descrive una circonferenza radente il suolo.
2. Fra questa velocità e la velocità di fuga, circa {{vesc|1}} km/s, l'orbita è un'ellisse, con il punto di lancio nel punto più vicino al centro del pianeta.
3. Con $v$ uguale alla velocità di fuga l'orbita è una parabola: la sonda si allontana per sempre, e la sua velocità tende a zero.
4. Con $v$ maggiore della velocità di fuga l'orbita è un ramo d'iperbole, e la sonda conserva a grande distanza una velocità residua.
5. Con $v$ minore di $\sqrt{gR}$ l'ellisse taglia il suolo, e la sonda ricade.

Il criterio è il segno dell'energia per unità di massa, $E=v^2/2-GM/r$: negativa per l'ellisse, nulla per la parabola, positiva per l'iperbole. Fulvio nota che anche nella classificazione delle coniche il tipo dipende da un segno, quello che lega i coefficienti dei termini di secondo grado, e che la parabola sta al confine fra i due casi, come la sonda lanciata esattamente alla velocità di fuga.

Gli asintoti dell'iperbole hanno un significato fisico. Lontano dal pianeta la traiettoria della sonda si avvicina a una retta, e la direzione di quella retta è la direzione in cui la sonda viaggerà nello spazio. Le missioni che passano vicino a un pianeta per cambiare direzione, le cosiddette fionde gravitazionali, sfruttano proprio l'angolo fra i due asintoti.

## Che cosa resta {#bilancio}

Le orbite sotto la gravità sono coniche con il centro di attrazione in un fuoco. Il semiasse maggiore dell'ellisse fissa il periodo attraverso la terza legge di Keplero, che con l'anno e la distanza del pianeta dà la massa della stella. L'eccentricità misura l'allungamento, e perielio e afelio bastano a scrivere l'equazione dell'orbita; la legge delle aree dà le velocità nei punti estremi. Il tipo di conica dipende dal segno dell'energia, come nella classificazione dipende dal segno di una combinazione di coefficienti.

## Domande di controllo {#controllo}

::: esercizio Il perielio di un'altra cometa [medio]
Una cometa ha il perielio a 1 unità astronomica e l'afelio a 9. Calcola semiassi, eccentricità e periodo, prendendo per la stella la massa trovata nel modulo.
>>> soluzione
$2a=10$, $a=5$; $c=a-1=4$; $b=\sqrt{25-16}=3$; $e=0{,}8$. Il periodo è $T=\sqrt{125/M}$: con $M\approx{{Ms|2}}$ masse solari risulta poco meno di 11 anni terrestri.
:::

::: esercizio Il flusso al perielio [medio]
Se l'orbita del pianeta avesse eccentricità 0,05, di quanto varierebbe il flusso di luce ricevuto fra l'afelio e il perielio? Il flusso è inversamente proporzionale al quadrato della distanza.
>>> soluzione
Le distanze estreme sono $a(1-e)$ e $a(1+e)$, nel rapporto $1{,}05/0{,}95\approx1{,}105$. Il flusso varia del quadrato di questo rapporto, circa 1,22: al perielio il pianeta riceverebbe circa il 22% di luce in più che all'afelio.
:::

::: esercizio La velocità residua [avanzato]
Una sonda lascia il pianeta a 12 km/s, trascurando atmosfera e rotazione. Sapendo che $v^2-v_{fuga}^2$ resta uguale al quadrato della velocità residua a grande distanza, calcola quella velocità.
>>> soluzione
$v_\infty=\sqrt{12^2-({{vesc|2}})^2}\approx{{vinf|1}}$ km/s. La traiettoria è un ramo d'iperbole, perché $12$ km/s supera la velocità di fuga.
:::
