---
id: m07
titolo: Dagli urti alla legge di Ohm
sottotitolo: Dimostrazione, ai piedi del monolite che domina la pianura, della legge di Ohm a partire dal modello di Drude, con gli elettroni accelerati dal campo e fermati dagli urti, seguita dalla correzione di Sommerfeld sulla velocità degli elettroni, dalla frequenza di plasma che rende lucidi i metalli e dalla profondità di pelle che confina le correnti rapide alla superficie
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: modello di Drude; gas di Fermi di Sommerfeld; frequenza di plasma e profondità di pelle; legge di Ohm e resistenza; velocità di deriva; potenza ed effetto Joule
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafo «Risposta elettromagnetica dei solidi: Drude e Sommerfeld»
---
## Il monolite {#monolite}

Il monolite di Ulfen è un'isola di granito alta quasi duecento metri che si alza da sola nella pianura, a mezza giornata di rover dal borgo. Ignacio Valdivia ci ha montato un ripetitore radio, e Pietro Sartori lo aiuta a sostituire il cavo d'antenna, un conduttore di rame che deve portare segnali di centoventi milioni di oscillazioni al secondo. Mentre aspettano che il collante del connettore indurisca al freddo, Ignacio propone a Pietro di dimostrare la legge di Ohm, che finora entrambi hanno usato come un dato sperimentale. La dimostrazione risale al 1900, a Paul Drude.

## Il modello di Drude {#drude}

Drude immaginò gli elettroni di conduzione di un metallo come un gas di particelle libere, che si muovono in tutte le direzioni e urtano di tanto in tanto contro gli ioni del reticolo. Le ipotesi sono tre. Fra un urto e l'altro un elettrone si muove liberamente, accelerato soltanto dal campo elettrico applicato. Dopo ogni urto riparte con una velocità di direzione casuale, che in media è nulla. Il tempo medio fra due urti successivi, $\tau$, è indipendente dal campo.

In un campo $\vec E$ un elettrone, di carica $-e$ e massa $m$, subisce l'accelerazione $\vec a = -e\vec E/m$. Se è passato un tempo $t$ dall'ultimo urto, la sua velocità è la velocità casuale con cui è ripartito più il contributo del campo:

$$\vec v = \vec v_0 - \frac{e\vec E}{m}\,t.$$

Mediando su tutti gli elettroni, la velocità casuale dà zero, e il tempo trascorso dall'ultimo urto vale in media $\tau$. La velocità media, cioè la velocità di deriva, è quindi

$$\vec v_d = -\frac{e\tau}{m}\,\vec E.$$

## La legge di Ohm {#ohm}

La densità di corrente di $n$ elettroni per unità di volume che derivano con $\vec v_d$ vale $\vec J = -ne\vec v_d$, e sostituendo:

$$\vec J = \frac{ne^2\tau}{m}\,\vec E = \sigma\vec E, \qquad \sigma = \frac{ne^2\tau}{m}.$$

È la legge di Ohm in forma locale. La proporzionalità fra corrente e campo nasce dal fatto che gli urti riportano continuamente a zero il contributo del campo: senza urti gli elettroni accelererebbero senza limite, e la corrente crescerebbe nel tempo. La legge vale finché $\tau$ resta indipendente dal campo, cioè finché il campo è abbastanza debole da cambiare di poco il moto disordinato degli elettroni.

Il modello rende conto anche dell'effetto Joule. Fra un urto e l'altro il campo compie lavoro sugli elettroni, e a ogni urto essi cedono al reticolo l'energia acquistata. La potenza ceduta per unità di volume è $\vec J \cdot \vec E = \sigma E^2$, l'energia che diventa calore.

## I numeri del rame {#rame}

Per il rame la conducibilità misurata è $\sigma \approx 5{,}96 \times 10^7$ S/m, con $n \approx 8{,}5 \times 10^{28}$ m⁻³. Rovesciando la formula si ricava il tempo fra due urti:

$$\tau = \frac{m\sigma}{ne^2} = \frac{9{,}11 \times 10^{-31} \cdot 5{,}96 \times 10^7}{8{,}5 \times 10^{28} \cdot (1{,}602 \times 10^{-19})^2}\ \text{s} \approx 2{,}5 \times 10^{-14}\ \text{s}.$$

Venticinque milionesimi di miliardesimo di secondo. Drude pensava che gli elettroni si muovessero con la velocità di agitazione termica di un gas classico, circa $10^5$ m/s a temperatura ambiente, e in quel caso il cammino fra due urti sarebbe di circa tre nanometri, una decina di distanze fra atomi vicini. Il quadro sembrava coerente: ogni elettrone urtava gli ioni quasi uno dopo l'altro.

## La correzione di Sommerfeld {#sommerfeld}

Il modello aveva però un difetto grave. Un gas classico di elettroni dovrebbe contribuire al calore specifico del metallo quanto un gas qualunque, e le misure mostravano un contributo cento volte più piccolo. Nel 1927 Arnold Sommerfeld rifece il modello con la meccanica quantistica. Gli elettroni obbediscono al principio di esclusione di Pauli: due elettroni non possono occupare lo stesso stato, e in un metallo riempiono gli stati disponibili fino a un'energia massima, l'energia di Fermi, anche allo zero assoluto. È il gas di Fermi.

Le conseguenze per la conduzione sono due. Gli elettroni che conducono sono quelli vicini all'energia di Fermi, e si muovono con la velocità di Fermi, per il rame circa $1{,}6 \times 10^6$ m/s, quindici volte più della stima termica e quasi indipendente dalla temperatura. Il cammino libero medio diventa allora $v_F\tau \approx 40$ nanometri, centinaia di distanze interatomiche. Gli elettroni attraversano indisturbati il reticolo ordinato degli ioni, un risultato che la meccanica quantistica spiega con la natura ondulatoria degli elettroni: un reticolo perfetto e immobile non li devierebbe affatto. A diffonderli sono le vibrazioni termiche del reticolo, che crescono con la temperatura, e le impurità. Per questo la resistività dei metalli cresce con la temperatura, e per questo il rame dei cavi del borgo, al freddo del pianeta, conduce meglio. La formula $\sigma = ne^2\tau/m$ resta valida, con un significato più preciso di $\tau$.

## Calore ed elettricità insieme {#wiedemann}

Il modello di Drude ebbe un successo che sorprese i contemporanei. Già nel 1853 Gustav Wiedemann e Rudolph Franz avevano notato che i buoni conduttori di elettricità sono anche buoni conduttori di calore, e che il rapporto fra conducibilità termica $\kappa$ e conducibilità elettrica $\sigma$ è quasi lo stesso per tutti i metalli a una data temperatura, e cresce in proporzione alla temperatura assoluta. Nel modello di Drude gli stessi elettroni portano sia la carica sia il calore, e il rapporto $\kappa/\sigma T$ risulta una combinazione di costanti universali, indipendente dal metallo.

Il valore numerico calcolato da Drude era vicino a quello misurato, ma per una coincidenza: due errori del modello classico, sulla velocità degli elettroni e sul loro calore specifico, si compensavano quasi esattamente. Il gas di Fermi di Sommerfeld corresse entrambi e diede

$$\frac{\kappa}{\sigma T} = \frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2 \approx 2{,}44 \times 10^{-8}\ \text{W}\,\Omega/\text{K}^2,$$

in ottimo accordo con le misure sui metalli puri a temperatura ambiente. È uno dei primi trionfi della meccanica quantistica applicata ai solidi.

::: esercizio La conducibilità termica del rame [medio]
Con la legge di Wiedemann e Franz, quale conducibilità termica si prevede per il rame a 293 K, con $\sigma = 5{,}96 \times 10^7$ S/m?
>>> soluzione
$\kappa = 2{,}44 \times 10^{-8} \cdot 5{,}96 \times 10^7 \cdot 293 \approx 426$ W/(m·K), vicino al valore misurato di circa 400.
:::

## Perché i metalli sono lucidi {#plasma}

Il modello di Drude dice anche che cosa succede quando il campo oscilla. Se il campo cambia lentamente rispetto a $\tau$, gli elettroni lo seguono come in corrente continua. Se oscilla molto più rapidamente, gli elettroni non fanno in tempo a urtare e oscillano come un sistema di cariche libere, che risponde al campo opponendosi a esso. Esiste una frequenza caratteristica, la frequenza di plasma,

$$\omega_p = \sqrt{\frac{ne^2}{\varepsilon_0 m}},$$

al di sotto della quale le onde elettromagnetiche vengono riflesse dal metallo, e al di sopra della quale possono attraversarlo. Per il rame $\omega_p \approx 1{,}6 \times 10^{16}$ rad/s, che corrisponde a una lunghezza d'onda di circa 115 nanometri, nell'ultravioletto. Tutta la luce visibile ha frequenze minori, e il metallo la riflette: per questo i metalli sono lucidi. Il colore rossastro del rame viene da un effetto che il modello di elettroni liberi trascura, l'assorbimento di una parte della luce blu da parte di elettroni più legati.

## La profondità di pelle {#pelle}

Un campo che oscilla con una frequenza più bassa di $\omega_p$ entra nel metallo soltanto per un piccolo spessore, e la corrente che produce si concentra vicino alla superficie. Per un buon conduttore lo spessore caratteristico, la profondità di pelle, vale

$$\delta = \sqrt{\frac{2}{\mu_0\sigma\omega}},$$

dove $\mu_0 = 4\pi \times 10^{-7}$ H/m è la costante magnetica. Nel rame, a 50 Hz, $\delta \approx 9$ mm: i cavi della rete usano tutta la loro sezione. A 120 MHz, la frequenza del ripetitore, $\delta \approx 6$ µm: la corrente del cavo d'antenna scorre in un velo di pochi micrometri alla superficie del conduttore centrale. Per questo, spiega Ignacio, i conduttori dei cavi per alte frequenze sono a volte d'acciaio ricoperto da uno strato sottile di rame o d'argento: la parte interna serve soltanto a reggere.

## Riassunto {#riassunto}

Nel modello di Drude gli elettroni sono accelerati dal campo fra un urto e l'altro e perdono negli urti la velocità acquistata; la velocità di deriva risulta proporzionale al campo, e con essa la densità di corrente, con $\sigma = ne^2\tau/m$: è la legge di Ohm. Gli urti trasferiscono al reticolo l'energia del campo, che diventa calore. Sommerfeld corresse il modello con il gas di Fermi: gli elettroni che conducono si muovono alla velocità di Fermi, e il loro cammino libero è di decine di nanometri, limitato dalle vibrazioni del reticolo e dalle impurità. Sotto la frequenza di plasma il metallo riflette le onde elettromagnetiche, e le correnti alternate si concentrano in uno strato superficiale spesso quanto la profondità di pelle.

## Domande di controllo {#controllo}

::: esercizio La deriva in un campo [medio]
Con $\tau = 2{,}5 \times 10^{-14}$ s, quale velocità di deriva acquista un elettrone del rame in un campo di 1 V/m?
>>> soluzione
$v_d = e\tau E/m = 1{,}602 \times 10^{-19} \cdot 2{,}5 \times 10^{-14}/9{,}11 \times 10^{-31} \approx 4{,}4 \times 10^{-3}$ m/s.
:::

::: esercizio La conducibilità dell'alluminio [medio]
L'alluminio ha $n \approx 1{,}8 \times 10^{29}$ m⁻³ e $\sigma \approx 3{,}8 \times 10^7$ S/m. Quanto vale il tempo fra due urti?
>>> soluzione
$\tau = m\sigma/ne^2 \approx 9{,}11 \times 10^{-31} \cdot 3{,}8 \times 10^7/(1{,}8 \times 10^{29} \cdot 2{,}57 \times 10^{-38}) \approx 7{,}5 \times 10^{-15}$ s.
:::

::: esercizio La pelle a 50 kHz [avanzato]
Quanto vale la profondità di pelle del rame a 50 kHz, mille volte la frequenza di rete?
>>> soluzione
$\delta$ è proporzionale a $1/\sqrt{\omega}$: mille volte la frequenza riduce $\delta$ di $\sqrt{1000} \approx 32$ volte, da 9 mm a circa 0,3 mm.
:::
