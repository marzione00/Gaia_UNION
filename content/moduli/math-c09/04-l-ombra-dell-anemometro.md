---
id: m04
titolo: L'ombra dell'anemometro
sottotitolo: L'ombra di una coppetta che gira, proiettata su un muro, come immagine del seno e del coseno: un moto circolare uniforme che diventa un'oscillazione, con l'ampiezza nel raggio, il periodo nel giro e la fase nella posizione iniziale, e i punti in cui l'analogia smette di funzionare
tipo: analogia
livello: base
minuti: 30
luogo: sito:stazione
concetti: circonferenza goniometrica; seno e coseno; angoli associati; sinusoidi, ampiezza, periodo e fase; radianti e lunghezza dell'arco
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «La circonferenza goniometrica» e «Dal cerchio al tempo: costruire una sinusoide»
---
## Le coppette {#coppette}

La Stazione meteorologica Marra lavora da sola, e i tecnici di {{colonia}} la visitano una volta al mese. Registra al suolo una temperatura media di {{Tc|0}} gradi e una pressione di {{pBar|2}} bar. Sul palo più alto gira un anemometro a coppette: tre piccole semisfere montate su bracci, che il vento fa ruotare tanto più in fretta quanto più è forte. Questo mese Ottavia Lanzoni e Nicolò Fabbriani accompagnano il tecnico, e arrivano nel tardo pomeriggio, con la stella bassa sull'orizzonte.

La luce radente proietta sul muro bianco della cabina l'ombra dell'anemometro. Nicolò nota che l'ombra di una coppetta va avanti e indietro lungo una linea orizzontale, rallenta agli estremi e corre al centro. Ottavia risponde che quell'ombra è il disegno più semplice di un coseno.

## L'ombra sul muro {#ombra}

La coppetta descrive una circonferenza orizzontale di raggio 12 centimetri. Ottavia mette l'origine sull'asse dell'anemometro, e misura l'angolo $\theta$ del braccio a partire dalla direzione parallela al muro. La coppetta sta nel punto $(0{,}12\cos\theta;0{,}12\sin\theta)$, e la luce, che arriva perpendicolare al muro, cancella la seconda coordinata: sul muro resta soltanto la prima, $0{,}12\cos\theta$. L'ombra è la proiezione del punto sulla retta del muro, e la sua posizione è il raggio per il coseno dell'angolo.

Il vento è costante, e l'anemometro compie due giri al secondo. L'angolo cresce allora di $2\cdot2\pi=4\pi$ radianti ogni secondo, $\theta=4\pi t$, e la posizione dell'ombra nel tempo è
$$x(t)=0{,}12\cos(4\pi t)\ \text{metri}.$$
Un moto circolare a velocità costante, visto di profilo, diventa un'oscillazione. Il rallentamento agli estremi che Nicolò ha notato ha una ragione geometrica: quando il braccio è parallelo al muro, la coppetta si muove perpendicolarmente al muro, e la sua ombra quasi non si sposta; quando il braccio è perpendicolare al muro, la coppetta si muove parallela al muro, e l'ombra corre alla stessa velocità della coppetta.

## Ampiezza, periodo, fase {#parametri}

L'analogia dà un significato concreto ai tre parametri di una sinusoide. L'ampiezza è il raggio della circonferenza: l'ombra si allontana dal centro al massimo di 12 centimetri. Il periodo è il tempo di un giro, mezzo secondo: dopo quel tempo l'ombra ripete lo stesso movimento. La fase è la posizione del braccio all'istante iniziale: se all'inizio il braccio formasse un angolo $\varphi$ con la direzione del muro, l'ombra seguirebbe $0{,}12\cos(4\pi t+\varphi)$, la stessa oscillazione spostata nel tempo.

Se il vento rinforza e l'anemometro compie tre giri al secondo, l'ampiezza resta la stessa e il periodo si accorcia a un terzo di secondo. Se il tecnico montasse bracci più lunghi, l'ampiezza crescerebbe e il periodo resterebbe quello del giro. I due parametri agiscono su direzioni diverse del grafico: l'ampiezza sulle ordinate, il periodo sulle ascisse.

Su una parete perpendicolare alla prima, illuminata da una luce che arrivasse parallela al primo muro, l'ombra della stessa coppetta seguirebbe la seconda coordinata, $0{,}12\sin(4\pi t)$. Le due ombre sono la stessa oscillazione sfasata di un quarto di giro: quando una passa per il centro, l'altra è a un estremo.

## Le due ombre insieme {#insieme}

Ottavia chiede a Nicolò di immaginare le due ombre registrate insieme, una sull'asse orizzontale e una sull'asse verticale di un foglio. In ogni istante le due posizioni, $0{,}12\cos(4\pi t)$ e $0{,}12\sin(4\pi t)$, individuano un punto, e il punto ricostruisce la circonferenza descritta dalla coppetta: la relazione fondamentale garantisce che la sua distanza dal centro resti sempre 0,12 metri. Le due oscillazioni sono le due coordinate di un unico moto circolare.

Nicolò calcola anche la velocità dell'ombra nel punto centrale, dove è massima. In quell'istante la coppetta si muove parallela al muro, e l'ombra ha la stessa velocità della coppetta, che percorre la circonferenza di $2\pi\cdot0{,}12\approx0{,}754$ metri due volte al secondo: circa 1,51 metri al secondo. Agli estremi, invece, la velocità dell'ombra si annulla per un istante, e la direzione del moto si inverte. Il tecnico osserva che lo stesso disegno descrive un pistone collegato a una ruota da una biella molto lunga: il moto rotatorio della ruota diventa il moto alternato del pistone.

## Due posizioni, la stessa ombra {#ambiguita}

Il tecnico chiede a Nicolò di dire, guardando soltanto l'ombra, dove si trovi la coppetta. Nicolò si accorge che il compito è impossibile: un'ombra a 6 centimetri dal centro può venire da una coppetta davanti all'asse o da una dietro, cioè da un angolo $\theta$ o dall'angolo $-\theta$. È la relazione $\cos(-\theta)=\cos\theta$: la proiezione perde l'informazione sul lato. Per ritrovarla serve anche la seconda ombra, quella del seno, che distingue il davanti dal dietro con il suo segno.

Ottavia aggiunge che lo stesso accade con le funzioni inverse: l'arcocoseno di 0,5 restituisce un solo angolo, $60°$, anche se $-60°$ ha lo stesso coseno. La calcolatrice sceglie per convenzione, e chi conosce il problema deve decidere quale angolo serve.

## Quando l'analogia si rompe {#limiti}

Ottavia chiede alla classe dove l'immagine dell'ombra smetta di funzionare. Se il vento soffia a raffiche, l'anemometro accelera e rallenta, l'angolo smette di crescere in modo uniforme, e l'ombra disegna un'oscillazione irregolare, che nessuna sinusoide semplice descrive: la sinusoide richiede una rotazione a velocità costante. La luce, poi, deve arrivare con raggi paralleli: una lampada vicina proietterebbe un'ombra deformata, più grande sul lato più vicino alla lampada. La stella è abbastanza lontana da dare raggi praticamente paralleli. Infine il muro mostra soltanto le posizioni, mentre il seno e il coseno sono definiti per ogni angolo reale, anche per angoli enormi o negativi, che nessun anemometro raggiunge in un pomeriggio.

## Che cosa resta {#bilancio}

Il coseno e il seno di un angolo sono le proiezioni di un punto della circonferenza sui due assi, come le ombre di una coppetta su due muri perpendicolari. Un moto circolare uniforme, proiettato, diventa una sinusoide: l'ampiezza è il raggio, il periodo il tempo di un giro, la fase la posizione iniziale. Una sola proiezione confonde $\theta$ e $-\theta$, e il segno dell'altra coordinata risolve l'ambiguità. Le due ombre insieme ricostruiscono il moto circolare, e la velocità dell'ombra è massima al centro e nulla agli estremi. L'analogia vale finché la rotazione è uniforme e la luce parallela. Prima di ripartire, il tecnico controlla che l'anemometro giri libero, e scarica il registro del vento del mese.

## Domande di controllo {#controllo}

::: esercizio La posizione dell'ombra [base]
Con $x(t)=0{,}12\cos(4\pi t)$, dove si trova l'ombra all'istante $t=\tfrac1{12}$ di secondo?
>>> soluzione
L'angolo è $4\pi/12=\pi/3$, e $x=0{,}12\cos\tfrac\pi3=0{,}12\cdot\tfrac12=0{,}06$ metri: 6 centimetri dal centro.
:::

::: esercizio Il periodo [base]
Quale periodo ha l'oscillazione dell'ombra se l'anemometro compie 5 giri al secondo? Scrivi la funzione della posizione.
>>> soluzione
Il periodo è $\tfrac15$ di secondo; l'angolo cresce di $10\pi$ radianti al secondo, e $x(t)=0{,}12\cos(10\pi t)$.
:::

::: esercizio Due angoli, un'ombra [base]
Trova due angoli fra $-180°$ e $180°$ per cui l'ombra sul primo muro sta a $-6$ centimetri dal centro.
>>> soluzione
Serve $\cos\theta=-0{,}5$: $\theta=120°$ oppure $\theta=-120°$.
:::

::: esercizio La velocità dell'ombra [base]
Con bracci di 15 centimetri e tre giri al secondo, quale velocità massima raggiunge l'ombra di una coppetta?
>>> soluzione
La velocità massima è quella della coppetta: $2\pi\cdot0{,}15\cdot3\approx2{,}83$ metri al secondo, raggiunta quando l'ombra passa per il centro.
:::
