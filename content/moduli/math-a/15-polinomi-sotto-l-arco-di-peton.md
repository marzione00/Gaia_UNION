---
id: m15
titolo: Polinomi sotto l'arco di Peton
sottotitolo: Sotto un arco di roccia largo 43 metri, tre polinomi della fisica letti dai loro zeri: la parabola della linea delle spinte con gli zeri ai piedi dell'arco, la quota di un sasso lanciato con una sola radice positiva, e la freccia di una passerella caricata, un quarto grado con due zeri agli appoggi e due fuori, legati alla sezione aurea
tipo: ponte
livello: applica
minuti: 35
luogo: raro:arco
concetti: zeri di un polinomio; ricostruzione di un polinomio dai suoi zeri; regola dei segni di Cartesio; fattorizzazione e zeri; grafico qualitativo di un polinomio
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafi «Molteplicità e cambiamento di segno» e «Radici razionali e fattori quadratici»; per la freccia di una trave appoggiata con carico uniforme, i manuali di scienza delle costruzioni
c-tf: sqrt(60/g)
c-tl: (5+sqrt(25+60*g))/g
c-tn: (5-sqrt(25+60*g))/g
---
## L'arco e le sue spinte {#arco}

L'Arco di Peton è largo 43 m e alto 30 m, scavato dall'acqua e dal vento in uno strato di roccia tenera sotto uno più resistente. Il peso della roccia comprime l'arco lungo la sua curva, come accade ai conci di un arco murato, e la struttura resiste finché la forma accompagna la linea delle spinte. Graziella Ingrassia porta la classe di {{colonia}} sotto l'arco per mostrare che molti polinomi della fisica si leggono dai loro zeri, come quelli del porto e del fiume.

## La parabola delle spinte {#parabola}

Per un arco che porta un carico distribuito uniformemente lungo l'orizzontale, la linea delle spinte, cioè la curva lungo cui le forze si trasmettono senza piegare la roccia, è una parabola. Con l'asse $x$ al livello dei piedi dell'arco e l'origine nel piede sinistro, la parabola deve annullarsi nei due piedi, $x=0$ e $x=43$ m. Due zeri danno la forma $y=c\,x\,(43-x)$, e la costante si ricava dall'altezza: il vertice sta a metà fra gli zeri, in $x=21{,}5$, dove $y=30$. Quindi $c\cdot21{,}5\cdot21{,}5=30$, $c\approx0{,}0649$, e
$$y(x)\approx0{,}0649\,x\,(43-x).$$
Ilde Vaccari controlla un punto. A 10 m dal piede sinistro la parabola vale circa $0{,}0649\cdot10\cdot33\approx21{,}4$ m. Con il telemetro della classe, il bordo interno dell'arco a 10 m dal piede risulta a 21 m di altezza: la forma dell'arco segue la parabola entro mezzo metro. Graziella aggiunge che un arco che regge soltanto il proprio peso, distribuito lungo la curva invece che lungo l'orizzontale, ha come linea delle spinte una curva un po' diversa, la catenaria, che per archi come questo si discosta poco dalla parabola.

Ilde chiede che cosa succederebbe a un arco della stessa forma, ma largo il doppio. La parabola delle spinte avrebbe gli zeri in 0 e 86 e il vertice a 60 m, e si otterrebbe da quella attuale raddoppiando tutte le lunghezze: $y=c'\,x(86-x)$ con $c'=\tfrac c2$. Le spinte, però, crescerebbero più delle lunghezze, perché il peso dell'arco cresce con il volume: un arco due volte più grande, sullo stesso pianeta, sarebbe molto più vicino al limite di rottura della roccia.

## Un sasso lanciato dall'alto {#sasso}

Tiberio Sangalli, che è salito sulla sommità dell'arco con la corda, lascia cadere un sasso verso la classe, lontano dalle persone. La quota del sasso sopra i piedi dell'arco, in metri, dopo $t$ secondi, è $h(t)=30-\tfrac12gt^2$, con $g={{g|2}}$ m/s². Il sasso arriva a terra quando $h=0$, cioè dopo $t=\sqrt{60/g}\approx{{tf|2}}$ s. L'equazione ha anche la radice negativa, $-{{tf|2}}$, che corrisponde a un istante prima del lancio e si scarta.

Poi Tiberio lancia un secondo sasso verso l'alto, a 5 m/s. Ora
$$h(t)=30+5t-\tfrac12gt^2.$$
Ilde vuole sapere, prima di calcolare, quante radici positive ha l'equazione $h(t)=0$. Scritta come $\tfrac12gt^2-5t-30=0$, ha coefficienti con segni più, meno, meno: una sola variazione, quindi per la regola di Cartesio esattamente una radice positiva. L'altra radice è negativa, perché il prodotto delle radici di una quadratica è il termine noto diviso il coefficiente principale, qui negativo. La formula dà $t\approx{{tl|2}}$ s e $t\approx{{tn|2}}$ s. Il sasso lanciato verso l'alto arriva a terra circa mezzo secondo dopo quello lasciato cadere.

## Quando il sasso passa sotto i dieci metri {#dieci}

Ilde vuole sapere per quanto tempo il secondo sasso resta sopra i 10 m, l'altezza della sporgenza da cui la classe lo osserva. La condizione è $30+5t-\tfrac12gt^2\ge10$, cioè $\tfrac12gt^2-5t-20\le0$. Il polinomio di secondo grado, con coefficiente principale positivo, è negativo fra le sue radici. La regola di Cartesio dice che le radici positive sono una sola, e infatti il prodotto delle radici, $-20$ diviso $\tfrac12g$, è negativo. La radice positiva vale circa 2,3 s, e il sasso resta sopra i 10 m dal lancio fino a quell'istante. La disequazione si risolve con gli stessi passi della piena del fiume: zeri, segno del coefficiente principale, intervalli.

## La freccia di una passerella {#passerella}

Accanto all'arco la colonia ha costruito una passerella di legno per attraversare un fosso, appoggiata alle due estremità, lunga $L$. Sotto un carico distribuito uniformemente la passerella si incurva, e lo spostamento verso il basso a distanza $x$ dall'appoggio sinistro, la freccia, è descritto dalla scienza delle costruzioni con un polinomio di quarto grado:
$$w(x)=k\,x\,\big(L^3-2Lx^2+x^3\big),$$
dove la costante $k$ dipende dal carico, dal materiale e dalla sezione della trave. Graziella chiede di leggerlo dai suoi zeri.

Ilde nota subito lo zero $x=0$, l'appoggio sinistro, dove la passerella non si abbassa. L'appoggio destro, $x=L$, deve essere un altro zero: infatti $L^3-2L\cdot L^2+L^3=0$. Per il teorema del resto il fattore cubico è divisibile per $x-L$, e la regola di Ruffini, con i coefficienti 1, $-2L$, 0, $L^3$ e radice $L$, dà il quoziente $x^2-Lx-L^2$. Quindi
$$w(x)=k\,x\,(x-L)\,(x^2-Lx-L^2).$$
Le radici del fattore quadratico sono $x=\tfrac{1\pm\sqrt5}{2}\,L$, cioè circa $1{,}618\,L$ e $-0{,}618\,L$: entrambe fuori dalla passerella, che va da 0 a $L$. Il numero 1,618 è la sezione aurea, comparsa qui come radice di un polinomio della meccanica.

## La forma della freccia {#forma}

Dentro la passerella, fra 0 e $L$, i fattori $x$ e $x-L$ hanno segni opposti, e il fattore quadratico è negativo, perché $x$ sta fra le sue due radici: il prodotto dei tre fattori è positivo, e con $k>0$ la freccia è positiva, cioè verso il basso, in tutta la passerella. Il polinomio è simmetrico rispetto al centro: sostituendo $x$ con $L-x$ si ottiene lo stesso valore, come Ilde verifica sviluppando. Il massimo cade quindi a metà, dove $w(L/2)=k\,\tfrac L2\,\big(L^3-\tfrac{L^3}2+\tfrac{L^3}8\big)=\tfrac5{16}\,k\,L^4$. La freccia massima cresce con la quarta potenza della lunghezza: una passerella lunga il doppio, con la stessa trave e lo stesso carico per metro, si abbassa sedici volte di più. È la ragione per cui le passerelle lunghe richiedono travi molto più alte.

Ilde nota che i tre polinomi di questo modulo hanno strutture diverse ma la stessa lettura: la parabola ha due zeri semplici agli estremi e il vertice nel mezzo, la quota del sasso ha una radice positiva e una negativa da scartare, la freccia ha due zeri agli appoggi e due fuori. In tutti i casi gli zeri e il segno del coefficiente principale bastano a disegnare il grafico nella parte che interessa.

## Che cosa resta {#bilancio}

Una parabola con zeri noti e un'altezza nota è determinata, e il suo vertice sta a metà fra gli zeri: la linea delle spinte di un arco ne è un esempio. La regola di Cartesio dice, prima di calcolare, quante radici positive ha l'equazione della quota di un corpo lanciato, e le radici negative si scartano perché precedono il lancio. Il teorema del resto e la regola di Ruffini scompongono il polinomio della freccia di una trave, e la posizione delle radici rispetto agli appoggi decide il segno della freccia. Le potenze del polinomio dicono come la freccia cresce con la lunghezza. Tiberio scende dall'arco con la corda, e la classe torna alla colonia passando sulla passerella.

## Domande di controllo {#controllo}

::: esercizio Un arco più basso [medio]
Un arco largo 40 m e alto 16 m segue una parabola con zeri ai piedi. Scrivi l'equazione e calcola l'altezza a 5 m da un piede.
>>> soluzione
$y=c\,x(40-x)$, con $c\cdot20\cdot20=16$, $c=0{,}04$. A 5 m: $0{,}04\cdot5\cdot35=7$ m.
:::

::: esercizio Un sasso lanciato sulla Terra [medio]
Un sasso lanciato verso l'alto a 5 m/s da 30 m, sulla Terra, con $g=9{,}8$ m/s²: quanto tempo impiega ad arrivare a terra? Quante radici positive ha l'equazione?
>>> soluzione
$4{,}9t^2-5t-30=0$: una variazione di segno, una radice positiva. $t=\tfrac{5+\sqrt{25+588}}{9{,}8}\approx\tfrac{5+24{,}76}{9{,}8}\approx3{,}04$ s.
:::

::: esercizio La simmetria della freccia [medio]
Con $L=4$, calcola $x\,(L^3-2Lx^2+x^3)$ per $x=1$ e per $x=3$, e verifica che i due valori coincidono.
>>> soluzione
Con $L=4$ e $x=1$: $w\propto1\cdot(64-8+1)=57$. Con $x=3$: $3\cdot(64-72+27)=3\cdot19=57$. I due valori coincidono, come richiede la simmetria rispetto al centro.
:::

::: esercizio Il primo sasso sopra i dieci metri [medio]
Per quanto tempo il sasso lasciato cadere dalla sommità dell'arco, $h(t)=30-\tfrac12gt^2$, resta sopra i 10 m? Usa $g=12{,}25$ m/s².
>>> soluzione
$30-6{,}125t^2\ge10$ dà $t^2\le20/6{,}125\approx3{,}27$, cioè $t\le1{,}81$ s.
:::
