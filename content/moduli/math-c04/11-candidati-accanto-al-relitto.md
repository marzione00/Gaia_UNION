---
id: m11
titolo: Candidati accanto al relitto
sottotitolo: Dialogo fra le due metà di una nave da esplorazione precipitata, dove la posizione di un radiofaro, la lunghezza di un cavo e una famiglia di equazioni con parametro mostrano la differenza fra i candidati trovati con il calcolo e le soluzioni effettive
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:relitto
concetti: equazioni con valore assoluto; equazioni irrazionali e verifica; parametro che cambia il grado; formula risolutiva e discriminante; insieme soluzione
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Valori assoluti e radicali», «Candidati e soluzioni effettive» e «Quando un parametro cambia il grado»; il dialogo è di fantasia
c-ve: vesc
---
## La scena {#scena}

Il Naufragium Verver è una nave da esplorazione della stessa classe di quelle che servono ancora il sistema. È precipitata quindici anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata. L'aria densa, {{pBar|1}} bar al suolo, ha frenato la caduta, e lo scafo è arrivato a terra spezzato in due, ma riconoscibile. Recuperarlo richiederebbe di riportarlo oltre la velocità di fuga del pianeta, {{ve|1}} km/s, e nessuno ci ha mai provato. Le due metà giacciono lungo una linea quasi retta: la prua a un capo, la poppa dodici metri più in là.

Arrigo Sacchetti deve installare un radiofaro e una telecamera per un rilievo, e ha chiesto aiuto a Livia Righini. Ortensia Balestrieri le ha raggiunte con il quaderno della lezione.

## Il dialogo {#dialogo}

**Arrigo.** Mettiamo un'asse lungo la linea dei due tronconi, in metri, con lo zero sulla prua e la poppa a 12. Il radiofaro va messo in un punto la cui distanza dalla prua sia il doppio della distanza dalla poppa. È per una questione di potenza dei segnali.

**Livia.** Se il punto è $x$, la distanza dalla prua è $|x|$ e quella dalla poppa è $|x-12|$. L'equazione è $|x|=2|x-12|$.

**Ortensia.** Come la sciogli?

**Livia.** Divido l'asse in tre intervalli, secondo il segno delle espressioni dentro i valori assoluti. Per $x<0$ entrambe sono negative: $-x=-2(x-12)$, cioè $x=24$. Ma 24 non sta nell'intervallo $x<0$, quindi lo scarto.

**Ortensia.** Bene. Quel 24 è sbagliato soltanto per quell'intervallo, e il calcolo che lo ha prodotto è corretto. Vai avanti.

**Livia.** Fra 0 e 12, $|x|=x$ e $|x-12|=12-x$: $x=24-2x$, cioè $x=8$. Sta nell'intervallo, lo tengo. Oltre 12, entrambe positive: $x=2x-24$, cioè $x=24$, e questa volta sta nell'intervallo. Le soluzioni sono 8 e 24.

**Arrigo.** Due posti possibili, uno fra i tronconi e uno oltre la poppa. Controllo: a 8 metri, 8 dalla prua e 4 dalla poppa; a 24, 24 e 12. Funzionano entrambi. Scegliamo 8, perché oltre la poppa il terreno scende verso una colata.

**Ortensia.** Notate che il numero 24 è comparso due volte, una come candidato da scartare e una come soluzione. Il calcolo in ogni intervallo produce candidati; il confronto con l'intervallo decide.

**Livia.** Adesso la telecamera?

**Arrigo.** L'albero della telecamera è a cinque metri dalla prua, perpendicolarmente all'asse. Il cavo va dall'albero a un punto dell'asse, e il tecnico mi ha detto che il cavo è lungo un metro più della distanza del punto dalla prua, misurata lungo l'asse verso la poppa.

**Livia.** La distanza fra l'albero e il punto $x$ è l'ipotenusa di un triangolo rettangolo con cateti 5 e $x$: $\sqrt{x^2+25}$. L'equazione è $\sqrt{x^2+25}=x+1$.

**Ortensia.** Prima di elevare al quadrato?

**Livia.** Il primo membro è una radice principale, positivo. Allora serve $x+1\ge0$, cioè $x\ge-1$. Elevo: $x^2+25=x^2+2x+1$, i quadrati si cancellano, e resta $2x=24$, $x=12$. Rispetta la condizione. Verifica: $\sqrt{169}=13=12+1$.

**Arrigo.** Dodici metri: il cavo arriva proprio alla poppa. Ma se il tecnico si fosse sbagliato, e il cavo fosse un metro più corto della distanza, $\sqrt{x^2+25}=x-1$?

**Livia.** La condizione diventa $x\ge1$. Elevando, $x^2+25=x^2-2x+1$, cioè $x=-12$, che viola la condizione. Nessuna soluzione.

**Ortensia.** E ha senso, geometricamente. L'ipotenusa è sempre più lunga di un cateto: $\sqrt{x^2+25}$ supera $|x|$, e quindi supera anche $x-1$. Il cavo più corto della distanza lungo l'asse non può esistere. Il valore $-12$ risolve l'equazione gemella, $\sqrt{x^2+25}=1-x$: un cavo verso un punto dall'altra parte della prua.

**Livia.** Quindi la condizione sul segno conta davvero. Scarta proprio le soluzioni che appartengono a un'altra domanda.

**Arrigo.** Ultima cosa, prima che il sole scenda. Il programma di puntamento della telecamera usa un'equazione che dipende da un parametro $m$, regolato a mano: $(m-1)x^2+2x+1=0$. Per certi valori di $m$ il programma si blocca.

**Ortensia.** Livia, che cosa vedi?

**Livia.** Se $m$ è diverso da 1, l'equazione è di secondo grado e il discriminante vale $4-4(m-1)=8-4m$. Ci sono due soluzioni per $m<2$, una sola per $m=2$, nessuna per $m>2$.

**Ortensia.** E se $m=1$?

**Livia.** Allora il termine in $x^2$ sparisce, e l'equazione diventa $2x+1=0$, di primo grado: $x=-\tfrac12$. La formula risolutiva, invece, avrebbe un $2(m-1)=0$ al denominatore.

**Arrigo.** Ecco perché il programma si blocca: divide per $2(m-1)$ senza controllare. Per $m=1$ c'è una soluzione perfettamente buona, e la formula non la vede.

**Ortensia.** È il caso in cui un parametro cambia il grado. La discussione deve cominciare dal coefficiente del termine di grado più alto, e separare il valore che lo annulla, prima di usare qualsiasi formula pensata per il grado pieno.

## Un controllo con il grafico {#grafico}

Tornata alla colonia, Livia disegna le due situazioni. Per il radiofaro traccia i grafici di $y=|x|$ e di $y=2|x-12|$: il primo è una V con il vertice nell'origine, il secondo una V più ripida con il vertice in 12. Le due figure si incontrano in due punti, di ascisse 8 e 24, come aveva trovato il calcolo. Il grafico mostra anche perché a sinistra dell'origine mancano soluzioni, dato che lì la V ripida sta sempre sopra l'altra.

Per il cavo traccia $y=\sqrt{x^2+25}$, una curva sempre più alta di $y=|x|$ che si avvicina alle due semirette della V allontanandosi dall'origine. La retta $y=x+1$, inclinata come la semiretta destra ma più alta di un'unità, incontra la curva in un solo punto, a $x=12$. La retta $y=x-1$, più bassa della semiretta, resta sempre sotto la curva: nessuna intersezione, e nessuna soluzione. Il disegno conferma il ragionamento di Ortensia con un'immagine che si ricorda più facilmente di un calcolo.

## Che cosa resta {#bilancio}

Le tre situazioni del dialogo hanno la stessa struttura. Il calcolo produce candidati: con i valori assoluti, uno per ogni intervallo; con i radicali, quelli dell'equazione elevata al quadrato; con un parametro, quelli della formula per il grado pieno. Le soluzioni effettive sono i candidati che rispettano le condizioni: l'intervallo, il segno del membro senza radice, il valore del parametro che non cambia il grado. La verifica per sostituzione conferma il risultato, e la geometria, quando c'è, spiega perché alcune equazioni non hanno soluzioni. Arrigo sistema il programma con una riga che controlla il caso $m=1$, e il radiofaro comincia a trasmettere dal punto a otto metri dalla prua.

## Domande di controllo {#controllo}

::: esercizio Un valore assoluto con tre intervalli [avanzato]
Risolvi $|x-2|+|x+1|=5$, dividendo l'asse nei tre intervalli definiti da $-1$ e $2$.
>>> soluzione
Per $x<-1$: $-(x-2)-(x+1)=5$, cioè $-2x+1=5$, $x=-2$, accettabile. Per $-1\le x\le2$: $-(x-2)+(x+1)=3$, e $3=5$ è falso: nessuna soluzione. Per $x>2$: $2x-1=5$, $x=3$, accettabile. Le soluzioni sono $-2$ e 3. Geometricamente, la somma delle distanze da 2 e da $-1$ vale almeno 3, e vale 5 in due punti esterni all'intervallo.
:::

::: esercizio La condizione di segno [avanzato]
Risolvi $\sqrt{x+5}=x-1$ imponendo la condizione prima di elevare al quadrato.
>>> soluzione
Serve $x-1\ge0$, cioè $x\ge1$, oltre al dominio $x\ge-5$. Elevando: $x+5=x^2-2x+1$, cioè $x^2-3x-4=0$, con candidati 4 e $-1$. Il valore $-1$ viola $x\ge1$; resta $x=4$, e la verifica dà $\sqrt9=3=4-1$.
:::

::: esercizio Il parametro e il grado [avanzato]
Discuti l'equazione $(k+2)x^2-4x+1=0$ al variare di $k$.
>>> soluzione
Per $k=-2$ l'equazione è di primo grado, $-4x+1=0$, con la soluzione $x=1/4$. Per $k\neq-2$ il discriminante è $16-4(k+2)=8-4k$: due soluzioni reali per $k<2$, una doppia per $k=2$, nessuna per $k>2$. Il caso $k=-2$ va trattato a parte, perché la formula avrebbe denominatore nullo.
:::
