---
id: m18
titolo: Summary of matter and density
sottotitolo: The formulas, the quantities, the reference values and the map of the concepts of the modules of {{pianeta}}, with the links between one module and another
tipo: sintesi
livello: base
minuti: 25
luogo: sito:spedizione, sito:sonda
concetti: definition of density; units of measurement and conversions; density of gases; Archimedes' principle; floating and relative density; density of mixtures; propagation of uncertainty in a ratio; separation techniques; conservation of mass
fonti: BIPM, The International System of Units (SI Brochure), 9th edition, 2019; W. M. Haynes (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016; Book of the galaxy, chapter “Matter, properties and density”, summary
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-rcm: rair/1000
---
## What this summary is for {#scopo}

The modules of {{pianeta}} have approached matter and density from many sides: with a field chapter, an experiment, a table, a history, an error, a case from the colony. This summary gathers in a few pages what is worth remembering and shows how the ideas are linked. It does not replace the modules, because formulas without the reasoning that justifies them are soon forgotten; it serves to find a result again and to see in which module it is explained.

## Quantities and units {#grandezze}

| Quantity | Symbol | SI unit | Laboratory unit |
|---|---|---|---|
| Mass | $m$ | kg | g |
| Volume | $V$ | m³ | L, mL, cm³ |
| Density | $\rho$ | kg/m³ | g/cm³, g/mL, kg/L |
| Weight | $P$ | N | |
| Pressure | $p$ | Pa | bar, kPa |
| Absolute temperature | $T$ | K | |
| Molar mass | $M$ | kg/mol | g/mol |

Between the units of density $1\un{g/cm^3} = 1\un{g/mL} = 1\un{kg/L} = 1000\un{kg/m^3}$ holds. One litre equals one cubic decimetre; one millilitre, one cubic centimetre.

## The fundamental relations {#formule}

The definition of density and its two inversions:

$$\rho = \frac{m}{V}, \qquad m = \rho V, \qquad V = \frac{m}{\rho} .$$

The weight, which depends on the planet, and the mass, which does not depend on the place: $P = mg$, with $g = {{g|2}}\un{m/s^2}$ on {{pianeta}}.

The density of an ideal gas, derived from the equation of state:

$$\rho = \frac{pM}{RT} .$$

For the colony’s air, with an average molar mass of about {{mair|1}} grams per mole, it is about {{rair|2}} kilograms per cubic metre.

Archimedes’ buoyant force and the condition for floating:

$$S = \rho_f\, g\, V_{\mathrm{in}}, \qquad \frac{V_{\mathrm{in}}}{V} = \frac{\rho_c}{\rho_f} .$$

The density from hydrostatic weighing, in which gravity cancels:

$$\rho = \frac{m}{m - m_{\mathrm{in}}}\,\rho_f .$$

The density of a mixture, with the hypothesis of additive volumes:

$$\frac{1}{\rho} = \sum_i \frac{w_i}{\rho_i}, \qquad \rho = \sum_i \varphi_i \rho_i .$$

The propagation of uncertainty in a quotient of independent quantities:

$$\left(\frac{u_\rho}{\rho}\right)^2 = \left(\frac{u_m}{m}\right)^2 + \left(\frac{u_V}{V}\right)^2 .$$

## Values to keep in mind {#valori}

| Material | Density (g/cm³) | Note |
|---|---:|---|
| Air of {{pianeta}} | about {{rcm|5}} | {{Tc|0}} degrees, {{pBar|2}} bar |
| Ethanol | 0.789 | at 20 degrees |
| Ice | 0.917 | at 0 degrees |
| Water | 0.9972 | at 25 degrees; maximum 0.99997 at 3.98 degrees |
| Quartz | 2.65 | |
| Aluminium | 2.70 | |
| Calcite | 2.71 | |
| Magnetite | 5.18 | |
| Iron | 7.87 | |
| Silver | 10.49 | |
| Gold | 19.32 | |
| Osmium | 22.59 | the densest element |

## The map of the concepts {#mappa}

At the centre of the map there is the definition of density as a ratio between two extensive quantities, mass and volume, which gives an intensive quantity. From here four branches start.

The first branch concerns conditions. Density depends on temperature, a little in solids and liquids and a great deal in gases, for which it also depends on pressure and on molar mass. Water is an exception between zero and four degrees. This branch is developed in the chapter on light air and in the dialogue on the ice in the tank.

The second branch concerns measurement. Density is measured with a calliper and a balance, with a graduated cylinder, with hydrostatic weighing, with a hydrometer and with a pycnometer; every method has its own uncertainty, which propagates in the ratio. It is dealt with in the laboratory of the three methods, the biography of the hydrometer, the story of Hiero’s crown and the report on the travertine.

The third branch concerns floating, that is Archimedes’ principle and the comparison between the average density of a body and that of the fluid. It is developed in the chapter on weighing under water, the dialogue on the ice and the chronicle of the drums carried off by the flood.

The fourth branch concerns mixtures. The density of a mixture is calculated with the rule of additive volumes when the interactions between the components are weak, and is measured when they are strong; from the density one goes back to the composition. Differences in density, together with differences in size and in other properties, make it possible to separate the components of a heterogeneous mixture. It is dealt with in the register of the reference solutions, the proof on the density of mixtures and the case of the sand of the well.

Two general ideas run through all the branches. The first is the distinction between mass and weight, which on a planet other than the Earth stops being a subtlety. The second is the conservation of mass: in physical changes, such as the melting of ice, the mass stays the same while the volume, and hence the density, can change.

## Mistakes to avoid {#errori}

The exercises and the colony’s discussions have brought to light some recurring errors, which it is worth having before one’s eyes all together.

- Confusing mass with density, and judging a material dense because an object weighs a lot. A heavy object may simply be large.
- Taking the arithmetic mean of the densities of the components weighted by the mass fractions. With mass fractions one averages the specific volumes; the mean of the densities holds with volume fractions.
- Forgetting the temperature. A density without a temperature is an incomplete figure, for liquids at the third or fourth digit, for gases already at the first.
- Believing that the volume of a solution is the sum of the volumes of the components. For ethanol and water the contraction exceeds three per cent.
- Writing a result with all the figures of the calculator. The number of figures follows the uncertainty.
- Reasoning on volumes instead of masses in problems of melting and floating. Mass is conserved, volume changes with the state.
- Regarding density as proof of identity. Density rules out many hypotheses and confirms few; two different materials can have the same density, such as gold and tungsten.

## Check questions {#controllo}

::: esercizio Where gravity cancels [base]
List two density measurements described in the modules in which the planet’s gravity cancels and one in which it has to be known.
>>> soluzione
It cancels in hydrostatic weighing, where one takes the ratio between two weights, and in floating, where the immersed fraction is a ratio between densities. It is needed instead when one wants to derive a mass from a force read on a dynamometer, for example to convert the reading of an electronic balance into kilograms.
:::
