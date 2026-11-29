---
id: m12
titolo: Quando la media inganna
sottotitolo: La regola della radice di N, le ipotesi su cui si regge e cinque situazioni in cui cede
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: media, deviazione standard e incertezza della media; errori casuali ed errori sistematici; risoluzione, sensibilità e taratura; compatibilità fra misure; tempo e frequenza
fonti: Student (W. S. Gosset), The probable error of a mean, Biometrika 6 (1908) 1-25; D. W. Allan, Statistics of atomic frequency standards, Proceedings of the IEEE 54 (1966) 221-230; JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM), appendice G sul fattore di copertura; Libro della galassia, capitolo «Misure, unità e incertezza»
c-res: 0.1
c-ures: res/sqrt(12)
c-tn: 1.20
c-sk: 4.30
c-k2: 2
c-rk: sk/k2
---
## Il modello {#modello}

La sonda caduta a sud della colonia ha registrato per anni la temperatura del suolo, una lettura al minuto. Ivo Marchetti vuole usare quei dati per conoscere la temperatura media del suolo in quel punto, con una precisione altissima. Ragiona così: ogni lettura ha un'incertezza di mezzo grado, ma le letture sono milioni, e l'incertezza della media è l'incertezza di una lettura divisa per la radice del loro numero. Con un milione di letture dovrebbe ottenere la temperatura media al millesimo di grado.

Il ragionamento applica una regola corretta, quella del secondo capitolo: l'incertezza della media di $N$ misure è $s/\sqrt{N}$. La regola però si regge su ipotesi precise. Le misure devono essere indipendenti, cioè gli errori di una non devono dire nulla sugli errori delle altre; devono provenire dalla stessa distribuzione, con lo stesso valore vero; gli errori devono essere casuali, senza una parte sistematica comune. Il modulo esamina cinque situazioni in cui una di queste ipotesi cade, e con essa la regola.

## Primo caso: un valore vero che cambia {#cambia}

La temperatura del suolo sotto la sonda varia con il giorno e la notte, che sul pianeta durano in tutto circa {{dayH|1}} ore, e con le stagioni, anche se l'asse è poco inclinato. Le letture sono misure di valori diversi, invece che misure ripetute dello stesso valore. La loro deviazione standard descrive soprattutto la variazione reale della temperatura, e dividerla per la radice di un milione non ha alcun significato.

Ha senso chiedersi la temperatura media su un intervallo preciso, per esempio un anno del pianeta. Ma allora la domanda diventa come campionare bene un segnale che varia: letture che coprano in modo uniforme tutte le ore del giorno e tutti i periodi dell'anno. Un buco nei dati di qualche settimana, durante la stagione più fredda, sposterebbe la media più di qualunque incertezza strumentale.

## Secondo caso: errori correlati {#correlati}

Il sensore della sonda non sbaglia in modo indipendente da un minuto all'altro. Come molti termometri elettronici, deriva lentamente: oggi legge un decimo di grado in più, fra un mese due decimi, fra un anno chissà. Le letture vicine nel tempo hanno errori quasi uguali. Fare la media di mille letture consecutive non riduce affatto la deriva, perché tutte e mille la condividono.

Per gli orologi atomici, in cui la stessa questione è cruciale, il fisico David Allan propose nel 1966 un modo di descriverla: si confrontano le medie su intervalli di durata crescente e si osserva come cambia la loro dispersione. Finché domina il rumore casuale, la dispersione diminuisce allungando l'intervallo, come prevede la regola; quando cominciano a pesare le derive lente, smette di diminuire e poi cresce. Esiste quindi un tempo di media ottimale, oltre il quale accumulare dati peggiora il risultato.

## Terzo caso: un errore sistematico comune {#sistematico}

Ogni lettura della sonda porta con sé l'errore della sua taratura iniziale. Se il termometro fu tarato con un riferimento sbagliato di tre decimi di grado, tutte le letture sono sbagliate di tre decimi, e la media di un milione di letture lo è altrettanto. È il caso del cronometro che anticipa e del calibro di Ivo nei moduli precedenti, ma in una forma più insidiosa: con milioni di dati l'incertezza statistica diventa minuscola, e l'errore sistematico, invariato, domina tutto il bilancio. Più dati si raccolgono, più è importante conoscere la taratura.

## Quarto caso: poche misure {#poche}

All'estremo opposto, con poche misure la regola sottostima l'incertezza. Con tre misure la deviazione standard calcolata è essa stessa molto incerta: potrebbe risultare piccola per caso. Il chimico William Gosset, che lavorava nella birreria Guinness di Dublino e analizzava pochi campioni alla volta, studiò il problema e pubblicò nel 1908, con lo pseudonimo Student, la distribuzione che oggi porta quel nome. Per ottenere un intervallo che contenga il valore vero con una probabilità del 95%, con molte misure basta moltiplicare l'incertezza della media per circa {{k2}}; con tre misure bisogna moltiplicarla per circa {{sk|2}}, più del doppio.

La guida internazionale all'espressione dell'incertezza tiene conto di questo effetto con il concetto di gradi di libertà. Nella pratica del laboratorio di Nora la regola è semplice: con meno di cinque misure si usa il fattore della distribuzione di Student, oppure si ripete la misura.

## Quinto caso: lo strumento che legge sempre lo stesso numero {#risoluzione}

Emeka misura dieci volte lo spessore di una lamiera con un calibro che legge il decimo di millimetro, e ottiene dieci volte 1,2 millimetri. La deviazione standard è zero. L'incertezza della media sarebbe zero, e la lamiera sarebbe nota con precisione perfetta. È ovviamente falso: lo strumento non è abbastanza sensibile da mostrare le piccole variazioni, e lo spessore può essere qualunque valore fra 1,15 e 1,25 millimetri.

Quando la risoluzione domina, la statistica delle letture è cieca. L'incertezza va stimata dalla risoluzione stessa, con la regola del secondo capitolo: l'ampiezza dell'intervallo divisa per la radice di 12, cioè circa {{ures|2}} millimetri. Ripetere la misura con lo stesso strumento non serve; serve uno strumento più sensibile.

## Che cosa resta della regola {#resta}

La regola della radice di $N$ resta uno strumento potente, a condizione di controllarne le ipotesi prima di usarla. Le domande da farsi sono quattro. Le misure riguardano tutte lo stesso valore? I loro errori sono indipendenti, o condividono derive e tarature? Le misure sono abbastanza numerose da stimare bene la dispersione? Lo strumento è abbastanza sensibile da mostrare la dispersione? Se una risposta è negativa, la media va trattata con altri metodi, e l'incertezza va stimata con più fantasia e più prudenza.

Ivo, alla fine, ha rinunciato al millesimo di grado. Ha confrontato il termometro della sonda con un termometro di riferimento portato sul posto, ha stimato la deriva negli anni dai controlli registrati nel diario della sonda, e ha calcolato la temperatura media annuale del suolo con un'incertezza di circa tre decimi di grado. È un numero meno spettacolare, e molto più vero.

## Domande di controllo {#controllo}

::: esercizio Il tempo di media [medio]
Spiega perché, in presenza di una deriva lenta dello strumento, accumulare dati per un tempo sempre più lungo può peggiorare la stima di una grandezza costante.
>>> soluzione
Su tempi brevi la media riduce il rumore casuale. Su tempi lunghi la deriva sposta progressivamente le letture, e la media include valori sempre più lontani da quello di partenza: l'errore sistematico dovuto alla deriva cresce con l'intervallo e finisce per superare il guadagno statistico.
:::

::: esercizio Tre misure [medio]
Tre misure danno una media di 4,52 s con deviazione standard 0,06 s. Calcola l'incertezza della media e un intervallo al 95% con il fattore di Student per due gradi di libertà, circa 4,30.
>>> soluzione
$u = 0{,}06/\sqrt{3} \approx 0{,}035$ s. L'intervallo al 95% è $4{,}52 \pm 4{,}30 \times 0{,}035 \approx 4{,}52 \pm 0{,}15$ s, molto più largo dell'intervallo $\pm 0{,}07$ s che darebbe il fattore 2.
:::

::: esercizio La deviazione nulla [base]
Perché dieci letture identiche di un calibro al decimo di millimetro non permettono di dire che l'incertezza della misura è nulla?
>>> soluzione
Perché il calibro è cieco alle variazioni più piccole di un decimo, e lo spessore vero può essere ovunque in un intervallo di un decimo. L'incertezza va stimata dalla risoluzione, circa 0,03 mm, indipendentemente da quante volte si ripete la lettura.
:::
