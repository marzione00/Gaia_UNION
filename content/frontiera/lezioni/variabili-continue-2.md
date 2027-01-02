---
unit: variabili-continue-2
titolo: Legge esponenziale e legge normale
sottotitolo: Perché due curve, una per le attese e una per le somme, compaiono ovunque
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Durata residua di due lampadine
Una lampadina nuova dura in media mille ore. Una identica è già accesa da mille ore e funziona ancora. Quale delle due durerà più a lungo? E se al posto delle lampadine ci fossero due automobili?
:::

La risposta dipende da come gli oggetti si guastano. Un'automobile si consuma, e dopo dieci anni è più vicina alla fine. Un componente che si rompe soltanto per una sovratensione improvvisa ignora la propria età. Le due situazioni hanno distribuzioni diverse, e imparare a distinguerle evita errori costosi. Questa lezione presenta le due leggi continue più usate: quella delle attese senza memoria e quella degli errori che si sommano.

## L'idea in parole {#idea}

::: idea Due forme, due storie
L'**esponenziale** racconta un'attesa in cui ogni istante offre la stessa piccola possibilità: parte alta e scende sempre, perché per arrivare lontano bisogna aver evitato tutte le occasioni precedenti. La **normale** racconta una somma di tanti piccoli contributi indipendenti: i valori vicini alla media si raggiungono in moltissimi modi, quelli lontani in pochi, e ne esce una campana.
:::

Pensiamo a chi pesca e a chi tira con l'arco. L'attesa del pesce ricomincia uguale a ogni minuto. La freccia riceve mille spinte minuscole, dal vento, dalla mano, dal legno, e si pianta quasi sempre vicino al punto mirato.

L'analogia ha due limiti.

- Il pescatore esperto impara, e un lago si svuota. L'esponenziale vale finché la possibilità per minuto resta la stessa.
- Se una sola spinta domina le altre, per esempio una raffica, la campana sparisce. La normale richiede molti contributi, nessuno dei quali decisivo.

## L'esperimento guidato {#esperimento}

::: previsione Sopravvivenza oltre la durata media
Per una lampadina con durata esponenziale di media mille ore, quanto è probabile che una accesa da mille ore ne duri altre mille?
( ) Quasi zero: ha già raggiunto la media.
( ) Metà della probabilità di una nuova.
(x) La stessa di una nuova, circa $37\%$.
( ) $50\%$.
>>> esito
$P(T>1000)=e^{-1}\approx 0{,}368$, e l'esponenziale è priva di memoria: $P(T>2000\mid T>1000)=\tfrac{e^{-2}}{e^{-1}}=e^{-1}$. Per un'automobile, che invecchia, questa legge sarebbe sbagliata.
:::

::: laboratorio leggi
{"legge":"esponenziale","m":10,"intervallo":[0,10],"scelte":["esponenziale","normale"]}
---
La media è $10$. Leggi la probabilità di stare sotto la media: è metà? Passa poi alla normale di media $0$ e deviazione $1$, e misura le aree fra $-1$ e $1$, fra $-2$ e $2$, fra $-3$ e $3$.
:::

Sotto la media cade il $63{,}2\%$ delle attese esponenziali: molte attese brevi e poche lunghissime. La metà si raggiunge a $6{,}93$, cioè alla media moltiplicata per $\ln 2$. Per la normale le tre aree sono $68{,}3\%$, $95{,}4\%$ e $99{,}7\%$, e restano le stesse per qualunque media e qualunque deviazione, purché si conti in deviazioni standard. Questi tre numeri si usano a mente in tutte le scienze.

## Il formalismo {#formalismo}

::: definizione Legge esponenziale
$T$ è esponenziale di tasso $\lambda>0$ se $f(t)=\lambda e^{-\lambda t}$ per $t\ge 0$. Allora $P(T>t)=e^{-\lambda t}$, $E(T)=\tfrac1\lambda$ e $\operatorname{Var}(T)=\tfrac1{\lambda^2}$.
:::

Il tasso è il numero medio di eventi per unità di tempo. Se gli arrivi in un'ora seguono una legge di Poisson di media $\lambda$, il tempo fra un arrivo e il successivo è esponenziale con lo stesso $\lambda$: sono due modi di guardare lo stesso fenomeno.

::: definizione Legge normale
$X$ è normale di media $\mu$ e deviazione standard $\sigma$ se $f(x)=\dfrac1{\sigma\sqrt{2\pi}}\,e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}$. Con $\mu=0$ e $\sigma=1$ si dice **standard**, e la sua ripartizione si indica con $\Phi$.
:::

::: lettura Contare in deviazioni standard
{"w":430,"h":256,"items":[{"t":"poly","pts":[[28.4,196],[28.4,195.1],[34.2,194.7],[40.0,194.3],[45.8,193.7],[51.6,192.9],[57.4,191.9],[63.2,190.7],[69.0,189.2],[74.8,187.3],[80.6,185.0],[86.4,182.2],[92.2,178.8],[98.0,174.9],[103.8,170.4],[109.6,165.2],[115.4,159.3],[121.2,152.7],[127.0,145.5],[132.8,137.6],[138.6,129.2],[144.4,120.3],[150.2,111.0],[156.0,101.6],[161.8,92.2],[167.6,83.0],[173.4,74.2],[179.2,66.0],[185.0,58.7],[190.8,52.4],[196.6,47.3],[202.4,43.5],[208.2,41.2],[214.0,40.4],[219.8,41.2],[225.6,43.5],[231.4,47.3],[237.2,52.4],[243.0,58.7],[248.8,66.0],[254.6,74.2],[260.4,83.0],[266.2,92.2],[272.0,101.6],[277.8,111.0],[283.6,120.3],[289.4,129.2],[295.2,137.6],[301.0,145.5],[306.8,152.7],[306.8,152.7],[306.8,196]],"close":true,"fill":true,"c":"body"},{"t":"poly","pts":[[28.4,195.1],[34.2,194.7],[40.0,194.3],[45.8,193.7],[51.6,192.9],[57.4,191.9],[63.2,190.7],[69.0,189.2],[74.8,187.3],[80.6,185.0],[86.4,182.2],[92.2,178.8],[98.0,174.9],[103.8,170.4],[109.6,165.2],[115.4,159.3],[121.2,152.7],[127.0,145.5],[132.8,137.6],[138.6,129.2],[144.4,120.3],[150.2,111.0],[156.0,101.6],[161.8,92.2],[167.6,83.0],[173.4,74.2],[179.2,66.0],[185.0,58.7],[190.8,52.4],[196.6,47.3],[202.4,43.5],[208.2,41.2],[214.0,40.4],[219.8,41.2],[225.6,43.5],[231.4,47.3],[237.2,52.4],[243.0,58.7],[248.8,66.0],[254.6,74.2],[260.4,83.0],[266.2,92.2],[272.0,101.6],[277.8,111.0],[283.6,120.3],[289.4,129.2],[295.2,137.6],[301.0,145.5],[306.8,152.7],[312.6,159.3],[318.4,165.2],[324.2,170.4],[330.0,174.9],[335.8,178.8],[341.6,182.2],[347.4,185.0],[353.2,187.3],[359.0,189.2],[364.8,190.7],[370.6,191.9],[376.4,192.9],[382.2,193.7],[388.0,194.3],[393.8,194.7],[399.6,195.1]],"c":"ax","w":2.6},{"t":"line","p":[22,196,408,196],"c":"muted","w":1.6},{"t":"line","p":[214,196,214,40.4],"c":"force","w":2.4,"dash":true,"parte":"m"},{"t":"text","p":[214,216],"s":"μ","size":18,"i":true,"c":"force","parte":"m"},{"t":"arrow","p":[214,101.6,272,101.6],"c":"force2","w":3,"parte":"s"},{"t":"text","p":[243.0,92.6],"s":"σ","size":18,"i":true,"c":"force2","parte":"s"},{"t":"line","p":[306.8,196,306.8,152.7],"c":"force3","w":2.6,"parte":"z"},{"t":"text","p":[306.8,216],"s":"x","size":18,"i":true,"c":"force3","parte":"z"},{"t":"arrow","p":[214,232,306.8,232],"c":"force3","w":3,"parte":"z"},{"t":"text","p":[260.4,250],"s":"z · σ","size":16,"i":true,"c":"force3","parte":"z"}]}
---
$$P(X\le x)=\Phi(z),\qquad \parte{z}{z}=\frac{x-\parte{m}{\mu}}{\parte{s}{\sigma}}$$

[m] $\mu$ : la media, dove la campana è più alta
[s] $\sigma$ : la deviazione standard, distanza fra la media e il punto in cui la curva cambia piega
[z] $z$ : quante deviazioni standard separano $x$ dalla media
:::

L'integrale di $e^{-x^2/2}$ è privo di una formula con le funzioni elementari. Per questo si standardizza e si legge $\Phi$ in una tabella o con un programma.

| $z$ | $0$ | $1$ | $1{,}28$ | $1{,}645$ | $1{,}96$ | $2{,}33$ | $3$ |
|---|---|---|---|---|---|---|---|
| $\Phi(z)$ | $0{,}5$ | $0{,}841$ | $0{,}900$ | $0{,}950$ | $0{,}975$ | $0{,}990$ | $0{,}9987$ |

I valori di $\Phi$ per $z$ negativi si ricavano dalla simmetria: $\Phi(-z)=1-\Phi(z)$. Con questa tabella si risponde a quasi tutte le domande pratiche, leggendola nei due versi: da un valore alla sua probabilità, e da una probabilità al valore che la separa.

::: legge Somme di normali
Se $X$ e $Y$ sono normali e indipendenti, $X+Y$ è normale, con media $\mu_X+\mu_Y$ e varianza $\sigma_X^2+\sigma_Y^2$. Anche $aX+b$ è normale, con media $a\mu_X+b$ e deviazione $|a|\sigma_X$.
:::

::: approfondimento Storia della legge normale
La campana comparve nel 1733 in un opuscolo di Abraham de Moivre, che approssimava le probabilità di molti lanci di moneta. Gauss la ritrovò nel 1809 cercando la legge degli errori per la quale la media aritmetica è la stima migliore, e se ne servì per seguire l'asteroide Cerere. Il $\pi$ nella costante sorprende, perché manca qualsiasi cerchio. Il cerchio appare considerando due errori indipendenti insieme: la densità di una coppia $(x,y)$ dipende soltanto da $x^2+y^2$, quindi dalla distanza dal centro, e le curve di livello sono circonferenze. Il conto della costante si fa proprio così, passando alle coordinate polari.
:::

## Le dimostrazioni {#dimostrazione}

**L'esponenziale è priva di memoria.** $P(T>s+t\mid T>s)=\dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(T>t)$. $\square$

**La sua media.** Per parti, $\int_0^\infty t\,\lambda e^{-\lambda t}dt=\left[-t\,e^{-\lambda t}\right]_0^\infty+\int_0^\infty e^{-\lambda t}dt=0+\tfrac1\lambda$. $\square$

**Poisson ed esponenziale.** Il primo arrivo avviene dopo $t$ quando in un tempo $t$ gli arrivi sono zero. Il loro numero è di Poisson con media $\lambda t$, quindi $P(T>t)=e^{-\lambda t}$. $\square$

**La costante della normale.** Sia $I=\int_{-\infty}^\infty e^{-x^2/2}dx$. Allora $I^2=\iint e^{-(x^2+y^2)/2}dx\,dy=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}\,r\,dr\,d\theta=2\pi\left[-e^{-r^2/2}\right]_0^\infty=2\pi$, e $I=\sqrt{2\pi}$. $\square$

## Esempi svolti {#esempi}

::: esempio Intervallo fra due richieste
A un server arrivano in media trenta richieste al minuto. Quanto è probabile che passino più di cinque secondi senza richieste?

**Il tasso.** $\lambda=0{,}5$ al secondo, attesa media due secondi.

**La probabilità.** $e^{-0{,}5\cdot 5}=e^{-2{,}5}\approx 0{,}082$.

**La lettura.** Un silenzio di cinque secondi capita una volta su dodici attese. Uno di trenta secondi avrebbe probabilità $e^{-15}\approx 3\cdot 10^{-7}$, e segnala un guasto.
:::

::: esempio Frazione di pezzi in tolleranza
Il diametro di un perno è normale con media $10$ mm e deviazione $0{,}02$ mm. Va bene fra $9{,}95$ e $10{,}05$. Quanti si scartano?

**In deviazioni.** $z=\tfrac{0{,}05}{0{,}02}=2{,}5$ dalle due parti.

**L'area.** $\Phi(2{,}5)\approx 0{,}9938$: fuori restano $2\cdot 0{,}0062=0{,}0124$.

**Se la macchina si sposta.** Con media $10{,}02$ i due limiti stanno a $1{,}5$ e a $3{,}5$ deviazioni, e gli scarti salgono a circa $6{,}7\%$: spostarsi di una deviazione li moltiplica per cinque.
:::

::: esempio Differenza di due variabili normali
Il peso di una scatola piena è normale con media $500$ g e deviazione $6$; quello della scatola vuota è normale con media $50$ g e deviazione $2{,}5$, indipendente dal contenuto. Il peso $S$ del solo contenuto, sapendo che pieno uguale vuoto più contenuto, quanto vale?

**La media.** $500-50=450$ g.

**La varianza.** Dalla somma: $36=6{,}25+\sigma_S^2$, quindi $\sigma_S=\sqrt{29{,}75}\approx 5{,}5$ g.

**L'attenzione.** Il peso pieno e quello vuoto sono dipendenti, e sommare $36$ e $6{,}25$ sarebbe sbagliato. L'indipendenza sta fra scatola vuota e contenuto.
:::

::: esempio Orario di partenza per un rischio assegnato
Il tragitto fino alla stazione dura in media $35$ minuti con deviazione standard $5$, e i ritardi nascono da molti semafori e incroci: la normale è ragionevole. Il treno parte alle nove. A che ora conviene uscire per perderlo al massimo una volta su cento?

**La soglia.** $\Phi(2{,}33)\approx 0{,}990$: servono $35+2{,}33\cdot 5\approx 46{,}7$ minuti.

**L'orario.** Alle $8{:}13$. Uscendo alle $8{:}25$, con il tempo medio esatto, si perderebbe il treno una volta su due.

**Il limite del modello.** La campana ignora l'incidente che blocca la strada per un'ora. Per le rare catastrofi serve una seconda ipotesi, con la sua probabilità, da sommare alla prima con la regola della probabilità totale.
:::

## Gli errori tipici {#errori}

::: errore Tasso confuso con media
Un tasso di $0{,}5$ al secondo corrisponde a un'attesa media di $2$ secondi. Molti programmi chiedono l'uno, altri l'altra: conviene controllare con una probabilità facile.
:::

::: errore Legge normale applicata a dati asimmetrici
Redditi, durate, dimensioni dei file hanno code lunghe da una parte sola. Una campana adattata a quei dati assegna probabilità a redditi negativi e giudica impossibili valori che si vedono ogni giorno.
:::

::: errore Standardizzazione con la varianza
$z=\tfrac{x-\mu}{\sigma}$ usa la deviazione standard. Se il problema dà la varianza $25$, si divide per $5$.
:::

## Esercizi {#esercizi}

::: esercizio Tempo di servizio esponenziale [base]
Il tempo di servizio a una cassa è esponenziale di media $4$ minuti. Quanto è probabile che superi gli $8$ minuti? E che stia sotto un minuto?
>>> soluzione
**Oltre otto.** $e^{-8/4}=e^{-2}\approx 0{,}135$.
---
**Sotto uno.** $1-e^{-1/4}\approx 0{,}221$.
:::

::: esercizio Percentuali di una legge normale [base]
Le altezze in un gruppo sono normali con media $175$ cm e deviazione $7$ cm. Quante persone superano $189$ cm? Quante stanno fra $168$ e $182$?
>>> soluzione
**Oltre 189.** $z=2$: metà di ciò che sta fuori da due deviazioni, $\tfrac{1-0{,}954}{2}\approx 2{,}3\%$.
---
**Fra 168 e 182.** Una deviazione dalle due parti: $68{,}3\%$.
:::

::: esercizio Mediana e tempo di dimezzamento [medio]
Trova la mediana di un'esponenziale di tasso $\lambda$. Un isotopo ha tempo di dimezzamento di $5730$ anni: qual è la vita media di un suo atomo?
>>> soluzione
**La mediana.** $e^{-\lambda t}=\tfrac12$ dà $t=\tfrac{\ln 2}{\lambda}$.
---
**La vita media.** $\tfrac1\lambda=\tfrac{5730}{0{,}693}\approx 8270$ anni.
---
**La lettura.** È il carbonio $14$. La media supera la mediana perché alcuni atomi durano moltissimo.
:::

::: esercizio Punteggio corrispondente a un percentile [medio]
Un esame ha punteggi normali con media $60$ e deviazione $12$. Si vuole premiare il $10\%$ migliore. Da quale punteggio?
>>> soluzione
**Dalla tabella.** $\Phi(1{,}28)\approx 0{,}900$.
---
**Il punteggio.** $60+1{,}28\cdot 12\approx 75{,}4$.
:::

::: esercizio Flessi della densità normale [avanzato]
Dimostra che la densità normale standard ha punti di flesso in $z=\pm 1$, e che per $z>0$ la coda soddisfa $1-\Phi(z)<\tfrac1z\,\varphi(z)$, dove $\varphi$ è la densità. Confronta con il valore vero per $z=3$.
>>> soluzione
**I flessi.** $\varphi'(z)=-z\varphi(z)$ e $\varphi''(z)=(z^2-1)\varphi(z)$, che cambia segno in $z=\pm1$.
---
**La coda.** Per $t>z$ vale $1<\tfrac tz$, quindi $\int_z^\infty\varphi(t)dt<\tfrac1z\int_z^\infty t\varphi(t)dt=\tfrac1z\varphi(z)$.
---
**Il confronto.** $\varphi(3)\approx 0{,}00443$ e il limite è $0{,}00148$; il valore vero è $0{,}00135$.
---
**La lettura.** La coda si spegne più in fretta di qualunque esponenziale. A sei deviazioni resta un miliardesimo.
:::

## Hai capito? {#domande}

::: domanda Scelta fra legge esponenziale e normale
Quale fra queste grandezze è descritta meglio da un'esponenziale?
( ) L'età a cui si guasta un'automobile. | L'usura rende il guasto più probabile con l'età, e la memoria conta.
(x) Il tempo fra due decadimenti radioattivi. | Gli atomi ignorano quanto tempo è passato.
( ) La somma degli errori di cento misure. | Una somma di molti contributi porta alla normale.
:::

::: domanda Confronto di punteggi standardizzati
In un esame con media $24$ e deviazione $2$ hai preso $27$; in uno con media $20$ e deviazione $4$ hai preso $25$. Dove sei andato meglio rispetto agli altri?
(x) Nel primo: $z=1{,}5$ contro $1{,}25$. | Conta la distanza dalla media in deviazioni standard.
( ) Nel secondo, perché sei cinque punti sopra la media. | Cinque punti sono molti dove i voti sono raccolti, meno dove sono sparsi.
( ) È uguale: entrambi sono sopra la media. | Le distanze in deviazioni standard sono diverse.
:::

::: domanda Frazione inferiore alla media
Quale parte delle attese esponenziali è più breve della media?
( ) Metà. | Vale per le leggi simmetriche, come la normale.
( ) Dipende dalla media. | Il rapporto con la media è lo stesso per ogni tasso.
(x) Circa il $63\%$. | $1-e^{-1}\approx 0{,}632$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Esponenziale: attese senza memoria, con $P(T>t)=e^{-\lambda t}$ e media $\tfrac1\lambda$.
- Normale: somma di molti piccoli contributi, determinata da media e deviazione standard.
- $68\%$, $95\%$, $99{,}7\%$ entro una, due, tre deviazioni.
- Si standardizza: $z=\tfrac{x-\mu}\sigma$ rende confrontabili grandezze diverse.
:::

**Prima di questa lezione**: [Densità di probabilità](unit:variabili-continue-1).

**Dopo questa lezione**: [Trasformazione e generazione di variabili](unit:variabili-continue-3).

**Per approfondire**: J. K. Blitzstein e J. Hwang, *Introduction to Probability*, il capitolo 5; S. M. Stigler, *The History of Statistics*, sulla nascita della curva normale.
