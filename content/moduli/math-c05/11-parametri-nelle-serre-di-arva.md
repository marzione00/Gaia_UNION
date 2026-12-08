---
id: m11
titolo: Parametri nelle serre di Arva
sottotitolo: Dialogo fra i telai delle serre abbandonate, dove tre regole del vecchio programma di controllo, ciascuna con un parametro, mostrano come cambia l'insieme soluzione di una disequazione quando cambia un numero che non è l'incognita
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:serre-abbandonate
concetti: disequazioni con parametro; segno del trinomio e discriminante; disequazioni fratte e punti esclusi; disequazioni di secondo grado; valore assoluto come distanza
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Ordine, trasformazioni e dominio», «Quadratiche: fattori, vertice e discriminante» e «Frazioni: distinguere zeri e punti vietati»; il dialogo è di fantasia
c-fl: flux
---
## La scena {#scena}

Le Domus vitreae Arva sono state abbandonate ventuno anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila. La luce era sufficiente, perché il flusso della stella, {{fl|2}} volte quello che la Terra riceve dal Sole, bastava alle colture con l'aiuto delle lampade, ma l'acqua per irrigarle arrivava da {{colonia}}, e dopo il terzo raccolto perduto il consiglio decise di concentrare le risorse altrove. Sotto le lastre infrante, qualche pianta delle vecchie colture si è propagata da sola ed è tornata selvatica.

Mirella Scarabelli, che da apprendista aveva lavorato qui, accompagna Sveva Chiaramonti e Galeazzo Malaspina a recuperare il vecchio calcolatore di controllo. Nella memoria ci sono le regole del programma, e Mirella vuole capire se qualcuna si possa riusare nelle Domus vitreae Liva.

## Il dialogo {#dialogo}

**Mirella.** La prima regola riguarda le pompe. Dice: la portata $x$ deve soddisfare $(a-1)\,x\le a^2-1$, dove $a$ è un numero che il tecnico regolava ogni stagione.

**Galeazzo.** Divido per $a-1$ e ottengo $x\le a+1$.

**Sveva.** Lo puoi fare sempre?

**Galeazzo.** No, scusate. Il verso dipende dal segno di $a-1$. Se $a>1$ il divisore è positivo e resta $x\le a+1$. Se $a<1$ è negativo, il verso si inverte, e viene $x\ge a+1$.

**Sveva.** E se $a=1$?

**Galeazzo.** Allora la disequazione diventa $0\cdot x\le0$, cioè $0\le0$, vera per ogni $x$. Con $a=1$ qualunque portata va bene.

**Mirella.** Ecco perché nel registro c'è scritto, accanto alla regola: «con $a=1$ il controllo è disattivato». Pensavo fosse un errore.

**Sveva.** È la regola che si disattiva da sola. Tre valori del parametro, tre insiemi di forma diversa: una semiretta verso sinistra, una verso destra, tutta la retta. La discussione deve elencarli tutti, e il caso in cui il coefficiente dell'incognita si annulla va trattato per primo.

**Mirella.** La seconda regola è per le lampade. Il margine fra la luce fornita e quella richiesta dalle piante, durante il giorno, era scritto come $x^2-kx+4$, dove $x$ è una grandezza legata all'ora e $k$ un parametro della varietà coltivata. Il programma voleva il margine positivo per ogni valore di $x$.

**Galeazzo.** Cioè $x^2-kx+4>0$ per ogni $x$. Il coefficiente di $x^2$ è positivo, la parabola è rivolta verso l'alto, e resta tutta sopra l'asse quando non lo tocca mai, cioè quando il discriminante è negativo.

**Sveva.** Quanto vale il discriminante?

**Galeazzo.** $k^2-16$. Deve essere negativo: $k^2<16$, cioè $|k|<4$, cioè $-4<k<4$.

**Sveva.** E per $k=4$?

**Galeazzo.** Il discriminante è nullo, il trinomio diventa $(x-2)^2$, che si annulla in $x=2$. Il margine è positivo ovunque tranne in un punto, dove è zero. La richiesta stretta non è soddisfatta.

**Mirella.** Quindi con una varietà che avesse $k$ uguale a 4, a un certo momento della giornata la luce sarebbe stata appena sufficiente, senza alcun margine.

**Sveva.** Esatto. Notate che qui la domanda è diversa dalle solite: cerchiamo i valori del parametro per cui la disequazione vale per tutti gli $x$, invece dei valori di $x$ per cui vale. La risposta è un intervallo di valori di $k$.

**Galeazzo.** E se il coefficiente di $x^2$ fosse stato negativo?

**Sveva.** Allora la parabola sarebbe rivolta verso il basso, e prima o poi scenderebbe sotto l'asse: nessun valore del parametro renderebbe il margine positivo dappertutto. Il segno del coefficiente principale si guarda prima del discriminante.

**Mirella.** L'ultima regola è la più strana. Riguarda il rapporto fra due flussi d'acqua, e dice: $\dfrac{x-a}{x-2}\ge0$.

**Galeazzo.** Il denominatore vieta $x=2$ in ogni caso. Il numeratore si annulla in $x=a$. La soluzione dipende da dove sta $a$ rispetto a 2.

**Sveva.** Fai i casi.

**Galeazzo.** Se $a<2$, gli zeri ordinati sono $a$ e 2: il quoziente è positivo prima di $a$, negativo fra $a$ e 2, positivo dopo 2. Con l'uguaglianza ammessa in $a$ e vietata in 2, la soluzione è $(-\infty;a]\cup(2;+\infty)$. Se $a>2$, l'ordine si scambia: $(-\infty;2)\cup[a;+\infty)$.

**Sveva.** E se $a=2$?

**Galeazzo.** Il quoziente diventa $(x-2)/(x-2)$, che vale 1 dove esiste. La disequazione è vera per ogni $x$ tranne 2: la soluzione è $(-\infty;2)\cup(2;+\infty)$.

**Mirella.** Anche qui il caso particolare cambia tutto.

**Sveva.** E anche qui il punto vietato resta vietato, anche quando il quoziente si semplifica. È lo stesso principio della prima regola: i valori del parametro che fanno coincidere due punti speciali, o annullano un coefficiente, vanno trattati a parte.

## Un controllo con il grafico {#grafico}

Tornati alla colonia, Galeazzo disegna i grafici dei tre casi dell'ultima regola. Per $a=0$, il grafico di $y=x/(x-2)$ taglia l'asse orizzontale nell'origine e ha un asintoto verticale in $x=2$: è sopra l'asse prima di 0 e dopo 2, sotto fra i due. Per $a=4$ il punto di attraversamento si sposta a destra dell'asintoto, e la zona sotto l'asse diventa l'intervallo fra 2 e 4. Per $a=2$ il grafico è la retta orizzontale $y=1$ con un buco in $x=2$, sempre sopra l'asse dove esiste.

Sveva fa notare che, al variare di $a$, lo zero del numeratore scorre lungo l'asse e attraversa l'asintoto. Il caso particolare $a=2$ è il momento in cui lo zero e il punto vietato coincidono, e la zona negativa si riduce a niente. Un grafico che si muove con il parametro rende visibile perché la discussione abbia tre casi.

**Galeazzo.** C'è un modo per controllare la discussione senza rifare tutti i conti?

**Sveva.** Scegli un valore del parametro per ogni caso e risolvi la disequazione con quel numero, come se fosse un esercizio senza lettere. Se i risultati corrispondono alle formule della discussione, è probabile che la discussione sia giusta. È il numero di prova, applicato al parametro invece che all'incognita.

## Che cosa resta {#bilancio}

Una disequazione con un parametro è una famiglia di disequazioni, e la sua discussione elenca come cambia l'insieme soluzione al variare del parametro. Il caso in cui si annulla il coefficiente dell'incognita, o in cui due punti speciali coincidono, si tratta per primo. Una domanda diversa chiede per quali valori del parametro la disequazione vale per ogni $x$: per un trinomio la risposta viene dal segno del coefficiente principale e dal discriminante. Mirella ricopia le tre regole sul suo quaderno, con le discussioni accanto, per il programma delle Domus vitreae Liva.

## Domande di controllo {#controllo}

::: esercizio Un parametro e un coefficiente [avanzato]
Discuti la disequazione $(k+3)\,x>k+3$ al variare di $k$.
>>> soluzione
Per $k>-3$ il coefficiente è positivo e si ottiene $x>1$. Per $k<-3$ è negativo, il verso si inverte e si ottiene $x<1$. Per $k=-3$ la disequazione diventa $0>0$, falsa per ogni $x$: l'insieme soluzione è vuoto.
:::

::: esercizio Sempre positivo [avanzato]
Per quali valori di $m$ il trinomio $x^2+mx+9$ è positivo per ogni $x$? E per quali è positivo o nullo per ogni $x$?
>>> soluzione
Il coefficiente di $x^2$ è positivo. Il discriminante è $m^2-36$: negativo per $-6<m<6$, e allora il trinomio è sempre positivo. Per $m=\pm6$ il discriminante è nullo e il trinomio è un quadrato, positivo o nullo ovunque. Quindi «positivo o nullo per ogni $x$» vale per $-6\le m\le6$.
:::

::: esercizio Il quoziente con parametro [avanzato]
Risolvi $\dfrac{x-a}{x+1}<0$ nei casi $a=3$, $a=-1$ e $a=-4$.
>>> soluzione
Con $a=3$ il quoziente è negativo fra $-1$ e 3: $(-1;3)$. Con $a=-1$ il quoziente vale 1 dove esiste, e la disequazione non ha soluzioni. Con $a=-4$ il quoziente è negativo fra $-4$ e $-1$: $(-4;-1)$.
:::
