---
id: m01
titolo: Lati da aree
sottotitolo: Capitolo di campo nella colonia sigillata, dove ogni modulo abitativo si progetta partendo dalla superficie che deve offrire, per imparare che cos'è la radice quadrata e quella di indice qualsiasi, perché l'indice pari pone una condizione sul radicando e perché la radice di un quadrato è un valore assoluto
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: radice quadrata e radice n-esima; indice pari e indice dispari; dominio di un radicale; radice di un quadrato e valore assoluto; numeri irrazionali
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafo «Indice pari e indice dispari»; unità «Radicali» del percorso guidato
c-l50: sqrt(50)
c-l72: cbrt(72)
c-pk: pPa/1000
---
## Un modulo da cinquanta metri quadrati {#modulo}

La colonia {{colonia}} vive sul fondo di un canyon, in moduli sigillati collegati da gallerie. Fuori l'aria ha una pressione di circa {{pk|1}} chilopascal, poco più di un centesimo di quella terrestre, e il suolo arriva in media a {{Tc|0}} gradi: ogni metro quadrato abitabile va chiuso, pressurizzato e riscaldato. Quando la scuola ha chiesto un'aula nuova, il consiglio ha concesso cinquanta metri quadrati, e Tiziano Ravizza, il topografo, deve progettare un modulo a pianta quadrata con quella superficie.

L'insegnante Elena Castagnola trasforma la richiesta in una lezione. Se il lato del quadrato misura $\ell$ metri, l'area è $\ell^2$, e la condizione è $\ell^2=50$. Per trovare il lato bisogna risalire dall'area alla lunghezza, cioè eseguire l'operazione inversa dell'elevamento al quadrato. Quell'operazione si chiama estrazione di radice quadrata, e il lato cercato si scrive
$$\ell=\sqrt{50}\approx{{l50|2}}\ \text{m}.$$
Tiziano annota il valore approssimato per tagliare le lamiere, ma Elena chiede alla classe di tenere anche la scrittura esatta, $\sqrt{50}$, che dice da dove viene quel numero.

## La radice quadrata {#quadrata}

Per un numero $a\ge0$, la radice quadrata $\sqrt a$ è l'unico numero non negativo il cui quadrato vale $a$. Il simbolo indica sempre il valore positivo o nullo, e quindi $\sqrt{25}=5$, anche se $(-5)^2=25$. È una convenzione, scelta perché un simbolo deve indicare un solo numero. La distinzione è importante. L'equazione $x^2=25$ ha due soluzioni, $5$ e $-5$, mentre il simbolo $\sqrt{25}$ indica un solo numero, 5. Si scrive quindi
$$x^2=25\iff x=\sqrt{25}\ \text{oppure}\ x=-\sqrt{25},$$
spesso abbreviato in $x=\pm5$. Il lato del modulo, che è una lunghezza, prende la soluzione positiva.

Per $a<0$ manca una radice quadrata reale, perché nessun numero reale ha quadrato negativo; infatti $3^2=9$ e $(-3)^2=9$, sempre positivi, e $0^2=0$. Un'espressione come $\sqrt{-4}$ non è un numero reale. Diventerà un numero soltanto con i numeri complessi, che si incontrano su un altro pianeta del percorso.

::: figura calcolo-math-c03
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,262.42,552,262.42],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[295.0,284,295.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,296.42],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[304.0,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[110.91,262.42,110.91,267.42],"c":"ax"},{"t":"text","p":[110.91,281.42],"s":"−5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[479.09,262.42,479.09,267.42],"c":"ax"},{"t":"text","p":[479.09,281.42],"s":"5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[290.0,203.81,295.0,203.81],"c":"ax"},{"t":"text","p":[286.0,207.81],"s":"10","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[66.73,37.14],[71.8,47.04],[76.87,56.72],[81.95,66.18],[87.02,75.41],[92.09,84.42],[97.16,93.21],[102.24,101.78],[107.31,110.12],[112.38,118.24],[117.45,126.14],[122.53,133.82],[127.6,141.27],[132.67,148.5],[137.75,155.51],[142.82,162.3],[147.89,168.86],[152.96,175.2],[158.04,181.32],[163.11,187.22],[168.18,192.89],[173.25,198.34],[178.33,203.57],[183.4,208.57],[188.47,213.36],[193.55,217.92],[198.62,222.26],[203.69,226.37],[208.76,230.27],[213.84,233.94],[218.91,237.39],[223.98,240.61],[229.05,243.62],[234.13,246.4],[239.2,248.96],[244.27,251.29],[249.35,253.41],[254.42,255.3],[259.49,256.97],[264.56,258.41],[269.64,259.64],[274.71,260.64],[279.78,261.42],[284.85,261.97],[289.93,262.31],[295.0,262.42],[300.07,262.31],[305.15,261.97],[310.22,261.42],[315.29,260.64],[320.36,259.64],[325.44,258.41],[330.51,256.97],[335.58,255.3],[340.65,253.41],[345.73,251.29],[350.8,248.96],[355.87,246.4],[360.95,243.62],[366.02,240.61],[371.09,237.39],[376.16,233.94],[381.24,230.27],[386.31,226.37],[391.38,222.26],[396.45,217.92],[401.53,213.36],[406.6,208.57],[411.67,203.57],[416.75,198.34],[421.82,192.89],[426.89,187.22],[431.96,181.32],[437.04,175.2],[442.11,168.86],[447.18,162.3],[452.25,155.51],[457.33,148.5],[462.4,141.27],[467.47,133.82],[472.55,126.14],[477.62,118.24],[482.69,110.12],[487.76,101.78],[492.84,93.21],[497.91,84.42],[502.98,75.41],[508.05,66.18],[513.13,56.72],[518.2,47.04],[523.27,37.14]],"c":"force2","w":2.4},{"t":"poly","pts":[[52.0,115.91],[538.0,115.91]],"c":"force","w":2,"dash":1},{"t":"text","p":[530.64,107.91],"s":"y = 25","c":"force","size":13,"a":"end"},{"t":"text","p":[491.18,51.44],"s":"y = x²","c":"force2","size":13,"a":"end"},{"t":"poly","pts":[[110.91,262.42],[110.91,115.91]],"c":"force3","w":1.6,"dash":1},{"t":"circle","p":[110.91,115.91,4.5],"c":"force3"},{"t":"poly","pts":[[479.09,262.42],[479.09,115.91]],"c":"force3","w":1.6,"dash":1},{"t":"circle","p":[479.09,115.91,4.5],"c":"force3"},{"t":"text","p":[471.09,252.42],"s":"√25 = 5","c":"force3","size":13,"a":"end"},{"t":"text","p":[118.91,252.42],"s":"−√25 = −5","c":"force3","size":13,"a":"start"}]}
---
L'equazione $x^2=25$ ha due soluzioni, $5$ e $-5$, perché la retta $y=25$ incontra la parabola in due punti. Il simbolo $\sqrt{25}$ indica soltanto quella positiva.
:::

## Le radici di indice qualsiasi {#indice}

Accanto alla radice quadrata ci sono la radice cubica, la radice quarta e così via. Per un intero $n\ge2$, la radice $n$-esima di $a$, scritta $\sqrt[n]{a}$, è il numero la cui potenza $n$-esima vale $a$. Il numero $n$ si chiama indice, $a$ radicando. Il comportamento dipende dalla parità dell'indice.

Con indice pari, come per la radice quadrata, la radice esiste soltanto per $a\ge0$ e si sceglie il valore positivo o nullo, per esempio $\sqrt[4]{16}=2$, mentre $\sqrt[4]{-16}$ non esiste fra i reali, perché ogni potenza quarta è non negativa.

Con indice dispari la radice esiste per ogni numero reale ed è unica, con lo stesso segno del radicando: $\sqrt[3]{27}=3$ e $\sqrt[3]{-8}=-2$, perché $(-2)^3=-8$. Una potenza dispari di un numero negativo è negativa, e quindi ogni numero negativo ha la sua radice cubica negativa.

Nella colonia la radice cubica serve per i serbatoi. Agata Morosini, che dirige la produzione del vetro alla miniera di silicati, deve costruire un serbatoio cubico da 72 metri cubi per l'acqua di raffreddamento dei forni. Il vetro e i semiconduttori della colonia nascono dai silicati estratti a poche centinaia di metri dalla base, e i forni consumano più acqua di qualsiasi altro impianto. Lo spigolo misura
$$s=\sqrt[3]{72}\approx{{l72|2}}\ \text{m},$$
poco più di quattro metri, perché $4^3=64$ e $5^3=125$.

## Il dominio di un radicale {#dominio}

Quando nel radicando compare una variabile, la prima domanda riguarda i valori ammessi. Per $\sqrt{3-2x}$, con indice pari, serve $3-2x\ge0$. Sottraendo 3 e dividendo per $-2$, cosa che inverte il verso della disuguaglianza, si ottiene $x\le\tfrac32$. Il dominio dell'espressione è l'intervallo $\left(-\infty,\tfrac32\right]$. Per $\sqrt[3]{3-2x}$, con indice dispari, il dominio è invece tutto l'insieme dei reali.

Il dominio precede il calcolo. Elena lo ripete ogni volta: un'espressione con un radicale di indice pari è definita soltanto dove il radicando è non negativo, e quella condizione va scritta prima di qualsiasi trasformazione, perché le trasformazioni successive possono nasconderla. Nella progettazione della colonia la condizione ha un significato concreto: un'area negativa non esiste, e un lato calcolato da un'area negativa non ha senso.

## La radice di un quadrato {#assoluto}

Che cosa vale $\sqrt{x^2}$? La tentazione è rispondere $x$, perché la radice sembra annullare il quadrato. Con $x=-3$, però, $\sqrt{(-3)^2}=\sqrt9=3$ invece di $-3$. La radice quadrata dà sempre un valore non negativo, e quindi
$$\sqrt{x^2}=|x|,$$
dove $|x|$, il valore assoluto, vale $x$ se $x\ge0$ e $-x$ se $x<0$. Il valore assoluto rappresenta la distanza di $x$ da zero sulla retta dei numeri. Per l'indice dispari la situazione è diversa: $\sqrt[3]{x^3}=x$ per ogni $x$, perché la radice cubica conserva il segno.

Nora Buscaglia, la studentessa più scettica della classe, prova con un caso: $\sqrt{(x-2)^2}$ vale $|x-2|$, cioè $x-2$ se $x\ge2$ e $2-x$ se $x<2$. Per $x=0$ dà 2, mentre scrivere $x-2$ senza condizioni avrebbe dato $-2$, un numero negativo che una radice quadrata non può produrre.

## Radici che non finiscono {#irrazionali}

Tiziano deve tagliare il lato del modulo, e la calcolatrice mostra $\sqrt{50}\approx7{,}0710678\dots$, con cifre che continuano senza ripetersi. Non è un difetto della calcolatrice. Molte radici quadrate di interi sono numeri irrazionali, cioè numeri privi di una scrittura come rapporto di due interi; la loro scrittura decimale è infinita e non periodica. La radice quadrata di un intero positivo è razionale soltanto se l'intero è un quadrato perfetto, come 1, 4, 9, 16, 25; in tutti gli altri casi è irrazionale. Il modulo dedicato alle dimostrazioni prova un caso di questo fatto.

Per il cantiere bastano tre cifre decimali, e Tiziano taglia le lamiere a 7,071 metri. La scrittura esatta $\sqrt{50}$ resta però utile, perché permette calcoli successivi senza accumulare errori: il quadrato di $\sqrt{50}$ è esattamente 50, mentre il quadrato di 7,071 è 49,999041. Nei calcoli intermedi conviene tenere i radicali, e approssimare soltanto alla fine. Tiziano aggiunge una regola del cantiere: l'approssimazione si sceglie in base all'uso. Per una lamiera che verrà saldata, 7,071 metri arrotondati per difetto lasciano una fessura di meno di un decimo di millimetro, che la saldatura riempie; per una guarnizione che deve premere sul bordo, conviene arrotondare per eccesso, a 7,072 metri, e rifilare. Lo stesso numero irrazionale diventa due numeri diversi, entrambi corretti, secondo che serva un pezzo un po' più corto o un po' più lungo del valore esatto. Elena aggiunge che, in matematica, la scelta va sempre dichiarata, con il simbolo $\approx$ e con il numero di cifre, perché chi legge deve sapere quanto il valore scritto può differire da quello vero.

## Raddoppiare l'aula {#scala}

Due anni dopo, la scuola chiede di raddoppiare l'aula, portandola a cento metri quadrati. Nora propone di raddoppiare il lato. Tiziano le mostra che così l'area quadruplicherebbe: un quadrato di lato doppio contiene quattro quadrati uguali a quello iniziale. Per raddoppiare l'area il lato deve crescere di un fattore $\sqrt2$:
$$\sqrt{100}=\sqrt{2\cdot50}=\sqrt2\cdot\sqrt{50}\approx1{,}414\cdot7{,}071\approx10.$$
In generale, se l'area di una figura si moltiplica per un fattore $k$ conservando la forma, le lunghezze si moltiplicano per $\sqrt k$; se si moltiplica il volume di un solido per $k$, gli spigoli si moltiplicano per $\sqrt[3]k$. Per raddoppiare il serbatoio di Agata, da 72 a 144 metri cubi, lo spigolo deve crescere di circa il 26%, perché $\sqrt[3]2\approx1{,}26$. Queste leggi di scala spiegano perché le radici compaiono ovunque si passi da aree e volumi a lunghezze, e il modulo sulle leggi di scala ne mostra le conseguenze per gli alberi e gli animali.

## Radici nelle formule del pianeta {#formule}

Anche le formule della fisica della colonia sono piene di radici, perché molte grandezze nascono da un quadrato. La velocità minima con cui un oggetto lanciato dal suolo sfugge alla gravità del pianeta, la velocità di fuga, vale $\sqrt{2GM/R}$, e qui è circa {{vesc|1}} chilometri al secondo. Il tempo che un sasso impiega a cadere da un'altezza $h$, senza aria che lo freni, vale $\sqrt{2h/g}$: da una parete di 20 metri, con la gravità del pianeta, circa due secondi. In entrambi i casi la grandezza cercata compare al quadrato in una relazione più semplice, quella fra energia e velocità o quella fra distanza e tempo, e per ricavarla bisogna estrarre una radice.

## Che cosa resta {#bilancio}

La radice quadrata di un numero non negativo è il numero non negativo che, elevato al quadrato, lo restituisce; la radice di indice pari richiede un radicando non negativo, quella di indice dispari esiste sempre e conserva il segno. Il dominio di un'espressione con radicali si scrive prima del calcolo. La radice di un quadrato è il valore assoluto. Molte radici sono irrazionali, e conviene approssimarle soltanto alla fine. L'aula nuova di {{colonia}} viene montata con un lato di 7,071 metri, e sulla porta la classe scrive, a pennarello, $\sqrt{50}$.

## Domande di controllo {#controllo}

::: esercizio Esiste o no [base]
Quali di queste espressioni sono numeri reali? $\sqrt{-9}$, $\sqrt[3]{-27}$, $\sqrt[4]{0}$, $-\sqrt{9}$. Calcola quelle che lo sono.
>>> soluzione
$\sqrt{-9}$ non è reale, perché l'indice è pari e il radicando negativo. $\sqrt[3]{-27}=-3$, perché l'indice dispari ammette radicandi negativi. $\sqrt[4]{0}=0$. $-\sqrt9=-3$: qui il segno meno sta fuori dalla radice, che vale 3, e quindi l'espressione è reale e negativa. Chi confonde $-\sqrt9$ con $\sqrt{-9}$ scambia un numero reale con uno che non esiste.
:::

::: esercizio Il dominio [base]
Trova il dominio di $\sqrt{2x+6}$ e di $\sqrt[5]{2x+6}$.
>>> soluzione
Per la radice quadrata serve $2x+6\ge0$, cioè $x\ge-3$: il dominio è $[-3,+\infty)$. Per la radice quinta, con indice dispari, il dominio è tutto $\mathbb{R}$. La stessa espressione sotto radice dà domini diversi secondo la parità dell'indice.
:::

::: esercizio Radice di un quadrato [base]
Scrivi $\sqrt{(x+1)^2}$ senza radicali, distinguendo i casi, e calcolane il valore per $x=-4$.
>>> soluzione
$\sqrt{(x+1)^2}=|x+1|$, cioè $x+1$ se $x\ge-1$ e $-x-1$ se $x<-1$. Per $x=-4$ vale $|-3|=3$. Scrivere $x+1$ senza distinguere i casi darebbe $-3$, un numero negativo, mentre una radice quadrata non è mai negativa.
:::
