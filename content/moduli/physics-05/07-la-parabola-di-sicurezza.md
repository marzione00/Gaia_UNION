---
id: m07
titolo: La parabola di sicurezza
sottotitolo: Tutte le traiettorie possibili di un lancio a velocità fissata stanno sotto una sola curva; dimostrarlo dà l'angolo migliore da qualunque altezza
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: equazione della traiettoria; angolo di lancio e gittata massima; gittata; altezza massima; moto parabolico; incertezza e sensibilità della gittata
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Moto parabolico: due moti che avvengono insieme» ed «Esempi svolti»; E. Torricelli, De motu gravium naturaliter descendentium et proiectorum, in Opera geometrica (1644)
c-hs: 25^2/(2*g)
c-xs: 25^2/g
c-xa: 25/g*sqrt(25^2+2*g*30)
c-aa: atan(25/sqrt(25^2+2*g*30))*180/pi
---
## La domanda sotto l'arco {#domanda}

Sotto l'arco di roccia sulla costa, alto una trentina di metri, Ines Calderón addestra i volontari del soccorso con il lanciasagole portatile, che spara a 25 m/s come quello del faro. Un volontario chiede quale sia, in assoluto, la zona che il lanciasagole può raggiungere da un punto fissato: fin dove, fin quanto in alto, con quali angoli. La risposta è una curva elegante, che Evangelista Torricelli, allievo di Galileo, descrisse nel 1644, e che gli artiglieri chiamarono parabola di sicurezza: oltre quella curva nessun proiettile lanciato con quella velocità può arrivare.

## L'equazione delle traiettorie {#equazione}

Con l'origine nel punto di lancio, l'asse $x$ orizzontale e l'asse $y$ verso l'alto, la traiettoria di un proiettile lanciato con velocità $v_0$ e angolo $\theta$ è

$$ y = x\tan\theta - \frac{g\,x^2}{2v_0^2\cos^2\theta} . $$

Conviene scrivere $u = \tan\theta$ e usare l'identità $1/\cos^2\theta = 1 + \tan^2\theta$. L'equazione diventa

$$ y = x\,u - \frac{g\,x^2}{2v_0^2}\,(1 + u^2) . $$

Per un punto $(x,\ y)$ fissato, con $x > 0$, è un'equazione di secondo grado nell'incognita $u$:

$$ \frac{g\,x^2}{2v_0^2}\,u^2 - x\,u + \left(y + \frac{g\,x^2}{2v_0^2}\right) = 0 . $$

Ogni sua soluzione reale è la tangente di un angolo di lancio che porta il proiettile esattamente nel punto $(x,\ y)$.

## Il discriminante decide {#discriminante}

Un'equazione di secondo grado ha due soluzioni reali, una sola o nessuna, secondo il segno del suo discriminante. Qui il discriminante vale

$$ \Delta = x^2 - 4\,\frac{g\,x^2}{2v_0^2}\left(y + \frac{g\,x^2}{2v_0^2}\right) = x^2\left[1 - \frac{2g}{v_0^2}\,y - \frac{g^2 x^2}{v_0^4}\right] . $$

Se $\Delta > 0$ ci sono due angoli che portano il proiettile nel punto: una traiettoria tesa e una alta, come per la barca del faro. Se $\Delta < 0$ nessun angolo funziona, e il punto è fuori portata. Il confine fra le due regioni è dato da $\Delta = 0$, cioè dalla parentesi quadra uguale a zero. Risolvendo per $y$:

$$ y = \frac{v_0^2}{2g} - \frac{g\,x^2}{2v_0^2} . $$

È anch'essa una parabola, con il vertice sulla verticale del punto di lancio, a un'altezza $v_0^2/(2g)$, e con una concavità verso il basso. È la parabola di sicurezza. Tutte le traiettorie possibili stanno sotto di essa, e ciascuna la tocca in un solo punto, quello in cui le due soluzioni dell'equazione coincidono. La parabola di sicurezza è l'inviluppo della famiglia delle traiettorie.

## Che cosa dice la curva {#lettura}

Con il lanciasagole a 25 m/s su {{pianeta}}, il vertice della parabola di sicurezza sta a circa {{hs|1}} m sopra il punto di lancio: è l'altezza massima raggiungibile, con un lancio verticale. Alla quota del punto di lancio, cioè per $y = 0$, la parabola di sicurezza passa a una distanza orizzontale $x = v_0^2/g$, circa {{xs|1}} m: è la gittata massima a quota costante, la stessa trovata con la formula della gittata.

L'angolo che porta al punto di contatto si ricava dalla formula delle soluzioni, che per $\Delta = 0$ dà una soluzione sola, $u = x/(2\,g x^2/(2v_0^2)) = v_0^2/(g\,x)$. Per $x = v_0^2/g$ si ottiene $u = 1$, cioè un angolo di 45 gradi: il risultato noto per il lancio a quota costante, ritrovato come caso particolare.

## L'angolo migliore da un'altura {#altura}

La parabola di sicurezza risponde subito alla domanda lasciata aperta nel capitolo sul faro: qual è l'angolo migliore per un lancio da un'altezza $h$ sopra il piano di arrivo? Il punto più lontano raggiungibile sul piano $y = -h$ è quello in cui la parabola di sicurezza lo attraversa:

$$ -h = \frac{v_0^2}{2g} - \frac{g\,x^2}{2v_0^2} \qquad\Rightarrow\qquad x_\text{max} = \frac{v_0}{g}\sqrt{v_0^2 + 2gh} . $$

L'angolo che lo raggiunge è quello del punto di contatto, $\tan\theta = v_0^2/(g\,x_\text{max})$, che si semplifica in

$$ \tan\theta = \frac{v_0}{\sqrt{v_0^2 + 2gh}} . $$

Per $h = 0$ si ritrova la tangente uguale a uno; per $h > 0$ la tangente è minore di uno, e l'angolo migliore è minore di 45 gradi, tanto più quanto più alto è il punto di lancio. Dalla cima dell'arco, a 30 metri, il lanciasagole a 25 m/s raggiunge al massimo circa {{xa|1}} m, con un angolo di circa {{aa|1}} gradi.

C'è anche una lettura geometrica elegante del risultato: l'angolo ottimale è quello per cui la velocità di lancio e la velocità di arrivo al suolo sono perpendicolari fra loro. La dimostrazione richiede un passaggio in più, ed è lasciata come esercizio avanzato.

## Perché vicino al massimo l'angolo conta poco {#sensibilita}

La parabola di sicurezza spiega anche un'osservazione pratica: vicino all'angolo migliore, un errore di puntamento cambia poco la gittata. Nel punto di contatto le due soluzioni coincidono, e spostando un poco l'angolo in un verso o nell'altro la traiettoria si stacca dalla parabola di sicurezza scendendo appena sotto di essa: il punto di arrivo si sposta di una quantità proporzionale al quadrato dell'errore di angolo, invece che all'errore stesso. A quota costante, con un errore di cinque gradi rispetto ai 45, la gittata cala soltanto di circa l'1,5 per cento, perché $\sin 80^\circ \approx 0{,}985$.

Lontano dal massimo la situazione è diversa. Con un lancio a 20 gradi, un errore di cinque gradi cambia la gittata di circa un quinto. I soccorritori lo sanno per esperienza: quando la barca è vicina al limite della portata, il lancio perdona gli errori di mira; quando è vicina, ogni grado conta.

## La parabola delle fontane {#fontane}

La parabola di sicurezza si può vedere senza calcoli in una fontana con molti getti. Se da un ugello centrale escono getti d'acqua tutti alla stessa velocità ma con inclinazioni diverse, dal quasi orizzontale al verticale, ciascun getto disegna la sua parabola, e l'insieme dei getti riempie una regione a forma di campana. Il bordo esterno della campana è la parabola di sicurezza: nessun getto la supera, e ciascun getto la tocca in un punto.

Matteo ne ha costruita una piccola nelle serre, per divertire i bambini della colonia: un ugello a spruzzo che lancia l'acqua in tutte le direzioni con la stessa pressione. I ragazzi misurano l'altezza della campana sopra l'ugello e il raggio della sua base sulla vasca, alla stessa quota dell'ugello. Il raggio risulta, entro qualche centimetro, il doppio dell'altezza, come prevede la teoria: alla quota del lancio la parabola di sicurezza passa a una distanza $v_0^2/g$, e il suo vertice sta a un'altezza $v_0^2/(2g)$. Dal rapporto fra le due misure, indipendente dalla velocità e dalla gravità, si verifica la forma della curva; dall'altezza sola si ricava la velocità dei getti.

## Domande di controllo {#controllo}

::: esercizio Dentro o fuori [medio]
Con il lanciasagole a 25 m/s, sulla quota del punto di lancio, un bersaglio a 60 m di distanza e 10 m più in alto è raggiungibile? E uno a 70 m e 10 m più in alto?
>>> soluzione
La parabola di sicurezza a $x = 60$ m passa a $y = {{hs|1}} - {{g|2}} \times 3600/1250 \approx 13{,}1$ m, sopra i 10 m: il primo bersaglio è raggiungibile, con due angoli. A $x = 70$ m passa a circa $y = {{hs|1}} - {{g|2}} \times 4900/1250 \approx 4{,}4$ m, sotto i 10 m: il secondo è fuori portata.
:::

::: esercizio Velocità perpendicolari [avanzato]
Dimostra che, per il lancio ottimale da un'altezza $h$, la velocità di lancio e la velocità di arrivo sono perpendicolari.
>>> soluzione
La componente orizzontale resta $v_x = v_0\cos\theta$ per tutto il volo. All'arrivo, con la relazione senza il tempo, $v_y = -\sqrt{v_0^2\sin^2\theta + 2gh}$. Le due velocità sono perpendicolari se $v_0^2\cos^2\theta + v_0\sin\theta\,v_y = 0$, cioè se $\tan\theta\,\sqrt{v_0^2\sin^2\theta + 2gh} = v_0\cos\theta$. Elevando al quadrato e sostituendo $\tan\theta = v_0/\sqrt{v_0^2 + 2gh}$, entrambi i membri valgono $v_0^2\cos^2\theta$, come richiesto.
:::

::: esercizio La fontana [base]
La campana d'acqua della fontana di Matteo è alta 0,9 m sopra l'ugello. Quanto vale la velocità dei getti su {{pianeta}}? Quanto è largo il raggio della campana alla quota dell'ugello?
>>> soluzione
Dall'altezza $v_0^2/(2g) = 0{,}9$ m si ricava $v_0 = \sqrt{2 \times {{g|2}} \times 0{,}9} \approx 3{,}9$ m/s. Il raggio vale $v_0^2/g$, cioè il doppio dell'altezza: 1,8 m.
:::
