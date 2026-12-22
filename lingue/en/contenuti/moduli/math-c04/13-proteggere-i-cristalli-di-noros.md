---
id: m13
titolo: Protecting the crystals of Noros
sottotitolo: [sottotitolo] Rain dissolves the great gypsum crystals exposed in a cavity opened by erosion; the colony compares three ways of protecting them, and the intersections of three straight lines, obtained from systems of two equations, show that the best choice depends on the time horizon
tipo: caso
livello: approfondisci
minuti: 40
luogo: raro:cristalli
concetti: from the text to the equation; linear systems and position of the lines; linear equations; proportions; equations with a parameter
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Building the equation from the text”, “Proportions and systems” and “Linear equations and parameters”; the case is invented, with the data of the site
---
## [tit] The problem {#problema}

The Crystalli Noros are gypsum crystals up to 14 metres long, exposed when erosion opened the cavity in which they had grown. They formed over hundreds of thousands of years in water saturated with calcium sulphate, at an almost constant temperature: below about 58 degrees gypsum is more stable than anhydrite, which dissolves slowly and gives up its sulphate to the crystals. The flat faces follow the planes of the lattice of the atoms. In the open the rain wears them away, because gypsum dissolves in water, up to about 2.4 grams per litre.

The council of {{colonia}} wants to protect them, for research and because they are the most visited place in the area. Clelia Tornabuoni, who knows the minerals of the mine, is asked to prepare the comparison of the proposals, and involves Ortensia Balestrieri’s class. Livia Righini does the accounts.

## [tit] How fast they wear away {#consumo}

The first step is to understand whether the problem is urgent. Clelia starts from a prudent estimate: every year about 300 litres of rainwater per square metre run over the surface of the crystals, and the water, in the worst case, becomes saturated with gypsum before sliding away. Each square metre then loses $300\cdot2.4=720$ grams a year. Gypsum has a density of about 2.32 grams per cubic centimetre, that is $2.32\cdot10^6$ grams per cubic metre; the thickness lost in one year, written $s$, satisfies the linear equation
$$2.32\cdot10^6\cdot s=720,\qquad s\approx3.1\cdot10^{-4}\ \text{m},$$
about a third of a millimetre. In fifty years that makes a centimetre and a half: little for a crystal a metre thick, a great deal for the edges and the thin terminations, which are the most precious part for research. The estimate is an upper limit, because the water rarely becomes saturated; but it says that the damage is measured in decades.

## [tit] Three proposals {#proposte}

There are three proposals on the table, and Clelia translates them all into the same unit: the colony’s hours of work, the scarcest resource.

**Full cover.** A light canopy over the whole cavity costs 1200 hours of work to build and 10 hours a year in maintenance.

**Periodic treatment.** A transparent water-repellent varnish costs 200 hours for the first application and 60 hours a year for renewals and checks.

**Mixed solution.** A canopy over the largest crystals only, with the varnish on the others, costs 500 hours at the start and 35 hours a year.

Writing $t$ for the number of years, the overall costs are three linear functions:
$$C_1=1200+10t,\qquad C_2=200+60t,\qquad C_3=500+35t.$$
Each is a straight line in the plane of times and costs; the most economical proposal, after $t$ years, is the one whose line is lowest.

## [tit] Where the lines cross {#incroci}

Livia looks for the years in which two proposals cost the same. For the full cover and the treatment, the system $C=1200+10t$, $C=200+60t$ is solved by comparison: $1200+10t=200+60t$, that is $50t=1000$ and $t=20$ years, with a common cost of 1400 hours. For the treatment and the mixed solution, $200+60t=500+35t$ gives $t=12$ years and 920 hours. For the mixed solution and the full cover, $500+35t=1200+10t$ gives $t=28$ years and 1480 hours.

The three crossings divide time into intervals. Up to 12 years the treatment is best, since it costs little at the start. Between 12 and 28 years the mixed solution is best. Beyond 28 years the full cover is best, its high initial cost being repaid by the low maintenance. The crossing between cover and treatment, at 20 years, falls in an interval where both are beaten by the mixed solution, and so it is irrelevant to the choice. It is a detail that a table with only two proposals would have hidden.

## [tit] The mean cost per year {#medio}

A council member suggests another way of comparing the proposals: the mean annual cost, that is the total cost divided by the years. For the full cover it is $1200/t+10$, for the treatment $200/t+60$, for the mixed solution $500/t+35$. Equating two mean costs leads to the same equations as before, multiplied by $t$, which is positive: the break-even points remain at 12, 20 and 28 years. The mean cost, however, makes evident a fact that the lines showed less directly: the full cover, with a very long horizon, approaches 10 hours a year, while the treatment never falls below 60. Two different ways of looking at the same numbers lead to the same conclusions, and the second helps to explain them.

## [tit] Sensitivity to the data {#sensibilita}

A council member points out that the maintenance of the mixed canopy might cost more than expected, because small canopies are exposed to the wind from several sides. Clelia replaces the value 35 with a parameter $m$, and works out the crossings again: with the treatment, $200+60t=500+mt$ gives $t=300/(60-m)$; with the full cover, $500+mt=1200+10t$ gives $t=700/(m-10)$. The mixed solution is the best in some interval only if the first crossing comes before the second:
$$\frac{300}{60-m}<\frac{700}{m-10},$$
with $10<m<60$. Multiplying by the two denominators, both positive in that interval, we obtain $300(m-10)<700(60-m)$, that is $1000m<45{,}000$, and so $m<45$. If the mixed maintenance exceeded 45 hours a year, the mixed solution would never be the most economical, and the choice would go back to two proposals. With exactly $m=45$, the three crossings coincide in a single point, at 20 years: the three lines pass through the same point.

## [tit] How much the estimate of the rain matters {#pioggia}

Another uncertainty concerns the rain. If 600 litres a year per square metre ran over the crystals instead of 300, the loss of thickness would double, because the mass dissolved is proportional to the volume of water. The costs of the three proposals, however, would stay the same, because the canopy and the varnish cost the same hours whatever the rain. Only the urgency would change, that is the time horizon the council considers reasonable, and with it the interval in which the decision falls. Clelia notes that the rain shifts the question, and leaves the answers already worked out untouched.

## The decision {#decisione}

The council reasons on a horizon of thirty years, the expected life of the colony in its present form, and the figures point to the full cover. Hours of work, however, are not the only criterion. The researchers ask to be able to observe the crystals in natural light, and a full canopy would make the cavity dark. The mixed solution leaves the central part uncovered, where the crystals are thicker and the loss of a third of a millimetre a year matters less. The council chooses the mixed solution, knowing that over thirty years it will cost about $500+35\cdot30=1550$ hours, fifty more than the full cover, and that the interval in which it is the best would vanish if the maintenance exceeded 45 hours a year.

Ortensia sums up the case for the class: the equations said how much each choice costs and where the boundaries between them lie; the parameter said how robust those boundaries are. The final decision put the numbers together with a criterion that the numbers alone did not contain.

## What remains {#bilancio}

The case of the crystals has shown three uses of equations in a decision. A linear equation estimated the urgency, translating the solubility of gypsum into a rate of wear. Three systems of two equations found the break-even points between the proposals, and with them the intervals of time in which each is best. An inequality with a parameter measured how much the conclusion depends on an uncertain figure. Every step produced numbers that can be checked, and the decision was able to set beside the numbers the value of natural light for research.

## Check questions {#controllo}

::: esercizio [blocco] A crossing [avanzato]
Check that the lines $C=200+60t$ and $C=500+35t$ meet at the point $(12;920)$, and explain what that point means for the colony.
>>> soluzione
For $t=12$: $200+720=920$ and $500+420=920$. The point says that after twelve years the two proposals have cost in total the same number of hours; before that the treatment is best, afterwards the mixed solution.
:::

::: esercizio [blocco] Three lines through one point [avanzato]
Show that for $m=45$ the line $C=500+mt$ passes through the crossing of the other two proposals.
>>> soluzione
The crossing of cover and treatment is $(20;1400)$. With $m=45$, $500+45\cdot20=1400$: the point belongs to the third line too, and the three lines are concurrent.
:::

::: esercizio [blocco] The thickness lost [avanzato]
If the rainwater became only one fifth saturated, that is dissolved 0.48 grams per litre, how many years would it take to lose one centimetre of thickness, with the other hypotheses of the estimate?
>>> soluzione
The annual loss becomes $300\cdot0.48=144$ grams per square metre, and the thickness $144/(2.32\cdot10^6)\approx6.2\cdot10^{-5}$ m. One centimetre takes $0.01/6.2\cdot10^{-5}\approx160$ years. The loss is proportional to the concentration, and one fifth of the concentration makes the time five times as long.
:::
