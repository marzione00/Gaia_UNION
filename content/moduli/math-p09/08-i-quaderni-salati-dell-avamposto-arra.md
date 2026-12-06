---
id: m08
titolo: I quaderni salati dell'avamposto Arra
sottotitolo: Sei errori trovati nei quaderni di un avamposto abbandonato, ciascuno con la correzione; un angolo di diffrazione dimezzato due volte, un prodotto di polinomi che si avvolge su sé stesso, una marea lentissima che non esisteva, una macchia che si allarga troppo in fretta, un fattore dimenticato nell'identità di Parseval e una simulazione che esplode
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: legge di Bragg; convoluzione e prodotto di polinomi; campionamento e aliasing; cammino casuale e diffusione; ricostruzione e identità di Parseval; schema esplicito e condizione di stabilità
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «La stessa energia in coordinate diverse», «Moltiplicare polinomi attraverso le frequenze», «Misure regolari e frequenze indistinguibili», «Un cammino casuale e il passaggio al continuo», «Conservare la quantità mentre diminuiscono i contrasti» e «Dalla differenza di cammino alla legge di Bragg»; i quaderni e gli errori sono di fantasia
---
## Strumenti coperti di sale {#avamposto}

L'avamposto Arra fu abbandonato dopo che uno sciame di meteoroidi aveva forato due dei suoi moduli: l'aria rada del pianeta frena poco i corpi piccoli, e riparare i moduli sarebbe costato più che costruire un avamposto nuovo. Gli strumenti sono rimasti al loro posto, coperti dalla polvere della salina vicina, che il vento deposita in uno strato bianco. Gelsomina Rapisarda ottiene dalla colonia {{colonia}} il permesso di recuperare i quaderni dei ricercatori, e Arduino Tamburrini accompagna la classe per controllare gli strumenti. Nei quaderni si trovano misure di diffrazione, calcoli con le frequenze e simulazioni della diffusione del sale. Gelsomina propone di cercare gli errori, capirne l'origine e correggerli.

## Primo errore: l'angolo sbagliato {#bragg}

Un quaderno riporta la diffrazione dei cristalli di sale della salina, con raggi X di lunghezza d'onda 0,154 nanometri. Il primo picco intenso compare sullo strumento a 31,7 gradi, e il ricercatore ha scritto $2d\sin(31{,}7^\circ)=0{,}154$, ottenendo $d\approx0{,}147$ nanometri. Gelsomina riconosce l'errore più comune della diffrazione: lo strumento misura l'angolo fra il raggio incidente e quello diffuso, che vale $2\theta$, mentre la legge di Bragg usa l'angolo $\theta$ fra il raggio e i piani. Con $\theta=15{,}85$ gradi si ottiene $d=0{,}154/(2\sin15{,}85^\circ)\approx0{,}282$ nanometri, la distanza fra i piani del sale da cucina che i manuali di mineralogia riportano. La correzione è dimezzare l'angolo prima di applicare la formula.

## Secondo errore: un prodotto che si avvolge {#avvolgimento}

Un altro quaderno moltiplica due polinomi di terzo grado con la trasformata discreta di Fourier, usando sequenze di quattro coefficienti. Il risultato ha soltanto quattro coefficienti, e quelli di grado basso sono troppo grandi. Gelsomina spiega che la trasformata calcola la convoluzione circolare: con quattro posizioni, i coefficienti di grado 4, 5 e 6 del prodotto ricadono su quelli di grado 0, 1 e 2. Il prodotto di due polinomi di terzo grado ha grado 6 e sette coefficienti, quindi servono sequenze di almeno sette posizioni, completate con zeri; conviene usarne otto, una potenza di due, per sfruttare l'algoritmo veloce.

## Terzo errore: una marea lentissima {#aliasing}

Un ricercatore misurava il livello della salamoia sotto la crosta della salina una volta ogni dieci ore, e nei dati di alcune settimane trovò un'oscillazione regolare con un periodo di circa 90 ore. Nel quaderno la chiamò «marea lenta» e propose che fosse prodotta da una combinazione dei moti delle due lune. Arduino controlla lo strumento e trova che la salamoia oscilla, per effetto di una delle lune, con un periodo vicino a nove ore. Gelsomina fa il conto: un'oscillazione di frequenza $1/9$ di ciclo all'ora, campionata a $1/10$ di campione all'ora, è indistinguibile da un'oscillazione di frequenza $1/9-1/10=1/90$, cioè di periodo 90 ore. La marea lenta era un travestimento. Per vedere un'oscillazione di nove ore servono più di due misure ogni nove ore, cioè almeno una misura ogni quattro ore e mezza.

## Quarto errore: una macchia troppo rapida {#diffusione}

Un quaderno studia una macchia di colorante iniettata nella salamoia. Dopo dieci minuti la macchia ha una deviazione standard di 2 millimetri, e il ricercatore prevede che arrivi a 6 millimetri dopo trenta minuti, ragionando in proporzione. Le misure successive mostrano che dopo trenta minuti la macchia è larga soltanto 3,5 millimetri circa. Gelsomina ricorda la legge della diffusione: a crescere in proporzione al tempo è la varianza, $2Dt$, e la larghezza cresce come la radice del tempo. Triplicando il tempo, la deviazione standard si moltiplica per $\sqrt3\approx1{,}7$, e passa da 2 a circa 3,5 millimetri. Per arrivare a 6 millimetri servono nove volte il tempo iniziale, novanta minuti.

## Quinto errore: un fattore dimenticato {#parseval}

Per controllare un programma che calcolava trasformate, un ricercatore aveva confrontato l'energia dei campioni con la somma dei quadrati dei coefficienti, trovando sempre un valore $N$ volte più grande, e aveva concluso che il programma sbagliava. Gelsomina mostra che il programma era corretto. Con la convenzione usata nel percorso, priva del fattore $1/N$ nella definizione, l'identità di Parseval è $\sum|x_j|^2=\frac1N\sum|X_k|^2$: il fattore $N$ è previsto dalla normalizzazione. Altri programmi distribuiscono il fattore in modo diverso, mettendo $1/N$ nella trasformata o $1/\sqrt N$ in entrambe le direzioni. Prima di confrontare due calcoli bisogna sapere quale convenzione ciascuno usa.

## Sesto errore: una simulazione che esplode {#schema}

L'ultimo quaderno contiene una simulazione della diffusione del sale nella salamoia, con lo schema esplicito su una griglia di passo un millimetro. Il ricercatore, per accorciare i tempi di calcolo, aveva raddoppiato il passo temporale, e la simulazione aveva prodotto concentrazioni negative e oscillazioni crescenti da un punto della griglia al successivo. Nel quaderno l'errore è attribuito a un guasto del calcolatore. Gelsomina ricalcola il rapporto $r=D\Delta t/(\Delta x)^2$: con il passo originale valeva 0,4, con quello raddoppiato 0,8, sopra il limite di stabilità $\frac12$. La componente alternata della griglia veniva moltiplicata per $1-4\cdot0{,}8=-2{,}2$ a ogni passo. Il calcolatore aveva eseguito esattamente le operazioni richieste; l'errore stava nel metodo.

## Da dove vengono gli errori {#origine}

Olindo Ceccarelli divide gli errori in due gruppi. Il primo, il quinto e il secondo nascono da convenzioni: un angolo misurato in un modo e usato in un altro, un fattore di normalizzazione, una convoluzione circolare scambiata per quella ordinaria. Il terzo, il quarto e il sesto nascono da scale ignorate: la frequenza di campionamento rispetto alle frequenze del segnale, la radice del tempo nella diffusione, il rapporto fra passo temporale e quadrato del passo spaziale. Gelsomina aggiunge che in ogni caso un controllo semplice avrebbe rivelato l'errore: un'unità di misura confrontata con un valore noto, un caso piccolo calcolato a mano, una frequenza di campionamento confrontata con il fenomeno. Arduino propone di trascrivere questi controlli in un foglio da tenere accanto agli strumenti della colonia: prima di ogni misura, la frequenza più alta attesa e la cadenza scelta; prima di ogni calcolo, la convenzione della trasformata e la lunghezza minima delle sequenze; prima di ogni simulazione, il valore di $r$. Olindo osserva che quasi tutti gli errori dei quaderni si sarebbero fermati alla prima riga.

## Domande di controllo {#controllo}

::: esercizio Il secondo picco del sale [base]
Con la distanza corretta di 0,282 nanometri e una lunghezza d'onda di 0,154 nanometri, a quale angolo $2\theta$ compare il secondo ordine?
>>> soluzione
$\sin\theta=2\cdot0{,}154/(2\cdot0{,}282)\approx0{,}546$, quindi $\theta\approx33{,}1$ gradi e $2\theta\approx66{,}2$ gradi.
:::

::: esercizio Una frequenza travestita [base]
Un'oscillazione con periodo di 6 ore viene misurata una volta ogni 5 ore. Quale periodo sembra avere?
>>> soluzione
La frequenza apparente è $1/5-1/6=1/30$ di ciclo all'ora: l'oscillazione sembra avere un periodo di 30 ore.
:::

::: esercizio Il passo massimo [medio]
Se con il passo temporale originale $r$ valeva 0,4, di quale fattore massimo si poteva allungare il passo restando stabili?
>>> soluzione
Serve $r\le\frac12$, quindi il passo si poteva allungare al massimo di un fattore $0{,}5/0{,}4=1{,}25$.
:::
