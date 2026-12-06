---
id: m07
titolo: Tre prove sotto il monolite Pegi
sottotitolo: Tre dimostrazioni complete scritte all'ombra di un monolite di granito: il birapporto di quattro punti resta invariato sotto ogni trasformazione di Möbius, la grandezza di un'orbita è il numero degli elementi del gruppo diviso per quello dello stabilizzatore, e un oggetto rigido è achirale se e soltanto se possiede una simmetria che inverte l'orientazione
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: trasformazioni di Möbius e birapporto; azioni, orbite e stabilizzatori; orientazione e chiralità; gruppi di simmetria e gruppo diedrale
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «Cerchi generalizzati, angoli e birapporti», «Seguire un oggetto sotto tutte le trasformazioni», «Un tetraedro con quattro vertici riconoscibili» e «Etichette identiche e simmetrie improprie», e problema AV-P06.07
---
## Una parete che si sfoglia {#monolite}

Il monolite Pegi è un blocco di granito alto 38 metri e lungo 201, rimasto in piedi mentre l'erosione portava via le rocce intorno, più fratturate. Alla base la roccia regge una pressione di circa 0,7 megapascal, circa sette decimi di quella che reggerebbe un monolite della stessa altezza sulla Terra, perché la gravità è minore nella stessa proporzione. Liberato dal carico delle rocce erose, il granito si espande appena e si stacca in lastre curve parallele alla superficie. La classe di Domitilla Ciampolini fa sosta sotto la parete durante un'escursione dalla colonia {{colonia}}, e Gisella Frassinelli chiede di completare tre dimostrazioni lasciate a metà nei capitoli, con l'enunciato separato dalla prova.

## Prima prova: il birapporto {#birapporto}

**Enunciato.** Siano $z_1,z_2,z_3,z_4$ quattro numeri complessi distinti e sia $f(z)=(az+b)/(cz+d)$ una trasformazione di Möbius, con $ad-bc\ne0$, definita nei quattro punti. Allora il birapporto
$$[z_1,z_2;z_3,z_4]=\frac{(z_1-z_3)(z_2-z_4)}{(z_1-z_4)(z_2-z_3)}$$
non cambia sostituendo ogni $z_k$ con $f(z_k)$.

**Dimostrazione.** Per due punti $u$ e $v$ in cui $f$ è definita si calcola la differenza delle immagini, riducendo allo stesso denominatore:
$$f(u)-f(v)=\frac{(au+b)(cv+d)-(av+b)(cu+d)}{(cu+d)(cv+d)}=\frac{(ad-bc)(u-v)}{(cu+d)(cv+d)},$$
perché nel numeratore i termini $acuv$ e $bd$ si cancellano e restano $adu+bcv-adv-bcu$. Nel birapporto delle immagini compaiono quattro differenze. Il fattore $ad-bc$ compare due volte sopra e due volte sotto, e si semplifica. Il fattore $cz_k+d$ di ciascun punto compare una volta in una differenza del numeratore e una volta in una del denominatore: $z_1$ compare in $z_1-z_3$ e in $z_1-z_4$, $z_2$ in $z_2-z_4$ e in $z_2-z_3$, $z_3$ in $z_1-z_3$ e in $z_2-z_3$, $z_4$ in $z_2-z_4$ e in $z_1-z_4$. Tutti questi fattori si cancellano, e resta il birapporto dei punti di partenza.

Gisella verifica con i punti 0, 1, 2 e 3, il cui birapporto è $\frac{(-2)(-2)}{(-3)(-1)}=\frac43$. La trasformazione $f(z)=1/(z+1)$ li manda in 1, $1/2$, $1/3$ e $1/4$, e il birapporto delle immagini è $\frac{(2/3)(1/4)}{(3/4)(1/6)}=\frac43$. Nessuna delle distanze è rimasta uguale; la combinazione di quattro punti sì. Domitilla aggiunge che con le convenzioni del punto all'infinito l'enunciato si estende anche ai punti mandati in $\infty$. Ne ricava una conseguenza. Se due trasformazioni di Möbius $f$ e $g$ coincidono in tre punti distinti $z_2$, $z_3$, $z_4$, la composizione $h=g^{-1}\circ f$ li lascia fermi, e per ogni altro punto $z$ si ha $[h(z),z_2;z_3,z_4]=[z,z_2;z_3,z_4]$. Come funzione del primo punto il birapporto è a sua volta una trasformazione di Möbius, quindi iniettiva, e ne segue $h(z)=z$. Una trasformazione di Möbius è determinata dalle immagini di tre punti, come una trasformazione affine del piano è determinata dalle immagini di tre punti non allineati.

## Seconda prova: orbite e stabilizzatori {#orbite}

**Enunciato.** Un gruppo finito $G$ agisce su un insieme $X$. Per ogni $x$ in $X$, il numero delle immagini di $x$ è uguale a $|G|$ diviso per il numero degli elementi del gruppo che lasciano $x$ fermo.

**Dimostrazione.** Si indichino con $G_x$ lo stabilizzatore di $x$ e con $Gx$ la sua orbita. Due elementi $g$ e $h$ del gruppo danno la stessa immagine, $g\cdot x=h\cdot x$, esattamente quando $h^{-1}g\cdot x=x$, cioè quando $h^{-1}g$ appartiene a $G_x$, cioè quando $g$ appartiene all'insieme $hG_x$ dei prodotti di $h$ per gli elementi dello stabilizzatore. Questo insieme ha $|G_x|$ elementi, perché la moltiplicazione a sinistra per $h$ è iniettiva. Ogni immagine è quindi prodotta da esattamente $|G_x|$ elementi del gruppo, e gli elementi del gruppo si dividono in blocchi disgiunti di quella grandezza, uno per ogni immagine. Perciò $|G|=|Gx|\cdot|G_x|$.

Gisella propone la verifica sul gruppo del quadrato, con otto elementi. Un vertice ha uno stabilizzatore di due elementi, l'identità e la riflessione nella diagonale che lo contiene, e un'orbita di quattro vertici. Il centro del quadrato ha come stabilizzatore tutto il gruppo, e un'orbita di un solo punto. Il punto medio di un lato ha uno stabilizzatore di due elementi, l'identità e la riflessione nell'asse perpendicolare a quel lato, e un'orbita di quattro punti medi.

## Terza prova: chiralità {#chiralita}

**Enunciato.** Un oggetto rigido $X$, con le sue etichette, è sovrapponibile alla sua immagine in uno specchio mediante rotazioni e traslazioni se e soltanto se possiede una simmetria che conserva le etichette e ha determinante $-1$. In particolare, quattro punti non complanari con quattro etichette diverse formano un oggetto chirale.

**Dimostrazione.** Sia $M$ una riflessione, che ha determinante $-1$. Se un movimento $T$, composto da una rotazione e da una traslazione e quindi di determinante $+1$, sovrappone $M(X)$ a $X$ con le etichette, allora $T\circ M$ manda $X$ in sé conservando le etichette e ha determinante $(+1)(-1)=-1$. Viceversa, se $S$ è una simmetria di $X$ con determinante $-1$, la trasformazione $S\circ M^{-1}$ ha determinante $+1$, è un movimento, e manda $M(X)$ in $X$. Per la seconda parte, ai quattro punti $v_0,\dots,v_3$ si associa il numero
$$D=\det\big(v_1-v_0,\ v_2-v_0,\ v_3-v_0\big),$$
sei volte il volume orientato del tetraedro, diverso da zero perché i punti non sono complanari. Una trasformazione $x\mapsto Ax+t$ che manda ogni $v_k$ in sé, come deve fare una simmetria che conserva quattro etichette diverse, moltiplica $D$ per $\det A$, e deve lasciarlo uguale; quindi $\det A=+1$. L'oggetto non ha simmetrie di determinante $-1$, e per la prima parte non è sovrapponibile alla sua immagine speculare.

Gisella calcola $D$ per i vertici $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$ e $(-1,-1,1)$ di un tetraedro regolare, presi in quest'ordine: si ottiene $-16$, e cambiando segno alla prima coordinata di tutti i vertici si ottiene $+16$. Le distanze sono identiche, l'orientazione è opposta. Domitilla fa notare che la prima parte della prova chiede una simmetria qualunque di determinante $-1$, che può essere una riflessione in un piano, l'inversione rispetto a un punto o una rotazione seguita da una riflessione. L'assenza di piani di simmetria non basta quindi a dimostrare la chiralità. Gisella costruisce un esempio con l'inversione $x\mapsto-x$: otto punti, a coppie opposte rispetto all'origine, con le due metà etichettate allo stesso modo. L'inversione conserva l'oggetto e ha determinante $-1$, quindi l'oggetto è achirale per la prima parte della prova, comunque siano disposti i punti e anche se nessuno specchio lo conserva.

## Che cosa resta {#bilancio}

Le tre prove usano strumenti diversi. La prima è un calcolo algebrico, nel quale i fattori si cancellano a coppie. La seconda è un argomento di conteggio, che divide il gruppo in blocchi uguali. La terza usa il determinante come grandezza che i movimenti conservano e gli specchi cambiano di segno. Gisella osserva che le lastre del monolite, che si staccano curve e sovrapposte, sono tutte diverse eppure si somigliano: come gli oggetti di un'orbita, sono immagini l'una dell'altra soltanto in modo approssimato.

## Domande di controllo {#controllo}

::: esercizio Un birapporto da controllare [base]
Calcola il birapporto di 0, 1, 2 e 3 dopo la trasformazione $f(z)=2z+5$.
>>> soluzione
Le immagini sono 5, 7, 9 e 11, e il birapporto è $\frac{(5-9)(7-11)}{(5-11)(7-9)}=\frac{16}{12}=\frac43$, come prima.
:::

::: esercizio Un tetraedro e il suo specchio [medio]
Calcola il determinante orientato per il tetraedro etichettato $A=(0,0,0)$, $B=(1,0,0)$, $C=(0,2,0)$, $D=(0,0,3)$ e per la sua immagine nel piano $x=0$.
>>> soluzione
La matrice delle differenze rispetto ad $A$ è diagonale con elementi 1, 2 e 3: il determinante vale 6. Riflettendo, il primo elemento diventa $-1$ e il determinante $-6$. Nessuna rotazione sovrappone i vertici corrispondenti.
:::

::: esercizio Un'orbita nel gruppo del quadrato [medio]
Qual è lo stabilizzatore di una coppia di lati opposti del quadrato, considerata come insieme? Quante sono le coppie di lati opposti secondo la formula?
>>> soluzione
La coppia dei lati verticali è conservata dall'identità, dalla rotazione di 180 gradi e dalle riflessioni nei due assi: quattro elementi. L'orbita ha $8/4=2$ elementi, le due coppie di lati opposti.
:::
