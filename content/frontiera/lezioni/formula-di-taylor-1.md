---
unit: formula-di-taylor-1
titolo: Polinomio di Taylor
sottotitolo: Valore, pendenza, curvatura: ogni dettaglio in più è un grado in più
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Calcolo del seno con operazioni elementari
Una calcolatrice sa sommare e moltiplicare. Come fa a rispondere quando si preme $\sin$? Dentro la macchina manca una circonferenza da misurare.
:::

Usa un polinomio, cioè somme e prodotti, scelto in modo da essere indistinguibile dal seno per tutte le cifre mostrate. Trovarlo sembra un'impresa e segue da un'idea sola: se due curve in un punto hanno la stessa altezza, la stessa pendenza, la stessa curvatura e così via, lì vicino sono quasi la stessa curva. È il modo in cui i calcolatori calcolano quasi ogni funzione, e il modo in cui i fisici semplificano quasi ogni equazione.

## L'idea in parole {#idea}

::: idea Sempre più somiglianti
Una costante copia il valore. Una retta copia anche la pendenza. Una parabola copia anche la curvatura. Ogni grado in più permette di imitare un'altra derivata, e la zona in cui l'imitazione è buona si allarga.
:::

Un disegnatore che fa un ritratto comincia dalla posizione della testa, poi l'inclinazione, poi la curva della mascella, poi i dettagli. A ogni passaggio la somiglianza cresce, e ciò che è già disegnato resta com'è: si aggiunge soltanto.

L'analogia ha due limiti.

- Il ritratto riguarda tutto il volto. Il polinomio conosce la funzione in un punto soltanto, e lontano da lì può andare per conto proprio.
- Un ritratto con più dettagli è sempre più fedele. Per alcune funzioni, oltre una certa distanza dal punto, aggiungere gradi peggiora la copia.

## L'esperimento guidato {#esperimento}

::: previsione Approssimazione cubica del seno
Vicino a zero $\sin x\approx x$. Con $x=1{,}5$ radianti la retta dà $1{,}5$, contro il valore vero $0{,}9975$. Quanto dà $x-\tfrac{x^3}6+\tfrac{x^5}{120}$?
( ) $0{,}94$
(x) $1{,}0008$
( ) $1{,}2$
( ) $0{,}9975$ esatto
>>> esito
$1{,}5-0{,}5625+0{,}0633=1{,}0008$: errore di tre millesimi, con tre addendi, a quasi novanta gradi dall'origine. Con quattro addendi l'errore scende a un decimillesimo. I denominatori sono fattoriali, e crescono così in fretta che gli addendi crollano.
:::

::: laboratorio funzioni
{"vista":"taylor","f":"sin(x)","x":[-7,7],"y":[-2.5,2.5],"c":0,"grado":1,"punto":1.5,"scelte":[{"nome":"sin x","f":"sin(x)","x":[-7,7],"y":[-2.5,2.5],"c":0,"grado":1,"punto":1.5},{"nome":"eˣ","f":"exp(x)","x":[-4,3],"y":[-2,10],"c":0,"grado":1,"punto":1},{"nome":"1/(1 + x²)","f":"1/(1+x^2)","x":[-3,3],"y":[-0.6,1.6],"c":0,"grado":2,"punto":0.5}]}
---
Aumenta il grado e guarda la zona ambrata, dove lo scarto è sotto $0{,}05$. Nel seno e nell'esponenziale cresce sempre? Nella terza funzione prova il punto $0{,}5$ e poi $1{,}5$: che cosa fa lo scarto quando il grado sale?
:::

Per seno ed esponenziale la zona buona si allarga senza fermarsi: con abbastanza gradi si copre qualunque intervallo. Per $\tfrac1{1+x^2}$ si ferma prima di $1$. Oltre quel confine ogni grado in più allontana il polinomio dalla curva, anche se la funzione è perfettamente liscia. Con il grado $12$ e il punto $1{,}5$ lo scarto sfiora novanta, mentre con il grado $2$ era circa uno e mezzo. Il motivo si scopre soltanto guardando nei numeri complessi, e lo racconta la stazione sulle serie di potenze.

## Il formalismo {#formalismo}

::: definizione Polinomio di Taylor
Il **polinomio di Taylor** di grado $n$ di $f$ nel punto $c$ è $P_n(x)=f(c)+f'(c)(x-c)+\dfrac{f''(c)}{2!}(x-c)^2+\dots+\dfrac{f^{(n)}(c)}{n!}(x-c)^n$. In $c$ ha lo stesso valore e le stesse prime $n$ derivate di $f$.
:::

::: lettura Un termine per ogni dettaglio
{"w":412,"h":256,"items":[{"t":"line","p":[24,140,390,140],"c":"muted","w":1.4},{"t":"poly","pts":[[31.2,56],[35.8,56],[40.4,56],[45.0,56],[49.6,56],[54.2,56],[58.8,56],[63.4,56],[68.0,56],[72.6,56],[77.2,56],[81.8,56],[86.4,56],[91.0,56],[95.6,56],[100.2,56],[104.8,56],[109.4,56],[114.0,56],[118.6,56],[123.2,56],[127.8,56],[132.4,56],[137.0,56],[141.6,56],[146.2,56],[150.8,56],[155.4,56],[160.0,56],[164.6,56],[169.2,56],[173.8,56],[178.4,56],[183.0,56],[187.6,56],[192.2,56],[196.8,56],[201.4,56],[206.0,56],[210.6,56],[215.2,56],[219.8,56],[224.4,56],[229.0,56],[233.6,56],[238.2,56],[242.8,56],[247.4,56],[252.0,56],[256.6,56],[261.2,56],[265.8,56],[270.4,56],[275.0,56],[279.6,56],[284.2,56],[288.8,56],[293.4,56],[298.0,56],[302.6,56],[307.2,56],[311.8,56],[316.4,56],[321.0,56],[325.6,56],[330.2,56],[334.8,56],[339.4,56],[344.0,56],[348.6,56],[353.2,56],[357.8,56],[362.4,56],[367.0,56],[371.6,56],[376.2,56],[380.8,56]],"c":"force","w":2.4,"parte":"a"},{"t":"poly","pts":[[114.0,224.0],[118.6,207.6],[123.2,192.1],[127.8,177.4],[132.4,163.5],[137.0,150.5],[141.6,138.3],[146.2,127.0],[150.8,116.5],[155.4,106.8],[160.0,98.0],[164.6,90.0],[169.2,82.9],[173.8,76.6],[178.4,71.1],[183.0,66.5],[187.6,62.7],[192.2,59.8],[196.8,57.7],[201.4,56.4],[206.0,56.0],[210.6,56.4],[215.2,57.7],[219.8,59.8],[224.4,62.7],[229.0,66.5],[233.6,71.1],[238.2,76.6],[242.8,82.9],[247.4,90.0],[252.0,98.0],[256.6,106.8],[261.2,116.5],[265.8,127.0],[270.4,138.3],[275.0,150.5],[279.6,163.5],[284.2,177.4],[288.8,192.1],[293.4,207.6],[298.0,224.0]],"c":"force2","w":2.4,"parte":"b"},{"t":"poly","pts":[[45.0,45.3],[49.6,73.8],[54.2,98.3],[58.8,119.1],[63.4,136.4],[68.0,150.5],[72.6,161.7],[77.2,170.2],[81.8,176.2],[86.4,180.0],[91.0,181.8],[95.6,181.8],[100.2,180.2],[104.8,177.3],[109.4,173.2],[114.0,168.0],[118.6,162.0],[123.2,155.3],[127.8,148.1],[132.4,140.6],[137.0,132.8],[141.6,124.9],[146.2,117.0],[150.8,109.2],[155.4,101.7],[160.0,94.5],[164.6,87.7],[169.2,81.4],[173.8,75.7],[178.4,70.7],[183.0,66.3],[187.6,62.6],[192.2,59.8],[196.8,57.7],[201.4,56.4],[206.0,56.0],[210.6,56.4],[215.2,57.7],[219.8,59.8],[224.4,62.6],[229.0,66.3],[233.6,70.7],[238.2,75.7],[242.8,81.4],[247.4,87.7],[252.0,94.5],[256.6,101.7],[261.2,109.2],[265.8,117.0],[270.4,124.9],[275.0,132.8],[279.6,140.6],[284.2,148.1],[288.8,155.3],[293.4,162.0],[298.0,168.0],[302.6,173.2],[307.2,177.3],[311.8,180.2],[316.4,181.8],[321.0,181.8],[325.6,180.0],[330.2,176.2],[334.8,170.2],[339.4,161.7],[344.0,150.5],[348.6,136.4],[353.2,119.1],[357.8,98.3],[362.4,73.8],[367.0,45.3]],"c":"force3","w":2.4,"parte":"c"},{"t":"poly","pts":[[31.2,206.4],[35.8,211.2],[40.4,215.3],[45.0,218.7],[49.6,221.2],[54.2,222.9],[58.8,223.9],[63.4,223.9],[68.0,223.2],[72.6,221.6],[77.2,219.1],[81.8,215.9],[86.4,212.0],[91.0,207.3],[95.6,201.9],[100.2,196.0],[104.8,189.4],[109.4,182.4],[114.0,175.0],[118.6,167.2],[123.2,159.1],[127.8,150.8],[132.4,142.5],[137.0,134.1],[141.6,125.7],[146.2,117.5],[150.8,109.6],[155.4,101.9],[160.0,94.6],[164.6,87.8],[169.2,81.5],[173.8,75.8],[178.4,70.7],[183.0,66.3],[187.6,62.6],[192.2,59.8],[196.8,57.7],[201.4,56.4],[206.0,56.0],[210.6,56.4],[215.2,57.7],[219.8,59.8],[224.4,62.6],[229.0,66.3],[233.6,70.7],[238.2,75.8],[242.8,81.5],[247.4,87.8],[252.0,94.6],[256.6,101.9],[261.2,109.6],[265.8,117.5],[270.4,125.7],[275.0,134.1],[279.6,142.5],[284.2,150.8],[288.8,159.1],[293.4,167.2],[298.0,175.0],[302.6,182.4],[307.2,189.4],[311.8,196.0],[316.4,201.9],[321.0,207.3],[325.6,212.0],[330.2,215.9],[334.8,219.1],[339.4,221.6],[344.0,223.2],[348.6,223.9],[353.2,223.9],[357.8,222.9],[362.4,221.2],[367.0,218.7],[371.6,215.3],[376.2,211.2],[380.8,206.4]],"c":"ax","w":3.4},{"t":"circle","p":[206,56,5],"c":"accent"},{"t":"text","p":[350.9,48],"s":"1","size":16,"c":"force","parte":"a"},{"t":"text","p":[109.4,248.0],"s":"1 − x²/2","size":15,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[53.3,46],"s":"1 − x²/2 + x⁴/24","size":15,"i":true,"c":"force3","a":"start","parte":"c"},{"t":"text","p":[369.3,240.1],"s":"cos x","size":15,"i":true,"c":"ax"}]}
---
$$\cos x\;\approx\;\parte{a}{1}\;\parte{b}{-\,\frac{x^2}{2}}\;\parte{c}{+\,\frac{x^4}{24}}$$

[a] $1$ : il valore in zero: la retta orizzontale
[b] $-\tfrac{x^2}2$ : la curvatura: la parabola abbraccia la cima
[c] $+\tfrac{x^4}{24}$ : la correzione della correzione: la copia segue la curva più a lungo
:::

I fattoriali hanno una spiegazione semplice: derivando $x^k$ per $k$ volte si ottiene $k!$, e il denominatore serve a cancellarlo. Le quattro formule da conoscere, attorno a zero:

| Funzione | Polinomio | Vale |
|---|---|---|
| $e^x$ | $1+x+\tfrac{x^2}2+\tfrac{x^3}6+\dots$ | per ogni $x$ |
| $\sin x$ | $x-\tfrac{x^3}6+\tfrac{x^5}{120}-\dots$ | per ogni $x$ |
| $\cos x$ | $1-\tfrac{x^2}2+\tfrac{x^4}{24}-\dots$ | per ogni $x$ |
| $\ln(1+x)$ | $x-\tfrac{x^2}2+\tfrac{x^3}3-\dots$ | per $-1<x\le1$ |

Il seno è una funzione dispari e usa soltanto potenze dispari, il coseno è pari e usa soltanto le pari. Una quinta formula generalizza la potenza del binomio a qualunque esponente: $(1+x)^p\approx1+px+\tfrac{p(p-1)}2x^2+\dots$, per $|x|<1$.

Con numeri complessi le prime tre diventano una sola. Mettendo $i\theta$ al posto di $x$ nell'esponenziale, le potenze pari danno il coseno e quelle dispari il seno moltiplicato per $i$: $e^{i\theta}=\cos\theta+i\sin\theta$. È la formula di Eulero, usata nella stazione sui numeri complessi e finalmente giustificata.

Per costruirne uno da zero la procedura è sempre la stessa: si calcolano $f$ e le sue derivate nel centro, si divide ciascuna per il suo fattoriale, si attacca la potenza di $x-c$. Spesso esiste una strada più corta. Da un polinomio conosciuto se ne ricavano altri per sostituzione, per derivazione, per integrazione: $e^{-x^2}\approx1-x^2+\tfrac{x^4}2$ si ottiene mettendo $-x^2$ al posto di $x$, senza una sola derivata; $\cos x$ si ottiene derivando il seno termine per termine; $\ln(1+x)$ integrando $\tfrac1{1+x}\approx1-x+x^2$.

Per calcolarne il valore conviene raccogliere, evitando le potenze: $1+x+\tfrac{x^2}2+\tfrac{x^3}6=1+x\left(1+\tfrac x2\left(1+\tfrac x3\right)\right)$. Pochi prodotti e tre somme bastano, e nessun numero intermedio diventa enorme. È lo **schema di Horner**, ed è scritto dentro quasi ogni libreria matematica.

La formula si legge anche al contrario. Se di una funzione si conosce lo sviluppo, le derivate sono già scritte: in $f(x)=x\,e^{x}=x+x^2+\tfrac{x^3}2+\dots$ il coefficiente di $x^3$ è $\tfrac12$, quindi $f'''(0)=3!\cdot\tfrac12=3$. Derivare tre volte a mano darebbe lo stesso numero, con più fatica.

La scelta del centro $c$ conta quanto quella del grado. Si prende un punto in cui il valore e le derivate si conoscono con esattezza, il più vicino possibile a quello che interessa: per $\sqrt{26}$ si parte da $25$, per $\cos62°$ da $60°$, per $\ln 1{,}1$ da $1$.

::: approfondimento Scuola matematica del Kerala
Le serie per seno, coseno e arcotangente erano note in Kerala, nel sud dell'India, due secoli e mezzo prima di Taylor. La scuola fondata da Mādhava di Sangamagrāma, attivo attorno al 1400, le usava per compilare tavole astronomiche, e correggeva l'errore di troncamento con un termine finale calcolato apposta. I suoi testi sono perduti; le serie ci sono arrivate attraverso gli allievi, che le attribuiscono a lui in versi sanscriti. In Europa le ritrovarono Newton, Gregory e Leibniz nel Seicento, e Brook Taylor pubblicò la formula generale nel 1715. La stessa idea è nata due volte, in entrambi i casi dal bisogno di conoscere con precisione la posizione degli astri.
:::

## Le dimostrazioni {#dimostrazione}

**I coefficienti sono obbligati.** Sia $P(x)=a_0+a_1x+a_2x^2+\dots+a_nx^n$. Derivando $k$ volte e mettendo $x=0$ spariscono tutti i termini tranne quello di grado $k$, che dà $k!\,a_k$. Per avere $P^{(k)}(0)=f^{(k)}(0)$ serve quindi $a_k=\tfrac{f^{(k)}(0)}{k!}$. Attorno a un altro punto si lavora con le potenze di $x-c$. $\square$

**Le derivate del seno.** In zero sono $0,1,0,-1$ e poi si ripetono: $\sin0=0$, $\cos0=1$, $-\sin0=0$, $-\cos0=-1$. Dividendo per i fattoriali si ottiene $x-\tfrac{x^3}{3!}+\tfrac{x^5}{5!}-\dots$ $\square$

## Esempi svolti {#esempi}

::: esempio Approssimazione di una radice quadrata
Calcolare $\sqrt{26}$ con quattro decimali, senza calcolatrice.

**Portarsi vicino a uno.** $\sqrt{26}=5\sqrt{1+\tfrac1{25}}$, con $x=0{,}04$.

**Il polinomio.** Con $p=\tfrac12$: $1+\tfrac x2-\tfrac{x^2}8=1+0{,}02-0{,}0002=1{,}0198$.

**Il risultato.** $5\cdot1{,}0198=5{,}0990$. Il valore vero è $5{,}09902$.
:::

::: esempio Energia cinetica relativistica a bassa velocità
L'energia di un corpo in moto è $E=\dfrac{mc^2}{\sqrt{1-v^2/c^2}}$. Che cosa diventa per velocità piccole?

**La variabile piccola.** $u=\tfrac{v^2}{c^2}$, e $(1-u)^{-1/2}\approx1+\tfrac u2$.

**Il risultato.** $E\approx mc^2+\tfrac12mv^2$: l'energia di riposo più quella cinetica di sempre.

**La precisione.** A un decimo della velocità della luce il fattore vero è $1{,}00504$, quello approssimato $1{,}005$. La fisica vecchia sta dentro la nuova come primo termine.
:::

::: esempio Polinomio di Taylor con centro diverso da zero
Scrivere il polinomio di Taylor di grado $2$ di $\sqrt x$ in $c=4$ e stimare $\sqrt{4{,}2}$.

**Le derivate.** $f=2$, $f'=\tfrac1{2\sqrt x}=\tfrac14$, $f''=-\tfrac1{4x^{3/2}}=-\tfrac1{32}$.

**Il polinomio.** $2+\tfrac14(x-4)-\tfrac1{64}(x-4)^2$.

**La stima.** $2+0{,}05-0{,}000625=2{,}049375$, contro $2{,}049390$.
:::

::: esempio Coseno di un angolo vicino a 60 gradi
Calcolare $\cos62°$ sapendo che $\cos60°=\tfrac12$ e $\sin60°=\tfrac{\sqrt3}2$.

**La distanza dal centro.** $2°=0{,}034907$ radianti.

**Il polinomio.** $\cos(c+h)\approx\cos c-h\sin c-\tfrac{h^2}2\cos c=0{,}5-0{,}030230-0{,}000305=0{,}469465$.

**Il confronto.** Il valore vero è $0{,}469472$. Partendo da zero servirebbero cinque termini per la stessa precisione; un centro vicino ne risparmia due.
:::

Il programma somma i termini del seno uno alla volta e mostra quanto si riduce l'errore.

```python Il seno un termine alla volta
from math import sin

for x in (0.5, 1.5, 6.0):
    termine, s = x, x
    errori = [abs(s - sin(x))]
    for k in range(1, 6):
        termine *= -x * x / ((2 * k) * (2 * k + 1))
        s += termine
        errori.append(abs(s - sin(x)))
    print(f"x = {x}: ", " ".join(f"{e:.0e}" for e in errori))
>>> uscita
x = 0.5:  2e-02 3e-04 2e-06 5e-09 1e-11 2e-14
x = 1.5:  5e-01 6e-02 3e-03 1e-04 2e-06 3e-08
x = 6.0:  6e+00 3e+01 4e+01 2e+01 7e+00 2e+00
```

Con $x=6$ l'errore prima cresce fino a quaranta e poi comincia a scendere: i termini iniziali sono grandi, e il fattoriale vince soltanto più avanti. Per questo i programmi riportano prima l'angolo vicino a zero.

## Gli errori tipici {#errori}

::: errore Omissione dei fattoriali
Il coefficiente di $(x-c)^3$ è $\tfrac{f'''(c)}6$. Senza il $6$ la derivata terza del polinomio sarebbe sei volte quella della funzione.
:::

::: errore Sviluppo del seno con angoli in gradi
$\sin x\approx x-\tfrac{x^3}6$ vale con $x$ in radianti. Per $10°$ si mette $0{,}1745$.
:::

::: errore Uso del polinomio lontano dal centro
Il polinomio di $\ln(1+x)$ in $x=3$ dà valori assurdi con qualunque grado. Si sceglie un centro vicino, oppure si trasforma il problema.
:::

## Esercizi {#esercizi}

::: esercizio Polinomi di grado tre [base]
Scrivi i polinomi di Taylor di grado $3$ in zero di $e^{2x}$, $\tfrac1{1-x}$ e $x\cos x$.
>>> soluzione
**Sostituendo.** $1+2x+2x^2+\tfrac43x^3$.
---
**Gli altri.** $1+x+x^2+x^3$, la serie geometrica. $x-\tfrac{x^3}2$.
:::

::: esercizio Stime di esponenziale e coseno [base]
Stima $e^{0{,}1}$ con grado $2$ e $\cos0{,}1$ con grado $2$. Confronta con $1{,}105171$ e $0{,}995004$.
>>> soluzione
**L'esponenziale.** $1+0{,}1+0{,}005=1{,}105$: errore $1{,}7\cdot10^{-4}$, circa $\tfrac{0{,}1^3}6$.
---
**Il coseno.** $1-0{,}005=0{,}995$: errore $4\cdot10^{-6}$, circa $\tfrac{0{,}1^4}{24}$. In entrambi i casi l'errore è il primo termine lasciato fuori.
:::

::: esercizio Periodo del pendolo per ampiezze finite [medio]
Il periodo di un pendolo con ampiezza $\alpha$ è circa $T_0\left(1+\tfrac{\alpha^2}{16}\right)$, con $\alpha$ in radianti. Di quanto si sbaglia trascurando la correzione a $10°$ e a $30°$?
>>> soluzione
**In radianti.** $0{,}1745$ e $0{,}5236$.
---
**Le correzioni.** $0{,}19\%$ e $1{,}7\%$. Un orologio che oscilla a $10°$ resta indietro di quasi tre minuti al giorno rispetto a uno con oscillazioni minuscole.
:::

::: esercizio Limiti con il polinomio di Taylor [medio]
Calcola $\lim_{x\to0}\dfrac{e^x-1-x}{x^2}$ e $\lim_{x\to0}\dfrac{x-\sin x}{x^3}$ sostituendo i polinomi.
>>> soluzione
**Il primo.** $\dfrac{x^2/2+x^3/6+\dots}{x^2}\to\dfrac12$.
---
**Il secondo.** $\dfrac{x^3/6-\dots}{x^3}\to\dfrac16$. Il primo termine che sopravvive alla cancellazione decide.
:::

::: esercizio Funzione liscia non analitica [avanzato]
$f(x)=e^{-1/x^2}$ per $x\neq0$ e $f(0)=0$. Dimostra che tutte le derivate in zero sono nulle. Che cosa ne segue per i suoi polinomi di Taylor?
>>> soluzione
**La forma delle derivate.** Per $x\neq0$ ogni derivata è $Q\left(\tfrac1x\right)e^{-1/x^2}$ con $Q$ un polinomio: derivando si ottiene ancora quella forma.
---
**In zero.** Ponendo $u=\tfrac1x$, $\tfrac{f^{(k)}(x)}x=u\,Q(u)e^{-u^2}\to0$, perché l'esponenziale batte ogni potenza. Quindi, una dopo l'altra, tutte le derivate in zero sono nulle.
---
**La conseguenza.** Ogni polinomio di Taylor è lo zero, e la funzione è positiva altrove. Conoscere tutte le derivate in un punto può essere insufficiente per ricostruire la funzione.
:::

## Hai capito? {#domande}

::: domanda Stabilità dei coefficienti
Passando dal grado $2$ al grado $3$ nello stesso punto, i coefficienti già trovati:
(x) Restano uguali. | Ciascuno dipende da una sola derivata; si aggiunge soltanto un termine.
( ) Vanno ricalcolati tutti. | Accadrebbe facendo passare un polinomio per punti assegnati.
( ) Si dividono per $3$. | Il fattoriale riguarda soltanto il termine nuovo.
:::

::: domanda Derivate dal polinomio
Vicino a zero $f(x)\approx5-2x+3x^2$. Quanto vale $f''(0)$?
( ) $3$ | È il coefficiente, cioè la derivata seconda divisa per $2$.
( ) $\tfrac32$ | Il fattoriale va moltiplicato per tornare alla derivata.
(x) $6$ | $a_2=\tfrac{f''(0)}{2!}$, quindi $f''(0)=2\cdot3$.
:::

::: domanda Parità e potenze mancanti
Perché nel polinomio del coseno in zero mancano le potenze dispari?
( ) Perché sono trascurabili. | Mancano del tutto, anche nel polinomio di grado mille.
(x) Perché il coseno è una funzione pari. | $\cos(-x)=\cos x$, e una potenza dispari cambierebbe segno.
( ) Perché il coseno in zero vale $1$. | Anche $e^0=1$, e l'esponenziale le ha tutte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il polinomio di Taylor copia valore e derivate in un punto.
- Il coefficiente di grado $k$ è $\tfrac{f^{(k)}(c)}{k!}$.
- Da ricordare: $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, $(1+x)^p$.
- L'errore somiglia al primo termine lasciato fuori.
:::

**Prima di questa lezione**: [Regole di derivazione e teorema del valor medio](unit:derivate-e-studio-di-funzione-2).

**Dopo questa lezione**: [Resto di Lagrange](unit:formula-di-taylor-2).

**Per approfondire**: S. Strogatz, *Infinite Powers*; G. G. Joseph, *The Crest of the Peacock*.
