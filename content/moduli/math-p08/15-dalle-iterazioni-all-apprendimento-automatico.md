---
id: m15
titolo: Dalle iterazioni all'apprendimento automatico
sottotitolo: Ponte fra le iterazioni del percorso e i metodi con cui le macchine imparano dai dati, a partire da un programma che stima l'età delle lave in un avamposto di ricerca; la discesa del gradiente come iterazione di punto fisso, il passo di apprendimento che decide la stabilità, il condizionamento che rallenta l'addestramento, Newton come discesa corretta dalla curvatura e la derivazione automatica all'indietro
tipo: ponte
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: contrazioni e stime dell'errore; stabilità e derivata nel punto fisso; condizionamento; metodo di Newton e convergenza quadratica; numeri duali e derivazione automatica
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Un intero intervallo che si contrae», «Una pendenza misura l'effetto delle perturbazioni», «Condizionamento: quanto cambia la soluzione se cambia il dato» e «Numeri duali: il valore e la sua variazione nello stesso calcolo»; A. G. Baydin, B. A. Pearlmutter, A. A. Radul e J. M. Siskind, «Automatic Differentiation in Machine Learning: a Survey», Journal of Machine Learning Research 18 (2018); D. E. Rumelhart, G. E. Hinton e R. J. Williams, «Learning representations by back-propagating errors», Nature 323 (1986); il programma dell'avamposto e i suoi parametri sono di fantasia
---
## Un programma che impara dalle lave {#lave}

L'avamposto Verora sorge sull'altopiano vulcanico, a circa un chilometro dalla colonia {{colonia}}, e dieci ricercatori vi studiano l'età delle colate di lava. Datare una colata con i metodi radiometrici richiede settimane di laboratorio; per avere una prima stima rapida i ricercatori usano un programma che ricava l'età da due misure facili da raccogliere sul posto, lo spessore della crosta di alterazione e la concentrazione di un elemento in traccia. Romualdo Pezzimenti, che cura i calcolatori della colonia e ha installato il programma, lo mostra alla classe di Benvenuta Lazzarotto. Il programma ignora in partenza il legame fra le misure e l'età, e lo impara dalle colate già datate in laboratorio, correggendo i propri parametri per ridurre l'errore fra l'età prevista e quella misurata. Soravi, studente che viene dal {{villaggio}}, chiede che cosa voglia dire, per una macchina, imparare. Romualdo risponde che, in questo caso, imparare significa ripetere una funzione finché si arriva a un punto fisso.

## La discesa del gradiente {#gradiente}

L'errore del programma si misura con una funzione $L(w)$ dei parametri $w$, chiamata funzione di perdita, che vale zero quando le previsioni coincidono con le misure. Per ridurla il programma si muove nella direzione in cui la funzione scende più rapidamente, opposta alla derivata:
$$w_{n+1}=w_n-\eta\,L'(w_n),$$
dove il numero positivo $\eta$ si chiama passo di apprendimento. Benvenuta riconosce un'iterazione di punto fisso: i punti fissi sono i punti in cui $L'(w)=0$, cioè i candidati al minimo. Il procedimento fu proposto da Augustin Cauchy nel 1847 per risolvere sistemi di equazioni, e oggi è la base dell'addestramento delle reti neurali.

Per capire quando funziona, Benvenuta prende la perdita più semplice, una parabola $L(w)=\frac c2(w-w^*)^2$ con curvatura $c>0$ e minimo in $w^*$. L'iterazione diventa
$$w_{n+1}-w^*=(1-\eta c)\,(w_n-w^*).$$
È la stessa ricorrenza del regolatore della miniera Riri: lo scarto dal minimo si moltiplica a ogni passo per $1-\eta c$. L'iterazione converge se $|1-\eta c|<1$, cioè per $0<\eta<2/c$. Con $c=4$, un passo di 0,1 riduce lo scarto del 40 per cento a ogni iterazione; un passo di 0,4 lo fa oscillare, con fattore $-0{,}6$, ma converge; un passo di 0,6 dà il fattore $-1{,}4$, e le iterazioni si allontanano dal minimo con oscillazioni crescenti. Soravi osserva che un passo troppo grande, invece di accelerare l'apprendimento, lo distrugge.

## Il condizionamento rallenta l'apprendimento {#condizionamento}

Il programma dell'avamposto ha due parametri: uno moltiplica lo spessore della crosta di alterazione, misurato in millimetri, l'altro la concentrazione dell'elemento in traccia, misurata in parti per milione. Romualdo mostra che la perdita ha una curvatura molto diversa nelle due direzioni: vicino al minimo si comporta come $\frac12(w_1^2+100\,w_2^2)$. Il passo di apprendimento è lo stesso per entrambi i parametri e deve rispettare la condizione nella direzione più curva, $\eta<2/100=0{,}02$. Con $\eta=0{,}019$ lo scarto nella seconda direzione si moltiplica per $-0{,}9$ a ogni passo, mentre nella prima si moltiplica per $0{,}981$: dopo cento iterazioni si è ridotto soltanto a circa il 15 per cento, e per arrivare all'1 per cento ne servono circa 240.

Benvenuta riconosce il condizionamento. Il rapporto fra la curvatura massima e la minima, qui 100, svolge per la discesa del gradiente il ruolo del numero di condizionamento di un sistema lineare: più è grande, più passi servono, in proporzione. Un rimedio è cambiare scala ai parametri, in modo che le curvature diventino simili; con le curvature uguali, un solo passo ben scelto porterebbe al minimo.

## Newton come discesa corretta {#newton}

Soravi nota che il passo ideale per la parabola è $\eta=1/c$, l'inverso della curvatura: con quel passo il fattore $1-\eta c$ vale zero e il minimo si raggiunge subito. Benvenuta collega l'osservazione al metodo di Newton. Cercare il minimo di $L$ significa cercare uno zero della derivata $L'$, e Newton applicato a $L'$ dà
$$w_{n+1}=w_n-\frac{L'(w_n)}{L''(w_n)}.$$
È una discesa del gradiente in cui il passo si adatta alla curvatura locale. Per una parabola converge in un passo; per una funzione regolare converge quadraticamente vicino a un minimo con curvatura positiva. Romualdo spiega perché le reti neurali, con milioni di parametri, usano raramente Newton nella sua forma completa: servirebbe la tabella di tutte le derivate seconde, con un numero di elementi pari al quadrato del numero dei parametri. Si usano allora metodi intermedi, che stimano la curvatura in modo approssimato.

## Le derivate all'indietro {#indietro}

Per applicare la discesa del gradiente servono le derivate della perdita rispetto a tutti i parametri. I numeri duali, che calcolano una derivata in una direzione insieme al valore, richiederebbero un calcolo per ogni parametro. Con un milione di parametri e una sola perdita è troppo. La derivazione automatica all'indietro rovescia l'ordine: esegue prima il calcolo del valore, conservando i risultati intermedi, poi percorre le operazioni dall'ultima alla prima, propagando la derivata della perdita rispetto a ciascun risultato intermedio con la regola della catena. Con un solo passaggio all'indietro, dal costo paragonabile a quello del calcolo del valore, si ottengono tutte le derivate parziali.

Il metodo fu descritto da Seppo Linnainmaa nel 1970 e reso celebre per le reti neurali nel 1986 da David Rumelhart, Geoffrey Hinton e Ronald Williams con il nome di retropropagazione dell'errore. Romualdo sottolinea che le cautele dei numeri duali valgono anche qui: i rami condizionali, le funzioni non derivabili come il valore assoluto in zero, i cicli interrotti da una tolleranza richiedono attenzione.

## Dove il ponte richiede cautela {#cautele}

Benvenuta segnala due differenze fra il programma dell'avamposto e una rete neurale. La prima: le perdite delle reti non sono parabole, e possono avere molti minimi, punti di sella e regioni piatte; le garanzie di convergenza viste per le contrazioni valgono soltanto vicino a un minimo con curvatura positiva. La seconda: le reti vengono addestrate con gradienti stimati su piccoli gruppi di dati, che portano un errore casuale. L'iterazione allora oscilla intorno al minimo, senza fermarsi esattamente su di esso, con un'ampiezza che dipende dal passo, e per questo il passo viene ridotto durante l'addestramento.

## Che cosa resta {#bilancio}

La discesa del gradiente è un'iterazione di punto fisso, e la sua stabilità si legge come quella di ogni iterazione: il fattore $1-\eta c$ deve avere valore assoluto minore di 1. Il condizionamento della perdita fissa il numero di passi, Newton corregge il passo con la curvatura, e la derivazione automatica all'indietro rende possibile calcolare i gradienti di funzioni con moltissimi parametri. Gli strumenti del percorso, nati per calcolare radici e popolazioni, governano anche il modo in cui le macchine imparano.

## Domande di controllo {#controllo}

::: esercizio Il passo massimo [base]
Per una perdita $L(w)=\frac52(w-3)^2$, quale passo di apprendimento rende la discesa del gradiente convergente? Quale passo porta al minimo in un'iterazione?
>>> soluzione
La curvatura è $c=5$: serve $0<\eta<0{,}4$, e il passo $\eta=0{,}2$ porta al minimo in un'iterazione.
:::

::: esercizio Un passo che oscilla [base]
Con $c=5$ e $\eta=0{,}3$, di quale fattore si moltiplica lo scarto dal minimo a ogni passo? L'iterazione oscilla?
>>> soluzione
$1-0{,}3\cdot5=-0{,}5$: lo scarto si dimezza cambiando segno a ogni passo, quindi l'iterazione converge oscillando.
:::

::: esercizio Due curvature [medio]
Una perdita ha curvature 2 e 50 nelle due direzioni. Con il passo massimo prudente $\eta=1/50$, di quale fattore si riduce lo scarto nella direzione meno curva, e quanti passi servono per ridurlo a un millesimo?
>>> soluzione
Il fattore è $1-2/50=0{,}96$. Serve $0{,}96^n<10^{-3}$, cioè $n>\ln1000/\ln(1/0{,}96)\approx169$: circa 170 passi.
:::
