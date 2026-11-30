---
id: m06
titolo: L'energia di un fulmine
sottotitolo: Stima ai piedi del faro in rovina, dove un fulmine della tempesta ha fuso la treccia di rame del vecchio parafulmine, dell'energia elettrica che una nube temporalesca accumula e libera in una scarica, con il modello del condensatore, con la densità d'energia del campo e con il confronto fra i due risultati
tipo: stima
livello: applica
minuti: 35
luogo: sito:faro
concetti: energia del condensatore; densità di energia del campo elettrico; capacità; potenziale di cariche puntiformi; rigidità dielettrica e scarica nei gas
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafo «Energia immagazzinata in un condensatore»; per i valori terrestri delle cariche e dei campi nelle nubi temporalesche, le schede divulgative del servizio canadese delle risorse naturali e dell'Encyclopaedia Britannica
c-cp: 4*pi*8.854e-12*R*1000*1e3
---
## La treccia fusa {#treccia}

Il faro Dupa è una torre di basalto abbandonata da anni sulla costa di un lago salato, a due ore di rover dalla colonia. Dopo l'ultima tempesta Rodrigo Albornoz ci è tornato con Elisa Lombardi: la vecchia treccia di rame che scendeva dalla punta del parafulmine fino al suolo è spezzata a metà altezza, con le estremità annerite e gocce di metallo rappreso sulle pietre. Il registratore della stazione meteorologica ha segnato, alla stessa ora, una scarica con una corrente di picco di circa novantamila ampere.

Elisa vuole sapere quanta energia ci fosse in quel fulmine. Una misura diretta è impossibile, ma una stima dell'ordine di grandezza si può fare con quello che si sa dell'elettrostatica, e conviene farla in due modi indipendenti.

## La nube come condensatore {#condensatore}

Sulla Terra una nube temporalesca tipica separa le cariche su chilometri d'altezza: misure classiche in Sudafrica hanno trovato una regione di circa $-40$ coulomb a cinque chilometri di quota e una di circa $+40$ coulomb a dieci, con una piccola carica positiva alla base. Le scariche verso il suolo partono di solito dalla regione negativa.

Un modello rozzo tratta la regione negativa come una sfera conduttrice di due chilometri di raggio, lontana da tutto. La sua capacità vale

$$C = 4\pi\varepsilon_0 r \approx 4\pi \cdot 8{,}85 \times 10^{-12} \cdot 2000\ \text{F} \approx 2{,}2 \times 10^{-7}\ \text{F},$$

circa un quinto di microfarad. Con 40 coulomb, il potenziale della sfera è

$$V = \frac{Q}{C} \approx \frac{40}{2{,}2 \times 10^{-7}}\ \text{V} \approx 1{,}8 \times 10^8\ \text{V},$$

e l'energia immagazzinata

$$U = \frac{Q^2}{2C} \approx 3{,}6 \times 10^9\ \text{J}.$$

Un centinaio di milioni di volt è proprio l'ordine di grandezza che le stime terrestri attribuiscono alla differenza di potenziale fra una nube e il suolo. Un fulmine, però, scarica soltanto una parte della carica. Il canale che scende per primo verso il suolo deposita lungo il suo percorso circa cinque coulomb, che poi scorrono a terra in poche centinaia di microsecondi. Con cinque coulomb che scendono da un potenziale di cento milioni di volt a zero, il lavoro del campo è dell'ordine di

$$\tfrac12 QV \approx \tfrac12 \cdot 5 \cdot 10^8\ \text{J} \approx 2{,}5 \times 10^8\ \text{J}$$

per un singolo colpo. Un fulmine ne contiene di solito da tre a cinque, lungo lo stesso canale, e l'energia di un lampo arriva così all'ordine del miliardo di joule.

## Il conto con il campo {#campo}

La seconda stima parte dalla densità d'energia del campo, $u = \frac12\varepsilon_0E^2$. Nelle nubi terrestri il campo cresce finché raggiunge qualche centinaio di migliaia di volt al metro nella regione delle cariche negative, e lì l'aria comincia a rompersi. Con $E = 3{,}5 \times 10^5$ V/m la densità d'energia vale

$$u \approx \tfrac12 \cdot 8{,}85 \times 10^{-12} \cdot (3{,}5 \times 10^5)^2 \approx 0{,}54\ \text{J/m}^3.$$

È pochissimo, ma il volume è enorme. Un cubo di quattro chilometri di lato contiene $6{,}4 \times 10^{10}$ metri cubi, e quindi circa $3 \times 10^{10}$ joule. Il campo non è uniforme e non tutto quel volume è carico allo stesso modo, e un fulmine ne libera una frazione: il risultato è compatibile con il miliardo di joule della prima stima.

Due stime indipendenti che danno lo stesso ordine di grandezza sono una buona notizia. Le stime pubblicate per i fulmini terrestri sono dell'ordine di uno o di qualche miliardo di joule per lampo, a seconda della lunghezza del canale e del numero di colpi.

## Dove va l'energia {#dove}

Un miliardo di joule è l'energia contenuta in una trentina di litri di benzina, o il consumo elettrico di una famiglia terrestre per circa un mese. Quasi tutta viene dissipata lungo il canale, che per qualche decina di microsecondi raggiunge decine di migliaia di gradi: la luce del lampo, l'onda d'urto del tuono, il calore dell'aria. Al suolo arriva la corrente, ma soltanto una piccola parte dell'energia. Per questo l'idea di catturare l'energia dei fulmini si scontra con un problema serio: l'energia è distribuita su chilometri d'aria, arriva in un tempo brevissimo e in un luogo imprevedibile.

La treccia di rame del faro ha ricevuto comunque abbastanza calore per fondersi in un punto. Rodrigo trova la spiegazione nella corrosione: dove i fili della treccia erano ossidati la resistenza era più alta, e una corrente di novantamila ampere, anche per pochi microsecondi, ha sviluppato lì un calore concentrato. Un collegamento corroso è la parte più fragile di un parafulmine.

## Il colpo sul faro {#colpo}

La corrente registrata dalla stazione permette anche una stima della carica. Se la corrente sale in pochi microsecondi a novantamila ampere e poi cala con un tempo caratteristico di una cinquantina di microsecondi, la carica trasportata è circa il prodotto del picco per quel tempo:

$$Q \approx 9 \times 10^4\ \text{A} \cdot 5 \times 10^{-5}\ \text{s} \approx 4{,}5\ \text{C},$$

lo stesso ordine di grandezza dei fulmini terrestri. Una differenza importante potrebbe stare altrove. L'aria densa del pianeta sopporta campi molto più intensi prima di rompersi, e se le nubi arrivano a campi più alti prima della scarica, il potenziale fra nube e suolo e l'energia per unità di volume crescono di conseguenza. Con un campo massimo sette volte maggiore la densità d'energia aumenterebbe di quasi cinquanta volte. La colonia sa ancora troppo poco delle nubi del pianeta per dire se i suoi fulmini siano davvero più energetici; è uno dei problemi aperti della stazione Paca.

## Perché il fulmine scelse il faro {#scelta}

Elisa si chiede perché, in una pianura di chilometri, il fulmine sia caduto proprio sul faro. La risposta sta nel modo in cui il fulmine si avvicina al suolo. Il canale che scende dalla nube avanza a scatti di qualche decina di metri, e quando la sua punta arriva a un centinaio di metri da terra il campo al suolo diventa intensissimo. Gli oggetti alti e appuntiti, per il potere delle punte, concentrano quel campo più del terreno piatto, e dalla loro cima parte verso l'alto una scarica più debole che va incontro al canale discendente. Il fulmine colpisce l'oggetto da cui parte la scarica che lo raggiunge per prima.

Una torre di basalto di trenta metri, isolata su una costa piatta, è il candidato ideale. Per lo stesso motivo il parafulmine sull'antenna della stazione Paca sta più in alto di ogni altra parte metallica, e i rover sorpresi da una tempesta in pianura si fermano lontano dalle rocce isolate.

::: esercizio Il campo sulla punta [medio]
Se il campo al suolo sotto una nube vale 20 kV/m e la cima di una torre lo concentra di cento volte, quale campo si ha sulla punta, e supera la rigidità dell'aria terrestre?
>>> soluzione
$2 \times 10^6$ V/m: due terzi dei 3 MV/m dell'aria terrestre. Con l'avvicinarsi del canale discendente il campo cresce ancora, e la soglia viene superata.
:::

## Il pianeta come conduttore {#pianeta}

Lo stesso modello del condensatore sferico si può applicare al pianeta intero, conduttore di raggio {{R|0}} km. La sua capacità, $4\pi\varepsilon_0 R$, vale circa {{cp|2}} millifarad, poco più di quella della Terra. Un millifarad è una capacità modesta, molto inferiore a quella di un singolo cilindro dell'avamposto Solten: per un corpo isolato la capacità cresce soltanto in proporzione al raggio.

## Riassunto {#riassunto}

Una nube temporalesca si può trattare come un condensatore. Con una sfera di due chilometri e quaranta coulomb si ottengono un potenziale di circa $10^8$ V e un'energia di qualche miliardo di joule; una scarica libera una frazione di quella energia, dell'ordine di $10^9$ J. Una stima indipendente con la densità d'energia del campo conferma l'ordine di grandezza. Quasi tutta l'energia resta nel canale e nell'aria. Una carica di qualche coulomb si ricava anche dalla corrente di picco moltiplicata per la durata del colpo.

## Domande di controllo {#controllo}

::: esercizio La sfera più grande [base]
Se la regione carica fosse una sfera di 3 km di raggio con la stessa carica di 40 C, come cambierebbero potenziale ed energia?
>>> soluzione
La capacità cresce in proporzione al raggio, di 1,5 volte; il potenziale e l'energia $Q^2/2C$ diventano entrambi due terzi dei valori precedenti.
:::

::: esercizio Il campo doppio [base]
Di quanto crescerebbe la densità d'energia di una nube se il campo massimo raddoppiasse?
>>> soluzione
Di quattro volte, perché $u$ è proporzionale al quadrato del campo.
:::

::: esercizio La lampada [medio]
Quanto tempo resterebbe accesa una lampada da 10 W con l'energia di un fulmine di $10^9$ J?
>>> soluzione
$t = 10^9/10 = 10^8$ s, circa tre anni.
:::
