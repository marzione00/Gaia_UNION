---
id: m17
titolo: Le parole delle trasformazioni
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dalla forma quadratica alla dimensione di similitudine, con il significato di ogni termine, un esempio preso dai luoghi visitati e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: coniche e forme quadratiche; celle di Voronoi; retta di Eulero; punti razionali sulle coniche; piano proiettivo e punti all'infinito; curve ellittiche e legge di gruppo; curve ellittiche su campi finiti e crittografia; curve di Bézier e algoritmo di de Casteljau; polinomi di Bernstein e raccordi; gruppi di simmetria e gruppo diedrale; azioni, orbite e stabilizzatori; orientazione e chiralità; geometria sferica e formula di Girard; formula di Eulero e caratteristica; trasformazioni di Möbius e birapporto; disco di Poincaré e geometria iperbolica; leggi di potenza e scale logaritmiche; frattali e dimensione di similitudine
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi da «Il termine misto indica assi nascosti» a «Una dimensione che segue il rapporto di scala»
---
Durante il percorso Gisella Frassinelli ha annotato, accanto a ogni termine nuovo, il caso in cui la regola smetteva di valere. Domitilla Ciampolini l'ha aiutata a ricavarne trenta voci per la scuola della colonia {{colonia}}. Ogni voce spiega il significato del termine, lo illustra con un esempio tratto dai luoghi del pianeta e segnala, quando serve, l'equivoco più diffuso.

## Come sono ordinate le voci {#ordine}

L'ordine delle voci riproduce quello dei capitoli. Il primo gruppo raccoglie le parole delle coniche e delle coordinate, il secondo quelle delle curve ellittiche, il terzo quelle delle curve disegnate con punti di controllo. Il quarto riguarda le simmetrie e l'orientazione, il quinto le superfici curve, il disco iperbolico e le figure che si ripetono a ogni scala. Dentro ciascun gruppo le nozioni di partenza precedono quelle che le richiedono.

## Coniche e coordinate {#coniche}

**Forma quadratica.** La parte di secondo grado di un'equazione, $Ax^2+Bxy+Cy^2$, raccolta in una matrice simmetrica. Gli autovettori della matrice danno gli assi della conica: la piazza della colonia, $5x^2+4xy+2y^2=9$, ha gli assi nelle direzioni $(2,1)$ e $(-1,2)$, inclinate rispetto alla griglia della città.

**Discriminante.** Il numero $B^2-4AC$, negativo per le ellissi, positivo per le iperboli, nullo per le parabole. Classifica la parte quadratica, e l'esistenza della figura dipende anche dal termine noto: $u^2+v^2=-1$ ha discriminante negativo e nessun punto reale.

**Cella di Voronoi.** L'insieme dei punti più vicini a un centro che a ogni altro. Con la distanza in linea d'aria è un'intersezione di semipiani, quindi convessa, come i territori dei tre pozzi della colonia. Con il tempo di cammino i confini si piegano.

**Retta di Eulero.** La retta su cui stanno circocentro, baricentro e ortocentro di un triangolo, con il baricentro a un terzo della distanza fra gli altri due. Prendendo il circocentro come origine, l'ortocentro ha vettore $a+b+c$. Nel triangolo equilatero i tre punti coincidono.

**Punto razionale.** Un punto con coordinate razionali. Sulla circonferenza unitaria si ottengono tutti, tranne uno, con le rette di pendenza razionale per $(-1,0)$; la pendenza $1/2$ dà $(3/5,4/5)$. La circonferenza $x^2+y^2=3$ non ne ha nessuno.

**Punto all'infinito.** Un punto del piano proiettivo, scritto $[X:Y:0]$, che rappresenta una direzione. Due rette parallele si incontrano nel punto all'infinito della loro direzione, come le strade parallele di un disegno in prospettiva.

## Curve ellittiche {#cubiche}

**Curva ellittica.** Una curva $y^2=x^3+ax+b$ con $4a^3+27b^2\ne0$, completata da un punto all'infinito $O$. Il nome viene dagli integrali delle ellissi; la curva non è un'ellisse. Senza la condizione sui coefficienti la curva ha un nodo o una cuspide.

**Legge di gruppo.** La somma di due punti di una curva ellittica: la retta che li unisce incontra la curva in un terzo punto, che si riflette rispetto all'asse orizzontale. Ha neutro $O$ ed è associativa, una proprietà difficile da dimostrare. Sulla curva $y^2=x^3-x+1$, $(0,1)+(1,1)=(-1,-1)$.

**Raddoppio.** La somma di un punto con sé stesso, calcolata con la tangente. Sulla curva modulo 17 dell'avamposto, $2(5,1)=(6,3)$. Raddoppiare le coordinate dà un punto che in generale non sta sulla curva.

**Ordine di un punto.** Il più piccolo $k$ positivo con $kP=O$. Il punto $(5,1)$ della curva modulo 17 ha ordine 19, e i suoi multipli percorrono tutti i diciannove punti della curva.

**Logaritmo discreto.** Il problema di ricavare $k$ conoscendo $P$ e $kP$. Per curve con circa $2^{256}$ punti i migliori metodi noti richiedono circa $2^{128}$ passi; nessun teorema dimostra che non esista un metodo rapido.

**Scambio di Diffie e Hellman.** Due parti pubblicano $aP$ e $bP$ e calcolano entrambe $abP$, senza mai trasmettere $a$ e $b$. Lo scambio garantisce un punto comune e lascia aperta l'identità delle parti; contro un intruso servono chiavi già note, come quelle memorizzate nella sonda Orase.

## Curve di controllo {#bezier}

**Punto di controllo.** Uno dei punti che determinano una curva di Bézier. La curva passa per il primo e per l'ultimo, e in generale per nessuno degli altri: l'arco delle serre di Orali con il controllo centrale a 2 metri sale soltanto fino a 1 metro.

**Algoritmo di de Casteljau.** Il calcolo di un punto della curva con interpolazioni successive sui lati del poligono di controllo. Fermato a un parametro, divide la curva in due tratti con nuovi controlli, senza cambiarla.

**Polinomi di Bernstein.** I pesi $\binom ni(1-t)^{n-i}t^i$ con cui i punti di controllo entrano nella curva. Sono non negativi e sommano a uno, e coincidono con le probabilità della distribuzione binomiale.

**Inviluppo convesso.** Il più piccolo insieme convesso che contiene i punti di controllo. La curva vi resta dentro, perché ogni suo punto è una media pesata dei controlli; questo non le impedisce di formare un cappio.

**Raccordo.** L'unione di due curve senza salti e senza spigoli. Per due cubiche servono un estremo comune e tre controlli allineati, con segmenti uguali se si vuole anche la stessa velocità. La curvatura può comunque saltare, come all'ingresso dell'arco di cerchio della miniera Elra.

**Curva di Bézier razionale.** Una curva di Bézier con pesi, divisa per la somma pesata. Con i controlli $(1,0)$, $(1,1)$, $(0,1)$ e il peso $1/\sqrt2$ al centro traccia esattamente un quarto di circonferenza, che nessuna curva polinomiale produce.

## Simmetrie e orientazione {#simmetrie}

**Gruppo diedrale.** Il gruppo delle otto simmetrie del quadrato, quattro rotazioni e quattro riflessioni. L'ordine conta: ruotare e poi riflettere è diverso da riflettere e poi ruotare, e vale $srs=r^{-1}$.

**Azione di un gruppo.** Il modo in cui gli elementi di un gruppo trasformano gli oggetti di un insieme, rispettando la composizione. Le simmetrie del quadrato agiscono sui vertici, sulle diagonali e sulle decorazioni delle piastrelle.

**Orbita.** L'insieme delle immagini di un oggetto sotto tutte le trasformazioni del gruppo. Le decorazioni con due vertici colorati formano due orbite, adiacenti e opposti, e quindi sono soltanto due tipi diversi.

**Stabilizzatore.** L'insieme delle trasformazioni che lasciano fermo un oggetto. La grandezza dell'orbita è il numero degli elementi del gruppo diviso per quello dello stabilizzatore: per un vertice del quadrato, $8/2=4$.

**Determinante orientato.** Il numero $\det(v_1-v_0,v_2-v_0,v_3-v_0)$ di quattro vertici di un tetraedro, sei volte il volume con segno. Le rotazioni lo conservano, le riflessioni ne cambiano il segno.

**Chiralità.** La proprietà di un oggetto di essere diverso dalla propria immagine speculare, come le due forme dei cristalli di quarzo o i due enantiomeri dell'acido lattico. Un oggetto è achirale se ha una simmetria di determinante $-1$, che può anche non essere uno specchio piano.

## Superfici, dischi e scale {#superfici}

**Formula di Girard.** L'area di un triangolo sferico di raggio $R$ è $R^2(\alpha+\beta+\gamma-\pi)$. Sul globo della miniera Camar l'ottante, con tre angoli retti, ha area $\pi R^2/2$. Gli angoli vanno espressi in radianti.

**Caratteristica di Eulero.** Il numero $V-E+F$ di una suddivisione di una superficie: 2 per la sfera e per i poliedri convessi, 0 per il toro e per la cornice con un foro. Va contato dopo aver identificato i lati incollati.

**Trasformazione di Möbius.** Una funzione $(az+b)/(cz+d)$ con $ad-bc\ne0$, estesa al punto all'infinito. Manda cerchi e rette in cerchi e rette e conserva gli angoli; le rotazioni del cielo sull'astrolabio dell'osservatorio Isne sono trasformazioni di Möbius.

**Birapporto.** La combinazione $\frac{(z_1-z_3)(z_2-z_4)}{(z_1-z_4)(z_2-z_3)}$ di quattro punti, che ogni trasformazione di Möbius conserva anche quando cambia tutte le distanze. Per 0, 1, 2 e 3 vale $4/3$.

**Disco di Poincaré.** Il disco unitario con la misura $ds=2R|dz|/(1-|z|^2)$, nella quale il bordo è a distanza infinita, le rette sono archi ortogonali al bordo e la somma degli angoli di un triangolo è minore di 180 gradi.

**Dimensione di similitudine.** Per una figura fatta di $N$ copie di sé ridotte di un fattore $r$, il numero $\log N/\log(1/r)$: circa 1,26 per la curva di Koch, 1,58 per il triangolo di Sierpiński. Si stima come pendenza di una legge di potenza su assi logaritmici, come per i canali di Ulqua, e vale se le copie non si sovrappongono troppo.

## Per verificare le voci {#verifica}

::: esercizio Due voci a confronto [base]
Spiega con un esempio la differenza fra un'orbita e uno stabilizzatore nel gruppo del quadrato.
>>> soluzione
Per un vertice, l'orbita è l'insieme dei quattro vertici, le sue possibili immagini; lo stabilizzatore è l'insieme delle due trasformazioni che lo lasciano fermo, l'identità e la riflessione nella diagonale che lo contiene. Il prodotto delle loro grandezze, $4\cdot2$, è il numero degli elementi del gruppo.
:::

::: esercizio Quale voce chiarisce [base]
Un compagno sostiene che una molecola senza piani di simmetria è sicuramente chirale. Con quali voci del glossario gli rispondi?
>>> soluzione
«Chiralità», perché un oggetto è achirale quando possiede una simmetria qualunque di determinante $-1$, anche diversa da uno specchio, e «Determinante orientato», che spiega perché le simmetrie di determinante $-1$ invertono l'orientazione. Una rotazione seguita da una riflessione può conservare l'oggetto senza che esista un piano di simmetria.
:::
