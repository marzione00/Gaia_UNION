---
id: m17
titolo: Le parole delle funzioni
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dal dominio all'estrapolazione, con la definizione di ciascun termine, un esempio breve e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: funzione, dominio e codominio; immagine; dominio naturale; grafico di una funzione; zeri e segno; intersezioni fra grafici; funzioni elementari; crescita e decrescenza; funzioni pari e dispari; traslazioni e riflessioni; dilatazioni; massimi e minimi; iniettività e suriettività; funzione inversa; composizione di funzioni; funzioni definite a tratti; funzioni a gradini; ottimizzazione con vincoli; ricostruzione della legge dai dati
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi da «Dominio, codominio e immagine» a «Ripasso e collegamenti»; unità «Funzioni» del percorso guidato
---
Benedetta Marangoni ha raccolto queste trenta voci per la scuola di {{colonia}}, partendo dalle domande che Tobia Ranuzzi ha scritto a margine dei suoi appunti, dal serbatoio della sala centrale alle tariffe dell'energia. Ogni voce dà una definizione, un esempio breve e, quando serve, l'equivoco che la classe ha incontrato più spesso.

## Come sono ordinate le voci {#ordine}

L'ordine segue il percorso del capitolo. Il primo gruppo riguarda la funzione e i suoi insiemi, il secondo il grafico e i valori che vi si leggono, il terzo l'andamento e le simmetrie. Il quarto gruppo raccoglie le trasformazioni del grafico e le proprietà che decidono se una funzione si può invertire, il quinto l'inversa, la composizione e le funzioni usate come modelli. Ciascun gruppo contiene sei voci.

## Funzioni e insiemi {#insiemi}

**Funzione.** Una regola che associa a ogni elemento di un insieme, il dominio, esattamente un elemento di un altro insieme, il codominio. Ingressi diversi possono avere la stessa uscita; uno stesso ingresso con due uscite rende la regola estranea alla definizione.

**Dominio.** L'insieme degli ingressi ammessi. Fa parte della funzione quanto la formula: $x^2$ su $\mathbb R$ e $x^2$ su $[0;+\infty)$ sono funzioni diverse, con proprietà diverse.

**Codominio.** L'insieme in cui la funzione prende le sue uscite, dichiarato insieme al dominio. Può contenere valori mai raggiunti, come i numeri negativi per il quadrato con codominio $\mathbb R$.

**Immagine.** L'insieme delle uscite effettivamente raggiunte, contenuto nel codominio. Per dimostrare che un valore $y$ appartiene all'immagine bisogna esibire un ingresso che lo produce.

**Dominio naturale.** Il più grande insieme di numeri reali su cui una formula ha senso, ottenuto intersecando le condizioni delle operazioni: radicandi maggiori o uguali a zero per le radici di indice pari, denominatori diversi da zero. In un problema concreto il dominio può essere più piccolo.

**Controimmagine.** L'insieme degli ingressi che producono un'uscita data. Per $x^2$ la controimmagine di 9 è $\{-3;3\}$, quella di $-1$ è vuota; sul grafico si legge intersecando con la retta orizzontale corrispondente.

## Grafico e valori {#grafico}

**Grafico.** L'insieme dei punti $(x;f(x))$ del piano, al variare di $x$ nel dominio. Un disegno su una finestra limitata suggerisce le proprietà, e la loro prova richiede la formula.

**Test della retta verticale.** Una curva è il grafico di una funzione $y=f(x)$ se ogni retta verticale la incontra al massimo una volta. La circonferenza completa fallisce il test; la sua metà superiore lo supera.

**Zero di una funzione.** Un ingresso $x_0$ per cui $f(x_0)=0$; sul grafico, un punto di intersezione con l'asse $x$. Va cercato soltanto nel dominio: uno zero della formula escluso dal dominio resta escluso.

**Segno di una funzione.** L'indicazione degli intervalli in cui $f(x)$ è positiva o negativa, cioè in cui il grafico sta sopra o sotto l'asse $x$. Per un prodotto di fattori si ricava dal segno dei singoli fattori.

**Funzione affine.** Una funzione del tipo $f(x)=mx+q$, con grafico rettilineo e variazione costante: a ogni aumento unitario dell'ingresso l'uscita cambia di $m$. Due punti con ascisse diverse la determinano.

**Asintoto.** Una retta a cui il grafico si avvicina indefinitamente. Per $1/x$ gli assi sono asintoti; per $20I/(I+300)$ la retta di altezza 20 è un asintoto orizzontale, che la funzione sfiora senza raggiungerlo.

## Andamento e simmetrie {#andamento}

**Funzione crescente.** Una funzione per cui, su un intervallo, $x_1<x_2$ implica $f(x_1)\le f(x_2)$; strettamente crescente se la disuguaglianza fra le uscite è stretta. L'intervallo va sempre dichiarato.

**Funzione decrescente.** Una funzione per cui, su un intervallo, $x_1<x_2$ implica $f(x_1)\ge f(x_2)$. Il quadrato decresce su $(-\infty;0]$ e cresce su $[0;+\infty)$, e su $\mathbb R$ è privo di monotonia.

**Funzione pari.** Una funzione con dominio simmetrico rispetto a zero e $f(-x)=f(x)$; il grafico è simmetrico rispetto all'asse $y$. La simmetria del dominio va controllata prima della formula.

**Funzione dispari.** Una funzione con dominio simmetrico e $f(-x)=-f(x)$; il grafico è simmetrico rispetto all'origine. Il cubo e il reciproco sono dispari, $x^2+x$ non è né pari né dispari.

**Massimo relativo.** Un valore $f(x_0)$ maggiore o uguale a tutti i valori assunti vicino a $x_0$. Conviene distinguere il punto di massimo $x_0$, il punto del grafico $(x_0;f(x_0))$ e il valore massimo $f(x_0)$.

**Massimo assoluto.** Un valore maggiore o uguale a tutti i valori assunti sull'intero dominio. Per una parabola su un intervallo il massimo assoluto sta nel vertice o in un estremo, e può mancare se il dominio è aperto.

## Trasformazioni e corrispondenze {#trasformazioni}

**Traslazione.** Lo spostamento rigido di un grafico: $f(x)+k$ lo sposta in verticale di $k$, $f(x-h)$ in orizzontale di $h$, verso destra se $h>0$. Il segno meno nell'argomento trae in inganno, e seguire un punto evita l'errore.

**Riflessione.** Il ribaltamento di un grafico: $-f(x)$ rispetto all'asse $x$, $f(-x)$ rispetto all'asse $y$. La funzione $|f(x)|$ ribalta verso l'alto soltanto i tratti negativi.

**Dilatazione.** Il cambiamento di scala di un grafico: $a\,f(x)$ lo allunga in verticale di un fattore $a$, $f(kx)$ lo comprime in orizzontale di un fattore $k$. Moltiplicare l'uscita e moltiplicare l'ingresso producono curve diverse.

**Funzione iniettiva.** Una funzione in cui ingressi diversi hanno sempre uscite diverse; ogni retta orizzontale ne incontra il grafico al massimo una volta. Le funzioni strettamente monotone sono iniettive.

**Funzione suriettiva.** Una funzione la cui immagine coincide con il codominio. La proprietà dipende dal codominio dichiarato, e cambiare il codominio può renderla vera o falsa.

**Funzione biettiva.** Una funzione iniettiva e suriettiva, che mette in corrispondenza ogni elemento del dominio con un solo elemento del codominio e viceversa. Soltanto le funzioni biettive hanno un'inversa definita su tutto il codominio.

## Inversa, composizione e modelli {#inversa}

**Funzione inversa.** La funzione $f^{-1}$ che a ogni uscita di una funzione biettiva associa l'ingresso da cui proviene, con $f^{-1}(f(x))=x$ e $f(f^{-1}(y))=y$. Il simbolo $f^{-1}$ indica l'inversa e niente ha a che vedere con il reciproco $1/f$.

**Composizione.** L'applicazione di una funzione all'uscita di un'altra: $(g\circ f)(x)=g(f(x))$, dove agisce prima $f$. Il dominio comprende gli ingressi di $f$ la cui uscita è ammessa da $g$, e scambiando l'ordine il risultato cambia.

**Funzione definita a tratti.** Una funzione descritta da formule diverse su intervalli diversi del dominio. Ogni ingresso usa una sola formula, e nei punti di raccordo bisogna stabilire a quale tratto appartengono.

**Funzione a gradini.** Una funzione costante su ogni intervallo di una suddivisione, con salti nei punti di separazione, come una tariffa per ogni ora iniziata. È priva di iniettività, perché tutti gli ingressi di un gradino hanno la stessa uscita.

**Ottimizzazione con vincolo.** La ricerca del massimo o del minimo di una grandezza quando le variabili devono rispettare una condizione, come l'area di un recinto con la lunghezza della recinzione fissata. Il vincolo riduce il problema a una funzione di una variabile, con un dominio da rispettare.

**Estrapolazione.** L'uso di una legge, ricostruita dai dati, fuori dall'intervallo coperto dalle misure. La formula si può calcolare, e il risultato perde la garanzia dei dati: una retta di erosione prolungata per secoli dà altezze negative.

## Per verificare le voci {#verifica}

::: esercizio Dominio, immagine, controimmagine [base]
Per $f(x)=\sqrt{x-1}$ con codominio $\mathbb R$, trova dominio naturale, immagine e controimmagine di 3. La funzione è suriettiva?
>>> soluzione
Dominio $[1;+\infty)$, immagine $[0;+\infty)$; la controimmagine di 3 si trova da $\sqrt{x-1}=3$, cioè $x=10$. Con codominio $\mathbb R$ la funzione non è suriettiva, perché i valori negativi restano fuori dall'immagine.
:::

::: esercizio Una trasformazione da leggere [base]
Descrivi come si ottiene il grafico di $g(x)=2\,|x-1|-3$ da quello di $|x|$, e trova il punto più basso.
>>> soluzione
$|x-1|$ sposta la punta a destra di 1; il fattore 2 allunga in verticale; il $-3$ abbassa di 3. La punta finisce in $(1;-3)$, che è il punto più basso.
:::
