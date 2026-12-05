---
id: m02
titolo: La gola sulla pista del villaggio
sottotitolo: Capitolo di campo lungo la pista fra la colonia e il villaggio, dove una gola di lava va misurata senza attraversarla, per imparare la trigonometria del triangolo rettangolo, i valori notevoli, le funzioni inverse, l'area di un triangolo, il teorema dei seni, il teorema del coseno e il caso dei due triangoli possibili
tipo: capitolo
livello: applica
minuti: 45
luogo: villaggio
concetti: triangolo rettangolo; valori notevoli; funzioni goniometriche inverse; area di un triangolo; teorema dei seni; teorema del coseno
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Dai triangoli ai valori notevoli», con il sottoparagrafo «Ricavare un angolo da un rapporto», e «Triangoli qualunque: area, seni e coseni»; unità «Trigonometria» del percorso guidato
---
## Una gola sulla pista {#gola}

La pista che collega {{colonia}} al {{villaggio}} attraversa l'altopiano di lava, e a metà strada incontra una gola: il tetto di un antico tunnel di lava è crollato, lasciando una fenditura dalle pareti ripide. Finora la pista la aggirava con una lunga deviazione. La colonia e il villaggio hanno deciso di costruire un ponte, e Sarume, che per il villaggio segue i lavori della pista, ha chiesto a Corrado Pallavicini quanto sarà lungo. Nessuno può scendere nella gola o attraversarla con un metro a nastro, e Corrado risponde che la misura si farà con gli angoli. Ottavia Lanzoni porta la classe a seguire il rilievo.

## Il triangolo rettangolo {#rettangolo}

Corrado comincia dalla profondità. Dal bordo, un masso sul fondo della gola, a 25 metri di distanza in orizzontale, si vede 40 gradi sotto l'orizzonte. Il bordo, il masso e il punto del fondo sulla verticale del bordo formano un triangolo rettangolo, con il cateto orizzontale di 25 metri e il cateto verticale uguale alla profondità.

In un triangolo rettangolo, per un angolo acuto $\theta$, i rapporti fra i lati dipendono soltanto dall'angolo, perché tutti i triangoli rettangoli con lo stesso angolo acuto sono simili:
$$\sin\theta=\frac{\text{cateto opposto}}{\text{ipotenusa}},\qquad\cos\theta=\frac{\text{cateto adiacente}}{\text{ipotenusa}},\qquad\tan\theta=\frac{\text{cateto opposto}}{\text{cateto adiacente}}.$$
Sono gli stessi seno, coseno e tangente della circonferenza goniometrica: basta ridurre il triangolo per similitudine fino ad avere l'ipotenusa lunga 1, e collocarlo con l'angolo nell'origine.

Per il masso, il cateto opposto all'angolo di 40 gradi è la profondità $p$, quello adiacente la distanza orizzontale, quindi $p=25\tan40°\approx25\cdot0{,}839\approx21$ metri. Nicolò Fabbriani controlla con la calcolatrice impostata in gradi, e Ottavia ricorda di verificare sempre l'impostazione: in radianti, $\tan40$ darebbe un valore del tutto diverso.

## I valori notevoli {#notevoli}

Alcuni angoli hanno seno e coseno esatti, ricavabili con due triangoli. In un triangolo rettangolo isoscele i cateti sono uguali, e con cateti lunghi 1 l'ipotenusa misura $\sqrt2$: quindi $\sin45°=\cos45°=1/\sqrt2=\sqrt2/2$. Dimezzando un triangolo equilatero di lato 2 si ottiene un triangolo rettangolo con ipotenusa 2, un cateto 1 e l'altro $\sqrt{4-1}=\sqrt3$, con angoli di 30 e 60 gradi:
$$\sin30°=\cos60°=\frac12,\qquad\sin60°=\cos30°=\frac{\sqrt3}2,\qquad\tan30°=\frac{\sqrt3}3,\qquad\tan60°=\sqrt3.$$
Con gli angoli di 0 e 90 gradi, dove una coordinata del punto sulla circonferenza vale zero, si completa la tabella dei valori che conviene ricordare. I valori negli altri quadranti si ricavano con gli angoli associati.

I valori esatti evitano gli arrotondamenti intermedi. Da 20 metri, la cima di un pinnacolo di lava si vede 30 gradi sopra l'orizzonte dell'occhio: il dislivello è $20\tan30°=20\sqrt3/3\approx11{,}55$ metri. Scrivere $20\sqrt3/3$ e arrotondare soltanto alla fine dà un risultato più preciso che usare fin dall'inizio un valore troncato della tangente, come 0,57.

## Dal rapporto all'angolo {#inverse}

Sarume vuole sapere quale pendenza avrà la discesa verso la testa del ponte, che perde 3 metri di quota ogni 25 metri di strada in orizzontale. La pendenza è il rapporto $3/25=0{,}12$, cioè il 12%, ed è la tangente dell'angolo di inclinazione. L'angolo si ottiene con la funzione inversa della tangente, l'arcotangente: $\arctan0{,}12\approx6{,}8°$.

Le funzioni inverse restituiscono un solo angolo, per convenzione. L'arcoseno di un numero $s$ con $|s|\le1$ è l'angolo fra $-90°$ e $90°$ che ha seno $s$; l'arcocoseno è l'angolo fra $0°$ e $180°$ con coseno dato; l'arcotangente è l'angolo fra $-90°$ e $90°$, estremi esclusi, con tangente data. In un problema possono essere ammessi anche altri angoli con lo stesso rapporto: $\arcsin\tfrac12=30°$, ma anche $150°$ ha seno $\tfrac12$. Il problema decide quali angoli sono possibili.

## La triangolazione e il teorema dei seni {#seni}

Per la larghezza della gola Corrado pianta due paletti $A$ e $B$ sul bordo vicino, a 25 metri l'uno dall'altro, e sceglie sul bordo opposto un punto ben visibile, una roccia chiara $C$. Con il teodolite misura in $A$ l'angolo fra $B$ e $C$, $72°$, e in $B$ l'angolo fra $A$ e $C$, $63°$. Il terzo angolo, in $C$, vale $180°-72°-63°=45°$.

Ottavia ricava lo strumento che serve. In un triangolo con lati $a$, $b$, $c$ opposti agli angoli $A$, $B$, $C$, l'altezza relativa al lato $b$ condotta dal vertice $B$ misura $c\sin A$, quindi l'area è
$$K=\tfrac12\,bc\sin A=\tfrac12\,ca\sin B=\tfrac12\,ab\sin C.$$
Uguagliando le tre espressioni e dividendo per $\tfrac12abc$ si ottiene il teorema dei seni:
$$\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}.$$
Il rapporto comune è anche il diametro della circonferenza circoscritta al triangolo.

Nel triangolo del rilievo il lato noto è $AB$, opposto all'angolo in $C$. La distanza da $A$ alla roccia, opposta all'angolo in $B$, è
$$AC=25\cdot\frac{\sin63°}{\sin45°}\approx25\cdot\frac{0{,}891}{0{,}707}\approx31{,}5\ \text{metri}.$$
La larghezza della gola è la distanza di $C$ dalla retta dei paletti, cioè l'altezza del triangolo: $AC\sin72°\approx31{,}5\cdot0{,}951\approx30{,}0$ metri. Nicolò ripete il calcolo partendo da $B$: $BC=25\sin72°/\sin45°\approx33{,}6$ metri, e $BC\sin63°\approx30{,}0$. Il ponte dovrà coprire circa 30 metri.

## Il rilievo in coordinate {#coordinate}

Corrado riporta il rilievo sulla mappa. Con il paletto $A$ nell'origine e il paletto $B$ sull'asse $x$, in $(25;0)$, la roccia $C$ sta a 31,5 metri da $A$ nella direzione che forma $72°$ con l'asse: le sue coordinate sono $(31{,}5\cos72°;31{,}5\sin72°)\approx(9{,}73;29{,}96)$. L'ordinata è la larghezza della gola, come previsto. Nicolò controlla la distanza da $B$ con la formula della distanza fra due punti: $\sqrt{(25-9{,}73)^2+29{,}96^2}\approx\sqrt{233{,}2+897{,}6}\approx33{,}6$ metri, lo stesso valore dato dal teorema dei seni. Due strade diverse, la trigonometria del triangolo e la geometria analitica, portano allo stesso numero.

## Quanto è preciso il rilievo {#precisione}

Ottavia chiede quanto pesi un errore di mezzo grado sugli angoli. Se l'angolo in $B$ fosse $63{,}5°$ al posto di $63°$, l'angolo in $C$ diventerebbe $44{,}5°$, la distanza $AC$ circa $25\cdot\sin63{,}5°/\sin44{,}5°\approx31{,}9$ metri e la larghezza circa 30,4: un errore di circa 40 centimetri. Il teodolite di Corrado misura gli angoli al centesimo di grado, e l'errore sulla larghezza scende a meno di un centimetro. L'errore dipende anche dalla forma del triangolo: un triangolo con un angolo in $C$ molto piccolo, cioè con la roccia molto lontana rispetto ai paletti, amplificherebbe gli errori, perché il seno di un angolo piccolo cambia molto in proporzione. Per questo Corrado ha scelto una base di 25 metri, paragonabile alla larghezza da misurare.

## L'area della piazzola {#piazzola}

Alla testa del ponte serve una piazzola triangolare per i mezzi da cantiere, con due lati di 12 e 15 metri lungo i bordi della pista e un angolo di $50°$ fra loro. L'area è $\tfrac12\cdot12\cdot15\cdot\sin50°\approx90\cdot0{,}766\approx68{,}9$ metri quadrati. Sarume chiede se la piazzola resterà dentro l'area concessa dal villaggio per il cantiere, 80 metri quadrati, e la risposta è sì.

## Il teorema del coseno {#coseno}

Per l'appoggio del ponte servono due piloni sul bordo opposto, $P$ e $Q$. Da $A$, Corrado misura con il telemetro laser le distanze dei due punti scelti, 48 e 55 metri, e con il teodolite l'angolo fra le due direzioni, $38°$. La distanza fra i piloni è il lato opposto a un angolo noto, compreso fra due lati noti, e la risposta viene dal teorema del coseno.

Ottavia lo dimostra con le coordinate. Messo il vertice dell'angolo $A$ nell'origine e un lato sull'asse $x$, gli altri due vertici stanno in $(c;0)$ e in $(b\cos A;b\sin A)$. La distanza fra questi due punti dà
$$a^2=(b\cos A-c)^2+(b\sin A)^2=b^2+c^2-2bc\cos A.$$
Per un angolo retto il coseno vale zero, e la formula si riduce al teorema di Pitagora. Per i piloni: $PQ^2=48^2+55^2-2\cdot48\cdot55\cos38°\approx5329-4161=1168$, e $PQ\approx34{,}2$ metri.

## Due triangoli possibili {#ambiguo}

Sarume propone di ancorare un cavo di servizio a una roccia $R$ sul bordo opposto. Da un paletto $D$ la roccia dista 55 metri, e la fune lunga 40 metri deve partire da un punto $E$ della linea dei paletti, che forma con la direzione di $R$ un angolo di $35°$ in $D$. Dove va messo $E$? Nel triangolo $DER$ si conoscono due lati, $DR=55$ ed $ER=40$, e un angolo non compreso, quello in $D$. Il teorema dei seni dà
$$\sin E=\frac{55\sin35°}{40}\approx0{,}789.$$
L'arcoseno fornisce $E\approx52{,}1°$, ma anche l'angolo supplementare, $127{,}9°$, ha lo stesso seno. Entrambi sono compatibili, perché sommati a $35°$ restano sotto i $180°$. I due triangoli danno due posizioni di $E$ sulla linea dei paletti, a circa 69,6 e a circa 20,5 metri da $D$. Corrado sceglie la seconda, su un tratto di roccia più compatta. La calcolatrice restituisce soltanto il valore principale, e il secondo triangolo va cercato con il ragionamento.

## La gola sulla mappa del villaggio {#mappa}

Sarume chiede di riportare il ponte sulla mappa della pista, che usa il nord come riferimento e i rilevamenti contati in senso orario. La linea dei paletti corre verso il rilevamento di $80°$, e la roccia $C$ sta dall'altra parte della gola. Corrado converte: la direzione della linea dei paletti, nella convenzione della circonferenza goniometrica, è $90°-80°=10°$, e la direzione da $A$ verso $C$, ruotata di $72°$ verso nord rispetto alla linea dei paletti, è $82°$. Le coordinate di $C$ rispetto ad $A$ diventano $(31{,}5\cos82°;31{,}5\sin82°)\approx(4{,}4;31{,}2)$ metri, cioè 4,4 metri verso est e 31,2 verso nord. Sulla mappa del villaggio il ponte attraversa quindi la gola quasi esattamente verso nord, e Sarume lo disegna accanto alla pista.

## Che cosa resta {#bilancio}

Nel triangolo rettangolo seno, coseno e tangente sono rapporti fra i lati, gli stessi della circonferenza goniometrica. I valori notevoli di 30, 45 e 60 gradi vengono dal triangolo isoscele e dal mezzo triangolo equilatero. Le funzioni inverse restituiscono un angolo principale, e il problema decide se ne servono altri. L'area di un triangolo è metà del prodotto di due lati per il seno dell'angolo compreso, e da essa nasce il teorema dei seni, che risolve un triangolo noti un lato e due angoli; il teorema del coseno risolve un triangolo noti due lati e l'angolo compreso. Con due lati e un angolo non compreso possono esistere due triangoli. Un rilievo si controlla ripetendo il calcolo da un altro vertice, o in coordinate. Le direzioni misurate con i rilevamenti del nord si convertono nella convenzione della circonferenza goniometrica prima di calcolare le coordinate. La relazione del rilievo, consegnata a Sarume, porta la larghezza della gola, 30 metri, e la posizione dei piloni.

## Domande di controllo {#controllo}

::: esercizio Un'altezza dal basso [medio]
Da 40 metri di distanza, la cima di una parete di lava si vede 35 gradi sopra l'orizzonte, con l'occhio a 1,6 metri dal suolo. Quanto è alta la parete?
>>> soluzione
Il dislivello fra l'occhio e la cima è $40\tan35°\approx40\cdot0{,}700=28{,}0$ metri; la parete è alta circa $28{,}0+1{,}6=29{,}6$ metri.
:::

::: esercizio Un lato con il teorema dei seni [medio]
In un triangolo $A=50°$, $B=60°$ e $a=12$. Trova $b$ e $c$.
>>> soluzione
$C=70°$. $b=12\sin60°/\sin50°\approx12\cdot0{,}866/0{,}766\approx13{,}6$; $c=12\sin70°/\sin50°\approx12\cdot0{,}940/0{,}766\approx14{,}7$.
:::

::: esercizio Un angolo con il teorema del coseno [medio]
Un triangolo ha lati 7, 8 e 13. Trova l'angolo opposto al lato più lungo.
>>> soluzione
$13^2=7^2+8^2-2\cdot7\cdot8\cos C$ dà $169=113-112\cos C$, quindi $\cos C=-0{,}5$ e $C=120°$. Il coseno negativo segnala un angolo ottuso.
:::

::: esercizio Dal rilevamento alle coordinate [medio]
Un punto dista 50 metri da un paletto, nel rilevamento di $135°$, contato dal nord in senso orario. Trova le sue coordinate verso est e verso nord.
>>> soluzione
L'angolo goniometrico è $90°-135°=-45°$: le coordinate sono $(50\cos(-45°);50\sin(-45°))\approx(35{,}4;-35{,}4)$, cioè 35,4 metri a est e 35,4 a sud.
:::
