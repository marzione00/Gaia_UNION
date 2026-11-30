---
id: m05
titolo: La piastra nera
sottotitolo: Esperimento nel capannone delle serre abbandonate di Arca, dove uno studente espone alla luce della stella una piastra di alluminio verniciata di nero, ne misura il riscaldamento minuto per minuto, ricava il flusso che arriva al suolo, lo confronta a due altezze della stella per togliere l'effetto dell'aria e arriva con un termometro alla luminosità della stella
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:serre-abbandonate
concetti: irraggiamento ed emissività; legge di Stefan-Boltzmann; temperatura, raggio e luminosità delle stelle
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», paragrafi «La legge di Stefan-Boltzmann» e «Un'esperienza: misurare la costante solare»; le misure dell'esperimento sono di fantasia
c-ss: flux*1361
---
## Il capannone di Arca {#capannone}

Le serre di Arca furono abbandonate quando il borgo di {{colonia}} costruì serre nuove più vicine alle cupole. Il loro capannone ha ancora un tetto apribile, e Maddalena Ruspoli lo ha scelto per un esperimento semplice con Samuele Vianello: misurare con una piastra, un termometro e un cronometro quanta energia la stella manda su un metro quadrato di suolo, e da questo risalire alla potenza della stella intera. La piastra è un quadrato di alluminio di dieci centimetri di lato e tre millimetri di spessore, con una massa di 0,10 chilogrammi, verniciato di nero opaco su una faccia. Sul retro è incollato un sensore di temperatura, e il retro e i bordi sono coperti da uno strato di schiuma isolante.

## Il procedimento {#procedimento}

Samuele lascia la piastra all'ombra del capannone finché raggiunge la temperatura dell'aria, −47 gradi. Poi apre il tetto, orienta la faccia nera perpendicolare ai raggi della stella, controllando che l'ombra della piastra sia la più piccola possibile, e registra la temperatura ogni quindici secondi. Il principio è un bilancio di energia. Nei primi istanti la piastra è alla stessa temperatura dell'ambiente, e scambia con esso tanta energia quanta ne scambiava all'ombra; tutta la potenza assorbita dalla luce della stella va a scaldarla. La potenza assorbita vale

$$P = mc\,\frac{\Delta T}{\Delta t},$$

con il calore specifico dell'alluminio, che a temperatura ambiente vale circa 900 joule per chilogrammo e per kelvin e alla temperatura del pianeta circa 830. Il flusso che arriva sulla piastra si ottiene dividendo per l'area, un centesimo di metro quadrato, e per il coefficiente di assorbimento della vernice nera, circa 0,95. Samuele lavora con gli occhiali scuri della tuta e senza mai guardare la stella, neppure per orientare la piastra.

## Le misure a mezzogiorno {#mezzogiorno}

A mezzogiorno la stella è alta, a sessanta gradi sopra l'orizzonte.

| Tempo (s) | 0 | 15 | 30 | 45 | 60 |
|---|---|---|---|---|---|
| Temperatura (°C) | −47,00 | −45,22 | −43,44 | −41,68 | −39,92 |

In un minuto la piastra si scalda di 7,08 gradi, cioè 0,118 kelvin al secondo. La potenza assorbita vale $0{,}10 \times 830 \times 0{,}118 \approx 9{,}8$ watt, e il flusso sul suolo

$$S = \frac{P}{\alpha A} = \frac{9{,}8}{0{,}95 \times 0{,}010} \approx 1030\ \text{W/m}^2.$$

I punti stanno quasi su una retta: nel primo minuto la piastra è ancora fredda, e le perdite per irraggiamento verso il cielo crescono poco. Se Samuele continuasse, la curva si piegherebbe, perché la piastra, più calda dell'ambiente, irraggerebbe sempre di più, fino a una temperatura di equilibrio in cui perdite e guadagni si pareggiano.

## Le misure del pomeriggio {#pomeriggio}

Nel pomeriggio, con la stella a trenta gradi sopra l'orizzonte, Samuele ripete la misura con la piastra riportata alla temperatura dell'aria e di nuovo perpendicolare ai raggi.

| Tempo (s) | 0 | 15 | 30 | 45 | 60 |
|---|---|---|---|---|---|
| Temperatura (°C) | −47,00 | −45,33 | −43,67 | −42,02 | −40,38 |

Il riscaldamento è di 6,62 gradi al minuto, e il flusso perpendicolare vale circa 965 watt per metro quadrato. È più basso perché, con la stella più bassa, la luce attraversa uno spessore d'aria maggiore prima di arrivare.

## Togliere l'aria {#aria}

Lo spessore d'aria attraversato, misurato in unità dello spessore verticale, si chiama massa d'aria, e vale circa $1/\sin h$ per una stella all'altezza $h$: 1,155 a sessanta gradi, 2,00 a trenta. Se l'aria indebolisce la luce secondo un fattore $e^{-\tau}$ per ogni spessore verticale, il flusso al suolo vale $S = S_0 e^{-\tau m}$, dove $S_0$ è il flusso fuori dall'atmosfera e $m$ la massa d'aria. Con due misure si ricavano le due incognite:

$$\tau = \frac{\ln(1030/965)}{2{,}00 - 1{,}155} \approx 0{,}08, \qquad S_0 = 1030 \times e^{0{,}08 \times 1{,}155} \approx 1130\ \text{W/m}^2.$$

L'aria sottile del pianeta toglie dunque soltanto l'otto per cento circa della luce per ogni spessore verticale. Il valore misurato fuori dall'atmosfera è vicino al flusso che i coloni conoscono dalle sonde, circa {{ss|0}} watt per metro quadrato, con un errore inferiore all'uno per cento. Il metodo delle due altezze porta il nome dello statunitense Samuel Langley, che alla fine dell'Ottocento lo usò per misurare la costante solare dalla cima delle montagne, seguito nei decenni successivi dai suoi allievi.

## La potenza della stella {#potenza}

Ora Samuele fa l'ultimo passo. La potenza della stella si distribuisce su una sfera di raggio pari alla distanza del pianeta, circa 3,45 unità astronomiche, cioè $5{,}17 \times 10^{11}$ metri. La luminosità vale

$$L = 4\pi d^2 S_0 \approx 4\pi \times (5{,}17 \times 10^{11})^2 \times 1130 \approx 3{,}8 \times 10^{27}\ \text{W},$$

circa dieci volte la luminosità del Sole. Con una piastra di alluminio, un termometro e un cronometro, Samuele ha pesato la potenza di una stella.

## Che cosa pesa sull'errore {#errore}

Samuele elenca le fonti d'errore. Il coefficiente di assorbimento della vernice è noto entro qualche punto percentuale, e pesa direttamente sul risultato. Il calore specifico dell'alluminio cambia con la temperatura: se Samuele avesse usato il valore della temperatura ambiente invece di quello a −47 gradi, avrebbe sovrastimato il flusso di circa l'otto per cento. L'orientamento della piastra conta poco: un errore di cinque gradi riduce il flusso intercettato soltanto del coseno di cinque gradi, lo 0,4 per cento. La schiuma isolante sul retro non è perfetta, e una piccola parte del calore si disperde fin dall'inizio. Nel complesso, il risultato è affidabile entro il cinque per cento circa.

## Riassunto {#riassunto}

Una piastra nera di massa $m$ e calore specifico $c$ esposta alla luce si scalda con una rapidità iniziale $\Delta T/\Delta t$, e la potenza assorbita vale $mc\,\Delta T/\Delta t$; divisa per l'area e per il coefficiente di assorbimento dà il flusso al suolo, circa 1030 W/m² a mezzogiorno e 965 W/m² con la stella a trenta gradi. Il confronto delle due masse d'aria, con $S = S_0 e^{-\tau m}$, dà una perdita di circa l'8 per cento per spessore verticale e un flusso fuori dall'atmosfera di circa 1130 W/m². Moltiplicando per $4\pi d^2$ si ottiene una luminosità di circa $3{,}8 \times 10^{27}$ W, dieci volte quella del Sole. Le incertezze principali vengono dalla vernice, dal calore specifico e dall'isolamento.

## Domande di controllo {#controllo}

::: esercizio La piastra più pesante [base]
Con una piastra di massa doppia e la stessa faccia nera, come cambia il riscaldamento al minuto?
>>> soluzione
Si dimezza: la potenza assorbita è la stessa, e si distribuisce su una capacità termica doppia.
:::

::: esercizio Sulla Terra [medio]
Sulla Terra, in una giornata limpida, una piastra uguale si scalda di 6 K in un minuto. Quale flusso indica?
>>> soluzione
Con il calore specifico a temperatura ambiente, $P = 0{,}10 \times 900 \times 0{,}10 = 9{,}0$ W e $S = 9{,}0/(0{,}95 \times 0{,}010) \approx 950$ W/m², circa il 70% della costante solare.
:::

::: esercizio La massa d'aria all'alba [medio]
Con $\tau = 0{,}08$, quale flusso perpendicolare arriverebbe con la stella a 10° sopra l'orizzonte, se la massa d'aria vale circa 5,6?
>>> soluzione
$S = 1130 \times e^{-0{,}08 \times 5{,}6} \approx 1130 \times 0{,}64 \approx 720$ W/m².
:::

::: esercizio La temperatura di equilibrio della piastra [avanzato]
Se la piastra perdesse calore soltanto irraggiando dalla faccia nera, con emissività 0,95, verso un ambiente che le rimanda la radiazione di un corpo a 200 K, quale temperatura raggiungerebbe sotto un flusso di 1030 W/m²?
>>> soluzione
All'equilibrio $0{,}95 \times 1030 = 0{,}95\sigma(T^4 - 200^4)$, quindi $T^4 = 1030/5{,}67 \times 10^{-8} + 1{,}6 \times 10^{9} \approx 1{,}98 \times 10^{10}$ e $T \approx 375$ K, circa 100 °C.
:::
