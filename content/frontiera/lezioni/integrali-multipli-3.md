---
unit: integrali-multipli-3
titolo: Cambio di variabili
sottotitolo: Quanto vale una cella quando la griglia si piega, e l'area della campana
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Volume sotto una funzione radiale
Un irrigatore bagna un campo in modo uguale in ogni direzione: a distanza $r$ cadono $e^{-r^2}$ centimetri d'acqua. Quanta ne esce in tutto? In $x$ e $y$ serve integrare $e^{-x^2-y^2}$, e nessuna primitiva aiuta. Eppure il disegno è fatto di cerchi: possibile che la griglia di quadretti sia la scelta giusta?
:::

Descrivere un disco con ascisse e ordinate obbliga a radici quadrate negli estremi. Con distanza e angolo lo stesso disco è un rettangolo: $0\le r\le R$, $0\le\theta\le2\pi$. Il prezzo da pagare è uno solo. Le celle della nuova griglia hanno aree diverse, e bisogna sapere quanto valgono.

## L'idea in parole {#idea}

::: idea Un foglio di gomma quadrettato
Si prenda un foglio di gomma quadrettato con coordinate $u$ e $v$, e lo si stenda sul piano tirandolo e piegandolo. Ogni quadratino arriva con un'area diversa. Per sommare correttamente una quantità sparsa sul piano, il contributo di ogni quadratino va moltiplicato per quanto si è **allargato** proprio lì.
:::

Quanto si è allargato lo dice un determinante. Da vicino ogni mappa liscia somiglia a un'applicazione lineare, quella delle derivate parziali, e un'applicazione lineare moltiplica tutte le aree per il valore assoluto del suo determinante. La novità è che qui il determinante cambia da punto a punto.

Per le coordinate polari si vede anche a occhio. Una cella larga $dr$ e di apertura $d\theta$ è quasi un rettangolo: un lato è $dr$, l'altro è l'arco $r\,d\theta$, che cresce con la distanza dal centro. L'area è $r\,dr\,d\theta$.

L'analogia della gomma ha due limiti.

- Il foglio deve coprire la regione una volta sola. Facendo girare $\theta$ da $0$ a $4\pi$ il disco viene coperto due volte, e il risultato raddoppia.
- In qualche punto la gomma può strapparsi o schiacciarsi. Nelle polari tutto il lato $r=0$ finisce nell'origine: è un punto solo, senza area, e l'integrale non se ne accorge.

## L'esperimento guidato {#esperimento}

::: previsione Area di due celle polari
Due celle polari hanno gli stessi $dr=0{,}4$ e $d\theta=30°$. Una è centrata a distanza $0{,}2$, l'altra a distanza $1{,}8$. La seconda è più grande di:
( ) $3$
(x) $9$
( ) $81$
>>> esito
L'area è $r\,dr\,d\theta$: cresce in proporzione a $r$, e $\tfrac{1{,}8}{0{,}2}=9$. Un fattore $81$ si avrebbe ingrandendo la cella in tutte e due le direzioni; qui la larghezza $dr$ resta ferma.
:::

::: laboratorio doppi
{"vista":"cambio","scelte":[{"nome":"polari","mappa":["u*cos(v)","u*sin(v)"],"nomi":["r","θ"],"u":[0,2],"v":[0,6.283185307],"x":[-2.2,2.2],"cy":0,"nu":5,"nv":12,"cella":[3,1],"tex":"x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad |\\det J|=r"},{"nome":"una spinta di lato","mappa":["u+v/2","v"],"nomi":["u","v"],"u":[0,2],"v":[0,2],"x":[-0.4,3.4],"cy":1,"nu":5,"nv":5,"cella":[2,2],"tex":"x=u+\\tfrac v2,\\quad y=v,\\quad |\\det J|=1"},{"nome":"un'ellisse","mappa":["2*u*cos(v)","u*sin(v)"],"nomi":["r","θ"],"u":[0,1],"v":[0,6.283185307],"x":[-2.2,2.2],"cy":0,"nu":4,"nv":12,"cella":[2,1],"tex":"x=2r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad |\\det J|=2r"},{"nome":"una griglia di parabole","mappa":["u^2-v^2","2*u*v"],"nomi":["u","v"],"u":[0,1.2],"v":[0,1.2],"x":[-1.6,1.6],"cy":1.4,"nu":6,"nv":6,"cella":[4,2],"tex":"x=u^2-v^2,\\quad y=2uv,\\quad |\\det J|=4(u^2+v^2)"}]}
---
Sposta la cella verso il centro del disco e lontano: come cambia il rapporto fra le aree? Nella spinta di lato la forma cambia, l'area no. Con le parabole rimpicciolisci la cella e guarda i due numeri in fondo avvicinarsi.
:::

Nelle polari e nell'ellisse il rapporto coincide sempre con il determinante preso al centro della cella. Con le parabole una cella grande dà un numero un po' diverso, perché al suo interno il determinante cambia: la formula parla di celle piccolissime.

## Il formalismo {#formalismo}

::: legge Cambio di variabili
Sia $x=X(u,v)$, $y=Y(u,v)$ una mappa liscia che porta $S$ su $D$ una volta sola. Posto

$$J=\begin{pmatrix}X_u&X_v\\Y_u&Y_v\end{pmatrix},\qquad\iint_Df(x,y)\,dx\,dy=\iint_Sf\big(X(u,v),Y(u,v)\big)\,|\det J|\,du\,dv.$$

La mappa può schiacciarsi o sovrapporsi in un insieme di area zero, come un bordo.
:::

::: lettura La cella polare
{"w":412,"h":242,"items":[{"t":"line","p":[46,214,388,214],"c":"muted","w":1.4},{"t":"poly","pts":[[134.0,214.0],[134.0,211.8],[133.9,209.7],[133.8,207.5],[133.6,205.4],[133.3,203.2],[133.1,201.1],[132.7,199.0],[132.3,196.9],[131.9,194.8],[131.4,192.7],[130.8,190.6],[130.2,188.5],[129.6,186.4],[128.9,184.4],[128.1,182.4],[127.3,180.4],[126.5,178.4],[125.6,176.4],[124.6,174.5],[123.6,172.6],[122.6,170.7],[121.5,168.8],[120.4,167.0],[119.2,165.2],[118.0,163.4],[116.7,161.7],[115.4,159.9],[114.1,158.3],[112.7,156.6],[111.3,155.0],[109.8,153.4],[108.3,151.9],[106.8,150.4],[105.2,148.9],[103.6,147.5],[101.9,146.1],[100.3,144.7],[98.5,143.4],[96.8,142.1],[95.0,140.9]],"c":"muted","w":1.3},{"t":"poly","pts":[[222.0,214.0],[221.9,209.7],[221.8,205.4],[221.5,201.1],[221.2,196.8],[220.7,192.5],[220.1,188.2],[219.4,184.0],[218.6,179.7],[217.7,175.5],[216.7,171.3],[215.6,167.1],[214.4,163.0],[213.1,158.9],[211.7,154.8],[210.2,150.8],[208.6,146.8],[207.0,142.8],[205.2,138.9],[203.3,135.0],[201.3,131.2],[199.2,127.4],[197.0,123.7],[194.8,120.0],[192.4,116.4],[190.0,112.8],[187.5,109.3],[184.9,105.9],[182.2,102.5],[179.4,99.2],[176.6,96.0],[173.6,92.8],[170.6,89.7],[167.5,86.7],[164.4,83.8],[161.2,80.9],[157.9,78.1],[154.5,75.4],[151.1,72.8],[147.6,70.3],[144.0,67.8]],"c":"muted","w":1.3},{"t":"poly","pts":[[288.0,214.0],[287.9,208.1],[287.7,202.1],[287.3,196.2],[286.8,190.3],[286.2,184.4],[285.4,178.6],[284.4,172.7],[283.4,166.9],[282.1,161.1],[280.8,155.3],[279.3,149.6],[277.6,143.9],[275.8,138.2],[273.9,132.6],[271.8,127.1],[269.6,121.5],[267.3,116.1],[264.8,110.7],[262.3,105.4],[259.5,100.1],[256.7,94.9],[253.7,89.8],[250.6,84.7],[247.4,79.8],[244.0,74.9],[240.5,70.1],[237.0,65.3],[233.3,60.7],[229.4,56.2],[225.5,51.7],[221.5,47.4],[217.4,43.1],[213.1,39.0],[208.8,34.9],[204.3,31.0],[199.8,27.2],[195.2,23.5],[190.5,19.9],[185.7,16.4],[180.8,13.0]],"c":"muted","w":1.3},{"t":"line","p":[46,214,298.0,101.5],"c":"muted","w":1.3},{"t":"line","p":[46,214,226.1,4.8],"c":"muted","w":1.3},{"t":"poly","pts":[[206.7,142.2],[205.1,138.7],[203.4,135.2],[201.6,131.8],[199.8,128.4],[197.9,125.0],[195.9,121.7],[193.8,118.4],[191.7,115.2],[189.4,112.0],[187.2,108.9],[184.8,105.8],[182.4,102.8],[179.9,99.8],[177.4,96.9],[174.8,94.0],[172.1,91.2],[169.4,88.5],[166.6,85.8],[163.7,83.2],[160.8,80.6],[203.9,30.6],[207.9,34.1],[211.8,37.7],[215.6,41.4],[219.4,45.2],[223.1,49.0],[226.7,53.0],[230.2,57.0],[233.6,61.1],[236.9,65.2],[240.1,69.5],[243.2,73.8],[246.3,78.2],[249.2,82.6],[252.1,87.1],[254.8,91.7],[257.4,96.3],[260.0,101.0],[262.4,105.7],[264.7,110.5],[267.0,115.3]],"close":true,"c":"force3","w":2},{"t":"poly","pts":[[206.7,142.2],[205.1,138.7],[203.4,135.2],[201.6,131.8],[199.8,128.4],[197.9,125.0],[195.9,121.7],[193.8,118.4],[191.7,115.2],[189.4,112.0],[187.2,108.9],[184.8,105.8],[182.4,102.8],[179.9,99.8],[177.4,96.9],[174.8,94.0],[172.1,91.2],[169.4,88.5],[166.6,85.8],[163.7,83.2],[160.8,80.6]],"c":"force","w":4.5,"parte":"a"},{"t":"line","p":[206.7,142.2,267.0,115.3],"c":"force2","w":4.5,"parte":"r"},{"t":"poly","pts":[[93.5,192.8],[92.9,191.5],[92.2,190.2],[91.6,189.0],[90.9,187.7],[90.1,186.5],[89.4,185.3],[88.5,184.1],[87.7,182.9],[86.8,181.8],[85.9,180.7],[85.0,179.6],[84.0,178.6],[83.1,177.5],[82.0,176.5],[81.0,175.5],[79.9,174.6]],"c":"accent","w":2.4},{"t":"text","p":[105.4,169.8],"s":"dθ","c":"accent","size":16},{"t":"text","p":[163.1,126.8],"s":"r dθ","c":"force","size":17,"parte":"a"},{"t":"text","p":[250.8,150.8],"s":"dr","c":"force2","size":17,"parte":"r"},{"t":"text","p":[213.6,89.2],"s":"dA","c":"force3","size":17},{"t":"text","p":[146,234],"s":"r","c":"muted","size":17,"i":true}]}
---
$$dA=\parte{a}{r\,d\theta}\cdot\parte{r}{dr}\qquad\iint_Df\,dA=\iint_Sf(r\cos\theta,r\sin\theta)\;\parte{a}{r}\,dr\,d\theta$$

[r] $dr$ : lo spessore della cella, uguale a ogni distanza
[a] $r\,d\theta$ : l'arco: a parità di angolo cresce con $r$
:::

È la versione a due dimensioni della sostituzione. In una variabile $dx=g'(u)\,du$, e la derivata dice quanto si allunga un segmentino; qui il determinante dice quanto si allarga un quadratino. Il valore assoluto serve perché le aree restano positive anche quando la mappa rovescia il foglio.

| Coordinate | Mappa | Elemento di area o di volume |
|---|---|---|
| polari | $x=r\cos\theta$, $y=r\sin\theta$ | $r\,dr\,d\theta$ |
| ellittiche | $x=ar\cos\theta$, $y=br\sin\theta$ | $ab\,r\,dr\,d\theta$ |
| cilindriche | polari, con $z$ libera | $r\,dr\,d\theta\,dz$ |
| sferiche | $z=\rho\cos\varphi$, $r=\rho\sin\varphi$ | $\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ |

Due segnali suggeriscono di cambiare. Uno viene dalla regione: dischi, corone, spicchi chiamano le polari; un parallelogramma chiama le combinazioni che danno i suoi lati. L'altro viene dall'integrando: $x^2+y^2$ diventa $r^2$, una funzione di $x+y$ e $x-y$ chiede quelle due come variabili.

**Un controllo sempre disponibile.** Con $f=1$ la formula deve dare l'area della regione. Per il disco di raggio $R$ in polari $\int_0^{2\pi}\int_0^Rr\,dr\,d\theta=\pi R^2$; per l'ellisse di semiassi $a$ e $b$, che è l'immagine del disco di raggio uno, il fattore $ab\,r$ dà $\pi ab$. Un determinante sbagliato si scopre in una riga. Vale anche una regola di composizione: facendo due cambi uno dopo l'altro i fattori si moltiplicano, e tornando indietro il fattore è l'inverso, come accade per i determinanti di matrici.

::: approfondimento Caratterizzazione della funzione gaussiana
Il trucco dell'irrigatore, reso popolare da Poisson, sembra un colpo di fortuna: il prodotto di due campane uguali, $e^{-x^2}e^{-y^2}$, dipende soltanto dalla distanza. John Herschel nel 1850 e James Clerk Maxwell nel 1860 capirono che il discorso si può rovesciare. Se gli errori di un tiro al bersaglio in orizzontale e in verticale sono indipendenti, e se nessuna direzione è privilegiata, allora la loro legge **deve** essere una campana. Maxwell applicò il ragionamento alle velocità delle molecole di un gas, ottenendo la distribuzione che porta il suo nome senza seguire un solo urto. La funzione che rende facile l'integrale è la stessa che la simmetria impone, e l'integrale è facile per colpa della simmetria.
:::

## Le dimostrazioni {#dimostrazione}

**Una cella piccola è quasi un parallelogramma.** Sia $Q$ un quadratino di lato $h$ con un vertice in $(u_0,v_0)$. Per la definizione di differenziale, l'immagine dei suoi punti è

$$P_0+J\begin{pmatrix}u-u_0\\v-v_0\end{pmatrix}+\text{errore},$$

con un errore che diviso per $h$ tende a zero. L'immagine di $Q$ sta quindi fra due parallelogrammi concentrici di lati quasi uguali a $h\,(X_u,Y_u)$ e $h\,(X_v,Y_v)$, e la sua area è $|\det J|\,h^2$ più un resto trascurabile rispetto a $h^2$.

**La somma.** Sommando $f$ per l'area su tutte le celle si ottiene una somma di Riemann di $f\,|\det J|$ su $S$, più un resto totale pari al numero di celle, circa $\tfrac{|S|}{h^2}$, per una quantità trascurabile rispetto a $h^2$: tende a zero. $\square$

**L'area della campana.** Sia $I=\int_{-\infty}^\infty e^{-x^2}dx$. Allora

$$I^2=\iint_{\mathbb R^2}e^{-x^2-y^2}\,dA=\int_0^{2\pi}\!\int_0^\infty e^{-r^2}\,r\,dr\,d\theta=2\pi\cdot\tfrac12=\pi.$$

Il fattore $r$, portato in dono dalla cella, è ciò che mancava per avere una primitiva: $-\tfrac12e^{-r^2}$. Quindi $I=\sqrt\pi$. $\square$

## Esempi svolti {#esempi}

::: esempio Integrale gaussiano in coordinate polari
Con $r$ in metri e $e^{-r^2}$ in centimetri, quanta acqua cade nel primo metro, e quanta in tutto?

**Entro R.** $2\pi\int_0^Re^{-r^2}r\,dr=\pi\left(1-e^{-R^2}\right)$.

**I numeri.** In tutto $\pi$ centimetri per metro quadrato, cioè $31{,}4$ litri. Nel primo metro il $63\%$, $19{,}9$ litri.
:::

::: esempio Volume sotto un paraboloide
Trovare il volume fra $z=4-x^2-y^2$ e il piano $z=0$.

**La regione.** Il tetto tocca terra su $x^2+y^2=4$: un disco di raggio $2$.

**Il conto.** $\int_0^{2\pi}\int_0^2(4-r^2)\,r\,dr\,d\theta=2\pi\left(8-4\right)=8\pi=25{,}1$.

**Il controllo.** Il cilindro che la contiene ha volume $16\pi$: la cupola ne occupa la metà, come sapeva già Archimede.
:::

::: esempio Integrale su un parallelogramma
$D$ è dato da $0\le x+y\le2$, $0\le x-y\le1$. Calcolare $\iint_D(x+y)^2e^{x-y}\,dA$.

**Le variabili.** $u=x+y$, $v=x-y$, quindi $x=\tfrac{u+v}2$, $y=\tfrac{u-v}2$.

**Il determinante.** $J=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $\det J=-\tfrac12$: il fattore è $\tfrac12$.

**Il conto.** $\tfrac12\int_0^2u^2\,du\int_0^1e^v\,dv=\tfrac12\cdot\tfrac83\,(e-1)=2{,}29$.
:::

Il programma calcola $\iint(x^2+y^2)\,dA$ sul disco di raggio $2$, che vale anch'esso $8\pi$, con celle quadrate e con celle polari, a parità di numero.

```python Quadretti e spicchi
from math import pi

f = lambda r2: r2

def quadrate(n):
    h = 4 / n
    c = [-2 + (k + 0.5) * h for k in range(n)]
    return sum(f(x * x + y * y) for x in c for y in c if x * x + y * y < 4) * h * h

def polari(n):
    dr, dt = 2 / n, 2 * pi / n
    raggi = [(k + 0.5) * dr for k in range(n)]
    return sum(f(r * r) * r * dr * dt for r in raggi for _ in range(n))

for n in (5, 10, 20, 40):
    q, p = quadrate(n), polari(n)
    print(f"{n * n:5} celle   quadrate {q - 8 * pi:+.4f}   polari {p - 8 * pi:+.4f}")
>>> uscita
   25 celle   quadrate +2.7201   polari -0.5027
  100 celle   quadrate +0.8769   polari -0.1257
  400 celle   quadrate +0.2849   polari -0.0314
 1600 celle   quadrate +0.2937   polari -0.0079
```

I numeri sono gli errori. Nelle celle polari l'errore si divide per quattro a ogni raddoppio, con regolarità. In quelle quadrate dipende da come i quadretti tagliano il bordo: cala a scatti, e da $400$ a $1600$ celle resta fermo.

## Gli errori tipici {#errori}

::: errore Omissione del fattore $r$
$\int_0^{2\pi}\int_0^2dr\,d\theta=4\pi$ sembra l'area di un disco di raggio $2$, per caso. Con raggio $3$ darebbe $6\pi$ al posto di $9\pi$. L'elemento di area è $r\,dr\,d\theta$.
:::

::: errore Determinante della trasformazione inversa
Con $u=x+y$, $v=x-y$ il determinante di $(u,v)$ rispetto a $(x,y)$ è $-2$; quello che serve, di $(x,y)$ rispetto a $(u,v)$, è l'inverso. Un controllo rapido: il quadrato unitario in $u,v$ corrisponde a un'area più piccola.
:::

::: errore Regione non trasformata
Gli estremi vanno riscritti nelle variabili nuove. Il quadrato $[0,1]\times[0,1]$ in polari ha un bordo scomodo, $r=\tfrac1{\cos\theta}$: a volte è il segno che conveniva restare in $x$ e $y$.
:::

## Esercizi {#esercizi}

::: esercizio Integrale di $x^2+y^2$ su un disco [base]
Calcola $\iint_D(x^2+y^2)\,dA$ sul disco di raggio $3$.
>>> soluzione
**In polari.** $\int_0^{2\pi}\int_0^3r^2\cdot r\,dr\,d\theta$.
---
**Il conto.** $2\pi\cdot\tfrac{81}4=\tfrac{81\pi}2=127{,}2$.
:::

::: esercizio Area di un settore di corona [base]
Trova l'area della regione $1\le r\le2$, $0\le\theta\le\tfrac\pi3$.
>>> soluzione
**Il conto.** $\tfrac\pi3\int_1^2r\,dr=\tfrac\pi3\cdot\tfrac32=\tfrac\pi2$.
---
**Il controllo.** La corona intera ha area $4\pi-\pi=3\pi$, e lo spicchio ne è un sesto, perché $\tfrac\pi3$ è un sesto di giro.
:::

::: esercizio Distribuzione di Rayleigh [medio]
Gli errori orizzontale e verticale di un tiro sono indipendenti, con densità $\tfrac1{\sqrt{2\pi}}e^{-x^2/2}$ ciascuno, in centimetri. Con quale probabilità si colpisce entro $1$ cm dal centro? Quale cerchio raccoglie la metà dei tiri?
>>> soluzione
**La densità congiunta.** $\tfrac1{2\pi}e^{-r^2/2}$.
---
**Entro R.** $\int_0^Re^{-r^2/2}\,r\,dr=1-e^{-R^2/2}$. Per $R=1$ è $0{,}393$, meno della probabilità $0{,}683$ di stare entro $1$ su un asse solo.
---
**La metà.** $e^{-R^2/2}=\tfrac12$: $R=\sqrt{2\ln2}=1{,}18$ cm.
:::

::: esercizio Volume della sfera in coordinate polari [medio]
In polari la mezza sfera di raggio $R$ è il volume sotto $z=\sqrt{R^2-r^2}$. Trova il volume della sfera. Poi ritrovalo con le coordinate sferiche.
>>> soluzione
**Con le polari.** $2\cdot2\pi\int_0^R\sqrt{R^2-r^2}\,r\,dr=4\pi\Big[-\tfrac13(R^2-r^2)^{3/2}\Big]_0^R=\tfrac43\pi R^3$.
---
**Con le sferiche.** $\int_0^{2\pi}d\theta\int_0^\pi\sin\varphi\,d\varphi\int_0^R\rho^2\,d\rho=2\pi\cdot2\cdot\tfrac{R^3}3$.
---
**Da guardare.** In sferiche la palla è una scatola, e l'integrale si spezza in tre fattori: il giro, l'altezza, la distanza dal centro.
:::

::: esercizio Convergenza vicino a una singolarità [avanzato]
Per quali $\alpha$ converge $\iint_{r\le1}\dfrac{dA}{r^\alpha}$? Confronta con $\int_0^1\tfrac{dx}{x^\alpha}$, e prevedi che cosa accade in tre dimensioni.
>>> soluzione
**In polari.** $2\pi\int_0^1r^{1-\alpha}\,dr$, che converge per $1-\alpha>-1$, cioè $\alpha<2$.
---
**Il confronto.** In una dimensione serve $\alpha<1$. In tre l'elemento è $\rho^2d\rho$, e basta $\alpha<3$: più dimensioni ci sono, meno spazio c'è vicino a un punto.
---
**La conseguenza.** Il campo gravitazionale di una massa puntiforme cresce come $\tfrac1{\rho^2}$, e resta integrabile: per questo l'attrazione dentro la Terra è finita.
:::

## Hai capito? {#domande}

::: domanda Dipendenza dell'area dal raggio
Una cella polare con $dr$ e $d\theta$ fissati viene spostata a distanza doppia dal centro. La sua area:
( ) Resta la stessa. | Resta la stessa la sua immagine nel piano $(r,\theta)$.
(x) Raddoppia. | L'arco $r\,d\theta$ raddoppia, lo spessore $dr$ resta.
( ) Quadruplica. | Accadrebbe se raddoppiasse anche lo spessore.
:::

::: domanda Valore assoluto del determinante
In un cambio di variabili $\det J=-3$ ovunque. Nell'integrale doppio va messo il fattore:
( ) $-3$ | Darebbe un'area negativa.
(x) $3$ | Il segno dice che la mappa rovescia il foglio; le aree si moltiplicano per tre.
( ) $\tfrac13$ | È il fattore della trasformazione inversa.
:::

::: domanda Integrale gaussiano su una retta
Il volume sotto $e^{-x^2-y^2}$ su tutto il piano è $\pi$. L'area sotto $e^{-x^2}$ su tutta la retta è:
( ) $\tfrac\pi2$ | Dividere per due supporrebbe che il volume sia una somma.
( ) $\pi$ | È il quadrato di ciò che si cerca.
(x) $\sqrt\pi$ | Il volume è il prodotto di due aree uguali.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Cambiando variabili ogni cella va pesata con $|\det J|$, quanto la mappa allarga le aree in quel punto.
- In polari $dA=r\,dr\,d\theta$.
- Si cambia per semplificare la regione, l'integrando, o tutti e due; gli estremi vanno riscritti.
- $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$, passando per il piano.
:::

**Prima di questa lezione**: [Integrazione su regioni generali](unit:integrali-multipli-2).

**Dopo questa lezione**: [Masse, baricentri, probabilità](unit:integrali-multipli-4).

**Per approfondire**: M. Bramanti, C. D. Pagani e S. Salsa, *Analisi matematica 2*; J. C. Maxwell, *Illustrations of the Dynamical Theory of Gases*, 1860.
