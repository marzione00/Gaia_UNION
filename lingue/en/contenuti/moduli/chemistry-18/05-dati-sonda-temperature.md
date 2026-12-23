---
id: m05
titolo: A curve that bends
sottotitolo: The data of a probe on {{pianeta}} that measures the same reaction at ten temperatures, the Arrhenius plot that turns out curved instead of straight, the three possible explanations and the test that chose one of them
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: Arrhenius plot; activation energy; Arrhenius equation; intermediates and transition states; catalysts; orders of magnitude
fonti: K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapters 4 and 12; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17D; I. Chorkendorff, J. W. Niemantsverdriet, Concepts of Modern Catalysis and Kinetics, 3rd edition, Wiley-VCH, 2017, chapter 2; Book of the galaxy, chapter “Temperature and activation”, section “The Arrhenius plot”
---
## The data {#dati}

A probe set beside the plant of {{colonia}} measures the same reaction in a small thermostatted reactor, at ten temperatures between 270 and 360 kelvins, twice for each. Olof Lindén hands the table to Ingvild Rasch’s class.

| $T$ (K) | $1/T$ (10⁻³ K⁻¹) | $k$ (s⁻¹) | $\ln k$ |
|---|---|---|---|
| 270 | 3.704 | $1.1 \times 10^{-4}$ | −9.11 |
| 290 | 3.448 | $6.2 \times 10^{-4}$ | −7.39 |
| 310 | 3.226 | $2.9 \times 10^{-3}$ | −5.84 |
| 330 | 3.030 | $1.1 \times 10^{-2}$ | −4.51 |
| 345 | 2.899 | $2.3 \times 10^{-2}$ | −3.77 |
| 360 | 2.778 | $3.9 \times 10^{-2}$ | −3.24 |

## First observation: there is no straight line {#curva}

The students plot the points and find a curve. Between 270 and 310 kelvins the slope is about $-6800$ kelvins; between 330 and 360, about $-5000$. The apparent activation energy therefore goes from 57 to 42 kilojoules per mole as the temperature grows: the plot bends downwards.

Ingvild at once stops the hasty conclusion that somebody proposes, that is, that the Arrhenius equation is wrong. The equation describes a single reaction path; a curvature means that the system has more than one path, or that something changes with temperature.

## The three possible explanations {#tre}

Olof lists them, because they are the ones that are always considered.

The first is two parallel reactions, with different activation energies, leading to the same product or to different products. At low temperature the one with the lower barrier dominates, at high temperature the one with the higher barrier, and the overall plot bends. In this case, however, the curvature would go in the opposite direction: the slope would become steeper as the temperature grows, because the high-barrier path would gain the upper hand.

The second is a change of determining step. If the mechanism has two steps with different barriers, the slowest may change as the temperature varies, and the apparent activation energy goes from that of one step to that of the other. The curvature, in this case, goes precisely in the direction observed.

The third is diffusion control. At high temperature the reaction becomes so rapid that the slow step is the transport of the reactants: diffusion depends little on temperature, with apparent activation energies of 10 or 20 kilojoules per mole, and the plot flattens. This curvature too goes in the direction observed.

## Second observation: how to tell them apart {#distinguere}

Between the second and third explanations the class proposes two tests, and Olof confirms that they are precisely the ones the probe has carried out.

The stirring test: if the rate at the high temperatures depends on how much the mixture is stirred, the control is by diffusion. The probe repeated the measurements at 360 kelvins with the stirrer at half and at double speed, and the constant stayed the same to within two per cent. Diffusion control is excluded.

The viscosity test: on adding a more viscous solvent, a reaction under diffusion control slows down a lot, one under chemical control very little. This test too gave a negative result.

There remains the second explanation, that is, the change of determining step, and it is consistent with the two-step mechanism that the laboratory had already proposed for this reaction.

## Third observation: what to do with it {#farne}

Ingvild asks what use it is, in practice, to know that the plot is curved.

It serves two purposes, Olof replies. The first concerns extrapolation, which should be avoided here: a straight line drawn through the hot points would predict, at 260 kelvins, a constant four times greater than the true one. Anyone who sized a plant for the cold with those numbers would build a reactor that was too small.

The second is choosing where to act. Since at low temperature the step with a barrier of 57 kilojoules per mole dominates, a catalyst that lowers that barrier speeds up the process under the conditions of the colony; one that acts on the other step would be useful only at high temperatures, where the process already goes well.

The students notice the difference from the previous planet: there a law that changed signalled a fault or a limit, here it signals a piece of information about the mechanism that can be exploited.

## Fourth observation: what to report {#riportare}

Olof closes by showing how the laboratory reports a measurement like this one, because a curved plot requires more attention than a straight line.

The first rule is to state the interval. Instead of writing “activation energy 50 kilojoules per mole”, the report gives two values with their intervals: 56 between 270 and 310 kelvins, 42 between 330 and 360.

The second is to state that the plot is curved, and in which direction. Whoever receives the report and wants to extrapolate thus knows that there is no straight line, and that the extrapolation has to be made with the right stretch.

The third is to report the diagnostic tests carried out, with their negative outcomes. Knowing that the stirring and the viscosity have been tested and excluded is worth as much as knowing which explanation was chosen, because it saves the reader from doing the same tests again.

Ingvild points out the difference from a school exercise, where the answer is a number. In a laboratory report the answer is a number with its interval of validity, the list of what has been excluded and the reason why one explanation was chosen instead of another.

## Questions {#esercizi}

::: esercizio The slope in the two stretches [medio]
From the data, calculate the apparent activation energy between 270 and 290 kelvins.
>>> soluzione
The slope is $(-7.39 + 9.11)/((3.448 - 3.704)\times 10^{-3}) = -6720$ kelvins, so $E_a \approx 56$ kilojoules per mole.
:::

::: esercizio The wrong extrapolation [medio]
With the slope of the hot stretch, $-5000$ kelvins, what constant would be predicted at 260 kelvins starting from the point at 360 kelvins? What is the true value, from the cold slope?
>>> soluzione
With the hot slope, $\ln k = -3.24 - 5000 \times (3.846 - 2.778)\times 10^{-3} = -8.58$, that is, $1.9 \times 10^{-4}$. With the cold slope, starting from the point at 270 kelvins, $\ln k = -9.11 - 6800 \times (3.846 - 3.704)\times 10^{-3} = -10.08$, that is, $4.2 \times 10^{-5}$: four times less.
:::

::: esercizio The stretch to use [medio]
To predict the rate at 250 kelvins, which of the two stretches of the curved plot is it best to extrapolate, and why?
>>> soluzione
The cold one, measured between 270 and 310 kelvins: it is the closest to the temperature of interest and corresponds to the determining step that dominates at low temperature.
:::
