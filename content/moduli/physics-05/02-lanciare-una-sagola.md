---
id: m02
titolo: Lanciare una sagola
sottotitolo: Il lanciasagole del vecchio faro, un angolo da scegliere e le formule del tempo di volo, dell'altezza massima e della gittata
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:faro
concetti: moto parabolico; tempo di volo; altezza massima; gittata; angolo di lancio e gittata massima; equazione della traiettoria; velocità lungo la traiettoria; indipendenza dei moti orizzontale e verticale
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Moto parabolico: due moti che avvengono insieme» ed «Esempi svolti»; le prove del lanciasagole sono di fantasia
c-v0: 25
c-r4: v0^2/g
c-h4: v0^2*0.5/(2*g)
c-t4: 2*v0*sin(pi/4)/g
c-r3: v0^2*sin(pi/3)/g
c-h3: v0^2*0.25/(2*g)
c-h6: v0^2*0.75/(2*g)
c-ty: (v0*sin(pi/4)+sqrt((v0*sin(pi/4))^2+2*g*18))/g
c-xy: v0*cos(pi/4)*ty
c-ao: atan(v0/sqrt(v0^2+2*g*18))*180/pi
c-ro: v0/g*sqrt(v0^2+2*g*18)
---
## Il lanciasagole {#lanciasagole}

Il vecchio faro sorge in cima a una scogliera, diciotto metri sopra il mare. La colonia lo ha trasformato in posto di soccorso, e Ines Calderón vi tiene un lanciasagole: un tubo ad aria compressa che spara un piccolo proiettile di gomma legato a una cima sottile, la sagola, verso una barca in difficoltà. Una volta presa la sagola, l'equipaggio della barca tira a bordo una fune più robusta per il traino. Il lanciasagole spara sempre alla stessa velocità, 25 m/s, e Ines può scegliere soltanto l'inclinazione del tubo. L'idea è antica. All'inizio dell'Ottocento l'inglese George William Manby, dopo aver assistito al naufragio di una nave a poca distanza dalla riva, progettò un piccolo mortaio che lanciava una cima con un peso dalla spiaggia fino alle navi incagliate; nel 1808 il suo apparecchio permise di salvare l'equipaggio di un brigantino. Nei decenni successivi i servizi di salvataggio costiero di molti paesi adottarono strumenti simili, sempre più precisi. Il lanciasagole del faro è il loro discendente, con l'aria compressa al posto della polvere da sparo. Questo capitolo mostra come l'angolo decide la traiettoria.

## Due componenti della velocità iniziale {#componenti}

Un lancio obliquo comincia con una velocità $v_0$ inclinata di un angolo $\theta$ sopra l'orizzontale. La velocità iniziale si scompone in una parte orizzontale e una verticale:

$$ v_{0x} = v_0\cos\theta, \qquad v_{0y} = v_0\sin\theta . $$

Dal momento del lancio, come per la sfera della terrazza, il moto orizzontale è uniforme e quello verticale è uniformemente accelerato, con accelerazione $-g$. Con l'origine nel punto di lancio e l'asse $y$ verso l'alto:

$$ x(t) = v_0\cos\theta\;t, \qquad y(t) = v_0\sin\theta\;t - \tfrac12\,g\,t^2 . $$

Eliminando il tempo si ottiene la traiettoria, ancora una parabola:

$$ y = x\tan\theta - \frac{g}{2\,v_0^2\cos^2\theta}\,x^2 . $$

## Tempo di volo, altezza, gittata {#formule}

Per un lancio che parte e arriva alla stessa quota, come una prova sulla spiaggia, tre formule riassumono la traiettoria. Il proiettile sale finché la componente verticale della velocità si annulla, dopo un tempo $v_0\sin\theta/g$, e impiega lo stesso tempo a ridiscendere: il tempo di volo vale

$$ t_v = \frac{2\,v_0\sin\theta}{g} . $$

L'altezza massima si raggiunge a metà del volo, e la relazione senza il tempo applicata al moto verticale la dà subito:

$$ h_\text{max} = \frac{v_0^2\sin^2\theta}{2g} . $$

La gittata è lo spazio orizzontale percorso durante il volo, cioè la componente orizzontale della velocità per il tempo di volo:

$$ R = v_0\cos\theta \cdot \frac{2\,v_0\sin\theta}{g} = \frac{v_0^2\sin 2\theta}{g} , $$

dove si è usata la formula trigonometrica $2\sin\theta\cos\theta = \sin 2\theta$.

## L'angolo migliore {#angolo}

La gittata contiene il seno del doppio dell'angolo, che vale al massimo uno, quando $2\theta = 90^\circ$. Sulla spiaggia, a quota costante, la gittata massima si ottiene quindi con un lancio a 45 gradi, e vale $v_0^2/g$. Su {{pianeta}}, con 25 m/s, sono circa {{r4|1}} metri. Il proiettile sale fino a circa {{h4|1}} metri e resta in aria circa {{t4|2}} secondi.

La formula rivela una simmetria. Due angoli complementari, come 30 e 60 gradi, danno la stessa gittata, perché $\sin 60^\circ = \sin 120^\circ$. Con 25 m/s entrambi portano il proiettile a circa {{r3|1}} metri. Le due traiettorie sono però molto diverse: quella a 30 gradi è bassa e tesa, con un'altezza massima di circa {{h3|1}} metri; quella a 60 gradi è alta e arcuata, con un'altezza massima di circa {{h6|1}} metri, e dura più a lungo. Ines sceglie la traiettoria tesa quando c'è vento, perché il proiettile resta meno tempo in aria e il vento lo sposta di meno; sceglie quella alta quando deve superare un ostacolo, come lo scafo di un'altra barca.

## Il lancio dalla scogliera {#scogliera}

Il faro sta diciotto metri sopra il mare, e il proiettile non ricade alla quota di partenza. Le formule della spiaggia non valgono più, e bisogna tornare alle due leggi orarie. Il proiettile tocca l'acqua quando $y = -18$ m:

$$ -18 = v_0\sin\theta\;t - \tfrac12\,g\,t^2 , $$

un'equazione di secondo grado nel tempo. Per un lancio a 45 gradi la soluzione positiva vale circa {{ty|2}} secondi, più del tempo di volo sulla spiaggia, e la gittata sale a circa {{xy|1}} metri.

Dalla scogliera l'angolo migliore è minore di 45 gradi. Partendo dall'alto, il proiettile ha più tempo per cadere, e conviene dargli più velocità orizzontale e meno velocità verticale. Un calcolo che il modulo sulla dimostrazione della parabola sviluppa per intero mostra che l'angolo ottimale soddisfa $\tan\theta = v_0/\sqrt{v_0^2 + 2gh}$. Per il faro vale circa {{ao|1}} gradi, e la gittata massima sale a circa {{ro|1}} metri. La differenza rispetto al lancio a 45 gradi è piccola, poco più di un metro: vicino al massimo la gittata cambia poco con l'angolo. È una proprietà generale dei massimi, che rende il lancio poco sensibile agli errori di puntamento proprio quando l'angolo è quello giusto.

## Mirare con l'equazione della traiettoria {#mirare}

Nei soccorsi veri la domanda è quasi sempre al contrario: la barca si trova in un punto noto, e bisogna trovare l'angolo che porta la sagola fin lì. L'equazione della traiettoria serve proprio a questo. Una barca si trova a 60 metri dalla base della scogliera, cioè, rispetto al lanciasagole, a $x = 60$ m in orizzontale e $y = -18$ m in verticale. Sostituendo nell'equazione della traiettoria e scrivendo $1/\cos^2\theta = 1 + \tan^2\theta$, si ottiene un'equazione di secondo grado nella tangente dell'angolo:

$$ -18 = 60\tan\theta - \frac{{{g|2}} \times 60^2}{2 \times 25^2}\left(1 + \tan^2\theta\right) . $$

Le due soluzioni danno due angoli: circa 6 gradi, una traiettoria quasi orizzontale che scende dolcemente sulla barca, e circa 67 gradi, un arco alto che ricade quasi in verticale. Come per i due angoli complementari della spiaggia, esistono due traiettorie che passano per lo stesso punto, tranne che per il punto più lontano raggiungibile, dove le due soluzioni coincidono, e per i punti oltre quel limite, dove l'equazione non ha soluzioni reali e il bersaglio è fuori portata.

## Il tempo di volo e il vento {#tempo-vento}

La scelta fra le due traiettorie dipende da un dato che le formule mostrano bene: il tempo di volo. Con l'angolo di 6 gradi il proiettile raggiunge la barca in circa 2,4 secondi; con l'angolo di 67 gradi ne impiega circa 6,2. Se soffia un vento laterale che sposta il proiettile, in prima approssimazione, di qualche metro per ogni secondo di volo, il secondo lancio arriva molto più lontano dal bersaglio del primo. Con un vento che sposta di tre metri al secondo, l'errore laterale vale circa 7 metri per la traiettoria tesa e quasi 19 per quella alta.

Ines conosce il compromesso a memoria. La traiettoria tesa è più precisa con il vento, ma passa bassa sull'acqua e può essere intercettata dalle onde o dagli alberi delle barche vicine. La traiettoria alta scavalca ogni ostacolo e fa ricadere la sagola dall'alto, attraverso il ponte della barca, dove l'equipaggio la afferra più facilmente, ma soffre di più il vento. Nelle giornate calme sceglie la traiettoria alta; con il vento, quella tesa.

## La velocità lungo il volo {#velocita}

Lungo la traiettoria la componente orizzontale della velocità resta costante, $v_0\cos\theta$, mentre quella verticale cala linearmente, si annulla nel punto più alto e diventa negativa. Nel punto più alto la velocità è quindi tutta orizzontale e assume il suo valore minimo, $v_0\cos\theta$. Sulla spiaggia, il proiettile torna alla quota di partenza con la stessa velocità in modulo con cui è partito e con un angolo uguale, sotto l'orizzontale: la traiettoria è simmetrica rispetto alla verticale del vertice. Dalla scogliera, invece, arriva sull'acqua più veloce di quanto è partito, perché è sceso di diciotto metri sotto il punto di lancio.

L'accelerazione, intanto, resta sempre la stessa, {{g|2}} m/s² verso il basso. Nel punto più alto è perpendicolare alla velocità; nel resto del volo forma con essa un angolo diverso. Il terzo capitolo del pianeta mostra come scomporre l'accelerazione lungo la traiettoria e perpendicolarmente a essa, e che cosa ciascuna parte fa alla velocità.

## Il vento e l'aria {#aria}

Le formule di questo capitolo trascurano l'aria. Per un proiettile di gomma leggero, a 25 m/s, l'aria del pianeta, con poco più di mezza atmosfera, frena meno di quella terrestre, ma resta troppo densa per ignorarla del tutto: le prove di Ines mostrano gittate reali di circa il dieci per cento minori di quelle calcolate, e un angolo ottimale di qualche grado più basso. Il vento laterale sposta il punto di caduta in proporzione al tempo di volo. Le formule restano utili come prima stima, e Ines le corregge con una tabella ricavata dalle prove, scritta sulla parete accanto al lanciasagole. Una tabella del genere, costruita con le prove, è un modello empirico: vale per quel lanciasagole, per quel proiettile e per quell'aria, e va rifatta ogni volta che uno dei tre cambia. Il libro della galassia tratta il moto parabolico nel paragrafo [due moti che avvengono insieme](unit:physics-05#s-1-12).

## Domande di controllo {#controllo}

::: esercizio Una barca a 50 metri [medio]
Sulla spiaggia, con il lanciasagole a 25 m/s, quali angoli permettono di raggiungere una boa a 50 m? Quale conviene se soffia vento laterale?
>>> soluzione
$\sin 2\theta = 50 \times {{g|2}}/625 \approx 0{,}671$, quindi $2\theta \approx 42{,}1^\circ$ oppure $137{,}9^\circ$, cioè $\theta \approx 21^\circ$ oppure $69^\circ$. Con il vento conviene l'angolo basso, che dà un volo più breve.
:::

::: esercizio Il vertice [base]
Per il lancio a 45° sulla spiaggia, quanto vale la velocità nel punto più alto, e dopo quanto tempo dal lancio viene raggiunto?
>>> soluzione
Nel vertice la velocità è tutta orizzontale: $25\cos 45^\circ \approx 17{,}7$ m/s. Viene raggiunto a metà del volo, dopo circa $25\sin 45^\circ/{{g|2}} \approx 2{,}11$ s.
:::
