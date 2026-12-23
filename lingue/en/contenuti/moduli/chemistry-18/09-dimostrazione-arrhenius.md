---
id: m09
titolo: Where the exponential comes from
sottotitolo: In an abandoned plant on {{pianeta}}, Olof Lindén derives the two-temperature form of the Arrhenius equation, shows how the slope of the plot gives the activation energy and proves why a catalyst leaves the equilibrium constant unchanged
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: Arrhenius equation; Arrhenius plot; comparison between two temperatures; activation energy; catalysts; distribution of molecular energies
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 17D and 18C; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 4; H. Eyring, The activated complex in chemical reactions, Journal of Chemical Physics 3 (1935) 107-115; Book of the galaxy, chapter “Temperature and activation”, sections “The Arrhenius equation” and “Catalysts”
---
## The forgotten bench {#banco}

In the abandoned plant along the east tunnel there remains a bench with four thermostatted baths, disconnected but intact: it was the colony’s first kinetics bench. Olof Lindén takes Ingvild Rasch’s older students there because, he says, the formulas they will use all their lives can be derived in twenty minutes, and they may as well be derived once in front of the instruments with which they were born.

## First: the two-temperature form {#due}

One starts from the Arrhenius equation written at two temperatures:

$$k_1 = A\,e^{-E_a/RT_1} , \qquad k_2 = A\,e^{-E_a/RT_2} .$$

Dividing the second by the first, the factor $A$ cancels:

$$\frac{k_2}{k_1} = \frac{e^{-E_a/RT_2}}{e^{-E_a/RT_1}} = \exp\!\left[-\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)\right] ,$$

and taking the logarithm one obtains the form used every day:

$$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) .$$

Olof underlines two things. The pre-exponential factor has vanished, and with it the hardest part to measure: the formula links only accessible quantities. And the formula is symmetrical, that is, swapping the indices changes only the sign, as it must.

## Second: the slope of the plot {#pendenza}

Taking the logarithm of the starting equation,

$$\ln k = \ln A - \frac{E_a}{R}\cdot\frac{1}{T} ,$$

one recognises the form $y = q + m x$ with $y = \ln k$, $x = 1/T$, $m = -E_a/R$ and $q = \ln A$.

The slope is negative because the activation energy is positive: as $1/T$ increases, that is, on cooling, the constant falls. Olof remarks that a positive slope, that is, a negative activation energy, is possible in special cases, and always signals a mechanism in several steps with a fast equilibrium that shifts with temperature.

From the slope one obtains $E_a = -mR$, and the uncertainty in the activation energy is that in the slope multiplied by $R$. Since the slope is measured over a small interval of $1/T$, typically from $2.8$ to $3.7$ thousandths, it is best to use the widest interval of temperatures that the reaction and the solvent allow: doubling the interval halves the uncertainty.

## Third: the catalyst and the equilibrium {#equilibrio}

The last proof is the one the students find most surprising. Consider a reversible reaction,

$$\mathrm{A} \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \mathrm{B} ,$$

with activation energies $E_a$ forwards and $E'_a$ backwards. The ratio between the two constants is

$$\frac{k_1}{k_{-1}} = \frac{A_1}{A_{-1}}\exp\!\left[-\frac{E_a - E'_a}{RT}\right] ,$$

and the difference $E_a - E'_a$ is, as the first module showed, the drop between reactants and products, that is, the enthalpy of reaction.

A catalyst lowers the top of the hill by an amount $\delta$. Since there is a single top, both activation energies fall by the same amount: $E_a$ becomes $E_a - \delta$ and $E'_a$ becomes $E'_a - \delta$. Their difference stays identical, and so the ratio $k_1/k_{-1}$, that is, the equilibrium constant, stays identical.

$$\frac{(E_a - \delta) - (E'_a - \delta)}{RT} = \frac{E_a - E'_a}{RT}$$

It is the proof of the statement made in the module on catalysts: a catalyst changes the time needed to arrive at equilibrium, and leaves the position of that equilibrium exactly where it was.

## Fourth: why the exponential {#perche}

There remains the deepest question: why is the fraction of molecules with energy beyond a threshold precisely $e^{-E_a/RT}$?

The complete answer belongs to statistical mechanics, and Olof gives the essence of it. In a system at thermal equilibrium, the probability that a particle has energy $E$ decreases exponentially with $E$, on a scale fixed by $RT$ per mole, or by $k_BT$ per particle. Adding up that probability for all the energies beyond the threshold one obtains, for thresholds much greater than $RT$, precisely the factor $e^{-E_a/RT}$.

The scale $RT$ is therefore the natural unit of thermal energy, and the ratio $E_a/RT$ says how many times the barrier is higher than the typical energy of a molecule. At room temperature $RT$ is 2.44 kilojoules per mole: a barrier of 50 kilojoules per mole is twenty times the typical energy, and it is this ratio that decides the rate, more than the energy taken by itself.

## What the proofs required {#richiesto}

Olof closes with the hypotheses. The two-temperature form requires $A$ and $E_a$ not to change between the two temperatures, which is true over intervals of a few tens of degrees and false over hundreds. The relation between slope and activation energy requires the mechanism to stay the same over the whole interval, as the module on the probe showed. The proof about the catalyst requires the catalysed path to have a single maximum, and with several maxima it holds for the highest. And the Boltzmann factor requires thermal equilibrium, that is, that collisions redistribute the energy much faster than the reaction consumes it: a condition almost always true, and violated in extremely rapid gas-phase reactions at low pressure.

## A fifth proof: the sensitivity per degree {#sensibilita}

Olof adds a formula that the laboratory uses every day to decide how strict the control of the temperature has to be.

One starts from the logarithm of the equation and differentiates with respect to temperature:

$$\frac{\mathrm{d}\ln k}{\mathrm{d}T} = \frac{E_a}{RT^2} .$$

Since $\mathrm{d}\ln k$ is the relative change in $k$, the formula says that a small change in temperature $\Delta T$ produces a relative change in the constant equal to

$$\frac{\Delta k}{k} \approx \frac{E_a}{RT^2}\,\Delta T .$$

At 300 kelvins, with $E_a$ of 60 kilojoules per mole, the factor is 0.080 per kelvin, that is, eight per cent per degree. At 600 kelvins the same $E_a$ gives two per cent per degree, because the denominator contains the square of the temperature.

Two practical consequences follow. The first is that the control of the temperature has to be strict in cold processes and can be looser in hot ones, for the same precision required. The second is that the uncertainty in the temperature translates into uncertainty in the constant with that factor, and so serves to decide how good a thermostatted bath has to be for a given measurement.

## Questions {#esercizi}

::: esercizio The uncertainty in the energy [avanzato]
A slope measured is $-6100 \pm 200$ kelvins. What are the activation energy and its uncertainty?
>>> soluzione
$E_a = 6100 \times 8.314 = 50.7$ kilojoules per mole, with an uncertainty of $200 \times 8.314 = 1.7$ kilojoules per mole, that is, 3 per cent.
:::

::: esercizio The catalyst in the two directions [avanzato]
A catalyst lowers the barrier by 18 kilojoules per mole. How many times does it speed up the forward reaction and the reverse one at 300 kelvins? What happens to the equilibrium constant?
>>> soluzione
Both by $e^{18{,}000/(8.314 \times 300)} = e^{7.22} \approx 1400$ times. The equilibrium constant, which is their ratio, stays unchanged.
:::

::: esercizio The temperature control required [avanzato]
To measure a constant with an uncertainty of one per cent, how stable does the temperature have to be with $E_a = 80$ kilojoules per mole at 310 kelvins?
>>> soluzione
$\Delta k/k = E_a \Delta T/(RT^2)$, so $\Delta T = 0.01 \times 8.314 \times 310^2/80{,}000 = 0.10$ degrees: a tenth of a degree is needed.
:::
