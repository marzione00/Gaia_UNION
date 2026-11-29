---
id: m06
titolo: Quanto si accelera
sottotitolo: Dalla goccia che si schiaccia sul fondo di una grotta al pianeta che gira intorno alla stella, una scala di accelerazioni stimate con la relazione fra velocità e spazio
tipo: stima
livello: applica
minuti: 30
luogo: minore:grotta
concetti: relazione fra velocità e spostamento; accelerazione media; caduta libera e accelerazione di gravità; accelerazioni sopportabili dal corpo; decelerazione e segno dell'accelerazione
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Moto uniformemente accelerato» e «Tempi di reazione, frenata e sicurezza stradale»; S. N. Patek, W. L. Korff e R. L. Caldwell, Deadly strike mechanism of a mantis shrimp, Nature 428 (2004) 819; H. C. Bennet-Clark ed E. C. A. Alder, The jump of the flea, Journal of Experimental Biology 47 (1967) 59; le stime per il pianeta usano i dati della sua scheda
c-vg: sqrt(2*g*6)
c-ag: vg^2/(2*0.002)
c-gg: round(ag/9.81/100)*100
c-ac: (50/3.6)^2/(2*0.5)
c-cg: ac/9.81
c-vo: 2*pi*0.300*1.496e11/(year*86400)
c-ao: vo^2/(0.300*1.496e11)
---
## Una goccia sul fondo {#goccia}

In una grotta scavata dall'acqua nella roccia calcarea, a mezz'ora di cammino dalla colonia, le gocce cadono da una stalattite su un pavimento di pietra levigata, sei metri più in basso. Ogni goccia arriva con un piccolo colpo secco e si spiaccica in un disco bagnato. La domanda che Bruno Ferraz propone ai ragazzi è curiosa: quanto vale l'accelerazione di una goccia nell'istante in cui si ferma sul pavimento? Rispondere con una stima richiede poche ipotesi e la relazione fra velocità e spazio.

## La stima {#stima}

Prima ipotesi: in sei metri di caduta, per una goccia di qualche millimetro, la resistenza dell'aria è piccola, e la goccia cade quasi liberamente. La velocità d'arrivo vale circa $\sqrt{2gh} \approx {{vg|1}}$ m/s. Seconda ipotesi: la goccia si ferma, schiacciandosi, in uno spazio paragonabile alla sua dimensione, circa due millimetri. Terza ipotesi: la decelerazione durante lo schiacciamento è all'incirca costante. Con la relazione $v^2 = 2 a d$ si ricava

$$ a \approx \frac{v^2}{2d} \approx {{ag}}\ \mathrm{m/s^2} , $$

circa {{gg|0}} volte l'accelerazione di gravità terrestre. Ogni ipotesi può sbagliare di un fattore due, e la stima va presa come un ordine di grandezza: decine di migliaia di metri al secondo quadrato. Un oggetto che si ferma in uno spazio piccolo rispetto alla distanza da cui è caduto subisce un'accelerazione molto più grande di quella di gravità, nel rapporto fra le due distanze: sei metri divisi per due millimetri fanno tremila.

## Altre accelerazioni {#altre}

La stessa ricetta, velocità al quadrato divisa per il doppio dello spazio, permette di stimare molte accelerazioni.

Un'automobile che urta un muro a 50 km/h e si ferma accartocciando mezzo metro di carrozzeria subisce una decelerazione di circa {{ac|0}} m/s², circa {{cg|0}} volte g. È il motivo per cui le automobili moderne hanno una parte anteriore progettata per deformarsi: allungare lo spazio di arresto riduce l'accelerazione dei passeggeri, nello stesso rapporto.

Un velocista che parte dai blocchi raggiunge una decina di metri al secondo in due o tre secondi, con un'accelerazione media di qualche metro al secondo quadrato, meno della metà di g. Un razzo che lascia la piattaforma di lancio accelera con qualche g; un ascensore con qualche decimo di metro al secondo quadrato.

Nel mondo animale si trovano accelerazioni sorprendenti. Le pulci, misurate negli anni Sessanta con riprese ad alta velocità, staccano il salto con accelerazioni dell'ordine di cento volte la gravità terrestre, grazie a una proteina elastica che accumula energia e la libera di colpo. Alcuni crostacei marini, le canocchie pavone, colpiscono le prede con un'appendice che accelera fino a circa centomila metri al secondo quadrato in acqua, come hanno mostrato misure del 2004: un colpo così rapido che la pressione dell'acqua davanti all'appendice crolla e si formano per un istante bolle di vapore.

## Il pianeta e la sua stella {#orbita}

All'altro capo della scala ci sono accelerazioni minuscole. Il pianeta percorre un'orbita quasi circolare intorno alla sua stella, con un raggio di {{a|3}} unità astronomiche, in {{year|1}} giorni terrestri. La sua velocità orbitale vale circa {{vo|0}} m/s, e la sua accelerazione verso la stella, che tiene curva l'orbita, vale $v^2/r \approx {{ao|3}}$ m/s², qualche millesimo della gravità alla superficie. Un modulo successivo, in un'altra unità, mostrerà da dove viene la formula per l'accelerazione del moto circolare; qui basta notare che anche un moto a velocità costante in modulo è accelerato, se la direzione della velocità cambia.

## Accelerazioni che non si sentono {#minuscole}

Sotto il centesimo di metro al secondo quadrato le accelerazioni sfuggono a ogni sensazione, e si misurano soltanto con strumenti molto sensibili. La rotazione della Terra dà a un punto dell'equatore un'accelerazione centripeta di circa tre centesimi di metro al secondo quadrato, appena lo 0,3 per cento della gravità: abbastanza perché i geodeti ne tengano conto, troppo poco perché qualcuno la senta. Il Sole, nel suo giro intorno al centro della Galassia, ha un'accelerazione di qualche decimo di miliardesimo di metro al secondo quadrato.

I gravimetri usati dai geologi per cercare minerali e cavità sotterranee misurano differenze di accelerazione di gravità di un centomilionesimo di metro al secondo quadrato, cioè di un miliardesimo della gravità. Con queste misure si riconosce una massa di roccia più densa sotto il suolo, o una grotta vuota, dalla piccola differenza di gravità che produce in superficie. La squadra della miniera della colonia ha chiesto alla Terra un gravimetro di questo tipo: le grotte calcaree intorno alla laguna, come quella delle gocce, sono numerose, e alcune si trovano proprio sotto i terreni dove la colonia vorrebbe costruire.

## La scala {#scala}

Ordinate dalla più piccola alla più grande, le accelerazioni stimate coprono sette ordini di grandezza: qualche centesimo di metro al secondo quadrato per il pianeta intorno alla stella; qualche decimo per un ascensore; qualche unità per un velocista; circa otto per la caduta libera sul pianeta; qualche decina per un pilota acrobatico; qualche centinaio per un'automobile che urta un muro; più di mille per una pulce; decine di migliaia per una goccia sul pavimento della grotta e per l'appendice di un crostaceo.

Il corpo umano sopporta accelerazioni di qualche g per minuti, di una decina di g per pochi secondi, di qualche decina di g soltanto per frazioni di secondo e con il corpo ben sostenuto. Il limite dipende dalla durata e dalla direzione: un pilota seduto tollera meglio un'accelerazione che lo spinge contro lo schienale di una che spinge il sangue verso i piedi. Il modulo sulle accelerazioni nel corpo, su questo pianeta, approfondisce la questione.

## Domande di controllo {#controllo}

::: esercizio Un tuffo nella laguna [medio]
Un ragazzo si tuffa nella laguna da un trampolino alto 3 m e si ferma in acqua dopo circa 1,5 m. Stima la velocità d'ingresso in acqua su {{pianeta}} e la decelerazione media in acqua.
>>> soluzione
$v = \sqrt{2 \times {{g|2}} \times 3} \approx 6{,}9$ m/s. La decelerazione media vale circa $6{,}9^2/(2 \times 1{,}5) \approx 16$ m/s², circa due volte la gravità del pianeta.
:::

::: esercizio Il paraurti [base]
Se la parte anteriore dell'automobile si accartocciasse per 1 m invece che per 0,5 m, come cambierebbe la decelerazione nell'urto a 50 km/h?
>>> soluzione
Si dimezzerebbe: con $a = v^2/(2d)$, raddoppiare lo spazio di arresto dimezza l'accelerazione, a circa 96 m/s².
:::

::: esercizio La gravità della Terra all'equatore [medio]
La Terra ha un raggio di circa 6378 km all'equatore e ruota una volta in circa 86 164 s. Calcola l'accelerazione centripeta di un punto dell'equatore.
>>> soluzione
$\omega = 2\pi/86\,164 \approx 7{,}29 \times 10^{-5}$ rad/s, e $\omega^2 R \approx (7{,}29 \times 10^{-5})^2 \times 6{,}378 \times 10^6 \approx 0{,}034$ m/s², circa lo 0,3 per cento di g.
:::
