---
unit: curve-superfici-e-campi-2
titolo: Superfici e flusso di un campo
sottotitolo: L'area di un foglio curvo, e quanto di un flusso lo attraversa
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Area e flusso di una calotta
Un ombrello ha la forma di una calotta. Il sarto vuole sapere quanta stoffa serve. Chi lo porta vuole sapere quanta pioggia raccoglie. La stoffa è più grande dell'ombra che l'ombrello fa a terra. La pioggia raccolta segue la stoffa o l'ombra?
:::

Sono due domande diverse sulla stessa superficie. La prima riguarda soltanto la forma: è un'area. La seconda riguarda la forma e qualcosa che la attraversa, con una direzione propria: è un **flusso**. Tutte e due si risolvono dividendo la superficie in pezzetti così piccoli da sembrare piani, e di ogni pezzetto serve sapere due cose: quanto è grande e da che parte guarda.

## L'idea in parole {#idea}

::: idea Un foglio che si piega senza strapparsi
Un rettangolo di gomma quadrettato viene piegato nello spazio fino a combaciare con la superficie. Ogni quadratino diventa un piccolo parallelogramma. Un unico vettore dice tutto di lui: è **perpendicolare** al pezzetto, e la sua **lunghezza** è l'area.
:::

Quel vettore è il prodotto vettoriale dei due lati. È lo stesso meccanismo del determinante nel piano, che misurava quanto una cella si allarga; nello spazio la cella può anche inclinarsi, e serve ricordare la direzione.

Per il flusso si pensi a una finestra nel vento. Se la finestra guarda il vento, passa molta aria. Se è di taglio l'aria le scorre accanto. In mezzo conta la parte di vento perpendicolare al vetro: il prodotto scalare fra la freccia del vento e quella della finestra.

L'immagine del foglio ha due limiti.

- La gomma si allarga in modo diverso da punto a punto. Per la sfera i quadratini vicini ai poli si riducono quasi a nulla, e ai poli il foglio si schiaccia in un punto.
- La freccia perpendicolare ha due versi possibili. Per una superficie chiusa si sceglie l'esterno. Esistono superfici, come il nastro di Möbius, dove una scelta continua è impossibile.

## L'esperimento guidato {#esperimento}

::: previsione Aree di fette parallele di una sfera
Un'arancia perfettamente sferica viene tagliata in dieci fette dello stesso spessore. Quale fetta ha più buccia?
( ) quelle centrali, perché sono più larghe
( ) le due calotte alle estremità, perché sono più inclinate
(x) ne hanno tutte la stessa quantità
>>> esito
Verso i poli il cerchio si stringe, e nella stessa misura la buccia si inclina e diventa più larga: i due effetti si compensano esattamente. L'area di una fetta è $2\pi Rh$, con $h$ lo spessore. Lo dimostrò Archimede.
:::

::: laboratorio campi
{"vista":"superficie","scelte":[{"nome":"sfera","mappa":["sin(u)*cos(v)","sin(u)*sin(v)","cos(u)"],"nomi":["θ","φ"],"u":[0,3.141592654],"v":[0,6.283185307],"scatola":[-1.2,1.2],"maglie":[16,32],"cella":[5,24],"giro":30,"zoom":1.6,"tex":"\\mathbf r=(\\sin\\theta\\cos\\varphi;\\;\\sin\\theta\\sin\\varphi;\\;\\cos\\theta)"},{"nome":"ciambella","mappa":["(1+0.4*cos(v))*cos(u)","(1+0.4*cos(v))*sin(u)","0.4*sin(v)"],"nomi":["θ","φ"],"u":[0,6.283185307],"v":[0,6.283185307],"scatola":[-1.4,1.4],"quote":[-0.4,0.4],"maglie":[32,16],"cella":[20,1],"giro":30,"zoom":1.1,"tex":"\\mathbf r=\\big((1+0{,}4\\cos\\varphi)\\cos\\theta;\\;(1+0{,}4\\cos\\varphi)\\sin\\theta;\\;0{,}4\\sin\\varphi\\big)"},{"nome":"antenna parabolica","mappa":["u*cos(v)","u*sin(v)","u^2/2"],"nomi":["r","θ"],"u":[0,1],"v":[0,6.283185307],"scatola":[-1,1],"quote":[0,0.5],"maglie":[10,28],"cella":[8,19],"giro":30,"zoom":1.1,"tex":"\\mathbf r=\\left(r\\cos\\theta;\\;r\\sin\\theta;\\;\\tfrac{r^2}2\\right)"}]}
---
Sulla sfera sposta la riga dal polo all'equatore e leggi il fattore di area. Sulla ciambella confronta un pezzo sul bordo esterno con uno nel buco. Per l'antenna confronta l'area totale con quella del disco che ha lo stesso bordo, $\pi$.
:::

Sulla sfera il fattore è $\sin\theta$: zero al polo, uno all'equatore. Sulla ciambella il pezzo esterno vale più del doppio di quello interno. L'antenna ha area $3{,}83$: curvare il disco è costato il $22\%$ di materiale in più.

## Il formalismo {#formalismo}

::: definizione Superficie e vettore normale
Una **superficie parametrica** è $\mathbf r(u,v)=(x,y,z)$ al variare di $(u,v)$ in una regione $S$. Le derivate $\mathbf r_u$ e $\mathbf r_v$ sono tangenti alla superficie; il loro prodotto vettoriale $\mathbf r_u\times\mathbf r_v$ le è perpendicolare. Se è diverso da zero la superficie è **regolare** in quel punto.
:::

::: legge Area e flusso
L'area della superficie e il flusso di un campo $\mathbf F$ che la attraversa sono

$$A=\iint_S|\mathbf r_u\times\mathbf r_v|\,du\,dv,\qquad\Phi=\iint_S\mathbf F\cdot(\mathbf r_u\times\mathbf r_v)\,du\,dv.$$
:::

::: lettura Un pezzetto di superficie
{"w":412,"h":262,"items":[{"t":"poly","pts":[[149.0,136.1],[159.5,132.4],[170.0,129.2],[180.5,126.5],[191.0,124.3],[201.5,122.4],[212.0,121.1],[222.5,120.2],[233.0,119.8],[243.5,119.8],[254.0,120.3],[264.5,121.3],[275.0,122.7],[285.5,124.6],[296.0,126.9],[306.5,129.7],[317.0,133.0],[327.5,136.7],[338.0,140.9],[348.5,145.5],[359.0,150.6],[369.5,156.1],[380.0,162.2],[390.5,168.6],[401.0,175.6]],"c":"muted","w":1.3},{"t":"poly","pts":[[149.0,136.1],[143.2,132.5],[137.5,129.6],[131.8,127.2],[126.0,125.4],[120.2,124.2],[114.5,123.5],[108.8,123.4],[103.0,123.9],[97.2,125.0],[91.5,126.6],[85.8,128.8],[80.0,131.6],[74.2,135.0],[68.5,138.9],[62.8,143.5],[57.0,148.5],[51.2,154.2],[45.5,160.5],[39.8,167.3],[34.0,174.7],[28.2,182.6],[22.5,191.2],[16.8,200.3],[11.0,210.0]],"c":"muted","w":1.3},{"t":"poly","pts":[[126.0,125.4],[136.5,121.7],[147.0,118.6],[157.5,115.8],[168.0,113.6],[178.5,111.8],[189.0,110.4],[199.5,109.5],[210.0,109.1],[220.5,109.2],[231.0,109.6],[241.5,110.6],[252.0,112.0],[262.5,113.9],[273.0,116.2],[283.5,119.0],[294.0,122.3],[304.5,126.0],[315.0,130.2],[325.5,134.8],[336.0,139.9],[346.5,145.5],[357.0,151.5],[367.5,158.0],[378.0,164.9]],"c":"muted","w":1.3},{"t":"poly","pts":[[191.0,124.3],[185.2,120.7],[179.5,117.8],[173.8,115.4],[168.0,113.6],[162.2,112.3],[156.5,111.7],[150.8,111.6],[145.0,112.1],[139.2,113.2],[133.5,114.8],[127.8,117.0],[122.0,119.8],[116.2,123.2],[110.5,127.1],[104.8,131.6],[99.0,136.7],[93.2,142.4],[87.5,148.6],[81.8,155.5],[76.0,162.9],[70.2,170.8],[64.5,179.4],[58.8,188.5],[53.0,198.2]],"c":"muted","w":1.3},{"t":"poly","pts":[[103.0,123.9],[113.5,120.3],[124.0,117.1],[134.5,114.4],[145.0,112.1],[155.5,110.3],[166.0,108.9],[176.5,108.1],[187.0,107.6],[197.5,107.7],[208.0,108.2],[218.5,109.1],[229.0,110.5],[239.5,112.4],[250.0,114.8],[260.5,117.5],[271.0,120.8],[281.5,124.5],[292.0,128.7],[302.5,133.3],[313.0,138.4],[323.5,144.0],[334.0,150.0],[344.5,156.5],[355.0,163.4]],"c":"muted","w":1.3},{"t":"poly","pts":[[233.0,119.8],[227.2,116.3],[221.5,113.3],[215.8,110.9],[210.0,109.1],[204.2,107.9],[198.5,107.2],[192.8,107.1],[187.0,107.6],[181.2,108.7],[175.5,110.3],[169.8,112.6],[164.0,115.4],[158.2,118.7],[152.5,122.7],[146.8,127.2],[141.0,132.3],[135.2,137.9],[129.5,144.2],[123.8,151.0],[118.0,158.4],[112.2,166.4],[106.5,174.9],[100.8,184.0],[95.0,193.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[80.0,131.6],[90.5,128.0],[101.0,124.8],[111.5,122.1],[122.0,119.8],[132.5,118.0],[143.0,116.7],[153.5,115.8],[164.0,115.4],[174.5,115.4],[185.0,115.9],[195.5,116.8],[206.0,118.3],[216.5,120.1],[227.0,122.5],[237.5,125.3],[248.0,128.5],[258.5,132.2],[269.0,136.4],[279.5,141.1],[290.0,146.1],[300.5,151.7],[311.0,157.7],[321.5,164.2],[332.0,171.1]],"c":"muted","w":1.3},{"t":"poly","pts":[[275.0,122.7],[269.2,119.2],[263.5,116.2],[257.8,113.8],[252.0,112.0],[246.2,110.8],[240.5,110.1],[234.8,110.0],[229.0,110.5],[223.2,111.6],[217.5,113.3],[211.8,115.5],[206.0,118.3],[200.2,121.6],[194.5,125.6],[188.8,130.1],[183.0,135.2],[177.2,140.8],[171.5,147.1],[165.8,153.9],[160.0,161.3],[154.2,169.3],[148.5,177.8],[142.8,186.9],[137.0,196.6]],"c":"muted","w":1.3},{"t":"poly","pts":[[57.0,148.5],[67.5,144.9],[78.0,141.7],[88.5,139.0],[99.0,136.7],[109.5,134.9],[120.0,133.6],[130.5,132.7],[141.0,132.3],[151.5,132.3],[162.0,132.8],[172.5,133.8],[183.0,135.2],[193.5,137.1],[204.0,139.4],[214.5,142.2],[225.0,145.4],[235.5,149.2],[246.0,153.3],[256.5,158.0],[267.0,163.1],[277.5,168.6],[288.0,174.6],[298.5,181.1],[309.0,188.1]],"c":"muted","w":1.3},{"t":"poly","pts":[[317.0,133.0],[311.2,129.4],[305.5,126.5],[299.8,124.1],[294.0,122.3],[288.2,121.1],[282.5,120.4],[276.8,120.3],[271.0,120.8],[265.2,121.9],[259.5,123.5],[253.8,125.7],[248.0,128.5],[242.2,131.9],[236.5,135.8],[230.8,140.4],[225.0,145.4],[219.2,151.1],[213.5,157.4],[207.8,164.2],[202.0,171.6],[196.2,179.5],[190.5,188.1],[184.8,197.2],[179.0,206.9]],"c":"muted","w":1.3},{"t":"poly","pts":[[34.0,174.7],[44.5,171.0],[55.0,167.8],[65.5,165.1],[76.0,162.9],[86.5,161.0],[97.0,159.7],[107.5,158.8],[118.0,158.4],[128.5,158.4],[139.0,158.9],[149.5,159.9],[160.0,161.3],[170.5,163.2],[181.0,165.5],[191.5,168.3],[202.0,171.6],[212.5,175.3],[223.0,179.5],[233.5,184.1],[244.0,189.2],[254.5,194.7],[265.0,200.8],[275.5,207.2],[286.0,214.2]],"c":"muted","w":1.3},{"t":"poly","pts":[[359.0,150.6],[353.2,147.1],[347.5,144.1],[341.8,141.7],[336.0,139.9],[330.2,138.7],[324.5,138.0],[318.8,137.9],[313.0,138.4],[307.2,139.5],[301.5,141.1],[295.8,143.4],[290.0,146.1],[284.2,149.5],[278.5,153.5],[272.8,158.0],[267.0,163.1],[261.2,168.7],[255.5,175.0],[249.8,181.8],[244.0,189.2],[238.2,197.2],[232.5,205.7],[226.8,214.8],[221.0,224.5]],"c":"muted","w":1.3},{"t":"poly","pts":[[11.0,210.0],[21.5,206.3],[32.0,203.2],[42.5,200.4],[53.0,198.2],[63.5,196.4],[74.0,195.0],[84.5,194.1],[95.0,193.7],[105.5,193.8],[116.0,194.2],[126.5,195.2],[137.0,196.6],[147.5,198.5],[158.0,200.8],[168.5,203.6],[179.0,206.9],[189.5,210.6],[200.0,214.8],[210.5,219.4],[221.0,224.5],[231.5,230.1],[242.0,236.1],[252.5,242.6],[263.0,249.5]],"c":"muted","w":1.3},{"t":"poly","pts":[[401.0,175.6],[395.2,172.0],[389.5,169.1],[383.8,166.7],[378.0,164.9],[372.2,163.7],[366.5,163.0],[360.8,162.9],[355.0,163.4],[349.2,164.5],[343.5,166.1],[337.8,168.3],[332.0,171.1],[326.2,174.5],[320.5,178.4],[314.8,183.0],[309.0,188.1],[303.2,193.7],[297.5,200.0],[291.8,206.8],[286.0,214.2],[280.2,222.1],[274.5,230.7],[268.8,239.8],[263.0,249.5]],"c":"muted","w":1.3},{"t":"poly","pts":[[206.0,118.3],[211.2,119.1],[216.5,120.1],[221.8,121.2],[227.0,122.5],[232.2,123.8],[237.5,125.3],[242.8,126.8],[248.0,128.5],[248.0,128.5],[245.1,130.1],[242.2,131.9],[239.4,133.8],[236.5,135.8],[233.6,138.0],[230.8,140.4],[227.9,142.8],[225.0,145.4],[225.0,145.4],[219.8,143.8],[214.5,142.2],[209.2,140.7],[204.0,139.4],[198.8,138.2],[193.5,137.1],[188.2,136.1],[183.0,135.2],[183.0,135.2],[185.9,132.6],[188.8,130.1],[191.6,127.8],[194.5,125.6],[197.4,123.5],[200.2,121.6],[203.1,119.9],[206.0,118.3]],"close":true,"c":"accent","w":2.6},{"t":"arrow","p":[206,118.3,290.0,138.7],"c":"force","w":3.6,"parte":"u"},{"t":"arrow","p":[206,118.3,160.0,152.09999999999997],"c":"force2","w":3.6,"parte":"v"},{"t":"arrow","p":[206,118.3,192,26.299999999999997],"c":"force3","w":3.8,"parte":"n"},{"t":"circle","p":[206,118.3,5.5],"c":"ax"},{"t":"text","p":[308.0,134.7],"s":"r","sub":"u","c":"force","size":18,"v":true,"parte":"u"},{"t":"text","p":[140.0,160.09999999999997],"s":"r","sub":"v","c":"force2","size":18,"v":true,"parte":"v"},{"t":"text","p":[238,44.3],"s":"rᵤ × rᵥ","c":"force3","size":17,"parte":"n"}]}
---
$$d\mathbf S=\parte{n}{\mathbf r_u\times\mathbf r_v}\,du\,dv\qquad\parte{u}{\mathbf r_u}\,du\qquad\parte{v}{\mathbf r_v}\,dv$$

[u] $\mathbf r_u\,du$ : il primo lato: ci si sposta di $du$ tenendo ferma $v$
[v] $\mathbf r_v\,dv$ : il secondo lato
[n] $\mathbf r_u\times\mathbf r_v$ : perpendicolare a tutti e due, lungo quanto l'area del parallelogramma
:::

**Un grafico.** Per $z=f(x,y)$ si prende $\mathbf r=(x,y,f)$, e il prodotto vettoriale è $(-f_x,-f_y,1)$. L'area diventa

$$A=\iint_S\sqrt{1+f_x^2+f_y^2}\,dx\,dy,$$

la sorella maggiore della formula per la lunghezza di un grafico.

**Un campo vettoriale** assegna una freccia a ogni punto: $\mathbf F(x,y,z)$. Può essere la velocità di un fluido, una forza, un flusso di calore. Se $\mathbf F$ è la velocità dell'acqua in metri al secondo, il flusso è in metri cubi al secondo: quanta acqua attraversa la superficie. Il segno dice da che parte.

| Superficie | Parametri | $|\mathbf r_u\times\mathbf r_v|$ | Area |
|---|---|---|---|
| sfera di raggio $R$ | $\theta$, $\varphi$ | $R^2\sin\theta$ | $4\pi R^2$ |
| cilindro, raggio $R$, altezza $h$ | $\theta$, $z$ | $R$ | $2\pi Rh$ |
| ciambella, raggi $R>r$ | $\theta$, $\varphi$ | $r(R+r\cos\varphi)$ | $4\pi^2Rr$ |

::: approfondimento Distorsioni cartografiche
Una carta geografica è una parametrizzazione della sfera, e il fattore di area dice quanto mente. Nella proiezione di Mercatore, nata nel 1569 per i navigatori, gli angoli sono giusti e le aree crescono verso i poli: la Groenlandia sembra grande quanto l'Africa, che è quattordici volte più estesa. Sfruttando il teorema dell'arancia, nel 1772 Johann Heinrich Lambert proiettò la sfera in orizzontale su un cilindro: le aree tornano esatte, e le forme si schiacciano. Si possono salvare insieme angoli, aree e distanze? Nel 1827 Carl Friedrich Gauss dimostrò che è impossibile. La curvatura di una superficie si può misurare restandoci sopra, sommando gli angoli di un triangolo, e nessun modo di piegarla senza strappi la cambia. Quella della sfera è positiva, quella del foglio è zero. Lui stesso chiamò il risultato teorema egregio.
:::

## Le dimostrazioni {#dimostrazione}

**L'area di un pezzetto.** Il quadratino $[u,u+h]\times[v,v+h]$ va, a meno di un errore trascurabile rispetto a $h$, nel parallelogramma di lati $h\mathbf r_u$ e $h\mathbf r_v$. La sua area è $h^2|\mathbf r_u||\mathbf r_v|\sin\alpha=h^2|\mathbf r_u\times\mathbf r_v|$. Sommando si ottiene una somma di Riemann. $\square$

**La sfera.** Con $\mathbf r=R(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$ i due vettori tangenti sono perpendicolari fra loro, lunghi $R$ e $R\sin\theta$: il fattore è $R^2\sin\theta$. La fascia fra $\theta_1$ e $\theta_2$ ha area

$$2\pi R^2\int_{\theta_1}^{\theta_2}\sin\theta\,d\theta=2\pi R\,(R\cos\theta_1-R\cos\theta_2)=2\pi Rh,$$

dove $h$ è la differenza di quota. È il teorema dell'arancia. $\square$

## Esempi svolti {#esempi}

::: esempio Area e flusso di un ombrello
L'ombrello è la parte di una sfera di raggio $0{,}8$ m che si apre fino a $50°$ dalla verticale. Quanta stoffa? Quanta pioggia verticale di $5$ millimetri l'ora raccoglie in un'ora?

**La stoffa.** $2\pi Rh$ con $h=0{,}8\,(1-\cos50°)=0{,}286$ m: $1{,}44$ m².

**La pioggia.** Il campo è verticale, $\mathbf F=(0,0,-1)$ in unità opportune. Con la superficie scritta come grafico $\mathbf F\cdot(-f_x,-f_y,1)=-1$: il flusso è l'area della base, un disco di raggio $0{,}8\sin50°=0{,}613$ m, cioè $1{,}18$ m².

**La risposta.** La pioggia segue l'ombra: $5{,}9$ litri. Una forma più bombata costa stoffa e ripara uguale.
:::

::: esempio Area di un paraboloide
Trovare l'area di $z=\tfrac{x^2+y^2}2$ con $x^2+y^2\le1$.

**Il fattore.** $f_x=x$, $f_y=y$: $\sqrt{1+x^2+y^2}=\sqrt{1+r^2}$.

**In polari.** $2\pi\int_0^1\sqrt{1+r^2}\,r\,dr=\tfrac{2\pi}3\left(2^{3/2}-1\right)=3{,}83$.
:::

::: esempio Flusso di un campo radiale
Il campo $\mathbf F=\dfrac{\mathbf r}{|\mathbf r|^3}$ punta verso l'esterno e si indebolisce con il quadrato della distanza. Quanto flusso attraversa una sfera di raggio $R$ centrata nell'origine?

**Sulla sfera.** $\mathbf F$ è perpendicolare alla superficie e vale $\tfrac1{R^2}$ ovunque.

**Il flusso.** $\tfrac1{R^2}\cdot4\pi R^2=4\pi$, lo stesso per ogni raggio: la luce si dirada, la sfera cresce, e il totale resta.
:::

Il programma chiede lo stesso flusso a un cubo di lato due attorno alla lampadina, dove il campo cambia da punto a punto sia in forza sia in direzione.

```python Dalla sfera al cubo
from math import pi

def faccia(n):
    """Flusso attraverso la faccia z = 1, dove la normale è (0, 0, 1)."""
    h = 2 / n
    c = [-1 + (k + 0.5) * h for k in range(n)]
    return sum(h * h / (x * x + y * y + 1) ** 1.5 for x in c for y in c)

for n in (2, 4, 8, 16, 32):
    print(f"{n * n:5} celle per faccia   flusso {6 * faccia(n):.5f}")
print(f"4π = {4 * pi:.5f}")
>>> uscita
    4 celle per faccia   flusso 13.06395
   16 celle per faccia   flusso 12.75821
   64 celle per faccia   flusso 12.61449
  256 celle per faccia   flusso 12.57840
 1024 celle per faccia   flusso 12.56938
4π = 12.56637
```

Anche il cubo dà $4\pi$. Il flusso di questo campo sembra dipendere soltanto da che cosa c'è dentro la superficie: è l'anticipo di un teorema delle prossime due lezioni.

## Gli errori tipici {#errori}

::: errore Omissione del fattore di area
$\int_0^\pi\int_0^{2\pi}d\varphi\,d\theta=2\pi^2$ è l'area del rettangolo dei parametri. L'area della sfera richiede $\sin\theta$, e vale $4\pi$.
:::

::: errore Ordine dei fattori nel prodotto vettoriale
$\mathbf r_v\times\mathbf r_u=-\mathbf r_u\times\mathbf r_v$: il flusso cambia segno. Per l'area è indifferente, per il flusso va dichiarato il verso scelto.
:::

::: errore Flusso come prodotto di intensità e area
Vale quando il campo è perpendicolare alla superficie e uniforme. Un vento di $10$ m/s radente a una vela la attraversa con flusso zero.
:::

## Esercizi {#esercizi}

::: esercizio Vettore normale e fattore di area [base]
Per $z=x^2+y^2$ trova il vettore normale e il fattore di area in $(1,1,2)$.
>>> soluzione
**La normale.** $(-f_x,-f_y,1)=(-2,-2,1)$.
---
**Il fattore.** $\sqrt{4+4+1}=3$: lì un centimetro quadrato di pianta corrisponde a tre di superficie.
:::

::: esercizio Area di un tetto inclinato [base]
Un tetto piano segue $z=8-\tfrac34x$ sopra una pianta di $8\times10$ metri. Quanti metri quadrati di tegole servono?
>>> soluzione
**Il fattore.** $\sqrt{1+\tfrac9{16}}=\tfrac54$.
---
**L'area.** $80\cdot\tfrac54=100$ m². Su un piano il fattore è costante, l'inverso del coseno dell'inclinazione.
:::

::: esercizio Superficie laterale del cono [medio]
Parametrizza il cono $z=\sqrt{x^2+y^2}\cdot\tfrac hR$, con $r\le R$, e ritrova la formula $A=\pi R\sqrt{R^2+h^2}$.
>>> soluzione
**I vettori.** $\mathbf r=(r\cos\theta,r\sin\theta,\tfrac{h}Rr)$. $\mathbf r_r=(\cos\theta,\sin\theta,\tfrac hR)$ è lungo $\sqrt{1+\tfrac{h^2}{R^2}}$; $\mathbf r_\theta$ è lungo $r$ e perpendicolare al primo.
---
**L'area.** $2\pi\cdot\tfrac{R^2}2\sqrt{1+\tfrac{h^2}{R^2}}=\pi R\sqrt{R^2+h^2}$.
---
**A mano.** Tagliando il cono e stendendolo si ottiene uno spicchio di raggio $\sqrt{R^2+h^2}$: il cono si può spianare senza strappi, la sfera no.
:::

::: esercizio Volume dal flusso di un campo [medio]
Calcola il flusso uscente di $\mathbf F=(0,0,z)$ attraverso la sfera di raggio $1$. Che numero riconosci?
>>> soluzione
**L'integrando.** Sulla sfera la normale è $\mathbf r$, quindi $\mathbf F\cdot\mathbf n=z^2=\cos^2\theta$.
---
**L'integrale.** $2\pi\int_0^\pi\cos^2\theta\sin\theta\,d\theta=2\pi\cdot\tfrac23=\tfrac{4\pi}3$.
---
**Il volume della palla.** È una coincidenza che ha una ragione: si vedrà con il teorema della divergenza.
:::

::: esercizio Flusso uniforme attraverso un grafico [avanzato]
Un telo ha la forma del grafico $z=f(x,y)$ sopra un disco $D$, con il bordo a quota zero. Il vento inclina la pioggia: $\mathbf F=(a,0,-1)$. Mostra che l'acqua raccolta dipende ancora soltanto dall'area di $D$.
>>> soluzione
**Il flusso.** $\iint_D(a,0,-1)\cdot(-f_x,-f_y,1)\,dA=-a\iint_Df_x\,dA-|D|$.
---
**Il primo termine.** Integrando prima in $x$ si ottiene la differenza di $f$ fra due punti del bordo: zero, perché il bordo è tutto alla stessa quota.
---
**Il senso.** Conta il bordo, la forma del telo è indifferente. Se una goccia attraversa il disco, prima ha attraversato il telo.
:::

## Hai capito? {#domande}

::: domanda Modulo del prodotto vettoriale
$|\mathbf r_u\times\mathbf r_v|=0{,}5$ in un punto. Significa che lì:
( ) La superficie è inclinata di $30°$. | Il fattore da solo non determina un'inclinazione.
(x) Un quadratino dei parametri arriva con metà area. | È il rapporto fra le aree.
( ) La superficie ha area $0{,}5$. | L'area totale è l'integrale di questo fattore.
:::

::: domanda Flusso e orientazione della superficie
Una finestra di $2$ m² è investita da un vento uniforme di $3$ m/s che forma un angolo di $60°$ con la sua normale. Il flusso è:
( ) $6$ m³/s | Vale se il vento arriva perpendicolare al vetro.
(x) $3$ m³/s | Conta la componente lungo la normale: $6\cos60°$.
( ) $5{,}2$ m³/s | Usa il seno, cioè la parte di vento che scorre lungo il vetro.
:::

::: domanda Area di calotte della stessa sfera
Da una sfera di raggio $10$ si tagliano una calotta alta $2$ e una fascia equatoriale alta $2$. Le loro aree:
( ) La fascia ne ha di più. | È più lunga, e in compenso è più ripida, quindi più stretta.
( ) La calotta ne ha di più. | È più inclinata, e in compenso il suo cerchio è piccolo.
(x) Sono uguali. | $2\pi Rh=40\pi$ per tutte e due.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una superficie è un foglio di parametri portato nello spazio; $\mathbf r_u\times\mathbf r_v$ dà direzione e area di ogni pezzetto.
- L'area è l'integrale della lunghezza di quel vettore.
- Il flusso somma la parte del campo perpendicolare alla superficie, con un segno.
- Una carta piana della sfera deforma sempre qualcosa.
:::

**Prima di questa lezione**: [Curve parametriche e curvatura](unit:curve-superfici-e-campi-1), [Cambio di variabili](unit:integrali-multipli-3).

**Dopo questa lezione**: [Lavoro e campi conservativi](unit:curve-superfici-e-campi-3).

**Per approfondire**: M. do Carmo, *Differential Geometry of Curves and Surfaces*, il capitolo 2; H. M. Schey, *Div, Grad, Curl, and All That*.
