---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dal dominio naturale alla funzione inversa, con il segnale di un faro radio, il rover di una miniera, le guide per una cavità di cristalli, il bordo di una vasca di travertino e un sasso che cade da un monolite
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: funzione, dominio e codominio; immagine; dominio naturale; zeri e segno; funzioni pari e dispari; traslazioni e riflessioni; massimi e minimi; funzione inversa; composizione di funzioni; funzioni definite a tratti; funzioni a gradini; ottimizzazione con vincoli; ricostruzione della legge dai dati
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-tf: sqrt(2*57/g)
c-vf: sqrt(2*g*57)
---
## I dati {#dati}

Molti problemi si svolgono nei dintorni di {{colonia}}. La gravità del pianeta vale {{g|2}} m/s². Il Faro Elpa, un faro radio crollato, dista 2,0 km dalla base, e le onde radio, alla velocità della luce, percorrono quella distanza in circa 6,7 microsecondi. Il rover della Miniera Cari copre 1,8 km fino alla colonia. I Cristalli di Dater, lunghi fino a 10 m, stanno in una cavità aperta dall'erosione; le Terrazze di Silbe sono otto vasche di travertino a gradini; il Monolite Silsil è alto 57 m e lungo 211. I problemi che non citano un luogo contengono nel testo tutto ciò che serve.

## Come verificare un risultato {#verifica}

Prima di ogni calcolo si scrive il dominio, e alla fine si controlla che ogni risultato vi appartenga. Un valore della funzione si controlla sostituendo; un'inversa si controlla componendola con la funzione di partenza, nei due versi; una trasformazione si controlla seguendo un punto noto. Un massimo su un intervallo si confronta con i valori negli estremi. Uno schizzo del grafico, con gli assi e qualche punto, rivela i versi sbagliati e i risultati fuori scala.

## Livello base {#base}

::: esercizio Un dominio naturale [base]
Trova il dominio naturale di $f(x)=\sqrt{8-2x}+\dfrac1{x-1}$.
>>> soluzione
La radice richiede $8-2x\ge0$, cioè $x\le4$; la frazione richiede $x\neq1$. Il dominio è $(-\infty;1)\cup(1;4]$. Controllo: $f(4)=0+\tfrac13$ esiste, $f(1)$ no.
:::

::: esercizio Valori e controimmagini [base]
Per $f(x)=x^2-4x$ su $\mathbb R$, calcola $f(5)$ e trova tutti gli ingressi che danno uscita 5.
>>> soluzione
$f(5)=25-20=5$. Da $x^2-4x-5=0$, cioè $(x-5)(x+1)=0$, la controimmagine di 5 è $\{-1;5\}$. Controllo: $f(-1)=1+4=5$.
:::

::: esercizio Pari, dispari, nessuna [base]
Stabilisci la simmetria di $f(x)=x^3-2x$, $g(x)=x^4+x^2$ e $h(x)=x^3+1$.
>>> soluzione
$f(-x)=-x^3+2x=-f(x)$: dispari. $g(-x)=g(x)$: pari. $h(-x)=-x^3+1$, diversa da $h(x)$ e da $-h(x)=-x^3-1$: nessuna simmetria.
:::

::: esercizio Il segnale del faro [base]
Il tempo impiegato da un segnale radio per percorrere $d$ chilometri è $t(d)=d/0{,}3$ microsecondi. Verifica il dato del Faro Elpa, scrivi l'inversa e calcola a quale distanza corrisponde un ritardo di 10 microsecondi.
>>> soluzione
$t(2{,}0)=2{,}0/0{,}3\approx6{,}7$ microsecondi, come nei dati. L'inversa è $d(t)=0{,}3\,t$, e $d(10)=3$ km. Controllo: $t(3)=10$.
:::

::: esercizio Il rover della miniera [base]
Il rover della Miniera Cari viaggia verso la colonia a velocità costante di 12 km/h. Scrivi la distanza percorsa in funzione del tempo in minuti, con dominio e immagine, e trova quando il rover ha percorso 1 km.
>>> soluzione
12 km/h sono 0,2 km al minuto: $d(t)=0{,}2\,t$. Il viaggio dura $1{,}8/0{,}2=9$ minuti, quindi il dominio è $[0;9]$ e l'immagine $[0;1{,}8]$. Da $0{,}2\,t=1$ si ottiene $t=5$ minuti.
:::

## Livello medio {#medio}

::: esercizio Due composizioni [medio]
Con $f(x)=x^2-9$ e $g(x)=\sqrt x$, scrivi $g\circ f$ e $f\circ g$ con i rispettivi domini.
>>> soluzione
$(g\circ f)(x)=\sqrt{x^2-9}$, definita per $x^2\ge9$, cioè $x\le-3$ oppure $x\ge3$. $(f\circ g)(x)=(\sqrt x)^2-9=x-9$, definita per $x\ge0$: la formula semplificata vale su tutti i reali, ma la composizione eredita il dominio della radice.
:::

::: esercizio Un'inversa fratta [medio]
Trova l'inversa di $f(x)=\dfrac{2x+1}{x-3}$, con $x\neq3$, e indica l'immagine di $f$.
>>> soluzione
Da $y(x-3)=2x+1$ si ottiene $x(y-2)=3y+1$, quindi $f^{-1}(y)=\dfrac{3y+1}{y-2}$, definita per $y\neq2$. L'immagine di $f$ è $\mathbb R\setminus\{2\}$, il dominio dell'inversa. Controllo: $f(4)=9$ e $f^{-1}(9)=28/7=4$.
:::

::: esercizio Tre trasformazioni [medio]
Descrivi il grafico di $g(x)=-\sqrt{x+4}+2$ a partire da quello di $\sqrt x$, e trova dominio e immagine.
>>> soluzione
$\sqrt{x+4}$ sposta il grafico di 4 a sinistra; il segno meno lo riflette rispetto all'asse $x$; il $+2$ lo alza di 2. Il punto $(0;0)$ diventa $(-4;2)$. Dominio $[-4;+\infty)$, immagine $(-\infty;2]$.
:::

::: esercizio Estremi su un intervallo [medio]
Trova massimo e minimo di $f(x)=-x^2+6x-5$ sull'intervallo $[0;4]$.
>>> soluzione
$f(x)=4-(x-3)^2$. Il vertice $x=3$ sta nell'intervallo e dà il massimo 4. Negli estremi $f(0)=-5$ e $f(4)=3$: il minimo è $-5$, in $x=0$.
:::

::: esercizio Le guide dei cristalli [medio]
Nella cavità dei Cristalli di Dater ogni guida accompagna al massimo 6 visitatori. Scrivi il numero di guide necessarie in funzione del numero $n$ di visitatori, da 1 a 24, e calcolalo per 13 visitatori. La funzione è iniettiva?
>>> soluzione
Servono 1 guida per $1\le n\le6$, 2 per $7\le n\le12$, 3 per $13\le n\le18$, 4 per $19\le n\le24$: una funzione a gradini. Per 13 visitatori servono 3 guide. La funzione manca di iniettività, perché tutti i valori di uno stesso gradino hanno la stessa uscita.
:::

## Livello avanzato {#avanzato}

::: esercizio Il recinto ai piedi del monolite [avanzato]
Con 160 metri di recinzione si delimita un'area rettangolare appoggiata alla parete del Monolite Silsil, che fa da quarto lato. Quale rettangolo ha l'area massima? E se, per la caduta di lastre dalla parete, i lati perpendicolari devono misurare almeno 50 metri?
>>> soluzione
Con lati perpendicolari $x$, $A(x)=x(160-2x)=3200-2(x-40)^2$: massimo 3200 metri quadrati per $x=40$, un rettangolo di 40 per 80 metri, con il lato lungo ben dentro i 211 metri della parete. Con $x\ge50$ il vertice è escluso; $A$ decresce per $x\ge40$, e il massimo è in $x=50$: $50\cdot60=3000$ metri quadrati.
:::

::: esercizio Il bordo di una vasca [avanzato]
Il bordo di una vasca delle Terrazze di Silbe, misurato a 0, 4 e 10 anni dall'inizio delle osservazioni, è alto 12,0, 13,6 e 16,0 centimetri. Ricostruisci una legge affine con le prime due misure e controllala con la terza. Spiega perché la legge $g(t)=f(t)+0{,}01\,t(t-4)(t-10)$ è compatibile con gli stessi dati, e confronta le due leggi a 6 anni.
>>> soluzione
$f(t)=12+0{,}4\,t$; con $t=10$ dà 16,0, come la terza misura. Il termine aggiunto in $g$ si annulla in 0, 4 e 10, quindi $g$ riproduce i tre dati. A 6 anni $f(6)=14{,}4$, mentre il termine aggiunto vale $0{,}01\cdot6\cdot2\cdot(-4)=-0{,}48$, e $g(6)\approx13{,}9$. La scelta della legge affine è un'ipotesi, che una misura a 6 anni potrebbe controllare.
:::

::: esercizio L'inversa di una parabola [avanzato]
Restringi $f(x)=(x-2)^2+1$ a un dominio su cui è invertibile, contenente $x=5$, e scrivi l'inversa. Verificala in $x=5$.
>>> soluzione
Su $[2;+\infty)$ la funzione è strettamente crescente, con immagine $[1;+\infty)$. Da $y=(x-2)^2+1$, con $x\ge2$, si ottiene $f^{-1}(y)=2+\sqrt{y-1}$. Verifica: $f(5)=10$ e $f^{-1}(10)=2+3=5$.
:::

::: esercizio Il sasso dal monolite [avanzato]
Un sasso cade da fermo dalla cima del Monolite Silsil, alta 57 m. Trascurando l'aria, il tempo di caduta da un'altezza $h$ è $t(h)=\sqrt{2h/g}$ e la velocità dopo un tempo $t$ è $v(t)=gt$. Scrivi la velocità all'arrivo in funzione dell'altezza come composizione, e calcolala.
>>> soluzione
$v(t(h))=g\sqrt{2h/g}=\sqrt{2gh}$. Con $h=57$ m il tempo è circa {{tf|2}} s e la velocità circa {{vf|1}} m/s. La velocità cresce con la radice dell'altezza: per arrivare al doppio della velocità bisogna cadere da quattro volte più in alto.
:::

::: esercizio Un raccordo da scegliere [avanzato]
La funzione vale $x^2$ per $x\le2$ e $ax-2$ per $x>2$. Per quale valore di $a$ i due tratti si raccordano senza salto? Con quel valore, la funzione è iniettiva su $\mathbb R$? E su $[0;+\infty)$?
>>> soluzione
Il raccordo richiede $2^2=2a-2$, cioè $a=3$. Su $\mathbb R$ la funzione non è iniettiva, perché $f(-1)=f(1)=1$. Su $[0;+\infty)$ è iniettiva: $x^2$ cresce strettamente fino a 2, e $3x-2$ cresce strettamente dopo, partendo dal valore 4 raggiunto in $x=2$.
:::
