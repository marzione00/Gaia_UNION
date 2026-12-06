---
id: m01
titolo: I dadi del nodo di comando
sottotitolo: Capitolo di base sulle medie e sulle dispersioni di un modello, a partire dai pannelli solari e da un robot di servizio di un avamposto sigillato; il valore atteso e la sua linearità, la varianza e l'indipendenza, la passeggiata aleatoria, i polinomi generatori, la disuguaglianza di Chebyshev con la legge dei grandi numeri e la curva normale che emerge dalle somme
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: valore atteso e linearità; varianza e indipendenza; passeggiata aleatoria; polinomi generatori e convoluzione; disuguaglianza di Chebyshev; legge dei grandi numeri; teorema centrale del limite
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Valore atteso e varianza come medie del modello», «Una passeggiata costruita con monete», «Le distribuzioni si moltiplicano come polinomi», «Una disuguaglianza che controlla le frequenze» e «La curva normale emerge dopo un cambio di scala», e problema AV-P07.06; i pannelli e il robot dell'avamposto sono di fantasia
---
## Una media calcolata prima dei dati {#attesa}

Nella colonia {{colonia}} la scuola occupa due moduli sotto la regolite, accanto al nodo di comando. Speranza Cavalcanti comincia la lezione lanciando un dado e chiede alla classe quale numero ci si debba aspettare. Zelinda Rocchetti osserva che ogni faccia ha la stessa probabilità, e calcola la media pesata dei valori: $(1+2+3+4+5+6)/6=7/2$. Il valore atteso di una variabile casuale $X$ che assume i valori $x_j$ con probabilità $p_j$ è
$$E[X]=\sum_jx_jp_j,$$
una media calcolata sul modello, prima di raccogliere qualunque dato. Nessuna faccia porta il numero 3,5: una media può non essere un esito possibile.

Feliciano Zambelli, il tecnico dei calcolatori, porta un problema reale. Il campo solare dell'avamposto ha 40 pannelli, e dopo una giornata di vento ciascuno, con probabilità 0,15, è coperto di polvere al punto da dover essere pulito. Quanti pannelli ci si deve aspettare di pulire? Speranza introduce per ogni pannello una variabile $X_j$ che vale 1 se il pannello è sporco e 0 altrimenti, con valore atteso $0{,}15$. Il numero di pannelli sporchi è la somma delle quaranta variabili, e il suo valore atteso è $40\cdot0{,}15=6$. La regola usata è la linearità del valore atteso, $E[aX+bY]=aE[X]+bE[Y]$, che segue dalla distributività delle somme e vale anche quando le variabili dipendono l'una dall'altra. Zelinda nota che i pannelli vicini si sporcano insieme, e Speranza conferma che la media resta 6 lo stesso. Lo stesso accade con un'estrazione senza reinserimento: se fra venti filtri di ricambio quattro sono difettosi e se ne prendono cinque, ogni filtro estratto è difettoso con probabilità $4/20$, e il numero atteso di filtri difettosi è $5\cdot4/20=1$, benché le estrazioni dipendano l'una dall'altra.

## Quanto ci si allontana dalla media {#varianza}

La media non dice tutto. Feliciano vuole sapere se un giorno potrebbe trovarsi a pulire venti pannelli. Indicata con $\mu$ la media, la varianza misura la dispersione quadratica attorno a essa:
$$\mathrm{Var}(X)=E\big[(X-\mu)^2\big]=E[X^2]-\mu^2.$$
La sua radice, la deviazione standard, ha le stesse unità di $X$. Per una variabile che vale 1 con probabilità $p$ e 0 altrimenti, $X^2=X$, quindi $\mathrm{Var}(X)=p-p^2=p(1-p)$; per un pannello, $0{,}15\cdot0{,}85\approx0{,}13$.

Se due variabili sono indipendenti, la varianza della somma è la somma delle varianze: sviluppando il quadrato, il termine misto ha valore atteso nullo. Se i quaranta pannelli si sporcassero in modo indipendente, la varianza del totale sarebbe $40\cdot0{,}1275=5{,}1$, con una deviazione standard di circa 2,3 pannelli. Senza indipendenza la regola cade. Speranza mostra il caso estremo: se $Y=X$, la somma $X+Y=2X$ ha varianza $4\,\mathrm{Var}(X)$, il doppio della somma delle varianze. Se i pannelli si sporcano a gruppi, perché il vento spazza tutto il campo, la dispersione cresce e giornate da venti pannelli diventano meno rare. La media si calcola sempre allo stesso modo; la dispersione dipende da come gli eventi sono legati.

## Un robot nel corridoio {#passeggiata}

Il robot che ispeziona il corridoio principale, lungo i moduli interrati, ha un guasto al sistema di guida: a ogni ciclo avanza o arretra di un metro, con la stessa probabilità e indipendentemente dai cicli precedenti. Speranza descrive la sua posizione con una passeggiata aleatoria: dopo $n$ cicli il robot si trova in $S_n=Y_1+\dots+Y_n$, dove ogni $Y_j$ vale $+1$ o $-1$. Se gli avanzamenti sono $H_n$, gli arretramenti sono $n-H_n$ e $S_n=2H_n-n$, quindi
$$P(S_n=2k-n)=\binom nk2^{-n}.$$
Dopo un numero dispari di cicli il robot non può trovarsi nel punto di partenza. Dopo dieci cicli la probabilità di trovarlo lì è $\binom{10}{5}/2^{10}=252/1024=63/256$, circa un quarto: è la probabilità di trovarlo all'origine in quell'istante, diversa da quella di esserci passato almeno una volta. Per tempi lunghi la probabilità di trovarlo nel punto di partenza dopo $2m$ cicli è circa $1/\sqrt{\pi m}$: per dieci cicli la formula dà 0,252 contro il valore esatto 0,246, e per cento cicli dà circa 0,08, quasi uguale al valore esatto. Con il passare dei cicli diventa sempre meno probabile trovare il robot esattamente nel punto da cui è partito, anche se, come Speranza promette di mostrare in un altro momento, prima o poi ci ripassa con certezza.

Ogni passo ha valore atteso zero e varianza uno, quindi $E[S_n]=0$ e $\mathrm{Var}(S_n)=n$. La deviazione standard è $\sqrt n$: dopo cento cicli il robot si trova tipicamente a una decina di metri dal punto di partenza; a cento metri arriverebbe soltanto avanzando a ogni ciclo. Se il guasto rendesse più probabile l'avanzamento, con probabilità $p$, la posizione media crescerebbe come $n(2p-1)$ e la deviazione standard come $\sqrt n$: con abbastanza cicli, anche una piccola preferenza diventerebbe visibile, perché lo spostamento sistematico cresce più in fretta delle fluttuazioni.

## Somme come prodotti di polinomi {#generatori}

Zelinda chiede come si calcola la distribuzione della somma di due dadi senza elencare tutte le trentasei coppie. Speranza raccoglie le probabilità di un dado nel polinomio generatore
$$G(z)=\frac{z+z^2+z^3+z^4+z^5+z^6}6,$$
in cui il coefficiente di $z^k$ è la probabilità del valore $k$. Per due variabili indipendenti, la probabilità che la somma valga $n$ è la somma dei prodotti $P(X=j)P(Y=n-j)$, che è proprio il coefficiente di $z^n$ nel prodotto dei polinomi. Sviluppando $G(z)^2$ si trovano i coefficienti 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, divisi per 36, dal grado 2 al grado 12. Il sette è il più probabile perché si ottiene in sei modi. Per un pannello il polinomio è $0{,}85+0{,}15z$, e per quaranta pannelli indipendenti $(0{,}85+0{,}15z)^{40}$: il binomio di Newton restituisce la distribuzione binomiale. Anche il valore atteso si legge nel polinomio: la derivata in $z=1$ è $\sum kP(X=k)=E[X]$, e la derivata seconda in $z=1$ è $E[X(X-1)]$, da cui si ricava la varianza come $G''(1)+G'(1)-G'(1)^2$. Per un dado $G'(1)=7/2$ e $G''(1)=70/6$, e la varianza vale $70/6+7/2-49/4=35/12$.

## Frequenze che si stabilizzano {#chebyshev}

Feliciano registra da mesi quante volte un pannello risulta sporco, e chiede se la frequenza osservata si avvicinerà davvero a 0,15. Speranza dimostra una disuguaglianza. Sull'evento in cui $|X-\mu|\ge\varepsilon$ il quadrato dello scarto è almeno $\varepsilon^2$, e altrove è non negativo; quindi $\mathrm{Var}(X)\ge\varepsilon^2P(|X-\mu|\ge\varepsilon)$, cioè
$$P(|X-\mu|\ge\varepsilon)\le\frac{\mathrm{Var}(X)}{\varepsilon^2}.$$
È la disuguaglianza di Chebyshev. Per la frequenza $F_N$ di successi in $N$ prove indipendenti con probabilità $p$, il valore atteso è $p$ e la varianza $p(1-p)/N\le1/(4N)$, e dunque
$$P(|F_N-p|\ge\varepsilon)\le\frac1{4N\varepsilon^2}.$$
Applicata ai pannelli, la disuguaglianza dice che, con quaranta pannelli indipendenti, la probabilità di doverne pulire almeno venti, cioè di uno scarto di almeno 14 dalla media 6, è al più $5{,}1/14^2\approx0{,}026$. Per ogni soglia fissata il secondo membro della disuguaglianza sulle frequenze tende a zero quando $N$ cresce: è la legge dei grandi numeri, nella sua forma debole. Per avere uno scarto minore di un centesimo con probabilità almeno 0,99 la disuguaglianza chiede $N\ge250\,000$ prove, un numero prudente, perché la stima usa soltanto la varianza.

Speranza mette alla prova l'ipotesi di indipendenza. Se si lancia una sola moneta e se ne ripete il risultato in tutte le caselle di un registro, ogni casella ha probabilità 1/2 di contenere testa, ma la frequenza vale sempre 0 oppure 1, qualunque sia la lunghezza del registro. Zelinda ne trae una lezione per i pannelli: se Feliciano controlla i pannelli tutti insieme dopo la stessa tempesta, le osservazioni non sono indipendenti, e il registro contiene meno informazione di quanto il numero delle righe faccia credere. Il teorema non promette nemmeno che una serie di pannelli puliti debba essere compensata da una serie di pannelli sporchi: controlla la probabilità degli scarti grandi, e tace sul comportamento di ogni singola sequenza.

## La curva normale {#normale}

La legge dei grandi numeri divide la somma per $N$ e la vede concentrarsi. Se invece si dividono gli scarti per la deviazione standard, la dispersione resta visibile e prende una forma. Per la passeggiata del robot, la variabile $Z_n=S_n/\sqrt n$ ha probabilità che tendono alle aree sotto la curva
$$\varphi(t)=\frac1{\sqrt{2\pi}}\,e^{-t^2/2}.$$
È il teorema centrale del limite, che vale per somme di variabili indipendenti e con la stessa distribuzione, purché la varianza sia finita e diversa da zero; qui lo si assume senza dimostrazione. Dopo cento cicli la deviazione standard è dieci metri, e la probabilità che il robot sia entro dieci metri dal punto di partenza si stima con l'area sotto la curva fra $-1$ e $1$, circa 0,68. Il calcolo esatto con la binomiale dà circa 0,73, perché le posizioni sono numeri pari e il valore 10 è compreso: allargando l'intervallo fino a undici metri per parte, cioè di metà della distanza fra due posizioni possibili, come si fa per confrontare una distribuzione discreta con una continua, la curva dà proprio 0,73. Speranza avverte che l'approssimazione va controllata, soprattutto per gli eventi rari, nelle code della distribuzione, e che per applicarla servono l'indipendenza e una varianza finita, qualunque sia il numero degli addendi.

## Domande di controllo {#controllo}

::: esercizio La media di due dadi [base]
Calcola il valore atteso della somma di due dadi con la linearità, e confrontalo con il coefficiente più grande del polinomio generatore.
>>> soluzione
$7/2+7/2=7$. Il coefficiente più grande di $G(z)^2$ è quello di $z^7$, uguale a $6/36$: il valore atteso coincide qui con il valore più probabile, per la simmetria della distribuzione.
:::

::: esercizio La varianza dei pannelli [base]
Con 40 pannelli indipendenti, ciascuno sporco con probabilità 0,15, calcola la varianza e la deviazione standard del numero di pannelli sporchi.
>>> soluzione
$40\cdot0{,}15\cdot0{,}85=5{,}1$; la deviazione standard è circa $2{,}26$ pannelli.
:::

::: esercizio Il ritorno del robot [medio]
Qual è la probabilità che il robot si trovi nel punto di partenza dopo 6 cicli? E dopo 7?
>>> soluzione
Dopo 6 cicli serve lo stesso numero di avanzamenti e arretramenti: $\binom63/2^6=20/64=5/16$. Dopo 7 cicli la probabilità è zero, perché la posizione ha la parità del numero dei cicli.
:::

::: esercizio Quante prove servono [medio]
Con la disuguaglianza di Chebyshev, quante prove indipendenti garantiscono che la frequenza disti meno di 0,05 dalla probabilità vera con probabilità almeno 0,95?
>>> soluzione
Serve $1/(4N\cdot0{,}0025)\le0{,}05$, cioè $N\ge2000$.
:::
