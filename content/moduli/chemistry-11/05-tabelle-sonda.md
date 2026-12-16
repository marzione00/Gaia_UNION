---
id: m05
titolo: Le tabelle della sonda
sottotitolo: Le tensioni di vapore del ghiaccio e dell'acqua liquida che la sonda di {{pianeta}} porta nella memoria per misurare l'umidità, lette come un insieme di dati: due rette di Clausius e Clapeyron, due calori latenti e la loro differenza
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: evaporazione e tensione di vapore; equazione di Clausius e Clapeyron; sublimazione e brinamento; calore latente; umidità e punto di brina; fusione e sottoraffreddamento
fonti: D. M. Murphy, T. Koop, Review of the vapour pressures of ice and supercooled water for atmospheric applications, Quarterly Journal of the Royal Meteorological Society 131 (2005) 1539-1565; W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; Libro della galassia, capitolo «Stati della materia e transizioni», sezioni «L'equazione di Clausius e Clapeyron» e «Sublimazione»
---
## I dati {#dati}

La sonda automatica posata nella pianura a ovest di {{colonia}} misura ogni ora il vapore acqueo dell'aria con un igrometro a specchio: un piccolo specchio viene raffreddato finché vi si forma un velo di brina, e la temperatura a cui compare il velo è il punto di brina. Per trasformare quella temperatura in una pressione parziale di vapore, la sonda conserva nella memoria due tabelle di tensioni di vapore, una per il ghiaccio e una per l'acqua liquida. Ruth Achterberg le stampa per i suoi studenti e propone di leggerle come un insieme di dati.

| Temperatura (°C) | Ghiaccio (Pa) | Acqua liquida (Pa) |
|---|---|---|
| −40 | 12,84 | |
| −30 | 38,01 | |
| −20 | 103,2 | 125,5 |
| −10 | 259,9 | 286,5 |
| 0 | 611,2 | 611,2 |
| 10 | | 1228 |
| 20 | | 2339 |
| 30 | | 4247 |
| 40 | | 7385 |

Le due colonne a $-10$ e $-20$ gradi contengono valori per l'acqua liquida sotto zero: è acqua sottoraffreddata, che in assenza di nuclei può restare liquida anche sotto il punto di fusione.

## Prima osservazione: la crescita {#crescita}

Ogni dieci gradi la tensione di vapore del ghiaccio cresce di un fattore fra 2,3 e 3; quella dell'acqua liquida di un fattore fra 1,7 e 2. La crescita è quindi esponenziale, e un grafico ordinario della pressione in funzione della temperatura mostra una curva che parte quasi piatta e si impenna. Fra $-40$ e zero gradi la tensione di vapore del ghiaccio cresce di quasi cinquanta volte. Per questo la stessa quantità di vapore acqueo rende l'aria quasi satura a $-40$ gradi e molto secca a zero.

## Seconda osservazione: due rette {#rette}

Riportando il logaritmo naturale della pressione in funzione dell'inverso della temperatura assoluta, i punti di ciascuna colonna si allineano su una retta, come prevede l'equazione di Clausius e Clapeyron:

$$\ln P = -\frac{\Delta H}{R}\,\frac{1}{T} + \text{costante} .$$

Per il ghiaccio, fra $-40$ e zero gradi, la pendenza della retta migliore vale circa $-6150$ kelvin; per l'acqua liquida, fra zero e quaranta gradi, circa $-5330$. Moltiplicando per $-R$ si ottengono le entalpie: circa 51,1 kilojoule per mole per la sublimazione del ghiaccio, circa 44,3 per la vaporizzazione dell'acqua.

## Terza osservazione: la differenza {#differenza}

Sublimare il ghiaccio equivale a fonderlo e poi vaporizzare l'acqua: l'entalpia di sublimazione deve quindi essere la somma di quella di fusione e di quella di vaporizzazione. Dalla differenza delle due pendenze si ricava un'entalpia di fusione di circa 6,8 kilojoule per mole. Il valore misurato con il calorimetro è 6,01. La differenza ha una causa precisa: l'entalpia di vaporizzazione non è costante, e scende un poco quando la temperatura sale. La retta dell'acqua, ricavata fra zero e quaranta gradi, dà un valore medio di quell'intervallo, 44,3, mentre a zero gradi l'entalpia vale circa 45,0. Con questo valore la differenza diventa 6,1 kilojoule per mole, molto vicina a quella misurata. I dati, letti con attenzione, mostrano anche il limite dell'equazione che li descrive.

## Quarta osservazione: l'acqua sottoraffreddata {#sottoraffreddata}

Sotto zero gradi la tensione di vapore dell'acqua sottoraffreddata è sempre maggiore di quella del ghiaccio alla stessa temperatura: a $-10$ gradi del dieci per cento, a $-20$ gradi del ventidue per cento. Le molecole sfuggono più facilmente dal liquido che dal solido, perché nel liquido sono legate meno strettamente. Ne segue un fatto importante per le nubi terrestri: in una nube in cui convivono goccioline sottoraffreddate e cristalli di ghiaccio, l'aria satura rispetto alle gocce è soprassatura rispetto al ghiaccio. I cristalli crescono a spese delle goccioline, che evaporano, finché diventano abbastanza pesanti per cadere. È il meccanismo con cui nasce gran parte della pioggia alle latitudini medie, descritto da Alfred Wegener, Tor Bergeron e Walter Findeisen fra il 1911 e il 1938.

## La misura della sonda {#misura}

Con la tabella del ghiaccio la sonda trasforma il punto di brina in una pressione parziale. In una notte tipica il velo di brina compare a $-70$ gradi, fuori dalla tabella stampata; prolungando la retta del ghiaccio, la sonda calcola una pressione parziale di circa un quarto di pascal. A {{Tc|0}} gradi, la temperatura media dell'aria, la stessa retta dà una tensione di vapore del ghiaccio di circa cinque pascal: l'umidità relativa rispetto al ghiaccio è del cinque per cento. Il prolungamento della retta su trenta gradi oltre l'ultimo dato è lecito, perché l'entalpia di sublimazione del ghiaccio cambia pochissimo con la temperatura; i valori più accurati, calcolati con le formule complete, differiscono di meno del due per cento.

## Il confronto con la Terra {#terra}

Sulla Terra, in una giornata di primavera a quindici gradi con il cinquanta per cento di umidità relativa, la pressione parziale del vapore acqueo vale circa 850 pascal, più di tremila volte quella dell'aria di {{pianeta}}. Il vapore acqueo terrestre è quindi un componente importante dell'atmosfera, che forma nubi, piogge e brina; su {{pianeta}} è una traccia, misurabile soltanto con strumenti sensibili. Eppure, nelle notti più fredde, quella traccia basta a coprire di un velo di brina d'acqua le rocce e le antenne della sonda.

## Come funziona lo specchio {#specchio}

L'igrometro della sonda è uno strumento semplice nel principio. Un piccolo specchio di metallo lucido è raffreddato da un elemento termoelettrico, che sposta calore da una faccia all'altra quando lo attraversa una corrente. Un fascio di luce colpisce lo specchio e viene riflesso verso un sensore. Finché lo specchio è pulito, il sensore riceve tutta la luce; quando sullo specchio comincia a formarsi la brina, i cristalli diffondono la luce in tutte le direzioni e il segnale cala. Un circuito regola la corrente in modo da mantenere sullo specchio un velo di brina sottile e costante, né in crescita né in diminuzione: in quella condizione il ghiaccio dello specchio è in equilibrio con il vapore dell'aria, e la temperatura dello specchio, misurata da un termometro a resistenza incollato sotto la superficie, è il punto di brina. Lo strumento misura quindi una temperatura, e la tabella del ghiaccio la trasforma in una pressione parziale.

## Domande {#esercizi}

::: esercizio La retta del ghiaccio [medio]
Usando le tensioni di vapore del ghiaccio a $-30$ e a $-10$ gradi, calcola l'entalpia di sublimazione con l'equazione di Clausius e Clapeyron.
>>> soluzione
$\Delta H = R \ln(259{,}9/38{,}01)/(1/243{,}15 - 1/263{,}15) = 8{,}314 \times 1{,}923/3{,}126\cdot10^{-4} \approx 51{,}1$ kilojoule per mole.
:::

::: esercizio La nube mista [medio]
In una nube a $-10$ gradi l'aria è satura rispetto alle goccioline sottoraffreddate. Qual è l'umidità relativa rispetto al ghiaccio?
>>> soluzione
$286{,}5/259{,}9 \approx 1{,}10$: il 110 per cento. I cristalli di ghiaccio crescono.
:::
