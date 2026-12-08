---
id: m08
titolo: I calcoli dell'avamposto Vali
sottotitolo: Nel calcolatore di un avamposto abbandonato dopo uno sciame di meteoroidi restano sei analisi con un errore ciascuna; una distanza fra grandezze diverse, un sistema con determinante nullo, un ottimo arrotondato oltre un vincolo, una protezione progettata sul caso medio, una retta usata al contrario e un intervallo che si allarga da solo
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: grandezze, unità e scale; determinante come fattore di area; nucleo e insieme delle soluzioni; programmazione lineare e certificati; aritmetica degli intervalli e scelte robuste; minimi quadrati e proiezione ortogonale
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Numeri, unità e coordinate», «L'area spiega il determinante», «La forma dell'insieme delle soluzioni», «Una regione costruita con semipiani», «Tre misure, due parametri e una proiezione», «Misure incerte e calcoli con intervalli» e «Una scelta che resiste all'incertezza»; le analisi sono di fantasia
---
## Le analisi rimaste {#analisi}

L'Excubitorium Vali fu abbandonato quattordici anni fa, quando uno sciame di meteoroidi forò due dei suoi moduli. Con un'aria così sottile i piccoli corpi arrivano al suolo quasi senza rallentare, e riparare l'avamposto sarebbe costato più che costruirne uno nuovo. Gli strumenti sono rimasti al loro posto, coperti dalla polvere fine dei criovulcani. Lamberto Lucchesini ha recuperato il calcolatore principale e vi ha trovato le analisi che il personale aveva preparato negli ultimi mesi. Romilda Ferracuti ne ha scelte sei, ciascuna con un errore, e le propone alla classe della colonia {{colonia}}.

## Prima analisi: la stazione più vicina {#unita}

Per correggere i propri sensori, l'avamposto doveva scegliere come riferimento la stazione meteorologica «più simile». L'analisi descrive ogni luogo con una coppia di numeri, temperatura in gradi e pressione in pascal, e calcola la distanza euclidea fra le coppie. L'avamposto misurava $(-39;1690)$, la stazione A $(-40;1700)$, la stazione B $(-35;1688)$. Le distanze risultano circa 10 da A e 4,5 da B, e l'analisi sceglie B.

Fosca Benvenuti chiede in quale unità sia la pressione. In pascal le differenze di pressione sono numeri grandi e dominano il calcolo; in bar, la pressione sarebbe 0,0169, 0,0170 e 0,01688, le sue differenze diventerebbero minuscole, e la distanza dipenderebbe quasi soltanto dalla temperatura: A dista 1, B dista 4, e la scelta si rovescia. Una distanza euclidea fra grandezze di tipo diverso dipende dalle unità scelte, e quindi da una decisione arbitraria. Prima di confrontare bisogna dichiarare una scala per ciascuna grandezza, per esempio dividendo ogni differenza per l'incertezza tipica di quella misura.

## Seconda analisi: una soluzione che non era unica {#singolare}

Due sensori d'urto, montati sullo stesso pannello, misuravano combinazioni di due grandezze incognite $x$ e $y$: il primo leggeva $x+2y=5$, il secondo $2x+4y=10$. Il programma stampò la soluzione $x=1$, $y=2$, e l'analisi la usò come se fosse l'unica.

Fosca nota che la seconda equazione è il doppio della prima. Il determinante della matrice dei coefficienti vale $1\cdot4-2\cdot2=0$: le due righe sono proporzionali, il parallelogramma costruito sulle colonne è schiacciato. Le soluzioni sono infinite, tutte le coppie con $x=5-2y$, e formano una retta: $(1;2)$ è soltanto una di esse, scelta dal programma con un criterio interno. Un determinante nullo significa che i due sensori misurano la stessa cosa, e per individuare $x$ e $y$ serve una misura indipendente.

## Terza analisi: l'arrotondamento che sfora {#arrotondamento}

Per ricostruire le protezioni l'avamposto doveva produrre due tipi di pannelli, in quantità $x$ e $y$, con due macchine: $x+2y\le8$ ore sulla prima, $2x+y\le8$ sulla seconda. L'obiettivo era il massimo numero totale di pannelli, $x+y$. L'ottimo reale è nel vertice $(\tfrac83;\tfrac83)$, con $x+y=\tfrac{16}3\approx5{,}33$. L'analisi arrotonda al numero intero più vicino e ordina 3 pannelli di ciascun tipo.

Con $x=y=3$ la prima macchina dovrebbe lavorare $3+6=9$ ore, oltre le 8 disponibili. I pannelli sono oggetti interi, e l'ottimo reale va sostituito dal migliore punto intero ammesso, che qui è $(2;3)$ oppure $(3;2)$, con 5 pannelli. Arrotondare un ottimo reale può portare fuori dalla regione ammessa; i punti interi vanno controllati sui vincoli, uno per uno.

## Quarta analisi: progettare sul caso medio {#robusto}

Lo spessore delle nuove protezioni era stato calcolato per fermare un meteoroide di massa fissata alla velocità di 20 km/s, la media dell'intervallo stimato, fra 18 e 22 km/s. L'energia di un corpo in moto è proporzionale al quadrato della velocità, e a 22 km/s è $(22/20)^2\approx1{,}21$ volte quella a 20 km/s.

L'analisi ha garantito la protezione per almeno una velocità ammessa, la media, mentre doveva garantirla per ogni velocità ammessa. Fosca riconosce lo scambio fra «esiste» e «per ogni». Una protezione che deve resistere all'incertezza va progettata sul caso più sfavorevole, 22 km/s, con un'energia del 21% più grande di quella usata.

## Quinta analisi: la retta al contrario {#retta}

Per tre impatti l'analisi aveva registrato la profondità del cratere $x$ e il diametro del meteoroide $y$, in unità opportune: $(1;1)$, $(2;3)$, $(3;2)$. Con i minimi quadrati, che rendono minimi gli scarti verticali di $y$, aveva trovato la retta $y=2+\tfrac12(x-2)$, e poi l'aveva usata per ricavare il diametro dei meteoroidi sconosciuti dalla profondità dei loro crateri, invertendola quando serviva.

Romilda chiarisce che i minimi quadrati di $y$ rispetto a $x$ e quelli di $x$ rispetto a $y$ danno rette diverse. Rendendo minimi gli scarti orizzontali si ottiene $x=2+\tfrac12(y-2)$, cioè $y=2+2(x-2)$: pendenza 2 invece di $\tfrac12$. La retta dipende da quale grandezza si considera affetta da errore e da quale si vuole prevedere. Per prevedere una grandezza dall'altra si usa la retta che rende minimi gli scarti della grandezza da prevedere.

## Sesta analisi: un intervallo che si allarga {#dipendenza}

L'ultima analisi calcola la massa netta di un campione di polvere. La massa lorda, campione più contenitore, era stata calcolata come somma di due intervalli, campione fra 49 e 51 g e contenitore fra 19 e 21 g, e dava fra 68 e 72 g. Poi l'analisi sottrae di nuovo il contenitore, fra 19 e 21 g, e ottiene per il campione un intervallo fra 47 e 53 g, più largo di quello di partenza.

Fosca trova l'errore: il contenitore compare due volte, sommato e sottratto, ma è lo stesso oggetto con la stessa massa, e i due contributi si annullano esattamente. Le regole degli intervalli trattano le due occorrenze come grandezze indipendenti, e allargano il risultato. Scrivendo l'espressione con una sola occorrenza, $(s+c)-c=s$, l'intervallo resta quello del campione, fra 49 e 51 g.

## Da dove vengono gli errori {#origine}

Romilda raggruppa i sei errori. Il primo mescola unità diverse in una distanza. Il secondo prende una soluzione per l'unica senza guardare il determinante. Il terzo dimentica che l'arrotondamento deve rispettare i vincoli. Il quarto scambia «esiste» con «per ogni». Il quinto usa un modello per una domanda diversa da quella per cui era stato costruito. Il sesto tratta come indipendenti due occorrenze della stessa grandezza. Fosca osserva che nessuno dei calcoli conteneva un errore aritmetico: le sei analisi sbagliavano tutte nel collegare i numeri al problema.

## Sei domande prima di firmare {#firma}

Lamberto propone di trasformare i sei errori in domande da porsi prima di firmare un'analisi, e la classe le scrive sulla lavagna. In quali unità sono espresse le grandezze confrontate, e la scala scelta è dichiarata? Il sistema ha una sola soluzione, cioè il determinante è diverso da zero, oppure le misure sono ridondanti? Il risultato arrotondato rispetta ancora tutti i vincoli? Il progetto deve funzionare per un valore dell'intervallo o per tutti? Il modello è stato costruito per prevedere proprio la grandezza che serve? La stessa grandezza compare più di una volta nell'espressione?

Brunella Zanardelli nota che ogni domanda richiede pochi secondi, mentre ciascuno degli errori dell'avamposto avrebbe potuto costare settimane di lavoro o una protezione insufficiente. Agenore Mancinelli chiede di aggiungere una settima domanda, valida per tutte le analisi: chi ha controllato il calcolo, oltre a chi lo ha fatto? Romilda la accetta e ricorda che il personale dell'avamposto lavorava in quattro, e che le sei analisi portavano tutte la firma di una sola persona. Un secondo lettore, che guarda il problema da fuori, si accorge più facilmente di un collegamento sbagliato fra i numeri e la domanda.

## Domande di controllo {#controllo}

::: esercizio Un determinante da controllare [base]
Il sistema $3x-y=4$, $-6x+2y=-8$ ha una sola soluzione? Calcola il determinante e descrivi le soluzioni.
>>> soluzione
Il determinante vale $3\cdot2-(-1)(-6)=0$. La seconda equazione è la prima moltiplicata per $-2$: le soluzioni sono infinite, $y=3x-4$.
:::

::: esercizio Un intero ammesso [base]
Con i vincoli $x+2y\le8$ e $2x+y\le8$, verifica quali fra $(3;3)$, $(2;3)$ e $(3;2)$ sono ammessi.
>>> soluzione
$(3;3)$: $9>8$, escluso. $(2;3)$: $8\le8$ e $7\le8$, ammesso. $(3;2)$: $7\le8$ e $8\le8$, ammesso.
:::

::: esercizio La stessa grandezza [base]
Se $x$ sta in $[9{,}9;10{,}1]$, quale intervallo danno le regole per $x-x$? Qual è il valore esatto?
>>> soluzione
Le regole danno $[9{,}9-10{,}1;\,10{,}1-9{,}9]=[-0{,}2;0{,}2]$. Il valore esatto è 0, perché le due occorrenze sono la stessa grandezza.
:::
