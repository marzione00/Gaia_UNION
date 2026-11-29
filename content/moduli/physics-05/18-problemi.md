---
id: m18
titolo: Problemi di traiettorie su {{pianeta}}
sottotitolo: Sedici problemi su tre livelli, dal lancio orizzontale al moto circolare, alle traiettorie viste da un veicolo in moto
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: lancio orizzontale; moto parabolico; tempo di volo; altezza massima; gittata; angolo di lancio e gittata massima; equazione della traiettoria; velocità lungo la traiettoria; moto circolare uniforme; periodo, frequenza e velocità angolare; accelerazione centripeta; componenti tangenziale e normale dell'accelerazione; moto relativo nei lanci
fonti: Libro della galassia, capitolo «Traiettorie e lanci», sezione «Esercizi»; problemi originali scritti per questo pianeta
c-t1: sqrt(2*20/g)
c-x1: 8*t1
c-r2: 18^2*sin(pi/3)/g
c-h2: (18*sin(pi/6))^2/(2*g)
c-t2: 2*18*sin(pi/6)/g
c-v4: sqrt(g*R*1000)
---
## Come affrontarli {#uso}

Per ogni lancio conviene fissare l'origine nel punto di partenza, l'asse $x$ orizzontale e l'asse $y$ verso l'alto, e scrivere separatamente le due leggi orarie. Per il moto circolare conviene partire dal periodo o dalla velocità angolare. Salvo indicazione diversa si trascura l'aria. La gravità del pianeta vale {{g|3}} m/s², il suo raggio {{R|0}} km.

## Livello base {#base}

::: esercizio Dalla scogliera [base]
Un sasso viene lanciato in orizzontale a 8 m/s da una scogliera alta 20 m. Quanto dura il volo e a che distanza dalla base cade?
>>> soluzione
$t = \sqrt{2 \times 20/{{g|3}}} \approx {{t1|2}}$ s; la distanza vale $8 \times {{t1|2}} \approx {{x1|1}}$ m.
:::

::: esercizio Le componenti [base]
Una palla parte a 18 m/s con un angolo di 30°. Calcola le componenti della velocità iniziale.
>>> soluzione
$v_x = 18\cos 30^\circ \approx 15{,}6$ m/s; $v_y = 18\sin 30^\circ = 9{,}0$ m/s.
:::

::: esercizio Tempo, altezza, gittata [base]
Per la palla del problema precedente, lanciata dal suolo e ricadente al suolo, calcola tempo di volo, altezza massima e gittata.
>>> soluzione
Tempo: $2 \times 9{,}0/{{g|3}} \approx {{t2|2}}$ s. Altezza: $9{,}0^2/(2 \times {{g|3}}) \approx {{h2|2}}$ m. Gittata: $18^2\sin 60^\circ/{{g|3}} \approx {{r2|1}}$ m.
:::

::: esercizio La piattaforma [base]
Una piattaforma compie un giro in 20 s. Calcola la velocità angolare e la velocità di un punto a 3 m dal centro.
>>> soluzione
$\omega = 2\pi/20 \approx 0{,}314$ rad/s; $v = 0{,}314 \times 3 \approx 0{,}94$ m/s.
:::

::: esercizio Accelerazione centripeta [base]
Un rover percorre una curva di raggio 40 m a 10 m/s. Quanto vale la sua accelerazione centripeta?
>>> soluzione
$a = 10^2/40 = 2{,}5$ m/s², diretta verso il centro della curva.
:::

## Livello intermedio {#intermedio}

::: esercizio Angoli gemelli [medio]
Con una velocità di lancio di 15 m/s, quali angoli danno una gittata di 20 m al livello del suolo, su {{pianeta}}?
>>> soluzione
$\sin 2\theta = 20 \times {{g|3}}/225 \approx 0{,}745$, quindi $2\theta \approx 48{,}2^\circ$ o $131{,}8^\circ$, cioè $\theta \approx 24{,}1^\circ$ oppure $65{,}9^\circ$.
:::

::: esercizio Velocità all'arrivo [medio]
Il sasso lanciato in orizzontale a 8 m/s dalla scogliera di 20 m arriva in acqua con quale velocità e quale angolo sotto l'orizzontale?
>>> soluzione
$v_y = g t \approx 18{,}3$ m/s, $v_x = 8$ m/s. Il modulo vale circa 20,0 m/s, e l'angolo sotto l'orizzontale vale $\arctan(18{,}3/8) \approx 66^\circ$.
:::

::: esercizio Un bersaglio in alto [medio]
Un getto d'acqua esce a 10 m/s con un angolo di 50°. A che altezza si trova quando ha percorso 6 m in orizzontale?
>>> soluzione
Il tempo per arrivare a $x = 6$ m vale $6/(10\cos 50^\circ) \approx 0{,}933$ s. L'altezza vale $10\sin 50^\circ \times 0{,}933 - \tfrac12 \times {{g|3}} \times 0{,}933^2 \approx 7{,}15 - 3{,}65 \approx 3{,}5$ m.
:::

::: esercizio La centrifuga [medio]
Una centrifuga gira a 1800 giri al minuto con un raggio di 12 cm. Quanto vale l'accelerazione centripeta, in multipli della gravità terrestre?
>>> soluzione
$\omega = 1800 \times 2\pi/60 \approx 188{,}5$ rad/s; $a = \omega^2 r \approx 4264$ m/s², circa 435 volte la gravità terrestre.
:::

::: esercizio La pioggia dal rover [medio]
La pioggia cade in verticale a 5 m/s. Un rover viaggia a 12 m/s. Con quale angolo rispetto alla verticale e con quale velocità la vede arrivare il conducente?
>>> soluzione
$\tan\alpha = 12/5$, quindi $\alpha \approx 67^\circ$, inclinata dal davanti; il modulo della velocità relativa vale $\sqrt{25 + 144} = 13$ m/s.
:::

## Livello avanzato {#avanzato}

::: esercizio Lancio dall'alto [avanzato]
Da un faro alto 15 m si lancia una sagola a 20 m/s con un angolo di 30°. A che distanza dalla base del faro tocca il mare?
>>> soluzione
Si risolve $-15 = 10\,t - \tfrac12 \times {{g|3}}\,t^2$, con $v_{0y} = 10$ m/s. La soluzione positiva vale $t \approx 3{,}43$ s. La distanza vale $20\cos 30^\circ \times 3{,}43 \approx 59{,}4$ m.
:::

::: esercizio Il drone e il bersaglio [avanzato]
Un drone vola in orizzontale a 30 m di quota e a 9 m/s. A quale distanza orizzontale dal bersaglio deve sganciare un pacco? Con quale angolo sotto l'orizzontale lo vede il pilota in quell'istante?
>>> soluzione
Il tempo di caduta vale $\sqrt{60/{{g|3}}} \approx 2{,}67$ s, e il pacco avanza di circa 24,1 m: lo sgancio avviene 24,1 m prima del bersaglio. L'angolo vale $\arctan(30/24{,}1) \approx 51^\circ$.
:::

::: esercizio L'orbita radente [avanzato]
Calcola la velocità e il periodo di un'orbita circolare radente intorno al pianeta, trascurando l'atmosfera.
>>> soluzione
$v = \sqrt{gR} \approx {{v4|0}}$ m/s; il periodo vale $2\pi R/v \approx 5060$ s, circa 84 minuti.
:::

::: esercizio Raggio di curvatura [avanzato]
Per la palla lanciata a 18 m/s con un angolo di 30°, calcola il raggio di curvatura della traiettoria nel vertice e nell'istante del lancio.
>>> soluzione
Nel vertice $v = 15{,}6$ m/s, e l'accelerazione è tutta normale: $\rho = 15{,}6^2/{{g|3}} \approx 29$ m. Al lancio la componente normale della gravità vale $g\cos 30^\circ$, e $\rho = 18^2/({{g|3}} \cos 30^\circ) \approx 44{,}6$ m: la traiettoria è più dritta all'inizio che nel vertice.
:::
