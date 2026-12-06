---
id: m03
titolo: Le bande dell'aria sopra la stazione Vapa
sottotitolo: Capitolo sulle vibrazioni collettive, a partire dallo spettro infrarosso dell'aria registrato in una stazione meteorologica; due masse accoppiate e i loro modi normali, la matrice delle masse e il problema agli autovalori generalizzato, la massa ridotta e l'effetto di un isotopo, il conteggio dei modi, gli stiramenti di una molecola lineare, il dipolo che sceglie le bande visibili e la simmetria dei modi dell'acqua
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: modi normali di oscillatori accoppiati; problema generalizzato e matrice delle masse; massa ridotta ed effetto isotopico; conteggio dei modi vibrazionali; stiramenti simmetrico e antisimmetrico; attività infrarossa e derivata del dipolo; simmetria dei modi vibrazionali
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Due masse e due movimenti collettivi», «La matrice delle masse e il problema generalizzato», «Coordinate interne e frequenze», «Una molecola lineare a tre nuclei» e «Il dipolo seleziona le vibrazioni visibili nell'infrarosso»; numeri d'onda fondamentali di anidride carbonica, acqua e monossido di carbonio dalla tabella dei modi vibrazionali del database HITRAN; lo spettrometro della stazione è di fantasia
---
## Uno spettro sopra la stazione {#spettro}

La stazione meteorologica Vapa registra ogni giorno temperatura e pressione, e i suoi dati confermano una conclusione già nota ai coloni di {{colonia}}: l'effetto serra dell'atmosfera alza la temperatura media al suolo di circa cinquanta gradi rispetto a quella che il pianeta avrebbe senza aria. Nazario Crisafulli, il chimico che lavora con la luce infrarossa, ha aggiunto alla stazione uno spettrometro rivolto verso il cielo, che misura la radiazione infrarossa emessa dall'aria verso il suolo. Lo spettro non è uniforme. Mostra una banda intensa attorno a 667 onde per centimetro, cioè a una lunghezza d'onda di 15 micrometri, un'altra a 2349, e un insieme di bande dovute al vapore acqueo. Clementina Bertolini propone alla classe la domanda che guida il modulo: perché l'anidride carbonica e l'acqua assorbono ed emettono proprio a quelle frequenze, mentre altre molecole dell'aria restano quasi trasparenti?

Il numero d'onda $\tilde\nu$, l'inverso della lunghezza d'onda, è proporzionale alla frequenza, ed è l'unità abituale della spettroscopia. Una molecola vibra con frequenze di decine di migliaia di miliardi di oscillazioni al secondo, e la luce infrarossa può scambiare energia con le sue vibrazioni. Per capire quali vibrazioni esistono bisogna prima studiare sistemi con più coordinate accoppiate.

## Due masse e due movimenti collettivi {#due}

Si considerino due carrelli uguali di massa $m$ su una rotaia, legati fra loro e alle due pareti da tre molle uguali di costante $k$. Con $x_1$ e $x_2$ spostamenti dall'equilibrio, le equazioni del moto sono
$$m\ddot x_1=-2kx_1+kx_2,\qquad m\ddot x_2=kx_1-2kx_2.$$
Ciascuna equazione contiene entrambe le coordinate: il moto di un carrello influenza l'altro attraverso la molla centrale. Sommando e sottraendo, però, le equazioni si separano. La coordinata $Q_+=(x_1+x_2)/\sqrt2$ obbedisce a $m\ddot Q_+=-kQ_+$, la coordinata $Q_-=(x_1-x_2)/\sqrt2$ a $m\ddot Q_-=-3kQ_-$. Sono due oscillatori indipendenti, con pulsazioni $\sqrt{k/m}$ e $\sqrt{3k/m}$.

Un modo normale è un movimento collettivo nel quale tutte le coordinate oscillano con la stessa pulsazione e con rapporti fissi fra le ampiezze. Nel primo modo i carrelli si muovono insieme, la molla centrale non lavora e il ritmo è più lento. Nel secondo si muovono in versi opposti, la molla centrale si deforma il doppio e il ritmo è più rapido. Se si sposta soltanto il primo carrello e lo si lascia, entrambi i modi risultano eccitati, e la loro sovrapposizione produce un fenomeno vistoso: l'energia passa lentamente dal primo carrello al secondo e poi ritorna, con un ritmo fissato dalla differenza fra le due pulsazioni.

## La matrice delle masse {#masse}

In generale, per $s$ coordinate raccolte nel vettore $x$, l'energia cinetica è $\tfrac12\dot x^TM\dot x$ e quella potenziale, nell'approssimazione armonica attorno a un minimo, $\tfrac12x^TKx$. Le matrici $M$ e $K$ sono simmetriche, $M$ è definita positiva e $K$ semidefinita positiva. Le equazioni del moto diventano $M\ddot x+Kx=0$, e cercando soluzioni della forma $x=v\cos(\omega t+\varphi)$ si ottiene
$$Kv=\omega^2Mv.$$
È un problema agli autovalori generalizzato, perché le masse compaiono in una matrice invece che in un unico numero. Per ricondurlo a un problema ordinario si definisce la radice quadrata simmetrica $M^{1/2}$, che per masse cartesiane è la diagonale delle radici, e si pone $u=M^{1/2}v$:
$$M^{-1/2}KM^{-1/2}\,u=\omega^2u.$$
La matrice a sinistra è simmetrica, quindi i suoi autovalori sono reali e i suoi autovettori si possono scegliere ortonormali. Tornando ai vettori $v$, l'ortogonalità ordinaria degli $u$ diventa ortogonalità rispetto alle masse: $v_i^TMv_j=0$ per modi distinti. Gli autovalori sono $\omega^2\ge0$; gli autovalori nulli corrispondono a movimenti senza deformazione delle molle, come la traslazione rigida di una molecola libera.

Rosolino Landolfi chiede perché sia necessario il peso delle masse. Nazario risponde con un esempio che vedremo fra poco: in una molecola con atomi di masse diverse due vibrazioni possono avere vettori di spostamento non perpendicolari nel senso ordinario, e restano indipendenti perché lo sono nel prodotto pesato.

## Massa ridotta ed effetto isotopico {#isotopi}

La molecola più semplice ha due nuclei, di masse $m_1$ e $m_2$, uniti da un legame che si comporta come una molla di costante $k$ attorno alla distanza di equilibrio. Il moto si separa in una traslazione del centro di massa e in una vibrazione della distanza relativa, con pulsazione
$$\omega=\sqrt{\frac k\mu},\qquad \mu=\frac{m_1m_2}{m_1+m_2}.$$
La massa ridotta $\mu$ è minore di entrambe le masse ed è dominata dalla più leggera. La costante $k$ è fissata dagli elettroni: nell'approssimazione che separa il moto lento dei nuclei da quello rapido degli elettroni, l'energia potenziale dipende soltanto dalle posizioni dei nuclei, qualunque sia la loro massa. Ne segue l'effetto isotopico. Sostituendo un nucleo con un suo isotopo la costante resta la stessa, cambia la massa ridotta, e la frequenza scala come $1/\sqrt\mu$.

Il monossido di carbonio più comune vibra a 2143 onde per centimetro. Sostituendo il carbonio 12 con il carbonio 13 la massa ridotta passa da circa 6,86 a 7,17 unità atomiche, e la frequenza prevista scende a circa 2095. Lo stesso calcolo, rovesciato, dà la costante del legame: con la massa ridotta del monossido più comune risultano circa 1860 newton al metro, una molla molto più rigida di qualunque molla di laboratorio.

## Contare i modi {#conteggio}

Una molecola di $N$ nuclei ha $3N$ coordinate cartesiane. Tre combinazioni descrivono la traslazione rigida e tre la rotazione rigida, che non deformano i legami; restano $3N-6$ modi vibrazionali. Per una molecola lineare le rotazioni attorno all'asse non spostano i nuclei, quindi le rotazioni effettive sono due e i modi vibrazionali $3N-5$. L'acqua, piegata, ha tre modi. L'anidride carbonica, lineare, ne ha quattro: due stiramenti lungo l'asse e due piegamenti, uno nel piano del foglio e uno perpendicolare, che hanno la stessa frequenza per simmetria e si dicono degeneri.

## Una molecola lineare a tre nuclei {#triatomica}

Un modello utile è una catena libera di tre masse $m$, $M$, $m$ unite da due molle uguali di costante $k$, che rappresenta gli stiramenti dell'anidride carbonica. Il problema generalizzato ha tre soluzioni. La prima ha pulsazione nulla e vettore $(1,1,1)$: è la traslazione. La seconda ha vettore $(1,0,-1)$, con il nucleo centrale fermo e quelli esterni che si allontanano e si avvicinano insieme, e pulsazione $\sqrt{k/m}$: è lo stiramento simmetrico. La terza ha vettore $(1,-2m/M,1)$, con i nuclei esterni che si muovono nello stesso verso e quello centrale in verso opposto, e pulsazione
$$\omega_a=\sqrt{\frac km\left(1+\frac{2m}M\right)}.$$
È lo stiramento antisimmetrico. Se $M\neq m$ i due vettori hanno un prodotto scalare ordinario diverso da zero; la verifica con la matrice delle masse dà invece $m\cdot1+M\cdot0+m\cdot(-1)=0$, e lo stesso vale fra lo stiramento antisimmetrico e la traslazione.

Con le masse dell'ossigeno e del carbonio il modello prevede un rapporto fra le due frequenze di circa 1,91. Lo spettro reale dà 2349 per l'antisimmetrico e 1388 per il simmetrico, con un rapporto di 1,69. Il modello coglie l'ordine e la forma dei movimenti, mentre le frequenze vere dipendono da un potenziale più complicato, che accoppia i due legami fra loro e con il piegamento. Nazario sottolinea la lezione: le frequenze reali non si ricavano inserendo masse e una sola costante elastica.

## Il dipolo sceglie le vibrazioni {#dipolo}

Un campo elettrico oscillante scambia energia con una molecola, nell'approssimazione di dipolo, attraverso il momento di dipolo elettrico $\mu_d$. Sviluppando il dipolo nella coordinata normale $Q$ di un modo,
$$\mu_d(Q)=\mu_d(0)+\left(\frac{\partial\mu_d}{\partial Q}\right)_0Q+\dots,$$
il termine costante non dipende dalla vibrazione, mentre quello lineare oscilla con la frequenza del modo. Un fondamentale è attivo nell'infrarosso, al primo ordine, se la derivata del dipolo rispetto alla sua coordinata è diversa da zero.

Nello stiramento simmetrico dell'anidride carbonica la molecola conserva il suo centro di simmetria, il dipolo resta nullo in ogni istante e il modo è inattivo nell'infrarosso; si osserva invece con la diffusione Raman. Lo stiramento antisimmetrico e i piegamenti spostano le cariche in modo asimmetrico, creano un dipolo oscillante e assorbono a 2349 e a 667 onde per centimetro. Una molecola biatomica con due nuclei uguali, come l'azoto, conserva la simmetria nella sua unica vibrazione ed è inattiva. Il criterio riguarda dunque la variazione del dipolo: l'anidride carbonica è priva di dipolo permanente e assorbe, l'acqua ne possiede uno e assorbe con tutti e tre i modi.

La banda a 667 onde per centimetro ha un ruolo speciale. Il suolo, a circa 294 kelvin, emette radiazione termica con il massimo vicino a 10 micrometri, e la banda a 15 micrometri cade in una regione dove l'emissione è ancora intensa. L'aria la assorbe e la riemette in parte verso il basso, ed è questa radiazione che lo spettrometro della stazione registra.

## La simmetria dei modi {#simmetria}

L'acqua ha la simmetria di un gruppo con quattro operazioni: l'identità, una rotazione di mezzo giro attorno all'asse che divide l'angolo fra i legami, e due riflessioni in piani che contengono quell'asse. Ogni modo vibrazionale si comporta in modo definito sotto queste operazioni: la sua coordinata resta invariata, con carattere $+1$, oppure cambia segno, con carattere $-1$. I due modi che conservano tutte le simmetrie, lo stiramento simmetrico a 3657 e il piegamento a 1595 onde per centimetro, appartengono alla specie $A_1$; lo stiramento antisimmetrico a 3756 cambia segno sotto la rotazione e sotto una delle riflessioni e appartiene alla specie $B_1$. Si scrive $2A_1+B_1$. Le tre componenti del dipolo appartengono anch'esse a specie definite, e un fondamentale è attivo quando la sua specie coincide con quella di una componente del dipolo; per l'acqua questo accade per tutti e tre i modi. La tabella dei caratteri trasforma così una domanda fisica in un controllo combinatorio, che si può fare prima di qualunque misura.

::: esercizio Contare i modi [base]
Trova il numero di modi vibrazionali dell'ammoniaca, con quattro nuclei e geometria piramidale, dell'acido cianidrico, lineare con tre nuclei, e del metano, con cinque nuclei.
>>> soluzione
Ammoniaca $3\cdot4-6=6$, acido cianidrico $3\cdot3-5=4$, metano $3\cdot5-6=9$. Alcuni modi possono essere degeneri, quindi il numero di frequenze distinte può essere minore.
:::

::: esercizio Un isotopo dell'ossigeno [medio]
Stima il numero d'onda del monossido di carbonio con ossigeno 18, sapendo che quello con ossigeno 16 vibra a 2143 onde per centimetro. Usa masse di 12,000, 15,995 e 17,999 unità atomiche.
>>> soluzione
Le masse ridotte sono circa 6,856 e 7,200 unità; il rapporto delle frequenze è $\sqrt{6{,}856/7{,}200}\approx0{,}976$, e il numero d'onda previsto circa 2091.
:::

::: esercizio Ortogonalità pesata [avanzato]
Nella catena $m$, $M$, $m$ verifica che lo stiramento antisimmetrico $(1,-2m/M,1)$ è ortogonale alla traslazione nel prodotto pesato dalle masse, e calcola il suo prodotto scalare ordinario con la traslazione.
>>> soluzione
Il prodotto pesato è $m-2m+m=0$. Il prodotto ordinario è $2-2m/M$, diverso da zero se $M\neq m$; per l'anidride carbonica vale circa $-0{,}67$. L'indipendenza dei modi richiede il peso delle masse.
:::
