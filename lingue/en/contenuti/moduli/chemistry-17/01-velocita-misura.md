---
id: m01
titolo: How fast a reaction goes
sottotitolo: The definition of the rate of a reaction and its sign, the difference between average and instantaneous rate, the ways in which the laboratory of {{colonia}} measures it by following a colour, a pressure or a conductivity, and why on {{pianeta}} the question about time comes before every other
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: reaction rate; average velocity and instantaneous velocity; measuring velocity; factors that change the rate; orders of magnitude
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17A; J. E. House, Principles of Chemical Kinetics, 2nd edition, Academic Press, 2007, chapter 1; IUPAC, Compendium of Chemical Terminology (Gold Book), entries “rate of reaction” and “rate of consumption”; Book of the galaxy, chapter “Reaction rate”, sections “The rate of a reaction”, “Average rate and instantaneous rate” and “How the rate is measured”
c-gr: g/9.81
---
## The reactor that waits {#reattore}

In the chemical department of {{colonia}} there is a reactor that the team calls “the slow one”. It produces an additive for the seals, and one cycle lasts eleven days. Dagny Solheim shows it to Rasmus Thorvald’s class and says the sentence with which she begins every shift: “On this planet chemistry works. It’s time that’s short.”

Thermochemistry says how much energy a reaction exchanges, stoichiometry how much product it can give, the yield how much it really gives. None of the three says when. That question has a discipline of its own, kinetics, and it begins with a definition.

## The definition {#definizione}

The rate of a reaction measures how fast the concentrations change. For a substance that is consumed, the concentration decreases and its change is negative; for one that forms, it increases. So that the rate comes out positive in every case, it is written with whatever sign is needed:

$$v = -\frac{\Delta[\mathrm{A}]}{\Delta t} \qquad\text{for a reactant},\qquad v = +\frac{\Delta[\mathrm{P}]}{\Delta t} \qquad\text{for a product}.$$

The units are moles per litre per second. In systems where the concentrations stay constant, such as a solid being consumed, other measures are used, for example the mass lost per day or the thickness corroded per year.

## The coefficients count {#coefficienti}

There is a complication that Anjali Raghunathan wants cleared up at once. In the reaction $\mathrm{2\,N_2O_5 \rightarrow 4\,NO_2 + O_2}$ nitrogen dioxide forms four times faster than oxygen, and the pentoxide disappears twice as fast as oxygen forms. If one said simply “the rate of the reaction”, the number would depend on which substance one looks at.

The convention solves the problem by dividing by the coefficient:

$$v = -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} = +\frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = +\frac{\Delta[\mathrm{O_2}]}{\Delta t} .$$

Defined in this way, the rate of the reaction is a single one, and from it the rates of consumption and formation of every substance are obtained by multiplying by the coefficient. The students notice that the link between the three rates is the same stoichiometric ratio they have used for moles: stoichiometry goes on holding, applied to changes instead of amounts.

## Average and instantaneous {#media}

A reaction slows down as it proceeds, because the reactants are consumed. The ratio between the change in concentration and the interval of time therefore gives an average rate, which depends on the interval chosen; the instantaneous rate is the value towards which that average tends as the interval shortens, that is, the slope of the curve of concentration against time, with its sign changed for reactants.

| Interval (min) | Initial $[\mathrm{A}]$ | Final $[\mathrm{A}]$ | Average rate (mol L⁻¹ min⁻¹) |
|---|---|---|---|
| 0-10 | 1.000 | 0.780 | 0.0220 |
| 10-20 | 0.780 | 0.608 | 0.0172 |
| 20-30 | 0.608 | 0.474 | 0.0134 |
| 30-40 | 0.474 | 0.370 | 0.0104 |

The table shows the slowing down. The initial rate, that is, the instantaneous one at time zero, is the largest of all, and for this reason it is the quantity that chemists prefer to measure: at that instant the concentrations are those that were put into the vessel, and no product has yet begun to interfere.

## How it is measured {#misura}

Measuring a rate means following a concentration over time. The laboratory of {{colonia}} uses four roads, chosen according to the reaction.

| Method | What it follows | Suited to |
|---|---|---|
| spectrophotometer | the absorbance at one wavelength | reactions with a coloured substance |
| manometer | the pressure in a closed vessel | reactions that form or consume gas |
| conductivity meter | the conductivity of the solution | reactions that change the number or the type of ions |
| sampling and titration | the concentration of a stopped sample | slow reactions, where sampling does not disturb |

The first three are continuous and leave the mixture intact; the fourth requires stopping the reaction in the sample taken, by cooling it suddenly or diluting it a lot, because the titration takes minutes during which the reaction would go on.

On {{pianeta}} there is a fifth method, impracticable elsewhere, and it consists in waiting. Many reactions, at the temperature of the surface, are so slow that a sample left outside changes measurably within weeks, and Saoirse Bannon’s laboratory has a rack of exposed specimens with the date engraved on them. The oldest has been there for nine years, and its surface has changed as much as that of a specimen on Earth in an afternoon.

## What it depends on {#fattori}

Five factors change the rate of a reaction, and the class lists them with examples from the colony.

The **nature of the reactants**: a reaction between ions in solution can finish in microseconds, one between molecules with strong bonds can take years.

The **concentration**: more particles in a volume mean more encounters, and almost always a higher rate. It is the factor that the rate law describes.

The **temperature**: it is the most powerful factor, and on this planet the most evident. The next chapter quantifies it; for now it is enough to say that a typical reaction doubles its rate every ten degrees, and that between the temperature of the surface, {{Tc|0}} degrees, and that of a laboratory on Earth there are seventy degrees of difference.

The **contact surface**: in reactions between different phases the area matters, and this is why the ore is ground before it is treated.

The **catalyst**: a substance that speeds up the reaction without being consumed, opening a different and easier path for the same molecules. In Dagny’s slow reactor a better catalyst would reduce the eleven days to a few hours, and it is the reason why the colony has been looking for one for two years.

## The orders of magnitude {#ordini}

Before closing, Anjali lines up the time scales of reactions, because intuition, in kinetics, is built on orders of magnitude more than on formulas.

| Reaction | Characteristic time |
|---|---|
| neutralisation of a strong acid with a strong base | microseconds |
| explosion of an ignited mixture | milliseconds |
| effervescence of bicarbonate in vinegar | seconds |
| cooking of a food | minutes |
| setting of a cement | hours and days |
| corrosion of a painted steel | years |
| transformation of diamond into graphite | billions of years |

Between the first row and the last there are more than twenty orders of magnitude, and all those transformations obey the same laws. Kinetics is the discipline that explains how so large an interval can arise from small differences in the energy of bonds and in temperature.

The students notice that the scale lacks an intermediate row useful for their work: reactions that last days, that is, precisely those of the slow reactor, are the most awkward to study, because they need repeated measurements for weeks and a surveillance that nobody wants to do. This is why the laboratory measures them at higher temperatures and then extrapolates, with the method that the next chapter will introduce.

## Why time matters more elsewhere {#tempo}

Rasmus closes the visit with the sum that makes kinetics a practical subject on {{pianeta}}. The slow reactor takes eleven days per cycle: in a terrestrial year it does thirty-three cycles, and the colony uses the additive at the pace of forty. The difference is covered with a second reactor, with a stock, or with a catalyst.

Dagny adds the consideration that interests her most. A slow reactor takes up space, heat and surveillance for the whole time it works, and in a colony where every cubic metre is dug in the rock that cost is paid in full. The rate of a reaction, here, is measured in plant volume, and a shorter cycle frees space for something else.

## An example followed from beginning to end {#esempio}

Anjali shows the class a complete measurement, made the week before in the laboratory. The reaction is the decomposition of hydrogen peroxide, $\mathrm{2\,H_2O_2 \rightarrow 2\,H_2O + O_2}$, followed with the manometer, because oxygen is the only gas produced and its pressure grows in proportion to the quantity formed.

The vessel contains a hundred millilitres of 0.200 molar solution, with a pinch of manganese dioxide as a catalyst. The manometer records the pressure every ten seconds; from the pressure, with the gas equation, one obtains the moles of oxygen, and from those, with stoichiometry, the moles of hydrogen peroxide consumed, which are twice as many.

After three minutes the pressure stops growing: the reaction is over. The total corresponds to 0.0100 moles of oxygen, that is, to the 0.0200 moles of hydrogen peroxide put in at the beginning, and this closes the balance and confirms that the measurement followed the whole reaction. The initial rate, read from the slope of the first points, turns out to be 0.0044 moles per litre per second for the hydrogen peroxide.

Rasmus points out to the class the three things that make the measurement reliable: the balance that agrees at the end, the temperature kept constant in a bath, and the fact that the quantity measured, the pressure, is linked to the concentration by a known, linear relation. Without any one of these three, the curve would remain a drawing without numbers.

## Questions {#esercizi}

::: esercizio The three rates [base]
In the reaction $\mathrm{2\,N_2O_5 \rightarrow 4\,NO_2 + O_2}$ oxygen forms at 0.0040 moles per litre per second. At what rate is the pentoxide consumed and at what rate does the dioxide form?
>>> soluzione
The pentoxide is consumed at $2 \times 0.0040 = 0.0080$ and the dioxide forms at $4 \times 0.0040 = 0.016$ moles per litre per second.
:::

::: esercizio The average speed [base]
In twelve minutes the concentration of a reactant falls from 0.850 to 0.610 moles per litre. What is the average rate of consumption?
>>> soluzione
$0.240/12 = 0.0200$ moles per litre per minute, that is, $3.3 \times 10^{-4}$ moles per litre per second.
:::
