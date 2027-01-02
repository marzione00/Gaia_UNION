---
unit: serie-di-potenze-e-di-fourier-2
titolo: Il raggio di convergenza
sottotitolo: Perché la zona buona è un cerchio, come si calcola, che cosa accade sul bordo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Singolarità complesse e raggio di convergenza
La funzione $\tfrac1{1+x^2}$ è liscia e tranquilla su tutta la retta. Eppure la sua serie, $1-x^2+x^4-x^6+\dots$, smette di funzionare esattamente a $x=1$ e a $x=-1$. Nella lezione precedente il raggio arrivava fino al primo guasto della funzione. Dov'è il guasto, se il grafico non ne mostra alcuno?
:::

La risposta sta fuori dalla retta, fra i numeri complessi. Per arrivarci servono le ragioni precise della convergenza: perché la zona buona è sempre simmetrica attorno al centro, come se ne calcola l'ampiezza guardando i coefficienti, che cosa si può dire nei punti di confine. Serve anche una distinzione che i matematici impiegarono decenni a mettere a fuoco: convergere in ogni punto e convergere tutti insieme sono due cose diverse.

## L'idea in parole {#idea}

::: idea Un confronto che si propaga verso l'interno
Se una serie di potenze converge in un punto a distanza $\rho$ dal centro, in ogni punto più vicino i suoi termini sono più piccoli di quelli di una serie geometrica. La convergenza in un punto solo garantisce quindi un intero disco.
:::

È come provare la resistenza del ghiaccio su un lago che si assottiglia allontanandosi dalla riva. Se regge a dieci metri, regge a cinque. Se cede a venti, cede a trenta. Esiste una distanza che separa i due comportamenti, e per trovarla bastano pochi sondaggi: fra dieci e venti metri si prova a quindici, e così via.

Nei coefficienti questa distanza è già scritta. Se $a_n$ cresce come $3^n$, i termini $a_nx^n$ si comportano come $(3x)^n$ e il raggio è $\tfrac13$. Il raggio è l'inverso del ritmo con cui crescono i coefficienti.

L'analogia ha due limiti.

- Sul lago la distanza si misura lungo una direzione. I punti di una serie stanno nel piano complesso, e la riva sicura è un cerchio intero.
- Il ghiaccio al limite cede oppure regge. Sul cerchio di confine la stessa serie può convergere in un punto e divergere in quello opposto.

## L'esperimento guidato {#esperimento}

::: previsione Comportamento agli estremi dell'intervallo
$\sum\tfrac{x^n}n$ ha raggio $1$. Che cosa succede in $x=1$ e in $x=-1$?
( ) converge in entrambi
( ) diverge in entrambi
( ) converge in $1$, diverge in $-1$
(x) diverge in $1$, converge in $-1$
>>> esito
In $1$ è la serie armonica, che diverge. In $-1$ ha segni alterni e termini che calano, quindi converge, a $-\ln2$. Il raggio dice tutto dell'interno e dell'esterno, e tace sul confine.
:::

::: laboratorio successioni
{"termine":"0.8^n/n","vista":"somme","limite":1.6094,"eps":0.05,"quanti":40,"scelte":[{"nome":"x = 0,8","termine":"0.8^n/n","limite":1.6094},{"nome":"x = 0,95","termine":"0.95^n/n","limite":2.9957},{"nome":"x = −1","termine":"(-1)^n/n","limite":-0.6931},{"nome":"x = 1","termine":"1/n","limite":null},{"nome":"x = −1,1","termine":"(-1)^n*1.1^n/n","limite":null}]}
---
Sono le somme parziali di $\sum\tfrac{x^n}n$ in cinque punti. Passa da uno all'altro: dopo quanti termini le somme entrano nella fascia? Che differenza c'è, a occhio, fra $x=0{,}95$ e $x=1$ nei primi quaranta termini?
:::

Avvicinandosi al confine la convergenza si fa faticosa: a $0{,}8$ bastano pochi termini, a $0{,}95$ ne servono decine. I primi quaranta termini di $0{,}95$ e di $1$ si somigliano, eppure uno ha una somma e l'altro no. Guardare le prime somme lascia il dubbio; il criterio lo toglie.

## Il formalismo {#formalismo}

::: legge Esistenza e calcolo del raggio
Per ogni serie $\sum a_n(x-c)^n$ esiste $R$, fra $0$ e infinito, tale che la serie converge assolutamente per $|x-c|<R$ e diverge per $|x-c|>R$. Se i limiti esistono,

$$R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|\qquad\text{oppure}\qquad\frac1R=\lim_{n\to\infty}\sqrt[n]{|a_n|}.$$
:::

Il teorema vale parola per parola con $x$, $c$ e $a_n$ complessi: la distanza $|x-c|$ è quella del piano, e la zona buona è un disco. Sulla retta si vede soltanto il suo diametro.

::: lettura Il disco che tocca il primo guasto
{"w":412,"h":284,"items":[{"t":"circle","p":[150,142,72],"c":"body","parte":"a"},{"t":"line","p":[24.0,142,380.4,142],"c":"muted","w":1.4},{"t":"line","p":[150,271.6,150,12.4],"c":"muted","w":1.4},{"t":"poly","pts":[[222.0,142.0],[221.7,135.7],[220.9,129.5],[219.5,123.4],[217.7,117.4],[215.3,111.6],[212.4,106.0],[209.0,100.7],[205.2,95.7],[200.9,91.1],[196.3,86.8],[191.3,83.0],[186.0,79.6],[180.4,76.7],[174.6,74.3],[168.6,72.5],[162.5,71.1],[156.3,70.3],[150.0,70.0],[143.7,70.3],[137.5,71.1],[131.4,72.5],[125.4,74.3],[119.6,76.7],[114.0,79.6],[108.7,83.0],[103.7,86.8],[99.1,91.1],[94.8,95.7],[91.0,100.7],[87.6,106.0],[84.7,111.6],[82.3,117.4],[80.5,123.4],[79.1,129.5],[78.3,135.7],[78.0,142.0],[78.3,148.3],[79.1,154.5],[80.5,160.6],[82.3,166.6],[84.7,172.4],[87.6,178.0],[91.0,183.3],[94.8,188.3],[99.1,192.9],[103.7,197.2],[108.7,201.0],[114.0,204.4],[119.6,207.3],[125.4,209.7],[131.4,211.5],[137.5,212.9],[143.7,213.7],[150.0,214.0],[156.3,213.7],[162.5,212.9],[168.6,211.5],[174.6,209.7],[180.4,207.3],[186.0,204.4],[191.3,201.0],[196.3,197.2],[200.9,192.9],[205.2,188.3],[209.0,183.3],[212.4,178.0],[215.3,172.4],[217.7,166.6],[219.5,160.6],[220.9,154.5],[221.7,148.3],[222.0,142.0]],"c":"force2","w":2.8,"parte":"a"},{"t":"poly","pts":[[323.8,142.0],[323.4,133.1],[322.3,124.3],[320.4,115.6],[317.7,107.2],[314.3,99.0],[310.2,91.1],[305.4,83.6],[300.0,76.5],[294.0,70.0],[287.5,64.0],[280.4,58.6],[272.9,53.8],[265.0,49.7],[256.8,46.3],[248.4,43.6],[239.7,41.7],[230.9,40.6],[222.0,40.2],[213.1,40.6],[204.3,41.7],[195.6,43.6],[187.2,46.3],[179.0,49.7],[171.1,53.8],[163.6,58.6],[156.5,64.0],[150.0,70.0],[144.0,76.5],[138.6,83.6],[133.8,91.1],[129.7,99.0],[126.3,107.2],[123.6,115.6],[121.7,124.3],[120.6,133.1],[120.2,142.0],[120.6,150.9],[121.7,159.7],[123.6,168.4],[126.3,176.8],[129.7,185.0],[133.8,192.9],[138.6,200.4],[144.0,207.5],[150.0,214.0],[156.5,220.0],[163.6,225.4],[171.1,230.2],[179.0,234.3],[187.2,237.7],[195.6,240.4],[204.3,242.3],[213.1,243.4],[222.0,243.8],[230.9,243.4],[239.7,242.3],[248.4,240.4],[256.8,237.7],[265.0,234.3],[272.9,230.2],[280.4,225.4],[287.5,220.0],[294.0,214.0],[300.0,207.5],[305.4,200.4],[310.2,192.9],[314.3,185.0],[317.7,176.8],[320.4,168.4],[322.3,159.7],[323.4,150.9],[323.8,142.0]],"c":"force3","w":2.4,"dash":true,"parte":"b"},{"t":"line","p":[150,142,150,70],"c":"force2","w":2.6,"parte":"a"},{"t":"line","p":[222,142,150,70],"c":"force3","w":2.6,"parte":"b"},{"t":"circle","p":[150,142,5],"c":"force2","parte":"a"},{"t":"circle","p":[222,142,5],"c":"force3","parte":"b"},{"t":"circle","p":[150,70,6.5],"c":"force","parte":"p"},{"t":"circle","p":[150,214,6.5],"c":"force","parte":"p"},{"t":"text","p":[136,62],"s":"i","size":20,"c":"force","i":true,"parte":"p"},{"t":"text","p":[132,234],"s":"−i","size":20,"c":"force","i":true,"parte":"p"},{"t":"text","p":[139,112.0],"s":"1","size":17,"c":"force2","parte":"a"},{"t":"text","p":[171.6,119.0],"s":"√2","size":17,"c":"force3","parte":"b"},{"t":"text","p":[139,162],"s":"0","size":16,"c":"force2","parte":"a"},{"t":"text","p":[232,162],"s":"1","size":16,"c":"force3","parte":"b"}]}
---
$$\frac1{1+z^2}\qquad\parte{p}{z=\pm i}\qquad\parte{a}{c=0,\;R=1}\qquad\parte{b}{c=1,\;R=\sqrt2}$$

[p] $\pm i$ : i due punti in cui $1+z^2=0$: sulla retta reale sono invisibili
[a] $c=0$ : il disco si allarga fino a toccarli, a distanza $1$
[b] $c=1$ : da un altro centro la distanza è $\sqrt2$, e il disco è più grande
:::

Ecco il guasto del problema iniziale: $\tfrac1{1+z^2}$ esplode in $i$ e in $-i$, a distanza $1$ dal centro. Il grafico reale passa in mezzo ai due punti senza vederli, e la serie, che ragiona con le distanze del piano, li sente entrambi.

Sul bordo si esaminano i punti con i criteri delle serie numeriche.

| Serie, $R=1$ | In $x=1$ | In $x=-1$ |
|---|---|---|
| $\sum x^n$ | diverge | diverge |
| $\sum\tfrac{x^n}n$ | diverge | converge |
| $\sum\tfrac{x^n}{n^2}$ | converge | converge |

::: definizione Convergenza uniforme
Le funzioni $f_n$ convergono a $f$ **uniformemente** su un insieme $E$ se il più grande scarto su $E$, cioè $\sup_{x\in E}|f_n(x)-f(x)|$, tende a zero.
:::

La convergenza punto per punto lascia a ogni $x$ il suo tempo; quella uniforme pretende un tempo comune. $x^n$ su $[0,1)$ tende a zero in ogni punto, e lo scarto più grande resta $1$ per ogni $n$, perché c'è sempre un punto abbastanza vicino a $1$ in ritardo. Il limite di funzioni continue che convergono uniformemente è continuo, e l'integrale del limite è il limite degli integrali. Una serie di potenze converge uniformemente su ogni disco **più piccolo** del suo: per questo si può derivare e integrare termine per termine.

Una funzione uguale alla somma della sua serie attorno a ogni punto si dice **analitica**. Lo sono i polinomi, l'esponenziale, il seno, i quozienti dove il denominatore è diverso da zero. Avere tutte le derivate è una condizione più debole, come mostra l'approfondimento.

::: approfondimento Funzione liscia con serie di Taylor nulla
Sia $f(x)=e^{-1/x^2}$ per $x\neq0$ e $f(0)=0$. Vicino a zero è così piatta che tutte le sue derivate in $0$ valgono zero. La sua serie di Taylor è quindi $0+0+0+\dots$, che converge ovunque, e converge alla funzione sbagliata: $f$ è positiva in ogni punto diverso dall'origine. Cauchy la presentò nel 1823 contro l'idea, diffusa da Lagrange, che le derivate in un punto contenessero tutta la funzione. Nel piano complesso il mistero si chiarisce: mettendo $x=iy$ si ha $e^{1/y^2}$, che vicino a zero esplode. L'origine, che sulla retta sembra il punto più tranquillo, è un guasto gravissimo. Funzioni di questo tipo sono preziose per costruire raccordi perfettamente lisci fra due curve, per esempio nella grafica e nella teoria dei segnali.
:::

## Le dimostrazioni {#dimostrazione}

**La convergenza si propaga verso l'interno.** Si prenda $c=0$ e si supponga che $\sum a_nx_0^n$ converga. Allora i suoi termini tendono a zero, e quindi sono limitati: $|a_nx_0^n|\le M$. Per $|x|<|x_0|$ si ponga $q=\tfrac{|x|}{|x_0|}<1$:

$$|a_nx^n|=|a_nx_0^n|\left|\frac x{x_0}\right|^n\le M\,q^n.$$

La serie geometrica $\sum Mq^n$ converge, e per confronto converge assolutamente $\sum a_nx^n$. Se la serie diverge in $x_1$, deve quindi divergere in ogni punto più lontano. L'estremo superiore delle distanze a cui converge è il raggio $R$. $\square$

**La formula del rapporto.** Il rapporto fra due termini consecutivi è $\left|\tfrac{a_{n+1}}{a_n}\right||x|$, che tende a $\tfrac{|x|}R$. Per il criterio del rapporto la serie converge se questo limite è minore di $1$, diverge se è maggiore. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo di quattro raggi
Trovare $R$ per $\sum\tfrac{n}{2^n}x^n$, $\sum\tfrac{x^n}{n!}$, $\sum n!\,x^n$, $\sum\tfrac{x^{2n}}{9^n}$.

**Il primo.** $\tfrac{a_n}{a_{n+1}}=\tfrac n{2^n}\cdot\tfrac{2^{n+1}}{n+1}=\tfrac{2n}{n+1}\to2$.

**Il secondo e il terzo.** Per l'esponenziale $\tfrac{a_n}{a_{n+1}}=n+1$, che cresce senza limite: $R$ è infinito. Per $n!\,x^n$ il rapporto è $\tfrac1{n+1}\to0$: la serie converge soltanto nel centro.

**Il quarto.** Mancano le potenze dispari, e la formula del rapporto non si applica così com'è. Si pone $u=\tfrac{x^2}9$: la geometrica in $u$ converge per $|u|<1$, cioè $|x|<3$.
:::

::: esempio Raggio dalla distanza delle singolarità
Quanto vale il raggio della serie di $f(x)=\tfrac1{x^2-2x+5}$ con centro in $0$? E in $1$?

**I guasti.** $x^2-2x+5=0$ per $x=1\pm2i$.

**Le distanze.** Da $0$: $\sqrt{1+4}=\sqrt5\approx2{,}24$. Da $1$: $2$.

**Il risultato.** I due raggi sono $\sqrt5$ e $2$, trovati senza scrivere un solo coefficiente. Sulla retta $f$ è liscia ovunque.
:::

Il programma percorre la strada opposta: calcola i coefficienti della tangente, da $T'=1+T^2$, e dal loro rapporto indovina dove la funzione si guasta.

```python Trovare un guasto dai coefficienti
from fractions import Fraction as F
from math import pi, sqrt

N = 24
T = [F(0)] * (N + 1)
for n in range(N):
    quadrato = sum(T[i] * T[n - i] for i in range(n + 1))
    T[n + 1] = (quadrato + (n == 0)) / (n + 1)

print("coefficienti:", *T[1:10:2])
for n in (1, 5, 9, 15, 21):
    print(f"n = {n:2}: R ≈ {sqrt(T[n] / T[n + 2]):.8f}")
print(f"pi/2   = {pi / 2:.8f}")
>>> uscita
coefficienti: 1 1/3 2/15 17/315 62/2835
n =  1: R ≈ 1.73205081
n =  5: R ≈ 1.57181050
n =  9: R ≈ 1.57080823
n = 15: R ≈ 1.57079634
n = 21: R ≈ 1.57079633
pi/2   = 1.57079633
```

I coefficienti sono frazioni ricavate con somme e prodotti, senza traccia di angoli. Il raggio che nascondono è $\tfrac\pi2$, il punto in cui la tangente esplode.

## Gli errori tipici {#errori}

::: errore Raggio dedotto dal grafico reale
Una funzione liscia su tutta la retta può avere raggio finito. I guasti si cercano nel piano complesso: zeri del denominatore, argomenti proibiti di logaritmi e radici.
:::

::: errore Estremi inclusi senza verifica
$R=1$ dà l'intervallo aperto $(-1,1)$. I due estremi si esaminano a mano, sostituendo e usando i criteri delle serie numeriche.
:::

::: errore Scambio illecito fra limite e integrale
Le funzioni $f_n(x)=n\,x^{n-1}$ su $[0,1)$ tendono a zero in ogni punto, e $\int_0^1f_n\,dx=1$ per ogni $n$. La massa scappa verso $1$: la convergenza lì è priva di uniformità, e lo scambio fallisce.
:::

## Esercizi {#esercizi}

::: esercizio Criterio del rapporto per il raggio [base]
Trova il raggio di $\sum\tfrac{x^n}{n\,3^n}$ e di $\sum\tfrac{(2n)!}{(n!)^2}x^n$.
>>> soluzione
**La prima.** $\tfrac{(n+1)3^{n+1}}{n\,3^n}\to3$.
---
**La seconda.** $\tfrac{a_{n+1}}{a_n}=\tfrac{(2n+2)(2n+1)}{(n+1)^2}\to4$, quindi $R=\tfrac14$.
:::

::: esercizio Insieme di convergenza completo [base]
Trova tutti gli $x$ reali per cui converge $\sum_{n\ge1}\tfrac{(x-2)^n}{n\,5^n}$.
>>> soluzione
**Il raggio.** $R=5$ con centro $2$: fra $-3$ e $7$.
---
**Gli estremi.** In $7$ è $\sum\tfrac1n$, che diverge. In $-3$ è $\sum\tfrac{(-1)^n}n$, che converge.
---
**L'insieme.** $-3\le x<7$.
:::

::: esercizio Singolarità e raggio senza coefficienti [medio]
Senza calcolare coefficienti, trova il raggio con centro $0$ di $\tfrac{\cos x}{x^2+x-6}$ e di $\tfrac x{e^x-1}$.
>>> soluzione
**La prima.** $x^2+x-6=(x-2)(x+3)$: il guasto più vicino è $2$, quindi $R=2$. Il coseno è tranquillo ovunque.
---
**La seconda.** $e^x=1$ per $x=2\pi ik$. In $0$ il rapporto tende a $1$ e il guasto è apparente. I successivi sono $\pm2\pi i$: $R=2\pi$.
:::

::: esercizio Convergenza uniforme di $x^n$ [medio]
Mostra che $x^n$ converge uniformemente a zero su $[0,0{,}9]$, e trova quanti passi servono per stare sotto $0{,}001$ su tutto l'intervallo. Che cosa cambia su $[0,1)$?
>>> soluzione
**Lo scarto massimo.** È nel punto più a destra: $0{,}9^n$, che tende a zero.
---
**I passi.** $n>\tfrac{\ln0{,}001}{\ln0{,}9}=65{,}6$, quindi $66$ passi vanno bene per tutti i punti.
---
**Su $[0,1)$.** Per ogni $n$ si trova $x$ con $x^n>0{,}5$, per esempio $x=0{,}6^{1/n}$. Un numero di passi comune manca.
:::

::: esercizio Soluzione per serie di un'equazione differenziale [avanzato]
Cerca una serie di potenze $y=\sum a_nx^n$ con $y'=x\,y$ e $y(0)=1$. Trova coefficienti, raggio e somma.
>>> soluzione
**Il confronto.** $y'=\sum(n+1)a_{n+1}x^n$ e $xy=\sum a_{n-1}x^n$. Quindi $a_1=0$ e $(n+1)a_{n+1}=a_{n-1}$.
---
**I coefficienti.** Le potenze dispari sono nulle; $a_{2k}=\tfrac{a_{2k-2}}{2k}=\tfrac1{2^kk!}$.
---
**La somma.** $\sum\tfrac{(x^2/2)^k}{k!}=e^{x^2/2}$, con raggio infinito. Il metodo funziona anche quando la soluzione è senza nome, e allora la serie diventa la risposta.
:::

## Hai capito? {#domande}

::: domanda Scelta del centro dello sviluppo
Per $\tfrac1{1+x^2}$ quale centro reale dà il raggio più grande?
( ) $c=0$, il punto più regolare. | Da $0$ i guasti $\pm i$ distano $1$, il minimo possibile sulla retta.
( ) Il raggio è uguale per tutti i centri. | La distanza da $\pm i$ è $\sqrt{1+c^2}$, e cambia con $c$.
(x) Più il centro è lontano da $0$, più il raggio cresce. | $\sqrt{1+c^2}$ aumenta senza limite.
:::

::: domanda Raggio dal limite del rapporto
In una serie $\tfrac{a_{n+1}}{a_n}\to-4$. Il raggio è:
( ) $4$ | È il ritmo di crescita dei coefficienti; il raggio è il suo inverso.
(x) $\tfrac14$ | Conta il valore assoluto: $|4x|<1$.
( ) La serie diverge sempre, perché il rapporto è negativo. | Il segno indica soltanto che i coefficienti si alternano.
:::

::: domanda Convergenza puntuale e uniforme
Una successione di funzioni continue converge in ogni punto a una funzione con un salto. Si può concludere che:
(x) La convergenza è priva di uniformità. | Un limite uniforme di funzioni continue sarebbe continuo.
( ) C'è un errore nei conti. | Succede davvero: $x^n$ su $[0,1]$ tende a zero prima di $1$ e vale $1$ in $1$.
( ) Le funzioni hanno un salto anche loro. | Sono continue per ipotesi: il salto nasce nel limite.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La convergenza in un punto garantisce il disco fino a lì: la zona buona è un cerchio nel piano complesso.
- Il raggio si legge dai coefficienti, oppure dalla distanza del primo guasto complesso.
- I punti del bordo si controllano uno per uno.
- Su dischi più piccoli la convergenza è uniforme, e questo autorizza derivate e integrali termine per termine.
:::

**Prima di questa lezione**: [Serie di potenze](unit:serie-di-potenze-e-di-fourier-1).

**Dopo questa lezione**: [Serie di Fourier](unit:serie-di-potenze-e-di-fourier-3).

**Per approfondire**: T. Needham, *Visual Complex Analysis*, il capitolo 2; M. Spivak, *Calculus*, il capitolo 24.
