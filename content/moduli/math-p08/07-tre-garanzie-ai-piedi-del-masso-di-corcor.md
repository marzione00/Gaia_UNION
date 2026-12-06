---
id: m07
titolo: Tre garanzie ai piedi del masso di Corcor
sottotitolo: Tre dimostrazioni complete, con l'enunciato separato dalla prova; il teorema delle contrazioni con la stima a priori, la convergenza monotona e quadratica di Newton per la radice quadrata, e un disco del piano complesso in cui Newton per l'equazione z al cubo uguale a uno converge sicuramente
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:masso
concetti: contrazioni e stime dell'errore; orbite e punti fissi; metodo di Newton e convergenza quadratica; intervalli certificati; bacini di attrazione nel piano complesso
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Un intero intervallo che si contrae», «Newton per la radice quadrata: una prova completa» e «Tre radici e una trasformazione del piano complesso», e problema AV-P08.06; la sosta accanto al masso è di fantasia
---
## Un equilibrio che regge {#masso}

Il masso di Corcor pesa circa 395 tonnellate e sta in bilico su un piedistallo che il vento carico di sabbia ha consumato alla base. Resta in equilibrio finché la verticale del suo baricentro cade dentro l'appoggio; con una gravità di 1,30 volte quella terrestre il suo peso è di circa 5000 chilonewton, e la condizione di equilibrio non dipende dalla gravità. La classe di Benvenuta Lazzarotto si ferma accanto al masso durante un'uscita dalla colonia {{colonia}}. Soravi, studente che viene dal {{villaggio}}, osserva che il masso è come un punto fisso: piccole spinte lo fanno oscillare e tornare al suo posto, mentre una spinta troppo forte lo farebbe cadere. Benvenuta coglie l'occasione per completare tre dimostrazioni che nei capitoli erano rimaste allo stato di schizzo: ciascuna garantisce che un'iterazione converga, e dice quanto in fretta.

## Prima prova: il teorema delle contrazioni {#contrazioni}

**Enunciato.** Sia $I$ un intervallo chiuso e limitato e sia $g$ una funzione che manda $I$ in sé stesso, con $|g(x)-g(y)|\le q|x-y|$ per ogni $x,y$ in $I$ e un numero $0\le q<1$. Allora $g$ ha in $I$ un unico punto fisso $p$; per ogni $x_0$ in $I$ l'orbita $x_{n+1}=g(x_n)$ converge a $p$, e vale
$$|x_n-p|\le\frac{q^n}{1-q}|x_1-x_0|.$$

**Dimostrazione.** Applicando la condizione a due iterati consecutivi si ottiene $|x_{n+1}-x_n|\le q|x_n-x_{n-1}|$, e ripetendo, $|x_{n+1}-x_n|\le q^n|x_1-x_0|$. Per $m>n$, la disuguaglianza triangolare e la somma della serie geometrica danno
$$|x_m-x_n|\le\sum_{j=n}^{m-1}q^j|x_1-x_0|\le\frac{q^n}{1-q}|x_1-x_0|.$$
Il membro destro tende a zero quando $n$ cresce, quindi i termini avanzati della successione sono vicini fra loro quanto si vuole: la successione è di Cauchy. Per la completezza dei numeri reali converge a un numero $p$, che appartiene a $I$ perché l'intervallo è chiuso. La funzione $g$ è continua, perché sposta poco i punti vicini, e passando al limite in $x_{n+1}=g(x_n)$ si ottiene $p=g(p)$. Se $r$ fosse un altro punto fisso, si avrebbe $|p-r|=|g(p)-g(r)|\le q|p-r|$, possibile soltanto con $|p-r|=0$. Infine, facendo tendere $m$ all'infinito nella disuguaglianza precedente si ottiene la stima dell'enunciato.

Soravi chiede dove servano le due ipotesi su $I$. Benvenuta mostra due controesempi. La funzione $g(x)=x/2$ sull'intervallo aperto $(0,1]$ è una contrazione, ma il suo punto fisso, zero, sta fuori dall'intervallo: la chiusura garantisce che il limite resti dentro. La funzione $g(x)=x+1/x$ su $[1,+\infty)$ avvicina due punti qualunque, $|g(x)-g(y)|<|x-y|$, eppure è priva di punti fissi, perché manca un fattore $q$ uniforme minore di 1, e le orbite crescono senza limite.

Benvenuta ricava anche la stima a posteriori. Ripetendo il ragionamento a partire dall'iterato $x_{n-1}$, che svolge il ruolo di un nuovo punto iniziale, si ottiene $|x_n-p|\le\frac q{1-q}|x_n-x_{n-1}|$. Le due stime hanno usi diversi: la prima fissa il numero dei passi prima del calcolo, la seconda certifica il risultato con una differenza già osservata. Soravi torna al masso: il teorema garantisce un ritorno all'equilibrio da ogni punto dell'intervallo, mentre il masso torna al suo posto soltanto dopo spinte piccole. La garanzia del teorema è globale sull'intervallo perché l'ipotesi vale su tutto l'intervallo; per il masso, come per un punto fisso attrattivo qualunque, la riduzione delle perturbazioni vale soltanto vicino all'equilibrio.

## Seconda prova: Newton per la radice quadrata {#radice}

**Enunciato.** Sia $a>0$ e sia $x_0>0$. La successione $x_{n+1}=\frac12(x_n+a/x_n)$ converge a $s=\sqrt a$; dal primo passo in poi è decrescente e maggiore o uguale a $s$, e l'errore $e_n=x_n-s$ soddisfa
$$0\le e_{n+1}=\frac{e_n^2}{2x_n}\le\frac{e_n^2}{2s}\qquad(n\ge1).$$

**Dimostrazione.** Se $x_n>0$ anche $x_{n+1}>0$, quindi tutti gli iterati sono positivi. Sottraendo $s$ e riducendo allo stesso denominatore,
$$x_{n+1}-s=\frac{x_n^2-2sx_n+s^2}{2x_n}=\frac{(x_n-s)^2}{2x_n}\ge0.$$
Dunque $x_{n+1}\ge s$ per ogni $n\ge0$, da qualunque lato si parta. Se $x_n\ge s$, allora $a/x_n\le s\le x_n$, e la media $x_{n+1}$ resta minore o uguale a $x_n$. Dal primo passo la successione è decrescente e limitata dal basso da $s$. Per la completezza dei reali ha un limite $L\ge s>0$, e passando al limite nella ricorrenza si ottiene $L=\frac12(L+a/L)$, cioè $L^2=a$ e $L=s$. L'identità scritta sopra dà la relazione fra gli errori, e da $x_n\ge s$ segue la seconda disuguaglianza.

Benvenuta aggiunge la conseguenza pratica: poiché $a/x_n\le s\le x_n$, ogni iterato fornisce un intervallo che contiene la radice, senza conoscerla. Per $a=2$ e $x_0=2$ il terzo passo dà $\frac{816}{577}\le\sqrt2\le\frac{577}{408}$. Gli errori dei primi iterati, $\frac32$, $\frac{17}{12}$ e $\frac{577}{408}$, valgono circa 0,086, 0,0025 e 0,0000021, e la stima $e_{n+1}\le e_n^2/(2s)$ li prevede con buona precisione: partendo da 0,086 dà 0,0026, partendo da 0,0025 dà 0,0000021. Le cifre corrette passano da una a due, poi a cinque, e al passo successivo sarebbero undici.

## Terza prova: un disco nel piano complesso {#disco}

**Enunciato.** Sia $\alpha$ una delle tre radici di $z^3=1$ e sia $N(z)=\frac{2z}3+\frac1{3z^2}$ il passo di Newton per $z^3-1$. Se $|z-\alpha|\le\frac14$, allora
$$|N(z)-\alpha|\le\frac{56}{27}|z-\alpha|^2\le\frac{14}{27}|z-\alpha|.$$
In particolare il disco di raggio $\frac14$ attorno ad $\alpha$ viene mandato in sé stesso, e ogni orbita che vi parte converge ad $\alpha$.

**Dimostrazione.** Scrivendo $N(z)-\alpha=\frac{2z^3+1-3\alpha z^2}{3z^2}$ e usando $\alpha^3=1$, il numeratore diventa $2z^3-3\alpha z^2+\alpha^3$, che si verifica uguale a $(z-\alpha)^2(2z+\alpha)$ sviluppando il prodotto. Quindi
$$N(z)-\alpha=\frac{(z-\alpha)^2(2z+\alpha)}{3z^2}.$$
Le radici hanno modulo 1. Se $|z-\alpha|\le\frac14$, la disuguaglianza triangolare dà $|z|\ge1-\frac14=\frac34$, quindi $|3z^2|\ge\frac{27}{16}$, e $|2z+\alpha|=|2(z-\alpha)+3\alpha|\le\frac12+3=\frac72$. Mettendo insieme,
$$|N(z)-\alpha|\le\frac{7/2}{27/16}|z-\alpha|^2=\frac{56}{27}|z-\alpha|^2,$$
e usando ancora $|z-\alpha|\le\frac14$ si ottiene il fattore $\frac{14}{27}<1$. Il nuovo punto è più vicino ad $\alpha$ del precedente, quindi resta nel disco, e la stima si applica di nuovo a ogni passo: le distanze decrescono almeno come le potenze di $\frac{14}{27}$, e dunque tendono a zero.

Soravi verifica la stima su un punto che dista $\frac1{10}$ da una radice: dopo un passo la distanza è al massimo $\frac{56}{2700}\approx0{,}021$, dopo due al massimo circa $0{,}0009$. Benvenuta sottolinea che il calcolo non richiede di conoscere la direzione dell'errore complesso, e che i tre dischi sono soltanto una piccola parte dei bacini di attrazione, le cui frontiere hanno una forma molto più intricata. La prova rispetta anche le simmetrie del problema: poiché $\omega^3=1$ per ciascuna radice $\omega$, si verifica $N(\omega z)=\omega N(z)$, e ruotare di 120 gradi un'orbita ne produce un'altra; i tre dischi sono l'uno la rotazione dell'altro. Restano esclusi i punti in cui l'iterazione si interrompe: lo zero, dove la formula divide per zero, e i punti con $2z^3+1=0$, che il passo di Newton manda proprio nello zero.

## Che cosa resta {#bilancio}

Le tre prove mostrano come si costruisce una garanzia per un'iterazione: una disuguaglianza che riduce la distanza, un insieme che la funzione manda in sé stesso, e una conseguenza quantitativa sul numero di passi. Nella prima la riduzione è lineare e vale su tutto l'intervallo; nella seconda e nella terza è quadratica e vale vicino alla radice, in un insieme che la prova stessa delimita. Soravi nota che in tutte e tre le prove la convergenza discende da una disuguaglianza fra due distanze, e che il resto del lavoro consiste nel verificare che gli iterati restino nella regione in cui la disuguaglianza vale. Benvenuta conferma che è lo schema di quasi tutte le garanzie sulle iterazioni, anche nei metodi più complessi usati dai calcolatori della colonia.

## Domande di controllo {#controllo}

::: esercizio Una contrazione razionale [base]
Per $g(x)=(x+4)/5$ su $[0,2]$, verifica che $g$ manda l'intervallo in sé stesso e trova il fattore di contrazione e il punto fisso.
>>> soluzione
$g([0,2])=[\frac45,\frac65]$, contenuto in $[0,2]$; $|g(x)-g(y)|=\frac15|x-y|$, quindi $q=\frac15$. Il punto fisso risolve $5x=x+4$, cioè $x=1$.
:::

::: esercizio Quanti passi per un decimillesimo [medio]
Con la funzione dell'esercizio precedente e $x_0=0$, trova il minimo $n$ con $|x_n-1|<10^{-4}$, usando la formula esatta dell'errore.
>>> soluzione
$x_n=1-5^{-n}$. Poiché $5^{-5}=\frac1{3125}>10^{-4}$ e $5^{-6}=\frac1{15625}<10^{-4}$, il primo indice è $n=6$.
:::

::: esercizio Il disco dopo due passi [medio]
Partendo da un punto a distanza $\frac15$ da una radice di $z^3=1$, maggiora la distanza dopo due passi di Newton.
>>> soluzione
Dopo un passo: $\frac{56}{27}\cdot\frac1{25}\approx0{,}083$. Dopo due: $\frac{56}{27}\cdot0{,}083^2\approx0{,}014$.
:::

::: esercizio Una contrazione vicino a zero [base]
Mostra che $g(x)=x^2$ è una contrazione sull'intervallo $[0,\frac13]$ e trova il fattore e il punto fisso.
>>> soluzione
$g$ manda $[0,\frac13]$ in $[0,\frac19]$, contenuto nell'intervallo. Inoltre $|x^2-y^2|=|x+y|\,|x-y|\le\frac23|x-y|$, quindi $q=\frac23$. Il punto fisso nell'intervallo è 0.
:::
