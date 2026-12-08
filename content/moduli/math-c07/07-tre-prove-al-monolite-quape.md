---
id: m07
titolo: Tre prove al Monolithus Quape
sottotitolo: Durante il rilievo di un monolite di granito, tre dimostrazioni che sostengono la geometria analitica: perché due rette perpendicolari hanno pendenze con prodotto meno uno, da dove viene la formula della distanza di un punto da una retta e come la definizione dell'ellisse diventa la sua equazione, controllata nei due versi
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: rette parallele e perpendicolari; distanza di un punto da una retta; ellisse, fuochi e semiassi; luogo geometrico; distanza fra due punti
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «La retta e la scelta della forma», con il sottoparagrafo «Distanza di un punto da una retta», ed «Ellisse: somma di distanze costante», con il sottoparagrafo «Dalle distanze all'equazione dell'ellisse»
---
## Il rilievo del monolite {#rilievo}

Il Monolithus Quape è un blocco di granito alto 59 metri e lungo 147, rimasto in piedi mentre l'erosione asportava le rocce intorno, più fratturate. Alla base la roccia sostiene il peso della colonna sovrastante, con una pressione di circa 1,4 megapascal, e il granito, liberato dal peso delle rocce erose, si stacca in lastre curve, come gli strati di una cipolla. Il consiglio di {{colonia}} vuole una pianta precisa del monolite e dei suoi dintorni, per decidere dove far passare un sentiero.

Ercole Canossa lavora al rilievo con Fulvio Gherardesca, e ogni volta che usa una formula Fulvio chiede da dove venga. Ercole decide di rispondere con tre dimostrazioni, da scrivere la sera sul quaderno del rilievo. Ludmilla Ghislieri le userà poi in classe.

## Prima prova: le rette perpendicolari {#perpendicolari}

**Enunciato.** Due rette non verticali sono perpendicolari se e soltanto se il prodotto delle loro pendenze vale $-1$.

**Dimostrazione.** La perpendicolarità non cambia se si spostano le rette parallelamente, quindi si possono far passare entrambe per l'origine: $y=m_1x$ e $y=m_2x$. Sulla prima c'è il punto $P(1,m_1)$, sulla seconda il punto $Q(1,m_2)$. Le due rette sono perpendicolari se e soltanto se il triangolo $OPQ$ ha l'angolo retto in $O$, e per il teorema di Pitagora e il suo inverso questo accade se e soltanto se $OP^2+OQ^2=PQ^2$. Con la formula della distanza:
$$(1+m_1^2)+(1+m_2^2)=(m_1-m_2)^2=m_1^2-2m_1m_2+m_2^2.$$
Semplificando, $2=-2m_1m_2$, cioè $m_1m_2=-1$.

La prova usa il teorema di Pitagora nei due versi: il teorema diretto per dire che l'angolo retto implica l'uguaglianza fra i quadrati, l'inverso per dire che l'uguaglianza implica l'angolo retto. Per le rette verticali la pendenza non esiste, e il caso di una retta verticale e una orizzontale va trattato a parte: sono perpendicolari, anche se il prodotto delle pendenze non ha senso.

Nel rilievo la regola serve a tracciare i sentieri d'accesso perpendicolari alla base del monolite. La parete est, sulla mappa di Ercole, segue la retta $y=2x-30$; un sentiero perpendicolare ha pendenza $-\tfrac12$.

## Seconda prova: la distanza da una retta {#distanza}

**Enunciato.** La distanza del punto $P(x_0,y_0)$ dalla retta $Ax+By+C=0$ è
$$d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}.$$

**Dimostrazione.** Uno spostamento $(\Delta x,\Delta y)$ lungo la retta soddisfa $A\Delta x+B\Delta y=0$, perché i due estremi soddisfano l'equazione. Lo spostamento $(A,B)$ è perpendicolare alla retta: se $A$ e $B$ sono entrambi diversi da zero, le pendenze $-A/B$ della retta e $B/A$ dello spostamento hanno prodotto $-1$, per la prima prova; se uno dei due è zero, si ha la coppia di una retta orizzontale e di una verticale. Il piede $H$ della perpendicolare da $P$ si cerca quindi nella forma $H=(x_0-At,\;y_0-Bt)$, per un opportuno numero $t$. Imponendo che $H$ stia sulla retta,
$$A(x_0-At)+B(y_0-Bt)+C=0,\qquad t=\frac{Ax_0+By_0+C}{A^2+B^2}.$$
La distanza $PH$ è $\sqrt{(At)^2+(Bt)^2}=|t|\sqrt{A^2+B^2}$, e sostituendo $t$ si ottiene la formula.

Fulvio osserva che la prova fa a meno di vettori e di angoli, e usa soltanto l'equazione della retta, la prima prova e la formula della distanza fra due punti. Il valore assoluto compare perché $t$ può essere negativo, quando il punto sta dall'altra parte della retta, mentre una distanza è positiva o nulla. Il denominatore non si annulla mai, perché $A$ e $B$ non sono entrambi zero.

Ercole usa la formula per il masso più vicino alla parete est, in $(40,40)$: la retta $2x-y-30=0$ dista dal masso $|80-40-30|/\sqrt5=10/\sqrt5\approx4{,}5$ metri. Il sentiero deve passare fra il masso e la parete, e lo spazio basta.

## Terza prova: l'equazione dell'ellisse {#ellisse}

**Enunciato.** I punti la cui somma delle distanze dai fuochi $F_\pm(\pm c,0)$ vale $2a$, con $a>c\ge0$, sono tutti e soli i punti dell'ellisse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$, con $b^2=a^2-c^2$.

**Dimostrazione, primo verso.** Si pongano $d_-=\sqrt{(x+c)^2+y^2}$ e $d_+=\sqrt{(x-c)^2+y^2}$, e si supponga $d_-+d_+=2a$. La differenza dei quadrati vale
$$d_-^2-d_+^2=(x+c)^2-(x-c)^2=4cx.$$
Dividendo per $d_-+d_+=2a$ si ottiene $d_--d_+=2cx/a$. Sommando questa uguaglianza a quella di partenza e dividendo per 2: $d_-=a+cx/a$. Elevando al quadrato,
$$x^2+2cx+c^2+y^2=a^2+2cx+\frac{c^2x^2}{a^2},$$
e semplificando $x^2\left(1-\tfrac{c^2}{a^2}\right)+y^2=a^2-c^2=b^2$, che diviso per $b^2$ dà la forma canonica.

**Dimostrazione, secondo verso.** Elevare al quadrato può aggiungere punti, e bisogna controllare che ogni punto dell'ellisse soddisfi davvero la condizione sulle distanze. Dall'equazione canonica segue $|x|\le a$, perché $y^2/b^2$ è positivo o nullo. Allora $a+cx/a\ge a-c>0$ e $a-cx/a\ge a-c>0$. Ripercorrendo i calcoli all'indietro si trova che $d_-^2=(a+cx/a)^2$ e $d_+^2=(a-cx/a)^2$, e poiché entrambe le basi sono positive si possono prendere le radici positive: $d_-=a+cx/a$ e $d_+=a-cx/a$. La loro somma è $2a$.

Ercole sottolinea che il secondo verso è la parte che più spesso si dimentica, e che senza di esso la dimostrazione resta a metà: si saprebbe che i punti con la proprietà stanno sulla curva, e resterebbe aperto se tutti i punti della curva abbiano la proprietà. Lo stesso controllo dei segni, con le disuguaglianze opposte, funziona per l'iperbole.

## Esempi e prove {#esempi}

Prima di cominciare, Fulvio aveva verificato la regola delle rette perpendicolari su cinque coppie di rette disegnate sulla carta millimetrata, e chiedeva se cinque controlli riusciti bastassero. Ludmilla risponde con un esempio celebre, studiato da Euler. L'espressione $n^2+n+41$ dà un numero primo per $n=0,1,2,\dots$ fino a $n=39$: quaranta controlli riusciti di seguito. Per $n=40$ dà $1681=41^2$, che è composto. Un numero finito di esempi può sostenere una congettura e suggerire la strada di una prova; la regola vale per tutte le rette soltanto quando una dimostrazione copre il caso generale.

Gli esempi conservano due usi precisi. Un esempio che fallisce basta a smentire un'affermazione generale, e prende il nome di controesempio. Un esempio che riesce controlla la formula ottenuta alla fine di una dimostrazione, perché un errore di calcolo nei passaggi produce quasi sempre una formula che sbaglia anche sui casi semplici. Per questo Ludmilla chiede di sostituire un punto in ogni equazione ricavata: il controllo numerico scopre gli errori, e la dimostrazione garantisce la validità generale.

## Che cosa resta {#bilancio}

Le tre prove mostrano che le formule della geometria analitica discendono dal teorema di Pitagora e dalla formula della distanza. La condizione $m_1m_2=-1$ è il teorema di Pitagora applicato a un triangolo con il vertice nell'origine. La formula della distanza da una retta nasce cercando il piede della perpendicolare lungo la direzione $(A,B)$. L'equazione dell'ellisse si ricava dalla definizione con un uso attento dei quadrati, e si controlla nel verso inverso con le disuguaglianze. Il sentiero del monolite, tracciato perpendicolare alla parete est e lontano dal masso, segue le formule del quaderno.

## Domande di controllo {#controllo}

::: esercizio Perpendicolari [avanzato]
Le rette $y=\tfrac23x+1$ e $3x+2y-6=0$ sono perpendicolari? Usa la prima prova.
>>> soluzione
La seconda retta ha pendenza $-\tfrac32$. Il prodotto è $\tfrac23\cdot\left(-\tfrac32\right)=-1$: le rette sono perpendicolari.
:::

::: esercizio Il piede della perpendicolare [avanzato]
Con il metodo della seconda prova trova il piede della perpendicolare da $P(0,4)$ alla retta $x-y=0$.
>>> soluzione
Con $A=1$, $B=-1$, $C=0$: $t=(0-4)/2=-2$, e $H=(0-1\cdot(-2),\;4-(-1)(-2))=(2,2)$. La distanza è $|t|\sqrt2=2\sqrt2$.
:::

::: esercizio Il controllo inverso [avanzato]
Per l'ellisse $x^2/25+y^2/9=1$, con fuochi $(\pm4,0)$, verifica che il punto $(3;\tfrac{12}5)$ ha somma delle distanze uguale a 10.
>>> soluzione
Il punto sta sull'ellisse: $9/25+(144/25)/9=9/25+16/25=1$. Con $a=5$, $c=4$ e $x=3$: $d_-=5+12/5=37/5$ e $d_+=5-12/5=13/5$, e la somma è $50/5=10$. Il calcolo diretto conferma: $d_-=\sqrt{49+144/25}=\sqrt{1369/25}=37/5$.
:::
