---
id: m14
titolo: I polinomi della stazione Raten
sottotitolo: Alla stazione meteorologica automatica, i limiti dei polinomi come modelli: l'estrapolazione governata dal termine principale, i fenomeni periodici che nessun polinomio ripete, le oscillazioni dei polinomi di grado alto, le radici multiple che si spostano per un millesimo di coefficiente, i criteri esatti che perdono senso con coefficienti misurati e le equazioni senza formula
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:stazione
concetti: termine principale e comportamento lontano; zeri di un polinomio; molteplicità di uno zero; criterio delle radici razionali; teorema fondamentale dell'algebra; grafico qualitativo di un polinomio
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafi «Molteplicità e cambiamento di segno» e «Radici razionali e fattori quadratici»; Carl Runge, Über empirische Funktionen und die Interpolation zwischen äquidistanten Ordinaten, Zeitschrift für Mathematik und Physik, 1901; i dati della stazione sono di fantasia
---
## La stazione e i suoi modelli {#stazione}

La Stazione meteorologica Raten lavora da sola, e i tecnici di {{colonia}} la visitano una volta al mese. Registra al suolo una temperatura media di {{Tc|0}} gradi e una pressione di {{pBar|2}} bar; l'effetto serra dell'atmosfera alza la temperatura di molte decine di gradi rispetto a quella che il pianeta avrebbe senz'aria. Nel suo programma, scritto dalla prima spedizione, ogni grandezza è riassunta da un polinomio, aggiornato ogni giorno. Graziella Ingrassia porta qui la classe per discutere dove quei polinomi funzionano e dove smettono di funzionare. Ilde Vaccari arriva con la domanda che fa sempre: il risultato è l'unico possibile?

## Primo limite: lontano dai dati {#estrapolazione}

Lo schermo mostra la temperatura delle ultime dodici ore, riassunta da un polinomio di terzo grado che passa molto vicino alle misure. Il programma lo usa anche per prevedere le sei ore successive. Graziella chiede che cosa succede dopo un giorno intero. Ilde ricorda che lontano dall'origine conta il termine principale: con un coefficiente di terzo grado positivo, il polinomio cresce senza limite, e fra trenta ore prevederebbe temperature di centinaia di gradi. Con un coefficiente negativo, scenderebbe sotto lo zero assoluto. Entrambe le previsioni sono assurde.

Un polinomio di grado almeno uno, per $|x|$ grande, va verso più o meno infinito. Un fenomeno fisico limitato, come la temperatura dell'aria, può essere descritto da un polinomio soltanto in un intervallo, e l'estrapolazione oltre i dati è il primo modo in cui un modello polinomiale sbaglia.

## Secondo limite: ciò che si ripete {#periodico}

Il giorno del pianeta dura {{dayH|1}} ore, e la temperatura sale e scende con la luce della stella, un giorno dopo l'altro. Un polinomio non può ripetersi. Un polinomio periodico, che riprende gli stessi valori a intervalli regolari, assumerebbe infinite volte il valore iniziale, e la differenza fra il polinomio e quel valore avrebbe infiniti zeri; ma un polinomio di grado $n\ge1$ ne ha al più $n$. L'unico polinomio periodico è una costante. Per i fenomeni che si ripetono servono altre funzioni, come le sinusoidi, che la classe incontrerà con la trigonometria.

## Terzo limite: troppi punti, troppo grado {#runge}

Ilde propone un rimedio: usare più misure e un polinomio di grado più alto, che passi esattamente per tutte. Graziella mostra un esempio studiato nel 1901 da Carl Runge. Si prende una curva liscia a campana, $f(x)=\dfrac1{1+25x^2}$ fra $-1$ e 1, e la si campiona in punti equidistanti. Con 6 punti, il polinomio di quinto grado che passa per tutti sbaglia al centro di circa 0,43. Con 11 punti, il polinomio di decimo grado passa esattamente per gli 11 punti, ma vicino agli estremi oscilla violentemente: per $x=0{,}94$ vale circa 1,96, mentre la curva vale 0,04. Aumentando il numero dei punti equidistanti, le oscillazioni agli estremi crescono invece di sparire.

Il principio di identità garantisce che il polinomio di grado 10 per 11 punti è unico, e la sua unicità non lo rende un buon modello. Ilde annota che passare per tutti i dati e descrivere il fenomeno sono due richieste diverse. Le stazioni moderne usano polinomi di grado basso a tratti, raccordati fra loro, oppure punti scelti più fitti agli estremi.

## Quarto limite: radici che si spostano {#sensibilita}

Il programma della stazione calcola anche le radici di alcuni polinomi, per esempio l'istante in cui la temperatura prevista attraversa lo zero. Graziella mostra che le radici possono essere molto sensibili ai coefficienti. Il polinomio $(x-1)^2=x^2-2x+1$ ha uno zero doppio in 1. Se il termine noto, misurato, è più piccolo di un milionesimo, il polinomio $x^2-2x+1-10^{-6}=(x-1)^2-10^{-6}$ ha due radici, $1\pm0{,}001$. Un errore di un milionesimo sul coefficiente sposta le radici di un millesimo, mille volte di più. Se il termine noto è più grande di un milionesimo, le radici reali spariscono del tutto.

Negli anni Cinquanta il matematico James Wilkinson scoprì che anche radici semplici e ben separate possono essere fragili. Il polinomio con radici 1, 2, fino a 20, scritto con i coefficienti sviluppati, cambia drasticamente le sue radici se uno solo dei coefficienti viene modificato di meno di una parte su un miliardo: la radice 20 si sposta vicino a 20,8, e alcune radici diventano non reali. Wilkinson descrisse la scoperta come traumatica. Calcolare radici da coefficienti approssimati richiede cautela.

## Quinto limite: criteri esatti, dati misurati {#criteri}

Il criterio delle radici razionali richiede coefficienti interi, e lavora su numeri esatti. I coefficienti dei polinomi della stazione vengono da misure, con tre o quattro cifre significative: moltiplicarli per una potenza di dieci li rende interi, ma i candidati diventano migliaia, e una radice razionale in quei numeri non avrebbe alcun significato fisico. Ilde osserva che la regola di Cartesio, invece, resta utile anche con coefficienti misurati, purché i segni siano certi: conta le variazioni di segno e ignora i valori. Anche il teorema fondamentale resta valido, e dice quante radici cercare.

## Sesto limite: nessuna formula {#formula}

Per i polinomi di quinto grado e oltre una formula generale con radicali non esiste, e anche per il terzo e il quarto grado le formule di Cardano e Ferrari sono scomode e sensibili agli arrotondamenti. Il programma della stazione trova le radici approssimandole: individua un intervallo dove il polinomio cambia segno e lo restringe passo dopo passo. Ottiene un numero approssimato, con tutte le cifre che servono e un errore noto.

## Settimo limite: lo zero doppio esatto {#doppio}

Ilde ripensa alla prima previsione della piena del fiume, con lo zero doppio alla decima ora. Graziella osserva che nei dati reali uno zero doppio esatto è un caso rarissimo, perché basta una variazione minima della pioggia perché il livello resti un poco sotto l'argine, e allora gli zeri spariscono, o lo superi di poco, e allora lo zero doppio si divide in due zeri semplici vicini. Lo zero doppio separa due situazioni diverse, ed è proprio per questo che va preso sul serio come segnale: un modello che prevede un contatto esatto prevede in realtà una situazione al limite, in cui una piccola incertezza decide se l'acqua tracima o no. È la stessa fragilità delle radici multiple vista prima, letta come informazione invece che come difetto.

## Che cosa resta {#bilancio}

Un polinomio descrive un fenomeno soltanto nell'intervallo dei dati: lontano decide il termine principale, e un polinomio non costante non può essere periodico né limitato. Più punti e più grado non bastano a migliorare un modello, e un polinomio di grado alto per punti equidistanti può oscillare violentemente. Le radici multiple e alcuni polinomi di grado alto hanno radici molto sensibili ai coefficienti. I criteri esatti, come quello delle radici razionali, perdono senso con coefficienti misurati, mentre i conteggi di Cartesio e del teorema fondamentale restano utili. Per il quinto grado e oltre le radici si approssimano. Graziella chiude dicendo che i polinomi sono strumenti eccellenti dentro i loro limiti, e che conoscere i limiti fa parte dello strumento.

## Domande di controllo {#controllo}

::: esercizio Un polinomio periodico [avanzato]
Spiega perché $P(x)=x^2$ non può soddisfare $P(x+5)=P(x)$ per ogni $x$.
>>> soluzione
Si avrebbe $(x+5)^2=x^2$, cioè $10x+25=0$ per ogni $x$, falso. Più in generale, $P(x)-P(0)$ si annullerebbe in $0,5,10,\dots$, infiniti zeri, impossibile per un polinomio non nullo.
:::

::: esercizio Uno zero doppio perturbato [avanzato]
Trova le radici di $(x-2)^2-0{,}0004$. Di quanto si spostano rispetto allo zero doppio?
>>> soluzione
$(x-2)^2=0{,}0004$, $x=2\pm0{,}02$. Una perturbazione di $4\cdot10^{-4}$ sposta le radici di $2\cdot10^{-2}$, cinquanta volte di più.
:::

::: esercizio L'estrapolazione [avanzato]
Un modello della temperatura in gradi, valido fra 0 e 12 ore, è $T(t)=10+2t-0{,}01\,t^3$. Calcola $T(12)$ e $T(40)$, e commenta.
>>> soluzione
$T(12)=10+24-17{,}28=16{,}72$. $T(40)=10+80-640=-550$, sotto lo zero assoluto: il termine $-0{,}01\,t^3$ domina, e il modello non vale lontano dai dati.
:::

::: esercizio Un grado troppo alto [avanzato]
Per quattro punti con ascisse distinte, quanti polinomi di terzo grado o meno passano? E di quarto grado?
>>> soluzione
Al più uno di grado non superiore a tre, per il principio di identità, ed esattamente uno se le ascisse sono distinte. Di quarto grado infiniti: a quello si può aggiungere un multiplo qualsiasi del prodotto dei quattro fattori $(x-x_i)$.
:::
