---
unit: curve-superfici-e-campi-1
titolo: Curve parametriche e curvatura
sottotitolo: Velocità, strada percorsa e quanto si piega il cammino
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Una curva presa a novanta all'ora
Un'auto percorre una strada di montagna a velocità costante. I passeggeri sentono una spinta di lato che cambia da curva a curva, e in qualche punto si aggrappano alla maniglia. La strada ha una formula. Dove si sentirà la spinta più forte, e quanto è lungo il percorso?
:::

Il grafico di una funzione $y=f(x)$ descrive poche strade: un tornante torna indietro, e per la stessa $x$ passa più di una volta. Serve un modo di descrivere una linea **percorrendola**: a ogni istante $t$ si dice dove ci si trova. Da questa descrizione escono tre grandezze indipendenti dagli assi: quanto in fretta ci si muove, quanta strada si è fatta, quanto la strada si piega.

## L'idea in parole {#idea}

::: idea Un punto, una freccia, un cerchio
A ogni istante la curva dà un punto. La **velocità** è la freccia che dice dove si andrebbe proseguendo dritto. Il **cerchio osculatore** è quello che segue la strada più da vicino: il volante, tenuto fermo in quella posizione, lo farebbe percorrere tutto. Più il cerchio è piccolo, più la strada si piega.
:::

La strada percorsa si ricava dalla velocità come al solito: in un intervallo piccolissimo si percorre rapidità per tempo, e l'integrale somma. Con il tachimetro e un orologio si misura la lunghezza di una strada senza guardarne la forma.

L'accelerazione ha due mestieri. La parte **lungo** la velocità cambia la rapidità, ed è quella dei pedali. La parte **di traverso** cambia la direzione, ed è quella del volante. A rapidità costante resta soltanto la seconda, e vale rapidità al quadrato diviso il raggio del cerchio.

L'immagine del viaggio ha due limiti.

- La stessa strada si può percorrere in infiniti modi: più in fretta, a scatti, al contrario. Velocità e accelerazione dipendono dal modo, lunghezza e curvatura no.
- Se a un certo istante la velocità si annulla, la strada può avere una punta, anche con formule lisce. Per questo si chiede quasi sempre che la velocità sia diversa da zero.

## L'esperimento guidato {#esperimento}

::: previsione Dove si piega di più un'ellisse
Un'ellisse ha semiassi $2$ in orizzontale e $1$ in verticale. La curvatura nella punta di destra, $(2,0)$, rispetto a quella in alto, $(0,1)$, è:
( ) due volte più grande
( ) quattro volte più grande
(x) otto volte più grande
>>> esito
A destra il cerchio osculatore ha raggio $\tfrac12$, in alto ha raggio $4$: curvature $2$ e $0{,}25$. Allungare un cerchio del doppio in una direzione cambia le curvature molto più di quanto suggerisca l'occhio.
:::

::: laboratorio campi
{"vista":"curva","curva":["2*cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-2.8,2.8],"cy":0,"da":0.6,"scelte":[{"nome":"ellisse","curva":["2*cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-2.8,2.8],"cy":0,"da":0.6},{"nome":"parabola","curva":["t","t^2"],"t":[-1.6,1.6],"x":[-2.4,2.4],"cy":1,"da":-1},{"nome":"una curva a S","curva":["t","t^3/3"],"t":[-1.8,1.8],"x":[-2.6,2.6],"cy":0,"da":-1.4},{"nome":"il punto di una ruota","curva":["t-sin(t)","1-cos(t)"],"t":[0,6.283185307],"x":[-0.6,6.9],"cy":1.4,"da":1.5}]}
---
Percorri l'ellisse e guarda il cerchio tratteggiato: dove è più piccolo? Nella curva a S cerca il punto in cui il cerchio passa dall'altra parte: quanto vale lì la curvatura? Per il punto della ruota porta il cursore all'inizio: che cosa fa la velocità quando il punto tocca terra?
:::

Al centro della S la curvatura è zero e il cerchio diventa una retta: il volante passa per la posizione diritta. Il punto della ruota, nell'istante in cui tocca terra, è **fermo**: per questo una ruota che rotola senza strisciare non lascia segni.

## Il formalismo {#formalismo}

::: definizione Curva parametrica
Una **curva** è una funzione $\mathbf r(t)=(x(t),y(t))$, con $a\le t\le b$; nello spazio si aggiunge $z(t)$. Se le componenti sono derivabili, $\mathbf r'(t)=(x',y')$ è la **velocità**, $|\mathbf r'(t)|$ la **rapidità**, $\mathbf r''(t)$ l'**accelerazione**. La curva è **regolare** se $\mathbf r'\neq\mathbf0$.
:::

::: legge Lunghezza e curvatura
La strada fatta fra $a$ e $b$ è

$$L=\int_a^b|\mathbf r'(t)|\,dt=\int_a^b\sqrt{x'^2+y'^2}\,dt.$$

La **curvatura** di una curva regolare del piano è

$$\kappa=\frac{x'y''-y'x''}{\left(x'^2+y'^2\right)^{3/2}},$$

positiva se si gira a sinistra. Il cerchio osculatore ha raggio $R=\tfrac1{|\kappa|}$.
:::

::: lettura Che cosa sente chi viaggia
{"w":412,"h":236,"items":[{"t":"poly","pts":[[24.8,90.4],[25.3,92.7],[25.9,95.1],[26.5,97.5],[27.2,99.8],[27.8,102.2],[28.6,104.5],[29.3,106.8],[30.1,109.1],[31.0,111.4],[31.8,113.7],[32.8,116.0],[33.7,118.2],[34.7,120.5],[35.7,122.7],[36.8,124.9],[37.9,127.1],[39.0,129.2],[40.2,131.4],[41.4,133.5],[42.6,135.6],[43.9,137.7],[45.2,139.7],[46.6,141.8],[47.9,143.8],[49.4,145.8],[50.8,147.8],[52.3,149.7],[53.8,151.6],[55.3,153.5],[56.9,155.4],[58.5,157.2],[60.1,159.0],[61.8,160.8],[63.5,162.6],[65.2,164.3],[67.0,166.0],[68.8,167.7],[70.6,169.3],[72.4,171.0],[74.3,172.5],[76.2,174.1],[78.1,175.6],[80.0,177.1],[82.0,178.5],[84.0,180.0],[86.0,181.4],[88.0,182.7],[90.1,184.0],[92.1,185.3],[94.2,186.6],[96.3,187.8],[98.5,189.0],[100.6,190.1],[102.8,191.2],[105.0,192.3],[107.2,193.3],[109.5,194.3],[111.7,195.3],[114.0,196.2],[116.2,197.1],[118.5,197.9],[120.8,198.7],[123.2,199.5],[125.5,200.2],[127.8,200.9],[130.2,201.6],[132.6,202.2],[134.9,202.8],[137.3,203.3],[139.7,203.8],[142.1,204.3],[144.5,204.7],[146.9,205.1],[149.3,205.4],[151.8,205.7],[154.2,205.9],[156.6,206.2],[159.1,206.3],[161.5,206.5],[163.9,206.6],[166.4,206.6],[168.8,206.6],[171.3,206.6],[173.7,206.5],[176.2,206.4],[178.6,206.2],[181.0,206.1],[183.5,205.8],[185.9,205.5],[188.3,205.2],[190.7,204.9],[193.1,204.5],[195.5,204.0],[197.9,203.6],[200.3,203.1],[202.7,202.5],[205.1,201.9],[207.4,201.3],[209.8,200.6],[212.1,199.9],[214.4,199.1],[216.8,198.3],[219.1,197.5],[221.3,196.7],[223.6,195.8],[225.9,194.8],[228.1,193.8],[230.3,192.8],[232.5,191.8],[234.7,190.7],[236.9,189.5],[239.0,188.4],[241.2,187.2],[243.3,186.0],[245.4,184.7],[247.4,183.4],[249.5,182.0],[251.5,180.7],[253.5,179.3],[255.5,177.8],[257.4,176.4],[259.3,174.9],[261.2,173.3],[263.1,171.8],[265.0,170.2],[266.8,168.5],[268.6,166.9],[270.3,165.2],[272.1,163.5],[273.8,161.7],[275.5,160.0],[277.1,158.2],[278.7,156.3],[280.3,154.5],[281.9,152.6],[283.4,150.7],[284.9,148.7],[286.4,146.8],[287.8,144.8],[289.2,142.8],[290.6,140.8],[291.9,138.7],[293.2,136.7],[294.4,134.6],[295.7,132.4],[296.9,130.3],[298.0,128.2],[299.1,126.0],[300.2,123.8],[301.2,121.6],[302.3,119.4],[303.2,117.1],[304.2,114.9],[305.1,112.6],[305.9,110.3],[306.7,108.0],[307.5,105.7],[308.2,103.4],[309.0,101.0],[309.6,98.7],[310.2,96.3],[310.8,93.9],[311.4,91.6],[311.9,89.2],[312.3,86.8],[312.8,84.4],[313.1,81.9],[313.5,79.5],[313.8,77.1],[314.1,74.7],[314.3,72.2],[314.5,69.8],[314.6,67.4],[314.7,64.9],[314.8,62.5],[314.8,60.0],[314.8,57.6],[314.7,55.2],[314.6,52.7],[314.5,50.3],[314.3,47.8],[314.1,45.4],[313.8,43.0],[313.5,40.6],[313.1,38.1],[312.8,35.7],[312.3,33.3],[311.9,30.9],[311.4,28.5],[310.8,26.2],[310.2,23.8],[309.6,21.4],[309.0,19.1],[308.2,16.7],[307.5,14.4],[306.7,12.1]],"c":"force3","w":2,"dash":true},{"t":"poly","pts":[[50.6,16.5],[55.8,28.4],[61.1,39.9],[66.3,51.0],[71.6,61.7],[76.8,71.9],[82.0,81.8],[87.3,91.3],[92.5,100.3],[97.8,108.9],[103.0,117.2],[108.3,125.0],[113.5,132.4],[118.7,139.4],[124.0,146.0],[129.2,152.2],[134.5,158.0],[139.7,163.3],[144.9,168.3],[150.2,172.9],[155.4,177.0],[160.7,180.7],[165.9,184.1],[171.2,187.0],[176.4,189.5],[181.6,191.6],[186.9,193.3],[192.1,194.6],[197.4,195.4],[202.6,195.9],[207.8,196.0],[213.1,195.6],[218.3,194.9],[223.6,193.7],[228.8,192.1],[234.1,190.1],[239.3,187.8],[244.5,185.0],[249.8,181.8],[255.0,178.1],[260.3,174.1],[265.5,169.7],[270.8,164.8],[276.0,159.6],[281.2,153.9],[286.5,147.9],[291.7,141.4],[297.0,134.5],[302.2,127.2],[307.4,119.5],[312.7,111.4],[317.9,102.9],[323.2,94.0],[328.4,84.6],[333.6,74.9],[338.9,64.7],[344.1,54.2],[349.4,43.2],[354.6,31.8],[359.9,20.1],[365.1,7.9]],"c":"ax","w":3.4},{"t":"line","p":[261.5,173.1,168.2,60.0],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[168.2,60.0,4],"c":"force3"},{"t":"arrow","p":[261.5,173.1,338.6,109.5],"c":"force2","w":3.4,"parte":"v"},{"t":"arrow","p":[261.5,173.1,296.9,143.9],"c":"accent","w":4.6,"parte":"t"},{"t":"arrow","p":[261.5,173.1,219.1,121.7],"c":"force","w":4,"parte":"n"},{"t":"circle","p":[261.5,173.1,6],"c":"ax"},{"t":"text","p":[352.6,107.5],"s":"v","size":19,"c":"force2","v":true,"parte":"v"},{"t":"text","p":[312.9,155.9],"s":"T","size":17,"c":"accent","v":true,"parte":"t"},{"t":"text","p":[235.1,121.7],"s":"N","size":17,"c":"force","v":true,"parte":"n"},{"t":"text","p":[160.2,86.0],"s":"R","size":17,"c":"force3","i":true}]}
---
$$\parte{v}{\mathbf v}=|\mathbf v|\,\mathbf T\qquad\mathbf a=\parte{t}{\frac{d|\mathbf v|}{dt}\,\mathbf T}+\parte{n}{\frac{|\mathbf v|^2}{R}\,\mathbf N}$$

[v] $\mathbf v$ : la velocità, sempre tangente alla strada
[t] lungo $\mathbf T$ : pedali: cambia la rapidità
[n] lungo $\mathbf N$ : volante: piega verso il centro del cerchio di raggio $R$
:::

**Il parametro naturale.** Contando la strada fatta, $s(t)=\int_a^t|\mathbf r'|\,d\tau$, si può usare $s$ al posto del tempo: sono i cippi chilometrici. Con questo parametro la rapidità è sempre $1$, e la curvatura diventa la velocità con cui gira la direzione: $\kappa=\tfrac{d\varphi}{ds}$, dove $\varphi$ è l'angolo della tangente.

Tre casi da ricordare: una retta ha $\kappa=0$, un cerchio di raggio $R$ ha $\kappa=\tfrac1R$ ovunque, il grafico di $f$ ha $\kappa=\dfrac{f''}{(1+f'^2)^{3/2}}$. Dove il grafico è quasi piatto, la curvatura è la derivata seconda.

::: approfondimento Il giro della morte che faceva male
Alla fine dell'Ottocento alcune montagne russe avevano un giro della morte perfettamente circolare. Entrando nel cerchio dalla pista piana la curvatura passava in un istante da zero a $\tfrac1R$: la spinta arrivava come un colpo, più forte proprio in basso, dove il vagone è più veloce. Diversi passeggeri si fecero male al collo, e il cerchio fu abbandonato. La soluzione è una curva che Eulero aveva già studiato, la **clotoide**, in cui la curvatura cresce in proporzione alla strada percorsa: $\kappa=s/A^2$. Girando il volante a velocità costante si percorre proprio una clotoide. Le ferrovie e le autostrade la usano per raccordare rettilinei e curve dal secolo scorso, e nel 1976 l'ingegnere Werner Stengel la portò nelle montagne russe: da allora i giri della morte hanno la forma di una goccia.
:::

## Le dimostrazioni {#dimostrazione}

**La lunghezza è il limite delle spezzate.** Si divide $[a,b]$ in intervalli lunghi $h$ e si uniscono i punti corrispondenti. Per il teorema del valor medio, applicato a ciascuna coordinata, un tratto è lungo

$$\sqrt{\Delta x^2+\Delta y^2}=h\sqrt{x'(\xi)^2+y'(\eta)^2},$$

con $\xi$ e $\eta$ dentro l'intervallo. Se le derivate sono continue, per $h$ piccolo i due valori differiscono poco da quelli in un unico punto, in modo uniforme. La somma è allora una somma di Riemann di $|\mathbf r'|$ più un errore che svanisce. $\square$

**La lunghezza è della strada.** Se si percorre la stessa curva con un altro orologio, $t=\theta(\tau)$ con $\theta'>0$, la rapidità diventa $|\mathbf r'|\,\theta'$, e la sostituzione negli integrali dà la stessa $L$. $\square$

**La formula della curvatura.** L'angolo della tangente è $\varphi=\arctan\tfrac{y'}{x'}$, e $\varphi'=\tfrac{x'y''-y'x''}{x'^2+y'^2}$. Dividendo per la rapidità, $\tfrac{d\varphi}{ds}$ è la formula data. Un cerchio $(R\cos t,R\sin t)$ dà $\tfrac{R^2}{R^3}=\tfrac1R$. $\square$

## Esempi svolti {#esempi}

::: esempio Il corrimano di una scala a chiocciola
Il corrimano ha raggio $1$ m e sale di $3$ m a ogni giro. Quanto è lungo un giro?

**La curva.** $\mathbf r(t)=\left(\cos t,\;\sin t,\;\tfrac{3t}{2\pi}\right)$, con $0\le t\le2\pi$.

**La rapidità.** $\sqrt{\sin^2t+\cos^2t+\tfrac9{4\pi^2}}$: costante.

**La lunghezza.** $\sqrt{4\pi^2+9}=6{,}96$ m. È l'ipotenusa di un triangolo con cateti $2\pi$ e $3$: srotolando il cilindro l'elica diventa una retta.
:::

::: esempio La spinta nella curva
A $90$ km/h, cioè $25$ m/s, si percorre una curva di raggio $125$ m. Quale accelerazione laterale si sente? E a $45$ km/h?

**Il conto.** $\tfrac{25^2}{125}=5$ m/s², circa metà della gravità: vicino al limite di aderenza sul bagnato.

**A metà velocità.** Un quarto, $1{,}25$ m/s². La rapidità conta al quadrato, il raggio alla prima potenza.
:::

Il programma misura la lunghezza dell'ellisse con spezzate sempre più fitte. Un'espressione elementare per quel numero non esiste.

```python Il contorno di un'ellisse
from math import cos, dist, pi, sin

def contorno(n):
    punti = [(2 * cos(2 * pi * k / n), sin(2 * pi * k / n)) for k in range(n + 1)]
    return sum(dist(p, q) for p, q in zip(punti, punti[1:]))

quasi = contorno(100_000)
for n in (4, 8, 16, 32, 64, 128):
    print(f"{n:4} lati  {contorno(n):.5f}  mancano {quasi - contorno(n):.5f}")
print(f"100000 lati  {quasi:.5f}")
>>> uscita
   4 lati  8.94427  mancano 0.74418
   8 lati  9.44982  mancano 0.23863
  16 lati  9.62635  mancano 0.06210
  32 lati  9.67289  mancano 0.01556
  64 lati  9.68456  mancano 0.00389
 128 lati  9.68748  mancano 0.00097
100000 lati  9.68845
```

A ogni raddoppio ciò che manca si divide per quattro. Le spezzate restano sempre più corte della curva: ogni lato è la strada più breve fra i suoi estremi. Con centoventotto lati l'errore è già sotto il millesimo.

## Gli errori tipici {#errori}

::: errore Confondere la curva con il suo grafico
$\mathbf r(t)=(\cos t,\sin t)$ è un cerchio, e i grafici di $\cos t$ e $\sin t$ sono onde. Le due funzioni dicono **dove** si è all'istante $t$; il tempo nel disegno della strada manca.
:::

::: errore Usare la derivata seconda come curvatura
Per $y=x^2$ la derivata seconda è $2$ ovunque, e la parabola si raddrizza salendo: in $x=1$ la curvatura è $\tfrac2{5^{3/2}}=0{,}18$. Il denominatore conta.
:::

::: errore Credere che a rapidità costante l'accelerazione sia zero
Cambia la direzione della velocità, quindi la velocità. L'accelerazione è perpendicolare alla strada, ed è ciò che si sente in curva.
:::

## Esercizi {#esercizi}

::: esercizio Una lunghezza che si lascia calcolare [base]
Trova la lunghezza di $\mathbf r(t)=\left(t,\;\tfrac23t^{3/2}\right)$ per $0\le t\le3$.
>>> soluzione
**La rapidità.** $\mathbf r'=(1,\sqrt t)$, quindi $\sqrt{1+t}$.
---
**L'integrale.** $\tfrac23(1+t)^{3/2}\Big|_0^3=\tfrac23(8-1)=\tfrac{14}3=4{,}67$.
---
**Il controllo.** La distanza in linea d'aria è $\sqrt{9+12}=4{,}58$: un po' meno, come deve.
:::

::: esercizio Velocità e accelerazione [base]
Per $\mathbf r(t)=(3\cos2t,\;3\sin2t)$ trova rapidità, modulo dell'accelerazione e raggio. Verifica che $|\mathbf a|=\tfrac{|\mathbf v|^2}R$.
>>> soluzione
**Le derivate.** $\mathbf r'=6(-\sin2t,\cos2t)$, $\mathbf r''=-12(\cos2t,\sin2t)$: moduli $6$ e $12$.
---
**La verifica.** $R=3$ e $\tfrac{36}3=12$. L'accelerazione punta al centro.
:::

::: esercizio Le curvature di un'ellisse [medio]
Per $\mathbf r=(a\cos t,b\sin t)$ calcola $\kappa(t)$, e i valori ai quattro vertici con $a=2$, $b=1$.
>>> soluzione
**Il numeratore.** $x'y''-y'x''=ab\sin^2t+ab\cos^2t=ab$.
---
**La formula.** $\kappa=\dfrac{ab}{(a^2\sin^2t+b^2\cos^2t)^{3/2}}$.
---
**I vertici.** In $(\pm2,0)$: $\tfrac a{b^2}=2$. In $(0,\pm1)$: $\tfrac b{a^2}=0{,}25$. Con $a=b$ si ritrova $\tfrac1a$.
:::

::: esercizio La velocità sicura [medio]
Una strada segue la parabola $y=\tfrac{x^2}{200}$, in metri. Si vuole un'accelerazione laterale di al massimo $4$ m/s². A quale velocità si può passare per il vertice?
>>> soluzione
**La curvatura.** Nel vertice $f'=0$, quindi $\kappa=f''=\tfrac1{100}$ e $R=100$ m.
---
**La velocità.** $v^2=4\cdot100$: $20$ m/s, cioè $72$ km/h.
---
**Il resto della strada.** Lontano dal vertice la parabola si raddrizza, e la velocità ammessa cresce: il vertice è il punto più severo.
:::

::: esercizio La strada di un punto sulla ruota [avanzato]
Un punto sul bordo di una ruota di raggio $1$ percorre la cicloide $\mathbf r=(t-\sin t,\;1-\cos t)$. Trova la rapidità, la lunghezza di un arco completo e che cosa accade in $t=0$.
>>> soluzione
**La rapidità.** $\sqrt{(1-\cos t)^2+\sin^2t}=\sqrt{2-2\cos t}=2\sin\tfrac t2$.
---
**La lunghezza.** $\int_0^{2\pi}2\sin\tfrac t2\,dt=8$: quattro diametri esatti, senza $\pi$. In cima la rapidità è $2$, il doppio di quella dell'asse.
---
**A terra.** Per $t=0$ la velocità è zero e la curva ha una cuspide. Con Taylor, $x\approx\tfrac{t^3}6$ e $y\approx\tfrac{t^2}2$: il punto scende e risale in verticale.
:::

## Hai capito? {#domande}

::: domanda Stessa strada, doppia velocità
Si ripercorre una strada con rapidità doppia in ogni punto. Che cosa resta uguale?
( ) L'accelerazione laterale. | Si moltiplica per quattro.
(x) Lunghezza e curvatura. | Appartengono alla strada, comunque la si percorra.
( ) Il vettore velocità. | Ha la stessa direzione e modulo doppio.
:::

::: domanda Una mappa ingrandita
Si ingrandisce di dieci volte il disegno di una curva. La curvatura nei punti corrispondenti:
( ) Resta la stessa, perché la forma è la stessa. | Gli angoli restano, la strada per compierli si allunga.
( ) Si moltiplica per dieci. | È il raggio a moltiplicarsi per dieci.
(x) Si divide per dieci. | È l'inverso di una lunghezza.
:::

::: domanda Accelerazione di traverso
In un certo tratto l'accelerazione è sempre perpendicolare alla velocità. Allora:
(x) La rapidità è costante. | La derivata di $|\mathbf v|^2$ è $2\,\mathbf v\cdot\mathbf a=0$.
( ) La strada è diritta. | È vero il contrario: la direzione cambia di continuo.
( ) La strada è un cerchio. | Serve anche che il modulo dell'accelerazione sia costante.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una curva si descrive percorrendola: $\mathbf r(t)$ dà il punto, $\mathbf r'(t)$ la velocità tangente.
- La lunghezza è l'integrale della rapidità, e dipende soltanto dalla strada.
- La curvatura è l'inverso del raggio del cerchio che segue meglio la curva.
- L'accelerazione si divide in una parte lungo la strada e una di traverso, $\tfrac{v^2}R$.
:::

**Prima di questa lezione**: [Differenziabilità e piano tangente](unit:funzioni-di-piu-variabili-2).

**Dopo questa lezione**: [Superfici e flusso di un campo](unit:curve-superfici-e-campi-2).

**Per approfondire**: M. do Carmo, *Differential Geometry of Curves and Surfaces*, il capitolo 1; M. Bramanti, C. D. Pagani e S. Salsa, *Analisi matematica 2*.
