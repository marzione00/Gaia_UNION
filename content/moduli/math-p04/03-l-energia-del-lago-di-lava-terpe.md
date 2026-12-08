---
id: m03
titolo: L'energia del Lacus ignis Terpe
sottotitolo: Capitolo di approfondimento sull'accumulazione, a partire da un lago di lava che irradia e si ricopre di crosta; le somme di rettangoli e l'integrale di Riemann, i volumi calcolati per sezioni, il teorema fondamentale del calcolo, la sostituzione e l'integrazione per parti, e le equazioni differenziali che descrivono una crosta che si ispessisce e una superficie che si raffredda
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: raro:lava
concetti: somme di Riemann e integrale; teorema fondamentale del calcolo; sostituzione e integrazione per parti; equazioni differenziali del primo ordine; equazioni separabili, esistenza e unicità; esponenziale e legge di composizione
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Rettangoli, sezioni e integrale di Riemann», «Il teorema fondamentale e le primitive» e «Quando l'incognita è una funzione del tempo», e problemi AV-P04.06, AV-P04.07 e AV-P04.09; legge di Stefan–Boltzmann; crescita di una crosta per conduzione del calore proporzionale alla radice quadrata del tempo; le costanti dei modelli sono di fantasia
---
## Un lago che irradia {#lago}

Il Lacus ignis Terpe occupa il fondo di un cratere a pozzo profondo una decina di metri, ed è largo poco più di cinquanta. La sua superficie si raffredda in placche di crosta scura, che la convezione della lava sottostante spinge, spezza e fa sprofondare; nelle fratture fra una placca e l'altra la lava resta incandescente. Un lago così resta liquido per anni soltanto se il magma continua a salire e a ridiscendere nel condotto che lo alimenta. Olimpia Sbaraglia, la vulcanologa dell'Excubitorium Lolo, lo osserva da anni, e porta alla classe di Gilberta Mazzocchi una domanda: quanta energia perde il lago, e come cambia questa perdita quando una frattura si apre e poi si richiude?

A circa 1130 gradi, cioè circa 1403 kelvin, un metro quadrato di lava scoperta irradia, per la legge di Stefan–Boltzmann, circa 218 kW, quasi venticinque volte la potenza che la luce della stella porta su un metro quadrato del pianeta. Se la potenza restasse costante, l'energia irradiata sarebbe il prodotto della potenza per il tempo. Ma una frattura appena aperta si ricopre presto di crosta, e la sua potenza cala minuto dopo minuto. Per sommare una grandezza che varia serve un'operazione nuova.

## Rettangoli sotto una curva {#somme}

Gilberta parte da un caso in cui il risultato si può controllare: l'area sotto la parabola $y=x^2$ fra 0 e 1. Si divide l'intervallo in $n$ parti uguali e si costruiscono due famiglie di rettangoli. Quelli inferiori hanno per altezza il valore della funzione nell'estremo sinistro di ogni parte, quelli superiori il valore nell'estremo destro. Poiché la funzione cresce, i primi stanno sotto la curva e i secondi la ricoprono:
$$L_n=\frac1n\sum_{k=0}^{n-1}\Bigl(\frac kn\Bigr)^2,\qquad U_n=\frac1n\sum_{k=1}^{n}\Bigl(\frac kn\Bigr)^2.$$
La differenza fra le due somme è esattamente $1/n$, perché tutti i termini intermedi compaiono in entrambe e restano soltanto l'ultimo rettangolo superiore e il primo inferiore. Usando la formula per la somma dei primi $n$ quadrati, che si dimostra per induzione, si trova
$$U_n=\frac13+\frac1{2n}+\frac1{6n^2},$$
che tende a $\tfrac13$, e così anche $L_n$. L'area è stretta fra due successioni con lo stesso limite: vale $\tfrac13$. Ninfa Bellagamba nota che con dieci parti l'incertezza è un decimo, con mille un millesimo: la tolleranza si sceglie prima, e il numero di parti dopo.

In generale, per una funzione limitata su $[a,b]$ si divide l'intervallo in parti, si sceglie un punto in ciascuna, e si sommano i prodotti fra il valore della funzione in quel punto e la lunghezza della parte. Se queste somme di Riemann si avvicinano a uno stesso numero quando la parte più lunga diventa sempre più corta, comunque si scelgano partizioni e punti, la funzione è integrabile e quel numero si indica con $\int_a^b f(x)\,dx$. Le funzioni continue su un intervallo chiuso e limitato sono integrabili. L'integrale tiene conto del segno: dove la funzione è negativa i rettangoli contano negativamente. Le unità accompagnano l'operazione: integrando una potenza in watt rispetto a un tempo in secondi, ogni termine è un'energia in joule.

## Volumi per sezioni {#sezioni}

Prima di tornare all'energia, Olimpia chiede quanto volume conterrebbe il cratere se la lava si ritirasse. Gilberta usa il principio di Cavalieri: un solido si divide in strati sottili, e ogni strato è approssimato da un prisma con base uguale alla sezione e altezza uguale allo spessore. Il volume è l'integrale dell'area delle sezioni. Con un raggio di 27 m e una profondità di 11 m, la forma conta molto. Un pozzo cilindrico, con sezioni tutte uguali, conterrebbe circa 25 200 m³. Un cratere a forma di cono, con sezioni di raggio proporzionale alla distanza dal fondo e area proporzionale al suo quadrato, ne conterrebbe un terzo, circa 8 400 m³: è il fattore $\tfrac13$ della parabola, che ritorna perché l'area delle sezioni cresce come un quadrato. Una forma a scodella, con area delle sezioni proporzionale alla distanza dal fondo, ne conterrebbe la metà, circa 12 600 m³. Olimpia conclude che, per stimare il volume del cratere, misurare il profilo delle pareti conta più che misurarne la profondità con precisione.

## Accumulare e derivare {#fondamentale}

Gilberta definisce la funzione di accumulazione $A(x)=\int_a^x f(t)\,dt$, l'area accumulata da $a$ fino a $x$. Per un piccolo incremento $h$, la differenza $A(x+h)-A(x)$ è l'area di una striscia sottile sotto la curva fra $x$ e $x+h$; divisa per $h$, dà l'altezza media della striscia, che per la continuità di $f$ tende a $f(x)$. È la prima parte del teorema fondamentale del calcolo:
$$A'(x)=f(x).$$
La velocità con cui cresce l'area accumulata è il valore della funzione nel punto in cui si sta accumulando.

Una primitiva di $f$ è una funzione $F$ con $F'=f$. Due primitive sullo stesso intervallo differiscono per una costante, perché la loro differenza ha derivata nulla; poiché anche $A$ è una primitiva, segue la seconda parte del teorema:
$$\int_a^b f(x)\,dx=F(b)-F(a).$$
Per la parabola, $x^3/3$ è una primitiva di $x^2$, e l'integrale fra 0 e 1 vale $\tfrac13$, lo stesso numero ottenuto con i rettangoli. Ninfa osserva che due strade molto diverse, una somma di infiniti rettangoli sempre più sottili e una semplice differenza di due valori, arrivano allo stesso risultato, e che proprio questo è il contenuto del teorema.

## L'energia di una frattura {#frattura}

Ora Olimpia può rispondere alla sua domanda. Quando una frattura si apre, la sua superficie incandescente irradia all'inizio 218 kW per metro quadrato; mentre la crosta si forma la potenza cala, e un modello semplice, adattato alle sue misure, la descrive come $P(t)=P_0\,e^{-t/\tau}$, con $P_0=218$ kW e un tempo caratteristico $\tau$ di circa tre minuti. L'energia irradiata da un metro quadrato nei primi $T$ secondi è
$$E=\int_0^T P_0\,e^{-t/\tau}\,dt=P_0\,\tau\,\bigl(1-e^{-T/\tau}\bigr),$$
perché $-\tau e^{-t/\tau}$ è una primitiva di $e^{-t/\tau}$. Con $\tau=180$ s, in dieci minuti la frattura irradia circa 38 MJ per metro quadrato; aspettando per sempre, al più $P_0\,\tau\approx39$ MJ. Ninfa chiede come possa un'accumulazione senza fine avere un risultato finito. Gilberta risponde che l'integrale su un intervallo illimitato si definisce come limite degli integrali su intervalli sempre più lunghi, e qui il limite esiste perché la potenza cala abbastanza in fretta; per una potenza che calasse come $1/t$, l'integrale crescerebbe come il logaritmo del tempo, senza limite.

Le regole di derivazione suggeriscono due tecniche di integrazione. Dalla regola della catena nasce la sostituzione: per esempio $\int_0^1 2x\,e^{x^2}dx=e-1$, perché $e^{x^2}$ ha derivata $2x\,e^{x^2}$. Dalla regola del prodotto nasce l'integrazione per parti: $\int_0^1 x\,e^x dx=\bigl[x\,e^x\bigr]_0^1-\int_0^1 e^x dx=1$. Gilberta raccomanda di controllare ogni primitiva derivandola, la verifica più semplice e più sicura.

## Una crosta che si ispessisce {#equazioni}

Olimpia passa a un'altra domanda: con quale rapidità si ispessisce la crosta di una placca? Il calore della lava sottostante attraversa la crosta per conduzione, e il flusso è tanto più piccolo quanto più la crosta è spessa. La lava che si solidifica alla base è proporzionale al calore che riesce a uscire, e quindi la velocità di crescita dello spessore $h$ è inversamente proporzionale allo spessore stesso:
$$h'(t)=\frac{k}{h(t)}.$$
È un'equazione differenziale: l'incognita è una funzione, e la legge lega la funzione alla sua derivata. Gilberta la risolve separando le variabili: $h\,h'=k$, e il primo membro è la derivata di $h^2/2$. Quindi $h^2=h_0^2+2kt$. Partendo da uno spessore nullo, $h(t)=\sqrt{2kt}$: lo spessore cresce come la radice quadrata del tempo. Con la costante del modello di Olimpia, $k=2$ cm² al minuto, dopo un'ora la crosta ha circa 15 cm di spessore, dopo quattro ore circa 31 cm. Per raddoppiare lo spessore serve un tempo quattro volte più lungo. Ninfa verifica la soluzione derivandola: la derivata di $\sqrt{2kt}$ è $k/\sqrt{2kt}=k/h$.

La crescita delle placche del lago ha un termine: diventano pesanti, si spezzano e affondano, e la superficie ricomincia. Olimpia aggiunge che la legge della radice quadrata vale per molti fenomeni in cui una grandezza cresce per diffusione del calore o della materia.

## Esistenza, unicità e limiti {#unicita}

Per la superficie di una placca appena formata Olimpia usa un'altra legge: la temperatura $y$ si avvicina a quella di equilibrio $b$ con una velocità proporzionale alla distanza, $y'=-k\,(y-b)$. La soluzione con temperatura iniziale $y_0$ è $y(t)=b+(y_0-b)\,e^{-kt}$. Gilberta dimostra che è l'unica: per una soluzione qualunque, la derivata di $e^{kt}\,(y-b)$ vale $e^{kt}\bigl(y'+k\,(y-b)\bigr)=0$, quindi quel prodotto è costante, e il suo valore iniziale fissa la soluzione. La dimostrazione evita di dividere per $y-b$, e così non perde la soluzione costante $y=b$.

L'esistenza e l'unicità, però, vanno dimostrate caso per caso. L'equazione $y'=y^2$ con $y(0)=1$ ha la soluzione $y=1/(1-t)$, che diverge quando $t$ si avvicina a 1: una soluzione unica può smettere di esistere in un tempo finito. L'equazione $y'=2\sqrt{|y|}$ con $y(0)=0$ ha invece infinite soluzioni: la funzione sempre nulla, e ogni funzione che resta nulla fino a un istante $a$ e poi vale $(t-a)^2$. Un teorema garantisce una sola soluzione, almeno per un po' di tempo, quando la legge varia in modo abbastanza regolare rispetto a $y$; la radice quadrata vicino a zero cresce troppo in fretta per soddisfare quella condizione. Ninfa conclude che una formula trovata con un calcolo va sempre confrontata con l'intervallo di tempo in cui ha senso.

## Domande di controllo {#controllo}

::: esercizio Accumulo con segno [base]
Sia $A(x)=\int_0^x(2t-1)\,dt$ per $0\le x\le1$. Calcola $A$, la sua derivata e il suo minimo.
>>> soluzione
$A(x)=x^2-x$, $A'(x)=2x-1$. Il minimo è in $x=\tfrac12$, dove $A=-\tfrac14$. Agli estremi $A(0)=A(1)=0$: le parti negativa e positiva si compensano.
:::

::: esercizio Sostituzione e parti [medio]
Calcola $\int_0^1 2x\cos(x^2)\,dx$ e $\int_0^1 x\,e^{2x}dx$, verificando le primitive.
>>> soluzione
Il primo vale $\sin1\approx0{,}841$, perché $\sin(x^2)$ ha derivata $2x\cos(x^2)$. Per il secondo, una primitiva è $\tfrac{x}{2}e^{2x}-\tfrac14e^{2x}$, la cui derivata è $x\,e^{2x}$; il valore è $\tfrac{e^2}{4}+\tfrac14\approx2{,}10$.
:::

::: esercizio Una soluzione perduta [avanzato]
Risolvi $y'=-2y^2$ con $y(0)=1$ e trova una soluzione che si perderebbe dividendo per $y^2$.
>>> soluzione
Separando, $-1/y=-2t-1$, cioè $y=1/(1+2t)$, definita per $t>-\tfrac12$. La funzione sempre nulla risolve l'equazione, e dividendo per $y^2$ si perderebbe.
:::

::: esercizio La crosta in un giorno [medio]
Con il modello $h=\sqrt{2kt}$ e $k=2$ cm² al minuto, quanto è spessa la crosta dopo un giorno? Quanto tempo serve per arrivare a un metro?
>>> soluzione
Un giorno sono 1440 minuti: $h=\sqrt{5760}\approx76$ cm. Per $h=100$ cm serve $t=h^2/(2k)=10\,000/4=2500$ minuti, quasi 42 ore.
:::
