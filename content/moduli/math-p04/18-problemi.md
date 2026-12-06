---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da una soglia che dipende dalla tolleranza a una soluzione che esplode in un tempo finito, passando per un limite verificato con un delta, l'errore di una tangente, una legge di composizione, un integrale per parti, un raffreddamento, un'oscillazione smorzata e una funzione di due variabili lungo un cammino
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: convergenza e tolleranza; limite di una funzione; continuità e teorema dei valori intermedi; massimi e minimi su un intervallo chiuso; derivata come approssimazione lineare; teorema del valor medio e stime; formula di Taylor e ordine dell'errore; esponenziale e legge di composizione; somme di Riemann e integrale; sostituzione e integrazione per parti; equazioni differenziali del primo ordine; equazioni separabili, esistenza e unicità; oscillazioni ed equazioni del secondo ordine; derivate parziali e gradiente
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafo «Problemi di raccordo» e problemi AV-P04.01–AV-P04.03 e AV-P04.11–AV-P04.12; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Parte dei problemi si svolge nella colonia {{colonia}} e nei siti vicini, con numeri scelti per rendere leggibili i calcoli. Gli altri sono problemi astratti, in cui le grandezze sono numeri puri. Gli angoli sono sempre in radianti, e i logaritmi sono naturali.

## Come verificare un risultato {#verifica}

Un limite si verifica avvicinandosi al punto con qualche valore numerico, e si dimostra trovando una soglia per ogni tolleranza. Una derivata si controlla con un rapporto incrementale con passo piccolo. Una primitiva si controlla derivandola. Una soluzione di un'equazione differenziale si controlla sostituendola nell'equazione e nella condizione iniziale. Un risultato numerico si confronta con una stima rapida, per riconoscere gli errori di ordine di grandezza.

I problemi di livello base richiedono di applicare una definizione o una regola a un caso semplice. Quelli di livello medio uniscono due passaggi, per esempio una legge di composizione e un logaritmo, o un'integrazione e una condizione iniziale. Quelli di livello avanzato richiedono di scegliere il metodo, di verificare le ipotesi di un teorema e di discutere l'intervallo in cui la soluzione ha senso. Gilberta consiglia di affrontare ogni problema in tre tempi: una stima rapida del risultato, il calcolo, e il confronto fra i due.

## Livello base {#base}

::: esercizio Una soglia che dipende dalla tolleranza [base]
Dimostra che $a_n=3/(2n+1)$ tende a zero indicando, per ogni $\varepsilon>0$, una scelta dell'indice $N$. Un unico $N$ può funzionare per tutte le tolleranze?
>>> soluzione
Si sceglie un naturale $N>3/(2\varepsilon)$. Per $n\ge N$ si ha $0<3/(2n+1)<3/(2N)<\varepsilon$. Un unico $N$ è impossibile: $a_N$ è positivo, e la tolleranza $a_N/2$ lo esclude.
:::

::: esercizio Un limite con un delta [base]
Calcola $\lim_{x\to2}\frac{x^2-4}{x-2}$ e dimostralo con una scelta di $\delta$.
>>> soluzione
Per $x\ne2$ il rapporto vale $x+2$, e $|x+2-4|=|x-2|$. Basta $\delta=\varepsilon$: se $0<|x-2|<\varepsilon$, la distanza dal limite 4 è minore di $\varepsilon$.
:::

::: esercizio Gli estremi e il dominio [base]
Studia massimo e minimo di $f(x)=x(2-x)$ su $[0,2]$ e su $(0,2)$.
>>> soluzione
Su $[0,2]$ il massimo è 1 in $x=1$, dove $f'(x)=2-2x$ si annulla, e il minimo è 0 agli estremi. Su $(0,2)$ il massimo resta, perché $x=1$ è interno; il minimo scompare, perché 0 si raggiunge soltanto agli estremi tolti.
:::

::: esercizio L'errore di una tangente [base]
Scrivi la tangente a $e^x$ in $x=0$ e stima con la formula di Taylor l'errore in $x=0{,}1$. Confronta con l'errore vero.
>>> soluzione
La tangente è $1+x$. Su $[0;0{,}1]$ la derivata seconda $e^x$ è al più $e^{0{,}1}\approx1{,}105$, quindi l'errore è al più $1{,}105\cdot0{,}01/2\approx0{,}0055$. L'errore vero è $e^{0{,}1}-1{,}1\approx0{,}0052$.
:::

::: esercizio Rettangoli sotto una retta [base]
Calcola le somme inferiori e superiori di $f(x)=x$ su $[0,1]$ con $n$ parti uguali e il loro limite.
>>> soluzione
$L_n=\frac1n\sum_{k=0}^{n-1}\frac kn=\frac{n-1}{2n}$ e $U_n=\frac{n+1}{2n}$. La differenza è $1/n$, ed entrambe tendono a $\tfrac12$, l'area del triangolo.
:::

## Livello medio {#medio}

::: esercizio Una legge di composizione [medio]
Una funzione positiva e continua soddisfa $F(s+t)=F(s)F(t)$ e $F(3)=8$. Trova $F(1)$, $F(\tfrac13)$, $F(-2)$ e $F(t)$.
>>> soluzione
$F(1)^3=8$, quindi $F(1)=2$; $F(\tfrac13)=2^{1/3}$; $F(-2)=1/F(2)=\tfrac14$; $F(t)=2^t$.
:::

::: esercizio Due integrali [medio]
Calcola $\int_0^\pi\sin x\,dx$ e, per parti, $\int_1^e\ln x\,dx$.
>>> soluzione
Il primo vale $\bigl[-\cos x\bigr]_0^\pi=1+1=2$. Per il secondo, con $u=\ln x$ e $v'=1$: $\bigl[x\ln x\bigr]_1^e-\int_1^e1\,dx=e-(e-1)=1$. Controllo: la derivata di $x\ln x-x$ è $\ln x$.
:::

::: esercizio Un raffreddamento [medio]
Una tazza a 80 gradi si raffredda in una stanza a 20 gradi secondo $y'=-0{,}5\,(y-20)$, con il tempo in minuti. Quando arriva a 25 gradi?
>>> soluzione
$y=20+60e^{-0{,}5t}$. Serve $60e^{-0{,}5t}=5$, cioè $t=2\ln12\approx4{,}97$ minuti.
:::

::: esercizio Un'equazione separabile [medio]
Risolvi $y'=t\,y$ con $y(0)=2$ e verifica la soluzione.
>>> soluzione
La soluzione costante $y=0$ non soddisfa il dato. Separando, $(\ln|y|)'=t$, quindi $y=2e^{t^2/2}$. Verifica: $y'=2t\,e^{t^2/2}=t\,y$ e $y(0)=2$.
:::

::: esercizio Il seno è una funzione tranquilla [medio]
Dimostra con il valor medio che $|\sin y-\sin x|\le|y-x|$ per tutti i reali.
>>> soluzione
La derivata del seno è il coseno, e $|\cos c|\le1$ per ogni $c$. Per il valor medio $\sin y-\sin x=\cos c\,(y-x)$ per qualche $c$ fra $x$ e $y$, da cui la stima.
:::

## Livello avanzato {#avanzato}

::: esercizio Un'oscillazione smorzata [avanzato]
Risolvi $y''+2y'+5y=0$ con $y(0)=1$ e $y'(0)=0$.
>>> soluzione
L'equazione caratteristica $r^2+2r+5=0$ ha radici $-1\pm2i$. Le soluzioni sono $e^{-t}(A\cos2t+B\sin2t)$. Da $y(0)=1$ segue $A=1$; da $y'(0)=-A+2B=0$ segue $B=\tfrac12$. Quindi $y=e^{-t}\bigl(\cos2t+\tfrac12\sin2t\bigr)$.
:::

::: esercizio Un modo che diffonde [avanzato]
Per $D>0$ e $k>0$, verifica che $u(x,t)=e^{-Dk^2t}\sin(kx)$ soddisfa $u_t=D\,u_{xx}$. Con $k=\pi/L$, quali valori assume ai bordi $x=0$ e $x=L$?
>>> soluzione
$u_t=-Dk^2e^{-Dk^2t}\sin(kx)$ e $u_{xx}=-k^2e^{-Dk^2t}\sin(kx)$, quindi $u_t=D\,u_{xx}$. Con $k=\pi/L$: $\sin0=0$ e $\sin\pi=0$, e la funzione è nulla ai bordi in ogni istante.
:::

::: esercizio Derivate parziali e un cammino [avanzato]
Per $f(x,y)=x^2+xy$, calcola il differenziale in $(1;2)$. Lungo $x=1+t$, $y=2-t$, calcola la derivata di $f$ in $t=0$ e controllala sostituendo il cammino.
>>> soluzione
$f_x=2x+y=4$ e $f_y=x=1$, quindi $df=4\,dx+dy$. Lungo il cammino, $x'=1$ e $y'=-1$: la derivata vale $4-1=3$. Sostituendo, $f=(1+t)^2+(1+t)(2-t)=3+3t$, con derivata 3.
:::

::: esercizio Una soluzione che esplode [avanzato]
Risolvi $y'=y^2$ con $y(0)=2$ e indica il più grande intervallo contenente zero su cui la soluzione esiste.
>>> soluzione
Separando, $-1/y=t-\tfrac12$, quindi $y=\frac{2}{1-2t}$. La soluzione esiste per $t<\tfrac12$ e diverge quando $t$ si avvicina a $\tfrac12$: la legge è regolare, e la soluzione dura un tempo finito.
:::

::: esercizio Uno zero unico [avanzato]
Dimostra che $x^3+x-1$ ha esattamente uno zero in $[0,1]$, e indica quanti passi di bisezione servono per conoscerlo entro un millesimo.
>>> soluzione
La funzione è continua e vale $-1$ in 0 e $1$ in 1: per il teorema degli zeri si annulla almeno una volta. La derivata $3x^2+1$ è sempre positiva, quindi la funzione è strettamente crescente e lo zero è unico. Servono 10 passi, perché $2^{-10}<0{,}001$.
:::
