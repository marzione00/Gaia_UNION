---
id: m12
titolo: A boulder for a pond
sottotitolo: A Fermi estimate of the limestone needed to neutralise an acidic pool
tipo: stima
livello: base
minuti: 20
luogo: minore:affioramento
concetti: neutralisation and stoichiometry; pH and pOH; strong acids and bases; carbonate equilibria and precipitation of limestone
fonti: Book of the galaxy, chapters “Acids, bases and pH” and “Stoichiometry and limiting reactant”; density of compact limestone from tables of applied geology (about 2.7 tonnes per cubic metre); the dimensions of the pool are stated assumptions
c-ar: 300
c-dp: 1.2
c-vol: ar*dp*1000
c-hp: 10^(-2.5)
c-tot: 2*hp*vol
c-ncc: tot/2
c-mkg: ncc*100.09/1000
c-mrock: 2700
c-nb: mrock/mkg
c-tot2: 2*10^(-2.2)*vol
c-mkg2: tot2/2*100.09/1000
c-vc: mkg/mrock
c-lato: vc^(1/3)
c-ab: 6*lato^2
c-ag: 6*vc/0.001
c-rg: round(ag/ab/10)*10
---
## The question {#domanda}

Beside an outcrop of grey limestone, half an hour’s walk from the colony, a young technician looks at a yellowish pool that steams in the hot air. It is one of the acidic pools of the area, with a pH of 2.5. He wonders whether it would be enough to break a boulder off the outcrop and throw it into the pool to neutralise it. Nobody has ever measured the pool precisely; a Fermi estimate will say whether we are talking of a stone, a boulder or a quarry.

## The hypotheses {#ipotesi}

1. The pool is about 15 metres wide and about 20 long: an area of about {{ar}} square metres.
2. The average depth is about {{dp|1}} metres. The volume is therefore about {{vol|0}} litres.
3. The pH of 2.5 corresponds to a concentration of free hydronium ion of about {{hp|4}} moles per litre. As in the case of the abandoned mine, part of the acidity is hidden in the dissolved metal ions; the total acidity is assumed to be twice the free one.
4. The limestone of the outcrop is almost pure calcium carbonate, with a molar mass of 100 grams per mole and a density of about {{mrock}} kilograms per cubic metre.
5. All the carbonate reacts. It is an optimistic assumption, which we shall correct at the end.

## The calculation {#calcolo}

The total acidity of the pool is

$$n_{\mathrm{H^+}} = 2 \times {{hp|4}}\ \mathrm{mol/L} \times {{vol|0}}\ \mathrm{L} \approx {{tot|0}}\ \mathrm{mol}.$$

Every mole of calcium carbonate neutralises two moles of hydronium ion, according to the reaction

$$\mathrm{CaCO_3} + 2\,\mathrm{H_3O^+} \rightarrow \mathrm{Ca^{2+}} + \mathrm{CO_2} + 3\,\mathrm{H_2O} ,$$

so about {{ncc|0}} moles of carbonate are needed, that is, about {{mkg|0}} kilograms. A cubic metre of limestone weighs about {{mrock}} kilograms: a boulder of one cubic metre contains about {{nb|0}} times the limestone needed. The answer, at first sight, is that one boulder is more than enough.

## What the estimate says {#conclusione}

The result has two aspects, one reassuring and one deceptive. The reassuring one is that the quantity of base needed is modest: about a hundred kilograms, the load of a wheelbarrow. The deceptive one is the idea that it is enough to throw the boulder into the pool. Assumptions 5 and 1 deserve a revision.

A whole boulder exposes to the water only its outer surface, a few square metres. The reaction takes place on that surface and slows down when the surface becomes covered with gypsum and hydroxides, as happens to the granules of the limestone channels. To neutralise the pool in a reasonable time the limestone has to be crushed to gravel or powder, and spread over the whole pool; even so, part of it will stay unused.

Then there is a deeper problem. The pool is acidic because it is continually fed by the gases rising from underground, rich in hydrogen sulfide that is oxidised to sulfuric acid. Neutralising the present contents of the pool is like emptying a leaking boat with a bucket: if the leak stays open, the acid forms again. The estimate has answered the question asked, that is, how much limestone is needed for the acid present today. The useful question would be another: how much acid enters the pool every day. To estimate it one would have to measure how fast the pH falls again after a treatment.

## A boulder or a bag of gravel {#superficie}

A second estimate makes the problem of the boulder quantitative. The {{mkg|0}} kilograms of limestone needed take up a volume of about {{vc|3}} cubic metres. Gathered into a single cubic block, they would have a side of about {{lato|2}} metres and an outer surface of about {{ab|1}} square metres. Crushed into granules of one millimetre, their total surface rises to about {{ag|0}} square metres, because the surface of a set of granules is about six times the volume divided by the diameter of the granules.

The rate at which limestone reacts is proportional to the exposed surface. The same limestone, in granules of one millimetre, therefore reacts about {{rg|0}} times faster than in a single block. It is the reason why neutralisation plants use gravel or powder, and why effervescent tablets dissolve faster if they are crushed. The same idea, that the surface counts as much as the quantity, reappears in all the chemistry of reactions between a solid and a solution.

## How much the errors weigh {#errori}

Errors in the dimensions of the pool are passed on linearly: a pool twice as deep requires twice the limestone. Errors in the pH weigh more, because pH is a logarithm. If the true pH were 2.2 instead of 2.5, the acid would be double, and about {{mkg2|0}} kilograms would be needed instead of {{mkg|0}}. Three tenths of a unit of pH are worth as much as doubling the depth. In an estimate of this kind it is therefore best to measure the pH with care and to accept a greater uncertainty in the dimensions.

## Check questions {#controllo}

::: esercizio The more acidic pool [base]
Repeat the estimate for a pool of the same dimensions with a pH of 1.9, keeping the other assumptions. By how much does the mass of limestone grow?
>>> soluzione
The concentration of free hydronium ion goes from $10^{-2.5}$ to $10^{-1.9}$, that is, it grows $10^{0.6} \approx 4$ times. The mass of limestone too grows about four times, to about 450 kilograms.
:::

::: esercizio The bucket and the leak [medio]
After the treatment the pH of the pool goes back from 6 to 2.5 in about twenty days of the planet. Estimate how much limestone would be needed every day to keep it neutral.
>>> soluzione
In twenty days all the neutralised acidity comes back, so about a twentieth of the calculated acid enters every day. About ${{mkg|0}}/20 \approx 6$ kilograms of limestone a day are needed, spread in such a way that they can react.
:::
