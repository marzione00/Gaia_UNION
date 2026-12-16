---
id: m09
titolo: Da dove viene l'esponenziale
sottotitolo: In un impianto abbandonato di {{pianeta}}, Olof Lindén ricava la forma a due temperature dell'equazione di Arrhenius, mostra come la pendenza del grafico dia l'energia di attivazione e dimostra perché un catalizzatore lascia invariata la costante di equilibrio
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: equazione di Arrhenius; grafico di Arrhenius; confronto fra due temperature; energia di attivazione; catalizzatori; distribuzione delle energie molecolari
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 17D e 18C; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 4; H. Eyring, The activated complex in chemical reactions, Journal of Chemical Physics 3 (1935) 107-115; Libro della galassia, capitolo «Temperatura e attivazione», sezioni «L'equazione di Arrhenius» e «I catalizzatori»
---
## Il banco dimenticato {#banco}

Nell'impianto abbandonato lungo la galleria est è rimasto un banco con quattro bagni termostatati, scollegati ma intatti: era il primo banco cinetico della colonia. Olof Lindén ci porta gli studenti più grandi di Ingvild Rasch perché, dice, le formule che useranno per tutta la vita si ricavano in venti minuti, e tanto vale ricavarle una volta davanti agli strumenti con cui sono nate.

## Prima: la forma a due temperature {#due}

Si parte dall'equazione di Arrhenius scritta a due temperature:

$$k_1 = A\,e^{-E_a/RT_1} , \qquad k_2 = A\,e^{-E_a/RT_2} .$$

Dividendo la seconda per la prima, il fattore $A$ si semplifica:

$$\frac{k_2}{k_1} = \frac{e^{-E_a/RT_2}}{e^{-E_a/RT_1}} = \exp\!\left[-\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)\right] ,$$

e prendendo il logaritmo si ottiene la forma usata ogni giorno:

$$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) .$$

Olof sottolinea due cose. Il fattore preesponenziale è sparito, e con esso la parte più difficile da misurare: la formula lega soltanto grandezze accessibili. E la formula è simmetrica, cioè scambiando gli indici cambia soltanto il segno, come dev'essere.

## Seconda: la pendenza del grafico {#pendenza}

Prendendo il logaritmo dell'equazione di partenza,

$$\ln k = \ln A - \frac{E_a}{R}\cdot\frac{1}{T} ,$$

si riconosce la forma $y = q + m x$ con $y = \ln k$, $x = 1/T$, $m = -E_a/R$ e $q = \ln A$.

La pendenza è negativa perché l'energia di attivazione è positiva: aumentando $1/T$, cioè raffreddando, la costante cala. Olof fa osservare che una pendenza positiva, cioè un'energia di attivazione negativa, è possibile in casi particolari, e segnala sempre un meccanismo in più passaggi con un equilibrio rapido che si sposta con la temperatura.

Dalla pendenza si ricava $E_a = -mR$, e l'incertezza sull'energia di attivazione è quella sulla pendenza moltiplicata per $R$. Poiché la pendenza si misura su un intervallo di $1/T$ piccolo, tipicamente da $2{,}8$ a $3{,}7$ millesimi, conviene usare il più ampio intervallo di temperature che la reazione e il solvente permettono: raddoppiare l'intervallo dimezza l'incertezza.

## Terza: il catalizzatore e l'equilibrio {#equilibrio}

L'ultima dimostrazione è quella che gli studenti trovano più sorprendente. Si consideri una reazione reversibile,

$$\mathrm{A} \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \mathrm{B} ,$$

con energie di attivazione $E_a$ in avanti e $E'_a$ all'indietro. Il rapporto fra le due costanti vale

$$\frac{k_1}{k_{-1}} = \frac{A_1}{A_{-1}}\exp\!\left[-\frac{E_a - E'_a}{RT}\right] ,$$

e la differenza $E_a - E'_a$ è, come il primo capitolo ha mostrato, il dislivello fra reagenti e prodotti, cioè l'entalpia di reazione.

Un catalizzatore abbassa la cima della collina di una quantità $\delta$. Poiché la cima è una sola, entrambe le energie di attivazione calano della stessa quantità: $E_a$ diventa $E_a - \delta$ ed $E'_a$ diventa $E'_a - \delta$. La loro differenza resta identica, e quindi il rapporto $k_1/k_{-1}$, cioè la costante di equilibrio, resta identico.

$$\frac{(E_a - \delta) - (E'_a - \delta)}{RT} = \frac{E_a - E'_a}{RT}$$

È la dimostrazione dell'affermazione che il capitolo sui catalizzatori ha enunciato: un catalizzatore cambia il tempo necessario per arrivare all'equilibrio, e lascia esattamente dov'era la posizione di quell'equilibrio.

## Quarta: perché l'esponenziale {#perche}

Resta la domanda più profonda: perché la frazione di molecole con energia oltre una soglia vale proprio $e^{-E_a/RT}$?

La risposta completa appartiene alla meccanica statistica, e Olof ne dà l'essenziale. In un sistema all'equilibrio termico, la probabilità che una particella abbia energia $E$ decresce in modo esponenziale con $E$, con una scala fissata da $RT$ per mole, ossia da $k_BT$ per particella. Sommando quella probabilità per tutte le energie oltre la soglia si ottiene, per soglie molto maggiori di $RT$, proprio il fattore $e^{-E_a/RT}$.

La scala $RT$ è quindi l'unità naturale dell'energia termica, e il rapporto $E_a/RT$ dice quante volte la barriera è più alta dell'energia tipica di una molecola. A temperatura ambiente $RT$ vale 2,44 kilojoule per mole: una barriera di 50 kilojoule per mole è venti volte l'energia tipica, ed è questo rapporto a decidere la velocità, più dell'energia presa da sola.

## Che cosa hanno richiesto le dimostrazioni {#richiesto}

Olof chiude con le ipotesi. La forma a due temperature richiede che $A$ ed $E_a$ non cambino fra le due temperature, cosa vera su intervalli di qualche decina di gradi e falsa su centinaia. La relazione fra pendenza ed energia di attivazione richiede che il meccanismo resti lo stesso in tutto l'intervallo, come il modulo della sonda ha mostrato. La dimostrazione sul catalizzatore richiede che il cammino catalizzato abbia un solo massimo, e con più massimi vale per quello più alto. E il fattore di Boltzmann richiede l'equilibrio termico, cioè che gli urti ridistribuiscano l'energia molto più in fretta di quanto la reazione la consumi: condizione quasi sempre vera, e violata nelle reazioni rapidissime in fase gassosa a bassa pressione.

## Una quinta dimostrazione: la sensibilità per grado {#sensibilita}

Olof aggiunge una formula che il laboratorio usa ogni giorno per decidere quanto stretto debba essere il controllo della temperatura.

Si parte dal logaritmo dell'equazione e si deriva rispetto alla temperatura:

$$\frac{\mathrm{d}\ln k}{\mathrm{d}T} = \frac{E_a}{RT^2} .$$

Poiché $\mathrm{d}\ln k$ è la variazione relativa di $k$, la formula dice che un piccolo cambiamento di temperatura $\Delta T$ produce una variazione relativa della costante pari a

$$\frac{\Delta k}{k} \approx \frac{E_a}{RT^2}\,\Delta T .$$

A 300 kelvin, con $E_a$ di 60 kilojoule per mole, il fattore vale 0,080 per kelvin, cioè l'otto per cento per grado. A 600 kelvin lo stesso $E_a$ dà il due per cento per grado, perché il denominatore contiene il quadrato della temperatura.

Ne seguono due conseguenze pratiche. La prima è che il controllo della temperatura va stretto nei processi freddi e può essere più largo in quelli caldi, a parità di precisione richiesta. La seconda è che l'incertezza sulla temperatura si traduce in incertezza sulla costante con quel fattore, e serve quindi a decidere quanto deve essere buono un bagno termostatato per una misura data.

## Domande {#esercizi}

::: esercizio L'incertezza sull'energia [avanzato]
Una pendenza misurata vale $-6100 \pm 200$ kelvin. Quanto valgono l'energia di attivazione e la sua incertezza?
>>> soluzione
$E_a = 6100 \times 8{,}314 = 50{,}7$ kilojoule per mole, con un'incertezza di $200 \times 8{,}314 = 1{,}7$ kilojoule per mole, cioè il 3 per cento.
:::

::: esercizio Il catalizzatore sui due versi [avanzato]
Un catalizzatore abbassa la barriera di 18 kilojoule per mole. Di quante volte accelera la reazione diretta e quella inversa a 300 kelvin? Che cosa succede alla costante di equilibrio?
>>> soluzione
Entrambe di $e^{18\,000/(8{,}314 \times 300)} = e^{7{,}22} \approx 1400$ volte. La costante di equilibrio, che è il loro rapporto, resta invariata.
:::

::: esercizio Il controllo della temperatura richiesto [avanzato]
Per misurare una costante con un'incertezza dell'uno per cento, quanto deve essere stabile la temperatura con $E_a = 80$ kilojoule per mole a 310 kelvin?
>>> soluzione
$\Delta k/k = E_a \Delta T/(RT^2)$, quindi $\Delta T = 0{,}01 \times 8{,}314 \times 310^2/80\,000 = 0{,}10$ gradi: serve un decimo di grado.
:::
