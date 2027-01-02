---
unit: matrici-densita-e-canali-3
titolo: Canali quantistici
sottotitolo: Ogni guasto deforma la palla degli stati, e la forma dice che cosa si perde
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Trasmissione con errori casuali
Un cavo trasporta qubit. Una volta su dieci, senza avvertire, applica una $X$ e scambia $\ket0$ con $\ket1$. Chi spedisce zeri e uni trova un errore ogni dieci. Un'amica spedisce $\ket+$ e $\ket-$, e giura che il cavo è perfetto. Ha ragione?
:::

Ha ragione: $X\ket+=\ket+$ e $X\ket-=-\ket-$, e un segno davanti a tutto non si vede. Lo stesso guasto è grave per uno stato e innocuo per un altro.

Per descrivere un rumore non basta quindi un numero. Serve sapere che cosa fa a ogni stato, cioè a un'infinità di punti. La buona notizia è che per un qubit solo l'infinità si riassume in una figura.

## L'idea in parole {#idea}

::: idea Una palla fra le dita
Prendi una palla di argilla e stringila fra due dita: diventa una lenticchia. Stringila da tutte le parti: si fa più piccola. Guardando la forma si capisce dove hanno premuto le dita. Un rumore fa così con la palla degli stati: ogni punto va in un altro punto, e l'immagine della palla intera è un ellissoide, che sta dentro la palla di partenza.
:::

Dove la palla resta larga gli stati sopravvivono. Dove si schiaccia si perdono le differenze fra gli stati, e con loro l'informazione.

L'analogia ha due limiti.

- L'argilla si può rimodellare. Una palla schiacciata dal rumore resta tale: per riportare i punti lontani fra loro servirebbe sapere che cosa è successo.
- Con le dita si ottiene qualunque forma. I rumori veri ne ammettono soltanto alcune: una frittella larga quanto la palla, per esempio, è impossibile.

## L'esperimento guidato {#esperimento}

Nel laboratorio si sceglie un rumore, la probabilità del guasto e quante volte di fila agisce. Il contorno verde è l'immagine della sfera, la freccia gialla l'immagine dello stato scelto.

::: previsione Composizione di dieci canali
Il segno fra $\ket0$ e $\ket1$ si rovescia con probabilità $10\%$, per dieci volte di fila. Quanto resta della freccia di $\ket+$?
( ) Zero: dieci volte il dieci per cento fa cento.
(x) Circa un decimo.
( ) Circa un terzo, cioè $0{,}9^{10}$.
( ) Quasi tutta, perché i rovesci si annullano a coppie.
>>> esito
Ogni passaggio moltiplica la freccia per $1-2\cdot0{,}1=0{,}8$, e $0{,}8^{10}\approx0{,}107$. Il fattore è più piccolo di $0{,}9$ perché chi si rovescia passa dalla parte opposta: toglie un decimo e aggiunge un decimo contrario.
:::

::: laboratorio miscele
{"vista":"palla","rumore":"scambio","p":0.1,"volte":1,"stato":60,"scelte":[{"nome":"scambio, X","rumore":"scambio","p":0.1,"stato":60},{"nome":"segno, Z","rumore":"segno","p":0.1,"stato":60},{"nome":"perdita dello stato","rumore":"perdita","p":0.2,"stato":60},{"nome":"caduta in 0","rumore":"caduta","p":0.2,"stato":150}]}
---
Per ogni rumore cerca lo stato che ne esce meglio. Poi scegli lo scambio e porta la probabilità al $50\%$: che cosa resta della palla? E al $100\%$? Infine scegli la caduta, falla agire venti volte e guarda dove finisce ogni stato.
:::

Al $50\%$ lo scambio riduce la palla a un segmento, quello fra $\ket+$ e $\ket-$. Al $100\%$ la palla torna intera: uno scambio sicuro è una porta, e si può disfare. Il danno viene dal non sapere.

## Il formalismo {#formalismo}

Il cavo applica $I$ con probabilità $1-p$ e $X$ con probabilità $p$. La matrice densità diventa la miscela dei due casi: $\rho\mapsto(1-p)\,\rho+p\,X\rho X$. Ogni rumore ha questa forma, con operazioni qualunque al posto di $I$ e $X$.

::: definizione Canale
Un **canale** trasforma le matrici densità con una somma

$$\mathcal E(\rho)=\sum_kK_k\,\rho\,K_k^\dagger,\qquad\sum_kK_k^\dagger K_k=I.$$

Le $K_k$ si chiamano operatori di Kraus. La condizione a destra garantisce che le probabilità sommino ancora a $1$.
:::

Ogni addendo è una storia possibile. Se qualcuno sapesse quale è avvenuta, resterebbe uno stato preciso; la somma dice che nessuno lo sa.

::: lettura Tre rumori, tre forme
{"w":440,"h":184,"items":[{"t":"poly","pts":[[124.0,78.0],[123.7,83.2],[122.9,88.4],[121.6,93.5],[119.7,98.3],[117.3,103.0],[114.5,107.4],[111.2,111.5],[107.5,115.2],[103.4,118.5],[99.0,121.3],[94.3,123.7],[89.5,125.6],[84.4,126.9],[79.2,127.7],[74.0,128.0],[68.8,127.7],[63.6,126.9],[58.5,125.6],[53.7,123.7],[49.0,121.3],[44.6,118.5],[40.5,115.2],[36.8,111.5],[33.5,107.4],[30.7,103.0],[28.3,98.3],[26.4,93.5],[25.1,88.4],[24.3,83.2],[24.0,78.0],[24.3,72.8],[25.1,67.6],[26.4,62.5],[28.3,57.7],[30.7,53.0],[33.5,48.6],[36.8,44.5],[40.5,40.8],[44.6,37.5],[49.0,34.7],[53.7,32.3],[58.5,30.4],[63.6,29.1],[68.8,28.3],[74.0,28.0],[79.2,28.3],[84.4,29.1],[89.5,30.4],[94.3,32.3],[99.0,34.7],[103.4,37.5],[107.5,40.8],[111.2,44.5],[114.5,48.6],[117.3,53.0],[119.7,57.7],[121.6,62.5],[122.9,67.6],[123.7,72.8],[124.0,78.0]],"c":"muted","w":1.8},{"t":"line","p":[24,78,124,78],"c":"muted","w":1},{"t":"line","p":[74,28,74,128],"c":"muted","w":1},{"t":"poly","pts":[[124.0,78.0],[123.6,80.9],[122.3,83.8],[120.2,86.6],[117.3,89.2],[113.7,91.7],[109.4,93.9],[104.4,95.9],[99.0,97.5],[93.1,98.8],[86.9,99.7],[80.5,100.3],[74.0,100.5],[67.5,100.3],[61.1,99.7],[54.9,98.8],[49.0,97.5],[43.6,95.9],[38.6,93.9],[34.3,91.7],[30.7,89.2],[27.8,86.6],[25.7,83.8],[24.4,80.9],[24.0,78.0],[24.4,75.1],[25.7,72.2],[27.8,69.4],[30.7,66.8],[34.3,64.3],[38.6,62.1],[43.6,60.1],[49.0,58.5],[54.9,57.2],[61.1,56.3],[67.5,55.7],[74.0,55.5],[80.5,55.7],[86.9,56.3],[93.1,57.2],[99.0,58.5],[104.4,60.1],[109.4,62.1],[113.7,64.3],[117.3,66.7],[120.2,69.4],[122.3,72.2],[123.6,75.1],[124.0,78.0]],"c":"force","w":3,"parte":"x"},{"t":"text","p":[74,20],"s":"|0⟩","size":13.5,"c":"muted"},{"t":"text","p":[74,146],"s":"|1⟩","size":13.5,"c":"muted"},{"t":"text","p":[74,172],"s":"scambio","size":15.5,"c":"force","parte":"x"},{"t":"poly","pts":[[270.0,78.0],[269.7,83.2],[268.9,88.4],[267.6,93.5],[265.7,98.3],[263.3,103.0],[260.5,107.4],[257.2,111.5],[253.5,115.2],[249.4,118.5],[245.0,121.3],[240.3,123.7],[235.5,125.6],[230.4,126.9],[225.2,127.7],[220.0,128.0],[214.8,127.7],[209.6,126.9],[204.5,125.6],[199.7,123.7],[195.0,121.3],[190.6,118.5],[186.5,115.2],[182.8,111.5],[179.5,107.4],[176.7,103.0],[174.3,98.3],[172.4,93.5],[171.1,88.4],[170.3,83.2],[170.0,78.0],[170.3,72.8],[171.1,67.6],[172.4,62.5],[174.3,57.7],[176.7,53.0],[179.5,48.6],[182.8,44.5],[186.5,40.8],[190.6,37.5],[195.0,34.7],[199.7,32.3],[204.5,30.4],[209.6,29.1],[214.8,28.3],[220.0,28.0],[225.2,28.3],[230.4,29.1],[235.5,30.4],[240.3,32.3],[245.0,34.7],[249.4,37.5],[253.5,40.8],[257.2,44.5],[260.5,48.6],[263.3,53.0],[265.7,57.7],[267.6,62.5],[268.9,67.6],[269.7,72.8],[270.0,78.0]],"c":"muted","w":1.8},{"t":"line","p":[170,78,270,78],"c":"muted","w":1},{"t":"line","p":[220,28,220,128],"c":"muted","w":1},{"t":"poly","pts":[[242.5,78.0],[242.3,84.5],[241.7,90.9],[240.8,97.1],[239.5,103.0],[237.9,108.4],[235.9,113.4],[233.7,117.7],[231.2,121.3],[228.6,124.2],[225.8,126.3],[222.9,127.6],[220.0,128.0],[217.1,127.6],[214.2,126.3],[211.4,124.2],[208.8,121.3],[206.3,117.7],[204.1,113.4],[202.1,108.4],[200.5,103.0],[199.2,97.1],[198.3,90.9],[197.7,84.5],[197.5,78.0],[197.7,71.5],[198.3,65.1],[199.2,58.9],[200.5,53.0],[202.1,47.6],[204.1,42.6],[206.3,38.3],[208.8,34.7],[211.4,31.8],[214.2,29.7],[217.1,28.4],[220.0,28.0],[222.9,28.4],[225.8,29.7],[228.6,31.8],[231.2,34.7],[233.7,38.3],[235.9,42.6],[237.9,47.6],[239.5,53.0],[240.8,58.9],[241.7,65.1],[242.3,71.5],[242.5,78.0]],"c":"accent","w":3,"parte":"z"},{"t":"text","p":[220,20],"s":"|0⟩","size":13.5,"c":"muted"},{"t":"text","p":[220,146],"s":"|1⟩","size":13.5,"c":"muted"},{"t":"text","p":[220,172],"s":"segno","size":15.5,"c":"accent","parte":"z"},{"t":"poly","pts":[[416.0,78.0],[415.7,83.2],[414.9,88.4],[413.6,93.5],[411.7,98.3],[409.3,103.0],[406.5,107.4],[403.2,111.5],[399.5,115.2],[395.4,118.5],[391.0,121.3],[386.3,123.7],[381.5,125.6],[376.4,126.9],[371.2,127.7],[366.0,128.0],[360.8,127.7],[355.6,126.9],[350.5,125.6],[345.7,123.7],[341.0,121.3],[336.6,118.5],[332.5,115.2],[328.8,111.5],[325.5,107.4],[322.7,103.0],[320.3,98.3],[318.4,93.5],[317.1,88.4],[316.3,83.2],[316.0,78.0],[316.3,72.8],[317.1,67.6],[318.4,62.5],[320.3,57.7],[322.7,53.0],[325.5,48.6],[328.8,44.5],[332.5,40.8],[336.6,37.5],[341.0,34.7],[345.7,32.3],[350.5,30.4],[355.6,29.1],[360.8,28.3],[366.0,28.0],[371.2,28.3],[376.4,29.1],[381.5,30.4],[386.3,32.3],[391.0,34.7],[395.4,37.5],[399.5,40.8],[403.2,44.5],[406.5,48.6],[409.3,53.0],[411.7,57.7],[413.6,62.5],[414.9,67.6],[415.7,72.8],[416.0,78.0]],"c":"muted","w":1.8},{"t":"line","p":[316,78,416,78],"c":"muted","w":1},{"t":"line","p":[366,28,366,128],"c":"muted","w":1},{"t":"poly","pts":[[402.0,54.0],[401.7,57.4],[400.8,60.7],[399.3,63.9],[397.2,67.0],[394.6,69.8],[391.5,72.4],[387.9,74.6],[384.0,76.5],[379.8,78.0],[375.3,79.1],[370.7,79.8],[366.0,80.0],[361.3,79.8],[356.7,79.1],[352.2,78.0],[348.0,76.5],[344.1,74.6],[340.5,72.4],[337.4,69.8],[334.8,67.0],[332.7,63.9],[331.2,60.7],[330.3,57.4],[330.0,54.0],[330.3,50.6],[331.2,47.3],[332.7,44.1],[334.8,41.0],[337.4,38.2],[340.5,35.6],[344.1,33.4],[348.0,31.5],[352.2,30.0],[356.7,28.9],[361.3,28.2],[366.0,28.0],[370.7,28.2],[375.3,28.9],[379.8,30.0],[384.0,31.5],[387.9,33.4],[391.5,35.6],[394.6,38.2],[397.2,41.0],[399.3,44.1],[400.8,47.3],[401.7,50.6],[402.0,54.0]],"c":"force2","w":3,"parte":"c"},{"t":"text","p":[366,20],"s":"|0⟩","size":13.5,"c":"muted"},{"t":"text","p":[366,146],"s":"|1⟩","size":13.5,"c":"muted"},{"t":"text","p":[366,172],"s":"caduta","size":15.5,"c":"force2","parte":"c"}]}
---
$$\parte{x}{(x,\ qy,\ qz)},\qquad\parte{z}{(qx,\ qy,\ z)},\qquad\parte{c}{(\sqrt{1-\gamma}\,x,\ \sqrt{1-\gamma}\,y,\ (1-\gamma)z+\gamma)}$$

[x] scambio : $K=\sqrt{1-p}\,I,\ \sqrt p\,X$, con $q=1-2p$. L'asse $x$ resta intatto
[z] segno : $K=\sqrt{1-p}\,I,\ \sqrt p\,Z$. Restano $0$ e $1$, svanisce l'accordo
[c] caduta : con probabilità $\gamma$ chi sta in $\ket1$ finisce in $\ket0$, e la palla si sposta
:::

Il quarto rumore del laboratorio, la **perdita dello stato**, sostituisce il qubit con uno a caso con probabilità $p$: ogni direzione si accorcia di $1-p$. Nei libri si chiama *depolarizzazione*, e si usa quando di un guasto si sa poco.

::: legge Realizzazione di un canale con un sistema esterno
Ogni canale si ottiene così: il qubit incontra un sistema esterno, una porta li lega, e poi il sistema esterno esce di scena. Gli operatori di Kraus sono ciò che la porta fa al qubit per ogni stato finale dell'esterno.
:::

È la [traccia parziale](unit:matrici-densita-e-canali-2) applicata a un'evoluzione. Il «rumore» quindi è una faccenda di confini: per chi potesse seguire anche l'esterno, tutto sarebbe una porta reversibile.

**Un numero solo, quando serve.** Per riassumere si usa la **fedeltà media**: si manda uno stato a caso, si controlla con quale probabilità esce uguale, si fa la media. Se le tre direzioni si accorciano di $k_x,k_y,k_z$,

$$F=\frac12+\frac{k_x+k_y+k_z}6.$$

Lo scambio al $10\%$ ha $F\approx93{,}3\%$. Anche una perdita al $13{,}3\%$ ha la stessa fedeltà, e un effetto del tutto diverso su $\ket+$.

::: metodo Rappresentazione geometrica di un canale
1. Applica il canale al centro, $\tfrac12I$: l'immagine è il centro dell'ellissoide.
2. Applicalo a $\ket0$, $\ket+$ e allo stato lungo $y$: danno la lunghezza dei tre semiassi.
3. Se il rumore agisce $n$ volte, i fattori si elevano a $n$.
4. Cerca la direzione che si accorcia meno: è lì che conviene scrivere l'informazione.
:::

**Le forme proibite.** Per i rumori che lasciano fermo il centro le tre lunghezze devono soddisfare $|k_x\pm k_y|\le|1\pm k_z|$. La frittella $(1,1,0)$ è esclusa: $2\le1$ è falso. È escluso anche $(-1,-1,-1)$, la macchina che rovescerebbe **ogni** stato nel suo opposto.

::: approfondimento Tomografia di processo
Davanti a una porta vera non si sa quale rumore l'accompagni. Lo si può ricostruire: si preparano quattro stati, come $\ket0$, $\ket1$, $\ket+$ e quello lungo $y$, si fanno passare, e di ognuno si misurano le tre medie. Dodici numeri fissano tutto, tre per lo spostamento e nove per la deformazione. Con due qubit i numeri sono $240$, con tre $4032$: il metodo, che si chiama tomografia di processo, diventa presto impraticabile. Per questo le macchine si valutano con prove più furbe, che danno un numero solo e che vedremo nella [stazione sulle piattaforme](unit:piattaforme-fisiche-4).
:::

## Le dimostrazioni {#dimostrazione}

**Dall'esterno alla somma.** L'esterno parte da $\ket{e_0}$. Una porta $W$ dà $W\ket\psi\ket{e_0}=\sum_kK_k\ket\psi\ket{e_k}$, dove $K_k$ è la parte di $W$ che porta l'esterno da $e_0$ a $e_k$. La lunghezza si conserva per ogni $\ket\psi$: $\sum_k\bra\psi K_k^\dagger K_k\ket\psi=1$, cioè $\sum K_k^\dagger K_k=I$. Dimenticando l'esterno si sommano i casi: $\sum_kK_k\ket\psi\bra\psi K_k^\dagger$. $\square$

**L'immagine è un ellissoide.** $\mathcal E$ è lineare in $\rho$, quindi il punto $\vect r$ va in $T\vect r+\vect t$, con $T$ una matrice $3\times3$ di numeri reali. Una trasformazione di questo tipo porta una sfera in un ellissoide, eventualmente schiacciato. $\square$

**I fattori dello scambio.** $XXX=X$, $XYX=-Y$, $XZX=-Z$. Allora $(1-p)\rho+pX\rho X$ lascia $x$ com'è e moltiplica $y$ e $z$ per $(1-p)-p=1-2p$. $\square$

**La fedeltà media.** Uno stato puro $\vect r$ esce uguale a sé stesso con probabilità $\tfrac{1+\vect r\cdot(T\vect r+\vect t)}2$. Sulla sfera la media di $\vect r\cdot\vect t$ è zero, quella di $x^2$, $y^2$, $z^2$ è $\tfrac13$: resta $\tfrac12+\tfrac{k_x+k_y+k_z}6$. $\square$

## Esempi svolti {#esempi}

::: esempio Canale di scambio al $10\%$
Scambio al $10\%$. Trova che cosa esce per $\ket0$, per $\ket+$ e per lo stato a $60°$ dalla verticale.

**I fattori.** $(1;0{,}8;0{,}8)$.

**Gli stati.** $\ket0$ va in $z=0{,}8$: si legge $0$ nel $90\%$ dei casi. $\ket+$ resta $\ket+$. Lo stato a $60°$, $(0{,}866;0;0{,}5)$, va in $(0{,}866;0;0{,}4)$, lungo $0{,}954$.

**La lettura.** L'amica del problema ha trovato la direzione protetta. Un codice correttore, come vedremo, costruisce una direzione protetta anche quando la natura non ne offre.
:::

::: esempio Misura non registrata come canale
Qualcuno misura il qubit nella base $0,1$ e butta il risultato. Che rumore è?

**Gli operatori.** $K_0=\ket0\bra0$ e $K_1=\ket1\bra1$: $\rho$ perde gli elementi fuori dalla diagonale.

**I fattori.** $(0,0,1)$. È lo stesso rumore del segno rovesciato con $p=\tfrac12$.

**La lettura.** Due storie diverse, una spia che guarda e un segno che cambia a caso, producono lo stesso canale. Anche i rumori, come le miscele, hanno molte ricette.
:::

::: esempio Confronto fra tre canali
Confronta la fedeltà media di scambio, perdita e caduta, tutti con probabilità $10\%$.

**Lo scambio.** $\tfrac12+\tfrac{1+0{,}8+0{,}8}6\approx0{,}933$.

**La perdita.** $\tfrac12+\tfrac{2{,}7}6=0{,}95$.

**La caduta.** $\tfrac12+\tfrac{0{,}949+0{,}949+0{,}9}6\approx0{,}966$.

**La lettura.** «Un guasto al dieci per cento» ha senso soltanto dopo aver detto quale. Per questo si dichiara la fedeltà, e si specifica che è una media.
:::

```python Quattro canali e le loro forme
from math import sqrt

I, X = ((1, 0), (0, 1)), ((0, 1), (1, 0))
Y, Z = ((0, -1j), (1j, 0)), ((1, 0), (0, -1))

def per(A, B):
    return tuple(tuple(sum(A[i][k] * B[k][j] for k in (0, 1)) for j in (0, 1)) for i in (0, 1))

def scala(c, A):
    return tuple(tuple(c * v for v in riga) for riga in A)

def canale(K, A):
    fine = [[0, 0], [0, 0]]
    for k in K:
        aggiunta = tuple(tuple(complex(k[j][i]).conjugate() for j in (0, 1)) for i in (0, 1))
        P = per(per(k, A), aggiunta)
        for i in (0, 1):
            for j in (0, 1):
                fine[i][j] += P[i][j]
    return fine

def coordinata(A, P):
    M = per(A, P)
    return (M[0][0] + M[1][1]).real

p, a, b = 0.1, sqrt(0.9), sqrt(0.1)
rumori = {
    "scambio": [scala(a, I), scala(b, X)],
    "segno": [scala(a, I), scala(b, Z)],
    "perdita": [scala(sqrt(1 - 3 * p / 4), I)] + [scala(sqrt(p / 4), P) for P in (X, Y, Z)],
    "caduta": [((1, 0), (0, a)), ((0, b), (0, 0))],
}
print("rumore     kx     ky     kz  centro  fedeltà")
for nome, K in rumori.items():
    mezzo = canale(K, scala(0.5, I))
    k = [coordinata(canale(K, scala(0.5, P)), P) for P in (X, Y, Z)]
    alto = coordinata(mezzo, Z)
    print(f"{nome:8} {k[0]:.3f}  {k[1]:.3f}  {k[2]:.3f}   {alto:.3f}   {0.5 + sum(k) / 6:.4f}")
print("dieci volte il segno:", round(0.8**10, 3))
>>> uscita
rumore     kx     ky     kz  centro  fedeltà
scambio  1.000  0.800  0.800   0.000   0.9333
segno    0.800  0.800  1.000   0.000   0.9333
perdita  0.900  0.900  0.900   0.000   0.9500
caduta   0.949  0.949  0.900   0.100   0.9662
dieci volte il segno: 0.107
```

Soltanto la caduta sposta il centro: verso $\ket0$, perché è l'unico di questi rumori che preferisce uno stato.

## Gli errori tipici {#errori}

::: errore Somma delle probabilità di errore
Dieci guasti al $10\%$ non portano al $100\%$. I fattori si moltiplicano, e il risultato si avvicina al caso senza raggiungerlo.
:::

::: errore Collaudo con i soli stati di base
Il rumore del segno lascia passare $\ket0$ e $\ket1$ senza un graffio, e distrugge ogni sovrapposizione. Un collaudo nella sola base $0,1$ lo dichiara assente.
:::

::: errore Aumento di entropia attribuito a ogni canale
Uno stato al centro della palla, dopo molte cadute, è $\ket0$, puro. Perdere energia mette ordine: è il modo più semplice di preparare un qubit, basta aspettare. Il prezzo è che $\ket1$ e ogni altro stato finiscono nello stesso punto.
:::

## Esercizi {#esercizi}

::: esercizio Canale di inversione del segno [base]
Il segno si rovescia con probabilità $15\%$. Dove finisce lo stato $(0{,}6;0;0{,}8)$? Con quale probabilità si legge $0$?
>>> soluzione
**I fattori.** $(0{,}7;0{,}7;1)$: il punto va in $(0{,}42;0;0{,}8)$.
---
**La lettura.** $\tfrac{1{,}8}2=0{,}9$, come prima del rumore.
:::

::: esercizio Numero di porte prima della depolarizzazione [base]
Una porta perde lo stato con probabilità $1\%$. Dopo quante porte la freccia è lunga la metà?
>>> soluzione
**L'equazione.** $0{,}99^n=\tfrac12$.
---
**Il numero.** $n=\tfrac{\ln0{,}5}{\ln0{,}99}\approx69$.
:::

::: esercizio Composizione di canali diversi [medio]
Uno scambio al $10\%$ e una caduta con $\gamma=0{,}2$ agiscono uno dopo l'altro su $\ket1$. Calcola $z$ alla fine nei due ordini.
>>> soluzione
**Prima lo scambio.** $z=-1\to-0{,}8\to0{,}8\cdot(-0{,}8)+0{,}2=-0{,}44$.
---
**Prima la caduta.** $z=-1\to-0{,}8+0{,}2=-0{,}6\to-0{,}48$.
---
**Perché.** Lo spostamento $+0{,}2$ viene accorciato dallo scambio soltanto se è già avvenuto. Fra rumori che lasciano fermo il centro, con gli stessi assi, l'ordine è indifferente.
:::

::: esercizio Canale da un'interazione con l'ambiente [medio]
Un qubit esterno è in $\sqrt{1-p}\,\ket0+\sqrt p\,\ket1$ e comanda un CNOT sul tuo qubit. Poi si perde. Dimostra che subisci uno scambio con probabilità $p$.
>>> soluzione
**Lo stato.** $\sqrt{1-p}\,\ket0_e\ket\psi+\sqrt p\,\ket1_eX\ket\psi$.
---
**La somma.** Dimenticando l'esterno: $(1-p)\ket\psi\bra\psi+p\,X\ket\psi\bra\psi X$. Gli operatori sono $\sqrt{1-p}\,I$ e $\sqrt p\,X$. $\square$
:::

::: esercizio Inversione universale e positività completa [avanzato]
Una macchina che porta ogni stato nel suo opposto avrebbe fattori $(-1,-1,-1)$. Mescolando $X$, $Y$ e $Z$ con uguale probabilità, quali fattori si ottengono? Con quale probabilità lo stato in uscita è l'opposto di quello in entrata?
>>> soluzione
**I fattori.** $X$ dà $(1,-1,-1)$, $Y$ dà $(-1,1,-1)$, $Z$ dà $(-1,-1,1)$. La media è $\bigl(-\tfrac13,-\tfrac13,-\tfrac13\bigr)$.
---
**La probabilità.** Il punto va in $-\tfrac13\vect r$, e si trova l'opposto con probabilità $\tfrac{1+1/3}2=\tfrac23$.
---
**Il limite.** Con tre fattori uguali a $-k$ la condizione $|k_x+k_y|\le|1+k_z|$ dà $2k\le1-k$, cioè $k\le\tfrac13$. Meglio di così la natura non concede. $\square$
:::

## Hai capito? {#domande}

::: domanda Canale con probabilità un mezzo
Il segno fra $\ket0$ e $\ket1$ si rovescia con probabilità $\tfrac12$. Che cosa resta di $\ket+$?
( ) $\ket+$ metà delle volte, quindi metà della freccia. | Le altre volte è $\ket-$, che punta dalla parte opposta e cancella.
(x) Il centro della palla, una moneta. | Il fattore è $1-2\cdot\tfrac12=0$.
( ) Uno zero, perché il segno è sparito. | $z$ resta nullo: lo stato è al centro.
:::

::: domanda Base di codifica ottimale
Un cavo ha fattori $(0{,}3;0{,}3;0{,}95)$. Devi mandare un bit ordinario. Quali stati usi?
( ) È uguale: conta la fedeltà media. | La fedeltà media tace sulla direzione, ed è la direzione che decide.
(x) $\ket0$ e $\ket1$. | Restano a distanza $1{,}9$, e si sbaglia il $2{,}5\%$ delle volte.
( ) $\ket+$ e $\ket-$. | Lungo $x$ la distanza scende a $0{,}6$.
:::

::: domanda Errore certo e canale reversibile
Il cavo applica $X$ con probabilità $100\%$. Quanto è rumoroso?
( ) È il peggiore possibile. | Il peggiore è al $50\%$, dove due direzioni si annullano.
( ) Quanto uno al $90\%$, più o meno. | Al $90\%$ resta un fattore $0{,}8$ in modulo, un danno vero.
(x) Per niente: è una porta, e si disfa con un'altra $X$. | I fattori hanno modulo uno, e la palla resta intera.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un rumore è un canale: $\rho\mapsto\sum K_k\rho K_k^\dagger$, una somma di storie che nessuno ha visto.
- Per un qubit deforma la palla in un ellissoide: scambio, segno, perdita, caduta hanno ciascuno la propria forma.
- Ripetendo il rumore i fattori si moltiplicano.
- La fedeltà media, $\tfrac12+\tfrac{k_x+k_y+k_z}6$, riassume e nasconde la direzione.
:::

**Prima di questa lezione**: [Traccia parziale e stati ridotti](unit:matrici-densita-e-canali-2); [Porte come rotazioni della sfera](unit:porte-a-un-qubit-2).

**Dopo questa lezione**: [Rilassamento e decoerenza](unit:matrici-densita-e-canali-4); [Fedeltà e distillazione](unit:teletrasporto-e-codifica-superdensa-3), per misurare quanto vale una coppia rovinata.

**Per approfondire**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezioni 8.2 e 8.3; K. Kraus, *States, Effects, and Operations*, 1983; V. Bužek, M. Hillery, R. F. Werner, «Optimal manipulations with qubits: universal-NOT gate», 1999.
