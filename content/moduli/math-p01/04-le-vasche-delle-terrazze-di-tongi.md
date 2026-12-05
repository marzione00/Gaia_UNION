---
id: m04
titolo: Le vasche delle terrazze di Tongi
sottotitolo: Una scala di vasche di travertino che si riempiono una dall'altra come immagine del principio di induzione; la sorgente in cima come caso iniziale, il trabocco da una vasca alla successiva come passo, e i punti in cui l'immagine cede, dalla vasca incrinata alla vasca alimentata da molte altre
tipo: analogia
livello: base
minuti: 30
luogo: raro:travertino
concetti: principio di induzione; induzione forte; condizione necessaria e condizione sufficiente; definizione ricorsiva
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafo «Una dimostrazione che accompagna il successore»
---
## Sei vasche sul pendio {#vasche}

Alle Terrazze di Tongi l'acqua di una sorgente scende lungo il pendio attraverso sei vasche di travertino, disposte a gradini. L'acqua sotterranea, carica di anidride carbonica, ha sciolto il calcare delle rocce; quando affiora libera il gas, e il carbonato di calcio si deposita. Sui bordi, dove l'acqua scorre più veloce, il deposito cresce più in fretta, e così ogni vasca alza da sé il proprio argine. Cesira Bellincioni porta qui la classe della colonia {{colonia}} per una lezione che non ha niente a che fare con la chimica.

Quando la sorgente riprende a scorrere dopo una stagione asciutta, la prima vasca si riempie. Quando è piena, l'acqua supera il bordo e scende nella seconda, che a sua volta si riempie e trabocca nella terza. Taoni osserva che basta guardare due cose per sapere che tutte le vasche si riempiranno: che l'acqua arrivi nella prima, e che ogni vasca piena trabocchi nella successiva.

## La sorgente e il trabocco {#induzione}

Cesira chiede di immaginare una scala di vasche senza fine, numerate 1, 2, 3 e così via, come i numeri naturali. Per sapere che ogni vasca si riempie, nessuno può controllarle una per una: dopo la millesima ci sarebbe la milionesima, e poi altre ancora. Bastano invece due fatti. Il primo è che la sorgente riempie la vasca 1. Il secondo è che, qualunque sia $n$, se la vasca $n$ è piena allora trabocca e riempie la vasca $n+1$.

È la struttura del principio di induzione. La sorgente è il caso iniziale, il fatto che l'affermazione sia vera per il primo numero. Il trabocco è il passo induttivo, l'implicazione dal caso $n$ al caso $n+1$, dimostrata per un $n$ qualsiasi. Dai due fatti segue che l'affermazione vale per ogni naturale, come dalla sorgente e dal trabocco segue che ogni vasca si riempie. Per la somma dei primi $n$ numeri dispari, il caso iniziale era $1=1^2$ e il passo era l'aggiunta della cornice di $2n+1$ sassolini al quadrato di lato $n$.

Taoni nota un dettaglio importante: il trabocco va garantito per ogni vasca, anche per quelle che nessuno ha mai visto. Nel ragionamento, questo corrisponde a dimostrare il passo per un $n$ generico, senza fissarne il valore. Un passo verificato soltanto per le prime dieci vasche lascerebbe in dubbio l'undicesima.

## Che cosa manca quando la catena si ferma {#rottura}

Cesira usa le vasche per mostrare che entrambe le parti sono necessarie. Se la sorgente è secca, il trabocco funziona perfettamente in ogni vasca, ma nessuna vasca si riempie, perché nessuna riceve acqua. È il caso dell'affermazione falsa «$n>n+1$»: il passo è formalmente valido, perché se un caso fosse vero lo sarebbe il successivo, ma il caso iniziale manca, e la catena non comincia.

Se invece una vasca è incrinata e perde acqua più in fretta di quanta ne riceve, la sorgente riempie le vasche fino a quella incrinata, e lì la catena si ferma: le vasche più in basso restano asciutte. È un passo che fallisce per un valore di $n$. Il caso iniziale e il passo da soli non bastano, se il passo fallisce anche una volta. Le vasche reali mostrano anche il caso più insidioso: una vasca piena per un tratto di argine più basso può traboccare di lato, fuori dalla scala, e la vasca successiva resta vuota. Il passo deve portare proprio al caso successivo, e la dimostrazione deve controllarlo.

## Una vasca che riceve da tutte {#forte}

Adelmo Sabbatini, il ricercatore dell'avamposto, che studia i microrganismi delle acque salate, accompagna la classe e indica una vasca più in basso, alimentata da più canaletti, ciascuno proveniente da una vasca diversa sopra di essa. Si riempie soltanto quando tutte le vasche che la alimentano sono piene. Cesira la usa per l'induzione forte, nella quale per dimostrare il caso $n$ si suppongono veri tutti i casi precedenti, dal primo all'ultimo. Era il ragionamento con cui si dimostra che ogni intero maggiore di 1 è un prodotto di numeri primi: un numero composto si scompone in due fattori più piccoli, e servono tutti e due, qualunque essi siano.

L'induzione forte non richiede un principio nuovo. Basta applicare il principio ordinario all'affermazione «tutte le vasche fino alla $n$ sono piene»: se questa vale per $n$, la vasca $n+1$ riceve da vasche piene e si riempie, e allora l'affermazione vale per $n+1$.

## Dove l'immagine cede {#limiti}

Le vasche si riempiono nel tempo, una dopo l'altra, e una scala infinita non sarebbe mai piena in un istante. L'induzione, invece, è fuori dal tempo e dimostra in una volta sola che l'affermazione vale per tutti i naturali, e nessun caso deve aspettare il precedente. L'immagine suggerisce un processo che dura; la dimostrazione è un ragionamento che si conclude.

Il secondo limite riguarda la direzione. L'acqua scende soltanto verso il basso, e una vasca piena non dice nulla su quelle sopra di essa. Anche l'induzione procede in una direzione, dal caso iniziale verso i successivi; un'affermazione vera per $n=100$ non dice nulla sui casi precedenti, e il caso iniziale va scelto all'inizio della catena. Infine, sulle terrazze vere le vasche sono sei, e per sei vasche basterebbe guardarle tutte. Il principio serve proprio quando i casi sono infiniti, dove nessun controllo uno per uno è possibile.

## Una sorgente più in basso {#altrove}

Adelmo racconta che, nelle stagioni più piovose, una seconda sorgente sgorga più in basso, direttamente nella quarta vasca, mentre le prime tre restano asciutte. Da lì l'acqua scende come sempre, e si riempiono la quarta, la quinta, la sesta. Cesira ne ricava una variante dell'induzione: il caso iniziale non deve essere per forza il numero 1. Un'affermazione vera per $n=4$, con un passo valido per ogni $n\ge4$, vale per tutti i naturali da 4 in poi e tace sui primi tre. Era il caso della disuguaglianza $2^n>n+5$, falsa per i primi tre valori e vera da 4 in poi.

## Che cosa resta {#bilancio}

Una scala di vasche che si riempiono traboccando l'una nell'altra mostra la struttura del principio di induzione: un caso iniziale, la sorgente, e un passo dimostrato per ogni $n$, il trabocco. Senza sorgente la catena non comincia; con una vasca incrinata si interrompe. Una vasca alimentata da tutte quelle sopra rappresenta l'induzione forte. L'immagine cede sul tempo, perché la dimostrazione vale tutta insieme, e sul numero delle vasche, perché il principio serve quando i casi sono infiniti. Sulle terrazze di Tongi, intanto, la sesta vasca ha cominciato a traboccare verso valle.

## Domande di controllo {#controllo}

::: esercizio La sorgente secca [base]
Il passo «se $2^n>n+5$ allora $2^{n+1}>n+6$» vale per ogni $n\ge1$. Per quale primo valore di $n$ conviene cominciare l'induzione?
>>> soluzione
$2^1=2$, $2^2=4$, $2^3=8$ contro $6$, $7$, $8$: la disuguaglianza è falsa per $n=1,2,3$ e vera per $n=4$, dove $16>9$. L'induzione comincia da $n=4$.
:::

::: esercizio La vasca incrinata [base]
Un'affermazione vale per $n=1$, e il passo da $n$ a $n+1$ è dimostrato per tutti gli $n$ tranne $n=5$. Per quali $n$ si può concludere che l'affermazione vale?
>>> soluzione
Per $n=1,2,3,4,5$. Il passo da 5 a 6 manca, e dal caso 6 in poi nulla è dimostrato.
:::

::: esercizio Il passo dimostrato [base]
Dimostra il passo della prima domanda: se $2^n>n+5$, allora $2^{n+1}>n+6$.
>>> soluzione
$2^{n+1}=2\cdot2^n>2(n+5)=2n+10>n+6$, perché $2n+10-(n+6)=n+4>0$.
:::
