---
unit: integrali-multipli-4
titolo: Masse, baricentri, probabilità
sottotitolo: Lo stesso integrale pesa un pianeta, fa ruotare un volano e prevede un incontro
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Punto di equilibrio di un vassoio
Un cameriere tiene in equilibrio su un dito un vassoio a forma di mezzo disco. Dove deve appoggiarlo? Una regista deve sapere con quale probabilità due attori, che arrivano a caso nell'ora, si incrociano sul set. Un geofisico conosce la densità della Terra strato per strato e ne vuole la massa. Sono tre domande diverse?
:::

Ogni volta c'è qualcosa sparso su una regione, materia o probabilità, con una densità che dice quanta ce n'è per unità di area. L'integrale raccoglie. Cambia soltanto **che cosa** si raccoglie: la densità stessa, la densità per una coordinata, la densità per il quadrato di una distanza. Da questi pochi integrali escono la massa, il punto di equilibrio, la fatica di far girare un oggetto, la probabilità di un evento.

## L'idea in parole {#idea}

::: idea Un'altalena con infiniti bambini
Un'altalena sta in equilibrio attorno al punto in cui i momenti si compensano: ogni bambino conta per il suo peso moltiplicato per la distanza dal perno. Il **baricentro** è la media delle posizioni, pesata con le masse. Se la massa è sparsa con continuità la media diventa un quoziente di due integrali.
:::

Una densità di probabilità si comporta come una massa complessiva uguale a uno, versata sul piano dei casi possibili. La probabilità di un evento è la massa caduta sulla regione che lo descrive. Il valore medio è il baricentro. La varianza misura quanto la massa sta lontana dal baricentro, e in meccanica la stessa quantità si chiama momento d'inerzia. È uno dei casi in cui un solo calcolo serve due scienze.

L'analogia fra massa e probabilità ha due limiti.

- La massa occupa un luogo, la probabilità descrive ciò che sappiamo. Un'informazione nuova la sposta all'istante, cosa che nessuna massa può fare.
- Una densità di probabilità può valere più di uno in un punto. Soltanto gli integrali sono probabilità, e quelli stanno fra zero e uno.

## L'esperimento guidato {#esperimento}

::: previsione Baricentro di un semidisco
Il vassoio è mezzo disco di raggio $30$ cm, uniforme. A quale distanza dal lato dritto sta il punto di equilibrio?
( ) $15$ cm, a metà altezza
(x) circa $12{,}7$ cm
( ) $10$ cm, a un terzo
>>> esito
Le strisce vicine al lato dritto sono più lunghe e pesano di più: il punto scende sotto la metà. Un terzo è la risposta del triangolo, che si stringe più in fretta. Per il mezzo disco è $\tfrac{4R}{3\pi}=0{,}424\,R$.
:::

::: laboratorio doppi
{"vista":"fette","f":"y","x":[-1,1],"sotto":"0","sopra":"sqrt(1-x^2)","altra":{"y":[0,1],"sinistra":"-sqrt(1-y^2)","destra":"sqrt(1-y^2)"},"finestra":[-1.35,1.35],"cy":0.5,"da":0.6,"scelte":[{"nome":"il vassoio","f":"y","x":[-1,1],"sotto":"0","sopra":"sqrt(1-x^2)","altra":{"y":[0,1],"sinistra":"-sqrt(1-y^2)","destra":"sqrt(1-y^2)"},"finestra":[-1.35,1.35],"cy":0.5,"da":0.6},{"nome":"due attese","f":"exp(-x-y)","x":[0,2],"sotto":"0","sopra":"2-x","altra":{"y":[0,2],"sinistra":"0","destra":"2-y"},"finestra":[-0.4,2.9],"cy":0.9,"da":0.5},{"nome":"una mensola triangolare","f":"x","x":[0,3],"sotto":"0","sopra":"3-x","altra":{"y":[0,3],"sinistra":"0","destra":"3-y"},"finestra":[-0.6,4.2],"cy":1.3,"da":0.5}]}
---
Per il vassoio di raggio $1$ porta la fetta fino in fondo e leggi $\iint y\,dA$; dividilo per l'area, $\tfrac\pi2$. Nelle «due attese» l'integrale è una probabilità: quale? Per la mensola dividi per l'area, $4{,}5$: dove sta il baricentro?
:::

Il vassoio dà $\tfrac23$ diviso $\tfrac\pi2$, cioè $0{,}424$. Le due attese hanno entrambe media un minuto: la regione $x+y\le2$ contiene i casi in cui la somma resta entro due minuti, e la probabilità è $0{,}594$. La mensola ha il baricentro in $(1,1)$, a un terzo da ogni lato.

## Il formalismo {#formalismo}

Sia $\delta(x,y)$ la densità, in chilogrammi per metro quadrato.

| Che cosa si raccoglie | Integrale | Significato |
|---|---|---|
| la densità | $M=\iint_D\delta\,dA$ | la massa |
| densità per posizione | $\bar x=\tfrac1M\iint_Dx\,\delta\,dA$, e così $\bar y$ | il baricentro |
| densità per distanza al quadrato | $I=\iint_Dd^2\,\delta\,dA$ | il momento d'inerzia attorno all'asse da cui si misura $d$ |

::: lettura Il punto di equilibrio
{"w":412,"h":226,"items":[{"t":"poly","pts":[[364.0,190.0],[363.8,181.7],[363.1,173.5],[362.1,165.3],[360.5,157.1],[358.6,149.1],[356.3,141.2],[353.5,133.4],[350.3,125.7],[346.8,118.3],[342.8,111.0],[338.5,103.9],[333.8,97.1],[328.8,90.6],[323.4,84.3],[317.7,78.3],[311.7,72.6],[305.4,67.2],[298.9,62.2],[292.1,57.5],[285.0,53.2],[277.7,49.2],[270.3,45.7],[262.6,42.5],[254.8,39.7],[246.9,37.4],[238.9,35.5],[230.7,33.9],[222.5,32.9],[214.3,32.2],[206.0,32.0],[197.7,32.2],[189.5,32.9],[181.3,33.9],[173.1,35.5],[165.1,37.4],[157.2,39.7],[149.4,42.5],[141.7,45.7],[134.3,49.2],[127.0,53.2],[119.9,57.5],[113.1,62.2],[106.6,67.2],[100.3,72.6],[94.3,78.3],[88.6,84.3],[83.2,90.6],[78.2,97.1],[73.5,103.9],[69.2,111.0],[65.2,118.3],[61.7,125.7],[58.5,133.4],[55.7,141.2],[53.4,149.1],[51.5,157.1],[49.9,165.3],[48.9,173.5],[48.2,181.7],[48.0,190.0]],"close":true,"c":"ax","w":3},{"t":"line","p":[206,190,206,32],"c":"muted","w":1.3,"dash":true},{"t":"poly","pts":[[82.0,97.6],[330.0,97.6],[330.0,86.5],[82.0,86.5]],"close":true,"c":"force2","w":2.8,"parte":"s"},{"t":"arrow","p":[272.4,190,272.4,97.6],"c":"force","w":2.8,"parte":"h"},{"t":"text","p":[286.4,147.0],"s":"y","size":18,"c":"force","i":true,"parte":"h"},{"t":"circle","p":[206,122.9,7],"c":"accent","parte":"g"},{"t":"text","p":[186,128.9],"s":"G","size":19,"c":"accent","i":true,"parte":"g"},{"t":"text","p":[126,212],"s":"R","size":17,"c":"muted","i":true},{"t":"text","p":[149.1,78.0],"s":"2√(R² − y²)","size":15,"c":"force2","parte":"s"}]}
---
$$\bar y=\frac1{|D|}\iint_Dy\,dA=\frac1{|D|}\int_0^R\parte{h}{y}\cdot\parte{s}{2\sqrt{R^2-y^2}}\;dy=\parte{g}{\frac{4R}{3\pi}}$$

[s] $2\sqrt{R^2-y^2}$ : la lunghezza della striscia ad altezza $y$: quanto pesa
[h] $y$ : il braccio: a quale altezza sta
[g] $G$ : il baricentro, sotto la metà perché le strisce lunghe stanno in basso
:::

**Tre dimensioni.** Si aggiunge un integrale: $\iiint f\,dV$ si calcola con tre passaggi, dall'interno verso l'esterno, e vale lo stesso cambio di variabili con un determinante tre per tre. Un corpo con simmetria sferica si pesa a gusci: un guscio di raggio $\rho$ e spessore $d\rho$ ha volume $4\pi\rho^2\,d\rho$.

**Probabilità.** Se due grandezze hanno densità congiunta $p(x,y)$, allora $P\big((X,Y)\in D\big)=\iint_Dp\,dA$ e la media di una funzione è $E[g(X,Y)]=\iint g\,p\,dA$.

**Molte dimensioni.** Con $n$ divisioni per lato una griglia in $d$ dimensioni ha $n^d$ celle: con $d=10$ e $n=10$ sono dieci miliardi. Il metodo **Monte Carlo** lascia la griglia e sceglie $N$ punti a caso. La media dei valori di $f$, per il volume della regione, stima l'integrale con un errore che cala come $\tfrac1{\sqrt N}$ **in qualunque dimensione**. In due dimensioni è lento, in venti è spesso l'unica strada.

::: approfondimento Origine del metodo Monte Carlo
Nel 1946 Stanisław Ulam, costretto a letto da una malattia, giocava a carte da solo e si chiese quale fosse la probabilità di riuscita di un solitario. Il conto delle combinazioni era disperato. Pensò allora di giocarne cento e contare. A Los Alamos lavorava su neutroni che attraversano la materia, un problema con molte variabili e integrali fuori portata: propose a John von Neumann di giocare a caso anche con i neutroni, sui primi calcolatori elettronici. Nicholas Metropolis suggerì il nome, pensando a uno zio di Ulam che chiedeva denaro in prestito perché «doveva proprio andare a Monte Carlo». Oggi lo stesso metodo dà il prezzo di prodotti finanziari, le dosi in radioterapia, la luce nei film d'animazione, dove ogni punto dell'immagine è un integrale su tutti i percorsi che un raggio può fare.
:::

## Le dimostrazioni {#dimostrazione}

**Il teorema degli assi paralleli.** Sia $I_G$ il momento d'inerzia attorno a un asse perpendicolare al piano per il baricentro, e $I_P$ quello attorno all'asse parallelo per $P$, a distanza $d$. Con l'origine in $G$ e $P=(a,b)$,

$$I_P=\iint\big((x-a)^2+(y-b)^2\big)\delta\,dA=I_G-2a\iint x\,\delta\,dA-2b\iint y\,\delta\,dA+(a^2+b^2)M.$$

I due integrali centrali sono $M\bar x$ e $M\bar y$, che valgono zero perché l'origine è il baricentro. Resta $I_P=I_G+Md^2$. In probabilità la stessa riga dice che lo scarto quadratico medio attorno a un numero $c$ è la varianza più $(c-\mu)^2$: è minimo quando $c$ è la media. $\square$

**Il teorema di Guldino.** Una regione di area $A$ che sta da una parte dell'asse $x$ gira attorno all'asse. Ogni elemento $dA$ ad altezza $y$ percorre un cerchio lungo $2\pi y$ e genera un volume $2\pi y\,dA$. Sommando, $V=2\pi\iint y\,dA=2\pi\bar y\cdot A$: l'area per la strada fatta dal baricentro. $\square$

## Esempi svolti {#esempi}

::: esempio Momenti d'inerzia e rotolamento
Un anello, un disco pieno e una sfera, con uguale massa e raggio, rotolano giù da una rampa. Chi vince?

**L'anello.** Tutta la massa sta a distanza $R$: $I=MR^2$.

**Il disco.** $\delta=\tfrac M{\pi R^2}$, quindi $I=\delta\int_0^{2\pi}\int_0^Rr^2\cdot r\,dr\,d\theta=\tfrac M{\pi R^2}\cdot\tfrac{\pi R^4}2=\tfrac12MR^2$.

**La sfera.** Con le coordinate sferiche $I=\tfrac25MR^2$.

**La gara.** L'accelerazione è $\tfrac{g\sin\alpha}{1+I/(MR^2)}$: la sfera ha $0{,}71\,g\sin\alpha$, il disco $0{,}67$, l'anello $0{,}5$. Massa e raggio si semplificano: conta soltanto come la massa è distribuita.
:::

::: esempio Probabilità di un incontro
Due attori arrivano in istanti casuali e indipendenti fra le $9$ e le $10$, e ciascuno si ferma un quarto d'ora. Con quale probabilità si vedono?

**Il piano dei casi.** I due arrivi $x$, $y$ in ore sono un punto del quadrato $[0,1]^2$, con densità $1$.

**L'evento.** $|x-y|\le\tfrac14$: una fascia attorno alla diagonale. Fuori restano due triangoli di cateto $\tfrac34$.

**La probabilità.** $1-\left(\tfrac34\right)^2=\tfrac7{16}=0{,}44$. La densità è costante, e l'integrale è un'area.
:::

Il programma cerca la distanza media fra due punti scelti a caso in un quadrato di lato uno: un integrale in quattro dimensioni, con valore esatto $0{,}521405$.

```python Quattro dimensioni a caso
from math import dist, sqrt
from random import random, seed

seed(7)
esatto = 0.521405
for n in (100, 10_000, 1_000_000):
    somma = quadrati = 0.0
    for _ in range(n):
        d = dist((random(), random()), (random(), random()))
        somma += d
        quadrati += d * d
    media = somma / n
    incertezza = sqrt((quadrati / n - media**2) / n)
    print(f"{n:8} punti: {media:.4f} ± {incertezza:.4f}   scarto {media - esatto:+.4f}")
>>> uscita
     100 punti: 0.5431 ± 0.0222   scarto +0.0217
   10000 punti: 0.5202 ± 0.0025   scarto -0.0012
 1000000 punti: 0.5210 ± 0.0002   scarto -0.0004
```

Cento volte più punti, dieci volte più precisione. Il metodo dichiara da sé la propria incertezza, ed è parte del suo valore.

## Gli errori tipici {#errori}

::: errore Baricentro con densità variabile
Il baricentro ha al denominatore la **massa**. Area e massa si scambiano soltanto se il corpo è uniforme.
:::

::: errore Baricentro esterno al corpo
In un anello o in un boomerang sta nel vuoto. È una media di posizioni, e una media può cadere dove manca ogni dato.
:::

::: errore Somma di momenti rispetto ad assi diversi
I momenti si sommano se l'asse è lo stesso. Prima si portano tutti all'asse comune con il teorema degli assi paralleli.
:::

## Esercizi {#esercizi}

::: esercizio Baricentro di un triangolo [base]
Trova il baricentro della mensola uniforme di vertici $(0,0)$, $(3,0)$, $(0,3)$.
>>> soluzione
**L'area.** $\tfrac92$.
---
**L'integrale.** $\int_0^3x(3-x)\,dx=\tfrac{27}2-9=\tfrac92$.
---
**Il punto.** $\bar x=1$, e per simmetria $\bar y=1$: è la media dei tre vertici.
:::

::: esercizio Incontro con attesa di dieci minuti [base]
Rifai il conto dei due attori se ciascuno aspetta dieci minuti.
>>> soluzione
**L'evento.** $|x-y|\le\tfrac16$.
---
**La probabilità.** $1-\left(\tfrac56\right)^2=\tfrac{11}{36}=0{,}31$. Dieci minuti sono un sesto dell'ora, e la probabilità è quasi un terzo: si può arrivare prima o dopo.
:::

::: esercizio Momento d'inerzia di una porta [medio]
Una porta uniforme è larga $a$ e ha massa $M$. Trova il momento d'inerzia attorno ai cardini. Verificalo con il teorema degli assi paralleli, sapendo che attorno all'asse centrale è $\tfrac{Ma^2}{12}$.
>>> soluzione
**L'integrale.** Con altezza $h$, $\delta=\tfrac M{ah}$: $I=\int_0^h\int_0^ax^2\,\delta\,dx\,dy=\tfrac M{ah}\cdot\tfrac{a^3h}3=\tfrac{Ma^2}3$.
---
**La verifica.** $\tfrac{Ma^2}{12}+M\left(\tfrac a2\right)^2=\tfrac{Ma^2}{12}+\tfrac{3Ma^2}{12}=\tfrac{Ma^2}3$.
:::

::: esercizio Massa di un pianeta a densità variabile [medio]
Un modello grossolano dà alla Terra una densità che cala dal centro alla superficie: $\delta=13-10\,\tfrac\rho R$, in tonnellate al metro cubo. Trova la densità media.
>>> soluzione
**La massa.** $\int_0^R\left(13-10\tfrac\rho R\right)4\pi\rho^2\,d\rho=4\pi R^3\left(\tfrac{13}3-\tfrac{10}4\right)=4\pi R^3\cdot\tfrac{11}6$.
---
**La media.** Si divide per $\tfrac43\pi R^3$: $3\cdot\tfrac{11}6=5{,}5$ tonnellate al metro cubo, molto vicino al valore misurato.
---
**Il confronto.** A metà raggio la densità è $8$. La media è più bassa perché i gusci esterni hanno molto più volume.
:::

::: esercizio Volume della palla in $d$ dimensioni [avanzato]
Sia $V_d$ il volume della palla di raggio $1$ in $d$ dimensioni. Calcola in due modi $\int e^{-|\mathbf x|^2}$ su tutto lo spazio e ricava $V_5$. Quale parte del cubo di lato $2$ occupa quella palla?
>>> soluzione
**Coordinata per coordinata.** È un prodotto di $d$ campane: $\pi^{d/2}$.
---
**A gusci.** Un guscio ha volume $d\,V_d\,\rho^{d-1}d\rho$. Integrando per parti e ponendo $t=\rho^2$: $V_d\int_0^\infty t^{d/2}e^{-t}\,dt$.
---
**Per $d=5$.** L'ultimo integrale vale $\tfrac52\cdot\tfrac32\cdot\tfrac12\sqrt\pi=\tfrac{15\sqrt\pi}8$, quindi $V_5=\tfrac{8\pi^2}{15}=5{,}26$.
---
**Il cubo.** $\tfrac{5{,}26}{32}=16\%$, contro il $79\%$ nel piano. Al crescere delle dimensioni quasi tutto il volume di un cubo sta negli angoli, ed è una delle ragioni per cui i dati con molte variabili ingannano l'intuizione.
:::

## Hai capito? {#domande}

::: domanda Ascissa del baricentro
Una lamina ha densità $\delta(x,y)$ variabile. L'ascissa del baricentro è:
( ) $\iint x\,dA$ diviso l'area | Vale se la densità è costante.
(x) $\iint x\,\delta\,dA$ diviso $\iint\delta\,dA$ | Media delle posizioni, pesata con la massa.
( ) $\iint x\,\delta\,dA$ diviso l'area | Al denominatore serve la massa totale.
:::

::: domanda Momento d'inerzia di una pattinatrice
Una pattinatrice in rotazione stringe le braccia al corpo. Il suo momento d'inerzia:
( ) Resta uguale, perché la massa è la stessa. | Conta anche dove sta la massa.
( ) Cresce, perché gira più in fretta. | La velocità cresce proprio come conseguenza.
(x) Cala, perché la massa si avvicina all'asse. | Ogni elemento pesa con il quadrato della distanza.
:::

::: domanda Integrali in molte variabili
Per un integrale in $12$ variabili si preferisce Monte Carlo a una griglia perché:
( ) Dà il valore esatto. | Dà una stima con la sua incertezza.
(x) L'errore cala allo stesso ritmo in ogni dimensione. | Una griglia con dieci punti per lato ne avrebbe mille miliardi.
( ) Con pochi punti è sempre più preciso. | In una o due dimensioni una griglia vince facilmente.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'integrale di una densità è una massa, o una probabilità.
- Il baricentro è la media delle posizioni pesata con la massa: lo stesso conto del valore medio.
- Il momento d'inerzia pesa ogni elemento con il quadrato della distanza dall'asse, come la varianza dalla media.
- In molte dimensioni si sceglie a caso, e l'errore cala come $\tfrac1{\sqrt N}$.
:::

**Prima di questa lezione**: [Cambio di variabili](unit:integrali-multipli-3). Per le densità: [Densità di probabilità](unit:variabili-continue-1).

**Dopo questa lezione**: [Curve parametriche e curvatura](unit:curve-superfici-e-campi-1).

**Per approfondire**: N. Metropolis e S. Ulam, *The Monte Carlo Method*, 1949; G. Pólya, *Mathematics and Plausible Reasoning*, volume 1.
