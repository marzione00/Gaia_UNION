---
id: m09
titolo: La pressione dagli urti
sottotitolo: La dimostrazione, con una molecola in una scatola e qualche passaggio di meccanica, che la pressione di un gas vale un terzo della densità per la media dei quadrati delle velocità, che la temperatura misura l'energia delle molecole e da dove viene la legge di Graham
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: modello cinetico e temperatura; velocità molecolari; effusione e legge di Graham; equazione di stato dei gas ideali; legge di Avogadro e volume molare
fonti: R. Clausius, Über die Art der Bewegung, welche wir Wärme nennen, Annalen der Physik 176 (1857) 353-380; J. C. Maxwell, Illustrations of the dynamical theory of gases, Philosophical Magazine 19 (1860) 19-32; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 10ª edizione, Wiley, 2014, capitolo 19; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni «Il modello cinetico» ed «Effusione e diffusione»
c-vn2: sqrt(3*8.314*T/0.028)
---
## Il riparo {#riparo}

Un avamposto abbandonato sulla costa, lasciato quando la colonia ha costruito quello nuovo dei compressori, ha ancora una sala con una lavagna. Mattias Lund vi porta i suoi studenti più grandi durante un pomeriggio di pioggia, e scrive in alto una frase: la pressione di un gas è l'effetto degli urti delle sue molecole. Poi chiede di dimostrarla con un conto.

## Una molecola sola {#una}

Si comincia con una sola molecola di massa $m$ in una scatola cubica di lato $L$. La molecola si muove con velocità di componenti $v_x$, $v_y$, $v_z$. Quando urta la parete destra, perpendicolare all'asse $x$, rimbalza in modo elastico: la componente $v_x$ cambia segno, le altre restano uguali. La variazione della sua quantità di moto vale $-2mv_x$, e per il principio di azione e reazione la parete riceve un impulso $+2mv_x$.

La molecola torna a colpire la stessa parete dopo aver percorso la scatola avanti e indietro, una distanza $2L$ lungo $x$, in un tempo $2L/v_x$. La forza media che esercita sulla parete è l'impulso diviso per l'intervallo fra due urti:

$$F = \frac{2mv_x}{2L/v_x} = \frac{mv_x^2}{L} .$$

## Molte molecole {#molte}

Con $N$ molecole la forza totale è la somma delle forze di ciascuna, $F = (m/L)\sum v_x^2 = (Nm/L)\,\overline{v_x^2}$, dove $\overline{v_x^2}$ è la media dei quadrati delle componenti lungo $x$. Dividendo per l'area della parete, $L^2$, si ottiene la pressione:

$$P = \frac{Nm\,\overline{v_x^2}}{L^3} = \frac{Nm\,\overline{v_x^2}}{V} .$$

Le molecole si muovono in tutte le direzioni senza preferenze, e la media dei quadrati delle tre componenti è la stessa: $\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2} = \overline{v^2}/3$. Quindi

$$PV = \tfrac13\, N m\, \overline{v^2} .$$

Gli urti fra molecole, che la dimostrazione ha ignorato, lasciano invariato il risultato, perché in un urto elastico la quantità di moto totale si conserva, e la molecola che non arriva alla parete viene sostituita, in media, da un'altra che ci arriva al suo posto.

## La temperatura {#temperatura}

Il risultato si può scrivere in funzione dell'energia cinetica media di una molecola, $\bar\varepsilon = \tfrac12 m\overline{v^2}$: $PV = \tfrac23 N\bar\varepsilon$. L'equazione di stato dice che $PV = nRT$, con $n = N/N_A$. Uguagliando,

$$\bar\varepsilon = \frac32\,\frac{R}{N_A}\,T = \frac32\, k_B T ,$$

dove $k_B = R/N_A$ è la costante di Boltzmann. La temperatura assoluta è proporzionale all'energia cinetica media delle molecole, qualunque sia il gas. Per una mole, l'energia cinetica totale di traslazione vale $\tfrac32 RT$.

## La velocità {#velocita}

Da $\tfrac12 m\overline{v^2} = \tfrac32 k_B T$ si ricava la velocità quadratica media. Moltiplicando massa e costante per il numero di Avogadro,

$$v_{\mathrm{qm}} = \sqrt{\frac{3RT}{M}} .$$

Per l'azoto alla temperatura media di {{pianeta}} si ottengono circa {{vn2|0}} metri al secondo. Gli studenti notano che nella formula manca la pressione: a parità di temperatura, le molecole corrono alla stessa velocità sotto un'aria rarefatta o sotto l'aria densa del pianeta.

## La legge di Avogadro {#avogadro}

La dimostrazione contiene anche la legge di Avogadro. Due gas diversi alla stessa temperatura hanno la stessa energia cinetica media per molecola. Se sono anche alla stessa pressione e nello stesso volume, $PV = \tfrac23 N\bar\varepsilon$ dice che hanno lo stesso numero $N$ di molecole, qualunque sia la loro massa. L'ipotesi che Avogadro propose nel 1811 per spiegare i volumi delle reazioni diventa, con il modello cinetico, una conseguenza della meccanica.

## L'effusione {#effusione}

Resta la legge di Graham. Si pratica un forellino di area $A$ in una parete, così piccolo che il gas esce molecola per molecola, senza formare una corrente. Il numero di molecole che escono ogni secondo è il numero di quelle che colpiscono l'area del forellino. Un conto simile al precedente, che tiene conto delle diverse direzioni, dà un flusso pari a $\tfrac14\,(N/V)\,\bar v\,A$, dove $\bar v$ è la velocità media. A parità di temperatura e di concentrazione, il flusso è quindi proporzionale alla velocità media, che a sua volta è inversamente proporzionale alla radice della massa molare:

$$\frac{\text{flusso di A}}{\text{flusso di B}} = \sqrt{\frac{M_\mathrm{B}}{M_\mathrm{A}}} .$$

Thomas Graham aveva trovato questa legge con le misure nel 1846; il modello cinetico la ricava con la meccanica.

## Che cosa ha richiesto la dimostrazione {#ipotesi}

Mattias chiede infine agli studenti di elencare le ipotesi usate. Gli urti con le pareti sono elastici; le molecole si muovono in tutte le direzioni senza preferenze; fra un urto e l'altro non si attraggono né si respingono, perché nessuna forza ha modificato le loro velocità lungo il percorso; il loro volume è trascurabile, perché la distanza percorsa fra due urti con la stessa parete è stata presa uguale a $2L$, come se le molecole fossero punti. Sono esattamente le ipotesi del gas ideale. Quando le molecole si attraggono, quelle che stanno per urtare una parete vengono trattenute dalle vicine e la colpiscono più piano, e la pressione è minore di quella calcolata; quando il loro volume non è trascurabile, lo spazio libero è minore e la pressione è maggiore. Le due correzioni di van der Waals nascono proprio dalle due ipotesi che cadono.

## Un controllo numerico {#controllo}

Per convincersi che la formula funziona, gli studenti fanno un conto con i numeri del pianeta. Nell'aria esterna, alla temperatura media e a circa {{pBar|1}} bar, la densità vale circa 18,7 chilogrammi per metro cubo. La formula $P = \tfrac13 \rho\, \overline{v^2}$, con la velocità quadratica media dell'azoto, dà $\tfrac13 \times 18{,}7 \times ({{vn2|0}})^2$, cioè circa 1,6 milioni di pascal: la pressione misurata dalla stazione, ritrovata dal moto delle molecole.

## Dalla dimostrazione alla misura {#misura}

Una dimostrazione teorica diventa convincente quando qualcuno ne misura le conseguenze. Nel 1920 Otto Stern fece passare un fascio di atomi d'argento evaporati da un filo caldo attraverso un apparato rotante, e dalla deviazione del fascio ricavò la loro velocità, in accordo con le previsioni del modello cinetico. Nel 1955 Robert Miller e Polykarp Kusch, con un selettore di velocità fatto di dischi rotanti con fenditure, misurarono la distribuzione delle velocità degli atomi di potassio e di tallio, e la trovarono in ottimo accordo con la distribuzione di Maxwell. Le velocità che la dimostrazione ricava dalla pressione e dalla densità sono quindi velocità reali, misurate su atomi uno per uno. Gli studenti di {{colonia}} possono verificarne una conseguenza più semplice: un palloncino d'elio si sgonfia molto prima di uno d'aria, perché gli atomi d'elio, più veloci, attraversano più spesso i pori della gomma.

## Domande {#esercizi}

::: esercizio La velocità dell'idrogeno [avanzato]
Calcola la velocità quadratica media delle molecole di idrogeno, con massa molare 2,016 grammi per mole, alla temperatura media di {{pianeta}}, circa {{T|0}} kelvin.
>>> soluzione
$v_{\mathrm{qm}} = \sqrt{3 \times 8{,}314 \times {{T|0}}/0{,}002\,016} \approx 1900$ metri al secondo.
:::

::: esercizio L'energia di una mole [avanzato]
Qual è l'energia cinetica totale di traslazione di una mole di gas alla temperatura media di {{pianeta}}? E di un metro cubo d'aria esterna, che contiene circa 650 moli?
>>> soluzione
$\tfrac32 RT \approx 1{,}5 \times 8{,}314 \times {{T|0}} \approx 3{,}65$ kilojoule per mole; per 650 moli, circa 2,4 megajoule.
:::

::: esercizio Il palloncino d'elio [medio]
Un palloncino d'elio e uno d'aria, uguali e alla stessa temperatura, perdono gas per effusione attraverso i pori della gomma. Quante volte più in fretta perde il suo gas quello d'elio, con una massa molare dell'aria di 29 grammi per mole?
>>> soluzione
Per la legge di Graham il rapporto vale $\sqrt{29/4{,}0} \approx 2{,}7$: il palloncino d'elio perde gas quasi tre volte più in fretta.
:::
