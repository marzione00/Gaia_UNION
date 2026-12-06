---
id: m05
titolo: Il galleggiante della miniera Marri
sottotitolo: Laboratorio sulla radice cubica che fissa il raggio di un galleggiante sferico, calcolata con tre procedimenti; la bisezione che guadagna un bit a ogni passo, un'iterazione di punto fisso che converge linearmente e il metodo di Newton che converge quadraticamente, con la misura dell'ordine di convergenza dalle tabelle degli errori e il limite imposto dalle cifre del calcolatore
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: metodo di Newton e convergenza quadratica; contrazioni e stime dell'errore; arrotondamento e precisione finita; residuo ed errore in avanti; intervalli certificati
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Un intero intervallo che si contrae», «La tangente come algoritmo e le sue ipotesi» e «Newton per la radice quadrata: una prova completa», ed esercizio svolto B.07; il galleggiante e le misure sono di fantasia
---
## Un galleggiante per la draga {#galleggiante}

Nella miniera Marri cinque persone estraggono minerale dai fondali costieri, a meno di un chilometro dalla colonia {{colonia}}. Il minerale viene aspirato da una draga sostenuta da galleggianti sferici d'acciaio. Con una gravità di 1,30 volte quella terrestre ogni carico pesa di più che sulla Terra, e anche la spinta dell'acqua cresce nella stessa proporzione, perché dipende dal peso del liquido spostato. Ezio Marangon, responsabile della miniera, deve far costruire un nuovo galleggiante che sposti un volume di 2,5 metri cubi, e chiede alla classe di Benvenuta Lazzarotto di calcolarne il raggio.

Dalla formula del volume della sfera, $V=\frac43\pi r^3$, si ricava $r^3=3V/(4\pi)\approx0{,}59683$. Il raggio è la radice cubica di questo numero. Benvenuta divide la classe in tre gruppi, ciascuno con un procedimento diverso, e chiede a ogni gruppo di registrare l'errore a ogni passo.

## Il materiale e il metodo {#metodo}

Il numero da cui estrarre la radice è $c\approx0{,}59683$, e il valore di riferimento, calcolato da Romualdo Pezzimenti con molte cifre, è $r\approx0{,}8419452$. Il primo gruppo usa la bisezione sull'intervallo $[0,1]$: si calcola il cubo del punto medio, si conserva la metà dell'intervallo in cui il cubo attraversa $c$ e si ripete. Il secondo gruppo usa l'iterazione $x_{n+1}=x_n-(x_n^3-c)/3$, che corregge il valore con una pendenza fissa, quella della funzione $x^3$ nel punto 1. Il terzo gruppo usa il metodo di Newton per $x^3-c$, cioè
$$x_{n+1}=x_n-\frac{x_n^3-c}{3x_n^2}=\frac13\left(2x_n+\frac c{x_n^2}\right).$$
Il secondo e il terzo gruppo partono da $x_0=1$. Ogni gruppo lavora con un calcolatore che conserva dieci cifre.

## Le misure {#misure}

Dopo dieci passi il gruppo della bisezione ha ristretto l'intervallo a $[0{,}841797;0{,}842773]$, largo $2^{-10}\approx0{,}001$. Il punto medio dista dalla radice circa tre decimillesimi. Ogni passo dimezza l'intervallo e quindi guadagna un bit, cioè circa un terzo di cifra decimale: per dieci cifre servirebbero più di trenta passi. Il gruppo nota però un vantaggio che manca agli altri due procedimenti. A ogni passo l'intervallo contiene sicuramente la radice, perché il cubo è una funzione continua e crescente e cambia segno rispetto a $c$ ai due estremi. Il costo di un passo è un solo cubo, mentre un passo di Newton richiede un quadrato, una divisione e qualche somma; la differenza di costo per passo è piccola rispetto alla differenza nel numero di passi.

Il secondo e il terzo gruppo riportano gli errori nella tabella seguente.

| passo | errore con pendenza fissa | errore con Newton |
|---|---|---|
| 1 | 0,0237 | 0,0237 |
| 2 | 0,0064 | 0,00064 |
| 3 | 0,0018 | 0,00000049 |
| 4 | 0,00053 | 0,0000000000003 |
| 5 | 0,00015 | sotto la precisione |

Soravi, studente che viene dal {{villaggio}}, nota che al primo passo i due gruppi hanno ottenuto lo stesso numero. Benvenuta spiega il motivo: partendo da 1, la pendenza usata da Newton, $3x_0^2$, coincide con la pendenza fissa del secondo procedimento. Poi le strade si separano.

## L'ordine di convergenza {#ordine}

Per il secondo gruppo il rapporto fra due errori consecutivi si stabilizza intorno a 0,29: ogni passo moltiplica l'errore per lo stesso fattore. Benvenuta lo prevede: l'iterazione è $g(x)=x-(x^3-c)/3$, con derivata $1-x^2$, che nella radice vale $1-r^2\approx0{,}291$. È una contrazione vicino alla radice, con convergenza lineare: ogni passo guadagna circa mezza cifra decimale, perché $\log_{10}(1/0{,}29)\approx0{,}54$.

Per il terzo gruppo il rapporto fra errori consecutivi crolla, mentre il rapporto fra un errore e il quadrato del precedente si stabilizza: 1,14, poi 1,19, poi 1,19. Benvenuta ricorda la stima del metodo di Newton per una radice semplice: l'errore successivo è circa $\frac{f''(r)}{2f'(r)}$ volte il quadrato dell'errore presente, e per $f(x)=x^3-c$ questo fattore vale $\frac{6r}{2\cdot3r^2}=\frac1r\approx1{,}19$. È la convergenza quadratica: le cifre corrette passano da una a tre, poi a sei, poi a dodici. Dopo quattro passi l'errore è sceso sotto quello che il calcolatore può rappresentare.

Ezio chiede quale metodo scegliere. Benvenuta mette a confronto le garanzie. La bisezione è lenta, ma il suo intervallo racchiude sempre la radice e certifica l'errore a ogni passo. Newton è rapidissimo vicino alla radice, ma la sua stima è locale: un valore iniziale lontano o una derivata quasi nulla possono portarlo fuori strada. Una strategia prudente usa qualche passo di bisezione per avvicinarsi e poi passa a Newton, controllando alla fine il risultato con un intervallo.

## Certificare il raggio {#certificato}

Il valore finale del terzo gruppo è $\tilde r=0{,}8419451505$. Per certificarlo senza fidarsi delle cifre sullo schermo, Benvenuta fa calcolare i cubi di due numeri vicini, arrotondati in modo da racchiudere la radice: $0{,}84194515^3$ è minore di $c$ e $0{,}84194516^3$ è maggiore. Poiché il cubo è una funzione crescente, la radice sta fra i due valori, e il raggio è noto con un errore inferiore a un centesimo di micrometro. Ezio sorride: l'officina lavora l'acciaio al decimo di millimetro, e per il galleggiante bastavano quattro cifre, cioè due passi di Newton.

## Il limite delle cifre {#cifre}

Romualdo propone un ultimo esperimento: ripetere Newton con un calcolatore che conserva soltanto quattro cifre significative. Gli iterati sono 0,8657, poi 0,8423, poi 0,8420, e da lì restano fermi. L'errore resta di circa cinque centomillesimi, alla risoluzione della quarta cifra: è il limite fissato dall'arrotondamento, e altri passi lo lasciano invariato. Soravi osserva che la stima della convergenza quadratica descrive l'algoritmo esatto, e che in un calcolatore vale soltanto finché l'errore resta più grande della precisione delle operazioni.

Benvenuta aggiunge un'osservazione sul residuo. Con quattro cifre i cubi di 0,8419 e di 0,8420 risultano 0,5967 e 0,5970, uno sotto e uno sopra il valore di $c$ arrotondato, 0,5968: la radice sta fra i due numeri, e quell'aritmetica non può dire di più. Anche il residuo, calcolato con operazioni arrotondate, porta un proprio errore, e un residuo calcolato molto piccolo indica soltanto che l'errore sta sotto la risoluzione del calcolo.

## Che cosa resta {#bilancio}

Il laboratorio mostra tre velocità diverse per lo stesso problema. La bisezione guadagna un bit a ogni passo e certifica sempre il risultato; un'iterazione di punto fisso converge con il fattore dato dalla derivata nella radice; Newton raddoppia le cifre a ogni passo vicino a una radice semplice. Le tabelle degli errori permettono di riconoscere l'ordine di convergenza misurando i rapporti fra errori consecutivi, e la precisione del calcolatore fissa un limite che nessun metodo supera.

## Domande di controllo {#controllo}

::: esercizio Passi di bisezione [base]
Quanti passi di bisezione sull'intervallo $[0,1]$ servono per un errore inferiore a un milionesimo?
>>> soluzione
L'intervallo dopo $n$ passi è largo $2^{-n}$, e il punto medio sbaglia al massimo di $2^{-n-1}$. Serve $2^{n+1}>10^6$, cioè $n\ge19$.
:::

::: esercizio Un passo di Newton [base]
Esegui un passo di Newton per $x^3-2$ partendo da $x_0=1$, con frazioni esatte.
>>> soluzione
$x_1=\frac13\left(2+\frac21\right)=\frac43$.
:::

::: esercizio Il fattore lineare [medio]
L'iterazione $x_{n+1}=x_n-(x_n^3-c)/3$ è usata per $c=8$, con radice 2. Converge partendo vicino a 2? Perché?
>>> soluzione
La derivata dell'iterazione è $1-x^2$, che in 2 vale $-3$. Il valore assoluto supera 1, e il punto fisso 2 è repulsivo: l'iterazione con pendenza fissa funziona soltanto se la pendenza scelta è abbastanza vicina a quella vera.
:::

::: esercizio Un passo da un buon punto di partenza [medio]
Per la radice cubica di $0{,}6$, esegui un passo di Newton partendo da $0{,}84$ e confronta con il valore vero, circa $0{,}8434327$.
>>> soluzione
$x_1=\frac13\left(2\cdot0{,}84+\frac{0{,}6}{0{,}84^2}\right)\approx\frac13(1{,}68+0{,}85034)\approx0{,}843447$. L'errore iniziale era circa $0{,}0034$, quello dopo il passo circa $0{,}000014$: circa il quadrato del primo, moltiplicato per $1/0{,}84\approx1{,}2$.
:::
