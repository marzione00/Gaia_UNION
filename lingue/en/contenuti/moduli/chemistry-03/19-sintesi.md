---
id: m19
titolo: Summary of the mole
sottotitolo: The quantities, the relations, the constants and the concept map of the modules of {{pianeta}}, with the links between one and another
tipo: sintesi
livello: base
minuti: 25
luogo: sito:faro, sito:relitto
concetti: amount of substance; molar mass; conversions between mass, moles and particles; Avogadro constant; molar volume of gases; empirical formula; mole ratios in reactions; moles of electrons and Faraday constant; hydrates and water of crystallisation
fonti: BIPM, The International System of Units (SI Brochure), 9th edition, 2019; E. Tiesinga et al., CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; Book of the galaxy, chapter “The mole and the amount of substance”, summary
---
## What it is for {#scopo}

The modules of {{pianeta}} have used the mole in many contexts: the ice of the craters, the electrolysis that produces oxygen and hydrogen, the shuttle’s propellant, the formulas obtained from analyses, the hydrates of the greenhouses and of the filters, the metrologists’ silicon sphere. This summary gathers the relations and constants to remember and shows the threads that tie the modules together, so that a result, and the place where it is explained, can be found again.

## Quantities, units and constants {#grandezze}

| Quantity | Symbol | Unit | Relation |
|---|---|---|---|
| Amount of substance | $n$ | mol | $n = N/N_A$ |
| Number of entities | $N$ | pure number | $N = n N_A$ |
| Mass | $m$ | g, kg | $m = nM$ |
| Molar mass | $M$ | g/mol | $M = m/n$ |
| Molar volume of an ideal gas | $V_m$ | L/mol | $V_m = RT/p$ |
| Charge | $Q$ | C | $Q = n_e F$ |

| Constant | Value |
|---|---|
| Avogadro constant | $N_A = 6.02214076\cdot10^{23}\un{mol^{-1}}$, exact |
| Faraday constant | $F \approx 96{,}485\un{C/mol}$ |
| Gas constant | $R \approx 8.314\un{J/(mol\,K)}$ |
| Molar volume at 0 °C and 1 bar | about 22.71 L/mol |
| Atomic mass unit | about $1.66054\cdot10^{-27}$ kg |

## The relations to remember {#relazioni}

The fundamental path goes from mass to moles and from moles to particles:

$$m \;\xrightarrow{\;\div M\;}\; n \;\xrightarrow{\;\times N_A\;}\; N .$$

In a balanced chemical equation the coefficients are ratios between moles. To go over to masses, each coefficient is multiplied by the molar mass of the substance:

$$2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{H_2} + \mathrm{O_2}: \qquad 36.03\un{g} \rightarrow 4.03\un{g} + 32.00\un{g} .$$

In electrolysis the amount of substance transformed depends on the charge: for a half-reaction that exchanges $z$ electrons per entity,

$$n = \frac{Q}{zF} .$$

For an ideal gas the molar mass is obtained from the measured density: $M = \rho R T/p$. At equal temperature and pressure equal volumes of gas contain the same number of molecules.

The empirical formula is obtained from the masses of the elements in a sample, dividing each by the molar mass of the element and reducing the ratios to whole numbers; the molecular formula is a multiple of the empirical one, fixed by the molar mass. For a hydrate $\mathrm{X\cdot}x\,\mathrm{H_2O}$ the number of water molecules is the ratio between the moles of water lost and the moles of anhydrous salt left.

## Values of the colony {#valori}

| Example | Value |
|---|---|
| Water molecules in a kilogram of pure ice | about 55.5 moles, $3.3\cdot10^{25}$ molecules |
| Oxygen from a kilogram of water | about 888 grams |
| Electrons for a mole of oxygen produced | 4 moles |
| Stoichiometric mass ratio of oxygen to hydrogen | about 7.94 |
| Water of crystallisation in gypsum | about 20.9% by mass |
| Magnesium sulfate in the heptahydrate | about 48.8% by mass |

## The map of the concepts {#mappa}

At the centre of the map is amount of substance, a quantity that counts entities and is measured in moles. From here four branches set out.

The first branch links the mole to mass. Molar mass makes it possible to count by weighing; the Avogadro constant links the moles to the number of entities. It is covered by the chapter on counting by weighing, the analogy of the dozen, the estimate of the ice in the crater, the biography of the silicon sphere and the dialogue on the measurements of the Avogadro number.

The second branch links the mole to reactions. The coefficients of equations are ratios between moles, and moles of electrons link chemistry to electric charge. It is covered by the chapter on electrolysis, the plant’s register, the mistake with the torch and the case of the shuttle’s propellant.

The third branch links the mole to formulas. From the masses measured in an analysis one works back to the empirical formula, and from the molar mass to the molecular formula; in hydrates the water of crystallisation is counted. It is covered by the chapter on formulas, the laboratory on the blue salt, the chronicle of the greenhouses’ sack of salt and the report on gypsum.

The fourth branch links the mole to gases and to history. Avogadro’s law, accepted fifty years after it was proposed, gives the molar volume and makes it possible to obtain molar mass from density. It is covered by the proof on equal volumes and the story of the Karlsruhe congress.

A warning runs across the map, developed in the module on limits: counting by weighing requires entities that are numerous and have a known average mass. Polymers, enriched isotopes, solids without a fixed formula and cells with few molecules call for more careful definitions.

## Mistakes to avoid {#errori}

The modules have met some recurring mistakes, worth remembering together because almost all of them spring from the same misunderstanding: confusing a number of entities with a mass.

- Reading the coefficients of an equation as ratios between masses. Two to one in molecules becomes about one to eight in mass for hydrogen and oxygen.
- Saying “a mole” without saying of what. A mole of water contains two moles of hydrogen atoms.
- Using the molar mass of an anhydrous salt to weigh the hydrate, or the other way round. Less than half the mass of magnesium sulfate heptahydrate is magnesium sulfate.
- Rounding to whole numbers the ratios of an empirical formula such as 1.5 or 1.33, instead of multiplying by two or by three.
- Using the molar volume of 22.4 litres at any temperature. At the ground temperature of {{pianeta}}, {{T|0}} kelvins, a mole of gas at one bar occupies about three quarters of that volume.
- Forgetting the impurities: the raw ice of the craters contains dust, and its moles of water are fewer than those calculated for pure ice.

## Check questions {#controllo}

::: esercizio Three conversions in a row [base]
How many molecules are there in 8.00 grams of molecular oxygen, and how many oxygen atoms?
>>> soluzione
$8.00/31.998 \approx 0.250$ moles of molecules, that is, about $1.51\cdot10^{23}$ molecules, and twice as many atoms, about $3.01\cdot10^{23}$.
:::
