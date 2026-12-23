---
id: m03
titolo: Cariche, raggi e proprietà
sottotitolo: Come la carica e la dimensione degli ioni decidono l'energia di un cristallo, perché il magnesio forma MgCl₂, da dove vengono le proprietà dei sali e dove il legame ionico sfuma in quello covalente
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:miniera
concetti: carica e raggio degli ioni; costante di Madelung ed equazione di Born e Landé; energia reticolare; stechiometria dei composti ionici; proprietà dei composti ionici; conducibilità di sali fusi e soluzioni; carattere ionico e differenza di elettronegatività
fonti: M. Born, A. Landé, Über die Berechnung der Kompressibilität regulärer Kristalle aus der Gittertheorie, Verhandlungen der Deutschen Physikalischen Gesellschaft 20 (1918) 210-216; E. Madelung, Das elektrische Feld in Systemen von regelmäßig angeordneten Punktladungen, Physikalische Zeitschrift 19 (1918) 524-532; L. Pauling, The Nature of the Chemical Bond, 3ª edizione, Cornell University Press, 1960, capitoli 3 e 13; Libro della galassia, capitolo «Legame ionico e interazioni elettrostatiche», sezioni da «Carica e dimensioni degli ioni» a «Fra legame ionico e legame covalente»
---
## Nella miniera di sale {#miniera}

La miniera di {{colonia}} scende per una cinquantina di metri negli strati di sale dell'antico fondale. Le gallerie hanno pareti di salgemma grigio e rosato, attraversate da bande più scure di silvite e da sottili livelli di gesso. In una nicchia scavata nel sale, il laboratorio della miniera conserva in vasetti di vetro i sali che vi si estraggono o vi si producono: fluoruri, cloruri, bromuri, ioduri, ossidi. Zainab Mansour li usa per una domanda che i minatori le pongono spesso: perché alcuni sali fondono a seicento gradi e altri a quasi tremila? Perché alcuni si sciolgono nell'acqua e altri no? Le risposte vengono dalla legge di Coulomb applicata al cristallo.

## La legge di Coulomb nel cristallo {#tendenze}

L'energia di attrazione fra due ioni cresce con il prodotto delle cariche e diminuisce con la distanza fra i centri, cioè con la somma dei raggi del catione e dell'anione. Per un insieme di cristalli con la stessa struttura ci si aspetta quindi

$$U \propto \frac{|z_+ z_-|}{r_+ + r_-}.$$

I dati confermano la previsione. Fra gli alogenuri di sodio, dal fluoruro, con lo ione $\mathrm{F^-}$ di 133 picometri, allo ioduro, con lo ione $\mathrm{I^-}$ di 220, l'energia reticolare scende da 928 a 703 kilojoule per mole, e la temperatura di fusione da 993 a 661 gradi. Fra i cloruri alcalini, da litio a sodio a potassio, l'energia scende da 861 a 787 e a 718. L'effetto della carica è ancora più forte: passando da ioni di carica uno a ioni di carica due il numeratore quadruplica, e l'ossido di magnesio ha un'energia reticolare di circa 3790 kilojoule per mole e una temperatura di fusione di circa 2800 gradi. È il materiale con cui la miniera riveste il forno in cui si fondono i sali per l'elettrolisi.

::: figura libro-tendenze
{"w":640,"h":275,"items":[{"t":"text","p":[320,22],"s":"energia reticolare dal ciclo di Born e Haber (kJ/mol)","c":"ax","size":12},{"t":"text","p":[70,58],"s":"NaF","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,44,389.6,22],"c":"force2","r":1},{"t":"text","p":[473.6,60],"s":"928","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,60],"s":"fonde a 993 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,92],"s":"NaCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,78,330.7,22],"c":"force2","r":1},{"t":"text","p":[414.7,94],"s":"787","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,94],"s":"fonde a 801 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,126],"s":"NaBr","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,112,315.7,22],"c":"force2","r":1},{"t":"text","p":[399.7,128],"s":"752","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,128],"s":"fonde a 747 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,160],"s":"NaI","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,146,295.1,22],"c":"force2","r":1},{"t":"text","p":[379.1,162],"s":"703","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,162],"s":"fonde a 661 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,194],"s":"KCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,180,301.5,22],"c":"force2","r":1},{"t":"text","p":[385.5,196],"s":"718","c":"ax","size":11,"a":"start"},{"t":"text","p":[70,228],"s":"LiCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,214,361.7,22],"c":"force2","r":1},{"t":"text","p":[445.7,230],"s":"861","c":"ax","size":11,"a":"start"},{"t":"text","p":[320,262],"s":"MgO, con ioni di carica doppia: circa 3790 kJ/mol","c":"force4","size":12}]}
---
Energie reticolari di alcuni alogenuri alcalini, calcolate con i cicli di Born e Haber, e temperature di fusione degli alogenuri di sodio. Scendendo dal fluoruro allo ioduro l'anione si ingrandisce e l'energia reticolare diminuisce; lo stesso accade per i cationi dal litio al potassio.
:::

## La costante di Madelung {#madelung}

Il calcolo si può rendere quantitativo. Nel cristallo ogni ione interagisce con tutti gli altri: i sei vicini di carica opposta lo attirano, i dodici della stessa carica alla distanza successiva lo respingono, poi otto di carica opposta, e così via. Sommando tutti i contributi per la struttura del salgemma si ottiene l'energia di una coppia di ioni moltiplicata per un fattore geometrico, la costante di Madelung, che vale 1,7476. Erwin Madelung pubblicò il metodo per calcolarla nel 1918. Aggiungendo una repulsione a corto raggio che cresce come $1/r^n$, Max Born e Alfred Landé ottennero

$$U = \frac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0 r_0}\left(1 - \frac1n\right),$$

dove $r_0$ è la distanza fra ioni vicini e $n$, l'esponente di Born, vale circa 8 per il salgemma. Con $r_0 = 282$ picometri, e con il prodotto delle costanti $N_A e^2/(4\pi\varepsilon_0)$ uguale a $1{,}389\cdot10^{5}$ kilojoule per picometro per mole, si trova circa 753 kilojoule per mole. Il ciclo di Born e Haber dà 787: il modello, che tratta gli ioni come cariche puntiformi con un guscio rigido, sbaglia soltanto del quattro per cento. L'accordo conferma che il legame nel salgemma è essenzialmente elettrostatico; la piccola differenza viene da contributi trascurati, come le deboli attrazioni fra le nubi elettroniche.

## Perché il magnesio forma MgCl₂ {#stechiometria}

Il ciclo di Born e Haber spiega anche perché ogni metallo forma ioni di una carica precisa. Il magnesio potrebbe in linea di principio cedere un solo elettrone e formare $\mathrm{MgCl}$, con ioni $\mathrm{Mg^+}$ in un reticolo simile a quello del salgemma. Per il cloruro reale, $\mathrm{MgCl_2}$, il ciclo dà un'energia reticolare di circa 2523 kilojoule per mole: lo ione $\mathrm{Mg^{2+}}$, piccolo e con carica doppia, lega i suoi ioni cloruro molto più fortemente di uno ione con carica singola. Per l'ipotetico $\mathrm{MgCl}$ si può stimare un'energia reticolare simile a quella del salgemma, circa 760 kilojoule per mole, e un'entalpia di formazione di circa $-102$ kilojoule per mole.

Il composto ipotetico sarebbe quindi stabile rispetto agli elementi, e instabile rispetto alla trasformazione $2\,\mathrm{MgCl} \rightarrow \mathrm{Mg} + \mathrm{MgCl_2}$, che libererebbe circa 437 kilojoule. Qualunque $\mathrm{MgCl}$ si formasse si trasformerebbe subito in magnesio metallico e cloruro di magnesio. Lo stesso bilancio spiega perché l'alluminio forma $\mathrm{Al^{3+}}$ e nessun metallo alcalino forma ioni con carica doppia: la carica preferita è la più alta che si raggiunge senza intaccare il nocciolo, perché fino a quel punto l'aumento dell'energia reticolare supera il costo delle ionizzazioni in più.

## Le proprietà dei sali {#proprieta}

Le proprietà macroscopiche dei composti ionici discendono dal reticolo. Le temperature di fusione sono elevate, perché per fondere il cristallo bisogna vincere attrazioni intense fra moltissimi ioni. I cristalli sono duri e fragili: resistono alle deformazioni, e un colpo che faccia scorrere uno strato di ioni sull'altro anche di mezzo passo porta ioni della stessa carica uno di fronte all'altro, e la repulsione spacca il cristallo. Nel solido gli ioni sono fermi e il cristallo è un isolante; fuso o sciolto in acqua conduce la corrente, perché gli ioni diventano mobili, e per questo le soluzioni di sali si chiamano elettroliti. Molti sali si sciolgono in acqua, perché le molecole d'acqua, polari, circondano gli ioni e ne compensano l'attrazione reciproca; altri, con energie reticolari molto alte, come l'ossido di magnesio o il fosfato di calcio, sono poco solubili.

Sul pianeta la solubilità ha un aspetto pratico. L'acqua della colonia viene distillata o recuperata con cura, e ogni chilogrammo di salamoia che serve a sciogliere e ricristallizzare i sali costa energia. Per questo Zainab Mansour sceglie i processi di purificazione guardando le curve di solubilità dei sali, come racconta il caso della separazione della silvite.

## Un bilancio quasi in pareggio {#scioglimento}

Lo scioglimento di un sale in acqua è a sua volta un bilancio di energie. Per separare gli ioni del cristallo bisogna spendere l'energia reticolare; gli ioni liberati vengono circondati dalle molecole d'acqua e restituiscono l'energia di idratazione. Per il cloruro di sodio le due quantità sono quasi uguali, entrambe intorno agli ottocento kilojoule per mole, e la differenza è appena di qualche kilojoule: sciogliendo il sale la soluzione si raffredda di pochissimo. Per altri sali il bilancio pende da una parte o dall'altra, e chi ha sciolto in acqua cloruro di calcio anidro sa che la soluzione si scalda. Il segno del bilancio non basta da solo a decidere la solubilità, perché conta anche il disordine che lo scioglimento produce; spiega però perché gli ossidi dei metalli con carica doppia o tripla, con energie reticolari enormi, restano quasi insolubili.

## Gli ioni poliatomici nel cristallo {#poliatomici}

Le stesse regole valgono per i sali con ioni poliatomici, con un dettaglio in più. I carbonati dei metalli del gruppo 2, scaldati, si decompongono in ossido e anidride carbonica, e la temperatura di decomposizione cresce scendendo lungo il gruppo: il carbonato di magnesio si decompone a poche centinaia di gradi, quello di bario a più di mille. Lo ione magnesio, piccolo e molto carico, forma con lo ione ossido un reticolo molto più stabile di quello che forma con il grande ione carbonato, e la reazione verso l'ossido è favorita; per lo ione bario, grande, la differenza fra i due reticoli è minore. Sul pianeta, dove la pressione parziale dell'anidride carbonica è una quarantina di volte maggiore che sulla Terra, le decomposizioni richiedono temperature un po' più alte.

## Fra ionico e covalente {#carattere}

Il trasferimento completo di elettroni è un caso limite. Quando un atomo con elettronegatività bassa si lega a uno con elettronegatività alta, la coppia di elettroni è spostata quasi interamente verso il secondo, e il legame è ionico. Quando le elettronegatività sono simili, gli elettroni sono condivisi in modo quasi equo, e il legame è covalente. Fra i due estremi c'è una gamma continua di legami covalenti polari. Linus Pauling propose di stimare il carattere ionico di un legame dalla differenza di elettronegatività con l'espressione empirica

$$\text{carattere ionico} \simeq 1 - e^{-(\Delta\chi)^2/4}.$$

Per il cloruro di sodio, con una differenza di 2,23, si ottiene circa il 71 per cento; per il fluoruro di potassio, con 3,16, circa il 92; per l'acido cloridrico gassoso, con 0,96, circa il 21. La regola pratica considera prevalentemente ionici i legami con una differenza superiore a circa 1,7. Le soglie sono convenzionali, e conviene guardare soprattutto alle proprietà: un composto che fonde ad alta temperatura e conduce allo stato fuso si comporta da composto ionico.

## Esercizi {#esercizi}

::: esercizio In ordine di fusione [base]
Ordina per temperatura di fusione prevista crescente $\mathrm{KCl}$, $\mathrm{NaCl}$, $\mathrm{MgO}$ e $\mathrm{NaF}$, giustificando l'ordine con cariche e raggi.
>>> soluzione
$\mathrm{KCl} < \mathrm{NaCl} < \mathrm{NaF} < \mathrm{MgO}$: a parità di carica, ioni più piccoli danno energie reticolari maggiori; l'ossido di magnesio, con cariche doppie, supera tutti.
:::

::: esercizio Born e Landé per il fluoruro di sodio [avanzato]
Il fluoruro di sodio ha la struttura del salgemma, una distanza fra ioni vicini di 231 picometri ed esponente di Born circa 7. Stima l'energia reticolare con l'equazione di Born e Landé e confrontala con il valore del ciclo, 928.
>>> soluzione
$U \approx 1{,}389\cdot10^{5} \times 1{,}7476/231 \times 6/7 \approx 901$ kilojoule per mole, circa il 3 per cento in meno del valore del ciclo.
:::

::: esercizio Il carattere ionico [medio]
Stima il carattere ionico del legame nel fluoruro di magnesio, con elettronegatività 1,31 per il magnesio e 3,98 per il fluoro, e in un legame fra alluminio, 1,61, e cloro, 3,16.
>>> soluzione
Per il fluoruro di magnesio $\Delta\chi = 2{,}67$ e circa l'83 per cento; per alluminio e cloro $\Delta\chi = 1{,}55$ e circa il 45 per cento: un legame più covalente, e infatti il cloruro di alluminio sublima a circa 180 gradi.
:::
