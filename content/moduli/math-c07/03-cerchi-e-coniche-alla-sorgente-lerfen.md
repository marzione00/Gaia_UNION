---
id: m03
titolo: Cerchi e coniche alla Scaturigo Lerfen
sottotitolo: Capitolo di campo intorno a una sorgente calda dagli anelli colorati, per imparare l'equazione della circonferenza, il completamento dei quadrati, le tangenti e le posizioni di una retta, e poi le altre coniche definite dalle distanze, la parabola, l'ellisse e l'iperbole, fino alla loro classificazione
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:sorgente
concetti: circonferenza, centro e raggio; posizione di una retta rispetto a una circonferenza; rette tangenti; parabola, fuoco e direttrice; ellisse, fuochi e semiassi; iperbole e asintoti; classificazione delle coniche
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Circonferenze: distanza costante», «Parabola: equidistanza da punto e retta», «Ellisse: somma di distanze costante», «Iperbole: differenza di distanze costante» e «Classificazione delle coniche»
---
## Gli anelli della sorgente {#anelli}

La Scaturigo Lerfen è una vasca d'acqua calda larga 24 metri, al centro di una conca di depositi minerali. Con una pressione di {{pBar|2}} bar l'acqua bolle a 153 gradi, e al centro arriva vicina all'ebollizione; verso il bordo si raffredda, fino alla temperatura dell'aria, in media {{Tc|0}} gradi. Ogni anello colorato è un tappeto di microrganismi che prospera in una propria fascia di temperatura, mentre il centro, troppo caldo, resta azzurro.

Il consiglio di {{colonia}} vuole costruire una passerella per i visitatori, che resti fuori dall'acqua e permetta di vedere gli anelli da vicino. Le sponde della conca sono incrostate di minerali fragili, e camminare sul bordo li rompe: una passerella sollevata protegge insieme i visitatori e i depositi. Ercole Canossa, il cartografo, porta alla sorgente Fulvio Gherardesca e Ludmilla Ghislieri in una mattina senza vento. Sulla mappa di Ercole il centro della vasca ha coordinate $(30,20)$, in metri, e il bordo è con buona approssimazione una circonferenza di raggio 12.

## L'equazione della circonferenza {#circonferenza}

Un punto $P(x,y)$ sta sul bordo della vasca se la sua distanza dal centro $C(30,20)$ è 12. Elevando al quadrato la formula della distanza, la condizione diventa
$$(x-30)^2+(y-20)^2=144.$$
In generale la circonferenza di centro $(h,k)$ e raggio $r>0$ ha equazione $(x-h)^2+(y-k)^2=r^2$. Sviluppando i quadrati si ottiene una forma diversa, quella in cui le equazioni compaiono spesso nei progetti:
$$x^2+y^2-60x-40y+1156=0.$$
Per tornare indietro si completano i quadrati. Fulvio prova con un'equazione trovata nel quaderno di Ercole, $x^2+y^2-6x-8y+9=0$: raggruppa $(x^2-6x)+(y^2-8y)=-9$, aggiunge 9 e 16 ai due membri e ottiene $(x-3)^2+(y-4)^2=16$. Il centro è $(3,4)$, i cui valori annullano le due parentesi, e il raggio è 4, la radice del numero che resta a destra.

Il numero a destra decide che cosa descrive l'equazione. Se è positivo si ha una circonferenza; se è zero, un solo punto, il centro; se è negativo, nessun punto reale, perché una somma di quadrati non può essere negativa. L'equazione $x^2+y^2+2x-4y+6=0$, per esempio, diventa $(x+1)^2+(y-2)^2=-1$, e il suo insieme di punti è vuoto.

## Anelli concentrici {#concentrici}

Ludmilla fa notare che gli anelli colorati sono, in buona approssimazione, circonferenze con lo stesso centro e raggi diversi. Saverio Lambertini, il botanico, aveva misurato i confini fra i tappeti di colore a circa 4 e 8 metri dal centro. Le tre circonferenze hanno equazioni che differiscono soltanto per il secondo membro: $(x-30)^2+(y-20)^2$ uguale a 16, a 64 e a 144. La fascia compresa fra il primo e il secondo confine è una regione del piano, più che una curva, e la descrive una doppia disuguaglianza:
$$16<(x-30)^2+(y-20)^2<64.$$
Un punto appartiene alla fascia se la sua distanza dal centro sta fra 4 e 8 metri. L'area della fascia è la differenza fra le aree dei due cerchi, $\pi(64-16)=48\pi$, circa 151 metri quadrati. Le equazioni descrivono le curve, le disequazioni le regioni che le curve delimitano.

## Retta e circonferenza {#posizione}

La passerella seguirà un tratto rettilineo lungo il lato orientale. Ercole propone la retta $3x+4y-230=0$ e chiede se la passerella toccherà l'acqua. Una retta è secante, tangente o esterna a una circonferenza secondo che la sua distanza dal centro sia minore, uguale o maggiore del raggio. Fulvio calcola la distanza del centro dalla retta:
$$d=\frac{|3\cdot30+4\cdot20-230|}{\sqrt{9+16}}=\frac{60}5=12.$$
La distanza è uguale al raggio: la retta è tangente, e tocca il bordo in un solo punto. Il punto di contatto è il piede della perpendicolare dal centro, che si trova spostandosi dal centro di 12 metri nella direzione $(3,4)$ divisa per la sua lunghezza 5: $(30+7{,}2;\,20+9{,}6)=(37{,}2;29{,}6)$.

Lo stesso risultato si ottiene per via algebrica: sostituendo la retta nell'equazione della circonferenza si ottiene un'equazione di secondo grado, che ha due soluzioni per una secante, una per una tangente, nessuna per una retta esterna. Il discriminante dell'equazione racconta, in algebra, la stessa posizione che la distanza racconta in geometria.

Una passerella tangente toccherebbe proprio il bordo, dove l'acqua è ancora calda. Ercole decide allora di spostare la retta di due metri verso l'esterno, a $3x+4y-240=0$, che dista 14 metri dal centro: la passerella resta fuori, a due metri dal bordo.

::: figura calcolo-math-c07
{"w":600,"h":400,"items":[{"t":"arrow","p":[42,356.0,590,356.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[46.0,360,46.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[590,390.0],"s":"x (m)","c":"ax","size":13,"a":"end"},{"t":"text","p":[55.0,22],"s":"y (m)","c":"ax","size":13,"a":"start"},{"t":"line","p":[128.81,356.0,128.81,361.0],"c":"ax"},{"t":"text","p":[128.81,375.0],"s":"10","c":"muted","size":12,"a":"middle"},{"t":"line","p":[211.62,356.0,211.62,361.0],"c":"ax"},{"t":"text","p":[211.62,375.0],"s":"20","c":"muted","size":12,"a":"middle"},{"t":"line","p":[294.44,356.0,294.44,361.0],"c":"ax"},{"t":"text","p":[294.44,375.0],"s":"30","c":"muted","size":12,"a":"middle"},{"t":"line","p":[377.25,356.0,377.25,361.0],"c":"ax"},{"t":"text","p":[377.25,375.0],"s":"40","c":"muted","size":12,"a":"middle"},{"t":"line","p":[460.06,356.0,460.06,361.0],"c":"ax"},{"t":"text","p":[460.06,375.0],"s":"50","c":"muted","size":12,"a":"middle"},{"t":"line","p":[542.88,356.0,542.88,361.0],"c":"ax"},{"t":"text","p":[542.88,375.0],"s":"60","c":"muted","size":12,"a":"middle"},{"t":"line","p":[41.0,274.0,46.0,274.0],"c":"ax"},{"t":"text","p":[37.0,278.0],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[41.0,192.0,46.0,192.0],"c":"ax"},{"t":"text","p":[37.0,196.0],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[41.0,110.0,46.0,110.0],"c":"ax"},{"t":"text","p":[37.0,114.0],"s":"30","c":"muted","size":12,"a":"end"},{"t":"line","p":[41.0,28.0,46.0,28.0],"c":"ax"},{"t":"text","p":[37.0,32.0],"s":"40","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[393.81,192.0],[393.51,184.28],[392.59,176.61],[391.07,169.03],[388.95,161.59],[386.25,154.34],[382.98,147.33],[379.17,140.59],[374.83,134.16],[370.0,128.09],[364.71,122.42],[358.98,117.18],[352.85,112.39],[346.36,108.1],[339.55,104.32],[332.47,101.09],[325.15,98.42],[317.64,96.32],[309.98,94.81],[302.23,93.9],[294.44,93.6],[286.64,93.9],[278.89,94.81],[271.24,96.32],[263.73,98.42],[256.41,101.09],[249.32,104.32],[242.51,108.1],[236.03,112.39],[229.9,117.18],[224.17,122.42],[218.87,128.09],[214.04,134.16],[209.71,140.59],[205.89,147.33],[202.63,154.34],[199.93,161.59],[197.81,169.03],[196.29,176.61],[195.37,184.28],[195.06,192.0],[195.37,199.72],[196.29,207.39],[197.81,214.97],[199.93,222.41],[202.63,229.66],[205.89,236.67],[209.71,243.41],[214.04,249.84],[218.87,255.91],[224.17,261.58],[229.9,266.82],[236.03,271.61],[242.51,275.9],[249.32,279.68],[256.41,282.91],[263.73,285.58],[271.24,287.68],[278.89,289.19],[286.64,290.1],[294.44,290.4],[302.23,290.1],[309.98,289.19],[317.64,287.68],[325.15,285.58],[332.47,282.91],[339.55,279.68],[346.36,275.9],[352.85,271.61],[358.98,266.82],[364.71,261.58],[370.0,255.91],[374.83,249.84],[379.17,243.41],[382.98,236.67],[386.25,229.66],[388.95,222.41],[391.07,214.97],[392.59,207.39],[393.51,199.72],[393.81,192.0]],"c":"force2","w":2.4},{"t":"poly","pts":[[239.23,28.0],[576.0,278.1]],"c":"force","w":2.2},{"t":"poly","pts":[[266.83,28.0],[576.0,257.6]],"c":"force3","w":2.2},{"t":"text","p":[493.47,246.75],"s":"tangente","c":"force","size":13,"a":"end"},{"t":"text","p":[507.47,190.25],"s":"esterna","c":"force3","size":13,"a":"start"},{"t":"poly","pts":[[294.44,192.0],[354.06,113.28]],"c":"ax","w":1.6,"dash":1},{"t":"circle","p":[294.44,192.0,3.5],"c":"ax"},{"t":"circle","p":[354.06,113.28,4.5],"c":"force"},{"t":"text","p":[334.25,162.64],"s":"12 m","c":"ax","size":12,"a":"start"},{"t":"text","p":[294.44,212.0],"s":"(30; 20)","c":"muted","size":12,"a":"middle"},{"t":"text","p":[362.06,101.28],"s":"(37,2; 29,6)","c":"force","size":12,"a":"start"}]}
---
La circonferenza di centro $(30;20)$ e raggio 12 metri con le due passerelle. La prima, a distanza 12 dal centro, è tangente nel punto $(37{,}2;29{,}6)$; la seconda, a distanza 14, resta esterna.
:::

## Le tangenti {#tangenti}

Se un punto $P_0(x_0,y_0)$ sta sulla circonferenza, la tangente in $P_0$ è perpendicolare al raggio $CP_0$. Questo dà una formula diretta:
$$(x_0-h)(x-h)+(y_0-k)(y-k)=r^2.$$
Con $P_0(37{,}2;29{,}6)$ si ottiene $7{,}2\,(x-30)+9{,}6\,(y-20)=144$, che semplificata diventa $3x+4y=230$: la retta di partenza.

Per le tangenti da un punto esterno si impone che una retta per quel punto disti dal centro quanto il raggio. La dispensa del corso cerca le tangenti da $T(5,0)$ alla circonferenza $x^2+y^2=9$. Le rette non verticali per $T$ sono $y=m(x-5)$; la condizione di distanza dà $5|m|/\sqrt{m^2+1}=3$, e quindi $16m^2=9$, cioè $m=\pm\tfrac34$. Resta da controllare la retta verticale $x=5$, esclusa dalla famiglia $y=m(x-5)$, che dista 5 dal centro e quindi è esterna. In altri casi la verticale è proprio una delle tangenti, e dimenticarla fa perdere una soluzione.

## Le altre coniche {#coniche}

La circonferenza è il luogo dei punti a distanza costante da un punto. Cambiando la condizione sulle distanze si ottengono le altre coniche, così chiamate perché si ottengono anche tagliando un cono con un piano.

**La parabola.** È il luogo dei punti equidistanti da un punto, il fuoco, e da una retta, la direttrice. Con il fuoco in $(0,p)$ e la direttrice $y=-p$, la condizione $\sqrt{x^2+(y-p)^2}=|y+p|$, elevata al quadrato, dà
$$x^2=4py.$$
Il vertice sta a metà fra fuoco e direttrice. Una parabola ha una proprietà ottica preziosa: i raggi che arrivano paralleli all'asse si riflettono tutti nel fuoco, e per questo i riflettori delle lampade e delle antenne hanno quella forma.

**L'ellisse.** È il luogo dei punti per cui la somma delle distanze da due fuochi, $(\pm c,0)$, è costante, uguale a $2a$ con $a>c$. Il calcolo, svolto nella dispensa, porta alla forma canonica
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\qquad b^2=a^2-c^2.$$
I numeri $a$ e $b$ sono i semiassi; il rapporto $e=c/a$, l'eccentricità, misura quanto l'ellisse è allungata, fra 0 per la circonferenza e valori vicini a 1 per le ellissi molto schiacciate. Per $x^2/25+y^2/9=1$ si ha $a=5$, $b=3$, $c=4$ ed $e=0{,}8$. Le orbite dei pianeti e delle lune sono ellissi con un fuoco nel corpo attorno a cui girano.

Fulvio scopre che l'ellisse si può disegnare sul terreno senza calcoli. Si piantano due paletti nei fuochi, vi si legano gli estremi di una corda più lunga della loro distanza, e si tende la corda con una punta che traccia la curva: la somma delle distanze dai due paletti resta sempre uguale alla lunghezza della corda. È il metodo dei giardinieri, e mostra la definizione dell'ellisse in azione.

**L'iperbole.** È il luogo dei punti per cui il valore assoluto della differenza delle distanze da due fuochi è costante, uguale a $2a$ con $a<c$. La forma canonica è
$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\qquad b^2=c^2-a^2.$$
La curva ha due rami, che si avvicinano sempre più alle rette $y=\pm\tfrac ba\,x$, gli asintoti. La radionavigazione ha usato a lungo questa curva: la differenza dei tempi di arrivo dei segnali di due trasmettitori colloca il ricevitore su un ramo di iperbole.

## Riconoscere una conica {#classificazione}

Un'equazione di secondo grado in $x$ e $y$ senza il termine misto $xy$ si riconosce guardando i coefficienti di $x^2$ e $y^2$. Se sono uguali e dello stesso segno, l'equazione può descrivere una circonferenza; se sono diversi e dello stesso segno, un'ellisse; se hanno segni opposti, un'iperbole; se uno dei due manca, una parabola. Nel caso generale, con il termine misto, la dispensa usa il numero $B^2-4AC$: negativo per il tipo ellittico, nullo per il parabolico, positivo per l'iperbolico.

La classificazione riguarda soltanto la forma dei termini di secondo grado. Bisogna poi completare i quadrati e controllare il secondo membro: $x^2+y^2+1=0$ è del tipo ellittico e non ha punti reali, e $x^2-y^2=0$ è del tipo iperbolico e descrive due rette che si incrociano. Fulvio prova con $4x^2+9y^2-8x+36y+4=0$: completando i quadrati ottiene $4(x-1)^2+9(y+2)^2=36$, cioè $(x-1)^2/9+(y+2)^2/4=1$, un'ellisse di centro $(1,-2)$ e semiassi 3 e 2.

## Che cosa resta {#bilancio}

Le coniche sono luoghi definiti da distanze: distanza costante da un punto per la circonferenza, uguaglianza fra la distanza da un punto e da una retta per la parabola, somma costante delle distanze da due punti per l'ellisse, differenza costante per l'iperbole. Ciascuna definizione, tradotta con la formula della distanza ed elevata al quadrato con attenzione ai segni, dà un'equazione di secondo grado. Il completamento dei quadrati riporta le equazioni alla forma che mostra centro, raggio o semiassi, e il secondo membro dice se la curva esiste. Per la circonferenza, la distanza fra il centro e una retta decide se la retta è secante, tangente o esterna. La passerella della Scaturigo Lerfen, costruita lungo la retta spostata, corre a due metri dal bordo, e da lì si vedono tutti gli anelli. Saverio ha chiesto di aggiungere lungo il parapetto tre cartelli, uno per ogni confine fra i colori, con la distanza dal centro e l'intervallo di temperatura di ciascun tappeto.

## Domande di controllo {#controllo}

::: esercizio Centro e raggio [avanzato]
Porta $x^2+y^2-6x+4y+9=0$ nella forma con i quadrati e ricava centro e raggio.
>>> soluzione
Raggruppando, $(x^2-6x)+(y^2+4y)=-9$. Aggiungendo 9 e 4: $(x-3)^2+(y+2)^2=4$. Il centro è $(3,-2)$ e il raggio 2.
:::

::: esercizio Secante, tangente o esterna [avanzato]
Stabilisci la posizione della retta $y=x+k$ rispetto alla circonferenza $x^2+y^2=4$ per $k=0$, $k=2\sqrt2$ e $k=3$.
>>> soluzione
La distanza dell'origine dalla retta $x-y+k=0$ è $|k|/\sqrt2$. Per $k=0$ vale 0, minore del raggio 2: secante. Per $k=2\sqrt2$ vale 2: tangente. Per $k=3$ vale circa 2,12: esterna.
:::

::: esercizio Semiassi e fuochi [avanzato]
Per l'ellisse $x^2/169+y^2/25=1$ trova semiassi, fuochi ed eccentricità.
>>> soluzione
$a=13$, $b=5$, quindi $c=\sqrt{169-25}=12$: i fuochi sono $(\pm12,0)$ e l'eccentricità è $12/13\approx0{,}92$, un'ellisse molto allungata.
:::
