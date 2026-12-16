---
id: m18
titolo: Dove la termodinamica non basta
sottotitolo: Sovratensioni, potenziali misti e altri limiti del calcolo
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: sovratensione; equazione di Nernst; potenziale standard di riduzione; elettrolisi; corrosione; forza elettromotrice
fonti: J. Tafel, Über die Polarisation bei kathodischer Wasserstoffentwicklung, Zeitschrift für physikalische Chemie 50 (1905) 641-712; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2ª edizione, Wiley, 2001, capitoli 1 e 3; D. A. Jones, Principles and Prevention of Corrosion, 2ª edizione, Prentice Hall, 1996, capitolo 3; M. Pourbaix, Atlas of Electrochemical Equilibria in Aqueous Solutions, NACE, 1974; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «Errori frequenti»
---

## Che cosa il calcolo promette {#promette}

I potenziali standard e l'equazione di Nernst danno il verso delle reazioni e il potenziale all'equilibrio, e chi li usa senza cautela ne ricava tre conclusioni sbagliate.

La prima è che una reazione con forza elettromotrice positiva avvenga. La seconda è che l'elettrolisi richieda la tensione calcolata. La terza è che un potenziale misurato corrisponda a una coppia identificabile.

Il quaderno degli elettrodi raccoglie i cinque casi in cui il calcolo termodinamico si discosta dalla realtà, e Beatrix Keller li fa copiare a chiunque entri nell'impianto.

## Primo caso: la sovratensione {#sovratensione}

È il caso più importante e quello che decide la progettazione degli impianti.

Perché una reazione elettrodica proceda a velocità utile serve una tensione maggiore di quella di equilibrio, e il supplemento si chiama **sovratensione**. La sua entità dipende dal materiale dell'elettrodo, dalla densità di corrente e dalla reazione.

La relazione fra sovratensione e densità di corrente fu stabilita da Julius Tafel nel 1905:

$$\eta = a + b\log j ,$$

dove $j$ è la densità di corrente e $b$, detta pendenza di Tafel, vale tipicamente fra 0,03 e 0,12 volt per decade.

La dipendenza logaritmica ha una conseguenza che vale la pena di fissare: decuplicare la corrente costa soltanto una pendenza di Tafel in più di tensione. Un impianto può quindi lavorare a densità di corrente elevate senza pagarla in proporzione, ed è il motivo per cui le celle industriali lavorano a correnti che in laboratorio sembrerebbero enormi.

La tabella raccoglie le sovratensioni per lo sviluppo di idrogeno su diversi materiali, a una densità di corrente di 1 000 ampere per metro quadrato.

| Materiale | Sovratensione (V) |
|---|---|
| platino platinato | 0,07 |
| platino liscio | 0,29 |
| nichel | 0,42 |
| ferro | 0,56 |
| rame | 0,80 |
| zinco | 1,06 |
| mercurio | 1,30 |

Lo spread di 1,2 volt fra il platino e il mercurio è enorme, e decide quali processi siano possibili. La produzione elettrolitica dello zinco esiste soltanto perché la sovratensione dell'idrogeno sullo zinco è altissima: senza di essa, al potenziale di deposizione dello zinco si svilupperebbe idrogeno invece di depositarsi metallo.

## Secondo caso: la reazione che non avviene {#nonavviene}

Molte reazioni con forza elettromotrice positiva non si osservano, perché la loro velocità è trascurabile.

L'esempio che il quaderno riporta è l'ossidazione dell'acqua da parte dell'ossigeno disciolto in presenza di ioni ferrosi: la termodinamica la prevede, e in acqua neutra e fredda richiede mesi.

Un esempio più rilevante per l'impianto riguarda il piombo. Il suo potenziale, meno 0,13 volt, lo rende ossidabile dagli ioni idrogeno in soluzione acida, e una lamina di piombo in acido solforico diluito si copre invece di solfato di piombo, che è insolubile e protegge il metallo. È l'inverso del caso precedente: la reazione comincia e si ferma da sola.

La morale che il quaderno trae è che la termodinamica dice che cosa è permesso e la cinetica che cosa accade, come nel pianeta dell'equilibrio.

## Terzo caso: il potenziale misto {#misto}

Il terzo caso riguarda le misure.

Un elettrodo inerte immerso in una soluzione che contiene più coppie redox assume un potenziale che non coincide con nessuno dei potenziali di equilibrio delle singole coppie: si porta al valore in cui la corrente anodica complessiva eguaglia quella catodica, e quel valore si chiama **potenziale misto**.

Il potenziale di corrosione di un metallo è esattamente un potenziale misto: si stabilisce dove la velocità di ossidazione del metallo eguaglia quella di riduzione dell'ossigeno o degli ioni idrogeno.

La conseguenza per le misure è che un potenziale letto in una soluzione complessa non si può attribuire a una coppia senza prove ulteriori. Il quaderno riporta il caso di una misura sul bagno di lisciviazione, interpretata come potenziale della coppia ferro e poi risultata un potenziale misto fra ferro, manganese e ossigeno disciolto.

## Quarto caso: le specie che non si equilibrano {#equilibrano}

Alcune coppie redox sono così lente che l'elettrodo non si equilibra con esse, e il loro potenziale non si misura in modo diretto.

Le coppie dell'ossigeno sono l'esempio principale. La semireazione ossigeno-acqua ha un potenziale standard di più 1,23 volt, e un elettrodo di platino in acqua aerata legge circa 0,8 volt, con una dispersione di decine di millivolt fra misure successive. La ragione è che lo scambio di quattro elettroni richiede passaggi intermedi lenti, e l'elettrodo non raggiunge mai l'equilibrio.

Lo stesso vale per molte coppie dell'azoto e dello zolfo, e per le coppie che coinvolgono la rottura di legami covalenti.

La conseguenza è che i potenziali tabulati per queste coppie sono calcolati dalle energie di Gibbs invece che misurati, e vanno usati per prevedere il verso delle reazioni e non il potenziale di un elettrodo.

## Quinto caso: le attività {#attivita}

L'ultimo caso è lo stesso dei pianeti precedenti.

L'equazione di Nernst contiene le attività, e usarla con le concentrazioni introduce un errore che cresce con la forza ionica. Per una coppia che scambia uno ione monovalente, a forza ionica 0,1 molari, l'errore vale circa 0,006 volt; per una coppia con ioni bivalenti, 0,02 volt.

I bagni industriali lavorano a forze ioniche di uno o due molari, dove la correzione vale decine di millivolt e le teorie di Debye e Hückel non si applicano. Nella pratica si usano potenziali formali, cioè misurati nelle condizioni di lavoro, invece dei potenziali standard.

Il quaderno prescrive che ogni potenziale riportato per un bagno dell'impianto sia un potenziale formale, con la composizione del bagno indicata.

## Come riconoscere quando il calcolo basta {#basta}

Cinque controlli, che il quaderno riporta in fondo alla pagina.

La reazione ha una velocità nota o misurata, invece di essere soltanto permessa?

Le sovratensioni ai due elettrodi sono note per i materiali in uso e alla densità di corrente prevista?

Il potenziale misurato è attribuibile a una coppia sola, cioè la soluzione ne contiene una sola in quantità apprezzabile?

La coppia in questione si equilibra con l'elettrodo in tempi ragionevoli?

La forza ionica è bassa, oppure si usano potenziali formali misurati nelle condizioni di lavoro?

Beatrix fa notare che i primi due controlli riguardano il progetto e gli ultimi tre la misura, e che l'errore più costoso dell'impianto è stato dimenticare il secondo.

## Domande {#esercizi}

::: esercizio La pendenza di Tafel [medio]
Con una pendenza di Tafel di 0,12 volt per decade, quanta tensione in più serve per decuplicare la corrente?
>>> soluzione
Esattamente 0,12 volt, perché la sovratensione dipende dal logaritmo della densità di corrente. Decuplicare la corrente aggiunge una pendenza di Tafel.
:::

::: esercizio Lo zinco che si deposita [avanzato]
Perché la produzione elettrolitica dello zinco è possibile, pur avendo lo zinco un potenziale più negativo di quello dell'idrogeno?
>>> soluzione
Perché la sovratensione per lo sviluppo di idrogeno sullo zinco è altissima, oltre un volt. Alla tensione a cui lo zinco si deposita, la velocità di sviluppo dell'idrogeno è ancora bassa, e la maggior parte della corrente va nel deposito di metallo.
:::

::: esercizio Il potenziale misto [medio]
Che cos'è un potenziale misto, e perché il potenziale di corrosione ne è un esempio?
>>> soluzione
È il potenziale a cui un elettrodo si porta quando più coppie sono presenti, dove la corrente anodica complessiva eguaglia quella catodica. Il potenziale di corrosione è quello a cui la velocità di ossidazione del metallo eguaglia la velocità di riduzione dell'ossidante ambientale.
:::

::: esercizio Il potenziale formale [medio]
Perché nei bagni industriali si usano potenziali formali invece di quelli standard?
>>> soluzione
Perché a forze ioniche di uno o due molari le attività si discostano molto dalle concentrazioni e le teorie di correzione non si applicano. Un potenziale formale è misurato nelle condizioni di lavoro e incorpora quegli scostamenti.
:::
