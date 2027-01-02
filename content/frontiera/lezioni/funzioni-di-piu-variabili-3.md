---
unit: funzioni-di-piu-variabili-3
titolo: Regola della catena e derivate seconde
sottotitolo: Derivare funzioni composte, curve nascoste in un'equazione, superfici che si piegano
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Derivata lungo un percorso
In una sala la temperatura $T(x,y)$ dipende dal posto. Una persona attraversa la sala seguendo una traiettoria $(x(t),y(t))$, e un termometro nella sua tasca segna un numero che cambia nel tempo. Con quale ritmo? La sala è ferma, la persona si muove: il ritmo dipende insieme dalla pendenza del campo e dalla velocità.
:::

Quando le grandezze sono annidate una nell'altra, il calcolo delle derivate diventa una contabilità di percorsi: quanto influisce ogni variabile, attraverso ogni strada. In questa lezione impariamo a tenerla in ordine. Poi facciamo un passo oltre il piano tangente e descriviamo come una superficie si curva, con quattro derivate seconde raccolte in una matrice. Sono gli attrezzi con cui, nella prossima stazione, cercheremo massimi e minimi.

## L'idea in parole {#idea}

::: idea Sommare i contributi di ogni strada
Se $z$ dipende da $x$ e da $y$, ed entrambe dipendono da $t$, un piccolo cambiamento di $t$ arriva a $z$ per due strade. Lungo ciascuna gli effetti si moltiplicano, come i rapporti di una catena di ingranaggi. Alla fine i contributi delle strade si sommano.
:::

È il modo in cui un aumento del petrolio arriva al prezzo del pane: attraverso il trasporto, attraverso i concimi, attraverso il forno. Su ogni strada si moltiplicano le sensibilità, e l'effetto totale è la somma. Se una strada manca il suo contributo è zero; se una sensibilità è negativa quella strada compensa le altre.

Per la curvatura serve un'altra immagine. Una sella da cavallo si piega in su dalla testa alla coda e in giù da un fianco all'altro. Un numero solo è insufficiente a descriverla: servono la curvatura in $x$, quella in $y$, e una terza grandezza che dice quanto la superficie è svergolata, cioè quanto la pendenza in $x$ cambia mentre ci si sposta in $y$.

L'analogia dei prezzi ha due limiti.

- Nell'economia gli effetti arrivano in tempi diversi. Qui sono istantanei, e valgono per variazioni piccolissime.
- Le strade di un'economia possono formare cicli. Nella regola della catena il percorso va dalle variabili al risultato senza ritorni.

## L'esperimento guidato {#esperimento}

::: previsione Punto di sella con derivate pure positive
$f=x^2+3xy+y^2$. Lungo l'asse $x$ è una parabola che sale, lungo l'asse $y$ anche. Che cos'è l'origine?
( ) un minimo, perché sale in entrambe le direzioni
( ) un massimo
(x) una sella
>>> esito
Lungo $y=-x$ si ha $f=x^2-3x^2+x^2=-x^2$: si scende. Il termine misto, invisibile sugli assi, vince in diagonale. Guardare due direzioni non basta, e la derivata mista serve a questo.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"x^2+3*x*y+y^2","x":[-3,3],"x0":0,"y0":0,"angolo":0,"scelte":[{"nome":"x² + 3xy + y²","f":"x^2+3*x*y+y^2","x":[-3,3],"x0":0,"y0":0,"angolo":0},{"nome":"x² + xy + y²","f":"x^2+x*y+y^2","x":[-3,3],"x0":0,"y0":0,"angolo":0},{"nome":"x³ − 3xy²","f":"x^3-3*x*y^2","x":[-3,3],"x0":0,"y0":0,"angolo":0}]}
---
Resta nell'origine e ruota la direzione: il profilo sotto la mappa si piega in su o in giù? Per quali angoli cambia? Nella seconda funzione il termine misto è più piccolo: che cosa succede? Nella terza conta quante volte il profilo si capovolge in un giro.
:::

Nella prima il profilo è in su attorno a $45°$ e in giù attorno a $135°$. Nella seconda è sempre in su: il termine misto è troppo debole per vincere. Nella terza la curvatura è nulla in ogni direzione, e il profilo è una cubica; il paesaggio ha tre salite e tre discese, e si chiama sella di scimmia, perché c'è posto anche per la coda.

## Il formalismo {#formalismo}

::: legge Regola della catena
Se $z=f(x,y)$ con $x=x(t)$, $y=y(t)$, tutte lisce,

$$\frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}=\nabla f\cdot\mathbf r'(t).$$

Se $x$ e $y$ dipendono da più variabili, si scrive una riga come questa per ciascuna.
:::

::: lettura Le strade da t a z
{"w":412,"h":212,"items":[{"t":"arrow","p":[74,92,176,52],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[234,52,336,92],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[74,120,176,160],"c":"force2","w":3,"parte":"b"},{"t":"arrow","p":[234,160,336,120],"c":"force2","w":3,"parte":"b"},{"t":"rect","p":[23.0,86,46,40],"c":"body","r":9},{"t":"text","p":[46,112],"s":"t","c":"ax","size":19,"i":true},{"t":"rect","p":[182.0,24,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[205,50],"s":"x","c":"force","size":19,"i":true,"parte":"a"},{"t":"rect","p":[182.0,148,46,40],"c":"body","r":9,"parte":"b"},{"t":"text","p":[205,174],"s":"y","c":"force2","size":19,"i":true,"parte":"b"},{"t":"rect","p":[343.0,86,46,40],"c":"body","r":9},{"t":"text","p":[366,112],"s":"z","c":"ax","size":19,"i":true},{"t":"text","p":[108,56],"s":"dx/dt","c":"force","size":16,"parte":"a"},{"t":"text","p":[306,56],"s":"∂z/∂x","c":"force","size":16,"parte":"a"},{"t":"text","p":[108,168],"s":"dy/dt","c":"force2","size":16,"parte":"b"},{"t":"text","p":[306,168],"s":"∂z/∂y","c":"force2","size":16,"parte":"b"}]}
---
$$\frac{dz}{dt}=\parte{a}{\frac{\partial z}{\partial x}\frac{dx}{dt}}+\parte{b}{\frac{\partial z}{\partial y}\frac{dy}{dt}}$$

[a] $\tfrac{\partial z}{\partial x}\tfrac{dx}{dt}$ : la strada che passa per $x$: si moltiplica lungo il percorso
[b] $\tfrac{\partial z}{\partial y}\tfrac{dy}{dt}$ : quella che passa per $y$: alla fine si somma
:::

In forma di matrici la regola è una riga sola: la jacobiana di una composizione è il **prodotto** delle jacobiane. Comporre funzioni lisce, da vicino, è comporre applicazioni lineari.

La regola risolve anche un problema antico. Un'equazione $F(x,y)=0$ descrive spesso una curva senza che si sappia ricavare $y$. Se la si pensa come $y(x)$ e si deriva $F(x,y(x))=0$, si ottiene $F_x+F_y\,y'=0$.

::: legge Funzione implicita
Se $F$ è liscia, $F(a,b)=0$ e $F_y(a,b)\neq0$, vicino ad $(a,b)$ l'equazione definisce una sola funzione liscia $y(x)$, con $y'=-\dfrac{F_x}{F_y}$.
:::

**Derivare due volte.** Le derivate seconde sono quattro: $f_{xx}$, $f_{xy}$, $f_{yx}$, $f_{yy}$. Se sono continue, l'ordine è irrilevante: $f_{xy}=f_{yx}$, il **teorema di Schwarz**. Si raccolgono nella matrice **hessiana**, che quindi è simmetrica:

$$H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}.$$

::: legge Formula di Taylor in due variabili
Con $\mathbf h=(h,k)$ e le derivate calcolate in $(a,b)$,

$$f(a+h,b+k)=f(a,b)+\nabla f\cdot\mathbf h+\tfrac12\,\mathbf h^T H\,\mathbf h+o\big(|\mathbf h|^2\big).$$
:::

Il termine quadratico è $\tfrac12(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2)$: una forma quadratica. La curvatura lungo una direzione $\mathbf u$ è $\mathbf u^TH\mathbf u$, e gli autovettori di $H$ sono le direzioni in cui il termine misto sparisce. Il settore di algebra lineare ha già fatto il lavoro.

| Che cosa si cerca | Formula |
|---|---|
| ritmo lungo un cammino | $\nabla f\cdot\mathbf r'$ |
| pendenza di una curva $F=0$ | $-F_x/F_y$ |
| curvatura nella direzione $\mathbf u$ | $\mathbf u^TH\,\mathbf u$ |

::: approfondimento Relazioni di Maxwell
L'energia libera $F(T,V)$ di un gas dipende da temperatura e volume, e le sue derivate sono l'entropia, $S=-F_T$, e la pressione, $p=-F_V$. Il teorema di Schwarz dice che $F_{TV}=F_{VT}$, cioè $\tfrac{\partial S}{\partial V}=\tfrac{\partial p}{\partial T}$. A sinistra c'è una grandezza che nessuno strumento misura, a destra una che si legge scaldando un recipiente chiuso con un manometro. James Clerk Maxwell pubblicò quattro uguaglianze di questo tipo nel 1871, e gli ingegneri le usano ancora per compilare le tavole del vapore. Un fatto di pura analisi, l'ordine di derivazione è irrilevante, permette di conoscere una cosa misurandone un'altra.
:::

## Le dimostrazioni {#dimostrazione}

**La catena.** Per la differenziabilità, $\Delta z=f_x\,\Delta x+f_y\,\Delta y+o\left(\sqrt{\Delta x^2+\Delta y^2}\right)$. Si divide per $\Delta t$ e si fa tendere $\Delta t$ a zero: $\tfrac{\Delta x}{\Delta t}\to x'$, $\tfrac{\Delta y}{\Delta t}\to y'$, e l'ultimo termine, che è $o(1)$ per una quantità limitata, svanisce. $\square$

**Taylor da una variabile.** Si ponga $\varphi(t)=f(a+th,b+tk)$. Per la catena $\varphi'(t)=f_xh+f_yk$ e $\varphi''(t)=f_{xx}h^2+2f_{xy}hk+f_{yy}k^2$, dove si è usato Schwarz. La formula di Taylor per $\varphi$ fra $0$ e $1$, $\varphi(1)=\varphi(0)+\varphi'(0)+\tfrac12\varphi''(\xi)$, è quella cercata; la continuità delle derivate seconde permette di sostituire $\xi$ con $0$ a meno di $o(|\mathbf h|^2)$. $\square$

## Esempi svolti {#esempi}

::: esempio Variazione di temperatura lungo una traiettoria
$T(x,y)=20+0{,}5x-0{,}1y^2$ in gradi, con $x$ e $y$ in metri. Si passa per $(2,3)$ con velocità $(1,\,0{,}5)$ metri al secondo.

**Il campo.** $\nabla T=(0{,}5,\,-0{,}2y)=(0{,}5,\,-0{,}6)$ gradi al metro.

**Il ritmo.** $0{,}5\cdot1-0{,}6\cdot0{,}5=0{,}2$ gradi al secondo: il termometro sale.

**Se anche la sala si scalda.** Con $T(x,y,t)$ si aggiunge una terza strada, $\tfrac{\partial T}{\partial t}$. Meteorologi e fluidodinamici chiamano la somma derivata materiale: è il ritmo sentito da chi si muove con l'aria.
:::

::: esempio Derivazione implicita
La curva $x^3+y^3=6xy$ passa per $(3,3)$. Qual è la tangente?

**La funzione.** $F=x^3+y^3-6xy$: $F_x=3x^2-6y=9$, $F_y=3y^2-6x=9$.

**La pendenza.** $y'=-\tfrac99=-1$: la tangente è $x+y=6$.

**Dove il metodo si ferma.** Nell'origine $F_x=F_y=0$: la curva si incrocia con sé stessa, e una tangente sola manca.
:::

::: esempio Polinomio di Taylor del secondo ordine
Approssimare $f=e^x\ln(1+y)$ vicino a $(0,0)$ fino al secondo ordine.

**Le derivate.** $f_x=0$, $f_y=1$; $f_{xx}=0$, $f_{xy}=1$, $f_{yy}=-1$.

**Il polinomio.** $y+xy-\tfrac{y^2}2$. È lo stesso che si ottiene moltiplicando $1+x$ per $y-\tfrac{y^2}2$ e scartando il terzo grado.

**La prova.** In $(0{,}1;\,0{,}2)$ dà $0{,}2$; il valore vero è $0{,}2015$.
:::

Il programma usa la jacobiana per il metodo di Newton in due variabili: cerca dove il cerchio $x^2+y^2=4$ incontra l'iperbole $xy=1$.

```python Newton con una matrice
x, y = 2.0, 0.5
for giro in range(1, 6):
    F, G = x * x + y * y - 4, x * y - 1
    a, b, c, d = 2 * x, 2 * y, y, x          # la jacobiana
    det = a * d - b * c
    x -= (d * F - b * G) / det
    y -= (a * G - c * F) / det
    resto = abs(x * x + y * y - 4) + abs(x * y - 1)
    print(f"{giro}  x = {x:.12f}  y = {y:.12f}  {resto:.0e}")
>>> uscita
1  x = 1.933333333333  y = 0.516666666667  6e-03
2  x = 1.931852741096  y = 0.517637054822  5e-06
3  x = 1.931851652579  y = 0.517638090204  3e-12
4  x = 1.931851652578  y = 0.517638090205  4e-16
5  x = 1.931851652578  y = 0.517638090205  2e-16
```

A ogni giro le due equazioni si sostituiscono con i loro piani tangenti e si risolve un sistema lineare. Le cifre giuste raddoppiano, come in una variabile.

## Gli errori tipici {#errori}

::: errore Contributo trascurato nella regola della catena
Per $f(x,y)$ con $y=x^2$ la derivata totale è $f_x+2x\,f_y$. Scrivere soltanto $f_x$ tiene ferma $y$, che invece si muove con $x$.
:::

::: errore Segno nella derivazione implicita
$y'=-\tfrac{F_x}{F_y}$: il segno meno viene dal portare un termine dall'altra parte. Per il cerchio $x^2+y^2=1$ si ottiene $-\tfrac xy$, che nel primo quadrante scende, come deve.
:::

::: errore Curvatura giudicata dai soli assi
$f_{xx}>0$ e $f_{yy}>0$ lasciano aperta la possibilità di una sella. Decide il determinante $f_{xx}f_{yy}-f_{xy}^2$.
:::

## Esercizi {#esercizi}

::: esercizio Derivata di una funzione composta [base]
$z=x^2y$ con $x=\cos t$, $y=\sin t$. Calcola $\tfrac{dz}{dt}$ con la catena e controlla sostituendo prima.
>>> soluzione
**La catena.** $2xy(-\sin t)+x^2\cos t=-2\cos t\sin^2t+\cos^3t$.
---
**Il controllo.** $z=\cos^2t\sin t$, con derivata $-2\cos t\sin^2t+\cos^3t$. Coincidono.
:::

::: esercizio Matrice hessiana e teorema di Schwarz [base]
Calcola l'hessiana di $f=x^3y+y^2$ e verifica Schwarz. Quanto vale in $(1,2)$?
>>> soluzione
**Le prime.** $f_x=3x^2y$, $f_y=x^3+2y$.
---
**Le seconde.** $f_{xx}=6xy$, $f_{xy}=3x^2$, $f_{yx}=3x^2$, $f_{yy}=2$.
---
**Nel punto.** $\begin{pmatrix}12&3\\3&2\end{pmatrix}$, con determinante $15$.
:::

::: esercizio Variazione di pressione di un gas [medio]
Per una mole di gas ideale $p=\tfrac{RT}V$. In un istante $T=300$ K cresce di $2$ K/s e $V=0{,}025$ m³ cresce di $10^{-4}$ m³/s. La pressione sale o scende? ($R=8{,}314$)
>>> soluzione
**Le due strade.** $p'=\tfrac RV\,T'-\tfrac{RT}{V^2}\,V'$.
---
**I numeri.** $\tfrac{8{,}314}{0{,}025}\cdot2=665$ Pa/s; $\tfrac{8{,}314\cdot300}{0{,}000625}\cdot10^{-4}=399$ Pa/s.
---
**Il bilancio.** $p'=266$ Pa/s: sale, perché il riscaldamento prevale sull'espansione.
:::

::: esercizio Gradiente in coordinate polari [medio]
Con $x=r\cos\theta$, $y=r\sin\theta$ esprimi $f_r$ e $\tfrac1rf_\theta$ con $f_x$ e $f_y$, e mostra che $f_r^2+\tfrac1{r^2}f_\theta^2=|\nabla f|^2$.
>>> soluzione
**La catena.** $f_r=f_x\cos\theta+f_y\sin\theta$; $f_\theta=-f_xr\sin\theta+f_yr\cos\theta$.
---
**La lettura.** $f_r$ e $\tfrac1rf_\theta$ sono le componenti di $\nabla f$ lungo due direzioni perpendicolari, quella radiale e quella che gira.
---
**La somma.** Elevando al quadrato i termini misti si cancellano e resta $f_x^2+f_y^2$. La lunghezza di un vettore è la stessa in ogni base ortonormale.
:::

::: esercizio Equazione delle onde [avanzato]
Mostra che $u(x,t)=g(x-ct)+h(x+ct)$, con $g$ e $h$ lisce qualunque, risolve $u_{tt}=c^2u_{xx}$. Che cosa rappresentano i due pezzi?
>>> soluzione
**In x.** $u_x=g'+h'$, $u_{xx}=g''+h''$.
---
**In t.** Per la catena $u_t=-c\,g'+c\,h'$, $u_{tt}=c^2g''+c^2h''$. Coincide con $c^2u_{xx}$.
---
**Il significato.** $g(x-ct)$ è una forma che si sposta verso destra a velocità $c$ senza deformarsi, $h(x+ct)$ una che va a sinistra. È la soluzione generale dell'equazione della corda, trovata da d'Alembert nel 1747.
:::

## Hai capito? {#domande}

::: domanda Numero di contributi nella regola della catena
$w$ dipende da $x,y,z$, e ciascuna dipende da $s$ e $t$. Quanti termini ha $\tfrac{\partial w}{\partial s}$?
( ) Due. | Sono le variabili finali, $s$ e $t$; i termini corrispondono alle intermedie.
(x) Tre. | Uno per ogni variabile intermedia attraverso cui $s$ agisce.
( ) Sei. | Sono le strade in totale, contando anche quelle di $t$.
:::

::: domanda Simmetria delle derivate miste
Uno studente calcola $f_{xy}=2x$ e $f_{yx}=2y$ per un polinomio. Che cosa si conclude?
( ) Il polinomio viola il teorema. | I polinomi hanno derivate di ogni ordine continue.
(x) C'è un errore nei conti. | Le due miste devono coincidere: il confronto è un controllo gratuito.
( ) Vanno bene entrambe, dipende dall'ordine. | Per funzioni così regolari l'ordine è irrilevante.
:::

::: domanda Punti a tangente verticale
Per la curva $F(x,y)=0$, in un punto $F_y=0$ e $F_x\neq0$. Allora:
( ) La curva ha una tangente orizzontale. | Succede quando è $F_x$ a essere zero.
( ) Vicino al punto la curva manca. | Il punto è regolare: basta scambiare i ruoli delle variabili.
(x) La tangente è verticale, e conviene pensare $x$ come funzione di $y$. | Il gradiente è orizzontale, e la curva gli è perpendicolare.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Catena: si moltiplica lungo ogni strada e si somma fra le strade.
- Una curva $F=0$ ha pendenza $-\tfrac{F_x}{F_y}$, anche quando $y$ è impossibile da ricavare.
- Le derivate miste coincidono, e l'hessiana è una matrice simmetrica.
- Al secondo ordine una funzione è un numero, un gradiente e una forma quadratica.
:::

**Prima di questa lezione**: [Differenziabilità e piano tangente](unit:funzioni-di-piu-variabili-2). Per le forme quadratiche: [Forme quadratiche in due variabili](unit:teorema-spettrale-e-forme-quadratiche-1).

**Dopo questa lezione**: [Propagazione delle incertezze e retropropagazione](unit:funzioni-di-piu-variabili-4).

**Per approfondire**: J. H. Hubbard e B. B. Hubbard, *Vector Calculus, Linear Algebra, and Differential Forms*, i capitoli 1 e 2; H. B. Callen, *Thermodynamics*, sulle relazioni di Maxwell.
