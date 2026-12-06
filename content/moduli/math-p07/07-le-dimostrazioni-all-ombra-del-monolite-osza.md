---
id: m07
titolo: Le dimostrazioni all'ombra del monolite Osza
sottotitolo: Tre dimostrazioni complete, con l'enunciato separato dalla prova; la disuguaglianza di Chebyshev con la legge dei grandi numeri per prove indipendenti, la disuguaglianza di Gibbs con il massimo dell'entropia, e il prodotto dei polinomi generatori per la somma di variabili indipendenti
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: varianza e indipendenza; disuguaglianza di Chebyshev; legge dei grandi numeri; autoinformazione ed entropia; divergenza relativa; polinomi generatori e convoluzione
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Valore atteso e varianza come medie del modello», «Le distribuzioni si moltiplicano come polinomi», «Una disuguaglianza che controlla le frequenze» e «Un limite che nessun albero può oltrepassare»; la sosta sotto il monolite è di fantasia
---
## Lastre sotto una parete di granito {#monolite}

Il monolite Osza si alza di 52 metri sopra la pianura e si allunga per 178 metri. Il granito è rimasto in piedi mentre il vento e il gelo asportavano le rocce intorno, più fratturate, e alla base regge una pressione di circa 1,5 megapascal. Ai piedi della parete giacciono lastre curve che si sono staccate dalla superficie quando il carico delle rocce sovrastanti è venuto meno. La classe di Speranza Cavalcanti si ferma all'ombra della parete durante un'uscita dalla colonia {{colonia}}, e Zelinda Rocchetti chiede di completare tre dimostrazioni che nei capitoli erano rimaste allo stato di schizzo.

## Prima prova: frequenze che si stabilizzano {#grandi-numeri}

**Enunciato.** Sia $X$ una variabile con media $\mu$ e varianza $\sigma^2$. Per ogni $\varepsilon>0$ vale
$$P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}.$$
Se inoltre $X_1,\dots,X_N$ sono prove indipendenti che valgono 1 con probabilità $p$ e 0 altrimenti, e $F_N=(X_1+\dots+X_N)/N$ è la frequenza dei successi, allora
$$P(|F_N-p|\ge\varepsilon)\le\frac{p(1-p)}{N\varepsilon^2}\le\frac1{4N\varepsilon^2},$$
e il membro destro tende a zero quando $N$ cresce.

**Dimostrazione.** Si chiami $A$ l'evento $|X-\mu|\ge\varepsilon$. In ogni esito di $A$ vale $(X-\mu)^2\ge\varepsilon^2$, e in ogni esito fuori di $A$ vale $(X-\mu)^2\ge0$. La media di $(X-\mu)^2$, che è la varianza, si ottiene sommando i valori pesati con le loro probabilità; trascurando gli esiti fuori di $A$ e sostituendo negli altri $(X-\mu)^2$ con $\varepsilon^2$, la somma può soltanto diminuire. Ne segue $\sigma^2\ge\varepsilon^2P(A)$, che è la prima disuguaglianza.

Per la seconda serve la varianza della somma $S_N=X_1+\dots+X_N$. Per due variabili qualunque, sviluppando il quadrato,
$$\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y+2\big(E[XY]-E[X]E[Y]\big).$$
Se $X$ e $Y$ sono indipendenti, la probabilità di ogni coppia di valori è il prodotto delle probabilità, e la media del prodotto si fattorizza: $E[XY]=E[X]E[Y]$. L'ultimo termine si annulla, e per induzione la varianza di una somma di variabili indipendenti è la somma delle varianze. Ogni prova ha media $p$ e varianza $p-p^2=p(1-p)$, quindi $S_N$ ha media $Np$ e varianza $Np(1-p)$, e $F_N$ ha media $p$ e varianza $p(1-p)/N$. La prima disuguaglianza applicata a $F_N$ dà la seconda. Infine $p(1-p)=\frac14-(p-\frac12)^2\le\frac14$.

Zelinda applica il risultato alle lastre ai piedi della parete: vuole stimare la frazione di lastre spezzate esaminandone un campione scelto a caso, con un errore inferiore a $0{,}1$ e una probabilità di sbagliare al massimo del 10 per cento. Basta $1/(4N\cdot0{,}01)\le0{,}1$, cioè $N\ge250$ lastre. Speranza fa notare dove entra l'indipendenza: se Zelinda esaminasse sempre la stessa lastra, ogni osservazione avrebbe la stessa distribuzione, la varianza della media resterebbe $p(1-p)$ e nessuna stabilizzazione sarebbe garantita.

La classe confronta poi la garanzia con l'approssimazione normale. Con 250 lastre la deviazione standard della frequenza è al massimo $\sqrt{0{,}25/250}\approx0{,}032$, e uno scarto di $0{,}1$ corrisponde a più di tre deviazioni standard: la curva normale assegna a uno scarto simile una probabilità di circa un millesimo e mezzo, una sessantina di volte meno del limite di Chebyshev. Speranza spiega che il prezzo della disuguaglianza è il suo pessimismo, e il vantaggio la sua generalità: vale per qualunque distribuzione con varianza finita e per qualunque numero di prove, anche piccolo, mentre la curva normale descrive bene soltanto le somme di molti termini. Jacob Bernoulli aveva dimostrato una legge dei grandi numeri per prove ripetute con un argomento molto più lungo, pubblicato postumo nel 1713 nell'«Ars Conjectandi»; la disuguaglianza della varianza, trovata da Bienaymé e poi da Chebyshev, rende la dimostrazione breve.

## Seconda prova: il massimo dell'entropia {#gibbs}

**Enunciato.** Siano $p_1,\dots,p_m$ probabilità positive con somma 1 e $q_1,\dots,q_m$ numeri positivi con somma al massimo 1. Allora
$$\sum_{i=1}^mp_i\log_2\frac{q_i}{p_i}\le0,$$
con uguaglianza se e soltanto se $q_i=p_i$ per ogni $i$. In particolare l'entropia di una distribuzione su $m$ esiti soddisfa $H\le\log_2m$, con uguaglianza soltanto per la distribuzione uniforme, e la divergenza relativa fra due distribuzioni è maggiore o uguale a zero.

**Dimostrazione.** La funzione $f(z)=z-1-\ln z$, per $z>0$, ha derivata $1-1/z$, negativa per $z<1$ e positiva per $z>1$; il suo minimo è $f(1)=0$. Quindi $\ln z\le z-1$, con uguaglianza soltanto in $z=1$. Ponendo $z=q_i/p_i$, moltiplicando per $p_i$ e sommando,
$$\sum_ip_i\ln\frac{q_i}{p_i}\le\sum_i(q_i-p_i)=\sum_iq_i-1\le0.$$
Dividendo per $\ln2$ si passa ai logaritmi in base 2. L'uguaglianza richiede $q_i/p_i=1$ in ogni termine. Scegliendo $q_i=1/m$ si ottiene $\sum_ip_i\log_2\frac1{mp_i}\le0$, cioè $H-\log_2m\le0$. Scegliendo per $q$ una seconda distribuzione, la disuguaglianza dice che $D(p\,\|\,q)=\sum_ip_i\log_2(p_i/q_i)$ è maggiore o uguale a zero, e nulla solo per $p=q$.

Zelinda controlla l'enunciato sulla sorgente a cinque stati dell'avamposto Seli: l'entropia, circa $2{,}12$ bit, è inferiore a $\log_25\approx2{,}32$. La stessa disuguaglianza, applicata con $q_i=2^{-\ell_i}$, fornisce il limite $L\ge H$ per la lunghezza media dei codici prefissi. Per una distribuzione sbilanciata la distanza dal massimo cresce: con tre esiti di probabilità 0,7, 0,2 e 0,1 l'entropia vale circa $1{,}16$ bit, contro $1{,}58$ per tre esiti equiprobabili.

Zelinda chiede perché proprio $\ln z\le z-1$. Speranza disegna il grafico del logaritmo e la retta $z-1$, tangente al grafico nel punto $(1,0)$: il logaritmo curva sempre verso il basso, e il suo grafico resta tutto sotto ogni tangente. L'intera seconda prova riposa su questa forma della curva.

## Terza prova: somme e polinomi {#generatori}

**Enunciato.** Siano $X$ e $Y$ variabili indipendenti con valori interi fra 0 e un massimo finito, e siano $G_X(z)=\sum_kP(X=k)z^k$ e $G_Y$ i loro polinomi generatori. Allora $G_{X+Y}=G_X\,G_Y$. Inoltre $E[X]=G_X'(1)$ e $\operatorname{Var}X=G_X''(1)+G_X'(1)-G_X'(1)^2$.

**Dimostrazione.** L'evento $X+Y=n$ è l'unione disgiunta degli eventi $X=k,\ Y=n-k$ al variare di $k$. Per l'indipendenza ciascuno ha probabilità $P(X=k)P(Y=n-k)$, quindi
$$P(X+Y=n)=\sum_kP(X=k)\,P(Y=n-k),$$
che è esattamente il coefficiente di $z^n$ nel prodotto $G_X(z)G_Y(z)$. Derivando termine a termine, $G_X'(z)=\sum_kk\,P(X=k)z^{k-1}$ e $G_X''(z)=\sum_kk(k-1)P(X=k)z^{k-2}$. In $z=1$ si ottengono $E[X]$ e $E[X(X-1)]=E[X^2]-E[X]$, da cui $\operatorname{Var}X=E[X^2]-E[X]^2=G_X''(1)+G_X'(1)-G_X'(1)^2$.

Per verificare, Zelinda immagina due sensori indipendenti che contano le crepe nuove su due lastre, ciascuno con 0, 1 o 2 crepe con probabilità $\frac14$, $\frac12$, $\frac14$. Il polinomio di un sensore è $(1+z)^2/4$, quello della somma $(1+z)^4/16$, e la probabilità di due crepe in tutto è $6/16$. La derivata vale $4(1+z)^3/16$, e in 1 dà la media 2; la derivata seconda vale $12(1+z)^2/16$, e in 1 dà 3, per una varianza di $3+2-4=1$. Con $n$ sensori dello stesso tipo il polinomio della somma è $(1+z)^{2n}/4^n$, e i suoi coefficienti sono quelli della distribuzione binomiale con $2n$ prove e probabilità $\frac12$.

Speranza sottolinea il vantaggio del metodo: il calcolo di una distribuzione della somma richiede di elencare tutte le coppie di valori, mentre il prodotto dei polinomi le elenca da solo, come il logaritmo trasforma i prodotti in somme. L'ipotesi di valori limitati rende i polinomi finiti, e le derivate non pongono problemi di convergenza; per variabili con infiniti valori servono serie di potenze e un controllo in più.

## Che cosa resta {#bilancio}

Le tre prove mostrano dove le ipotesi lavorano. L'indipendenza fa sparire il termine misto nella varianza della somma e fattorizza le probabilità delle coppie nel prodotto dei polinomi; senza di essa entrambe le conclusioni possono cadere. La disuguaglianza $\ln z\le z-1$ regge da sola il massimo dell'entropia, la positività della divergenza e il limite inferiore dei codici.

## Domande di controllo {#controllo}

::: esercizio Una soglia più severa [base]
Quante prove indipendenti bastano, secondo Chebyshev, per una frequenza che disti da $p$ meno di $0{,}02$ con probabilità almeno $0{,}9$?
>>> soluzione
Serve $\frac1{4N\cdot0{,}0004}\le0{,}1$, cioè $N\ge6250$.
:::

::: esercizio L'entropia di tre esiti [base]
Calcola l'entropia della distribuzione $\frac12$, $\frac14$, $\frac14$ e confrontala con $\log_23$.
>>> soluzione
$H=\frac12+\frac14\cdot2+\frac14\cdot2=1{,}5$ bit, minore di $\log_23\approx1{,}585$.
:::

::: esercizio Due variabili dipendenti [medio]
Se $Y=-X$, con $X$ che vale 1 o $-1$ con uguale probabilità, quanto vale la varianza di $X+Y$? Quale passaggio della prima prova cade?
>>> soluzione
$X+Y=0$ sempre, quindi la varianza è zero, mentre la somma delle varianze è 2. Il termine $E[XY]-E[X]E[Y]=-1$ non si annulla, perché le variabili non sono indipendenti.
:::
