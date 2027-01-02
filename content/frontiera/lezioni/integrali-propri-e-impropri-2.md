---
unit: integrali-propri-e-impropri-2
titolo: Teorema fondamentale del calcolo
sottotitolo: Accumulare e misurare la velocità sono operazioni inverse
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Relazione fra distanza e velocità
Sul cruscotto ci sono due strumenti. Uno segna la strada fatta, l'altro la velocità. Chi vede soltanto il tachimetro può ricostruire i chilometri? E chi vede soltanto il contachilometri può ricostruire la velocità? Le due domande sembrano di natura diversa: una chiede una somma infinita, l'altra il limite di un rapporto.
:::

Derivata e integrale sono nati in secoli diversi, per problemi diversi: le tangenti da una parte, le aree dall'altra. La scoperta che sono una l'inversa dell'altra ha trasformato il calcolo delle aree da impresa per pochi a esercizio di routine. In questa lezione vediamo perché è vero, che cosa richiede e quanto lavoro risparmia: l'area sotto $x^2$, che nella lezione precedente aveva chiesto una formula sui quadrati, si trova in una riga.

## L'idea in parole {#idea}

::: idea Quanto cresce l'area
Si faccia scorrere verso destra il bordo di una regione sotto una curva. L'area aggiunta è una striscia sottile, alta quanto la curva in quel punto. Quindi la velocità con cui l'area cresce è l'altezza della curva.
:::

È come un rubinetto che riempie una vasca graduata. Il livello sale tanto in fretta quanta acqua entra: dove il rubinetto è aperto molto il livello corre, dove è chiuso sta fermo. Chi legge la vasca vede l'integrale; chi guarda il rubinetto vede la derivata della vasca. Sono due letture dello stesso fenomeno.

Se due vasche ricevono sempre la stessa acqua, il loro livello può differire soltanto per ciò che contenevano all'inizio. Qui sta la seconda metà del teorema: per conoscere l'area basta **una** funzione che abbia $f$ come derivata, una qualunque, e la sua variazione fra i due estremi.

L'analogia ha due limiti.

- Un rubinetto versa e basta. La funzione $f$ può essere negativa, e allora l'area accumulata cala, come una vasca con lo scarico aperto.
- Se il rubinetto si apre di scatto il livello resta continuo, con uno spigolo. In quel punto l'area accumulata esiste e la sua derivata manca.

## L'esperimento guidato {#esperimento}

::: previsione Massimo della funzione integrale
$A(x)$ è l'area con segno di una curva $f$ da $0$ fino a $x$. La curva parte positiva, attraversa l'asse in $x=2$ e poi resta negativa. Dove $A(x)$ è massima?
( ) dove $f$ è massima
(x) in $x=2$, dove $f$ si annulla
( ) alla fine dell'intervallo
( ) in $x=0$
>>> esito
Finché $f$ è positiva si continua ad aggiungere, anche se sempre meno. Superato $x=2$ si comincia a togliere. Il massimo di $A$ sta dove $f$ passa da positiva a negativa: è lo stesso criterio della derivata prima, perché $f$ è la derivata di $A$.
:::

::: laboratorio funzioni
{"vista":"studio","f":"2*x-x^2/2","x":[0,5],"c":1,"scelte":[{"nome":"area sotto 2 − t","f":"2*x-x^2/2","x":[0,5],"c":1},{"nome":"area sotto sin t","f":"1-cos(x)","x":[0,9.42],"c":1.5},{"nome":"area sotto 1/t, da 1","f":"ln(x)","x":[0.2,6],"c":1}]}
---
Sopra c'è l'area accumulata $A(x)$, sotto la sua derivata, cioè la curva di partenza. Sposta il punto e verifica le tre corrispondenze: dove la curva di sotto è positiva quella di sopra sale; dove si annulla c'è un estremo; dove è più alta, quella di sopra è più ripida.
:::

Per il seno l'area accumulata è $1-\cos x$: sale fino a $2$ in $\pi$, torna a $0$ in $2\pi$ e ricomincia. Nessun rettangolo è stato sommato per saperlo: è bastato riconoscere che la derivata di $1-\cos x$ è $\sin x$ e che in $0$ vale zero.

## Il formalismo {#formalismo}

::: definizione Primitiva e funzione integrale
Una **primitiva** di $f$ è una funzione $F$ con $F'=f$. La **funzione integrale** di $f$ da $a$ è $A(x)=\int_a^xf(t)\,dt$: a ogni $x$ associa l'area accumulata fino lì.
:::

::: legge Teorema fondamentale del calcolo
Sia $f$ continua su $[a,b]$. Allora la funzione integrale è derivabile e $A'(x)=f(x)$. Di conseguenza, se $F$ è una primitiva qualunque di $f$,

$$\int_a^bf(x)\,dx=F(b)-F(a).$$
:::

::: lettura La striscia che si aggiunge
{"w":412,"h":242,"items":[{"t":"poly","pts":[[63.0,208],[63.0,119.3],[67.9,115.8],[72.9,112.3],[77.8,108.8],[82.7,105.5],[87.7,102.2],[92.6,99.1],[97.5,96.2],[102.4,93.3],[107.4,90.7],[112.3,88.2],[117.2,86.0],[122.2,83.9],[127.1,82.1],[132.0,80.4],[136.9,79.0],[141.9,77.9],[146.8,77.0],[151.7,76.3],[156.7,75.9],[161.6,75.7],[166.5,75.8],[171.5,76.1],[176.4,76.6],[181.3,77.4],[186.2,78.4],[191.2,79.6],[196.1,81.0],[201.0,82.6],[206.0,84.4],[210.9,86.4],[215.8,88.5],[220.8,90.8],[225.7,93.2],[230.6,95.7],[235.6,98.3],[240.5,101.0],[245.4,103.8],[250.3,106.5],[255.3,109.3],[260.2,112.2],[260.2,208]],"close":true,"fill":true,"c":"body","parte":"a"},{"t":"poly","pts":[[260.2,208],[260.2,112.2],[261.1,112.7],[262.0,113.2],[262.9,113.7],[263.8,114.2],[264.7,114.7],[265.6,115.2],[266.5,115.7],[267.4,116.2],[268.3,116.7],[269.2,117.2],[270.1,117.7],[271.0,118.2],[271.9,118.7],[272.8,119.2],[273.7,119.7],[274.6,120.2],[275.5,120.6],[276.4,121.1],[277.3,121.6],[278.2,122.1],[279.1,122.6],[280.0,123.0],[280.9,123.5],[281.8,124.0],[282.7,124.4],[283.6,124.9],[284.5,125.4],[285.4,125.8],[286.3,126.3],[287.2,126.7],[288.1,127.1],[289.0,127.6],[289.9,128.0],[290.8,128.4],[291.7,128.9],[292.6,129.3],[293.5,129.7],[294.4,130.1],[295.3,130.5],[296.2,130.9],[296.2,208]],"close":true,"fill":true,"c":"force","parte":"s"},{"t":"poly","pts":[[260.2,208],[260.2,112.2],[261.1,112.7],[262.0,113.2],[262.9,113.7],[263.8,114.2],[264.7,114.7],[265.6,115.2],[266.5,115.7],[267.4,116.2],[268.3,116.7],[269.2,117.2],[270.1,117.7],[271.0,118.2],[271.9,118.7],[272.8,119.2],[273.7,119.7],[274.6,120.2],[275.5,120.6],[276.4,121.1],[277.3,121.6],[278.2,122.1],[279.1,122.6],[280.0,123.0],[280.9,123.5],[281.8,124.0],[282.7,124.4],[283.6,124.9],[284.5,125.4],[285.4,125.8],[286.3,126.3],[287.2,126.7],[288.1,127.1],[289.0,127.6],[289.9,128.0],[290.8,128.4],[291.7,128.9],[292.6,129.3],[293.5,129.7],[294.4,130.1],[295.3,130.5],[296.2,130.9],[296.2,208]],"close":true,"c":"force","w":2.4,"parte":"s"},{"t":"line","p":[28.2,208,402.3,208],"c":"muted","w":1.4},{"t":"line","p":[34,216.0,34,44.0],"c":"muted","w":1.4},{"t":"poly","pts":[[45.6,132.1],[51.4,127.8],[57.2,123.6],[63.0,119.3],[68.8,115.1],[74.6,111.0],[80.4,107.0],[86.2,103.2],[92.0,99.5],[97.8,96.0],[103.6,92.7],[109.4,89.7],[115.2,86.9],[121.0,84.4],[126.8,82.2],[132.6,80.3],[138.4,78.7],[144.2,77.4],[150.0,76.5],[155.8,75.9],[161.6,75.7],[167.4,75.8],[173.2,76.2],[179.0,77.0],[184.8,78.1],[190.6,79.4],[196.4,81.1],[202.2,83.0],[208.0,85.2],[213.8,87.6],[219.6,90.3],[225.4,93.1],[231.2,96.0],[237.0,99.1],[242.8,102.3],[248.6,105.6],[254.4,108.9],[260.2,112.2],[266.0,115.4],[271.8,118.6],[277.6,121.8],[283.4,124.8],[289.2,127.7],[295.0,130.4],[300.8,132.9],[306.6,135.2],[312.4,137.3],[318.2,139.1],[324.0,140.6],[329.8,141.8],[335.6,142.7],[341.4,143.3],[347.2,143.6],[353.0,143.5],[358.8,143.1],[364.6,142.3],[370.4,141.3],[376.2,139.8],[382.0,138.1],[387.8,136.0],[393.6,133.7]],"c":"ax","w":3},{"t":"text","p":[161.6,158.0],"s":"A(x)","size":20,"c":"force2","i":true,"parte":"a"},{"t":"line","p":[260.2,208,260.2,112.2],"c":"force3","w":3.4,"parte":"f"},{"t":"text","p":[234.2,166.1],"s":"f(x)","size":17,"c":"force3","i":true,"parte":"f"},{"t":"text","p":[63.0,229],"s":"a","size":16,"c":"muted","i":true},{"t":"text","p":[260.2,229],"s":"x","size":16,"c":"ax","i":true},{"t":"text","p":[310.2,229],"s":"x + h","size":16,"c":"force","i":true,"parte":"s"}]}
---
$$\frac{\parte{s}{A(x+h)-A(x)}}h\;\longrightarrow\;\parte{f}{f(x)}\qquad\parte{a}{A(x)=\int_a^xf(t)\,dt}$$

[a] $A(x)$ : l'area raccolta finora
[s] $A(x+h)-A(x)$ : la striscia nuova, larga $h$
[f] $f(x)$ : divisa per la sua larghezza, la striscia lascia la sua altezza
:::

La scrittura $F(b)-F(a)$ si abbrevia in $\big[F(x)\big]_a^b$. L'insieme di tutte le primitive si indica con $\int f(x)\,dx=F(x)+C$, l'**integrale indefinito**. La costante $C$ è la quantità d'acqua iniziale della vasca: nel calcolo di un'area si cancella, in un problema di moto è la posizione di partenza e va determinata.

Il teorema si legge in due versi.

| Lettura | Dice che | Serve a |
|---|---|---|
| da $f$ ad $A$ | ogni funzione continua ha una primitiva | definire funzioni nuove, come $\int_0^xe^{-t^2}dt$ |
| da $F$ a $f$ | $F(b)-F(a)=\int_a^bF'(x)\,dx$ | ricostruire una variazione totale da un ritmo |

La seconda riga è la legge di ogni bilancio: la variazione di una popolazione, di una carica elettrica, di un conto è l'integrale del suo ritmo di crescita. Quando il bordo superiore è una funzione $g(x)$, la regola della catena dà $\tfrac d{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x)$.

::: approfondimento Barrow, Newton e Leibniz
Isaac Barrow, maestro di Newton a Cambridge, pubblicò nel 1670 un teorema geometrico che lega tangenti e aree: per noi è il teorema fondamentale, per lui era una curiosità fra molte. Newton ne fece un metodo attorno al 1666 e lo mostrò a pochi. Leibniz arrivò alle stesse idee per conto suo nel 1675, con i simboli $\int$ e $dx$ che usiamo ancora, e pubblicò per primo, nel 1684. Seguì una contesa aspra: nel 1712 la Royal Society, presieduta da Newton, diede ragione a Newton con un rapporto scritto in larga parte da Newton stesso. I matematici inglesi rimasero fedeli per un secolo alla notazione del loro campione, più scomoda, e si isolarono dagli sviluppi del continente. Oggi si riconosce che le due scoperte furono indipendenti.
:::

## Le dimostrazioni {#dimostrazione}

**La media integrale.** Se $f$ è continua su $[x,x+h]$, esiste un punto $\xi$ dell'intervallo con $\int_x^{x+h}f(t)\,dt=f(\xi)\,h$. Infatti l'integrale sta fra $mh$ e $Mh$, dove $m$ e $M$ sono il minimo e il massimo di $f$ sul tratto; diviso per $h$ è un numero fra $m$ e $M$, e per il teorema dei valori intermedi $f$ lo raggiunge.

**La derivata dell'area.** $\tfrac{A(x+h)-A(x)}h=\tfrac1h\int_x^{x+h}f(t)\,dt=f(\xi)$. Per $h\to0$ il punto $\xi$ è schiacciato verso $x$, e per la continuità $f(\xi)\to f(x)$. Il caso $h<0$ è identico. $\square$

**La formula di calcolo.** Se $F'=f=A'$, la differenza $F-A$ ha derivata nulla su un intervallo, quindi è costante per il teorema del valor medio. Allora $F(b)-F(a)=A(b)-A(a)=\int_a^bf-0$. $\square$

## Esempi svolti {#esempi}

::: esempio Integrali definiti elementari
Calcolare $\int_0^1x^2dx$, $\int_0^\pi\sin x\,dx$, $\int_1^e\tfrac{dx}x$.

**La parabola.** $\left[\tfrac{x^3}3\right]_0^1=\tfrac13$, il numero di Archimede.

**Il seno.** $\big[-\cos x\big]_0^\pi=-(-1)+1=2$: un arco di sinusoide ha area intera.

**L'iperbole.** $\big[\ln x\big]_1^e=1$. Il numero $e$ si può definire così: il punto in cui l'area sotto $\tfrac1x$, partendo da $1$, raggiunge l'unità.
:::

::: esempio Lavoro di una molla e di un gas
Una molla con costante $200$ N/m viene allungata di $5$ cm. Una mole di gas a $300$ K raddoppia di volume a temperatura costante. Quanto valgono i due lavori?

**La molla.** La forza è $kx$ e cresce lungo il tragitto: $L=\int_0^{0{,}05}200\,x\,dx=\left[100x^2\right]_0^{0{,}05}=0{,}25$ J.

**Il gas.** La pressione è $\tfrac{nRT}V$ e cala: $L=\int_V^{2V}\tfrac{nRT}v\,dv=nRT\ln2=8{,}314\cdot300\cdot0{,}693=1729$ J.

**Il confronto.** In entrambi i casi «forza per spostamento» è l'altezza per la base di una striscia, e la primitiva fa la somma.
:::

::: esempio Spazio di frenata
Un'auto a $25$ m/s frena perdendo $5$ m/s ogni secondo. In quanto spazio si ferma?

**La velocità.** $v(t)=25-5t$, nulla dopo $5$ s.

**Lo spazio.** $\int_0^5(25-5t)\,dt=\left[25t-\tfrac52t^2\right]_0^5=62{,}5$ m. Con velocità iniziale doppia i secondi raddoppiano e i metri si moltiplicano per quattro: $250$ m.
:::

Il programma accumula l'area sotto $\cos t$ striscia dopo striscia, poi deriva numericamente ciò che ha ottenuto e ritrova la curva di partenza.

```python Andata e ritorno
from math import cos, sin

h = 0.001
A = [0.0]
for k in range(4000):
    A.append(A[-1] + cos((k + 0.5) * h) * h)

print("  x    area     sin x    pendenza   cos x")
for x in (0.5, 1.0, 2.0, 3.0):
    k = round(x / h)
    pendenza = (A[k + 1] - A[k - 1]) / (2 * h)
    print(f"{x:.1f}  {A[k]:.5f}  {sin(x):.5f}  {pendenza:+.5f}  {cos(x):+.5f}")
>>> uscita
  x    area     sin x    pendenza   cos x
0.5  0.47943  0.47943  +0.87758  +0.87758
1.0  0.84147  0.84147  +0.54030  +0.54030
2.0  0.90930  0.90930  -0.41615  -0.41615
3.0  0.14112  0.14112  -0.98999  -0.98999
```

La seconda e la terza colonna coincidono, e così la quarta e la quinta: accumulare e poi misurare il ritmo riporta al punto di partenza.

## Gli errori tipici {#errori}

::: errore Formula applicata oltre una singolarità
$\int_{-1}^1\tfrac{dx}{x^2}$ con la formula darebbe $\left[-\tfrac1x\right]_{-1}^1=-2$, un numero negativo per una funzione positiva. In $0$ la funzione è illimitata e il teorema tace. Prima di applicarlo si controlla la continuità su tutto l'intervallo, estremi compresi; l'ultima lezione della stazione tratta i casi in cui manca.
:::

::: errore Variabile di integrazione ed estremo
In $\int_0^xf(x)\,dx$ la stessa $x$ è insieme ferma e in movimento. Si scrive $\int_0^xf(t)\,dt$.
:::

::: errore Omissione della costante di integrazione
Da $v(t)=9{,}8\,t$ segue $s(t)=4{,}9\,t^2+C$. Se la caduta comincia a $20$ m di quota, $C$ e il verso dell'asse decidono la risposta.
:::

## Esercizi {#esercizi}

::: esercizio Integrali di potenze [base]
Calcola $\int_1^4\sqrt x\,dx$ e $\int_0^2(3x^2-4x+1)\,dx$.
>>> soluzione
**La radice.** $\left[\tfrac23x^{3/2}\right]_1^4=\tfrac23(8-1)=\tfrac{14}3$.
---
**Il polinomio.** $\big[x^3-2x^2+x\big]_0^2=8-8+2=2$.
:::

::: esercizio Valore medio di una corrente alternata [base]
Una corrente vale $i(t)=I\sin t$. Trova la sua media su mezzo periodo, da $0$ a $\pi$, e su un periodo intero.
>>> soluzione
**Mezzo periodo.** $\tfrac1\pi\int_0^\pi I\sin t\,dt=\tfrac{2I}\pi\approx0{,}637\,I$.
---
**Il periodo intero.** L'integrale è zero, e zero è la media: la carica che va avanti torna indietro.
:::

::: esercizio Derivata con estremo variabile [medio]
Deriva $G(x)=\int_0^{x^2}\sin t\,dt$ in due modi: con la regola della catena e calcolando prima l'integrale.
>>> soluzione
**La catena.** $G'(x)=\sin(x^2)\cdot2x$.
---
**Il calcolo diretto.** $G(x)=1-\cos(x^2)$, con derivata $2x\sin(x^2)$. In $x=1$ entrambi danno $1{,}683$.
:::

::: esercizio Area fra due curve [medio]
Trova l'area della regione limitata fra $y=x^3$ e $y=x$.
>>> soluzione
**Gli incontri.** $x^3=x$ per $x=-1,0,1$. Fra $0$ e $1$ sta sopra la retta, fra $-1$ e $0$ sta sopra la cubica.
---
**Una metà.** $\int_0^1(x-x^3)\,dx=\tfrac12-\tfrac14=\tfrac14$.
---
**Il totale.** Per simmetria l'altra metà è uguale: $\tfrac12$. Integrare $x-x^3$ da $-1$ a $1$ senza dividere darebbe zero.
:::

::: esercizio Definizione integrale del logaritmo [avanzato]
Si definisca $L(x)=\int_1^x\tfrac{dt}t$ per $x>0$. Usando soltanto il teorema fondamentale mostra che $L(ab)=L(a)+L(b)$.
>>> soluzione
**Una derivata.** Fissato $a$, $\tfrac d{dx}L(ax)=\tfrac1{ax}\cdot a=\tfrac1x=L'(x)$.
---
**La costante.** Le due funzioni hanno la stessa derivata, quindi $L(ax)=L(x)+C$. In $x=1$ si trova $C=L(a)$, perché $L(1)=0$.
---
**Il risultato.** Con $x=b$: $L(ab)=L(a)+L(b)$. La proprietà che rese celebri i logaritmi è scritta nell'area sotto l'iperbole.
:::

## Hai capito? {#domande}

::: domanda Derivata della funzione integrale
$A(x)=\int_2^x\sqrt{1+t^3}\,dt$. Quanto vale $A'(2)$?
( ) $0$ | Zero è $A(2)$, perché l'intervallo è vuoto. La pendenza è un'altra cosa.
(x) $3$ | $A'(x)=\sqrt{1+x^3}$, e in $2$ dà $\sqrt9$. Una formula per $A$ è superflua.
( ) Non si può sapere, perché manca una primitiva elementare. | Il teorema assicura che $A$ è una primitiva, elementare o meno.
:::

::: domanda Primitive diverse per una costante
Uno studente trova $\sin^2x$, un altro $-\cos^2x$ come primitiva di $2\sin x\cos x$. Chi ha ragione?
( ) Soltanto il primo. | Si derivi la seconda: $2\cos x\sin x$.
( ) Nessuno dei due. | Entrambe le derivate danno la funzione richiesta.
(x) Tutti e due. | Differiscono per una costante: $\sin^2x-(-\cos^2x)=1$.
:::

::: domanda Interpretazione di un integrale di crescita
Una popolazione cresce al ritmo $r(t)$ individui all'anno. Che cosa rappresenta $\int_0^{10}r(t)\,dt$?
( ) La popolazione dopo dieci anni. | Manca il valore iniziale.
(x) Di quanti individui è cambiata in dieci anni. | È $P(10)-P(0)$, la variazione totale.
( ) Il ritmo medio di crescita. | Per quello si divide ancora per dieci.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'area accumulata cresce alla velocità dell'altezza: $A'(x)=f(x)$.
- Un'area si calcola con una primitiva qualunque: $F(b)-F(a)$.
- L'integrale di un ritmo è una variazione totale.
- La continuità su tutto l'intervallo è una condizione da verificare.
:::

**Prima di questa lezione**: [Integrale definito](unit:integrali-propri-e-impropri-1).

**Dopo questa lezione**: [Ricerca delle primitive](unit:integrali-propri-e-impropri-3).

**Per approfondire**: M. Spivak, *Calculus*, il capitolo 14; E. Hairer e G. Wanner, *Analysis by Its History*, il capitolo II.
