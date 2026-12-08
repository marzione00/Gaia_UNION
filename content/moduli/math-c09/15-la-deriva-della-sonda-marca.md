---
id: m15
titolo: La deriva della sonda Marca
sottotitolo: Una sonda scesa con il paracadute è stata trascinata dal vento; il ponte verso la fisica passa dalla scomposizione delle velocità con il seno e il coseno, dalla somma degli spostamenti di due strati d'aria, dal teorema del coseno come controllo e dall'arco di incertezza che decide l'area delle ricerche
tipo: ponte
livello: applica
minuti: 35
luogo: sito:sonda
concetti: seno e coseno; tangente; funzioni goniometriche inverse; teorema del coseno; circonferenza goniometrica
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «La circonferenza goniometrica», «Dai triangoli ai valori notevoli» e «Triangoli qualunque: area, seni e coseni»; i dati della discesa e del vento sono di fantasia
---
## La sonda {#sonda}

La Bolis Marca fu lanciata da {{colonia}} per studiare l'atmosfera. Dodici anni fa perse il contatto e scese con il paracadute; durante la discesa continuò a misurare pressione e temperatura, e al suolo registrò {{pBar|2}} bar e {{Tc|0}} gradi. Il suo registratore è stato recuperato soltanto di recente, e Corrado Pallavicini vuole capire perché la sonda fu trovata così lontano dal punto previsto. Ottavia Lanzoni ne fa una lezione sul legame fra la trigonometria e la fisica del moto.

## Due velocità, una traiettoria {#velocita}

Sotto il paracadute la sonda scendeva a velocità quasi costante, e intanto il vento la spingeva in orizzontale. Il moto era la composizione di due moti: uno verticale, verso il basso, e uno orizzontale, con la velocità del vento. Nel tratto alto della discesa la sonda scendeva di 6 metri al secondo, e il vento soffiava a 12 metri al secondo verso la direzione che forma $60°$ con l'est, contati in senso antiorario.

La velocità orizzontale si scompone lungo gli assi della mappa come il punto della circonferenza goniometrica: componente verso est $12\cos60°=6$ metri al secondo, componente verso nord $12\sin60°\approx10{,}4$. La velocità totale, che unisce la parte orizzontale e quella verticale, misura $\sqrt{12^2+6^2}\approx13{,}4$ metri al secondo, e scende rispetto all'orizzontale con un angolo di $\arctan(6/12)\approx26{,}6°$. Nicolò Fabbriani nota che la sonda viaggiava più in orizzontale che in verticale.

Nicolò propone un controllo con la tangente. Nello strato alto la sonda scendeva di 6 metri e si spostava di 12 in orizzontale ogni secondo, quindi la traiettoria era inclinata di $\arctan(6/12)\approx26{,}6°$ sull'orizzontale; 6 chilometri di discesa lungo quella inclinazione corrispondono a $6/\tan26{,}6°\approx12$ chilometri in orizzontale, lo stesso spostamento trovato con il tempo. La trigonometria della traiettoria e la cinematica dei due moti danno lo stesso risultato, perché descrivono la stessa linea.

## Gli spostamenti dei due strati {#strati}

La sonda scese da 8000 metri. Fino a 2000 metri di quota attraversò lo strato alto, con il vento appena descritto: 6000 metri di discesa a 6 metri al secondo, cioè 1000 secondi, durante i quali il vento la spostò di $12\cdot1000=12$ chilometri verso la direzione di $60°$. Lo spostamento, scomposto, vale $(12\cos60°;12\sin60°)\approx(6{,}00;10{,}39)$ chilometri.

Sotto i 2000 metri l'aria è più densa, e la sonda scendeva più lentamente, a 5 metri al secondo; il vento, più debole, soffiava a 5 metri al secondo verso la direzione di $120°$. I 2000 metri richiesero 400 secondi, e lo spostamento fu di 2 chilometri: $(2\cos120°;2\sin120°)\approx(-1{,}00;1{,}73)$ chilometri.

Gli spostamenti si sommano componente per componente:
$$(6{,}00-1{,}00;\ 10{,}39+1{,}73)=(5{,}00;12{,}12)\ \text{chilometri}.$$
La distanza dal punto di sgancio è $\sqrt{5{,}00^2+12{,}12^2}\approx13{,}1$ chilometri, nella direzione con tangente $12{,}12/5{,}00\approx2{,}42$, cioè circa $67{,}6°$. Entrambe le componenti sono positive, e l'angolo sta nel primo quadrante, verso nord-nord-est.

## Il controllo con il teorema del coseno {#controllo-coseno}

Ottavia propone un controllo indipendente. I due spostamenti, di 12 e 2 chilometri, formano un triangolo con il loro risultato. L'angolo fra le direzioni di $60°$ e di $120°$ è di $60°$; nel triangolo, l'angolo compreso fra i due lati consecutivi è il supplementare, $120°$. Il teorema del coseno dà
$$d^2=12^2+2^2-2\cdot12\cdot2\cos120°=144+4+24=172,$$
e $d\approx13{,}1$ chilometri, come con le componenti. Nicolò osserva che il segno del coseno è decisivo: con il coseno positivo di $60°$ si otterrebbe 124 e una distanza di circa 11,1 chilometri, sbagliata.

## Perché la sonda finì lontano {#perche}

Il punto previsto dai tecnici di allora era stato calcolato con il vento misurato al suolo, debole, e la sonda era stata cercata a meno di tre chilometri dal punto di sgancio. Il vento in quota, quattro volte più forte, aveva fatto il grosso dello spostamento. Corrado aggiunge una nota di fisica: la velocità di discesa sotto un paracadute si stabilizza quando la resistenza dell'aria equilibra il peso, e cresce con la gravità e diminuisce con la densità dell'aria. Sul pianeta la gravità, {{gRel|2}} volte quella terrestre, e l'aria densa agiscono in versi opposti, e la sonda scendeva più lentamente vicino al suolo, dove l'aria è più densa.

## La previsione sbagliata {#previsione}

Ottavia vuole sapere di quanto avevano sbagliato i tecnici di allora. Con il vento al suolo, 2 metri al secondo verso la direzione di $120°$, applicato per tutti i 1400 secondi della discesa, avevano previsto uno spostamento di 2,8 chilometri: $(2{,}8\cos120°;2{,}8\sin120°)\approx(-1{,}40;2{,}42)$. La distanza fra il punto previsto e quello vero è
$$\sqrt{(5{,}00+1{,}40)^2+(12{,}12-2{,}42)^2}\approx\sqrt{41{,}0+94{,}1}\approx11{,}6\ \text{chilometri}.$$
Le ricerche di allora si erano concentrate in un'area lontana più di undici chilometri dalla sonda. Corrado propone una regola per le sonde future: misurare il vento in quota prima di ogni lancio, e calcolare la deriva strato per strato.

## L'area delle ricerche {#ricerche}

Il vento in quota era noto con un'incertezza di circa $10°$ sulla direzione. Ottavia chiede quanto si sposti il punto di arrivo. Ruotando di $10°$ lo spostamento di 12 chilometri dello strato alto, il suo estremo descrive un arco di circonferenza lungo circa $12\cdot10\cdot\pi/180\approx2{,}1$ chilometri, in entrambi i versi. L'area delle ricerche è quindi una fascia larga oltre quattro chilometri, a circa tredici chilometri dal punto di sgancio, ben lontana dal cerchio intorno al punto previsto. Un errore del 10% sulla velocità del vento sposterebbe invece il punto lungo la stessa direzione, di circa 1,3 chilometri. Le due incertezze, una angolare e una radiale, disegnano sulla mappa un settore di corona circolare.

## Che cosa resta {#bilancio}

Una velocità o uno spostamento si scompongono lungo gli assi con il coseno e il seno della direzione, come un punto della circonferenza goniometrica. Spostamenti successivi si sommano componente per componente, e la distanza e la direzione del risultato si ricavano con il teorema di Pitagora e con la tangente, scegliendo il quadrante dai segni. Il teorema del coseno dà lo stesso risultato, purché si usi l'angolo interno del triangolo. Il vento al suolo, usato per tutta la discesa, portava a sbagliare di oltre undici chilometri. Un'incertezza sulla direzione produce un arco, una sull'intensità uno spostamento radiale. Corrado aggiorna la scheda della sonda con il punto di arrivo ricalcolato, a pochi passi da quello in cui fu trovata.

## Domande di controllo {#controllo}

::: esercizio Una componente verso ovest [medio]
Un vento soffia a 8 metri al secondo verso la direzione di $150°$. Trova le componenti verso est e verso nord.
>>> soluzione
Est: $8\cos150°=-4\sqrt3\approx-6{,}93$ metri al secondo, cioè verso ovest; nord: $8\sin150°=4$ metri al secondo.
:::

::: esercizio Uno spostamento risultante [medio]
Una sonda si sposta di 5 chilometri verso $0°$ e poi di 3 chilometri verso $90°$. Trova distanza e direzione dello spostamento totale.
>>> soluzione
Componenti $(5;3)$: distanza $\sqrt{34}\approx5{,}83$ chilometri, direzione $\arctan\tfrac35\approx31{,}0°$.
:::

::: esercizio L'angolo della traiettoria [medio]
Nello strato basso, con discesa a 5 metri al secondo e vento a 5 metri al secondo, quale angolo formava la traiettoria con l'orizzontale?
>>> soluzione
$\arctan(5/5)=45°$: nello strato basso la sonda scendeva lungo una traiettoria inclinata di $45°$.
:::

::: esercizio Un terzo strato [medio]
Se fra 2000 e 1000 metri il vento avesse soffiato a 8 metri al secondo verso $90°$, con discesa a 5 metri al secondo, di quanto e verso dove si sarebbe spostata la sonda in quello strato?
>>> soluzione
Il tratto dura $1000/5=200$ secondi, e lo spostamento è $8\cdot200=1600$ metri verso nord: componenti $(0;1{,}6)$ chilometri.
:::

::: esercizio La distanza dal punto previsto [medio]
Se il punto previsto fosse stato a 3 chilometri verso $90°$ e la sonda fosse arrivata a 13,1 chilometri verso $67{,}6°$, quanto avrebbe distato il punto vero da quello previsto?
>>> soluzione
L'angolo fra le due direzioni è $22{,}4°$: $d^2=3^2+13{,}1^2-2\cdot3\cdot13{,}1\cos22{,}4°\approx9+171{,}6-72{,}7=107{,}9$, quindi $d\approx10{,}4$ chilometri.
:::
