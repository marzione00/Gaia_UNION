---
id: m01
titolo: Il radar dell'approdo
sottotitolo: Capitolo di campo nel porto della colonia, dove l'antenna di un radar ruota e lo schermo traduce ogni eco in un angolo e in una distanza, per imparare gli angoli orientati, la misura in radianti e la lunghezza dell'arco, la circonferenza goniometrica con il seno, il coseno e la tangente, la relazione fondamentale, i segni nei quadranti e gli angoli associati
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: angoli orientati; radianti e lunghezza dell'arco; circonferenza goniometrica; seno e coseno; tangente; relazione fondamentale; angoli associati
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Angoli orientati e radianti» e «La circonferenza goniometrica»; unità «Trigonometria» del percorso guidato
c-om: 2*3.14159265/dayH
c-veq: 2*3.14159265*R/dayH
c-vs: 2*3.14159265*R/dayH/3.6
---
## L'antenna che gira {#antenna}

Sul molo di {{colonia}} un'antenna radar ruota senza sosta, e ogni quattro secondi compie un giro completo. Quando il fascio colpisce una barca, l'eco torna all'antenna, e lo schermo nella sala di controllo segna un punto luminoso: la sua direzione è l'angolo dell'antenna in quell'istante, la sua distanza dal centro dello schermo è proporzionale al tempo impiegato dall'eco. Corrado Pallavicini, il topografo della colonia, usa il radar anche per i rilievi della costa, e ha invitato Ottavia Lanzoni e la sua classe a vedere come funziona.

Nicolò Fabbriani osserva che lo schermo misura due cose per ogni barca, un angolo e una distanza, mentre le mappe della colonia usano due coordinate. Ottavia risponde che il passaggio dall'una all'altra descrizione è proprio l'argomento della trigonometria.

## Angoli orientati {#orientati}

Corrado misura gli angoli dell'antenna a partire dalla direzione dell'est, e li conta positivi quando l'antenna ruota in senso antiorario, verso nord, e negativi in senso orario. Un angolo con un verso si chiama angolo orientato. Due rotazioni che differiscono di un giro completo, come $30°$ e $390°$, portano l'antenna nella stessa direzione, e rappresentano tuttavia rotazioni diverse: la seconda comprende un giro in più. Le carte nautiche usano un'altra convenzione, e contano gli angoli dal nord in senso orario, con il nome di rilevamenti; Corrado passa da una convenzione all'altra con la regola $\theta=90°-\text{rilevamento}$, e una barca con rilevamento $300°$ sta nella direzione $\theta=-210°$, cioè $150°$.

L'angolo giro misura $360°$, e ogni grado si divide in 60 primi e ogni primo in 60 secondi. Questa misura, ereditata dagli astronomi babilonesi, è comoda per le bussole e per le carte, e scomoda per le formule, perché il numero 360 è arbitrario.

## Gradi e radianti {#radianti}

Ottavia propone una misura che nasce da una lunghezza. Su una circonferenza di raggio $r$, un arco di lunghezza $s$ sottende un angolo di misura
$$\theta=\frac sr\ \text{radianti}.$$
Il rapporto è lo stesso su tutte le circonferenze, perché circonferenze simili scalano l'arco e il raggio dello stesso fattore. Un angolo di un radiante intercetta un arco lungo quanto il raggio. Poiché la circonferenza intera misura $2\pi r$, l'angolo giro misura $2\pi$ radianti, e quindi $180°=\pi$ radianti. Da qui le conversioni: $90°=\pi/2$, $60°=\pi/3$, $45°=\pi/4$, $30°=\pi/6$, e un radiante vale circa $57{,}3°$.

La formula si legge anche al contrario: un arco misura $s=r\theta$, con $\theta$ in radianti. L'estremità dell'antenna sta a 2,5 metri dall'asse di rotazione, e in un quarto di giro percorre $2{,}5\cdot\pi/2\approx3{,}93$ metri. In un giro intero, che dura quattro secondi, percorre $5\pi\approx15{,}7$ metri, a una velocità di circa 3,9 metri al secondo.

La velocità di rotazione dell'antenna si misura in radianti al secondo. Un giro, $2\pi$ radianti, richiede quattro secondi, e la velocità angolare è $\omega=2\pi/4\approx1{,}57$ radianti al secondo. Ogni punto dell'antenna ruota con la stessa velocità angolare, mentre la velocità lungo l'arco cresce con la distanza dall'asse: dalla formula dell'arco, $v=\omega r$. A un metro dall'asse un punto percorre 1,57 metri al secondo, all'estremità, a 2,5 metri, circa 3,9.

Nicolò applica la stessa idea al pianeta. Il pianeta compie un giro su se stesso in circa {{dayH|1}} ore, quindi ruota di circa {{om|3}} radianti all'ora. Un punto dell'equatore, a {{R|0}} chilometri dall'asse, percorre in un giorno un arco lungo $2\pi R$, e la sua velocità è circa {{veq|0}} km/h, cioè circa {{vs|0}} metri al secondo. Sulla Terra, con un giorno più breve e un raggio minore, un punto dell'equatore viaggia a circa 465 metri al secondo.

## La circonferenza goniometrica {#circonferenza}

Ottavia disegna sullo schermo spento una circonferenza di raggio 1 centrata nell'origine, con l'asse $x$ verso est e l'asse $y$ verso nord. Una rotazione di ampiezza $\theta$ a partire dal semiasse positivo delle $x$ porta il punto $(1;0)$ in un punto $P$ della circonferenza. Le coordinate di $P$ definiscono due numeri:
$$P=(\cos\theta;\sin\theta).$$
Il coseno è l'ascissa del punto, il seno la sua ordinata. Le due coordinate possono essere negative, e il segno dipende dal quadrante in cui cade $P$.

Per un'eco a distanza $d$ nella direzione $\theta$, il punto dello schermo si ottiene ingrandendo $P$ di un fattore $d$: le coordinate della barca sono $(d\cos\theta;d\sin\theta)$. Una barca a 3,2 chilometri nella direzione $150°$ ha coordinate $(3{,}2\cos150°;3{,}2\sin150°)$. Con $\cos150°=-\tfrac{\sqrt3}2\approx-0{,}866$ e $\sin150°=\tfrac12$, la barca sta circa 2,77 chilometri a ovest e 1,6 a nord del radar. Il coseno negativo indica l'ovest, il seno positivo il nord.

## Dalle coordinate all'angolo {#inverso}

Corrado propone il problema inverso. Una boa ancorata ha coordinate note, 2 chilometri a ovest e 2 a sud del radar, cioè $(-2;-2)$: dove deve comparire sullo schermo? La distanza viene dal teorema di Pitagora, $\sqrt{4+4}=2\sqrt2\approx2{,}83$ chilometri. Per l'angolo, la tangente vale $y/x=(-2)/(-2)=1$, e Nicolò risponde subito $45°$.

Ottavia lo ferma: anche $225°$ ha tangente 1, perché la tangente si ripete ogni mezzo giro. Il punto $(-2;-2)$ ha entrambe le coordinate negative e sta nel terzo quadrante, quindi l'angolo giusto è $225°$, nella direzione del sud-ovest. Il rapporto delle coordinate decide la retta, il segno delle coordinate decide la semiretta. Per non sbagliare conviene disegnare il punto prima di scrivere l'angolo, e controllare alla fine che coseno e seno abbiano i segni delle coordinate: $\cos225°=-\tfrac{\sqrt2}2$ e $\sin225°=-\tfrac{\sqrt2}2$, entrambi negativi come $-2$ e $-2$.

Il ragionamento vale per ogni boa: la distanza è la radice della somma dei quadrati, l'angolo si ricava dalla tangente e si colloca nel quadrante indicato dai segni.

## La tangente {#tangente}

Il rapporto fra seno e coseno si chiama tangente:
$$\tan\theta=\frac{\sin\theta}{\cos\theta},$$
definita quando $\cos\theta\neq0$. È la pendenza della retta che va dal radar alla barca: per la barca a $150°$, $\tan150°=\tfrac12/(-\tfrac{\sqrt3}2)=-\tfrac1{\sqrt3}\approx-0{,}577$, e infatti la retta scende di 0,577 per ogni unità verso est. Per le direzioni del nord e del sud, $90°$ e $270°$, il coseno si annulla e la tangente perde significato, perché la retta è verticale e priva di pendenza.

Ottavia mostra un'interpretazione geometrica. Per un angolo acuto, il raggio prolungato incontra la retta verticale $x=1$ in un punto $T$, e per la similitudine dei triangoli l'ordinata di $T$ è proprio $\tan\theta$. Quando l'angolo si avvicina a $90°$, il punto $T$ sale senza limite.

## La relazione fondamentale {#fondamentale}

Il punto $P$ sta sulla circonferenza di raggio 1, e il teorema di Pitagora applicato alle sue coordinate dà
$$\cos^2\theta+\sin^2\theta=1$$
per ogni angolo. Conoscendo il seno e il quadrante, la relazione fornisce il coseno. Se $\sin\theta=0{,}6$ e $P$ sta nel secondo quadrante, allora $\cos^2\theta=1-0{,}36=0{,}64$, e il coseno, negativo in quel quadrante, vale $-0{,}8$. Dividendo la relazione per $\cos^2\theta$, dove è lecito, si ottiene $1+\tan^2\theta=1/\cos^2\theta$.

## Segni e angoli associati {#associati}

I segni seguono i quadranti. Il coseno è positivo nella metà destra della circonferenza, dove $P$ ha ascissa positiva, il seno nella metà superiore. Nel primo quadrante sono positivi entrambi, nel secondo soltanto il seno, nel terzo nessuno dei due, nel quarto soltanto il coseno. I punti sugli assi vanno controllati a parte, perché una delle coordinate vale zero.

Le simmetrie della circonferenza legano angoli diversi. La riflessione rispetto all'asse $x$ porta $\theta$ in $-\theta$: il coseno resta, il seno cambia segno, e quindi $\cos(-\theta)=\cos\theta$ e $\sin(-\theta)=-\sin\theta$. La riflessione rispetto all'asse $y$ porta $\theta$ in $\pi-\theta$: $\sin(\pi-\theta)=\sin\theta$ e $\cos(\pi-\theta)=-\cos\theta$. Le due riflessioni insieme portano $\theta$ in $\pi+\theta$, e cambiano segno a entrambe le coordinate. Corrado usa queste relazioni senza pensarci: la barca a $150°$ è il riflesso di una barca a $30°$ rispetto all'asse nord-sud, e ha lo stesso seno e il coseno opposto.

Ruotando il punto di un quarto di giro in senso antiorario, l'ordinata nuova è uguale all'ascissa vecchia: $\sin(\theta+\pi/2)=\cos\theta$. Il grafico del coseno è quindi quello del seno spostato di $\pi/2$ verso sinistra.

## Un giro, un periodo {#periodo}

L'antenna ripassa per la stessa direzione a ogni giro, e il seno e il coseno ripetono i loro valori ogni $2\pi$: sono funzioni periodiche di periodo $2\pi$. La tangente si ripete già dopo mezzo giro, perché ruotare di $\pi$ cambia segno sia al seno sia al coseno e lascia invariato il loro rapporto. Sul grafico del seno, l'asse orizzontale porta l'angolo, e l'ordinata il valore del seno: sulla circonferenza, invece, l'ascissa del punto è il coseno. Ottavia insiste su questa differenza, causa di molti equivoci.

## Il radar e la geometria analitica {#analitica}

Corrado mostra come il radar calcola la distanza fra due barche. Una barca sta a 3 chilometri nella direzione di $20°$, l'altra a 4 chilometri nella direzione di $110°$. Le coordinate sono $(3\cos20°;3\sin20°)\approx(2{,}82;1{,}03)$ e $(4\cos110°;4\sin110°)\approx(-1{,}37;3{,}76)$, e la distanza fra i due punti è $\sqrt{4{,}19^2+2{,}73^2}\approx5{,}0$ chilometri. Nicolò nota che le due direzioni differiscono di $90°$, e che il triangolo formato dal radar e dalle due barche è rettangolo nel radar: la distanza viene subito dal teorema di Pitagora, $\sqrt{9+16}=5$. Le coordinate polari e quelle cartesiane descrivono gli stessi punti, e la trigonometria è il dizionario fra le due.

## Che cosa resta {#bilancio}

Un angolo orientato ha un verso, e due angoli che differiscono di un giro indicano la stessa direzione. La misura in radianti è il rapporto fra arco e raggio, l'angolo giro misura $2\pi$, e un arco è lungo $r\theta$. Sulla circonferenza goniometrica il punto di angolo $\theta$ ha coordinate $(\cos\theta;\sin\theta)$; la tangente è il loro rapporto, la pendenza della direzione. La relazione fondamentale $\cos^2\theta+\sin^2\theta=1$ viene dal teorema di Pitagora, i segni dai quadranti, gli angoli associati dalle simmetrie. Dalle coordinate si risale alla distanza con il teorema di Pitagora e all'angolo con la tangente, scegliendo il quadrante dai segni. Le coordinate polari del radar e quelle cartesiane della mappa descrivono gli stessi punti, e il seno e il coseno traducono le une nelle altre. Corrado aggiunge allo schermo del radar una griglia di coordinate, accanto ai cerchi delle distanze.

## Domande di controllo {#controllo}

::: esercizio Conversioni e archi [base]
Converti $3\pi/4$ in gradi e calcola l'arco che sottende su una circonferenza di raggio 4 metri.
>>> soluzione
$\tfrac{3\pi}4\cdot\tfrac{180°}\pi=135°$. L'arco misura $4\cdot\tfrac{3\pi}4=3\pi\approx9{,}42$ metri.
:::

::: esercizio Seno e coseno di un angolo associato [base]
Calcola seno, coseno e tangente di $210°$ usando l'angolo associato del primo quadrante.
>>> soluzione
$210°=180°+30°$: entrambe le coordinate cambiano segno rispetto a $30°$. $\sin210°=-\tfrac12$, $\cos210°=-\tfrac{\sqrt3}2$, $\tan210°=\tan30°=\tfrac{\sqrt3}3$.
:::

::: esercizio Dalla distanza alle coordinate [base]
Un'eco compare a 2 chilometri nella direzione $-60°$. Trova le coordinate della barca rispetto al radar.
>>> soluzione
$(2\cos(-60°);2\sin(-60°))=(2\cdot\tfrac12;-2\cdot\tfrac{\sqrt3}2)=(1;-\sqrt3)\approx(1;-1{,}73)$: 1 chilometro a est e circa 1,73 a sud.
:::

::: esercizio La distanza fra due echi [base]
Due echi compaiono a 2 chilometri nella direzione di $0°$ e a 2 chilometri nella direzione di $60°$. Quanto distano fra loro le due barche?
>>> soluzione
Le coordinate sono $(2;0)$ e $(2\cos60°;2\sin60°)=(1;\sqrt3)$. La distanza è $\sqrt{1+3}=2$ chilometri: il radar e le due barche formano un triangolo equilatero.
:::
