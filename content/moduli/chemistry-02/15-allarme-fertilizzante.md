---
id: m15
titolo: L'allarme del fertilizzante
sottotitolo: Cronaca di un rivelatore che scattò davanti a un carico di cloruro di potassio, e del conto che riportò la calma
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:serre-abbandonate, sito:abbandonato
concetti: radioattività e decadimenti; tempo di dimezzamento; abbondanza isotopica; isotopi; massa atomica media
fonti: International Atomic Energy Agency, Naturally Occurring Radioactive Material (NORM V), Proceedings Series, IAEA, Vienna, 2008, per l'attività del potassio nei fertilizzanti; J. Meija e altri, Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; Libro della galassia, capitolo «Atomi, isotopi e massa media», paragrafo «La radioattività»
c-wk: 39.098/74.55
c-nk: 1000*wk/39.098
c-n40: nk*1.17e-4*6.02214076e23
c-lam: ln(2)/(1.248e9*3.15576e7)
c-act: n40*lam
c-mass: 600
c-acar: act*mass/1e6
c-body: 70*0.002*1000*31
---
## Il bollettino {#bollettino}

Il bollettino di {{colonia}} del quarantesimo giorno della stagione riporta un episodio che per qualche ora mise in agitazione il magazzino. Un carico di seicento chilogrammi di cloruro di potassio, il fertilizzante per le serre, arrivato con l'ultima navetta e immagazzinato nel deposito delle vecchie serre abbandonate, fece scattare il rivelatore di radioattività installato al varco del deposito. Il rivelatore, tarato per segnalare un aumento dei conteggi superiore al doppio del fondo naturale, registrò un valore quasi triplo. Il magazziniere chiuse il varco e chiamò Lucía Ferraro, la tecnica della radioprotezione.

## La prima ipotesi {#ipotesi}

La prima ipotesi del magazziniere era una contaminazione: un sacco del carico poteva aver toccato, durante il viaggio, un materiale radioattivo di qualche altra spedizione. Lucía arrivò con il rivelatore portatile, misurò il fondo lontano dai sacchi, poi si avvicinò al carico e passò lo strumento sacco per sacco. I conteggi erano più alti vicino ai sacchi, ma uguali per tutti, senza un sacco più attivo degli altri. Una contaminazione accidentale avrebbe dato quasi certamente un aumento concentrato in un punto. Lucía formulò un'altra ipotesi e la verificò con un calcolo.

## Il conto {#conto}

Il potassio naturale contiene tre isotopi: il potassio 39, circa il 93,3%, il potassio 41, circa il 6,7%, e una piccola frazione di potassio 40, circa lo 0,0117%. Il potassio 40 è radioattivo, con un tempo di dimezzamento di circa 1,25 miliardi di anni. Ogni sostanza che contiene potassio è quindi debolmente radioattiva, e il cloruro di potassio, che ne contiene molto, lo è più di quasi ogni altro materiale comune.

Lucía calcolò l'attività di un chilogrammo di cloruro di potassio. La frazione in massa del potassio nel composto è il rapporto fra la massa atomica del potassio e la massa della formula: $39{,}098/74{,}55 \approx {{wk|3}}$. Un chilogrammo di cloruro contiene quindi circa {{nk|2}} moli di potassio, e di queste lo 0,0117% è potassio 40: circa {{n40}} nuclei. La costante di decadimento del potassio 40 è $\lambda = \ln 2/t_{1/2} \approx {{lam}}$ al secondo. L'attività è

$$A = \lambda N \approx {{act|0}}\un{Bq} ,$$

cioè circa sedicimila decadimenti al secondo per ogni chilogrammo di fertilizzante. Il carico intero, seicento chilogrammi, ha un'attività di circa {{acar|1}} milioni di becquerel. Il rivelatore del varco, che normalmente misura soltanto il fondo naturale del regolito e dei muri del deposito, aveva semplicemente visto, per la prima volta, una grande quantità di potassio tutta insieme.

## Come conta il rivelatore {#rivelatore}

Il rivelatore del varco è un grande cristallo scintillatore accoppiato a un fotomoltiplicatore: ogni fotone gamma che deposita energia nel cristallo produce un lampo di luce, che il fotomoltiplicatore trasforma in un impulso elettrico. Lo strumento conta gli impulsi in intervalli di dieci secondi e confronta il conteggio con il fondo, cioè con il numero di impulsi che arrivano quando nel varco non c'è nulla. Il fondo del deposito era di circa cinquanta impulsi al secondo, dovuti al potassio, al torio e all'uranio del regolito e dei muri e ai raggi cosmici.

I decadimenti sono eventi casuali, e anche il conteggio del fondo fluttua. Per un conteggio di $N$ eventi la fluttuazione tipica è circa $\sqrt N$: in dieci secondi il fondo dà circa cinquecento impulsi, con fluttuazioni di una ventina. Un conteggio doppio del fondo, mille impulsi, supera il valore medio di oltre venti volte la fluttuazione tipica, ed esclude il caso. L'allarme, quindi, segnalava un aumento reale; restava da capire da dove venisse.

## Un confronto per capire {#confronto}

Il numero, da solo, impressionò il magazziniere. Lucía lo mise in prospettiva. Anche il corpo umano contiene potassio, circa due grammi per ogni chilogrammo di massa: in una persona di settanta chilogrammi l'attività del potassio 40 è di circa {{body|0}} becquerel, circa un quarto di quella di un chilogrammo di fertilizzante. I coloni che lavorano nel deposito portano con sé, da sempre, una sorgente radioattiva della stessa natura. Il carico è più attivo perché è molto più grande e molto più ricco di potassio.

Per la dose ricevuta da chi lavora accanto ai sacchi contano anche l'energia delle radiazioni e la distanza. Il potassio 40 emette elettroni beta, che vengono fermati quasi tutti dai sacchi stessi, e in circa un decadimento su nove un fotone gamma di 1,46 megaelettronvolt, che è la radiazione vista dal rivelatore. Lucía stimò che un magazziniere che passasse un'ora al giorno accanto al carico avrebbe ricevuto in un anno una dose aggiuntiva molto inferiore a quella che i coloni ricevono comunque dai raggi cosmici, che su un pianeta senz'aria raggiungono la superficie e sono schermati soltanto dalle pareti delle cupole e dal regolito che le copre.

## Le decisioni {#decisioni}

La riunione del giorno dopo prese tre decisioni, registrate nel bollettino. La prima fu riaprire il varco e consegnare il fertilizzante alle serre, perché non presentava alcun rischio particolare. La seconda fu modificare la procedura del rivelatore: invece di una soglia fissa, il varco avrebbe registrato per ogni carico il rapporto fra i conteggi e la massa, e avrebbe segnalato soltanto i carichi con un rapporto anomalo rispetto al tipo di materiale dichiarato. La terza fu aggiungere al registro del magazzino un elenco dei materiali comuni naturalmente radioattivi, con la loro attività tipica: il cloruro di potassio, alcuni minerali di torio usati nelle leghe, le ceneri dell'impianto di combustione dei rifiuti.

Il bollettino si chiude con una nota di Lucía: l'allarme non era sbagliato, perché il rivelatore aveva misurato correttamente un aumento reale della radiazione. Era sbagliata la regola che traduceva la misura in un allarme, perché non teneva conto che alcuni materiali sono radioattivi per la loro stessa composizione isotopica.

## Domande di controllo {#controllo}

::: esercizio Il sale da cucina dietetico [medio]
Un sale da cucina «iposodico» contiene il 50% in massa di cloruro di potassio. Stima l'attività di un barattolo da 300 grammi.
>>> soluzione
Il barattolo contiene 150 grammi di cloruro di potassio, con un'attività di circa ${{act|0}} \times 0{,}150 \approx 2500$ becquerel. È un valore paragonabile a quello di una parte del corpo umano e privo di rischi; un rivelatore sensibile, però, lo distingue dal fondo.
:::

::: esercizio Fra un miliardo di anni [base]
Di quanto si ridurrà l'attività del carico fra 1,25 miliardi di anni? E fra cento anni?
>>> soluzione
Fra 1,25 miliardi di anni, un tempo di dimezzamento, l'attività sarà metà di quella attuale. Fra cento anni sarà praticamente identica: con un tempo di dimezzamento così lungo, la variazione è di poche parti su cento milioni.
:::
