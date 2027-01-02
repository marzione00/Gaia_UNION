---
unit: intervalli-di-confidenza-2
titolo: Distribuzione t di Student
sottotitolo: Quando anche la larghezza della rete va indovinata
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Copertura con deviazione stimata
Per il tragitto delle otto mattine la formula chiede $\sigma$, la deviazione vera, e nessuno la conosce. Viene spontaneo metterci quella del campione, $s=3{,}1$ minuti, e tenere il moltiplicatore $1{,}96$. Con quattro dati soli, però, una rete costruita così prende il palo $85$ volte su cento, invece di $95$. Dove si perdono le altre dieci?
:::

Nel campione è incerta la media, ed è incerta anche la deviazione. Quando per caso i quattro dati sono vicini fra loro, $s$ è piccola, la rete viene stretta, e la media può essere lontana. Serve un moltiplicatore più grande, che tenga conto del secondo dubbio.

## L'idea in parole {#idea}

::: idea Un metro di gomma
Con $\sigma$ nota si misura la distanza fra $\bar x$ e $\mu$ con un metro rigido. Con $s$ al suo posto il metro è di gomma: a volte si accorcia, e la stessa distanza sembra enorme. Le distanze misurate così hanno una legge con code più pesanti della campana. Più dati si hanno, più la gomma si irrigidisce.
:::

Così un sarto che prende le misure con un nastro nuovo ogni volta, un po' più lungo o più corto, lascia un margine di stoffa. Il margine dipende da quanto si fida del nastro.

L'analogia ha due limiti.

- Il sarto potrebbe controllare il nastro contro un metro campione. Qui il nastro e la cosa misurata vengono dagli stessi dati.
- L'errore del nastro e quello della misura potrebbero essere legati. Per dati a campana $\bar x$ e $s$ sono indipendenti, ed è questa fortuna a rendere semplice il calcolo.

## L'esperimento guidato {#esperimento}

::: previsione Moltiplicatore per campioni piccoli
Con quattro dati, per riavere il $95\%$, quale moltiplicatore deve prendere il posto di $1{,}96$?
( ) Circa $2{,}0$: la differenza è un dettaglio.
(x) Circa $3{,}2$.
( ) Circa $12{,}7$.
( ) Dipende da $\sigma$.
>>> esito
Il moltiplicatore è $3{,}18$, più di una volta e mezza quello della campana. Con due dati soli sarebbe $12{,}7$; con venti $2{,}09$; con cento $1{,}98$. Dipende soltanto dal numero dei dati: la deviazione vera è sparita dal conto, ed è proprio ciò che lo rende utilizzabile.
:::

::: laboratorio intervalli
{"vista":"reti","scelte":[{"nome":"Quattro dati, moltiplicatore 1,96","n":4,"moltiplicatore":"campana","forma":"campana"},{"nome":"Quattro dati, Student","n":4,"moltiplicatore":"student","forma":"campana"},{"nome":"Dieci dati molto storti, Student","n":10,"moltiplicatore":"student","forma":"storta"}],"livello":0.95}
---
Lancia le reti del primo esempio e conta i fallimenti, poi quelle del secondo. Nel primo guarda le reti che mancano: sono di solito larghe o strette? Il terzo esempio usa dati molto asimmetrici: da quale parte falliscono le reti?
:::

Le reti che mancano sono quasi sempre strette: campioni con dati ravvicinati, che danno un'impressione di precisione. Con dati molto storti nemmeno Student mantiene la promessa per intero: con dieci dati riesce $90$ volte su cento, con trenta $93$, con cento $94$.

## Il formalismo {#formalismo}

::: definizione Distribuzione t di Student
Se $X_1,\dots,X_n$ sono normali, la quantità $T=\dfrac{\bar X-\mu}{s/\sqrt n}$ ha una legge che dipende soltanto da $n$. Si chiama **legge di Student** con $n-1$ **gradi di libertà**. È simmetrica, ha code più pesanti della campana e si confonde con lei quando $n$ cresce.
:::

I gradi di libertà contano gli scarti davvero liberi: gli $n$ scarti dalla media hanno somma zero, quindi conoscendone $n-1$ l'ultimo è obbligato. $T$ è un pivot, e isolando $\mu$ si ottiene

$$\bar x\pm t_{n-1}\,\frac s{\sqrt n}.$$

::: lettura Quanto resta fuori da 1,96
{"w":430,"h":204,"items":[{"t":"line","p":[5,172,425,172],"c":"muted","w":1.6},{"t":"poly","pts":[[5,172],[5.0,170.4],[8.2,170.3],[11.4,170.2],[14.6,170.1],[17.8,170.0],[21.0,169.9],[24.2,169.8],[27.3,169.6],[30.5,169.5],[33.7,169.3],[36.9,169.1],[40.1,169.0],[43.3,168.8],[46.5,168.6],[49.7,168.3],[52.9,168.1],[56.1,167.8],[59.3,167.5],[62.5,167.2],[65.6,166.9],[68.8,166.5],[72.0,166.1],[75.2,165.7],[78.4,165.2],[81.6,164.7],[84.8,164.1],[88.0,163.5],[91.2,162.8],[94.4,162.1],[97.6,161.3],[100.8,160.4],[104.0,159.4],[107.1,158.3],[110.3,157.2],[113.5,155.9],[116.7,154.5],[119.9,153.0],[123.1,151.3],[126.3,149.4],[129.5,147.4],[132.7,145.1],[132.7,172]],"close":true,"fill":true,"c":"force2","parte":"o"},{"t":"poly","pts":[[297.3,172],[297.3,145.1],[300.5,147.4],[303.7,149.4],[306.9,151.3],[310.1,153.0],[313.3,154.5],[316.5,155.9],[319.7,157.2],[322.9,158.3],[326.0,159.4],[329.2,160.4],[332.4,161.3],[335.6,162.1],[338.8,162.8],[342.0,163.5],[345.2,164.1],[348.4,164.7],[351.6,165.2],[354.8,165.7],[358.0,166.1],[361.2,166.5],[364.4,166.9],[367.5,167.2],[370.7,167.5],[373.9,167.8],[377.1,168.1],[380.3,168.3],[383.5,168.6],[386.7,168.8],[389.9,169.0],[393.1,169.1],[396.3,169.3],[399.5,169.5],[402.7,169.6],[405.8,169.8],[409.0,169.9],[412.2,170.0],[415.4,170.1],[418.6,170.2],[421.8,170.3],[425.0,170.4],[425,172]],"close":true,"fill":true,"c":"force2","parte":"o"},{"t":"poly","pts":[[21.8,172.0],[28.2,172.0],[34.7,172.0],[41.1,172.0],[47.6,171.9],[54.0,171.9],[60.4,171.8],[66.9,171.7],[73.3,171.5],[79.8,171.2],[86.2,170.6],[92.6,169.8],[99.1,168.6],[105.5,166.9],[112.0,164.5],[118.4,161.2],[124.8,156.9],[131.3,151.2],[137.7,144.1],[144.2,135.4],[150.6,125.2],[157.0,113.5],[163.5,100.6],[169.9,86.8],[176.4,72.7],[182.8,59.0],[189.2,46.4],[195.7,35.6],[202.1,27.4],[208.6,22.2],[215.0,20.4],[221.4,22.2],[227.9,27.4],[234.3,35.6],[240.8,46.4],[247.2,59.0],[253.6,72.7],[260.1,86.8],[266.5,100.6],[273.0,113.5],[279.4,125.2],[285.8,135.4],[292.3,144.1],[298.7,151.2],[305.2,156.9],[311.6,161.2],[318.0,164.5],[324.5,166.9],[330.9,168.6],[337.4,169.8],[343.8,170.6],[350.2,171.2],[356.7,171.5],[363.1,171.7],[369.6,171.8],[376.0,171.9],[382.4,171.9],[388.9,172.0],[395.3,172.0],[401.8,172.0],[408.2,172.0]],"c":"force","w":2.6,"parte":"c"},{"t":"poly","pts":[[5.0,170.4],[12.0,170.2],[19.0,170.0],[26.0,169.7],[33.0,169.3],[40.0,169.0],[47.0,168.5],[54.0,168.0],[61.0,167.4],[68.0,166.6],[75.0,165.7],[82.0,164.6],[89.0,163.3],[96.0,161.7],[103.0,159.7],[110.0,157.3],[117.0,154.4],[124.0,150.8],[131.0,146.3],[138.0,140.9],[145.0,134.3],[152.0,126.4],[159.0,116.9],[166.0,105.9],[173.0,93.4],[180.0,79.9],[187.0,66.0],[194.0,53.0],[201.0,42.1],[208.0,34.9],[215.0,32.3],[222.0,34.9],[229.0,42.1],[236.0,53.0],[243.0,66.0],[250.0,79.9],[257.0,93.4],[264.0,105.9],[271.0,116.9],[278.0,126.4],[285.0,134.3],[292.0,140.9],[299.0,146.3],[306.0,150.8],[313.0,154.4],[320.0,157.3],[327.0,159.7],[334.0,161.7],[341.0,163.3],[348.0,164.6],[355.0,165.7],[362.0,166.6],[369.0,167.4],[376.0,168.0],[383.0,168.5],[390.0,169.0],[397.0,169.3],[404.0,169.7],[411.0,170.0],[418.0,170.2],[425.0,170.4]],"c":"force2","w":2.8,"parte":"s"},{"t":"line","p":[132.7,96,132.7,172],"c":"accent","w":2,"dash":true,"parte":"z"},{"t":"text","p":[132.7,192],"s":"−1,96","size":15,"c":"accent","parte":"z"},{"t":"line","p":[297.3,96,297.3,172],"c":"accent","w":2,"dash":true,"parte":"z"},{"t":"text","p":[297.3,192],"s":"1,96","size":15,"c":"accent","parte":"z"},{"t":"text","p":[254.9,34],"s":"campana","size":16,"c":"force","a":"start","parte":"c"},{"t":"text","p":[307.4,92],"s":"Student, n = 4","size":16,"c":"force2","a":"start","parte":"s"},{"t":"text","p":[378.8,136],"s":"7%","size":16,"c":"force2","parte":"o"},{"t":"text","p":[51.2,136],"s":"7%","size":16,"c":"force2","parte":"o"}]}
---
$$P\Big(|\parte{s}{T}|>\parte{z}{1{,}96}\Big)\approx\parte{o}{0{,}145}\qquad P\Big(|\parte{c}{Z}|>\parte{z}{1{,}96}\Big)=0{,}05$$

[c] $Z=\tfrac{\bar X-\mu}{\sigma/\sqrt n}$ : la distanza misurata con la deviazione vera
[s] $T=\tfrac{\bar X-\mu}{s/\sqrt n}$ : la distanza misurata con quella del campione, tre gradi di libertà
[z] $1{,}96$ : il moltiplicatore giusto per la campana
[o] $\text{code}$ : i campioni persi usando $1{,}96$ con quattro dati, il $7\%$ per parte
:::

| Dati $n$ | $t_{n-1}$ al $95\%$ | Riuscita usando $1{,}96$ |
|---|---|---|
| $2$ | $12{,}71$ | $70\%$ |
| $4$ | $3{,}18$ | $86\%$ |
| $8$ | $2{,}36$ | $91\%$ |
| $20$ | $2{,}09$ | $94\%$ |
| $100$ | $1{,}98$ | $95\%$ |

Con gli stessi dati si rispondono altre due domande.

::: definizione Intervalli per la deviazione e di previsione
Per dati normali $\dfrac{(n-1)s^2}{\sigma^2}$ segue la legge **chi quadro** con $n-1$ gradi di libertà: isolando $\sigma$ si ha un intervallo per la deviazione. Un'osservazione nuova cade con probabilità $95\%$ in $\bar x\pm t_{n-1}\,s\sqrt{1+\tfrac1n}$, l'**intervallo di previsione**.
:::

Per il tragitto: la durata media sta fra $28{,}4$ e $33{,}6$ minuti, il tragitto di domani fra $23{,}2$ e $38{,}8$. Chi deve prendere un treno guarda il secondo.

::: approfondimento William Gosset e la distribuzione $t$
William Gosset lavorava per la Guinness di Dublino e doveva giudicare orzo e malto da pochissime prove, perché ognuna costava un raccolto. I metodi dell'epoca erano pensati per centinaia di dati. Nel $1908$ pubblicò la legge che porta il suo pseudonimo: la fabbrica permetteva ai dipendenti di pubblicare soltanto sotto altro nome, e lui scelse «Student». Trovò la formula in parte per intuizione, e la controllò mescolando a mano tremila cartellini con le misure di altrettanti detenuti, divisi in gruppi di quattro. Fu una delle prime simulazioni della statistica. La dimostrazione completa arrivò pochi anni dopo, da Fisher.
:::

## Le dimostrazioni {#dimostrazione}

**Media e scarti sono indipendenti.** Si ruotano gli assi nello spazio degli $n$ dati in modo che il primo punti nella direzione $(1,1,\dots,1)$. Per dati normali di uguale varianza la legge è simmetrica per rotazione, quindi le nuove coordinate sono ancora normali e indipendenti. La prima è $\sqrt n\,\bar X$. Le altre $n-1$ descrivono gli scarti, e la somma dei loro quadrati è $(n-1)s^2$. Da qui l'indipendenza fra $\bar X$ e $s$, e la legge chi quadro con $n-1$ gradi. $\square$

**La deviazione vera si semplifica.** Dividendo sopra e sotto per $\sigma$,

$$T=\frac{(\bar X-\mu)/(\sigma/\sqrt n)}{s/\sigma}=\frac Z{\sqrt{V/g}},\qquad g=n-1,$$

con $Z$ normale standard e $V$ chi quadro con $g$ gradi, indipendenti: niente dipende da $\mu$ o da $\sigma$. $\square$

**La densità.** Con $V=v$ fissato, $T$ è normale con deviazione $\sqrt{g/v}$. Mediando su $v$ si integra $\int_0^\infty v^{\frac{g+1}2-1}e^{-\frac v2\left(1+\frac{t^2}g\right)}dv$, che è proporzionale a $\left(1+\tfrac{t^2}g\right)^{-\frac{g+1}2}$. Le code scendono come una potenza, mentre quelle della campana scendono come $e^{-t^2/2}$. $\square$

## Esempi svolti {#esempi}

::: esempio Intervallo per differenze accoppiate
Uno dei due esempi di Gosset: dieci pazienti provano due sostanze per dormire. Le ore di sonno in più della seconda rispetto alla prima sono $1{,}2;\ 2{,}4;\ 1{,}3;\ 1{,}3;\ 0;\ 1{,}0;\ 1{,}8;\ 0{,}8;\ 4{,}6;\ 1{,}4$. Quanto vale il vantaggio medio?

**I riassunti.** $\bar x=1{,}58$, $s=1{,}23$, errore standard $\tfrac{1{,}23}{\sqrt{10}}\approx 0{,}389$.

**L'intervallo.** Con nove gradi $t=2{,}26$: $1{,}58\pm 0{,}88$, da $0{,}70$ a $2{,}46$ ore.

**Il prossimo paziente.** $1{,}58\pm 2{,}26\cdot 1{,}23\cdot\sqrt{1{,}1}$: da $-1{,}3$ a $4{,}5$ ore. In media il vantaggio c'è; per una persona sola può mancare.
:::

::: esempio Intervallo per la deviazione standard
Per gli stessi dieci dati trovare l'intervallo al $95\%$ per $\sigma$. I quantili della legge chi quadro con nove gradi sono $2{,}70$ e $19{,}02$.

**Il pivot.** $2{,}70\le\tfrac{9\,s^2}{\sigma^2}\le 19{,}02$, con $9s^2\approx 13{,}6$.

**L'intervallo.** $\sigma$ sta fra $\sqrt{\tfrac{13{,}6}{19{,}02}}\approx 0{,}85$ e $\sqrt{\tfrac{13{,}6}{2{,}70}}\approx 2{,}25$ ore.

**La lettura.** Con dieci dati la deviazione è nota a meno di un fattore quasi tre. È questa ignoranza che Student mette nel conto. L'intervallo è anche asimmetrico, e per dati lontani dalla campana è molto meno affidabile di quello per la media.
:::

Il programma ripete l'esperimento di Gosset con quarantamila gruppi di quattro, e confronta i due moltiplicatori.

```python L'esperimento di Gosset
import random
from math import sqrt
from statistics import mean, stdev

random.seed(6)
gruppi, n = 40000, 4
distanze, strette = [], 0
for _ in range(gruppi):
    v = [random.gauss(0, 1) for _ in range(n)]
    s = stdev(v)
    t = abs(mean(v)) / (s / sqrt(n))
    distanze.append(t)
    strette += t > 1.96 and s < 1
for q in (1.96, 3.182):
    prese = sum(t <= q for t in distanze)
    print(q, f"{prese / gruppi:.3f}")
mancate = sum(t > 1.96 for t in distanze)
print("fra le mancate, con s piccola", f"{strette / mancate:.2f}")
>>> uscita
1.96 0.857
3.182 0.951
fra le mancate, con s piccola 0.95
```

L'ultima riga conferma quanto si vede nel laboratorio: quasi tutte le reti che mancano il bersaglio vengono da campioni con una deviazione più piccola di quella vera.

## Gli errori tipici {#errori}

::: errore Quantile normale con pochi dati
Il numero vale per $\sigma$ nota o per campioni grandi. Con sei dati il moltiplicatore è $2{,}57$, e la differenza cambia le conclusioni.
:::

::: errore Errore standard confuso con deviazione
$s$ descrive quanto variano i singoli dati e resta circa uguale quando $n$ cresce. $\tfrac s{\sqrt n}$ descrive quanto è incerta la media e diminuisce. Un grafico con barrette deve dire quale delle due mostra.
:::

::: errore Precisione della media estesa al singolo
«Con questa cura si dorme da $0{,}7$ a $2{,}5$ ore in più» vale per la media di molti pazienti. Per uno solo serve l'intervallo di previsione, qui oltre tre volte più largo.
:::

## Esercizi {#esercizi}

::: esercizio Intervallo $t$ per cinque misure [base]
Le misure sono $12,15,11,14,13$. Calcola media, deviazione e intervallo al $95\%$ per la media, con $t_4=2{,}776$.
>>> soluzione
**I riassunti.** $\bar x=13$; quadrati degli scarti $1,4,4,1,0$, somma $10$; $s=\sqrt{2{,}5}\approx 1{,}58$.
---
**L'intervallo.** $\tfrac{1{,}58}{\sqrt5}\approx 0{,}707$ e $2{,}776\cdot 0{,}707\approx 1{,}96$: da $11{,}04$ a $14{,}96$.
:::

::: esercizio Scelta fra tre intervalli [base]
Per ogni situazione scegli fra intervallo per la media, per la deviazione e di previsione: (a) garantire la durata della prossima pila; (b) confrontare la durata media di due marche; (c) decidere se una macchina è diventata meno regolare.
>>> soluzione
**La prossima pila.** Previsione: riguarda un solo pezzo.
---
**Le due marche.** Media, anzi la differenza fra due medie, come nella prossima lezione.
---
**La regolarità.** Deviazione: la media potrebbe essere rimasta uguale.
:::

::: esercizio Intervallo per la deviazione di cinque misure [medio]
Per i dati del primo esercizio costruisci l'intervallo al $95\%$ per $\sigma$. I quantili della chi quadro con quattro gradi sono $0{,}484$ e $11{,}14$. Commenta la larghezza.
>>> soluzione
**Il pivot.** $4s^2=10$, quindi $\tfrac{10}{11{,}14}\le\sigma^2\le\tfrac{10}{0{,}484}$.
---
**L'intervallo.** Da $0{,}95$ a $4{,}55$.
---
**Il commento.** Un fattore quasi cinque fra gli estremi. Cinque dati dicono poco sulla dispersione, e quel poco dipende dall'ipotesi che siano normali.
:::

::: esercizio Riduzione dell'ampiezza con un dato in più [medio]
Con $n=3$ il moltiplicatore è $4{,}30$, con $n=4$ è $3{,}18$. A parità di $s$, di quanto si accorcia l'intervallo aggiungendo il quarto dato? E passando da $30$ a $31$, con $2{,}045$ e $2{,}042$?
>>> soluzione
**Da tre a quattro.** $\tfrac{4{,}30}{\sqrt3}\approx 2{,}48$ e $\tfrac{3{,}18}2=1{,}59$: il $36\%$ in meno.
---
**Da trenta a trentuno.** $0{,}3734$ e $0{,}3668$: meno del $2\%$.
---
**La lettura.** All'inizio ogni dato vale moltissimo, perché aiuta due volte: precisa la media e irrigidisce il metro.
:::

::: esercizio Distribuzione $t$ con due dati [avanzato]
Con $n=2$ mostra che $T=\dfrac{X_1+X_2-2\mu}{|X_1-X_2|}$. Sapendo che $\tfrac{X_1+X_2-2\mu}{X_1-X_2}$ è il rapporto di due normali indipendenti di uguale varianza, cioè la tangente di un angolo uniforme, ritrova il moltiplicatore $12{,}7$.
>>> soluzione
**La formula.** $\bar X-\mu=\tfrac{X_1+X_2-2\mu}2$ e $s=\tfrac{|X_1-X_2|}{\sqrt2}$, quindi $\tfrac s{\sqrt2}=\tfrac{|X_1-X_2|}2$. Il rapporto è quello scritto.
---
**L'angolo.** Con $T=\tan\Theta$ e $\Theta$ uniforme fra $-\tfrac\pi2$ e $\tfrac\pi2$, $P(|T|\le t)=\tfrac2\pi\arctan t$.
---
**Il moltiplicatore.** $\tfrac2\pi\arctan t=0{,}95$ dà $t=\tan(85{,}5°)\approx 12{,}7$. Con due dati a campana la rete esiste, ed è lunghissima.
:::

## Hai capito? {#domande}

::: domanda Origine delle code pesanti
Perché $T$ assume valori lontani più spesso di $Z$?
( ) Perché i dati sono asimmetrici. | La legge vale per dati a campana, simmetrici.
(x) Perché $s$ a volte è per caso molto piccola, e sta al denominatore. | Un metro che si accorcia fa sembrare grande la stessa distanza.
( ) Perché la media di pochi dati è più incerta. | Di questo tiene già conto $\sqrt n$, uguale in entrambe.
:::

::: domanda Significato delle barre d'errore
Un grafico mostra due gruppi con barrette lunghe $s$. Nella versione successiva le barrette sono lunghe $\tfrac s{\sqrt n}$, con $n=100$. Che cosa è cambiato?
( ) Nulla: sono due modi di dire la stessa cosa. | Una descrive i singoli, l'altra la media.
(x) La domanda a cui rispondono: prima la varietà dei singoli, poi l'incertezza della media. | Le barrette sono dieci volte più corte senza alcun dato nuovo.
( ) I dati sono diventati più precisi. | Sono gli stessi dati.
:::

::: domanda Intervallo $t$ con dati asimmetrici
Con $12$ redditi, molto asimmetrici, si calcola un intervallo di Student al $95\%$. Che cosa aspettarsi?
( ) Un intervallo privo di senso. | Resta un'approssimazione utile, con una promessa un po' indebolita.
( ) Esattamente il $95\%$: Student vale sempre. | La dimostrazione usa dati normali.
(x) Una riuscita un po' inferiore al $95\%$, da migliorare con più dati o passando ai logaritmi. | Il teorema limite centrale aiuta, e dodici dati storti sono pochi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Sostituire $\sigma$ con $s$ aggiunge un secondo dubbio, e il moltiplicatore cresce.
- La legge di Student dipende soltanto dai gradi di libertà, $n-1$.
- Con gli stessi dati si stimano anche la deviazione, con la chi quadro, e il prossimo valore.
- L'intervallo per la media si stringe con i dati; quello di previsione si ferma alla varietà dei singoli.
:::

**Prima di questa lezione**: [Significato di un intervallo di confidenza](unit:intervalli-di-confidenza-1).

**Dopo questa lezione**: [Proporzioni, differenze, ricampionamento](unit:intervalli-di-confidenza-3).

**Per approfondire**: Student, «The Probable Error of a Mean», *Biometrika*, 1908; S. T. Ziliak, «Retrospectives: Guinnessometrics», *Journal of Economic Perspectives*, 2008.
