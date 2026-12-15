---
id: m13
titolo: La corona di Gerone e la bilancetta di Galileo
sottotitolo: Il racconto di Vitruvio, i suoi problemi di misura e la soluzione proposta da un giovane Galileo
tipo: scoperta
livello: base
minuti: 30
luogo: sito:rovine
concetti: principio di Archimede; definizione di densità; densità dei miscugli; misura della densità di solidi e liquidi; incertezza e cifre significative
fonti: Vitruvio, De architectura, libro IX, proemio, paragrafi 9-12; G. Galilei, La bilancetta (1586), in Le Opere di Galileo Galilei, Edizione Nazionale, volume I, Barbèra, Firenze, 1890; C. Rorres, The Golden Crown, pagine sull'opera di Archimede del Courant Institute of Mathematical Sciences, New York University
c-vg: 1000/19.32
c-vc: 800/19.32+200/10.49
c-dv: vc-vg
c-dh: dv/(pi*10^2)*10
c-rc: 1000/vc
---
## Un racconto di due secoli dopo {#racconto}

Fra le rovine di un vecchio insediamento minerario abbandonato vicino a {{colonia}}, Agnese Corvino ha portato la classe a vedere i resti di un laboratorio di saggio, dove i primi cercatori controllavano i metalli estratti. Sulla parete c'è ancora una scritta tracciata a mano da qualcuno di loro: «Eureka». È l'occasione per raccontare la storia più famosa della densità, e per verificare se regge alla prova dei numeri.

La storia ci arriva da Marco Vitruvio Pollione, architetto romano che scrisse il *De architectura* nel primo secolo prima di Cristo, quasi duecento anni dopo la morte di Archimede. Nel proemio del nono libro Vitruvio racconta che Gerone, re di Siracusa, aveva affidato a un artigiano una quantità d'oro pesata con cura per farne una corona votiva. La corona consegnata aveva il peso giusto, ma il re sospettava che l'artigiano avesse sostituito una parte dell'oro con argento. Chiese ad Archimede di scoprire la verità senza danneggiare l'offerta. Archimede, entrando in una vasca da bagno piena, si accorse che l'acqua traboccava in proporzione al volume del suo corpo immerso, e corse a casa gridando «Eureka», ho trovato.

Secondo Vitruvio, Archimede prese allora una massa d'oro e una d'argento, ciascuna uguale a quella della corona, e le immerse una alla volta in un vaso pieno fino all'orlo, misurando l'acqua che bisognava aggiungere per riempirlo di nuovo. L'argento faceva traboccare più acqua dell'oro, perché a parità di peso occupa più volume. La corona fece traboccare più acqua della massa d'oro: conteneva argento, e l'artigiano fu scoperto.

## Che cosa sappiamo davvero {#fonti}

Il racconto ha diversi problemi storici. Vitruvio scrive molto tempo dopo i fatti e non cita la sua fonte. Nelle opere di Archimede che ci sono giunte, compreso il trattato *Sui corpi galleggianti*, la corona è assente. La scena del bagno ha tutta l'aria di un aneddoto costruito per rendere memorabile una scoperta. Gli storici considerano possibile che Archimede abbia davvero verificato una corona per Gerone, e incerto il modo in cui lo fece. Il racconto, però, ha un merito indiscutibile: pone un problema di misura preciso, che si può controllare con i numeri.

## La prova dei numeri {#numeri}

Si supponga che la corona abbia una massa di un chilogrammo, e che l'artigiano abbia sostituito duecento grammi d'oro con duecento grammi d'argento. L'oro ha una densità di 19,32 grammi per centimetro cubo, l'argento di 10,49. Una corona d'oro puro occuperebbe {{vg|2}} centimetri cubi; la corona truccata ne occupa

$$V = \frac{800}{19{,}32} + \frac{200}{10{,}49} \approx {{vc|2}}\un{cm^3} ,$$

con una densità media di {{rc|2}} grammi per centimetro cubo. La differenza di volume è di {{dv|2}} centimetri cubi, poco più di un cucchiaino.

Una corona ha un diametro di circa venti centimetri, e il vaso in cui immergerla deve avere almeno quella larghezza. In un vaso con un'apertura di venti centimetri di diametro, una differenza di {{dv|1}} centimetri cubi d'acqua corrisponde a un dislivello di circa {{dh|2}} millimetri. Misurare un dislivello di questo ordine sull'orlo di un vaso pieno, dove la tensione superficiale fa sporgere l'acqua in una calotta convessa e dove qualche goccia resta sulla corona estratta, è un'impresa disperata. Il metodo descritto da Vitruvio è corretto nel principio e quasi inutilizzabile nella pratica.

## La bilancetta {#bilancetta}

Nel 1586 un Galileo ventiduenne arrivò alla stessa conclusione e scrisse un breve trattato, *La bilancetta*, rimasto manoscritto e pubblicato dopo la sua morte. Galileo trovava il metodo del vaso traboccante grossolano, indegno di Archimede, e proponeva di ricostruire il procedimento che Archimede avrebbe dovuto seguire usando il principio che porta il suo nome. La sua bilancetta è una bilancia idrostatica: si appende la corona a un braccio e la si equilibra in aria con un contrappeso d'oro puro di uguale massa; poi si immergono entrambi in acqua. La corona, che ha più volume, riceve una spinta maggiore, e la bilancia si inclina dalla parte dell'oro.

I numeri spiegano perché il metodo di Galileo funziona. In acqua la corona truccata perde il peso di circa {{vc|1}} grammi d'acqua, il contrappeso d'oro di circa {{vg|1}}. La differenza, circa {{dv|1}} grammi, sbilancia una buona bilancia in modo evidente: una bilancia da orafo del Cinquecento apprezzava facilmente differenze di una frazione di grammo. Il metodo trasforma una differenza di volume, piccola e difficile da vedere, in una differenza di forza, che la bilancia amplifica. Galileo aggiunse al braccio della sua bilancia un filo avvolto a spirale, con spire di diametro costante, per misurare la posizione del contrappeso contando le spire: un modo ingegnoso per ottenere letture riproducibili.

## Che cosa insegna la storia {#lezione}

La storia della corona riassume tre idee del capitolo sulla densità. La prima è che la densità riconosce una sostanza senza distruggerla: a parità di massa, un volume maggiore tradisce un materiale meno denso. La seconda è che una lega ha una densità intermedia fra quelle dei componenti, calcolabile, per l'oro e l'argento, con la regola dei volumi additivi. La terza riguarda la misura: due metodi fondati sullo stesso principio possono avere sensibilità molto diverse, e la scelta del metodo conta quanto il principio. Il passaggio dal vaso traboccante alla bilancetta è un esempio precoce di un'idea che oggi guida tutta la metrologia, la conversione di una grandezza difficile da misurare in una più facile.

## Domande di controllo {#controllo}

::: esercizio Un artigiano più prudente [base]
Se l'artigiano avesse sostituito soltanto 50 grammi d'oro con argento, quale differenza di volume avrebbe dovuto rivelare Archimede?
>>> soluzione
La differenza di volume è proporzionale alla massa sostituita: $50 \times (1/10{,}49 - 1/19{,}32) \approx 2{,}2$ centimetri cubi, un quarto di quella calcolata per 200 grammi. Con il vaso traboccante sarebbe invisibile; con la bilancetta corrisponde a una differenza di circa 2,2 grammi, ancora misurabile.
:::

::: esercizio Il vaso più stretto [medio]
Perché un vaso più stretto renderebbe più visibile il dislivello? Si può usare un vaso stretto per la corona?
>>> soluzione
A parità di volume d'acqua spostata, il dislivello è inversamente proporzionale alla sezione del vaso. Un vaso stretto amplificherebbe la differenza, ma la corona, larga una ventina di centimetri, resterebbe fuori dall'imboccatura. È il limite geometrico che la bilancia aggira.
:::
