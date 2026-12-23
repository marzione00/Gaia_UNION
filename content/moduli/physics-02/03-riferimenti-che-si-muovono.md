---
id: m03
titolo: Riferimenti che si muovono e assi che ruotano
sottotitolo: Che cosa cambia e che cosa resta quando lo stesso moto è descritto dalla torre, dal rover e dalle stelle
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: sistemi di riferimento; cambio di assi e rotazioni; invarianza del modulo e del prodotto scalare; velocità relativa; prodotto scalare; componenti cartesiane; trigonometria e radianti
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Cambio di assi: il vettore resta, le componenti cambiano» e «Vettori relativi: ciò che si osserva dipende da chi osserva»; G. Galilei, Dialogo sopra i due massimi sistemi del mondo (1632), giornata seconda; la discussione all'osservatorio è di fantasia
c-px: 3*cos(pi/6)+4*sin(pi/6)
c-py: -3*sin(pi/6)+4*cos(pi/6)
c-pm: sqrt(px^2+py^2)
c-qx: 4*cos(pi/6)-1*sin(pi/6)
c-qy: -4*sin(pi/6)-1*cos(pi/6)
c-pq: px*qx+py*qy
c-ux: 6*cos(pi/4)
c-rx: ux-10
c-rv: sqrt(rx^2+ux^2)
c-rb: 360-atan(-rx/ux)*180/pi
c-om: 2*pi/(dayH*3600)
c-ac: om^2*R*1000
c-ap: 100*ac/g
c-co: 2*om*20*sin(pi/4)
c-cd: 0.5*co*600^2
---
## Tre osservatori e una tromba di sabbia {#tre}

L'osservatorio in rovina a est della colonia ha ancora la sua cupola, senza più il telescopio, e un terrazzo da cui si domina la pianura. Ada Ferri ci porta la classe nelle giornate limpide. Quel pomeriggio, mentre i ragazzi disegnano il profilo delle dune, una tromba di sabbia attraversa la pianura, una colonna sottile e rotante che avanza veloce come un corridore. Nello stesso momento il rover di Selin Aydın passa sulla pista ai piedi dell'osservatorio, diretto verso est, e un drone di Kwame Mensah sorvola la scena.

Ada chiede alla classe di descrivere il moto della tromba di sabbia. I ragazzi sul terrazzo la vedono muoversi verso nord-est a circa 6 metri al secondo. Selin, che guida verso est a 10 metri al secondo, la vede invece spostarsi all'indietro e verso nord, cioè verso nord-ovest. Kwame, fermo in volo sopra la pianura, la vede come i ragazzi. Tre osservatori, tre descrizioni, e nessuna sbagliata. La velocità di un oggetto ha senso soltanto rispetto a un riferimento, e questo capitolo mostra come passare da un riferimento all'altro senza perdere coerenza.

## Che cos'è un sistema di riferimento {#definizione}

Un sistema di riferimento è un corpo, o un insieme di corpi fermi fra loro, rispetto al quale si misurano posizioni e velocità, con un'origine, tre assi e un orologio. Il terrazzo dell'osservatorio è un riferimento; il rover di Selin è un altro; le stelle lontane ne definiscono un terzo. La scelta è libera, e conviene farla in modo che il problema diventi semplice: per descrivere il moto di un passeggero dentro il rover conviene il rover, per descrivere il moto del rover conviene il suolo, per descrivere il moto del pianeta intorno alla stella conviene un riferimento legato alla stella.

All'interno dello stesso riferimento si possono poi scegliere assi diversi: con l'asse $x$ verso est o verso nord, con l'origine sulla torre o sul cippo. Scegliere gli assi e scegliere il riferimento sono due operazioni diverse. Cambiare gli assi significa descrivere la stessa situazione con altri numeri; cambiare riferimento significa guardarla da un altro corpo, che può muoversi rispetto al primo.

## Passare dal suolo al rover {#galileo}

Sia $\vec V$ la velocità del rover rispetto al suolo, costante. Un punto che si trova in $\vec r$ rispetto al suolo si trova, rispetto al rover, in $\vec r\,' = \vec r - \vec V t$, se all'istante zero le due origini coincidono. Derivando rispetto al tempo si ottiene la regola di composizione delle velocità:

$$ \vec v\,' = \vec v - \vec V . $$

La velocità della tromba di sabbia rispetto al suolo ha componenti $(6\cos 45^\circ,\ 6\sin 45^\circ) \approx ({{ux|2}},\ {{ux|2}})$ m/s, con l'asse $x$ verso est e l'asse $y$ verso nord. La velocità del rover è $(10,\ 0)$ m/s. Rispetto al rover la tromba ha quindi velocità di circa $({{rx|2}},\ {{ux|2}})$ m/s: un modulo di circa {{rv|2}} m/s e una rotta di circa {{rb|0}} gradi, verso nord-ovest, come aveva detto Selin.

Questa trasformazione porta il nome di Galileo. Nel Dialogo del 1632 Galileo descrisse un esperimento immaginario nella stiva di una nave: farfalle che volano, pesci in una boccia, gocce che cadono da un vaso. Se la nave procede con moto uniforme e senza scosse, nessuno di questi fenomeni permette a chi sta nella stiva di capire se la nave è ferma o in moto. Le leggi della meccanica hanno la stessa forma in tutti i riferimenti che si muovono di moto rettilineo uniforme l'uno rispetto all'altro. È il principio di relatività galileiana, e i riferimenti in cui vale il principio d'inerzia si chiamano inerziali.

Nella trasformazione di Galileo le velocità cambiano, mentre le accelerazioni restano le stesse, perché $\vec V$ è costante e la sua derivata è nulla. Per questo le forze, che secondo la seconda legge di Newton sono legate alle accelerazioni, sono le stesse per tutti gli osservatori inerziali. Il rover e il terrazzo misurano velocità diverse per la tromba di sabbia, e la stessa accelerazione.

## Ruotare gli assi senza muovere niente {#rotazione}

Un cambio di assi è un'operazione più semplice e più sottile. La freccia resta dov'è; cambiano soltanto le direzioni rispetto a cui si misurano le sue componenti. Ada lo mostra sul pavimento del terrazzo, dove ha disegnato una freccia con componenti $(3,\ 4)$ in metri, con gli assi lungo le file di lastre. Poi disegna un secondo paio di assi, ruotati di 30 gradi in senso antiorario, e chiede di misurare di nuovo le componenti.

Le nuove componenti si calcolano proiettando la freccia sui nuovi assi. Se gli assi ruotano di un angolo $\varphi$, le componenti nel nuovo sistema sono

$$ x' = x\cos\varphi + y\sin\varphi, \qquad y' = -x\sin\varphi + y\cos\varphi . $$

Con $\varphi = 30^\circ$ la freccia di Ada ha componenti di circa $({{px|3}},\ {{py|3}})$ m. I numeri sono cambiati entrambi; il modulo, invece, vale ancora $\sqrt{{{px|3}}^2 + {{py|3}}^2} \approx {{pm|3}}$ m, come prima. Il modulo di un vettore è un invariante per rotazione: dipende soltanto dalla freccia, qualunque siano gli assi scelti per descriverla.

La formula si ricorda bene con un'immagine. Ruotare gli assi in senso antiorario equivale a ruotare la freccia in senso orario dello stesso angolo, tenendo fermi gli assi. Le componenti nuove sono quindi quelle che la freccia avrebbe se fosse girata all'indietro. Chi confonde i due punti di vista sbaglia il segno dei seni, ed è uno degli errori più comuni nei problemi sui piani inclinati, dove gli assi si ruotano per allinearli al pendio. Il paragrafo [Cambio di assi](unit:physics-02#s-0-17) del libro lo discute in dettaglio.

## Che cosa resta uguale {#invarianti}

Il modulo è l'invariante più semplice. Ce n'è un altro, altrettanto importante: il prodotto scalare di due vettori, $\vec a \cdot \vec b = a_x b_x + a_y b_y$. Con $\vec a = (3,\ 4)$ e $\vec b = (4,\ -1)$ il prodotto scalare vale $12 - 4 = 8$. Negli assi ruotati di 30 gradi, $\vec b$ ha componenti di circa $({{qx|3}},\ {{qy|3}})$, e il prodotto scalare calcolato con le nuove componenti vale circa {{pq|2}}, lo stesso valore.

L'invarianza non è una coincidenza. Il prodotto scalare si può scrivere anche come $|\vec a|\,|\vec b|\cos\theta$, dove $\theta$ è l'angolo fra le due frecce, e moduli e angolo fra le frecce sono proprietà delle frecce, indipendenti dagli assi. Un modulo successivo lo dimostra con ogni passaggio. La conseguenza è profonda: ogni grandezza fisica che si calcola con un prodotto scalare, come il lavoro di una forza lungo uno spostamento, ha lo stesso valore per chiunque la calcoli, con qualunque orientamento degli assi.

Gli invarianti sono la parte oggettiva di una descrizione. Le componenti di un vettore dipendono da una scelta dell'osservatore; il modulo, gli angoli fra vettori, i prodotti scalari no. Quando due persone confrontano i loro calcoli, conviene confrontare gli invarianti: se coincidono, le due descrizioni sono coerenti anche se i numeri intermedi differiscono.

## Il pianeta che gira {#rotazione-pianeta}

Il terrazzo dell'osservatorio sembra un riferimento inerziale, e per quasi tutti gli scopi lo è. A rigore, però, ruota insieme al pianeta. Su {{pianeta}} il giorno dura circa {{dayH|2}} ore, e la velocità angolare di rotazione vale

$$ \omega = \frac{2\pi}{T_\text{giorno}} \approx {{om}}\ \mathrm{rad/s} . $$

Un punto dell'equatore, a {{R|0}} km dall'asse, descrive un cerchio con un'accelerazione centripeta $\omega^2 R \approx {{ac|3}}$ m/s², circa lo {{ap|2}} per cento della gravità. È poco, e si nota soltanto nelle misure di gravità molto precise: un gravimetro all'equatore legge un valore leggermente minore di uno ai poli, anche per questa ragione.

La rotazione ha un secondo effetto, più sorprendente. Un corpo che si muovesse liberamente sulla superficie, senza attrito e senza correzioni, apparirebbe a un osservatore solidale con il suolo come deviato lateralmente, verso destra nell'emisfero nord e verso sinistra in quello sud. È l'effetto della forza di Coriolis, una forza apparente, cioè il modo in cui un riferimento rotante descrive un moto che, visto dalle stelle, è rettilineo. A una latitudine di 45 gradi, per un corpo in moto orizzontale a 20 m/s, l'accelerazione laterale vale $2\omega v \sin 45^\circ \approx {{co}}$ m/s². In dieci minuti un corpo libero si sposterebbe lateralmente di circa {{cd|0}} metri. Il drone di Kwame, che è guidato, corregge questo effetto insieme al vento senza che il pilota se ne accorga; per le masse d'aria che formano i venti del pianeta, che si muovono per giorni, l'effetto è invece decisivo.

## Le stelle come riferimento {#stelle}

Di notte, dal terrazzo, si vedono le stelle girare intorno a un punto del cielo, il polo celeste, una volta ogni giorno sidereo. Nel riferimento del terrazzo sono le stelle che ruotano; nel riferimento delle stelle è il pianeta che ruota. Le due descrizioni sono cinematicamente equivalenti: si passa dall'una all'altra con una rotazione dipendente dal tempo. Dal punto di vista dinamico, invece, le due descrizioni differiscono. Nel riferimento delle stelle le leggi di Newton valgono senza correzioni; nel riferimento del terrazzo servono le forze apparenti, centrifuga e di Coriolis, per spiegare i moti.

Per questo gli astronomi definiscono i riferimenti più accurati con oggetti molto lontani. Il riferimento celeste internazionale usato oggi è fissato dalle posizioni di centinaia di quasar, nuclei galattici così distanti che il loro moto apparente nel cielo è trascurabile, osservati con radiotelescopi sparsi su tutta la Terra. Il suo orientamento è stabile entro poche decine di microsecondi d'arco. Una questione aperta, raccontata in un altro modulo di questo pianeta, chiede se esista un riferimento privilegiato anche a scala cosmologica.

## Che cosa portare con sé {#portare}

Ogni descrizione di un moto presuppone un riferimento, e la stessa velocità vale numeri diversi in riferimenti diversi. Fra riferimenti in moto uniforme le velocità si compongono con la regola di Galileo, e le accelerazioni restano uguali. Cambiare gli assi all'interno dello stesso riferimento cambia le componenti e lascia invariati moduli, angoli e prodotti scalari. I riferimenti rotanti, come la superficie di un pianeta, sono quasi inerziali, e le piccole differenze compaiono come forze apparenti.

## Domande di controllo {#controllo}

::: esercizio Il rover e la pioggia di sabbia [medio]
Il vento solleva sabbia che, rispetto al suolo, si muove orizzontalmente verso ovest a 4 m/s. Il rover di Selin viaggia verso est a 10 m/s. Con quale velocità la sabbia colpisce il parabrezza, vista dal rover?
>>> soluzione
$\vec v\,' = \vec v - \vec V = (-4,\ 0) - (10,\ 0) = (-14,\ 0)$ m/s: la sabbia arriva da est a 14 m/s, più veloce che per un osservatore fermo.
:::

::: esercizio Assi ruotati di 90 gradi [medio]
Un vettore ha componenti $(2,\ 5)$. Scrivi le sue componenti negli assi ruotati di 90° in senso antiorario e verifica che il modulo non cambia.
>>> soluzione
Con $\varphi = 90^\circ$: $x' = 2 \cdot 0 + 5 \cdot 1 = 5$ e $y' = -2 \cdot 1 + 5 \cdot 0 = -2$. Il modulo vale $\sqrt{29}$ in entrambi i casi.
:::

::: esercizio La gravità all'equatore [avanzato]
Un gravimetro all'equatore di {{pianeta}} misura l'accelerazione di un corpo in caduta rispetto al suolo. Di quanto differisce dalla gravità che misurerebbe un osservatore nel riferimento delle stelle, a parità di distanza dal centro? In quale verso?
>>> soluzione
Il gravimetro sta in un riferimento rotante, e la sua lettura è ridotta dell'accelerazione centripeta, circa {{ac|3}} m/s², pari a circa lo {{ap|2}} per cento della gravità: legge meno di quanto leggerebbe un osservatore inerziale.
:::
