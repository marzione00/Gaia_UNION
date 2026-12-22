---
id: m14
titolo: I pinnacoli che si consumano
sottotitolo: Davanti ai camini di roccia protetti da un cappello duro, la domanda su quanto resteranno in piedi mostra i limiti delle funzioni come modelli: le formule oltre il dominio, gli eventi che cambiano la legge, le grandezze che dipendono da più variabili, i grafici visti in una finestra e le iterazioni che amplificano gli errori
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:camini
concetti: funzione, dominio e codominio; funzioni definite a tratti; grafico di una funzione; crescita e decrescenza; ricostruzione della legge dai dati
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Dominio, codominio e immagine», «Leggere un grafico», «Funzioni definite a tratti», «Dati assegnati e ricostruzione della legge» e «Ripasso e collegamenti»; le velocità di erosione sono ipotesi di lavoro
---
## I camini {#camini}

Gli Obelisci Silfen sono dieci pinnacoli di roccia tenera, alti fino a 25 metri, ciascuno coperto da un cappello di roccia più dura. Finché il cappello resiste, la colonna sottostante resta in piedi; quando cade, la colonna si consuma in fretta e diventa un cono di detriti. Con una temperatura media di {{Tc|0}} gradi l'acqua nelle fessure gela e disgela molte volte, e ogni volta che gela aumenta di volume di circa il 9%, allargando le fratture.

Tobia Ranuzzi vuole sapere quanto resteranno in piedi i camini, e Benedetta Marangoni gli propone di cercare una funzione che dia l'altezza in funzione del tempo. La ricerca diventa una rassegna dei limiti delle funzioni come modelli.

## Primo limite: oltre il dominio {#dominio}

Uno dei camini ha perso il cappello. Ruggero Tassinari, che ne misura l'altezza da qualche anno, stima che si abbassi di circa 3 centimetri all'anno. Tobia scrive la legge affine $h(t)=12-0{,}03\,t$, con l'altezza in metri e il tempo in anni da oggi, e calcola che il camino si annullerebbe fra 400 anni.

Benedetta fa notare che la legge è stata ricavata da poche misure recenti, e che estenderla per quattro secoli è un'estrapolazione molto lontana dai dati. Il cono di detriti, inoltre, cresce alla base del camino e lo protegge: più il camino si abbassa, più la sua parte bassa resta sepolta, e l'erosione rallenta. La legge vera è probabilmente decrescente e sempre più lenta, e la retta la sovrastima. Oltre i 400 anni, poi, la formula dà altezze negative, prive di significato: il dominio della funzione finisce quando il camino scompare, anche se la formula continuerebbe.

## Secondo limite: un evento che cambia la legge {#evento}

Per un camino con il cappello, la storia ha due fasi. Finché il cappello regge, l'altezza resta quasi costante; quando cade, comincia la discesa rapida. L'altezza è quindi una funzione definita a tratti, con due formule diverse prima e dopo la caduta. La difficoltà è che l'istante della caduta è sconosciuto: dipende da una frattura invisibile, da una notte di gelo, da una scossa.

La funzione esiste, ma nessuna formula permette di prevedere dove si raccordano i due tratti. Si può stimare, osservando molti camini, quanti cappelli cadono in media ogni secolo, e passare da una previsione per il singolo camino a una previsione per l'insieme: su dieci camini, quanti saranno ancora in piedi fra cent'anni. È il passaggio dalle funzioni deterministiche alla probabilità, che richiede altri strumenti.

## Terzo limite: una variabile sola {#variabili}

Tobia osserva che i due camini più alti hanno circa la stessa età, ricavata dagli strati della roccia, ma altezze molto diverse, 25 e 14 metri. La relazione «età, altezza» viola quindi la definizione di funzione dell'età, perché alla stessa età corrispondono due altezze. L'altezza dipende anche dalla durezza del cappello, dalla quantità di acqua nelle fessure, dall'esposizione al vento. Una funzione di una sola variabile descrive bene una grandezza soltanto quando le altre cause restano fisse, o contano poco.

Benedetta aggiunge che la matematica sa trattare funzioni di più variabili, come l'altezza in funzione dell'età e della durezza insieme. Per ogni coppia di ingressi c'è allora una sola uscita, e la definizione di funzione torna a valere; il prezzo è un numero di misure molto più grande per ricostruire la legge.

## Quarto limite: la finestra del grafico {#finestra}

Ruggero mostra il grafico delle misure di un camino negli ultimi cinque anni: la curva scende in modo regolare, quasi una retta. Tobia ne conclude che il camino si abbassa sempre alla stessa velocità. Benedetta lo ferma. Un grafico su una finestra limitata suggerisce un comportamento senza dimostrarlo: la stessa curva, vista su cinquant'anni, potrebbe rivelare tratti fermi e tratti rapidi, o un andamento stagionale. Le proprietà globali, come la monotonia su tutto il dominio, richiedono un argomento valido per ogni ingresso: una formula dimostrata, o una legge fisica.

## Quinto limite: le iterazioni {#iterazioni}

L'ultimo limite riguarda il gelo. Ogni ciclo di gelo e disgelo allarga una fessura di una piccola frazione della sua larghezza. Se in ogni ciclo la larghezza cresce dello 0,2%, la larghezza dopo un ciclo è $f(w)=1{,}002\,w$, e dopo $n$ cicli si ottiene applicando $f$ per $n$ volte: $1{,}002^n\,w$. Con 500 cicli la fessura diventa circa 2,7 volte più larga.

Il problema è la sensibilità. Se la crescita vera fosse dello 0,3% per ciclo, dopo 500 cicli il fattore sarebbe circa 4,5. Una differenza di un decimo di punto in una singola applicazione cambia il risultato di due terzi dopo molte ripetizioni. Le funzioni applicate ripetutamente amplificano gli errori sui parametri, e una previsione lontana richiede parametri misurati con grande precisione. In matematica queste ripetizioni si chiamano iterazioni, e il loro studio mostra sia processi che si stabilizzano sia processi sensibili a ogni minima variazione dei dati iniziali.

## Una funzione senza formula {#senza-formula}

Tobia chiede se, in fondo, l'altezza di un camino sia davvero una funzione, visto che nessuna formula la descrive. Benedetta risponde con la definizione di Dirichlet: a ogni istante corrisponde una sola altezza, e questo basta. La funzione esiste anche se nessuno sa scriverla, e le misure di Ruggero ne conoscono alcuni valori. Le formule sono strumenti per descrivere una parte di una funzione, o per approssimarla; la funzione è la corrispondenza stessa, fra il tempo e l'altezza della roccia.

## Che cosa resta {#bilancio}

Una funzione è un modello, e il modello ha confini. La formula vale nel dominio coperto dai dati, e il dominio fisico finisce dove finisce il fenomeno. Un evento imprevedibile può cambiare la legge, e allora la previsione diventa probabilistica. Una relazione che dipende da più cause può smettere di essere una funzione di una sola di esse. Una funzione può esistere senza una formula che la descriva. Un grafico in una finestra suggerisce senza dimostrare, e le iterazioni amplificano gli errori dei parametri. Tobia conclude che i camini resteranno in piedi a lungo, e che nessuno può dire con una formula quale cadrà per primo.

## Domande di controllo {#controllo}

::: esercizio L'estrapolazione [avanzato]
Con la legge $h(t)=12-0{,}03\,t$, quale altezza avrebbe il camino fra 50 anni? E fra 500? Quale dei due risultati è più affidabile, e perché?
>>> soluzione
$h(50)=10{,}5$ metri; $h(500)=-3$ metri, privo di significato. Il primo resta più vicino ai dati, ma è comunque un'estrapolazione; il secondo sta fuori dal dominio fisico.
:::

::: esercizio Una relazione che non è una funzione [avanzato]
Spiega perché la relazione che associa a ogni età un'altezza dei camini non è una funzione, e come si può renderla una funzione.
>>> soluzione
A un'età corrispondono più altezze, come per i due camini di 25 e 14 metri. Diventa una funzione se l'ingresso comprende anche le altre cause, per esempio la coppia età e durezza del cappello, oppure se si considera un solo camino nel tempo.
:::

::: esercizio La sensibilità [avanzato]
Calcola il fattore di crescita di una fessura dopo 1000 cicli con una crescita dello 0,2% e dello 0,3% per ciclo.
>>> soluzione
$1{,}002^{1000}\approx7{,}4$ e $1{,}003^{1000}\approx20$. La differenza fra i parametri è piccola, quella fra i risultati quasi un fattore tre.
:::
