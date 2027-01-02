---
unit: classificazione-3
titolo: Scelta della soglia e curva ROC
sottotitolo: Falsi allarmi, casi mancati e quanto costano
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Compromesso fra falsi allarmi e omissioni
Un controllo dà a ogni persona un punteggio: più è alto, più la malattia è probabile. Con una soglia bassa trovi quasi tutti i malati e richiami centinaia di sani. Con una soglia alta richiami pochi sani e lasci andare molti malati. Qual è la soglia giusta?
:::

I dati da soli tacciono. La risposta dipende da quanto costano i due errori, e questo lo decide chi userà il controllo. La statistica può fare due cose: mostrare tutti gli scambi possibili, e trovare quello migliore una volta detti i costi.

## L'idea in parole {#idea}

::: idea La rete da pesca
Una rete a maglie strette prende tutti i pesci grandi e tantissimi piccoli da ributtare. Una a maglie larghe prende solo pesci grandi e se ne lascia scappare metà. Nessuna maglia è giusta in assoluto. Dipende da quanto vale un pesce grande e da quanta fatica costa ributtare i piccoli.
:::

Una rete migliore, fatta di un altro materiale, può prendere più grandi **e** meno piccoli. Cambiare maglia è spostare la soglia. Cambiare materiale è migliorare il punteggio.

L'analogia ha due limiti.

- Il pescatore vede che cosa ha preso. Chi usa un controllo spesso non saprà mai chi è sfuggito.
- In mare i pesci grandi sono sempre in proporzione simile. La frequenza di una malattia cambia da un luogo all'altro, e con lei cambia il senso di un allarme.

## L'esperimento guidato {#esperimento}

::: previsione Soglia con costi asimmetrici
Nel laboratorio ci sono cento malati e quattrocento sani. Se un caso mancato costa come un falso allarme, la soglia migliore è $1{,}63$. Che cosa succede se costa venti volte tanto?
( ) Sale, per essere più sicuri di ogni allarme.
( ) Resta uguale: il punteggio è lo stesso.
(x) Scende molto, e si accettano tanti falsi allarmi in più.
( ) Scende appena, perché i malati sono pochi.
>>> esito
Scende a $0{,}11$. I malati mancati passano da $49$ a $3$, i falsi allarmi da $12$ a $186$: con quei costi è un buon affare.
:::

::: laboratorio classifica
{"vista":"soglia"}
---
Sposta la soglia e segui il punto sulla curva. Poi cambia il costo di un caso mancato e fatti trovare la soglia che costa meno. A che costo conviene dichiarare malati quasi tutti?
:::

## Il formalismo {#formalismo}

Con una soglia $t$ si dichiara positivo chi ha punteggio $s\ge t$. Ogni caso finisce in una di quattro caselle.

| | dichiarato positivo | dichiarato negativo |
|---|---|---|
| **positivo** | veri positivi, $VP$ | falsi negativi, $FN$ |
| **negativo** | falsi positivi, $FP$ | veri negativi, $VN$ |

::: lettura Tre domande, tre quote
{"w":392,"h":218,"items":[{"t":"poly","pts":[[166,176],[166.0,131.7],[170.6,128.2],[175.2,125.0],[179.8,122.1],[184.4,119.7],[189.0,117.6],[193.6,116.2],[198.2,115.3],[202.8,115.0],[207.4,115.3],[212.0,116.2],[216.6,117.6],[221.2,119.7],[225.8,122.1],[230.4,125.0],[235.0,128.2],[239.6,131.7],[244.2,135.3],[248.8,139.0],[253.4,142.7],[258.0,146.3],[262.6,149.8],[267.2,153.1],[271.8,156.2],[276.4,159.0],[281.0,161.6],[285.6,163.9],[290.2,166.0],[294.8,167.7],[299.4,169.3],[304.0,170.6],[308.6,171.7],[313.2,172.6],[317.8,173.3],[322.4,173.9],[327.0,174.4],[331.6,174.8],[336.2,175.1],[340.8,175.3],[345.4,175.5],[350.0,175.6],[350,176]],"close":true,"fill":true,"c":"force","parte":"r"},{"t":"poly","pts":[[166,176],[166.0,110.2],[168.8,114.1],[171.5,118.0],[174.3,121.9],[177.0,125.7],[179.8,129.4],[182.6,133.0],[185.3,136.4],[188.1,139.7],[190.8,142.8],[193.6,145.8],[196.4,148.6],[199.1,151.3],[201.9,153.7],[204.6,156.0],[207.4,158.2],[210.2,160.1],[212.9,161.9],[215.7,163.5],[218.4,165.0],[221.2,166.4],[224.0,167.6],[226.7,168.6],[229.5,169.6],[232.2,170.5],[235.0,171.2],[237.8,171.9],[240.5,172.5],[243.3,173.0],[246.0,173.5],[248.8,173.8],[251.6,174.2],[254.3,174.5],[257.1,174.7],[259.8,174.9],[262.6,175.1],[265.4,175.3],[268.1,175.4],[270.9,175.5],[273.6,175.6],[276.4,175.7],[276.4,176]],"close":true,"fill":true,"c":"force2","parte":"f"},{"t":"line","p":[14,176,380,176],"c":"muted","w":1.6},{"t":"poly","pts":[[14.2,168.3],[18.7,166.4],[23.2,164.1],[27.8,161.5],[32.3,158.4],[36.8,154.8],[41.3,150.9],[45.9,146.4],[50.4,141.5],[54.9,136.1],[59.4,130.4],[64.0,124.3],[68.5,118.0],[73.0,111.6],[77.5,105.1],[82.1,98.8],[86.6,92.7],[91.1,86.9],[95.6,81.7],[100.1,77.1],[104.7,73.4],[109.2,70.4],[113.7,68.5],[118.2,67.6],[122.8,67.7],[127.3,68.8],[131.8,71.0],[136.3,74.1],[140.9,78.1],[145.4,82.8],[149.9,88.2],[154.4,94.0],[158.9,100.2],[163.5,106.6],[168.0,113.0],[172.5,119.4],[177.0,125.7],[181.6,131.7],[186.1,137.3],[190.6,142.6],[195.1,147.4],[199.7,151.8],[204.2,155.7],[208.7,159.1],[213.2,162.1],[217.8,164.7],[222.3,166.8],[226.8,168.7],[231.3,170.2],[235.8,171.4],[240.4,172.5],[244.9,173.3],[249.4,173.9],[253.9,174.4],[258.5,174.8],[263.0,175.1],[267.5,175.4],[272.0,175.5],[276.6,175.7],[281.1,175.8],[285.6,175.8]],"c":"force2","w":3},{"t":"poly","pts":[[55.6,175.6],[60.8,175.5],[66.0,175.3],[71.2,175.0],[76.5,174.6],[81.7,174.1],[86.9,173.4],[92.1,172.6],[97.3,171.6],[102.5,170.3],[107.7,168.8],[112.9,166.9],[118.2,164.8],[123.4,162.3],[128.6,159.4],[133.8,156.2],[139.0,152.7],[144.2,148.9],[149.4,144.9],[154.7,140.7],[159.9,136.5],[165.1,132.4],[170.3,128.4],[175.5,124.8],[180.7,121.6],[185.9,118.9],[191.1,116.9],[196.4,115.6],[201.6,115.0],[206.8,115.2],[212.0,116.2],[217.2,117.9],[222.4,120.3],[227.6,123.2],[232.9,126.7],[238.1,130.5],[243.3,134.6],[248.5,138.7],[253.7,142.9],[258.9,147.0],[264.1,150.9],[269.3,154.6],[274.6,157.9],[279.8,160.9],[285.0,163.6],[290.2,166.0],[295.4,168.0],[300.6,169.6],[305.8,171.0],[311.1,172.2],[316.3,173.1],[321.5,173.8],[326.7,174.4],[331.9,174.8],[337.1,175.1],[342.3,175.4],[347.5,175.6],[352.8,175.7],[358.0,175.8],[363.2,175.9],[368.4,175.9]],"c":"force","w":3},{"t":"line","p":[166,30,166,188],"c":"accent","w":3,"parte":"p"},{"t":"text","p":[166,20],"s":"soglia","size":15.5,"c":"accent","parte":"p"},{"t":"text","p":[51.0,56],"s":"sani","size":16,"c":"force2"},{"t":"text","p":[267.2,98],"s":"malati","size":16,"c":"force"},{"t":"arrow","p":[174,204,262,204],"c":"accent","w":2.4,"parte":"p"},{"t":"text","p":[270,209],"s":"allarme","size":15,"c":"accent","a":"start","parte":"p"}]}
---
Un valore misurato nei sani e nei malati. A destra della soglia suona l'allarme: sotto la campana dei malati si contano quelli trovati, sotto quella dei sani i disturbati.

$$\parte{r}{\text{richiamo}=\frac{VP}{VP+FN}}\qquad \parte{f}{\text{falsi allarmi}=\frac{FP}{FP+VN}}\qquad \parte{p}{\text{precisione}=\frac{VP}{VP+FP}}$$

[r] richiamo : fra i malati, quanti ne trovo
[f] falsi allarmi : fra i sani, quanti ne disturbo
[p] precisione : fra gli allarmi, quanti sono veri
:::

Richiamo e falsi allarmi si calcolano dentro un gruppo solo, quindi restano uguali se cambia la frequenza dei malati. La precisione mescola i due gruppi e ne risente molto, come già insegnava il teorema di Bayes.

**La curva di tutti gli scambi.** Abbassando la soglia da $+\infty$ a $-\infty$, il punto (falsi allarmi, richiamo) sale da $(0,0)$ a $(1,1)$. Il tracciato si chiama curva **ROC**. Un punteggio inutile dà la diagonale. Uno perfetto passa per l'angolo $(0,1)$.

::: legge Interpretazione probabilistica dell'area
L'area sotto la curva ROC è la probabilità che un positivo preso a caso abbia un punteggio più alto di un negativo preso a caso, contando mezzo i pareggi.
:::

::: legge Soglia di costo minimo
Sia $p$ la probabilità che un caso sia positivo, $c_M$ il costo di un caso mancato, $c_A$ quello di un falso allarme. Conviene dare l'allarme quando $p>\tfrac{c_A}{c_A+c_M}$.
:::

Con costi uguali la soglia è $\tfrac12$. Se mancare costa nove volte tanto, è $\tfrac1{10}$. La regola chiede probabilità attendibili; se si ha soltanto un punteggio, si prova ogni soglia sui dati di scelta e si tiene quella con il costo totale più basso.

**Un numero solo?** L'area riassume tutte le soglie, anche quelle che nessuno userebbe. La media armonica di precisione e richiamo, $F_1=\tfrac{2VP}{2VP+FP+FN}$, ignora i veri negativi e dà lo stesso peso alle due quote. Entrambe servono a confrontare in fretta. Per decidere si torna ai costi.

::: approfondimento Origine della curva ROC
Durante la Seconda guerra mondiale chi sedeva davanti a un radar doveva decidere se una macchia sullo schermo era un aereo o un disturbo. Negli anni cinquanta gli ingegneri formalizzarono il problema come rivelazione di un segnale nel rumore, e la curva prese il nome di *receiver operating characteristic*, caratteristica operativa del ricevitore. Gli psicologi la usarono subito per separare due cose che si confondevano: quanto una persona sente bene un suono debole, e quanto è incline a dire «l'ho sentito». La prima è la curva, la seconda è il punto scelto su di essa.
:::

## Le dimostrazioni {#dimostrazione}

**L'area.** Siano $n_1$ i positivi e $n_0$ i negativi, con punteggi tutti diversi. Scorrendo i casi dal punteggio più alto, a ogni positivo la curva sale di $\tfrac1{n_1}$, a ogni negativo avanza di $\tfrac1{n_0}$. L'area è la somma delle strisce create dai negativi: ognuna è larga $\tfrac1{n_0}$ e alta quanto la quota di positivi già incontrati, cioè con punteggio maggiore. In tutto si ha $\tfrac{1}{n_0n_1}$ per il numero di coppie in cui il positivo supera il negativo. $\square$

**La soglia.** Dare l'allarme costa in media $(1-p)c_A$, tacere costa $p\,c_M$. L'allarme conviene se $(1-p)c_A<p\,c_M$, cioè $p>\tfrac{c_A}{c_A+c_M}$. $\square$

**La pendenza giusta.** Con una quota $\pi$ di positivi, il costo per caso è $c_M\pi(1-R)+c_A(1-\pi)F$, dove $R$ è il richiamo e $F$ la quota di falsi allarmi. I punti di uguale costo stanno su rette di pendenza $\tfrac{c_A(1-\pi)}{c_M\pi}$: il punto migliore è quello in cui la curva tocca la più alta di esse. $\square$

## Esempi svolti {#esempi}

::: esempio Misure dalla matrice di confusione
Con soglia $1$, fra cento malati e quattrocento sani, il controllo del laboratorio dà $77$ veri positivi, $62$ falsi positivi, $23$ falsi negativi, $338$ veri negativi. Quanto valgono le tre quote?

**Richiamo.** $\tfrac{77}{100}=77\%$. **Falsi allarmi.** $\tfrac{62}{400}=15{,}5\%$.

**Precisione.** $\tfrac{77}{139}\approx 55\%$: quasi metà degli allarmi è falsa.

**La lettura.** Le risposte giuste sono l'$83\%$. Dire «sano» a tutti ne darebbe l'$80\%$ senza trovare nessun malato.
:::

::: esempio Precisione e frequenza della malattia
Con quelle stesse quote, $77\%$ e $15{,}5\%$, il controllo si usa dove i malati sono $1$ su $200$. Quanto vale la precisione?

**Su mille persone.** Cinque malati, di cui $3{,}85$ trovati. Dei $995$ sani, $154$ allarmati.

**La precisione.** $\tfrac{3{,}85}{158}\approx 2{,}4\%$.

**La lettura.** Il controllo è lo stesso. Un allarme, qui, chiede quasi sempre soltanto un secondo esame.
:::

::: esempio Area sotto la curva come conteggio di coppie
Tre positivi hanno punteggi $0{,}9$, $0{,}6$, $0{,}4$. Quattro negativi hanno $0{,}7$, $0{,}4$, $0{,}3$, $0{,}1$. Quanto vale l'area?

**Le vittorie.** $0{,}9$ ne batte quattro, $0{,}6$ ne batte tre, $0{,}4$ ne batte due e pareggia con uno.

**L'area.** $\tfrac{4+3+2{,}5}{12}\approx 0{,}79$.

**La lettura.** Il conto è lo stesso di Mann e Whitney per confrontare due gruppi: la curva e quella prova misurano la stessa cosa.
:::

```python La soglia che costa meno
from random import Random

caso = Random(4)
malati = [caso.gauss(1.8, 1) for _ in range(100)]
sani = [caso.gauss(0, 1) for _ in range(400)]

vittorie = sum(m > s for m in malati for s in sani)
print("area", f"{vittorie / 40000:.3f}")
for costo in (1, 5, 20):
    def conto(t):
        return costo * sum(m < t for m in malati) + sum(s >= t for s in sani)
    t = min(malati + sani, key=conto)
    mancati = sum(m < t for m in malati)
    allarmi = sum(s >= t for s in sani)
    print(f"{costo:2} -> {t:5.2f}   {mancati:3} {allarmi:4}")
>>> uscita
area 0.887
 1 ->  1.53    36   36
 5 ->  0.77    11   96
20 ->  0.21     4  171
```

Per ogni costo il programma prova tutte le soglie possibili: fra un punteggio e il successivo le quattro caselle restano uguali, quindi basta provare i punteggi stessi.

## Gli errori tipici {#errori}

::: errore Accuratezza con classi sbilanciate
Se i positivi sono l'$1\%$, dire sempre «negativo» è giusto il $99\%$ delle volte. Con gruppi così diversi quella quota va letta accanto a richiamo e precisione.
:::

::: errore Richiamo confuso con precisione
«Trova il $95\%$ dei malati» e «il $95\%$ di chi riceve l'allarme è malato» sono frasi diverse. La prima ha i malati al denominatore, la seconda gli allarmi.
:::

::: errore Soglia predefinita
Molti programmi dichiarano positivo chi supera $0{,}5$. È la scelta giusta soltanto se i due errori costano uguale e le probabilità sono attendibili.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di richiamo e precisione [base]
$VP=40$, $FN=10$, $FP=30$, $VN=120$. Calcola richiamo, falsi allarmi, precisione e $F_1$.
>>> soluzione
**Le prime.** Richiamo $\tfrac{40}{50}=0{,}80$; falsi allarmi $\tfrac{30}{150}=0{,}20$.
---
**Le altre.** Precisione $\tfrac{40}{70}\approx 0{,}57$; $F_1=\tfrac{80}{120}\approx 0{,}67$.
:::

::: esercizio Soglie ottimali dai costi [base]
Trova la soglia sulla probabilità quando (a) i due errori costano uguale; (b) mancare costa $4$ volte un falso allarme; (c) un falso allarme costa $9$ volte mancare.
>>> soluzione
**(a)** $0{,}5$. **(b)** $\tfrac1{1+4}=0{,}2$.
---
**(c)** $\tfrac9{9+1}=0{,}9$. È il caso di chi blocca un pagamento: si vuole quasi la certezza.
:::

::: esercizio Scelta fra curve che si incrociano [medio]
Il controllo A passa per $(0{,}05;\,0{,}60)$ e $(0{,}30;\,0{,}80)$, il controllo B per $(0{,}05;\,0{,}40)$ e $(0{,}30;\,0{,}95)$. I positivi sono il $20\%$. Quale scegli se mancare costa come un falso allarme? E se costa $10$ volte tanto?
>>> soluzione
**Il costo per caso.** $c_M\cdot0{,}2(1-R)+0{,}8F$.
---
**Costi uguali.** A: $0{,}08+0{,}04=0{,}12$ e $0{,}04+0{,}24=0{,}28$. B: $0{,}12+0{,}04=0{,}16$ e $0{,}01+0{,}24=0{,}25$. Vince A al primo punto.
---
**Dieci a uno.** A: $0{,}84$ e $0{,}64$. B: $1{,}24$ e $0{,}34$. Vince B al secondo punto. Il controllo migliore dipende dall'uso.
:::

::: esercizio Invarianza per trasformazioni monotone [medio]
Al posto del punteggio $s$ si usa $s^3$, oppure $\sigma(s)$, oppure $-s$. Che cosa succede alla curva e all'area?
>>> soluzione
**I primi due** sono crescenti: l'ordine dei casi resta, e con lui la curva e l'area. Cambiano soltanto i valori delle soglie.
---
**Il terzo** rovescia l'ordine: l'area diventa $1$ meno quella di prima. Un'area di $0{,}2$ indica un punteggio buono letto al contrario.
:::

::: esercizio Area sotto la curva per due normali [avanzato]
I punteggi dei negativi sono $N(0,1)$, quelli dei positivi $N(d,1)$. Mostra che l'area è $\Phi\big(\tfrac d{\sqrt2}\big)$ e calcolala per $d=1{,}8$. Quale $d$ serve per arrivare a $0{,}95$?
>>> soluzione
**La differenza.** Positivo meno negativo è normale con media $d$ e varianza $2$, quindi è positiva con probabilità $\Phi\big(\tfrac d{\sqrt2}\big)$.
---
**Il valore.** $\Phi(1{,}273)\approx 0{,}898$. I cinquecento casi del laboratorio danno $0{,}900$.
---
**Il contrario.** $\Phi^{-1}(0{,}95)\approx 1{,}645$, quindi $d\approx 2{,}33$.
:::

## Hai capito? {#domande}

::: domanda Misure dipendenti dalla frequenza
Lo stesso controllo, con la stessa soglia, passa da un ospedale a un esame per tutti, dove i malati sono molto più rari. Quale quota cambia di più?
( ) Il richiamo. | Si calcola fra i soli malati, quindi il numero dei sani lo lascia uguale.
( ) La quota di falsi allarmi fra i sani. | Riguarda i soli sani: resta la stessa.
(x) La precisione. | Con pochi malati, gli allarmi vengono quasi tutti dai sani.
:::

::: domanda Significato di un'area pari a un mezzo
Un punteggio ha area $0{,}5$. Che cosa vuol dire?
( ) Indovina metà dei casi, quindi va bene per la metà della gente. | L'area riguarda coppie di casi, e un mezzo è ciò che dà la sorte.
(x) Mette un positivo davanti a un negativo una volta su due, come una moneta. | Un punteggio diverso può funzionare; questo non ordina.
( ) La soglia è sbagliata. | L'area guarda tutte le soglie insieme.
:::

::: domanda Effetti di una soglia più bassa
Abbassando la soglia, che cosa si può dire con certezza?
(x) Il richiamo e i falsi allarmi salgono, oppure restano uguali. | Chi era già dichiarato positivo lo resta, e se ne aggiungono altri.
( ) La precisione scende. | Di solito sì, e può salire se i nuovi dichiarati sono quasi tutti malati.
( ) L'area sotto la curva cresce. | La curva resta la stessa: ci si sposta lungo di essa.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un punteggio diventa una decisione con una soglia, e la soglia dipende dai costi.
- Richiamo e falsi allarmi descrivono il controllo; la precisione dipende anche da quanti malati ci sono.
- La curva ROC mostra tutti gli scambi; la sua area è la probabilità di ordinare bene una coppia.
- Con probabilità attendibili si dà l'allarme sopra $\tfrac{c_A}{c_A+c_M}$.
:::

**Prima di questa lezione**: [Regressione logistica](unit:classificazione-2); [Alberi, tabelle, rapporti di verosimiglianza](unit:probabilita-e-teorema-di-bayes-3).

**Dopo questa lezione**: [Classificazione a più classi](unit:classificazione-4).

**Per approfondire**: T. Fawcett, «An Introduction to ROC Analysis», *Pattern Recognition Letters*, 2006; D. M. Green, J. A. Swets, *Signal Detection Theory and Psychophysics*, 1966.
