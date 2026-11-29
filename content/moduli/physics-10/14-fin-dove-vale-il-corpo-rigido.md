---
id: m14
titolo: Fin dove vale il corpo rigido
sottotitolo: I limiti del modello usato nei moduli del pianeta, studiati accanto al relitto di una sonda che girava male: corpi che si deformano, assi che oscillano, pianeti frenati dalle maree e un momento angolare che nessuna trottola possiede
tipo: limiti
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: corpo rigido; momento angolare; conservazione del momento angolare; momento d'inerzia; energia cinetica di rotazione; rotazione del pianeta; giroscopi e precessione
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafi «Cinematica angolare e corpi rigidi» e «Conservazione del momento angolare»; R. N. Bracewell, O. K. Garriott, «Rotation of artificial Earth satellites», Nature 182 (1958), 760; P. W. Likins, Effects of Energy Dissipation on the Free Body Motions of Spacecraft, JPL Technical Report 32-860 (1966); F. R. Stephenson, L. V. Morrison, C. Y. Hohenkerk, «Measurement of the Earth's rotation: 720 BC to AD 2015», Proceedings of the Royal Society A 472 (2016), 20160404; J. O. Dickey e altri, «Lunar Laser Ranging: a continuing legacy of the Apollo program», Science 265 (1994), 482
c-lh: 0.5*0.15*0.035^2*120/1.0546e-34/1e32
---
## Il relitto della sonda {#sonda}

Nel deserto di dune a ovest di {{colonia}} giace il relitto di una sonda atmosferica lanciata dai primi coloni per studiare i venti d'alta quota. È un cilindro lungo e sottile, con quattro antenne flessibili che sporgevano dal corpo come fruste. Secondo i quaderni del gruppo che la costruì, la sonda doveva girare attorno al proprio asse lungo, per restare stabile come una trottola. Poche ore dopo il lancio, invece, cominciò a ruotare di traverso, con le estremità che descrivevano cerchi, e la sua antenna smise di puntare verso la colonia. Ravi Menon ha letto i quaderni e vuole capire che cosa non tornava nei conti. La risposta porta ai limiti del modello usato in tutti i moduli del pianeta, il corpo rigido che ruota attorno a un asse fisso.

## Il modello e le sue ipotesi {#ipotesi}

Il modello suppone tre cose. Il corpo è rigido: le distanze fra i suoi pezzi non cambiano. L'asse di rotazione è fisso, oppure il momento angolare è parallelo alla velocità angolare. Le grandezze in gioco sono così grandi rispetto alla scala atomica che la fisica classica basta. Ciascuna ipotesi ha un dominio di validità, e la sonda ha violato la prima.

## Corpi che si deformano {#deformano}

Per un corpo che ruota attorno a un asse con momento d'inerzia $I$, l'energia cinetica si può scrivere in funzione del momento angolare,

$$ K = \frac{L^2}{2I} . $$

Un corpo che ruota liberamente nello spazio conserva il momento angolare, perché nessun momento esterno agisce su di esso. Se però è un poco deformabile, come la sonda con le sue antenne flessibili, ogni piccola oscillazione delle parti mobili dissipa energia in calore. A momento angolare costante, l'energia può diminuire soltanto se il momento d'inerzia attorno all'asse di rotazione aumenta. Il corpo scivola lentamente verso la rotazione attorno all'asse di momento d'inerzia massimo, quello che, per un cilindro lungo, è perpendicolare all'asse lungo. La sonda, partita girando attorno all'asse di momento d'inerzia minimo, si è ribaltata.

Sulla Terra la stessa sorte toccò nel 1958 a Explorer 1, il primo satellite degli Stati Uniti: un cilindro lungo e sottile con quattro antenne a frusta, messo in rotazione attorno al proprio asse lungo, che poco dopo il lancio passò a una rotazione di traverso. Il radioastronomo Ronald Bracewell e Owen Garriott spiegarono il fenomeno in un articolo su Nature lo stesso anno, e gli ingegneri del Jet Propulsion Laboratory ne trassero la regola che da allora guida il progetto dei satelliti stabilizzati per rotazione: un corpo che dissipa energia può girare stabilmente soltanto attorno all'asse di momento d'inerzia massimo.

## Assi che oscillano {#assi}

La seconda ipotesi cade per i corpi senza simmetria rispetto all'asse. In un corpo qualsiasi il momento angolare e la velocità angolare puntano in direzioni diverse, e il legame fra i due vettori è dato dal tensore d'inerzia, una tabella di nove numeri che sostituisce il singolo momento d'inerzia. Esistono sempre tre direzioni perpendicolari, gli assi principali, attorno alle quali i due vettori sono paralleli. Se un corpo ruota attorno a un asse fisso diverso da un asse principale, il momento angolare gira con il corpo, e per farlo girare serve un momento che i cuscinetti devono fornire a ogni giro. È il motivo per cui le ruote di un'automobile vanno equilibrate con piccoli pesi: una ruota squilibrata scuote il volante, perché il suo asse di rotazione è leggermente diverso da un asse principale.

## Pianeti frenati {#maree}

Anche un pianeta si deforma. La gravità della Luna solleva sulla Terra due rigonfiamenti di marea, che la rotazione terrestre trascina un poco avanti rispetto alla direzione della Luna. La Luna tira il rigonfiamento più vicino all'indietro, e questo momento rallenta la rotazione della Terra. Il momento angolare totale del sistema si conserva: quello che la Terra perde nella rotazione, la Luna lo guadagna nel moto orbitale, e si allontana. Le misure con i laser puntati sui riflettori lasciati dalle missioni Apollo mostrano che la distanza media della Luna cresce di circa 3,8 cm all'anno. Il calcolo basato sulle maree prevede un allungamento del giorno di circa 2,3 millesimi di secondo al secolo; le registrazioni di eclissi antiche, analizzate da Stephenson, Morrison e Hohenkerk nel 2016, indicano un allungamento medio di circa 1,8 millesimi di secondo al secolo negli ultimi ventisette secoli, perché altri effetti, come il lento sollevamento della crosta liberata dai ghiacci, accelerano un poco la rotazione.

La Luna, più piccola, ha già completato questo processo: le maree sollevate dalla Terra l'hanno frenata fino a farla ruotare su se stessa nello stesso tempo in cui gira attorno alla Terra, e per questo mostra sempre la stessa faccia. Su un pianeta senza una grande luna vicina, le maree sono dovute quasi soltanto alla stella, e il freno sulla rotazione è molto più debole.

## Un momento angolare senza rotazione {#spin}

La terza ipotesi cade alla scala atomica. Il momento angolare delle particelle è quantizzato: le sue componenti assumono soltanto multipli della costante di Planck ridotta, $\hbar \approx 1{,}05 \times 10^{-34}$ J·s, o di sua metà. L'elettrone possiede un momento angolare intrinseco, lo spin, pari a $\hbar/2$, estraneo alla rotazione di un corpo rigido: un elettrone immaginato come una sferetta in rotazione dovrebbe avere la superficie più veloce della luce per produrlo. Per i corpi macroscopici la quantizzazione è invisibile. La trottola di Ravi ha un momento angolare pari a circa {{lh|1}} × 10³² volte $\hbar$, e i salti fra un valore e l'altro sono troppo piccoli per essere osservati.

## Che cosa resta valido {#valido}

Fuori dal dominio del corpo rigido cambiano gli strumenti di calcolo: il tensore d'inerzia, le equazioni dei corpi deformabili, la meccanica quantistica. La conservazione del momento angolare, invece, vale in tutti i casi visti: nella sonda che si ribalta, nel pianeta frenato dalle maree, negli atomi. È una delle leggi più generali della fisica, legata al fatto che lo spazio ha le stesse proprietà in tutte le direzioni.

## Domande di controllo {#controllo}

::: esercizio L'energia a momento angolare costante [base]
Un corpo libero passa, conservando il momento angolare, da una rotazione attorno a un asse con momento d'inerzia 2 kg·m² a una rotazione attorno a un asse con momento d'inerzia 5 kg·m². Che frazione dell'energia cinetica conserva?
>>> soluzione
$K = L^2/(2I)$: a parità di $L$, l'energia passa da $L^2/4$ a $L^2/10$, cioè ai due quinti.
:::

::: esercizio La Luna in un secolo [medio]
Di quanto si allontana la Luna in un secolo, al ritmo misurato con i laser?
>>> soluzione
Circa $3{,}8 \times 100 = 380$ cm, poco meno di quattro metri.
:::

::: esercizio La sonda progettata bene [avanzato]
Come avrebbero dovuto progettare la sonda i coloni perché la rotazione fosse stabile anche con le antenne flessibili?
>>> soluzione
Facendola ruotare attorno all'asse di momento d'inerzia massimo: per esempio con una forma a disco, più larga che lunga, oppure eliminando la dissipazione nelle antenne e controllando l'assetto con piccoli razzi.
:::
