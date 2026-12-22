---
id: m05
titolo: Il volume del cratere Ulmi
sottotitolo: In un cratere recente, largo 81 metri e profondo 8, la classe misura diametri e anelli a quote diverse, impila tronchi di cono per stimare il volume scavato, lo confronta con un cono, un cilindro e una calotta, e mette a confronto la roccia espulsa con il corpo di ferro che l'ha espulsa
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:cratere
concetti: piramidi e coni; prismi e cilindri; circonferenza e cerchio; sfera e principio di Cavalieri; dati sufficienti e costruzioni ausiliarie
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Solidi: superfici e volumi», con i sottoparagrafi «Cilindro e cono: sviluppare la superficie» e «Tronchi di piramide e di cono», e «Progettare una misura e controllare le unità»; le misure degli anelli sono di fantasia, arrotondate al decimetro
c-ek: 0.5*pow(vesc*1000,2)/1000000
c-wej: 20240*2500*g
---
## Un cratere recente {#cratere}

Il Crater Ulmi è largo 81 m e profondo 8 m, con il bordo ancora netto, segno che è recente. Qui manca l'aria che altrove brucia e frena i frammenti minori, e un corpo venuto da lontano tocca il suolo almeno alla velocità di fuga, con un'energia cinetica di circa {{ek|0}} MJ per ogni chilogrammo. Sul bordo sono sparsi frammenti di ferro e nichel. Cornelio Biffi, il ricercatore che studia le fratture della crosta, vuole sapere quanta roccia l'impatto ha spostato, e affida la misura alla classe di Ersilia Mancuso, che arriva con le tute, due rotelle metriche, un cavo d'acciaio e un livello laser.

## Primo passo: il diametro {#diametro}

Il bordo di un cratere ha una forma quasi circolare, ma il quasi va controllato. La classe pianta quattro picchetti sul ciglio del bordo, a coppie opposte, lungo due direzioni perpendicolari, e misura le due distanze con la rotella: 81,0 m e 80,6 m. La differenza è di mezzo per cento, e il bordo si può trattare come una circonferenza di diametro 80,8 m, che la classe arrotonda a 81 m. Damiano Casadei osserva che due diametri uguali dicono poco sulla forma fra un picchetto e l'altro, e la classe aggiunge due diametri inclinati di $45°$: 80,9 m e 80,7 m. La circonferenza regge.

## Secondo passo: la profondità {#profondita}

Per la profondità la classe tende il cavo d'acciaio da un picchetto a quello opposto, attraverso il cratere. Il cavo segna il piano del bordo. Al centro, la distanza verticale fra il cavo e il fondo, misurata con un'asta graduata calata da un trabattello, è 8,0 m. Su un pianeta con {{gRel|2}} volte la gravità terrestre il cavo si incurva un poco più che sulla Terra, e la classe lo tende fino a ridurre la freccia sotto il decimetro.

## Terzo passo: gli anelli {#anelli}

Un diametro e una profondità non bastano a dare il volume, perché due cavità con le stesse due misure possono avere forme diverse: un cono, una scodella, un cilindro. Servono dati sulla forma delle pareti. Con il livello laser la classe traccia sul pendio interno tre linee orizzontali, a 2, 4 e 6 m sopra il fondo, e misura il diametro di ciascun anello con la rotella. I raggi risultano:

| Quota sopra il fondo | 0 m | 2 m | 4 m | 6 m | 8 m |
|---|---|---|---|---|---|
| Raggio dell'anello | 0 | 20,5 m | 28,9 m | 35,2 m | 40,5 m |

Le pareti sono più ripide in alto e più dolci in basso: per salire dei primi 2 m dal fondo il raggio cresce di 20,5 m, per gli ultimi 2 m di 5,3 m soltanto. Il cratere è una scodella.

## Quarto passo: impilare tronchi {#tronchi}

Fra due anelli consecutivi la cavità somiglia a un tronco di cono, con i due anelli come basi e 2 m di altezza. La classe calcola i quattro volumi con la formula del tronco, $V=\tfrac{\pi h}{3}(R^2+Rr+r^2)$; lo strato più basso, con raggio inferiore nullo, è un cono.

- da 0 a 2 m: $\tfrac{2\pi}{3}\cdot20{,}5^2\approx880$ m³;
- da 2 a 4 m: $\tfrac{2\pi}{3}(20{,}5^2+20{,}5\cdot28{,}9+28{,}9^2)\approx3870$ m³;
- da 4 a 6 m: $\tfrac{2\pi}{3}(28{,}9^2+28{,}9\cdot35{,}2+35{,}2^2)\approx6475$ m³;
- da 6 a 8 m: $\tfrac{2\pi}{3}(35{,}2^2+35{,}2\cdot40{,}5+40{,}5^2)\approx9016$ m³.

La somma è circa 20 240 m³. Lo strato più alto, il più largo, contiene da solo quasi metà del volume.

Damiano chiede se la stima sia per eccesso o per difetto. Nella sezione verticale del cratere, i tronchi sostituiscono la parete curva con segmenti rettilinei fra i punti misurati. La parete della scodella è curvata verso l'esterno della cavità, e i segmenti stanno all'interno della cavità: i tronchi la riempiono un po' meno di quanto sia. La stima è per difetto, e migliorerebbe con anelli più fitti.

## Quinto passo: confronto con tre modelli {#modelli}

La classe confronta il risultato con tre solidi semplici con lo stesso raggio, 40,5 m, e la stessa profondità, 8 m. Un cono avrebbe volume $\pi\cdot40{,}5^2\cdot8/3\approx13\,700$ m³, troppo poco: le pareti del cratere sono più ripide di quelle di un cono vicino al bordo. Un cilindro avrebbe $\pi\cdot40{,}5^2\cdot8\approx41\,200$ m³, troppo: le sue pareti sono verticali. La forma più vicina è una calotta sferica, una fetta di sfera tagliata da un piano, il cui volume, che qui si assume, è
$$V=\frac{\pi h}{6}\left(3a^2+h^2\right),$$
con $a$ raggio della base e $h$ altezza della calotta. Con $a=40{,}5$ m e $h=8$ m si ottiene circa 20 880 m³. La somma dei tronchi è inferiore del 3%, come previsto. Ersilia fa notare che i raggi misurati sono compatibili con una sfera di raggio circa 106,5 m: per il teorema di Pitagora, su quella sfera il raggio dell'anello a quota $z$ dal fondo vale $\sqrt{2\cdot106{,}5\,z-z^2}$, e a quota 4 m dà 28,9 m, come la misura.

## Sesto passo: la roccia e il proiettile {#massa}

Con una densità del materiale espulso di circa 2500 kg/m³, gli oltre ventimila metri cubi del cratere corrispondono a circa cinquanta milioni di chilogrammi. Il corpo che lo ha scavato, secondo la regola per cui un cratere è circa venti volte più largo del proiettile, misurava intorno a 4 m. Una sfera di ferro e nichel di 4,1 m di diametro ha volume $\tfrac43\pi\cdot2{,}05^3\approx36$ m³ e, con densità 7800 kg/m³, massa circa 280 000 kg. Il cratere ha dunque spostato circa 180 volte la massa del corpo che lo ha prodotto. Cornelio annota il numero, e la classe aggiunge l'incertezza principale: la densità della roccia, stimata, conta quanto tutta la geometria.

## Che cosa resta {#bilancio}

Un diametro e una profondità bastano per un cono o un cilindro; per una cavità di forma ignota restano insufficienti, e servono misure della forma, come i raggi degli anelli a quote diverse. Impilando tronchi di cono fra anelli consecutivi si ottiene una stima del volume, per difetto se la parete è curva verso l'esterno, e tanto migliore quanto più gli anelli sono fitti. Il confronto con modelli semplici controlla l'ordine di grandezza e la forma. Il volume diventa una massa soltanto con una densità, che porta la sua incertezza. Cornelio chiede di ripetere la misura con anelli ogni metro.

## Domande di controllo {#controllo}

::: esercizio Il cono e la calotta [medio]
Per un cratere largo 40 m e profondo 4 m, calcola il volume del cono e della calotta sferica con la stessa base e la stessa altezza.
>>> soluzione
Cono: $\pi\cdot20^2\cdot4/3\approx1676$ m³. Calotta: $\tfrac{\pi\cdot4}{6}(3\cdot400+16)\approx2\,547$ m³.
:::

::: esercizio Un cratere simile [medio]
Un cratere con la stessa forma del cratere Ulmi è largo 27 m. Quale profondità e quale volume ci si aspetta?
>>> soluzione
Rapporto lineare $27/81=1/3$. Profondità $8/3\approx2{,}7$ m, volume circa $20\,880/27\approx773$ m³, usando la calotta, o $20\,240/27\approx750$ m³ con la somma dei tronchi.
:::

::: esercizio Lo strato più alto [medio]
Ricalcola il volume dello strato fra 6 e 8 m come se fosse un cilindro con il raggio medio, 37,85 m. Di quanto differisce dal tronco?
>>> soluzione
$\pi\cdot37{,}85^2\cdot2\approx9\,001$ m³, circa 15 m³ meno del tronco, 9016 m³: con raggi vicini il cilindro medio approssima bene il tronco.
:::

::: esercizio La roccia espulsa [medio]
Con una densità di 2500 kg/m³, quale massa di roccia corrisponde a 20 240 m³? Quale peso avrebbe sul pianeta, con $g={{g|2}}$ m/s²?
>>> soluzione
Massa $20\,240\cdot2500\approx5{,}06\cdot10^7$ kg. Peso circa $5{,}06\cdot10^7\cdot{{g|2}}\approx{{wej}}$ N.
:::
