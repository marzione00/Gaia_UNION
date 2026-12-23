---
id: m04
titolo: The blue salt that turns white
sottotitolo: How many water molecules copper sulfate holds: a measurement by heating, the data of three groups and the errors that shift the result
tipo: laboratorio
livello: applica
minuti: 40
luogo: minore:affioramento, sito:avamposto
concetti: hydrates and water of crystallisation; molar mass; conversions between mass, moles and particles; percentage composition; significant figures in molar calculations
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Brooks/Cole, 2014, chapter on gravimetric analysis; W. M. Haynes (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, entry “copper(II) sulfate pentahydrate”; Book of the galaxy, chapter “The mole and the amount of substance”, paragraph “Hydrates and analysis by heating”
c-ma: 159.61
c-mw: 18.015
c-mp: ma+5*mw
c-pw: 5*mw/mp*100
c-m0: 2.500
c-m1: m0*ma/mp
c-x1: (m0-m1)/mw/(m1/ma)
c-mb: 1.652
c-xb: (m0-mb)/mw/(mb/ma)
c-mc: 1.561
c-xc: (m0-mc)/mw/(mc/ma)
c-u: sqrt(2)*0.001
c-ux: u/(m0-m1)*x1
---
## The question {#domanda}

In the laboratory stores at {{colonia}} there is a jar of light blue crystals, labelled “copper sulfate”. Elio Sartori uses it for an experiment with his class in the outpost near the outcrop, where the colony has fitted out a small teaching laboratory. Crystalline copper sulfate is blue because each formula unit holds some water molecules bound to the copper ion; on heating it loses the water and turns into a white powder. The question of the experiment is how many water molecules there are for each unit of copper sulfate, that is, the value of $x$ in the formula $\mathrm{CuSO_4\cdot}x\,\mathrm{H_2O}$.

## The materials and the method {#metodo}

Each group has a porcelain crucible, a hotplate, a desiccator and a balance with a resolution of one milligram. The procedure is that of gravimetric analysis, which measures masses before and after a transformation.

1. Heat the empty crucible, let it cool in the desiccator and weigh it; repeat until two consecutive weighings differ by less than two milligrams.
2. Weigh about 2.5 grams of crystals into the crucible.
3. Heat with care, stirring, until all the powder has turned white, then let it cool in the desiccator and weigh.
4. Heat again for ten minutes, cool and weigh, and repeat until the mass stays constant.

The desiccator is a closed vessel with a substance that absorbs moisture. It is needed because the anhydrous sulfate, cooling in the air of the dome, would take up water again from the moisture around it, and its mass would grow during the weighing.

## The theory of the calculation {#teoria}

The mass lost is the mass of the water; the mass left is that of the anhydrous sulfate, with molar mass {{ma|2}} grams per mole. The ratio between the moles of water and the moles of sulfate gives $x$:

$$x = \frac{n_{\mathrm{H_2O}}}{n_{\mathrm{CuSO_4}}} = \frac{(m_0 - m_1)/M_{\mathrm{H_2O}}}{m_1/M_{\mathrm{CuSO_4}}} .$$

The known formula of the salt is the pentahydrate, $\mathrm{CuSO_4\cdot 5H_2O}$, with molar mass {{mp|2}} grams per mole, of which {{pw|2}}% is water. Starting from {{m0|3}} grams of crystals, the mass expected after complete heating is therefore {{m1|3}} grams.

## The data of the three groups {#dati}

| Group | Initial mass (g) | Final mass (g) | calculated $x$ |
|---|---:|---:|---:|
| A | 2.500 | {{m1|3}} | {{x1|2}} |
| B | 2.500 | {{mb|3}} | {{xb|2}} |
| C | 2.500 | {{mc|3}} | {{xc|2}} |

Group A obtained a result that coincides with the formula of the pentahydrate. Groups B and C strayed from it, in opposite directions, by more than the uncertainty of the weighings can explain.

## The expected uncertainty {#incertezza}

Each weighing is uncertain by about one milligram. The mass of the water is the difference between two weighings, with an uncertainty of about {{u|4}} grams, small compared with the 0.9 grams lost. Carrying this uncertainty through the calculation, $x$ is uncertain by about {{ux|3}}: less than a hundredth. The deviations of groups B and C, of several tenths, are therefore errors of procedure, too large to be random fluctuations.

## What happened {#errori}

Group B obtained a value of $x$ that is too low, {{xb|2}}. Its final mass is too high: the sample lost less water than it contained. The most likely causes are heating stopped too soon, before constant mass, or cooling outside the desiccator, during which the sulfate took up a little water again. The group’s register confirms the first hypothesis: a single weighing after heating, with no repeats. The dehydration of copper sulfate takes place in several stages, and the last water molecules, more strongly bound, come away only above two hundred degrees.

Group C obtained a value that is too high, {{xc|2}}. Its final mass is too low: the sample lost more mass than the water it contained. The register notes that towards the end of the experiment the white powder had turned dark grey in places. Heated too much, above about six hundred degrees, anhydrous copper sulfate begins to decompose, losing sulfur trioxide and leaving copper oxide, which is black. The mass lost is then more than just water, and the calculation, which puts it all down to water, overestimates $x$.

## Why the water gives the colour {#colore}

The change of colour is more than a convenient indicator. In the crystal of the pentahydrate each copper ion is surrounded by four water molecules, arranged at the corners of a square, and by two oxygen atoms of the sulfate groups, above and below. The water molecules bound to the copper alter the energies of the ion’s outermost electrons, which absorb red and orange light: the crystal appears in the complementary colour, blue. The fifth water molecule sits instead among the sulfate ions, far from the copper, held by hydrogen bonds. When the water leaves, the copper ion is surrounded only by the oxygens of the sulfates, the absorption shifts out of the visible and the powder looks white. A drop of water on the white powder turns it blue again at once, with a slight warming: the reverse reaction releases the energy that the heating had supplied.

## A variant from the planet {#vuoto}

Elio proposes to the class a variant that can be done only on an airless planet. A sample of blue crystals is placed, at the temperature of the laboratory, in the airlock of one of the exits, where a vacuum is made before the outer hatch is opened. In the vacuum the crystals slowly lose part of their water even without being heated, and after a few days the blue has paled: water of crystallisation has a vapour pressure of its own, and if the pressure around the crystal is lower, the water escapes. Weighing the sample before and after shows that the loss stops at an intermediate value, because the last water molecules, more strongly bound, stay in the crystal. It is a demonstration that the water of a hydrate is part of the structure, bound with forces that differ from molecule to molecule, and that calling it moisture would be misleading.

## Check questions {#controllo}

::: esercizio A different salt [medio]
A hydrate of magnesium sulfate, $\mathrm{MgSO_4\cdot}x\,\mathrm{H_2O}$, loses 51.2% of its mass on heating. Calculate $x$, with the molar mass of the anhydrous salt 120.37 grams per mole.
>>> soluzione
A hundred grams hold 51.2 grams of water, that is, 2.842 moles, and 48.8 grams of anhydrous salt, that is, 0.4054 moles. The ratio is about 7.01: the salt is the heptahydrate, $\mathrm{MgSO_4\cdot 7H_2O}$.
:::

::: esercizio The sign of the error [base]
If a group forgets to use the desiccator and weighs the crucible still lukewarm in the air of the dome, does the value of $x$ come out higher or lower than the true one?
>>> soluzione
Lower. The anhydrous salt takes up water again from the air during cooling and weighing: the final mass comes out too high, the mass of water lost too low, and the ratio between moles of water and moles of salt decreases.
:::
