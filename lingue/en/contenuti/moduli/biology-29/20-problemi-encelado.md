---
id: m20
titolo: Problems on the plumes
sottotitolo: Escape, energy, flows and proportions
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: escape velocity; orbital velocity; methanogenesis; free energy of reaction; salinity; phosphates; plume
fonti: notebook of the springs of {{colonia}}, collection of problems; Book of the galaxy, chapter “Enceladus and its plumes”, section Problems
c-gr: g/9.81
c-albp: 100*albedo
---

The wreck of the first transport tractor, left on the edge of the belt as a store, houses the sessions of exercises of the programme.

## The data {#dati}

| Quantity | Symbol | Value |
|---|---|---|
| radius of Enceladus | $R$ | 252.1 kilometres |
| mass | $M$ | $1.08\times10^{20}$ kilograms |
| density | $\rho$ | 1,609 kilograms per cubic metre |
| constant of gravitation | $G$ | $6.674\times10^{-11}$ units of the international system |
| power of the polar region | $P$ | 16 gigawatts |
| area of the polar region | $A$ | 72,000 square kilometres |
| flow of vapour | | 200 kilograms per second |
| constant of the gases | $R_g$ | 8.314 joules per mole and per kelvin |

The last row serves only in the problems on the free energy, and the first six in those of mechanics and of thermal balance.

| Quantity of {{pianeta}} | Value |
|---|---|
| gravity | {{g|2}} metres per second squared |
| velocity of escape | {{vesc|2}} kilometres per second |
| radius | {{R|0}} kilometres |

The three rows serve in the problems of comparison between the satellite and the planet of the colony.

## Warnings {#avvertenze}

The solutions report two significant figures, because the data of departure rarely justify more. In the problems on the free energy the temperature of 273 kelvins is assumed, close to the one estimated for the bottom of the ocean. The values of the plume vary with the activity of the satellite, and a result that differs by a factor of two from the value expected is to be considered compatible.

## How to set up the problems {#impostazione}

The problems of this collection belong to three families, and each one has a typical procedure. The first family concerns the mechanics of the satellite: escape velocity, surface gravity, orbital velocity, density. The procedure consists in applying a known relation to the data of the table, with attention to the units: the radius is to be expressed in metres instead of in kilometres, and the powers of ten are to be written out at length during the calculation in order to avoid errors of exponent. The final control consists in verifying the order of magnitude: the escape velocity of a body of two hundred and fifty kilometres of radius and a density close to that of ice has to turn out to be of hundreds of metres per second.

The second family concerns the flows: mass expelled, hydrogen produced, power available, thickness of ice melted. The procedure consists in multiplying a flow rate by a time and in converting between mass, moles and energy. The most frequent error concerns the passage from the fractions by volume to those by mass, which requires the ratio between the molar masses: a fraction by volume of 0.9 per cent of hydrogen in water vapour corresponds to a fraction by mass ten times smaller, because the molecule of water weighs nine times that of hydrogen. The control consists in comparing the result with a familiar quantity, such as the flow rate of a stream or the consumption of a city.

The third family concerns the free energy. The procedure consists in calculating the quotient of reaction from the concentrations, taking its natural logarithm, multiplying it by the product of the constant of the gases and the temperature and adding it to the standard free energy. The most frequent error concerns the stoichiometric exponents: the hydrogen appears in the reaction with a coefficient of four, so its concentration appears to the fourth degree in the quotient, and a factor of two on the concentration produces a factor of sixteen on the quotient. The control consists in verifying that the logarithmic term stays small with respect to the standard term, a condition that holds as long as the quotient keeps within some orders of magnitude of unity.

One recommendation holds for all three families. The data of departure have two or three significant figures, and the result is to be rounded accordingly: a value reported with six figures suggests a non-existent precision and hides the true uncertainty, which for many quantities of the plume reaches a factor of two. The solutions of the collection report two figures, and the register of the springs asks that the technical reports do the same, indicating beside each result whether the uncertainty derives from the measurement, from the model or from both.

## Problems {#esercizi}

::: esercizio Escape velocity [base]
Calculate the escape velocity of Enceladus.
>>> soluzione
$v_f=\sqrt{2GM/R}=\sqrt{2\cdot 6.674\times10^{-11}\cdot 1.08\times10^{20}/2.521\times10^{5}}=239$ metres per second.
:::

::: esercizio Surface gravity [base]
Calculate the acceleration of gravity at the surface.
>>> soluzione
$g=GM/R^2=6.674\times10^{-11}\cdot 1.08\times10^{20}/(2.521\times10^{5})^2=0.113$ metres per second squared, about a ninetieth of the terrestrial one.
:::

::: esercizio The ratio between the two velocities [base]
How much is the ratio between escape velocity and grazing orbital velocity worth?
>>> soluzione
$v_f/v_o=\sqrt{2GM/R}/\sqrt{GM/R}=\sqrt{2}=1.41$, independent of the body. For Enceladus: 239 against 169 metres per second.
:::

::: esercizio Flow of heat [base]
Calculate the mean flow of heat of the south polar region.
>>> soluzione
$16\times10^{9}/7.2\times10^{10}=0.22$ watts per square metre, about three times the mean terrestrial geothermal flow.
:::

::: esercizio Mass expelled in a year [medio]
How much mass comes out of the jets in a terrestrial year, and what fraction of the satellite does it represent?
>>> soluzione
$200\cdot 3.156\times10^{7}=6.3\times10^{9}$ kilograms, that is, $5.8\times10^{-11}$ of the mass: in order to lose one per cent 171 million years would be needed.
:::

::: esercizio Comparison with {{pianeta}} [medio]
How many times does the escape velocity of {{pianeta}} exceed that of Enceladus?
>>> soluzione
{{vesc|2}} kilometres per second against 0.239: the ratio is worth about thirty-seven, and for this reason the vapour that comes out of a local spring falls back while that of Enceladus disperses.
:::

::: esercizio Velocity of the molecules [medio]
Calculate the mean velocity of the molecules of water at 273 kelvins and compare it with the escape velocity.
>>> soluzione
$\bar v=\sqrt{8R_gT/\pi M_m}$ with $M_m=0.018$ kilograms per mole gives 567 metres per second, 2.37 times the escape velocity: a part of the vapour goes away in any case.
:::

::: esercizio Density and composition [medio]
What does a density of 1,609 kilograms per cubic metre indicate?
>>> soluzione
A mixture of ice, density about 920, and rock, density about 3,000: solving for the fractions by volume one obtains about 67 per cent of ice and 33 of rock, from which a rocky core wrapped in the water.
:::

::: esercizio Hydrogen expelled [medio]
With a fraction by volume of 0.9 per cent, how many moles of hydrogen come out in a year?
>>> soluzione
The fraction by mass is worth $0.009\cdot 2/18=0.001$, that is, $6.3\times10^{6}$ kilograms a year, equal to $3.2\times10^{9}$ moles.
:::

::: esercizio Free energy [avanzato]
Calculate the free energy of the methanogenesis with $Q=10^{-3}$ and $\Delta G^\circ=-131$ kilojoules per mole at 273 kelvins.
>>> soluzione
$\Delta G=-131{,}000+8.314\cdot 273\cdot\ln(10^{-3})=-131{,}000-15{,}700=-147$ kilojoules per mole. The logarithmic term is worth a little more than a tenth of the standard term, and an error of a factor of ten on $Q$ shifts the result by only 5.2 kilojoules per mole.
:::

::: esercizio Power available [avanzato]
Estimate the power obtainable by consuming all the hydrogen expelled at sixty kilojoules per mole.
>>> soluzione
$3.2\times10^{9}$ moles a year times 60,000 joules give $1.9\times10^{14}$ joules a year, that is, six megawatts: less than a thousandth of the thermal power of the polar region, and the ratio measures how little of the tidal energy ends up as chemical energy.
:::

::: esercizio Phosphate in the ocean [avanzato]
If the ocean contains at least a hundred times the phosphate of the terrestrial oceans, which minimum concentration follows?
>>> soluzione
Taking as a reference from 0.5 to 3 micromoles per litre one obtains from 50 to 300 micromoles per litre. The value is to be treated as a lower limit, because it comes from the salts of the grains and depends on the model of crystallisation.
:::

::: esercizio The balance of the crust [avanzato]
With 16 gigawatts dissipated, how much ice would melt in a year if all the heat went into fusion?
>>> soluzione
The latent heat of fusion of the ice is worth $3.34\times10^{5}$ joules per kilogram, and the annual energy is $16\times10^{9}\cdot 3.156\times10^{7}=5.0\times10^{17}$ joules: $1.5\times10^{12}$ kilograms would follow, that is, 1.5 cubic kilometres. Over 72,000 square kilometres that corresponds to a layer of two centimetres a year, and since the crust stays thick the heat largely crosses the ice instead of melting it.
:::

## Sources {#fonti}

Notebook of the springs of {{colonia}}, collection of problems of the fourth season. Book of the galaxy, chapter “Enceladus and its plumes”, section Problems.
