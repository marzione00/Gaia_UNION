---
unit: test-di-ipotesi-2
titolo: Errori di prima e di seconda specie
sottotitolo: Falsi allarmi, effetti mancati e quanti dati servono per vedere
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Falsi allarmi e allarmi mancati
Un rilevatore di fumo molto sensibile suona ogni volta che tosti il pane. Uno poco sensibile ti lascia dormire anche quando brucia la cucina. Entrambi sbagliano, in due modi diversi, e abbassare un errore alza l'altro. Come si sceglie il punto in cui farlo scattare?
:::

Un test ha la stessa scelta da fare. La soglia su $p$ controlla i falsi allarmi. Dei fuochi mancati la lezione precedente ha detto poco, e la maggior parte degli esperimenti troppo piccoli nasce da questa dimenticanza.

## L'idea in parole {#idea}

::: idea Due mondi e una riga
Si immaginano due mondi. Nel primo l'effetto manca, nel secondo c'è, di una certa grandezza. In ognuno la statistica del test ha la sua campana. La soglia è una riga verticale che le taglia entrambe: a destra si dichiara l'effetto, a sinistra si tace. L'area del primo mondo a destra della riga sono i **falsi allarmi**; l'area del secondo a sinistra sono gli **effetti mancati**.
:::

Spostare la riga trasforma un errore nell'altro. Per ridurli insieme bisogna separare le due campane, e questo lo fanno soltanto più dati, misure più precise o un effetto più grande.

Con un telescopio accade lo stesso: per vedere una stella debole serve un'apertura maggiore. Alzare il contrasto dell'immagine fa comparire anche stelle che non ci sono.

L'analogia ha due limiti.

- L'astronomo può tornare a guardare lo stesso punto. Un esperimento concluso senza risultato spesso resta l'ultimo.
- La luminosità minima di un telescopio è scritta nel manuale. Quella di un esperimento va calcolata prima, da chi lo progetta.

## L'esperimento guidato {#esperimento}

::: previsione Potenza di un esperimento tipico
Venti osservazioni, soglia $0{,}05$, e un effetto vero di mezza deviazione standard, che chiunque noterebbe. Quante volte su cento il test se ne accorge?
( ) $95$
( ) $80$
(x) Circa $60$.
( ) $5$
>>> esito
Circa $61$. Il numero $95$ riguarda l'altro mondo, quello senza effetto. Con venti osservazioni e un effetto di $0{,}2$ deviazioni la frequenza scende a $15$ su cento: l'esperimento fallisce quasi sempre, anche se l'effetto esiste.
:::

::: laboratorio verifica
{"vista":"potenza","effetto":0.5,"n":20,"alfa":0.05,"code":2,"massimo":200}
---
Sposta la soglia dei falsi allarmi ammessi e guarda le due aree colorate. Poi lasciala a $5\%$ e aumenta le osservazioni finché l'effetto si vede $80$ volte su $100$. Ripeti con un effetto di $0{,}2$: quante ne servono?
:::

Per vedere $80$ volte su $100$ un effetto di $0{,}5$ deviazioni servono $32$ osservazioni; per uno di $0{,}2$ ne servono $197$. Un effetto due volte e mezzo più piccolo costa sei volte tanto.

## Il formalismo {#formalismo}

| | $H_0$ vera | $H_0$ falsa |
|---|---|---|
| **Si dichiara l'effetto** | falso allarme, $\alpha$ | scoperta, $1-\beta$ |
| **Si tace** | silenzio giusto, $1-\alpha$ | effetto mancato, $\beta$ |

::: definizione Livello e potenza
Il **livello** $\alpha$ è la probabilità di dichiarare un effetto che manca, l'errore di **prima specie**. $\beta$ è la probabilità di tacere quando l'effetto c'è, l'errore di **seconda specie**. La **potenza** $1-\beta$ è la probabilità di accorgersi di un effetto di una data grandezza.
:::

L'effetto si misura in deviazioni standard: $\delta=\tfrac{\mu-\mu_0}\sigma$. Con $n$ osservazioni la statistica $z=\tfrac{\bar x-\mu_0}{\sigma/\sqrt n}$ è una campana centrata in $0$ nel primo mondo e in $\delta\sqrt n$ nel secondo.

::: lettura Una riga, due aree
{"w":430,"h":208,"items":[{"t":"line","p":[16,172,414,172],"c":"muted","w":1.6},{"t":"poly","pts":[[85.6,172],[85.6,171.6],[88.4,171.5],[91.2,171.4],[94.0,171.2],[96.9,171.1],[99.7,170.9],[102.5,170.6],[105.3,170.3],[108.1,170.0],[110.9,169.6],[113.8,169.1],[116.6,168.5],[119.4,167.9],[122.2,167.1],[125.0,166.3],[127.8,165.3],[130.7,164.2],[133.5,162.9],[136.3,161.5],[139.1,159.9],[141.9,158.1],[144.7,156.1],[147.6,153.9],[150.4,151.5],[153.2,148.8],[156.0,145.9],[158.8,142.8],[161.6,139.5],[164.4,135.9],[167.3,132.0],[170.1,128.0],[172.9,123.7],[175.7,119.2],[178.5,114.6],[181.3,109.8],[184.2,104.8],[187.0,99.8],[189.8,94.7],[192.6,89.6],[195.4,84.5],[198.2,79.5],[198.2,172]],"close":true,"fill":true,"c":"accent","parte":"m"},{"t":"poly","pts":[[198.2,172],[198.2,152.7],[200.0,154.2],[201.8,155.6],[203.7,157.0],[205.5,158.2],[207.3,159.4],[209.1,160.4],[210.9,161.5],[212.7,162.4],[214.5,163.3],[216.3,164.1],[218.1,164.8],[219.9,165.5],[221.7,166.1],[223.5,166.7],[225.3,167.2],[227.1,167.7],[228.9,168.1],[230.7,168.5],[232.5,168.9],[234.3,169.2],[236.1,169.5],[237.9,169.8],[239.7,170.1],[241.5,170.3],[243.3,170.5],[245.1,170.6],[246.9,170.8],[248.8,170.9],[250.6,171.1],[252.4,171.2],[254.2,171.3],[256.0,171.4],[257.8,171.5],[259.6,171.5],[261.4,171.6],[263.2,171.6],[265.0,171.7],[266.8,171.7],[268.6,171.8],[270.4,171.8],[270.4,172]],"close":true,"fill":true,"c":"force2","parte":"a"},{"t":"poly","pts":[[15.2,160.3],[19.7,157.4],[24.3,153.9],[28.8,149.9],[33.4,145.3],[37.9,140.1],[42.5,134.2],[47.0,127.7],[51.6,120.7],[56.1,113.2],[60.7,105.3],[65.2,97.2],[69.8,89.0],[74.3,80.8],[78.9,72.9],[83.4,65.4],[87.9,58.6],[92.5,52.7],[97.0,47.7],[101.6,44.0],[106.1,41.5],[110.7,40.4],[115.2,40.7],[119.8,42.4],[124.3,45.4],[128.9,49.7],[133.4,55.1],[138.0,61.4],[142.5,68.5],[147.1,76.1],[151.6,84.2],[156.1,92.4],[160.7,100.6],[165.2,108.7],[169.8,116.4],[174.3,123.7],[178.9,130.5],[183.4,136.7],[188.0,142.3],[192.5,147.3],[197.1,151.7],[201.6,155.5],[206.2,158.7],[210.7,161.4],[215.3,163.6],[219.8,165.5],[224.3,166.9],[228.9,168.1],[233.4,169.1],[238.0,169.8],[242.5,170.4],[247.1,170.8],[251.6,171.1],[256.2,171.4],[260.7,171.6],[265.3,171.7],[269.8,171.8],[274.4,171.9],[278.9,171.9],[283.5,171.9],[288.0,172.0]],"c":"force","w":2.8,"parte":"z"},{"t":"poly","pts":[[76.8,171.8],[82.2,171.7],[87.7,171.5],[93.1,171.3],[98.5,170.9],[103.9,170.5],[109.4,169.8],[114.8,168.9],[120.2,167.7],[125.6,166.1],[131.1,164.0],[136.5,161.4],[141.9,158.1],[147.3,154.1],[152.8,149.2],[158.2,143.5],[163.6,136.9],[169.1,129.5],[174.5,121.2],[179.9,112.2],[185.3,102.7],[190.8,92.9],[196.2,83.1],[201.6,73.6],[207.0,64.7],[212.5,56.8],[217.9,50.1],[223.3,45.1],[228.7,41.8],[234.2,40.4],[239.6,41.0],[245.0,43.6],[250.5,48.0],[255.9,54.1],[261.3,61.6],[266.7,70.2],[272.2,79.5],[277.6,89.2],[283.0,99.1],[288.4,108.7],[293.9,117.9],[299.3,126.4],[304.7,134.2],[310.1,141.1],[315.6,147.2],[321.0,152.3],[326.4,156.7],[331.9,160.2],[337.3,163.1],[342.7,165.3],[348.1,167.1],[353.6,168.5],[359.0,169.5],[364.4,170.2],[369.8,170.8],[375.3,171.2],[380.7,171.4],[386.1,171.6],[391.5,171.8],[397.0,171.8],[402.4,171.9]],"c":"force3","w":2.8,"parte":"u"},{"t":"line","p":[198.2,30,198.2,180],"c":"text","w":2,"dash":true,"parte":"s"},{"t":"text","p":[198.2,20],"s":"1,96","size":15,"c":"text","parte":"s"},{"t":"text","p":[112,30],"s":"senza effetto","size":15,"c":"force","parte":"z"},{"t":"text","p":[257.2,30],"s":"con effetto","size":15,"c":"force3","a":"start","parte":"u"},{"t":"text","p":[160.4,196],"s":"β","size":17,"c":"accent","parte":"m"},{"t":"text","p":[218.5,196],"s":"α/2","size":16,"c":"force2","a":"start","parte":"a"}]}
---
$$1-\parte{m}{\beta}\approx P\big(\parte{u}{Z+\delta\sqrt n}>\parte{s}{z_{\alpha/2}}\big)=\Phi\big(\parte{u}{\delta\sqrt n}-\parte{s}{z_{\alpha/2}}\big)$$

[z] $Z$ : la statistica nel mondo senza effetto
[u] $Z+\delta\sqrt n$ : nel mondo con l'effetto la campana si sposta
[s] $z_{\alpha/2}=1{,}96$ : la soglia del test a due versi al $5\%$
[a] $\tfrac\alpha2$ : i falsi allarmi dal lato destro
[m] $\beta$ : gli effetti mancati
:::

Per avere potenza $1-\beta$ la seconda campana deve stare $z_{\alpha/2}+z_\beta$ unità a destra della prima, quindi

$$n=\left(\frac{z_{\alpha/2}+z_\beta}\delta\right)^2.$$

Con $\alpha=0{,}05$ e potenza $0{,}8$ il numeratore vale $1{,}96+0{,}84=2{,}80$, e $n\approx\tfrac{7{,}85}{\delta^2}$. Confrontando due gruppi, ognuno deve avere $\tfrac{15{,}7}{\delta^2}$ osservazioni, perché anche il secondo ha il suo errore.

| Effetto $\delta$ | Una media, potenza $80\%$ | Due gruppi, in ognuno |
|---|---|---|
| $0{,}2$ | $197$ | $393$ |
| $0{,}5$ | $32$ | $63$ |
| $0{,}8$ | $13$ | $25$ |

Quale soglia scegliere dipende da quanto costano i due errori. Un esame che precede un'operazione rischiosa vuole pochi falsi allarmi. Un primo controllo seguito da esami più precisi può permettersene molti, purché manchi pochi malati.

::: approfondimento Studi con potenza insufficiente
Nel $2013$ un gruppo guidato da Katherine Button e Marcus Munafò esaminò decine di raccolte di studi di neuroscienze e ne calcolò la potenza. Il valore mediano era circa $21\%$: per effetti di quella grandezza, uno studio tipico li avrebbe visti una volta su cinque. Le conseguenze sono due. La prima è lo spreco. La seconda è più sottile: se un effetto piccolo diventa significativo soltanto quando il caso lo gonfia, gli effetti pubblicati sono sistematicamente troppo grandi, e chi prova a ritrovarli resta deluso. Il programma di questa lezione mostra di quanto.
:::

## Le dimostrazioni {#dimostrazione}

**Il numero di osservazioni.** Trascurando la coda sinistra, minuscola quando $\delta>0$, la potenza è $\Phi(\delta\sqrt n-z_{\alpha/2})$. Uguagliandola a $1-\beta=\Phi(z_\beta)$ si ha $\delta\sqrt n=z_{\alpha/2}+z_\beta$. $\square$

**Il test migliore (Neyman e Pearson, 1933).** Due mondi precisi, con densità $f_0$ e $f_1$. Fra tutti i test di livello $\alpha$ il più potente dichiara l'effetto nella regione $R$ dove $\tfrac{f_1(x)}{f_0(x)}>c$, con $c$ scelto perché $\int_Rf_0=\alpha$. Sia $S$ la regione di un altro test con $\int_Sf_0\le\alpha$. Togliendo la parte comune, su $R\setminus S$ vale $f_1>cf_0$ e su $S\setminus R$ vale $f_1\le cf_0$:

$$\int_Rf_1-\int_Sf_1=\int_{R\setminus S}f_1-\int_{S\setminus R}f_1$$

$$\ge c\left(\int_{R\setminus S}f_0-\int_{S\setminus R}f_0\right)=c\left(\alpha-\int_Sf_0\right)\ge 0.\qquad\square$$

È la verosimiglianza, ancora: si riempie la zona dei falsi allarmi permessi con i dati che più favoriscono il secondo mondo. Per due campane di uguale larghezza il rapporto cresce con $x$, e la regione migliore è tutto ciò che sta a destra di una riga.

## Esempi svolti {#esempi}

::: esempio Numerosità per una potenza assegnata
Una dieta interessa se fa perdere almeno $2$ chili in media. Le variazioni di peso hanno deviazione $5$ chili. Quante persone per gruppo servono per accorgersene $80$ volte su $100$? E $90$?

**L'effetto.** $\delta=\tfrac25=0{,}4$.

**All'$80\%$.** $\tfrac{15{,}7}{0{,}16}\approx 98{,}1$: $99$ per gruppo.

**Al $90\%$.** Il numeratore diventa $2\,(1{,}96+1{,}28)^2\approx 21{,}0$: $132$ per gruppo.

**La lettura.** Chi parte con venti volontari sa già che, molto probabilmente, tornerà a mani vuote.
:::

::: esempio Soglia ottimale con costi diversi
Una fabbrica prova ogni lotto. Fermare un lotto buono costa $100$ euro, spedirne uno difettoso $2000$. Un lotto su dieci è difettoso. Con la soglia A: $\alpha=5\%$ e potenza $60\%$. Con la soglia B: $\alpha=20\%$ e potenza $90\%$. Quale costa meno?

**Soglia A.** $0{,}9\cdot 0{,}05\cdot 100+0{,}1\cdot 0{,}40\cdot 2000=4{,}5+80=84{,}5$ euro per lotto.

**Soglia B.** $0{,}9\cdot 0{,}20\cdot 100+0{,}1\cdot 0{,}10\cdot 2000=18+20=38$ euro.

**La lettura.** Il $5\%$ è un'abitudine. Quando mancare un difetto costa venti volte un falso allarme, conviene suonare spesso.
:::

Il programma ripete ventimila volte lo stesso esperimento, con un effetto vero di $0{,}2$, e guarda soltanto i risultati significativi: quelli che verrebbero pubblicati.

```python La maledizione del vincitore
import random
from math import sqrt

random.seed(3)
vero, prove = 0.2, 20000
for n in (20, 50, 197, 500):
    stime = [random.gauss(vero, 1 / sqrt(n)) for _ in range(prove)]
    pubblicate = [e for e in stime if abs(e) * sqrt(n) > 1.96]
    potenza = len(pubblicate) / prove
    media = sum(abs(e) for e in pubblicate) / len(pubblicate)
    segno = sum(e < 0 for e in pubblicate) / len(pubblicate)
    print(f"{n:4} {potenza:.2f} {media:.2f} {segno:.3f}")
>>> uscita
  20 0.15 0.55 0.016
  50 0.29 0.37 0.002
 197 0.80 0.23 0.000
 500 0.99 0.20 0.000
```

Le colonne sono le osservazioni, la potenza, la grandezza media degli effetti pubblicati e la quota di quelli con il segno sbagliato. Con venti osservazioni gli effetti significativi sono in media quasi tre volte quello vero, e qualcuno ha perfino il segno opposto.

## Gli errori tipici {#errori}

::: errore Mancato rifiuto letto come assenza di effetto
«Il test non è significativo, quindi l'effetto manca.» Con potenza $20\%$ il silenzio era il risultato più probabile in ogni caso. Prima di concludere si guarda che cosa l'esperimento era in grado di vedere.
:::

::: errore Potenza calcolata con l'effetto osservato
Fatto dopo, il calcolo ripete ciò che $p$ dice già: un risultato al limite della soglia ha sempre potenza «osservata» circa $50\%$. La potenza si calcola prima, con il più piccolo effetto che avrebbe interesse.
:::

::: errore Valore $p$ confuso con grandezza dell'effetto
Con un milione di osservazioni un effetto di $0{,}01$ deviazioni ha $z=10$. È certo, e può essere del tutto trascurabile.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento dei due tipi di errore [base]
Per ognuno dei casi di' quale specie di errore è: (a) un filtro sposta nella posta indesiderata il messaggio di un amico; (b) un controllo lascia passare un ordigno; (c) una giuria condanna un innocente, se l'ipotesi nulla è l'innocenza.
>>> soluzione
**Il filtro.** L'ipotesi nulla è «messaggio normale»: falso allarme, prima specie.
---
**Il controllo.** Effetto mancato, seconda specie.
---
**La giuria.** Prima specie. «Oltre ogni ragionevole dubbio» è un $\alpha$ molto piccolo, pagato con più colpevoli assolti.
:::

::: esercizio Potenza e dimezzamento dell'effetto [base]
Un esperimento con $50$ osservazioni ha potenza $80\%$ per un certo effetto. Quante osservazioni servono, con la stessa soglia e la stessa potenza, per un effetto grande la metà? E grande un terzo?
>>> soluzione
**La regola.** $n$ è proporzionale a $\tfrac1{\delta^2}$.
---
**I numeri.** Metà effetto: $200$. Un terzo: $450$.
:::

::: esercizio Calcolo della potenza di un test [medio]
Una macchina deve riempire $500$ grammi, con $\sigma=5$. Con $25$ confezioni e soglia $5\%$ a due versi, quanto è probabile accorgersi che la media è scesa a $497$?
>>> soluzione
**L'effetto.** $\delta=\tfrac35=0{,}6$, spostamento $0{,}6\cdot 5=3$.
---
**La potenza.** $\Phi(3-1{,}96)=\Phi(1{,}04)\approx 0{,}85$.
:::

::: esercizio Vantaggio di un test unilaterale [medio]
Un test a un verso al $5\%$ usa la soglia $1{,}645$. Quante osservazioni in meno richiede, a parità di potenza $80\%$? Quando è lecito?
>>> soluzione
**Il rapporto.** $\left(\tfrac{1{,}645+0{,}842}{1{,}960+0{,}842}\right)^2=\left(\tfrac{2{,}487}{2{,}802}\right)^2\approx 0{,}79$: il $21\%$ in meno.
---
**La liceità.** Quando un effetto nel verso opposto porterebbe alla stessa azione di nessun effetto, e lo si dichiara prima. Per un farmaco è raro: un peggioramento è una notizia.
:::

::: esercizio Lemma di Neyman-Pearson [avanzato]
Un conteggio $x$ è di Poisson, con media $2$ nel primo mondo e $5$ nel secondo. Mostra che il test più potente dichiara l'effetto per $x$ abbastanza grande. Trova la soglia con $\alpha\le 0{,}06$ e calcola la potenza. Usa $P_2(X\ge5)\approx 0{,}053$, $P_2(X\ge4)\approx 0{,}143$, $P_5(X\ge 5)\approx 0{,}560$.
>>> soluzione
**Il rapporto.** $\dfrac{e^{-5}5^x/x!}{e^{-2}2^x/x!}=e^{-3}\left(\tfrac52\right)^x$, che cresce con $x$: superare una costante equivale a superare un certo conteggio.
---
**La soglia.** Con $x\ge4$ i falsi allarmi sono il $14\%$, con $x\ge5$ il $5{,}3\%$: si sceglie $5$.
---
**La potenza.** $0{,}56$. Con dati discreti il livello raggiunto resta un po' sotto quello permesso.
:::

## Hai capito? {#domande}

::: domanda Riduzione simultanea dei due errori
Quale cambiamento riduce insieme falsi allarmi ed effetti mancati?
( ) Usare un test a un verso. | Sposta la riga: guadagna potenza da un lato e la perde dall'altro.
(x) Raccogliere più osservazioni e poi scegliere una soglia più severa. | Le due campane si separano, e la riga può spostarsi a destra perdendo meno.
( ) Abbassare la soglia da $0{,}05$ a $0{,}01$. | Riduce i primi e aumenta i secondi.
:::

::: domanda Effetto sovrastimato in uno studio piccolo
Uno studio con $12$ persone trova un effetto enorme, $p=0{,}03$. Che cosa aspettarsi da una replica con $300$?
( ) Un effetto più grande, perché i dati sono di più. | La grandezza dell'effetto non cresce con $n$.
(x) Probabilmente un effetto più piccolo, forse nullo. | Con dodici persone soltanto le stime gonfiate superano la soglia.
( ) Lo stesso effetto, con un $p$ più piccolo. | Accadrebbe se la prima stima fosse priva di selezione.
:::

::: domanda Momento del calcolo della potenza
Quando va calcolata la potenza di uno studio?
( ) Alla fine, per spiegare perché il risultato non è significativo. | Ripeterebbe in altra forma il valore $p$.
( ) Soltanto se il risultato è significativo. | A quel punto l'errore di seconda specie è ormai impossibile.
(x) Prima di raccogliere i dati, per l'effetto più piccolo che interessa. | Decide se lo studio vale la spesa.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un falso allarme dichiara ciò che manca; un effetto mancato tace su ciò che esiste.
- La soglia scambia un errore con l'altro; i dati li riducono entrambi.
- Servono circa $\tfrac{8}{\delta^2}$ osservazioni per vedere un effetto $\delta$ otto volte su dieci, e il doppio in ognuno di due gruppi.
- Con poca potenza gli effetti dichiarati sono gonfiati.
:::

**Prima di questa lezione**: [Ipotesi nulla e valore p](unit:test-di-ipotesi-1).

**Dopo questa lezione**: [Scelta del test](unit:test-di-ipotesi-3).

**Per approfondire**: K. S. Button e altri, «Power Failure: Why Small Sample Size Undermines the Reliability of Neuroscience», *Nature Reviews Neuroscience*, 2013; J. Cohen, *Statistical Power Analysis for the Behavioral Sciences*, i capitoli 1 e 2.
