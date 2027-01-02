---
unit: intervalli-di-confidenza-1
titolo: Significato di un intervallo di confidenza
sottotitolo: Che cosa promette davvero il 95%
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stima per intervallo di una durata media
Per otto mattine misuri il tempo del tuo tragitto: $31,28,34,30,27,33,29,36$ minuti. La media è $31$. Un'altra settimana darebbe una media un po' diversa. Vuoi scrivere un tratto, da un minimo a un massimo, che contenga la durata media vera, e vuoi poter dire quanto spesso un tratto costruito così ci riesce.
:::

Una stima da sola, $31$, è quasi certamente sbagliata di poco. Un tratto troppo largo, da $0$ a $1000$, è sempre giusto e del tutto inutile. L'**intervallo di confidenza** fissa in anticipo quante volte su cento il metodo deve riuscire, e poi sceglie il tratto più corto che mantiene la promessa.

## L'idea in parole {#idea}

::: idea Il palo sta fermo, la rete vola
Il valore vero è un palo piantato nel terreno: sta sempre nello stesso posto e tu hai gli occhi bendati. Ogni campione lancia una rete. Alcune reti cadono sul palo, altre a fianco. «Confidenza del $95\%$» è una proprietà del lancio: su cento reti lanciate così, circa novantacinque prendono il palo.
:::

Quando hai i dati, la rete è già caduta. Ha preso il palo oppure l'ha mancato, e la benda resta. Ti fidi della tua rete perché conosci il braccio che l'ha lanciata.

L'analogia ha due limiti.

- Le reti vere hanno tutte la stessa larghezza. Un intervallo calcola dai dati anche la propria larghezza, e quindi alcune sono larghe e altre strette.
- Dopo un lancio vero ci si toglie la benda e si guarda. Il valore vero di solito resta sconosciuto per sempre.

## L'esperimento guidato {#esperimento}

::: previsione Copertura di cento intervalli
Si lanciano cento reti al $95\%$, ognuna con un campione nuovo. Che cosa ti aspetti di vedere?
( ) Esattamente cinque mancano il bersaglio.
( ) Tutte lo prendono: il $95\%$ riguarda quanto ci arrivano vicino.
(x) Ne mancano circa cinque, a volte due, a volte nove.
( ) Mancano quelle con il campione sbagliato, e si riconoscono guardando i dati.
>>> esito
Il numero di reti che mancano il palo è a sua volta casuale: segue una legge binomiale con media $5$ e scarto tipico poco più di $2$. E nulla, nei dati di una rete, rivela se è fra quelle sfortunate: il campione che inganna ha un aspetto del tutto normale.
:::

::: laboratorio intervalli
{"vista":"reti","n":8,"livello":0.95,"moltiplicatore":"student","forma":"campana"}
---
Lancia più volte cento reti e conta quelle che mancano la linea. Poi passa al livello $80\%$ e al $99\%$: che cosa si compra con una confidenza più alta, e a quale prezzo? Infine quadruplica i dati e guarda la larghezza.
:::

La confidenza si paga in larghezza. Passare dal $95\%$ al $99\%$ allarga la rete di un terzo o più; per stringerla senza rinunciare alla confidenza servono dati, e per dimezzarla ne servono quattro volte tanti.

## Il formalismo {#formalismo}

::: definizione Intervallo di confidenza
Un intervallo $[A,B]$, con $A$ e $B$ calcolati dai dati, ha **livello di confidenza** $1-\alpha$ se $P(A\le\theta\le B)=1-\alpha$ qualunque sia $\theta$. La probabilità riguarda $A$ e $B$, che cambiano da un campione all'altro; $\theta$ è fisso. La quota di campioni per cui l'intervallo contiene $\theta$ si chiama **copertura**.
:::

Per costruirlo serve una quantità che contenga il parametro e abbia una legge nota, uguale per ogni valore del parametro: si chiama **pivot**. Per la media di dati a campana con deviazione $\sigma$ nota è $Z=\tfrac{\bar X-\mu}{\sigma/\sqrt n}$. Da $P(-1{,}96\le Z\le 1{,}96)=0{,}95$ si isola $\mu$:

$$\bar X-1{,}96\,\frac\sigma{\sqrt n}\ \le\ \mu\ \le\ \bar X+1{,}96\,\frac\sigma{\sqrt n}.$$

::: lettura Dodici reti, un palo
{"w":430,"h":214,"items":[{"t":"line","p":[202,26,202,206],"c":"force3","w":2.4,"dash":true,"parte":"v"},{"t":"text","p":[202,17],"s":"valore vero","size":15,"c":"force3","parte":"v"},{"t":"line","p":[126.4,38,310.0,38],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[218.2,38,4],"c":"force","parte":"r"},{"t":"line","p":[88.6,52,239.8,52],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[164.2,52,4],"c":"force","parte":"r"},{"t":"line","p":[104.8,66,310.0,66],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[207.4,66,4],"c":"force","parte":"r"},{"t":"line","p":[175.0,80,347.8,80],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[261.4,80,4],"c":"force","parte":"r"},{"t":"line","p":[121.0,94,261.4,94],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[191.2,94,4],"c":"force","parte":"r"},{"t":"line","p":[153.4,108,347.8,108],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[250.6,108,4],"c":"force","parte":"r"},{"t":"line","p":[56.2,122,218.2,122],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[137.2,122,4],"c":"force","parte":"r"},{"t":"line","p":[164.2,136,293.8,136],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[229.0,136,4],"c":"force","parte":"r"},{"t":"line","p":[245.2,150,412.6,150],"c":"force2","w":3,"parte":"x"},{"t":"circle","p":[328.9,150,4],"c":"force2","parte":"x"},{"t":"line","p":[77.8,164,283.0,164],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[180.4,164,4],"c":"force","parte":"r"},{"t":"line","p":[137.2,178,288.4,178],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[212.8,178,4],"c":"force","parte":"r"},{"t":"line","p":[61.6,192,245.2,192],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[153.4,192,4],"c":"force","parte":"r"},{"t":"text","p":[376,172],"s":"manca","size":15,"c":"force2","parte":"x"}]}
---
$$P\Big(\parte{r}{\bar X-1{,}96\tfrac\sigma{\sqrt n}}\le\parte{v}{\mu}\le\parte{r}{\bar X+1{,}96\tfrac\sigma{\sqrt n}}\Big)=1-\parte{x}{0{,}05}$$

[v] $\mu$ : il valore vero, lo stesso per tutte le righe
[r] $[A,B]$ : l'intervallo di un campione; il punto è la sua media
[x] $\alpha=0{,}05$ : la quota di campioni il cui intervallo manca il valore vero
:::

| Livello | Moltiplicatore | Larghezza, con quella del $95\%$ uguale a $1$ |
|---|---|---|
| $80\%$ | $1{,}28$ | $0{,}65$ |
| $90\%$ | $1{,}645$ | $0{,}84$ |
| $95\%$ | $1{,}96$ | $1$ |
| $99\%$ | $2{,}576$ | $1{,}31$ |
| $99{,}9\%$ | $3{,}29$ | $1{,}68$ |

Il $95\%$ è una consuetudine. Un livello più alto conviene quando mancare il valore vero costa caro, uno più basso quando serve soltanto un'idea.

::: approfondimento Jerzy Neyman e la confidenza
Nel $1934$ il matematico polacco Jerzy Neyman presentò a Londra un nuovo modo di costruire intervalli e li chiamò «di confidenza». Alla fine della riunione l'economista Arthur Bowley, che doveva ringraziarlo, si chiese ad alta voce se quella «confidence» fosse un «confidence trick», in inglese una truffa. Il dubbio era serio: la frase «il parametro sta qui con probabilità $95\%$» era proprio ciò che tutti avrebbero voluto dire, e la costruzione di Neyman parlava d'altro, cioè di quanto spesso funziona il metodo. Novant'anni dopo l'equivoco è ancora il più comune della statistica.
:::

## Le dimostrazioni {#dimostrazione}

**Dal pivot all'intervallo.** L'evento $-z\le\tfrac{\bar X-\mu}{\sigma/\sqrt n}\le z$ equivale, moltiplicando per $\tfrac\sigma{\sqrt n}$ e cambiando segno, a $\bar X-z\tfrac\sigma{\sqrt n}\le\mu\le\bar X+z\tfrac\sigma{\sqrt n}$. Sono lo stesso insieme di campioni, quindi hanno la stessa probabilità. $\square$

**Perché simmetrico.** Si potrebbero scegliere due limiti $-z_1$ e $z_2$ diversi, con la stessa area fra loro. L'intervallo è lungo $(z_1+z_2)\tfrac\sigma{\sqrt n}$. A parità di area $\Phi(z_2)-\Phi(-z_1)$, spostare un poco il tratto conviene finché la densità ai due estremi è diversa: si guadagna area dove è più alta. Il più corto ha $\varphi(z_1)=\varphi(z_2)$, cioè $z_1=z_2$. $\square$

**Trasportare un intervallo.** Se $g$ è crescente, $A\le\theta\le B$ equivale a $g(A)\le g(\theta)\le g(B)$: l'intervallo per $g(\theta)$ è $[g(A),g(B)]$ con lo stesso livello. $\square$

## Esempi svolti {#esempi}

::: esempio Intervallo con varianza nota
Una bilancia ha errori a campana con deviazione $\sigma=2$ grammi, misurata in anni di uso. Quattro pesate di un pacco danno in media $503$ grammi. Trovare l'intervallo al $95\%$. Quante pesate servono per una rete larga in tutto $2$ grammi?

**L'intervallo.** L'errore standard è $\tfrac2{\sqrt4}=1$: $503\pm 1{,}96$, da $501{,}04$ a $504{,}96$.

**Le pesate.** Serve $1{,}96\cdot\tfrac2{\sqrt n}\le 1$, cioè $n\ge 15{,}4$: sedici pesate.
:::

::: esempio Errori attesi in venti intervalli
Un rapporto contiene venti intervalli al $95\%$, calcolati su dati indipendenti. Con quale probabilità contengono tutti il loro valore vero?

**Il conto.** $0{,}95^{20}\approx 0{,}36$.

**La lettura.** È più probabile che almeno uno sia sbagliato. Volendo il $95\%$ per tutti insieme ne basterebbero venti al $99{,}75\%$: per la disuguaglianza dell'unione, la probabilità di almeno un errore è al massimo $20\cdot 0{,}0025=0{,}05$.
:::

Il programma lancia ventimila reti da sedici dati e conta quante prendono il valore vero, per quattro livelli.

```python Quante reti prendono il palo
import random
from math import sqrt
from statistics import NormalDist

random.seed(4)
mu, sigma, n, lanci = 50, 8, 16, 20000
medie = [random.gauss(mu, sigma / sqrt(n)) for _ in range(lanci)]
for livello in (0.80, 0.90, 0.95, 0.99):
    z = NormalDist().inv_cdf((1 + livello) / 2)
    e = z * sigma / sqrt(n)
    prese = sum(m - e <= mu <= m + e for m in medie)
    print(livello, f"{2 * e:.2f}", f"{prese / lanci:.3f}")
>>> uscita
0.8 5.13 0.801
0.9 6.58 0.901
0.95 7.84 0.950
0.99 10.30 0.990
```

La seconda colonna è la larghezza della rete, la terza la frequenza dei successi. Il programma estrae direttamente la media, che per dati a campana ha legge normale con deviazione $\tfrac\sigma{\sqrt n}$.

## Gli errori tipici {#errori}

::: errore Confidenza letta come probabilità del parametro
Dopo aver visto i dati, l'intervallo contiene il valore vero oppure lo manca. Il $95\%$ è la frequenza con cui il metodo riesce. Per una probabilità sul parametro serve un'opinione di partenza, come nell'aggiornamento della [lezione sulle stime](unit:stima-4).
:::

::: errore Intervallo riferito ai singoli dati
L'intervallo per la media si stringe quanto si vuole aumentando $n$. I dati restano sparsi come prima. Con mille mattine la media è nota entro pochi secondi, e il tragitto di domani è incerto quanto oggi.
:::

::: errore Intervallo riferito a una replica
La media di una replica cade nel vecchio intervallo al $95\%$ circa $83$ volte su $100$: sia la prima sia la seconda media oscillano, e la loro distanza ha un errore più grande di $\sqrt2$ volte.
:::

## Esercizi {#esercizi}

::: esercizio Intervallo e numerosità per una media [base]
Una macchina riempie bottiglie con deviazione nota $\sigma=6$ millilitri. In $36$ bottiglie la media è $498$. Scrivi gli intervalli al $90\%$ e al $99\%$. Il valore $500$ è dentro?
>>> soluzione
**L'errore standard.** $\tfrac6{\sqrt{36}}=1$.
---
**Gli intervalli.** Al $90\%$: da $496{,}36$ a $499{,}65$, e $500$ è fuori. Al $99\%$: da $495{,}42$ a $500{,}58$, e $500$ è dentro.
:::

::: esercizio Affermazioni corrette su un intervallo [base]
Un intervallo al $95\%$ per l'altezza media degli iscritti a un corso è $[168,172]$. Quali frasi sono corrette? (a) Il $95\%$ degli iscritti è alto fra $168$ e $172$. (b) Un metodo che riesce $95$ volte su $100$ ha prodotto questo tratto. (c) Raddoppiando gli iscritti misurati la larghezza si dimezza.
>>> soluzione
**La prima.** Falsa: riguarda la media, e le singole altezze sono molto più sparse.
---
**La seconda.** Vera: è la definizione.
---
**La terza.** Falsa: la larghezza si divide per $\sqrt2\approx 1{,}41$.
:::

::: esercizio Limite di confidenza unilaterale [medio]
Di un cavo interessa soltanto che sia abbastanza resistente. Con $\sigma=4$, $n=16$ e media $52$ costruisci un limite inferiore: un numero $A$ con $P(A\le\mu)=0{,}95$. Perché è più alto dell'estremo sinistro dell'intervallo a due lati?
>>> soluzione
**Il pivot.** $P(Z\le 1{,}645)=0{,}95$ equivale a $P\big(\mu\ge\bar X-1{,}645\tfrac\sigma{\sqrt n}\big)=0{,}95$.
---
**Il valore.** $52-1{,}645\approx 50{,}36$.
---
**Il confronto.** A due lati l'estremo è $50{,}04$. Rinunciando a dire qualcosa sul massimo, tutto il $5\%$ di errore si spende da una parte sola.
:::

::: esercizio Probabilità di cattura di una replica [medio]
Verifica il numero $83\%$ degli errori comuni. Due medie indipendenti hanno lo stesso errore standard $s$ noto. Con quale probabilità la seconda cade in $\bar X_1\pm 1{,}96\,s$?
>>> soluzione
**La distanza.** $\bar X_2-\bar X_1$ ha media zero e deviazione $s\sqrt2$.
---
**La probabilità.** $P\big(|Z|\le\tfrac{1{,}96}{\sqrt2}\big)=P(|Z|\le 1{,}386)\approx 0{,}834$.
:::

::: esercizio Intervallo per il massimo di una legge uniforme [avanzato]
$X_1,\dots,X_n$ sono uniformi fra $0$ e $\theta$ e $M$ è il più grande. Mostra che $\tfrac M\theta$ è un pivot e costruisci un intervallo al $95\%$ per $\theta$ che parta da $M$. Applicalo a $n=4$, $M=60$.
>>> soluzione
**La legge.** $P\big(\tfrac M\theta\le u\big)=u^n$ per $0\le u\le 1$: tutti i dati devono stare sotto $u\theta$. Il parametro è sparito, quindi è un pivot.
---
**L'intervallo.** $P\big(\tfrac M\theta\ge 0{,}05^{1/n}\big)=0{,}95$, cioè $M\le\theta\le\dfrac M{0{,}05^{1/n}}$.
---
**I numeri.** $0{,}05^{1/4}\approx 0{,}473$: da $60$ a circa $127$. Per i taxi della stazione precedente quattro numeri lasciano ancora molta incertezza.
:::

## Hai capito? {#domande}

::: domanda Oggetto della confidenza
Nella frase «confidenza del $95\%$», a che cosa si riferisce il $95\%$?
(x) Alla quota di campioni per cui il metodo produce un intervallo che contiene il valore vero. | È la frequenza con cui il lancio riesce.
( ) Alla quota di dati dentro l'intervallo. | Con molti dati l'intervallo ne contiene pochissimi.
( ) Alla probabilità che $\mu$ si trovi in questo intervallo già calcolato. | $\mu$ è fisso e l'intervallo ormai anche: di casuale resta soltanto il lancio.
:::

::: domanda Ampiezza e affidabilità
Due gruppi pubblicano intervalli al $95\%$ per la stessa quantità, uno largo $2$ e uno largo $10$. Che cosa puoi dire?
(x) Il primo ha usato più dati, oppure dati meno dispersi. | A parità di livello la larghezza dipende da $\tfrac\sigma{\sqrt n}$.
( ) Il più largo è più prudente, quindi più affidabile. | L'affidabilità dichiarata è identica.
( ) Il più stretto è più probabile che contenga il valore vero. | Il livello è uguale: riescono con la stessa frequenza.
:::

::: domanda Confidenza del cento per cento
Perché nessuno usa intervalli per la media al $100\%$?
( ) Perché il calcolo è troppo lungo. | Il risultato è immediato e inutile.
( ) Perché servirebbero infiniti dati. | Anche con moltissimi dati una rete finita fallisce con qualche probabilità, per quanto piccola la si voglia.
(x) Perché andrebbero da meno infinito a più infinito. | La campana ha code senza fine: una rete infallibile copre tutto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il valore vero sta fermo; l'intervallo cambia da un campione all'altro.
- Il livello di confidenza è la frequenza con cui il metodo riesce.
- Si parte da un pivot con legge nota e si isola il parametro.
- Più confidenza allarga; quadruplicare i dati dimezza.
:::

**Prima di questa lezione**: [Stima bayesiana e limite di Cramér e Rao](unit:stima-4); [Numerosità del campione](unit:teoremi-limite-3).

**Dopo questa lezione**: [Distribuzione t di Student](unit:intervalli-di-confidenza-2).

**Per approfondire**: J. Neyman, «On the Two Different Aspects of the Representative Method», *Journal of the Royal Statistical Society*, 1934; L. Wasserman, *All of Statistics*, il capitolo 6.
