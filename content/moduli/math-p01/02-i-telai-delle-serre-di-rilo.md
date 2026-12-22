---
id: m02
titolo: I telai delle serre di Rilo
sottotitolo: Capitolo applicativo sui numeri di Catalan, a partire dai telai esagonali di una serra da irrigidire con aste che non si incrociano; le parentesi di un prodotto, i cammini di Dyck, gli alberi binari, la ricorrenza che li conta tutti insieme e la formula ottenuta con il principio di riflessione
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: numeri di Catalan; cammini di Dyck e principio di riflessione; corrispondenza biunivoca; definizione ricorsiva; serie formali
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafo «Parentesi, cammini e alberi: i numeri di Catalan», con i sottoparagrafi «La riflessione separa i cammini ammessi da quelli esclusi» e «Una serie formale conserva tutti i conteggi», e problemi AV-P01.01 e AV-P01.02
---
## Telai da irrigidire {#telai}

Le Domus vitreae Rilo producono parte del cibo della colonia {{colonia}}, e ci lavorano cinque coltivatori. Il tetto è fatto di telai metallici esagonali che reggono pannelli trasparenti. Le tempeste che arrivano dal mare spingono contro il tetto un'aria circa dodici volte più densa di quella terrestre, e un telaio esagonale con i soli sei lati, imperniati agli angoli, si deforma: i suoi angoli possono cambiare senza che i lati si allunghino. Per renderlo rigido i coltivatori lo dividono in triangoli con aste diagonali, che vanno da un vertice all'altro senza incrociarsi. Un triangolo con i lati fissi ha anche gli angoli fissi, e un telaio diviso in triangoli non si deforma.

Nazzareno Pagliarani, che progetta i telai di ricambio, chiede quante disposizioni diverse delle aste siano possibili, perché ognuna scarica il vento in modo diverso. Cesira Bellincioni porta la domanda in classe.

## Contare i triangoli {#triangolazioni}

La classe comincia dai poligoni piccoli. Un triangolo è già diviso: una sola possibilità. Un quadrilatero convesso si divide con una delle due diagonali: due possibilità. Un pentagono si divide con due diagonali che partono dallo stesso vertice, e i vertici sono cinque: cinque possibilità. Per l'esagono l'elenco diventa lungo, e Taoni propone un ragionamento invece di un elenco.

Si fissa un lato come base. In ogni divisione in triangoli la base appartiene a un solo triangolo, e il terzo vertice di quel triangolo divide il resto della figura in due poligoni più piccoli, uno a sinistra e uno a destra, da dividere ciascuno per conto proprio. Nell'esagono, con la base fra i vertici 0 e 5, il terzo vertice può essere 1, 2, 3 o 4. Con il vertice 1 resta a destra un pentagono e a sinistra niente; con il vertice 2 restano un triangolo e un quadrilatero; con il vertice 3 un quadrilatero e un triangolo; con il vertice 4 niente e un pentagono. Le possibilità sono $5+1\cdot2+2\cdot1+5=14$.

Taoni nota che serve una convenzione: quando da una parte resta soltanto un lato, quella parte si divide «in un solo modo», senza aste. Contare 1 per la parte vuota permette di scrivere tutti i casi con la stessa formula. Ogni divisione dell'esagono usa tre aste, perché un poligono convesso con $n$ vertici si divide in $n-2$ triangoli con $n-3$ diagonali: i telai di ricambio richiedono sempre tre aste, e quattordici disposizioni diverse.

## Le parentesi di un prodotto {#parentesi}

Nazzareno racconta un problema che sembra lontano. Il programma che regola l'irrigazione calcola prodotti di quattro fattori, $a\cdot b\cdot c\cdot d$, eseguendo una moltiplicazione alla volta. L'ordine delle moltiplicazioni si indica con le parentesi, e le possibilità sono cinque:
$$((ab)c)d,\quad (a(bc))d,\quad (ab)(cd),\quad a((bc)d),\quad a(b(cd)).$$
Per i numeri il risultato è sempre lo stesso, grazie alla proprietà associativa, ma il numero di operazioni può cambiare quando i fattori sono tabelle di numeri, e il programma deve scegliere l'ordine più conveniente. Nazzareno dà un esempio con tre tabelle di misure, di dimensioni $10\times100$, $100\times5$ e $5\times50$. Moltiplicare prima le prime due e poi il risultato per la terza richiede $10\cdot100\cdot5+10\cdot5\cdot50=7500$ moltiplicazioni fra numeri; cominciare dalle ultime due ne richiede $100\cdot5\cdot50+10\cdot100\cdot50=75\,000$, dieci volte tante. Prima di scegliere l'ordine conviene sapere quanti ordini ci sono. Cinque, come le divisioni del pentagono.

Cesira propone una terza famiglia: le scritture di parentesi corrette, nelle quali ogni parentesi aperta viene chiusa e nessuna viene chiusa prima di essere aperta. Con tre coppie sono
$$((())),\quad (()()),\quad (())(),\quad ()(()),\quad ()()().$$
Ancora cinque. Taoni osserva che tre aperture e tre chiusure sono una condizione insufficiente. La scrittura $())(()$ ha gli stessi simboli e chiude una parentesi quando nessuna è aperta. Il vincolo riguarda ogni tratto iniziale della scrittura, nel quale le aperture devono essere almeno tante quante le chiusure.

## Cammini che non scendono sotto zero {#cammini}

Per vedere il vincolo, Cesira trasforma ogni scrittura in un cammino. Si parte dall'origine; una parentesi aperta è un passo in salita, una chiusa un passo in discesa. L'altezza raggiunta conta le parentesi ancora aperte. Una scrittura corretta di $n$ coppie diventa un cammino di $2n$ passi che finisce all'altezza zero e non scende mai sotto. Viceversa, ogni cammino di questo tipo si legge come una scrittura corretta. Questi cammini si chiamano cammini di Dyck.

La trasformazione è una corrispondenza biunivoca: a ogni scrittura un cammino, a ogni cammino una scrittura, e due oggetti diversi da una parte corrispondono a due oggetti diversi dall'altra. Contare le scritture o contare i cammini dà quindi lo stesso numero. È il primo strumento del capitolo: quando contare una famiglia è difficile, si cerca una corrispondenza biunivoca con una famiglia più facile da contare.

::: figura calcolo-math-p01
{"w":600,"h":250,"items":[{"t":"arrow","p":[42,192.0,588,192.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[46.0,196,46.0,20],"c":"ax","w":1.4,"head":9},{"t":"text","p":[588,226.0],"s":"passi","c":"ax","size":13,"a":"end"},{"t":"text","p":[55.0,28],"s":"altezza","c":"ax","size":13,"a":"start"},{"t":"line","p":[112.0,192.0,112.0,197.0],"c":"ax"},{"t":"text","p":[112.0,211.0],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[178.0,192.0,178.0,197.0],"c":"ax"},{"t":"text","p":[178.0,211.0],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[244.0,192.0,244.0,197.0],"c":"ax"},{"t":"text","p":[244.0,211.0],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[310.0,192.0,310.0,197.0],"c":"ax"},{"t":"text","p":[310.0,211.0],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[376.0,192.0,376.0,197.0],"c":"ax"},{"t":"text","p":[376.0,211.0],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[442.0,192.0,442.0,197.0],"c":"ax"},{"t":"text","p":[442.0,211.0],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[508.0,192.0,508.0,197.0],"c":"ax"},{"t":"text","p":[508.0,211.0],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[574.0,192.0,574.0,197.0],"c":"ax"},{"t":"text","p":[574.0,211.0],"s":"","c":"muted","size":12,"a":"middle"},{"t":"line","p":[41.0,128.8,46.0,128.8],"c":"ax"},{"t":"text","p":[37.0,132.8],"s":"1","c":"muted","size":12,"a":"end"},{"t":"line","p":[41.0,65.6,46.0,65.6],"c":"ax"},{"t":"text","p":[37.0,69.6],"s":"2","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[46.0,192.0],[112.0,128.8],[178.0,65.6],[244.0,128.8],[310.0,65.6],[376.0,128.8],[442.0,192.0],[508.0,128.8],[574.0,192.0]],"c":"force2","w":2.8},{"t":"text","p":[79.0,218.0],"s":"(","c":"force3","size":20,"a":"middle"},{"t":"text","p":[145.0,218.0],"s":"(","c":"force3","size":20,"a":"middle"},{"t":"text","p":[211.0,218.0],"s":")","c":"force","size":20,"a":"middle"},{"t":"text","p":[277.0,218.0],"s":"(","c":"force3","size":20,"a":"middle"},{"t":"text","p":[343.0,218.0],"s":")","c":"force","size":20,"a":"middle"},{"t":"text","p":[409.0,218.0],"s":")","c":"force","size":20,"a":"middle"},{"t":"text","p":[475.0,218.0],"s":"(","c":"force3","size":20,"a":"middle"},{"t":"text","p":[541.0,218.0],"s":")","c":"force","size":20,"a":"middle"},{"t":"circle","p":[46.0,192.0,4],"c":"force2"},{"t":"circle","p":[112.0,128.8,4],"c":"force2"},{"t":"circle","p":[178.0,65.6,4],"c":"force2"},{"t":"circle","p":[244.0,128.8,4],"c":"force2"},{"t":"circle","p":[310.0,65.6,4],"c":"force2"},{"t":"circle","p":[376.0,128.8,4],"c":"force2"},{"t":"circle","p":[442.0,192.0,4],"c":"force2"},{"t":"circle","p":[508.0,128.8,4],"c":"force2"},{"t":"circle","p":[574.0,192.0,4],"c":"force2"}]}
---
Il cammino della scrittura (()())(). Ogni parentesi aperta è un passo in salita, ogni chiusa un passo in discesa; l'altezza conta le parentesi ancora aperte e torna a zero alla fine.
:::

## Una ricorrenza per tutte le famiglie {#ricorrenza}

Si chiama $C_n$ il numero di scritture corrette con $n$ coppie, e si pone $C_0=1$: la scrittura vuota è una possibilità. In una scrittura non vuota la prima parentesi aperta si chiude in un punto preciso, quello in cui il cammino torna per la prima volta a zero. La scrittura si divide allora in modo unico nella forma $(A)\,B$, dove $A$ e $B$ sono scritture corrette. Se il totale è di $n+1$ coppie e $A$ ne ha $k$, $B$ ne ha $n-k$. Le scelte per $A$ e per $B$ si combinano liberamente, e valori diversi di $k$ danno scritture diverse. Si ottiene
$$C_0=1,\qquad C_{n+1}=\sum_{k=0}^{n}C_k\,C_{n-k}.$$
I primi valori sono $C_1=1$, $C_2=2$, $C_3=2+1+2=5$, $C_4=5+2+2+5=14$, $C_5=14+5+4+5+14=42$. La successione 1, 1, 2, 5, 14, 42, 132 è quella dei numeri di Catalan.

Taoni riconosce il conto dell'esagono: era la stessa ricorrenza, con il terzo vertice al posto della prima parentesi chiusa. Un esagono ha $6=4+2$ vertici e si divide in $C_4=14$ modi; un poligono con $n+2$ vertici si divide in $C_n$ modi. Anche le parentesi del prodotto seguono la stessa scomposizione, perché l'ultima moltiplicazione eseguita divide i fattori in un gruppo a sinistra e uno a destra. La coincidenza dei primi valori era il segno di una stessa costruzione ricorsiva, vista sotto tre forme.

## Gli alberi {#alberi}

La stessa scomposizione si disegna come un albero. Alla scrittura vuota corrisponde una foglia; alla scrittura $(A)\,B$ un nodo con un ramo a sinistra, l'albero di $A$, e uno a destra, l'albero di $B$. Si ottiene un albero binario completo e ordinato: ogni nodo interno ha esattamente due figli, e il figlio sinistro si distingue dal destro. Le scritture con $n$ coppie corrispondono agli alberi con $n$ nodi interni e $n+1$ foglie. Se alle foglie si danno i nomi dei fattori $a$, $b$, $c$, $d$ e ogni nodo interno è una moltiplicazione, l'albero descrive l'ordine del calcolo: è la forma che il programma dell'irrigazione usa internamente.

## La formula per riflessione {#riflessione}

La ricorrenza calcola ogni $C_n$, ma richiede tutti i precedenti. Per una formula diretta la classe conta prima una famiglia più grande: tutti i cammini di $n$ salite e $n$ discese, anche quelli che scendono sotto zero. Basta scegliere le posizioni delle salite fra $2n$ posti, quindi sono $\binom{2n}{n}$. Da questi vanno tolti i cammini esclusi, che scendono almeno una volta a quota $-1$.

Cesira mostra il trucco. In un cammino escluso ci si ferma al primo passo che porta a $-1$, e si scambiano salite e discese in tutto il tratto fino a quel passo, lasciando intatto il resto. Il tratto rovesciato finisce a quota $+1$, e il cammino intero ha ora $n+1$ salite e $n-1$ discese: finisce a quota 2. Viceversa, ogni cammino che finisce a quota 2 passa per quota 1, e rovesciando il tratto fino alla prima visita a 1 si ritrova un cammino escluso. Le due operazioni sono una l'inversa dell'altra: i cammini esclusi sono tanti quanti i cammini con $n-1$ discese, cioè $\binom{2n}{n-1}$. Quindi
$$C_n=\binom{2n}{n}-\binom{2n}{n-1}=\frac{1}{n+1}\binom{2n}{n}.$$
Per $n=3$: venti cammini in tutto, quindici esclusi, cinque ammessi. Per $n=4$: $70/5=14$, come la ricorrenza.

## Una serie che conserva i conteggi {#serie}

Cesira conclude con un modo per tenere insieme tutti i numeri di Catalan: la scrittura $C(z)=C_0+C_1z+C_2z^2+\dots$, in cui $z$ è un simbolo e il coefficiente di $z^n$ registra il numero di costruzioni di dimensione $n$. A $z$ nessuno assegna un valore numerico, e nessuna somma infinita viene calcolata. È una serie formale, un'etichetta ordinata per una successione di conteggi. Con la regola del prodotto fra serie, la ricorrenza diventa una sola equazione, $C(z)=1+z\,C(z)^2$, dove 1 rappresenta la scrittura vuota e $z\,C(z)^2$ una coppia di parentesi esterna con due scritture dentro e dopo. Il modulo ai limiti tornerà su che cosa queste serie dicono e che cosa tacciono.

## Quattordici telai, tre forme {#forme}

Nazzareno osserva che molte delle quattordici disposizioni si somigliano: ruotando o ribaltando il telaio, una diventa l'altra. Le disposizioni si raggruppano in tre forme. Nella prima le tre aste partono tutte dallo stesso vertice, a ventaglio, e i vertici possibili sono sei. Nella seconda le aste disegnano una zeta, e anche queste sono sei. Nella terza le aste formano un triangolo interno che unisce vertici alterni, e le possibilità sono due. In tutto $6+6+2=14$. I coltivatori scelgono la terza forma, l'unica che si presenta uguale da tre lati diversi, perché scarica il vento in modo simmetrico qualunque sia la direzione delle raffiche.

## Che cosa resta {#bilancio}

Divisioni di un poligono in triangoli, parentesi di un prodotto, scritture di parentesi corrette, cammini di Dyck e alberi binari si contano con gli stessi numeri, perché si scompongono allo stesso modo in due pezzi più piccoli. Una corrispondenza biunivoca trasferisce un conteggio da una famiglia all'altra. La ricorrenza dei numeri di Catalan viene da una scomposizione unica, e il principio di riflessione dà la formula diretta. I telai di ricambio delle serre hanno tre aste ciascuno, e quattordici disposizioni possibili.

## Domande di controllo {#controllo}

::: esercizio L'ettagono [medio]
In quanti modi si divide in triangoli un ettagono convesso con diagonali che non si incrociano? Quante diagonali servono?
>>> soluzione
Un poligono con $n+2$ vertici dà $C_n$: con 7 vertici, $C_5=42$ modi. Servono $7-3=4$ diagonali.
:::

::: esercizio La formula per cinque coppie [medio]
Verifica che la formula $\frac{1}{n+1}\binom{2n}{n}$ dà lo stesso valore della ricorrenza per $n=5$.
>>> soluzione
$\binom{10}{5}=252$ e $252/6=42$; la ricorrenza dà $14+5+4+5+14=42$.
:::

::: esercizio La prima coppia esterna [medio]
Fra le scritture corrette di cinque coppie, quante hanno la prima parentesi chiusa soltanto dall'ultimo simbolo?
>>> soluzione
Hanno la forma $(A)$ con $A$ scrittura corretta di quattro coppie: $C_4=14$.
:::
