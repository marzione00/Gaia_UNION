---
id: m07
titolo: Tre prove ai piedi del monolite Velgi
sottotitolo: Mentre si misura l'altezza di un monolite di granito, tre dimostrazioni che trasformano tre ricette in teoremi; il residuo perpendicolare che rende minima la somma dei quadrati, la mediana che rende minima la somma delle distanze e la combinazione dei vincoli che limita ogni piano ammesso
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: minimi quadrati e proiezione ortogonale; mediana e media come scelte ottime; programmazione lineare e certificati; regioni ammissibili e convessità; norme e distanze
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Tre misure, due parametri e una proiezione», «Una sede centrale: mediana oppure media» e «Una regione costruita con semipiani»
---
## Tre misure di un'altezza {#misure}

Il Monolithus Velgi è un blocco di granito alto una quarantina di metri e lungo 163, sopravvissuto all'erosione che ha consumato le rocce circostanti, più fratturate. Sulla roccia della base grava una pressione di circa 1,1 MPa, il peso della colonna di granito che le sta sopra. Senza più il carico delle rocce scomparse, il granito si è disteso appena, e il suo strato esterno si sfoglia in gusci curvi. Lamberto Lucchesini sta misurando l'altezza del monolite con un telemetro da tre posizioni diverse, per la carta dei dintorni della colonia {{colonia}}, e ottiene 39,6, 40,3 e 40,2 m.

Fosca Benvenuti propone di prendere la media, 40,03 m; un compagno propone la mediana, 40,2 m. Romilda Ferracuti dice che entrambe le proposte sono le risposte giuste a domande diverse, e che per esserne sicuri servono due dimostrazioni. La terza riguarderà il certificato delle serre di Ismo.

## Prima prova: il residuo perpendicolare {#proiezione}

**Enunciato.** Sia $y$ un vettore di $m$ misure e sia $P$ l'insieme delle previsioni di un modello lineare, cioè delle combinazioni di alcune colonne $c_1,\dots,c_k$. Se una previsione $\hat y$ di $P$ è tale che il residuo $r=y-\hat y$ è perpendicolare a ciascuna colonna, allora per ogni altra previsione $p$ di $P$ si ha $\|y-p\|^2=\|r\|^2+\|\hat y-p\|^2$, e quindi $\hat y$ è l'unica previsione che rende minima la somma dei quadrati degli scarti.

**Dimostrazione.** Il vettore $\hat y-p$ è differenza di due combinazioni delle colonne, quindi è anch'esso una combinazione $a_1c_1+\dots+a_kc_k$. Il residuo è perpendicolare a ogni colonna, cioè $r\cdot c_j=0$ per ogni $j$, e di conseguenza $r\cdot(\hat y-p)=a_1\,(r\cdot c_1)+\dots+a_k\,(r\cdot c_k)=0$. Scrivendo $y-p=r+(\hat y-p)$ e sviluppando il quadrato della lunghezza,
$$\|y-p\|^2=\|r\|^2+2\,r\cdot(\hat y-p)+\|\hat y-p\|^2=\|r\|^2+\|\hat y-p\|^2.$$
Il secondo termine è positivo per ogni $p$ diverso da $\hat y$, quindi ogni altra previsione ha una somma dei quadrati degli scarti più grande. È il teorema di Pitagora in uno spazio con $m$ dimensioni.

Per le tre misure del monolite il modello è una costante: le previsioni sono i vettori $a\,(1,1,1)$. La condizione di perpendicolarità chiede $r\cdot(1,1,1)=0$, cioè che la somma degli scarti sia zero, e questo accade esattamente quando $a$ è la media delle misure. La media è quindi il valore che rende minima la somma dei quadrati degli scarti. Romilda sottolinea che la prova ha dato un minimo vero e la sua unicità senza alcun calcolo differenziale.

## Seconda prova: la mediana {#mediana}

**Enunciato.** Dati $n$ numeri ordinati $x_1\le x_2\le\dots\le x_n$, la somma $S(z)=|z-x_1|+\dots+|z-x_n|$ è minima quando $z$ è la mediana: il dato centrale se $n$ è dispari, un qualunque punto fra i due dati centrali se $n$ è pari.

**Dimostrazione.** Per due numeri $a\le b$, la somma $|z-a|+|z-b|$ vale almeno $b-a$, perché $z$ dista da $a$ e da $b$ almeno quanto $a$ e $b$ distano fra loro, e vale esattamente $b-a$ quando $z$ sta fra $a$ e $b$. Si accoppiano i dati estremi: $x_1$ con $x_n$, $x_2$ con $x_{n-1}$, e così via. Ogni coppia dà un intervallo $[x_i;x_{n+1-i}]$, e gli intervalli sono uno dentro l'altro, perché si stringono verso il centro. Se $n$ è pari, l'intervallo più interno è quello fra i due dati centrali, contenuto in tutti gli altri: ogni $z$ in esso rende minima ogni coppia contemporaneamente, e quindi la somma. Se $n$ è dispari, resta un dato centrale senza coppia; il punto $z$ uguale a quel dato sta in tutti gli intervalli e annulla anche il termine rimasto. Nessun altro punto fa meglio, perché ogni termine è già al suo minimo.

Per le misure del monolite la mediana è 40,2 m. Fosca aggiunge una quarta misura, sbagliata per un errore di puntamento, di 44,0 m. La media sale a 41,0 m, quasi un metro in più; la mediana diventa qualunque valore fra 40,2 e 40,3, quasi invariata. La prova spiega il perché: la mediana dipende soltanto dall'ordine dei dati, e un dato estremo, comunque lontano, conta come qualunque altro dato da quella parte.

Fosca chiede se la mediana abbia una versione nel piano, per esempio per scegliere un punto che renda minima la somma delle distanze da molti luoghi sparsi sulla carta. Romilda risponde che esiste e si chiama mediana geometrica. La prova per accoppiamento richiede però un'idea diversa, perché nel piano i punti mancano di un ordine naturale lungo una retta. Per tre luoghi il problema era già stato studiato nel Seicento, e la soluzione è un punto da cui i tre luoghi si vedono, in molti casi, sotto angoli di 120°. Per molti luoghi la posizione si calcola soltanto con procedimenti approssimati. La media, invece, resta semplice in qualunque dimensione: è il baricentro dei punti.

## Terza prova: un limite per ogni piano {#certificato}

Nelle serre di Ismo una combinazione dei vincoli aveva dimostrato che nessun piano di semina supera 26,5. Romilda generalizza il ragionamento.

**Enunciato.** Si cerchino valori $x_1,\dots,x_n\ge0$ che rendano massimo $c_1x_1+\dots+c_nx_n$, rispettando vincoli della forma $a_{i1}x_1+\dots+a_{in}x_n\le b_i$, per $i=1,\dots,m$. Se esistono moltiplicatori $u_1,\dots,u_m\ge0$ tali che, per ogni $j$, la somma $u_1a_{1j}+\dots+u_ma_{mj}$ sia almeno $c_j$, allora per ogni scelta ammessa
$$c_1x_1+\dots+c_nx_n\le u_1b_1+\dots+u_mb_m.$$

**Dimostrazione.** Si moltiplica ogni vincolo per il suo $u_i$: poiché $u_i\ge0$, la disuguaglianza conserva il verso. Sommando tutti i vincoli moltiplicati, il membro destro diventa $u_1b_1+\dots+u_mb_m$, e il membro sinistro diventa una somma in cui ogni $x_j$ ha come coefficiente $u_1a_{1j}+\dots+u_ma_{mj}$. Questo coefficiente è almeno $c_j$, e $x_j\ge0$: quindi il membro sinistro è almeno $c_1x_1+\dots+c_nx_n$. Concatenando le due disuguaglianze si ottiene l'enunciato.

Nelle serre i moltiplicatori 0, 2,5 e 0,5 per acqua, superficie e lavoro danno i coefficienti $0\cdot2+2{,}5+0{,}5=3$ per i fagioli e $0+2{,}5+1{,}5=4$ per le patate, esattamente quelli del raccolto, e il limite $2{,}5\cdot7+0{,}5\cdot18=26{,}5$. Fosca nota il ruolo della condizione $x_j\ge0$: senza di essa un coefficiente maggiore di $c_j$ moltiplicato per un $x_j$ negativo darebbe un numero più piccolo, e la catena si spezzerebbe. Romilda aggiunge che il teorema dà un limite superiore per ogni scelta di moltiplicatori ammessi; che il limite migliore coincida proprio con l'ottimo è un risultato più profondo della programmazione lineare, il teorema di dualità, che qui si assume.

## Che cosa resta {#bilancio}

La prima prova dimostra che, nei minimi quadrati, il residuo perpendicolare alle colonne individua l'unico minimo, e che per un modello costante il minimo è la media. La seconda dimostra che la mediana rende minima la somma delle distanze, con un argomento di accoppiamento che spiega anche la sua resistenza ai dati estremi. La terza dimostra che ogni combinazione dei vincoli con moltiplicatori non negativi, dominante sull'obiettivo, ne limita il valore. In tutte e tre la geometria o l'ordine sostituiscono il calcolo differenziale. Lamberto scrive sulla carta un'altezza di 40,2 m, con l'indicazione del criterio usato.

## Domande di controllo {#controllo}

::: esercizio La media come proiezione [avanzato]
Per le misure 2, 5, 8 e 9, verifica che il residuo rispetto alla media è perpendicolare a $(1,1,1,1)$ e calcola la somma dei quadrati per $a$ uguale alla media e per $a=7$, controllando la relazione di Pitagora.
>>> soluzione
Media 6, residuo $(-4,-1,2,3)$, somma 0. Somma dei quadrati con $a=6$: $16+1+4+9=30$. Con $a=7$: $25+4+1+4=34=30+4\cdot1^2$, perché $\|\hat y-p\|^2=4\cdot(7-6)^2=4$.
:::

::: esercizio Mediana di sei misure [avanzato]
Trova tutti i valori che rendono minima $|z-1|+|z-2|+|z-4|+|z-7|+|z-8|+|z-20|$ e il valore minimo.
>>> soluzione
La mediana è l'intervallo fra 4 e 7. Le coppie danno $(20-1)+(8-2)+(7-4)=19+6+3=28$.
:::

::: esercizio Un certificato più debole [avanzato]
Nelle serre di Ismo, verifica che i moltiplicatori 2 per l'acqua, 0 per la superficie e 1 per il lavoro sono ammessi, e calcola il limite che danno. Perché è meno utile di 26,5?
>>> soluzione
Coefficienti: fagioli $2\cdot2+0+1=5\ge3$, patate $2\cdot1+0+3=5\ge4$. Il limite è $2\cdot10+1\cdot18=38$, vero ma lontano dall'ottimo 26,5: dimostra soltanto che nessun piano supera 38.
:::
