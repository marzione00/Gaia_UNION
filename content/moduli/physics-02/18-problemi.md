---
id: m18
titolo: Problemi di vettori su {{pianeta}}
sottotitolo: Diciotto problemi su tre livelli, dalle componenti di una velocità al triangolo del vento e all'equilibrio di una lampada appesa
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: componenti cartesiane; coordinate polari e angoli di rotta; somma e differenza di vettori; prodotto scalare; prodotto vettoriale; momento di una forza; equilibrio di forze; scomposizione lungo direzioni oblique; velocità relativa; cambio di assi e rotazioni; navigazione stimata; incertezza delle misure vettoriali
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», sezione «Esercizi»; problemi originali scritti per questo pianeta
c-pq: 15*g
c-ps: 40*g*sin(20*pi/180)
c-pn: 40*g*cos(20*pi/180)
c-lm: 5*g
c-t1: lm/(sin(pi/6)+cos(pi/6))
c-t2: t1*cos(pi/6)/cos(pi/4)
c-ak: R*0.01
---
## Come lavorare {#uso}

I problemi seguono l'ordine dei moduli del pianeta, e ogni livello ne riprende gli strumenti principali. Al livello base si passa dalle frecce alle componenti e ritorno; al livello intermedio si combinano due vettori in una situazione concreta; al livello avanzato si imposta un'equazione vettoriale con più incognite. Salvo indicazione diversa, l'asse $x$ punta verso est, l'asse $y$ verso nord e l'asse $z$ verso l'alto, e le rotte si contano dal nord in senso orario. La gravità di {{pianeta}} vale {{g|3}} m/s². Prima di aprire una soluzione conviene disegnare la figura con gli assi.

## Livello base {#base}

::: esercizio Una velocità in componenti [base]
Un rover viaggia a 15 m/s con rotta 210°. Calcola le componenti della sua velocità.
>>> soluzione
$v_x = 15\sin 210^\circ = -7{,}5$ m/s e $v_y = 15\cos 210^\circ \approx -13{,}0$ m/s: il rover va verso sud-sud-ovest.
:::

::: esercizio Dalle componenti alla rotta [base]
Uno spostamento ha componenti $(-6,\ 8)$ km. Calcola modulo e rotta.
>>> soluzione
Il modulo vale $\sqrt{36 + 64} = 10$ km. La componente est è negativa e quella nord positiva, quindi la rotta sta fra 270° e 360°: $360^\circ - \arctan(6/8) \approx 323{,}1^\circ$.
:::

::: esercizio Due forze perpendicolari [base]
Su una cassa agiscono una forza di 300 N verso est e una di 400 N verso nord. Trova modulo e rotta della forza risultante.
>>> soluzione
Il modulo vale $\sqrt{300^2 + 400^2} = 500$ N; la rotta vale $\arctan(300/400) \approx 36{,}9^\circ$.
:::

::: esercizio L'angolo fra due vettori [base]
Calcola l'angolo fra i vettori $(2,\ 1)$ e $(1,\ 3)$ con il prodotto scalare.
>>> soluzione
Il prodotto scalare vale $2 + 3 = 5$; i moduli valgono $\sqrt 5$ e $\sqrt{10}$. Quindi $\cos\theta = 5/\sqrt{50} \approx 0{,}707$ e $\theta = 45^\circ$.
:::

::: esercizio Il peso di uno strumento [base]
Scrivi come vettore, con l'asse $z$ verso l'alto, il peso di uno strumento di 15 kg su {{pianeta}}.
>>> soluzione
$\vec P = (0,\ 0,\ -15 \times {{g|3}})$ N, cioè circa $(0,\ 0,\ -{{pq|0}})$ N.
:::

::: esercizio Un versore [base]
Trova il versore del vettore $(3,\ -4)$ e verifica che il suo modulo vale uno.
>>> soluzione
Il modulo del vettore vale 5, e il versore è $(0{,}6,\ -0{,}8)$. Il suo modulo vale $\sqrt{0{,}36 + 0{,}64} = 1$.
:::

## Livello intermedio {#intermedio}

::: esercizio Due rover che si incrociano [medio]
Il rover A va verso nord a 12 m/s, il rover B verso est a 9 m/s. Quale velocità ha B vista da A?
>>> soluzione
$\vec v_{BA} = \vec v_B - \vec v_A = (9,\ -12)$ m/s, con modulo 15 m/s e rotta $180^\circ - \arctan(9/12) \approx 143{,}1^\circ$, verso sud-est.
:::

::: esercizio Una cassa sul pendio [medio]
Una cassa di 40 kg poggia su un pendio inclinato di 20° su {{pianeta}}. Calcola le componenti del peso parallela e perpendicolare al pendio.
>>> soluzione
Parallela: $40 \times {{g|3}} \times \sin 20^\circ \approx {{ps|0}}$ N; perpendicolare: $40 \times {{g|3}} \times \cos 20^\circ \approx {{pn|0}}$ N. La somma dei quadrati riproduce il quadrato del peso.
:::

::: esercizio Il lavoro di una fune [medio]
Una fune tira una slitta con forza $\vec F = (120,\ 50)$ N mentre la slitta si sposta di $\vec s = (30,\ -10)$ m. Quanto lavoro compie la fune?
>>> soluzione
$L = \vec F \cdot \vec s = 120 \times 30 + 50 \times (-10) = 3100$ J. Lo spostamento verso sud riduce il lavoro, perché la componente nord della forza è opposta a quella dello spostamento.
:::

::: esercizio Una chiave sul bullone [medio]
Un tecnico spinge l'estremità di una chiave lunga 0,30 m con una forza di 80 N che forma un angolo di 60° con la chiave. Quanto vale il momento della forza rispetto al bullone? Quale angolo darebbe il momento massimo?
>>> soluzione
$M = rF\sin\theta = 0{,}30 \times 80 \times \sin 60^\circ \approx 20{,}8$ N·m. Il momento è massimo con la forza perpendicolare alla chiave, e vale allora 24 N·m.
:::

::: esercizio Assi ruotati [medio]
Il vettore $(5,\ 0)$ viene descritto in assi ruotati di 37° in senso antiorario. Calcola le nuove componenti e verifica il modulo.
>>> soluzione
$x' = 5\cos 37^\circ \approx 3{,}99$ e $y' = -5\sin 37^\circ \approx -3{,}01$. Il modulo vale $\sqrt{3{,}99^2 + 3{,}01^2} \approx 5{,}0$, invariato.
:::

::: esercizio Un arco di equatore [medio]
Due stazioni sull'equatore di {{pianeta}} distano 0,010 rad in longitudine, viste dal centro del pianeta. Quanto distano lungo la superficie? A quanti gradi corrisponde l'angolo?
>>> soluzione
La lunghezza dell'arco vale $s = R\theta \approx {{R|0}} \times 0{,}010 \approx {{ak|1}}$ km. L'angolo vale $0{,}010 \times 180/\pi \approx 0{,}57^\circ$.
:::

::: esercizio Un prodotto vettoriale nello spazio [medio]
Calcola $\vec a \times \vec b$ con $\vec a = (1,\ 2,\ 0)$ e $\vec b = (0,\ 1,\ 3)$, e verifica con il prodotto scalare che il risultato è perpendicolare ad $\vec a$.
>>> soluzione
$\vec a \times \vec b = (2 \cdot 3 - 0 \cdot 1,\ 0 \cdot 0 - 1 \cdot 3,\ 1 \cdot 1 - 2 \cdot 0) = (6,\ -3,\ 1)$. Il prodotto scalare con $\vec a$ vale $6 - 6 + 0 = 0$.
:::

## Livello avanzato {#avanzato}

::: esercizio Volare verso est con vento da nord-ovest [avanzato]
Un drone vola a 25 m/s rispetto all'aria. Il vento soffia a 10 m/s provenendo da 300°. Quale prua serve per una rotta esattamente verso est, e quanto vale la velocità al suolo?
>>> soluzione
Il vento punta verso 120°: $\vec w = (10\sin 120^\circ,\ 10\cos 120^\circ) \approx (8{,}66,\ -5{,}00)$ m/s. La componente nord della velocità al suolo deve essere nulla, quindi il drone deve avere $v_y = +5{,}00$ m/s rispetto all'aria e $v_x = \sqrt{25^2 - 5^2} \approx 24{,}49$ m/s. La prua vale $\arctan(24{,}49/5{,}00) \approx 78{,}5^\circ$ e la velocità al suolo vale $24{,}49 + 8{,}66 \approx 33{,}2$ m/s.
:::

::: esercizio L'area di un campo triangolare [avanzato]
Un campo ha i vertici in $A = (0,\ 0)$, $B = (4,\ 1)$ e $C = (1,\ 3)$, in centinaia di metri. Calcola la sua area con il prodotto vettoriale.
>>> soluzione
Con $\vec{AB} = (4,\ 1)$ e $\vec{AC} = (1,\ 3)$, il prodotto vettoriale ha componente $z$ pari a $4 \times 3 - 1 \times 1 = 11$. L'area del triangolo è la metà: 5,5 unità, cioè 55 000 m².
:::

::: esercizio Una lampada fra due cavi [avanzato]
Una lampada di 5 kg è appesa a due cavi che formano angoli di 30° e 45° con l'orizzontale, su {{pianeta}}. Calcola le tensioni dei due cavi.
>>> soluzione
Equilibrio orizzontale: $T_1\cos 30^\circ = T_2\cos 45^\circ$. Equilibrio verticale: $T_1\sin 30^\circ + T_2\sin 45^\circ = 5 \times {{g|3}} \approx {{lm|1}}$ N. Sostituendo $T_2$ dalla prima nella seconda si ottiene $T_1(\sin 30^\circ + \cos 30^\circ) = {{lm|1}}$ N, quindi $T_1 \approx {{t1|1}}$ N e $T_2 \approx {{t2|1}}$ N. Il cavo più ripido porta la tensione maggiore.
:::

::: esercizio Errori casuali e sistematici in rotta [avanzato]
Una carovana percorre cinque tappe di 4 km. Stima lo spostamento laterale del punto finale se ogni rotta ha un errore casuale indipendente di 2°, e se invece tutte hanno lo stesso errore sistematico di 2°.
>>> soluzione
Ogni tappa sposta lateralmente il punto di circa $4000 \times 0{,}0349 \approx 140$ m. Con errori indipendenti gli spostamenti si sommano in quadratura: circa $140\sqrt 5 \approx 310$ m. Con un errore sistematico si sommano direttamente: circa $5 \times 140 = 700$ m.
:::

::: esercizio Sabbia sul parabrezza [avanzato]
Dopo una raffica, quando il vento è caduto, la sabbia sollevata ricade verticalmente a 3 m/s. Il rover avanza a 10 m/s. Che angolo con la verticale formano le scie della sabbia sui finestrini laterali?
>>> soluzione
Nel riferimento del rover la sabbia ha velocità $(-10,\ -3)$ m/s, con l'asse $x$ in avanti e l'asse verticale verso l'alto. L'angolo con la verticale vale $\arctan(10/3) \approx 73^\circ$: le scie sono quasi orizzontali.
:::
