---
id: m09
titolo: Dalle tabelle di scavo a Bolzano
sottotitolo: Nel campo da cui partì la ricerca del sito della colonia, la storia di come si è imparato a restringere una radice; le tabelle paleobabilonesi per i problemi di scavo, la cubica di Leonardo Pisano risolta con sei cifre sessagesimali, il procedimento cifra per cifra di Stevin e le dimostrazioni di Bolzano e di Cauchy
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: tabulazione e cambi di segno; approssimazioni di radici irrazionali; teorema degli zeri; continuità come ipotesi; intervallo che contiene la radice; confronto fra metodi
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafo «Esistenza e unicità sono risultati distinti»; tavoletta MS 3048 della collezione Schøyen (Larsa, XIX secolo a.C.); Leonardo Pisano, Flos (circa 1225); Simon Stevin, Appendice algébraique (1594); Bernard Bolzano, Rein analytischer Beweis (Praga, 1817); Augustin-Louis Cauchy, Cours d'analyse (1821), Nota III
---
## Restringere la zona {#zona}

Del Campo della prima spedizione restano gli scafi dei moduli, deformati e sepolti a metà dalla polvere. Trentanove anni fa undici persone vissero qui per alcuni mesi con un compito preciso: scegliere dove costruire la colonia {{colonia}}. Nerina Orlandini racconta alla classe come procedettero. Le prime ricognizioni esclusero intere regioni, troppo esposte o troppo lontane dall'acqua; ogni campagna di misure restringeva la zona candidata, finché ne rimase una abbastanza piccola da poterci tracciare i moduli. Iacopo Testoni riconosce il procedimento: è lo stesso con cui si chiude una radice in un intervallo sempre più corto. Nerina propone di vedere da dove viene.

## Le tabelle di scavo {#tabelle}

Gli scribi paleobabilonesi risolvevano alcuni problemi di terzo grado con tabelle già calcolate. Una tavoletta della collezione Schøyen, la MS 3048, scritta probabilmente a Larsa nel XIX secolo prima della nostra era, elenca i prodotti $n(n+1)(n+2)$ per $n$ da 1 a 30: alla sesta riga, per esempio, compare $6\cdot7\cdot8=336$. Problemi dello stesso tipo, di solito sul volume di uno scavo con lati legati fra loro, compaiono su altre tavolette dello stesso periodo. Chi doveva risolverne uno lo riduceva alla forma della tabella e cercava la riga con il numero giusto.

Iacopo osserva che una tabella così funziona soltanto quando la soluzione è un intero, o quando il problema è stato costruito apposta per averla intera. Nerina conferma: la tabella trova la riga esatta, oppure mostra fra quali due righe cade il numero cercato. Quel secondo uso, la soluzione compresa fra due valori tabulati, è il primo passo di ogni metodo per localizzare una radice.

## La cubica di Leonardo {#leonardo}

Intorno al 1225 Leonardo Pisano, noto come Fibonacci, scrisse un breve trattato, il Flos, in cui affrontava un problema che gli era stato proposto: trovare un numero $x$ con $x^3+2x^2+10x=20$. Leonardo dimostrò per prima cosa che la soluzione non poteva essere un numero intero né una frazione, e neppure una delle grandezze irrazionali classificate da Euclide. Poi diede un'approssimazione in cifre sessagesimali: 1;22,7,42,33,4,40, cioè
$$1+\frac{22}{60}+\frac{7}{60^2}+\frac{42}{60^3}+\frac{33}{60^4}+\frac{4}{60^5}+\frac{40}{60^6}.$$
L'ultima cifra corretta sarebbe 38, e l'errore relativo dell'approssimazione è dell'ordine di un miliardesimo. Leonardo non spiegò come ci fosse arrivato.

Nerina invita la classe a ripetere il calcolo in base dieci, con il metodo della tabella. Per $f(x)=x^3+2x^2+10x-20$ si ha $f(1)=-7$ e $f(2)=16$: la radice sta fra 1 e 2. Fra i decimi, $f(1{,}3)\approx-1{,}42$ e $f(1{,}4)\approx0{,}66$; fra i centesimi, $f(1{,}36)\approx-0{,}185$ e $f(1{,}37)\approx0{,}025$. La radice è circa 1,368, e la funzione è crescente, quindi la radice positiva è unica. Il valore di Leonardo, convertito in decimali, è 1,3688081.

## Cifra per cifra: Stevin {#stevin}

Nel 1594 Simon Stevin, ingegnere e matematico di Bruges che lavorava nei Paesi Bassi, pubblicò un opuscolo di poche pagine, l'Appendice algébraique. Vi descriveva un procedimento per approssimare una radice di un'equazione polinomiale: si cerca fra quali interi i due membri dell'equazione si scambiano l'ordine, poi fra quali decimi, poi fra quali centesimi, e così via. Era il metodo appena usato dalla classe, reso sistematico, e faceva a meno di qualunque formula risolutiva. Nove anni prima, nel 1585, Stevin aveva pubblicato De Thiende, il libretto che diffuse in Europa l'uso delle frazioni decimali: il procedimento cifra per cifra ne era un'applicazione naturale.

Iacopo conta i calcoli. Per trovare una cifra decimale, Stevin prova fino a nove valori. La bisezione, che a ogni passo divide l'intervallo in due invece che in dieci, guadagna una cifra decimale ogni tre o quattro passi, perché $2^{10}=1024$ è appena più di $10^3$: dieci passi danno tre cifre. Nerina aggiunge che con calcoli a mano la scelta di Stevin era ragionevole, perché le cifre decimali si leggono direttamente, mentre i punti medi della bisezione hanno sempre più cifre.

## La domanda che nessuno aveva fatto {#domanda}

Per secoli i calcolatori diedero per scontato che, se un'espressione è negativa in un punto e positiva in un altro, in mezzo debba annullarsi. Lo davano per scontato perché per i polinomi è vero, e perché il disegno della curva lo suggerisce. Nel 1817 Bernard Bolzano, sacerdote e matematico di Praga, pubblicò un lavoro il cui titolo enuncia proprio questo: fra due valori che danno risultati di segno opposto sta almeno una radice reale dell'equazione. Bolzano voleva dimostrarlo senza ricorrere a considerazioni geometriche, partendo soltanto da una definizione precisa di funzione continua.

Quattro anni dopo Augustin-Louis Cauchy, nella Nota III del Cours d'analyse, diede una dimostrazione diversa, più vicina ai metodi di calcolo: divideva l'intervallo in parti uguali, ne sceglieva una con estremi di segno opposto e ripeteva la divisione, ottenendo due successioni di estremi che si avvicinano a uno stesso numero. Il procedimento di Stevin, con dieci parti per volta, diventava così una dimostrazione. Restava un punto da chiarire, l'esistenza del numero a cui si avvicinano gli estremi, che fu precisato nella seconda metà dell'Ottocento con la costruzione rigorosa dei numeri reali.

## La radice come successione di cifre {#cifre}

Iacopo osserva che il procedimento di Stevin produce una successione di intervalli: $[1;2]$, poi $[1{,}3;1{,}4]$, poi $[1{,}36;1{,}37]$, poi $[1{,}368;1{,}369]$, ciascuno dentro il precedente e dieci volte più corto. Gli estremi sinistri, 1, 1,3, 1,36, 1,368, sono le approssimazioni per difetto della radice, e crescono; gli estremi destri sono le approssimazioni per eccesso, e diminuiscono. La radice è l'unico numero che sta in tutti gli intervalli.

Per una radice irrazionale la successione non termina mai, e le cifre decimali non si ripetono con un periodo. Dire che la radice della cubica di Leonardo «è» 1,3688081078… significa proprio questo: è il numero individuato da quella catena infinita di intervalli. Nerina fa notare che l'idea, chiara nei calcoli di Stevin, aspettò quasi tre secoli per diventare una definizione dei numeri reali, e che la domanda di Bolzano, se il numero individuato dagli intervalli esista davvero, è la stessa domanda.

## Che cosa resta {#bilancio}

Le tabelle babilonesi trovavano le soluzioni intere e indicavano fra quali valori cadevano le altre. Leonardo mostrò che una radice può sfuggire a ogni espressione esatta conosciuta e calcolarsi comunque con grande precisione. Stevin rese sistematica la ricerca cifra per cifra. Bolzano e Cauchy mostrarono che il procedimento poggia su un'ipotesi, la continuità, e su una proprietà dei numeri reali. La spedizione, conclude Nerina, scelse il sito della colonia con lo stesso metodo: escludere la parte che non poteva contenere la risposta e misurare di nuovo il resto.

## Domande di controllo {#controllo}

::: esercizio La riga della tabella [base]
Usa i prodotti $n(n+1)(n+2)$ per trovare l'intero $n$ con $n(n+1)(n+2)=990$.
>>> soluzione
$8\cdot9\cdot10=720$, $9\cdot10\cdot11=990$: $n=9$.
:::

::: esercizio Fra due righe [base]
Fra quali righe della stessa tabella cade il numero 1500? Che cosa dice questo sulla soluzione di $n(n+1)(n+2)=1500$?
>>> soluzione
$10\cdot11\cdot12=1320$ e $11\cdot12\cdot13=1716$: la soluzione sta fra 10 e 11 e non è intera.
:::

::: esercizio I millesimi di Leonardo [base]
Calcola $f(1{,}368)$ e $f(1{,}369)$ per $f(x)=x^3+2x^2+10x-20$ e decidi la terza cifra decimale della radice.
>>> soluzione
$f(1{,}368)\approx-0{,}017$ e $f(1{,}369)\approx0{,}004$: la radice sta fra 1,368 e 1,369, e la terza cifra è 8.
:::
