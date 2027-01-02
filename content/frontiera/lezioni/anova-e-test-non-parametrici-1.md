---
unit: anova-e-test-non-parametrici-1
titolo: Variabilità fra i gruppi ed entro i gruppi
sottotitolo: Come un confronto fra varianze decide se le medie sono diverse
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Confronto fra tre trattamenti
Trenta piante sono divise a caso in tre gruppi: nessun trattamento, trattamento $1$, trattamento $2$. Alla fine il peso secco medio è $5{,}03$, $4{,}66$ e $5{,}53$ grammi. Le tre medie sono diverse, come sarebbero comunque tre medie di dieci piante qualsiasi. Quanto devono essere diverse per dire che il trattamento conta?
:::

Con due gruppi basta il test di Student. Con tre si potrebbe ripeterlo per ogni coppia, tre volte; con dieci gruppi quarantacinque volte, e i falsi allarmi si accumulerebbero. L'**analisi della varianza** pone una domanda sola: le medie sono sparse più di quanto il caso, da solo, le spargerebbe?

## L'idea in parole {#idea}

::: idea Due modi di misurare lo stesso rumore
Dentro ogni gruppo le piante hanno ricevuto lo stesso trattamento: la loro varietà è rumore puro, e si misura. Anche le medie dei gruppi oscillano per rumore, e si sa di quanto: la varianza di una media di dieci è un decimo di quella di una pianta. Se il trattamento è inutile, la dispersione **fra** le medie, moltiplicata per dieci, dovrebbe dare lo stesso numero trovato **dentro** i gruppi. Se è molto più grande, qualcos'altro separa le medie.
:::

È come ascoltare tre conversazioni in un locale. Quanto vocio c'è a ogni tavolo si misura stando fermi. Se le differenze fra un tavolo e l'altro superano di molto quel vocio, i tavoli parlano davvero di cose diverse.

L'analogia ha due limiti.

- Il vocio può cambiare da un tavolo all'altro. Il metodo suppone che il rumore abbia la stessa varianza in tutti i gruppi.
- Ascoltando si capisce chi dice che cosa. Il confronto complessivo segnala una differenza e tace su quali gruppi la producono.

## L'esperimento guidato {#esperimento}

::: previsione Grandezze che determinano $F$
Sia $F$ il rapporto fra la dispersione fra i gruppi e quella dentro. Nei dati delle piante vale $4{,}8$. Si raddoppiano gli scarti di ogni pianta dalla media del proprio gruppo, lasciando ferme le medie. $F$ diventa
( ) $9{,}7$
( ) $4{,}8$, perché le medie sono le stesse
( ) $2{,}4$
(x) $1{,}2$
>>> esito
Le varianze crescono con il quadrato: il denominatore si moltiplica per quattro e $F$ scende a $1{,}2$. Le stesse tre medie, che prima erano una differenza convincente, diventano rumore ordinario. Una distanza fra medie è grande o piccola soltanto rispetto alla varietà dei singoli.
:::

::: laboratorio varianza
{"vista":"gruppi","gruppi":[[4.17,5.58,5.18,6.11,4.5,4.61,5.17,4.53,5.33,5.14],[4.81,4.17,4.41,3.59,5.87,3.83,6.03,4.89,4.32,4.69],[6.31,5.12,5.54,5.5,5.37,5.29,4.92,6.15,5.8,5.26]],"nomi":["controllo","trattamento 1","trattamento 2"],"fra":1,"dentro":1}
---
Un cursore allontana le medie, l'altro allarga i gruppi. Porta le medie a coincidere e guarda dove va $F$. Poi rimettile a posto e trova di quanto devi allargare i gruppi perché la differenza smetta di essere convincente.
:::

Basta allargare i gruppi del $21\%$ perché $F$ scenda sotto $3{,}35$, la soglia al $5\%$ per questi dati: $\tfrac{4{,}85}{1{,}21^2}\approx 3{,}31$. La conclusione dell'esperimento è quindi meno solida di quanto le tre medie fanno credere, e un secondo raccolto sarebbe il controllo migliore.

## Il formalismo {#formalismo}

Siano $k$ gruppi, con $n_i$ dati nel gruppo $i$ ed $N$ in tutto. Si indicano con $\bar y_i$ la media del gruppo e con $\bar y$ quella di tutti.

::: legge Scomposizione della dispersione
La dispersione totale è la somma di due pezzi:

$$\sum_{i,j}(y_{ij}-\bar y)^2=\sum_in_i(\bar y_i-\bar y)^2+\sum_{i,j}(y_{ij}-\bar y_i)^2.$$
:::

::: lettura Nove dati, due specie di scarti
{"w":430,"h":200,"items":[{"t":"line","p":[24,94.1,406,94.1],"c":"accent","w":2.2,"dash":true,"parte":"g"},{"t":"text","p":[20,86.1],"s":"media di tutti","size":14,"c":"accent","a":"start","parte":"g"},{"t":"line","p":[52,136.0,142,136.0],"c":"force2","w":3.4,"parte":"f"},{"t":"line","p":[68,136.0,68,154],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[68,154,5.5],"c":"force","parte":"d"},{"t":"circle","p":[92,136,5.5],"c":"force","parte":"d"},{"t":"line","p":[116,136.0,116,118],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[116,118,5.5],"c":"force","parte":"d"},{"t":"arrow","p":[134,94.1,134,136.0],"c":"force2","w":2.6,"parte":"f"},{"t":"text","p":[92,188],"s":"A","size":16,"c":"muted"},{"t":"line","p":[176,82.0,266,82.0],"c":"force2","w":3.4,"parte":"f"},{"t":"line","p":[192,82.0,192,100],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[192,100,5.5],"c":"force","parte":"d"},{"t":"circle","p":[216,82,5.5],"c":"force","parte":"d"},{"t":"line","p":[240,82.0,240,64],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[240,64,5.5],"c":"force","parte":"d"},{"t":"arrow","p":[258,94.1,258,82.0],"c":"force2","w":2.6,"parte":"f"},{"t":"text","p":[216,188],"s":"B","size":16,"c":"muted"},{"t":"line","p":[300,64.0,390,64.0],"c":"force2","w":3.4,"parte":"f"},{"t":"line","p":[316,64.0,316,100],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[316,100,5.5],"c":"force","parte":"d"},{"t":"circle","p":[340,64,5.5],"c":"force","parte":"d"},{"t":"line","p":[364,64.0,364,28],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[364,28,5.5],"c":"force","parte":"d"},{"t":"arrow","p":[382,94.1,382,64.0],"c":"force2","w":2.6,"parte":"f"},{"t":"text","p":[340,188],"s":"C","size":16,"c":"muted"}]}
---
$$F=\frac{\parte{f}{\text{fra}}/(k-1)}{\parte{d}{\text{dentro}}/(N-k)}=\frac{\parte{f}{26}/2}{\parte{d}{12}/6}=6{,}5$$

[g] $\bar y=7{,}33$ : la media di tutti i nove dati
[f] $\sum n_i(\bar y_i-\bar y)^2=26$ : le frecce: ogni media contata tre volte, una per dato
[d] $\sum(y_{ij}-\bar y_i)^2=12$ : gli scarti di ogni dato dalla media del proprio gruppo
:::

Ogni somma si divide per i propri gradi di libertà: $k-1$ medie libere una volta fissata quella generale, $N-k$ scarti liberi dentro i gruppi. Se le medie vere sono uguali, numeratore e denominatore stimano entrambi $\sigma^2$ e $F$ sta vicino a $1$. Se sono diverse, il numeratore cresce.

Per le trenta piante: fra i gruppi $3{,}77$ con $2$ gradi, dentro $10{,}49$ con $27$. $F=\tfrac{1{,}883}{0{,}389}\approx 4{,}85$, e con medie uguali un valore così esce $16$ volte su mille.

**Che cosa si suppone.** Dati indipendenti; uguale varianza nei gruppi; scarti a campana, che contano poco se i gruppi sono abbastanza grandi. La prima ipotesi è la più importante, e la garantisce il modo di raccogliere i dati.

::: approfondimento Origine dell'analisi della varianza
Il metodo nacque in campagna. Nel $1919$ la stazione agricola di Rothamsted, vicino a Londra, assunse Ronald Fisher per cavare qualcosa da oltre settant'anni di registri: ogni estate, dal $1843$, si pesava il grano di parcelle concimate in modi diversi. I raccolti variavano per il concime, per la pioggia, per il terreno, per le erbacce, tutto insieme. Fisher capì che la varianza, a differenza della deviazione, si lascia sommare e quindi anche dividere: tanto al concime, tanto alla pioggia, tanto al resto. Poi andò oltre, e si chiese come disporre le parcelle perché la divisione fosse netta. L'arte di progettare gli esperimenti è cominciata lì.
:::

## Le dimostrazioni {#dimostrazione}

**Scomposizione della dispersione.** Si scrive $y_{ij}-\bar y=(y_{ij}-\bar y_i)+(\bar y_i-\bar y)$ e si eleva al quadrato. Sommando su $j$ il doppio prodotto è $2(\bar y_i-\bar y)\sum_j(y_{ij}-\bar y_i)=0$, perché gli scarti di un gruppo dalla propria media hanno somma zero. $\square$

**Che cosa stimano i due pezzi.** Dentro: ogni gruppo dà $(n_i-1)\sigma^2$ in media, in tutto $(N-k)\sigma^2$. Fra: sia $\bar y_i=\mu_i+\bar\varepsilon_i$, con $\operatorname{Var}(\bar\varepsilon_i)=\tfrac{\sigma^2}{n_i}$, e sia $\mu$ la media pesata dei $\mu_i$. Il valore atteso è

$$E\Big(\sum_in_i(\bar y_i-\bar y)^2\Big)=\sum_in_i(\mu_i-\mu)^2+(k-1)\sigma^2.$$

Il secondo termine è $k\sigma^2$, contributo dei $\bar\varepsilon_i$, meno $\sigma^2$, contributo della media generale. Dividendo per $k-1$ si trova $\sigma^2$ più un termine nullo soltanto quando le medie vere coincidono. $\square$

## Esempi svolti {#esempi}

::: esempio Analisi della varianza su nove dati
Tre gruppi: $4,5,6$; $7,8,9$; $7,9,11$. Eseguire l'analisi, sapendo che la soglia al $5\%$ per $2$ e $6$ gradi è $5{,}14$.

**Le medie.** $5$, $8$, $9$; quella di tutti $\tfrac{66}9\approx 7{,}33$.

**Dentro.** $2+2+8=12$, con sei gradi: $2$.

**Fra.** $3\,(5{,}44+0{,}44+2{,}78)=26$, con due gradi: $13$.

**Il rapporto.** $F=6{,}5$, oltre la soglia. I gruppi differiscono, e il test si ferma qui.
:::

::: esempio Equivalenza con il test $t$
Mostrare sui gruppi $4,5,6$ e $7,8,9$ che l'analisi della varianza ripete il test di Student con varianza comune.

**Student.** Varianza comune $1$, errore standard $\sqrt{\tfrac23}\approx 0{,}816$, $t=\tfrac{-3}{0{,}816}\approx -3{,}67$.

**Varianza.** Fra: $3\,(2{,}25+2{,}25)=13{,}5$ con un grado; dentro: $1$. $F=13{,}5$.

**Il legame.** $t^2=13{,}5$: con due gruppi $F=t^2$ e i valori $p$ coincidono.
:::

Il programma calcola $F$ per le piante, poi rimescola i trattamenti ventimila volte e conta quanto spesso il caso fa altrettanto.

```python F e il rimescolamento
import random

dati = [4.17, 5.58, 5.18, 6.11, 4.50, 4.61, 5.17, 4.53, 5.33, 5.14,
        4.81, 4.17, 4.41, 3.59, 5.87, 3.83, 6.03, 4.89, 4.32, 4.69,
        6.31, 5.12, 5.54, 5.50, 5.37, 5.29, 4.92, 6.15, 5.80, 5.26]

def rapporto(v, k=3):
    n = len(v) // k
    gruppi = [v[i * n:(i + 1) * n] for i in range(k)]
    m = sum(v) / len(v)
    medie = [sum(g) / n for g in gruppi]
    fra = n * sum((a - m) ** 2 for a in medie)
    dentro = sum((y - a) ** 2 for g, a in zip(gruppi, medie) for y in g)
    return fra / (k - 1) / (dentro / (len(v) - k))

random.seed(10)
visto = rapporto(dati)
altrettanto = 0
for _ in range(20000):
    random.shuffle(dati)
    altrettanto += rapporto(dati) >= visto
print(f"F = {visto:.2f}  p = {altrettanto / 20000:.3f}")
>>> uscita
F = 4.85  p = 0.015
```

Il rimescolamento usa soltanto il sorteggio delle piante e dà quasi lo stesso $p$ della legge teorica, $0{,}016$.

## Gli errori tipici {#errori}

::: errore Confronto fra varianze presunto dal nome
Il nome inganna. Si usano due stime della varianza per decidere sulle **medie**. Per confrontare la dispersione dei gruppi servono altri test.
:::

::: errore Differenza estesa a tutti i gruppi
Un $F$ grande dice che le medie vere non sono tutte uguali. Può bastare un gruppo fuori posto. Quali siano diversi si cerca dopo, con le dovute correzioni.
:::

::: errore Pseudoreplicazione
Misurando dieci foglie su ognuna di tre piante per trattamento si hanno tre osservazioni, e trenta numeri. Le foglie della stessa pianta si somigliano: usarle come indipendenti gonfia i gradi di libertà e i falsi allarmi.
:::

## Esercizi {#esercizi}

::: esercizio Completamento di una tavola della varianza [base]
Quattro gruppi di cinque dati: dispersione fra i gruppi $60$, totale $140$. Trova i gradi di libertà, i due quadrati medi e $F$. La soglia al $5\%$ è $3{,}24$.
>>> soluzione
**Dentro.** $140-60=80$.
---
**I gradi.** $3$ e $16$.
---
**Il rapporto.** $\tfrac{60}3=20$ e $\tfrac{80}{16}=5$: $F=4$, oltre la soglia.
:::

::: esercizio Previsione qualitativa di $F$ [base]
Senza calcoli completi, di' se $F$ è zero, piccolo o grande: (a) $1,2,3$; $1,2,3$; $1,2,3$. (b) $1,2,3$; $11,12,13$; $21,22,23$. (c) $0,10,20$; $1,11,21$; $2,12,22$.
>>> soluzione
**(a)** Zero: le medie coincidono.
---
**(b)** Enorme: medie distanti dieci, dispersione interna uno. $F=\tfrac{300}1=300$.
---
**(c)** Quasi zero: medie $10,11,12$ e varianza interna $100$. $F=\tfrac3{100}=0{,}03$.
:::

::: esercizio Confronti a coppie e falsi positivi [medio]
Con cinque gruppi quanti confronti a coppie esistono? Se fossero indipendenti e senza differenze vere, con soglia $0{,}05$, quale sarebbe la probabilità di almeno un falso allarme? Perché l'analisi della varianza evita il problema?
>>> soluzione
**I confronti.** $\tfrac{5\cdot4}2=10$.
---
**La probabilità.** $1-0{,}95^{10}\approx 0{,}40$. I confronti condividono i gruppi, e il numero esatto è un po' più basso.
---
**Il motivo.** Fa una domanda sola e spende il $5\%$ una volta sola.
:::

::: esercizio Quota di varianza spiegata [medio]
La quota $\eta^2=\tfrac{\text{fra}}{\text{totale}}$ dice quanta dispersione va attribuita ai gruppi. Calcolala per le piante, con $3{,}77$ e $10{,}49$. Mostra che $F=\tfrac{\eta^2}{1-\eta^2}\cdot\tfrac{N-k}{k-1}$, e di' quanto varrebbe $F$ con la stessa quota e trecento piante.
>>> soluzione
**La quota.** $\tfrac{3{,}77}{14{,}26}\approx 0{,}26$.
---
**La formula.** Fra $=\eta^2T$ e dentro $=(1-\eta^2)T$: dividendo ognuno per i propri gradi, $T$ si semplifica.
---
**Trecento piante.** $0{,}359\cdot\tfrac{297}2\approx 53$. La quota misura l'effetto, $F$ misura quanto è sicuro.
:::

::: esercizio Analisi della varianza come regressione [avanzato]
Scrivi l'analisi con tre gruppi come regressione con due colonne indicatrici. Quali sono i coefficienti e le previsioni? Perché l'$F$ delle due colonne è lo stesso della scomposizione?
>>> soluzione
**Il modello.** $y=b_0+b_1g_1+b_2g_2$, con $g_1$ e $g_2$ uguali a uno nel secondo e nel terzo gruppo.
---
**Le previsioni.** Ogni gruppo ha un valore libero: i minimi quadrati scelgono la sua media. $b_0=\bar y_1$, $b_1=\bar y_2-\bar y_1$, $b_2=\bar y_3-\bar y_1$.
---
**Il rapporto.** La parte spiegata è $\sum(\hat y-\bar y)^2=\sum n_i(\bar y_i-\bar y)^2$, i residui sono gli scarti dentro i gruppi, con $p-1=2$ e $N-3$ gradi. È lo stesso triangolo rettangolo del [modello lineare](unit:regressione-2).
:::

## Hai capito? {#domande}

::: domanda Rapporto $F$ inferiore a uno
Un'analisi dà $F=0{,}4$. Come si legge?
( ) C'è un errore: $F$ è almeno uno. | Vale circa uno in media, e spesso scende sotto.
(x) Le medie sono sparse meno di quanto il rumore farebbe di solito: nessun indizio di differenze. | Con medie uguali capita di frequente.
( ) Le medie sono dimostrate uguali. | Manca la prova: forse l'esperimento è troppo piccolo.
:::

::: domanda Fattore di numerosità nella dispersione fra gruppi
Perché la dispersione fra le medie si moltiplica per il numero di dati del gruppo?
(x) Perché la media di $n$ dati ha varianza $\tfrac{\sigma^2}n$, e così si torna a $\sigma^2$. | Le due stime diventano confrontabili.
( ) Per dare più importanza ai gruppi grandi. | Lo fa, ed è una conseguenza.
( ) Perché la somma va estesa a tutti i dati, per convenzione. | La somma lo mostra; il motivo per cui il rapporto funziona è un altro.
:::

::: domanda Ipotesi critica dell'analisi
Quale violazione rovina di più l'analisi?
(x) Osservazioni ripetute sulla stessa persona trattate come persone diverse. | I dati sono molti meno di quelli contati.
( ) Gruppi con $18$, $20$ e $22$ dati. | La formula ammette gruppi di grandezza diversa.
( ) Scarti un po' asimmetrici, con venti dati per gruppo. | Le medie sono quasi normali lo stesso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La dispersione totale si divide esattamente fra gruppi e dentro i gruppi.
- Se le medie vere sono uguali i due quadrati medi stimano la stessa varianza, e $F$ è vicino a uno.
- Una sola domanda per molti gruppi evita l'accumulo dei falsi allarmi.
- $F$ dice se c'è una differenza; quali gruppi e quanto vanno cercati dopo.
:::

**Prima di questa lezione**: [Diagnostica del modello](unit:regressione-4); [Scelta del test](unit:test-di-ipotesi-3).

**Dopo questa lezione**: [Tavola della varianza e legge F](unit:anova-e-test-non-parametrici-2).

**Per approfondire**: R. A. Fisher, *Statistical Methods for Research Workers*, il capitolo 7; A. J. Dobson e A. G. Barnett, *An Introduction to Generalized Linear Models*, da cui vengono i pesi delle piante.
