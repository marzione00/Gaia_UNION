---
id: m14
titolo: Le traiettorie vere
sottotitolo: Quando la parabola di Galileo smette di descrivere un lancio: l'aria, la rotazione del proiettile, la curvatura e la rotazione del pianeta
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:cristalli
concetti: limiti delle idealizzazioni cinematiche; resistenza dell'aria nelle traiettorie; moto parabolico; accelerazione centripeta; moto relativo nei lanci; indipendenza dei moti orizzontale e verticale
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Limiti delle idealizzazioni cinematiche» e «Misura, incertezza e validità del modello»; I. Newton, A Treatise of the System of the World (1728), per l'esperimento ideale del cannone sulla montagna; G. Magnus, Über die Abweichung der Geschosse, Annalen der Physik 164 (1853) 1
c-d1: 1000^2/(2*R*1000)
c-d2: 100000^2/(2*R*1000)
c-vs: sqrt(g*R*1000)
---
## Un volano fra i cristalli {#volano}

Nel campo dei cristalli, dove colonne di quarzo spuntano dalla sabbia e fanno da riparo dal vento, i ragazzi della colonia hanno tracciato un campo da gioco con il volano, la piccola semisfera di sughero con una corona di piume. Tavi, che ha appena seguito i moduli sulle traiettorie, osserva che il volano disegna tutt'altro che una parabola: sale quasi diritto, si ferma, e poi ricade quasi in verticale, con una traiettoria che somiglia di più ai disegni del Cinquecento che alla curva di Galileo. Il volano è un caso estremo, ma pone una domanda generale: quando la parabola descrive davvero un lancio, e quando no?

## Prima causa: l'aria {#aria}

La parabola nasce da un'ipotesi: l'unica accelerazione del proiettile è quella di gravità, costante e verticale. L'aria aggiunge un'accelerazione diretta contro la velocità, che cresce con la velocità stessa, all'incirca con il suo quadrato per gli oggetti di dimensioni comuni. Questa accelerazione ha due effetti. Riduce la componente orizzontale della velocità, che non è più costante, e rompe l'indipendenza dei moti orizzontale e verticale: ogni componente della resistenza dipende dall'intera velocità, e quindi da entrambe le componenti.

Il risultato è una traiettoria asimmetrica. Il ramo che sale è più lungo e più dolce, quello che scende più corto e più ripido, e il punto di arrivo sta più vicino al punto di lancio di quanto preveda la parabola. Per un oggetto molto frenato, come il volano, la componente orizzontale della velocità si esaurisce quasi del tutto prima della discesa, e l'oggetto ricade quasi in verticale, vicino alla sua velocità limite. Tartaglia, che disegnava una caduta finale verticale, descriveva bene un proiettile molto frenato.

L'importanza dell'aria dipende dal rapporto fra la resistenza e il peso. Una sfera d'acciaio lanciata a mano risente pochissimo dell'aria; una palla da tennis già in modo misurabile; un volano o una palla di carta in modo dominante. A parità di forma e di materiale, gli oggetti più grandi e più pesanti sono meno frenati. Sul pianeta, con un'aria a poco più di mezza atmosfera, la resistenza è minore che sulla Terra, e la parabola descrive meglio i lanci; il volano dei ragazzi, comunque, vola come un volano.

## Seconda causa: la rotazione del proiettile {#magnus}

Un pallone o una palla che ruotano su se stessi mentre volano trascinano un poco l'aria intorno a sé, e la pressione dell'aria diventa diversa sui due lati. Il risultato è una forza perpendicolare alla velocità, che piega la traiettoria lateralmente o verso l'alto e il basso, secondo il verso della rotazione. L'effetto fu studiato nel 1853 dal fisico tedesco Gustav Magnus, che cercava di capire perché i proiettili rotanti delle armi da fuoco deviassero dalla traiettoria prevista, e porta il suo nome. È l'effetto che fa curvare i calci di punizione nel calcio, che fa scendere più ripide le palline da tennis colpite con rotazione in avanti e che fa salire più a lungo una pallina da golf colpita con rotazione all'indietro. La parabola ideale lo ignora, perché conosce soltanto la gravità, mentre l'effetto nasce dall'aria e dalla rotazione.

## Terza causa: un pianeta curvo {#curvatura}

La parabola suppone che la gravità sia sempre verticale e sempre uguale, cioè che il suolo sia un piano infinito. Il suolo vero è la superficie di una sfera. Su una distanza orizzontale $x$, la superficie di un pianeta di raggio $R$ si abbassa sotto la retta tangente di circa $x^2/(2R)$. Su {{pianeta}}, per un chilometro di gittata, l'abbassamento vale circa {{d1|2}} metri, del tutto trascurabile per un lancio; per cento chilometri vale circa {{d2|0}} metri, e la parabola non descrive più il moto. Inoltre, su distanze di questo ordine, la direzione della gravità cambia lungo la traiettoria, perché punta sempre verso il centro del pianeta.

Newton descrisse le conseguenze con un esperimento ideale celebre: un cannone sulla cima di una montagna altissima, oltre l'atmosfera, che spara proiettili in orizzontale con velocità sempre maggiori. I primi ricadono vicino alla montagna, gli altri sempre più lontano, finché uno, abbastanza veloce, cade continuamente senza mai toccare il suolo, perché la superficie curva si abbassa sotto di lui quanto lui scende: è in orbita. La velocità di quell'orbita radente, su {{pianeta}}, è di circa {{vs|0}} m/s. Le traiettorie intermedie, per Newton, sono archi di ellisse con un fuoco nel centro del pianeta. La parabola di Galileo è il limite di quelle ellissi per lanci brevi rispetto al raggio del pianeta, quando la piccola porzione di ellisse vicino al vertice non si distingue da una parabola.

## Quarta causa: un pianeta che gira {#rotazione}

La parabola è descritta nel riferimento del suolo, che ruota insieme al pianeta. Per un lancio lungo, la rotazione produce piccole deviazioni laterali, che nel riferimento del suolo appaiono come l'effetto della forza di Coriolis, discussa sul pianeta dei vettori. Su {{pianeta}}, che ruota molto lentamente, l'effetto è ancora più piccolo che sulla Terra, e per i lanci di tutti i giorni è irrilevante. Per i proiettili a lunga gittata dell'artiglieria terrestre, già più di un secolo fa, le tavole di tiro ne tenevano conto.

## Misurare per scegliere {#misurare}

Come si decide, in pratica, se la parabola basta? Il metodo più semplice è confrontare due tempi. Il primo è il tempo di volo della traiettoria ideale. Il secondo è il tempo che l'aria impiegherebbe a frenare in modo apprezzabile il proiettile, che per un oggetto di velocità limite $v_L$ è dell'ordine di $v_L/g$. Se il tempo di volo è molto minore di $v_L/g$, l'aria non ha il tempo di agire, e la parabola descrive bene il lancio; se è paragonabile o maggiore, l'aria conta.

Per una sfera d'acciaio di un centimetro, con una velocità limite di diverse decine di metri al secondo, il tempo caratteristico è di parecchi secondi: un lancio di un secondo è quasi ideale. Per una palla da tennis, con una velocità limite di circa venti metri al secondo, il tempo caratteristico è di un paio di secondi, e un pallonetto di tre secondi ne risente già. Per il volano, con una velocità limite di sei o sette metri al secondo, il tempo caratteristico è di meno di un secondo, e ogni colpo è dominato dall'aria. Lo stesso criterio, sul pianeta, va calcolato con la gravità del pianeta e con velocità limite più alte di quelle terrestri, perché l'aria è più sottile.

## Una gerarchia di modelli {#gerarchia}

Le quattro cause non hanno la stessa importanza. Per un sasso lanciato a mano, la parabola è un ottimo modello, con una piccola correzione per l'aria. Per una palla sportiva, l'aria e la rotazione sono già decisive. Per un proiettile che vola per decine di chilometri, contano tutte e quattro, e la traiettoria si calcola passo dopo passo con un modello completo. Per un satellite, la curvatura del pianeta diventa l'effetto principale, e la parabola cede il posto all'ellisse.

Il buon uso della parabola consiste nel sapere in quale gradino della gerarchia ci si trova. Tavi lo riassume così nel quaderno dei lanci: la parabola è giusta quando il proiettile è pesante e compatto, quando la gittata è piccola rispetto al pianeta, e quando il proiettile non gira troppo su se stesso; in tutti gli altri casi è un punto di partenza.

## Domande di controllo {#controllo}

::: esercizio Il pianeta si abbassa [base]
Di quanto si abbassa la superficie di {{pianeta}} sotto la tangente orizzontale a 10 km di distanza? È rilevante per un lancio?
>>> soluzione
$x^2/(2R) = 10^8/(2 \times {{R|0}} \times 10^3) \approx 9{,}2$ m. Per un lancio comune, con gittate di decine di metri, è del tutto irrilevante; per un proiettile che percorresse dieci chilometri, sarebbe già una correzione da considerare.
:::

::: esercizio L'angolo migliore con l'aria [medio]
Perché, con la resistenza dell'aria, l'angolo che dà la gittata massima è minore di 45°? Rispondi usando il tempo di volo.
>>> soluzione
L'aria sottrae tanta più velocità quanto più a lungo il proiettile resta in volo, e il tempo di volo cresce con l'angolo. Abbassando l'angolo sotto 45° si perde pochissimo della gittata ideale, che è massima e quindi poco sensibile all'angolo, e si guadagna un volo più breve e meno frenato.
:::

::: esercizio Il criterio dei due tempi [medio]
Una palla da tennis ha una velocità limite di circa 20 m/s. Un pallonetto sulla Terra parte a 15 m/s con un angolo di 60°. Confronta il tempo di volo ideale con il tempo caratteristico $v_L/g$. La parabola è un buon modello?
>>> soluzione
Il tempo di volo ideale vale $2 \times 15\sin 60^\circ/9{,}81 \approx 2{,}65$ s; il tempo caratteristico vale $20/9{,}81 \approx 2{,}0$ s. I due tempi sono paragonabili: l'aria conta, e la parabola sovrastima la gittata.
:::
