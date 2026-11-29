---
id: m03
titolo: Girare in tondo
sottotitolo: La piattaforma rotante del vecchio osservatorio, una velocità che cambia soltanto direzione e l'accelerazione che punta verso il centro, dalla cupola fino all'orbita
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: moto circolare uniforme; periodo, frequenza e velocità angolare; accelerazione centripeta; componenti tangenziale e normale dell'accelerazione; velocità lungo la traiettoria; moto parabolico; limiti delle idealizzazioni cinematiche
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Moto circolare uniforme» e «Moto nel piano: componenti tangenziale e normale»; C. Huygens, De vi centrifuga (scritto nel 1659, pubblicato nel 1703); I. Newton, Philosophiae Naturalis Principia Mathematica (1687), libro I; la piattaforma dell'osservatorio è di fantasia
c-om: 2*pi/40
c-vp: om*4
c-ap: vp^2/4
c-wr: 2*pi/(dayH*3600)
c-vr: wr*R*1000
c-ar: wr^2*R*1000
c-pr: 100*ar/g
c-ao: 0.390*1.496e11
c-to: year*86400
c-vo: 2*pi*ao/to
c-aa: vo^2/ao
c-vs: sqrt(g*R*1000)
c-ts: 2*pi*R*1000/vs/60
c-rc: (25*cos(pi/4))^2/g
---
## La piattaforma della cupola {#piattaforma}

L'osservatorio in rovina sul promontorio ha perso il telescopio, ma conserva la sua cupola girevole, montata su una corona di ruote che corre su un binario circolare. Sotto la cupola, al livello del pavimento, c'è una piattaforma rotonda con un raggio di quattro metri, che girava insieme alla cupola per portare gli strumenti nella direzione giusta. Tavi e i ragazzi della scuola hanno rimesso in funzione il motore. La piattaforma compie un giro completo in quaranta secondi, sempre alla stessa velocità.

Un ragazzo seduto sul bordo della piattaforma si muove in cerchio con velocità costante in modulo. Eppure, quando la piattaforma gira, sente di essere spinto verso l'esterno e deve tenersi alla ringhiera. Il suo moto è accelerato, anche se un tachimetro segnerebbe sempre lo stesso numero. Questo capitolo spiega perché, e misura quanto.

## Periodo, frequenza, velocità angolare {#grandezze}

Un moto circolare uniforme è un moto lungo una circonferenza in cui il punto percorre archi uguali in tempi uguali qualsiasi. Il tempo per compiere un giro completo si chiama periodo, $T$; il numero di giri al secondo si chiama frequenza, $f = 1/T$, e si misura in hertz. Per la piattaforma, $T = 40$ s e $f = 0{,}025$ Hz.

La posizione di un punto sulla circonferenza si descrive bene con l'angolo che il raggio forma con una direzione di riferimento. In un moto circolare uniforme l'angolo cresce in modo uniforme, e la rapidità con cui cresce si chiama velocità angolare:

$$ \omega = \frac{\Delta\theta}{\Delta t} = \frac{2\pi}{T} , $$

misurata in radianti al secondo. Per la piattaforma vale circa {{om|3}} rad/s. Tutti i punti della piattaforma hanno la stessa velocità angolare: un ragazzo al centro e uno sul bordo compiono un giro nello stesso tempo.

La velocità lungo la circonferenza, invece, dipende dal raggio. In un giro un punto a distanza $r$ dal centro percorre $2\pi r$, e la sua velocità vale $v = 2\pi r/T = \omega r$. Sul bordo della piattaforma, a quattro metri, è di circa {{vp|2}} m/s, il passo lento di una persona; a due metri dal centro, la metà. La velocità è sempre tangente alla circonferenza, perpendicolare al raggio.

## Una velocità che cambia soltanto direzione {#direzione}

La velocità è un vettore. Nel moto circolare uniforme il suo modulo resta costante, ma la sua direzione ruota continuamente insieme al raggio. Una velocità che cambia direzione è una velocità che cambia, e una velocità che cambia richiede un'accelerazione. È la stessa conclusione del modulo sui vettori del rover in curva: entrare in una curva a 10 m/s verso nord e uscirne a 10 m/s verso est significa cambiare velocità, anche senza cambiare il modulo.

Per trovare l'accelerazione si confrontano le velocità in due istanti vicini, separati da un intervallo $\Delta t$. In quell'intervallo il raggio ruota di un angolo piccolo $\Delta\theta = \omega\,\Delta t$, e la velocità ruota dello stesso angolo, perché resta perpendicolare al raggio. Disegnando le due velocità con la coda in comune, si ottiene un triangolo isoscele con due lati lunghi $v$ e l'angolo $\Delta\theta$ fra loro; il terzo lato è la variazione di velocità $\Delta\vec v$. Per un angolo piccolo, il terzo lato è quasi un arco di circonferenza di raggio $v$, e la sua lunghezza vale circa $v\,\Delta\theta$. Dividendo per l'intervallo di tempo:

$$ a = \frac{|\Delta\vec v|}{\Delta t} = \frac{v\,\Delta\theta}{\Delta t} = v\,\omega = \frac{v^2}{r} = \omega^2 r . $$

La direzione di $\Delta\vec v$, per angoli piccoli, è perpendicolare alla velocità e punta verso il centro della circonferenza. L'accelerazione del moto circolare uniforme si chiama per questo centripeta, che cerca il centro. Christiaan Huygens ricavò la formula intorno al 1659, in uno scritto pubblicato soltanto dopo la sua morte; Newton la ottenne in modo indipendente e la mise alla base della sua teoria delle orbite.

Sul bordo della piattaforma l'accelerazione centripeta vale circa $\left({{vp|2}}\right)^2/4 \approx {{ap|3}}$ m/s², circa un centesimo della gravità. Il ragazzo che si tiene alla ringhiera sente quasi soltanto la piccola forza necessaria a curvare la sua traiettoria. La sensazione di essere spinto verso l'esterno è il modo in cui il suo corpo, che per inerzia tenderebbe ad andare diritto, percepisce la ringhiera che lo costringe a girare.

## Il pianeta che gira {#pianeta}

Il pianeta stesso è una piattaforma rotante. Un giro dura un giorno, circa {{dayH|1}} ore, e la velocità angolare di rotazione vale circa {{wr}} rad/s, circa la metà di quella terrestre. Un punto dell'equatore, a {{R|0}} km dall'asse, si muove a circa {{vr|0}} m/s, con un'accelerazione centripeta di circa {{ar}} m/s², cioè appena lo {{pr|2}} per cento della gravità. Sulla Terra, che ruota più in fretta, la stessa accelerazione all'equatore è di circa tre centesimi di metro al secondo quadrato. La lenta rotazione del pianeta rende la sua forma quasi perfettamente sferica e la gravità quasi uguale all'equatore e ai poli.

Il pianeta gira anche intorno alla sua stella, su un'orbita quasi circolare con un raggio di {{a|3}} unità astronomiche, cioè circa {{ao}} metri, in {{year|1}} giorni terrestri. La sua velocità orbitale vale circa {{vo|0}} m/s, e la sua accelerazione verso la stella circa {{aa|4}} m/s². Questa accelerazione è prodotta dall'attrazione gravitazionale della stella, e la legge di gravitazione di Newton permette di ricavare dalla sua misura la massa della stella.

## Un'orbita radente {#orbita}

Il ragionamento di Newton sulle orbite parte proprio dall'accelerazione centripeta. Un proiettile lanciato in orizzontale da un'altura cade verso il suolo mentre avanza. Se fosse lanciato abbastanza veloce, la superficie curva del pianeta si abbasserebbe sotto di lui tanto quanto lui cade, e il proiettile resterebbe sempre alla stessa quota, girando intorno al pianeta in un'orbita circolare. La condizione è che l'accelerazione di gravità sia esattamente l'accelerazione centripeta necessaria per un cerchio di raggio uguale a quello del pianeta:

$$ g = \frac{v^2}{R} \qquad\Rightarrow\qquad v = \sqrt{g R} . $$

Su {{pianeta}}, trascurando l'atmosfera, la velocità necessaria per un'orbita radente vale circa {{vs|0}} m/s, e il giro intero dura circa {{ts|0}} minuti. Sulla Terra la velocità corrispondente supera i settemila metri al secondo. Il proiettile della terrazza, il lanciasagole del faro e un satellite in orbita seguono la stessa fisica: cadono tutti con l'accelerazione di gravità, e differiscono soltanto per la velocità orizzontale con cui sono partiti.

## Accelerazione lungo la traiettoria e perpendicolare {#componenti}

Nel moto circolare uniforme l'accelerazione è tutta perpendicolare alla velocità, e cambia soltanto la direzione della velocità. Nel lancio dalla terrazza, all'opposto, l'accelerazione di gravità resta verticale mentre la velocità ruota, e in generale forma con la velocità un angolo qualunque. Conviene allora scomporre l'accelerazione in due parti: una componente tangenziale, parallela alla velocità, che ne cambia il modulo, e una componente normale, perpendicolare alla velocità, che ne cambia la direzione.

La componente tangenziale vale la rapidità con cui cambia il modulo della velocità, $a_t = dv/dt$. La componente normale vale $a_n = v^2/\rho$, dove $\rho$ è il raggio di curvatura della traiettoria in quel punto, cioè il raggio della circonferenza che meglio approssima la curva vicino al punto. Il moto circolare uniforme ha $a_t = 0$ e $\rho = r$; il moto rettilineo ha $a_n = 0$, perché il raggio di curvatura di una retta è infinito.

Nel punto più alto della traiettoria della sagola lanciata a 45 gradi, la velocità è orizzontale, circa 17,7 m/s, e l'accelerazione di gravità, verticale, è tutta normale. Il raggio di curvatura della parabola nel vertice vale quindi $\rho = v^2/g \approx {{rc|1}}$ m: vicino al vertice, la traiettoria della sagola si confonde con un arco di cerchio di quel raggio. Nei rami discendenti, dove la velocità ha anche una componente verso il basso, una parte della gravità è tangenziale e fa crescere la velocità, l'altra parte è normale e continua a piegare la traiettoria. Il libro della galassia sviluppa questa scomposizione nel paragrafo [Moto nel piano](unit:physics-05#s-1-15).

## Quando il moto circolare non è uniforme {#non-uniforme}

Quando il motore della piattaforma parte, la velocità angolare cresce da zero al suo valore di regime in qualche secondo. In quella fase un ragazzo sul bordo ha entrambe le componenti dell'accelerazione: una normale, $v^2/r$, che cresce con la velocità, e una tangenziale, che cambia il modulo della velocità. Se la piattaforma accelera in modo uniforme e raggiunge la velocità di regime in otto secondi, la componente tangenziale sul bordo vale ${{vp|2}}/8 \approx 0{,}08$ m/s², paragonabile alla centripeta finale. Il ragazzo sente una spinta all'indietro, nel verso opposto alla rotazione, che cessa quando la piattaforma va a regime e lascia soltanto la piccola spinta verso l'esterno.

## Che cosa portare con sé {#portare}

Il moto circolare uniforme ha periodo $T$, frequenza $f = 1/T$ e velocità angolare $\omega = 2\pi/T$, uguale per tutti i punti di un corpo che ruota; la velocità lungo la circonferenza vale $v = \omega r$ ed è tangente. L'accelerazione è centripeta, diretta verso il centro, e vale $v^2/r = \omega^2 r$. In ogni moto curvilineo l'accelerazione si scompone in una parte tangenziale, che cambia il modulo della velocità, e una normale, $v^2/\rho$, che ne cambia la direzione. Un satellite in orbita circolare è un proiettile abbastanza veloce da cadere sempre senza mai toccare il suolo.

## Domande di controllo {#controllo}

::: esercizio Il centro e il bordo [base]
Sulla piattaforma, con un periodo di 40 s, confronta velocità e accelerazione centripeta di un ragazzo a 1 m e di uno a 4 m dal centro.
>>> soluzione
La velocità angolare è la stessa, circa {{om|3}} rad/s. Le velocità valgono circa 0,16 e 0,63 m/s; le accelerazioni, proporzionali al raggio, circa 0,025 e 0,099 m/s².
:::

::: esercizio Un giro più veloce [medio]
Di quanto deve ridursi il periodo della piattaforma perché un ragazzo sul bordo, a 4 m, abbia un'accelerazione centripeta di 1 m/s²?
>>> soluzione
$\omega^2 r = 1$ dà $\omega = 0{,}5$ rad/s, quindi $T = 2\pi/0{,}5 \approx 12{,}6$ s, poco meno di un terzo del periodo attuale.
:::

::: esercizio L'orbita della stella [avanzato]
Con la velocità orbitale del pianeta, circa {{vo|0}} m/s, e il raggio dell'orbita, circa {{ao}} m, verifica il valore dell'accelerazione centripeta e calcola quanti giorni terrestri dura l'anno.
>>> soluzione
$a = v^2/r \approx {{aa|4}}$ m/s². Il periodo vale $2\pi r/v \approx {{to}}$ s, cioè circa {{year|1}} giorni terrestri, in accordo con la scheda del pianeta.
:::
