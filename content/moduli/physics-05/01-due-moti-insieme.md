---
id: m01
titolo: Due moti insieme
sottotitolo: Due sfere lasciate partire insieme dalla terrazza di {{colonia}}, una che cade e una che vola, e l'idea che rende semplice ogni traiettoria
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: composizione di moti; indipendenza dei moti orizzontale e verticale; lancio orizzontale; moto parabolico; equazione della traiettoria; tempo di volo; velocità lungo la traiettoria
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafo «Moto parabolico: due moti che avvengono insieme»; G. Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze (1638), giornata quarta; la prova sulla terrazza è di fantasia
c-tv: sqrt(2*5/g)
c-gx: 3*tv
c-vy: g*tv
c-vv: sqrt(9+vy^2)
c-an: atan(vy/3)*180/pi
c-ge: 3*sqrt(2*5/9.81)
c-tb: sqrt(2*12/g)
c-vb: 8/tb
c-eb: 0.5*tb
---
## Un colpo solo {#colpo}

La terrazza più alta di {{colonia}} si affaccia sulla spiaggia da cinque metri d'altezza. Tavi, la studentessa del villaggio che segue le lezioni della colonia, vi porta due sfere di legno uguali e una tavoletta con una molla, che Matteo Rinaldi ha costruito per l'occasione. La tavoletta, quando la molla scatta, spinge in orizzontale una delle due sfere e, nello stesso istante, lascia cadere l'altra dal bordo. Sulla spiaggia, sotto la terrazza, un compagno ascolta.

Matteo chiede ai ragazzi di prevedere quale sfera toccherà la sabbia per prima. Qualcuno dice quella che cade dritta, perché fa meno strada; qualcuno dice quella lanciata, perché ha più velocità. Tavi fa scattare la molla. La sfera lasciata cadere arriva sotto la terrazza, quella lanciata qualche metro più in là. Il compagno sulla spiaggia sente un colpo solo: le due sfere hanno toccato la sabbia nello stesso istante.

Tavi ripete la prova tre volte, caricando la molla sempre di più. La sfera lanciata arriva ogni volta più lontano, a due, a tre, a quasi cinque metri dalla base della terrazza; il compagno sulla spiaggia sente ogni volta un colpo solo. Poi Matteo propone una variante: lanciare la sfera dalla terrazza più bassa, a due metri e mezzo dalla sabbia. Anche lì le due sfere arrivano insieme, ma prima, e la sfera lanciata cade più vicino. La velocità di lancio decide dove arriva la sfera; l'altezza decide quando.

Questo capitolo spiega perché, e trasforma la spiegazione nello strumento principale per studiare i moti nel piano.

## Due moti che non si disturbano {#indipendenza}

La sfera lanciata si muove in orizzontale e in verticale nello stesso tempo. L'idea decisiva, che Galileo espose nella quarta giornata dei Discorsi del 1638, è che i due moti si possono studiare separatamente, come se avvenissero ciascuno per conto proprio.

In orizzontale, una volta lasciata la tavoletta, la sfera non è spinta né frenata da nulla, se si trascura l'aria. Per la legge d'inerzia mantiene la velocità orizzontale ricevuta dalla molla: il suo moto orizzontale è uniforme. In verticale, la sfera parte con velocità verticale nulla, esattamente come quella lasciata cadere, ed è accelerata verso il basso dalla gravità del pianeta, {{g|2}} m/s². Il suo moto verticale è identico a quello della sfera che cade dritta. Le due sfere scendono quindi in verticale allo stesso modo, istante per istante, e arrivano a terra insieme. La velocità orizzontale non accelera né rallenta la caduta.

L'idea si chiama principio di composizione, o di indipendenza, dei moti. Vale perché la gravità agisce soltanto in verticale e non dipende dalla velocità della sfera. Se l'aria frenasse molto la sfera lanciata, il suo moto orizzontale e quello verticale si influenzerebbero, e il principio varrebbe soltanto in modo approssimato: un modulo successivo discute questo limite.

## Il lancio orizzontale in formule {#formule}

Si mette l'origine degli assi ai piedi della terrazza, sotto il punto di lancio, con l'asse $x$ orizzontale verso il mare e l'asse $y$ verticale verso l'alto. La sfera parte all'istante zero dal punto $(0,\ h)$, con velocità orizzontale $v_0$. I due moti si scrivono separatamente:

$$ x(t) = v_0\,t, \qquad y(t) = h - \tfrac12\,g\,t^2 . $$

La sfera tocca la sabbia quando $y = 0$, cioè dopo un tempo di volo

$$ t_v = \sqrt{\frac{2h}{g}} , $$

che dipende soltanto dall'altezza e dalla gravità, qualunque sia la velocità di lancio. Con $h = 5$ m, su {{pianeta}}, il tempo di volo vale circa {{tv|2}} secondi. In quel tempo la sfera lanciata a 3 m/s percorre in orizzontale circa {{gx|2}} metri: è la gittata del lancio, $v_0\,t_v$. Sulla Terra, con una gravità maggiore, il volo durerebbe meno, e la stessa sfera arriverebbe a circa {{ge|2}} metri.

## La forma della traiettoria {#traiettoria}

Le due equazioni danno la posizione in funzione del tempo. Per conoscere la forma della curva disegnata dalla sfera si elimina il tempo: dalla prima, $t = x/v_0$; sostituendo nella seconda,

$$ y = h - \frac{g}{2\,v_0^2}\,x^2 . $$

È l'equazione di una parabola con il vertice nel punto di lancio e la concavità verso il basso. La sfera lanciata disegna un arco di parabola, più aperto se la velocità di lancio è grande, più stretto se è piccola. Galileo fu il primo a dimostrarlo: la traiettoria di un proiettile lanciato in orizzontale è una semiparabola. Prima di lui, i trattati sulle traiettorie le disegnavano come linee spezzate, con un tratto diritto seguito da un tratto curvo e da una caduta verticale.

Una fotografia con un lampeggiatore, che scatta a intervalli uguali, rende visibile la composizione dei due moti. Le immagini della sfera lanciata sono equidistanti in orizzontale, perché il moto orizzontale è uniforme; in verticale si allontanano sempre di più, con gli stessi intervalli delle immagini della sfera lasciata cadere, che stanno tutte sulla stessa verticale. Ogni immagine della sfera lanciata sta alla stessa altezza della corrispondente immagine dell'altra.

## La velocità in un punto {#velocita}

Anche la velocità si scompone. In ogni istante la velocità della sfera lanciata ha una componente orizzontale costante, $v_x = v_0$, e una componente verticale che cresce verso il basso, $v_y = -g\,t$. Il modulo della velocità è $\sqrt{v_x^2 + v_y^2}$, e la direzione forma con l'orizzontale un angolo $\alpha$ con $\tan\alpha = |v_y|/v_x$.

Nell'istante in cui tocca la sabbia, la sfera lanciata a 3 m/s ha una componente verticale di circa {{vy|1}} m/s, la stessa della sfera lasciata cadere, e una velocità complessiva di circa {{vv|1}} m/s, inclinata di circa {{an|0}} gradi sotto l'orizzontale. La velocità è sempre tangente alla traiettoria: la sua direzione indica in ogni istante il verso in cui la sfera sta procedendo lungo la parabola.

## Colpire un punto preciso {#bersaglio}

Il lancio orizzontale serve anche al contrario: dato un bersaglio, si cerca la velocità che lo raggiunge. Ines Calderón, responsabile dei soccorsi costieri, lo insegna ai volontari con un esercizio. Un nuotatore in difficoltà si trova in acqua a 8 metri dalla base di una scogliera alta 12 metri. Il soccorritore, in cima, lancia in orizzontale un salvagente legato a una cima. Con quale velocità deve lanciarlo perché cada vicino al nuotatore?

Il tempo di volo dipende soltanto dall'altezza: $\sqrt{2 \times 12/{{g|2}}} \approx {{tb|2}}$ secondi. In quel tempo il salvagente deve percorrere 8 metri in orizzontale, e la velocità di lancio vale quindi circa $8/{{tb|2}} \approx {{vb|1}}$ m/s, un lancio deciso ma non difficile. Il calcolo mostra anche quanto conta la precisione. Un errore di mezzo metro al secondo sulla velocità sposta il punto di caduta di circa {{eb|2}} metri, perché ogni metro al secondo in più si traduce in un tempo di volo in più metri di gittata. Un errore di un metro sull'altezza stimata della scogliera, invece, cambia il tempo di volo di appena qualche centesimo di secondo, e il punto di caduta di poche decine di centimetri.

Nella pratica nessun soccorritore fa il calcolo prima di lanciare. Ines lo fa fare ai volontari durante l'addestramento perché imparino quali errori contano: la forza del lancio conta molto, l'altezza poco, e il vento, che il calcolo trascura, può contare più di entrambe.

## Un'idea di grande portata {#portata}

Il principio di composizione è più generale del caso della terrazza. Ogni volta che le forze che agiscono su un oggetto si possono scomporre in direzioni in cui i moti non si influenzano, il moto nel piano o nello spazio si riduce a due o tre moti in una dimensione, che si studiano con le leggi già note. È la ragione per cui i capitoli sul moto rettilineo, uniforme e uniformemente accelerato, servono anche qui: un lancio è un moto uniforme e un moto uniformemente accelerato che avvengono insieme.

Galileo usò lo stesso principio per rispondere agli avversari di Copernico, che sostenevano che un sasso lasciato cadere dall'albero di una nave in moto dovrebbe cadere a poppa, perché durante la caduta la nave avanza. Il sasso, rispose, condivide il moto orizzontale della nave anche mentre cade, e arriva ai piedi dell'albero. Nel riferimento della nave cade in verticale; nel riferimento della riva descrive una parabola. Un modulo di questo pianeta torna su questa idea con la pioggia vista da un rover in movimento.

## Che cosa portare con sé {#portare}

Un oggetto lanciato, finché l'aria è trascurabile, si muove di moto uniforme in orizzontale e di moto uniformemente accelerato in verticale, e i due moti sono indipendenti. Nel lancio orizzontale da un'altezza $h$ il tempo di volo vale $\sqrt{2h/g}$, indipendente dalla velocità, e la gittata vale $v_0\sqrt{2h/g}$. La traiettoria è un arco di parabola, e la velocità, tangente alla traiettoria, si ottiene componendo una componente orizzontale costante e una verticale che cresce linearmente nel tempo.

## Domande di controllo {#controllo}

::: esercizio Una sfera più veloce [base]
Dalla stessa terrazza di 5 m, quanto lontano arriva una sfera lanciata in orizzontale a 6 m/s? Quanto dura il volo?
>>> soluzione
Il volo dura ancora circa {{tv|2}} s, perché il tempo non dipende dalla velocità. La gittata raddoppia: circa $6 \times {{tv|2}} \approx 6{,}6$ m.
:::

::: esercizio Dove sta a metà volo [base]
Dopo metà del tempo di volo, a che altezza si trova la sfera lanciata a 3 m/s, e a che distanza orizzontale dal bordo?
>>> soluzione
A metà del tempo ha percorso metà della gittata in orizzontale, circa 1,64 m. In verticale è scesa di $\tfrac12 g (t_v/2)^2$, cioè di un quarto dell'altezza totale, 1,25 m: si trova a 3,75 m dal suolo.
:::
