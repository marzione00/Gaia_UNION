---
id: m14
titolo: Dove i polinomi si fermano
sottotitolo: Modello e limiti discussi in un avamposto allagato da una mareggiata che il suo modello delle maree non prevedeva, per vedere dove l'algebra dei polinomi incontra limiti precisi, dalle equazioni di quinto grado senza formula risolutiva alle curve che oscillano fuori dai dati, fino alle radici che cambiano per un ritocco minuscolo
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:abbandonato
concetti: polinomi e grado; zeri e molteplicità; radici razionali di un polinomio; identità e verifica per sviluppo
fonti: Matematica di base, dispensa del corso, capitolo «Algebra»; P. Ruffini, Teoria generale delle equazioni, Bologna, 1799; N. H. Abel, Journal für die reine und angewandte Mathematik 1, 1826; C. Runge, Zeitschrift für Mathematik und Physik 46, 1901; J. H. Wilkinson, Rounding Errors in Algebraic Processes, Her Majesty's Stationery Office, 1963
---
## Un modello che guardava indietro {#avamposto}

L'Excubitorium Marca fu abbandonato nove anni fa. Una mareggiata allagò i piani bassi, e la salsedine corrose gli impianti; gli strumenti sono rimasti al loro posto, sotto la polvere della foresta che da allora ha invaso la radura. Ermanno Castelvetro vi accompagna Ludovica Braghieri e Lucilla Arcangeli, e trova nell'archivio il calcolo con cui i progettisti avevano scelto la quota dei piani bassi. Avevano raccolto le altezze massime della marea per alcuni anni e le avevano interpolate con un polinomio di grado alto, che passava esattamente per tutti i dati. Poi avevano usato il polinomio per prevedere le maree degli anni seguenti.

La previsione era sbagliata, senza alcun errore di calcolo. Il polinomio era corretto, passava per ogni punto, e proprio per questo era un cattivo strumento di previsione. Ludovica propone di approfittarne per discutere i limiti dei polinomi, che sono più numerosi di quanto le formule eleganti dei capitoli precedenti lascino credere.

## Primo limite: niente formula oltre il quarto grado {#abel}

Per le equazioni di secondo grado esiste una formula risolutiva, che si studia nel capitolo sulle equazioni; per il terzo e il quarto grado formule simili furono trovate nel Cinquecento da Scipione del Ferro, Tartaglia, Cardano e Ludovico Ferrari. Per due secoli e mezzo i matematici cercarono una formula per il quinto grado, che esprimesse le soluzioni con i coefficienti, le quattro operazioni e le radici di qualsiasi indice.

Nel 1799 Paolo Ruffini, lo stesso della regola, pubblicò a Bologna una dimostrazione che una tale formula non può esistere. La dimostrazione aveva una lacuna, che Ruffini cercò di colmare in lavori successivi; nel 1824 il giovane norvegese Niels Henrik Abel ne diede una completa, pubblicata in una versione più estesa nel 1826. Il teorema porta oggi il nome di entrambi. Pochi anni dopo Évariste Galois, morto a vent'anni nel 1832, spiegò quali equazioni particolari si possono risolvere con radicali e quali no; i suoi lavori furono pubblicati soltanto nel 1846.

Le equazioni di quinto grado hanno comunque soluzioni, che si calcolano con metodi numerici fino alla precisione desiderata. Il teorema esclude soltanto una formula generale fatta di radicali. È un limite del linguaggio delle formule, dimostrato con la matematica stessa.

## Secondo limite: le radici che sfuggono ai reali {#reali}

Un polinomio di grado $n$ ha al più $n$ zeri reali, e può anche esserne privo, come $x^2+1$, che è sempre positivo. Il teorema fondamentale dell'algebra, dimostrato in forma quasi completa da Carl Friedrich Gauss nella tesi del 1799, assicura che ogni polinomio di grado $n\ge1$ ha esattamente $n$ zeri se si contano con la molteplicità e se si ammettono i numeri complessi. Fra i reali, ogni polinomio si scompone in fattori di primo grado e fattori di secondo grado senza zeri reali. Un polinomio come $x^4+1$ è privo di zeri reali e si scompone lo stesso, in due fattori di secondo grado con coefficienti irrazionali: $(x^2+\sqrt2\,x+1)(x^2-\sqrt2\,x+1)$. Il criterio degli zeri razionali non lo avrebbe mai scoperto.

## Terzo limite: la curva che oscilla fuori dai dati {#runge}

Il guaio dell'Excubitorium Marca è di un altro tipo. Dati $n+1$ punti con ascisse diverse, esiste sempre un polinomio di grado al più $n$ che passa per tutti: è il polinomio interpolante, e per il principio di identità è unico. Sembrerebbe lo strumento perfetto per descrivere dei dati. Nel 1901 il matematico tedesco Carl Runge mostrò un esempio che smentisce questa impressione. Interpolando una funzione liscia e innocua con polinomi di grado sempre più alto, su punti equidistanti, l'errore al centro dell'intervallo diminuisce, mentre vicino agli estremi cresce senza limite, con oscillazioni sempre più ampie.

Fuori dall'intervallo dei dati la situazione peggiora. Un polinomio di grado alto, per $x$ grande, è dominato dal suo termine direttore, e corre verso valori enormi, positivi o negativi, senza alcun legame con il fenomeno descritto. I progettisti dell'avamposto avevano costruito un polinomio che riproduceva perfettamente il passato, e lo avevano usato per un futuro in cui le sue oscillazioni avevano perso ogni significato; per l'anno della mareggiata prevedeva una marea massima più bassa di quelle già osservate.

La lezione è che un modello si sceglie per la sua capacità di descrivere il fenomeno, qualunque sia il numero di punti che attraversa. Un polinomio di grado basso che passa vicino ai dati, senza toccarli tutti, spesso prevede meglio di uno di grado alto che li tocca tutti. È la stessa prudenza con cui, nel modulo dell'arco, Lucilla ha usato un polinomio di secondo grado per nove misure.

## Quarto limite: radici fragili {#wilkinson}

Anche quando le radici esistono e si calcolano, possono essere fragili. Negli anni Cinquanta il matematico inglese James Wilkinson studiò il polinomio di ventesimo grado
$$W(x)=(x-1)(x-2)\cdots(x-20),$$
che ha per zeri i numeri da 1 a 20. Sviluppato, ha coefficienti enormi. Wilkinson osservò che cambiando il coefficiente di $x^{19}$, che vale $-210$, di una quantità minuscola, poco più di un decimilionesimo, alcuni zeri si spostavano di molto, e dieci di essi smettevano di essere reali. Un errore di arrotondamento nell'ultima cifra di un coefficiente bastava a cambiare la natura delle soluzioni. Wilkinson raccontò in seguito che quella scoperta fu per lui l'esperienza più traumatica della sua carriera di analista numerico.

La lezione è pratica. La forma fattorizzata di $W$ mostra gli zeri con esattezza; la forma sviluppata, che contiene le stesse informazioni, li rende quasi impossibili da calcolare con numeri arrotondati. Scegliere la forma giusta è una questione di comodità, e talvolta decide anche se un calcolo al computer è affidabile.

## Che cosa resta {#bilancio}

I polinomi hanno limiti precisi e dimostrati. Oltre il quarto grado non esiste una formula risolutiva generale con radicali. Gli zeri possono non essere reali, e allora la scomposizione reale contiene fattori di secondo grado. Un polinomio che interpola molti dati può oscillare fra un punto e l'altro e divergere fuori dall'intervallo. Le radici di un polinomio sviluppato possono cambiare drasticamente per un ritocco minimo dei coefficienti. Ermanno scrive nel rapporto che il nuovo avamposto sarà progettato con un modello delle maree fondato sulla fisica delle tempeste, e con un margine di sicurezza dichiarato.

## Domande di controllo {#controllo}

::: esercizio Un polinomio interpolante [avanzato]
Trova il polinomio di grado al più 2 che passa per $(0,1)$, $(1,2)$ e $(2,5)$, e calcolane il valore in $x=10$. Che cosa pensi della previsione, se i dati fossero misure di un fenomeno che oscilla?
>>> soluzione
Cercando $ax^2+bx+c$: $c=1$; $a+b+1=2$; $4a+2b+1=5$. Dalla seconda $a+b=1$, dalla terza $2a+b=2$, quindi $a=1$, $b=0$: il polinomio è $x^2+1$, e in $x=10$ vale 101. Se il fenomeno oscilla, la previsione è priva di fondamento: tre punti determinano il polinomio, e niente nel polinomio sa che il fenomeno tornerà indietro.
:::

::: esercizio La forma che conta [avanzato]
Perché per calcolare gli zeri di $(x-1)(x-2)(x-3)$ al computer conviene conservare la forma fattorizzata invece di sviluppare il prodotto?
>>> soluzione
Perché nella forma fattorizzata gli zeri si leggono senza calcoli, mentre nella forma sviluppata, $x^3-6x^2+11x-6$, bisogna risolvere un'equazione, e piccoli errori di arrotondamento nei coefficienti spostano le soluzioni. Per tre zeri lo spostamento è piccolo; per venti, come nel polinomio di Wilkinson, può cambiare la natura delle soluzioni.
:::

::: esercizio Zeri contati [avanzato]
Quanti zeri reali ha $x^4-1$? Scomponilo fra i reali e indica il fattore privo di zeri reali.
>>> soluzione
$x^4-1=(x^2-1)(x^2+1)=(x-1)(x+1)(x^2+1)$. Gli zeri reali sono due, 1 e $-1$; il fattore $x^2+1$ vale almeno 1 e non si annulla. Il polinomio ha grado 4 e soltanto due zeri reali, in accordo con il fatto che un polinomio di grado $n$ ne ha al più $n$; contando anche quelli complessi, che si incontrano altrove nel percorso, gli zeri diventano quattro.
:::
