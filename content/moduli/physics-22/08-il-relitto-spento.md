---
id: m08
titolo: Il relitto spento
sottotitolo: Errore discusso dentro il relitto di un lander da carico, dove i coloni recuperano pezzi di ricambio, sull'idea diffusa che un apparecchio scollegato sia innocuo, sulla carica che un condensatore conserva per giorni, sull'energia che può liberare e sul modo sicuro di scaricarlo
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: energia del condensatore; capacità; potenziale e differenza di potenziale; dielettrici e costante dielettrica
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafi «Potenziale, conduttori, capacità e dielettrici» ed «Energia immagazzinata in un condensatore»
c-ty: 100000*1000e-6
---
## Il lander di Loten {#lander}

Il relitto Loten è un lander da carico che si posò male, molti anni fa, su un pendio di ghiaia a sud dell'altopiano. Lo scafo è inclinato e la stiva aperta, ma l'elettronica di bordo è in buona parte intatta, e i coloni di {{colonia}} lo visitano di tanto in tanto per recuperare cavi, motori e convertitori di potenza. Questa volta Elisa Lombardi accompagna Rodrigo Albornoz, che deve smontare l'alimentatore di un argano.

La batteria del lander, ricollegata il giorno prima per provare l'argano, è stata staccata di nuovo, e il quadro elettrico è spento. Elisa allunga la mano verso i morsetti di un grosso cilindro grigio dentro l'alimentatore, e Rodrigo la ferma. Il cilindro è un condensatore da mille microfarad, e sulla sua etichetta c'è scritto 900 volt.

## L'errore {#errore}

L'idea che un apparecchio staccato dalla sua fonte di energia sia innocuo è comprensibile. Senza batteria e senza rete nessuna corrente arriva dall'esterno, e la tensione dovrebbe sparire con l'interruttore. Per le resistenze e per i fili è così. Per i condensatori invece è falso.

Un condensatore carico, una volta scollegato, conserva le cariche separate sulle sue armature, perché nulla le riporta insieme: l'isolante fra le armature impedisce il passaggio della corrente. La carica resta, e con lei la tensione $V = Q/C$ e l'energia $\frac12CV^2$. Il condensatore si scarica soltanto attraverso le piccole correnti di perdita dell'isolante o attraverso un circuito esterno.

## Quanto dura la carica {#durata}

Le correnti di perdita di un buon condensatore sono minuscole. Un isolante con una resistenza di un miliardo di ohm fra le armature di un condensatore da cento microfarad lo scarica con un tempo caratteristico $\tau = RC = 10^9 \cdot 10^{-4}$ s $= 10^5$ s, più di un giorno; dopo un tempo $\tau$ la tensione è scesa a circa un terzo, dopo cinque volte $\tau$ a meno dell'uno per cento. Condensatori di qualità migliore possono tenere la carica per settimane.

Per questo gli alimentatori ben progettati hanno una resistenza di scarica collegata in parallelo al condensatore, che lo svuota dopo lo spegnimento. Con centomila ohm su mille microfarad il tempo caratteristico è di {{ty|0}} secondi: partendo da 800 volt, dopo un minuto e mezzo la tensione supera ancora i trecento volt, dopo otto minuti è scesa sotto i dieci. E una resistenza di scarica può guastarsi, soprattutto in un relitto rimasto anni al caldo umido o, come qui, a più di ottanta gradi.

## Quanta energia {#energia}

Il condensatore dell'argano, se fosse ancora carico a 800 volt, conterrebbe

$$U = \tfrac12 CV^2 = \tfrac12 \cdot 10^{-3} \cdot 800^2\ \text{J} = 320\ \text{J},$$

più dell'energia di una tipica scarica di un defibrillatore. Liberata attraverso una mano e un braccio, con un percorso che può attraversare il torace, è pericolosa. Liberata attraverso un cacciavite che tocca entrambi i morsetti, produce un lampo, uno schiocco e una goccia di metallo fuso: la resistenza del cacciavite è piccolissima, e la corrente di scarica raggiunge migliaia di ampere.

Anche la tensione da sola conta. Sopra qualche decina di volt la corrente attraverso la pelle diventa sufficiente a disturbare i muscoli e il cuore, e le norme internazionali considerano a basso rischio soltanto le tensioni continue fino a 120 volt e quelle alternate fino a 50.

## Il modo giusto {#procedura}

Rodrigo mostra a Elisa la procedura. Prima misura la tensione ai capi del condensatore con un voltmetro adatto a quelle tensioni, tenendo le mani sui puntali isolati. Il voltmetro segna 312 volt: a un giorno dallo spegnimento, il condensatore conserva ancora una cinquantina di joule. Poi collega ai morsetti un'asta di scarica, un bastone isolante che porta una resistenza di qualche migliaio di ohm in serie con un cavo: la resistenza limita la corrente e trasforma l'energia in calore in una decina di secondi, senza scintille violente. Infine misura di nuovo, trova zero, e lascia i morsetti collegati fra loro con un filo per tutto il tempo del lavoro.

## La tensione che ritorna {#ritorno}

Quel filo lasciato in cortocircuito ha una ragione precisa. In molti condensatori, soprattutto quelli grandi e d'alta tensione, una parte della polarizzazione del dielettrico si rilassa lentamente: quando il condensatore viene scaricato in fretta, le molecole dell'isolante restano per un po' orientate, e mentre si riordinano fanno ricomparire sulle armature una parte della tensione. Il fenomeno si chiama assorbimento dielettrico, e per questo i condensatori d'alta tensione vengono conservati con i morsetti collegati. Un condensatore scaricato una volta può tornare a mordere.

## Un secondo equivoco {#secondo}

Elisa, ripensandoci, si accorge di avere un'idea vaga di che cosa il condensatore contenga. Si dice spesso che un condensatore accumula carica, ma la sua carica netta è nulla: un'armatura porta $+Q$, l'altra $-Q$. Quello che il condensatore immagazzina è la separazione delle cariche, e con essa l'energia del campo fra le armature. Collegandolo a un circuito, la carica $Q$ passa da un'armatura all'altra attraverso il circuito, e l'energia del campo diventa lavoro.

## Il flash della fotocamera {#flash}

Rodrigo racconta che sulla Terra il caso più comune di scossa da condensatore riguarda un oggetto innocuo all'apparenza: il flash di una fotocamera. Per produrre un lampo di luce intensissimo in un millesimo di secondo, il flash carica un condensatore a circa trecento volt con una piccola batteria, attraverso un circuito che alza la tensione, e poi lo scarica in un tubo di gas. Un condensatore da 330 microfarad caricato a 300 volt contiene circa 15 joule, abbastanza per una scossa violenta e per bruciature sulle dita. Chi smonta una vecchia fotocamera per curiosità, convinto che una batteria da un volt e mezzo non possa fare male, trova sul circuito una tensione duecento volte maggiore, conservata dal condensatore anche dopo aver tolto la batteria. La lezione è la stessa del relitto: per conoscere il rischio di un circuito bisogna guardare i condensatori, oltre alla sorgente.

::: esercizio Il flash [base]
Quale carica porta il condensatore da 330 µF del flash a 300 V?
>>> soluzione
$Q = CV = 330 \times 10^{-6} \cdot 300 \approx 0{,}10$ C.
:::

## Riassunto {#riassunto}

Un apparecchio scollegato può essere pericoloso se contiene condensatori: un condensatore carico conserva carica, tensione ed energia finché un circuito o le perdite dell'isolante non lo scaricano, e le perdite possono richiedere giorni. Prima di lavorare su un circuito con condensatori bisogna misurare la tensione, scaricarli attraverso una resistenza e lasciarli in cortocircuito, perché l'assorbimento dielettrico può far ricomparire una parte della tensione. Un condensatore carico ha carica netta nulla e immagazzina energia nel campo fra le armature.

## Domande di controllo {#controllo}

::: esercizio L'energia residua [base]
Quanta energia contiene il condensatore da 1000 µF trovato a 312 V?
>>> soluzione
$U = \frac12 \cdot 10^{-3} \cdot 312^2 \approx 49$ J.
:::

::: esercizio La resistenza di scarica [medio]
Con quale resistenza in parallelo un condensatore da 470 µF si scarica con un tempo caratteristico di 20 s?
>>> soluzione
$R = \tau/C = 20/(470 \times 10^{-6}) \approx 43$ kΩ.
:::

::: esercizio La carica netta [base]
Un condensatore da 10 µF è carico a 100 V. Quale carica porta ciascuna armatura, e quale carica netta il condensatore?
>>> soluzione
Ogni armatura porta 1 mC, una positiva e una negativa; la carica netta è zero.
:::
