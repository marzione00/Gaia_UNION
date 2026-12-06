---
id: m17
titolo: Le parole dei nuovi sistemi numerici
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dalla frazione continua al passo di Newton, con il significato di ogni termine, un esempio preso dai luoghi visitati e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: frazioni continue e convergenti; equazione di Pell e discesa; campi quadratici e norma; costruzioni con riga e compasso; grado di un'estensione e legge della torre; impossibilità della duplicazione del cubo; relazioni di Viète; automorfismi di un campo; polinomio minimo e coniugati algebrici; gruppo di Galois e risolubilità per radicali; interi gaussiani e unità; divisione euclidea e algoritmo di Euclide; fattorizzazione unica e teorema di Wilson; somme di due quadrati; valutazione e distanza p-adica; interi p-adici e completezza; sollevamento di Hensel; metodo di Newton in due distanze
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi da «Una frazione che contiene la propria coda» a «La correzione di Newton attraverso due distanze»
---
Durante il percorso Kesiro ha tenuto un quaderno in cui, accanto a ogni termine nuovo, annotava che cosa sarebbe successo cambiando una regola. Ermelinda Saporiti lo ha aiutato a ricavarne trenta voci per la scuola della colonia {{colonia}}. Ogni voce spiega il significato del termine, lo illustra con un esempio tratto dai luoghi del pianeta e, quando serve, segnala l'equivoco più diffuso.

## Come sono ordinate le voci {#ordine}

Le voci seguono l'ordine in cui i termini compaiono nei capitoli. Il primo gruppo raccoglie le parole delle approssimazioni razionali, il secondo quelle dei campi e delle costruzioni, il terzo quelle delle simmetrie delle radici. Il quarto riguarda il reticolo degli interi gaussiani, il quinto le distanze $p$-adiche. In ogni gruppo si parte dalle nozioni più semplici e si arriva a quelle che le usano.

## Frazioni e approssimazioni {#frazioni}

**Frazione continua.** Una scrittura annidata in cui ogni denominatore è un intero più una nuova frazione. Per $\sqrt2$ i denominatori sono tutti 2. Una frazione continua infinita indica il limite delle frazioni finite che si ottengono troncandola; i puntini da soli non le danno un valore.

**Convergente.** Una delle frazioni ottenute troncando una frazione continua, come $7/5$, $17/12$ e $41/29$ per la radice di due. I tiranti della miniera Tose erano tagliati su questi numeri. Un convergente approssima con errore minore di $1/q^2$, e i convergenti si alternano sopra e sotto il valore.

**Equazione di Pell.** L'equazione $x^2-Ny^2=1$ in interi, con $N$ positivo e non quadrato. Per $N=2$ le soluzioni positive sono $(3,2)$, $(17,12)$, $(99,70)$, … Il nome è un errore storico: lo diede Eulero, attribuendo a John Pell un metodo di Brouncker.

**Discesa.** Un ragionamento che da ogni soluzione con una certa grandezza intera positiva ne costruisce un'altra più piccola, fino a un caso iniziale. Ha mostrato che ogni soluzione di Pell è una potenza di $3+2\sqrt2$. Funziona con i naturali; fra le frazioni una discesa può continuare per sempre.

**Norma.** Il prodotto di un elemento per il suo coniugato: $a^2-2b^2$ in $\mathbb Q(\sqrt2)$, $a^2+b^2$ negli interi gaussiani. È moltiplicativa. Nel campo della radice di due può essere negativa: il nome indica una proprietà algebrica, e soltanto per gli interi gaussiani coincide con il quadrato di una distanza.

**Unità.** Un elemento che ha l'inverso con coefficienti interi. In $\mathbb Z[\sqrt2]$ le unità sono gli elementi di norma $\pm1$, come $1+\sqrt2$; negli interi gaussiani sono soltanto $1$, $-1$, $i$ e $-i$. Un elemento invertibile nel campo può restare fuori dalle unità, come $3+\sqrt2$, il cui inverso è $(3-\sqrt2)/7$.

## Campi e costruzioni {#campi}

**Campo.** Un insieme di numeri in cui somma, differenza, prodotto e divisione per un elemento diverso da zero non fanno mai uscire dall'insieme. I razionali, i reali e $\mathbb Q(\sqrt2)$ sono campi; gli interi e gli interi gaussiani no, perché $1/2$ manca.

**Campo quadratico.** Il campo dei numeri $a+b\sqrt d$ con $a$, $b$ razionali, dove $d$ non è un quadrato. La scrittura è unica, e l'inverso si ottiene moltiplicando per il coniugato. I telai delle serre di Vasol vivono in $\mathbb Q(\sqrt2)$ e in $\mathbb Q(\sqrt3)$.

**Numero costruibile.** Una lunghezza ottenibile dal segmento unitario con un numero finito di mosse di riga senza tacche e compasso. Le radici quadrate si costruiscono con una semicirconferenza; le radici cubiche, in generale, no. Uno strumento diverso, come il compasso graduato dell'osservatorio Duse, cambia l'insieme delle lunghezze ottenibili.

**Grado di un'estensione.** Il numero di elementi di una base di un campo sopra un campo più piccolo. $\mathbb Q(\sqrt2,\sqrt3)$ ha grado 4 sui razionali, con base $1,\sqrt2,\sqrt3,\sqrt6$. Il grado di un numero algebrico è il grado del campo che esso genera.

**Legge della torre.** Per campi $K\subseteq L\subseteq M$, il grado di $M$ su $K$ è il prodotto dei gradi intermedi. Ne segue che una lunghezza costruibile ha grado potenza di 2, e che lo spigolo del cubo doppio, che ha grado 3, resta fuori dalle costruzioni con riga e compasso.

**Polinomio minimo.** Il polinomio monico a coefficienti razionali di grado più basso che si annulla in un numero algebrico. Per $\sqrt[3]2$ è $x^3-2$, per $\sqrt2+\sqrt3$ è $x^4-10x^2+1$. È irriducibile: se si scomponesse, uno dei fattori si annullerebbe già nel numero.

## Simmetrie delle radici {#simmetrie}

**Relazioni di Viète.** Le formule che esprimono i coefficienti di un polinomio monico tramite somme di prodotti delle radici. Le radici 1, 2 e 3 danno $x^3-6x^2+11x-6$. I coefficienti sono simmetrici: ricordano le radici e dimenticano il loro ordine.

**Automorfismo.** Una corrispondenza biunivoca di un campo in sé che rispetta somme e prodotti. La coniugazione $a+b\sqrt2\mapsto a-b\sqrt2$ è un automorfismo, come la sostituzione che i tronchi di Sarin illustrano. Lo scambio di $\sqrt2$ con $\sqrt3$ non lo è, perché trasforma $(\sqrt2)^2=2$ in un'uguaglianza falsa.

**Coniugati algebrici.** Le radici del polinomio minimo di un numero. I coniugati di $\sqrt2+\sqrt3$ sono quattro, ottenuti cambiando i segni delle due radici. La parola estende la coniugazione quadratica; un numero può avere molti coniugati, tanti quanti il suo grado.

**Campo di spezzamento.** Il più piccolo campo che contiene i razionali e tutte le radici complesse di un polinomio. Per $(x^2-2)(x^2-3)$ è $\mathbb Q(\sqrt2,\sqrt3)$. Un numero è costruibile esattamente quando il campo di spezzamento del suo polinomio minimo ha grado potenza di 2.

**Gruppo di Galois.** L'insieme degli automorfismi del campo di spezzamento che fissano i razionali, con la composizione. Permuta le radici rispettando ogni relazione razionale. Per $(x^2-2)(x^2-3)$ ha quattro elementi, molti meno delle 24 permutazioni di quattro oggetti.

**Gruppo risolubile.** Un gruppo che si scompone in una catena finita di sottogruppi, ciascuno normale nel precedente, con quozienti commutativi. Un polinomio si risolve per radicali esattamente quando il suo gruppo di Galois è risolubile. Per $x^5-x-1$ non lo è, e nessuna formula per radicali ne dà le radici.

## Il reticolo gaussiano {#gaussiani}

**Intero gaussiano.** Un numero complesso $a+bi$ con $a$ e $b$ interi: un punto del reticolo quadrato, come gli ugelli delle serre o i picchetti del cratere Alnor. La norma $a^2+b^2$ è il quadrato della distanza dall'origine.

**Associati.** Due interi gaussiani che differiscono per un fattore unità, cioè per una rotazione di un multiplo di un quarto di giro. $2-i$ e $1+2i$ sono associati, $2+i$ e $2-i$ no, pur avendo la stessa norma.

**Divisione con resto nel reticolo.** Dati $\alpha$ e $\beta\ne0$, si arrotondano le coordinate del quoziente complesso e si ottiene un resto con norma al più metà di quella di $\beta$. Rende possibili l'algoritmo di Euclide e la relazione di Bézout. Fra i numeri $a+b\sqrt{-5}$ l'arrotondamento non garantisce un resto più piccolo.

**Elemento irriducibile.** Un elemento diverso da zero e dalle unità che si scompone soltanto con un fattore unità. 3 è irriducibile negli interi gaussiani, 5 no, perché $5=(2+i)(2-i)$. La parola «primo» dipende dall'ambiente in cui si cercano i fattori.

**Teorema di Wilson.** Per ogni primo $p$, $(p-1)!\equiv-1\pmod p$. Per un primo della forma $4k+1$ ne segue un intero $t$ con $t^2\equiv-1$: per 13 si trova $t=5$, e l'algoritmo di Euclide fra 13 e $5+i$ dà $13=2^2+3^2$.

**Somma di due quadrati.** Un intero positivo è somma di due quadrati esattamente quando ogni primo della forma $4k+3$ compare con esponente pari. 65 lo è in due modi, 75 no. Sulla mesa dell'avamposto Cael non esistono due picchetti a distanza $\sqrt{75}$ metri.

## Distanze p-adiche {#padici}

**Valutazione p-adica.** L'esponente $v_p(x)$ del primo $p$ in un razionale non nullo, positivo nel numeratore e negativo nel denominatore. Da essa si definisce il valore assoluto $|x|_p=p^{-v_p(x)}$: un numero è piccolo quando è divisibile per una potenza alta di $p$.

**Disuguaglianza ultrametrica.** La proprietà $|x+y|_p\le\max(|x|_p,|y|_p)$, più forte di quella triangolare. In ogni triangolo i due lati più lunghi sono uguali, e ogni punto di una palla ne è un centro. Non va disegnata con l'intuizione euclidea.

**Intero p-adico.** Una successione di resti modulo $p$, $p^2$, $p^3$, …, ciascuno compatibile con il precedente, cioè una scelta di cifre che si precisa dalle potenze più basse. Il contatore della sonda Rane, con sedici cifre binarie, era un intero 2-adico troncato, e il suo 65535 valeva $-1$.

**Completezza.** La proprietà di uno spazio in cui ogni successione di Cauchy converge a un punto dello spazio. I $p$-adici completano i razionali come i reali, con un'altra distanza. In $\mathbb Q_2$ la somma $1+2+4+\dots$ converge a $-1$.

**Sollevamento di Hensel.** La costruzione di una radice $p$-adica cifra per cifra, a partire da una radice modulo $p$ in cui la derivata non è divisibile per $p$. Per $x^2=6$ fra i 5-adici dà i resti 1, 16, 16, 516. Senza la condizione sulla derivata le prosecuzioni possono mancare o moltiplicarsi.

**Passo di Newton.** La correzione $x-f(x)/f'(x)$, che raddoppia circa le cifre corrette a ogni passo. Nei reali richiede un punto di partenza vicino alla radice nel senso usuale; nei $p$-adici richiede una derivata invertibile. Per l'inverso di 3, la stessa successione 1, $-1$, $-5$, $-85$ diverge nei reali e converge fra i 2-adici.

## Per verificare le voci {#verifica}

::: esercizio Due voci a confronto [base]
Spiega con un esempio la differenza fra un elemento invertibile di $\mathbb Q(\sqrt2)$ e un'unità di $\mathbb Z[\sqrt2]$.
>>> soluzione
$2+\sqrt2$ è invertibile nel campo, con inverso $(2-\sqrt2)/2$ a coefficienti frazionari; la sua norma vale 2, e quindi è escluso dalle unità. $1+\sqrt2$, di norma $-1$, è un'unità, con inverso $\sqrt2-1$.
:::

::: esercizio Quale voce chiarisce [base]
Un compagno afferma che, poiché $\sqrt[3]2$ ha frazioni che lo approssimano con un errore piccolo quanto si vuole, il cubo si può raddoppiare con riga e compasso. Quali voci del glossario aiutano a rispondere?
>>> soluzione
«Numero costruibile», perché il problema chiede una costruzione esatta con un numero finito di mosse, e «Legge della torre», perché una lunghezza costruibile ha grado potenza di 2 mentre $\sqrt[3]2$ ha grado 3. Anche «Convergente» aiuta: un'approssimazione, per quanto buona, resta diversa dal valore esatto.
:::
