---
id: m02
titolo: Quanto si sbaglia, e con quale probabilità
sottotitolo: Tassi di mutazione, regolarità di Drake e distribuzione di Poisson
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: tasso di mutazione; regolarità di Drake; distribuzione di Poisson; mutazione; duplicazione genica
fonti: J. W. Drake, PNAS 88, 7160 (1991); J. R. Morris et al., Biology: How Life Works, 2ª ed., §12.4; Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezioni Quanto si sbaglia e La probabilità di un errore
c-gr: g/9.81
---

La base avanzata sul bordo del campo di pozzi conserva il secondo calcolatore del programma, e la parete della stanza di analisi porta la tavola dei tassi che Siv Hovland aggiorna a ogni misura.

## I tassi misurati {#tassi}

Il tasso di mutazione si esprime come numero di mutazioni per nucleotide, per replicazione oppure per generazione.

| Gruppo | Genoma | Tasso per nucleotide |
|---|---|---|
| virus a RNA | 10⁴ nucleotidi | 10⁻⁶-10⁻⁴ per replicazione |
| batteriofago con DNA | 4×10⁴ coppie | 7×10⁻⁸ |
| Escherichia coli | 4,6×10⁶ coppie | 2×10⁻¹⁰ per generazione |
| lievito | 1,2×10⁷ coppie | 2×10⁻¹⁰ |
| essere umano | 3,1×10⁹ coppie | 1,2×10⁻⁸ per generazione |

I virus a RNA stanno in cima perché le loro polimerasi mancano della correzione delle bozze.

L'ultima riga sembra contraddire la tendenza, e la spiegazione sta nell'unità: una generazione umana comprende molte divisioni cellulari nella linea germinale, quindi il tasso per generazione accumula gli errori di tutte.

| Grandezza per l'essere umano | Valore |
|---|---|
| mutazioni nuove per figlio | 60-70 |
| aumento con l'età paterna | circa 2 all'anno |
| divisioni nella linea germinale maschile a 30 anni | circa 400 |
| divisioni nella linea germinale femminile | circa 24 |

La seconda riga segue dalla terza e dalla quarta: la linea maschile continua a dividersi per tutta la vita adulta, quindi accumula errori.

## La regolarità di Drake {#drake}

Moltiplicando il tasso per nucleotide per la lunghezza del genoma si ottiene il numero di mutazioni per genoma per replicazione.

| Organismo | Tasso per nucleotide | Lunghezza | Mutazioni per genoma |
|---|---|---|---|
| batteriofago M13 | 7,2×10⁻⁷ | 6 400 | 0,0046 |
| batteriofago T2 | 2,7×10⁻⁸ | 1,7×10⁵ | 0,0046 |
| Escherichia coli | 5,4×10⁻¹⁰ | 4,6×10⁶ | 0,0025 |
| lievito | 2,2×10⁻¹⁰ | 1,2×10⁷ | 0,0026 |
| Neurospora | 7,2×10⁻¹¹ | 4,2×10⁷ | 0,0030 |

L'ultima colonna resta quasi costante mentre la terza varia di quattromila volte.

::: legge Regolarità di Drake
Nei microrganismi a DNA il numero di mutazioni per genoma per replicazione vale circa 0,003, indipendentemente dalla lunghezza del genoma. Nei virus a RNA vale fra 0,1 e 1.
:::

La regolarità implica che organismi con genomi più lunghi copino con precisione proporzionalmente maggiore, come se la selezione mantenesse costante il numero di errori per copia.

Il modulo sulla soglia d'errore spiega da dove venga quel limite.

## La probabilità di un errore {#probabilita}

Con un tasso per nucleotide $\mu$ e un tratto di $n$ nucleotidi, la probabilità che almeno una mutazione cada nel tratto vale

$$P = 1 - (1-\mu)^n$$

Quando $\mu$ è piccolo e il prodotto $n\mu$ resta dell'ordine dell'unità, conviene l'approssimazione

$$P \simeq 1 - \mathrm e^{-n\mu}$$

| n·μ | P esatta con μ = 10⁻⁴ | P approssimata |
|---|---|---|
| 0,01 | 0,00995 | 0,00995 |
| 0,1 | 0,0952 | 0,0952 |
| 0,5 | 0,3936 | 0,3935 |
| 1,0 | 0,6321 | 0,6321 |
| 2,0 | 0,8648 | 0,8647 |

Le due colonne coincidono alle cifre riportate, e l'approssimazione diventa imprecisa soltanto per tassi grandi.

Il numero di mutazioni in un tratto segue la distribuzione di Poisson con media $\lambda = n\mu$.

| Numero di mutazioni | Probabilità con λ = 0,5 | Con λ = 2 |
|---|---|---|
| 0 | 0,607 | 0,135 |
| 1 | 0,303 | 0,271 |
| 2 | 0,076 | 0,271 |
| 3 | 0,013 | 0,180 |
| 4 o più | 0,002 | 0,143 |

La prima riga contiene la grandezza che il modulo successivo usa: la probabilità che un genoma venga copiato senza alcuna mutazione.

::: figura libro-probabilita
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[690,"siti copiati n"],"y":[240,"probabilità di almeno un errore"],"sx":0.052,"sy":220,"xt":[[0,"0"],[2000,"2.000"],[4000,"4.000"],[6000,"6.000"],[8000,"8.000"],[10000,"10.000"]],"yt":[[0,"0"],[0.2,"0,2"],[0.4,"0,4"],[0.6,"0,6"],[0.8,"0,8"],[1.0,"1,0"]]},{"t":"line","p":[80.0,110.9,600.0,110.9],"c":"muted","w":1,"dash":true},{"t":"text","p":[86.0,104.9],"s":"63%","c":"muted","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0.0],[100,0.0952079],[200,0.1813512],[300,0.259293],[400,0.3298141],[500,0.3936211],[600,0.4513531],[700,0.5035886],[800,0.5508509],[900,0.5936134],[1000,0.6323046],[1100,0.6673121],[1200,0.6989866],[1300,0.7276454],[1400,0.7535757],[1500,0.7770372],[1600,0.798265],[1700,0.8174718],[1800,0.8348499],[1900,0.8505735],[2000,0.8648001],[2100,0.8776722],[2200,0.8893187],[2300,0.8998565],[2400,0.9093909],[2500,0.9180176],[2600,0.925823],[2700,0.9328852],[2800,0.9392751],[2900,0.9450566],[3000,0.9502876],[3100,0.9550206],[3200,0.959303],[3300,0.9631777],[3400,0.9666835],[3500,0.9698555],[3600,0.9727254],[3700,0.9753222],[3800,0.9776717],[3900,0.9797975],[4000,0.981721],[4100,0.9834613],[4200,0.9850359],[4300,0.9864606],[4400,0.9877497],[4500,0.988916],[4600,0.9899713],[4700,0.9909261],[4800,0.99179],[4900,0.9925717],[5000,0.9932789],[5100,0.9939188],[5200,0.9944978],[5300,0.9950216],[5400,0.9954956],[5500,0.9959245],[5600,0.9963125],[5700,0.9966636],[5800,0.9969812],[5900,0.9972686],[6000,0.9975287],[6100,0.997764],[6200,0.9979769],[6300,0.9981695],[6400,0.9983438],[6500,0.9985014],[6600,0.9986441],[6700,0.9987732],[6800,0.99889],[6900,0.9989957],[7000,0.9990913],[7100,0.9991778],[7200,0.9992561],[7300,0.9993269],[7400,0.999391],[7500,0.999449],[7600,0.9995014],[7700,0.9995489],[7800,0.9995919],[7900,0.9996307],[8000,0.9996659],[8100,0.9996977],[8200,0.9997265],[8300,0.9997525],[8400,0.9997761],[8500,0.9997974],[8600,0.9998167],[8700,0.9998341],[8800,0.9998499],[8900,0.9998642],[9000,0.9998771],[9100,0.9998888],[9200,0.9998994],[9300,0.999909],[9400,0.9999177],[9500,0.9999255],[9600,0.9999326],[9700,0.999939],[9800,0.9999448],[9900,0.9999501],[10000,0.9999548]],"c":"force","w":2.6},{"t":"text","p":[606.0,22.0],"s":"μ = 10⁻³","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0.0],[100,0.0099507],[200,0.0198023],[300,0.0295559],[400,0.0392125],[500,0.048773],[600,0.0582383],[700,0.0676094],[800,0.0768873],[900,0.0860729],[1000,0.0951671],[1100,0.1041708],[1200,0.1130849],[1300,0.1219103],[1400,0.1306479],[1500,0.1392985],[1600,0.147863],[1700,0.1563424],[1800,0.1647373],[1900,0.1730487],[2000,0.1812774],[2100,0.1894243],[2200,0.19749],[2300,0.2054755],[2400,0.2133816],[2500,0.221209],[2600,0.2289584],[2700,0.2366308],[2800,0.2442268],[2900,0.2517473],[3000,0.2591929],[3100,0.2665644],[3200,0.2738626],[3300,0.2810881],[3400,0.2882418],[3500,0.2953242],[3600,0.3023362],[3700,0.3092784],[3800,0.3161516],[3900,0.3229563],[4000,0.3296934],[4100,0.3363634],[4200,0.342967],[4300,0.3495049],[4400,0.3559777],[4500,0.3623862],[4600,0.3687309],[4700,0.3750124],[4800,0.3812315],[4900,0.3873886],[5000,0.3934845],[5100,0.3995197],[5200,0.4054949],[5300,0.4114106],[5400,0.4172675],[5500,0.4230661],[5600,0.4288069],[5700,0.4344907],[5800,0.4401179],[5900,0.4456891],[6000,0.4512048],[6100,0.4566657],[6200,0.4620722],[6300,0.467425],[6400,0.4727245],[6500,0.4779712],[6600,0.4831657],[6700,0.4883086],[6800,0.4934002],[6900,0.4984412],[7000,0.5034321],[7100,0.5083733],[7200,0.5132653],[7300,0.5181086],[7400,0.5229037],[7500,0.5276512],[7600,0.5323513],[7700,0.5370048],[7800,0.5416119],[7900,0.5461731],[8000,0.550689],[8100,0.55516],[8200,0.5595864],[8300,0.5639688],[8400,0.5683076],[8500,0.5726032],[8600,0.5768561],[8700,0.5810667],[8800,0.5852353],[8900,0.5893625],[9000,0.5934486],[9100,0.5974941],[9200,0.6014993],[9300,0.6054646],[9400,0.6093905],[9500,0.6132773],[9600,0.6171255],[9700,0.6209353],[9800,0.6247073],[9900,0.6284417],[10000,0.632139]],"c":"force2","w":2.6},{"t":"text","p":[606.0,114.9],"s":"μ = 10⁻⁴","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":0.052,"sy":220,"pts":[[0,0.0],[100,0.0009995],[200,0.001998],[300,0.0029955],[400,0.003992],[500,0.0049875],[600,0.0059821],[700,0.0069756],[800,0.0079681],[900,0.0089597],[1000,0.0099502],[1100,0.0109398],[1200,0.0119283],[1300,0.0129159],[1400,0.0139025],[1500,0.0148881],[1600,0.0158728],[1700,0.0168564],[1800,0.0178391],[1900,0.0188207],[2000,0.0198014],[2100,0.0207811],[2200,0.0217599],[2300,0.0227376],[2400,0.0237144],[2500,0.0246902],[2600,0.025665],[2700,0.0266389],[2800,0.0276118],[2900,0.0285837],[3000,0.0295546],[3100,0.0305246],[3200,0.0314936],[3300,0.0324616],[3400,0.0334287],[3500,0.0343948],[3600,0.0353599],[3700,0.036324],[3800,0.0372872],[3900,0.0382495],[4000,0.0392108],[4100,0.0401711],[4200,0.0411304],[4300,0.0420888],[4400,0.0430463],[4500,0.0440027],[4600,0.0449583],[4700,0.0459128],[4800,0.0468664],[4900,0.0478191],[5000,0.0487708],[5100,0.0497216],[5200,0.0506714],[5300,0.0516202],[5400,0.0525681],[5500,0.0535151],[5600,0.0544611],[5700,0.0554062],[5800,0.0563503],[5900,0.0572935],[6000,0.0582357],[6100,0.059177],[6200,0.0601174],[6300,0.0610568],[6400,0.0619953],[6500,0.0629328],[6600,0.0638694],[6700,0.0648051],[6800,0.0657398],[6900,0.0666736],[7000,0.0676065],[7100,0.0685384],[7200,0.0694694],[7300,0.0703995],[7400,0.0713286],[7500,0.0722569],[7600,0.0731841],[7700,0.0741105],[7800,0.0750359],[7900,0.0759604],[8000,0.076884],[8100,0.0778067],[8200,0.0787284],[8300,0.0796492],[8400,0.0805691],[8500,0.0814881],[8600,0.0824062],[8700,0.0833233],[8800,0.0842395],[8900,0.0851548],[9000,0.0860692],[9100,0.0869827],[9200,0.0878953],[9300,0.0888069],[9400,0.0897177],[9500,0.0906275],[9600,0.0915364],[9700,0.0924444],[9800,0.0933515],[9900,0.0942577],[10000,0.095163]],"c":"force3","w":2.6},{"t":"text","p":[606.0,233.1],"s":"μ = 10⁻⁵","c":"force3","size":11,"a":"start"}]}
---
Probabilità che una copia contenga almeno un errore in funzione del numero di siti copiati, per tre valori della probabilità di errore per sito. Ogni curva supera il $63\%$ quando $n\mu=1$, cioè per $n=1/\mu$.
:::

## Perché la distribuzione è di Poisson {#perche}

Le tre condizioni che generano una distribuzione di Poisson sono tutte soddisfatte.

| Condizione | Verificata perché |
|---|---|
| eventi rari | il tasso per nucleotide è piccolissimo |
| eventi indipendenti | un errore in una posizione non influenza le altre |
| tasso costante lungo il tratto | approssimativamente vero |

La terza riga è la più debole: esistono posizioni più soggette a mutazione di altre, chiamate punti caldi, e in loro presenza la distribuzione ha una coda più lunga di quella di Poisson.

| Posizione | Tasso relativo |
|---|---|
| media del genoma | 1 |
| citosina metilata | 10-50 |
| sequenze ripetute brevi | 100-1 000 per inserzioni e delezioni |
| sequenza media senza caratteristiche | 0,5 |

La terza riga riguarda lo scivolamento della polimerasi su tratti ripetitivi, un meccanismo diverso dalla sostituzione e con tassi molto più alti.

Siv Hovland annota nel quaderno delle sostituzioni che ogni conteggio di mutanti va confrontato con l'attesa di Poisson prima di essere interpretato, perché uno scarto dalla distribuzione segnala un punto caldo oppure un errore di procedura, e distinguere i due casi richiede di ripetere la misura su un altro tratto.

## Come si misura un tasso {#misurare}

Il tasso di mutazione si deduce contando i mutanti che compaiono in una popolazione, invece di osservarlo direttamente.

| Metodo | Che cosa conta | Limite |
|---|---|---|
| conteggio dei mutanti resistenti | cellule che crescono su un terreno selettivo | copre solo le mutazioni che danno resistenza |
| accumulo per linee singole | differenze fra linee isolate per molte generazioni | lento, mesi di lavoro |
| sequenziamento diretto | tutte le mutazioni in un genoma | costoso, richiede alta copertura |
| reporter fluorescente | mutazioni in un gene marcatore | copre un solo gene |

La prima riga è il metodo classico e ha un problema statistico: il numero di mutanti in colture parallele varia enormemente, perché una mutazione avvenuta presto produce una discendenza numerosa.

| Coltura parallela | Mutanti contati |
|---|---|
| prima | 1 |
| seconda | 0 |
| terza | 4 |
| quarta | 0 |
| quinta | 182 |
| sesta | 2 |

La quinta riga esemplifica il fenomeno: una sola mutazione avvenuta nelle prime divisioni produce centinaia di discendenti mutanti, e la media su poche colture risulta dominata da quel singolo evento.

La conseguenza è che il tasso va stimato dalla frazione di colture senza alcun mutante invece che dalla media.

$$P_0 = \mathrm e^{-m} \quad \Longrightarrow \quad m = -\ln P_0$$

dove $m$ è il numero atteso di eventi mutazionali per coltura.

| Colture senza mutanti | Frazione | m stimato |
|---|---|---|
| 2 su 6 | 0,33 | 1,10 |
| 10 su 20 | 0,50 | 0,69 |
| 3 su 20 | 0,15 | 1,90 |
| 1 su 50 | 0,02 | 3,91 |

Il metodo richiede molte colture parallele, e il programma ne usa quaranta per ogni misura.

Siv Hovland annota che il conteggio dei soli zeri scarta gran parte dei dati e produce comunque la stima migliore, perché il numero di mutanti in una coltura dipende dal momento in cui la mutazione è avvenuta, mentre la presenza di almeno un mutante dipende soltanto dal fatto che sia avvenuta.

## Dal conteggio al tasso per nucleotide {#conversione}

La stima del numero di eventi per coltura va convertita in un tasso per nucleotide, e la conversione richiede tre grandezze.

| Grandezza | Simbolo | Come si ottiene |
|---|---|---|
| eventi mutazionali per coltura | m | dalla frazione di colture senza mutanti |
| cellule finali per coltura | N | conteggio diretto |
| nucleotidi del gene marcatore | n | dalla sequenza |

Il tasso per nucleotide per generazione vale

$$\mu = \frac{m}{N\,n}$$

perché il numero di divisioni in una coltura che cresce fino a $N$ cellule partendo da poche vale approssimativamente $N$.

| Misura del programma | Valore |
|---|---|
| colture parallele | 40 |
| colture senza mutanti | 6 |
| m stimato | 1,90 |
| cellule finali per coltura | 2,0×10⁸ |
| nucleotidi del marcatore | 1 350 |
| tasso ricavato | 7,0×10⁻¹² |

L'ultimo valore è più basso di quello atteso per un batterio, e la ragione è nota: il marcatore rileva soltanto le mutazioni che inattivano il gene, cioè una frazione di tutte quelle possibili.

| Tipo di mutazione nel marcatore | Rilevata |
|---|---|
| nonsenso | sì |
| di senso alterato in posizione critica | sì |
| di senso alterato altrove | no |
| sinonima | no |
| con spostamento della cornice | sì |

La correzione si stima dalla frazione di mutazioni inattivanti, misurata sequenziando i mutanti ottenuti.

| Grandezza | Valore |
|---|---|
| mutanti sequenziati | 112 |
| mutazioni inattivanti fra tutte le possibili | 28 % |
| tasso corretto | 2,5×10⁻¹¹ |

Il valore corretto resta inferiore a quello della letteratura, e il quaderno delle sostituzioni attribuisce la differenza alle condizioni di coltura, più fredde di quelle standard perché la colonia lavora a venticinque gradi.

Il quaderno delle sostituzioni riporta accanto a ogni misura le condizioni di coltura, perché un tasso misurato a venticinque gradi e uno misurato a trentasette restano incomparabili. La velocità di replicazione cambia, e con essa il tempo disponibile alla riparazione prima del passaggio della forcella successiva. Il programma conserva la temperatura più bassa per ragioni logistiche e riporta sempre il valore accanto al dato.

Una seconda cautela riguarda il confronto fra marcatori diversi. Un gene lungo offre più posizioni in cui una mutazione lo inattiva, quindi produce più mutanti a parità di tasso, e un gene la cui proteina tollera molte sostituzioni ne produce meno. Il programma usa lo stesso marcatore in tutte le misure proprio per rendere i valori confrontabili fra loro, accettando che il valore assoluto resti meno affidabile del rapporto fra due misure.

## Domande {#esercizi}

::: esercizio La probabilità su mille basi [base]
Con μ = 10⁻⁴ per nucleotide, quale probabilità che un tratto di 1 000 basi subisca almeno una mutazione?
>>> soluzione
$P = 1 - 0{,}9999^{1000} \simeq 1 - \mathrm e^{-0{,}1} = 0{,}095$, cioè circa il dieci per cento.
:::

::: esercizio Le mutazioni per figlio [medio]
Con un tasso di 1,2×10⁻⁸ per nucleotide e 3,1×10⁹ coppie per corredo, quante mutazioni nuove in un figlio?
>>> soluzione
$1{,}2\times10^{-8} \times 2 \times 3{,}1\times10^{9} \simeq 74$, contando entrambi i corredi.
:::

::: esercizio La regolarità di Drake [avanzato]
Perché un numero costante di mutazioni per genoma implica che i genomi lunghi siano copiati meglio?
>>> soluzione
Perché il numero per genoma vale il tasso per nucleotide moltiplicato per la lunghezza, quindi mantenerlo costante mentre la lunghezza cresce richiede che il tasso diminuisca nella stessa proporzione. Un genoma mille volte più lungo deve essere copiato con un tasso mille volte minore.
:::
