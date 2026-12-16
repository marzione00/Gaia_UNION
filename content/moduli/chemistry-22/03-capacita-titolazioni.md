---
id: m03
titolo: Capacità tamponante e titolazioni
sottotitolo: Quanto un tampone assorbe prima di cedere, e la curva che ne descrive il cedimento
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: capacità tamponante; aggiunta di acido forte; aggiunta di base forte; titolazione acido-base; punto di equivalenza; punto di semiequivalenza; curva di titolazione; acido poliprotico; indicatore
fonti: D. D. Van Slyke, On the Measurement of Buffer Values, Journal of Biological Chemistry 52 (1922) 525-570; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitoli 9 e 14; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 17-3 e 17-4; A. I. Vogel, Vogel’s Textbook of Quantitative Chemical Analysis, 6ª edizione, Prentice Hall, 2000, capitolo 10; Libro della galassia, capitolo «Soluzioni tampone», sezioni «Capacità tamponante» e «Le titolazioni acido-base»
---

## Quanto un tampone assorbe {#assorbe}

Un tampone resiste finché entrambe le specie della coppia sono presenti, e cede quando una delle due si esaurisce. La grandezza che misura la resistenza si chiama **capacità tamponante**, e si definisce come la quantità di base forte, in moli per litro, necessaria ad alzare il pH di una unità:

$$\beta = \frac{\mathrm{d}n_{\mathrm{OH^-}}}{\mathrm{d\,pH}} .$$

La definizione è differenziale, cioè vale per aggiunte piccole, e nella pratica si usa anche la forma integrata, cioè quanta base serve per alzare il pH di una unità a partire dal valore iniziale.

La capacità si calcola, e per una coppia con concentrazione totale $C$ vale

$$\beta = 2{,}303\,C\,\frac{K_a[\mathrm{H^+}]}{(K_a + [\mathrm{H^+}])^2} ,$$

formula che Donald Van Slyke ricavò nel 1922 e che il modulo sulla dimostrazione deriva.

## Dove la capacità è massima {#massima}

La formula ha un massimo, e trovarlo è l'esercizio che spiega perché i tamponi si usino al loro pKa.

Derivando rispetto alla concentrazione di ioni idrogeno e annullando, si trova che il massimo cade dove $[\mathrm{H^+}] = K_a$, cioè dove pH uguale pKa. Sostituendo, il valore massimo vale

$$\beta_{\max} = \frac{2{,}303\,C}{4} = 0{,}576\,C .$$

Il risultato è comodo: la capacità massima di un tampone vale poco meno di sei decimi della sua concentrazione totale. Un tampone 0,10 molari al suo pKa assorbe quindi 0,058 moli al litro di base forte per alzare il pH di una unità.

La capacità cala allontanandosi dal pKa, e la tabella dà la misura del calo.

| pH − pKa | Capacità relativa al massimo |
|---|---|
| 0 | 1,000 |
| ±0,5 | 0,730 |
| ±1,0 | 0,331 |
| ±1,5 | 0,119 |
| ±2,0 | 0,039 |

A una unità dal pKa la capacità è scesa a un terzo, e a due unità a un venticinquesimo scarso. La convenzione dell'intervallo di tamponamento, cioè pKa più o meno uno, corrisponde quindi alla regione in cui la capacità vale almeno un terzo del massimo.

## La curva di titolazione {#curva}

Aggiungendo base forte a un acido debole, il pH percorre una curva che contiene tutta la chimica dei tamponi, e vale la pena di leggerla punto per punto.

Si consideri la titolazione di 25,0 millilitri di acido acetico 0,100 molari con idrossido di sodio 0,100 molari.

**All'inizio**, prima di ogni aggiunta, la soluzione contiene il solo acido debole: il pH vale 2,87, come il calcolo del pianeta precedente dà.

**Dopo le prime aggiunte** la soluzione contiene acido e acetato, cioè è un tampone, e il pH si calcola con l'equazione di Henderson-Hasselbalch dal rapporto fra la base aggiunta e l'acido residuo.

**A metà strada**, dopo 12,5 millilitri, metà dell'acido è stato convertito in acetato: le due specie sono equimolari e il pH eguaglia il pKa, cioè 4,74. Questo punto si chiama **punto di semiequivalenza** ed è il modo più semplice per misurare un pKa.

**Al punto di equivalenza**, dopo 25,0 millilitri, tutto l'acido è stato convertito in acetato. La soluzione contiene la sola base coniugata, 0,0500 molari dopo la diluizione, e il suo pH è basico: il calcolo dà 8,72.

**Oltre l'equivalenza** il pH è determinato dall'eccesso di base forte, e la curva sale lentamente verso il pH della soluzione di idrossido.

## Che cosa la curva mostra {#mostra}

Tre caratteristiche della curva meritano attenzione, e sono quelle su cui si fondano le titolazioni analitiche.

Il salto al punto di equivalenza è ripido, perché lì il tampone è esaurito e il sistema passa da una soluzione tamponata a una soluzione di base forte. Nella titolazione descritta, il pH passa da 7,1 a 10,3 fra 24,9 e 25,1 millilitri, cioè tre unità in due decimi di millilitro.

Il punto di equivalenza di un acido debole cade a pH basico, invece che a 7. La ragione è che la soluzione finale contiene la base coniugata, che è una base debole. Scegliere l'indicatore significa quindi scegliere quello che vira nell'intervallo giusto: per questa titolazione serve la fenolftaleina, che vira fra 8,2 e 10,0, mentre il metilarancio, che vira fra 3,1 e 4,4, segnalerebbe un volume sbagliato.

La regione tamponata, cioè il tratto piatto attorno al punto di semiequivalenza, è larga circa due unità di pH e occupa metà del volume di titolante. È la regione in cui la curva è meno utile per l'analisi e più utile per la chimica, perché è lì che si legge il pKa.

## Gli acidi poliprotici {#poliprotici}

Un acido con più protoni cedibili ha una costante per ciascuno, e la sua curva di titolazione ha un punto di equivalenza per ciascun protone.

L'acido fosforico è l'esempio che {{colonia}} usa, perché il tampone delle serre ne deriva. Le sue tre costanti valgono $7{,}1\times10^{-3}$, $6{,}3\times10^{-8}$ e $4{,}5\times10^{-13}$, cioè pKa di 2,15, 7,20 e 12,35.

La separazione fra le costanti successive è di circa cinque unità, e questa è la condizione che rende i punti di equivalenza distinguibili. Quando due costanti successive differiscono di meno di tre unità, i due salti si sovrappongono e la titolazione non li separa.

Per l'acido fosforico i primi due salti sono netti e il terzo è invisibile, perché la terza costante è talmente piccola che la base coniugata corrispondente è completamente protonata in acqua. In pratica l'acido fosforico si titola come un acido diprotico.

I tre pKa danno tre regioni tamponate, centrate su 2,15, 7,20 e 12,35, e questa è la ragione per cui la coppia fosfato è il tampone più versatile del magazzino.

## Le titolazioni che la colonia esegue {#esegue}

Il laboratorio di {{colonia}} esegue quattro titolazioni di routine, e ciascuna illustra un aspetto diverso del capitolo.

**L'alcalinità del circuito**, settimanale su sei punti. Si titola con acido cloridrico fino a pH 4,5, e il volume consumato dà la quantità complessiva di basi presenti. La titolazione non ha un punto di equivalenza netto, perché il sistema carbonato ne ha due vicini, e si usa quindi un pH di arrivo convenzionale invece di un indicatore.

**L'acidità delle soluzioni nutritive**, giornaliera sulle serre. Si titola con idrossido fino a pH 7,0, e il risultato serve a dimensionare la correzione.

**La capacità tamponante**, settimanale, con la procedura rapida del modulo sullo strumento.

**Il contenuto di acido acetico nel prodotto dell'impianto di sintesi**, su ogni lotto. È la titolazione classica, con punto di equivalenza netto e fenolftaleina.

La prima e la seconda sono titolazioni a punto finale convenzionale, cioè si arriva a un pH stabilito invece che al punto di equivalenza. La distinzione è importante: il risultato di una titolazione convenzionale dipende dal pH scelto, e va dichiarato insieme al numero.

## Come si legge una curva sperimentale {#legge}

La determinazione del punto di equivalenza da una curva misurata richiede qualche cautela, e il registro descrive tre metodi.

**Il metodo grafico.** Si traccia la curva e si individua il punto di flesso a occhio, oppure con il metodo delle tangenti parallele. È rapido e dà un'incertezza di qualche decimo di millilitro.

**La derivata prima.** Si calcola la variazione di pH per unità di volume fra punti successivi e si cerca il massimo. È il metodo che il laboratorio usa, e richiede aggiunte regolari e abbastanza fitte vicino al salto.

**La derivata seconda.** Si cerca il punto in cui la derivata seconda cambia segno, che corrisponde al flesso. È il più preciso e il più sensibile al rumore delle letture.

I tre metodi danno risultati leggermente diversi, e il registro prescrive di dichiarare quale è stato usato. Per una titolazione con aggiunte da 0,20 millilitri, la differenza fra i tre metodi vale circa 0,05 millilitri, cioè lo 0,2 per cento su un volume di equivalenza di venticinque millilitri.

Pietro Sandri aggiunge una regola operativa: le aggiunte vanno infittite vicino al salto e possono essere larghe lontano da esso, perché l'informazione sulla posizione del punto di equivalenza sta tutta nel salto. Una titolazione con aggiunte uniformi spreca letture nella regione tamponata.

## Il tampone che si forma durante la titolazione {#durante}

Un aspetto che gli studenti trovano sorprendente è che la titolazione di un acido debole produce un tampone, e che il tampone prodotto è la ragione per cui la curva ha un tratto piatto.

La sequenza è questa. All'inizio c'è solo l'acido debole. Le prime gocce di base ne convertono una parte nella base coniugata, e da quel momento la soluzione contiene entrambe le specie: è un tampone. Il tampone resiste alle aggiunte successive, e la resistenza produce il tratto piatto. Quando l'acido si esaurisce il tampone finisce, e il pH salta.

La conseguenza pratica riguarda la preparazione dei tamponi. Un tampone si può preparare pesando i due componenti, oppure pesando il solo acido e aggiungendo base forte fino al pH voluto, che è il metodo inverso descritto nel capitolo precedente. Il secondo metodo è una titolazione interrotta a metà.

Il metodo inverso ha due vantaggi: richiede di pesare un solo componente, quindi dimezza gli errori di pesata, e dà il pH esatto per costruzione, senza bisogno di correzioni. Lo svantaggio è che consuma tempo al pH-metro e che la concentrazione totale della coppia va calcolata invece che imposta.

## Domande {#esercizi}

::: esercizio La capacità massima [base]
Quanto vale la capacità tamponante massima di un tampone 0,20 molari, e a quale pH si raggiunge?
>>> soluzione
Vale $0{,}576 \times 0{,}20 = 0{,}115$ moli al litro per unità di pH, e si raggiunge al pKa dell'acido, dove le due specie sono equimolari.
:::

::: esercizio Il punto di semiequivalenza [medio]
Perché a metà del volume di equivalenza il pH eguaglia il pKa?
>>> soluzione
Perché a quel punto metà dell'acido è stata convertita nella base coniugata, quindi le due specie sono equimolari e il logaritmo del loro rapporto si annulla.
:::

::: esercizio L'indicatore [medio]
Perché per titolare l'acido acetico con idrossido serve la fenolftaleina invece del metilarancio?
>>> soluzione
Perché il punto di equivalenza cade a pH 8,7, dentro l'intervallo di viraggio della fenolftaleina, che è 8,2-10,0. Il metilarancio vira fra 3,1 e 4,4, cioè molto prima dell'equivalenza, e segnalerebbe un volume sbagliato.
:::

::: esercizio Le costanti separate [avanzato]
Perché i punti di equivalenza di un acido poliprotico sono distinguibili solo se le costanti successive differiscono abbastanza?
>>> soluzione
Perché ogni salto corrisponde all'esaurimento di una specie, e se la costante successiva è vicina alla precedente la seconda dissociazione comincia prima che la prima sia completa: i due salti si sovrappongono e nessuno dei due è netto.
:::
