---
id: m16
titolo: The tolerances of the Vaca greenhouses
sottotitolo: Among the frames of abandoned greenhouses, the registers of the water distributed by the colony become the occasion for talking about the tolerances with which a community measures what it distributes; water meters and their maximum error, the three rules for packages, the checking instrument five times more precise than the tolerance and the choice of who bears the uncertainty
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: maximum error of the midpoint; interval containing the root; stopping criterion; certifying an approximation; checking in the original equations
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraph “From the exact solution to the controlled error”; Directive 2014/32/EU on measuring instruments, annex III (water meters); Directive 76/211/EEC on prepackaging, annex I; the registers of the greenhouses are invented
---
## The registers of the water {#registri}

The Domus vitreae Vaca were abandoned twenty-nine years ago, after a parasitic fungus destroyed three consecutive harvests. The light of the star would have been enough for the crops; the water instead arrived from the colony {{colonia}}, through a pipeline and a meter. Among the broken frames a few cultivated plants have survived and gone wild again. Nerina Orlandini brings the class here for a reason other than botany: in the archive of the colony the registers of the water delivered to the greenhouses are kept, month by month, and every number in those registers was a measurement with an error.

Iacopo Testoni has spent weeks calculating roots with a guaranteed error. Now the question is how a community guarantees the error of the quantities that it exchanges: the water delivered, the packaged food, the energy. To answer, the class looks at how the regulations on the Earth, from which the colony copied its own, solved it.

## The water meter {#contatore}

In the European Union water meters are governed by Directive 2014/32/EU on measuring instruments. For water up to 30 °C the maximum permissible error is 2% when the flow rate is in the upper zone, between a flow rate called transitional and the maximum, and 5% in the lower zone, between the minimum flow rate and the transitional one. A meter that reads 1000 litres at a normal flow rate guarantees a true volume between 980 and 1020 litres.

Iacopo notices the detail that concerns the greenhouses. Drip irrigation makes the water pass slowly, and the meters of the greenhouses often worked in the lower zone, where the permissible error is 5%. A monthly reading of 24,000 litres meant a true volume between 22,800 and 25,200 litres: an interval 2400 litres wide, with the reading in the middle. It is the same structure as the midpoint of bisection, with an equal maximum error on both sides.

The same directive adds a sentence that Nerina has the class read twice: the meter must not exploit the maximum permissible error or systematically favour one of the parties. The tolerance covers the inevitable uncertainty of the measurement; using it always in the same direction would turn it into a transfer from those who receive to those who supply, or the opposite.

## The three rules of the packages {#confezioni}

For packaged products the tolerance works in another way. Directive 76/211/EEC fixes for every nominal quantity a tolerable negative error: 3% for packages between 300 and 500 grams, 15 grams between 500 grams and one kilogram, 1.5% between one and ten kilograms. A 500 g bag of flour therefore has a tolerable error of 15 g, and the packages must respect three rules. On average the content must not be less than the nominal quantity. The share of packages that lie below 485 g must be small, in general not over 2.5%. No package may lie below 470 g, that is, below twice the tolerable error.

Iacopo observes that here the tolerance is in one direction only: it speaks only of packages with less than the declared amount. Those who package bear the risk, because to respect the average and the lower limit they must set the machines a little above the nominal value. It is the choice of the safe side seen at the Lipa mine: when one direction of the error harms someone, the rule limits it more strictly.

## The instrument that checks {#controllo-strumento}

Those who check the packages must weigh them, and the inspector’s balance is wrong too. The same directive limits the error of the instrument used for the check to a fifth of the tolerable error, which for the 500 g bag means 3 g. With a balance that was wrong by as much as the tolerance, distinguishing a regular package from an irregular one would be impossible.

Iacopo recognises the idea. In the thermometer of the Marne outpost the stopping criterion had been chosen so that the calculation error was many times smaller than the tolerance of the sensor. Here the regulation does the same with the checking instrument: the error of those who check must be small compared with the error that is to be checked.

## Periodic verification {#periodica}

A meter respects the tolerance when it leaves the factory, and over the years it may lose it: deposits of limescale and the wear of the moving parts change its response. For this reason the instruments used in exchanges are verified again at regular intervals, with a sample of known volume. In the registers of the Vaca greenhouses the dates of these verifications appear, one every two years, and next to them the deviation found: $-0.8\%$, then $-1.5\%$, then $-3.1\%$ in the last verification before the abandonment. The meter always read less than the water delivered, and the deviation grew.

Iacopo observes that a deviation always of the same sign is precisely what the directive forbids exploiting, even when it stays within the tolerance. A random deviation is compensated over time, a systematic one accumulates: with $-3\%$ on 24,000 litres a month, in a year it is a matter of over 8600 litres delivered without being recorded. The council of the colony replaced the meter. Nerina links the episode to the thermometer of the Marne outpost, where the calibration at the ice point served to discover a systematic deviation that no calculation would have corrected.

## Who bears the uncertainty {#chi}

Nerina sums up the lesson in a question: every measurement has an interval of uncertainty, and the community must decide where it falls. The meter divides it into equal parts between those who supply and those who receive, and forbids exploiting it on one side only. The packages move it all onto those who package. A crane with a guaranteed load moves it onto safety. They are different choices, and none comes from mathematics: mathematics says how wide the interval is, the community decides how to use it.

In the registers of the Vaca greenhouses there is a note from the last year of activity. The council of the colony, while the fungus was destroying the harvests, decided to charge the greenhouses the reading of the meter reduced by 5%, the lower limit of the interval. In a year of losses, the colony chose to bear the uncertainty of the measurement itself.

## Check questions {#domande}

::: esercizio A reading in the lower zone [base]
A meter that works in the lower zone reads 2400 litres. Between which values does the true volume lie?
>>> soluzione
With a maximum error of 5%, between $2400\cdot0.95=2280$ and $2400\cdot1.05=2520$ litres.
:::

::: esercizio The 250 g jar [base]
For packages between 200 and 300 g the tolerable negative error is 9 g. What are the two limits, the one that a few packages may exceed and the one that none may exceed, for a 250 g jar?
>>> soluzione
$250-9=241$ g, below which at most a small share of packages may lie, and $250-18=232$ g, below which none may lie.
:::

::: esercizio The inspector’s balance [base]
What maximum error may the balance used to check a 1 kg bag, which has a tolerable error of 15 g, have?
>>> soluzione
A fifth of the tolerable error: $15/5=3$ g.
:::
