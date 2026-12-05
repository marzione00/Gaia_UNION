---
id: m07
titolo: Tre prove sotto l'arco di Osfen
sottotitolo: All'ombra di un arco di roccia, tre dimostrazioni sulle funzioni: una funzione strettamente monotona è iniettiva e ha un'inversa monotona nello stesso verso, la composizione di funzioni iniettive è iniettiva, e fra i rettangoli con lo stesso perimetro il quadrato ha l'area massima
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: crescita e decrescenza; iniettività e suriettività; funzione inversa; composizione di funzioni; massimi e minimi; ottimizzazione con vincoli
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Crescita, simmetrie e trasformazioni», «Massimi e minimi: punti e valori», «Iniettività, suriettività e possibilità di invertire», «Comporre funzioni e controllare gli ingressi» e «Area del rettangolo a perimetro fissato»
---
## L'arco e la gravità {#arco}

L'Arco di Osfen è largo 29 metri e alto 17. Il peso della roccia comprime l'arco lungo la sua curva, e lo sforzo cresce con la densità della roccia, con la gravità e con le dimensioni. Per questo, su un pianeta con una gravità di {{gRel|2}} volte quella terrestre, un arco della stessa roccia e della stessa forma regge soltanto se è circa {{gRel|2}} volte più piccolo del suo gemello terrestre più grande possibile.

Benedetta Marangoni porta la classe sotto l'arco e scrive sulla lavagna portatile una funzione: la dimensione massima di un arco in funzione della gravità, $L(g)=L_0\,g_0/g$, dove $L_0$ è la dimensione massima sulla Terra e $g_0$ la gravità terrestre. Tobia Ranuzzi osserva che la funzione è strettamente decrescente: più gravità, archi più piccoli. Benedetta chiede se due pianeti con gravità diverse possano avere lo stesso limite per gli archi, e da qui partono le tre prove della giornata.

## Prima prova: monotonia e inversa {#monotonia}

**Enunciato.** Una funzione strettamente crescente su un insieme è iniettiva. La sua inversa, definita sull'immagine, è anch'essa strettamente crescente. Lo stesso vale, con il verso opposto, per le funzioni strettamente decrescenti.

**Dimostrazione.** Siano $x_1\neq x_2$ due ingressi; senza perdere generalità $x_1<x_2$. Per la crescita stretta $f(x_1)<f(x_2)$, quindi le uscite sono diverse, e la funzione è iniettiva. Per l'inversa, siano $y_1<y_2$ due valori dell'immagine, con $y_1=f(x_1)$ e $y_2=f(x_2)$. Se fosse $x_1\ge x_2$, la crescita darebbe $f(x_1)\ge f(x_2)$, cioè $y_1\ge y_2$, contro l'ipotesi. Quindi $x_1<x_2$, cioè $f^{-1}(y_1)<f^{-1}(y_2)$: l'inversa è strettamente crescente. Per le funzioni decrescenti il ragionamento è identico, con le disuguaglianze fra le uscite rovesciate.

Applicata all'arco, la prova risponde alla domanda di Benedetta: due gravità diverse danno due limiti diversi, e dal limite si risale alla gravità con l'inversa, $g=g_0L_0/L$, anch'essa decrescente. Tobia aggiunge un'osservazione: il viceversa è falso. La funzione $1/x$ sull'insieme dei reali diversi da zero è iniettiva, perché $1/x_1=1/x_2$ implica $x_1=x_2$, e tuttavia manca di monotonia sull'intero dominio, perché $-1<1$ e $1/(-1)<1/1$, mentre $1<2$ e $1/1>1/2$. L'iniettività segue dalla monotonia stretta, e la monotonia stretta richiede qualcosa in più.

## Seconda prova: composizioni iniettive {#composizione}

**Enunciato.** Se $f$ e $g$ sono iniettive, e la composizione $g\circ f$ è definita, allora $g\circ f$ è iniettiva.

**Dimostrazione.** Supponiamo $g(f(x_1))=g(f(x_2))$. Poiché $g$ è iniettiva, uscite uguali di $g$ provengono da ingressi uguali: $f(x_1)=f(x_2)$. Poiché $f$ è iniettiva, la stessa ragione dà $x_1=x_2$. Uscite uguali della composizione provengono quindi da ingressi uguali, che è la definizione di iniettività.

Benedetta chiede alla classe un esempio dal laboratorio della sorgente: la distanza dal centro diventa temperatura, e la temperatura diventa resistenza del sensore. Entrambe le funzioni sono strettamente monotone, la prima decrescente e la seconda crescente, quindi iniettive, e la composizione dà una resistenza diversa per ogni distanza. Tobia nota anche il verso: una funzione decrescente seguita da una crescente dà una composizione decrescente, perché se $x_1<x_2$ allora $f(x_1)>f(x_2)$ e quindi $g(f(x_1))>g(f(x_2))$. Due funzioni decrescenti, una dopo l'altra, danno invece una composizione crescente.

La prova va letta con attenzione nel verso opposto. Se $g\circ f$ è iniettiva, la funzione $f$ deve esserlo, perché due ingressi con la stessa uscita di $f$ avrebbero la stessa uscita anche nella composizione; la funzione $g$, invece, può essere priva di iniettività fuori dall'immagine di $f$. Con $f(x)=\sqrt x$ e $g(x)=x^2$, la composizione $g(f(x))=x$ su $[0;+\infty)$ è iniettiva, mentre $g$ su tutti i reali ha $g(2)=g(-2)$.

## Terza prova: il quadrato e il perimetro {#quadrato}

Il geologo della colonia vuole delimitare sotto l'arco un'area rettangolare per gli strumenti, con 40 metri di corda. Quale rettangolo racchiude l'area massima?

**Enunciato.** Fra i rettangoli con perimetro $2p$, il quadrato di lato $p/2$ ha l'area massima, pari a $p^2/4$, e nessun altro rettangolo la raggiunge.

**Dimostrazione.** Se un lato misura $x$, l'altro misura $p-x$, con $0<x<p$ perché i lati sono positivi. L'area è $A(x)=x(p-x)=px-x^2$. Completando il quadrato,
$$A(x)=\frac{p^2}4-\left(x-\frac p2\right)^2.$$
Il quadrato di un numero reale è maggiore o uguale a zero, quindi $A(x)\le p^2/4$ per ogni $x$ del dominio. L'uguaglianza vale soltanto quando $x-p/2=0$, cioè $x=p/2$, e allora anche l'altro lato misura $p/2$: il rettangolo è un quadrato.

Con 40 metri di corda, $p=20$: il quadrato ha lato 10 metri e area 100 metri quadrati. Un rettangolo di 12 per 8 metri racchiude 96 metri quadrati, e la formula prevede proprio $100-2^2=96$. La dimostrazione usa soltanto il completamento del quadrato e il segno di un quadrato, senza derivate, e fornisce insieme il valore massimo e il punto in cui viene raggiunto.

Tobia nota anche l'immagine: sui lati positivi l'area assume tutti i valori dell'intervallo $(0;100]$, e lo zero resta escluso, perché un rettangolo con entrambi i lati positivi ha area positiva. Ogni area minore di 100 si ottiene con due rettangoli, uno il ruotato dell'altro, e la funzione $A$ ha quindi due ingressi per ogni uscita minore del massimo.

## Una conseguenza: l'inversa di una composizione {#corollario}

Dalle prove della giornata Benedetta ricava un'ultima regola. Se $f$ e $g$ sono biettive, anche $g\circ f$ lo è, e la sua inversa è $f^{-1}\circ g^{-1}$: si annullano le operazioni nell'ordine opposto a quello in cui sono state fatte. La verifica è una catena di composizioni:
$$\big(f^{-1}\circ g^{-1}\big)\big(g(f(x))\big)=f^{-1}\big(g^{-1}(g(f(x)))\big)=f^{-1}(f(x))=x.$$
Tobia riconosce la regola nella conversione delle temperature. Per passare dai gradi Celsius ai Fahrenheit si moltiplica per 1,8 e poi si aggiunge 32: $F=g(f(C))$, con $f(C)=1{,}8\,C$ e $g(u)=u+32$. Per tornare indietro si toglie prima 32 e poi si divide per 1,8, cioè $C=f^{-1}(g^{-1}(F))=(F-32)/1{,}8$. Chi divide prima e sottrae dopo ottiene un risultato sbagliato: da 50 gradi Fahrenheit ricaverebbe $50/1{,}8-32\approx-4{,}2$ al posto di 10.

## Che cosa resta {#bilancio}

Una funzione strettamente monotona è iniettiva, e la sua inversa conserva il verso; il viceversa è falso, come mostra il reciproco. La composizione di funzioni iniettive è iniettiva, e i versi di crescita si combinano come i segni di un prodotto. Il massimo dell'area a perimetro fissato si dimostra completando il quadrato, che dà insieme il valore massimo, il punto in cui si raggiunge e l'unicità. L'inversa di una composizione annulla le operazioni nell'ordine opposto. Il geologo pianta i quattro paletti del quadrato sotto l'arco, a dieci metri l'uno dall'altro.

## Domande di controllo {#controllo}

::: esercizio Una funzione decrescente [avanzato]
Dimostra che $f(x)=5-2x$ è strettamente decrescente su $\mathbb R$, e ricava che è iniettiva. Scrivi l'inversa e verifica che è decrescente.
>>> soluzione
Se $x_1<x_2$, allora $-2x_1>-2x_2$ e $5-2x_1>5-2x_2$: decrescente, quindi iniettiva. Da $y=5-2x$ si ottiene $f^{-1}(y)=(5-y)/2$, con coefficiente $-\tfrac12$ negativo: decrescente.
:::

::: esercizio Il recinto contro una parete [avanzato]
Con 40 metri di corda si recinta un rettangolo appoggiato a una parete di roccia, che non va recintata. Quale rettangolo ha area massima?
>>> soluzione
Con due lati di lunghezza $x$ perpendicolari alla parete, il terzo lato misura $40-2x$, e l'area è $A(x)=x(40-2x)=200-2(x-10)^2$. Il massimo è 200 metri quadrati per $x=10$: un rettangolo di 10 per 20 metri, con il lato lungo parallelo alla parete.
:::

::: esercizio Il verso di una composizione [avanzato]
Con $f(x)=-x$ e $g(x)=x^3$, stabilisci se $g\circ f$ è crescente o decrescente, prima con il ragionamento sui versi e poi con la formula.
>>> soluzione
$f$ è decrescente e $g$ crescente, quindi $g\circ f$ è decrescente. Infatti $g(f(x))=(-x)^3=-x^3$, che decresce su tutto $\mathbb R$.
:::
