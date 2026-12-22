---
id: m02
titolo: La distributività fa i conti
sottotitolo: Capitolo di campo presso una stazione meteorologica automatica, dove un tecnico deve calcolare a mano le aree di pannelli e cornici, per vedere come la proprietà distributiva genera il prodotto di due polinomi, da dove vengono i prodotti notevoli e come il triangolo di Tartaglia dà le potenze di un binomio
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:stazione
concetti: proprietà distributiva; operazioni fra monomi e polinomi; prodotti notevoli; triangolo di Tartaglia e potenze di un binomio; identità e verifica per sviluppo
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafo «La distributività genera i prodotti»; B. Pascal, Traité du triangle arithmétique, Parigi, 1665; N. Tartaglia, General trattato di numeri et misure, Venezia, 1556
c-te: Teq-273.15
c-gh: Tc-te
c-fr: (1.2+0.2)^2-1.2^2
c-fr2: 4*1.2*0.1+4*0.1^2
---
## Una calcolatrice guasta {#stazione}

La Statio tempestatum Paar lavora da sola su un isolotto a nord della laguna, e i tecnici di {{colonia}} la visitano una volta al mese. Registra una temperatura media al suolo di {{Tc|0}} °C e una pressione di {{pBar|2}} bar; l'effetto serra di un'atmosfera così densa alza la temperatura di circa {{gh|0}} gradi rispetto a quella di equilibrio radiativo, che sarebbe intorno a {{te|0}} °C. Questa volta Ermanno Castelvetro vi accompagna Lucilla Arcangeli, che deve scrivere una relazione per la scuola. Il compito è sostituire i pannelli solari danneggiati dall'ultima tempesta e rifare le cornici di protezione.

La calcolatrice del kit di manutenzione ha preso acqua e non si accende. Ermanno resta tranquillo: per i conti della giornata bastano carta, matita e una proprietà che Lucilla conosce dalle elementari.

## Dalla distributività al prodotto di polinomi {#distributiva}

La proprietà distributiva dice che moltiplicare un numero per una somma equivale a moltiplicarlo per ciascun addendo e sommare: $a(b+c)=ab+ac$. Applicata due volte, dà la regola per moltiplicare due polinomi: si moltiplica ogni termine del primo per ogni termine del secondo, poi si riducono i termini simili. Per esempio
$$(x+2)(x+3)=x(x+3)+2(x+3)=x^2+3x+2x+6=x^2+5x+6.$$
I prodotti parziali sono quattro, perché ciascuno dei due polinomi ha due termini. Un pannello rettangolare di lati $x+2$ e $x+3$ si divide in quattro rettangoli più piccoli: un quadrato $x$ per $x$, due rettangoli $x$ per 3 e $x$ per 2, e un rettangolino 2 per 3. La somma delle quattro aree è proprio $x^2+3x+2x+6$. Il disegno vale per lunghezze positive, ma l'uguaglianza algebrica vale per ogni numero reale $x$, perché la proprietà distributiva vale per tutti i numeri.

Il numero dei prodotti parziali cresce con il numero dei termini: un trinomio per un trinomio ne dà nove. Conviene allora organizzare il calcolo in una tabella, con i termini di un polinomio sulle righe e quelli dell'altro sulle colonne, e riempire ogni casella con il prodotto corrispondente. Il grado del prodotto è la somma dei gradi dei fattori: $(2x^2-x+1)(x^3+4)$ è di quinto grado, perché il termine di grado massimo è $2x^2\cdot x^3=2x^5$, e nessun altro prodotto parziale lo può cancellare.

## Il quadrato di un binomio {#quadrato}

Le cornici dei pannelli della stazione sono quadrate: un pannello quadrato di lato $a$ è circondato da una cornice larga $b$ su due lati, e il tutto forma un quadrato di lato $a+b$. L'area totale è
$$(a+b)^2=(a+b)(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2.$$
Il termine $2ab$ conta i due rettangoli della cornice, ciascuno di area $ab$, e il quadratino $b^2$ è l'angolo. Dimenticare il doppio prodotto è l'errore algebrico più diffuso, e un solo esempio basta a smascherarlo: $(1+1)^2=4$, mentre $1^2+1^2=2$. Il quadrato di una differenza si ottiene sostituendo $b$ con $-b$:
$$(a-b)^2=a^2-2ab+b^2.$$

Con queste formule Ermanno calcola a mente i quadrati che gli servono. Un'area di $103^2$ centimetri quadrati diventa $(100+3)^2=10\,000+600+9=10\,609$; un'area di $98^2$ diventa $(100-2)^2=10\,000-400+4=9604$. Lucilla controlla con la moltiplicazione in colonna e trova gli stessi numeri, in un tempo tre volte più lungo. Il metodo funziona perché 100 è un numero di cui si conosce il quadrato senza calcoli, e lo stesso vale per qualsiasi decina.

::: figura calcolo-math-c02
{"w":420,"h":330,"items":[{"t":"poly","pts":[[90,40],[265,40],[265,215],[90,215]],"c":"body","close":1,"w":2},{"t":"text","p":[177.5,133.5],"s":"a²","c":"ax","size":20,"a":"middle","i":true},{"t":"poly","pts":[[265,40],[345,40],[345,215],[265,215]],"c":"force","close":1,"w":2},{"t":"text","p":[305.0,133.5],"s":"ab","c":"ax","size":20,"a":"middle","i":true},{"t":"poly","pts":[[90,215],[265,215],[265,295],[90,295]],"c":"force","close":1,"w":2},{"t":"text","p":[177.5,261.0],"s":"ab","c":"ax","size":20,"a":"middle","i":true},{"t":"poly","pts":[[265,215],[345,215],[345,295],[265,295]],"c":"force3","close":1,"w":2},{"t":"text","p":[305.0,261.0],"s":"b²","c":"ax","size":17,"a":"middle","i":true},{"t":"text","p":[177.5,28],"s":"a","c":"muted","size":17,"a":"middle","i":true},{"t":"text","p":[72,132.5],"s":"a","c":"muted","size":17,"a":"middle","i":true},{"t":"text","p":[305.0,28],"s":"b","c":"muted","size":17,"a":"middle","i":true},{"t":"text","p":[72,260.0],"s":"b","c":"muted","size":17,"a":"middle","i":true},{"t":"text","p":[217.5,321],"s":"(a + b)² = a² + 2ab + b²","c":"ax","size":15,"a":"middle"}]}
---
Il quadrato di lato $a+b$ si divide in un quadrato $a^2$, due rettangoli $ab$ e un quadrato $b^2$. Le due regioni $ab$ sono il doppio prodotto.
:::

## Somma per differenza {#differenza}

Un altro prodotto ricorre spesso:
$$(a+b)(a-b)=a^2-ab+ab-b^2=a^2-b^2.$$
I due prodotti misti si cancellano, e resta la differenza dei quadrati. Ermanno ne fa un uso astuto: $49\cdot51=(50-1)(50+1)=2500-1=2499$, e $97\cdot103=(100-3)(100+3)=10\,000-9=9991$. La regola funziona ogni volta che due numeri sono simmetrici rispetto a un numero di cui si conosce facilmente il quadrato.

Il prodotto ha anche un'interpretazione geometrica, per $a>b>0$. Da un quadrato di lato $a$ si toglie un quadratino di lato $b$ in un angolo; la figura che resta si taglia in due rettangoli, che, ricomposti, formano un rettangolo di lati $a+b$ e $a-b$. Le aree coincidono, ed è la stessa identità letta con le forbici.

## Prodotti notevoli travestiti {#travestiti}

Nei calcoli reali i prodotti notevoli raramente si presentano con le lettere $a$ e $b$. Il quadrato $(3x-2y)^2$ è il quadrato di una differenza con $a=3x$ e $b=2y$, e vale $9x^2-12xy+4y^2$: il doppio prodotto è $2\cdot3x\cdot2y$, e chi lo calcola come $2\cdot3\cdot2$ dimentica le lettere. Il prodotto $(x^2-3)(x^2+3)$ è una somma per una differenza con $a=x^2$, e vale $x^4-9$. Il quadrato di un trinomio si ricava come quadrato di un binomio in cui uno dei due termini è a sua volta una somma: posto $a+b=s$, si ha $(s+c)^2=s^2+2sc+c^2$, e sviluppando
$$(a+b+c)^2=a^2+b^2+c^2+2ab+2ac+2bc.$$
I doppi prodotti sono tre, uno per ogni coppia di termini. Riconoscere la struttura prima di cominciare risparmia righe di calcolo e riduce gli errori di segno, perché si sviluppa una formula nota invece di moltiplicare termine per termine.

## Il cubo di un binomio e il triangolo {#cubo}

Per i serbatoi cubici della stazione serve il cubo di un binomio. Moltiplicando il quadrato per un altro fattore $a+b$:
$$(a+b)^3=(a^2+2ab+b^2)(a+b)=a^3+3a^2b+3ab^2+b^3.$$
Sostituendo $b$ con $-b$ si ottiene il cubo di una differenza, $(a-b)^3=a^3-3a^2b+3ab^2-b^3$, con i segni che si alternano: le potenze dispari di $-b$ sono negative, quelle pari positive. Un serbatoio cubico di lato 2 m con pareti spesse 0,1 m ha un volume interno di $(2-0{,}2)^3$ metri cubi, e la formula permette di calcolarlo come $8-2{,}4+0{,}24-0{,}008=5{,}832$.\n\nI coefficienti 1, 3, 3, 1 hanno una regolarità che si vede meglio scrivendo in colonna i coefficienti delle potenze successive:

| $n$ | coefficienti di $(a+b)^n$ |
|---|---|
| 0 | 1 |
| 1 | 1 1 |
| 2 | 1 2 1 |
| 3 | 1 3 3 1 |
| 4 | 1 4 6 4 1 |
| 5 | 1 5 10 10 5 1 |

Ogni riga comincia e finisce con 1, e ogni numero interno è la somma dei due numeri sopra di esso nella riga precedente: il 6 della quarta riga nasce da $3+3$, il 10 della quinta da $4+6$. La ragione è la distributività: moltiplicando $(a+b)^3$ per $a+b$, il termine $a^2b^2$ si ottiene in due modi, da $3a^2b\cdot b$ e da $3ab^2\cdot a$, e i due coefficienti si sommano.

In Italia la tabella si chiama triangolo di Tartaglia, dal matematico bresciano Niccolò Fontana, detto Tartaglia, che la pubblicò nel General trattato di numeri et misure del 1556. In Francia e nei paesi di lingua inglese si chiama triangolo di Pascal, dal Traité du triangle arithmétique di Blaise Pascal, uscito nel 1665. La tabella era però nota molto prima in Persia, in Cina e in India: un matematico cinese, Yang Hui, la illustrò nel 1261, e la tradizione cinese la attribuisce a un autore ancora precedente. Il capitolo sulla combinatoria spiegherà il significato dei suoi numeri, che contano i modi di scegliere alcuni oggetti in un gruppo.

Con il triangolo si scrive subito $(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4$, e si calcola $11^4=(10+1)^4=10\,000+4000+600+40+1=14\,641$. Lucilla nota che le cifre di $11^4$ sono proprio i numeri della quarta riga.

## L'area di una cornice {#cornice}

Il primo conto vero della giornata riguarda le cornici. Ogni pannello quadrato misura 1,2 m di lato e va circondato da una cornice larga 0,1 m su tutti e quattro i lati. Il quadrato esterno ha quindi lato $1{,}2+2\cdot0{,}1=1{,}4$ m, e l'area della cornice è la differenza fra il quadrato esterno e il pannello:
$$1{,}4^2-1{,}2^2\approx{{fr|2}}\ \text{m}^2.$$
Ermanno preferisce una formula generale. Con lato del pannello $a$ e larghezza della cornice $b$, l'area della cornice è
$$(a+2b)^2-a^2=a^2+4ab+4b^2-a^2=4ab+4b^2.$$
Il termine $4ab$ conta le quattro strisce lungo i lati, il termine $4b^2$ i quattro quadratini negli angoli. Con $a=1{,}2$ e $b=0{,}1$ si ritrova $0{,}48+0{,}04$, cioè circa {{fr2|2}} metri quadrati. La formula mostra anche che, se si raddoppia la larghezza della cornice, l'area cresce più del doppio, perché il termine $4b^2$ quadruplica. Per le ventiquattro cornici della stazione Lucilla moltiplica per 24 e ottiene il materiale da ordinare al magazzino.

## Identità e verifica {#verifica}

Un'uguaglianza fra due espressioni che vale per ogni valore delle lettere si chiama identità. I prodotti notevoli sono identità, e lo si dimostra sviluppando un membro fino a ottenere l'altro. Sostituire un numero è un controllo utile ma incompleto. L'uguaglianza falsa $(x+1)^2=x^2+1$ è vera per $x=0$, e un controllo fatto soltanto con lo zero non la smentirebbe; con $x=1$ invece dà $4=2$, e cade. Un'uguaglianza vera per un valore può essere falsa per gli altri; un'identità richiede lo sviluppo, oppure un argomento che valga per ogni valore.

Ermanno ha una regola per i controlli numerici: mai usare 0 o 1, che rendono uguali troppe espressioni diverse, perché $0^n=0$ e $1^n=1$ per ogni $n$. Meglio un numero come 2 o 3, che fa emergere i coefficienti.

## Che cosa resta {#bilancio}

A fine giornata Lucilla ha compilato una tabella dei pannelli e delle cornici con una quindicina di aree, tutte calcolate a mano. Nella relazione scrive che la distributività genera ogni prodotto di polinomi, che i prodotti notevoli sono casi particolari da riconoscere a colpo d'occhio, e che il triangolo di Tartaglia dà i coefficienti di qualsiasi potenza di un binomio. Aggiunge una frase di Ermanno: le formule servono a risparmiare tempo soltanto a chi sa da dove vengono, perché solo lui si accorge quando una di esse viene usata male. Prima di ripartire, Ermanno lascia nella stazione un foglio plastificato con i prodotti notevoli e le prime sei righe del triangolo, appeso accanto al quadro elettrico, per il prossimo tecnico che troverà la calcolatrice bagnata. Lucilla aggiunge a matita, in fondo al foglio, il controllo numerico con il 2.

## Domande di controllo {#controllo}

::: esercizio Sviluppare con ordine [medio]
Sviluppa $(2x-3)(x^2+x-4)$ e indica il grado del risultato.
>>> soluzione
I sei prodotti parziali sono $2x^3$, $2x^2$, $-8x$, $-3x^2$, $-3x$, $12$. Riducendo: $2x^3-x^2-11x+12$, di terzo grado. Il controllo con $x=2$ dà a sinistra $1\cdot2=2$ e a destra $16-4-22+12=2$.
:::

::: esercizio Prodotti notevoli a mente [medio]
Calcola a mente $61^2$, $39^2$ e $62\cdot58$, scrivendo il prodotto notevole usato.
>>> soluzione
$61^2=(60+1)^2=3600+120+1=3721$; $39^2=(40-1)^2=1600-80+1=1521$; $62\cdot58=(60+2)(60-2)=3600-4=3596$.
:::

::: esercizio La quinta riga [medio]
Usa il triangolo per sviluppare $(x-1)^5$.
>>> soluzione
I coefficienti sono 1, 5, 10, 10, 5, 1, con segni alterni perché $b=-1$: $x^5-5x^4+10x^3-10x^2+5x-1$. Il controllo con $x=2$ dà a sinistra 1 e a destra $32-80+80-40+10-1=1$.
:::
