---
unit: integrali-multipli-2
titolo: Integrazione su regioni generali
sottotitolo: Fette che cambiano lunghezza, e l'ordine giusto per non restare bloccati
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Area di una regione fra due curve
Un prato è chiuso fra un sentiero dritto e un'ansa del fiume. La semina è più fitta verso est. Quanti semi servono? Le fette nord-sud hanno lunghezze tutte diverse, e gli estremi dell'integrale interno cambiano da una all'altra. E se si affettasse in direzione est-ovest?
:::

Su un rettangolo i due ordini si scambiano senza pensarci. Su una regione qualunque scambiarli significa **descrivere di nuovo** la regione, e il conto può passare da impossibile a immediato. La parte difficile di quasi tutti gli integrali doppi è qui, in un disegno: gli integrali veri e propri vengono dopo, e sono quelli di sempre.

## L'idea in parole {#idea}

::: idea Una freccia che attraversa la regione
Fissata $x$, si traccia una freccia verticale che attraversa la regione. Entra da una curva ed esce da un'altra: quelle due curve sono gli estremi dell'integrale interno. Poi si fa scorrere la freccia da sinistra a destra: la prima e l'ultima posizione utile sono gli estremi di quello esterno.
:::

Con una freccia orizzontale si fa lo stesso discorso a parti scambiate: entra da una curva a sinistra, esce da una a destra, e scorre dal basso in alto. Le curve sono le stesse, scritte in un'altra forma: dove prima si leggeva $y=x^2$ ora serve $x=\sqrt y$.

Da qui una regola che evita quasi tutti gli errori. Gli estremi **interni** possono dipendere dalla variabile esterna. Quelli **esterni** sono sempre numeri, perché alla fine deve restare un numero.

L'immagine della freccia ha due limiti.

- A metà strada la freccia può incontrare una curva diversa da quella di prima. Allora la regione va divisa in due pezzi, e gli integrali si sommano.
- Se la regione ha un buco o una rientranza, la freccia entra ed esce più volte. Anche qui si taglia in parti semplici.

## L'esperimento guidato {#esperimento}

::: previsione Inversione dell'ordine di integrazione
La regione sta fra $y=x^2$ e $y=x$, con $x$ da $0$ a $1$. Affettando in orizzontale, all'altezza $y$ la fetta va:
( ) da $x=y^2$ a $x=y$
(x) da $x=y$ a $x=\sqrt y$
( ) da $x=\sqrt y$ a $x=y$
>>> esito
Muovendosi verso destra si incontra prima la retta $x=y$, poi la parabola, che risolta in $x$ è $x=\sqrt y$. Per $y$ fra $0$ e $1$ vale proprio $y\le\sqrt y$.
:::

::: laboratorio doppi
{"vista":"fette","f":"x*y","x":[0,1],"sotto":"x^2","sopra":"x","altra":{"y":[0,1],"sinistra":"y","destra":"sqrt(y)"},"finestra":[-0.35,1.35],"cy":0.5,"da":0.5,"scelte":[{"nome":"fra parabola e retta","f":"x*y","x":[0,1],"sotto":"x^2","sopra":"x","altra":{"y":[0,1],"sinistra":"y","destra":"sqrt(y)"},"finestra":[-0.35,1.35],"cy":0.5,"da":0.5},{"nome":"un triangolo","f":"exp(x^2)","x":[0,1],"sotto":"0","sopra":"x","altra":{"y":[0,1],"sinistra":"y","destra":"1"},"finestra":[-0.35,1.35],"cy":0.5,"da":0.6},{"nome":"mezzo disco","f":"y","x":[-1,1],"sotto":"0","sopra":"sqrt(1-x^2)","altra":{"y":[0,1],"sinistra":"-sqrt(1-y^2)","destra":"sqrt(1-y^2)"},"finestra":[-1.35,1.35],"cy":0.5,"da":0.3}]}
---
Fai scorrere la fetta e leggi da dove a dove va. Poi cambia ordine: la curva in basso cambia forma, l'area totale no. Nel triangolo leggi la formula sotto il disegno nei due ordini: quale dei due integrali interni sapresti fare a mano?
:::

Il triangolo è l'esempio più istruttivo. Integrando prima in $x$ ci si trova davanti a $\int e^{x^2}dx$, che non ha una primitiva scrivibile. Integrando prima in $y$ quell'esponenziale è una costante, e la strada si apre.

## Il formalismo {#formalismo}

::: definizione Regione semplice
$D$ è **semplice in $y$** se è fatta dei punti con $a\le x\le b$ e $g(x)\le y\le h(x)$, con $g$ e $h$ continue. È **semplice in $x$** se si descrive con $c\le y\le d$ e $p(y)\le x\le q(y)$.
:::

::: lettura La stessa regione, due letture
{"w":412,"h":240,"items":[{"t":"line","p":[70.8,206,373.2,206],"c":"muted","w":1.4},{"t":"line","p":[96,220.1,96,8.9],"c":"muted","w":1.4},{"t":"poly","pts":[[96.0,206.0],[99.7,205.9],[103.4,205.8],[107.1,205.5],[110.8,205.1],[114.6,204.6],[118.3,204.0],[122.0,203.3],[125.7,202.5],[129.4,201.6],[133.1,200.5],[136.8,199.4],[140.5,198.1],[144.2,196.7],[147.9,195.2],[151.7,193.6],[155.4,191.9],[159.1,190.1],[162.8,188.2],[166.5,186.2],[170.2,184.0],[173.9,181.8],[177.6,179.4],[181.3,176.9],[185.0,174.4],[188.8,171.7],[192.5,168.9],[196.2,166.0],[199.9,162.9],[203.6,159.8],[207.3,156.6],[211.0,153.2],[214.7,149.8],[218.4,146.2],[222.1,142.5],[225.9,138.7],[229.6,134.8],[233.3,130.8],[237.0,126.7],[240.7,122.4],[244.4,118.1],[248.1,113.7],[251.8,109.1],[255.5,104.4],[259.2,99.7],[263.0,94.8],[266.7,89.8],[270.4,84.7],[274.1,79.4],[277.8,74.1],[281.5,68.7],[285.2,63.1],[288.9,57.5],[292.6,51.7],[296.3,45.8],[300.1,39.8],[303.8,33.7],[307.5,27.5],[311.2,21.2],[314.9,14.8],[318.6,8.2]],"c":"ax","w":3},{"t":"line","p":[96,206,322.8,15.9],"c":"ax","w":3},{"t":"arrow","p":[226.2,173.5,226.2,61.7],"c":"force","w":3,"parte":"v"},{"t":"line","p":[226.2,138.3,226.2,96.9],"c":"force","w":6,"parte":"v"},{"t":"arrow","p":[108.6,153.2,265.6,153.2],"c":"force2","w":3,"parte":"o"},{"t":"line","p":[159.0,153.2,211.0,153.2],"c":"force2","w":6,"parte":"o"},{"t":"circle","p":[226.2,138.3,5],"c":"force","parte":"v"},{"t":"circle","p":[226.2,96.9,5],"c":"force","parte":"v"},{"t":"circle","p":[159.0,153.2,5],"c":"force2","parte":"o"},{"t":"circle","p":[211.0,153.2,5],"c":"force2","parte":"o"},{"t":"circle","p":[306,30,5],"c":"accent"},{"t":"text","p":[333.0,79.4],"s":"y = x²","size":15,"c":"ax"},{"t":"text","p":[243.2,36.1],"s":"y = x","size":15,"c":"ax"},{"t":"text","p":[226.2,226],"s":"x","size":17,"c":"force","i":true,"parte":"v"},{"t":"text","p":[80,159.2],"s":"y","size":17,"c":"force2","i":true,"parte":"o"}]}
---
$$\iint_Df\,dA=\int_0^1\!\int_{\parte{v}{x^2}}^{\parte{v}{x}}f\,dy\,dx=\int_0^1\!\int_{\parte{o}{y}}^{\parte{o}{\sqrt y}}f\,dx\,dy$$

[v] da $x^2$ a $x$ : la freccia verticale: entra dalla parabola, esce dalla retta
[o] da $y$ a $\sqrt y$ : la freccia orizzontale: entra dalla retta, esce dalla parabola
:::

::: legge Teorema di Fubini, su una regione semplice
Se $f$ è continua su $D$, chiusa e semplice in $y$,

$$\iint_Df\,dA=\int_a^b\int_{g(x)}^{h(x)}f(x,y)\,dy\,dx,$$

e se $D$ è semplice anche in $x$ si può usare l'altra descrizione, con lo stesso risultato.
:::

Con $f=1$ l'integrale doppio dà l'**area** di $D$, e si ritrova la formula dell'area fra due curve, $\int_a^b(h-g)\,dx$. Se $D$ si divide in due parti che hanno in comune soltanto un bordo, gli integrali si sommano.

Per invertire l'ordine si procede così.

1. Dagli estremi scritti si ricavano le disuguaglianze: $g(x)\le y\le h(x)$, $a\le x\le b$.
2. Si **disegna** la regione che descrivono, con i punti in cui le curve si incontrano.
3. Si traccia una freccia nell'altra direzione e si leggono le curve da cui entra ed esce, risolte rispetto all'altra variabile.
4. Se le curve cambiano lungo la strada, si divide la regione.

**La simmetria prima di tutto.** Se $D$ è uguale alla propria immagine allo specchio rispetto all'asse $y$ e $f(-x,y)=-f(x,y)$, l'integrale è zero senza alcun conto: ogni colonna ha la sua opposta. Se invece $f(-x,y)=f(x,y)$ basta mezza regione, e si raddoppia. Sul disco, $\iint(3+x+y^3)\,dA$ si riduce così a tre volte l'area.

| Conviene affettare | Quando |
|---|---|
| nella direzione in cui la regione si scrive in un pezzo solo | l'altra direzione ne chiede due o tre |
| lungo la variabile che nell'integrando manca o è semplice | l'altra dà primitive introvabili |

::: approfondimento Guido Fubini e il suo teorema
Per le funzioni continue lo scambio dell'ordine era noto dal Settecento. Guido Fubini, veneziano, professore a Torino, nel 1907 lo dimostrò per una classe enormemente più vasta di funzioni, usando l'integrale che Lebesgue aveva appena inventato. L'ipotesi essenziale riguarda la grandezza: il volume di $|f|$ deve essere finito. Due anni dopo Leonida Tonelli aggiunse che per le funzioni positive si può sempre scambiare, e che se un ordine dà un numero finito lo dà anche l'altro. Insieme i due risultati sono il lasciapassare che i matematici usano ogni giorno, spesso senza nominarlo. Nel 1938 le leggi razziali tolsero a Fubini la cattedra. Emigrò negli Stati Uniti, all'Institute for Advanced Study di Princeton, e morì a New York nel 1943.
:::

## Le dimostrazioni {#dimostrazione}

**Dal rettangolo alla regione.** Si chiude $D$ in un rettangolo $R$ e si prolunga $f$ con il valore zero fuori da $D$. Chiamiamo $\tilde f$ la nuova funzione. Aggiungere volume zero non cambia nulla, quindi basta mostrare che $\tilde f$ si integra come sul rettangolo. L'ostacolo è che sul bordo di $D$ può saltare.

**Le celle di bordo pesano poco.** Con celle di lato $\delta$, un grafico continuo $y=h(x)$ attraversa un numero di celle la cui area totale tende a zero con $\delta$: per la continuità uniforme, sopra ogni striscia di larghezza $\delta$ la curva varia al più di $\varepsilon$, e tocca celle per un'area al più $\delta(\varepsilon+2\delta)$. Le strisce sono $\tfrac{b-a}\delta$, e l'area complessiva è al più $(b-a)(\varepsilon+2\delta)$.

Se $|f|\le M$, quelle celle spostano la somma al più di $2M$ volte la loro area: un contributo che svanisce. Per le altre celle vale il ragionamento fatto sul rettangolo, e

$$\iint_R\tilde f\,dA=\int_a^b\int_c^d\tilde f\,dy\,dx=\int_a^b\int_{g(x)}^{h(x)}f\,dy\,dx,$$

perché fuori da $[g(x),h(x)]$ l'integrando è zero. $\square$

## Esempi svolti {#esempi}

::: esempio Integrale fra parabola e retta
Calcolare $\iint_Dxy\,dA$ con $D$ fra $y=x^2$ e $y=x$.

**Prima in $y$.** $\int_{x^2}^xxy\,dy=\tfrac x2(x^2-x^4)=\tfrac{x^3-x^5}2$.

**Poi in $x$.** $\tfrac12\left(\tfrac14-\tfrac16\right)=\tfrac1{24}$.

**L'altro ordine.** $\int_y^{\sqrt y}xy\,dx=\tfrac y2(y-y^2)$, e $\int_0^1\tfrac{y^2-y^3}2\,dy=\tfrac12\left(\tfrac13-\tfrac14\right)=\tfrac1{24}$.
:::

::: esempio Integrale risolubile con lo scambio dell'ordine
Calcolare $\int_0^1\int_y^1e^{x^2}\,dx\,dy$.

**Le disuguaglianze.** $y\le x\le1$, $0\le y\le1$: il triangolo sotto la retta $y=x$, chiuso da $x=1$.

**La freccia verticale.** Entra da $y=0$, esce da $y=x$: $\int_0^1\int_0^xe^{x^2}\,dy\,dx=\int_0^1x\,e^{x^2}\,dx$.

**Il conto.** $\big[\tfrac12e^{x^2}\big]_0^1=\tfrac{e-1}2=0{,}859$. Il fattore $x$, la lunghezza della fetta, è esattamente ciò che mancava alla sostituzione.
:::

::: esempio Scelta dell'ordine su un triangolo
$D$ è il triangolo di vertici $(0,0)$, $(2,0)$, $(1,1)$. Calcolare $\iint_Dx\,dA$.

**In verticale.** Il bordo superiore è $y=x$ fino a $1$, poi $y=2-x$: due integrali, $\int_0^1x^2\,dx+\int_1^2x(2-x)\,dx=\tfrac13+\tfrac23=1$.

**In orizzontale.** Da $x=y$ a $x=2-y$, uno solo: $\int_0^1\tfrac{(2-y)^2-y^2}2\,dy=\int_0^1(2-2y)\,dy=1$.

**Il controllo.** L'area è $1$, quindi la media di $x$ è $1$: la simmetria lo diceva già.
:::

::: esempio Volume di un tetraedro
Trovare il volume sotto il piano $\tfrac x2+\tfrac y3+\tfrac z4=1$ dove $x$, $y$ e $z$ sono tutte positive.

**Il tetto e la base.** $z=4-2x-\tfrac43y$. Il tetto tocca terra sulla retta $\tfrac x2+\tfrac y3=1$, che chiude la base: $0\le y\le3-\tfrac32x$, $0\le x\le2$.

**La fetta.** È un triangolo di base $3-\tfrac32x$ e altezza $4-2x$: area $\tfrac12\left(3-\tfrac32x\right)(4-2x)=\tfrac32(2-x)^2$.

**Il volume.** $\int_0^2\tfrac32(2-x)^2\,dx=4$, cioè $\tfrac{2\cdot3\cdot4}6$: un terzo della base per l'altezza.
:::

Il programma integra su una regione semplice nei due ordini, con estremi che cambiano da fetta a fetta.

```python Due ordini a confronto
from math import exp, sqrt

def doppio(f, a, b, da, fino, n=400):
    h, totale = (b - a) / n, 0.0
    for i in range(n):
        u = a + (i + 0.5) * h
        k = (fino(u) - da(u)) / n
        totale += h * k * sum(f(u, da(u) + (j + 0.5) * k) for j in range(n))
    return totale

casi = [
    ("x*y", lambda x, y: x * y, lambda x: x * x, lambda x: x, lambda y: y, sqrt),
    ("exp(x²)", lambda x, y: exp(x * x), lambda x: 0, lambda x: x, lambda y: y, lambda y: 1),
]
for nome, f, g, h, p, q in casi:
    dydx = doppio(f, 0, 1, g, h)
    dxdy = doppio(lambda y, x: f(x, y), 0, 1, p, q)
    print(f"{nome:8} dy dx: {dydx:.5f}   dx dy: {dxdy:.5f}")
>>> uscita
x*y      dy dx: 0.04167   dx dy: 0.04167
exp(x²)  dy dx: 0.85914   dx dy: 0.85914
```

I due ordini danno lo stesso numero, come promette il teorema. Il calcolatore somma senza bisogno di primitive, e per lui un ordine vale l'altro. A mano la scelta decide se si arriva in fondo.

## Gli errori tipici {#errori}

::: errore Variabile negli estremi esterni
$\int_0^x\int_0^1f\,dy\,dx$ è privo di senso: il risultato conterrebbe $x$, che è già stata sommata. Gli estremi esterni sono numeri.
:::

::: errore Scambio meccanico degli estremi
Da $\int_0^1\int_{x^2}^x$ passare a $\int_{x^2}^x\int_0^1$ è un errore di forma e di sostanza. Si torna al disegno e si descrive la regione da capo.
:::

::: errore Ordine errato delle curve di bordo
Fra $0$ e $1$ è $x^2\le x$: la retta sta sopra. Scambiandole l'integrale cambia segno. Un'area negativa è il segnale più comodo.
:::

## Esercizi {#esercizi}

::: esercizio Integrale su un triangolo [base]
Calcola $\iint_Dx\,dA$ sul triangolo di vertici $(0,0)$, $(2,0)$, $(2,4)$.
>>> soluzione
**La regione.** $0\le x\le2$, $0\le y\le2x$.
---
**Il conto.** $\int_0^2x\cdot2x\,dx=\tfrac{16}3$.
---
**Il controllo.** L'area è $4$ e la media di $x$ è $\tfrac43$: due terzi della base, spostata verso il lato alto.
:::

::: esercizio Riscrittura degli estremi [base]
Scrivi nell'altro ordine $\int_0^4\int_{\sqrt y}^2f(x,y)\,dx\,dy$.
>>> soluzione
**Le disuguaglianze.** $\sqrt y\le x\le2$ con $0\le y\le4$, cioè $y\le x^2$.
---
**L'altra descrizione.** $0\le x\le2$, $0\le y\le x^2$: $\int_0^2\int_0^{x^2}f\,dy\,dx$.
:::

::: esercizio Integrale con denominatore $1+x^3$ [medio]
Usa l'esercizio precedente per calcolare $\int_0^4\int_{\sqrt y}^2\dfrac{dx\,dy}{1+x^3}$.
>>> soluzione
**L'ordine nuovo.** $\int_0^2\int_0^{x^2}\tfrac{dy\,dx}{1+x^3}=\int_0^2\tfrac{x^2}{1+x^3}\,dx$.
---
**La sostituzione.** $u=1+x^3$: $\tfrac13\ln u\Big|_1^9=\tfrac{\ln9}3=0{,}732$.
:::

::: esercizio Distanza media fra due numeri casuali [medio]
Si scelgono a caso due numeri fra $0$ e $1$. Quanto distano in media? Calcola $\iint_{[0,1]^2}|x-y|\,dA$.
>>> soluzione
**La simmetria.** I triangoli sopra e sotto la diagonale contribuiscono in parti uguali: $2\int_0^1\int_0^x(x-y)\,dy\,dx$.
---
**Il conto.** $\int_0^x(x-y)\,dy=\tfrac{x^2}2$, quindi $2\cdot\tfrac16=\tfrac13$.
---
**L'osservazione.** Il valore assoluto si toglie dividendo la regione dove l'espressione cambia segno.
:::

::: esercizio Integrale di Frullani [avanzato]
Calcola $\displaystyle\int_0^\infty\frac{e^{-x}-e^{-3x}}x\,dx$. Suggerimento: l'integrando è $\int_1^3e^{-xy}\,dy$.
>>> soluzione
**Il doppio.** $\int_0^\infty\int_1^3e^{-xy}\,dy\,dx$, con un integrando positivo: per Tonelli l'ordine si può scambiare.
---
**Prima in $x$.** $\int_0^\infty e^{-xy}\,dx=\tfrac1y$.
---
**Il risultato.** $\int_1^3\tfrac{dy}y=\ln3=1{,}099$. Aggiungere una dimensione ha reso facile un integrale che nessuna primitiva elementare risolve.
:::

## Hai capito? {#domande}

::: domanda Estremo interno dopo lo scambio
$\int_0^2\int_0^{4-2x}f\,dy\,dx$ si riscrive $\int_0^4\int_0^{?}f\,dx\,dy$. Al posto del punto interrogativo va:
( ) $4-2y$ | È l'espressione di prima con la lettera cambiata, e descrive un'altra retta.
(x) $2-\tfrac y2$ | Si risolve $y=4-2x$ rispetto a $x$.
( ) $2$ | Così si coprirebbe tutto il rettangolo, il doppio del triangolo.
:::

::: domanda Variabili ammesse negli estremi
In $\iint_Df\,dA$ scritto come $\int\!\int f\,dx\,dy$, gli estremi dell'integrale interno possono contenere:
( ) $x$ | È la variabile che si sta sommando: ai suoi estremi non può comparire.
(x) $y$ | La fetta orizzontale cambia lunghezza salendo.
( ) Soltanto numeri. | Accade quando la regione è un rettangolo.
:::

::: domanda Area come integrale doppio
$\iint_D1\,dA$ con $D$ il disco di raggio $3$ vale:
( ) $1$ | Sarebbe la media della funzione.
( ) $6\pi$ | È la lunghezza del bordo.
(x) $9\pi$ | Un volume alto $1$ ha lo stesso numero dell'area di base.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Prima il disegno: le curve da cui entra ed esce la freccia sono gli estremi interni.
- Gli estremi esterni sono numeri, quelli interni possono dipendere dalla variabile esterna.
- Invertire l'ordine vuol dire descrivere di nuovo la stessa regione.
- La scelta dell'ordine può trasformare un integrale impossibile in uno facile.
:::

**Prima di questa lezione**: [Integrale doppio e teorema di Fubini](unit:integrali-multipli-1).

**Dopo questa lezione**: [Cambio di variabili](unit:integrali-multipli-3).

**Per approfondire**: M. Bramanti, C. D. Pagani e S. Salsa, *Analisi matematica 2*, il capitolo sugli integrali multipli; W. Rudin, *Real and Complex Analysis*, il capitolo 8.
