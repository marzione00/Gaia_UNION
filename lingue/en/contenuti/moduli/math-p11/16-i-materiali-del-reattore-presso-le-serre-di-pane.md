---
id: m16
titolo: The materials of the reactor near the Pane greenhouses
sottotitolo: The choices of a community that has to decide where to keep the radioactive materials of its own reactor, read through half-lives; the activity that decreases exponentially, the comparison between short-lived and long-lived substances, a mixture that is never halved in equal times, the centuries of custody and the responsibilities towards those who will live on the planet afterwards
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: first-order kinetics and half-life; microstates, multiplicity and entropy; dimensions and homogeneity of laws; orbital energy, vis-viva and the law of periods
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraph “La stessa frazione in tempi uguali”; half-lives of cobalt-60, strontium-90 and caesium-137 from the table of radionuclides in OpenStax, College Physics 2e, appendix B; the quantities of the colony’s reactor are invented
---
## An assembly among empty greenhouses {#assemblea}

The Pane greenhouses have been abandoned for eleven years. A parasitic fungus destroyed three harvests one after another, and the water to irrigate them had to come from the colony, too far away to justify the effort; the light of the star, seven tenths of that which reaches the Earth, would have been enough. The assembly of the colony {{colonia}} is meeting here because the rock base on which the greenhouses were built is one of the proposals under discussion. The small reactor that supplies energy to the outpost has accumulated radioactive materials: spent fuel and some metal parts made radioactive by neutrons. It has to be decided where to keep them. Tecla Pedrazzini has brought the class because the discussion uses, in every one of its steps, the mathematics of half-lives.

## Three substances, three clocks {#sostanze}

Bonifacio Brugnoli, who looks after the reactor, presents the three most important substances for the custody. Caesium-137 and strontium-90, produced by the fission of uranium, have half-lives of about thirty years and of 28.8 years. Cobalt-60, which forms in steel exposed to neutrons, has a half-life of 5.27 years. For each substance every nucleus has the same probability of decaying in every year, independently of its age, and the number of nuclei left after a time $t$ is
$$N(t)=N_0\,2^{-t/t_{1/2}}.$$
The activity, that is the number of decays per second, is proportional to the number of nuclei left, and decreases with the same law. Arcangelo Iacobelli works out how much remains after a century: of the caesium about a tenth, of the cobalt less than two millionths.

## How long the custody lasts {#durata}

The assembly wants to know for how long the materials will have to stay isolated. Bonifacio proposes a criterion: the activity must fall below a thousandth of the initial one. Since $2^{-10}=1/1024$, ten half-lives are needed: about 53 years for the cobalt, about 300 years for the caesium. A student in the class observes that three hundred years are more than ten generations, and that none of those present will see the end of the custody.

Tecla points out a less intuitive consequence of the model. For the same number of nuclei, the substance with the shorter half-life is the more active, because every nucleus has a greater probability of decaying in a year: the same number of nuclei initially produces about six times as many decays if it is cobalt-60 instead of caesium-137. Short-lived substances are the most dangerous in the first years and the first to run out; long-lived ones are less intense, but accompany the custody for centuries.

## A mixture that changes character {#miscela}

At the beginning, in the reactor’s deposit, the cobalt produces about ninety per cent of the total activity and the caesium ten per cent. Arcangelo follows the two components. After twenty years the cobalt has gone through almost four halvings and produces about 6.5 per cent of the total initial activity; the caesium produces about 6.3 of it. The two components are equivalent, and from then on the caesium dominates. The total activity is the sum of two exponentials, and its successive halvings last different times: in the first years it falls quickly, led by the cobalt, then it slows, led by the caesium. On a graph of the logarithm of the activity as a function of time the curve is made of two almost straight stretches with different slopes, joined around twenty years. Anyone who measured the activity only in the first years and extrapolated it with a single half-life would greatly underestimate the duration of the custody.

## The proposals {#proposte}

The proposals are three. The first is a shielded deposit dug into the rock base of the Pane greenhouses, far from the inhabited modules, with walls of regolith and ice that absorb the radiation. The second is to bury the materials deep under the ice, in a stable area. The third is to load them onto a shuttle and take them away from the planet.

Gregorio Cavazzuti examines the third with the laws of orbits. To leave the planet a load must reach the escape velocity, 9.4 kilometres per second, and every kilogram requires at least 44 megajoules of kinetic energy, besides that spent on lifting the rocket itself. The cost is high, and there is a risk that the calculation must include: an accident during the launch would scatter the materials in the atmosphere and on the ice around the colony. Ambrogina Tomasello asks instead a question about water: the ice of the second proposal is also the water reserve of the colony, and a leak, even a small one, might reach the tanks after decades.

## What mathematics decides {#decisione}

At the end Tecla asks the class to separate what the calculations have established from what remains to be decided. The calculations have established the times: half a century for the cobalt, three centuries for the caesium according to the criterion of the thousandth; the fact that the total activity changes character around twenty years; the minimum energy cost of a launch. Three things they have left open: which risk is acceptable, how much weight to give to the water reserve, and how to hand down to those who will live here three centuries from now the memory of a deposit that nobody will remember from direct experience. The assembly votes for the deposit in the rock of the Pane greenhouses, with a register kept in several copies, signs on the ground that can be understood even without knowing the colony’s language and a review of the project every ten years. Arcangelo observes that the register will have to survive longer than the caesium, and proposes writing it on metal plates.

## To discuss the choice {#esercizi}

::: esercizio The cobalt after twenty-one years [base]
What fraction of the initial cobalt-60 remains after 21 years, about four half-lives?
>>> soluzione
After four halvings there remains $2^{-4}=1/16$, about 6 per cent. With the exact value, $2^{-21/5.27}\approx0.063$.
:::

::: esercizio The caesium at one per cent [base]
How many years does it take for the activity of the caesium-137 to fall to one per cent of the initial one, with a half-life of 30 years?
>>> soluzione
We need $2^{-t/30}=0.01$, that is $t=30\log_2100\approx30\cdot6.64\approx199$ years, about two centuries.
:::

::: esercizio Strontium in place of caesium [medio]
If the long-lasting activity were due only to strontium-90, with a half-life of 28.8 years, by how much would the duration of the custody change with the criterion of the thousandth? Comment on the importance of the difference.
>>> soluzione
Ten halvings become 288 years instead of about 300. The difference, a dozen years in three centuries, is small compared with the uncertainties of the project: the decision depends on the order of magnitude, a few centuries, more than on the precise value.
:::
