---
unit: metodi-kernel-4
titolo: Processi gaussiani
sottotitolo: Una curva e la fascia di ciò che ignora
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stima di un giacimento da poche misure
Una perforazione costa una fortuna. Ne hai fatte quattro lungo una linea di dieci chilometri, e in ognuna hai misurato il tenore del minerale. Vuoi stimarlo in ogni altro punto, e soprattutto sapere **quanto fidarti** della stima. Dove conviene la quinta perforazione?
:::

Una curva che passa per i quattro punti risponde alla prima domanda e tace sulla seconda. Vicino a una perforazione si sa molto, a tre chilometri quasi nulla: un buon metodo deve dirlo da solo.

## L'idea in parole {#idea}

::: idea Tutte le curve possibili
Immagina di disegnare migliaia di curve lisce, a caso. Poi arrivano le misure, e cancelli tutte quelle che non passano abbastanza vicino ai punti. Le superstiti stanno strette l'una all'altra dove ci sono dati, e si aprono a ventaglio dove i dati mancano. La loro media è la previsione. La larghezza del ventaglio è l'incertezza.
:::

L'analogia ha due limiti.

- Nessuno disegna davvero le curve. Una formula dà media e larghezza del ventaglio in un colpo solo.
- Il ventaglio dipende da quali curve si erano immaginate all'inizio. Se la realtà è più ruvida, la fascia è troppo stretta.

## L'esperimento guidato {#esperimento}

::: previsione Incertezza e distanza dai dati
Le misure sono in $1$, $2$, $3{,}4$ e $7$. In quale di questi punti la previsione è più incerta?
( ) In $2{,}5$, fra due misure.
( ) In $5$, a metà del vuoto più grande.
(x) In $10$, a tre chilometri dall'ultima misura.
( ) È uguale ovunque: gli strumenti sono gli stessi.
>>> esito
In $2{,}5$ si legge $0{,}86\pm0{,}39$, in $5$ si legge $0{,}14\pm2{,}00$. In $10$ la previsione è tornata quasi a zero, e la fascia di $\pm2{,}35$ è quella di partenza: lì le misure hanno insegnato pochissimo.
:::

::: laboratorio margine
{"vista":"gauss"}
---
Tocca il disegno per aggiungere una misura dove la fascia è più larga. Poi cambia la distanza a cui due punti si somigliano, e chiedi la più credibile.
:::

## Il formalismo {#formalismo}

Un **processo gaussiano** è una legge di probabilità sulle funzioni: i valori in un numero qualunque di punti seguono insieme una normale. La media di partenza è zero, e la covarianza la dà un kernel.

::: lettura Il kernel come covarianza
{"w":412,"h":228,"items":[{"t":"line","p":[56,176,400.4,176],"c":"muted","w":1.4},{"t":"line","p":[56,176,56,23.7],"c":"muted","w":1.4},{"t":"poly","pts":[[56.0,40.0],[61.6,40.3],[67.2,41.2],[72.8,42.7],[78.4,44.8],[84.0,47.3],[89.6,50.5],[95.2,54.0],[100.8,58.0],[106.4,62.4],[112.0,67.1],[117.6,72.1],[123.2,77.2],[128.8,82.6],[134.4,88.0],[140.0,93.5],[145.6,99.0],[151.2,104.4],[156.8,109.8],[162.4,115.0],[168.0,120.1],[173.6,125.0],[179.2,129.6],[184.8,134.0],[190.4,138.2],[196.0,142.1],[201.6,145.7],[207.2,149.1],[212.8,152.2],[218.4,155.0],[224.0,157.6],[229.6,159.9],[235.2,162.0],[240.8,163.9],[246.4,165.6],[252.0,167.1],[257.6,168.4],[263.2,169.5],[268.8,170.5],[274.4,171.4],[280.0,172.1],[285.6,172.8],[291.2,173.3],[296.8,173.8],[302.4,174.2],[308.0,174.5],[313.6,174.8],[319.2,175.0],[324.8,175.2],[330.4,175.3],[336.0,175.5],[341.6,175.6],[347.2,175.7],[352.8,175.7],[358.4,175.8],[364.0,175.8],[369.6,175.9],[375.2,175.9],[380.8,175.9],[386.4,175.9],[392.0,176.0]],"c":"force","w":3.6},{"t":"line","p":[56,40,170,40],"c":"force2","w":1.8,"dash":true,"parte":"a"},{"t":"text","p":[48,46],"s":"a²","size":18,"c":"force2","a":"end","parte":"a"},{"t":"line","p":[140,176,140,93.5],"c":"accent","w":2,"dash":true,"parte":"l"},{"t":"circle","p":[140,93.5,6],"c":"accent","parte":"l"},{"t":"text","p":[152,91.5],"s":"0,61 a²","size":16,"c":"accent","a":"start","parte":"l"},{"t":"text","p":[140,197],"s":"ℓ","size":18,"c":"accent","parte":"l"},{"t":"text","p":[224,197],"s":"2ℓ","size":15,"c":"muted"},{"t":"text","p":[308,197],"s":"3ℓ","size":15,"c":"muted"},{"t":"text","p":[316.4,154.2],"s":"quasi estranei","size":15,"c":"muted"},{"t":"text","p":[230,220],"s":"distanza fra i due punti","size":14,"c":"muted"}]}
---
A distanza $\ell$ la covarianza è scesa al $61\%$ di $a^2$, a distanza $3\ell$ all'$1\%$.

$$\operatorname{Cov}\big(f(x),f(x')\big)=K(x,x')=\parte{a}{a^2}\,e^{-\frac{(x-x')^2}{2\,\parte{l}{\ell^2}}}$$

[a] ampiezza : di quanto le curve si allontanano dalla media, prima di vedere i dati
[l] lunghezza : la distanza oltre la quale due valori smettono di somigliarsi
:::

Le misure sono $y_i=f(x_i)+\varepsilon_i$, con rumore di deviazione $s$. Sia $K$ la tabella dei kernel fra i dati, e $k$ la colonna dei kernel fra i dati e il punto nuovo $x$.

::: legge Previsione e incertezza
$$m(x)=k^{\mathsf T}(K+s^2I)^{-1}y,\qquad v(x)=K(x,x)-k^{\mathsf T}(K+s^2I)^{-1}k$$
:::

La prima formula è una somma di campane, una per dato: la stessa della regressione con i kernel, con $\lambda=s^2$. La seconda parte dall'incertezza iniziale $a^2$ e toglie ciò che i dati hanno insegnato. Contiene **dove** si è misurato e ignora i valori trovati: si può progettare una campagna di misure prima di cominciarla.

**Scegliere $\ell$, $a$, $s$.** Per ogni scelta si calcola la probabilità che il modello assegna ai dati osservati, la **credibilità**:

$$\ln p(y)=-\tfrac12y^{\mathsf T}(K+s^2I)^{-1}y-\tfrac12\ln\det(K+s^2I)-\tfrac n2\ln2\pi.$$

Il primo termine premia chi si adatta ai dati, il secondo punisce i modelli capaci di adattarsi a tutto. Il freno è compreso nel prezzo. Per le quattro perforazioni la lunghezza più credibile è $1{,}8$ chilometri.

| lunghezza | previsione in $5$ | logaritmo della credibilità |
|---|---|---|
| $0{,}3$ | $0{,}00\pm2{,}35$ | $-5{,}30$ |
| $1{,}2$ | $0{,}14\pm2{,}00$ | $-4{,}88$ |
| $1{,}8$ | $0{,}23\pm1{,}07$ | $-4{,}65$ |
| $5$ | $0{,}66\pm0{,}21$ | $-19{,}8$ |

La credibilità ha una lettura semplice. Un modello che ammette curve di ogni genere distribuisce la sua probabilità su moltissimi esiti, e a ciascuno ne tocca poca. Uno rigido la concentra su pochi, e rischia di avere puntato altrove. Vince chi aveva previsto dati come questi, con il minimo di libertà necessario. **Il prezzo.** Bisogna risolvere un sistema con $n$ equazioni: il lavoro cresce come $n^3$. Con mille dati è un attimo, con centomila servono approssimazioni.

::: approfondimento Danie Krige e il kriging
Nel $1951$ Danie Krige, ingegnere minerario, studiò come stimare il tenore d'oro dei giacimenti del Witwatersrand da pochi campioni, tenendo conto di quanto campioni vicini si somigliano. Il matematico francese Georges Matheron ne fece una teoria e in suo onore la chiamò *krigeage*. Le stesse formule, riscoperte da chi studiava l'apprendimento automatico, oggi guidano esperimenti: un programma sceglie la prossima lega, o le prossime impostazioni di un modello, dove la previsione è promettente oppure molto incerta. Si chiama ottimizzazione bayesiana.
:::

## Le dimostrazioni {#dimostrazione}

**Con una misura sola.** Siano $f$ e $y$ normali a media zero, con varianze $A$ e $B$ e covarianza $c$. La variabile $u=f-\tfrac cBy$ ha covarianza $c-\tfrac cBB=0$ con $y$, quindi ne è indipendente. Allora, noto $y$, $f=\tfrac cBy+u$ ha media $\tfrac cBy$ e varianza $A-\tfrac{c^2}B$. $\square$

**Con molte misure.** Lo stesso argomento con $u=f-k^{\mathsf T}M^{-1}y$, dove $M=K+s^2I$ è la covarianza di $y$. Si ha $\operatorname{Cov}(u,y)=k^{\mathsf T}-k^{\mathsf T}M^{-1}M=0$, e la varianza di $u$ è

$$K(x,x)-2k^{\mathsf T}M^{-1}k+k^{\mathsf T}M^{-1}MM^{-1}k=K(x,x)-k^{\mathsf T}M^{-1}k.\qquad\square$$

**Misurare non fa mai aumentare l'incertezza.** Poiché $M^{-1}$ è definita positiva, il termine tolto è $\ge0$. Aggiungendo una misura si condiziona ancora, e per lo stesso motivo la varianza scende o resta uguale. $\square$

## Esempi svolti {#esempi}

::: esempio Previsione da una sola misura
Con $a=1$, $\ell=1$ e strumento perfetto, si misura $y=2$ in $x=0$. Che cosa si prevede in $x=1$? E se lo strumento ha rumore $s=0{,}5$?

**Strumento perfetto.** $k=e^{-0{,}5}\approx 0{,}607$: media $1{,}21$, varianza $1-0{,}368=0{,}632$, deviazione $0{,}80$.

**Con rumore.** $B=1{,}25$: media $\tfrac{0{,}607}{1{,}25}\cdot2\approx 0{,}97$, varianza $1-\tfrac{0{,}368}{1{,}25}\approx 0{,}706$, deviazione $0{,}84$.

**La lettura.** Un dato meno sicuro sposta di meno la previsione e lascia più incertezza.
:::

::: esempio Scelta della misura successiva
Con quattro misure in $1$, $2$, $3{,}4$, $7$, $\ell=1{,}2$ e $a=1{,}2$, la deviazione è massima ai bordi lontani: in $10$ vale $1{,}20$. Conviene misurare proprio lì?

**Il conto.** Si prova ogni posizione e si calcola la varianza media che resterebbe su tutta la linea. Oggi è $0{,}51$. Con la quinta misura in $10$ scende a $0{,}35$, in $9$ a $0{,}28$, in $5$ a $0{,}34$.

**La lettura.** Un punto un po' più interno illumina entrambi i lati. E si è deciso senza conoscere il valore che si troverà.
:::

::: esempio Lunghezza di scala eccessiva
Con $\ell=5$ la previsione in $5$ è $0{,}66\pm0{,}21$, una fascia strettissima. È la migliore?

**La credibilità.** Il logaritmo è $-19{,}8$ contro $-4{,}65$: i dati sono circa $e^{15}$, tre milioni di volte meno probabili.

**La lettura.** Curve così lisce non riescono a salire da $-0{,}6$ a $1{,}1$ in due chilometri e mezzo. La fascia è stretta perché il modello è sbagliato, e lui non lo sa.
:::

```python Un processo gaussiano intero
from math import exp, log, pi, sqrt

x, y = [1, 2, 3.4, 7], [-0.6, 0.4, 1.1, -0.9]
a, s = 1.2, 0.1

def prepara(lunga):
    K = lambda u, v: a * a * exp(-((u - v) ** 2) / (2 * lunga ** 2))
    L = [[0.0] * len(x) for _ in x]
    for i in range(len(x)):
        for j in range(i + 1):
            r = K(x[i], x[j]) + (s * s if i == j else 0) - sum(L[i][k] * L[j][k] for k in range(j))
            L[i][j] = sqrt(r) if i == j else r / L[j][j]
    return K, L

def avanti(L, b):
    z = []
    for i, r in enumerate(L):
        z.append((b[i] - sum(r[k] * z[k] for k in range(i))) / r[i])
    return z

for lunga in (0.3, 1.2, 1.8, 5):
    K, L = prepara(lunga)
    u = avanti(L, y)
    credibile = -sum(v * v for v in u) / 2 - sum(log(L[i][i]) for i in range(4)) - 2 * log(2 * pi)
    riga = []
    for p in (2.5, 5, 10):
        z = avanti(L, [K(v, p) for v in x])
        m, d = sum(b * c for b, c in zip(z, u)), sqrt(a * a - sum(b * b for b in z))
        riga.append(f"{m:5.2f} +- {1.96 * d:.2f}")
    print(lunga, f"{credibile:7.2f}  ", "  ".join(riga))
>>> uscita
0.3   -5.30    0.11 +- 2.28   0.00 +- 2.35  -0.00 +- 2.35
1.2   -4.88    0.86 +- 0.39   0.14 +- 2.00  -0.04 +- 2.35
1.8   -4.65    0.80 +- 0.22   0.23 +- 1.07  -0.25 +- 2.28
5  -19.80    0.63 +- 0.13   0.66 +- 0.21  -3.03 +- 0.91
```

Con $K+s^2I=LL^{\mathsf T}$ media e varianza diventano prodotti di colonne risolte «in avanti», una riga alla volta. È il modo in cui si calcolano davvero. Nell'ultima riga il modello troppo liscio, in $10$, prolunga la discesa fino a $-3$ e si dichiara sicuro: la credibilità lo aveva già smascherato, senza bisogno di perforare lì.

## Gli errori tipici {#errori}

::: errore Media a priori trascurata
Lontano dai dati la previsione torna a zero. Se si prevedono temperature intorno a $15$ gradi, prima si toglie la media, o una tendenza, e alla fine la si rimette.
:::

::: errore Incertezza sulla funzione e rumore di misura
$v(x)$ riguarda la funzione $f$, e cala con i dati. Una misura futura avrà in più il rumore dello strumento, varianza $v(x)+s^2$, che nessuna quantità di dati elimina.
:::

::: errore Fascia intesa come garanzia
Il $95\%$ vale se il kernel descrive bene la realtà. Si controlla lasciando fuori alcune misure e contando quante cadono nella fascia.
:::

## Esercizi {#esercizi}

::: esercizio Previsione a una distanza assegnata [base]
Con $a=2$ e strumento perfetto si misura $y=3$. Che cosa si prevede a distanza $\ell$, e con quale deviazione? E a distanza $3\ell$?
>>> soluzione
**A distanza $\ell$.** Il rapporto $k/a^2$ è $e^{-0{,}5}\approx 0{,}607$: media $1{,}82$, varianza $4(1-0{,}368)=2{,}53$, deviazione $1{,}59$.
---
**A distanza $3\ell$.** $e^{-4{,}5}\approx 0{,}011$: media $0{,}03$, deviazione $2{,}00$. È come non aver misurato.
:::

::: esercizio Intervalli per la funzione e per una misura [base]
In un punto la previsione è $12$ con deviazione $1{,}5$ e il rumore dello strumento è $2$. Dai l'intervallo al $95\%$ per la funzione e quello per una nuova misura.
>>> soluzione
**La funzione.** $12\pm1{,}96\cdot1{,}5=12\pm2{,}94$.
---
**La misura.** La deviazione è $\sqrt{1{,}5^2+2^2}=2{,}5$: $12\pm4{,}9$.
:::

::: esercizio Misure ripetute nello stesso punto [medio]
Nello stesso punto si misura $n$ volte, con $a=1$ e rumore $s$. Mostra che la previsione lì è $\tfrac n{n+s^2}\bar y$, con varianza $\tfrac{s^2}{n+s^2}$. Calcola per $s=0{,}5$, con $n=1$ e $n=2$.
>>> soluzione
**Il conto.** La media delle misure $\bar y$ ha varianza $1+\tfrac{s^2}n$ e covarianza $1$ con $f$. Con la formula per una misura: media $\tfrac{\bar y}{1+s^2/n}$, varianza $1-\tfrac1{1+s^2/n}$.
---
**I numeri.** $n=1$: $0{,}8\,\bar y$ e $0{,}2$. $n=2$: $0{,}889\,\bar y$ e $0{,}111$.
:::

::: esercizio Progetto sequenziale delle misure [medio]
Hai misure in $0$ e in $4$, con $\ell=1$, $a=1$, strumento perfetto. Dove, fra $0$ e $4$, la varianza è maggiore, e quanto vale circa? Perché per rispondere bastano le posizioni?
>>> soluzione
**Nel mezzo.** In $x=2$ i due kernel valgono $e^{-2}\approx 0{,}135$, e le misure sono quasi indipendenti fra loro ($e^{-8}$): $v\approx1-2\cdot0{,}0183\approx 0{,}96$.
---
**Il motivo.** In $v(x)=K(x,x)-k^{\mathsf T}M^{-1}k$ i valori $y$ non compaiono.
:::

::: esercizio Equivalenza con la regressione ridge a kernel [avanzato]
Cerca $f(x)=\sum_ic_iK(x_i,x)$ che rende minimo $\sum_i(y_i-f(x_i))^2+\lambda\,c^{\mathsf T}Kc$. Mostra che si ritrova la media del processo gaussiano, con $\lambda=s^2$. Che cosa manca, in questa strada?
>>> soluzione
**In matrici.** $\lVert y-Kc\rVert^2+\lambda c^{\mathsf T}Kc$ ha gradiente $-2K(y-Kc)+2\lambda Kc$.
---
**Il minimo.** Si annulla per $(K+\lambda I)c=y$, quindi $f(x)=k^{\mathsf T}(K+\lambda I)^{-1}y$.
---
**Che cosa manca.** La fascia di incertezza, e la credibilità con cui scegliere $\ell$. Il freno $\lambda$ qui è una manopola; nel processo gaussiano è la varianza dello strumento.
:::

## Hai capito? {#domande}

::: domanda Aggiornamento dopo un valore sorprendente
La quinta perforazione trova un tenore molto più alto del previsto. Tenendo fissi $\ell$, $a$ e $s$, che cosa succede lì alla fascia di incertezza, rispetto a prima di perforare?
(x) Si stringe come con qualunque altro valore. | Conta dove si è misurato. Il valore sposta la media.
( ) Resta uguale. | Una misura in più toglie incertezza lì intorno.
( ) Si allarga: il modello ora sa di essersi sbagliato. | La formula della varianza ignora i valori. A segnalare la sorpresa è la credibilità.
:::

::: domanda Previsione lontano dai dati
Chiedi al modello il tenore a cento chilometri dall'ultima perforazione. Che cosa risponde?
( ) Un valore enorme, come un polinomio di grado alto. | Una somma di campane lontane vale quasi zero.
(x) La media di partenza, con l'incertezza di partenza. | Lì i dati non dicono nulla, e il modello lo ammette.
( ) Prolunga la tendenza degli ultimi punti. | Così farebbe una retta. Con questo kernel l'influenza dei dati svanisce.
:::

::: domanda Confronto fra due modelli
Il modello A dà $0{,}2\pm0{,}4$ e credibilità $-20$; il modello B dà $0{,}2\pm1{,}6$ e credibilità $-5$. Quale usi per decidere se investire?
( ) Uno qualunque: la previsione è la stessa. | Cambia il rischio: con B il valore vero può essere molto diverso.
(x) B, perché i dati lo rendono molto più credibile. | Quindici unità di logaritmo sono un fattore di circa tre milioni.
( ) A, perché è più preciso. | Una fascia stretta vale quanto le ipotesi che la producono, e i dati le smentiscono.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un processo gaussiano prevede con una media e una fascia, larga dove mancano i dati.
- Il kernel dice quanto due valori si somigliano secondo la distanza.
- L'incertezza dipende da dove si misura e ignora i valori trovati: le misure si progettano prima.
- Lunghezza, ampiezza e rumore si scelgono con la credibilità, che contiene già il freno.
:::

**Prima di questa lezione**: [Il trucco del kernel](unit:metodi-kernel-2); [Somme, previsione, media condizionata](unit:variabili-congiunte-3).

**Dopo questa lezione**: [Variabilità interna ed esterna ai gruppi](unit:raggruppamento-1); [Kernel quantistici](unit:apprendimento-automatico-quantistico-2).

**Per approfondire**: C. E. Rasmussen, C. K. I. Williams, *Gaussian Processes for Machine Learning*, 2006, disponibile in rete; D. G. Krige, «A Statistical Approach to Some Basic Mine Valuation Problems on the Witwatersrand», 1951.
