---
id: m02
titolo: La luce delle serre di Riis
sottotitolo: Capitolo di campo nelle serre della colonia, dove la curva della luce naturale va spostata, riflessa e compressa per programmare le lampade, per imparare i grafici delle funzioni elementari, la crescita e la decrescenza, le funzioni pari e dispari, le traslazioni, le riflessioni e le dilatazioni
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:serre
concetti: funzioni elementari; crescita e decrescenza; funzioni pari e dispari; traslazioni e riflessioni; dilatazioni
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Grafici delle funzioni elementari» e «Crescita, simmetrie e trasformazioni», con il sottoparagrafo «Confrontare simmetrie e monotonia»; unità «Funzioni» del percorso guidato
c-D: dayH/4
c-kc: 24/dayH
c-u1: 1-1/pow(dayH/4,2)
---
## Le lampade delle serre {#serre}

Nelle Domus vitreae Riis tre coltivatori producono una parte del cibo di {{colonia}}. La stella, una nana arancione, manda sul pianeta {{flux|2}} volte la luce che il Sole manda sulla Terra, e lampade a luce rossa e blu integrano quella che manca. Il programma che accende le lampade è vecchio, e Ginevra Salimbeni deve riscriverlo. Le serve una funzione che descriva la luce naturale nel corso della giornata, e una seconda funzione, ricavata dalla prima, che dica alle lampade quanta luce aggiungere.

Il giorno del pianeta dura circa {{dayH|1}} ore. Intorno all'equinozio la luce dura circa metà del giorno, e la stella resta sopra l'orizzonte per circa $2D$ ore, con $D\approx{{D|2}}$. Ginevra misura il tempo $t$ in ore a partire dal mezzogiorno locale, l'istante in cui la stella è più alta, e descrive la luce come frazione del valore massimo con una parabola:
$$u(t)=1-\frac{t^2}{D^2},\qquad -D\le t\le D.$$
La luce vale 1 a mezzogiorno e si annulla all'alba, $t=-D$, e al tramonto, $t=D$. La forma vera dipende dall'atmosfera e dalla latitudine, e la parabola è un modello semplice, sufficiente per il programma.

Benedetta Marangoni porta la classe nelle serre, e Tobia Ranuzzi riconosce subito la forma: è la parabola $y=x^2$ capovolta e allargata. Per capire come Ginevra ottiene le sue curve, la classe passa in rassegna le forme di base.

## Un catalogo di forme {#forme}

Alcune funzioni ritornano così spesso da meritare un nome, e conoscere il loro grafico permette di disegnarne molte altre.

1. La funzione costante $y=c$ ha per grafico una retta orizzontale.
2. La funzione affine $y=mx+q$ ha per grafico una retta, e varia in modo costante: a ogni aumento unitario di $x$ corrisponde una variazione $m$ di $y$.
3. Il quadrato $y=x^2$ ha un minimo nell'origine ed è simmetrico rispetto all'asse $y$.
4. Il cubo $y=x^3$ cresce su tutto $\mathbb R$ ed è simmetrico rispetto all'origine.
5. Il valore assoluto $y=|x|$ unisce due semirette e misura la distanza da zero.
6. La radice $y=\sqrt x$ ha dominio $[0;+\infty)$, parte da zero e cresce sempre più lentamente.
7. Il reciproco $y=1/x$ ha dominio $\mathbb R\setminus\{0\}$ e due rami; gli assi sono i suoi asintoti.
8. L'esponenziale $y=a^x$, con $a>0$ e $a\neq1$, è sempre positiva; il logaritmo $y=\log_a x$ ha dominio $(0;+\infty)$, e le due curve sono simmetriche rispetto alla bisettrice $y=x$.

Tobia osserva che quadrato e valore assoluto hanno la stessa simmetria e lo stesso minimo, e differiscono nella forma: il valore assoluto ha una punta nell'origine, il quadrato una curva liscia. Cubo e reciproco sono entrambi simmetrici rispetto all'origine, ma il primo è definito e crescente ovunque, mentre il secondo manca in zero e decresce separatamente sui due rami.

## Crescere e decrescere {#crescita}

Una funzione è crescente su un intervallo se, presi due ingressi $x_1<x_2$ nell'intervallo, risulta $f(x_1)\le f(x_2)$; è strettamente crescente se la disuguaglianza fra le uscite è stretta. Le definizioni di decrescenza invertono l'ordine delle uscite. Una funzione costante soddisfa la definizione di crescita nel senso largo, perché restituisce uscite uguali.

La parola «dove» è essenziale. Il quadrato decresce su $(-\infty;0]$ e cresce su $[0;+\infty)$; su tutto $\mathbb R$ non è né crescente né decrescente. La luce della serra cresce dall'alba a mezzogiorno, cioè su $[-D;0]$, e decresce da mezzogiorno al tramonto. Tobia verifica la decrescenza nel pomeriggio con la definizione: se $0\le t_1<t_2\le D$, allora $t_1^2<t_2^2$ e quindi $u(t_1)>u(t_2)$.

## Pari e dispari {#simmetrie}

Una funzione è pari se il suo dominio è simmetrico rispetto a zero e $f(-x)=f(x)$ per ogni $x$: il grafico è simmetrico rispetto all'asse $y$. È dispari se $f(-x)=-f(x)$: il grafico è simmetrico rispetto all'origine. Il quadrato è pari, il cubo dispari, e $x^2+x$ è priva di entrambe le simmetrie: per $x=1$ vale 2, per $x=-1$ vale 0, e 0 è diverso sia da 2 sia da $-2$.

La luce della serra è pari: $u(-t)=1-(-t)^2/D^2=u(t)$. Un'ora prima di mezzogiorno arriva la stessa luce di un'ora dopo. Benedetta ricorda di controllare prima il dominio: la funzione $x^2$ ristretta a $[0;5]$ ha un dominio asimmetrico, e la domanda sulla parità perde senso.

## Spostare una curva {#traslazioni}

Il programma delle lampade usa l'orologio della colonia, e il mezzogiorno locale delle serre, in questa stagione, cade all'ora $t_0$ di quell'orologio. Se $s$ è l'ora segnata dall'orologio, le ore trascorse dal mezzogiorno sono $s-t_0$, e la luce è
$$L(s)=u(s-t_0).$$
Il grafico di $u(s-t_0)$ è quello di $u$ spostato di $t_0$ verso destra. Tobia teme di sbagliare il verso, perché nella formula compare un segno meno. Benedetta suggerisce di seguire un punto: il massimo di $u$ sta in $t=0$, e quello di $L$ dove $s-t_0=0$, cioè in $s=t_0$. Il punto $(0;1)$ diventa $(t_0;1)$, spostato a destra.

Le regole generali sono quattro. Il grafico di $f(x)+k$ è quello di $f$ traslato verticalmente di $k$; quello di $f(x-h)$ è traslato orizzontalmente di $h$, a destra se $h>0$. Il grafico di $-f(x)$ è il riflesso di quello di $f$ rispetto all'asse $x$; quello di $f(-x)$ è il riflesso rispetto all'asse $y$. Per esempio $(x-2)^2+1$ è la parabola $y=x^2$ spostata di due unità a destra e di una in alto, con minimo 1 in $x=2$.

::: figura calcolo-math-c08
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,258.4,552,258.4],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[222.76,284,222.76,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,292.4],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[231.76,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[91.41,258.4,91.41,263.4],"c":"ax"},{"t":"text","p":[91.41,277.4],"s":"−2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[157.08,258.4,157.08,263.4],"c":"ax"},{"t":"text","p":[157.08,277.4],"s":"−1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[288.43,258.4,288.43,263.4],"c":"ax"},{"t":"text","p":[288.43,277.4],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[354.11,258.4,354.11,263.4],"c":"ax"},{"t":"text","p":[354.11,277.4],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[419.78,258.4,419.78,263.4],"c":"ax"},{"t":"text","p":[419.78,277.4],"s":"3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[485.46,258.4,485.46,263.4],"c":"ax"},{"t":"text","p":[485.46,277.4],"s":"4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[217.76,186.4,222.76,186.4],"c":"ax"},{"t":"text","p":[213.76,190.4],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[217.76,114.4,222.76,114.4],"c":"ax"},{"t":"text","p":[213.76,118.4],"s":"4","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[61.85,42.31],[65.43,51.81],[69.0,61.09],[72.58,70.16],[76.15,79.02],[79.73,87.66],[83.31,96.09],[86.88,104.31],[90.46,112.31],[94.03,120.1],[97.61,127.68],[101.18,135.04],[104.76,142.19],[108.34,149.13],[111.91,155.85],[115.49,162.36],[119.06,168.66],[122.64,174.74],[126.21,180.61],[129.79,186.26],[133.36,191.71],[136.94,196.93],[140.52,201.95],[144.09,206.75],[147.67,211.34],[151.24,215.72],[154.82,219.88],[158.39,223.83],[161.97,227.56],[165.55,231.08],[169.12,234.39],[172.7,237.48],[176.27,240.37],[179.85,243.03],[183.42,245.49],[187.0,247.73],[190.58,249.76],[194.15,251.57],[197.73,253.17],[201.3,254.56],[204.88,255.73],[208.45,256.69],[212.03,257.44],[215.61,257.97],[219.18,258.29],[222.76,258.4],[226.33,258.29],[229.91,257.97],[233.48,257.44],[237.06,256.69],[240.64,255.73],[244.21,254.56],[247.79,253.17],[251.36,251.57],[254.94,249.76],[258.51,247.73],[262.09,245.49],[265.66,243.03],[269.24,240.37],[272.82,237.48],[276.39,234.39],[279.97,231.08],[283.54,227.56],[287.12,223.83],[290.69,219.88],[294.27,215.72],[297.85,211.34],[301.42,206.75],[305.0,201.95],[308.57,196.93],[312.15,191.71],[315.72,186.26],[319.3,180.61],[322.88,174.74],[326.45,168.66],[330.03,162.36],[333.6,155.85],[337.18,149.13],[340.75,142.19],[344.33,135.04],[347.91,127.68],[351.48,120.1],[355.06,112.31],[358.63,104.31],[362.21,96.09],[365.78,87.66],[369.36,79.02],[372.94,70.16],[376.51,61.09],[380.09,51.81],[383.66,42.31]],"c":"force2","w":2.4},{"t":"poly","pts":[[206.34,40.15],[209.62,48.16],[212.91,55.99],[216.19,63.64],[219.47,71.11],[222.76,78.4],[226.04,85.51],[229.32,92.44],[232.61,99.19],[235.89,105.76],[239.18,112.15],[242.46,118.36],[245.74,124.39],[249.03,130.24],[252.31,135.91],[255.59,141.4],[258.88,146.71],[262.16,151.84],[265.45,156.79],[268.73,161.56],[272.01,166.15],[275.3,170.56],[278.58,174.79],[281.86,178.84],[285.15,182.71],[288.43,186.4],[291.72,189.91],[295.0,193.24],[298.28,196.39],[301.57,199.36],[304.85,202.15],[308.14,204.76],[311.42,207.19],[314.7,209.44],[317.99,211.51],[321.27,213.4],[324.55,215.11],[327.84,216.64],[331.12,217.99],[334.41,219.16],[337.69,220.15],[340.97,220.96],[344.26,221.59],[347.54,222.04],[350.82,222.31],[354.11,222.4],[357.39,222.31],[360.68,222.04],[363.96,221.59],[367.24,220.96],[370.53,220.15],[373.81,219.16],[377.09,217.99],[380.38,216.64],[383.66,215.11],[386.95,213.4],[390.23,211.51],[393.51,209.44],[396.8,207.19],[400.08,204.76],[403.36,202.15],[406.65,199.36],[409.93,196.39],[413.22,193.24],[416.5,189.91],[419.78,186.4],[423.07,182.71],[426.35,178.84],[429.64,174.79],[432.92,170.56],[436.2,166.15],[439.49,161.56],[442.77,156.79],[446.05,151.84],[449.34,146.71],[452.62,141.4],[455.91,135.91],[459.19,130.24],[462.47,124.39],[465.76,118.36],[469.04,112.15],[472.32,105.76],[475.61,99.19],[478.89,92.44],[482.18,85.51],[485.46,78.4],[488.74,71.11],[492.03,63.64],[495.31,55.99],[498.59,48.16],[501.88,40.15]],"c":"force","w":2.4},{"t":"arrow","p":[222.76,258.4,354.11,222.4],"c":"force3","w":2.4},{"t":"arrow","p":[157.08,222.4,288.43,186.4],"c":"force3","w":2.4},{"t":"arrow","p":[91.41,114.4,222.76,78.4],"c":"force3","w":2.4},{"t":"circle","p":[222.76,258.4,4.5],"c":"force2"},{"t":"circle","p":[354.11,222.4,4.5],"c":"force"},{"t":"text","p":[77.14,56.8],"s":"y = x²","c":"force2","size":13,"a":"start"},{"t":"text","p":[478.03,60.4],"s":"y = (x − 2)² + 1","c":"force","size":13,"a":"end"}]}
---
La parabola $y=x^2$ e la sua traslata $y=(x-2)^2+1$, due unità a destra e una in alto. Il vertice passa da $(0;0)$ a $(2;1)$, e ogni altro punto compie lo stesso spostamento.
:::

## Riflettere e dilatare {#dilatazioni}

Le lampade devono portare la luce totale a un livello costante $C$, scelto per le colture. La luce che manca è $C-L(s)$, cioè la curva della luce riflessa rispetto all'asse orizzontale, $-L(s)$, e poi traslata in alto di $C$. Il programma delle lampade è quindi
$$P(s)=C-u(s-t_0)\qquad\text{fra l'alba e il tramonto},$$
e vale $C$ di notte. A mezzogiorno le lampade danno il minimo, $C-1$; all'alba e al tramonto il massimo. Ginevra sceglie $C$ un poco maggiore di 1, così le lampade restano accese anche a mezzogiorno e la luce totale non scende mai sotto il livello richiesto.

Le dilatazioni cambiano la scala. Moltiplicare l'uscita, $a\,f(x)$, allunga il grafico in verticale di un fattore $a$; moltiplicare l'ingresso, $f(kx)$, lo comprime in orizzontale di un fattore $k$. Per il quadrato, il punto $(1;1)$ diventa $(1;2)$ con $2x^2$, e $(\tfrac12;1)$ con $(2x)^2=4x^2$: le due operazioni producono curve diverse.

Tobia trova un uso per entrambe. Un giorno terrestre all'equinozio ha circa dodici ore di luce, e una curva come quella di Ginevra sarebbe $u_T(t)=1-t^2/36$. Sul pianeta il giorno dura {{dayH|1}} ore, e la stessa forma si ottiene comprimendo la curva terrestre di un fattore $k=24/{{dayH|2}}\approx{{kc|2}}$: $u(t)=u_T(kt)$. Se poi si vuole confrontare la luce massima con quella terrestre, trascurando le differenze fra le atmosfere, si moltiplica per {{flux|2}}: la curva diventa ${{flux|2}}\,u(t)$, più bassa e più stretta di quella della Terra. La compressione orizzontale viene dalla rotazione del pianeta, la riduzione verticale dalla distanza e dalla luminosità della stella.

## Le curve delle altre stagioni {#stagioni}

L'anno del pianeta dura {{year|0}} giorni, e il suo asse è inclinato di circa venti gradi: nel corso dell'anno la durata della luce e l'altezza della stella a mezzogiorno cambiano. Ginevra non vuole scrivere un programma nuovo per ogni stagione, e cerca di ottenere le curve stagionali dalla curva dell'equinozio con due dilatazioni.

Supponiamo che in una settimana d'estate la luce duri 1,2 volte più a lungo e il massimo resti 1, e che in una settimana d'inverno la luce duri 0,8 volte e il massimo scenda a 0,7. La curva estiva è $u(t/1{,}2)$: dividere l'ingresso per 1,2 allarga il grafico in orizzontale dello stesso fattore, e l'alba si sposta da $-D$ a $-1{,}2D$. La curva invernale è $0{,}7\,u(t/0{,}8)$: il grafico si restringe in orizzontale e si abbassa in verticale. Tobia controlla con i punti: il massimo invernale è $0{,}7\,u(0)=0{,}7$, a mezzogiorno, e la luce si annulla dove $t/0{,}8=\pm D$, cioè in $t=\pm0{,}8D$.

L'ordine delle operazioni conta poco in questo caso, perché una dilatazione agisce sull'ingresso e l'altra sull'uscita. Diverso è il caso di una traslazione e di una dilatazione sullo stesso asse: $u(2(t-1))$ e $u(2t-1)$ sono curve diverse, con il massimo in $t=1$ nella prima e in $t=\tfrac12$ nella seconda. Seguendo il massimo, Tobia evita lo scambio.

## Un controllo con i punti {#controllo-punti}

Prima di caricare il programma, Ginevra controlla tre punti. All'alba, $s=t_0-D$, la luce è $u(-D)=0$ e le lampade danno $C$. A mezzogiorno, $s=t_0$, la luce è 1 e le lampade danno $C-1$. Un'ora dopo mezzogiorno la luce è $1-1/D^2\approx{{u1|2}}$, e le lampade danno $C$ meno questo valore. La simmetria del programma intorno a $t_0$ segue dalla parità di $u$, e dimezza i controlli: basta verificare il pomeriggio.

## Che cosa resta {#bilancio}

Le funzioni elementari hanno forme da riconoscere a colpo d'occhio, con domini, simmetrie e andamenti propri. La crescita e la decrescenza vanno dichiarate su un intervallo. Una funzione pari ha il grafico simmetrico rispetto all'asse $y$, una dispari rispetto all'origine, e il dominio deve essere simmetrico. Le trasformazioni riutilizzano un grafico noto: $f(x)+k$ e $f(x-h)$ traslano, $-f(x)$ e $f(-x)$ riflettono, $a\,f(x)$ e $f(kx)$ dilatano; per non sbagliare il verso conviene seguire un punto. Le curve delle stagioni nascono da quella dell'equinozio con due dilatazioni, una sull'ingresso e una sull'uscita. Il programma delle lampade di Riis è la curva della luce riflessa, traslata e spostata sull'orologio della colonia.

## Domande di controllo {#controllo}

::: esercizio Una traslazione [medio]
Descrivi il grafico di $f(x)=(x+3)^2-2$ a partire da quello di $y=x^2$ e trova il minimo.
>>> soluzione
$(x+3)^2=(x-(-3))^2$: la parabola si sposta di 3 unità a sinistra e di 2 in basso. Il minimo è $-2$, in $x=-3$. Il punto $(0;0)$ diventa $(-3;-2)$.
:::

::: esercizio Pari, dispari o nessuna delle due [medio]
Stabilisci se sono pari, dispari o nessuna delle due: $f(x)=x^4-3x^2$, $g(x)=x^3+x$, $h(x)=x^2-2x$.
>>> soluzione
$f(-x)=x^4-3x^2=f(x)$: pari. $g(-x)=-x^3-x=-g(x)$: dispari. $h(-x)=x^2+2x$, diversa sia da $h(x)$ sia da $-h(x)$: nessuna delle due.
:::

::: esercizio Uscita o ingresso [medio]
A partire da $f(x)=\sqrt x$, descrivi i grafici di $3\sqrt x$ e di $\sqrt{3x}$, seguendo il punto $(4;2)$.
>>> soluzione
$3\sqrt x$ allunga in verticale: $(4;2)$ diventa $(4;6)$. $\sqrt{3x}$ comprime in orizzontale di un fattore 3: l'uscita 2 si ottiene ora per $3x=4$, cioè $x=\tfrac43$, e il punto diventa $(\tfrac43;2)$.
:::
