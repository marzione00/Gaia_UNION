---
unit: integrali-propri-e-impropri-1
titolo: Integrale definito
sottotitolo: Un'area con il bordo curvo come limite di somme di rettangoli
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Volume da misure di portata
Durante una piena una stazione misura ogni ora la portata di un fiume, in metri cubi al secondo: $40$, $65$, $120$, $210$, $260$, $230$, $170$, $110$, $70$. Quanta acqua è passata in otto ore? La portata cambia di continuo, e la moltiplicazione «portata per tempo» vale soltanto quando la portata resta ferma.
:::

Se la portata fosse costante, il volume sarebbe l'area di un rettangolo: base il tempo, altezza la portata. Qui il bordo superiore è una curva. La strada è dividere le otto ore in tratti così brevi da poter trattare la portata come ferma, sommare tanti rettangoli sottili e chiedersi che cosa succede quando i tratti si accorciano. Il numero a cui le somme si avvicinano è l'**integrale**.

## L'idea in parole {#idea}

::: idea Costante a tratti, poi tratti sempre più corti
Su un tratto brevissimo quasi ogni grandezza è quasi costante, e per le grandezze costanti basta una moltiplicazione. L'integrale è la somma di tutte queste moltiplicazioni, portata al limite.
:::

È il modo in cui un grafico su uno schermo riempie un'area con pixel quadrati. Con pochi pixel il bordo curvo è una scala grossolana; raddoppiandoli i gradini si dimezzano. L'area dei pixel accesi è una somma, e quando i pixel diventano piccoli la differenza dall'area vera scompare.

La stessa idea risponde a domande che di geometrico hanno poco: lo spazio percorso a velocità variabile, l'energia consumata da una casa durante un giorno, la probabilità di un intervallo, il lavoro di una forza che cambia. In ogni caso si moltiplicano due grandezze delle quali una varia mentre l'altra scorre.

L'analogia dei pixel ha due limiti.

- Un pixel ha una dimensione minima. Le strisce possono assottigliarsi senza fine, e l'integrale è un limite esatto.
- I pixel accesi contano sempre come positivi. Le strisce sotto l'asse entrano con il segno meno: un'altezza negativa toglie.

## L'esperimento guidato {#esperimento}

::: previsione Errore in funzione del numero di strisce
L'area sotto $x^2$ fra $0$ e $1$ è $\tfrac13$. Con quattro strisce, alte quanto la curva nel loro punto medio, la somma sbaglia di $0{,}0052$. Con otto strisce sbaglia circa di:
( ) $0{,}0052$, lo stesso
( ) $0{,}0026$, la metà
(x) $0{,}0013$, un quarto
( ) $0{,}0007$, un ottavo
>>> esito
Con l'altezza presa a un'estremità l'errore si dimezza ogni volta. Con quella al centro si divide per quattro: dentro ogni striscia la parte di curva che sporge da un lato compensa quasi del tutto quella che manca dall'altro, e resta soltanto l'effetto della curvatura.
:::

::: laboratorio funzioni
{"vista":"area","f":"x^2","x":[0,1],"n":4,"regola":"centro","scelte":[{"nome":"x²","f":"x^2","x":[0,1],"n":4,"regola":"centro"},{"nome":"sin x","f":"sin(x)","x":[0,6.283185307],"n":8,"regola":"sinistra"},{"nome":"1/x","f":"1/x","x":[1,4],"n":4,"regola":"sinistra"}]}
---
Per $x^2$ prova le quattro regole con lo stesso numero di strisce e leggi l'ultima riga: quale raddoppio rende di più? Poi scegli $\sin x$ su un giro intero: che cosa succede alla somma, e perché?
:::

Le strisce a sinistra stanno tutte sotto la parabola, quelle a destra tutte sopra: l'area è imprigionata fra le due. Per il seno la somma è zero con qualunque numero pari di strisce, perché ogni striscia sopra l'asse ha una gemella sotto. L'integrale misura un bilancio, e quel bilancio è in pari.

## Il formalismo {#formalismo}

::: definizione Integrale definito
Si divida $[a,b]$ in $n$ parti uguali di ampiezza $\Delta x=\tfrac{b-a}n$ e si scelga un punto $x_k$ in ciascuna. Se le **somme di Riemann** $\sum f(x_k)\,\Delta x$ tendono a uno stesso numero per $n\to\infty$, comunque si scelgano i punti, quel numero è l'integrale di $f$ fra $a$ e $b$.
:::

::: lettura Una striscia fra tante
{"w":412,"h":252,"items":[{"t":"poly","pts":[[63.0,214],[63.0,113.1],[97.8,113.1],[97.8,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[63.0,214],[63.0,113.1],[97.8,113.1],[97.8,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[97.8,214],[97.8,87.1],[132.6,87.1],[132.6,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[97.8,214],[97.8,87.1],[132.6,87.1],[132.6,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[132.6,214],[132.6,71.9],[167.4,71.9],[167.4,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[132.6,214],[132.6,71.9],[167.4,71.9],[167.4,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[167.4,214],[167.4,71.0],[202.2,71.0],[202.2,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[167.4,214],[167.4,71.0],[202.2,71.0],[202.2,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[202.2,214],[202.2,83.5],[237.0,83.5],[237.0,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[202.2,214],[202.2,83.5],[237.0,83.5],[237.0,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[237.0,214],[237.0,104.2],[271.8,104.2],[271.8,214]],"close":true,"fill":true,"c":"force","parte":"f"},{"t":"poly","pts":[[237.0,214],[237.0,104.2],[271.8,104.2],[271.8,214]],"c":"force","w":2.6,"parte":"f"},{"t":"poly","pts":[[271.8,214],[271.8,125.4],[306.6,125.4],[306.6,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[271.8,214],[271.8,125.4],[306.6,125.4],[306.6,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[306.6,214],[306.6,139.2],[341.4,139.2],[341.4,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[306.6,214],[306.6,139.2],[341.4,139.2],[341.4,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[341.4,214],[341.4,139.9],[376.2,139.9],[376.2,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[341.4,214],[341.4,139.9],[376.2,139.9],[376.2,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"line","p":[28.2,214,402.3,214],"c":"muted","w":1.4},{"t":"line","p":[34,222.0,34,42.0],"c":"muted","w":1.4},{"t":"poly","pts":[[45.6,142.8],[51.4,137.9],[57.2,132.9],[63.0,127.9],[68.8,122.9],[74.6,118.0],[80.4,113.1],[86.2,108.3],[92.0,103.6],[97.8,99.1],[103.6,94.8],[109.4,90.8],[115.2,87.1],[121.0,83.7],[126.8,80.6],[132.6,77.8],[138.4,75.4],[144.2,73.5],[150.0,71.9],[155.8,70.7],[161.6,69.9],[167.4,69.6],[173.2,69.6],[179.0,70.1],[184.8,71.0],[190.6,72.2],[196.4,73.8],[202.2,75.8],[208.0,78.1],[213.8,80.6],[219.6,83.5],[225.4,86.6],[231.2,89.8],[237.0,93.3],[242.8,96.8],[248.6,100.5],[254.4,104.2],[260.2,108.0],[266.0,111.7],[271.8,115.3],[277.6,118.8],[283.4,122.2],[289.2,125.4],[295.0,128.4],[300.8,131.2],[306.6,133.7],[312.4,135.8],[318.2,137.7],[324.0,139.2],[329.8,140.3],[335.6,141.0],[341.4,141.4],[347.2,141.3],[353.0,140.8],[358.8,139.9],[364.6,138.6],[370.4,136.9],[376.2,134.7],[382.0,132.2],[387.8,129.4],[393.6,126.2]],"c":"ax","w":3},{"t":"circle","p":[254.4,104.2,5],"c":"force","parte":"f"},{"t":"text","p":[274.4,90.2],"s":"f(xₖ)","size":17,"c":"force","a":"start","i":true,"parte":"f"},{"t":"line","p":[237.0,224.0,271.8,224.0],"c":"force3","w":3.4,"parte":"d"},{"t":"text","p":[254.4,244.0],"s":"Δx","size":16,"c":"force3","parte":"d"},{"t":"text","p":[63.0,234],"s":"a","size":16,"c":"muted","i":true},{"t":"text","p":[376.2,234],"s":"b","size":16,"c":"muted","i":true}]}
---
$$\int_a^bf(x)\,dx=\lim_{n\to\infty}\parte{s}{\sum_{k=1}^n}\parte{f}{f(x_k)}\,\parte{d}{\Delta x}$$

[f] $f(x_k)$ : l'altezza della striscia, letta in un suo punto
[d] $\Delta x$ : la base, uguale per tutte: diventerà $dx$
[s] $\sum$ : si sommano tutte: la lettera S allungata $\int$ è un ricordo di questa somma
:::

::: legge Classi di funzioni integrabili
Ogni funzione continua su $[a,b]$ è integrabile. Lo è anche ogni funzione monotona, e ogni funzione limitata con un numero finito di salti.
:::

Dalla definizione come somma discendono le regole, senza altri conti.

| Regola | Formula |
|---|---|
| linearità | $\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$ |
| tratti consecutivi | $\int_a^bf+\int_b^cf=\int_a^cf$ |
| confronto | se $f\le g$, allora $\int_a^bf\le\int_a^bg$ |
| verso | $\int_b^af=-\int_a^bf$ |

Il **valore medio** di $f$ su $[a,b]$ è $\tfrac1{b-a}\int_a^bf(x)\,dx$: l'altezza del rettangolo con la stessa base e la stessa area. Le unità di misura seguono la moltiplicazione: metri al secondo per secondi fanno metri, watt per ore fanno wattora.

Quanto si sbaglia fermandosi a $n$ strisce? Se $|f'|\le M_1$, con l'altezza a sinistra o a destra l'errore è al massimo $\tfrac{M_1(b-a)^2}{2n}$. Se $|f''|\le M_2$, con i trapezi è al massimo $\tfrac{M_2(b-a)^3}{12n^2}$, e con l'altezza al centro la metà. È la stessa differenza di ordine incontrata con le derivate numeriche.

::: approfondimento Metodo di Archimede
Archimede sapeva che il segmento di parabola è quattro terzi del triangolo inscritto, e lo dimostrò con una costruzione rigorosa che non svela da dove venga l'idea. L'idea stava in un'altra opera, il *Metodo*, dove confessa di tagliare le figure in fette sottilissime e di pesarle idealmente su una bilancia. Quel testo si credeva perduto. Nel 1906 il filologo danese Johan Ludvig Heiberg lo riconobbe a Costantinopoli, sotto le righe di un libro di preghiere: nel tredicesimo secolo un copista aveva raschiato la pergamena per riusarla. Il codice scomparve di nuovo, riapparve a un'asta nel 1998 e fu studiato con luce ultravioletta e raggi X. Diciannove secoli prima di Newton qualcuno sommava già strisce.
:::

## Le dimostrazioni {#dimostrazione}

**Una funzione crescente è integrabile.** Sia $f$ crescente su $[a,b]$. In ogni striscia l'altezza minima è a sinistra, la massima a destra, e qualunque somma di Riemann sta fra la somma inferiore $s_n$ e la superiore $S_n$. Le due differiscono così:

$$S_n-s_n=\sum_{k=1}^n\big(f(x_k)-f(x_{k-1})\big)\Delta x=\big(f(b)-f(a)\big)\frac{b-a}n,$$

perché nella somma tutti i valori intermedi si cancellano. Ogni somma inferiore è minore o uguale di ogni somma superiore: le prime hanno un estremo superiore, le seconde un estremo inferiore, e poiché la differenza tende a zero i due coincidono. Tutte le somme di Riemann sono strette verso quel valore. $\square$

**L'area sotto la parabola.** Con le altezze a destra $S_n=\sum_{k=1}^n\left(\tfrac kn\right)^2\tfrac1n=\tfrac1{n^3}\cdot\tfrac{n(n+1)(2n+1)}6=\tfrac13+\tfrac1{2n}+\tfrac1{6n^2}$, che tende a $\tfrac13$. $\square$

## Esempi svolti {#esempi}

::: esempio Stima con la regola dei trapezi
Stimare l'acqua passata in otto ore con le misure del problema iniziale.

**Le strisce.** Otto strisce larghe un'ora, cioè $3600$ secondi. Con l'altezza a sinistra la somma delle portate è $1205$, a destra $1235$.

**I volumi.** $1205\cdot3600=4{,}34$ milioni di metri cubi; $1235\cdot3600=4{,}45$. I trapezi danno la media, $4{,}39$ milioni.

**La portata media.** $\tfrac{1220}8=152{,}5$ metri cubi al secondo. L'errore vero resta ignoto: fra due misure il fiume può avere fatto qualunque cosa, e per saperlo servono misure più fitte.
:::

::: esempio Numero di strisce per una precisione assegnata
Quante strisce a trapezio garantiscono $\int_0^1e^{-x^2}\,dx$ con errore sotto $10^{-4}$?

**Il tetto.** $f''(x)=(4x^2-2)e^{-x^2}$, che su $[0,1]$ in valore assoluto è al massimo $2$.

**La condizione.** $\tfrac2{12n^2}<10^{-4}$ dà $n>40{,}8$: ne bastano $41$.

**Il controllo.** Con $41$ strisce l'errore vero è $3{,}6\cdot10^{-5}$. Con l'altezza a sinistra la stessa garanzia ne chiederebbe più di quattromila.
:::

Il programma confronta le regole su un'area conosciuta, $\int_0^\pi\sin x\,dx=2$. L'ultima colonna combina due stime a trapezi: è la **regola di Simpson**.

```python Tre modi di sommare
from math import pi, sin

def trapezi(f, a, b, n):
    h = (b - a) / n
    return h * (f(a) / 2 + sum(f(a + k * h) for k in range(1, n)) + f(b) / 2)

def centro(f, a, b, n):
    h = (b - a) / n
    return h * sum(f(a + (k + 0.5) * h) for k in range(n))

print(" n  trapezi     centro      Simpson")
for n in (4, 8, 16, 32):
    t, c = trapezi(sin, 0, pi, n), centro(sin, 0, pi, n)
    s = (4 * t - trapezi(sin, 0, pi, n // 2)) / 3
    print(f"{n:2}  {t - 2:+.1e}    {c - 2:+.1e}    {s - 2:+.1e}")
>>> uscita
 n  trapezi     centro      Simpson
 4  -1.0e-01    +5.2e-02    +4.6e-03
 8  -2.6e-02    +1.3e-02    +2.7e-04
16  -6.4e-03    +3.2e-03    +1.7e-05
32  -1.6e-03    +8.0e-04    +1.0e-06
```

A ogni raddoppio trapezi e centro dividono l'errore per quattro, con segni opposti; Simpson lo divide per sedici, con le stesse valutazioni della funzione.

## Gli errori tipici {#errori}

::: errore Integrale di una funzione di segno variabile
$\int_0^{2\pi}\sin x\,dx=0$, e la figura fra la curva e l'asse ha area $4$. Per avere l'area geometrica si integra $|f|$, dividendo dove la funzione si annulla.
:::

::: errore Significato del simbolo $dx$
$dx$ ricorda la base delle strisce e dice quale variabile scorre. In $\int_0^1xt^2\,dt$ scorre $t$, e $x$ è un numero fermo: il risultato è $\tfrac x3$.
:::

::: errore Campionamento insufficiente di una funzione oscillante
Con quattro strisce $\sin^2(4\pi x)$ su $[0,1]$ risulta zero, perché tutte le misure cadono dove la funzione si annulla. Il valore vero è $\tfrac12$. Le strisce devono essere più sottili dei dettagli.
:::

## Esercizi {#esercizi}

::: esercizio Stima numerica di $\ln2$ [base]
Stima $\int_1^2\tfrac1x\,dx$ con quattro strisce e l'altezza al centro. Il valore vero è $\ln2=0{,}69315$.
>>> soluzione
**I centri.** $1{,}125$, $1{,}375$, $1{,}625$, $1{,}875$, con altezze $0{,}8889$, $0{,}7273$, $0{,}6154$, $0{,}5333$.
---
**La somma.** $0{,}25\cdot2{,}7649=0{,}6912$: manca $0{,}0019$.
:::

::: esercizio Distanza da misure di velocità [base]
Un ciclista parte da fermo; ogni $10$ secondi la sua velocità in m/s è $0$, $6$, $11$, $15$, $18$, $20$. Fra quali valori sta lo spazio percorso in $50$ secondi? Qual è la stima migliore?
>>> soluzione
**I due estremi.** La velocità cresce: a sinistra $10\cdot50=500$ m, a destra $10\cdot70=700$ m.
---
**La stima.** I trapezi danno $600$ m, cioè una velocità media di $12$ m/s.
:::

::: esercizio Volume della sfera [medio]
Taglia una sfera di raggio $R$ in dischi sottili e trova il volume, sapendo che $\int_0^Rx^2\,dx=\tfrac{R^3}3$.
>>> soluzione
**Un disco.** A distanza $x$ dal centro il raggio è $\sqrt{R^2-x^2}$, e il volume è $\pi(R^2-x^2)\,\Delta x$.
---
**La somma.** $2\int_0^R\pi(R^2-x^2)\,dx=2\pi\left(R^3-\tfrac{R^3}3\right)=\tfrac43\pi R^3$. È lo stesso ragionamento a fette di Archimede.
:::

::: esercizio Limite di somme come integrale [medio]
Riconosci un integrale in $\displaystyle\lim_{n\to\infty}\frac1n\left(\frac1{1+\frac1n}+\frac1{1+\frac2n}+\dots+\frac1{1+\frac nn}\right)$ e scrivi il limite.
>>> soluzione
**La lettura.** $\tfrac1n$ è la base, $x_k=\tfrac kn$ i punti a destra, $f(x)=\tfrac1{1+x}$ l'altezza su $[0,1]$.
---
**Il limite.** $\int_0^1\tfrac{dx}{1+x}=\ln2$. Semplificando, la somma è $\tfrac1{n+1}+\tfrac1{n+2}+\dots+\tfrac1{2n}$, che con $n=3$ vale già $0{,}617$.
:::

::: esercizio Funzione di Dirichlet [avanzato]
$D(x)$ vale $1$ se $x$ è razionale e $0$ se è irrazionale. Mostra che su $[0,1]$ è priva di integrale nel senso di Riemann.
>>> soluzione
**Punti razionali.** Ogni striscia, per quanto sottile, contiene un razionale. Scegliendo quelli, ogni somma vale $\sum1\cdot\Delta x=1$.
---
**Punti irrazionali.** Ogni striscia contiene anche un irrazionale. Scegliendo quelli, ogni somma vale $0$.
---
**La conclusione.** Il limite dipende dalla scelta dei punti, e la definizione lo vieta. L'integrale di Lebesgue, del 1902, raggruppa i punti secondo il valore della funzione e assegna a $D$ l'integrale $0$.
:::

## Hai capito? {#domande}

::: domanda Unità di misura di un integrale
La potenza assorbita da una casa, in kilowatt, è riportata in funzione del tempo in ore. L'area sotto la curva in un giorno è:
( ) La potenza media, in kilowatt. | Per quella si divide l'area per $24$ ore.
(x) L'energia consumata, in kilowattora. | L'altezza si moltiplica per la base, e con essa le unità.
( ) Un numero senza unità. | Le somme di Riemann sono prodotti di grandezze con le loro unità.
:::

::: domanda Stima per difetto di una funzione decrescente
$f$ è positiva e decrescente su $[a,b]$. Quale regola dà sicuramente una somma più piccola dell'integrale?
( ) L'altezza a sinistra. | A sinistra c'è il valore più grande di ogni striscia: la somma è per eccesso.
(x) L'altezza a destra. | Se la funzione scende, a destra c'è il valore più piccolo di ogni striscia.
( ) I trapezi. | Dipende dalla concavità: per una curva concava verso l'alto stimano per eccesso.
:::

::: domanda Conclusioni da un integrale nullo
$\int_{-1}^1f(x)\,dx=0$. Che cosa si può concludere con certezza?
( ) $f$ è zero ovunque. | $f(x)=x$ ha integrale zero e si annulla in un solo punto.
( ) $f$ è dispari. | Anche $f(x)=3x^2-1$ ha integrale zero, ed è pari.
(x) Il valore medio di $f$ sull'intervallo è zero. | È l'integrale diviso per la lunghezza: ciò che sta sopra l'asse pareggia ciò che sta sotto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'integrale è il limite delle somme altezza per base, con basi sempre più sottili.
- Misura un bilancio con segno, e porta l'unità del prodotto.
- Le funzioni continue e quelle monotone sono integrabili.
- La regola conta: altezza a sinistra ordine $1$, centro e trapezi ordine $2$, Simpson ordine $4$.
:::

**Prima di questa lezione**: [Derivata in un punto](unit:derivate-e-studio-di-funzione-1).

**Dopo questa lezione**: [Teorema fondamentale del calcolo](unit:integrali-propri-e-impropri-2).

**Per approfondire**: R. Courant e H. Robbins, *Che cos'è la matematica?*, il capitolo 8; R. Netz e W. Noel, *Il codice perduto di Archimede*.
