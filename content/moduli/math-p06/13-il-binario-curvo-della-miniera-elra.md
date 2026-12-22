---
id: m13
titolo: Il binario curvo della miniera Elra
sottotitolo: Caso di approfondimento sul riuso di una miniera abbandonata come magazzino, dove un binario deve raccordare due gallerie ad angolo retto senza scosse per i carrelli carichi di lastre di vetro; l'arco di cerchio esatto, le cubiche di Bézier con i punti di controllo spostati verso l'angolo, la curvatura agli estremi e al centro, l'accelerazione laterale e la scelta del compromesso
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: curve di Bézier e algoritmo di de Casteljau; polinomi di Bernstein e raccordi; coniche e forme quadratiche
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «I polinomi di Bernstein e il controllo della forma», «Suddividere senza alterare e raccordare senza spigoli» e «Recuperare esattamente un arco di cerchio», e problema AV-P06.06; il progetto di riuso, i vincoli e i calcoli della curvatura sono di fantasia
---
## Un magazzino in una miniera chiusa {#miniera}

La miniera Elra fu chiusa ventitré anni fa, quando il filone di silicati si esaurì; portare il minerale lontano dal pianeta, oltre la velocità di fuga di 8 chilometri al secondo, costava ormai più del valore del carico. Restano serbatoi, container e macchine ferme. La colonia {{colonia}} vuole usare le gallerie come magazzino per le lastre di vetro prodotte con la silice delle miniere attive, che hanno bisogno di temperatura stabile. Tarquinio Benincasa deve progettare il binario dei carrelli, che in un punto passa da una galleria diretta verso est a una diretta verso nord.

Nelle coordinate del progetto, in metri, l'angolo fra le due gallerie è nell'origine, il binario della prima arriva da ovest fino al punto $A=(-4,0)$ e quello della seconda riparte dal punto $B=(0,4)$ verso nord. Serve una curva da $A$ a $B$ tangente ai due tratti dritti. I carrelli viaggiano a 1,5 metri al secondo, e le lastre si incrinano se la spinta laterale cambia di colpo. Il regolamento del magazzino fissa due limiti: l'accelerazione laterale non deve superare 1,5 metri al secondo quadrato, e nel passaggio fra rettilineo e curva non deve saltare di più di 0,3. Tarquinio porta il problema alla classe di Domitilla Ciampolini.

## La curvatura comanda la spinta {#curvatura}

Un carrello che percorre a velocità $v$ una curva con curvatura $\kappa$, cioè con raggio di curvatura $1/\kappa$, subisce un'accelerazione laterale $v^2\kappa$. Sul rettilineo la curvatura è zero. Per rispettare il regolamento, con $v^2=2{,}25$, la curvatura non deve superare circa 0,67 per metro in nessun punto, e all'ingresso della curva non deve superare circa 0,13 per metro, perché il rettilineo arriva con curvatura nulla. Gisella Frassinelli riassume: la curva deve essere ampia dappertutto e cominciare dolcemente.

## Prima soluzione: un arco di cerchio {#arco}

La soluzione più semplice è un quarto di circonferenza di centro $(-4,4)$ e raggio 4 metri, che parte da $A$ in direzione est e arriva in $B$ in direzione nord. La curvatura è costante, $1/4$ per metro, e l'accelerazione laterale vale $2{,}25/4\approx0{,}56$ metri al secondo quadrato, sotto il primo limite. La piegatrice dei binari lavora con curve di Bézier, e Domitilla ricorda che una curva polinomiale non traccia mai esattamente un arco di cerchio; con i controlli $A$, l'angolo $(0,0)$ e $B$, e i pesi 1, $1/\sqrt2$ e 1, la curva di Bézier razionale lo traccia invece esattamente.

Il problema sta all'ingresso. Sul rettilineo la curvatura è zero, sull'arco è $1/4$, e nel punto $A$ l'accelerazione laterale salta da 0 a 0,56, quasi il doppio del salto consentito. Un carrello che entra nella curva riceve una spinta improvvisa. È lo stesso difetto che i costruttori di ferrovie conoscono da molto tempo, e che correggono con tratti di raccordo in cui la curvatura cresce gradualmente.

## Seconda soluzione: le cubiche {#cubiche}

Tarquinio prova le cubiche di Bézier con controlli $P_0=A=(-4,0)$, $P_1=(-4+k,0)$, $P_2=(0,4-k)$ e $P_3=B=(0,4)$. I primi due controlli stanno sul prolungamento del primo binario e gli ultimi due su quello del secondo, quindi la curva è tangente ai due rettilinei per ogni valore di $k$ fra 0 e 4: le tangenti agli estremi sono date dal primo e dall'ultimo lato del poligono di controllo. La curva è simmetrica rispetto alla bisettrice, e il punto centrale, per $t=1/2$, è
$$\tfrac18P_0+\tfrac38P_1+\tfrac38P_2+\tfrac18P_3,$$
con i pesi di Bernstein di grado tre.

Domitilla ricava dalla derivata seconda la curvatura nel primo estremo:
$$\kappa(0)=\frac23\,\frac{|(P_1-P_0)\times(P_2-P_1)|}{|P_1-P_0|^3}=\frac23\,\frac{4-k}{k^2}.$$
Il prodotto vettoriale misura quanto il secondo lato del poligono si discosta dalla direzione del primo. Con $k\approx2{,}21$ la curvatura agli estremi è circa 0,245 e la curva si scosta dal quarto di cerchio di raggio 4 per al più un millimetro: è la cubica che i disegnatori usano per imitare un arco, e ne eredita il difetto all'ingresso. Con $k=4$ i due controlli centrali coincidono con l'angolo, il secondo lato del poligono ha lunghezza nulla e la curvatura agli estremi è zero: l'ingresso è perfetto.

La classe calcola al computer anche la curvatura massima, che si raggiunge al centro della curva, e riassume i risultati in una tabella, con le accelerazioni laterali a 1,5 metri al secondo.

| curva | curvatura all'ingresso (1/m) | curvatura massima (1/m) | salto all'ingresso (m/s²) | accelerazione massima (m/s²) |
|---|---|---|---|---|
| arco di cerchio | 0,250 | 0,250 | 0,56 | 0,56 |
| cubica, $k=2{,}21$ | 0,245 | 0,252 | 0,55 | 0,57 |
| cubica, $k=3$ | 0,074 | 0,453 | 0,17 | 1,02 |
| cubica, $k=3{,}5$ | 0,027 | 0,652 | 0,06 | 1,47 |
| cubica, $k=4$ | 0 | 0,943 | 0 | 2,12 |

## Un compromesso {#decisione}

La tabella mostra il compromesso. Spostare i controlli verso l'angolo rende l'ingresso più dolce, e insieme stringe la curva al centro: il binario si avvicina all'angolo, il raggio di curvatura minimo scende da 4 metri a poco più di un metro, e l'accelerazione al centro cresce. Nessuna curva fra $A$ e $B$ può avere insieme curvatura nulla agli estremi e curvatura piccola dappertutto, perché la direzione deve comunque girare di un angolo retto in uno spazio limitato. L'arco di cerchio e la cubica che lo imita violano il limite sul salto; la cubica con $k=4$ viola il limite sull'accelerazione massima. Le cubiche con $k=3$ e $k=3{,}5$ rispettano entrambi i limiti, la seconda con un margine minimo sull'accelerazione.

Tarquinio sceglie $k=3$: il salto all'ingresso è poco più della metà del consentito, l'accelerazione massima due terzi del limite. Il punto centrale della curva, con i pesi di Bernstein $\tfrac18$, $\tfrac38$, $\tfrac38$ e $\tfrac18$ applicati ai controlli $(-4,0)$, $(-1,0)$, $(0,1)$ e $(0,4)$, è $(-0{,}875;0{,}875)$, a circa 1,24 metri dall'angolo, e la galleria è abbastanza larga da contenerla. Gisella controlla la simmetria: la trasformazione $(x,y)\mapsto(-y,-x)$, la riflessione nella bisettrice $y=-x$ dell'angolo fra le gallerie, scambia i controlli a due a due, e la curva coincide con la propria immagine. Per la piegatrice Domitilla suggerisce di suddividere la cubica con l'algoritmo di de Casteljau in otto tratti, ciascuno con il suo poligono di controllo vicino all'arco: i tratti riproducono esattamente la stessa curva, e la macchina guida l'utensile lungo poligoni che la seguono da vicino.

## Che cosa il disegno non dice {#limiti}

Gisella osserva che un disegnatore, guardando le cinque curve, sceglierebbe forse l'arco di cerchio, la più elegante. Domitilla ricorda che una curva liscia sul foglio può nascondere un salto di curvatura, e che una curva può avere la tangente continua e la curvatura discontinua. Per un binario conta la curvatura, perché è la curvatura a decidere la spinta sul carico. Conta anche il modo di percorrere la curva: se i carrelli rallentassero a 1 metro al secondo nella curva, le accelerazioni si ridurrebbero a meno della metà e anche l'arco di cerchio rispetterebbe il regolamento. Tarquinio preferisce non affidarsi alla disciplina dei conducenti, e tiene la curva che funziona alla velocità normale.

## Domande di controllo {#controllo}

::: esercizio Il punto centrale [base]
Calcola il punto centrale della cubica con $k=4$, i cui controlli sono $(-4,0)$, $(0,0)$, $(0,0)$ e $(0,4)$, e la sua distanza dall'angolo.
>>> soluzione
$\tfrac18(-4,0)+\tfrac68(0,0)+\tfrac18(0,4)=(-0{,}5;0{,}5)$, a circa 0,71 metri dall'angolo.
:::

::: esercizio La curvatura all'ingresso [medio]
Con la formula $\kappa(0)=\frac23(4-k)/k^2$, quale valore di $k$ dà una curvatura all'ingresso di 0,1 per metro?
>>> soluzione
Serve $\frac23(4-k)=0{,}1k^2$, cioè $0{,}1k^2+\frac23k-\frac83=0$, ovvero $3k^2+20k-80=0$, con radice positiva $k=(-20+\sqrt{1360})/6\approx2{,}81$.
:::

::: esercizio Una velocità più bassa [medio]
A quale velocità massima l'arco di cerchio rispetterebbe il limite di 0,3 metri al secondo quadrato sul salto all'ingresso?
>>> soluzione
Serve $v^2\cdot\frac14\le0{,}3$, cioè $v^2\le1{,}2$ e $v\le1{,}10$ metri al secondo circa.
:::
