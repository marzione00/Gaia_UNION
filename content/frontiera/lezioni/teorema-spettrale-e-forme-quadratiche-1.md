---
unit: teorema-spettrale-e-forme-quadratiche-1
titolo: Forme quadratiche in due variabili
sottotitolo: La forma di una superficie vicino a un punto, letta in una matrice simmetrica
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Natura di un punto stazionario
Un escursionista nella nebbia sente che il terreno sotto i piedi è orizzontale. Potrebbe essere in cima a una collina, in fondo a una valle, oppure su un valico, dove si sale da due parti e si scende dalle altre due. La pendenza è nulla in tutti e tre i casi. Quale informazione permette di distinguerli?
:::

La risposta sta nella curvatura, che può essere diversa in ogni direzione. Vicino a un punto in cui il terreno è orizzontale la quota si comporta come una funzione di secondo grado, $ax^2+2bxy+cy^2$, e i tre numeri $a,b,c$ si raccolgono in una matrice simmetrica. Studiare quella matrice significa sapere se una struttura è stabile, se un punto è un minimo dei costi, se una nuvola di dati è allungata, e in quale direzione.

## L'idea in parole {#idea}

::: idea Girare la mappa finché gli assi coincidono con la forma
Una valle allungata in diagonale ha una formula complicata, con un termine misto $xy$. La stessa valle, guardata da chi gira la mappa di quarantacinque gradi, ha una formula senza termine misto. Per ogni superficie di secondo grado esistono due direzioni perpendicolari in cui la descrizione diventa la più semplice possibile: una somma di quadrati, ciascuno con il proprio coefficiente. I segni di quei coefficienti dicono se si sale o si scende.
:::

È quello che si fa con un tappeto rettangolare appoggiato di traverso in una stanza. Misurarlo lungo le pareti dà numeri confusi. Basta mettersi lungo i suoi lati, e due misure lo descrivono per intero.

L'analogia ha due limiti.

- Un tappeto ha i lati perpendicolari perché è stato tessuto così. Per una forma di secondo grado la perpendicolarità degli assi è un teorema, e vale in ogni dimensione.
- Di un tappeto si misurano due lunghezze positive. Qui i due numeri possono essere negativi o nulli, e i segni contano più delle dimensioni.

## L'esperimento guidato {#esperimento}

::: previsione Coefficienti positivi e punto di sella
La superficie $z=x^2+4xy+y^2$ sale lungo l'asse $x$ e sale lungo l'asse $y$. Nell'origine c'è il fondo di una valle?
( ) Sì, perché sale in entrambe le direzioni principali.
( ) Sì, perché tutti i coefficienti sono positivi.
(x) No, è una sella.
( ) No, è una collina.
>>> esito
Lungo la diagonale $y=-x$ si ha $z=x^2-4x^2+x^2=-2x^2$: si scende. Lungo $y=x$ si ha $z=6x^2$: si sale. L'origine è una sella, e controllare soltanto gli assi avrebbe ingannato. Le direzioni che contano sono quelle della superficie, che qui coincidono con le diagonali.
:::

::: laboratorio trasformazioni
{"vista":"forma","matrice":[[1,2],[2,1]]}
---
Le curve sono linee di livello, come su una carta topografica. Diminuisci il termine misto a passi, da $2$ a $0$, e osserva quando la sella diventa una valle. Guarda anche che cosa fanno i due assi.
:::

Con $b=1$ accade il passaggio: $z=x^2+2xy+y^2=(x+y)^2$ è una valle piatta, un canale lungo il quale la quota resta zero. Con $b$ più piccolo le linee di livello si chiudono in ellissi, con $b$ più grande si aprono in iperboli. I due assi restano sulle diagonali per ogni $b$ diverso da zero, perché $a$ e $c$ sono uguali e nessuna delle due direzioni consuete è favorita. Cambiando $a$ gli assi ruotano e rimangono perpendicolari: su questo fatto si fonda il resto del capitolo.

## Il formalismo {#formalismo}

::: definizione Forma quadratica
Una **forma quadratica** in $n$ variabili è una funzione $q(\vect{x})=\vect{x}^{\mathsf T}A\vect{x}=\sum_{i,j}a_{ij}x_ix_j$, con $A$ matrice $n\times n$ **simmetrica**, cioè $a_{ij}=a_{ji}$.
:::

::: lettura Dai coefficienti alla matrice
{"w":460,"h":216,"items":[{"t":"line","p":[20,92,144,92],"c":"muted","w":1},{"t":"line","p":[82,30,82,154],"c":"muted","w":1},{"t":"poly","pts":[[98.4,75.6],[95.3,73.0],[91.8,70.9],[88.0,69.6],[84.0,68.9],[80.0,68.9],[76.0,69.6],[72.2,70.9],[68.7,73.0],[65.6,75.6],[63.0,78.7],[60.9,82.2],[59.6,86.0],[58.9,90.0],[58.9,94.0],[59.6,98.0],[60.9,101.8],[63.0,105.3],[65.6,108.4],[68.7,111.0],[72.2,113.1],[76.0,114.4],[80.0,115.1],[84.0,115.1],[88.0,114.4],[91.8,113.1],[95.3,111.0],[98.4,108.4],[101.0,105.3],[103.1,101.8],[104.4,98.0],[105.1,94.0],[105.1,90.0],[104.4,86.0],[103.1,82.2],[101.0,78.7]],"close":true,"c":"force","w":1.8},{"t":"poly","pts":[[107.1,66.9],[102.4,62.9],[97.0,59.8],[91.2,57.7],[85.1,56.6],[78.9,56.6],[72.8,57.7],[67.0,59.8],[61.6,62.9],[56.9,66.9],[52.9,71.6],[49.8,77.0],[47.7,82.8],[46.6,88.9],[46.6,95.1],[47.7,101.2],[49.8,107.0],[52.9,112.4],[56.9,117.1],[61.6,121.1],[67.0,124.2],[72.8,126.3],[78.9,127.4],[85.1,127.4],[91.2,126.3],[97.0,124.2],[102.4,121.1],[107.1,117.1],[111.1,112.4],[114.2,107.0],[116.3,101.2],[117.4,95.1],[117.4,88.9],[116.3,82.8],[114.2,77.0],[111.1,71.6]],"close":true,"c":"force","w":1.8},{"t":"poly","pts":[[116.2,57.8],[109.7,52.4],[102.4,48.2],[94.5,45.3],[86.2,43.8],[77.8,43.8],[69.5,45.3],[61.6,48.2],[54.3,52.4],[47.8,57.8],[42.4,64.3],[38.2,71.6],[35.3,79.5],[33.8,87.8],[33.8,96.2],[35.3,104.5],[38.2,112.4],[42.4,119.7],[47.8,126.2],[54.3,131.6],[61.6,135.8],[69.5,138.7],[77.8,140.2],[86.2,140.2],[94.5,138.7],[102.4,135.8],[109.7,131.6],[116.2,126.2],[121.6,119.7],[125.8,112.4],[128.7,104.5],[130.2,96.2],[130.2,87.8],[128.7,79.5],[125.8,71.6],[121.6,64.3]],"close":true,"c":"force","w":1.8},{"t":"text","p":[82,182],"s":"valle","size":15,"c":"force"},{"t":"text","p":[82,202],"s":"b = 0","size":14,"i":true,"c":"muted","parte":"b"},{"t":"line","p":[168,92,292,92],"c":"muted","w":1},{"t":"line","p":[230,30,230,154],"c":"muted","w":1},{"t":"poly","pts":[[243.0,79.0],[238.3,74.7],[233.3,70.9],[228.3,67.8],[223.3,65.3],[218.4,63.7],[214.0,63.0],[210.0,63.1],[206.7,64.2],[204.0,66.0],[202.2,68.7],[201.1,72.0],[201.0,76.0],[201.7,80.4],[203.3,85.3],[205.8,90.3],[208.9,95.3],[212.7,100.3],[217.0,105.0],[221.7,109.3],[226.7,113.1],[231.7,116.2],[236.7,118.7],[241.6,120.3],[246.0,121.0],[250.0,120.9],[253.3,119.8],[256.0,118.0],[257.8,115.3],[258.9,112.0],[259.0,108.0],[258.3,103.6],[256.7,98.7],[254.2,93.7],[251.1,88.7],[247.3,83.7]],"close":true,"c":"force2","w":1.8},{"t":"poly","pts":[[249.8,72.2],[242.7,65.6],[235.1,59.8],[227.3,55.0],[219.7,51.3],[212.4,48.8],[205.6,47.7],[199.5,47.9],[194.4,49.5],[190.3,52.3],[187.5,56.4],[185.9,61.5],[185.7,67.6],[186.8,74.4],[189.3,81.7],[193.0,89.3],[197.8,97.1],[203.6,104.7],[210.2,111.8],[217.3,118.4],[224.9,124.2],[232.7,129.0],[240.3,132.7],[247.6,135.2],[254.4,136.3],[260.5,136.1],[265.6,134.5],[269.7,131.7],[272.5,127.6],[274.1,122.5],[274.3,116.4],[273.2,109.6],[270.7,102.3],[267.0,94.7],[262.2,86.9],[256.4,79.3]],"close":true,"c":"force2","w":1.8},{"t":"poly","pts":[[257.0,65.0],[247.2,56.0],[236.9,48.1],[226.4,41.5],[216.0,36.5],[206.0,33.2],[196.7,31.6],[188.4,31.9],[181.4,34.0],[175.9,37.9],[172.0,43.4],[169.9,50.4],[169.6,58.7],[171.2,68.0],[174.5,78.0],[179.5,88.4],[186.1,98.9],[194.0,109.2],[203.0,119.0],[212.8,128.0],[223.1,135.9],[233.6,142.5],[244.0,147.5],[254.0,150.8],[263.3,152.4],[271.6,152.1],[278.6,150.0],[284.1,146.1],[288.0,140.6],[290.1,133.6],[290.4,125.3],[288.8,116.0],[285.5,106.0],[280.5,95.6],[273.9,85.1],[266.0,74.8]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[230,182],"s":"valle inclinata","size":15,"c":"force2"},{"t":"text","p":[230,202],"s":"b = 0,6","size":14,"i":true,"c":"muted","parte":"b"},{"t":"line","p":[316,92,440,92],"c":"muted","w":1},{"t":"line","p":[378,30,378,154],"c":"muted","w":1},{"t":"poly","pts":[[435.3,104.7],[428.4,102.5],[422.2,100.4],[416.8,98.5],[411.9,96.7],[407.6,94.9],[403.8,93.2],[400.4,91.6],[397.3,89.9],[394.5,88.1],[391.9,86.4],[389.6,84.5],[387.5,82.5],[385.5,80.4],[383.6,78.1],[381.9,75.5],[380.1,72.7],[378.4,69.6],[376.8,66.2],[375.1,62.4],[373.3,58.1],[371.5,53.2],[369.6,47.8],[367.5,41.6],[365.3,34.7]],"c":"accent","w":1.8},{"t":"poly","pts":[[319.1,73.5],[325.9,75.0],[331.8,76.2],[337.0,77.1],[341.5,77.8],[345.5,78.3],[348.9,78.5],[351.9,78.6],[354.5,78.4],[356.8,78.0],[358.7,77.4],[360.3,76.6],[361.6,75.6],[362.6,74.3],[363.4,72.7],[364.0,70.8],[364.4,68.5],[364.6,65.9],[364.5,62.9],[364.3,59.5],[363.8,55.5],[363.1,51.0],[362.2,45.8],[361.0,39.9],[359.5,33.1]],"c":"force3","w":1.8},{"t":"poly","pts":[[320.7,79.3],[327.6,81.5],[333.8,83.6],[339.2,85.5],[344.1,87.3],[348.4,89.1],[352.2,90.8],[355.6,92.4],[358.7,94.1],[361.5,95.9],[364.1,97.6],[366.4,99.5],[368.5,101.5],[370.5,103.6],[372.4,105.9],[374.1,108.5],[375.9,111.3],[377.6,114.4],[379.2,117.8],[380.9,121.6],[382.7,125.9],[384.5,130.8],[386.4,136.2],[388.5,142.4],[390.7,149.3]],"c":"accent","w":1.8},{"t":"poly","pts":[[436.9,110.5],[430.1,109.0],[424.2,107.8],[419.0,106.9],[414.5,106.2],[410.5,105.7],[407.1,105.5],[404.1,105.4],[401.5,105.6],[399.2,106.0],[397.3,106.6],[395.7,107.4],[394.4,108.4],[393.4,109.7],[392.6,111.3],[392.0,113.2],[391.6,115.5],[391.4,118.1],[391.5,121.1],[391.7,124.5],[392.2,128.5],[392.9,133.0],[393.8,138.2],[395.0,144.1],[396.5,150.9]],"c":"force3","w":1.8},{"t":"poly","pts":[[437.3,101.9],[429.9,99.1],[423.3,96.5],[417.4,93.9],[412.1,91.3],[407.4,88.7],[403.2,86.1],[399.3,83.4],[395.8,80.5],[392.5,77.5],[389.5,74.2],[386.6,70.7],[383.9,66.8],[381.3,62.6],[378.7,57.9],[376.1,52.6],[373.5,46.7],[370.9,40.1],[368.1,32.7]],"c":"accent","w":1.8},{"t":"poly","pts":[[315.3,69.2],[322.2,70.3],[328.3,71.0],[333.6,71.4],[338.2,71.5],[342.1,71.2],[345.6,70.7],[348.5,69.8],[350.9,68.5],[352.9,66.9],[354.5,64.9],[355.8,62.5],[356.7,59.6],[357.2,56.1],[357.5,52.2],[357.4,47.6],[357.0,42.3],[356.3,36.2],[355.2,29.3]],"c":"force3","w":1.8},{"t":"poly","pts":[[318.7,82.1],[326.1,84.9],[332.7,87.5],[338.6,90.1],[343.9,92.7],[348.6,95.3],[352.8,97.9],[356.7,100.6],[360.2,103.5],[363.5,106.5],[366.5,109.8],[369.4,113.3],[372.1,117.2],[374.7,121.4],[377.3,126.1],[379.9,131.4],[382.5,137.3],[385.1,143.9],[387.9,151.3]],"c":"accent","w":1.8},{"t":"poly","pts":[[440.7,114.8],[433.8,113.7],[427.7,113.0],[422.4,112.6],[417.8,112.5],[413.9,112.8],[410.4,113.3],[407.5,114.2],[405.1,115.5],[403.1,117.1],[401.5,119.1],[400.2,121.5],[399.3,124.4],[398.8,127.9],[398.5,131.8],[398.6,136.4],[399.0,141.7],[399.7,147.8],[400.8,154.7]],"c":"force3","w":1.8},{"t":"poly","pts":[[439.7,98.1],[431.7,94.6],[424.5,91.1],[418.1,87.6],[412.3,84.0],[407.0,80.3],[402.2,76.4],[397.7,72.3],[393.6,67.8],[389.7,63.0],[386.0,57.7],[382.4,51.9],[378.9,45.5],[375.4,38.3],[371.9,30.3]],"c":"accent","w":1.8},{"t":"poly","pts":[[317.5,64.0],[323.7,64.1],[329.1,63.7],[333.8,62.9],[337.7,61.7],[341.1,60.0],[343.8,57.8],[346.0,55.1],[347.7,51.7],[348.9,47.8],[349.7,43.1],[350.1,37.7],[350.0,31.5]],"c":"force3","w":1.8},{"t":"poly","pts":[[316.3,85.9],[324.3,89.4],[331.5,92.9],[337.9,96.4],[343.7,100.0],[349.0,103.7],[353.8,107.6],[358.3,111.7],[362.4,116.2],[366.3,121.0],[370.0,126.3],[373.6,132.1],[377.1,138.5],[380.6,145.7],[384.1,153.7]],"c":"accent","w":1.8},{"t":"poly","pts":[[438.5,120.0],[432.3,119.9],[426.9,120.3],[422.2,121.1],[418.3,122.3],[414.9,124.0],[412.2,126.2],[410.0,128.9],[408.3,132.3],[407.1,136.2],[406.3,140.9],[405.9,146.3],[406.0,152.5]],"c":"force3","w":1.8},{"t":"text","p":[378,182],"s":"sella","size":15,"c":"accent"},{"t":"text","p":[378,202],"s":"b = 2","size":14,"i":true,"c":"muted","parte":"b"}]}
---
$$q(x,y)=\parte{a}{a}\,x^2+\parte{b}{2b}\,xy+\parte{c}{c}\,y^2=\begin{pmatrix}x&y\end{pmatrix}\begin{pmatrix}\parte{a}{a}&\parte{b}{b}\\\parte{b}{b}&\parte{c}{c}\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$$

[a] $a$ : quanto si sale lungo l'asse $x$: $q(1,0)=a$
[c] $c$ : quanto si sale lungo l'asse $y$: $q(0,1)=c$
[b] $b$ : metà del coefficiente di $xy$, scritta in due posti: inclina gli assi della figura
:::

Le forme si classificano secondo i segni che possono assumere.

| Nome | Condizione, per $\vect{x}\neq\vect{0}$ | Superficie | Linee di livello |
|---|---|---|---|
| definita positiva | $q(\vect{x})>0$ sempre | valle | ellissi |
| definita negativa | $q(\vect{x})<0$ sempre | collina | ellissi |
| indefinita | assume entrambi i segni | sella | iperboli |
| semidefinita positiva | $q(\vect{x})\ge 0$, con qualche zero | canale | rette parallele |

::: legge Criterio per due variabili
Sia $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$. La forma è definita positiva se $a>0$ e $\det A>0$; definita negativa se $a<0$ e $\det A>0$; indefinita se $\det A<0$; semidefinita se $\det A=0$.
:::

Il determinante $ac-b^2$ mette a confronto i due termini puri con quello misto: quando $b$ prevale, da qualche parte si scende anche se lungo gli assi si sale.

La simmetria della matrice è una scelta di comodo e ha conseguenze profonde. Il polinomio $x^2+4xy+y^2$ si potrebbe scrivere anche con $4$ in un posto e $0$ nell'altro, e i valori della forma sarebbero gli stessi. Dividendo il termine misto in due parti uguali si ottiene l'unica matrice simmetrica, ed è quella che possiede assi perpendicolari. La prossima lezione dimostra che accade sempre.

Il collegamento con l'escursionista passa per le derivate. Vicino a un **punto stazionario** di una funzione $f(x,y)$, dove le due derivate parziali sono zero, spostandosi di $(h,k)$ la quota varia di circa $\tfrac12\left(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2\right)$. La matrice delle derivate seconde, detta **hessiana**, è simmetrica, e la forma quadratica che le corrisponde decide se il punto è un minimo, un massimo o una sella.

::: approfondimento Punti di sella in dimensione elevata
Una funzione di due variabili ha valli, colline e selle in proporzioni simili. Con mille variabili un punto stazionario è un minimo soltanto se la superficie sale in mille direzioni perpendicolari. Se il segno di ciascuna fosse deciso lanciando una moneta, la probabilità sarebbe $2^{-1000}$: quasi tutti i punti fermi sarebbero selle. I problemi reali hanno più struttura di una moneta, e l'indicazione resta valida. Chi addestra una rete neurale, scendendo lungo la pendenza in uno spazio con milioni di dimensioni, rallenta di solito vicino a selle, e ne esce seguendo la direzione in cui la curvatura è negativa.
:::

## Le dimostrazioni {#dimostrazione}

**Il criterio, completando il quadrato.** Se $a\neq 0$,

$$ax^2+2bxy+cy^2=a\left(x+\frac ba y\right)^2+\frac{ac-b^2}{a}\,y^2.$$

Si verifica sviluppando il quadrato: il termine $\tfrac{b^2}{a}y^2$ che compare viene tolto dall'ultimo addendo.

*Primo caso: $a>0$ e $ac-b^2>0$.* La forma è somma di due quadrati con coefficienti positivi. Vale zero soltanto se $y=0$ e $x+\tfrac bay=0$, cioè nell'origine. È definita positiva. Con $a<0$ e $ac-b^2>0$ entrambi i coefficienti sono negativi: definita negativa.

*Secondo caso: $ac-b^2<0$.* I due coefficienti hanno segni opposti. Nel punto $(1,0)$ la forma vale $a$; nel punto $\left(-\tfrac ba,1\right)$ il primo quadrato si annulla e la forma vale $\tfrac{ac-b^2}{a}$, di segno opposto ad $a$. È indefinita.

*Terzo caso: $ac-b^2=0$.* Resta un solo quadrato, che si annulla lungo la retta $x=-\tfrac bay$: semidefinita.

*Se $a=0$.* Allora $\det A=-b^2\le 0$. Con $b\neq 0$ la forma $2bxy+cy^2=y(2bx+cy)$ cambia segno scegliendo $x$ molto grande, positivo o negativo: indefinita. Con $b=0$ resta $cy^2$, semidefinita. $\square$

## Esempi svolti {#esempi}

::: esempio Classificazione di tre forme quadratiche
Classificare $q_1=2x^2+2xy+3y^2$, $q_2=-x^2+4xy-5y^2$, $q_3=x^2-6xy+9y^2$.

**La prima.** $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$, $\det=5>0$, $a=2>0$: valle.

**La seconda.** $A=\begin{pmatrix}-1&2\\2&-5\end{pmatrix}$, $\det=5-4=1>0$, $a<0$: collina.

**La terza.** $A=\begin{pmatrix}1&-3\\-3&9\end{pmatrix}$, $\det=0$: canale. Infatti $q_3=(x-3y)^2$, nulla sulla retta $x=3y$.
:::

::: esempio Minimo di un costo quadratico
Il costo di produzione, in migliaia di euro, è $f(x,y)=x^2+xy+y^2-9x-6y+30$, con $x$ e $y$ quantità di due materie prime. Dove è minimo?

**Il punto stazionario.** $2x+y-9=0$ e $x+2y-6=0$: $x=4$, $y=1$.

**La curvatura.** L'hessiana è $\begin{pmatrix}2&1\\1&2\end{pmatrix}$, con determinante $3$ e primo elemento positivo: è un minimo.

**Il valore.** $16+4+1-36-6+30=9$: novemila euro. Poiché $f$ è di secondo grado l'approssimazione è esatta, e la valle ha un fondo solo: il minimo è assoluto.
:::

::: esempio Stabilità di una struttura
L'energia di una struttura con due snodi, vicino alla posizione verticale, è $E=\tfrac12\left(3u^2-4uv+kv^2\right)$, dove $u$ e $v$ sono piccoli spostamenti e $k$ la rigidità di una molla. Per quali $k$ la posizione è stabile?

**La richiesta.** La posizione è stabile se ogni spostamento fa crescere l'energia, cioè se la forma è definita positiva.

**Il criterio.** $A=\begin{pmatrix}3&-2\\-2&k\end{pmatrix}$: serve $3k-4>0$, cioè $k>\tfrac43$.

**La lettura.** Con $k=1$ ogni snodo, mosso da solo, torna al suo posto, perché $3>0$ e $1>0$. Muovendoli insieme, con $u=\tfrac23$ e $v=1$, l'energia scende: $\tfrac12\left(\tfrac43-\tfrac83+1\right)=-\tfrac16$. La struttura cede in una combinazione che i controlli separati non avrebbero scoperto.
:::

## Gli errori tipici {#errori}

::: errore Coefficiente misto non dimezzato
In $3x^2+8xy+y^2$ il numero fuori dalla diagonale è $4$. Il coefficiente $8$ si divide fra i due posti, perché $xy$ e $yx$ si sommano.
:::

::: errore Segno della forma dai coefficienti
$x^2+4xy+y^2$ ha tutti i coefficienti positivi ed è una sella; $5x^2-4xy+y^2$ ne ha uno negativo ed è una valle, con determinante $5-4=1$.
:::

::: errore Hessiana degenere
In quel caso il secondo grado tace lungo una direzione, e decidono i termini successivi. $x^2+y^4$ ha un minimo nell'origine, $x^2-y^4$ una specie di sella, e le due hessiane sono uguali.
:::

## Esercizi {#esercizi}

::: esercizio Matrice di una forma quadratica [base]
Scrivi la matrice di $q=4x^2-10xy+7y^2$ e classificala.
>>> soluzione
**La matrice.** $\begin{pmatrix}4&-5\\-5&7\end{pmatrix}$.
---
**Il determinante.** $28-25=3>0$, e $4>0$: definita positiva, una valle.
:::

::: esercizio Forma quadratica in tre variabili [base]
Scrivi la matrice di $q=x^2+2y^2+3z^2+4xy-2yz$.
>>> soluzione
**La diagonale.** $1,2,3$.
---
**I termini misti.** $xy$: $2$ nei posti $(1,2)$ e $(2,1)$; $yz$: $-1$ nei posti $(2,3)$ e $(3,2)$; $xz$: $0$.
---
**La matrice.** $\begin{pmatrix}1&2&0\\2&2&-1\\0&-1&3\end{pmatrix}$.
:::

::: esercizio Punti stazionari di una cubica [medio]
Trova e classifica i punti stazionari di $f(x,y)=x^3-3x+y^2$.
>>> soluzione
**I punti.** $3x^2-3=0$ e $2y=0$: $(1,0)$ e $(-1,0)$.
---
**L'hessiana.** $\begin{pmatrix}6x&0\\0&2\end{pmatrix}$.
---
**La classificazione.** In $(1,0)$ è $\begin{pmatrix}6&0\\0&2\end{pmatrix}$: minimo, con $f=-2$. In $(-1,0)$ è $\begin{pmatrix}-6&0\\0&2\end{pmatrix}$: sella.
:::

::: esercizio Completamento del quadrato [medio]
Scrivi $q=2x^2+8xy+5y^2$ come somma di quadrati con coefficienti, classificala e trova un punto in cui è negativa.
>>> soluzione
**Il quadrato.** $2(x+2y)^2=2x^2+8xy+8y^2$, quindi $q=2(x+2y)^2-3y^2$.
---
**La classe.** Un segno più e un segno meno: indefinita. Infatti $\det=10-16=-6$.
---
**Il punto.** Si annulla il primo quadrato con $y=1$, $x=-2$: $q=8-16+5=-3$.
:::

::: esercizio Semidefinitezza di $B^{\mathsf T}B$ [avanzato]
Sia $B$ una matrice qualsiasi $m\times n$. Dimostra che $B^{\mathsf T}B$ è simmetrica e semidefinita positiva, e trova quando è definita positiva.
>>> soluzione
**La simmetria.** $(B^{\mathsf T}B)^{\mathsf T}=B^{\mathsf T}(B^{\mathsf T})^{\mathsf T}=B^{\mathsf T}B$.
---
**Il segno.** $\vect{x}^{\mathsf T}B^{\mathsf T}B\vect{x}=(B\vect{x})\cdot(B\vect{x})=\lVert B\vect{x}\rVert^2\ge 0$.
---
**Il caso definito.** Vale zero quando $B\vect{x}=\vect{0}$. Se le colonne di $B$ sono indipendenti accade soltanto per $\vect{x}=\vect{0}$, e la forma è definita positiva.
---
**Dove si incontra.** È la matrice delle equazioni normali. La somma dei quadrati degli scarti è quindi una valle, e per questo ha un minimo.
:::

## Hai capito? {#domande}

::: domanda Forma quadratica dalle curve di livello
Le linee di livello di una forma quadratica sono iperboli. Che cosa si sa del determinante?
( ) È positivo. | Con determinante positivo le linee sono ellissi.
(x) È negativo. | Le iperboli appartengono alle selle, cioè alle forme indefinite.
( ) È nullo. | In quel caso le linee sarebbero rette parallele.
:::

::: domanda Insufficienza dei valori sugli assi
Un tecnico verifica che $q(1,0)>0$ e $q(0,1)>0$ e conclude che la forma è definita positiva. Ha ragione?
( ) Sì, perché $(1,0)$ e $(0,1)$ sono una base. | La forma contiene i quadrati, e il valore su una combinazione dipende anche dal termine misto.
(x) No, manca il controllo sul termine misto. | Serve anche $ac-b^2>0$. Con $b$ grande la forma scende lungo una diagonale.
( ) No, perché servono infiniti controlli. | Due numeri bastano, purché siano $a$ e il determinante.
:::

::: domanda Traccia e determinante di una forma negativa
$A$ è una matrice $2\times 2$ definita negativa. Che cosa si può dire di $\det A$?
( ) È negativo. | Un determinante negativo indica una sella.
(x) È positivo. | Per $2\times 2$ cambiare segno ad $A$ moltiplica il determinante per $(-1)^2=1$, e $-A$ è definita positiva.
( ) Può avere qualunque segno. | Il criterio lo fissa: collina e valle hanno entrambe $ac-b^2>0$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una forma quadratica è $\vect{x}^{\mathsf T}A\vect{x}$ con $A$ simmetrica; il coefficiente di $xy$ si divide in due.
- Valle, collina, sella, canale: definita positiva, definita negativa, indefinita, semidefinita.
- In due variabili decidono $a$ e $ac-b^2$.
- Nei punti stazionari di una funzione decide l'hessiana.
- Il controllo lungo gli assi può ingannare: contano le direzioni proprie della superficie.
:::

**Prima di questa lezione**: [Prodotto scalare, basi ortonormali, proiezioni](unit:ortogonalita-e-minimi-quadrati-2).

**Dopo questa lezione**: [Il teorema spettrale](unit:teorema-spettrale-e-forme-quadratiche-2), che trova le direzioni proprie in ogni dimensione.

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, il capitolo sulle matrici definite positive; J. Milnor, *Morse Theory*, le prime pagine, su valli e selle.
