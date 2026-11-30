---
id: m10
titolo: La sonda nella galleria
sottotitolo: Strumento portato nella miniera di Dudu, dove una sonda a effetto Hall grande come un'unghia misura il campo magnetico lungo le pareti per seguire una vena di magnetite, per capire come le cariche che scorrono in una lamina vengono spinte di lato fino a creare una tensione trasversale, perché i sensori si fanno con i semiconduttori e come si correggono gli errori di una misura così piccola
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: effetto Hall; forza di Lorentz; selettore di velocità
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafi «Il campo magnetico e la forza di Lorentz» e «L'effetto Hall»; per la storia, la memoria di Edwin Hall pubblicata nel 1879 sull'American Journal of Mathematics
c-vs: 1e-3*42e-6/(1e21*1.602e-19*1e-5)*1e6
---
## La vena nera {#vena}

La miniera di Dudu scava un fianco di collina a sud di {{colonia}}, in una roccia scura attraversata da vene di magnetite, un ossido di ferro che la base usa per i suoi pigmenti e per le prove di fonderia. La magnetite è il minerale più magnetico che si trovi in natura, e le sue vene deformano il campo del pianeta intorno a sé. Ascanio Ferrucci accompagna Leandro Bassetti in galleria con un misuratore portatile: un manico con un display, un cavo e, in punta, una sonda piatta grande come un'unghia. Avvicinata alla parete, la sonda segna 42 microtesla; davanti alla vena il valore sale a 55, a 70, e in un punto supera i 90. I minatori seguono così la vena dentro la roccia, senza scavare a caso.

## Le cariche spinte di lato {#principio}

Dentro la sonda c'è una lamina sottile di semiconduttore percorsa da una corrente costante. Ascanio disegna la lamina sul taccuino di Leandro: lunga nella direzione della corrente, larga $w$, spessa $t$, con il campo $\vec B$ perpendicolare alla sua faccia. I portatori di carica che formano la corrente si muovono lungo la lamina con una velocità media di deriva $v_d$, e il campo li spinge di lato con la forza di Lorentz $qv_dB$. Le cariche si accumulano su un bordo della lamina, e le cariche opposte restano in eccesso sull'altro. Nasce così un campo elettrico trasversale, che spinge i portatori nel verso opposto. L'accumulo si ferma quando le due forze si bilanciano,

$$qE_H = qv_dB, \qquad E_H = v_dB,$$

la stessa condizione del selettore di Thomson: i portatori tornano a scorrere diritti lungo la lamina, e fra i due bordi resta una differenza di potenziale, la **tensione di Hall**, $V_H = E_Hw = v_dBw$.

## La formula della sonda {#formula}

La velocità di deriva si ricava dalla corrente. Se in ogni metro cubo ci sono $n$ portatori di carica $q$, la corrente vale $I = nqv_dwt$, e quindi

$$V_H = \frac{IB}{nqt}.$$

La tensione è proporzionale al campo, e la sonda si comporta come un magnetometro lineare. Cresce con la corrente e cala con lo spessore e con il numero di portatori. Il segno di $V_H$ dice anche se i portatori sono positivi o negativi, perché le due specie, a parità di corrente, si muovono in versi opposti e vengono spinte dalla stessa parte. Leandro chiede che cosa significhi un portatore positivo in un solido, dove si muovono soltanto gli elettroni. Ascanio gli spiega che in molti semiconduttori la corrente è portata in parte da posti vuoti lasciati dagli elettroni nel reticolo, le lacune, che si comportano come cariche positive: l'effetto Hall è lo strumento con cui i fisici dei materiali le hanno identificate.

## Perché un semiconduttore {#semiconduttore}

Edwin Hall scoprì l'effetto nel 1879 all'Università Johns Hopkins, con una striscia di foglia d'oro fissata su una lastra di vetro fra i poli di un elettromagnete, e misurò una tensione appena rilevabile con il galvanometro. In un metallo il numero di portatori è enorme, circa $8{,}5\times10^{28}$ per metro cubo nel rame, e la tensione di Hall è minuscola: una lamina di rame spessa un decimo di millimetro, con 5 ampere e un campo di un tesla, dà meno di quattro microvolt. In un semiconduttore drogato i portatori sono milioni di volte meno numerosi, e la tensione cresce in proporzione. La sonda di Ascanio usa una lamina di silicio con circa $10^{21}$ portatori per metro cubo, spessa dieci micrometri, alimentata con un milliampere. Nel campo del pianeta, Leandro calcola una tensione di circa {{vs|0}} microvolt, che un amplificatore porta facilmente a valori leggibili.

## Lo zero che si sposta {#zero}

Ascanio avverte Leandro che la sonda ha un difetto. Anche senza campo, fra i due bordi compare una piccola tensione, perché i contatti non sono mai perfettamente allineati e la corrente stessa produce una caduta di tensione fra di essi. Questa tensione di fondo cambia con la temperatura, e in miniera la temperatura cambia. Il rimedio è semplice. Si misura la tensione con la sonda in una posizione, poi la si ruota di 180 gradi attorno al suo asse: il campo cambia segno rispetto alla lamina, la tensione di fondo no. Se $V_1 = SB + V_0$ e $V_2 = -SB + V_0$, con $S$ sensibilità della sonda e $V_0$ tensione di fondo, il campo vale

$$B = \frac{V_1 - V_2}{2S}.$$

Leandro prova sulla parete della vena: legge sulla lamina prima 61, poi 23 microvolt, e con la sensibilità di 0,62 microvolt per microtesla trova un campo di circa 31 microtesla lungo l'asse della sonda in quel punto. La tensione di fondo, 42 microvolt, sarebbe bastata da sola a falsare la misura.

## Hall dappertutto {#ovunque}

All'uscita della miniera Ascanio elenca a Leandro i sensori di Hall che la base usa ogni giorno. Nei motori delle pompe e dei nastri trasportatori un piccolo magnete sull'albero passa davanti a un sensore a ogni giro, e il sensore conta i giri. Nelle pinze amperometriche dell'hangar un anello di ferro raccoglie il campo prodotto dal cavo e un sensore di Hall in una fessura dell'anello lo misura, e dal campo si risale alla corrente senza tagliare il cavo. Molti telefoni contengono magnetometri a tre assi, e in diversi modelli sono sensori di Hall integrati in un chip: è la bussola delle mappe. Nei propulsori delle navette, infine, lo stesso equilibrio fra forza elettrica e forza magnetica fa girare gli elettroni attorno al canale, e il nome di Hall torna nel motore.

## Riassunto {#riassunto}

In una lamina percorsa da corrente e immersa in un campo magnetico perpendicolare, la forza di Lorentz spinge i portatori verso un bordo; si forma un campo trasversale che si ferma quando $qE_H = qv_dB$, come nel selettore di velocità. La tensione di Hall vale $V_H = IB/(nqt)$: cresce con la corrente e con il campo, cala con lo spessore e con la densità dei portatori, e il suo segno rivela il segno dei portatori. Nei metalli è di pochi microvolt, e i sensori si fanno con semiconduttori. La tensione di fondo dei contatti si elimina ruotando la sonda di 180 gradi e prendendo la semidifferenza delle due letture.

## Domande di controllo {#controllo}

::: esercizio La lamina di silicio [base]
Calcola la tensione di Hall in una lamina con $10^{21}$ portatori per m³, spessa 10 µm, percorsa da 1,0 mA in un campo di 1,0 mT.
>>> soluzione
$V_H = IB/(nqt) = 10^{-3}\times10^{-3}/(10^{21}\times1{,}60\times10^{-19}\times10^{-5}) \approx 6{,}2\times10^{-4}$ V, cioè circa 0,62 mV.
:::

::: esercizio La velocità di deriva [medio]
Nella stessa lamina, larga 0,50 mm, quanto vale la velocità di deriva dei portatori? Quanto vale il campo elettrico di Hall con 1,0 mT?
>>> soluzione
$v_d = I/(nqwt) = 10^{-3}/(10^{21}\times1{,}6\times10^{-19}\times5\times10^{-4}\times10^{-5}) \approx 1{,}25\times10^{3}$ m/s; $E_H = v_dB \approx 1{,}25$ V/m, e $V_H = E_Hw \approx 0{,}62$ mV, come nell'esercizio precedente.
:::

::: esercizio La densità dei portatori [avanzato]
Una lamina sconosciuta, spessa 0,20 mm e percorsa da 20 mA, dà una tensione di Hall di 2,5 mV in un campo di 0,10 T, con i portatori negativi. Quanti portatori per metro cubo contiene?
>>> soluzione
$n = IB/(qtV_H) = 0{,}020\times0{,}10/(1{,}60\times10^{-19}\times2{,}0\times10^{-4}\times2{,}5\times10^{-3}) = 2{,}5\times10^{22}$ portatori per m³, elettroni, come in un semiconduttore drogato di tipo n.
:::
