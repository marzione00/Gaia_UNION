---
unit: formula-di-taylor-2
titolo: Resto di Lagrange
sottotitolo: Sapere quanto si sbaglia senza conoscere il valore vero
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Errore garantito di un'approssimazione
Chi scrive la libreria di un calcolatore deve promettere che $\sin x$ è giusto fino alla nona cifra, per ogni $x$ fra $0$ e $\tfrac\pi4$. Il valore vero gli manca: è proprio ciò che sta calcolando. Come può garantire l'errore di un risultato senza avere quello giusto con cui confrontarlo?
:::

Nella lezione precedente gli errori si misuravano a cose fatte, con la calcolatrice accanto. Qui si stimano prima. Serve un'informazione soltanto: un tetto per la derivata successiva all'ultima usata. Per il seno il tetto è $1$, qualunque sia il punto, e da questo numero discende tutta la garanzia. Un'approssimazione senza stima dell'errore è un'opinione; con la stima diventa un risultato.

## L'idea in parole {#idea}

::: idea Un limite di velocità diventa un limite di distanza
Un'auto che non supera mai i cento all'ora, dopo mezz'ora è al massimo a cinquanta chilometri dal casello. Nessuno ha seguito il viaggio, eppure la distanza ha un tetto. Il resto di Taylor funziona così: un tetto sulla derivata, moltiplicato per il cammino fatto, dà un tetto sull'errore.
:::

Con la derivata prima si limita lo scarto da una costante. Con la seconda si limita lo scarto dalla tangente: se l'accelerazione resta sotto $a$, in un tempo $t$ ci si allontana dal moto uniforme al massimo di $\tfrac12at^2$. Con la terza si limita lo scarto dalla parabola, e il tetto diventa $\tfrac16bt^3$. I fattoriali e le potenze sono gli stessi dei polinomi, e la formula del resto è il termine che verrebbe dopo, con la derivata calcolata in un punto intermedio.

L'analogia dell'auto ha due limiti.

- Il tetto è quasi sempre generoso. Chi ha rispettato il limite di solito è andato più piano, e l'errore vero è più piccolo di quello garantito.
- Il tetto deve valere lungo tutto il tragitto. Conoscere la velocità al casello, cioè la derivata nel centro, lascia aperto tutto ciò che accade dopo.

## L'esperimento guidato {#esperimento}

::: previsione Dipendenza del resto dalla distanza
Il polinomio di grado $3$ del seno in $x=1$ sbaglia di $0{,}0081$. Quanto sbaglia in $x=0{,}5$?
( ) circa la metà, $0{,}004$
( ) circa un ottavo, $0{,}001$
(x) circa un trentaduesimo, $0{,}00026$
( ) lo stesso
>>> esito
Il primo termine lasciato fuori è $\tfrac{x^5}{120}$, e $\left(\tfrac12\right)^5=\tfrac1{32}$. In $1$ dà $0{,}0083$, in $0{,}5$ dà $0{,}00026$. Avvicinarsi al centro rende più di ogni altra cosa, e rende tanto di più quanto il grado è alto.
:::

::: laboratorio funzioni
{"vista":"taylor","f":"sin(x)","x":[-3,3],"y":[-1.6,1.6],"c":0,"grado":3,"punto":1,"scelte":[{"nome":"sin x","f":"sin(x)","x":[-3,3],"y":[-1.6,1.6],"c":0,"grado":3,"punto":1},{"nome":"eˣ","f":"exp(x)","x":[-3,3],"y":[-2,12],"c":0,"grado":3,"punto":1},{"nome":"√x attorno a 4","f":"sqrt(x)","x":[0,9],"y":[-0.2,3.4],"c":4,"grado":2,"punto":5}]}
---
Tieni il grado $3$ e porta il punto da $1$ a $0{,}5$ e a $0{,}25$: di quanto si divide lo scarto ogni volta? Poi resta in $1$ e aumenta il grado di due alla volta. Nella radice confronta lo scarto in $5$ e in $3$: stessa distanza dal centro, errori diversi.
:::

A ogni dimezzamento lo scarto si divide per circa $32$, come promette la quinta potenza. In $1$ gli scarti sono $0{,}0081$, $0{,}0002$, $0{,}0000027$: ogni coppia di gradi divide per $42$, poi per $72$, perché al denominatore entrano $6\cdot7$ e $8\cdot9$. Per la radice l'errore è maggiore a sinistra del centro: verso lo zero le derivate di $\sqrt x$ esplodono, e il tetto si alza.

## Il formalismo {#formalismo}

::: definizione Resto di uno sviluppo
Il **resto** di grado $n$ è ciò che manca al polinomio per arrivare alla funzione: $R_n(x)=f(x)-P_n(x)$.
:::

::: legge Resto di Lagrange
Se $f$ ha $n+1$ derivate fra $c$ e $x$, esiste un punto $\xi$ compreso fra i due per cui

$$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\,(x-c)^{n+1}.$$

Se fra $c$ e $x$ vale $|f^{(n+1)}|\le M$, allora $|R_n(x)|\le\dfrac{M}{(n+1)!}|x-c|^{n+1}$.
:::

::: lettura Un imbuto attorno al polinomio
{"w":412,"h":272,"items":[{"t":"poly","pts":[[51.0,47.9],[58.8,79.9],[66.5,106.3],[74.2,127.8],[82.0,144.9],[89.8,158.3],[97.5,168.3],[105.2,175.5],[113.0,180.2],[120.8,182.7],[128.5,183.4],[136.2,182.6],[144.0,180.5],[151.8,177.2],[159.5,173.1],[167.2,168.3],[175.0,162.9],[182.8,157.0],[190.5,150.9],[198.2,144.5],[206.0,138.0],[213.8,131.5],[221.5,125.1],[229.2,119.0],[237.0,113.1],[244.8,107.5],[252.5,102.5],[260.2,97.9],[268.0,93.8],[275.8,90.3],[283.5,87.3],[291.2,84.8],[299.0,82.7],[306.8,80.9],[314.5,79.2],[322.2,77.5],[330.0,75.6],[337.8,73.1],[345.5,69.7],[353.2,65.1],[361.0,58.8],[361.0,228.1],[353.2,196.1],[345.5,169.7],[337.8,148.2],[330.0,131.1],[322.2,117.7],[314.5,107.7],[306.8,100.5],[299.0,95.8],[291.2,93.3],[283.5,92.6],[275.8,93.4],[268.0,95.5],[260.2,98.8],[252.5,102.9],[244.8,107.7],[237.0,113.1],[229.2,119.0],[221.5,125.1],[213.8,131.5],[206.0,138.0],[198.2,144.5],[190.5,150.9],[182.8,157.0],[175.0,162.9],[167.2,168.5],[159.5,173.5],[151.8,178.1],[144.0,182.2],[136.2,185.7],[128.5,188.7],[120.8,191.2],[113.0,193.3],[105.2,195.1],[97.5,196.8],[89.8,198.5],[82.0,200.4],[74.2,202.9],[66.5,206.3],[58.8,210.9],[51.0,217.2]],"close":true,"fill":true,"c":"body","parte":"d"},{"t":"poly","pts":[[51.0,47.9],[58.8,79.9],[66.5,106.3],[74.2,127.8],[82.0,144.9],[89.8,158.3],[97.5,168.3],[105.2,175.5],[113.0,180.2],[120.8,182.7],[128.5,183.4],[136.2,182.6],[144.0,180.5],[151.8,177.2],[159.5,173.1],[167.2,168.3],[175.0,162.9],[182.8,157.0],[190.5,150.9],[198.2,144.5],[206.0,138.0],[213.8,131.5],[221.5,125.1],[229.2,119.0],[237.0,113.1],[244.8,107.5],[252.5,102.5],[260.2,97.9],[268.0,93.8],[275.8,90.3],[283.5,87.3],[291.2,84.8],[299.0,82.7],[306.8,80.9],[314.5,79.2],[322.2,77.5],[330.0,75.6],[337.8,73.1],[345.5,69.7],[353.2,65.1],[361.0,58.8]],"c":"force2","w":2,"parte":"d"},{"t":"poly","pts":[[51.0,217.2],[58.8,210.9],[66.5,206.3],[74.2,202.9],[82.0,200.4],[89.8,198.5],[97.5,196.8],[105.2,195.1],[113.0,193.3],[120.8,191.2],[128.5,188.7],[136.2,185.7],[144.0,182.2],[151.8,178.1],[159.5,173.5],[167.2,168.5],[175.0,162.9],[182.8,157.0],[190.5,150.9],[198.2,144.5],[206.0,138.0],[213.8,131.5],[221.5,125.1],[229.2,119.0],[237.0,113.1],[244.8,107.7],[252.5,102.9],[260.2,98.8],[268.0,95.5],[275.8,93.4],[283.5,92.6],[291.2,93.3],[299.0,95.8],[306.8,100.5],[314.5,107.7],[322.2,117.7],[330.0,131.1],[337.8,148.2],[345.5,169.7],[353.2,196.1],[361.0,228.1]],"c":"force2","w":2,"parte":"d"},{"t":"line","p":[13.8,138,398.2,138],"c":"muted","w":1.4},{"t":"poly","pts":[[51.0,132.6],[56.2,141.3],[61.3,149.2],[66.5,156.3],[71.7,162.5],[76.8,168.0],[82.0,172.7],[87.2,176.6],[92.3,179.9],[97.5,182.6],[102.7,184.5],[107.8,185.9],[113.0,186.8],[118.2,187.0],[123.3,186.8],[128.5,186.1],[133.7,184.9],[138.8,183.3],[144.0,181.3],[149.2,179.0],[154.3,176.3],[159.5,173.3],[164.7,170.1],[169.8,166.6],[175.0,162.9],[180.2,159.0],[185.3,155.0],[190.5,150.9],[195.7,146.6],[200.8,142.3],[206.0,138.0],[211.2,133.7],[216.3,129.4],[221.5,125.1],[226.7,121.0],[231.8,117.0],[237.0,113.1],[242.2,109.4],[247.3,105.9],[252.5,102.7],[257.7,99.7],[262.8,97.0],[268.0,94.7],[273.2,92.7],[278.3,91.1],[283.5,89.9],[288.7,89.2],[293.8,89.0],[299.0,89.2],[304.2,90.1],[309.3,91.5],[314.5,93.4],[319.7,96.1],[324.8,99.4],[330.0,103.3],[335.2,108.0],[340.3,113.5],[345.5,119.7],[350.7,126.8],[355.8,134.7],[361.0,143.4]],"c":"force","w":2.6,"dash":true,"parte":"p"},{"t":"poly","pts":[[20.0,145.3],[26.2,150.4],[32.4,155.4],[38.6,160.2],[44.8,164.8],[51.0,169.1],[57.2,173.1],[63.4,176.8],[69.6,180.0],[75.8,182.9],[82.0,185.3],[88.2,187.2],[94.4,188.6],[100.6,189.6],[106.8,190.0],[113.0,189.9],[119.2,189.2],[125.4,188.1],[131.6,186.5],[137.8,184.3],[144.0,181.8],[150.2,178.7],[156.4,175.3],[162.6,171.5],[168.8,167.4],[175.0,162.9],[181.2,158.2],[187.4,153.4],[193.6,148.3],[199.8,143.2],[206.0,138.0],[212.2,132.8],[218.4,127.7],[224.6,122.6],[230.8,117.8],[237.0,113.1],[243.2,108.6],[249.4,104.5],[255.6,100.7],[261.8,97.3],[268.0,94.2],[274.2,91.7],[280.4,89.5],[286.6,87.9],[292.8,86.8],[299.0,86.1],[305.2,86.0],[311.4,86.4],[317.6,87.4],[323.8,88.8],[330.0,90.7],[336.2,93.1],[342.4,96.0],[348.6,99.2],[354.8,102.9],[361.0,106.9],[367.2,111.2],[373.4,115.8],[379.6,120.6],[385.8,125.6],[392.0,130.7]],"c":"ax","w":3},{"t":"circle","p":[206,138,5],"c":"accent"},{"t":"text","p":[216,158],"s":"c","size":17,"c":"accent","i":true},{"t":"arrow","p":[342.4,115.9,342.4,73.3],"c":"force3","w":2.2,"parte":"m"},{"t":"arrow","p":[342.4,115.9,342.4,158.5],"c":"force3","w":2.2,"parte":"m"},{"t":"text","p":[342.4,57.2],"s":"M","size":17,"c":"force3","i":true,"parte":"m"},{"t":"line","p":[125.4,47.0,150.2,47.0],"c":"ax","w":3},{"t":"text","p":[156.4,52.0],"s":"funzione","size":15,"c":"ax","a":"start"},{"t":"line","p":[125.4,70.4,150.2,70.4],"c":"force","w":2.6,"dash":true,"parte":"p"},{"t":"text","p":[156.4,75.4],"s":"polinomio","size":15,"c":"force","a":"start","parte":"p"}]}
---
$$f(x)=\parte{p}{P_n(x)}\pm\frac{\parte{m}{M}}{(n+1)!}\,\parte{d}{|x-c|^{n+1}}$$

[p] $P_n(x)$ : il polinomio, al centro dell'imbuto
[m] $M$ : il tetto della derivata seguente: apre o stringe tutto l'imbuto
[d] $|x-c|^{n+1}$ : quasi piatto vicino a $c$, ripido lontano: la bocca dell'imbuto
:::

Per $n=0$ la formula dice $f(x)=f(c)+f'(\xi)(x-c)$: è il teorema del valor medio. Taylor ne è la versione con più termini, e come allora il punto $\xi$ esiste e resta ignoto. Per la stima questo basta: il tetto $M$ vale per tutti i candidati.

Per usarla si seguono tre passi: scegliere il centro, trovare $M$ sull'intervallo che interessa, aumentare $n$ finché il tetto scende sotto l'errore ammesso. I tetti si trovano spesso a vista.

| Funzione | Tetto $M$ | Dove |
|---|---|---|
| $\sin x$, $\cos x$ | $1$ | ovunque |
| $e^x$ | $e^b$ | per $x\le b$ |
| $\ln(1+x)$ | $n!$ | per $x\ge0$ |
| $\sqrt{1+x}$, grado $2$ | $\tfrac38$ | per $x\ge0$ |

Una seconda forma del resto rinuncia ai numeri e tiene soltanto l'ordine di grandezza: $R_n(x)=o\big((x-c)^n\big)$, cioè il resto diviso per $(x-c)^n$ tende a zero. È il **resto di Peano**, e la prossima lezione vive di questa forma.

::: approfondimento Macchina alle differenze di Babbage
Nell'Ottocento navigazione e astronomia dipendevano da tavole di logaritmi e di seni calcolate a mano, piene di errori. Charles Babbage progettò una macchina che le producesse da sola. L'idea: dividere la tavola in tratti brevi e su ciascuno sostituire la funzione con un polinomio, scelto in modo che il resto fosse più piccolo dell'ultima cifra stampata. Un polinomio tabulato a passi uguali si costruisce con sole addizioni, a partire dalle differenze, e le addizioni si fanno con ruote dentate. Il secondo progetto, degli anni attorno al 1848, usava polinomi di settimo grado e trentuno cifre. Babbage non lo vide mai costruito; il Museo della Scienza di Londra lo realizzò nel 1991, e la macchina calcola come previsto. Il suo principio, tratti brevi e un resto sotto controllo, è lo stesso delle librerie di oggi.
:::

## Le dimostrazioni {#dimostrazione}

**Il resto di Lagrange.** Si fissi $x\neq c$ e si scelga il numero $K$ per cui $f(x)=P_n(x)+K(x-c)^{n+1}$. Bisogna mostrare che $K=\tfrac{f^{(n+1)}(\xi)}{(n+1)!}$ per qualche $\xi$. Si consideri $g(t)=f(t)-P_n(t)-K(t-c)^{n+1}$.

In $c$ sono nulle $g$ e le sue prime $n$ derivate, perché $P_n$ le ha uguali a quelle di $f$. In $x$ è nulla $g$, per la scelta di $K$. Per il teorema di Rolle $g'$ si annulla in un punto $\xi_1$ fra $c$ e $x$; poiché $g'(c)=0$, $g''$ si annulla in un $\xi_2$ fra $c$ e $\xi_1$. Ripetendo, $g^{(n+1)}$ si annulla in un punto $\xi$.

La derivata di ordine $n+1$ di $P_n$ è zero, quella di $K(t-c)^{n+1}$ è $K(n+1)!$. Quindi $0=f^{(n+1)}(\xi)-K(n+1)!$. $\square$

**Seno, coseno ed esponenziale sono uguali alle loro serie.** Per un $x$ fissato $|R_n(x)|\le\tfrac{M|x|^{n+1}}{(n+1)!}$, con $M$ che resta lo stesso per ogni $n$. Il fattoriale cresce più di qualunque potenza, e il resto tende a zero. $\square$

## Esempi svolti {#esempi}

::: esempio Grado sufficiente per il calcolo del seno
Quale grado garantisce $\sin x$ con errore sotto $10^{-9}$ per $0\le x\le\tfrac\pi4$?

**Il tetto.** Tutte le derivate del seno stanno fra $-1$ e $1$: $M=1$. Il polinomio di grado $n$ dispari coincide con quello di grado $n+1$, quindi $|R|\le\tfrac{x^{n+2}}{(n+2)!}$.

**I tentativi.** In $\tfrac\pi4$: grado $7$ dà $3{,}1\cdot10^{-7}$, grado $9$ dà $1{,}8\cdot10^{-9}$, grado $11$ dà $6{,}9\cdot10^{-12}$.

**Il risultato.** Basta il grado $11$, cioè sei termini, per tutti gli $x$ dell'intervallo. Gli altri angoli si riportano qui con le simmetrie del cerchio.
:::

::: esempio Sei decimali del numero $e$
Quanti termini di $1+1+\tfrac12+\tfrac16+\dots$ servono per avere $e$ con errore sotto $10^{-6}$?

**Il tetto.** Su $[0,1]$ la derivata di $e^x$ arriva a $e<3$: $|R_n(1)|\le\tfrac3{(n+1)!}$.

**Il grado.** Per $n=8$ il tetto è $8{,}3\cdot10^{-6}$, per $n=9$ è $8{,}3\cdot10^{-7}$.

**Il valore.** La somma fino a $\tfrac1{9!}$ è $2{,}71828153$; l'errore vero, $3{,}0\cdot10^{-7}$, sta sotto il tetto come promesso.
:::

Il programma sceglie da solo il grado, guardando soltanto il tetto, e alla fine controlla quanto è stato prudente.

```python Un esponenziale con garanzia
from math import exp

def con_garanzia(x, errore):
    M = 3 ** max(x, 0)
    termine, somma, n = 1.0, 1.0, 0
    while M * abs(termine * x / (n + 1)) > errore:
        n += 1
        termine *= x / n
        somma += termine
    return somma, n

for x in (0.1, 1.0, -2.0, 5.0):
    valore, n = con_garanzia(x, 1e-6)
    print(f"x = {x:4}: grado {n:2}, {valore:.7f}, {abs(valore - exp(x)):.0e}")
>>> uscita
x =  0.1: grado  4, 1.1051708, 8e-08
x =  1.0: grado  9, 2.7182815, 3e-07
x = -2.0: grado 13, 0.1353351, 2e-07
x =  5.0: grado 25, 148.4131591, 5e-09
```

Più ci si allontana dal centro, più termini servono: grado $4$ a un decimo, grado $25$ a cinque. Nell'ultimo caso la garanzia è molto prudente, perché $M=3^5$ è quasi il doppio di $e^5$ e quasi ovunque la derivata è più piccola.

## Gli errori tipici {#errori}

::: errore Massimo delle derivate calcolato nel centro
Il tetto deve valere su tutto il tratto fra $c$ e $x$. Per $e^x$ in $x=2$ la derivata nel centro è $1$, e in fondo al tratto supera $7$: usando $1$ la garanzia diventa falsa.
:::

::: errore Stima del resto scambiata per errore effettivo
Un tetto di $10^{-3}$ assicura che l'errore è al massimo quello. Può essere mille volte più piccolo. Chi ha bisogno del valore vero dell'errore deve calcolare altri termini.
:::

::: errore Aumento del grado oltre il raggio
Per $\ln(1+x)$ il tetto delle derivate cresce come un fattoriale e cancella quello al denominatore: resta $\tfrac{x^{n+1}}{n+1}$, che per $x>1$ esplode. Aumentare il grado allora è inutile.
:::

## Esercizi {#esercizi}

::: esercizio Grado sufficiente per $\sqrt e$ [base]
Con quale grado il polinomio di $e^x$ in zero garantisce $\sqrt e=e^{0{,}5}$ con errore sotto $10^{-4}$? Usa $M=2$.
>>> soluzione
**Il tetto.** $\tfrac{2\cdot0{,}5^{n+1}}{(n+1)!}$: per $n=4$ vale $5{,}2\cdot10^{-4}$, per $n=5$ vale $4{,}3\cdot10^{-5}$.
---
**Il controllo.** Con grado $5$ la somma è $1{,}648698$, contro $1{,}648721$: errore $2{,}3\cdot10^{-5}$.
:::

::: esercizio Stima garantita di $\sqrt{1{,}1}$ [base]
Stima $\sqrt{1{,}1}$ con il grado $2$ e dai un tetto all'errore con la tabella.
>>> soluzione
**Il valore.** $1+0{,}05-0{,}00125=1{,}04875$.
---
**Il tetto.** $\tfrac38\cdot\tfrac{0{,}1^3}{3!}=6{,}25\cdot10^{-5}$. Il valore vero è $1{,}048809$, con errore $5{,}9\cdot10^{-5}$: il tetto è quasi raggiunto.
:::

::: esercizio Validità dell'approssimazione $\sin x\approx x$ [medio]
Fino a quale angolo $\sin x\approx x$ sbaglia di meno dell'$1\%$?
>>> soluzione
**L'errore relativo.** $|x-\sin x|\le\tfrac{x^3}6$. Diviso per $x$ dà circa $\tfrac{x^2}6$.
---
**La condizione.** $\tfrac{x^2}6<0{,}01$ dà $x<0{,}245$ radianti, cioè $14°$.
---
**L'uso.** È il motivo per cui le leggi del pendolo e delle lenti sottili si enunciano «per piccoli angoli»: sotto i $14°$ l'errore è dell'ordine dell'uno per cento.
:::

::: esercizio Integrale della funzione gaussiana [medio]
Calcola $\int_0^1e^{-x^2}\,dx$ integrando il polinomio di grado $4$ in $u=-x^2$, e stima l'errore.
>>> soluzione
**Il polinomio.** $1-x^2+\tfrac{x^4}2-\tfrac{x^6}6+\tfrac{x^8}{24}$.
---
**L'area.** $1-\tfrac13+\tfrac1{10}-\tfrac1{42}+\tfrac1{216}=0{,}74749$.
---
**Il tetto.** Per $u\le0$ si ha $|e^u-P_4(u)|\le\tfrac{|u|^5}{120}$; integrando $\tfrac{x^{10}}{120}$ si ottiene $\tfrac1{1320}=7{,}6\cdot10^{-4}$. Il valore vero è $0{,}74682$, con errore $6{,}6\cdot10^{-4}$.
:::

::: esercizio Irrazionalità del numero $e$ [avanzato]
Supponi $e=\tfrac pq$ con $p,q$ interi e $q\ge2$. Usa il resto di grado $q$ per arrivare a una contraddizione.
>>> soluzione
**La differenza.** $e-\left(1+1+\tfrac1{2!}+\dots+\tfrac1{q!}\right)=\tfrac{e^\xi}{(q+1)!}$, con $0<\xi<1$.
---
**Moltiplicare per $q!$.** A sinistra tutto diventa intero: $q!\,\tfrac pq$ e ogni $\tfrac{q!}{k!}$ con $k\le q$ sono interi.
---
**La contraddizione.** A destra resta $\tfrac{e^\xi}{q+1}$, compreso strettamente fra $0$ e $\tfrac3{q+1}\le1$. Fra $0$ e $1$ mancano interi. Quindi $e$ è irrazionale; il caso $q=1$ è escluso perché $2<e<3$.
:::

## Hai capito? {#domande}

::: domanda Ipotesi per la stima del resto
Per stimare l'errore del polinomio di grado $3$ di $f$ attorno a $c$ in un punto $x$ serve conoscere:
( ) Il valore vero $f(x)$. | Con quello l'errore si misura, e il polinomio diventa superfluo.
(x) Un tetto di $|f^{(4)}|$ fra $c$ e $x$. | La formula di Lagrange chiede la derivata di ordine $n+1$ su tutto il tratto.
( ) Il valore di $f^{(3)}(c)$. | È già dentro il polinomio, e riguarda un punto solo.
:::

::: domanda Ordine del resto
Un polinomio di grado $4$ ha un errore di circa $10^{-3}$ a distanza $0{,}1$ dal centro. A distanza $0{,}01$ l'errore è circa:
( ) $10^{-4}$ | Varrebbe per una costante, che ha errore proporzionale alla distanza.
( ) $10^{-7}$ | L'esponente giusto è $n+1=5$, uno in più del grado.
(x) $10^{-8}$ | L'errore va come la quinta potenza: si divide per $10^5$.
:::

::: domanda Stima valida e poco precisa
Qualcuno trova il tetto $0{,}5$ per un errore che in realtà è $0{,}001$. Che cosa si può dire?
(x) La stima è corretta e poco utile: con un $M$ più stretto o un grado in più migliora. | Un tetto promette di stare sopra l'errore, e questo lo fa.
( ) La stima è sbagliata. | Sarebbe sbagliata se l'errore superasse $0{,}5$.
( ) Il polinomio è inutilizzabile. | Sbaglia di un millesimo: è la garanzia a essere larga.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il resto ha la forma del termine successivo, con la derivata in un punto intermedio ignoto.
- Un tetto $M$ sulla derivata dà un tetto sull'errore, prima di fare il calcolo.
- Avvicinarsi al centro conviene più che aumentare il grado.
- Seno, coseno ed esponenziale sono la somma delle loro serie ovunque.
:::

**Prima di questa lezione**: [Polinomio di Taylor](unit:formula-di-taylor-1).

**Dopo questa lezione**: [Calcolo con gli sviluppi](unit:formula-di-taylor-3).

**Per approfondire**: M. Spivak, *Calculus*, il capitolo 20; D. Swade, *The Difference Engine*.
