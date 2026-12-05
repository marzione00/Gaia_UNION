---
id: m05
titolo: Gli allarmi della stazione Duli
sottotitolo: Laboratorio nella stazione meteorologica automatica, dove le regole degli allarmi si traducono in disequazioni, si provano sulle misure di una giornata e si scopre quanto conta un estremo incluso o escluso; una disequazione di secondo grado, riscritta con il valore assoluto, decide quando riscaldare le batterie
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:stazione
concetti: intervalli, intersezione e unione; disequazioni con valore assoluto; valore assoluto come distanza; disequazioni di secondo grado; sistemi di disequazioni; disequazioni lineari
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Dalla condizione alla retta reale», «Il valore assoluto misura una distanza» e «Quadratiche: fattori, vertice e discriminante»; le misure sono di fantasia, coerenti con i valori medi registrati dalla stazione
---
## Il programma degli allarmi {#programma}

La Stazione meteorologica Duli lavora da sola e viene visitata dai tecnici di {{colonia}} una volta al mese. Registra una temperatura media al suolo di {{Tc|0}} gradi e una pressione di {{pBar|3}} bar, cioè circa 3,3 chilopascal; l'effetto serra dell'atmosfera alza la temperatura di 13 gradi rispetto a quella di equilibrio radiativo, circa $-60$. Il calcolatore della stazione invia un allarme alla colonia quando le misure escono dai limiti previsti.

Sveva Chiaramonti e Galeazzo Malaspina accompagnano la visita di dicembre. Il tecnico ha un compito per loro: il programma degli allarmi va riscritto, e prima di caricarlo bisogna provarlo sulle misure di una giornata. Il laboratorio consiste in tre passi: tradurre le regole in disequazioni, applicarle alla tabella delle misure, discutere i casi al confine.

## Le misure {#misure}

La tabella riporta le misure di una giornata tipo, ogni due ore: la temperatura $T$ in gradi e la pressione $p$ in chilopascal.

| ora | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $T$ (°C) | −58 | −57 | −55 | −50 | −44 | −39 | −36 | −37 | −41 | −47 | −52 | −56 |
| $p$ (kPa) | 3,31 | 3,30 | 3,29 | 3,27 | 3,26 | 3,24 | 3,25 | 3,28 | 3,32 | 3,34 | 3,36 | 3,33 |

La media delle temperature è circa $-47{,}7$ gradi e quella delle pressioni circa 3,30 chilopascal, in accordo con i valori medi della stazione.

## Primo passo: tradurre le regole {#regole}

Il vecchio programma conteneva tre regole, scritte in italiano dal primo tecnico. Galeazzo le traduce.

**Regola A, freddo intenso.** «Allarme se la temperatura scende sotto i $-55$ gradi.» La traduzione è $T<-55$. Il testo dice «sotto», e Galeazzo sceglie la disuguaglianza stretta; ma annota che la scelta va confermata, perché qualcuno potrebbe aver inteso $T\le-55$.

**Regola B, pressione anomala.** «Allarme se la pressione si allontana di più di 0,05 chilopascal dal valore di riferimento di 3,30.» La traduzione è una distanza: $|p-3{,}30|>0{,}05$, cioè $p<3{,}25$ oppure $p>3{,}35$. L'insieme degli allarmi è l'unione di due semirette; quello dei valori regolari è l'intervallo $[3{,}25;3{,}35]$.

**Regola C, allarme generale.** «Allarme generale se scatta la regola A oppure la regola B.» È un'unione di condizioni: basta che una delle due sia vera. Il tecnico aggiunge una quarta regola, assente nel vecchio programma, cioè un «allarme grave» quando scattano A e B insieme, cioè l'intersezione.

## Secondo passo: provare le regole {#prova}

Galeazzo scorre la tabella. La regola A, con la disuguaglianza stretta, scatta alle 0, alle 2 e alle 22, quando la temperatura è $-58$, $-57$ e $-56$: tre volte. Alle 4 la temperatura vale esattamente $-55$, e con la disuguaglianza stretta l'allarme resta spento. La regola B scatta alle 10, con 3,24 chilopascal, e alle 20, con 3,36: due volte. Alle 12 la pressione vale esattamente 3,25, al confine, e l'allarme resta spento.

L'allarme generale scatta nelle ore in cui vale almeno una delle due regole: alle 0, 2, 10, 20 e 22, cinque volte. L'allarme grave, che richiede entrambe, resta sempre spento, perché nelle ore di freddo intenso la pressione era regolare, e nelle due ore di pressione anomala la temperatura era sopra i $-55$ gradi. Galeazzo disegna le ore su due righe, una per A e una per B, e due righe sotto per l'unione e per l'intersezione, come nelle figure del corso.

## Terzo passo: i casi al confine {#confine}

Il tecnico chiede di ripetere la prova con le disuguaglianze larghe, $T\le-55$ e $|p-3{,}30|\ge0{,}05$. La regola A scatta ora anche alle 4, quattro volte; la regola B anche alle 12, tre volte; l'allarme generale sette volte. Due misure su dodici cambiano esito secondo la scelta fra $<$ e $\le$.

Galeazzo osserva che il problema nasce dalla risoluzione degli strumenti: il termometro legge interi, il barometro centesimi, e un valore che cade esattamente sul confine è frequente. Con misure continue la probabilità di cadere proprio sul confine sarebbe trascurabile; con misure arrotondate non lo è. Il tecnico decide di usare le disuguaglianze larghe, più prudenti, perché un allarme in più costa meno di un allarme mancato, e annota la scelta nel manuale della stazione. La matematica lascia la decisione al tecnico e rende visibile che la scelta esiste e quante volte conta.

## Un allarme che aspetta {#persistenza}

Il tecnico racconta un problema del vecchio programma: un singolo valore anomalo, dovuto a un disturbo del sensore, faceva scattare l'allarme e mandava inutilmente una squadra dalla colonia. Galeazzo propone una regola più paziente: l'allarme di freddo scatta soltanto se la condizione $T\le-55$ vale in due misure consecutive. La nuova regola è l'intersezione di due condizioni su due istanti diversi. Nella tabella della giornata le coppie consecutive che la soddisfano sono quella delle 0 e delle 2 e quella delle 2 e delle 4; le misure delle 22 e delle 0 del giorno dopo andrebbero controllate con il registro successivo. L'allarme scatta due volte invece di quattro. Il prezzo della pazienza è un ritardo di due ore nella segnalazione, e il tecnico lo giudica accettabile per il freddo, ma non per la pressione, dove una perdita d'aria va segnalata subito.

## Le batterie al freddo {#batterie}

Il programma controlla anche il riscaldatore delle batterie. Il costruttore fornisce un modello semplice della capacità utile, in percentuale, in funzione della temperatura: $C(T)=100-0{,}02\,(T+20)^2$, massima a $-20$ gradi e decrescente sia verso il freddo sia verso il caldo. La stazione deve accendere il riscaldatore quando la capacità scende sotto l'80%. Galeazzo scrive la condizione di funzionamento senza riscaldatore:
$$100-0{,}02\,(T+20)^2\ge80,\qquad\text{cioè}\qquad(T+20)^2\le1000.$$
È una disequazione di secondo grado, ma la forma suggerisce una scorciatoia: un quadrato è al più 1000 quando la sua base sta fra $-\sqrt{1000}$ e $\sqrt{1000}$, cioè $|T+20|\le\sqrt{1000}\approx31{,}6$. La condizione è una distanza: la temperatura deve stare entro 31,6 gradi da $-20$, cioè fra circa $-51{,}6$ e $11{,}6$ gradi.

Nella giornata della tabella le temperature sotto $-51{,}6$ sono cinque, alle 0, 2, 4, 20 e 22: in quelle ore il riscaldatore deve lavorare. Il limite superiore, 11,6 gradi, è irraggiungibile su questo pianeta e resta comunque nel programma: una regola scritta bene descrive tutto l'intervallo, anche la parte che oggi sembra inutile.

## Che cosa resta {#bilancio}

Le regole di un allarme sono disequazioni, e le loro combinazioni sono unioni e intersezioni di insiemi. Una distanza da un valore di riferimento si scrive con il valore assoluto. Provare le regole su dati reali mostra quanto contano gli estremi: con strumenti che arrotondano, i valori sul confine sono frequenti, e la scelta fra disuguaglianza stretta e larga va fatta e scritta. Una disequazione di secondo grado della forma $(x-c)^2\le r^2$ si legge come una distanza, $|x-c|\le r$. Il nuovo programma viene caricato prima di sera, con le disuguaglianze larghe e un commento per il prossimo tecnico.

## Domande di controllo {#controllo}

::: esercizio Una nuova regola [medio]
Traduci in disequazione la regola «allarme se la temperatura si allontana di più di 12 gradi da $-47$» e conta quante misure della tabella la soddisfano.
>>> soluzione
La regola è $|T+47|>12$, cioè $T<-59$ oppure $T>-35$. Nessuna misura della tabella è sotto $-59$ o sopra $-35$: la più fredda è $-58$ e la più calda $-36$. La regola non scatta mai in quella giornata.
:::

::: esercizio Unione e intersezione [medio]
Con le disuguaglianze strette, in quali ore vale «A e non B»? E «B e non A»?
>>> soluzione
A vale alle 0, 2 e 22, e in quelle ore B è falsa: «A e non B» vale alle 0, 2 e 22. B vale alle 10 e alle 20, e in quelle ore A è falsa: «B e non A» vale alle 10 e alle 20. L'unione delle due liste dà le cinque ore dell'allarme generale, perché l'intersezione di A e B è vuota.
:::

::: esercizio La capacità delle batterie [medio]
Con il modello $C(T)=100-0{,}02\,(T+20)^2$, per quali temperature la capacità è almeno del 90%?
>>> soluzione
Serve $(T+20)^2\le500$, cioè $|T+20|\le\sqrt{500}\approx22{,}4$, quindi $-42{,}4\le T\le2{,}4$ circa. L'intervallo è più stretto di quello per l'80%, come deve essere per una richiesta più severa.
:::
