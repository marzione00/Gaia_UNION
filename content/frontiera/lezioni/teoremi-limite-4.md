---
unit: teoremi-limite-4
titolo: Metodo Monte Carlo e distorsione dei campioni
sottotitolo: Il caso come strumento di calcolo, e i casi in cui la media inganna
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stima di un'area con punti casuali
Un lago dalla forma irregolare sta dentro un campo quadrato di area nota. Hai soltanto dei sassi e un elicottero. Come puoi stimarne la superficie? E con quale precisione?
:::

Si lasciano cadere i sassi a caso e si contano gli spruzzi: la quota di sassi finiti in acqua, moltiplicata per l'area del campo, è la stima. Il metodo sembra un gioco ed è uno degli strumenti di calcolo più usati al mondo, dalla fisica alla finanza alla grafica dei film. Funziona per la legge dei grandi numeri, e il teorema centrale ne dà l'errore. La stessa lezione mostra dove quei teoremi vengono traditi: campioni scelti male e code troppo pesanti.

## L'idea in parole {#idea}

::: idea Trasformare un calcolo in una media
Se la quantità da calcolare si può scrivere come valore atteso di qualcosa che si sa estrarre a caso, basta estrarre molte volte e fare la media. Aree, volumi, probabilità di guasto, prezzi, percorsi della luce diventano medie. L'errore si riduce come $\tfrac1{\sqrt n}$ in qualunque caso, che il problema abbia due variabili oppure duemila.
:::

Un assaggiatore stima così il contenuto di una botte: prende campioni in punti diversi e ne fa la media, senza svuotarla.

L'analogia ha due limiti.

- L'assaggiatore pesca dove arriva la pipetta. Il metodo richiede che ogni punto abbia la probabilità giusta, altrimenti la media converge con sicurezza al numero sbagliato.
- Se in un angolo della botte c'è una goccia di essenza potentissima, cento assaggi possono mancarla tutti. Contributi rari ed enormi rendono la media ingannevole.

## L'esperimento guidato {#esperimento}

::: previsione Costo di una cifra di precisione
Si stima $\pi$ lanciando punti a caso in un quadrato e contando quelli dentro il cerchio. Con diecimila punti si ottengono circa due cifre giuste. Quanti ne servono per una cifra in più?
( ) Ventimila.
( ) Centomila.
(x) Un milione.
( ) Cento milioni.
>>> esito
Una cifra in più significa un errore dieci volte più piccolo, e l'errore va come $\tfrac1{\sqrt n}$: servono cento volte più punti. Per $\pi$ esistono metodi immensamente migliori. Il caso conviene quando gli altri metodi si bloccano, per esempio in molte dimensioni.
:::

::: laboratorio campioni
{"vista":"corse","sorgente":"pesante","n":1000}
---
Questa sorgente è priva di valore atteso. Porta $n$ fino a diecimila e premi «Estrai di nuovo» molte volte. Le cinque medie si avvicinano fra loro? Confronta con l'evento raro, che un valore atteso ce l'ha.
:::

Le medie della coda pesante fanno salti anche dopo migliaia di estrazioni. Un tratto tranquillo dà l'impressione che la stima sia pronta, e un singolo valore la smentisce. Nei dati veri il caso estremo è raro, quello intermedio è comune: il valore atteso esiste, la varianza è enorme, e la media si ferma con una lentezza che nessuno sospetta guardando i primi dati.

## Il formalismo {#formalismo}

::: definizione Stima Monte Carlo
Per calcolare $I=E(g(X))$ si estraggono $X_1,\dots,X_n$ indipendenti e si usa $\hat I_n=\tfrac1n\sum_ig(X_i)$. L'errore standard è $\dfrac{s}{\sqrt n}$, dove $s$ è la deviazione dei valori $g(X_i)$.
:::

Un integrale è un valore atteso: $\int_0^1g(x)\,dx=E(g(U))$ con $U$ uniforme. Una probabilità è il valore atteso di un'indicatrice. Il metodo fornisce insieme la stima e il suo errore, cosa rara fra i metodi di calcolo.

::: lettura Quattro volte la quota nel quarto di cerchio
{"w":420,"h":232,"items":[{"t":"rect","vuoto":true,"p":[34,24,190,190],"c":"muted","r":1},{"t":"poly","pts":[[224.0,214.0],[223.4,199.1],[221.7,184.3],[218.8,169.6],[214.7,155.3],[209.5,141.3],[203.3,127.7],[196.0,114.7],[187.7,102.3],[178.5,90.6],[168.4,79.6],[157.4,69.5],[145.7,60.3],[133.3,52.0],[120.3,44.7],[106.7,38.5],[92.7,33.3],[78.4,29.2],[63.7,26.3],[48.9,24.6],[34.0,24.0]],"c":"ax","w":2.4},{"t":"circle","p":[77.1,31.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[58.0,80.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[50.2,167.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[223.8,174.2,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[156.0,126.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[120.1,120.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[70.5,56.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[51.0,169.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[37.8,163.3,3.2],"c":"force","parte":"d"},{"t":"circle","p":[111.5,42.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[106.0,192.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[83.1,25.6,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[46.0,96.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[105.7,88.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[98.3,82.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[128.5,90.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[205.3,103.5,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[61.0,201.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[213.7,121.2,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[70.8,34.3,3.2],"c":"force","parte":"d"},{"t":"circle","p":[144.0,75.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[201.4,159.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[101.8,47.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[59.6,68.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[52.5,82.9,3.2],"c":"force","parte":"d"},{"t":"circle","p":[167.4,33.5,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[194.3,118.3,3.2],"c":"force","parte":"d"},{"t":"circle","p":[71.6,185.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[134.5,117.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[47.6,42.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[130.4,80.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[75.8,167.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[36.3,148.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[84.7,133.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[105.6,55.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[203.4,180.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[109.3,182.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[160.0,28.8,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[72.3,68.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[91.0,211.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[179.2,149.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[66.3,131.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[78.0,136.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[118.8,134.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[145.8,159.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[52.1,197.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[54.2,115.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[102.4,60.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[129.9,79.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[220.2,202.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[37.2,187.3,3.2],"c":"force","parte":"d"},{"t":"circle","p":[107.4,105.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[175.3,147.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[217.3,213.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[192.8,174.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[200.3,207.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[217.4,69.7,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[222.2,103.8,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[67.8,29.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[117.9,198.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[149.0,119.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[123.9,184.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[57.2,103.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[120.0,190.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[117.5,76.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[169.9,124.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[108.8,145.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[76.8,176.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[118.8,193.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[171.8,79.4,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[150.2,209.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[103.2,131.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[51.7,30.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[177.6,118.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[168.0,175.9,3.2],"c":"force","parte":"d"},{"t":"circle","p":[77.6,114.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[175.4,91.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[35.3,97.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[206.7,72.8,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[210.2,27.5,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[76.5,157.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[138.0,28.4,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[104.2,35.1,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[195.6,115.9,3.2],"c":"force","parte":"d"},{"t":"circle","p":[152.8,32.2,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[182.8,157.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[194.7,176.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[104.3,31.9,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[194.9,154.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[89.2,97.5,3.2],"c":"force","parte":"d"},{"t":"text","p":[250,84],"s":"75 dentro","size":16,"c":"force","a":"start","parte":"d"},{"t":"text","p":[250,110],"s":"90 in tutto","size":16,"c":"force2","a":"start","parte":"n"},{"t":"text","p":[250,142],"s":"4 · 75 / 90 ≈ 3,33","size":16,"c":"accent","a":"start","parte":"q"}]}
---
$$\hat\pi=\parte{q}{4}\cdot\frac{\parte{d}{\text{dentro}}}{\parte{n}{n}}$$

[d] $\text{dentro}$ : i punti con $x^2+y^2\le 1$
[n] $n$ : tutti i punti lanciati nel quadrato
[q] $4$ : il quarto di cerchio ha area $\tfrac\pi4$
:::

::: legge Riduzione della varianza
Se due variabili hanno lo stesso valore atteso $I$, conviene quella di varianza minore: per lo stesso errore il numero di estrazioni è proporzionale alla varianza.
:::

Per un sondaggio i punti sono le persone, e la difficoltà sta nell'estrarle davvero a caso. L'errore totale ha due parti, quella casuale, che diminuisce con $n$, e la distorsione, che resta: $E\big((\hat I-I)^2\big)=\tfrac{\sigma^2}n+b^2$.

| Coda di $P(X>x)$ | Media | Varianza | Esempi |
|---|---|---|---|
| come $e^{-x}$ o più rapida | finita | finita | attese, errori di misura |
| come $x^{-\alpha}$, $\alpha>2$ | finita | finita | alcune perdite assicurative |
| come $x^{-\alpha}$, $1<\alpha\le 2$ | finita | infinita | dimensioni di file, città |
| come $x^{-\alpha}$, $\alpha\le 1$ | infinita | infinita | energia di alcuni terremoti |

::: approfondimento Sondaggio del Literary Digest
Nel 1936 la rivista americana *Literary Digest* spedì dieci milioni di schede e ne ricevette indietro più di due milioni. Previde che Roosevelt avrebbe perso le elezioni con il $43\%$ dei voti. Ne prese il $61\%$. George Gallup, con un campione di circa cinquantamila persone, aveva previsto la vittoria. Gli indirizzi della rivista venivano da elenchi telefonici e registri di automobilisti, cioè dalle famiglie più agiate, e a rispondere erano stati i più scontenti. L'errore casuale, con due milioni di risposte, era di tre centesimi di punto; la distorsione, di diciotto punti. La rivista chiuse poco dopo. La domanda «quanti sono?» viene sempre dopo la domanda «come sono arrivati fin qui?».
:::

## Le dimostrazioni {#dimostrazione}

**L'errore di $\hat\pi$.** Ogni punto vale $4$ con probabilità $p=\tfrac\pi4\approx 0{,}785$ e $0$ altrimenti. Media $\pi$, varianza $16\,p(1-p)\approx 2{,}70$, deviazione $1{,}64$. Con $n=10\,000$ l'errore standard è $0{,}016$. $\square$

**La dimensione è assente.** La varianza di $\hat I_n$ è $\tfrac{\operatorname{Var}(g(X))}n$, qualunque sia il numero di componenti di $X$. Una griglia con dieci valori per variabile richiede invece $10^d$ punti in dimensione $d$: con venti variabili, $10^{20}$. $\square$

**L'errore totale.** Sia $m=E(\hat I)$ e $b=m-I$. Allora $E((\hat I-I)^2)=E((\hat I-m)^2)+2b\,E(\hat I-m)+b^2$, e il termine centrale è zero. $\square$

## Esempi svolti {#esempi}

::: esempio Confronto fra stime Monte Carlo
$\pi$ si può scrivere anche come $\int_0^1 4\sqrt{1-x^2}\,dx$. Confrontare la stima per media di $4\sqrt{1-U^2}$ con il conteggio dei punti.

**La varianza della media.** $E(16(1-U^2))-\pi^2=16\cdot\tfrac23-\pi^2\approx 0{,}797$.

**Il rapporto.** $\tfrac{2{,}70}{0{,}797}\approx 3{,}4$: per lo stesso errore bastano meno di un terzo delle estrazioni.

**La ragione.** Il secondo metodo usa l'altezza esatta della curva invece di estrarla a caso: ogni parte che si sa calcolare va tolta al caso.
:::

::: esempio Riserva di una compagnia assicurativa
Una compagnia ha $10\,000$ polizze indipendenti; ciascuna, con probabilità $0{,}01$, costa $10\,000$ euro. Quanto capitale copre le perdite nel $99\%$ degli anni? E una compagnia con $100$ polizze?

**La grande.** Sinistri: media $100$, deviazione $\sqrt{99}\approx 9{,}95$. Al $99\%$: $100+2{,}33\cdot 9{,}95\approx 123$, cioè $1{,}23$ milioni, $123$ euro per polizza.

**La piccola.** Media un sinistro. Con Poisson di media $1$, $P(X\le 4)\approx 0{,}996$: servono quattro sinistri coperti, $400$ euro per polizza.

**La lettura.** Il rischio condiviso fra molti costa quasi quanto la perdita media. L'ipotesi delicata è l'indipendenza: un'alluvione colpisce mille case insieme.
:::

::: esempio Concentrazione in una legge di potenza
Le dimensioni dei file di un server hanno $P(X>x)=x^{-1{,}2}$ per $x\ge 1$, in megabyte. Quanto pesa in media un file? Quale parte dello spazio occupano i file oltre i cento megabyte?

**La media.** La densità è $1{,}2\,x^{-2{,}2}$, e $\int_1^\infty 1{,}2\,x^{-1{,}2}dx=\tfrac{1{,}2}{0{,}2}=6$ megabyte.

**I grandi.** Sono $100^{-1{,}2}\approx 0{,}4\%$ dei file, e occupano $100^{-0{,}2}\approx 40\%$ dello spazio.

**La conseguenza.** Un campione di duecento file ne contiene in media meno di uno, e quasi sempre sottostima lo spazio totale.
:::

Il programma confronta i due modi di stimare $\pi$, ciascuno con il proprio errore standard.

```python Due stime di pi greco
import random
from math import pi, sqrt

def stima(f, n):
    v = [f() for _ in range(n)]
    m = sum(v) / n
    s = sqrt(sum((x - m) ** 2 for x in v) / n)
    return m, s / sqrt(n)

conta = lambda: 4.0 * (random.random() ** 2 + random.random() ** 2 <= 1)
altezza = lambda: 4 * sqrt(1 - random.random() ** 2)

random.seed(1)
for n in (100, 10_000, 1_000_000):
    for nome, f in (("punti  ", conta), ("altezze", altezza)):
        m, e = stima(f, n)
        print(f"{n:8} {nome:7} errore previsto {e:.4f}   entro 3: {abs(m - pi) < 3 * e}")
>>> uscita
     100 punti   errore previsto 0.1600   entro 3: True
     100 altezze errore previsto 0.1032   entro 3: True
   10000 punti   errore previsto 0.0164   entro 3: True
   10000 altezze errore previsto 0.0090   entro 3: True
 1000000 punti   errore previsto 0.0016   entro 3: True
 1000000 altezze errore previsto 0.0009   entro 3: True
```

A ogni passo i punti si moltiplicano per cento e l'errore si divide per dieci, in entrambi i metodi. Il secondo parte in vantaggio e lo conserva.

## Gli errori tipici {#errori}

::: errore Stima priva di incertezza
$\hat\pi=3{,}16$ da solo è inutilizzabile. $3{,}16\pm 0{,}02$ dice che il valore vero sta ragionevolmente vicino. L'errore standard costa una riga di programma.
:::

::: errore Distorsione e numerosità
Dieci volte più risposte dallo stesso elenco sbagliato stringono la rete attorno al numero sbagliato.
:::

::: errore Evento raro mai osservato
Per una probabilità di un milionesimo, un milione di simulazioni ne produce in media una. Per un errore del $10\%$ ne servono cento milioni, oppure un metodo che forzi l'evento e corregga i pesi.
:::

## Esercizi {#esercizi}

::: esercizio Numero di punti per stimare $\pi$ [base]
Con il metodo dei punti, quanti ne servono perché due errori standard valgano $0{,}001$?
>>> soluzione
**La condizione.** $\tfrac{2\cdot 1{,}64}{\sqrt n}=0{,}001$, $\sqrt n=3280$.
---
**Il numero.** Circa $1{,}1\cdot 10^7$.
:::

::: esercizio Area di un lago [base]
Il campo misura $4$ km²; su $400$ sassi $130$ finiscono in acqua. Stima l'area del lago e il suo errore standard.
>>> soluzione
**La stima.** $\hat p=0{,}325$; area $1{,}30$ km².
---
**L'errore.** $4\sqrt{\tfrac{0{,}325\cdot 0{,}675}{400}}\approx 0{,}094$ km².
:::

::: esercizio Compromesso fra distorsione e varianza [medio]
Un metodo A ha distorsione $0{,}03$ e deviazione per osservazione $0{,}5$; un metodo B è senza distorsione, con deviazione $1$. Con $n=100$ quale ha l'errore quadratico medio minore? E con $n=2500$?
>>> soluzione
**Con cento.** A: $0{,}0025+0{,}0009=0{,}0034$. B: $0{,}01$. Conviene A.
---
**Con duemilacinquecento.** A: $0{,}0001+0{,}0009=0{,}001$. B: $0{,}0004$. Conviene B.
---
**La lettura.** Una piccola distorsione può valere la pena con pochi dati, e domina quando i dati sono molti.
:::

::: esercizio Momenti di una legge di potenza [medio]
$P(X>x)=x^{-\alpha}$ per $x\ge 1$. Per quali $\alpha$ esiste la media, e quanto vale? Per quali esiste la varianza? Calcola la media per $\alpha=1{,}5$ e $\alpha=3$.
>>> soluzione
**La media.** $\int_1^\infty\alpha x^{-\alpha}dx=\tfrac{\alpha}{\alpha-1}$ se $\alpha>1$: $3$ e $1{,}5$.
---
**La varianza.** $E(X^2)=\int_1^\infty\alpha x^{1-\alpha}dx$ è finita se $\alpha>2$.
---
**La lettura.** Con $\alpha=1{,}5$ la media esiste e i campioni la raggiungono lentissimamente.
:::

::: esercizio Campionamento per importanza [avanzato]
Si vuole stimare $p=P(X>10)$ per $X$ esponenziale di media $1$, cioè $e^{-10}\approx 4{,}5\cdot 10^{-5}$. Invece di estrarre $X$, si estrae $Y$ esponenziale di media $10$ e si fa la media di $w(Y)=\dfrac{e^{-Y}}{\frac1{10}e^{-Y/10}}$ quando $Y>10$, zero altrimenti. Perché il valore atteso è $p$? Quante estrazioni utili si hanno su mille?
>>> soluzione
**Il valore atteso.** $\int_{10}^\infty w(y)\,\tfrac1{10}e^{-y/10}dy=\int_{10}^\infty e^{-y}dy=p$: il peso corregge la densità sbagliata.
---
**Le estrazioni utili.** $P(Y>10)=e^{-1}\approx 0{,}37$: circa $370$ su mille, contro $0{,}045$ con il metodo diretto.
---
**L'errore.** $E(w^2)=\int_{10}^\infty 10\,e^{-2y+y/10}dy=\tfrac{10}{1{,}9}e^{-19}\approx 2{,}9\cdot 10^{-8}$. Con mille estrazioni l'errore standard è circa $5{,}2\cdot 10^{-6}$, circa un nono del valore cercato.
---
**Il nome.** È il campionamento per importanza. Con il metodo diretto servirebbero circa $1{,}7$ milioni di estrazioni per la stessa precisione.
:::

## Hai capito? {#domande}

::: domanda Monte Carlo in dimensione elevata
Perché in venti dimensioni il metodo Monte Carlo batte una griglia regolare?
( ) Il suo errore diminuisce più in fretta con $n$. | Va sempre come $\tfrac1{\sqrt n}$, che in una dimensione è lento.
(x) Il suo errore ignora la dimensione, mentre i punti di una griglia crescono come $10^{20}$. | La varianza dipende da $g$, senza riguardo al numero di variabili.
( ) È sempre esatto. | Dà una stima con un errore casuale.
:::

::: domanda Campione volontario numeroso
Un sito raccoglie tre milioni di risposte volontarie. Il risultato è affidabile?
( ) Sì: con tre milioni l'errore è minuscolo. | È minuscolo l'errore casuale; la distorsione resta intera.
( ) Sì, se il sito è serio. | La serietà del sito lascia intatta la selezione di chi risponde.
(x) Descrive chi visita il sito e sceglie di rispondere. | Per il paese intero serve un campione estratto a caso.
:::

::: domanda Media instabile e code pesanti
Dopo mille osservazioni la media delle perdite è stabile; la millesima e una la raddoppia. Che cosa suggerisce?
(x) Una coda pesante: la media è dominata da pochi casi enormi. | La singola osservazione vale quanto le altre mille insieme.
( ) Un errore di trascrizione, da eliminare. | Va controllato, e in questi fenomeni valori così sono attesi.
( ) Niente: la prossima compenserà. | Le osservazioni future ignorano quelle passate.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un calcolo scritto come valore atteso si stima con una media, e la media porta con sé il suo errore.
- L'errore va come $\tfrac{\sigma}{\sqrt n}$ in ogni dimensione: conviene ridurre $\sigma$.
- La distorsione ignora il numero dei dati.
- Con code pesanti la media può essere lentissima, o priva di un limite.
:::

**Prima di questa lezione**: [Numerosità del campione](unit:teoremi-limite-3); [Trasformazione e generazione di variabili](unit:variabili-continue-3).

**Dopo questa lezione**: [Sorpresa ed entropia](unit:entropia-e-informazione-1).

**Per approfondire**: A. B. Owen, *Monte Carlo Theory, Methods and Examples*, i primi due capitoli; D. Freedman, R. Pisani e R. Purves, *Statistica*, il capitolo sui sondaggi.
