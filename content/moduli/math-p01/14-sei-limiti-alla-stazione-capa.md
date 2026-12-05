---
id: m14
titolo: Sei limiti alla stazione Capa
sottotitolo: Accanto a una stazione meteorologica automatica, sei punti in cui gli strumenti del ragionamento discreto si fermano; il controllo esaustivo che esplode, l'induzione che dimostra senza scoprire, l'ordine di grandezza che nasconde le costanti, le serie formali che tacciono sui valori, le prove di esistenza senza esempi e gli invarianti che non garantiscono
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:stazione
concetti: controllo esaustivo su un dominio finito; principio di induzione; ricerca binaria e ordine di grandezza del costo; serie formali; numeri algebrici e trascendenti; invariante; condizione necessaria e condizione sufficiente
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi «Dalla logica a un circuito che somma», «Trovare un numero con poche domande», «Una serie formale conserva tutti i conteggi», «Un'impossibilità che si legge attraverso un invariante» e «Quanti numeri possono essere radici di polinomi?»; i dati della stazione sono di fantasia
---
## La stazione e il suo programma {#stazione}

La Stazione meteorologica Capa lavora da sola: registra temperatura, pressione e vento, e una volta al mese i tecnici della colonia {{colonia}} passano a controllarla. Qui la temperatura media al suolo è di {{Tc|0}} °C, e l'aria densa, con un forte effetto serra, la tiene circa cinquanta gradi sopra quella che il pianeta avrebbe senza atmosfera. Nazzareno Pagliarani è venuto ad aggiornare il programma che decide quando la stazione trasmette, quando si protegge dalle tempeste e quando riduce i consumi. Il programma deve funzionare in ogni situazione, e Nazzareno vorrebbe dimostrarlo. Cesira Bellincioni porta la classe con sé: è l'occasione per vedere dove gli strumenti del percorso smettono di bastare.

## Primo limite: troppi casi {#esaustivo}

Il comportamento del programma dipende da quaranta segnali, ciascuno acceso o spento: vento oltre una soglia, batteria carica, antenna libera, e così via. Le combinazioni sono $2^{40}$, circa $1{,}1\cdot10^{12}$. Con un controllo al microsecondo, un milione al secondo, servirebbero circa tredici giorni per provarle tutte. Con sessantaquattro segnali le combinazioni salirebbero a $2^{64}$, e allo stesso ritmo servirebbero quasi seicentomila anni.

Il controllo esaustivo resta una dimostrazione quando si può fare, e la tavola di verità di un sommatore completo ne è l'esempio. Ma il numero dei casi raddoppia a ogni segnale aggiunto, e oltre poche decine di segnali il controllo diventa impossibile in pratica. Per i programmi grandi servono argomenti che valgano per molti casi insieme, come l'induzione sul numero delle cifre usata per i sommatori.

## Secondo limite: l'induzione dimostra senza scoprire {#scoprire}

Nazzareno vuole sapere quanti messaggi di stato la stazione accumula in $n$ giorni senza trasmettere, e ha una ricorrenza. Per dimostrare una formula esplicita con l'induzione, però, bisogna conoscere già la formula. L'induzione controlla una congettura e tace sulla sua origine. Per la somma dei dispari la formula $n^2$ veniva dai sassolini; per le torri di Hanoi da una sostituzione che trasformava la ricorrenza in una più semplice. Senza un'idea della risposta, il principio di induzione resta inutilizzabile.

Taoni nota un secondo vincolo. L'induzione funziona sui naturali, dove ogni numero ha un successore e ogni catena all'indietro arriva al primo caso. Sui numeri reali, dove manca un «numero successivo», il principio non si applica nella stessa forma. Una proprietà della temperatura vera per $20$ °C e trasportata «al grado successivo» lascerebbe fuori tutte le temperature intermedie.

## Terzo limite: le costanti nascoste {#costanti}

Il programma cerca le misure di un giorno in un archivio ordinato, e Nazzareno confronta due procedure. La prima esamina le misure una per una, con un costo proporzionale a $N$, il numero delle misure. La seconda dimezza a ogni passo, con un costo proporzionale a $\log_2N$, ma ogni passo è lento perché deve leggere dalla memoria lenta della stazione: circa mille volte più lento di un passo della prima.

Il confronto «$\log N$ batte $N$» riguarda i valori grandi di $N$. Con i costi reali, la seconda procedura costa $1000\,\log_2N$ e la prima $N$, e la prima è più economica finché $N$ resta sotto circa 13 700. La stazione conserva alcune migliaia di misure: qui vince la procedura «peggiore». Cesira ricorda che dire che un costo è dell'ordine di $\log N$ significa che, per $N$ abbastanza grande, sta sotto una costante per $\log N$; la notazione trascura le costanti, e la costante può decidere.

## Quarto limite: le serie formali tacciono sui valori {#serie}

Nel conteggio dei telai delle serre di Rilo la serie formale $C(z)=1+z+2z^2+5z^3+14z^4+\dots$ conservava tutti i numeri di Catalan e soddisfaceva $C(z)=1+z\,C(z)^2$. Taoni chiede quanto vale la serie per $z=1$. La serie formale tace su questo, perché in essa $z$ è un simbolo e ogni coefficiente si calcola con somme finite. Se si sostituisce un numero, sorge una domanda nuova, quella della convergenza, che appartiene al calcolo infinitesimale. Per $z=1$ i termini $1+1+2+5+14+\dots$ crescono senza limite, e la somma non esiste.

Cesira mostra un caso estremo. La serie $1+1!\,z+2!\,z^2+3!\,z^3+\dots$ è una serie formale perfettamente definita, con coefficienti $n!$. Per qualunque numero $z$ diverso da zero, anche piccolissimo, i termini finiscono per crescere senza limite: con $z=0{,}01$ diminuiscono fino al centesimo termine e poi ricominciano a crescere. Come oggetto di conteggio la serie funziona; come numero non ha valore.

## Quinto limite: esistenza senza esempio {#esistenza}

L'argomento di Cantor dimostra che i numeri trascendenti sono non numerabili, e quindi esistono, senza indicarne nemmeno uno. Lo stesso accade con l'argomento sulle descrizioni finite: quasi tutti i numeri reali restano senza nome in un linguaggio fissato, e nessuno può esibirne uno, perché esibirlo significherebbe dargli un nome. Taoni trova la cosa vertiginosa. Cesira la presenta come un limite preciso: un argomento di conteggio stabilisce che qualcosa esiste, e lascia aperto come trovarlo. Per dimostrare che $e$ o $\pi$ sono trascendenti sono serviti argomenti molto più profondi, specifici per quei numeri.

## Sesto limite: l'invariante non garantisce {#invariante}

Il programma della stazione passa da uno stato all'altro con regole fisse, e Nazzareno vorrebbe sapere se da uno stato di emergenza si possa sempre tornare allo stato normale. Trova un invariante: la somma di alcuni contatori resta pari a ogni passaggio. Lo stato normale ha somma pari, come quello di emergenza. L'invariante lascia possibile il ritorno senza garantirlo: una condizione necessaria rispettata dice soltanto che l'ostacolo, se c'è, è un altro. Come per la striscia di caselle con i colori bilanciati e due caselle isolate, possono esistere altri ostacoli. Per dimostrare che il ritorno è possibile serve una sequenza esplicita di passaggi; per dimostrare che è impossibile serve un invariante che lo escluda. Trovare l'uno o l'altro può richiedere molta inventiva.

## Che cosa resta {#bilancio}

Il controllo esaustivo è una dimostrazione, ma il numero dei casi raddoppia a ogni segnale. L'induzione dimostra una formula già indovinata e lavora sui naturali. L'ordine di grandezza del costo vale per i problemi grandi e nasconde costanti che, nei problemi piccoli, decidono. Le serie formali conservano conteggi e tacciono sui valori numerici. Gli argomenti di conteggio provano l'esistenza senza fornire esempi. Un invariante dà condizioni necessarie, e la sufficienza richiede una costruzione. Nazzareno lascia nel programma della stazione la ricerca una per una, e scrive accanto il motivo.

## Domande di controllo {#controllo}

::: esercizio Dove si incrociano i costi [avanzato]
Una procedura costa $50\,\log_2N$, un'altra $N$. Per quali valori di $N$ conviene la seconda? Prova con $N=256$ e $N=512$.
>>> soluzione
Per $N=256$: $50\cdot8=400$ contro 256, conviene la seconda. Per $N=512$: $50\cdot9=450$ contro 512, conviene la prima. Il punto di incrocio è poco sotto 440.
:::

::: esercizio Cinquanta segnali [avanzato]
Quanto tempo richiede il controllo di tutte le combinazioni di cinquanta segnali, a un miliardo di controlli al secondo?
>>> soluzione
$2^{50}\approx1{,}13\cdot10^{15}$ combinazioni, cioè circa $1{,}13\cdot10^6$ secondi: circa tredici giorni.
:::

::: esercizio Una serie che converge per poco [avanzato]
I numeri di Catalan crescono quasi come $4^n$. Che cosa suggerisce questo sulla somma numerica di $C(z)$ per $z=0{,}2$ e per $z=0{,}3$?
>>> soluzione
I termini $C_nz^n$ si comportano quasi come $(4z)^n$: per $z=0{,}2$ come $0{,}8^n$, che diminuisce abbastanza in fretta perché la somma esista; per $z=0{,}3$ come $1{,}2^n$, che cresce, e la somma non esiste. La serie formale è la stessa in entrambi i casi.
:::
