---
id: m03
titolo: Il catalogo dell'osservatorio Vato
sottotitolo: Capitolo di approfondimento sugli insiemi infiniti, a partire dal catalogo stellare della prima spedizione; gli elenchi che raggiungono ogni elemento, le frazioni messe in fila per diagonali, il numero che l'argomento diagonale costruisce fuori da qualunque elenco, i numeri algebrici che si possono elencare e i trascendenti che restano fuori
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:osservatorio
concetti: insiemi numerabili; corrispondenza biunivoca; argomento diagonale; numeri algebrici e trascendenti; descrizioni finite
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi «Mettere in fila tutte le frazioni», con il sottoparagrafo «Un numero che sfugge a qualunque elenco», e «Quanti numeri possono essere radici di polinomi?», e problema AV-P01.05
---
## Un catalogo con un numero per ogni stella {#catalogo}

All'Observatorium Vato la prima spedizione misurò l'anno del pianeta, {{year|0}} giorni terrestri, e la sua distanza dalla stella, poi lasciò la cupola quando la colonia {{colonia}} costruì il proprio osservatorio. Nell'archivio, che Nazzareno Pagliarani ha digitalizzato, resta il catalogo stellare della spedizione: ogni stella osservata ha ricevuto un numero, 1, 2, 3 e così via, nell'ordine in cui era stata misurata. Il catalogo si ferma a qualche migliaio di voci, ma la regola potrebbe continuare senza fine: a ogni nuova stella, il numero successivo.

Taoni chiede se un catalogo del genere potrebbe contenere, in linea di principio, ogni direzione del cielo, cioè ogni punto in cui un osservatore può puntare il telescopio. Cesira Bellincioni risponde che la domanda è più profonda di quanto sembri, e che per rispondere bisogna confrontare fra loro insiemi infiniti.

## Elenchi che raggiungono tutti {#numerabili}

Un insieme infinito si dice numerabile se i suoi elementi si possono disporre in un elenco che li raggiunge tutti, senza ripetizioni: un primo elemento, un secondo, un terzo, e così via. L'elenco è infinito, ma ogni elemento deve comparire dopo un numero finito di passi. Dare un elenco così significa costruire una corrispondenza biunivoca fra l'insieme e i numeri naturali.

I naturali stessi sono numerabili, con l'elenco ovvio. Gli interi, che si estendono in due direzioni, lo sono anch'essi: basta alternare, $0,\ 1,\ -1,\ 2,\ -2,\ 3,\ -3,\dots$, e ogni intero compare dopo un numero finito di passi. Taoni osserva un fatto che le sembra strano: gli interi «sono il doppio» dei naturali, eppure si possono mettere in corrispondenza con essi. Cesira conferma che per gli insiemi infiniti la parte può corrispondere al tutto, e che proprio questa proprietà li distingue da quelli finiti.

## Le frazioni in fila {#frazioni}

Con le frazioni positive il problema sembra più difficile. Fra due frazioni qualsiasi ce n'è sempre un'altra, per esempio la loro media, e quindi fra due frazioni ce ne sono infinite: non esiste «la frazione successiva». Un elenco in ordine di grandezza è impossibile.

L'idea è abbandonare l'ordine di grandezza. Si dispongono le frazioni in una tabella infinita, con il numeratore $p$ lungo le colonne e il denominatore $q$ lungo le righe. Leggere la prima riga per intero non funziona, perché non si arriverebbe mai alla seconda. Si percorrono invece le diagonali, quelle in cui $p+q$ vale 2, poi 3, poi 4, e così via. Ogni diagonale contiene un numero finito di caselle, e si esaurisce in un numero finito di passi; la frazione $p/q$ viene raggiunta quando si arriva alla diagonale $p+q$. Le frazioni non ridotte, come $2/4$, si saltano, perché ripetono un numero già incontrato. L'elenco comincia così:
$$1,\ \tfrac12,\ 2,\ \tfrac13,\ 3,\ \tfrac14,\ \tfrac23,\ \tfrac32,\ 4,\ \dots$$
Intercalando ogni frazione con la sua opposta e mettendo lo zero all'inizio si elencano tutti i razionali.

Cesira sottolinea la lezione. La densità dei razionali, cioè la possibilità di trovarne sempre uno fra due, e la loro numerabilità sono proprietà diverse, e convivono. Lo stesso procedimento a diagonali elenca un'unione di infiniti elenchi, purché ciascun elenco sia dato: si mettono gli elenchi uno sotto l'altro, come righe di una tabella, e si legge per diagonali.

## Le parole dell'archivio {#parole}

Nazzareno porta un esempio dall'archivio. Ogni documento ha un codice scritto con lettere e cifre, di lunghezza qualsiasi. I codici formano un insieme numerabile: si elencano prima quelli di lunghezza 1, che sono in numero finito, poi quelli di lunghezza 2, poi quelli di lunghezza 3, ciascun gruppo in ordine alfabetico. Ogni codice ha una lunghezza finita, e viene raggiunto quando si arriva al suo gruppo. Lo stesso vale per tutti i testi finiti che si possono scrivere con un alfabeto finito: frasi, dimostrazioni, programmi.

## Un numero che sfugge a qualunque elenco {#diagonale}

Taoni torna alla sua domanda: anche le direzioni del cielo si possono elencare? Per semplificare, Cesira la riduce ai numeri reali fra 0 e 1, che corrispondono ai punti di un segmento. Supponiamo che qualcuno proponga un elenco $r_1, r_2, r_3, \dots$ di tutti questi numeri, ciascuno scritto con le sue infinite cifre decimali. Per evitare che lo stesso numero abbia due scritture, come $0{,}5000\dots$ e $0{,}4999\dots$, si sceglie sempre quella che non finisce con infiniti 9.

Si costruisce un nuovo numero $s=0{,}c_1c_2c_3\dots$ cifra per cifra, guardando la diagonale dell'elenco: la cifra $c_n$ vale 2 se la cifra di posto $n$ del numero $r_n$ è 1, e vale 1 in tutti gli altri casi. Il numero $s$ sta fra 0 e 1, ha soltanto cifre 1 e 2 e quindi un'unica scrittura decimale. Per ogni $n$, la cifra di posto $n$ di $s$ è diversa da quella di $r_n$, quindi $s$ è diverso da $r_n$. Il numero $s$ è diverso dal primo numero dell'elenco, dal secondo, dal millesimo, da tutti: manca dall'elenco.

L'argomento, dovuto a Georg Cantor, costruisce un numero assente da qualunque elenco proposto, senza cercare dove l'elenco sia stato fatto male. Ne segue che l'intervallo fra 0 e 1 è privo di qualunque elenco completo, e quindi anche la retta reale. La retta contiene un'infinità più grande di quella dei naturali.

Taoni ne ricava la risposta per il cielo: le direzioni in cui si può puntare il telescopio corrispondono ai punti di una superficie, che contiene almeno tanti punti quanti un segmento, e nessun catalogo numerato può contenerle tutte. Un catalogo di stelle è numerabile, anzi finito; il cielo continuo in cui le stelle stanno è un insieme non numerabile.

## Razionali e irrazionali {#irrazionali}

Cesira previene un equivoco. L'argomento diagonale non dice che esista un ultimo razionale oltre il quale cominciano gli irrazionali, né che la retta sia divisa in una zona numerabile e in una zona separata: razionali e irrazionali sono mescolati in ogni intervallo, per quanto piccolo. L'argomento confronta le dimensioni degli insiemi attraverso le corrispondenze. Se anche gli irrazionali fossero numerabili, unendo il loro elenco a quello dei razionali, con un elemento dell'uno e uno dell'altro alternati, si otterrebbe un elenco dei reali, che non esiste. Gli irrazionali sono quindi non numerabili, e in questo senso sono «molti di più» dei razionali.

## I numeri che risolvono un'equazione {#algebrici}

Un numero si dice algebrico se è radice di un polinomio non nullo a coefficienti interi. Tutti i razionali sono algebrici, perché $p/q$ è radice di $qx-p$. Anche $\sqrt2$, radice di $x^2-2$, e la radice cubica di 2, radice di $x^3-2$, sono algebrici. I numeri che non sono radice di alcun polinomio di questo tipo si chiamano trascendenti.

I numeri algebrici sono numerabili. Per ogni intero $H\ge1$ si considerano i polinomi di grado al più $H$ con coefficienti interi compresi fra $-H$ e $H$: sono in numero finito, perché si scelgono al più $H+1$ coefficienti in un insieme finito. Visitando gli strati $H=1$, $H=2$, $H=3$ e così via, si raggiunge ogni polinomio a coefficienti interi. Ogni polinomio non nullo di grado $d$ ha al più $d$ radici. Elencando le radici reali dei polinomi, strato dopo strato, e saltando le ripetizioni, si ottiene un elenco di tutti i numeri algebrici reali. Per costruire l'elenco basta sapere che le radici di ogni polinomio sono in numero finito, senza conoscere una formula che le dia.

La conseguenza è sorprendente. I reali sono non numerabili, gli algebrici sono numerabili, quindi esistono numeri trascendenti, e anzi i trascendenti sono non numerabili. L'argomento dimostra che esistono senza indicarne nemmeno uno. Due esempi celebri sono $e$, la base dei logaritmi naturali, e $\pi$; dimostrarne la trascendenza richiede argomenti molto più profondi, che qui si assumono.

## Ciò che una descrizione finita può nominare {#descrizioni}

Nazzareno collega le due parti del capitolo. Le descrizioni finite, scritte con un alfabeto finito in un linguaggio fissato, sono numerabili, come i codici dell'archivio. Ogni descrizione che individua senza ambiguità un numero reale ne nomina al più uno. I numeri reali che hanno un nome in quel linguaggio formano quindi un insieme numerabile, e quasi tutti i reali, nel senso delle corrispondenze, restano senza nome.

Cesira aggiunge due cautele. La prima: l'argomento non dà un elenco effettivo delle descrizioni valide, né un metodo per decidere quali frasi definiscano davvero un numero. La seconda: avere una descrizione breve ed essere algebrico sono cose diverse. Il numero $\pi$ ha descrizioni brevissime ed è trascendente. Il confine generale vale per l'insieme, e per un singolo numero serve uno studio caso per caso.

## Che cosa resta {#bilancio}

Un insieme è numerabile quando esiste un elenco che raggiunge ogni elemento in un numero finito di passi, cioè una corrispondenza biunivoca con i naturali. Gli interi, i razionali, le parole finite e i numeri algebrici sono numerabili, e le visite per diagonali permettono di elencare tabelle infinite. L'argomento diagonale costruisce, per qualunque elenco di numeri reali, un numero che vi manca: i reali, e gli irrazionali, sono non numerabili. Ne segue che esistono numeri trascendenti e numeri che nessuna descrizione finita di un linguaggio fissato può nominare. Il catalogo della spedizione può crescere senza fine, e le direzioni del cielo resteranno comunque più numerose delle sue voci.

## Domande di controllo {#controllo}

::: esercizio Le frazioni della quinta diagonale [avanzato]
Scrivi le frazioni ridotte con $p+q=6$ e indica in quale posizione dell'elenco compare la prima di esse, contando a partire da 1.
>>> soluzione
Con $p+q=6$: $\tfrac15$, $\tfrac24$, $\tfrac33$, $\tfrac42$, $\tfrac51$; le ridotte sono $\tfrac15$ e $5$. Le diagonali precedenti danno 1, poi $\tfrac12$ e 2, poi $\tfrac13$ e 3, poi $\tfrac14$, $\tfrac23$, $\tfrac32$, 4: nove frazioni. La prima della diagonale $p+q=6$ è la decima.
:::

::: esercizio Successioni di 0 e 1 [avanzato]
Dimostra che le successioni infinite di cifre 0 e 1 non sono numerabili, mentre le parole finite sullo stesso alfabeto lo sono.
>>> soluzione
Dato un elenco $s^{(1)}, s^{(2)},\dots$ di successioni, la successione $t_n=1-s^{(n)}_n$ differisce dalla successione numero $n$ al posto $n$ e manca dall'elenco. Le parole finite si elencano per lunghezza, perché ogni gruppo di lunghezza fissata è finito.
:::

::: esercizio Uno strato di polinomi [avanzato]
Quanti polinomi di grado al più 1 con coefficienti interi fra $-1$ e $1$ ci sono, escluso quello nullo? Quali numeri reali sono loro radici?
>>> soluzione
I polinomi $ax+b$ con $a,b\in\{-1;0;1\}$ sono 9, escluso il nullo 8. Le radici esistono quando $a\neq0$: i polinomi $\pm x$, $\pm(x+1)$, $\pm(x-1)$ danno le radici 0, $-1$ e 1.
:::
