---
id: m17
titolo: Le parole del ragionamento
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dall'algebra booleana alle descrizioni finite, con la definizione di ciascun termine, un esempio tratto dai moduli e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: algebra booleana; sommatore binario; controllo esaustivo su un dominio finito; principio di induzione; induzione forte; definizione ricorsiva; invariante; condizione necessaria e condizione sufficiente; albero delle decisioni e limite inferiore; numeri di Catalan; cammini di Dyck e principio di riflessione; corrispondenza biunivoca; serie formali; insiemi numerabili; argomento diagonale; numeri algebrici e trascendenti
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi da «Dalla logica a un circuito che somma» a «Problemi: riconoscere la struttura prima di contare»
---
Taoni ha tenuto per tutto l'anno un elenco delle parole nuove, accanto agli esempi in cui le aveva incontrate: le porte dei bioreattori, i telai delle serre, le provette dell'avamposto, l'albergo infinito. Cesira Bellincioni l'ha aiutata a ordinarle in trenta voci per la scuola della colonia {{colonia}}. Ogni voce dà una definizione, un esempio e, quando serve, l'equivoco più comune.

## Come sono ordinate le voci {#ordine}

Le voci seguono il cammino del percorso, dai casi finiti a quelli infiniti. Il primo gruppo riguarda la logica e i circuiti, il secondo l'induzione e le definizioni ricorsive, il terzo gli invarianti e i limiti inferiori. Il quarto gruppo raccoglie gli strumenti per contare le forme senza elencarle, il quinto le parole con cui si confrontano gli insiemi infiniti. In ogni gruppo le voci vanno dalla più generale alla più particolare.

## Logica e circuiti {#logica}

**Algebra booleana.** Il calcolo con i soli valori 0 e 1, in cui la negazione è $1-a$, la congiunzione $ab$ e la disgiunzione inclusiva $a+b-ab$. Descrive sia il ragionamento sia i circuiti, come la valvola dei bioreattori. Le formule valgono per ingressi uguali a 0 o a 1, e altrove perdono significato.

**Tavola di verità.** La tabella che elenca tutte le combinazioni degli ingressi di una formula logica e l'uscita corrispondente. Con tre ingressi ha otto righe. Due formule con la stessa tavola sono equivalenti.

**Disgiunzione esclusiva.** L'operazione $a\oplus b$, che vale 1 quando uno solo dei due ingressi vale 1. È la cifra delle unità della somma di due cifre binarie, e la parità di una riga di bit è la disgiunzione esclusiva di tutti i bit.

**Sommatore completo.** Il circuito che somma due cifre binarie e un riporto, producendo una cifra e un nuovo riporto con $a+b+r=s+2c$. Più sommatori in fila sommano numeri di molte cifre, come nel contatore della miniera Ismo.

**Traboccamento.** Il riporto che esce dall'ultima cifra di un registro, quando la somma supera il numero più grande rappresentabile. Un registro di otto cifre torna a zero dopo 255; l'equivoco è credere che il contatore si sia azzerato.

**Controllo esaustivo.** La verifica di tutti i casi possibili. È una dimostrazione quando i casi sono finiti e tutti controllati, come le otto righe di un sommatore completo; diventa impraticabile quando il numero dei casi raddoppia a ogni ingresso aggiunto.

## Induzione e ricorsione {#induzione}

**Principio di induzione.** Se un'affermazione vale per il primo naturale e, quando vale per $n$, vale anche per $n+1$, allora vale per tutti i naturali. Sostituisce infiniti controlli con due dimostrazioni finite, e si applica a una formula già indovinata.

**Caso iniziale.** La parte dell'induzione che dimostra l'affermazione per il primo valore. Senza di essa la catena resta ferma all'origine, e «$n^2+n$ è dispari» ha un passo corretto e nessun caso vero.

**Passo induttivo.** La dimostrazione che il caso $n$ implica il caso $n+1$, per un $n$ qualsiasi. Deve valere per ogni $n$, compresi i primi: nell'argomento delle provette tutte della stessa specie, il passo falliva da 1 a 2.

**Induzione forte.** La variante in cui per dimostrare il caso $n$ si suppongono veri tutti i casi precedenti. Dimostra che ogni intero maggiore di 1 è un prodotto di primi, perché i fattori di un numero composto possono essere qualsiasi numero più piccolo.

**Definizione ricorsiva.** Una regola che dà uno o più valori iniziali e il modo di ricavare i successivi dai precedenti, come $T_n=2T_{n-1}+1$. L'induzione ne dimostra la formula esplicita.

**Torri di Hanoi.** Il gioco dei dischi da spostare fra tre pioli senza mai mettere un disco sopra uno più piccolo. Richiede $2^n-1$ mosse, e il vincolo imposto dal disco più grande dimostra che nessuna strategia ne usa meno.

## Invarianti e limiti inferiori {#invarianti}

**Invariante.** Una quantità che non cambia sotto le mosse ammesse, come il prodotto dei segni delle bandierine girate a due a due. Una configurazione con un valore diverso dell'invariante è irraggiungibile.

**Parità.** La proprietà di un intero di essere pari o dispari, e per una riga di bit il fatto che il numero di 1 sia pari o dispari. Il bit di parità rende pari ogni riga, e un singolo bit cambiato rende dispari la parità.

**Condizione necessaria.** Una condizione senza la quale un fatto non può verificarsi. Il bilancio dei colori è necessario per coprire una striscia con tessere da due caselle; l'equivoco è leggerlo come una garanzia.

**Condizione sufficiente.** Una condizione che, da sola, garantisce un fatto. Un numero pari di bandierine rosse è sufficiente per raggiungere la configurazione con mosse a due a due, perché si possono girare a coppie; necessaria e sufficiente insieme danno una caratterizzazione.

**Albero delle decisioni.** La rappresentazione di una procedura con domande sì o no, in cui ogni nodo è una domanda e ogni foglia una risposta. Un albero di profondità $k$ ha al più $2^k$ foglie, e quindi distinguere $N$ casi richiede almeno $\lceil\log_2N\rceil$ domande.

**Ricerca binaria.** La procedura che dimezza a ogni domanda l'insieme dei casi rimasti. Raggiunge il limite dell'albero: dieci test bastano per una provetta contaminata fra mille. Richiede che i casi si possano dividere in due metà, come in un elenco ordinato.

## Contare le forme {#contare}

**Corrispondenza biunivoca.** Una regola che associa a ogni elemento di un insieme uno e un solo elemento di un altro, in modo che ogni elemento del secondo sia raggiunto una volta. Due insiemi finiti in corrispondenza biunivoca hanno lo stesso numero di elementi.

**Numeri di Catalan.** La successione 1, 1, 2, 5, 14, 42, definita da $C_0=1$ e $C_{n+1}=\sum C_kC_{n-k}$, con $C_n=\binom{2n}{n}/(n+1)$. Contano le scritture di parentesi corrette, le triangolazioni dei poligoni, gli alberi binari e gli ordini ottenibili con una pila.

**Cammino di Dyck.** Un cammino di salite e discese di un passo che parte da zero, torna a zero e non scende mai sotto. Corrisponde a una scrittura di parentesi corretta, con l'altezza che conta le parentesi aperte.

**Principio di riflessione.** Il procedimento che rovescia un cammino fino al suo primo arrivo a una quota, per contare i cammini che la raggiungono. Dà la formula dei numeri di Catalan e la probabilità $(a-b)/(a+b)$ che il vincitore di uno spoglio sia sempre in testa.

**Pila.** Una struttura in cui l'ultimo elemento inserito è il primo a uscire, come il tronchino della miniera Marse. Con $n$ elementi in ingresso ordinato produce $C_n$ ordini di uscita, e mai un ordine che contenga lo schema 3, 1, 2.

**Serie formale.** Una scrittura $a_0+a_1z+a_2z^2+\dots$ in cui $z$ è un simbolo e i coefficienti conservano dei conteggi. Si somma e si moltiplica coefficiente per coefficiente con somme finite; il suo valore numerico, se esiste, è una questione separata.

## Insiemi infiniti {#infinito}

**Insieme numerabile.** Un insieme infinito i cui elementi si possono disporre in un elenco che li raggiunge tutti in un numero finito di passi. Interi, razionali, parole finite e numeri algebrici sono numerabili.

**Visita per diagonali.** Il modo di elencare una tabella infinita leggendo le diagonali, ciascuna finita, una dopo l'altra. Elenca le frazioni, le coppie di naturali e le unioni di infiniti elenchi.

**Argomento diagonale.** La costruzione di Cantor che, per qualunque elenco di numeri reali, produce un numero diverso dal primo alla prima cifra, dal secondo alla seconda, e così via. Dimostra che i reali sono non numerabili; aggiungere il numero mancante all'elenco produce un elenco nuovo e un nuovo numero mancante.

**Numero algebrico.** Un numero che è radice di un polinomio non nullo a coefficienti interi, come $\tfrac23$, $\sqrt2$ o la radice cubica di 2. I numeri algebrici reali si possono elencare, strato dopo strato.

**Numero trascendente.** Un numero che non è radice di alcun polinomio non nullo a coefficienti interi, come $e$ e $\pi$. I trascendenti sono non numerabili, quindi molto più numerosi degli algebrici, anche se dimostrare la trascendenza di un numero particolare è difficile.

**Descrizione finita.** Una scrittura di lunghezza finita, in un linguaggio fissato, che individua un oggetto. Le descrizioni finite sono numerabili, quindi quasi tutti i numeri reali restano senza nome; l'equivoco è pensare che un nome breve renda un numero algebrico.

## Per verificare le voci {#verifica}

::: esercizio Necessaria o sufficiente [base]
«Per raggiungere una configurazione con mosse che girano due bandierine, il numero delle bandierine rosse deve essere pari.» È una condizione necessaria, sufficiente o entrambe?
>>> soluzione
Entrambe: il prodotto dei segni la rende necessaria, e la costruzione a coppie la rende sufficiente.
:::

::: esercizio Due voci a confronto [base]
Spiega con un esempio la differenza fra un insieme denso e un insieme non numerabile.
>>> soluzione
I razionali sono densi, perché fra due di essi ce n'è sempre un altro, eppure sono numerabili. I reali sono densi e non numerabili. La densità riguarda l'ordine, la numerabilità l'esistenza di un elenco.
:::
