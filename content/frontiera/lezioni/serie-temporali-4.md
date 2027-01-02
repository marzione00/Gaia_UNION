---
unit: serie-temporali-4
titolo: Correlazioni spurie
sottotitolo: Due serie che vagano trovano quasi sempre qualcosa in comune
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Correlazione di Yule fra matrimoni e mortalità
Fra il $1866$ e il $1911$, in Inghilterra e Galles, la quota di matrimoni celebrati nella Chiesa anglicana e il tasso di mortalità ebbero una correlazione di $0{,}95$. Quarantasei anni di dati, un legame quasi perfetto. Per vivere più a lungo conviene sposarsi altrove?
:::

L'esempio è di George Udny Yule, che nel $1926$ lo presentò ai colleghi con una domanda: perché otteniamo a volte correlazioni assurde fra serie temporali? «Sono entrambe calate» è metà della risposta. L'altra metà è più sorprendente: anche serie prive di qualunque tendenza, nate da dadi diversi, mostrano di continuo correlazioni forti, purché ognuna ricordi il proprio passato. Oggi si chiamano **correlazioni spurie**.

## L'idea in parole {#idea}

::: idea Due escursionisti che non si conoscono
Due persone passeggiano a caso su due montagne diverse. Dopo cento passi ognuna si trova lontana dal punto di partenza, più in alto o più in basso. Se per caso entrambe sono salite, i loro percorsi si somigliano per tutta la durata: un'unica coincidenza, la direzione, viene contata cento volte. La correlazione crede di avere cento prove e ne ha una o due.
:::

Confrontare i **passi** al posto delle quote cambia tutto. A ogni passo la coincidenza si ripresenta da capo, e in cento passi le concordanze casuali si compensano.

L'analogia ha due limiti.

- Sulla montagna c'è una cima, e prima o poi si smette di salire. Una passeggiata a caso può allontanarsi quanto vuole.
- Due escursionisti legati da una corda lunga si muovono in modo diverso passo per passo e restano comunque vicini. Alcune serie sono così, e guardare soltanto i passi nasconderebbe la corda.

## L'esperimento guidato {#esperimento}

::: previsione Correlazione fra passeggiate indipendenti
Si generano migliaia di coppie di passeggiate a caso indipendenti, di cento passi. In quante la correlazione risulta «significativa» al $5\%$, con la formula solita?
( ) Circa il $5\%$.
( ) Circa il $20\%$.
( ) Circa la metà.
(x) Circa tre su quattro.
>>> esito
Il $76\%$. In quattro casi su dieci la correlazione supera $0{,}5$ in valore assoluto. Allungare le serie peggiora le cose: con trecento passi i falsi allarmi salgono all'$86\%$, perché la formula crede di avere sempre più prove. Calcolata sulle variazioni, la quota torna al $5\%$.
:::

::: laboratorio serie
{"vista":"vaganti","memoria":1,"n":100,"variazioni":false,"quale":0}
---
Scorri le coppie: quante ti convincerebbero, viste su un giornale? Poi abbassa la memoria a $0{,}9$ e a $0{,}5$ e guarda l'istogramma delle correlazioni stringersi. Infine passa alle variazioni.
:::

Il problema riguarda ogni serie con memoria, in misura diversa. Con $\varphi=0{,}5$ i falsi allarmi sono il $13\%$, con $0{,}8$ il $36\%$, con $0{,}9$ la metà.

## Il formalismo {#formalismo}

La formula dell'errore di una correlazione, circa $\tfrac1{\sqrt n}$, vale per $n$ coppie indipendenti. Per due serie stazionarie, scollegate fra loro, con autocorrelazioni $\rho_h$ e $\rho'_h$, la varianza della correlazione campionaria è circa

$$\frac1n\Big(1+2\sum_{h\ge1}\rho_h\,\rho'_h\Big),\qquad n_{\text{eff}}=n\,\frac{1-\varphi\varphi'}{1+\varphi\varphi'}$$

dove la seconda formula riguarda due autoregressioni. Se una delle due è puro rumore, il prodotto è zero e la formula solita va bene: per creare correlazioni di fantasia servono **due** memorie.

::: legge Correlazione delle variazioni
Siano $x_t$ e $y_t$ due passeggiate indipendenti. La correlazione fra $\Delta x_t=x_t-x_{t-1}$ e $\Delta y_t=y_t-y_{t-1}$ tende a zero al crescere di $n$. Quella fra $x_t$ e $y_t$ è priva di limite: resta sparsa fra $-1$ e $1$, per quanto lunga sia la serie.
:::

::: lettura Gli stessi dati, due domande
{"w":430,"h":272,"items":[{"t":"line","p":[20,160,412,160],"c":"muted","w":1.4},{"t":"poly","pts":[[24.0,140.0],[28.8,140.6],[33.6,146.1],[38.4,144.1],[43.2,141.1],[48.0,141.5],[52.8,146.2],[57.6,148.3],[62.4,143.3],[67.2,137.7],[72.0,129.1],[76.8,124.5],[81.6,119.1],[86.4,107.3],[91.2,107.9],[96.0,119.6],[100.8,126.4],[105.6,131.2],[110.4,132.7],[115.2,127.3],[120.0,116.6],[124.8,127.6],[129.6,120.6],[134.4,124.7],[139.2,122.2],[144.0,122.4],[148.8,128.0],[153.6,122.4],[158.4,121.9],[163.2,119.6],[168.0,110.5],[172.8,103.9],[177.6,107.0],[182.4,103.3],[187.2,98.7],[192.0,101.4],[196.8,113.4],[201.6,103.9],[206.4,99.9],[211.2,107.7],[216.0,95.6],[220.8,104.5],[225.6,102.2],[230.4,110.4],[235.2,117.5],[240.0,120.7],[244.8,115.3],[249.6,111.4],[254.4,102.3],[259.2,110.5],[264.0,103.2],[268.8,104.9],[273.6,80.4],[278.4,76.1],[283.2,77.2],[288.0,70.2],[292.8,79.1],[297.6,72.8],[302.4,91.3],[307.2,99.2],[312.0,102.1],[316.8,93.9],[321.6,84.3],[326.4,84.8],[331.2,81.7],[336.0,87.2],[340.8,87.0],[345.6,85.2],[350.4,78.3],[355.2,68.2],[360.0,68.7],[364.8,68.1],[369.6,76.9],[374.4,79.8],[379.2,83.3],[384.0,81.1],[388.8,78.9],[393.6,81.1],[398.4,77.6],[403.2,82.4],[408.0,67.3]],"c":"force","w":2.4,"parte":"v"},{"t":"poly","pts":[[24.0,140.0],[28.8,129.4],[33.6,141.8],[38.4,137.2],[43.2,133.2],[48.0,136.8],[52.8,137.8],[57.6,130.7],[62.4,138.8],[67.2,138.3],[72.0,127.0],[76.8,138.8],[81.6,149.1],[86.4,152.9],[91.2,139.4],[96.0,138.4],[100.8,141.3],[105.6,135.7],[110.4,132.5],[115.2,143.8],[120.0,144.8],[124.8,148.7],[129.6,140.8],[134.4,139.3],[139.2,131.1],[144.0,123.3],[148.8,127.7],[153.6,121.7],[158.4,116.6],[163.2,110.3],[168.0,105.8],[172.8,107.8],[177.6,123.8],[182.4,122.8],[187.2,135.3],[192.0,138.5],[196.8,131.2],[201.6,139.4],[206.4,126.3],[211.2,118.4],[216.0,104.3],[220.8,111.1],[225.6,101.6],[230.4,106.2],[235.2,97.5],[240.0,92.5],[244.8,83.4],[249.6,80.2],[254.4,76.0],[259.2,79.0],[264.0,77.1],[268.8,74.6],[273.6,74.1],[278.4,70.1],[283.2,60.7],[288.0,57.0],[292.8,47.1],[297.6,46.9],[302.4,46.5],[307.2,47.3],[312.0,52.4],[316.8,50.8],[321.6,56.9],[326.4,46.3],[331.2,50.8],[336.0,54.2],[340.8,48.4],[345.6,42.2],[350.4,40.5],[355.2,34.4],[360.0,34.8],[364.8,39.3],[369.6,38.1],[374.4,33.2],[379.2,31.6],[384.0,34.2],[388.8,38.6],[393.6,32.1],[398.4,31.3],[403.2,25.5],[408.0,40.4]],"c":"force2","w":2.4,"parte":"v"},{"t":"text","p":[30,30],"s":"i valori: r = 0,85","size":15,"c":"force3","a":"start","parte":"v"},{"t":"text","p":[30,184],"s":"le variazioni: r = −0,03","size":15,"c":"accent","a":"start","parte":"d"},{"t":"poly","pts":[[28.8,214.5],[33.6,218.7],[38.4,212.3],[43.2,211.4],[48.0,214.3],[52.8,218.1],[57.6,215.8],[62.4,209.7],[67.2,209.2],[72.0,206.7],[76.8,210.0],[81.6,209.4],[86.4,203.9],[91.2,214.5],[96.0,224.0],[100.8,219.8],[105.6,218.2],[110.4,215.2],[115.2,209.5],[120.0,204.8],[124.8,223.4],[129.6,208.0],[134.4,217.5],[139.2,211.9],[144.0,214.1],[148.8,218.7],[153.6,209.3],[158.4,213.6],[163.2,212.0],[168.0,206.2],[172.8,208.3],[177.6,216.7],[182.4,210.8],[187.2,210.0],[192.0,216.3],[196.8,224.3],[201.6,205.8],[206.4,210.6],[211.2,220.7],[216.0,203.6],[220.8,221.6],[225.6,212.0],[230.4,221.0],[235.2,220.1],[240.0,216.7],[244.8,209.3],[249.6,210.7],[254.4,206.2],[259.2,221.0],[264.0,207.7],[268.8,215.5],[273.6,192.9],[278.4,210.3],[283.2,215.0],[288.0,208.0],[292.8,221.6],[297.6,208.6],[302.4,229.9],[307.2,220.8],[312.0,216.4],[316.8,207.1],[321.6,205.7],[326.4,214.5],[331.2,211.3],[336.0,218.8],[340.8,213.8],[345.6,212.4],[350.4,208.1],[355.2,205.4],[360.0,214.4],[364.8,213.4],[369.6,221.6],[374.4,216.5],[379.2,217.0],[384.0,212.1],[388.8,212.1],[393.6,216.0],[398.4,210.9],[403.2,218.2],[408.0,201.0]],"c":"force","w":1.8,"parte":"d"},{"t":"poly","pts":[[28.8,240.9],[33.6,260.7],[38.4,246.0],[43.2,246.6],[48.0,253.2],[52.8,250.8],[57.6,243.9],[62.4,257.0],[67.2,249.6],[72.0,240.3],[76.8,260.1],[81.6,258.8],[86.4,253.3],[91.2,238.3],[96.0,249.2],[100.8,252.5],[105.6,245.2],[110.4,247.2],[115.2,259.7],[120.0,250.8],[124.8,253.3],[129.6,243.2],[134.4,248.7],[139.2,243.0],[144.0,243.3],[148.8,253.7],[153.6,244.9],[158.4,245.6],[163.2,244.6],[168.0,246.1],[172.8,251.7],[177.6,263.7],[182.4,249.1],[187.2,260.7],[192.0,252.7],[196.8,243.8],[201.6,257.1],[206.4,238.7],[211.2,243.3],[216.0,237.9],[220.8,255.8],[225.6,241.9],[230.4,253.9],[235.2,242.5],[240.0,245.8],[244.8,242.2],[249.6,247.2],[254.4,246.4],[259.2,252.6],[264.0,248.4],[268.8,247.8],[273.6,249.6],[278.4,246.5],[283.2,242.0],[288.0,246.8],[292.8,241.5],[297.6,249.8],[302.4,249.7],[307.2,250.7],[312.0,254.4],[316.8,248.6],[321.6,255.2],[326.4,240.9],[331.2,253.8],[336.0,253.0],[340.8,245.1],[345.6,244.7],[350.4,248.6],[355.2,244.8],[360.0,250.3],[364.8,253.9],[369.6,249.1],[374.4,245.7],[379.2,248.7],[384.0,252.2],[388.8,253.8],[393.6,244.4],[398.4,249.3],[403.2,245.0],[408.0,262.7]],"c":"force2","w":1.8,"parte":"d"}]}
---
$$\parte{v}{r(x_t,\,y_t)=0{,}85}\qquad\parte{d}{r(\Delta x_t,\,\Delta y_t)=-0{,}03}$$

[v] $x_t,\ y_t$ : due passeggiate di ottanta passi nate da numeri casuali diversi; sono salite entrambe
[d] $\Delta x_t,\ \Delta y_t$ : i loro passi: nessuna traccia di legame
:::

| Situazione | Che cosa fare |
|---|---|
| due tendenze | toglierle, o correlare le variazioni |
| la stessa stagione in entrambe | destagionalizzare, o confrontare con un anno prima |
| memoria senza tendenza | usare $n_{\text{eff}}$, o ripescare a blocchi |
| due serie che vagano e restano vicine | verificare che la loro distanza sia stazionaria |
| un legame con ritardo | correlare $x_{t-h}$ con $y_t$, dichiarando quanti ritardi si provano |

Superati questi controlli, resta la domanda di sempre: una correlazione vera può venire da una [causa comune](unit:variabili-congiunte-4).

::: approfondimento Granger e Newbold
L'avviso di Yule fu dimenticato. Per decenni gli economisti pubblicarono regressioni fra serie in crescita, con $R^2$ vicini a uno. Nel $1974$ Clive Granger e Paul Newbold rifecero l'esperimento con il calcolatore: presero passeggiate a caso indipendenti, le misero in regressione l'una sull'altra, e trovarono un legame «significativo» in tre casi su quattro. Suggerirono un campanello d'allarme: un $R^2$ altissimo accompagnato da residui con forte memoria. Granger capì anche il rovescio della medaglia, cioè come riconoscere due serie che vagano legate da una corda, e per questo ebbe il premio Nobel per l'economia nel $2003$.
:::

## Le dimostrazioni {#dimostrazione}

**Due tendenze bastano.** Sia $x_t=at+\varepsilon_t$ e $y_t=bt+\eta_t$, con $a,b>0$ e rumori indipendenti di varianza $\sigma^2$ e $\tau^2$. La varianza di $t$ su $n$ istanti è $V=\tfrac{n^2-1}{12}$. Per $n$ grande la covarianza campionaria è vicina a $abV$ e le varianze a $a^2V+\sigma^2$ e $b^2V+\tau^2$, quindi

$$r\approx\frac1{\sqrt{\left(1+\frac{\sigma^2}{a^2V}\right)\left(1+\frac{\tau^2}{b^2V}\right)}}\longrightarrow 1.$$

La correlazione tende a uno per qualunque coppia di serie in crescita, perché $V$ cresce come $n^2$ e il rumore resta quello. $\square$

**Le variazioni di due passeggiate.** $\Delta x_t=\varepsilon_t$ e $\Delta y_t=\eta_t$ sono indipendenti fra loro e nel tempo: è il caso delle coppie indipendenti, con correlazione campionaria di deviazione circa $\tfrac1{\sqrt n}$. $\square$

**Perché i valori restano sparsi.** Dividendo il tempo per $n$ e le quote per $\sqrt n$, una passeggiata lunga assomiglia a una curva casuale continua, la cui forma ha la stessa legge per ogni $n$. La correlazione ignora le scale, quindi la sua legge si stabilizza invece di concentrarsi: raccogliere più passi ingrandisce il disegno e lascia intatto il dubbio. $\square$

## Esempi svolti {#esempi}

::: esempio Correlazione dei livelli e delle variazioni
$x$ vale $10,12,15,19$ e $z$ vale $50,55,59,62$. Calcolare la correlazione dei valori e quella delle variazioni.

**I valori.** Scarti $-4,-2,1,5$ e $-6{,}5;\,-1{,}5;\ 2{,}5;\ 5{,}5$: $r=\tfrac{59}{\sqrt{46\cdot 81}}\approx 0{,}97$.

**Correlazione delle variazioni.** $2,3,4$ e $5,4,3$: $r=-1$.

**La lettura.** Quando $x$ accelera $z$ rallenta. Le due correlazioni rispondono a domande diverse, ed entrambe sono giuste.
:::

::: esempio Soglia di significatività con memoria
Due serie giornaliere di cento valori hanno entrambe $\varphi=0{,}9$ e correlazione $0{,}45$. È un indizio?

**Ingenuo.** La soglia al $5\%$ sarebbe $\tfrac{1{,}96}{10}\approx 0{,}20$: legame evidente.

**Corretto.** $\varphi\varphi'=0{,}81$ e $n_{\text{eff}}=100\cdot\tfrac{0{,}19}{1{,}81}\approx 10{,}5$. La soglia diventa $\tfrac{1{,}96}{\sqrt{10{,}5}}\approx 0{,}60$.

**La lettura.** $0{,}45$ è un valore che due serie scollegate raggiungono spesso.
:::

Il programma conta le correlazioni di fantasia, sui valori e sulle variazioni, per serie sempre più lunghe.

```python Tre su quattro
import random
from math import sqrt

def r(a, b):
    n = len(a)
    ma, mb = sum(a) / n, sum(b) / n
    ab = sum((x - ma) * (y - mb) for x, y in zip(a, b))
    return ab / sqrt(sum((x - ma) ** 2 for x in a) * sum((y - mb) ** 2 for y in b))

random.seed(17)
for n in (25, 100, 400):
    valori = passi = 0
    for _ in range(1000):
        da = [random.gauss(0, 1) for _ in range(n)]
        db = [random.gauss(0, 1) for _ in range(n)]
        a, b = [0.0], [0.0]
        for u, v in zip(da, db):
            a.append(a[-1] + u)
            b.append(b[-1] + v)
        valori += abs(r(a, b)) > 1.96 / sqrt(n)
        passi += abs(r(da, db)) > 1.96 / sqrt(n)
    print(f"{n:4} {valori / 1000:.2f} {passi / 1000:.2f}")
>>> uscita
  25 0.53 0.07
 100 0.76 0.06
 400 0.88 0.05
```

La colonna dei valori sale con la lunghezza, quella delle variazioni resta attorno al $5\%$.

## Gli errori tipici {#errori}

::: errore Sovrapposizione di grafici a doppio asse
Scegliendo le scale si fa combaciare quasi ogni coppia di curve in crescita. L'occhio vede un legame costruito da chi ha disegnato gli assi.
:::

::: errore Ricerca del ritardo più favorevole
Provando venti ritardi fra due serie con memoria si trova quasi sempre un picco. Il ritardo si sceglie prima, con una ragione, oppure si conferma su un altro periodo.
:::

::: errore Differenziazione applicata sempre
Un legame lento, per esempio fra redditi e consumi, può sparire nelle variazioni mensili, dominate dal rumore. Si decide guardando come sono fatte le serie e quale domanda si pone.
:::

## Esercizi {#esercizi}

::: esercizio Scelta del rimedio [base]
Per ogni coppia indica il sospetto e il primo rimedio: (a) gelati venduti e annegamenti, per mese; (b) prezzo di due case editrici in borsa, per giorno; (c) popolazione mondiale e numero di siti web, per anno.
>>> soluzione
**(a)** La stagione comune: destagionalizzare, o confrontare con lo stesso mese dell'anno prima.
---
**(b)** Due passeggiate: correlare i rendimenti giornalieri.
---
**(c)** Due tendenze: correlare le crescite, sapendo che i dati annuali sono pochi.
:::

::: esercizio Correlazione prodotta da due tendenze [base]
$x_t=2t$ più rumore con deviazione $10$, $y_t=0{,}5t$ più rumore con deviazione $3$, indipendenti, con $n=50$. Stima la correlazione con la formula della dimostrazione, usando $V\approx 208$.
>>> soluzione
**I fattori.** $1+\tfrac{100}{4\cdot 208}\approx 1{,}12$ e $1+\tfrac9{0{,}25\cdot 208}\approx 1{,}17$.
---
**La correlazione.** $\tfrac1{\sqrt{1{,}12\cdot 1{,}17}}\approx 0{,}87$, senza alcun legame.
:::

::: esercizio Correlazione parziale rispetto al tempo [medio]
Due serie hanno correlazione $0{,}81$ fra loro e $0{,}9$ ciascuna con il tempo. La correlazione al netto del tempo è $\dfrac{r_{xy}-r_{xt}r_{yt}}{\sqrt{(1-r_{xt}^2)(1-r_{yt}^2)}}$. Calcolala e interpreta. Con quale tecnica della regressione si ottiene lo stesso risultato?
>>> soluzione
**Il valore.** $\tfrac{0{,}81-0{,}81}{0{,}19}=0$.
---
**Il senso.** Tutta la correlazione passava per il calendario.
---
**La tecnica.** Aggiungere il tempo come colonna, oppure correlare i residui delle due rette sul tempo: è la [proprietà](unit:regressione-3) dei coefficienti fra gli altri.
:::

::: esercizio Memoria in una sola delle due serie [medio]
Una serie ha $\varphi=0{,}95$, l'altra è rumore puro. Quanto vale $n_{\text{eff}}$ per la loro correlazione, con $n=100$? E se la seconda ha $\varphi'=0{,}5$? Perché basta «sbiancare» una delle due, cioè sostituirla con le sue scosse?
>>> soluzione
**Con il rumore.** Prodotto zero: $n_{\text{eff}}=100$.
---
**Con $0{,}5$.** $100\cdot\tfrac{1-0{,}475}{1+0{,}475}\approx 36$.
---
**Sbiancare.** Le scosse hanno memoria zero, e il prodotto delle memorie si annulla. La formula solita torna valida.
:::

::: esercizio Cointegrazione [avanzato]
$w_t$ è una passeggiata a caso, $x_t=w_t+u_t$ e $y_t=2w_t+v_t$, con $u$ e $v$ rumori indipendenti. Mostra che $x$ e $y$ vagano e che esiste una combinazione stazionaria. Perché correlare le variazioni sottovaluta il loro legame?
>>> soluzione
**Vagano.** Contengono $w_t$, la cui varianza cresce con $t$.
---
**La combinazione.** $y_t-2x_t=v_t-2u_t$: la passeggiata è sparita e resta rumore stazionario. È la corda.
---
**Correlazione delle variazioni.** $\Delta x_t=\varepsilon_t+u_t-u_{t-1}$ e $\Delta y_t=2\varepsilon_t+v_t-v_{t-1}$ condividono soltanto $\varepsilon_t$: se i rumori sono grandi rispetto a $\varepsilon$ la correlazione è piccola, benché le due serie restino vicine per sempre. Granger chiamò queste serie **cointegrate**.
:::

## Hai capito? {#domande}

::: domanda Correlazione spuria e lunghezza della serie
La correlazione fra due indici su dieci anni di dati mensili è $0{,}8$. Il collega propone di allungare a trent'anni per esserne sicuri. Basta?
( ) Sì: con più dati il caso si riduce. | Vale per dati indipendenti.
(x) No: se vagano, serie più lunghe danno falsi allarmi più frequenti. | Va cambiata la domanda, passando alle variazioni o a un controllo della loro distanza.
( ) Sì, purché la correlazione resti sopra $0{,}5$. | Capita in quattro coppie su dieci senza alcun legame.
:::

::: domanda Indizi di una regressione spuria
Una regressione fra due serie ha $R^2=0{,}97$ e residui che restano per anni sopra zero e poi per anni sotto. Che cosa sospetti?
( ) Un errore di arrotondamento. | Lascerebbe residui minuscoli e disordinati.
(x) Una regressione fra serie che vagano, con errori standard privi di valore. | È il segnale indicato da Granger e Newbold.
( ) Un modello eccellente con un piccolo difetto. | Il difetto riguarda proprio l'indipendenza su cui si basano gli errori.
:::

::: domanda Spiegazione della correlazione di Yule
Come si spiega la correlazione $0{,}95$ fra matrimoni in chiesa e mortalità?
( ) Il matrimonio religioso accorcia la vita. | Nessuno dei due passi, anno per anno, lo suggerisce.
(x) Entrambe le serie calarono lentamente, per motivi diversi, in un Paese che cambiava. | Quarantasei anni contengono una sola coincidenza: due discese.
( ) Puro caso, che con quarantasei anni è rarissimo. | Con due serie in calo un valore così alto è quasi obbligato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due serie con memoria, scollegate, danno facilmente correlazioni forti; se vagano, tre volte su quattro sembrano significative.
- Allungare le serie peggiora l'inganno.
- Rimedi: togliere tendenza e stagione, correlare le variazioni, contare i dati equivalenti.
- Due serie possono anche vagare insieme, legate da una distanza stazionaria.
:::

**Prima di questa lezione**: [Previsione e lisciamento esponenziale](unit:serie-temporali-3); [Correlazione, causalità, confondimento](unit:variabili-congiunte-4).

**Per approfondire**: G. U. Yule, «Why Do We Sometimes Get Nonsense-Correlations between Time-Series?», *Journal of the Royal Statistical Society*, 1926; C. W. J. Granger e P. Newbold, «Spurious Regressions in Econometrics», *Journal of Econometrics*, 1974.
