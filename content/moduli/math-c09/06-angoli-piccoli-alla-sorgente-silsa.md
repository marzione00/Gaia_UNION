---
id: m06
titolo: Angoli piccoli alla sorgente Silsa
sottotitolo: Stime con gli angoli piccoli intorno a una sorgente calda: la larghezza di una pozza vista da lontano, la distanza ricavata da una larghezza nota, le regole del pollice e del pugno, e il diametro apparente della stella, con l'approssimazione che confonde il seno, la tangente e l'angolo in radianti
tipo: stima
livello: applica
minuti: 35
luogo: raro:sorgente
concetti: radianti e lunghezza dell'arco; seno e coseno; tangente; triangolo rettangolo; funzioni goniometriche inverse
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Angoli orientati e radianti» e «Dai triangoli ai valori notevoli»; per il diametro apparente del Sole visto dalla Terra, circa 0,53 gradi, i valori astronomici standard
c-th: 2*Rstar*696000/(a*1.496e8)*180/3.14159265
---
## La pozza vista dal crinale {#pozza}

La Scaturigo Silsa è una pozza d'acqua calda al centro di una conca di depositi minerali. Con la pressione di {{pBar|2}} bar l'acqua bolle soltanto intorno ai 156 gradi, e al centro della pozza arriva vicina a quella temperatura; verso il bordo si raffredda, fino alla temperatura dell'aria. Avvicinarsi è pericoloso, e Ottavia Lanzoni porta la classe su un crinale da cui la pozza si vede intera. Nicolò Fabbriani propone di stimarne la larghezza senza scendere.

## Un angolo e una distanza {#larghezza}

Corrado Pallavicini misura con il telemetro la distanza dal crinale al centro della pozza, 400 metri, e con il teodolite l'angolo fra le direzioni dei due bordi opposti, 4,0 gradi. La linea dal crinale al centro divide il triangolo in due triangoli rettangoli, ciascuno con un angolo di 2 gradi, e la larghezza è
$$L=2\cdot400\cdot\tan2°\approx27{,}94\ \text{metri}.$$

Ottavia mostra una scorciatoia. Per un angolo piccolo, l'arco e la corda quasi coincidono, e la larghezza è circa l'arco di circonferenza di raggio 400 metri che sottende 4 gradi:
$$L\approx400\cdot4{,}0\cdot\frac\pi{180}\approx27{,}93\ \text{metri}.$$
I due risultati differiscono di un centimetro. La stima con l'arco usa soltanto la definizione di radiante, $s=r\theta$, senza tavole né calcolatrice.

## Perché funziona {#approssimazione}

Sulla circonferenza goniometrica, per un angolo piccolo $x$ in radianti, il seno è l'ordinata del punto, l'arco è lungo $x$, e la tangente è il segmento sulla retta verticale $x=1$. Le tre lunghezze sono quasi uguali, con il seno un poco più corto dell'arco e la tangente un poco più lunga:
$$\sin x<x<\tan x\qquad\text{per }0<x<\frac\pi2.$$
Per angoli piccoli la differenza è minima: l'errore relativo di $\sin x\approx x$ è circa $x^2/6$, quello di $\tan x\approx x$ circa $x^2/3$. A 2 gradi, cioè circa 0,035 radianti, il primo vale due diecimillesimi, il secondo quattro. A 10 gradi l'errore della tangente sale a circa l'1%; a 30 gradi arriva a circa il 9%, e l'approssimazione va abbandonata.

Nicolò sottolinea una condizione: l'approssimazione vale con l'angolo in radianti. Scrivere $\sin2°\approx2$ sarebbe assurdo; il valore giusto è $\sin2°\approx2\pi/180\approx0{,}035$.

## Dalla larghezza alla distanza {#distanza}

La stessa relazione si legge al contrario. Dalla torre del porto di {{colonia}}, in una giornata limpida, la pozza si vede sotto un angolo di circa 0,8 gradi. Conoscendo la larghezza, 28 metri, la distanza è circa
$$D\approx\frac{28}{0{,}8\cdot\pi/180}\approx2000\ \text{metri}.$$
Il metodo è quello dei telemetri ottici: un oggetto di dimensione nota, visto sotto un angolo misurato, rivela la propria distanza. L'errore relativo sulla distanza è uguale a quello sull'angolo: un decimo di grado su 0,8 è il 12%, e la distanza va scritta come «circa due chilometri».

## Il pollice e il pugno {#pollice}

Ottavia insegna alla classe due regole pratiche. Il pollice tenuto a braccio teso copre circa 2 gradi, il pugno chiuso circa 10. Le regole valgono per una persona adulta di proporzioni medie, perché la larghezza del pollice e la lunghezza del braccio crescono insieme. Nicolò prova: dal crinale la pozza è larga circa due pollici, cioè circa 4 gradi, come ha misurato il teodolite.

Con le stesse regole la classe stima l'altezza di una parete di lava dall'altra parte della conca, a circa 600 metri: dalla base alla cima ci sta un pugno e mezzo, circa 15 gradi. Per un angolo di 15 gradi l'approssimazione con l'arco dà $600\cdot15\cdot\pi/180\approx157$ metri, la tangente dà $600\tan15°\approx161$. La differenza, circa il 2%, è molto più piccola dell'incertezza della misura a occhio.

## Il potere risolutivo dell'occhio {#occhio}

Nicolò chiede se dalla torre, a due chilometri, si potrebbe vedere una persona sul bordo della pozza. Ottavia ricorda che l'occhio umano distingue due punti separati da circa un primo d'arco, un sessantesimo di grado; sotto quell'angolo, i due punti si confondono in uno. A 2000 metri un primo corrisponde a circa $2000\cdot\pi/(180\cdot60)\approx0{,}58$ metri. Una persona alta 1,7 metri occupa quindi circa tre primi: si vede come un punto appena allungato, senza dettagli. Con un binocolo che ingrandisce dieci volte, l'angolo diventa trenta primi, mezzo grado, e la persona si riconosce.

La stessa stima spiega perché le stelle appaiono come punti: anche la più vicina sottende un angolo minuscolo, molto più piccolo di un primo. La stella del pianeta, larga circa {{th|2}} gradi, cioè circa 25 primi, è un disco ben visibile, ma guardarla direttamente danneggia la vista, e la classe la osserva soltanto proiettata su un foglio.

## Il diametro della stella {#stella}

L'ultima stima riguarda il cielo. La stella ha un raggio di circa 1,1 volte quello del Sole, cioè circa 766 000 chilometri, e dista dal pianeta circa {{a|2}} unità astronomiche, circa {{a|2}} volte 150 milioni di chilometri. Il suo diametro apparente è il rapporto fra il diametro e la distanza, in radianti:
$$\delta\approx\frac{2\cdot766\,000}{{{a|2}}\cdot1{,}496\cdot10^8}\ \text{rad}\approx{{th|2}}°.$$
Dalla Terra il Sole appare largo circa 0,53 gradi: dal pianeta la stella sembra un poco più piccola, perché è più lontana in proporzione alla sua grandezza. Un pollice a braccio teso la coprirebbe quasi cinque volte.

Nicolò collega la stima alle eclissi del pianeta. Una luna oscura completamente la stella soltanto se il suo diametro apparente è almeno uguale a quello della stella; le dimensioni della luna restano ignote alla classe, che sa ora quale angolo dovrebbe raggiungere: circa {{th|2}} gradi.

## Che cosa resta {#bilancio}

Per angoli piccoli il seno, la tangente e l'angolo in radianti quasi coincidono, e una lunghezza lontana è circa la distanza per l'angolo in radianti. L'errore dell'approssimazione cresce con il quadrato dell'angolo, trascurabile sotto qualche grado e grande sopra i trenta. La stessa relazione, letta al contrario, dà una distanza a partire da una dimensione nota, con lo stesso errore relativo dell'angolo. L'occhio distingue circa un primo d'arco, e questo limite decide che cosa si vede a una certa distanza. Il pollice e il pugno sono goniometri sempre disponibili. La stella del pianeta, larga circa {{th|2}} gradi, appare un poco più piccola del Sole visto dalla Terra.

## Domande di controllo {#controllo}

::: esercizio Una larghezza da lontano [medio]
Da 250 metri, i due estremi di un banco di sale si vedono separati da 6 gradi. Stima la larghezza con l'arco e con la tangente.
>>> soluzione
Con l'arco: $250\cdot6\cdot\pi/180\approx26{,}2$ metri. Con la tangente: $2\cdot250\tan3°\approx26{,}2$ metri. Le due stime coincidono al decimetro.
:::

::: esercizio Una distanza da una larghezza [medio]
Un rover largo 3 metri, visto di fianco, occupa un angolo di un grado e mezzo. A che distanza si trova?
>>> soluzione
$D\approx3/(1{,}5\cdot\pi/180)\approx115$ metri.
:::

::: esercizio Quando l'approssimazione cede [medio]
Calcola l'errore relativo di $\tan x\approx x$ per $x=30°$.
>>> soluzione
$x=\pi/6\approx0{,}524$, $\tan x\approx0{,}577$: l'errore relativo è $(0{,}577-0{,}524)/0{,}577\approx9\%$, circa $x^2/3\approx9{,}1\%$.
:::

::: esercizio Il primo d'arco [medio]
A quale distanza un oggetto largo 1 metro sottende un primo d'arco, il limite dell'occhio?
>>> soluzione
$D\approx1/(\pi/10\,800)\approx3438$ metri, circa tre chilometri e mezzo.
:::

::: esercizio Il pugno e la parete [medio]
Una parete di lava a 900 metri occupa, dalla base alla cima, due pugni a braccio teso. Stima la sua altezza con l'arco.
>>> soluzione
Due pugni sono circa $20°$: $900\cdot20\cdot\pi/180\approx314$ metri. A $20°$ l'approssimazione sbaglia di qualche punto percentuale: con la tangente, $900\tan20°\approx328$ metri.
:::
