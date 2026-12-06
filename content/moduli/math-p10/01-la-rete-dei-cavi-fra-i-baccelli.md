---
id: m01
titolo: La rete dei cavi fra i baccelli
sottotitolo: Capitolo introduttivo sulle reti elettriche lette come grafi pesati, a partire da una prova eseguita sui cavi che portano l'energia dei pannelli alla sala centrale; la matrice laplaciana e la sua scomposizione con la matrice di incidenza, le leggi di Ohm e di Kirchhoff, i potenziali fissati ai capi, la resistenza efficace, la media dei vicini e la potenza dissipata
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: grafo pesato e matrice laplaciana; matrice di incidenza e fattorizzazione del laplaciano; legge di Ohm e legge dei nodi di Kirchhoff; potenziali fissati al bordo e resistenza efficace; funzioni armoniche e principio del massimo; energia di Dirichlet e potenza dissipata
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Vertici, archi e bilanci locali», «Potenziali fissati al bordo» e «Il potenziale come minimo di una somma di quadrati»; i valori dei cavi della colonia sono di fantasia
---
## Una prova dopo la riparazione {#prova}

Nella colonia {{colonia}} l'energia dei pannelli solari arriva alla sala centrale attraverso una piccola rete di cavi interrati, che seguono le strade a raggiera e gli anelli fra i baccelli abitativi. Dopo una frana di terra lungo l'anello nord, Valdemaro Ugolini ha sostituito un tratto di cavo e vuole controllare che la rete si comporti come previsto. Stacca i carichi, collega un generatore di prova fra il quadro del campo dei pannelli e il quadro della sala centrale, mantiene fra i due una differenza di potenziale di un volt e misura la corrente che il generatore fornisce. Prima della misura, però, vuole sapere quale corrente aspettarsi. Rosalinda Sanfelice porta la classe al quadro dei pannelli: il calcolo che Valdemaro deve fare è il punto di partenza di tutto il percorso di questo pianeta.

La rete ha quattro punti di giunzione. Il quadro dei pannelli, che chiameremo $P$, e quello della sala centrale, $H$, sono i due capi a cui è collegato il generatore. In mezzo ci sono due cassette di derivazione, una sull'anello nord, $N$, e una sull'anello sud, $S$. I tratti di cavo sono cinque: da $P$ a $N$ con resistenza di un ohm, da $P$ a $S$ con resistenza di mezzo ohm, fra $N$ e $S$ con un ohm, da $N$ a $H$ con mezzo ohm e da $S$ a $H$ con un ohm. Sono resistenze piccole, come quelle di alcune centinaia di metri di cavo di rame di sezione media; per i calcoli conviene usare le conduttanze, che sono i loro reciproci e si misurano in siemens: 1 siemens per i tratti da un ohm e 2 siemens per quelli da mezzo ohm.

## Vertici, archi e pesi {#grafo}

Un modo efficace di descrivere la rete è dimenticare i cavi e tenere soltanto le informazioni che servono al calcolo. Si ottiene un grafo: un insieme di vertici, qui i quattro punti $P$, $N$, $S$, $H$, e di archi, le coppie di vertici collegate da un cavo. A ogni arco $\{i,j\}$ si associa un peso positivo $c_{ij}=c_{ji}$, la conduttanza, e si pone $c_{ij}=0$ quando il collegamento manca. Il grafo è non orientato, perché un cavo conduce nei due versi, e privo di archi che partano e tornino nello stesso vertice.

Corradino Scarpellini, che sta disegnando la rete sul quaderno, chiede se debba rispettare le distanze reali fra i quadri. Rosalinda risponde che il disegno serve soltanto a vedere chi è collegato a chi. Le posizioni dei vertici sulla pagina sono libere: due disegni diversi descrivono la stessa rete se hanno gli stessi archi con gli stessi pesi. La lunghezza fisica di un cavo entra nel modello in un solo modo, attraverso la sua resistenza; una volta calcolata la conduttanza, la geometria del terreno non compare più.

Per ogni vertice si somma il peso degli archi che lo toccano: $d_i=\sum_jc_{ij}$. Nell'ordine $P$, $N$, $S$, $H$ si ottiene $d=(3,4,4,3)$, in siemens. Il numero $d_i$ misura quanto il vertice è collegato al resto della rete, tenendo conto della qualità dei collegamenti oltre che del loro numero: $N$ e $S$ hanno tre cavi ciascuno, ma il totale è 4 perché uno dei loro cavi vale doppio.

## La matrice laplaciana {#laplaciana}

Le informazioni del grafo si raccolgono in una matrice quadrata con una riga e una colonna per ogni vertice. Sulla diagonale si mette il peso totale $d_i$, fuori dalla diagonale il peso dell'arco cambiato di segno:
$$L_{ii}=d_i,\qquad L_{ij}=-c_{ij}\ (i\ne j),\qquad L=\begin{pmatrix}3&-1&-2&0\\-1&4&-1&-2\\-2&-1&4&-1\\0&-2&-1&3\end{pmatrix}.$$
È la matrice laplaciana del grafo. È simmetrica, perché $c_{ij}=c_{ji}$, e ogni sua riga ha somma zero, perché il termine diagonale è proprio la somma dei pesi che compaiono, con il segno opposto, nella stessa riga. Se $u$ è un vettore che assegna un numero a ogni vertice, la componente $i$ del prodotto $Lu$ vale
$$(Lu)_i=\sum_jc_{ij}(u_i-u_j).$$
Misura di quanto il valore del vertice $i$ si stacca da quelli dei vicini, con un peso maggiore per i vicini collegati meglio. Un vettore costante dà $Lu=0$, perché tutte le differenze sono nulle; per questo la matrice non è invertibile, e un sistema scritto soltanto con $L$ lascerebbe libera una costante da aggiungere a tutti i valori.

La stessa matrice si ottiene in un altro modo, che spiega da dove viene la sua struttura. Si sceglie un verso provvisorio per ogni arco, soltanto per decidere quale corrente chiamare positiva, e si costruisce la matrice di incidenza $D$: ha una colonna per arco, con $+1$ nel vertice di partenza, $-1$ in quello di arrivo e zero altrove. Con gli archi orientati da $P$ a $N$, da $P$ a $S$, da $N$ a $S$, da $N$ a $H$ e da $S$ a $H$, e con la matrice diagonale delle conduttanze $C$, si ha
$$D=\begin{pmatrix}1&1&0&0&0\\-1&0&1&1&0\\0&-1&-1&0&1\\0&0&0&-1&-1\end{pmatrix},\qquad C=\mathrm{diag}(1,2,1,2,1),\qquad L=DCD^{T}.$$
La lettura del prodotto è la parte istruttiva. Il vettore $D^Tu$ raccoglie, arco per arco, la differenza fra il valore alla partenza e quello all'arrivo; moltiplicando per $C$ si pesano queste differenze; moltiplicando per $D$ si sommano, vertice per vertice, i contributi degli archi che ne escono, con il segno meno per quelli che vi entrano. Il risultato è proprio lo sbilanciamento locale. Se si inverte il verso di un arco, nella colonna corrispondente cambiano due segni e il prodotto resta lo stesso. Il verso scelto è una convenzione di calcolo, e la matrice laplaciana ne è indipendente.

## Le leggi di Ohm e di Kirchhoff {#kirchhoff}

Fin qui abbiamo parlato di numeri associati ai vertici senza dire che cosa rappresentino. Ora interpretiamo gli archi come resistori in regime stazionario, con potenziali $V_i$ in volt ai vertici. La legge di Ohm dice che la corrente nel cavo orientato da $i$ a $j$ è proporzionale alla differenza di potenziale fra i due estremi:
$$I_{ij}=c_{ij}(V_i-V_j),$$
in ampere quando la conduttanza è in siemens. La legge dei nodi di Kirchhoff dice che, in un punto della rete dove la carica non si accumula e dove nessuna corrente entra dall'esterno, la somma delle correnti uscenti è zero. Valdemaro sottolinea che sono due ipotesi fisiche distinte: la prima riguarda il comportamento dei cavi, che deve restare ohmico, con conduttanza costante nelle condizioni della prova; la seconda riguarda la conservazione della carica nei punti di giunzione. Il modello trascura inoltre tutto ciò che dipende dalla variazione nel tempo, come gli effetti capacitivi e induttivi, che nella prova con un generatore costante non hanno peso.

Combinando le due leggi, la condizione nel vertice $i$ si scrive $\sum_jc_{ij}(V_i-V_j)=0$, cioè $(LV)_i=0$. La matrice laplaciana raccoglie dunque le conseguenze algebriche delle due leggi, e il suo prodotto con il vettore dei potenziali dà, vertice per vertice, la corrente netta che esce verso il resto della rete.

## Potenziali fissati ai due capi {#potenziali}

Il generatore mantiene $V_P=1$ V e $V_H=0$ V. In $P$ e in $H$ la legge dei nodi cambia forma, perché in quei punti la corrente entra ed esce attraverso il generatore; diremo che $P$ e $H$ formano il bordo della rete, e che $N$ e $S$ sono vertici interni. Le incognite sono i due potenziali interni, e per ciascuno vale la legge dei nodi. Nel vertice $N$ si ha $1\cdot(V_N-1)+1\cdot(V_N-V_S)+2\cdot(V_N-0)=0$; nel vertice $S$, analogamente, $2(V_S-1)+(V_S-V_N)+V_S=0$. Dividendo per la conduttanza di riferimento di un siemens e portando i termini noti a destra:
$$\begin{cases}4V_N-V_S=1\ \mathrm V,\\-V_N+4V_S=2\ \mathrm V,\end{cases}\qquad V_N=\frac25\ \mathrm V,\quad V_S=\frac35\ \mathrm V.$$
Le correnti seguono dalla legge di Ohm. Orientate secondo il potenziale decrescente, valgono $I_{PN}=3/5$ A, $I_{PS}=4/5$ A, $I_{SN}=1/5$ A, $I_{NH}=4/5$ A e $I_{SH}=3/5$ A. Il controllo nei vertici interni è immediato: in $N$ entrano $3/5+1/5=4/5$ ampere e ne esce la stessa quantità verso $H$; in $S$ entrano $4/5$ ampere e ne escono $1/5+3/5$. Nel tratto trasversale fra i due anelli la corrente va da $S$ a $N$, perché il potenziale di $S$ è più alto. Corradino osserva che quel cavo, nel disegno, sembrava messo lì per caso; il calcolo mostra che trasporta corrente, poca ma diversa da zero, e che il suo verso dipende dai pesi degli altri cavi.

## La resistenza efficace {#resistenza}

Il generatore fornisce la corrente che esce da $P$: $3/5+4/5=7/5$ ampere, la stessa che arriva in $H$. Il rapporto fra la differenza di potenziale applicata e questa corrente è la resistenza efficace fra i due capi:
$$R^{\mathrm{eff}}_{PH}=\frac{V_P-V_H}{I}=\frac{1\ \mathrm V}{7/5\ \mathrm A}=\frac57\ \Omega.$$
È il valore che Valdemaro si aspetta di leggere sul suo strumento, circa 0,71 ohm. Rosalinda chiede alla classe di confrontarlo con le resistenze dei singoli percorsi. Il percorso da $P$ a $N$ a $H$ ha resistenza $1+0{,}5=1{,}5$ ohm, quello da $P$ a $S$ a $H$ ancora $1{,}5$ ohm; la resistenza della rete è molto più piccola di entrambe, perché la corrente non sceglie un percorso. Si divide fra tutti, simultaneamente, e il collegamento trasversale fra $N$ e $S$ impedisce di ridurre la rete con le sole regole dei resistori in serie e in parallelo. Il metodo dei potenziali funziona invece per qualunque rete, con un sistema lineare che ha tante incognite quanti sono i vertici interni.

Senza il collegamento trasversale, i due percorsi sarebbero due rami in parallelo da 1,5 ohm ciascuno, con resistenza complessiva di 0,75 ohm. Il cavo fra gli anelli abbassa dunque la resistenza da 0,75 a circa 0,71 ohm. Uno degli esercizi chiede di verificarlo con il metodo dei potenziali; un modulo successivo mostra che aggiungere un collegamento non può mai aumentare la resistenza efficace di una rete di resistori.

## La media dei vicini {#media}

C'è un modo diverso di leggere la legge dei nodi. Nel vertice interno $i$ l'equazione $\sum_jc_{ij}(V_i-V_j)=0$ equivale a
$$V_i=\sum_j\frac{c_{ij}}{d_i}V_j.$$
Il potenziale di ogni vertice interno è una media pesata dei potenziali dei vicini, con pesi positivi che sommano a uno. Nel nostro esempio $V_N=\frac14\cdot1+\frac14V_S+\frac24\cdot0=\frac14+\frac14\cdot\frac35=\frac25$, come doveva essere. Una funzione sui vertici con questa proprietà in tutti i vertici interni si chiama armonica.

Dalla media discende una conseguenza importante, il principio del massimo. Una media pesata con pesi positivi non può superare il più grande dei valori mediati, e lo eguaglia soltanto se tutti i valori sono uguali. Se una funzione armonica raggiungesse il suo massimo in un vertice interno, quindi, tutti i vicini di quel vertice dovrebbero avere lo stesso valore massimo; ripetendo il ragionamento sui vicini, il massimo si propagherebbe lungo la rete fino al bordo. In una rete connessa il massimo e il minimo si trovano dunque sul bordo. Per questo i potenziali interni della prova sono compresi fra 0 e 1 volt, e nessun punto della rete può trovarsi a un potenziale più alto di quello imposto dal generatore.

Il principio del massimo garantisce anche che la soluzione sia unica. Se due vettori di potenziali soddisfacessero la legge dei nodi con gli stessi valori al bordo, la loro differenza sarebbe armonica e nulla sul bordo; il suo massimo e il suo minimo, che stanno sul bordo, sarebbero zero, e la differenza sarebbe zero ovunque. La dimostrazione completa, con la condizione che ogni parte della rete sia collegata al bordo, è svolta in un modulo successivo.

## La potenza dissipata {#potenza}

Ogni cavo trasforma in calore una potenza pari al prodotto della corrente per la differenza di potenziale, cioè $c_{ij}(V_i-V_j)^2$. Sommando su tutti gli archi:
$$\sum_{\{i,j\}}c_{ij}(V_i-V_j)^2=\frac{9}{25}+2\cdot\frac{4}{25}+\frac{1}{25}+2\cdot\frac{4}{25}+\frac{9}{25}=\frac{35}{25}=\frac75\ \mathrm W.$$
Il risultato coincide con la potenza fornita dal generatore, un volt per 7/5 di ampere. La somma degli archi controlla insieme correnti, unità di misura e bilancio dell'energia. La stessa espressione si scrive in forma matriciale come $V^TLV$, e da questa scrittura si vede che è sempre maggiore o uguale a zero; si annulla soltanto per vettori costanti su ogni parte connessa della rete.

La metà di questa somma, $E(V)=\frac12V^TLV$, si chiama tradizionalmente energia di Dirichlet, anche se fisicamente rappresenta la metà di una potenza dissipata. Ha una proprietà notevole: fra tutte le assegnazioni di potenziali interni con gli stessi valori al bordo, quella che soddisfa la legge dei nodi è l'unica che rende $E$ minima. La rete, in regime stazionario, distribuisce le correnti in modo da dissipare la minima potenza compatibile con i potenziali imposti ai capi. Il collegamento con i minimi quadrati è diretto, e la dimostrazione si trova nel modulo dedicato alle prove.

Quando Valdemaro accende il generatore, lo strumento segna 1,39 ampere, contro 1,40 previsti. La differenza dell'uno per cento è compatibile con la tolleranza dei cavi e con le resistenze dei contatti nei quadri; il tratto riparato funziona.

## Domande di controllo {#controllo}

::: esercizio La laplaciana di un triangolo [base]
Tre vertici $A$, $B$, $C$ sono collegati da archi con conduttanze $c_{AB}=2$, $c_{BC}=1$, $c_{AC}=3$ siemens. Scrivi la matrice laplaciana e verifica che ogni riga abbia somma zero.
>>> soluzione
I pesi totali sono $d_A=5$, $d_B=3$, $d_C=4$. La matrice, nell'ordine $A$, $B$, $C$, ha righe $(5,-2,-3)$, $(-2,3,-1)$, $(-3,-1,4)$. Le somme delle righe sono $5-2-3=0$, $-2+3-1=0$, $-3-1+4=0$.
:::

::: esercizio Due cavi in serie [base]
Tre punti $P$, $X$, $H$ formano una catena: il cavo da $P$ a $X$ ha conduttanza 1 siemens, quello da $X$ a $H$ ha conduttanza 4 siemens. Con $V_P=1$ V e $V_H=0$ V, calcola $V_X$, la corrente e la resistenza efficace.
>>> soluzione
La legge del nodo in $X$ dà $1\cdot(V_X-1)+4V_X=0$, quindi $V_X=1/5$ V. La corrente è $1\cdot(1-1/5)=4/5$ A, e la resistenza efficace vale $1/(4/5)=5/4$ ohm. È la somma delle due resistenze in serie, $1+1/4$ ohm, come previsto per una catena.
:::

::: esercizio Senza il cavo fra gli anelli [medio]
Nella rete della prova togli il cavo fra $N$ e $S$, lasciando invariati gli altri. Calcola i nuovi potenziali interni, la corrente fornita dal generatore e la resistenza efficace, e confrontala con 5/7 di ohm.
>>> soluzione
Ora $d_N=3$ e $d_S=3$. Le equazioni diventano $3V_N=1$ V e $3V_S=2$ V, da cui $V_N=1/3$ V e $V_S=2/3$ V. La corrente uscente da $P$ è $1\cdot(1-1/3)+2\cdot(1-2/3)=4/3$ A, e la resistenza efficace è $3/4$ di ohm. Poiché $3/4-5/7=1/28>0$, togliere il cavo trasversale aumenta la resistenza della rete, come anticipato.
:::

::: esercizio Una colonna della matrice di incidenza [medio]
Nella rete della prova inverti il verso dell'arco fra $N$ e $S$, orientandolo da $S$ a $N$. Scrivi la nuova colonna della matrice di incidenza e spiega perché il prodotto $DCD^T$ resta uguale.
>>> soluzione
La colonna diventa $(0,-1,1,0)^T$, cioè l'opposta della precedente. Nel prodotto $DCD^T$ quella colonna compare due volte, una in $D$ e una in $D^T$, moltiplicata per la stessa conduttanza; il prodotto di due segni cambiati restituisce il segno originale. Ogni contributo dell'arco alla matrice, della forma $c\,v\,v^T$ con $v$ la colonna, resta identico.
:::
