---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalla distanza fra due punti alla riduzione a forma canonica, con il rover della miniera, un sasso lanciato da un camino di roccia, la sezione di un tronco pietrificato, due stazioni radio e l'orbita di un satellite
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: distanza fra due punti; punto medio; retta per due punti; rette parallele e perpendicolari; distanza di un punto da una retta; circonferenza, centro e raggio; posizione di una retta rispetto a una circonferenza; rette tangenti; parabola, fuoco e direttrice; ellisse, fuochi e semiassi; eccentricità; iperbole e asintoti; riduzione a forma canonica; luogo geometrico
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafo «Ripasso e collegamenti»; problemi originali scritti per questo pianeta
c-xc: sqrt(800/g)
c-pf: 12.5/g
c-yf: 16-12.5/g
c-zf: 16+12.5/g
c-rp: R+300
c-ra: R+2000
c-ap: R+1150
c-ep: 850/(R+1150)
c-bp: sqrt(pow(R+1150,2)-722500)
c-rr: (R+2000)/(R+300)
---
## I dati {#dati}

Una parte dei problemi riguarda luoghi intorno a {{colonia}}. Il pianeta ha una gravità di {{g|2}} m/s² e un raggio di {{R|0}} km. Il rover della Miniera Pamo percorre 0,7 km per portare il minerale alla colonia, e l'Avamposto Toca dista 1,0 km dalla base. I pinnacoli dei Camini di Rinter raggiungono i 16 m, la Foresta pietrificata di Tonler conta sette tronchi, il più lungo di 18 m, e la Sorgente Lerfen è larga 24 m. Ogni altro dato si trova nel testo del problema.

## Come verificare un risultato {#verifica}

Un punto trovato si controlla sostituendo le sue coordinate in tutte le equazioni a cui deve soddisfare. Una retta perpendicolare si controlla con il prodotto dei coefficienti angolari, una tangente con la distanza dal centro, che deve uguagliare il raggio. Un'equazione ricavata da un luogo geometrico si controlla con un punto del luogo scelto a parte, e una forma canonica sviluppando di nuovo i quadrati. Uno schizzo con gli assi, anche approssimato, rivela gli errori di segno e i risultati fuori scala.

## Livello base {#base}

::: esercizio Distanza e punto medio [base]
Calcola la distanza fra $A(-2,3)$ e $B(4,-5)$ e le coordinate del punto medio.
>>> soluzione
Gli spostamenti sono 6 e $-8$: $|AB|=\sqrt{36+64}=10$. Il punto medio è $\left(\tfrac{-2+4}2;\tfrac{3-5}2\right)=(1,-1)$. Controllo: da $M$ ad $A$ la distanza è $\sqrt{9+16}=5$, metà di 10.
:::

::: esercizio La retta per due punti [base]
Scrivi l'equazione della retta per $(1,2)$ e $(5,10)$ e verifica se passa per $(3,6)$.
>>> soluzione
$m=\tfrac{10-2}{5-1}=2$, e $y-2=2(x-1)$ dà $y=2x$. Il punto $(3,6)$ soddisfa l'equazione, quindi i tre punti sono allineati.
:::

::: esercizio Parallela e perpendicolare [base]
Per il punto $(2,-1)$ scrivi la parallela e la perpendicolare alla retta $3x-y+4=0$.
>>> soluzione
La retta data ha $m=3$. Parallela: $y+1=3(x-2)$, cioè $3x-y-7=0$. Perpendicolare, con $m=-\tfrac13$: $y+1=-\tfrac13(x-2)$, cioè $x+3y+1=0$. Il prodotto delle pendenze vale $-1$.
:::

::: esercizio Centro e raggio [base]
Trova centro e raggio della circonferenza $x^2+y^2+4x-10y+20=0$.
>>> soluzione
Completando i quadrati: $(x+2)^2+(y-5)^2=4+25-20=9$. Centro $(-2,5)$, raggio 3.
:::

::: esercizio Il percorso del rover [base]
Sulla mappa della colonia, in chilometri, la colonia sta nell'origine e la Miniera Pamo in $(0{,}42;0{,}56)$. Verifica che la distanza è 0,7 km, scrivi l'equazione del percorso rettilineo e trova il punto in cui il rover ha percorso 0,3 km dalla colonia.
>>> soluzione
$\sqrt{0{,}42^2+0{,}56^2}=\sqrt{0{,}49}=0{,}7$. La pendenza è $0{,}56/0{,}42=\tfrac43$, quindi $y=\tfrac43x$. Il punto cercato sta ai $\tfrac37$ del percorso: $\left(\tfrac37\cdot0{,}42;\tfrac37\cdot0{,}56\right)=(0{,}18;0{,}24)$, che dista $\sqrt{0{,}0324+0{,}0576}=0{,}3$ km dall'origine.
:::

## Livello medio {#medio}

::: esercizio Un sentiero verso la strada [medio]
Con la colonia nell'origine e l'Avamposto Toca in $A(0{,}6;0{,}8)$, in chilometri, una nuova strada rettilinea ha equazione $x+y-2=0$. Quanto dista l'avamposto dalla strada? In quale punto conviene allacciare un sentiero perpendicolare?
>>> soluzione
$d=|0{,}6+0{,}8-2|/\sqrt2=0{,}6/\sqrt2\approx0{,}42$ km. Il sentiero segue la direzione $(1,1)$, perpendicolare alla strada: il piede è $A+0{,}3\cdot(1,1)=(0{,}9;1{,}1)$, che soddisfa $0{,}9+1{,}1=2$. La distanza da $A$ al piede è $\sqrt{0{,}09+0{,}09}\approx0{,}42$ km, come previsto.
:::

::: esercizio La tangente in un punto [medio]
Scrivi la tangente alla circonferenza $x^2+y^2=25$ nel punto $(3,4)$.
>>> soluzione
Il raggio verso $(3,4)$ ha pendenza $\tfrac43$; la tangente è perpendicolare, con pendenza $-\tfrac34$: $y-4=-\tfrac34(x-3)$, cioè $3x+4y-25=0$. Controllo: la distanza dal centro è $25/5=5$, uguale al raggio.
:::

::: esercizio Una retta che scorre [medio]
Al variare di $k$, studia la posizione della retta $x-y+k=0$ rispetto alla circonferenza $x^2+y^2=8$.
>>> soluzione
Il raggio è $\sqrt8=2\sqrt2$, la distanza della retta dal centro $|k|/\sqrt2$. La retta è secante per $|k|<4$, tangente per $k=\pm4$, esterna per $|k|>4$.
:::

::: esercizio Un sasso dal camino [medio]
Dalla cima di un pinnacolo dei Camini di Rinter, alta 16 m, un sasso parte in orizzontale a 5 m/s. Trascurando la resistenza dell'aria, con l'origine ai piedi del pinnacolo, la traiettoria è $y=16-\dfrac{g}{50}x^2$. Dove tocca terra il sasso? Dove stanno il fuoco e la direttrice della parabola?
>>> soluzione
Con $y=0$: $x=\sqrt{800/g}\approx{{xc|2}}$ m. Riscritta come $x^2=-\tfrac{50}{g}(y-16)$, la parabola ha vertice $(0,16)$, è rivolta verso il basso e ha $4p=50/g$, quindi $p\approx{{pf|2}}$ m. Il fuoco è $(0;{{yf|1}})$ e la direttrice la retta $y\approx{{zf|1}}$.
:::

::: esercizio La sezione di un tronco [medio]
Un tronco della Foresta pietrificata di Tonler, schiacciato durante la sepoltura, ha una sezione ellittica larga 1,2 m e alta 0,8 m. Scrivi l'equazione della sezione con il centro nell'origine, trova fuochi ed eccentricità, e calcola l'area, che per un'ellisse vale $\pi ab$.
>>> soluzione
$a=0{,}6$, $b=0{,}4$: $\dfrac{x^2}{0{,}36}+\dfrac{y^2}{0{,}16}=1$. $c=\sqrt{0{,}36-0{,}16}=\sqrt{0{,}2}\approx0{,}45$, fuochi $(\pm0{,}45;0)$, $e\approx0{,}75$. L'area è $\pi\cdot0{,}6\cdot0{,}4\approx0{,}75$ m², quella di un cerchio di raggio circa 0,49 m.
:::

## Livello avanzato {#avanzato}

::: esercizio Due stazioni radio [avanzato]
Due stazioni stanno in $A(-5,0)$ e $B(5,0)$, in chilometri. Un ricevitore misura che il segnale di $A$ percorre 6 km più di quello di $B$. Scrivi l'iperbole su cui si trova il ricevitore, i suoi asintoti, e la posizione del ricevitore se sta sulla retta $y=8$.
>>> soluzione
$2a=6$, $a=3$, $c=5$, $b=\sqrt{25-9}=4$: $\dfrac{x^2}9-\dfrac{y^2}{16}=1$, ramo destro, più vicino a $B$. Asintoti $y=\pm\tfrac43x$. Con $y=8$: $x^2=9(1+4)=45$, $x\approx6{,}71$. Controllo: le distanze da $A$ e da $B$ sono circa 14,18 e 8,18 km, con differenza 6.
:::

::: esercizio Una forma canonica [avanzato]
Riduci a forma canonica $4x^2+9y^2-16x+54y+61=0$ e trova centro, semiassi e fuochi.
>>> soluzione
$4(x-2)^2-16+9(y+3)^2-81+61=0$, cioè $4(x-2)^2+9(y+3)^2=36$, e dividendo: $\dfrac{(x-2)^2}9+\dfrac{(y+3)^2}4=1$. Ellisse di centro $(2,-3)$, $a=3$, $b=2$, $c=\sqrt5$; fuochi $(2\pm\sqrt5;-3)$.
:::

::: esercizio Un luogo da riconoscere [avanzato]
Trova il luogo dei punti equidistanti da $F(0,2)$ e dalla retta $y=-2$, e verifica il risultato nei due versi.
>>> soluzione
$\sqrt{x^2+(y-2)^2}=|y+2|$; elevando al quadrato, $x^2+y^2-4y+4=y^2+4y+4$, cioè $x^2=8y$: una parabola con $p=2$. Viceversa, se $x^2=8y$ allora $y\ge0$ e la distanza da $F$ vale $\sqrt{8y+(y-2)^2}=\sqrt{(y+2)^2}=y+2$, uguale alla distanza dalla retta.
:::

::: esercizio Le visuali sulla sorgente [avanzato]
Il bordo della Sorgente Lerfen è una circonferenza di raggio 12 m con centro nell'origine. Un fotografo si mette in $(20,0)$. Trova le due rette tangenti al bordo che passano per il fotografo, i punti di contatto e l'angolo fra le due visuali.
>>> soluzione
Il segmento tangente misura $\sqrt{400-144}=16$ m. I punti di contatto hanno $x=144/20=7{,}2$ e $y=\pm\sqrt{144-51{,}84}=\pm9{,}6$. Le tangenti sono $3x+4y-60=0$ e $3x-4y-60=0$, entrambe a distanza $60/5=12$ dal centro. Il seno del mezzo angolo vale $12/20=0{,}6$, quindi il mezzo angolo è circa 36,9° e le visuali formano circa 73,7°.
:::

::: esercizio L'orbita di un satellite [avanzato]
Un satellite gira intorno al pianeta su un'ellisse con il centro del pianeta in un fuoco, a 300 km di quota nel punto più basso e a 2000 km nel più alto. Trova semiasse maggiore, eccentricità, semiasse minore e il rapporto fra la velocità nel punto più basso e quella nel più alto.
>>> soluzione
Le distanze dal centro sono $r_p\approx{{rp|0}}$ km e $r_a\approx{{ra|0}}$ km. $a=(r_p+r_a)/2\approx{{ap|0}}$ km, $c=(r_a-r_p)/2=850$ km, $e=c/a\approx{{ep|3}}$, $b=\sqrt{a^2-c^2}\approx{{bp|0}}$ km. Per la seconda legge di Keplero il rapporto fra le velocità è $r_a/r_p\approx{{rr|2}}$.
:::
