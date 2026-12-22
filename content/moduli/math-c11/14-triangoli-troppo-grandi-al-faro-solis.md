---
id: m14
titolo: Triangoli troppo grandi al faro Solis
sottotitolo: Dai ruderi di un faro radio, i limiti della geometria del piano: un pianeta sferico rende la somma degli angoli maggiore di 180 gradi, l'orizzonte nasconde ciò che sta dietro la curvatura, due strade parallele finiscono per incontrarsi, gli angoli misurati non sono mai esatti e il postulato delle parallele si rivela una scelta
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:faro
concetti: somma degli angoli di un triangolo; rette parallele e trasversali; teorema di Pitagora; circonferenza e cerchio; dati sufficienti e costruzioni ausiliarie
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Rette e angoli: riconoscere le ipotesi», «Triangoli: esistenza e classificazione» e «Dati sufficienti e costruzioni ausiliarie», con il rimando all'argomento avanzato «Geometrie, trasformazioni e simmetrie»
c-hor: sqrt(2*R*1000*20)/1000
c-hor2: sqrt(2*R*1000*80)/1000
c-exs: 0.5/(R*R)*206265
c-exc: 433000/(R*R)*180/3.14159265
c-oct: 3.14159265*R*R/2
c-e1: 1000/(R*R)*206265
---
## Il faro e il suo orizzonte {#faro}

Il Pharus Solis guidava le navi della prima spedizione verso il sito della colonia {{colonia}}. È crollato ventun anni fa, quando la colonia ha acceso il proprio faro, e nessuno lo ha più riparato. Il suo segnale, che viaggiava alla velocità della luce, copriva in 2,4 µs i poco più di 0,7 km fino alla base. Del traliccio resta il basamento, e accanto un'antenna di riserva alta 20 m, ancora in piedi.

Ersilia Mancuso porta qui la classe con una domanda: fin dove arriva la geometria che la classe ha studiato? Tutti i teoremi del percorso valgono in un piano. Il pianeta, invece, è una sfera di {{R|0}} km di raggio, e il terreno è pieno di crateri.

## Primo limite: il pianeta è curvo {#curvatura}

Su una sfera la linea più breve fra due punti è un arco di cerchio massimo, il cerchio che ha il centro nel centro della sfera, come l'equatore o un meridiano. I triangoli tracciati con archi di cerchio massimo hanno angoli che sommano a più di $180°$, e l'eccesso, misurato in radianti, è uguale all'area del triangolo divisa per il quadrato del raggio:
$$\alpha+\beta+\gamma-\pi=\frac{A}{R^2}.$$
La formula, che si dimostra nella geometria della sfera, qui si assume.

Per il triangolo che unisce la base, il Pharus Solis e l'Excubitorium Dune, con lati di uno o due chilometri e un'area di circa mezzo chilometro quadrato, l'eccesso è circa {{exs}} secondi d'arco: nessuno strumento della colonia potrebbe misurarlo. Per un triangolo equilatero con lati di mille chilometri e un'area di circa 433 000 km², l'eccesso sale a circa {{exc|2}} gradi, ben misurabile. Il caso estremo è il triangolo con un vertice al polo e due vertici sull'equatore, distanti un quarto di giro: ha tre angoli retti, la somma vale $270°$, e la sua area, un ottavo della sfera, è circa {{oct}} km².

La geometria del piano è dunque un'approssimazione eccellente per i problemi della colonia, e diventa sbagliata per triangoli confrontabili con il raggio del pianeta.

## Secondo limite: dietro l'orizzonte {#orizzonte}

L'antenna di riserva è alta 20 m. Fin dove arrivano i suoi segnali? Le onde radio viaggiano in linea retta, e la curvatura del pianeta nasconde ciò che sta oltre l'orizzonte. La distanza dell'orizzonte si ricava con Pitagora: il raggio che va al punto dell'orizzonte è perpendicolare alla linea di vista, che è tangente alla sfera, e il triangolo formato dal centro, dalla cima dell'antenna e dal punto dell'orizzonte è rettangolo. Con $h$ l'altezza dell'antenna,
$$d^2=(R+h)^2-R^2=2Rh+h^2\approx2Rh,$$
perché $h^2$ è trascurabile rispetto a $2Rh$. Per l'antenna, $d\approx\sqrt{2Rh}\approx{{hor|1}}$ km.

Sulla Terra l'atmosfera piega leggermente le onde radio verso il basso, e l'orizzonte radio si allunga di circa il quindici per cento oltre quello geometrico. Qui l'aria manca, le onde viaggiano dritte, e il calcolo geometrico è quello giusto. Damiano Casadei osserva che un cratere o un monolite possono accorciare l'orizzonte molto più della curvatura: il modello della sfera liscia ignora il rilievo.

## Terzo limite: parallele che si incontrano {#parallele}

Due strade che partono dall'equatore, a qualche chilometro l'una dall'altra, entrambe perpendicolari all'equatore e dirette a nord, sembrano parallele. Proseguendo, si avvicinano, e si incontrano al polo: sono due meridiani. Su una sfera due cerchi massimi si incontrano sempre in due punti opposti, e rette parallele nel senso di Euclide non esistono. Il teorema che la classe ha usato all'inizio del percorso, quello degli angoli alterni interni uguali fra parallele, presuppone il piano.

## Quarto limite: angoli mai esatti {#misure}

Anche su un terreno che si può trattare come piano, le misure hanno un limite. Il teodolite della colonia misura gli angoli con un errore di circa un decimo di grado. Misurati i tre angoli di un triangolo, la loro somma sta fra $179{,}7°$ e $180{,}3°$, e scarti di quell'ordine sono normali. La somma di $180°$ è una proprietà del triangolo ideale, fatto di punti senza dimensione e lati senza spessore; un triangolo di picchetti e corde la rispetta entro gli errori.

Damiano chiede se misurando un triangolo abbastanza grande si possa scoprire la curvatura del pianeta. Si può, purché l'eccesso superi l'errore delle misure: con un decimo di grado per angolo servirebbe un eccesso di qualche decimo di grado, cioè un triangolo con lati di parecchie centinaia di chilometri. Un racconto, probabilmente leggendario, vuole che Gauss abbia misurato un triangolo di cime montuose per controllare se lo spazio fosse piano.

## Quinto limite: il postulato come scelta {#postulato}

Nell'Ottocento Nikolaj Lobačevskij e János Bolyai costruirono, indipendentemente, una geometria in cui per un punto esterno a una retta passano infinite parallele, e in cui la somma degli angoli di un triangolo è minore di $180°$. Bernhard Riemann studiò geometrie in cui la curvatura varia da punto a punto. Queste geometrie sono coerenti quanto quella di Euclide, e differiscono per il postulato delle parallele. Quale descriva lo spazio fisico è una domanda per la fisica: nella relatività generale di Einstein, del 1915, la materia curva lo spazio, e un raggio di luce che passa vicino al Sole viene deviato di circa 1,75 secondi d'arco, un angolo minuscolo ma misurato per la prima volta nel 1919. La geometria euclidea resta quella giusta per i problemi della colonia, perché le curvature in gioco sono minuscole rispetto alla precisione delle misure.

## Che cosa resta {#bilancio}

La geometria del piano descrive bene figure piccole rispetto al raggio del pianeta. Sulla sfera la somma degli angoli supera $180°$ di un eccesso proporzionale all'area, le parallele si incontrano, e l'orizzonte, calcolato con Pitagora, limita ciò che una linea retta può raggiungere. Le misure hanno errori che rendono impossibile verificare a piccola scala proprietà come la somma esatta degli angoli. Il postulato delle parallele è una scelta, e altre scelte danno geometrie coerenti. Ersilia conclude che ogni teorema porta con sé le sue ipotesi, e che il primo controllo è chiedersi se valgono.

## Domande di controllo {#controllo}

::: esercizio L'orizzonte da una torre più alta [avanzato]
Con quale fattore cresce la distanza dell'orizzonte se l'antenna passa da 20 m a 80 m? Quanto vale sul pianeta?
>>> soluzione
La distanza cresce come $\sqrt h$: quadruplicando l'altezza raddoppia, e arriva a circa {{hor2|1}} km.
:::

::: esercizio Il triangolo dei tre angoli retti [avanzato]
Verifica la formula dell'eccesso per il triangolo con un vertice al polo e due sull'equatore a un quarto di giro di distanza.
>>> soluzione
L'eccesso è $270°-180°=90°=\pi/2$ radianti. L'area è un ottavo della sfera, $4\pi R^2/8=\pi R^2/2$, e divisa per $R^2$ dà $\pi/2$.
:::

::: esercizio Un errore trascurato [avanzato]
Nella formula dell'orizzonte si è trascurato $h^2$. Calcola $2Rh$ e $h^2$ per l'antenna di 20 m e stima l'errore relativo sulla distanza.
>>> soluzione
$2Rh\approx3{,}2\cdot10^8$ m², $h^2=400$ m²: il rapporto è circa $1{,}3\cdot10^{-6}$, e l'errore relativo sulla distanza, metà di questo rapporto, è circa $6\cdot10^{-7}$.
:::

::: esercizio Un triangolo di mille chilometri quadrati [avanzato]
Stima l'eccesso sferico, in secondi d'arco, di un triangolo di 1000 km² tracciato sul pianeta. Il teodolite della colonia potrebbe rilevarlo?
>>> soluzione
$1000/R^2$ radianti, con $R={{R|0}}$ km, cioè circa {{e1|1}} secondi d'arco: molto meno del decimo di grado, 360 secondi, che il teodolite distingue.
:::
