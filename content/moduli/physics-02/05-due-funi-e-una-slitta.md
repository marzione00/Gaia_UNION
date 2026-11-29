---
id: m05
titolo: Due funi e una slitta
sottotitolo: Esempio svolto passo per passo, dalla figura alle componenti, con il controllo finale del risultato
tipo: esempio
livello: base
minuti: 30
luogo: sito:avamposto
concetti: somma e differenza di vettori; componenti cartesiane; equilibrio di forze; modulo, direzione e verso; scomposizione lungo direzioni oblique
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Somma e differenza: comporre spostamenti, velocità e forze» ed «Esempi svolti»; il problema è originale
c-fa: 180
c-fb: 150
c-ca: cos(25*pi/180)
c-sn: sin(25*pi/180)
c-fx: (fa+fb)*ca
c-fy: (fa-fb)*sn
c-fr: sqrt(fx^2+fy^2)
c-fd: atan(fy/fx)*180/pi
c-ms: 60
c-at: 0.30*ms*g
c-ac: (fx-at)/ms
c-b2: asin(fa*sn/fb)*180/pi
c-f2: fa*ca+fb*cos(b2*pi/180)
c-a2: (f2-at)/ms
c-wp: ms*g*sin(8*pi/180)
c-fn: 0.30*ms*g*cos(8*pi/180)
c-nt: fx-wp-fn
c-an: nt/ms
---
## Il problema {#problema}

Dall'avamposto abitato più vicino, due geologi riportano verso il rover una slitta carica di campioni di roccia, con una massa complessiva di {{ms}} kg. Il rover non può avvicinarsi di più, perché il terreno è un campo di sabbia molle. I due tirano la slitta con due funi legate allo stesso anello. Lea tira con una forza di {{fa}} N, con la fune a 25 gradi a sinistra della direzione di marcia; Bastien tira con {{fb}} N, con la fune a 25 gradi a destra. Le funi sono quasi orizzontali. Fra la slitta e la sabbia c'è un attrito con coefficiente di circa 0,30.

Le domande sono tre. Quale forza complessiva esercitano le due funi, in modulo e direzione? La slitta procede diritta, oppure devia? Che cosa deve fare Bastien perché la slitta vada diritta?

## Primo passo: la figura e gli assi {#figura}

Il primo passo di ogni problema con i vettori è una figura con gli assi dichiarati. Si disegna la slitta vista dall'alto, come un punto, con l'asse $x$ nella direzione di marcia e l'asse $y$ verso sinistra. La fune di Lea forma un angolo di 25 gradi con l'asse $x$, verso le $y$ positive; quella di Bastien forma un angolo di 25 gradi verso le $y$ negative. L'attrito agisce lungo l'asse $x$, verso le $x$ negative, finché la slitta si muove in avanti.

La scelta degli assi lungo la marcia è la più comoda, perché la domanda riguarda proprio l'avanzamento e la deviazione laterale. Con assi orientati verso est e nord il risultato sarebbe lo stesso, con calcoli più lunghi.

## Secondo passo: le componenti {#componenti}

Ogni forza si scompone lungo gli assi con coseno e seno dell'angolo che forma con l'asse $x$:

| Forza | Modulo | Angolo | Componente $x$ | Componente $y$ |
|---|---|---|---|---|
| Lea | {{fa}} N | +25° | $180\cos 25^\circ \approx 163{,}1$ N | $180\sin 25^\circ \approx 76{,}1$ N |
| Bastien | {{fb}} N | −25° | $150\cos 25^\circ \approx 135{,}9$ N | $-150\sin 25^\circ \approx -63{,}4$ N |

Le componenti si sommano colonna per colonna. La forza complessiva delle funi ha una componente in avanti di circa {{fx|1}} N e una componente laterale di circa {{fy|1}} N, verso sinistra.

## Terzo passo: modulo e direzione {#modulo}

Il modulo della forza complessiva vale

$$ F = \sqrt{F_x^2 + F_y^2} \approx {{fr|1}}\ \mathrm{N}, $$

poco meno della somma dei moduli, 330 N, perché le due funi formano un angolo fra loro. L'angolo della forza rispetto alla direzione di marcia vale $\arctan(F_y/F_x) \approx {{fd|1}}$ gradi verso sinistra. La forza tira quindi la slitta quasi in avanti, con una piccola deviazione dalla parte di Lea, che tira più forte.

## Quarto passo: l'attrito e il moto {#moto}

Sulla sabbia l'attrito dinamico vale circa $\mu m g$, con $g = {{g|2}}$ m/s²: circa $0{,}30 \times {{ms}} \times {{g|2}} \approx {{at|0}}$ N. È diretto all'indietro e si oppone alla componente in avanti delle funi. Lungo l'asse $x$ la forza netta vale quindi circa ${{fx|1}} - {{at|0}}$ N, e l'accelerazione iniziale della slitta vale circa {{ac|2}} m/s². Su {{pianeta}}, con la gravità più alta di quella terrestre, l'attrito è circa il 15 per cento più forte che sulla Terra a parità di carico, e i due geologi lo sentono.

Lungo l'asse $y$ nulla equilibra la componente laterale di circa {{fy|1}} N, a parte l'attrito laterale della sabbia, che la slitta vince facilmente quando è già in movimento. La slitta tende quindi a derivare verso sinistra, e i due devono correggere di continuo.

## Quinto passo: far andare diritta la slitta {#correzione}

Perché la slitta vada diritta la componente laterale deve annullarsi. Bastien è già al limite delle sue forze, 150 N; può però cambiare l'angolo della sua fune, allontanandosi un poco verso destra. La condizione è

$$ 180 \sin 25^\circ = 150 \sin\beta \qquad\Rightarrow\qquad \sin\beta = \frac{180 \times 0{,}423}{150} \approx 0{,}507, $$

da cui $\beta \approx {{b2|1}}$ gradi. Con questo angolo la forza laterale si annulla, e la componente in avanti diventa $180\cos 25^\circ + 150\cos\beta \approx {{f2|1}}$ N, un poco minore di prima: allargare la fune costa qualcosa in avanzamento. L'accelerazione iniziale scende a circa {{a2|2}} m/s².

Un'altra soluzione sarebbe che Lea riducesse la sua forza a 150 N, tenendo lo stesso angolo di Bastien. Le due soluzioni equilibrano la forza laterale in modi diversi: la prima usa tutta la forza disponibile, la seconda spreca 30 N della forza di Lea.

## Una variante: la salita verso il rover {#salita}

Gli ultimi cento metri prima del rover salgono con una pendenza di circa 8 gradi. Lo schema resta lo stesso, con una forza in più nella tabella: la componente del peso lungo il pendio, diretta verso il basso, che vale $mg\sin 8^\circ \approx {{wp|1}}$ N. Anche l'attrito cambia, perché la forza normale si riduce a $mg\cos 8^\circ$, e l'attrito dinamico diventa circa {{fn|1}} N. Con le funi a 25 gradi, la componente in avanti delle funi, circa {{fx|1}} N, supera la somma delle due forze resistenti soltanto di circa {{nt|1}} N, e l'accelerazione scende a circa {{an|3}} m/s². In pratica la slitta, una volta ferma, resta ferma, perché l'attrito statico è più forte di quello dinamico.

I due geologi risolvono il problema avvicinando le funi alla direzione di marcia, fino quasi a camminare uno dietro l'altro: con le funi parallele la componente in avanti sale a 330 N, e la slitta sale. Una figura con gli assi, disegnata prima di partire, avrebbe mostrato il problema in anticipo, quando bastava scegliere un percorso meno ripido.

## Il controllo {#controllo-risultato}

Un risultato si controlla con tre domande. La prima riguarda le unità: tutte le componenti sono in newton, l'accelerazione in metri al secondo quadrato. La seconda riguarda i casi limite: se le due funi fossero parallele alla marcia, l'angolo sarebbe zero, il coseno uno, e la forza in avanti varrebbe 330 N; se le forze fossero uguali, la componente laterale sarebbe nulla per simmetria. La terza riguarda gli ordini di grandezza: una forza netta di un centinaio di newton su una slitta di sessanta chilogrammi dà un'accelerazione dell'ordine di un metro al secondo quadrato, coerente con l'esperienza di chi ha trascinato un carico pesante.

Lo schema dell'esempio vale per qualunque somma di forze: figura con gli assi dichiarati, tabella delle componenti, somma per colonne, modulo e angolo, confronto con le altre forze, controllo finale.

## Domande di controllo {#controllo}

::: esercizio Funi più aperte [base]
Se entrambe le funi formassero un angolo di 40° con la direzione di marcia, con le stesse forze di prima, quanto varrebbe la componente in avanti della forza complessiva?
>>> soluzione
$(180 + 150)\cos 40^\circ \approx 330 \times 0{,}766 \approx 253$ N, circa 46 N meno che con le funi a 25°: le funi più aperte sprecano forza in direzione laterale.
:::

::: esercizio Slitta ferma [medio]
Con le funi a 25° e la componente laterale annullata, quale forza minima dovrebbero esercitare insieme in avanti i due geologi per mettere in moto la slitta, se l'attrito statico ha coefficiente 0,40?
>>> soluzione
Serve una componente in avanti maggiore dell'attrito statico massimo, $0{,}40 \times {{ms}} \times {{g|2}} \approx 270$ N. Con le funi a 25° la somma dei moduli deve essere almeno $270/\cos 25^\circ \approx 298$ N.
:::
