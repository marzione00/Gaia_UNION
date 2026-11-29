---
id: m10
titolo: Il mulino del campo
sottotitolo: Strumento studiato sui resti di una sonda caduta, dall'elettroscopio a foglie d'oro di Abraham Bennet ai sensori rotanti che misurano il campo elettrico dell'aria, sul principio dell'induzione che li fa funzionare, sulla corrente minuscola che producono e sul sensore che il lander europeo Schiaparelli avrebbe dovuto usare su Marte
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: elettrizzazione per strofinio e per induzione; conduttori in equilibrio e schermatura; campo elettrico; legge di Gauss
fonti: Libro della galassia, capitolo «Cariche e campo elettrico», paragrafi «Carica elettrica, forza e campo» e «Attività sperimentale: Mappatura qualitativa di un campo elettrico»; A. Bennet, «A description of a new electrometer», Philosophical Transactions of the Royal Society 77 (1787)
c-qi: 8.854e-12*120*0.01*1e12
c-ip: 8.854e-12*120*0.01*2*pi*50*1e9
---
## La sonda Tova {#sonda}

La Sonda Tova scese sul pianeta molti anni prima della colonia, per studiare l'atmosfera e il suolo vicino al fiordo. Il suo paracadute si aprì bene, ma un colpo di vento la spinse contro una parete di roccia, e la sonda si spense dopo pochi giorni. Il suo braccio meteorologico è ancora in piedi, e in cima porta una scatoletta con un coperchio a spicchi, simile al sensore della stazione meteorologica. Dariusz Wrona vi porta Nicola Barbieri perché è il modo migliore di vedere come è fatto quello strumento: smontandone uno rotto.

Prima di aprire la scatoletta, però, Dariusz tira fuori dallo zaino uno strumento molto più antico, che Nicola ha costruito con un barattolo di vetro e un po' di carta stagnola.

## L'elettroscopio {#elettroscopio}

Nel 1787 il religioso inglese Abraham Bennet descrisse uno strumento semplicissimo per rivelare le cariche: un'asta metallica che entra in un vaso di vetro attraverso un tappo isolante, con un pomello in cima e due sottilissime foglie d'oro appese in fondo. Se si tocca il pomello con un corpo carico, la carica si distribuisce sull'asta e sulle foglie, che, cariche dello stesso segno, si respingono e si aprono a V. Più la carica è grande, più le foglie si aprono.

L'elettroscopio rivela anche le cariche che non lo toccano. Avvicinando al pomello un corpo carico negativamente, gli elettroni liberi dell'asta vengono respinti verso le foglie, che si caricano negativamente e si aprono; il pomello resta positivo. Allontanando il corpo, le cariche tornano al loro posto e le foglie si richiudono. È l'induzione, e permette di sapere che un corpo è carico senza scaricarlo.

Con l'elettroscopio si può anche conoscere il segno di una carica. Se le foglie sono già aperte con una carica negativa nota, un corpo negativo avvicinato al pomello le apre di più, uno positivo le fa richiudere. L'elettroscopio di Nicola, con le foglie di carta stagnola, funziona allo stesso modo, anche se con meno sensibilità.

## Dall'elettroscopio all'elettrometro {#elettrometro}

Un elettroscopio dice se c'è una carica e di che segno è; un elettrometro la misura. Nel corso dell'Ottocento gli strumenti si fecero sempre più precisi: le foglie furono sostituite da aghi sospesi a fili di torsione, poi da sistemi in cui la forza elettrica veniva bilanciata e misurata. Oggi gli elettrometri sono circuiti elettronici capaci di misurare cariche di pochi elettroni, perché un amplificatore moderno può rivelare correnti di miliardesimi di miliardesimi di ampere.

## Il mulino di campo {#mulino}

Dariusz apre la scatoletta della sonda. Sotto il coperchio a spicchi, che è collegato a terra e gira grazie a un piccolo motore, ci sono due lastrine metalliche fisse, isolate, a forma di settore circolare, collegate a un amplificatore. Lo strumento si chiama mulino di campo.

Il principio è l'induzione. Una lastrina esposta al campo elettrico dell'aria si comporta come la superficie di un conduttore: su di essa si raccoglie, per induzione, una carica $Q = \varepsilon_0 E A$, dove $A$ è la sua area. Quando uno spicchio del coperchio rotante passa sopra la lastrina, la scherma dal campo, e la carica indotta torna verso terra attraverso l'amplificatore. Quando lo spicchio si sposta, la lastrina torna esposta e la carica rifluisce. Il coperchio che gira trasforma un campo costante in una corrente alternata, proporzionale al campo.

Con un campo di 120 V/m e una lastrina di dieci centimetri di lato, cioè di un centesimo di metro quadrato, la carica indotta vale circa {{qi|1}} picocoulomb. Se il coperchio la copre e la scopre cinquanta volte al secondo, la corrente ha un'ampiezza di qualche nanoampere, circa {{ip|1}} nA: piccola, ma facilissima da misurare con un amplificatore moderno. Il verso della corrente, rispetto alla posizione del coperchio, dice anche il segno del campo.

## Perché girare {#perche}

Nicola chiede perché non basti una lastrina fissa collegata a un elettrometro. Dariusz risponde che una lastrina fissa misurerebbe la carica indotta una sola volta, quando viene esposta; poi, con le inevitabili piccole perdite di carica verso l'aria e lungo i supporti, la misura deriverebbe lentamente. Il coperchio rotante rinnova la misura cinquanta volte al secondo, e l'amplificatore guarda soltanto la parte alternata della corrente, ignorando le derive lente. È un trucco che si usa in molti strumenti: trasformare una grandezza costante in una che oscilla, per misurarla meglio.

C'è anche un problema di schermatura. Il mulino misura il campo nel punto in cui si trova, e il braccio della sonda, la sonda stessa e il suolo vicino modificano il campo intorno a loro: lo concentrano sulle punte, lo indeboliscono vicino alle superfici piane. Per questo i mulini di campo vanno tarati sul posto, confrontandoli con un campo noto, e montati in punti lontani dagli spigoli.

## Un sensore su Marte {#marte}

Nel 2016 il lander europeo Schiaparelli, della missione ExoMars, portava fra i suoi strumenti un piccolo sensore del campo elettrico, pensato per misurare per la prima volta i campi dell'atmosfera marziana durante le tempeste di polvere, quando i granelli che si urtano si caricano come un nastro strofinato. Il 19 ottobre 2016, durante la discesa, un errore nel software di navigazione fece sganciare il paracadute troppo presto, e il lander si schiantò al suolo. I campi elettrici di Marte restano in gran parte da misurare.

## Riassunto {#riassunto}

L'elettroscopio a foglie d'oro di Bennet, del 1787, rivela le cariche con la repulsione di due foglie cariche dello stesso segno, e funziona anche per induzione, senza contatto; permette di conoscere il segno di una carica confrontandola con una nota. Gli elettrometri, dagli aghi di torsione ai circuiti moderni, misurano la carica. Il mulino di campo misura il campo elettrico dell'aria con lastrine che, esposte e schermate a turno da un coperchio rotante, ricevono per induzione una carica $\varepsilon_0 E A$ e producono una corrente alternata proporzionale al campo. Lo strumento va tarato sul posto, perché le strutture vicine modificano il campo. Un sensore simile volava sul lander Schiaparelli, che si schiantò su Marte nel 2016.

## Domande di controllo {#controllo}

::: esercizio Le foglie che si richiudono [base]
Le foglie di un elettroscopio sono aperte con una carica positiva. Avvicinando una bacchetta, le foglie si richiudono un poco. Quale segno ha la bacchetta?
>>> soluzione
Negativo: la bacchetta respinge elettroni dal pomello verso le foglie, che perdono parte della loro carica positiva netta e si avvicinano.
:::

::: esercizio La lastrina più grande [medio]
Se l'area della lastrina del mulino raddoppia, come cambia la corrente prodotta, a parità di campo e di velocità di rotazione?
>>> soluzione
Raddoppia, perché la carica indotta è proporzionale all'area.
:::

::: esercizio Il campo che cambia segno [medio]
Durante una tempesta il campo elettrico dell'aria cambia verso. Come se ne accorge il mulino di campo?
>>> soluzione
La carica indotta sulla lastrina cambia segno, e la corrente alternata si sposta di mezzo periodo rispetto alla posizione del coperchio: l'amplificatore confronta la fase della corrente con la rotazione e ricava il segno del campo.
:::
