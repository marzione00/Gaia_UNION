---
id: m03
titolo: I rigori ai piedi del monolite Algi
sottotitolo: Capitolo di approfondimento sui giochi a somma zero, a partire dai calci di rigore di una partita giocata nello spiazzo accanto al monolite; le garanzie delle scelte fisse, le strategie miste e le loro garanzie, il simplesso delle probabilità, i due problemi lineari duali, il teorema minimax, l'indifferenza sul supporto, la dominanza e una variante di sasso, carta e forbici
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: raro:inselberg
concetti: strategia mista e garanzia; teorema minimax e valore del gioco; dualità della programmazione lineare; indifferenza sul supporto e dominanza
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Dalla scelta fissa alla strategia mista», «Il simplesso e i due problemi lineari» e «Simmetria e limiti dell'interpretazione»; I. Palacios-Huerta, Professionals Play Minimax, Review of Economic Studies 70 (2003) 395-415; le percentuali dei rigori nella colonia sono di fantasia
---
## Una partita ai piedi del monolite {#partita}

Il monolite Algi è un blocco di granito alto 57 metri e lungo 175, rimasto in piedi mentre l'erosione portava via le rocce intorno, più fratturate. Alla sua base la brughiera lascia uno spiazzo quasi piano, e gli abitanti della colonia {{colonia}} ne hanno fatto un campo di gioco. Con una gravità di {{gRel|2}} volte quella terrestre il pallone vola più lontano, e le porte sono state allargate di poco; per il resto le regole sono quelle di una partita qualunque. Alla fine della stagione i due migliori giocatori della colonia si sfidano ai rigori, e Corradino Scarpellini, che tiene le statistiche, ha raccolto le percentuali di gol di ciascuna combinazione di scelte.

Il tiratore decide se calciare a sinistra o a destra, il portiere se tuffarsi a sinistra o a destra, e le due decisioni sono di fatto simultanee: il pallone arriva in porta in un tempo troppo breve perché il portiere possa aspettare di vederlo partire. Le percentuali di Corradino, con il tiratore sulle righe e il portiere sulle colonne, sono
$$G=\begin{array}{c|cc}&\text{tuffo a sinistra}&\text{tuffo a destra}\\\hline\text{tiro a sinistra}&50&90\\\text{tiro a destra}&80&60\end{array}$$
Quando il portiere indovina il lato, il tiro a sinistra va in rete una volta su due e quello a destra sei volte su dieci; quando sbaglia, i tiri vanno in rete quasi sempre, con qualche errore di mira. Rosalinda Sanfelice ne fa un esempio di gioco a somma zero: la probabilità di gol è ciò che il tiratore vuole rendere grande e il portiere piccola, e ciò che uno guadagna l'altro lo perde. Le ipotesi vanno dichiarate: la matrice è nota a entrambi, nessuno osserva la scelta dell'altro prima di decidere, e il criterio è la probabilità di gol, che è il valore atteso di un esito che vale 1 se il pallone entra e 0 altrimenti.

## Le garanzie delle scelte fisse {#pure}

Supponiamo che il tiratore annunci, o renda prevedibile, una scelta fissa. Se calcia sempre a sinistra, il portiere si tuffa a sinistra e lascia il 50 per cento; se calcia sempre a destra, il portiere si tuffa a destra e lascia il 60. Con una scelta fissa il tiratore può dunque garantirsi al massimo il 60 per cento, il più grande dei minimi delle righe. Allo stesso modo il portiere, con una scelta fissa, può limitare la probabilità di gol al più piccolo dei massimi delle colonne: tuffandosi sempre a sinistra concede al massimo l'80 per cento, tuffandosi sempre a destra il 90. La sua garanzia è dunque l'80.

Le due garanzie non coincidono. Fra il 60 per cento che il tiratore sa ottenere e l'80 per cento che il portiere sa concedere resta un intervallo che le scelte fisse lasciano scoperto. Chi rende prevedibile la propria scelta regala all'avversario la possibilità di rispondere nel modo migliore; il gioco premia invece chi riesce a restare imprevedibile.

## Estrarre la propria mossa {#miste}

Il tiratore può fare di meglio estraendo a sorte il lato, con una probabilità $p$ per la sinistra e $1-p$ per la destra, e tenendo per sé l'esito dell'estrazione. Una distribuzione di probabilità sulle mosse si chiama strategia mista. Contro il tuffo a sinistra la probabilità media di gol è $50p+80(1-p)=80-30p$; contro il tuffo a destra è $90p+60(1-p)=60+30p$. Qualunque cosa faccia il portiere, anche estraendo a sua volta, ottiene una media di questi due numeri, quindi il tiratore si garantisce almeno
$$g(p)=\min\{80-30p,\ 60+30p\},\qquad0\le p\le1.$$
La prima retta scende, la seconda sale, e il minimo delle due è massimo dove si incontrano: $80-30p=60+30p$ dà $p=1/3$, con valore comune 70. Calciando a sinistra una volta su tre, il tiratore si garantisce il 70 per cento di gol contro qualunque comportamento del portiere. Corradino nota che la percentuale di tiri a sinistra è bassa proprio perché a sinistra il tiro riesce meno quando il portiere indovina; sembrerebbe ragionevole, ma il calcolo mostra che la ragione vera è un'altra, come vedremo fra poco.

::: figura calcolo-math-p10
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280.0,552,280.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52.0,284,52.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314.0],"s":"p","c":"ax","size":13,"a":"end"},{"t":"text","p":[61.0,22],"s":"gol per cento","c":"ax","size":13,"a":"start"},{"t":"line","p":[52.0,280.0,52.0,285.0],"c":"ax"},{"t":"text","p":[52.0,299.0],"s":"0","c":"muted","size":12,"a":"middle"},{"t":"line","p":[204.83,280.0,204.83,285.0],"c":"ax"},{"t":"text","p":[204.83,299.0],"s":"1/3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[510.49,280.0,510.49,285.0],"c":"ax"},{"t":"text","p":[510.49,299.0],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47.0,250.92,52.0,250.92],"c":"ax"},{"t":"text","p":[43.0,254.92],"s":"50","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,202.46,52.0,202.46],"c":"ax"},{"t":"text","p":[43.0,206.46],"s":"60","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,154.0,52.0,154.0],"c":"ax"},{"t":"text","p":[43.0,158.0],"s":"70","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,105.54,52.0,105.54],"c":"ax"},{"t":"text","p":[43.0,109.54],"s":"80","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,57.08,52.0,57.08],"c":"ax"},{"t":"text","p":[43.0,61.08],"s":"90","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52.0,105.54],[510.49,250.92]],"c":"force","w":1.8},{"t":"poly","pts":[[52.0,202.46],[510.49,57.08]],"c":"force2","w":1.8},{"t":"poly","pts":[[52.0,202.46],[204.83,154.0],[510.49,250.92]],"c":"force3","w":5},{"t":"poly","pts":[[204.83,280.0],[204.83,154.0]],"c":"ax","w":1.6,"dash":1},{"t":"circle","p":[204.83,154.0,5],"c":"ax"},{"t":"text","p":[65.75,98.9],"s":"tuffo a sinistra","c":"force","size":13,"a":"start"},{"t":"text","p":[408.79,76.15],"s":"tuffo a destra","c":"force2","size":13,"a":"end"},{"t":"text","p":[107.85,208.41],"s":"garanzia","c":"force3","size":13,"a":"start"}]}
---
La percentuale media di gol in funzione della probabilità $p$ di tirare a sinistra, contro i due tuffi del portiere. La garanzia del tiratore è la linea più bassa, in evidenza, e ha il massimo dove le due rette si incontrano: $p=\tfrac13$, con il 70 per cento.
:::

## La garanzia del portiere {#portiere}

Il portiere ragiona allo stesso modo. Se si tuffa a sinistra con probabilità $q$, il tiro a sinistra va in rete in media nel $50q+90(1-q)=90-40q$ per cento dei casi, il tiro a destra nel $80q+60(1-q)=60+20q$. Il portiere vuole rendere minimo il più grande dei due:
$$f(q)=\max\{90-40q,\ 60+20q\}.$$
Le due rette si incontrano per $q=1/2$, con valore 70. Tuffandosi a caso con probabilità uguali, il portiere concede al massimo il 70 per cento.

Abbiamo ora due certificati che si incastrano. Con $p=1/3$ il tiratore ottiene almeno 70 contro ogni scelta del portiere; con $q=1/2$ il portiere concede al massimo 70 contro ogni scelta del tiratore. Nessuno dei due può migliorare il proprio risultato atteso cambiando da solo strategia. Il numero 70 si chiama valore del gioco, e la coppia di strategie è un equilibrio. Rosalinda fa notare un dettaglio: la miscela del tiratore si calcola con le righe che descrivono le risposte del portiere, e quella del portiere con le righe del tiratore. Ciascuno sceglie le proprie probabilità per rendere indifferente l'avversario, e la percentuale di un tiratore dipende dunque dalle capacità del portiere. Ecco la ragione vera della scelta di $p=1/3$: è il valore che lascia il portiere senza un lato preferito.

## Che cosa garantisce una media {#media}

La garanzia riguarda la probabilità di gol, cioè una media su molti rigori, e lascia incerto ogni singolo tiro. Se entrambi usano le miscele ottime ed estraggono in modo indipendente, le quattro combinazioni hanno probabilità $1/6$, $1/6$, $1/3$, $1/3$, nell'ordine sinistra-sinistra, sinistra-destra, destra-sinistra, destra-destra, e la media è
$$50\cdot\frac16+90\cdot\frac16+80\cdot\frac13+60\cdot\frac13=\frac{140}{6}+\frac{140}{3}=70.$$
Il tiratore può sbagliare un rigore anche giocando in modo ottimo, e il portiere può subirne tre di fila. Inoltre l'estrazione deve restare segreta. Se il portiere riconoscesse dalla rincorsa il lato scelto, potrebbe rispondere al tiro effettivo, e la garanzia del tiratore scenderebbe al 60 per cento delle scelte fisse. L'imprevedibilità fa parte del modello tanto quanto la matrice dei numeri.

## Il simplesso delle probabilità {#simplesso}

Con $m$ mosse per il primo giocatore e $n$ per il secondo, una strategia mista del primo è un vettore $p$ con componenti $p_i\ge0$ e somma 1. Questi vettori formano il simplesso delle probabilità: per $m=2$ è un segmento, per $m=3$ un triangolo pieno, in generale un insieme convesso, perché una miscela di due distribuzioni è ancora una distribuzione. Lo stesso vale per le strategie $q$ del secondo giocatore. Se le estrazioni sono indipendenti, il guadagno atteso del primo è
$$p^TGq=\sum_{i=1}^m\sum_{j=1}^np_iG_{ij}q_j.$$
Fissata $p$, il secondo giocatore trova la sua risposta migliore fra le colonne pure: una media dei numeri $(G^Tp)_j$ non può essere minore del più piccolo di essi. Fissata $q$, il primo trova la sua risposta migliore fra le righe pure. La casualità serve a ciascuno per proteggersi dall'avversario; contro una distribuzione già nota, invece, basta una mossa fissa.

## Due problemi lineari duali {#dualita}

La migliore garanzia del primo giocatore si trova risolvendo un problema di programmazione lineare:
$$\text{massimizzare }v\quad\text{con}\quad G^Tp\ge v\mathbf 1,\quad\mathbf 1^Tp=1,\quad p\ge0.$$
La variabile $v$ è reale e può essere negativa. Ogni disequazione chiede che una risposta pura dell'avversario lasci almeno $v$. Il secondo giocatore risolve il problema
$$\text{minimizzare }w\quad\text{con}\quad Gq\le w\mathbf 1,\quad\mathbf 1^Tq=1,\quad q\ge0.$$
I due problemi sono duali, e una parte della dualità si vede direttamente. Per una qualunque coppia di soluzioni ammissibili,
$$v=v\,\mathbf 1^Tq\le p^TGq\le w\,\mathbf 1^Tp=w.$$
La prima disuguaglianza usa i vincoli del primo problema, moltiplicati per i pesi non negativi $q_j$; la seconda usa quelli del secondo, moltiplicati per $p_i$. Ogni garanzia inferiore del primo giocatore è minore o uguale a ogni garanzia superiore del secondo. È la dualità debole: un certificato di uno dei due fornisce un limite valido per tutte le scelte dell'altro.

## Il teorema minimax {#minimax}

Per i programmi lineari con soluzioni ammissibili e valore ottimo finito vale la dualità forte: i valori ottimi dei due problemi coincidono. Qui la assumiamo, mentre per i rigori i certificati sono stati costruiti e verificati a mano. Le ipotesi sono soddisfatte da ogni matrice di gioco finita, perché le distribuzioni esistono e ogni guadagno atteso è compreso fra la più piccola e la più grande entrata di $G$. Ne segue il teorema minimax di von Neumann:
$$\max_p\min_qp^TGq=\min_q\max_pp^TGq,$$
con i massimi e i minimi raggiunti sui rispettivi simplessi. Due ipotesi sono essenziali: il numero finito di mosse e l'uso delle strategie miste. Con le sole scelte fisse, come si è visto, i due lati restano diversi, 60 e 80. Il teorema dice che la randomizzazione chiude sempre l'intervallo, in ogni gioco finito a somma zero.

## Indifferenza e dominanza {#indifferenza}

Le strategie ottime hanno una proprietà che semplifica i calcoli. Se una mossa riceve probabilità positiva in una strategia ottima, contro la strategia ottima dell'avversario deve rendere esattamente il valore del gioco. Infatti ogni riga del primo giocatore, contro la $q^*$ ottima, rende al massimo il valore $v^*$; se una riga usata con peso positivo rendesse strettamente meno, la media sarebbe inferiore a $v^*$. Le righe non usate, invece, possono rendere meno. L'insieme delle mosse usate con probabilità positiva si chiama supporto, e la condizione di indifferenza vale sul supporto.

Supponiamo che il tiratore abbia una terza possibilità, un tiro centrale alto, che va in rete nel 40 per cento dei casi se il portiere si tuffa a sinistra e nel 55 per cento se si tuffa a destra. La riga $(40,55)$ è strettamente peggiore della riga $(50,90)$ in entrambe le colonne: si dice che è dominata. Spostare probabilità dal tiro centrale al tiro a sinistra migliora il risultato contro qualunque comportamento del portiere, quindi una strategia ottima non usa mai il tiro centrale. Contro $q=1/2$ quella riga rende 47,5, meno del valore 70, come la proprietà del supporto consente. Chi imponesse invece che tutte e tre le righe rendano lo stesso valore cercherebbe una soluzione inesistente. Le prime due righe si eguagliano soltanto per $q=1/2$, e lì la terza rende 47,5. La condizione di indifferenza va applicata soltanto alle mosse che si usano, e decidere quali siano fa parte del problema.

## Sasso, carta e forbici {#simmetria}

Nel gioco di sasso, carta e forbici con vincita 1, pareggio 0 e sconfitta $-1$, la distribuzione uniforme rende zero contro ogni mossa dell'avversario, perché ogni colonna della matrice ha somma zero; la coppia uniforme certifica il valore zero. Rosalinda propone una variante: chi vince con il sasso guadagna 2, mentre le altre vittorie valgono 1. Nell'ordine sasso, carta, forbici la matrice è
$$G=\begin{pmatrix}0&-1&2\\1&0&-1\\-2&1&0\end{pmatrix}.$$
È antisimmetrica, $G^T=-G$, e un gioco antisimmetrico ha valore zero, perché i due giocatori si trovano nella stessa posizione. La miscela ottima $x=(x_S,x_C,x_F)$ deve rendere almeno zero contro ogni colonna: $x_C-2x_F\ge0$ contro il sasso, $x_F-x_S\ge0$ contro la carta, $2x_S-x_C\ge0$ contro le forbici. Con le uguaglianze si ottiene $x_C=2x_F$, $x_F=x_S$, quindi $x=(1/4,1/2,1/4)$.

La classe si aspettava più sasso, visto che vale di più. La miscela ottima, invece, gioca il sasso una volta su quattro e raddoppia la carta, che batte il sasso. Il premio maggiore rende il sasso più attraente anche per l'avversario, e la risposta ottima si sposta sulla mossa che lo sconfigge. La simmetria del gioco originale suggeriva la miscela uniforme; i calcoli con i nuovi premi mostrano che la miscela dipende dai numeri della matrice, anche quando i nomi delle mosse restano gli stessi.

## Quando il modello smette di valere {#limiti}

I giochi a somma zero descrivono interessi esattamente opposti. Molte situazioni reali hanno una struttura diversa. Due imprese, due paesi o due animali possono avere esiti che migliorano o peggiorano insieme, e il teorema minimax non sostituisce la teoria degli equilibri di quei giochi. Anche il criterio del valore atteso può essere inadeguato, per esempio quando una perdita rara ha conseguenze gravi. Cambiare l'informazione disponibile, l'obiettivo o la relazione fra i guadagni significa cambiare problema.

I rigori, però, sono uno dei casi in cui il modello è stato messo alla prova con dati reali. Ignacio Palacios-Huerta ha analizzato oltre mille rigori calciati nei campionati professionistici e ha trovato che tiratori e portieri, nel complesso, si comportano come prevede la teoria: le percentuali di gol dei due lati risultano simili, come richiede l'indifferenza, e le scelte successive dello stesso giocatore appaiono indipendenti. Corradino ha confrontato le proprie statistiche con quella previsione: il miglior tiratore della colonia calcia a sinistra nel 38 per cento dei casi, vicino a un terzo.

## Domande di controllo {#controllo}

::: esercizio Le garanzie pure [base]
Per la matrice $G$ con righe $(2,-1)$ e $(0,3)$, trova la migliore garanzia del primo giocatore con una scelta fissa e il miglior limite del secondo con una scelta fissa.
>>> soluzione
I minimi delle righe sono $-1$ e 0, quindi il primo giocatore si garantisce 0 scegliendo la seconda riga. I massimi delle colonne sono 2 e 3, quindi il secondo limita il guadagno a 2 scegliendo la prima colonna. Fra 0 e 2 resta un intervallo.
:::

::: esercizio Le miscele ottime [medio]
Per la stessa matrice trova le strategie miste ottime e il valore del gioco, e verifica i due certificati.
>>> soluzione
Con $p$ sulla prima riga: contro la prima colonna $2p$, contro la seconda $-p+3(1-p)=3-4p$. Le rette si incontrano per $p=1/2$, valore 1. Con $q$ sulla prima colonna: la prima riga rende $2q-(1-q)=3q-1$, la seconda $3(1-q)=3-3q$; si eguagliano per $q=2/3$, valore 1. Con $p=1/2$ il primo ottiene 1 contro entrambe le colonne, con $q=2/3$ il secondo concede 1 a entrambe le righe.
:::

::: esercizio Una riga dominata [medio]
Alla matrice dei rigori aggiungi la riga $(45,58)$. Mostra che è dominata e che il valore del gioco resta 70.
>>> soluzione
Si ha $45<50$ e $58<90$, quindi la nuova riga è strettamente peggiore della prima in ogni colonna. Una strategia ottima le assegna peso zero, e il problema si riduce a quello originale, con valore 70 e miscele $p=(1/3,2/3,0)$, $q=(1/2,1/2)$. Contro $q$ la nuova riga rende $51{,}5<70$.
:::

::: esercizio Un premio diverso per le forbici [avanzato]
Nel gioco di sasso, carta e forbici, chi vince con le forbici guadagna 3, mentre le altre vittorie valgono 1. Trova la miscela ottima e commenta il risultato.
>>> soluzione
Le righe sono $(0,-1,1)$, $(1,0,-3)$, $(-1,3,0)$; la matrice è antisimmetrica e il valore è zero. Da $x_C=x_F$, $x_S=3x_F$ e $x_S=3x_C$ segue $x=(3/5,1/5,1/5)$: il premio per le forbici fa crescere il sasso, che le batte.
:::
