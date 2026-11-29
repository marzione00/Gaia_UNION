---
id: m14
titolo: Dove finiscono i principi
sottotitolo: Limiti delle idealizzazioni, discussi nella miniera abbandonata davanti a un compressore fermo da anni, sul rendimento a massima potenza di Curzon e Ahlborn, sulle fluttuazioni che nei sistemi minuscoli fanno scendere l'entropia per un istante, sul diavoletto di Maxwell e sul costo minimo di Landauer per cancellare un bit, e sul terzo principio che rende irraggiungibile lo zero assoluto
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: ciclo di Carnot; secondo principio; entropia statistica di Boltzmann; produzione di entropia e qualità dell'energia; motori termici e rendimento
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafi «Secondo principio ed entropia statistica» e «Produzione di entropia e qualità dell'energia»; F. L. Curzon e B. Ahlborn, «Efficiency of a Carnot engine at maximum power output», American Journal of Physics 43 (1975); R. Landauer, «Irreversibility and heat generation in the computing process», IBM Journal of Research and Development 5 (1961)
c-ec: (1-340/993)*100
c-eca: (1-sqrt(340/993))*100
c-kl: 1.381e-23*T*ln(2)*1e21
c-kb: 1.381e-23*T*ln(2)*1e15*1e6
---
## Il compressore fermo {#compressore}

La Miniera Loca fu la prima miniera di {{colonia}}, chiusa quando la vena di sale si esaurì. Nella sua galleria principale, depressurizzata da anni, resta un vecchio compressore a pistoni, coperto di polvere fine. Fatou Ndiaye vi entra in tuta con Paloma Reyes, che deve recuperarne le valvole, e davanti alla macchina ferma le pone una domanda che la incuriosisce da quando ha studiato Carnot: se il ciclo di Carnot è il migliore possibile, perché nessuno lo costruisce?

Paloma risponde che i principi della termodinamica sono esatti, ma alcune delle idealizzazioni che li accompagnano hanno confini precisi. Ne elenca alcuni, dal più pratico al più profondo.

## Il prezzo della lentezza {#lentezza}

Il ciclo di Carnot raggiunge il rendimento massimo perché scambia calore senza differenze di temperatura: il gas, durante l'espansione isoterma, è alla stessa temperatura della sorgente calda. Ma il calore passa soltanto se c'è una differenza di temperatura, e tanto più lentamente quanto più quella differenza è piccola. Un ciclo di Carnot perfetto impiegherebbe un tempo infinito, e produrrebbe una potenza nulla.

Un motore reale deve produrre potenza, e quindi scambia calore attraverso differenze finite: il gas, nella fase calda, è più freddo della sorgente, e nella fase fredda più caldo. Nel 1975 Frank Curzon e Boris Ahlborn, all'Università della Columbia Britannica, studiarono un motore di Carnot con scambi di calore finiti, e trovarono che il rendimento a cui la potenza è massima vale, in un modello semplice,

$$\eta_\text{CA} = 1 - \sqrt{\frac{T_c}{T_h}}.$$

Per i motori della centrale, fra 993 e 340 K, il rendimento di Carnot è del {{ec|0}} per cento, quello di Curzon e Ahlborn del {{eca|0}} per cento: un valore molto più vicino al 38 per cento che i motori raggiungono davvero. Il risultato ha dato origine a un intero campo di studi, la termodinamica a tempo finito. Vale per un modello particolare, senza la generalità di una legge; ma spiega bene perché le centrali reali stanno ben sotto il limite di Carnot anche quando sono ben progettate.

## Le fluttuazioni {#fluttuazioni}

Il secondo principio dice che in un sistema isolato l'entropia non diminuisce. Nell'interpretazione di Boltzmann, però, questa è una legge statistica: l'entropia cresce perché i macrostati con più microstati sono enormemente più probabili. In un sistema con pochissime particelle, la probabilità di una diminuzione non è più trascurabile.

Negli anni Novanta i fisici Denis Evans, Debra Searles e altri ricavarono i teoremi di fluttuazione, che danno la probabilità di osservare, in un piccolo sistema e per un tempo breve, una produzione di entropia negativa. Nel 2002 un gruppo dell'Università Nazionale Australiana li verificò seguendo una minuscola sferetta di plastica trascinata nell'acqua da un raggio laser: per intervalli brevi, la sferetta a volte riceveva energia dal moto delle molecole d'acqua invece di cederne. Su tempi più lunghi, o con sistemi più grandi, quelle eccezioni scomparivano, e il secondo principio tornava a valere senza deroghe pratiche.

## Il diavoletto di Maxwell {#diavoletto}

Nel 1867 James Clerk Maxwell immaginò un essere minuscolo, poi chiamato diavoletto, che sorveglia una porticina fra due scomparti di gas alla stessa temperatura. Il diavoletto apre la porta soltanto quando una molecola veloce va da sinistra a destra, o una lenta da destra a sinistra. Senza compiere lavoro, sembra, separerebbe le molecole veloci da quelle lente, e creerebbe una differenza di temperatura dal nulla, contro il secondo principio.

La soluzione dell'enigma richiese quasi un secolo. Il diavoletto deve misurare la velocità delle molecole e ricordare il risultato; la sua memoria, finita, va prima o poi cancellata. Nel 1961 Rolf Landauer, all'IBM, mostrò che cancellare un bit d'informazione produce almeno un'entropia $k_B\ln 2$, e quindi dissipa almeno un calore $k_BT\ln 2$. Alla temperatura del pianeta, {{T|0}} K, sono circa {{kl|1}} × 10⁻²¹ joule per bit. Il bilancio dell'entropia del diavoletto, memoria compresa, rispetta il secondo principio. Nel 2012 un esperimento con una sferetta intrappolata da un laser misurò il calore dissipato cancellando un bit, e trovò che si avvicina al limite di Landauer senza mai scendere sotto di esso.

Il limite ha un significato pratico. Un calcolatore che cancellasse un milione di miliardi di bit al secondo, a questa temperatura, dissiperebbe per questo motivo almeno circa {{kb|1}} milionesimi di watt: niente, rispetto a quanto dissipano oggi i circuiti reali. I calcolatori sono molto lontani dal limite, ma il limite esiste.

## L'equilibrio locale {#locale}

C'è un limite più sottile, che riguarda la parola stessa «temperatura». La termodinamica è nata per descrivere stati d'equilibrio, in cui la temperatura e la pressione sono le stesse in tutto il sistema. Un motore in funzione, un fiume d'aria calda sopra il lago, il gas che esce da una falla sono lontani dall'equilibrio: le loro grandezze cambiano da un punto all'altro e da un istante all'altro.

Si continua a usare la termodinamica grazie all'ipotesi dell'equilibrio locale: ogni piccola porzione del sistema, abbastanza grande da contenere moltissime molecole e abbastanza piccola da avere grandezze quasi uniformi, è vicina all'equilibrio, e le si può attribuire una temperatura e un'entropia. L'ipotesi funziona finché le grandezze cambiano poco sulla scala del cammino libero medio delle molecole. Nelle onde d'urto, nei gas rarefattissimi dell'alta atmosfera e nei dispositivi più piccoli fallisce, e servono descrizioni più dettagliate, che seguono le distribuzioni delle velocità delle molecole invece della sola temperatura.

## Il terzo principio {#terzo}

Paloma chiude con il confine più basso della termodinamica. All'inizio del Novecento Walther Nernst studiò le reazioni chimiche a temperature sempre più basse, e formulò quello che oggi si chiama terzo principio: avvicinandosi allo zero assoluto, l'entropia di un cristallo perfetto tende a zero, e le variazioni di entropia di qualunque trasformazione si annullano. Una conseguenza è che lo zero assoluto resta irraggiungibile con un numero finito di passi: ogni ciclo di raffreddamento toglie una frazione dell'entropia residua, e la temperatura si avvicina allo zero senza toccarlo. I laboratori di oggi raggiungono miliardesimi di kelvin, mai lo zero.

## Riassunto {#riassunto}

I principi della termodinamica sono esatti, e alcune idealizzazioni che li accompagnano hanno confini precisi. Un ciclo di Carnot perfetto richiederebbe un tempo infinito; con scambi di calore finiti, il rendimento a massima potenza vale, in un modello semplice, $1 - \sqrt{T_c/T_h}$, vicino a quello dei motori reali. Il secondo principio è una legge statistica: nei sistemi minuscoli e per tempi brevi l'entropia può diminuire, con probabilità date dai teoremi di fluttuazione. Il diavoletto di Maxwell viene sconfitto dal costo di cancellare l'informazione, almeno $k_BT\ln 2$ per bit secondo Landauer. Il terzo principio dice che l'entropia tende a zero allo zero assoluto, e che lo zero assoluto non si raggiunge.

## Domande di controllo {#controllo}

::: esercizio Curzon e Ahlborn [base]
Calcola il rendimento di Carnot e quello di Curzon e Ahlborn per un motore fra 600 K e 300 K.
>>> soluzione
Carnot: $1 - 300/600 = 0{,}50$. Curzon e Ahlborn: $1 - \sqrt{0{,}5} \approx 0{,}29$.
:::

::: esercizio Il bit a temperatura ambiente [medio]
Quanto calore minimo dissipa la cancellazione di un bit a 300 K?
>>> soluzione
$k_BT\ln 2 = 1{,}381 \times 10^{-23} \times 300 \times 0{,}693 \approx 2{,}9 \times 10^{-21}$ J.
:::

::: esercizio La sferetta e il bicchiere [avanzato]
Perché nell'esperimento con la sferetta si osservano brevi diminuzioni di entropia, mentre in un bicchiere d'acqua non si vede mai il calore passare dal freddo al caldo?
>>> soluzione
La probabilità di una produzione di entropia negativa cala in modo esponenziale con la sua grandezza. Per una sferetta, su tempi brevi, l'entropia in gioco è di poche volte $k_B$, e le eccezioni sono frequenti; in un bicchiere coinvolgono miliardi di miliardi di molecole, e la probabilità diventa così piccola da non osservarsi mai.
:::
