---
id: m09
titolo: Da dove viene l'equazione di Clausius e Clapeyron
sottotitolo: In un avamposto abbandonato di {{pianeta}}, Mariam Tchelidze ricava passo per passo, sulla lavagna rimasta appesa al muro, l'equazione di Clapeyron per una linea di equilibrio e la sua forma approssimata per la tensione di vapore, controllando ogni ipotesi con i numeri
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: equazione di Clausius e Clapeyron; evaporazione e tensione di vapore; calore latente; diagramma di stato dell'acqua; ordini di grandezza
fonti: B. P. É. Clapeyron, Mémoire sur la puissance motrice de la chaleur, Journal de l'École Polytechnique 14 (1834) 153-190; R. Clausius, Über die bewegende Kraft der Wärme, Annalen der Physik 155 (1850) 368-397 e 500-524; P. Atkins, J. de Paula, J. Keeler, Atkins' Physical Chemistry, 11ª edizione, Oxford University Press, 2018, paragrafo 4B; Libro della galassia, capitolo «Stati della materia e transizioni», sezione «L'equazione di Clausius e Clapeyron»
---
## Il riparo {#riparo}

Una tempesta di polvere sorprende Mariam Tchelidze e Kaito Shimizu sulla strada del ritorno, e i due si riparano in un avamposto abbandonato, una cupola pressurizzata usata nei primi anni della colonia e poi lasciata vuota. Sulla parete è rimasta una lavagna bianca. Kaito, che il giorno dopo deve spiegare l'equazione di Clausius e Clapeyron, confessa di averla sempre usata senza sapere da dove venga. Mariam prende un pennarello.

## Il punto di partenza {#partenza}

Due stati di una sostanza, per esempio liquido e vapore, sono in equilibrio quando una mole può passare dall'uno all'altro senza che nulla cambi: quando hanno la stessa energia libera molare, o energia di Gibbs. Per ciascuno stato, un piccolo cambiamento di pressione e di temperatura cambia l'energia di Gibbs molare secondo la relazione

$$dG = V\,dP - S\,dT ,$$

dove $V$ è il volume molare e $S$ l'entropia molare. L'energia di Gibbs cresce con la pressione, tanto più quanto più grande è il volume, e diminuisce con la temperatura, tanto più quanto più grande è l'entropia.

## Restare sulla linea {#linea}

Se si cambiano pressione e temperatura in modo da restare sulla linea di equilibrio, le energie di Gibbs dei due stati devono restare uguali, e quindi cambiare della stessa quantità:

$$V_\alpha\,dP - S_\alpha\,dT = V_\beta\,dP - S_\beta\,dT .$$

Raccogliendo i termini,

$$\frac{dP}{dT} = \frac{S_\beta - S_\alpha}{V_\beta - V_\alpha} = \frac{\Delta S}{\Delta V} .$$

All'equilibrio il passaggio avviene a temperatura costante e l'entropia del passaggio vale $\Delta S = \Delta H/T$. Ne segue l'equazione di Clapeyron, pubblicata da Émile Clapeyron nel 1834:

$$\frac{dP}{dT} = \frac{\Delta H}{T\,\Delta V} .$$

È esatta, e vale per ogni linea del diagramma di stato: fusione, vaporizzazione, sublimazione.

## Due approssimazioni per il vapore {#approssimazioni}

Per la vaporizzazione Mariam introduce due approssimazioni, che Rudolf Clausius usò nel 1850. La prima: il volume del liquido è trascurabile rispetto a quello del vapore, quindi $\Delta V \approx V_{\mathrm{vap}}$. La seconda: il vapore si comporta come un gas ideale, quindi $V_{\mathrm{vap}} = RT/P$. Sostituendo,

$$\frac{dP}{dT} = \frac{P\,\Delta H}{R\,T^2} , \qquad \text{cioè} \qquad \frac{d\ln P}{dT} = \frac{\Delta H}{R\,T^2} .$$

## L'integrazione {#integrazione}

Se l'entalpia di vaporizzazione è costante nell'intervallo considerato, la relazione si integra facilmente, perché la derivata di $-1/T$ è $1/T^2$:

$$\ln P = -\frac{\Delta H}{R}\,\frac{1}{T} + C .$$

Scritta fra due temperature, è la forma usata nei problemi:

$$\ln\frac{P_2}{P_1} = -\frac{\Delta H}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) .$$

Il grafico del logaritmo della pressione in funzione dell'inverso della temperatura è una retta, con pendenza $-\Delta H/R$: è la retta che la sonda della pianura usa per le sue tabelle.

## Controllare le ipotesi {#controllo}

Kaito chiede quanto siano buone le approssimazioni. Mariam fa i conti per l'acqua a cento gradi. Una mole di liquido occupa 18,8 millilitri, una di vapore 30,6 litri: trascurare il liquido sbaglia di sei centesimi di punto percentuale. Il vapore saturo a cento gradi ha un fattore di compressibilità di circa 0,985: l'ipotesi del gas ideale sbaglia dell'uno e mezzo per cento. L'entalpia di vaporizzazione vale 45,0 kilojoule per mole a zero gradi e 40,7 a cento: su intervalli di qualche decina di gradi cambia di pochi per cento. Su intervalli larghi conviene usare il valore medio dell'intervallo.

Con i numeri dell'acqua a cento gradi, la pendenza della curva della tensione di vapore vale

$$\frac{dP}{dT} = \frac{101\,325 \times 40\,660}{8{,}314 \times 373{,}15^2} \approx 3560\ \text{Pa/K} .$$

Le tabelle danno 3620: l'approssimazione sbaglia di meno del due per cento, in accordo con le stime delle due ipotesi.

## Perché per la fusione serve la forma esatta {#fusione}

Per la fusione nessuna delle due approssimazioni vale: solido e liquido hanno volumi molari quasi uguali, e nessuno dei due è un gas. Si usa quindi l'equazione di Clapeyron esatta. Per il ghiaccio la variazione di volume è negativa, e la pendenza della curva di fusione risulta di circa $-135$ bar per grado. Le due equazioni descrivono quindi due curve molto diverse: la tensione di vapore cresce esponenzialmente con la temperatura, la curva di fusione è quasi verticale.

## Un'entropia quasi uguale per molti liquidi {#trouton}

Kaito nota che nella dimostrazione compare l'entropia di vaporizzazione, $\Delta S = \Delta H/T$, calcolata alla temperatura di ebollizione. Mariam scrive alcuni valori. Il benzene, che bolle a 80 gradi con 30,7 kilojoule per mole, ha un'entropia di vaporizzazione di circa 87 joule per mole e per kelvin; il cicloesano e il tetracloruro di carbonio danno valori simili. Già nel 1884 Frederick Trouton aveva notato che per molti liquidi questo numero vale fra 85 e 88: è la regola di Trouton. La ragione è che il passaggio da liquido a vapore, alla pressione di un'atmosfera, aumenta il disordine più o meno della stessa quantità per ogni liquido. L'acqua fa eccezione, con circa 109 joule per mole e per kelvin, e anche l'etanolo, con circa 110: i legami a idrogeno ordinano il liquido più del solito, e il passaggio al vapore libera un disordine maggiore. La regola permette di stimare l'entalpia di vaporizzazione di un liquido conoscendo soltanto la sua temperatura di ebollizione, e quindi, con l'equazione di Clausius e Clapeyron, l'intera curva della tensione di vapore.

## Che cosa ha richiesto la dimostrazione {#richiesto}

La dimostrazione usa l'uguaglianza delle energie di Gibbs all'equilibrio, la relazione fra entalpia ed entropia di un passaggio, e, per la forma approssimata, l'equazione di stato dei gas ideali con un'entalpia costante. Ciascuna ipotesi corrisponde a un errore che si può stimare con i numeri. Fuori la tempesta si placa, e Kaito fotografa la lavagna prima di lasciare l'avamposto.

## Domande {#esercizi}

::: esercizio La pendenza dell'etanolo [avanzato]
L'etanolo bolle a 78,3 gradi a un'atmosfera, con un'entalpia di vaporizzazione di 38,6 kilojoule per mole. Calcola la pendenza della curva della tensione di vapore in quel punto.
>>> soluzione
$dP/dT = P\,\Delta H/(RT^2) = 101\,325 \times 38\,600/(8{,}314 \times 351{,}45^2) \approx 3810$ pascal per grado.
:::

::: esercizio La pendenza a venti gradi [medio]
Calcola la pendenza della curva della tensione di vapore dell'acqua a 20 gradi, dove la tensione di vapore vale 2339 pascal e l'entalpia di vaporizzazione 44,2 kilojoule per mole. Di quanto cresce la tensione di vapore passando a 21 gradi?
>>> soluzione
$dP/dT = 2339 \times 44\,200/(8{,}314 \times 293{,}15^2) \approx 145$ pascal per grado: a 21 gradi la tensione di vapore vale circa 2484 pascal, il sei per cento in più.
:::
