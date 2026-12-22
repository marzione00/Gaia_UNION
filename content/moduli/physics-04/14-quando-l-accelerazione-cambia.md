---
id: m14
titolo: Quando l'accelerazione cambia
sottotitolo: La discesa della vecchia sonda dall'orbita al suolo, letta per capire dove l'ipotesi di accelerazione costante funziona e dove cede
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: resistenza dell'aria e velocità limite; caduta libera e accelerazione di gravità; moti a tratti; integrazione passo per passo; accelerazione istantanea; moto uniformemente accelerato
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Moto verticale e caduta libera» e «Accelerazione variabile: ricostruire il moto passo dopo passo»; I. Newton, Philosophiae Naturalis Principia Mathematica (1687), libro III; la discesa della sonda è di fantasia
c-gh: g*(R/(R+100))^2
c-gp: 100*(1-(R/(R+100))^2)
c-g1: 100*(1-(R/(R+1))^2)
c-vc: 9.81*365.25*86400
---
## Il relitto della sonda {#sonda}

La sonda automatica che esplorò il pianeta prima dell'arrivo della colonia giace su un altopiano a est della laguna, con il paracadute ancora steso sull'erba come un lenzuolo. Il suo registratore di volo ha conservato la discesa dall'orbita, e Ilse Varga lo usa ogni anno con i ragazzi più grandi per discutere un tema che le leggi del moto uniformemente accelerato lasciano in ombra: quando, e quanto, l'accelerazione costante è una buona approssimazione.

La discesa durò una ventina di minuti e si divise in quattro fasi: l'ingresso nell'atmosfera ad alta velocità, protetta da uno scudo termico; la discesa con un primo paracadute piccolo; la discesa con il paracadute principale; gli ultimi metri, frenati da piccoli razzi. In nessuna fase l'accelerazione fu davvero costante. In alcune lo fu abbastanza da poter usare le leggi del moto uniformemente accelerato; in altre servì il metodo passo per passo.

## La gravità cambia con la quota {#quota}

La prima ragione per cui l'accelerazione di gravità non è costante è la distanza dal centro del pianeta. Newton mostrò che l'attrazione gravitazionale diminuisce con l'inverso del quadrato della distanza, e l'accelerazione di gravità a una quota $h$ sopra la superficie vale

$$ g(h) = g\left(\frac{R}{R + h}\right)^2 , $$

dove $R$ è il raggio del pianeta, {{R|0}} km. A 100 km di quota, dove la sonda cominciò a sentire l'atmosfera, l'accelerazione di gravità vale circa {{gh|2}} m/s², circa il {{gp|1}} per cento meno che al suolo. Per un sasso lasciato cadere da un faro la differenza è irrilevante: a un chilometro di quota vale circa lo {{g1|2}} per cento. Per un satellite in orbita è invece decisiva, e la legge dell'inverso del quadrato è l'unica che descriva correttamente il suo moto.

## L'aria cambia tutto {#aria}

La seconda ragione è l'atmosfera, molto più importante della prima per la sonda. Nella fase di ingresso la sonda viaggiava a qualche chilometro al secondo, e l'aria, anche rarefatta, la frenava con una decelerazione molto più grande della gravità: il registratore annotò picchi di una decina di volte la gravità del pianeta, per poche decine di secondi. L'accelerazione cambiava continuamente, perché la sonda scendeva in aria sempre più densa e la sua velocità calava. Nessuna legge del moto uniformemente accelerato descrive questa fase; i progettisti la calcolarono passo per passo, con un modello della densità dell'aria in funzione della quota.

Nelle fasi con i paracadute la situazione è simile a quella del pacco della stazione meteorologica. Dopo ogni apertura la sonda decelerò bruscamente e poi si stabilizzò su una velocità limite, prima di una trentina di metri al secondo con il paracadute piccolo, poi di pochi metri al secondo con quello principale. Su un pianeta con l'aria densa come quella terrestre, i paracadute funzionano bene, e la sonda aveva bisogno di pochissimo carburante per gli ultimi metri.

Durante la discesa con il paracadute principale, la velocità limite cambiò lentamente: l'aria più densa vicino al suolo frena di più, e la velocità limite diminuisce con la quota. Il registratore mostra una velocità che cala di pochi decimi di metro al secondo in circa un chilometro di discesa: in quella fase il moto è quasi uniforme, con un'accelerazione piccola che cambia lentamente.

## L'ultima fase {#razzi}

A una cinquantina di metri dal suolo, i razzi frenanti si accesero e portarono la velocità da pochi metri al secondo quasi a zero. In questa fase la spinta dei razzi era regolata da un computer che misurava la quota con un radar, e l'accelerazione era quasi costante per alcuni secondi. È la fase in cui le leggi del moto uniformemente accelerato descrivono meglio il moto, ed è anche quella che i progettisti calcolarono con quelle leggi: una decelerazione costante, scelta in modo che velocità e quota si annullassero insieme. La relazione senza il tempo dice quale decelerazione serve: per fermarsi da 6 m/s in 45 metri bastano $6^2/(2 \times 45) = 0{,}4$ m/s² oltre alla gravità, che va comunque compensata.

La sonda toccò il suolo a meno di mezzo metro al secondo. Il suo paracadute, sganciato un istante prima, si adagiò accanto a lei, dove si trova ancora.

## La gravità del luogo {#luogo}

Anche al suolo, l'accelerazione di gravità cambia da un punto all'altro del pianeta, di poco. La rotazione del pianeta riduce l'accelerazione misurata all'equatore rispetto ai poli, perché una parte dell'attrazione serve a tenere i corpi sulla loro traiettoria circolare; il pianeta, schiacciato ai poli dalla rotazione, ha inoltre i poli un poco più vicini al centro. Sulla Terra le due cause insieme fanno variare l'accelerazione di gravità di circa mezzo punto percentuale fra l'equatore e i poli, da circa 9,78 a circa 9,83 m/s². Su {{pianeta}}, che ruota più lentamente della Terra, l'effetto della rotazione è minore.

Variazioni più piccole vengono dalle rocce del sottosuolo: una massa densa di minerali sotto i piedi aumenta di un poco l'accelerazione, una grotta vuota la diminuisce. Per il calcolo della discesa di una sonda queste differenze sono irrilevanti; per la taratura di una bilancia commerciale, che misura un peso e lo converte in massa, quelle fra l'equatore e i poli contano già. Il valore di {{g|3}} m/s² della scheda del pianeta è un valore medio, misurato vicino alla colonia: chi lavora con precisione lo misura sul posto.

## Il limite della velocità della luce {#luce}

C'è un limite all'accelerazione costante che nessuna sonda ha mai sfiorato, ma che una semplice moltiplicazione rende evidente. Un'astronave che accelerasse con 9,81 m/s², la gravità terrestre, per un anno intero raggiungerebbe, secondo la legge $v = at$, una velocità di circa {{vc}} m/s, superiore alla velocità della luce. La relatività ristretta lo vieta. Un'accelerazione costante, misurata a bordo dagli accelerometri dell'astronave, produce una velocità che si avvicina sempre più a quella della luce senza raggiungerla mai; vista da un osservatore fermo, l'accelerazione dell'astronave diminuisce man mano che la sua velocità cresce. La legge $v = v_0 + at$ è un'approssimazione valida finché le velocità restano molto minori di quella della luce.

## Un elenco di cautele {#cautele}

La discesa della sonda suggerisce un elenco di domande da porsi prima di usare le leggi del moto uniformemente accelerato. Le distanze in gioco sono piccole rispetto al raggio del pianeta, in modo che la gravità resti costante? La velocità è abbastanza bassa, o l'oggetto abbastanza compatto e pesante, da rendere trascurabile la resistenza dell'aria? Le forze che agiscono, come la spinta di un motore, sono regolate per restare costanti? Le velocità sono molto minori di quella della luce? Se tutte le risposte sono sì, le tre leggi funzionano; se una sola è no, si spezza il moto in tratti, si usa un modello migliore o si calcola passo dopo passo.

## Domande di controllo {#controllo}

::: esercizio La gravità in orbita [medio]
Una stazione orbita intorno al pianeta a 400 km di quota. Quanto vale lì l'accelerazione di gravità, in percentuale di quella al suolo?
>>> soluzione
$(R/(R + 400))^2 = ({{R|0}}/({{R|0}} + 400))^2 \approx 0{,}86$: circa l'86 per cento di quella al suolo. Gli astronauti in orbita sono soggetti quasi alla stessa gravità; sembrano senza peso perché cadono liberamente insieme alla stazione.
:::

::: esercizio Un anno a un g [avanzato]
Secondo la legge $v = at$, dopo quanti giorni un'astronave che accelera con 9,81 m/s² raggiungerebbe la velocità della luce? Che cosa dice la relatività?
>>> soluzione
$t = c/a \approx 3{,}0 \times 10^8/9{,}81 \approx 3{,}06 \times 10^7$ s, circa 354 giorni. La relatività dice che la velocità si avvicina a $c$ senza raggiungerla: dopo quel tempo, per un osservatore fermo, l'astronave va a circa il 70 per cento della velocità della luce.
:::
