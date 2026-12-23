---
id: m15
titolo: Five degrees too many
sottotitolo: The chronicle of a ruined batch at {{colonia}}: a thermostat five degrees out of calibration, a side reaction that at that temperature becomes competitive, the diagnosis made with two activation energies and the change that has protected the department ever since
tipo: cronaca
livello: applica
minuti: 40
luogo: sito:relitto
concetti: Arrhenius equation; activation energy; comparison between two temperatures; catalysts; intermediates and transition states; orders of magnitude
fonti: K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 8; O. Levenspiel, Chemical Reaction Engineering, 3rd edition, Wiley, 1999, chapter 7; J. V. Nicholas, D. R. White, Traceable Temperatures, 2nd edition, Wiley, 2001, chapter 6; Book of the galaxy, chapter “Temperature and activation”, section “Common mistakes”
---
## First day: the wrong batch {#primo}

Reactor number three of {{colonia}} produces the binder that holds together the insulating panels of the tunnels. A batch takes two days, and the product comes out as a dense, transparent liquid.

Monday’s batch comes out cloudy, with a yellowish sediment at the bottom, and the acceptance test rejects it: the binder does not hold. Zeynep Aydın stops the line and begins to look for the cause, because a lost batch is four hundred kilograms of raw material and two days of reactor.

## Second day: the hypotheses {#secondo}

There are four hypotheses, and the team writes them on the board: different raw material, contamination, wrong reaction time, wrong temperature.

The first two fall within half a day. The raw material comes from the same drum as the three previous batches, which were successful; the reactor had been washed with the usual procedure, and the control blank is clean.

The register of times shows a regular cycle, forty-eight hours as always.

There remains the temperature. The temperature log gives 72 degrees for the whole batch, the design value, and the regulator’s graph is a flat line.

## Third day: the thermometer {#terzo}

Olof Lindén suggests distrusting the flat line. A regulator shows the temperature that its sensor reads, and a sensor out of calibration produces a perfectly flat line at the wrong value.

The team takes to the reactor the laboratory’s calibrated thermometer, the one that is compared every six months with the ice point, and immerses it beside the sensor. The regulator says 72.0 degrees; the calibrated thermometer says 77.3.

The sensor had been replaced three weeks earlier, during maintenance, with a spare taken from the wreck’s store: a compatible model, never calibrated, with an error of five degrees.

## Fourth day: why five degrees are enough {#quarto}

Zeynep takes the case to class, because Ingvild Rasch has asked for it as an example. The question is how five degrees out of seventy can ruin a batch.

The answer lies in the two reactions. The one wanted has an activation energy of 58 kilojoules per mole; the side reaction, which produces the yellowish sediment, has one of 105. Five degrees, from 345 to 350 kelvins, speed up the first by a factor of

$$\exp\!\left[\frac{58{,}000}{8.314}\left(\frac{1}{345} - \frac{1}{350}\right)\right] = e^{0.289} = 1.34 ,$$

and the second by $e^{0.523} = 1.69$. The ratio between the two rates, that is, the selectivity, therefore gets worse by twenty-six per cent.

It does not seem much, and the class asks how it can be enough. Zeynep explains that the side reaction produces a compound that, once formed, acts as a trigger for the formation of more of the same compound: twenty-five per cent more at the beginning becomes, in forty-eight hours, a visible sediment.

## Fifth day: the change {#quinto}

The immediate correction was to replace the sensor with a calibrated one. There have been three permanent changes.

Every reactor now has two independent sensors, of different makes, and the regulator gives a warning if they differ by more than one degree. It is the principle of redundancy, the same that the colony applies to air and water.

Spare sensors are calibrated before going into the store, and bear a label with the date and the correction.

The temperature log gives, beside the regulator’s value, a weekly check with the laboratory’s calibrated thermometer.

## What has remained {#rimasto}

The wreck’s store remains the main source of spare parts, because the colony cannot manufacture them all; the lesson therefore concerns the checking, instead of the origin.

Ingvild reports to the class the line that Zeynep has had written at the head of the log: in a chemical department, temperature is the quantity that is measured most often and checked least, and it is also the one with the greatest effect.

Olof adds the corollary that concerns selectivity. When two reactions have different activation energies, heating always favours the one with the higher barrier. If the reaction wanted is the one with the lower barrier, as in this case, the temperature should be kept as low as the cycle time allows: haste, in chemistry, is paid for in purity.

## What it cost and what it taught {#costato}

Zeynep puts the balance of the episode in writing, because the meeting asks for it for every batch lost.

The direct cost is four hundred kilograms of raw material, two days of reactor and six hours of the team’s time for disposing of the failed batch. The indirect cost is the week’s delay in the supply of the insulating panels, which put off the closing of a new tunnel.

The gain, says Zeynep, is of two kinds. The first is having found a weakness before it produced worse damage: the same uncalibrated sensor, mounted on the oxygen reactor, would have had much more serious consequences.

The second is the measurement of the two activation energies, which nobody had ever determined for this reaction. The team obtained them on purpose to explain the episode, by doing four trials at four temperatures, and now they are in the log: they serve to choose the working temperature and to know how strict the control has to be.

Ingvild reports to the class Zeynep’s final observation: an incident analysed well leaves behind it more knowledge than three successful batches, and the only way to obtain it is to measure instead of being satisfied with the cause found.

## Questions {#esercizi}

::: esercizio The selectivity that gets worse [medio]
With barriers of 58 and 105 kilojoules per mole, by how much does the ratio between the two rates get worse in going from 345 to 360 kelvins?
>>> soluzione
The first speeds up by $e^{0.843} = 2.32$, the second by $e^{1.526} = 4.60$: the ratio gets worse 1.98 times, that is, the share of the by-product almost doubles.
:::

::: esercizio The uncalibrated sensor [medio]
Why does a sensor out of calibration produce a perfectly flat graph?
>>> soluzione
Because the regulator chases the value read by the sensor and holds it: the graph shows the stability of the regulation, instead of the accuracy of the temperature.
:::

::: esercizio The best working temperature [medio]
If the reaction wanted has a barrier of 58 and the side reaction one of 105 kilojoules per mole, is it better to work hot or cold? What limits how far down one can go?
>>> soluzione
It is better to work cold, because as the temperature is lowered the selectivity improves. The descent is limited by the cycle time, which grows, and by the temperature at which the mixture becomes too viscous or freezes.
:::
