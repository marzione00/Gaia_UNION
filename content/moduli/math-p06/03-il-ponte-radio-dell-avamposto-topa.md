---
id: m03
titolo: Il ponte radio dell'avamposto Topa
sottotitolo: Capitolo di approfondimento su due geometrie dei collegamenti, a partire dal ponte radio di un avamposto di ricerca e dalla rete di antenne che copre il pianeta; la somma dei punti di una curva ellittica con corde e tangenti, la stessa curva su un campo finito e l'accordo su un segreto, poi i triangoli sferici con la formula di Girard e la formula di Eulero per una rete di triangoli
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: curve ellittiche e legge di gruppo; curve ellittiche su campi finiti e crittografia; geometria sferica e formula di Girard; formula di Eulero e caratteristica
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», capitoli «Una cubica sulla quale si possono sommare punti» e «Misurare sulla sfera e contare su una superficie», paragrafi «Dalla seconda intersezione alla terza», «Corde, tangenti e casi eccezionali», «Quando il campo è finito, il disegno diventa una tabella», «Moltiplicare un punto, condividere un segreto», «Triangoli che abitano una sfera», «Contare le lune per misurare un triangolo», «Dagli angoli al numero delle facce» e «Una superficie con un foro cambia il conteggio», e problemi AV-P06.03, AV-P06.04 e AV-P06.11; il ponte radio e la rete di antenne sono di fantasia
---
## Un ponte radio da proteggere {#ponte}

L'avamposto Topa sorge a 1,8 chilometri dalla colonia {{colonia}}, ai piedi di una mesa. Vi lavorano dieci ricercatori, che studiano l'età degli strati di roccia e un piccolo animale a sei zampe che vive soltanto sulle mesa del pianeta. I dati arrivano alla colonia attraverso un ponte radio, e Ornella Manganaro, che cura le comunicazioni dell'avamposto, deve rinnovare il sistema che cifra i messaggi. Le due stazioni devono accordarsi su una chiave segreta parlando su un canale che chiunque può ascoltare. Domitilla Ciampolini porta la classe all'avamposto, perché la soluzione usata da Ornella nasce da una curva.

## Una cubica sulla quale si sommano punti {#cubica}

Ornella disegna la curva $y^2=x^3-x+1$. Le curve della forma $y^2=x^3+ax+b$, con $4a^3+27b^2\ne0$, si chiamano curve ellittiche; il nome viene dagli integrali usati per misurare le ellissi, e la curva non è un'ellisse. La condizione sui coefficienti esclude punti in cui la curva si incrocia o forma una punta; qui $4\cdot(-1)^3+27=23$.

Una retta che passa per due punti della curva la incontra in un terzo punto. Sostituendo $y=m(x-x_1)+y_1$ nell'equazione si ottiene un polinomio di terzo grado nelle ascisse delle intersezioni, la cui somma delle radici è $m^2$; conoscendo due radici, la terza è $x_3=m^2-x_1-x_2$. La somma $P+Q$ si definisce riflettendo il terzo punto rispetto all'asse orizzontale:
$$x(P+Q)=m^2-x_1-x_2,\qquad y(P+Q)=m\big(x_1-x(P+Q)\big)-y_1.$$
Con $P=(0,1)$ e $Q=(1,1)$ la retta è orizzontale, $m=0$, e incontra la curva anche in $(-1,1)$: la somma è $P+Q=(-1,-1)$, che sta ancora sulla curva perché $(-1)^2=-1+1+1$. Il calcolo usa soltanto la somma delle radici, una delle relazioni fra coefficienti e radici di un polinomio, e mai una formula risolutiva per il terzo grado. Gisella Frassinelli chiede perché riflettere. Ornella risponde che senza riflessione l'operazione non avrebbe un elemento neutro e non formerebbe un gruppo.

Quando i due punti coincidono, la corda diventa la tangente, di pendenza $m=(3x_1^2+a)/(2y_1)$. Per $P=(0,1)$ si ha $m=-1/2$, la tangente incontra la curva in $(1/4,7/8)$, e il raddoppio è $2P=(1/4,-7/8)$; infatti $49/64=1/64-1/4+1$. Se la retta è verticale non c'è un terzo punto nel piano, e serve un punto aggiunto, il punto all'infinito $O$ nella direzione verticale, che nelle coordinate omogenee è $[0:1:0]$. Si pone $P+O=P$, e l'opposto di $(x,y)$ è $(x,-y)$. Con queste regole l'operazione è commutativa, ha un neutro e gli opposti; l'associatività richiede una dimostrazione lunga, che qui si assume. I punti della curva formano un gruppo commutativo. Tutte le formule usano soltanto le quattro operazioni: da punti razionali si ottengono punti razionali.

## Una curva con diciannove punti {#finito}

Il ponte radio non lavora con numeri reali. Ornella sostituisce i numeri con i resti modulo 17, nei quali ogni resto diverso da zero ha un inverso, e considera la curva $y^2=x^3+2x+2$. La condizione sui coefficienti vale $4\cdot8+27\cdot4=140\equiv4$, diverso da zero. Il punto $P=(5,1)$ sta sulla curva, perché $125+10+2=137\equiv1$. Per raddoppiarlo si divide $3\cdot25+2=77\equiv9$ per 2; poiché l'inverso di 2 è 9, la pendenza è $9\cdot9\equiv13$, e si ottiene $2P=(6,3)$. Poi $3P=P+2P=(10,6)$. La parola pendenza ricorda l'origine delle formule, e ha perso ogni significato di inclinazione.

La curva ha diciotto punti con coordinate fra 0 e 16, più il punto $O$: le ascisse che ammettono soluzioni sono 0, 3, 5, 6, 7, 9, 10, 13 e 16, ciascuna con due ordinate opposte, e la classe le trova provando i diciassette valori di $x$ e cercando quali valori di $x^3+2x+2$ sono quadrati modulo 17. Sommando ripetutamente $P$ si attraversano tutti: $4P=(3,1)$, $5P=(9,16)$, $7P=(0,6)$, $8P=(13,7)$, $16P=(10,11)$, e $19P=O$. Il punto $P$ ha ordine 19, e il gruppo è fatto dei suoi multipli. Disegnati su una griglia, i punti sembrano sparsi a caso: la retta che unisce $P$ e $2P$ sul foglio non ha alcun rapporto con la loro somma.

## Un segreto condiviso {#segreto}

La scrittura $kP$ indica la somma di $k$ copie di $P$, e si calcola in fretta per raddoppi: per $13P$ bastano $2P$, $4P$ e $8P$, e due somme, perché $13=8+4+1$. Il numero di operazioni cresce come il numero delle cifre binarie di $k$. Il problema inverso, ricavare $k$ da $P$ e da $kP$, si chiama logaritmo discreto ellittico, e per curve con un numero enorme di punti nessuno conosce un metodo rapido.

Lo scambio di Ornella funziona così. La stazione dell'avamposto sceglie un intero segreto $a$ e trasmette $A=aP$; la stazione della colonia sceglie $b$ e trasmette $B=bP$. L'avamposto calcola $aB$, la colonia calcola $bA$, e i due punti coincidono, perché $a(bP)=(ab)P=b(aP)$. Sulla curva di prova, con $a=5$ e $b=7$, viaggiano sul canale $A=(9,16)$ e $B=(0,6)$, e il punto comune è $35P=16P=(10,11)$, perché $P$ ha ordine 19. Il punto comune viene poi trasformato in una chiave. Domitilla confronta lo scambio con il sistema a chiave pubblica basato sulle potenze modulo un intero composto, studiato nel corso di aritmetica: quello si appoggia sulla difficoltà di scomporre un numero in fattori, questo sulla difficoltà del logaritmo discreto in un gruppo di punti. Sono problemi diversi, e la strategia comune è un'operazione diretta rapida accompagnata da un'operazione inversa che si ritiene lenta.

Gisella osserva che chi ascolta il canale può provare tutti i diciannove multipli e scoprire i segreti. Ornella conferma: la curva di prova mostra la correttezza dello scambio e nessuna sicurezza. Il sistema reale usa curve con un numero di punti di molte decine di cifre, per le quali la difficoltà del logaritmo discreto è un'ipotesi ben sostenuta, e nessun teorema la garantisce. Inoltre lo scambio da solo tace sull'identità di chi parla. Un intruso che si mettesse in mezzo potrebbe accordarsi separatamente con le due stazioni, e per escluderlo servono firme o chiavi già note.

## Triangoli sulla superficie del pianeta {#sfera}

Il ponte radio fa parte di una rete di antenne che dovrà coprire il pianeta, e Ornella studia la geometria della rete sulla superficie, che è quasi una sfera di raggio $R\approx4555$ chilometri. Un piano che passa per il centro taglia la sfera in un cerchio massimo, e gli archi di cerchio massimo sono i percorsi più brevi sulla superficie: hanno il ruolo dei segmenti. Il triangolo con un vertice al polo e due sull'equatore, a 90 gradi di longitudine l'uno dall'altro, ha tre angoli retti, e la somma degli angoli è 270 gradi.

Due semicirconferenze massime con gli stessi estremi delimitano uno spicchio, detto luna, che con un angolo $\alpha$ in radianti occupa la frazione $\alpha/(2\pi)$ della sfera, cioè un'area $2\alpha R^2$. Prolungando i lati di un triangolo di angoli $\alpha$, $\beta$, $\gamma$ si ottengono sei lune, che coprono il triangolo e il suo antipodo tre volte ciascuno e il resto della sfera una volta. Sommando le aree si ottiene $4R^2(\alpha+\beta+\gamma)=4\pi R^2+4K$, cioè la formula di Girard
$$K=R^2(\alpha+\beta+\gamma-\pi).$$
Il triangolo con tre angoli retti ha area $\pi R^2/2$, un ottavo della sfera. Per un triangolo equilatero di antenne con lati di 100 chilometri, l'area è circa 4330 chilometri quadrati, e l'eccesso degli angoli è $4330/4555^2\approx2{,}1\cdot10^{-4}$ radianti, circa 43 secondi d'arco: piccolo, e misurabile con un buon teodolite. Sulla Terra, più grande, lo stesso triangolo avrebbe un eccesso di circa la metà. Se l'area resta fissa e il raggio cresce, l'eccesso $K/R^2$ tende a zero: il comportamento del piano, con la somma degli angoli uguale a 180 gradi, ricompare come limite su regioni piccole rispetto al pianeta.

## Contare vertici, spigoli e facce {#eulero}

La rete di antenne divide la superficie in triangoli. Ornella mostra che la formula di Girard contiene un conteggio. Siano $V$ i vertici, $E$ i lati e $T$ i triangoli di una rete che copre tutta la sfera. Ogni triangolo ha tre lati e ogni lato appartiene a due triangoli, quindi $3T=2E$. Attorno a ogni vertice gli angoli fanno un giro completo, e la somma di tutti gli angoli è $2\pi V$. Sommando Girard su tutti i triangoli, le aree coprono la sfera: $4\pi R^2=R^2(2\pi V-\pi T)$, cioè $2V-T=4$. Con $E=3T/2$ si ottiene
$$V-E+T=2.$$
È la formula di Eulero, che vale per ogni poliedro convesso con $F$ facce: $V-E+F=2$. Per il tetraedro $4-6+4=2$, per il cubo $8-12+6=2$, per l'ottaedro $6-12+8=2$. Una rete di dodici antenne collegate soltanto a triangoli deve avere $E=3V-6=30$ collegamenti e $F=2V-4=20$ triangoli; Ornella la usa per controllare il progetto, che ne prevedeva 31.

La quantità $V-E+F$ si chiama caratteristica di Eulero, e dipende dalla superficie. Gisella chiede che cosa succederebbe su una superficie con un foro. Domitilla costruisce un toro incollando i lati opposti di un quadrato, divide il quadrato in una griglia di tre per tre con una diagonale in ogni casella, e conta sull'oggetto incollato nove vertici, ventisette spigoli e diciotto triangoli: $9-27+18=0$. Nessuna deformazione continua trasforma la sfera nel toro, perché dovrebbe conservare un numero che vale 2 da una parte e 0 dall'altra.

## Domande di controllo {#controllo}

::: esercizio Una somma sulla cubica [base]
Sulla curva $y^2=x^3-x+1$ calcola la somma di $(0,1)$ e $(1,-1)$ e verifica che il risultato sta sulla curva.
>>> soluzione
La pendenza è $(-1-1)/(1-0)=-2$. L'ascissa della somma è $4-0-1=3$, l'ordinata $(-2)(0-3)-1=5$. Infatti $25=27-3+1$.
:::

::: esercizio Un raddoppio verticale [medio]
Sulla curva $y^2=x^3-x$ calcola $2(1,0)$ e spiega perché la formula della pendenza non si applica. La curva è non singolare?
>>> soluzione
Il punto ha ordinata zero, la tangente è verticale e il raddoppio è $O$; la formula dividerebbe per $2y=0$. Si ha $4a^3+27b^2=-4\ne0$, quindi la curva è non singolare.
:::

::: esercizio Un accordo con segreti piccoli [medio]
Sulla curva $y^2=x^3+2x+2$ modulo 17, con $P=(5,1)$ di ordine 19, le stazioni scelgono $a=2$ e $b=3$. Quali punti viaggiano sul canale, e qual è il punto comune?
>>> soluzione
Viaggiano $A=2P=(6,3)$ e $B=3P=(10,6)$. Il punto comune è $6P$; raddoppiando $3P$ con pendenza $(3\cdot100+2)/12\equiv11$ si ottiene $(16,13)$, e lo stesso punto si ottiene come $4P+2P=(3,1)+(6,3)$.
:::

::: esercizio Un triangolo sferico [medio]
Calcola l'area di un triangolo sferico con angoli di 90, 75 e 60 gradi su una sfera di raggio $R$. Quanti triangoli piani hanno gli stessi angoli?
>>> soluzione
La somma è 225 gradi, l'eccesso 45 gradi, cioè $\pi/4$, e l'area è $\pi R^2/4$. Nessun triangolo piano ha quegli angoli, perché la loro somma supera 180 gradi.
:::
