---
id: m06
titolo: Le vibrazioni dell'acqua della sorgente Quaqua
sottotitolo: Stime di ordine di grandezza sulle vibrazioni delle molecole d'acqua che salgono da una sorgente calda; la frequenza e la rigidità del legame fra ossigeno e idrogeno, lo spostamento previsto per l'acqua pesante e per un isotopo dell'ossigeno, il numero dei modi e la frazione di molecole che vibrano già eccitate a 21 e a 105 gradi
tipo: stima
livello: applica
minuti: 35
luogo: raro:sorgente
concetti: massa ridotta ed effetto isotopico; conteggio dei modi vibrazionali; oscillatore armonico ed energia
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Coordinate interne e frequenze» e «Il dipolo seleziona le vibrazioni visibili nell'infrarosso»; numeri d'onda fondamentali dell'acqua dalla tabella dei modi vibrazionali del database HITRAN; i campionamenti alla sorgente sono di fantasia
---
## Vapore sopra la conca {#scena}

La sorgente Quaqua è una pozza d'acqua calda larga ventiquattro metri, al centro di una conca di depositi minerali. Con la pressione dell'aria del pianeta l'acqua bolle a 105 gradi, e al centro della pozza ci arriva vicino, mentre verso il bordo si raffredda fino alla temperatura dell'aria. Nazario Crisafulli vi ha portato una piccola cella di misura per raccogliere il vapore e registrarne lo spettro infrarosso, da confrontare con quello dell'aria della colonia {{colonia}}. Prima di accendere lo strumento propone alla classe quattro stime, da fare con pochi numeri e molta attenzione alle unità: quanto rapidamente vibra un legame fra ossigeno e idrogeno, quanto è rigido, dove si sposterebbe la banda con l'acqua pesante, e quante molecole vibrano già per effetto del calore.

## La frequenza di un legame {#frequenza}

Le due bande di stiramento dell'acqua cadono a 3657 e 3756 onde per centimetro. Come valore tipico si può usare 3700. La frequenza si ottiene moltiplicando il numero d'onda per la velocità della luce espressa in centimetri al secondo:
$$\nu=c\,\tilde\nu\approx3\cdot10^{10}\cdot3700\approx1{,}1\cdot10^{14}\ \text{hertz}.$$
Il periodo è di circa nove femtosecondi, nove milionesimi di miliardesimo di secondo. In un secondo un legame compie un numero di oscillazioni paragonabile a quello dei secondi trascorsi in tre milioni e mezzo di anni.

## La rigidità del legame {#rigidita}

Per stimare la costante elastica si tratta lo stiramento come la vibrazione di un idrogeno legato a un ossigeno molto più pesante. La massa ridotta, con 15,995 e 1,008 unità atomiche, vale circa 0,948 unità, appena meno della massa dell'idrogeno. Da $k=\mu\omega^2$, con $\omega=2\pi c\tilde\nu$, si ottiene
$$k\approx0{,}948\cdot1{,}66\cdot10^{-27}\cdot(7{,}0\cdot10^{14})^2\approx7{,}6\cdot10^2\ \text{newton al metro}.$$
Rosolino Landolfi confronta il risultato con le molle del laboratorio, che avevano costanti di pochi newton al metro: il legame è da quaranta a centocinquanta volte più rigido, mentre la massa che vi oscilla è più piccola di oltre $10^{26}$ volte, ed è questa la ragione della frequenza enorme. La stima è approssimata, perché i due legami dell'acqua sono accoppiati e il modo reale coinvolge entrambi, e serve a fissare l'ordine di grandezza.

## Acqua pesante e ossigeno pesante {#isotopi}

Sostituendo l'idrogeno con il deuterio, di massa circa 2,014 unità, la costante elastica resta la stessa, perché la fissano gli elettroni, mentre la massa ridotta sale a circa 1,79 unità. La frequenza scala come l'inverso della radice della massa ridotta, quindi si divide per circa 1,37, e la banda prevista scende verso 2700 onde per centimetro. Lo spostamento è grande perché il deuterio ha massa quasi doppia dell'idrogeno, e l'idrogeno domina la massa ridotta.

Sostituendo invece l'ossigeno 16 con l'ossigeno 18 la massa ridotta passa da 0,948 a 0,955 unità, e la banda scende di appena una dozzina di onde per centimetro. Nazario commenta che un isotopo pesa sulla frequenza in proporzione al peso che ha nella massa ridotta: per i legami con l'idrogeno conta quasi soltanto l'atomo leggero.

## Quanti modi {#modi}

Una molecola d'acqua ha tre nuclei disposti ad angolo, quindi possiede $3\cdot3-6=3$ modi vibrazionali, cioè due stiramenti e un piegamento, quest'ultimo a 1595 onde per centimetro. L'acqua pesante ne ha lo stesso numero, perché il conteggio dipende soltanto dal numero dei nuclei e dalla geometria. Cambia invece la forma dei modi nella molecola mista con un idrogeno e un deuterio: le frequenze dei due legami sono così diverse che l'accoppiamento non riesce più a mescolarli, e ciascuno stiramento resta concentrato su un solo legame. È lo stesso effetto osservato con i carrelli del laboratorio quando le masse diventano molto diverse.

## Quante molecole vibrano già {#popolazioni}

L'ultima stima richiede un'ipotesi che verrà giustificata soltanto con la meccanica quantistica: l'energia di vibrazione di un modo cresce a gradini di $hc\tilde\nu$. All'equilibrio termico la frazione di molecole nel primo gradino rispetto a quelle nel livello più basso è data dal fattore di Boltzmann $e^{-hc\tilde\nu/(k_BT)}$. Conviene esprimere $k_BT/(hc)$ in onde per centimetro: a 21 gradi vale circa 204, a 105 gradi circa 263.

Per uno stiramento a 3700 onde per centimetro l'esponente è circa 18 a 21 gradi e 14 a 105 gradi, e il fattore vale rispettivamente circa $10^{-8}$ e $8\cdot10^{-7}$. Praticamente tutte le molecole stanno nel livello più basso. Per il piegamento a 1595 il fattore passa da circa $4\cdot10^{-4}$ a circa $2\cdot10^{-3}$: anche al centro della sorgente, quindi, soltanto due molecole su mille hanno il piegamento eccitato, sebbene siano più di cinque volte quelle a temperatura ambiente. Per confronto, il piegamento dell'anidride carbonica a 667 onde per centimetro ha un fattore di circa 0,04 a 21 gradi, che va raddoppiato perché i piegamenti sono due: circa sette molecole su cento ne hanno uno eccitato.

Rosolino chiede che cosa succeda quando le molecole eccitate sono così poche. Nazario risponde che lo spettro di assorbimento ne risente poco, perché l'assorbimento fondamentale parte dal livello più basso, dove si trova quasi tutta la popolazione. Le poche molecole già eccitate producono deboli bande aggiuntive, dette calde perché si rafforzano con la temperatura, e il loro peso relativo è proprio il fattore appena stimato. Nel vapore della sorgente quelle del piegamento dell'acqua restano molto deboli, mentre per l'anidride carbonica dell'aria, con un fattore di qualche centesimo, le bande calde vicine a 667 onde per centimetro hanno un peso apprezzabile.

## Lo strumento conferma {#conferma}

Quando Nazario accende lo spettrometro, il vapore raccolto sopra la pozza mostra le bande attese: due stiramenti vicini a 3700 onde per centimetro e il piegamento attorno a 1600, ciascuno con una fitta struttura di righe dovuta alla rotazione delle molecole. Poi Nazario misura una goccia dell'acqua liquida della sorgente, e lo spettro cambia aspetto. Le bande di stiramento si fondono in una sola banda molto larga, spostata verso numeri d'onda più bassi. Nel liquido ogni molecola forma legami a idrogeno con le vicine, che indeboliscono i legami fra ossigeno e idrogeno e li rendono diversi da molecola a molecola. Le stime fatte per la molecola isolata descrivono bene il vapore, e per il liquido servono come punto di partenza.

## Che cosa dicono le stime {#bilancio}

Le quattro stime si reggono su pochi numeri e su un'idea comune: nell'approssimazione armonica ogni modo si comporta come una molla, e la sua frequenza dipende dalla rigidità e dalla massa ridotta. Rosolino nota che il calore della sorgente, così vistoso per chi vi avvicina una mano, cambia pochissimo lo stato vibrazionale delle molecole d'acqua: a quelle frequenze l'energia termica è troppo piccola rispetto al gradino. Le molecole ricevono energia soprattutto come moto di traslazione e di rotazione, mentre le vibrazioni dei legami restano quasi tutte ferme al livello più basso.

::: esercizio Un periodo in femtosecondi [base]
Trova frequenza e periodo di una vibrazione a 1595 onde per centimetro.
>>> soluzione
$\nu\approx3\cdot10^{10}\cdot1595\approx4{,}8\cdot10^{13}$ hertz, periodo circa 21 femtosecondi.
:::

::: esercizio Un fattore di Boltzmann [base]
Calcola il fattore di Boltzmann per un modo a 1000 onde per centimetro a 105 gradi, usando $k_BT/(hc)\approx263$ onde per centimetro.
>>> soluzione
L'esponente è $1000/263\approx3{,}80$ e il fattore $e^{-3{,}80}\approx0{,}022$: circa due molecole su cento nel primo livello eccitato.
:::

::: esercizio La rigidità del monossido [medio]
Il monossido di carbonio vibra a 2143 onde per centimetro, con massa ridotta di circa 6,86 unità atomiche. Stima la costante del legame e confrontala con quella del legame fra ossigeno e idrogeno.
>>> soluzione
$\omega=2\pi\cdot3\cdot10^{10}\cdot2143\approx4{,}04\cdot10^{14}$ al secondo; $k=6{,}86\cdot1{,}66\cdot10^{-27}\cdot1{,}63\cdot10^{29}\approx1{,}9\cdot10^3$ newton al metro, circa due volte e mezza quella del legame fra ossigeno e idrogeno, sebbene la frequenza sia più bassa: la massa ridotta è sette volte maggiore.
:::
