---
id: m08
titolo: The crushed registers of the Isse outpost
sottotitolo: Six mistakes found in the registers of an abandoned outpost, each with its correction; a logarithm applied to a quantity with units, an absorbance read as a percentage, a reaction order deduced from the coefficients, a half-life believed constant, a neutral pH that takes no account of temperature and a period calculated with the wrong distance
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: dimensions and homogeneity of laws; Beer–Lambert law and absorbance; reaction orders and reversible reactions; first-order kinetics and half-life; pH and equilibrium of a weak acid; orbital energy, vis-viva and the law of periods
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Le dimensioni di una legge”, “L’ordine della reazione non si legge dai coefficienti”, “Una misura di luce diventa una concentrazione”, “Logaritmi, acidità e potenziale elettrico” and “Energia ed eccentricità”; the registers of the outpost are invented
---
## Modules under the ice {#avamposto}

The Isse outpost was left seventeen years ago, when the advance of the ice crushed the most exposed modules. In the modules still standing the instruments are still on the benches, covered by the fine dust that the wind lifts from the crevasses. Tecla Pedrazzini has accompanied the class of the colony {{colonia}} to recover the researchers’ registers, which contain calculations in chemistry, physics and astronomy. Many are correct; six contain mistakes that are still found today in students’ notebooks, and the lesson consists in recognising them.

## First mistake: the logarithm of a litre {#logaritmo}

One page studies the consumption of a substance in a tank and writes $\ln c=\ln(5\ \mathrm{mg/L})-kt$, then calculates $\ln(5\ \mathrm{mg/L})\approx1.61$. The number depends on the unit chosen: with grams per litre it would be $\ln0.005\approx-5.30$. A logarithm, like an exponential, can be calculated only of a pure number. The correction writes $\ln(c/c_0)=-kt$, with the ratio between two concentrations measured in the same unit, or else divides the concentration by a declared reference unit, as the definition of pH does with the standard concentration of one mole per litre. Arcangelo Iacobelli notes that the exponent $kt$ too must be a pure number: if $t$ is in hours, $k$ has to be expressed in the inverse of hours.

## Second mistake: an absorbance read as a percentage {#assorbanza}

Another page compares two samples: the first has absorbance 1, the second 2, and the researcher notes that the second “absorbs twice the light”. An absorbance of 1 means a transmittance of one tenth: ten per cent of the light passes, ninety is absorbed. An absorbance of 2 means a transmittance of one hundredth: ninety-nine per cent is absorbed. The second sample contains twice as much of the substance, because the absorbance is proportional to the concentration, but the light absorbed has gone from 90 to 99 per cent, and the light transmitted has been reduced ten times. The logarithmic scale turns ratios of transmittance into differences of absorbance.

## Third mistake: the order from the coefficients {#ordine}

A chemistry sheet considers the reaction of hydrogen with bromine, $\mathrm H_2+\mathrm{Br}_2\to2\,\mathrm{HBr}$, and writes the rate as $k[\mathrm H_2][\mathrm{Br}_2]$, taking the exponents from the coefficients of the equation. For this reaction the measurements, as early as the beginning of the twentieth century, gave a very different law: at the beginning of the reaction the rate grows with the square root of the concentration of bromine, and the hydrogen bromide produced slows it down. The reaction proceeds through a chain of intermediate steps, and the rate law reflects those steps. The stoichiometric coefficients say in what ratio the substances are consumed and formed; the exponents of the rate law are obtained from experiments.

## Fourth mistake: a half-life believed constant {#dimezzamento}

One register describes a second-order reaction, with $1/c$ growing linearly in time, and the first halving takes two hours. The researcher concludes that after six hours an eighth of the initial concentration will remain, as if half of it were lost every two hours. A constant half-life is a property of first order. In second order $c=c_0/(1+kc_0t)$, and the first halving imposes $kc_0=1/2$ per hour. After six hours $kc_0t=3$, and a quarter of the initial concentration remains: twice what was predicted. Every later halving lasts twice as long as the one before, two hours, then four, then eight.

## Fifth mistake: the neutral pH at every temperature {#neutro}

One page gives the pH of the meltwater just produced, at zero degrees: 7.47, with the comment “slightly basic”. The value 7 corresponds to neutral water only around 25 degrees. Pure water contains hydrogen ions and hydroxide ions in equal quantities, and their product, the ionic product of water, changes with temperature: at zero degrees its logarithm with the sign changed is about 14.94, and the neutral pH is half of it, about 7.47. The water of the register was therefore neutral. Tecla adds that the convention by which the pH goes from 0 to 14 is also a convenient reference for dilute solutions at room temperature, without universal mathematical value.

## Sixth mistake: the period with the minimum distance {#periodo}

The last page concerns a comet with a minimum distance from the star of 0.5 astronomical units and a maximum distance of 4.5. The researcher applies Kepler’s third law to the minimum distance and finds a period of $\sqrt{0.5^3}\approx0.35$ years, about four months. The law of periods uses the semi-major axis, half the sum of the extreme distances, which here is 2.5 astronomical units: the period is $\sqrt{2.5^3}\approx3.95$ years. Gregorio Cavazzuti, who is rereading the page with the class, observes that a simple check would have revealed the mistake: in four months the comet would have had to travel along an orbit that goes out to 4.5 astronomical units from the star, a little less than the distance of Jupiter from the Sun, at speeds much greater than those measured.

## What they have in common {#comune}

Tecla asks the class to find a common thread. Each mistake used a rule outside its field: the logarithm for a quantity with units, proportionality for a logarithmic scale, stoichiometry for kinetics, a property of first order for the second, a value valid at 25 degrees for another temperature, any distance at all in place of the semi-major axis. For each there is a quick check: the units of measurement, the inverse calculation of the transmittance, the comparison with the data, a second halving, the ionic product at the right temperature, the order of magnitude of the speed.

## To practise finding mistakes {#esercizi}

::: esercizio The light of an absorbance of one half [base]
A sample has absorbance 0.5. What percentage of the light is transmitted and what percentage absorbed?
>>> soluzione
The transmittance is $10^{-0.5}\approx0.316$: 31.6 per cent of the light passes and 68.4 per cent is absorbed.
:::

::: esercizio Two halvings of second order [base]
Correct the sentence: “After a time equal to twice the first half-life, a second-order reaction has consumed three quarters of the reactant”.
>>> soluzione
With $c=c_0/(1+kc_0t)$ and $kc_0t_{1/2}=1$, at the time $2t_{1/2}$ we have $c=c_0/3$: two thirds of the reactant have been consumed. Three quarters would be consumed only at the time $3t_{1/2}$.
:::

::: esercizio Neutral water at 60 degrees [medio]
At 60 degrees the ionic product of water has a logarithm with the sign changed equal to about 13.02. What is the pH of pure water at that temperature? Is a sample with pH 6.8 at 60 degrees acidic or basic?
>>> soluzione
In pure water the concentrations of hydrogen and hydroxide ions are equal, so the neutral pH is $13.02/2=6.51$. A sample with pH 6.8 has fewer hydrogen ions than neutral water at that temperature: it is slightly basic.
:::
