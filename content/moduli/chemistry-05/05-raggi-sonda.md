---
id: m05
titolo: I raggi X della vecchia sonda
sottotitolo: Lo spettro di fluorescenza registrato da una sonda automatica su una roccia di {{pianeta}}, da leggere con la legge di Moseley per riconoscere gli elementi e scoprire una riga ingannevole
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: numero atomico e legge di Moseley; periodi, gruppi e blocchi; energia di ionizzazione; ordini di grandezza
fonti: H. G. J. Moseley, The high-frequency spectra of the elements, Philosophical Magazine 26 (1913) 1024-1034; A. C. Thompson e altri, X-ray Data Booklet, Lawrence Berkeley National Laboratory, 3ª edizione, 2009, tabella delle energie delle righe di emissione; R. Gellert e altri, Alpha particle X-ray spectrometer (APXS): results from Gusev crater and calibration report, Journal of Geophysical Research 111 (2006) E02S05; Libro della galassia, capitolo «Periodicità e carica efficace», sezione «Il numero atomico»
---
## La sonda {#sonda}

Molto prima che la stazione esistesse, una sonda automatica atterrò su {{pianeta}} per studiarne il suolo. Oggi è ferma su un pianoro a qualche ora di cammino da {{colonia}}, coperta di brina, ma la sua memoria è stata recuperata. Fra i dati c'è lo spettro di uno strumento che bombardava le rocce con particelle e raggi X e ne registrava la fluorescenza: ogni elemento colpito emette raggi X con energie caratteristiche, le stesse righe che Henry Moseley misurò nel 1913. Il rivelatore lavorava meglio al freddo, e la sonda misurava di notte. Ayşe Yıldız ha estratto lo spettro di una roccia scura e l'ha consegnato alla classe con una sola istruzione: riconoscere gli elementi usando soltanto la legge di Moseley, senza tabelle.

## I dati {#dati}

Lo strumento registra il numero di fotoni in funzione della loro energia. Ogni picco corrisponde a una riga di un elemento; la sua posizione dice quale elemento, la sua altezza dà un'indicazione della quantità.

| Picco | Energia (keV) | Conteggi |
|---|---|---|
| 1 | 1,25 | 820 |
| 2 | 1,49 | 1540 |
| 3 | 1,74 | 5200 |
| 4 | 2,31 | 610 |
| 5 | 2,62 | 280 |
| 6 | 3,31 | 450 |
| 7 | 3,69 | 2900 |
| 8 | 4,51 | 520 |
| 9 | 5,90 | 340 |
| 10 | 6,40 | 9800 |
| 11 | 7,06 | 1270 |
| 12 | 7,48 | 90 |
| 13 | 8,64 | 70 |
| 14 | 14,17 | 60 |
| 15 | 15,78 | 110 |

La risoluzione dello strumento è di circa 0,15 keV: due righe più vicine di così si confondono in un picco solo.

## Il metodo {#metodo}

Per la riga $\mathrm{K}\alpha$ la legge di Moseley, nella forma del modello di Bohr con la carica schermata di un'unità, dà

$$E \simeq 10{,}2\un{eV}\,(Z-1)^2\qquad\Longrightarrow\qquad Z \simeq 1 + \sqrt{\frac{E}{10{,}2\un{eV}}}.$$

Per il picco 3, a 1740 elettronvolt, si ottiene $Z \simeq 1 + 13{,}06 = 14{,}06$: il silicio. Ripetendo il calcolo per tutti i picchi si ottengono numeri quasi interi: 12,1 per il primo, il magnesio; 13,1 per il secondo, l'alluminio; 16,0 per lo zolfo, 17,0 per il cloro, 19,0 per il potassio, 20,0 per il calcio, 22,0 per il titanio, 25,1 per il manganese, 26,1 per il ferro, 28,1 per il nichel, 30,1 per lo zinco. Per i due picchi ad alta energia si trovano 38,3 e 40,3, cioè lo stronzio e lo zirconio: lo scarto dall'intero cresce con il numero atomico, perché la schermatura reale non vale esattamente un'unità e gli elettroni interni degli atomi pesanti si muovono a velocità per cui il modello di Bohr non basta più.

## La riga ingannevole {#inganno}

Il picco 11, a 7,06 keV, dà $Z \simeq 27{,}3$: il calcolo suggerisce il cobalto, la cui riga $\mathrm{K}\alpha$ cade a 6,93 keV. La differenza, 0,13 keV, è vicina alla risoluzione dello strumento, e la conclusione sembra ragionevole. Ayşe chiede però di guardare i conteggi. Il picco 11 contiene circa il 13 per cento dei conteggi del picco del ferro, e quel rapporto è proprio quello atteso fra la riga $\mathrm{K}\beta$ e la riga $\mathrm{K}\alpha$ del ferro. La riga $\mathrm{K}\beta$ nasce quando il posto vuoto nel guscio $n = 1$ viene occupato da un elettrone del guscio $n = 3$ invece che del guscio $n = 2$: il salto è più lungo e l'energia maggiore. Per il ferro cade a 7,06 keV. Il picco 11 è dunque il ferro una seconda volta.

La conferma viene dagli altri elementi. Se ci fosse cobalto in quantità paragonabile al nichel, comparirebbe anche la sua riga $\mathrm{K}\beta$, intorno a 7,65 keV, e lo spettro non la mostra. La lezione è generale: un'identificazione basata su una sola riga è fragile, e diventa solida quando tutte le righe attese di un elemento sono al loro posto con le intensità giuste.

## Una retta dai dati {#retta}

Riportando su un grafico la radice quadrata dell'energia dei picchi $\mathrm{K}\alpha$ in funzione del numero atomico assegnato, i punti si allineano su una retta. Fra il magnesio, con $\sqrt{E} \simeq 35{,}4\un{eV^{1/2}}$, e il ferro, con circa 80,0, la pendenza vale $(80{,}0 - 35{,}4)/(26 - 12) \simeq 3{,}19$, il valore previsto, $\sqrt{10{,}2}$. È lo stesso grafico che convinse Moseley che il numero d'ordine degli elementi fosse una grandezza fisica, e che i numeri atomici dei suoi campioni fossero tutti consecutivi.

## Conteggi e quantità {#quantita}

La tentazione di leggere i conteggi come concentrazioni va respinta. Il ferro ha il picco più alto, e la roccia è certamente ricca di ferro, ma il rapporto fra i conteggi del ferro e quelli del magnesio esagera la differenza fra le loro quantità. Gli elementi leggeri emettono raggi X meno spesso, perché un atomo eccitato tende a liberarsi dell'energia espellendo un altro elettrone invece che emettendo un fotone; i loro raggi X, poco energetici, vengono inoltre assorbiti dalla roccia stessa e dall'aria fra roccia e rivelatore. Sulla Terra gli strumenti portatili faticano a vedere elementi più leggeri del magnesio; su {{pianeta}}, con un'atmosfera di {{pBar|2}} bar, l'assorbimento dell'aria è molto minore. Per passare dai conteggi alle concentrazioni servono tarature con rocce di composizione nota, che la sonda portava con sé su una piccola piastra.

## Che cosa diceva la roccia {#roccia}

Messi insieme, gli elementi riconosciuti raccontano la storia della roccia. Silicio, magnesio, ferro, calcio e alluminio in abbondanza, con poco potassio e un po' di titanio, sono la firma di un basalto, una roccia vulcanica scura formata da silicati di ferro e magnesio. Lo zolfo e il cloro, presenti in quantità maggiori di quanto un basalto ne contenga di solito, indicano invece la presenza di sali depositati sulla superficie, forse da acque antiche evaporate o da gas vulcanici. Il nichel, lo zinco, lo stronzio e lo zirconio, in tracce, sono gli elementi che i geochimici usano come impronte per riconoscere l'origine di una roccia. Le sonde inviate su Marte hanno trovato nel suolo marziano una composizione simile, basalto ricoperto da una patina di solfati e cloruri. La legge di Moseley, nata per mettere in ordine la tavola, è diventata uno strumento per leggere la storia dei pianeti.

## Domande sui dati {#esercizi}

::: esercizio Un picco in più [medio]
In un secondo spettro compare un picco a 8,05 keV. Usa la legge di Moseley per identificare l'elemento, e indica dove dovresti trovare la sua riga $\mathrm{K}\beta$, sapendo che per gli elementi di quella zona cade a circa 1,1 volte l'energia della $\mathrm{K}\alpha$.
>>> soluzione
$Z \simeq 1 + \sqrt{8050/10{,}2} \approx 29{,}1$: il rame. La riga $\mathrm{K}\beta$ dovrebbe cadere intorno a 8,9 keV; la misura dà 8,90.
:::

::: esercizio La pendenza [medio]
Calcola la pendenza della retta fra il calcio e lo zinco, usando i picchi 7 e 13. Confrontala con quella fra magnesio e ferro.
>>> soluzione
$\sqrt{3690} \approx 60{,}7$ e $\sqrt{8640} \approx 93{,}0$; la pendenza vale $(93{,}0 - 60{,}7)/(30 - 20) \approx 3{,}2$, come fra magnesio e ferro.
:::
