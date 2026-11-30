---
id: m01
titolo: Le linee che escono
sottotitolo: Capitolo di campo nella scuola del borgo, dove una sfera metallica caricata da una macchina elettrostatica fa rizzare i capelli e un misuratore di campo legge il campo elettrico in ogni punto della stanza, per capire che cos'è il flusso di un campo attraverso una superficie, perché il flusso attraverso una superficie chiusa dipende soltanto dalla carica racchiusa e come da questa idea si ritrova la legge di Coulomb
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: flusso di un campo; legge di Gauss; circuito elettrico globale
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafi «Prima di cominciare», «Il flusso di un campo», «La legge di Gauss» ed «Errori frequenti»
c-sg: 8.854e-12*120*1e9
c-qt: 8.854e-12*120*4*pi*(R*1000)^2/1e5
---
## La sfera e i capelli {#sfera}

Nella scuola di {{colonia}}, Lucía Ibarra ha portato una vecchia macchina elettrostatica: un nastro di gomma che, girando, porta cariche su una sfera metallica cava grande come un pallone. Viola Sartirana appoggia la mano sulla sfera prima che la macchina parta, e dopo pochi secondi i suoi capelli si sollevano e si allargano a raggiera. Lucía le spiega che la sfera e il suo corpo si sono caricati della stessa carica, e che ogni capello, carico come gli altri, si allontana dai vicini. Poi accende un piccolo strumento con un'elica dentata, un misuratore di campo, e lo porta in giro per la stanza: vicino alla sfera legge decine di migliaia di volt al metro, a due metri poche centinaia. Il campo elettrico riempie tutto lo spazio intorno alla sfera, e cala allontanandosi.

## Linee di campo {#linee}

Per rappresentare un campo, i fisici disegnano le sue linee: curve che in ogni punto hanno la direzione del campo, e sono tanto più fitte quanto più il campo è intenso. Le linee del campo di una carica positiva isolata partono dalla carica e si allontanano in tutte le direzioni, come i raggi di un riccio; quelle di una carica negativa vi arrivano da tutte le direzioni. Per una sfera carica in modo uniforme le linee escono dalla superficie dritte, perpendicolari a essa, e si diradano allontanandosi: a distanza doppia lo stesso numero di linee attraversa una sfera di area quattro volte maggiore, e il campo è quattro volte più debole. È la legge dell'inverso del quadrato vista con le linee.

## Il flusso {#flusso}

Lucía chiede a Viola di immaginare un anello tenuto davanti a un getto d'acqua. La quantità d'acqua che attraversa l'anello ogni secondo dipende dalla velocità dell'acqua, dall'area dell'anello e dal suo orientamento: è massima quando l'anello è perpendicolare al getto, nulla quando è parallelo, intermedia negli altri casi. Il flusso di un campo attraverso una superficie generalizza questa idea. Per una superficie piana di area $A$ in un campo uniforme $\vec E$ il flusso vale

$$\Phi = EA\cos\theta,$$

con $\theta$ angolo fra la direzione del campo e la perpendicolare alla superficie. In termini di linee, il flusso conta quante linee attraversano la superficie. Per una superficie curva o un campo non uniforme si divide la superficie in tanti pezzetti piccoli, quasi piani, e si sommano i flussi di ciascuno.

## Superfici chiuse {#chiuse}

Le cose diventano interessanti con le superfici chiuse, che racchiudono un volume, come la superficie di una sfera, di un cubo o di un sacchetto. Per convenzione la perpendicolare si prende rivolta verso l'esterno, e il flusso si conta positivo dove le linee escono e negativo dove entrano. Lucía disegna alla lavagna due sacchetti immaginari vicino a una carica positiva. Il primo racchiude la carica: tutte le sue linee lo attraversano uscendo, e il flusso è positivo. Il secondo sta accanto alla carica senza contenerla: le linee che entrano da una parte escono dall'altra, e il flusso totale è nullo, anche se il sacchetto è attraversato da un campo intenso.

## La legge di Gauss {#gauss}

Per una carica puntiforme $q$ al centro di una sfera di raggio $r$, il campo sulla sfera vale $q/(4\pi\varepsilon_0 r^2)$ ed è perpendicolare alla superficie in ogni punto. Il flusso è il campo moltiplicato per l'area della sfera:

$$\Phi = \frac{q}{4\pi\varepsilon_0 r^2}\cdot 4\pi r^2 = \frac{q}{\varepsilon_0}.$$

Il raggio è sparito: l'area cresce come $r^2$ esattamente quanto il campo decresce. Viola nota che il risultato resta lo stesso qualunque sfera si scelga, e Lucía aggiunge che resta lo stesso anche per superfici di forma diversa: una superficie chiusa qualunque, deformata come si vuole, purché racchiuda la carica, è attraversata da tutte le sue linee, e il flusso è sempre $q/\varepsilon_0$. Sommando i contributi di molte cariche si ottiene la legge di Gauss, dal nome del matematico tedesco Carl Friedrich Gauss: il flusso del campo elettrico attraverso una superficie chiusa qualsiasi è uguale alla carica totale racchiusa divisa per $\varepsilon_0$,

$$\varepsilon_0\oint \vec E \cdot d\vec A = q_{\text{int}},$$

dove $\varepsilon_0 = 8{,}854 \times 10^{-12}$ coulomb al quadrato per newton e per metro quadrato è la costante dielettrica del vuoto. Le cariche esterne alla superficie contribuiscono con flusso nullo, perché le loro linee entrano ed escono.

## Perché la forma non conta {#forma}

Viola vuole capire meglio perché una superficie deformata dia lo stesso flusso di una sfera. Lucía le propone di immaginare un cono sottile con la punta sulla carica, che taglia la superficie in un piccolo pezzo. Se il pezzo si trova al doppio della distanza, il cono lo taglia con un'area quattro volte maggiore, ma il campo lì è quattro volte più debole, e il prodotto resta lo stesso. Se il pezzo è inclinato rispetto al campo, la sua area è più grande di quella della sezione del cono, ma il fattore $\cos\theta$ la riduce esattamente alla sezione. Ogni cono porta quindi lo stesso flusso, qualunque sia la forma della superficie che lo taglia, e la somma su tutti i coni che riempiono lo spazio intorno alla carica dà sempre $q/\varepsilon_0$. Se la carica sta fuori dalla superficie, ogni cono la taglia due volte, una volta entrando e una uscendo, con flussi uguali e opposti, e il totale è nullo. Il ragionamento funziona soltanto perché il campo cala esattamente come l'inverso del quadrato della distanza: con qualunque altra legge il flusso dipenderebbe dalla forma.

## Da Gauss a Coulomb {#coulomb}

La legge di Gauss contiene la stessa fisica della legge di Coulomb, e Lucía mostra a Viola come ritrovarla. Per una carica puntiforme la simmetria impone che il campo sia radiale e uguale in tutti i punti alla stessa distanza. Su una sfera gaussiana di raggio $r$ il flusso vale quindi $E \cdot 4\pi r^2$, e la legge di Gauss dà

$$E = \frac{q}{4\pi\varepsilon_0 r^2}.$$

Una carica $q'$ posta a quella distanza sente la forza $q'E$, che è la legge di Coulomb. La legge di Gauss, però, diventa uno strumento potente quando le cariche sono distribuite con una simmetria: sceglie una superficie su cui il campo è costante, e il campo si ricava con una divisione invece che con una somma di infiniti contributi.

## Linee che nascono e muoiono {#nascono}

Una conseguenza della legge riguarda le linee di campo. Una superficie chiusa priva di cariche ha flusso nullo: tante linee entrano, tante escono. Le linee del campo elettrico possono quindi nascere soltanto sulle cariche positive e finire soltanto sulle negative, e nello spazio vuoto fra le cariche proseguono senza interrompersi. Viola osserva il disegno della sfera carica e chiede dove finiscano le linee che escono dalla sfera. Lucía le indica il pavimento, le pareti, i mobili, il suo stesso corpo: sulle superfici della stanza si accumulano cariche negative indotte, e lì le linee terminano.

## Dentro la sfera {#dentro}

Prima di uscire, Lucía fa una prova che anticipa molte lezioni successive. Infila il misuratore di campo, legato a un'asta isolante, attraverso un'apertura della sfera cava della macchina elettrostatica, mentre la macchina gira e la sfera si carica. All'esterno lo strumento legge decine di migliaia di volt al metro; dentro la sfera, la lettura scende quasi a zero. Viola si stupisce, e Lucía la invita a usare la legge appena imparata: una superficie gaussiana sferica tracciata dentro la sfera cava, senza cariche al suo interno, ha flusso nullo, e per la simmetria il campo deve essere nullo in ogni suo punto. Tutta la carica sta sulla superficie esterna della sfera, e le sue linee escono verso l'esterno. È il principio della gabbia di Faraday, che protegge chi sta dentro un guscio di metallo.

## Il campo dell'aria serena {#aria}

Lucía porta Viola sulla terrazza della scuola e accende il misuratore di campo all'aperto. In una giornata serena lo strumento legge circa 120 volt al metro, con il campo diretto verso il basso. La legge di Gauss dice subito che cosa significa. Una scatola piatta immaginaria, con una faccia appena sotto la superficie del suolo, dove il campo è nullo, e una faccia appena sopra, dove vale $E$, racchiude la carica del suolo in quel tratto. Il flusso è $-EA$, e la carica vale $q = -\varepsilon_0 EA$: il suolo porta una densità di carica negativa di circa {{sg|2}} miliardesimi di coulomb per metro quadrato. Moltiplicando per la superficie del pianeta si ottiene una carica totale di circa {{qt|1}} × 10⁵ coulomb, negativa. Sotto una nube temporalesca, invece, lo stesso strumento legge migliaia di volt al metro, spesso con il verso rovesciato, perché la base della nube è carica negativamente e richiama sul suolo sottostante cariche positive. Il suolo e l'alta atmosfera, carica positivamente, formano un enorme condensatore sferico, che i temporali del pianeta tengono carico.

## Riassunto {#riassunto}

Il campo elettrico si rappresenta con linee, fitte dove il campo è intenso. Il flusso attraverso una superficie piana vale $EA\cos\theta$ e conta le linee che la attraversano; per una superficie chiusa si prende positivo dove le linee escono. Per una carica puntiforme il flusso attraverso una sfera vale $q/\varepsilon_0$ qualunque sia il raggio, e lo stesso vale per qualunque superficie chiusa che racchiuda la carica: è la legge di Gauss, $\varepsilon_0\oint\vec E\cdot d\vec A = q_{\text{int}}$, con flusso nullo per le cariche esterne. Con la simmetria la legge ridà la legge di Coulomb. Le linee nascono sulle cariche positive e muoiono sulle negative. Il campo di bel tempo, circa 120 V/m, rivela con la legge di Gauss la carica negativa del suolo del pianeta.

## Domande di controllo {#controllo}

::: esercizio L'anello inclinato [base]
Un anello di 0,20 m² sta in un campo uniforme di 500 V/m, con la perpendicolare inclinata di 60° rispetto al campo. Quanto vale il flusso?
>>> soluzione
$\Phi = 500 \times 0{,}20 \times \cos 60° = 50$ V·m.
:::

::: esercizio Il cubo con la carica [medio]
Una carica di 2,0 nC sta al centro di un cubo. Quanto vale il flusso attraverso tutto il cubo, e attraverso una sola faccia?
>>> soluzione
Il flusso totale vale $q/\varepsilon_0 = 2{,}0 \times 10^{-9}/8{,}854 \times 10^{-12} \approx 226$ V·m; per simmetria ogni faccia ne riceve un sesto, circa 38 V·m.
:::

::: esercizio Il campo della sfera [avanzato]
La sfera della macchina elettrostatica ha un raggio di 15 cm e porta una carica di 0,50 µC. Quanto vale il campo sulla sua superficie e a 2,0 m dal centro?
>>> soluzione
Sulla superficie $E = q/(4\pi\varepsilon_0 R^2) \approx 8{,}99 \times 10^{9} \times 5{,}0 \times 10^{-7}/0{,}0225 \approx 2{,}0 \times 10^{5}$ V/m; a 2,0 m circa $8{,}99 \times 10^{9} \times 5{,}0 \times 10^{-7}/4{,}0 \approx 1{,}1 \times 10^{3}$ V/m.
:::
