---
id: m11
titolo: Misurare l'acqua che non si vede
sottotitolo: Come il titolatore dell'avamposto di {{pianeta}} determina l'acqua contenuta in un campione con la reazione scoperta da Karl Fischer, perché un prodotto essiccato a massa costante può contenerne ancora, e come la misura corregge le rese dichiarate dal laboratorio
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: rese superiori al cento per cento; purezza e ricristallizzazione; resa teorica, effettiva e percentuale; bilanci di materia; ordini di grandezza
fonti: K. Fischer, Neues Verfahren zur maßanalytischen Bestimmung des Wassergehaltes von Flüssigkeiten und festen Körpern, Angewandte Chemie 48 (1935) 394-396; E. Scholz, Karl Fischer Titration, Springer, 1984, capitoli 1 e 4; ISO 760:1978, Determination of water - Karl Fischer method; Libro della galassia, capitolo «Resa e bilanci di materia», sezione «La purezza»
---
## A che cosa serve {#scopo}

L'avamposto di {{pianeta}} ha il laboratorio analitico che serve tutta la colonia, e fra i suoi strumenti c'è un titolatore automatico per l'acqua. Serve a rispondere a una domanda che ricorre in ogni relazione di laboratorio: quanta acqua contiene ancora un prodotto che sembra asciutto? La risposta cambia le rese, e cambia il dosaggio di ogni sostanza che la colonia prepara.

Elif Karaca ci porta la classe dopo il modulo sul faro, perché il centosettantaquattro per cento di quel registro era, in fondo, una misura d'acqua mancata.

## Perché la bilancia non basta {#bilancia}

L'essiccazione a massa costante è il metodo più semplice: si scalda il campione e lo si pesa finché due pesate coincidono. Funziona bene per l'umidità superficiale, e ha tre limiti. Alcuni solidi trattengono acqua di cristallizzazione che se ne va solo a temperature alte, dove la sostanza comincia a decomporsi. Altri, scaldati, perdono anche solventi o prodotti volatili, e la perdita di massa non è tutta acqua. Altri ancora riprendono umidità dall'aria mentre vengono trasportati alla bilancia, e la massa costante diventa irraggiungibile.

Nei tre casi la bilancia dice quanto il campione ha perso, mai che cosa ha perso. Il titolatore, invece, misura l'acqua e soltanto l'acqua.

## Il principio {#principio}

Karl Fischer, chimico in una raffineria tedesca, cercava nel 1935 un modo per misurare l'acqua nei prodotti petroliferi, e trovò una reazione che consuma l'acqua in modo quantitativo. Nella sua forma moderna coinvolge iodio, biossido di zolfo, un alcol e una base, e il punto essenziale è la proporzione: ogni mole d'acqua presente consuma esattamente una mole di iodio.

$$\mathrm{H_2O + I_2 + SO_2 + CH_3OH + 3\,RN \longrightarrow 2\,[RNH]I + [RNH]SO_4CH_3}$$

Finché nel recipiente c'è acqua, lo iodio aggiunto viene consumato; quando l'acqua finisce, lo iodio resta libero e lo strumento lo rileva perché la soluzione comincia a condurre corrente fra due elettrodi di platino. Il volume o la carica necessari a raggiungere quel punto misurano l'acqua.

## La versione a generazione elettrica {#coulometrica}

Il titolatore dell'avamposto appartiene alla famiglia coulometrica: invece di aggiungere una soluzione di iodio, lo genera sul posto ossidando lo ioduro presente nel reattivo, e conta la carica elettrica che ha impiegato. Il conto che lega la carica all'acqua è una stechiometria pura. Ogni mole di iodio richiede due moli di elettroni, e una mole di elettroni porta 96 485 coulomb; poiché una mole d'acqua consuma una mole di iodio, un milligrammo d'acqua, cioè $1/18{,}015$ di millimole, corrisponde a

$$\frac{2 \times 96\,485}{18\,015} \approx 10{,}71\ \text{coulomb}.$$

Lo strumento misura quindi l'acqua contando i coulomb, e il fattore 10,71 è scritto sulla targhetta. La versione coulometrica arriva a misurare decine di microgrammi d'acqua, cioè poche parti per milione in un campione di qualche grammo: cento volte meglio di qualunque bilancia del laboratorio.

## Un esempio: il sale delle serre {#sale}

Il laboratorio ha consegnato alle serre un lotto di nitrato di potassio dichiarato anidro, con una resa del 94 per cento. Il titolatore analizza 0,500 grammi del lotto e trova 11,2 milligrammi d'acqua, cioè il 2,24 per cento in massa. La conseguenza è doppia. Il sale utile nel lotto è il 97,76 per cento, e la resa va ricalcolata: $94 \times 0{,}9776 \approx 91{,}9$ per cento. E il dosaggio nelle soluzioni nutritive va corretto della stessa frazione, perché le serre pesano il sale credendolo secco.

Ingrid Solbakken, che usa lo stesso strumento per l'idrogeno in ingresso al forno, aggiunge il suo caso: l'acqua trascinata dal gas di riciclo avvelena lentamente il letto di minerale, e il titolatore è il solo modo per accorgersene prima che la conversione cali.

## Cautele {#cautele}

Lo strumento ha le sue insidie, e il quaderno del laboratorio le elenca. Il campione va introdotto in fretta, perché l'aria delle gallerie è secca ma non priva d'umidità, e un recipiente aperto a lungo assorbe acqua. Alcune sostanze interferiscono con la reazione: le aldeidi e i chetoni ne consumano l'alcol e danno risultati troppo alti, e per loro esistono reattivi speciali. I campioni che sciolgono male richiedono un solvente adatto, e quello che resta indisciolto non cede la sua acqua. Infine lo strumento va controllato ogni settimana con uno standard a contenuto d'acqua noto, perché è un metodo di confronto come tutti gli altri.

## Perché l'acqua conta nei bilanci {#bilanci}

Oltre alle rese, la misura dell'acqua entra in due bilanci che la colonia tiene con attenzione. Il primo è quello dell'acqua stessa, la sostanza più preziosa di {{colonia}}: ogni chilogrammo di sale consegnato alle serre con il tre per cento d'umidità porta con sé trenta grammi d'acqua, e su una tonnellata di sali all'anno sono trenta chilogrammi che escono dal ciclo del recupero senza comparire in nessuna portata.

Il secondo è quello dei gas del forno. L'acqua trascinata dal gas di riciclo si somma a quella prodotta dalla reazione, e chi misurasse l'acqua condensata senza sapere quanta ne era già nel gas sopravvaluterebbe la conversione. Ingrid ha trovato così, due anni fa, una discrepanza del quattro per cento fra la conversione calcolata dall'acqua raccolta e quella misurata dal cromatografo: la differenza era l'umidità del gas in ingresso.

Elif ne ricava la lezione per la classe. Una grandezza che non si misura finisce prima o poi in un bilancio come errore, e l'acqua è la più sfuggente di tutte, perché è dappertutto, perché la bilancia la confonde con altre perdite e perché i campioni la scambiano con l'aria mentre si attende il proprio turno allo strumento.

## Domande {#esercizi}

::: esercizio La carica e l'acqua [medio]
Un'analisi consuma 53,6 coulomb. Quanta acqua conteneva il campione?
>>> soluzione
$53{,}6/10{,}71 \approx 5{,}00$ milligrammi.
:::

::: esercizio La resa corretta [medio]
Un prodotto dichiarato al 98 per cento di resa contiene, al titolatore, il 3,5 per cento d'acqua. Qual è la resa riferita al prodotto secco?
>>> soluzione
$98 \times 0{,}965 \approx 94{,}6$ per cento.
:::

::: esercizio L'acqua nascosta nei sali [medio]
Una tonnellata di sali all'anno contiene in media il 2,5 per cento d'acqua. Quanta acqua esce così dal ciclo del recupero in cinque anni?
>>> soluzione
Venticinque chilogrammi all'anno, cioè 125 chilogrammi in cinque anni.
:::
