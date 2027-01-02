---
unit: regressione-1
titolo: Regressione lineare semplice
sottotitolo: Quanto è incerta una pendenza, e fin dove si può prevedere
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Previsione di un'eruzione
Il geyser Old Faithful ha appena finito di eruttare. L'eruzione è durata due minuti, e un visitatore chiede quando sarà la prossima. Quaranta coppie di dati mostrano che dopo un'eruzione lunga si aspetta di più. I [minimi quadrati](unit:ortogonalita-e-minimi-quadrati-4) danno la retta migliore: attesa $=33{,}2+11{,}0\times$ durata. Con altre quaranta eruzioni la retta sarebbe stata un po' diversa. Quanto?
:::

La retta dei minimi quadrati è una stima, come una media. Ha un errore standard sulla pendenza, uno sull'altezza, e due domande diverse a cui rispondere: quanto si aspetta **in media** dopo due minuti di eruzione, e quanto si aspetterà **questa volta**.

## L'idea in parole {#idea}

::: idea Una tavola su due appoggi
Pensa a una tavola appoggiata sopra i dati, che oscilla un poco perché ogni appoggio è incerto. Al centro, dove i dati la sostengono da entrambi i lati, si muove di poco. Alle estremità il movimento si amplifica. Se gli appoggi sono vicini fra loro la tavola balla molto; se sono lontani resta ferma.
:::

Da qui le tre cose che rendono sicura una pendenza: dati poco dispersi attorno alla retta, molti dati, e soprattutto valori di $x$ ben distanziati.

L'analogia ha due limiti.

- La tavola è dritta per costruzione. Il fenomeno potrebbe essere curvo, e nessun errore standard lo dice.
- Una tavola ferma sostiene chi ci cammina sopra. Una retta sicurissima può ancora lasciare i singoli dati lontani da lei.

## L'esperimento guidato {#esperimento}

::: previsione Fascia per la media e fascia di previsione
Attorno alla retta del geyser si disegnano due fasce al $95\%$: una per l'attesa media dopo eruzioni di tre minuti, una per l'attesa di una singola volta. Quanto sono larghe?
( ) Sono la stessa fascia.
(x) La prima circa $\pm 2$ minuti, la seconda circa $\pm 11$.
( ) La prima circa $\pm 11$, la seconda circa $\pm 2$.
( ) Entrambe circa $\pm 5$, la deviazione dei residui.
>>> esito
Quaranta dati fissano bene la media: $66{,}3\pm 1{,}8$ minuti. La singola attesa ha in più la propria varietà, con deviazione $5{,}4$ minuti, che nessun numero di osservazioni può togliere: $66{,}3\pm 11{,}1$. Al visitatore interessa la seconda.
:::

::: laboratorio regressione
{"vista":"fasce","coppie":[[3.6,79],[1.8,54],[3.33,74],[2.28,62],[4.53,85],[2.88,55],[4.7,88],[3.6,85],[1.95,51],[4.35,85],[1.83,54],[3.92,84],[4.2,78],[1.75,47],[4.7,83],[2.17,52],[1.75,62],[4.8,84],[1.6,52],[4.25,79],[1.8,51],[1.75,47],[3.45,78],[3.07,69],[4.53,74],[3.6,83],[1.97,55],[4.08,76],[3.85,78],[4.43,79],[4.3,73],[4.47,77],[3.37,66],[4.03,80],[3.83,74],[2.02,52],[1.87,48],[4.83,80],[1.83,59],[4.78,90]],"nomi":["durata (min)","attesa (min)"],"guarda":2}
---
Sposta il punto in cui guardi. Dove la fascia stretta è più sottile? Conta quanti dati cadono fuori dalla fascia larga: quanti te ne aspetti su quaranta? Poi porta il punto fuori dai dati e osserva che cosa cresce.
:::

La fascia stretta ha la vita sottile sopra la media delle durate, $3{,}3$ minuti, e si apre ai lati, come la tavola. La fascia larga è quasi parallela alla retta, perché la varietà dei singoli domina su tutto il resto. Su quaranta eruzioni ci si aspetta che due cadano fuori dalla fascia larga; qui ne cade una sola, quella di $3{,}6$ minuti seguita da un'attesa di $85$. Una fascia che contiene tutti i dati sarebbe sospetta quanto una che ne lascia fuori dieci: la prima esagera il dubbio, la seconda lo nasconde.

## Il formalismo {#formalismo}

::: definizione Modello lineare semplice
$y_i=\beta_0+\beta_1x_i+\varepsilon_i$, con scarti $\varepsilon_i$ indipendenti, di media zero e uguale deviazione $\sigma$. Per gli intervalli si suppone anche che siano normali. $\beta_0$, $\beta_1$ e $\sigma$ sono ignoti; $b_0$, $b_1$ e $s$ li stimano, con

$$b_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{S_{xx}},\qquad s^2=\frac{\sum e_i^2}{n-2},\qquad S_{xx}=\sum(x_i-\bar x)^2.$$
:::

Si divide per $n-2$ perché la retta ha già usato i dati due volte, per la pendenza e per l'altezza. L'errore standard della pendenza è

$$\operatorname{es}(b_1)=\frac s{\sqrt{S_{xx}}},\qquad b_1\pm t_{n-2}\operatorname{es}(b_1).$$

::: lettura Due fasce attorno a una retta
{"w":430,"h":260,"items":[{"t":"line","p":[70,212,416,212],"c":"muted","w":1.6},{"t":"line","p":[76,24,76,216],"c":"muted","w":1.6},{"t":"poly","pts":[[80.8,223.1],[86.3,221.0],[91.7,219.0],[97.2,216.9],[102.6,214.9],[108.1,212.9],[113.6,210.8],[119.0,208.8],[124.5,206.8],[129.9,204.7],[135.4,202.7],[140.9,200.7],[146.3,198.7],[151.8,196.6],[157.2,194.6],[162.7,192.6],[168.2,190.6],[173.6,188.6],[179.1,186.6],[184.5,184.6],[190.0,182.6],[195.5,180.6],[200.9,178.6],[206.4,176.6],[211.8,174.6],[217.3,172.6],[222.8,170.6],[228.2,168.6],[233.7,166.6],[239.1,164.7],[244.6,162.7],[250.1,160.7],[255.5,158.7],[261.0,156.8],[266.4,154.8],[271.9,152.8],[277.4,150.9],[282.8,148.9],[288.3,146.9],[293.7,145.0],[299.2,143.0],[304.7,141.1],[310.1,139.1],[315.6,137.2],[321.0,135.2],[326.5,133.3],[332.0,131.4],[337.4,129.4],[342.9,127.5],[348.3,125.5],[353.8,123.6],[359.3,121.7],[364.7,119.8],[370.2,117.8],[375.6,115.9],[381.1,114.0],[386.6,112.1],[392.0,110.2],[397.5,108.3],[402.9,106.4],[408.4,104.4]],"c":"force2","w":2.4,"parte":"d"},{"t":"poly","pts":[[80.8,159.6],[86.3,157.7],[91.7,155.8],[97.2,153.9],[102.6,152.0],[108.1,150.1],[113.6,148.2],[119.0,146.3],[124.5,144.4],[129.9,142.4],[135.4,140.5],[140.9,138.6],[146.3,136.7],[151.8,134.8],[157.2,132.8],[162.7,130.9],[168.2,129.0],[173.6,127.0],[179.1,125.1],[184.5,123.2],[190.0,121.2],[195.5,119.3],[200.9,117.3],[206.4,115.4],[211.8,113.4],[217.3,111.5],[222.8,109.5],[228.2,107.6],[233.7,105.6],[239.1,103.7],[244.6,101.7],[250.1,99.7],[255.5,97.8],[261.0,95.8],[266.4,93.8],[271.9,91.8],[277.4,89.8],[282.8,87.9],[288.3,85.9],[293.7,83.9],[299.2,81.9],[304.7,79.9],[310.1,77.9],[315.6,75.9],[321.0,73.9],[326.5,71.9],[332.0,69.9],[337.4,67.9],[342.9,65.9],[348.3,63.9],[353.8,61.9],[359.3,59.9],[364.7,57.8],[370.2,55.8],[375.6,53.8],[381.1,51.8],[386.6,49.8],[392.0,47.7],[397.5,45.7],[402.9,43.7],[408.4,41.6]],"c":"force2","w":2.4,"parte":"d"},{"t":"poly","pts":[[80.8,201.3],[86.3,199.1],[91.7,196.9],[97.2,194.7],[102.6,192.5],[108.1,190.3],[113.6,188.1],[119.0,185.9],[124.5,183.7],[129.9,181.5],[135.4,179.3],[140.9,177.1],[146.3,175.0],[151.8,172.8],[157.2,170.6],[162.7,168.5],[168.2,166.3],[173.6,164.1],[179.1,162.0],[184.5,159.8],[190.0,157.7],[195.5,155.6],[200.9,153.5],[206.4,151.4],[211.8,149.3],[217.3,147.2],[222.8,145.1],[228.2,143.1],[233.7,141.0],[239.1,139.0],[244.6,137.0],[250.1,135.0],[255.5,133.0],[261.0,131.0],[266.4,129.1],[271.9,127.1],[277.4,125.2],[282.8,123.3],[288.3,121.4],[293.7,119.5],[299.2,117.7],[304.7,115.8],[310.1,114.0],[315.6,112.1],[321.0,110.3],[326.5,108.5],[332.0,106.7],[337.4,104.9],[342.9,103.1],[348.3,101.3],[353.8,99.5],[359.3,97.8],[364.7,96.0],[370.2,94.2],[375.6,92.5],[381.1,90.7],[386.6,89.0],[392.0,87.2],[397.5,85.5],[402.9,83.7],[408.4,82.0]],"c":"force3","w":2.4,"parte":"m"},{"t":"poly","pts":[[80.8,181.3],[86.3,179.6],[91.7,177.8],[97.2,176.1],[102.6,174.4],[108.1,172.6],[113.6,170.9],[119.0,169.1],[124.5,167.4],[129.9,165.6],[135.4,163.9],[140.9,162.1],[146.3,160.4],[151.8,158.6],[157.2,156.8],[162.7,155.1],[168.2,153.3],[173.6,151.5],[179.1,149.7],[184.5,147.9],[190.0,146.1],[195.5,144.3],[200.9,142.4],[206.4,140.6],[211.8,138.7],[217.3,136.9],[222.8,135.0],[228.2,133.1],[233.7,131.2],[239.1,129.3],[244.6,127.4],[250.1,125.4],[255.5,123.5],[261.0,121.5],[266.4,119.5],[271.9,117.5],[277.4,115.5],[282.8,113.4],[288.3,111.4],[293.7,109.3],[299.2,107.3],[304.7,105.2],[310.1,103.1],[315.6,101.0],[321.0,98.8],[326.5,96.7],[332.0,94.6],[337.4,92.4],[342.9,90.3],[348.3,88.1],[353.8,86.0],[359.3,83.8],[364.7,81.6],[370.2,79.4],[375.6,77.3],[381.1,75.1],[386.6,72.9],[392.0,70.7],[397.5,68.5],[402.9,66.3],[408.4,64.1]],"c":"force3","w":2.4,"parte":"m"},{"t":"poly","pts":[[80.8,191.3],[86.3,189.4],[91.7,187.4],[97.2,185.4],[102.6,183.4],[108.1,181.5],[113.6,179.5],[119.0,177.5],[124.5,175.6],[129.9,173.6],[135.4,171.6],[140.9,169.6],[146.3,167.7],[151.8,165.7],[157.2,163.7],[162.7,161.8],[168.2,159.8],[173.6,157.8],[179.1,155.8],[184.5,153.9],[190.0,151.9],[195.5,149.9],[200.9,148.0],[206.4,146.0],[211.8,144.0],[217.3,142.0],[222.8,140.1],[228.2,138.1],[233.7,136.1],[239.1,134.2],[244.6,132.2],[250.1,130.2],[255.5,128.2],[261.0,126.3],[266.4,124.3],[271.9,122.3],[277.4,120.4],[282.8,118.4],[288.3,116.4],[293.7,114.4],[299.2,112.5],[304.7,110.5],[310.1,108.5],[315.6,106.5],[321.0,104.6],[326.5,102.6],[332.0,100.6],[337.4,98.7],[342.9,96.7],[348.3,94.7],[353.8,92.7],[359.3,90.8],[364.7,88.8],[370.2,86.8],[375.6,84.9],[381.1,82.9],[386.6,80.9],[392.0,78.9],[397.5,77.0],[402.9,75.0],[408.4,73.0]],"c":"text","w":2.4,"parte":"r"},{"t":"circle","p":[282.4,101.8,4],"c":"force","parte":"p"},{"t":"circle","p":[131.2,170.5,4],"c":"force","parte":"p"},{"t":"circle","p":[259.7,115.5,4],"c":"force","parte":"p"},{"t":"circle","p":[171.5,148.5,4],"c":"force","parte":"p"},{"t":"circle","p":[360.5,85.2,4],"c":"force","parte":"p"},{"t":"circle","p":[221.9,167.8,4],"c":"force","parte":"p"},{"t":"circle","p":[374.8,77.0,4],"c":"force","parte":"p"},{"t":"circle","p":[143.8,178.8,4],"c":"force","parte":"p"},{"t":"circle","p":[345.4,85.2,4],"c":"force","parte":"p"},{"t":"circle","p":[127.0,189.8,4],"c":"force","parte":"p"},{"t":"circle","p":[269.8,104.5,4],"c":"force","parte":"p"},{"t":"circle","p":[383.2,88.0,4],"c":"force","parte":"p"},{"t":"circle","p":[162.3,176.0,4],"c":"force","parte":"p"},{"t":"circle","p":[322.7,110.0,4],"c":"force","parte":"p"},{"t":"circle","p":[114.4,176.0,4],"c":"force","parte":"p"},{"t":"circle","p":[337.0,101.8,4],"c":"force","parte":"p"},{"t":"circle","p":[237.9,129.2,4],"c":"force","parte":"p"},{"t":"circle","p":[133.7,156.8,4],"c":"force","parte":"p"},{"t":"text","p":[148,230],"s":"2","size":13.5,"c":"muted"},{"t":"text","p":[232,230],"s":"3","size":13.5,"c":"muted"},{"t":"text","p":[316,230],"s":"4","size":13.5,"c":"muted"},{"t":"text","p":[400,230],"s":"5","size":13.5,"c":"muted"},{"t":"text","p":[68,186.5],"s":"50","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[68,131.5],"s":"70","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[68,76.5],"s":"90","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[244,250],"s":"durata dell'eruzione, minuti","size":14,"c":"muted"},{"t":"text","p":[84,20],"s":"attesa, minuti","size":14,"c":"muted","a":"start"}]}
---
$$\parte{r}{b_0+b_1x}\ \pm\ t\,s\sqrt{\parte{d}{1}+\parte{m}{\frac1n+\frac{(x-\bar x)^2}{S_{xx}}}}$$

[p] $\text{punti}$ : alcune delle quaranta eruzioni
[r] $b_0+b_1x$ : la retta stimata, $33{,}2+11{,}0\,x$
[m] $\tfrac1n+\tfrac{(x-\bar x)^2}{S_{xx}}$ : il dubbio sulla retta, minimo sopra la media delle $x$; da solo dà la fascia stretta
[d] $1$ : la varietà di un singolo dato attorno alla retta; aggiunta, dà la fascia larga
:::

**C'è davvero un legame?** Con $\beta_1=0$ il rapporto $t=\tfrac{b_1}{\operatorname{es}(b_1)}$ segue la legge di Student con $n-2$ gradi. Per il geyser $t=\tfrac{11{,}03}{0{,}755}\approx 14{,}6$: nessun dubbio. L'intervallo dice di più: ogni minuto di eruzione porta da $9{,}5$ a $12{,}6$ minuti di attesa.

**Fuori dai dati.** Le fasce si allargano con $(x-\bar x)^2$ e continuano a supporre che la retta prosegua dritta. Un'eruzione di otto minuti, mai vista, avrebbe un'attesa prevista di $121\pm 13$ minuti: una precisione che riguarda la formula, e nessuno sa se riguarda il geyser.

::: approfondimento Variazioni di Old Faithful nel tempo
I ranger di Yellowstone annunciano davvero l'ora della prossima eruzione guardando quanto è durata l'ultima. La loro regola è cambiata nel tempo. Alla fine degli anni trenta l'intervallo medio era di circa $66$ minuti; oggi supera i novanta. I terremoti della zona hanno modificato i condotti sotterranei e il geyser si è adattato. La retta calcolata su dati degli anni ottanta è ancora la migliore per quel periodo di osservazione, e sbaglia di molto per un visitatore di oggi. L'intervallo di previsione vale finché vale il modello, e il modello ha una data di scadenza che nessuna formula stampa.
:::

## Le dimostrazioni {#dimostrazione}

**L'errore della pendenza.** Si scrive $b_1=\sum_ic_iy_i$ con $c_i=\tfrac{x_i-\bar x}{S_{xx}}$. Poiché $\sum c_i=0$ e $\sum c_ix_i=1$, si ha $E(b_1)=\beta_1$: la pendenza è centrata. La varianza è $\sigma^2\sum c_i^2=\tfrac{\sigma^2}{S_{xx}}$. $\square$

**L'errore dell'altezza.** La retta passa per $(\bar x,\bar y)$, quindi in $x$ vale $\bar y+b_1(x-\bar x)$. $\operatorname{Cov}(\bar y,b_1)=\tfrac{\sigma^2}n\sum c_i=0$, e le due varianze si sommano: $\sigma^2\left(\tfrac1n+\tfrac{(x-\bar x)^2}{S_{xx}}\right)$. $\square$

**Un dato nuovo.** Il suo scarto $\varepsilon$ è indipendente dai dati usati per la retta e porta un altro $\sigma^2$: la varianza dell'errore di previsione è $\sigma^2\left(1+\tfrac1n+\tfrac{(x-\bar x)^2}{S_{xx}}\right)$. $\square$

## Esempi svolti {#esempi}

::: esempio Retta dei minimi quadrati per cinque punti
I punti sono $(1,2),(2,4),(3,5),(4,4),(5,5)$. Trovare la retta e l'intervallo al $95\%$ per la pendenza, con $t_3=3{,}18$.

**La retta.** $\bar x=3$, $\bar y=4$, $S_{xx}=10$, somma dei prodotti $6$: $b_1=0{,}6$, $b_0=2{,}2$.

**I residui.** $-0{,}8;\ 0{,}6;\ 1{,}0;\ -0{,}6;\ -0{,}2$. I quadrati sommano $2{,}4$, e $s=\sqrt{\tfrac{2{,}4}3}\approx 0{,}89$.

**L'intervallo.** $\operatorname{es}=\tfrac{0{,}89}{\sqrt{10}}\approx 0{,}28$: $0{,}6\pm 0{,}9$, da $-0{,}3$ a $1{,}5$. Con cinque punti una pendenza che all'occhio pare evidente è compatibile con zero.
:::

::: esempio Previsioni con incertezza
Dopo un'eruzione di due minuti, e dopo una di quattro e mezzo, quando conviene essere pronti?

**Due minuti.** $33{,}2+22{,}1=55{,}3$, con fascia larga $\pm 11{,}3$: fra $44$ e $67$ minuti.

**Quattro e mezzo.** $82{,}8\pm 11{,}2$: fra $72$ e $94$ minuti.

**La lettura.** I due intervalli non si toccano. Senza guardare la durata si potrebbe dire soltanto «fra $42$ e $97$», con la deviazione complessiva di $13{,}7$ minuti.
:::

Il programma genera diecimila campioni da una retta nota, con le stesse $x$, e controlla le due formule: la deviazione delle pendenze e la riuscita degli intervalli.

```python Diecimila rette
import random
from math import sqrt
from statistics import stdev

random.seed(12)
x = list(range(1, 11))
m = sum(x) / 10
Sxx = sum((v - m) ** 2 for v in x)
pendenze, prese = [], 0
for _ in range(10000):
    y = [2 + 0.8 * v + random.gauss(0, 1.5) for v in x]
    b = sum((v - m) * w for v, w in zip(x, y)) / Sxx
    a = sum(y) / 10 - b * m
    s = sqrt(sum((w - a - b * v) ** 2 for v, w in zip(x, y)) / 8)
    pendenze.append(b)
    prese += abs(b - 0.8) <= 2.306 * s / sqrt(Sxx)
print("formula", f"{1.5 / sqrt(Sxx):.4f}")
print("trovata", f"{stdev(pendenze):.4f}")
print("intervalli riusciti", f"{prese / 10000:.3f}")
>>> uscita
formula 0.1651
trovata 0.1632
intervalli riusciti 0.954
```

Il numero $2{,}306$ è il moltiplicatore di Student con otto gradi di libertà, dieci dati meno due.

## Gli errori tipici {#errori}

::: errore Fascia della media usata per previsioni
Un grafico con la retta e una sottile striscia attorno fa pensare che i nuovi dati cadranno lì. Quella striscia riguarda la media. Per un singolo caso serve la fascia larga.
:::

::: errore Estrapolazione della retta
Una pianta che cresce due centimetri al giorno per un mese arriverebbe a sette metri in un anno. Fuori dall'intervallo delle $x$ osservate il modello è un'ipotesi priva di dati.
:::

::: errore Pendenza confusa con forza del legame
La pendenza dipende dalle unità: in secondi sarebbe sessanta volte più piccola. Quanto il legame sia sicuro lo dice il rapporto fra la pendenza e il suo errore.
:::

## Esercizi {#esercizi}

::: esercizio Interpretazione di una retta stimata [base]
Per $27$ appartamenti, prezzo in migliaia di euro $=40+2{,}8\times$ superficie in metri quadri, con errore standard della pendenza $0{,}35$ e $t_{25}=2{,}06$. Trova l'intervallo per la pendenza e spiegala in parole.
>>> soluzione
**L'intervallo.** $2{,}8\pm 0{,}72$: da $2{,}1$ a $3{,}5$.
---
**In parole.** Fra due appartamenti che differiscono di un metro quadro, il prezzo medio differisce di una cifra fra $2100$ e $3500$ euro.
:::

::: esercizio Progetto delle misure per una pendenza [base]
Puoi fare quattro misure per stimare una pendenza, con $x$ fra $0$ e $10$. Confronta $S_{xx}$ per le scelte $4,5,5,6$; $0,3,7,10$; $0,0,10,10$. Quale dà l'errore più piccolo, e che cosa nasconde?
>>> soluzione
**I valori.** $2$; $58$; $100$.
---
**La migliore.** La terza: errore sette volte più piccolo della prima, $\sqrt{50}\approx 7{,}1$.
---
**Il rovescio.** Con due soli valori di $x$ una curva passa inosservata. La seconda è un compromesso ragionevole.
:::

::: esercizio Calcolo delle due fasce [medio]
Per i cinque punti dell'esempio calcola al $95\%$ la fascia della media e quella di un dato nuovo in $x=3$ e in $x=5$.
>>> soluzione
**In $x=3$.** Sotto la radice $\tfrac15+0$: media $4\pm 3{,}18\cdot 0{,}894\cdot 0{,}447\approx 4\pm 1{,}27$. Con l'uno: $\sqrt{1{,}2}$, $4\pm 3{,}12$.
---
**In $x=5$.** $\tfrac15+\tfrac4{10}=0{,}6$: media $5{,}2\pm 2{,}20$, dato nuovo $5{,}2\pm 3{,}60$.
:::

::: esercizio Relazione fra statistica $t$ e correlazione [medio]
Mostra che $t=\tfrac{b_1}{\operatorname{es}(b_1)}=\tfrac{r\sqrt{n-2}}{\sqrt{1-r^2}}$, con $r$ la correlazione. Verificalo per i cinque punti, con $r^2=0{,}6$.
>>> soluzione
**I due pezzi.** $b_1=r\sqrt{\tfrac{S_{yy}}{S_{xx}}}$ e $\sum e_i^2=(1-r^2)S_{yy}$, quindi $s=\sqrt{\tfrac{(1-r^2)S_{yy}}{n-2}}$.
---
**Il rapporto.** $\dfrac{b_1\sqrt{S_{xx}}}s=\dfrac{r\sqrt{S_{yy}}\sqrt{n-2}}{\sqrt{(1-r^2)S_{yy}}}$, e $S_{yy}$ si semplifica.
---
**I numeri.** $\sqrt{\tfrac{0{,}6\cdot 3}{0{,}4}}\approx 2{,}12$, uguale a $\tfrac{0{,}6}{0{,}283}$.
:::

::: esercizio Regressione inversa [avanzato]
Con i dati del geyser si vuole stimare quanto era durata l'eruzione sapendo che l'attesa è stata di $80$ minuti. Un compagno risolve $80=33{,}2+11{,}0\,x$; un altro calcola la retta di $x$ su $y$. Con $r^2=0{,}849$, quale pendenza ha la seconda, scritta come $y$ in funzione di $x$? Quale serve qui?
>>> soluzione
**Le due pendenze.** Quella di $x$ su $y$ è $b'=\tfrac{r\,s_x}{s_y}$, quindi $b_1\,b'=r^2$. Disegnata nello stesso piano ha pendenza $\tfrac1{b'}=\tfrac{b_1}{r^2}\approx 13{,}0$.
---
**Quale usare.** Per prevedere $x$ da $y$ in casi simili a quelli osservati serve la seconda: rende minimi gli scarti di $x$. La prima, letta al contrario, esagera le deviazioni dalla media.
---
**I numeri.** Con $\bar x=3{,}30$ e $\bar y=69{,}55$: $3{,}30+\tfrac{10{,}45}{13{,}0}\approx 4{,}10$ minuti, contro $4{,}24$ del primo metodo.
:::

## Hai capito? {#domande}

::: domanda Ampiezza delle fasce e numerosità
Raccogliendo quattrocento eruzioni, che cosa accade alle due fasce attorno alla retta?
( ) Si stringono entrambe di circa tre volte. | La larga contiene l'uno sotto radice, che resta.
(x) La stretta diventa circa tre volte più sottile, la larga quasi non cambia. | La varietà delle singole attese appartiene al geyser.
( ) Nessuna cambia: la pendenza è già certa. | Certo è il segno; il valore si precisa ancora.
:::

::: domanda Intervallo di una pendenza che contiene zero
La pendenza è $0{,}9$ con intervallo $[-0{,}1;\ 1{,}9]$. Che cosa si scrive?
(x) «I dati suggeriscono una crescita e sono compatibili anche con nessuna; servono altre osservazioni.» | Dice insieme la stima e quanto è incerta.
( ) «$y$ cresce di $0{,}9$ per unità di $x$.» | Tace un dubbio grande quanto la stima.
( ) «Fra $x$ e $y$ manca ogni legame.» | L'intervallo ammette anche legami forti.
:::

::: domanda Punto di massima precisione della retta
Perché la fascia della media è più stretta sopra $\bar x$?
(x) Lì un errore sulla pendenza non sposta la retta. | La retta passa sempre per $(\bar x,\bar y)$ e ruota attorno a quel punto.
( ) Lì i residui sono più piccoli. | Il modello suppone la stessa dispersione ovunque.
( ) Lì ci sono più dati. | Nel caso del geyser vicino alla media ce ne sono pochi, e la fascia è stretta lo stesso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La pendenza è una stima con errore $\tfrac s{\sqrt{S_{xx}}}$: conta quanto sono sparse le $x$.
- Due fasce: la stretta per la media, la larga per un singolo dato.
- La fascia si apre lontano dalla media delle $x$.
- Oltre i dati le formule continuano a dare numeri, e il modello smette di garantirli.
:::

**Prima di questa lezione**: [Regressione, taratura, incertezza](unit:ortogonalita-e-minimi-quadrati-4); [Distribuzione t di Student](unit:intervalli-di-confidenza-2).

**Dopo questa lezione**: [Il modello lineare](unit:regressione-2).

**Per approfondire**: D. A. Freedman, R. Pisani e R. Purves, *Statistics*, i capitoli da 10 a 12; A. Azzalini e A. W. Bowman, «A Look at Some Data on the Old Faithful Geyser», *Applied Statistics*, 1990.
