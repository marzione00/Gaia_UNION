---
id: m01
titolo: Il fondale del porto
sottotitolo: Capitolo di campo sul fondale del porto della colonia, descritto da un polinomio di terzo grado, per collegare gli zeri ai fattori con il teorema del resto, dividere con la regola di Ruffini, riconoscere la molteplicità di uno zero e il cambiamento di segno che ne dipende, ricostruire un polinomio dai suoi zeri e leggere il comportamento lontano dal termine principale
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: zeri di un polinomio; teorema del resto; regola di Ruffini; fattorizzazione e zeri; molteplicità di uno zero; cambiamento di segno e parità della molteplicità; ricostruzione di un polinomio dai suoi zeri; termine principale e comportamento lontano
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Molteplicità e cambiamento di segno», ed esercizi svolti A.01, A.09 e A.10; capitolo «Algebra», paragrafi sulla divisione fra polinomi, il teorema del resto e la regola di Ruffini
---
## Un fondale da leggere {#fondale}

La colonia {{colonia}} è nata attorno a un porto naturale, e le sue chiatte portano il minerale delle miniere fino alle navette. Ogni stagione il fiume deposita sabbia alla foce, e il fondale cambia. Tiberio Sangalli, il ricercatore che studia l'erosione dei versanti e il trasporto dei sedimenti, ha misurato con lo scandaglio il fondale lungo una linea che parte dalla banchina e attraversa il canale fino al mare aperto. Ha riassunto le misure con una formula, e ha portato la formula alla scuola, dove Graziella Ingrassia, l'insegnante, chiede sempre per prima cosa dove un polinomio si annulla.

Lungo la linea, la distanza $x$ è misurata in centinaia di metri a partire da una boa, positiva verso il mare e negativa verso la banchina. La quota del fondo rispetto al livello dell'acqua con la bassa marea, in metri, è descritta nel tratto misurato da
$$h(x)=-\tfrac12\,x^3+\tfrac32\,x-1.$$
Dove $h$ è negativo il fondo è sott'acqua; dove è positivo il fondo emerge.

## Che cosa chiedere a un polinomio {#domande}

Ilde Vaccari, la studentessa che vuole sempre sapere se un risultato è l'unico, propone di disegnare il grafico punto per punto. Graziella suggerisce una strada più breve: trovare gli zeri, cioè i punti in cui $h$ vale zero, e capire come il polinomio si comporta vicino a ciascuno. Quelle poche informazioni, insieme al comportamento lontano dall'origine, bastano per l'andamento intero. Sul fondale gli zeri hanno un significato preciso: sono i punti in cui il fondo arriva esattamente al livello dell'acqua.

Conviene lavorare con il polinomio $P(x)=x^3-3x+2$, perché $h(x)=-\tfrac12P(x)$: moltiplicare per una costante diversa da zero lascia invariati gli zeri e scambia soltanto i segni, se la costante è negativa.

## Uno zero e il teorema del resto {#resto}

Ilde prova qualche valore semplice. $P(0)=2$, $P(1)=1-3+2=0$. Il numero 1 è uno zero.

Il teorema del resto collega gli zeri ai fattori. Dividendo un polinomio $P(x)$ per $x-r$ si ottengono un quoziente $Q(x)$ e un resto, che è un numero perché il divisore ha grado uno: $P(x)=(x-r)\,Q(x)+R$. Sostituendo $x=r$, il primo termine si annulla e resta $P(r)=R$. Il resto della divisione per $x-r$ è dunque il valore del polinomio in $r$. In particolare $r$ è uno zero se e solo se il resto è zero, cioè se $x-r$ divide $P(x)$ esattamente.

Poiché $P(1)=0$, il polinomio si scrive come $(x-1)$ per un polinomio di secondo grado.

## La divisione con Ruffini {#ruffini}

Il quoziente si trova con la regola di Ruffini, che divide per $x-r$ usando soltanto i coefficienti. Si scrivono i coefficienti di $P$ in ordine di grado decrescente, senza dimenticare quelli nulli: per $x^3+0\,x^2-3x+2$ sono 1, 0, $-3$, 2. Si abbassa il primo coefficiente; poi, a ogni passo, si moltiplica l'ultimo numero ottenuto per $r=1$ e lo si somma al coefficiente successivo.

| | 1 | 0 | $-3$ | 2 |
|---|---|---|---|---|
| $r=1$ | | 1 | 1 | $-2$ |
| | 1 | 1 | $-2$ | 0 |

L'ultima riga dà i coefficienti del quoziente, $x^2+x-2$, e il resto, 0, come previsto. Il quoziente si scompone a sua volta: due numeri con somma 1 e prodotto $-2$ sono 2 e $-1$, quindi $x^2+x-2=(x+2)(x-1)$. In tutto
$$P(x)=(x-1)^2\,(x+2).$$
Ilde verifica sviluppando: $(x-1)^2=x^2-2x+1$, e $(x^2-2x+1)(x+2)=x^3-3x+2$. Gli zeri sono 1 e $-2$. Non ce ne sono altri, perché un prodotto è zero soltanto se lo è uno dei fattori.

## Il resto come calcolatrice {#calcolo}

Ilde nota che la regola di Ruffini serve anche quando il resto non è zero. Dividendo $P$ per $x-2$, con gli stessi coefficienti 1, 0, $-3$, 2, si ottengono 1, 2, 1 e il resto 4: per il teorema del resto $P(2)=4$, e infatti $8-6+2=4$. La riga di Ruffini calcola il valore di un polinomio con una moltiplicazione e una somma per ogni coefficiente, ed è il modo più rapido per riempire una tabella di valori. Con $r=-2$ la stessa riga dà 1, $-2$, 1 e resto 0, e conferma lo zero già trovato.

C'è un limite al numero degli zeri. Ogni zero $r$ di un polinomio di grado $n$ fornisce un fattore $x-r$ e lascia un quoziente di grado $n-1$; gli zeri del polinomio sono $r$ e gli zeri del quoziente. Ripetendo il ragionamento, dopo $n$ zeri resta un quoziente di grado zero, cioè una costante diversa da zero, priva di zeri. Un polinomio di grado $n\ge1$ ha dunque al più $n$ zeri, contati con la loro molteplicità. Il polinomio del fondale, di terzo grado, ha già i suoi tre zeri, $-2$ e 1 contato due volte.

## La molteplicità {#molteplicita}

Il fattore $x-1$ compare due volte, il fattore $x+2$ una volta. Si dice che 1 è uno zero di molteplicità 2, o zero doppio, e $-2$ uno zero di molteplicità 1, o zero semplice. In generale, scrivere $P(x)=(x-a)^m\,Q(x)$ con $Q(a)\neq0$ significa che il fattore $x-a$ compare esattamente $m$ volte; la somma delle molteplicità degli zeri non supera il grado del polinomio.

## Attraversare o sfiorare {#segno}

La molteplicità decide come il grafico si comporta vicino allo zero. Vicino ad $a$, il fattore $Q(x)$ ha un valore diverso da zero e, essendo un polinomio, cambia di poco: mantiene il suo segno. Il segno del prodotto dipende quindi soltanto da $(x-a)^m$. Se $m$ è dispari, $(x-a)^m$ cambia segno passando da sinistra a destra di $a$, e il grafico attraversa l'asse. Se $m$ è pari, $(x-a)^m$ resta positivo da entrambe le parti, e il grafico tocca l'asse e torna dallo stesso lato.

Per $P(x)=(x-1)^2(x+2)$: vicino a $-2$ il segno cambia, vicino a 1 no. Per $h=-\tfrac12P$ i segni sono rovesciati. Sul fondale questo significa che in $x=-2$, duecento metri prima della boa, il fondo attraversa il livello dell'acqua: è la linea di riva, con la spiaggia emersa da una parte e il canale dall'altra. In $x=1$, cento metri oltre la boa, il fondo sale fino al livello dell'acqua e poi ridiscende: è una barra di sabbia che, con la bassa marea, arriva esattamente a fior d'acqua. Tiberio conferma: la barra è il punto più pericoloso per le chiatte, che devono aspettare l'alta marea per passarla.

## Il comportamento lontano {#lontano}

Lontano dall'origine conta il termine di grado più alto, il termine principale. Per $|x|$ grande, $x^3$ supera di molto $3x$ e 2, e $P(x)$ ha il segno di $x^3$: negativo a sinistra, positivo a destra. Per $h$, con il fattore $-\tfrac12$, il fondo sale sopra l'acqua verso la banchina e scende sempre più in basso verso il mare aperto.

Graziella avverte che il modello vale soltanto nel tratto misurato. Per $x=4$, quattrocento metri oltre la boa, la formula darebbe una profondità di 27 m, mentre Tiberio sa che il fondale si stabilizza intorno ai 12 m. Il termine principale descrive il polinomio, e il polinomio descrive il fondale soltanto dove i dati lo sostengono.

## Il quadro intero {#quadro}

Con gli zeri, le molteplicità e il termine principale, la classe disegna il grafico qualitativo di $h$. Verso la banchina, per $x<-2$, il fondo è emerso; in $x=-2$ attraversa il livello dell'acqua; fra $-2$ e 1 resta sott'acqua, con la profondità massima da qualche parte nel mezzo; in $x=1$ sfiora la superficie; oltre 1 torna sott'acqua e scende. Un polinomio è definito su tutta la retta e varia senza salti, e per questo fra due zeri consecutivi il suo segno resta costante: basta un valore per conoscere il segno di un intero intervallo. Qualche valore conferma il disegno: $h(-1)=-2$, $h(0)=-1$, $h(2)=-2$. La profondità massima del canale, fra la riva e la barra, si trova vicino a $x=-1$, cento metri prima della boa.

::: figura calcolo-math-a
{"w":560,"h":320,"items":[{"t":"poly","pts":[[52.0,162.04],[538.0,162.04],[538.0,280.0],[52.0,280.0]],"c":"body","w":0,"fill":1,"close":1},{"t":"arrow","p":[48,162.04,552,162.04],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[304.35,284,304.35,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,150.04],"s":"x (centinaia di metri)","c":"ax","size":13,"a":"end"},{"t":"text","p":[313.35,22],"s":"h (m)","c":"ax","size":13,"a":"start"},{"t":"line","p":[117.42,162.04,117.42,167.04],"c":"ax"},{"t":"text","p":[117.42,181.04],"s":"−2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[210.88,162.04,210.88,167.04],"c":"ax"},{"t":"text","p":[210.88,181.04],"s":"−1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[397.81,162.04,397.81,167.04],"c":"ax"},{"t":"text","p":[397.81,181.04],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[491.27,162.04,491.27,167.04],"c":"ax"},{"t":"text","p":[491.27,181.04],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[299.35,269.28,304.35,269.28],"c":"ax"},{"t":"text","p":[295.35,273.28],"s":"−4","c":"muted","size":12,"a":"end"},{"t":"line","p":[299.35,215.66,304.35,215.66],"c":"ax"},{"t":"text","p":[295.35,219.66],"s":"−2","c":"muted","size":12,"a":"end"},{"t":"line","p":[299.35,108.43,304.35,108.43],"c":"ax"},{"t":"text","p":[295.35,112.43],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[299.35,54.81,304.35,54.81],"c":"ax"},{"t":"text","p":[295.35,58.81],"s":"4","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[61.35,57.81],[66.54,70.36],[71.73,82.27],[76.92,93.57],[82.12,104.27],[87.31,114.37],[92.5,123.9],[97.69,132.86],[102.88,141.28],[108.08,149.16],[113.27,156.52],[118.46,163.37],[123.65,169.73],[128.85,175.61],[134.04,181.02],[139.23,185.98],[144.42,190.5],[149.62,194.6],[154.81,198.29],[160.0,201.58],[165.19,204.48],[170.38,207.02],[175.58,209.2],[180.77,211.04],[185.96,212.55],[191.15,213.74],[196.35,214.64],[201.54,215.24],[206.73,215.58],[211.92,215.65],[217.12,215.48],[222.31,215.08],[227.5,214.46],[232.69,213.64],[237.88,212.63],[243.08,211.44],[248.27,210.08],[253.46,208.58],[258.65,206.94],[263.85,205.19],[269.04,203.32],[274.23,201.36],[279.42,199.32],[284.62,197.21],[289.81,195.06],[295.0,192.86],[300.19,190.64],[305.38,188.4],[310.58,186.17],[315.77,183.96],[320.96,181.78],[326.15,179.64],[331.35,177.56],[336.54,175.55],[341.73,173.62],[346.92,171.8],[352.12,170.09],[357.31,168.5],[362.5,167.06],[367.69,165.77],[372.88,164.65],[378.08,163.71],[383.27,162.97],[388.46,162.43],[393.65,162.12],[398.85,162.05],[404.04,162.23],[409.23,162.67],[414.42,163.39],[419.62,164.4],[424.81,165.72],[430.0,167.36],[435.19,169.33],[440.38,171.66],[445.58,174.34],[450.77,177.39],[455.96,180.84],[461.15,184.69],[466.35,188.95],[471.54,193.65],[476.73,198.79],[481.92,204.39],[487.12,210.46],[492.31,217.01],[497.5,224.06],[502.69,231.63],[507.88,239.72],[513.08,248.36],[518.27,257.55],[523.46,267.3],[528.65,277.64]],"c":"force2","w":2.4},{"t":"circle","p":[117.42,162.04,4.5],"c":"force"},{"t":"circle","p":[397.81,162.04,4.5],"c":"force"},{"t":"circle","p":[210.88,215.66,4.5],"c":"force3"},{"t":"text","p":[129.42,150.04],"s":"attraversa","c":"force","size":13,"a":"start"},{"t":"text","p":[383.81,150.04],"s":"sfiora","c":"force","size":13,"a":"middle"},{"t":"text","p":[210.88,235.66],"s":"−2 m","c":"force3","size":13,"a":"middle"}]}
---
Il fondale $h(x)=-\tfrac12x^3+\tfrac32x-1$. In $x=-2$, zero semplice, il grafico attraversa il livello dell'acqua; in $x=1$, zero doppio, lo sfiora. La profondità massima fra la riva e la barra è di due metri, in $x=-1$.
:::

## Ricostruire un polinomio dagli zeri {#ricostruire}

Tiberio chiede di fare il percorso inverso. L'anno prossimo vorrebbe descrivere un nuovo profilo con una riva in $x=-2$, una barra a fior d'acqua in $x=1$ e una profondità di 2 m sotto la boa, cioè $h(0)=-2$. Un polinomio di terzo grado con zero semplice $-2$ e zero doppio 1 deve avere i fattori $(x+2)$ e $(x-1)^2$, che esauriscono già il grado: resta soltanto una costante $c\neq0$,
$$h(x)=c\,(x+2)(x-1)^2.$$
La condizione $h(0)=-2$ dà $c\cdot2\cdot1=-2$, cioè $c=-1$. Il nuovo profilo ha gli stessi zeri, le stesse molteplicità e ordinate raddoppiate rispetto a quello attuale: il canale è due volte più profondo.

Ilde chiede se gli zeri bastino a determinare il polinomio. Da soli no: $(x+2)(x-1)^2$ e $5(x+2)(x-1)^2$ hanno gli stessi zeri, e anche $(x+2)(x-1)^4$, di grado maggiore. Servono il grado, le molteplicità e un'informazione in più, come un valore del polinomio o il suo coefficiente principale.

## Che cosa resta {#bilancio}

Il resto della divisione di $P(x)$ per $x-r$ è $P(r)$, e quindi $r$ è uno zero se e solo se $x-r$ è un fattore. La regola di Ruffini divide per $x-r$ con i soli coefficienti, compresi quelli nulli. La molteplicità di uno zero è il numero di volte in cui il suo fattore compare: con molteplicità dispari il grafico attraversa l'asse, con molteplicità pari lo tocca e torna indietro. Lontano dall'origine decide il termine principale. Zeri, molteplicità, grado e un valore bastano a ricostruire un polinomio. Tiberio segnala la barra alle chiatte con una nuova boa.

## Domande di controllo {#controllo}

::: esercizio Zeri e attraversamenti [base]
Per $P(x)=(x-2)^3(x+1)^2$ trova gli zeri, le molteplicità e i punti in cui il grafico attraversa l'asse.
>>> soluzione
Zeri 2, con molteplicità 3, e $-1$, con molteplicità 2. In 2 la molteplicità è dispari e il grafico attraversa l'asse; in $-1$ è pari e il grafico lo tocca senza attraversarlo.
:::

::: esercizio Un parametro da trovare [base]
Trova $k$ in modo che $x-2$ divida $x^3+kx-6$, poi scomponi il polinomio.
>>> soluzione
Serve $P(2)=8+2k-6=0$, cioè $k=-1$. Ruffini con coefficienti 1, 0, $-1$, $-6$ e radice 2 dà 1, 2, 3 e resto 0: $P=(x-2)(x^2+2x+3)$. Il discriminante $4-12=-8$ è negativo, e il fattore quadratico non ha zeri reali.
:::

::: esercizio Un polinomio monico [base]
Costruisci il polinomio monico di grado minimo con zero $-1$ semplice e zero 2 doppio, e sviluppalo.
>>> soluzione
$P=(x+1)(x-2)^2=(x+1)(x^2-4x+4)=x^3-3x^2+4$.
:::
