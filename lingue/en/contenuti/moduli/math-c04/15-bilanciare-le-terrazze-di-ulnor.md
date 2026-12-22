---
id: m15
titolo: Balancing the Ulnor terraces
sottotitolo: [sottotitolo] The reaction that builds the travertine pools becomes a homogeneous linear system, with one equation for each chemical element; balancing a reaction means looking for its smallest whole-number solutions, and the proportions between the coefficients say how much rock is deposited
tipo: ponte
livello: applica
minuti: 35
luogo: raro:travertino
concetti: linear systems and position of the lines; substitution, comparison and elimination; proportions; from the text to the equation; solution set
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Proportions and systems” and “Building the equation from the text”; Antoine-Laurent Lavoisier, Traité élémentaire de chimie, Paris, 1789
c-pco: co2*pBar
c-rco: co2*pBar/0.00042
---
## [tit] The stepped pools {#vasche}

The Scalae Ulnor are nine travertine pools arranged in steps, each lower than the last along the slope. The groundwater, rich in carbon dioxide, dissolves limestone at depth; when it comes to the surface it loses carbon dioxide, and calcium carbonate precipitates. The deposit grows faster on the rims, where the water flows quickly and loses more gas, and so the pools rise and stay full.

Arrigo Sacchetti takes Livia Righini to the terraces for a sampling requested by the geochemists of {{colonia}}. The sign at the site shows the reaction,
$$\mathrm{Ca^{2+}+2\,HCO_3^-\longrightarrow CaCO_3+CO_2+H_2O},$$
and Livia asks where those numbers in front of the formulas come from, the 2 in front of the hydrogencarbonate ion and the unwritten 1s. Arrigo answers that they come from a system of equations.

## [tit] One equation for each element {#elementi}

In a chemical reaction the atoms are rearranged without being created or destroyed: this is the conservation of mass, which Antoine-Laurent Lavoisier placed at the foundation of chemistry in the treatise of 1789. Every element must appear with the same number of atoms before and after the reaction, and the total electric charge must be conserved too.

Livia writes the unknown coefficients as letters:
$$a\,\mathrm{Ca^{2+}}+b\,\mathrm{HCO_3^-}\longrightarrow c\,\mathrm{CaCO_3}+d\,\mathrm{CO_2}+e\,\mathrm{H_2O}.$$
Counting the atoms of each element we obtain one linear equation per element:

- calcium: $a=c$;
- hydrogen: $b=2e$;
- carbon: $b=c+d$;
- oxygen: $3b=3c+2d+e$;
- charge: $2a-b=0$, because the calcium ion carries two positive charges, the hydrogencarbonate ion one negative, and the products are neutral.

There are five equations in five unknowns, all with a zero constant term: a homogeneous system. A homogeneous system always has the solution with all the unknowns equal to zero, which here says nothing useful, because it describes a reaction without substances. The interesting solutions are the others.

## [tit] Solving by substitution {#soluzione}

Livia fixes one of the unknowns, $a=1$, and obtains the others one after another. From the calcium $c=1$, from the charge $b=2$, from the hydrogen $e=1$, from the carbon $d=b-c=1$. The oxygen equation, left out of the steps, remains and becomes a check: $3\cdot2=6$ on the left, $3+2+1=6$ on the right. The coefficients are $1,2,1,1,1$, precisely those on the sign.

Every multiple of the solution is again a solution: $2,4,2,2,2$ describes the same reaction with doubled quantities. The non-zero solutions form a family of proportional numbers, and balancing chooses the one with the smallest whole coefficients. That the five equations leave a single unknown free, and therefore a single family of proportions, depends on the fact that one of the equations is a consequence of the others: the oxygen served only as a check. If two had been left free, the formula would have described two different reactions mixed together, and the balancing would not have been unique.

## [tit] When there are too many solutions {#troppe}

Arrigo shows Livia a case in which the balancing is not unique. For the formula $a\,\mathrm{H_2}+b\,\mathrm{O_2}\to c\,\mathrm{H_2O}+d\,\mathrm{H_2O_2}$, with water and hydrogen peroxide among the products, there are two equations: hydrogen, $2a=2c+2d$; oxygen, $2b=c+2d$. There are four unknowns, and two of them are left free. With $c=2$ and $d=0$ we obtain $2\,\mathrm{H_2}+\mathrm{O_2}\to2\,\mathrm{H_2O}$; with $c=0$ and $d=1$ we obtain $\mathrm{H_2}+\mathrm{O_2}\to\mathrm{H_2O_2}$; every other solution is a combination of the two.

The system therefore says that the formula describes two independent reactions, which can take place in any proportion. Which proportion really occurs depends on the conditions, and has to be measured: algebra conserves the atoms and leaves to chemistry the task of choosing. A homogeneous system with too many free unknowns signals that the question, as it is written, mixes several phenomena.

## [tit] An example from the volcanoes {#vulcani}

The fumaroles around the colony emit hydrogen sulphide, which oxidises in the air. Arrigo asks Livia to balance the reaction
$$a\,\mathrm{H_2S}+b\,\mathrm{O_2}\longrightarrow c\,\mathrm{SO_2}+d\,\mathrm{H_2O}.$$
The equations are: sulphur, $a=c$; hydrogen, $2a=2d$; oxygen, $2b=2c+d$. With $a=1$ we have $c=1$, $d=1$ and $2b=3$, that is $b=3/2$. A fractional coefficient is acceptable for the system, but chemistry counts whole molecules: multiplying everything by 2 we obtain
$$\mathrm{2\,H_2S+3\,O_2\longrightarrow2\,SO_2+2\,H_2O}.$$
The passage from fractions to integers is a proportion: we multiply all the coefficients by the least common multiple of the denominators.

A more demanding case comes from the sulphur mine, where pyrite, an iron sulphide, is roasted in a furnace. For $a\,\mathrm{FeS_2}+b\,\mathrm{O_2}\to c\,\mathrm{Fe_2O_3}+d\,\mathrm{SO_2}$ the equations are $a=2c$ for the iron, $2a=d$ for the sulphur and $2b=3c+2d$ for the oxygen. With $c=1$: $a=2$, $d=4$, $2b=11$. Multiplying by 2: $4\,\mathrm{FeS_2}+11\,\mathrm{O_2}\to2\,\mathrm{Fe_2O_3}+8\,\mathrm{SO_2}$.

## [tit] How much rock is deposited {#deposito}

The proportions between the coefficients become proportions between quantities. Each calcium ion that precipitates produces one unit of calcium carbonate and releases one molecule of carbon dioxide. The geochemists estimate that the water of the terraces, going down from one pool to the next, deposits about 2 millimoles of calcium carbonate per litre. In one cubic metre of water, a thousand litres, 2 moles then precipitate, and with a molar mass of 100 grams per mole 200 grams of travertine are deposited, while 2 moles of carbon dioxide, 88 grams, are released. A spring that pours out one litre per second thus deposits about 17 kilograms of rock a day, if the estimate holds all day long.

The loss of carbon dioxide also depends on the air. On this planet the partial pressure of carbon dioxide, that is the fraction of the gas multiplied by the total pressure, is about {{pco|2}} bar, about {{rco|0}} times that of the Earth’s air. Water that comes to the surface in contact with air so rich in the gas probably releases less of it than on Earth, and the geochemists want to understand whether the terraces grow more slowly for this reason: a question that will lead to another system, that of chemical equilibria.

## What remains {#bilancio}

Balancing a reaction means solving a homogeneous linear system, with one equation for each element and one for the charge. The zero solution always exists and is useless; the useful solutions form a family of proportional numbers, from which we choose the one with the smallest integers. An equation that turns out to be a consequence of the others serves as a check. Finally, the proportions between the coefficients become proportions between masses, and make it possible to estimate how much rock grows on the rims of the pools.

## Check questions {#controllo}

::: esercizio [blocco] The oxygen check [medio]
In the travertine reaction, check that the charge equation, $2a=b$, is obtained from the other four with $a=1$.
>>> soluzione
With $a=1$, the calcium gives $c=1$. The equations for hydrogen, carbon and oxygen give $b=2e$, $b=1+d$ and $3b=3+2d+e$. Substituting $d=b-1$ and $e=b/2$ into the last: $3b=3+2b-2+b/2$, that is $b/2=1$ and $b=2$. We obtain $2a=b$ without using the charge equation, which is therefore a consequence of the others.
:::

::: esercizio [blocco] The combustion of sulphur [medio]
Balance the reaction $a\,\mathrm{S_8}+b\,\mathrm{O_2}\to c\,\mathrm{SO_2}$.
>>> soluzione
The sulphur gives $8a=c$, the oxygen $2b=2c$. With $a=1$: $c=8$ and $b=8$. The balanced reaction is $\mathrm{S_8+8\,O_2\to8\,SO_2}$.
:::

::: esercizio [blocco] The mass released [medio]
If the water of the terraces deposited 3 millimoles of calcium carbonate per litre, how many grams of carbon dioxide would be released for each cubic metre of water? The molar mass of carbon dioxide is 44 grams per mole.
>>> soluzione
Each mole of carbonate deposited releases one mole of carbon dioxide. In a thousand litres 3 moles are deposited, so 3 moles of gas are released, that is $3\cdot44=132$ grams.
:::
