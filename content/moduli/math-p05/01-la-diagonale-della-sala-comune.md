---
id: m01
titolo: La diagonale della sala comune
sottotitolo: Capitolo di base sulla radice di due, a partire dalle piastre quadrate del pavimento di un insediamento simbiotico; la frazione continua e i suoi convergenti, l'equazione di Pell e la discesa che ne trova tutte le soluzioni, il campo quadratico con la norma e le unità, le lunghezze costruibili con riga e compasso, la legge della torre e l'impossibilità di raddoppiare il cubo
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: frazioni continue e convergenti; equazione di Pell e discesa; campi quadratici e norma; costruzioni con riga e compasso; grado di un'estensione e legge della torre; impossibilità della duplicazione del cubo
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Una frazione che contiene la propria coda», «Una quasi uguaglianza diventa un'equazione esatta», «Abitare un campo quadratico», «Le costruzioni geometriche scelgono le operazioni disponibili» e «Il cubo doppio e un ostacolo di grado tre», e problema AV-P05.01; le piastre della sala comune sono di fantasia
---
## Una diagonale senza frazione {#diagonale}

Il pavimento della sala comune della colonia {{colonia}} è fatto di piastre quadrate di resina, larghe un metro, posate sopra i condotti dei bioreattori. Per rinforzare le piastre più vecchie, i tecnici ne fissano alcune lungo la diagonale con una barra d'acciaio. Ermelinda Saporiti porta la classe a guardare il lavoro e chiede quanto debba essere lunga la barra. Per il teorema di Pitagora la diagonale misura $\sqrt2$ metri, e Kesiro, il ragazzo che viene dal {{villaggio}}, propone di scriverla come frazione per poterla misurare con un metro a tacche.

Ermelinda ricorda alla classe che nessuna frazione ha quadrato 2: se $p/q$, ridotta ai minimi termini, avesse quadrato 2, si avrebbe $p^2=2q^2$, quindi $p$ sarebbe pari, poi $q$ sarebbe pari, contro la scelta di una frazione ridotta. Rinunciare all'uguaglianza esatta lascia aperta un'altra domanda, più utile in officina: quali frazioni si avvicinano alla diagonale, e con quale errore garantito?

Per rispondere, Ermelinda parte da un'identità esatta. Poiché $(\sqrt2-1)(\sqrt2+1)=1$, la parte di $\sqrt2$ che supera 1 è l'inverso di $1+\sqrt2$:
$$\sqrt2=1+\frac{1}{1+\sqrt2}=1+\frac{1}{2+(\sqrt2-1)}.$$
Nell'ultimo denominatore ricompare la stessa quantità $\sqrt2-1$, che si può sostituire di nuovo con $1/(2+(\sqrt2-1))$. Ripetendo la sostituzione si ottiene una scrittura annidata, la frazione continua di $\sqrt2$, nella quale ogni denominatore è 2 più una nuova frazione. Kesiro osserva che la scrittura non finisce mai, e chiede che cosa significhino i puntini. Ermelinda risponde che la somiglianza fra due espressioni infinite è insufficiente per attribuire loro un valore, e occorre partire dalle espressioni finite e dimostrare che i loro valori si avvicinano a $\sqrt2$.

## Frazioni che si alternano {#convergenti}

Fermando la scrittura a un livello sempre più profondo si ottengono le frazioni
$$1,\quad \frac32,\quad \frac75,\quad \frac{17}{12},\quad \frac{41}{29},\quad \frac{99}{70},\quad\dots$$
che si chiamano convergenti. Non serve riscrivere ogni volta tutta la frazione continua. Se $r=p/q$ è un convergente, il successivo è $1+1/(1+r)=(p+2q)/(p+q)$, cioè
$$p_{n+1}=p_n+2q_n,\qquad q_{n+1}=p_n+q_n,$$
partendo da $p_0=q_0=1$. La classe calcola i primi valori: da $1/1$ si passa a $3/2$, poi a $7/5$, a $17/12$. I valori stanno alternativamente sotto e sopra la diagonale: $1{,}4$ è troppo poco, $1{,}41\overline{6}$ è troppo, $1{,}41379$ è di nuovo troppo poco.

L'alternanza ha una ragione esatta. Ermelinda calcola la quantità $p^2-2q^2$ per i primi convergenti: vale $-1$ per $1/1$, $1$ per $3/2$, $-1$ per $7/5$, $1$ per $17/12$. Sviluppando i quadrati si verifica che il passaggio da un convergente al successivo cambia soltanto il segno di questa quantità:
$$(p+2q)^2-2(p+q)^2=-(p^2-2q^2).$$
Per induzione $p_n^2-2q_n^2=(-1)^{n+1}$. Ne seguono due conseguenze. Nessun convergente si può semplificare, perché un divisore comune di $p_n$ e $q_n$ dividerebbe anche 1. E, dividendo per $q_n^2$ e scomponendo la differenza di quadrati, l'errore si scrive in modo esatto:
$$\frac{p_n}{q_n}-\sqrt2=\frac{(-1)^{n+1}}{q_n^2\,\big(p_n/q_n+\sqrt2\big)},\qquad \left|\frac{p_n}{q_n}-\sqrt2\right|<\frac1{q_n^2}.$$
Il segno dice da che parte sta il convergente, il modulo dice quanto ne dista. I denominatori crescono senza limite, perché $q_{n+1}=p_n+q_n\ge q_n+1$, e quindi l'errore tende a zero. Adesso la scrittura infinita ha un significato preciso: indica il limite dei convergenti.

Per $99/70$ la stima garantisce un errore minore di $1/4900$, circa due decimillesimi; il confronto diretto con $\sqrt2\approx1{,}4142136$ dà un errore di circa $0{,}0000722$. Con un denominatore di due sole cifre si ottengono quasi cinque cifre corrette. Per la barra del pavimento, lunga un metro e quarantuno centimetri e qualche millimetro, già $41/29$ sbaglia di circa quattro decimillesimi di metro, meno di mezzo millimetro.

## Un'iperbole e i suoi punti interi {#pell}

I convergenti con il segno positivo risolvono un problema di aritmetica: trovare interi $x$ e $y$ con
$$x^2-2y^2=1.$$
È un caso dell'equazione detta di Pell. Le coppie $(3,2)$, $(17,12)$ e $(99,70)$ la soddisfano. Il problema chiede punti a coordinate intere posti esattamente su un'iperbole, mentre il problema dei convergenti chiedeva frazioni molto vicine a una pendenza irrazionale; l'identità dell'errore lega le due richieste, perché ogni soluzione positiva dà una frazione $x/y$ che approssima $\sqrt2$ dall'alto con errore $1/(y^2(x/y+\sqrt2))$.

Ermelinda mostra come produrre infinite soluzioni moltiplicando espressioni della forma $x+y\sqrt2$. Se due di esse soddisfano $x^2-2y^2=1$, anche il loro prodotto la soddisfa, perché $x^2-2y^2$ è il prodotto di $x+y\sqrt2$ per $x-y\sqrt2$ e i fattori si possono raggruppare a piacere. Le potenze di $3+2\sqrt2$ danno quindi soluzioni:
$$(3+2\sqrt2)^n=x_n+y_n\sqrt2,\qquad x_{n+1}=3x_n+4y_n,\quad y_{n+1}=2x_n+3y_n.$$
Da $(1,0)$ si ottengono $(3,2)$, $(17,12)$, $(99,70)$, $(577,408)$, con coordinate sempre crescenti.

Kesiro chiede se esistano altre soluzioni, magari isolate e lontane. Ermelinda risponde con una discesa. Sia $(x,y)$ una soluzione con $x>0$ e $y\ge2$; il caso $y=1$ richiederebbe $x^2=3$. Dall'equazione segue $\sqrt2<x/y\le3/2$. Moltiplicando $x+y\sqrt2$ per $3-2\sqrt2$, che ha la stessa proprietà, si ottiene la coppia $x'=3x-4y$, $y'=3y-2x$, che soddisfa ancora l'equazione. Le due disuguaglianze garantiscono $x'>0$ e $y'\ge0$, e da $x>y$ segue $y'<y$. Ogni soluzione con $y$ positivo conduce a un'altra con $y$ più piccolo. Una successione strettamente decrescente di naturali si ferma, e l'unica soluzione con $y=0$ e $x>0$ è $(1,0)$. Risalendo i passi, si scopre che ogni soluzione è una potenza di $3+2\sqrt2$. La discesa funziona perché gli interi sono discreti: fra i reali positivi la successione $1$, $1/2$, $1/3$, … scende senza mai arrivare a zero.

## Un sistema numerico chiuso {#campo}

Le espressioni $a+b\sqrt2$ con $a$ e $b$ razionali formano un insieme che si indica con $\mathbb Q(\sqrt2)$. La scrittura di ogni elemento è unica: se $a+b\sqrt2=c+d\sqrt2$ con $b\ne d$, si avrebbe $\sqrt2=(c-a)/(b-d)$, un razionale. Somme e prodotti restano nell'insieme:
$$(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2,$$
dove il 2 ricorda che $(\sqrt2)^2=2$. Anche l'inverso di un elemento diverso da zero resta dentro:
$$\frac1{a+b\sqrt2}=\frac{a-b\sqrt2}{a^2-2b^2}.$$
Il denominatore non si annulla, perché $a^2=2b^2$ con $b\ne0$ darebbe una frazione di quadrato 2. Si possono quindi eseguire le quattro operazioni senza uscire dall'insieme, che è un campo.

Il prodotto di un elemento per il suo coniugato $a-b\sqrt2$ si chiama norma, $N(a+b\sqrt2)=a^2-2b^2$. È un numero razionale e può essere negativo, come $N(\sqrt2)=-2$: la parola indica una proprietà algebrica, senza alcun riferimento a una lunghezza. La proprietà decisiva è $N(uv)=N(u)N(v)$, la stessa che ha prodotto le soluzioni di Pell. Se si chiedono coefficienti interi, si ottiene l'insieme $\mathbb Z[\sqrt2]$, chiuso per somma e prodotto e privo di molti inversi: $1/2$ non vi appartiene. Un suo elemento ha inverso con coefficienti interi esattamente quando la norma vale $1$ o $-1$, e questi elementi si chiamano unità. L'unità $1+\sqrt2$ ha norma $-1$, e le sue potenze $(1+\sqrt2)^{n+1}=p_n+q_n\sqrt2$ restituiscono proprio i convergenti: il segno alternato della norma è l'alternanza degli errori osservata sul pavimento.

## Che cosa costruiscono riga e compasso {#costruzioni}

Kesiro chiede se la barra si possa almeno disegnare esattamente. Ermelinda fissa le regole del gioco classico: una riga senza tacche traccia la retta per due punti già costruiti, un compasso traccia la circonferenza con centro e raggio dati da punti costruiti, e i nuovi punti sono le intersezioni. Gli strumenti fanno parte del problema: una riga con tacche, o la piegatura della carta, permettono operazioni ulteriori.

Con riga e compasso si sommano e si sottraggono segmenti, e con i triangoli simili si costruiscono prodotti e quozienti di lunghezze, usando il segmento unitario come termine di una proporzione. Si costruisce anche la radice quadrata di una lunghezza $a$. Su una retta si pongono i punti $A$, $O$, $B$ con $AO=1$ e $OB=a$, si traccia la semicirconferenza di diametro $AB$ e la perpendicolare in $O$, che la incontra in $C$. Il triangolo $ACB$ è rettangolo in $C$, e la similitudine dei due triangoli più piccoli dà $OC^2=AO\cdot OB=a$, cioè $OC=\sqrt a$. Annidando queste mosse si ottengono lunghezze come $\sqrt{2+\sqrt2}$.

Per capire che cosa resta fuori, si introducono coordinate. Se le coordinate dei punti già costruiti stanno in un campo $K$, l'intersezione di due rette si calcola con operazioni in $K$; quella di una retta e di una circonferenza porta a un'equazione di secondo grado; e sottraendo le equazioni di due circonferenze i termini $x^2+y^2$ si cancellano, e si torna al caso precedente. Ogni nuovo punto richiede al più l'aggiunta di una radice quadrata. Le coordinate costruibili stanno quindi in una catena di campi
$$\mathbb Q=K_0\subseteq K_1\subseteq\dots\subseteq K_m,\qquad K_{j+1}=K_j\big(\sqrt{d_j}\big).$$

## Un cubo che non raddoppia {#cubo}

Il grado di un'estensione $L$ di un campo $K$ è il numero di elementi di una base che permette di scrivere ogni elemento di $L$ come combinazione a coefficienti in $K$. Per $\mathbb Q(\sqrt2)$ la base è formata da 1 e $\sqrt2$, e il grado è 2. Per campi $K\subseteq L\subseteq M$ vale la legge della torre: il grado di $M$ su $K$ è il prodotto dei gradi intermedi, perché dai prodotti degli elementi delle due basi si ottiene una base di $M$ su $K$. Dopo $m$ radici quadrate effettive il grado è $2^m$.

Un numero algebraico $\alpha$ ha un polinomio minimo, il polinomio monico a coefficienti razionali di grado più basso che lo annulla, e il grado di $\mathbb Q(\alpha)$ coincide con il grado di quel polinomio. Se $\alpha$ è costruibile, sta in una catena di estensioni quadratiche, e per la legge della torre il suo grado divide una potenza di 2: è a sua volta una potenza di 2.

Per raddoppiare il volume di un cubo di spigolo 1 occorre uno spigolo $\sqrt[3]2$. Il polinomio $x^3-2$ è privo di radici razionali. Una radice ridotta $p/q$ darebbe $p^3=2q^3$, quindi $q=1$ e $p$ divisore di 2, ma nessuno fra 1, $-1$, 2 e $-2$ ha cubo 2. Un polinomio di terzo grado che si spezzasse sui razionali avrebbe un fattore di primo grado, cioè una radice razionale; dunque $x^3-2$ è il polinomio minimo di $\sqrt[3]2$, che ha grado 3. Poiché 3 non divide alcuna potenza di 2, il cubo non si raddoppia con riga e compasso.

Kesiro protesta che lo spigolo si può comunque disegnare con la precisione che si vuole. Ermelinda conferma: ogni lunghezza razionale è costruibile, e frazioni come $63/50$ approssimano $\sqrt[3]2$ a meno di un decimillesimo. Il teorema riguarda la costruzione esatta con un numero finito di mosse, e nessuna precisione finita trasforma una stima in un'uguaglianza. Lo stesso criterio esclude la quadratura del cerchio: il lato di un quadrato di area $\pi$ sarebbe $\sqrt\pi$, e poiché $\pi$ è trascendente, anche $\sqrt\pi$ lo è, e resta fuori da ogni catena di estensioni quadratiche.

## Domande di controllo {#controllo}

::: esercizio Il convergente successivo [base]
Partendo da $99/70$, calcola il convergente successivo con la regola $p'=p+2q$, $q'=p+q$, e verifica il segno di $p'^2-2q'^2$.
>>> soluzione
$p'=99+140=239$ e $q'=99+70=169$. Si ha $239^2-2\cdot169^2=57121-57122=-1$: il convergente $239/169$ sta sotto $\sqrt2$, con errore minore di $1/169^2$, circa $3{,}5\cdot10^{-5}$.
:::

::: esercizio Una soluzione dal cubo [base]
Calcola $(3+2\sqrt2)^3$ e verifica che produce una soluzione di $x^2-2y^2=1$.
>>> soluzione
$(3+2\sqrt2)^2=17+12\sqrt2$ e $(17+12\sqrt2)(3+2\sqrt2)=51+48+(34+36)\sqrt2=99+70\sqrt2$. Infatti $99^2-2\cdot70^2=9801-9800=1$.
:::

::: esercizio Un inverso nel campo [medio]
Trova l'inverso di $3+\sqrt2$ in $\mathbb Q(\sqrt2)$. Appartiene a $\mathbb Z[\sqrt2]$?
>>> soluzione
La norma è $9-2=7$, e l'inverso è $(3-\sqrt2)/7$. Ha coefficienti $3/7$ e $-1/7$, quindi è fuori da $\mathbb Z[\sqrt2]$, come prevede la norma, diversa da $\pm1$.
:::

::: esercizio Il grado di una radice cubica [medio]
Spiega perché $\sqrt[3]3$ non è costruibile con riga e compasso.
>>> soluzione
Una radice razionale di $x^3-3$ sarebbe un intero divisore di 3, e nessuno fra $\pm1$ e $\pm3$ ha cubo 3. Il polinomio è quindi irriducibile e il grado di $\sqrt[3]3$ è 3, che non divide alcuna potenza di 2.
:::
