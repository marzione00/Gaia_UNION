---
id: m08
titolo: I registri allagati dell'avamposto Armar
sottotitolo: Sei errori trovati nei registri di un avamposto abbandonato dopo una mareggiata, ciascuno con la correzione; una potenza scambiata per una funzione ripetuta, un criterio di arresto che dipende dalla scala, una varianza distrutta dalla cancellazione, un transitorio scambiato per disordine, un ciclo di Newton attribuito alle cifre e una derivata calcolata con un passo troppo piccolo
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: orbite e punti fissi; residuo ed errore in avanti; cancellazione numerica; arrotondamento e precisione finita; biforcazioni; metodo di Newton e convergenza quadratica
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Orbite, punti fissi e costruzione a ragnatela», «Biforcazioni e limiti dell'esplorazione numerica», «Un residuo piccolo può nascondere un errore grande», «La cancellazione fra numeri quasi uguali», «La tangente come algoritmo e le sue ipotesi» e «Numeri duali: il valore e la sua variazione nello stesso calcolo», ed esercizio svolto B.09; i registri e gli errori sono di fantasia
---
## Quaderni salvati dall'acqua {#avamposto}

L'avamposto Armar fu abbandonato dopo che una mareggiata ne aveva allagato i piani bassi; la salsedine corrose gli impianti, e ripararli non convenne. Gli strumenti sono rimasti al loro posto, coperti dalla polvere dell'altopiano vulcanico. Nei piani alti si sono conservati alcuni quaderni di calcolo, e Benvenuta Lazzarotto ottiene dalla colonia {{colonia}} il permesso di consultarli. Romualdo Pezzimenti accompagna la classe per accendere i vecchi calcolatori. Benvenuta propone di cercare gli errori, capirne l'origine e correggerli, ricordando che chi scriveva lavorava in fretta, in un luogo esposto alle tempeste.

## Primo errore: una potenza al posto di una ripetizione {#potenza}

Una pagina studia una popolazione di piccoli crostacei della laguna con il modello $f(x)=2{,}5\,x(1-x)$. Per prevedere la popolazione dopo tre generazioni, partendo da 0,2, il ricercatore ha scritto $[f(0{,}2)]^3=0{,}4^3=0{,}064$ e ha annotato un crollo imminente. Ma la popolazione dopo tre generazioni è $f(f(f(0{,}2)))$, la funzione ripetuta tre volte. I valori corretti sono 0,4, poi 0,6, poi 0,6: la popolazione si avvicina all'equilibrio $1-1/2{,}5=0{,}6$.

Soravi, studente che viene dal {{villaggio}}, osserva che la notazione $f^3$ si presta all'equivoco. Benvenuta conferma: nei testi sulle iterazioni $f^3$ indica la composizione, mentre per la potenza si scrive $[f(x)]^3$. Conviene dichiarare sempre quale delle due si intende.

## Secondo errore: un residuo che dipende dalla scala {#residuo}

Un programma dell'avamposto cercava la profondità di equilibrio di una boa di misura risolvendo un'equazione scritta in unità molto piccole, con coefficienti dell'ordine di $10^{-8}$. Il programma si fermava quando il valore della funzione scendeva sotto $10^{-6}$. Il registro riporta una profondità di 3,4 metri, mentre la profondità vera era di circa 2,1.

Benvenuta riconosce il problema del capitolo sulla precisione: con coefficienti di $10^{-8}$, anche un errore di un metro produce un residuo di circa $10^{-8}$, sotto la soglia. Il criterio confrontava il residuo con una soglia fissa, e dipendeva quindi dalla scala in cui l'equazione era stata scritta. La correzione richiede di trasformare il residuo in una stima dell'errore dividendolo per un limite inferiore della pendenza, oppure di fermarsi quando la differenza fra due iterati, moltiplicata per un fattore noto, scende sotto la precisione desiderata.

## Terzo errore: una varianza nulla {#varianza}

Un quaderno riporta quattro letture di un barometro, 1000,12, 1000,15, 1000,11 e 1000,14 millibar, e ne calcola la varianza con la formula «media dei quadrati meno quadrato della media», su un calcolatore che conserva sei cifre. La media dei quadrati e il quadrato della media risultano entrambi circa $1{,}00026\cdot10^6$, e la differenza calcolata è zero. Il ricercatore ha concluso che lo strumento era perfettamente stabile.

La varianza vera, calcolata con gli scarti dalla media 1000,13, vale $0{,}00025$ millibar quadrati. La formula usata sottrae due numeri enormi e quasi uguali, e le cifre che contengono la varianza erano già state eliminate dall'arrotondamento. Romualdo mostra la correzione: sottrarre prima la media dalle letture, ottenendo $-0{,}01$, $0{,}02$, $-0{,}02$ e $0{,}01$, e poi fare la media dei quadrati di questi numeri piccoli, che non subisce cancellazione.

## Quarto errore: un transitorio scambiato per disordine {#transitorio}

Per studiare il modello logistico con fertilità 3,2, un ricercatore aveva disegnato soltanto le prime venti generazioni a partire da una popolazione quasi nulla, e aveva scritto: «comportamento irregolare, popolazione imprevedibile». Benvenuta rifà il calcolo: dopo qualche decina di generazioni la popolazione si stabilizza in un ciclo di periodo due, fra circa 0,513 e 0,800, e il moltiplicatore del ciclo, $0{,}16$, garantisce che sia attrattivo.

I diagrammi di biforcazione si costruiscono scartando un lungo tratto iniziale delle orbite, proprio per eliminare il transitorio. Soravi aggiunge che il ricercatore avrebbe potuto calcolare il moltiplicatore: un risultato algebrico avrebbe corretto l'impressione del disegno. Benvenuta ricorda anche il limite opposto: un disegno con molti punti sovrapposti non basta a dimostrare che un'orbita sia periodica.

## Quinto errore: un ciclo attribuito alle cifre {#ciclo}

Per trovare una radice del polinomio $x^3-2x+2$, un quaderno applica il metodo di Newton partendo da zero e ottiene 1, poi di nuovo 0, poi 1. Il ricercatore ha ripetuto il calcolo con più cifre, convinto di un problema di arrotondamento, e ha ottenuto la stessa alternanza. Il calcolo è esatto: da $0$ si ha $f(0)=2$ e $f'(0)=-2$, quindi il passo porta a 1; da 1 si ha $f(1)=1$ e $f'(1)=1$, e il passo riporta a 0. L'orbita del metodo è un ciclo di periodo due.

Benvenuta spiega che Newton è una funzione da iterare, con la propria dinamica: le sue orbite possono convergere, ciclare o allontanarsi. La correzione consiste nel cambiare il punto iniziale. Partendo da $-2$, dove il polinomio vale $-2$ e quindi la radice reale, unica, sta fra $-2$ e $-1$, il metodo converge in pochi passi a circa $-1{,}769$.

## Sesto errore: un passo troppo piccolo {#passo}

L'ultimo quaderno calcola derivate con il rapporto $\frac{f(x+h)-f(x)}h$ su un calcolatore a dieci cifre, convinto che un passo $h$ più piccolo dia sempre un risultato migliore. Per $f(x)=x^2$ in $x=1$, con $h=10^{-3}$ si ottiene 2,001; con $h=10^{-6}$ si ottiene 2,000000, perché il quadrato di $h$ cade oltre la decima cifra; con $h=10^{-12}$ si ottiene zero, perché $1+10^{-12}$ arrotondato a dieci cifre vale 1.

Romualdo scrive le due fonti di errore. Il rapporto differisce dalla derivata per un errore di troncamento proporzionale a $h$; ma se ciascun valore di $f$ porta un errore di arrotondamento $\eta$, il quoziente aggiunge un errore fino a $2\eta/h$, che cresce quando $h$ diminuisce. La somma $h+2\eta/h$ è minima per un passo intermedio, dell'ordine della radice quadrata della precisione. I numeri duali evitano il problema calcolando la derivata insieme al valore, senza alcuna sottrazione.

## Da dove vengono gli errori {#origine}

Soravi divide gli errori in due gruppi. Il primo, il quarto e il quinto riguardano la dinamica dell'iterazione: confondere una ripetizione con una potenza, scambiare un transitorio per un comportamento stabile, attribuire alle cifre un ciclo che appartiene all'algoritmo. Il secondo, il terzo e il sesto riguardano l'aritmetica finita: un residuo letto senza la scala, una sottrazione fra numeri quasi uguali, un passo così piccolo da finire sotto la precisione. Benvenuta conclude che in ogni caso il rimedio passa da una garanzia esplicita, algebrica o numerica, invece che dall'impressione dei numeri sullo schermo.

Romualdo propone di trasformare la lettura dei quaderni in una lista di controlli per i programmi della colonia: dichiarare se un esponente indica una ripetizione o una potenza; fermare un'iterazione con un criterio legato all'errore e alla scala del problema; sottrarre la media prima di calcolare una varianza; scartare un lungo transitorio prima di descrivere il comportamento di un modello; cambiare punto iniziale quando Newton cicla; scegliere il passo di un rapporto incrementale in base alla precisione, oppure usare i numeri duali. La classe aggiunge la lista alla bacheca della sala centrale.

## Domande di controllo {#controllo}

::: esercizio Due generazioni [base]
Con $f(x)=2{,}5\,x(1-x)$ e $x_0=0{,}3$, calcola $f^2(0{,}3)$ e $[f(0{,}3)]^2$.
>>> soluzione
$f(0{,}3)=2{,}5\cdot0{,}3\cdot0{,}7=0{,}525$, e $f^2(0{,}3)=f(0{,}525)=2{,}5\cdot0{,}525\cdot0{,}475\approx0{,}623$. Invece $[f(0{,}3)]^2=0{,}525^2\approx0{,}276$.
:::

::: esercizio La varianza con gli scarti [base]
Calcola la varianza delle letture 500,3, 500,5 e 500,4 sottraendo prima la media.
>>> soluzione
La media è 500,4 e gli scarti sono $-0{,}1$, $0{,}1$ e $0$. La varianza è $\frac{0{,}01+0{,}01+0}3\approx0{,}0067$.
:::

::: esercizio Il passo migliore [medio]
Se ogni valore della funzione porta un errore di arrotondamento $\eta=10^{-10}$, per quale $h$ è minima la somma $h+2\eta/h$? Quanto vale?
>>> soluzione
Derivando, $1-2\eta/h^2=0$ dà $h=\sqrt{2\eta}\approx1{,}4\cdot10^{-5}$, e la somma vale $2\sqrt{2\eta}\approx2{,}8\cdot10^{-5}$.
:::

::: esercizio Newton da un punto migliore [medio]
Esegui un passo di Newton per $x^3-2x+2$ partendo da $x_0=-2$.
>>> soluzione
$f(-2)=-8+4+2=-2$ e $f'(-2)=12-2=10$, quindi $x_1=-2+\frac2{10}=-1{,}8$. La radice reale è circa $-1{,}769$.
:::
