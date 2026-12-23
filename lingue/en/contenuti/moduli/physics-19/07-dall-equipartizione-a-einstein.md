---
id: m07
titolo: From equipartition to Einstein
sottotitolo: Proof, in the cave of the crystals, of the Dulong-Petit law starting from equipartition, and then of Einstein’s formula for the average energy of a quantum oscillator, derived from the Boltzmann factor with a geometric series and used to explain why diamond has such a low specific heat
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:cristalli
concetti: Dulong-Petit law; Einstein model; Boltzmann factor; microstates and multiplicity; molar heat capacities at constant volume and pressure
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraphs “The classical harmonic solid and the Dulong-Petit law” and “The quantum oscillator and the Einstein model”; A. Einstein, “Die Plancksche Theorie der Strahlung und die Theorie der spezifischen Wärme”, Annalen der Physik 22 (1907)
c-x: 1320/T
c-fd: (1320/T)^2*exp(1320/T)/(exp(1320/T)-1)^2*100
c-cd: 3*8.314*(1320/T)^2*exp(1320/T)/(exp(1320/T)-1)^2
c-cdk: 3*8.314*(1320/T)^2*exp(1320/T)/(exp(1320/T)-1)^2/0.012
c-fc: (240/T)^2*exp(240/T)/(exp(240/T)-1)^2*100
c-f3: (1320/300)^2*exp(1320/300)/(exp(1320/300)-1)^2*3*8.314
---
## The cave {#grotta}

The Crystalli Alza fill a cave in the basalt, discovered by the miners during an excavation: transparent prisms up to a metre long, grown over thousands of years from the hot water that circulated in the rock. Itzel Ramírez takes Lukas Steiner there to collect a fragment, and Lukas, who has just measured the specific heat of travertine, asks how the specific heat of a crystal can be predicted without measuring it.

Itzel answers that physics has two answers, a classical one and a quantum one, and that the second was born precisely from the failure of the first. She derives them one after the other in a notebook, leaning on a prism.

## The crystal as a collection of springs {#molle}

In a crystal every atom vibrates around its position in the lattice, held back by the forces of the neighbouring atoms. For small displacements, the restoring forces are proportional to the displacements, and every atom behaves like a harmonic oscillator in three dimensions. Its energy is the sum, along each direction, of a kinetic energy and of an elastic potential energy:

$$E = \sum_{i=x,y,z} \left( \frac{p_i^2}{2m} + \frac{1}{2}\kappa\,x_i^2 \right).$$

The energy contains six quadratic terms: three in the components of the momentum, three in the displacements.

## The classical result {#classico}

The equipartition theorem assigns to every quadratic term an average energy of $\tfrac{1}{2}k_BT$. Every atom therefore has an average energy of $6 \times \tfrac{1}{2}k_BT = 3k_BT$, and a crystal of $N$ atoms has an internal energy

$$U = 3Nk_BT.$$

The heat capacity is the derivative of the energy with respect to the temperature: $C = 3Nk_B$. For one mole of atoms, with $Nk_B = R$, the molar capacity is

$$C_m = 3R \approx 24.9\ \text{J/(mol·K)},$$

independent of the substance and of the temperature. It is the [Dulong-Petit law](unit:physics-19#s-6-5), which the two French physicists had found in 1819 by measuring many solid elements. For solids the volume changes very little with temperature, and the distinction between the capacities at constant volume and at constant pressure is small.

## The problem of diamond {#diamante}

The law works well for copper, iron, silver and many other elements at room temperature. It fails instead for diamond, boron, silicon, and for all solids at very low temperatures. Diamond, at room temperature, has a molar capacity of about 6 J/(mol·K), a quarter of the one predicted; as it is heated, its capacity grows and slowly approaches $3R$. Equipartition has no room for a capacity that depends on temperature, and in the nineteenth century the behaviour of diamond remained a riddle.

## The quantum oscillator {#quantistico}

In 1907 Albert Einstein proposed treating every atom as a quantum oscillator, in the wake of the idea with which Max Planck had explained black-body radiation. An oscillator of frequency $\nu$ can have only the energies $E_n = n\varepsilon$, with $n = 0, 1, 2, \dots$ and a quantum $\varepsilon = h\nu$. We neglect the energy of the lowest level, which is constant and does not contribute to the heat capacity.

In equilibrium at temperature $T$, the probability that the oscillator is in level $n$ is proportional to the Boltzmann factor, $e^{-n\varepsilon/(k_BT)}$. Let us set $y = e^{-\varepsilon/(k_BT)}$, a number between zero and one. The sum of the probabilities, before normalisation, is a geometric series:

$$Z = \sum_{n=0}^{\infty} y^n = \frac{1}{1-y}.$$

The average energy is the sum of the energies weighted with the probabilities:

$$\langle E \rangle = \frac{1}{Z}\sum_{n=0}^{\infty} n\varepsilon\,y^n = \varepsilon\,(1-y)\sum_{n=0}^{\infty} n\,y^n.$$

The sum $\sum n\,y^n$ is $y/(1-y)^2$, as can be verified by differentiating the geometric series with respect to $y$ and multiplying by $y$. We obtain

$$\langle E \rangle = \varepsilon\,\frac{y}{1-y} = \frac{\varepsilon}{e^{\varepsilon/(k_BT)} - 1}.$$

## The two limits {#limiti}

The formula contains both regimes. If the quantum is small compared with the thermal energy, $\varepsilon \ll k_BT$, the exponential is about $1 + \varepsilon/(k_BT)$, and the average energy becomes $k_BT$: the classical result for an oscillator in one dimension, with its two quadratic terms. If the quantum is large, $\varepsilon \gg k_BT$, the average energy becomes about $\varepsilon\,e^{-\varepsilon/(k_BT)}$, a very small number: almost always the oscillator is in the lowest level, and thermal collisions are not enough to excite it.

Every atom has three oscillators, one per direction. Differentiating the energy of one mole with respect to the temperature we obtain the molar capacity of the [Einstein model](unit:physics-19#s-6-5):

$$C_m = 3R\,\frac{x^2\,e^x}{(e^x - 1)^2}, \qquad x = \frac{\theta_E}{T},$$

where $\theta_E = \varepsilon/k_B$ is the Einstein temperature of the solid. For $T \gg \theta_E$ the fraction tends to one, and we find Dulong and Petit again; for $T \ll \theta_E$ the capacity falls exponentially towards zero.

## Diamond explained {#numeri}

Diamond is made of light atoms bound by very strong forces, and its atoms vibrate at extremely high frequencies. Einstein, comparing his formula with the measurements of the German physicist Heinrich Friedrich Weber, chose for diamond a characteristic temperature of about 1320 K. With that value, at 300 K the formula gives a molar capacity of about {{f3|1}} J/(mol·K), in excellent agreement with the measurements.

At the temperature of the cave, {{T|0}} K, the ratio $x$ is about {{x|2}}, and the formula gives {{fd|0}} per cent of $3R$, about {{cd|1}} J/(mol·K), that is {{cdk|0}} J/(kg·K). For copper, with a characteristic temperature of around 240 K, the same formula gives {{fc|0}} per cent of $3R$: at the planet’s temperature copper follows Dulong and Petit almost perfectly, while diamond stays very far from it. The prisms of the cave, made of atoms of silicon and of oxygen, are in an intermediate situation.

## A step in the history of quanta {#storia}

Einstein’s article of 1907 had an importance that goes beyond diamond. Until then the idea of quanta, introduced by Planck in 1900, had concerned radiation alone, and many physicists considered it a mathematical device. Einstein showed that the same idea explained a property of ordinary matter, measurable with a calorimeter: it was the first time that quantisation came out of the black body.

For some years the work went almost unnoticed. It was Walther Nernst, in Berlin, who gave it weight: his laboratory measured the specific heats of many solids at lower and lower temperatures, with liquid air and then with liquid hydrogen, and found that they all fell towards zero in the cold, as Einstein had predicted. In the autumn of 1911, at the first Solvay congress in Brussels, dedicated to radiation and quanta, Einstein gave the closing report precisely on the problem of specific heats.

Nernst’s measurements also revealed the limit of the model: in extreme cold the specific heat fell more slowly than predicted. Debye’s model, the following year, would correct that flaw. The history of the specific heat of solids is thus one of the roads by which quantum physics entered the physics of matter.

## Summary {#riassunto}

An atom in a crystal behaves like a harmonic oscillator in three dimensions, with six quadratic terms in its energy. Equipartition assigns to it an average energy $3k_BT$, and the molar capacity of a solid turns out to be $3R$: the Dulong-Petit law. Diamond and solids at low temperature violate it. Einstein treated the oscillators as quantum ones, with energies in steps; with the Boltzmann factor and a geometric series we obtain an average energy $\varepsilon/(e^{\varepsilon/k_BT} - 1)$, which tends to $k_BT$ at high temperature and to zero at low temperature. The capacity of the Einstein model explains the low specific heat of diamond, while metals such as copper, with lower frequencies, follow Dulong and Petit already at room temperature.

## Check questions {#controllo}

::: esercizio Dulong and Petit for silver [base]
With a molar mass of 108 g/mol, what specific heat does the Dulong-Petit law predict for silver?
>>> soluzione
$3R/0.108 \approx 231$ J/(kg·K), close to the measured value of about 235.
:::

::: esercizio The sum of the series [medio]
Verify that $\sum_{n=0}^{\infty} n\,y^n = y/(1-y)^2$ by differentiating the geometric series.
>>> soluzione
Differentiating $\sum y^n = 1/(1-y)$ with respect to $y$ we obtain $\sum n\,y^{n-1} = 1/(1-y)^2$; multiplying by $y$ we have the result.
:::

::: esercizio Hot diamond [avanzato]
At what temperature does diamond reach about 90 per cent of the Dulong-Petit value, according to the Einstein model with $\theta_E = 1320$ K? Use the fact that the fraction is about 0.90 for $x \approx 1.1$.
>>> soluzione
$T = \theta_E/x \approx 1320/1.1 \approx 1200$ K, more than nine hundred degrees Celsius.
:::
