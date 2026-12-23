---
id: m05
titolo: Eleven liquids and one rule
sottotitolo: The enthalpies of vaporisation and the boiling temperatures of eleven substances, read as a set of data to check Trouton’s rule, find its exceptions and understand what they say about the forces between molecules
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: enthalpy of vaporisation and Trouton's rule; hydrogen bond; dispersion forces and polarisability; comparison of forces and boiling temperatures; orders of magnitude
fonti: F. Trouton, On molecular latent heat, Philosophical Magazine 18 (1884) 54-57; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, enthalpies of vaporisation; NIST Chemistry WebBook, Standard Reference Database 69, phase change data; Book of the galaxy, chapter “Intermolecular forces”, section “Boiling and vaporisation”
---
## The station’s notebook {#quaderno}

On the hill above the lagoon of {{pianeta}} there is a second, smaller weather station, where the instruments measure the humidity of the air with sensors that rely on the condensation and evaporation of thin films of liquid. To calibrate them, Ewan MacLeod keeps a notebook with the properties of many liquids. One day he copies into it a table of eleven substances, with the boiling temperature at a pressure of one atmosphere and the enthalpy of vaporisation measured at that temperature, and adds a column: their ratio.

| Substance | $T_{\mathrm{eb}}$ (K) | $\Delta_{\mathrm{vap}}H$ (kJ/mol) | Ratio (J/(mol·K)) |
|---|---|---|---|
| argon | 87.3 | 6.43 | 73.7 |
| methane | 111.7 | 8.19 | 73.3 |
| ammonia | 239.8 | 23.33 | 97.3 |
| diethyl ether | 307.7 | 26.52 | 86.2 |
| acetone | 329.2 | 29.1 | 88.4 |
| methanol | 337.8 | 35.21 | 104.2 |
| hexane | 341.9 | 28.85 | 84.4 |
| carbon tetrachloride | 349.9 | 29.82 | 85.2 |
| ethanol | 351.4 | 38.56 | 109.7 |
| benzene | 353.2 | 30.72 | 87.0 |
| water | 373.15 | 40.65 | 108.9 |

## First observation: the constant {#costante}

For five very different substances, diethyl ether, acetone, hexane, carbon tetrachloride and benzene, the ratio lies between 84 and 89 joules per mole per kelvin, even though their boiling temperatures differ by over forty degrees and their molecules have different shapes and polarities. It is the rule observed by Frederick Trouton in 1884: the enthalpy of vaporisation is roughly proportional to the boiling temperature. The more the molecules attract one another, the more energy it takes to separate them and the higher the temperature has to rise for thermal agitation to succeed.

## Second observation: the exceptions above {#alto}

Water, ethanol and methanol have ratios between 104 and 110, ammonia 97. They are the four substances in the table that form hydrogen bonds. The ratio between enthalpy and temperature is, in thermodynamics, the increase in entropy in the passage from liquid to vapour, that is, how much the disorder grows. In liquids with hydrogen bonds the molecules are linked in a partly ordered network, and the passage to vapour, where they are free, entails a larger increase in disorder. Ammonia, with weaker hydrogen bonds and a less extensive network because it has a single lone pair, departs less from the rule.

## Third observation: the exceptions below {#basso}

Argon and methane have ratios around 73, lower than the rule. They are substances that boil at very low temperatures. A simple explanation comes from the vapour: at the same pressure of one atmosphere, a very cold vapour is denser and hence less disordered than a warm one, and the increase in disorder in the change of state is smaller. A corrected version of the rule, proposed by Hildebrand in 1915, compares liquids at the same concentration of vapour instead of at the same pressure, and greatly reduces these differences.

## Fourth observation: an overtaking {#sorpasso}

The table contains an instructive comparison. Methanol boils at 337.8 kelvins, four degrees before hexane, and yet it takes more energy to vaporise it: 35.2 kilojoules per mole against 28.9. If the boiling temperature by itself measured the strength of the attractions, methanol ought to boil higher. The difference lies once again in the disorder. The molecules of methanol, linked by hydrogen bonds, gain a great deal of disorder in passing to vapour, and this gain helps evaporation; the molecules of hexane, larger and already disordered in the liquid, gain less. The boiling temperature depends on the ratio between energy and disorder, and only the enthalpy of vaporisation directly measures the energy of the attractions.

## A graph to see it {#grafico}

Ewan plots the data on a graph, with the boiling temperature on the horizontal axis and the enthalpy on the vertical one. Most of the points line up on a straight line through the origin, with a slope of about 87; the points of the substances with hydrogen bonds lie above the line, those of argon and methane a little below. The graph makes evident at a glance the exceptions that the table hides among the numbers.

## What Ewan needs it for {#uso}

The rule makes it possible to estimate an enthalpy of vaporisation knowing only the boiling temperature, provided one recognises the liquids with hydrogen bonds. For the station’s sensors Ewan uses precisely these estimates, because the energy absorbed by evaporation decides how much the film of liquid cools and hence the signal of the sensor. For a new liquid, without data, the rule is seldom wrong by more than 10 per cent.

## The ammonia of the bioreactors {#ammoniaca}

Ewan dwells on ammonia, which the bioreactors produce in small quantities and which the colony’s sensors have to detect. Its ratio, 97, lies halfway between ordinary liquids and water: ammonia forms hydrogen bonds, but with three hydrogens and a single lone pair per molecule its network is less extensive. The table thus makes it possible to read whether a substance forms hydrogen bonds and, approximately, how extensive its network is in the liquid.

## A check with hexane {#verifica}

Ewan tries the rule on a liquid he knows well: hexane boils at 342 kelvins, and the rule, with 87, would give it about 29.7 kilojoules per mole, against the 28.85 measured: an error of 3 per cent. With water, on the other hand, the same rule would give 32.5 kilojoules per mole, against 40.65: an error of 20 per cent, which the table explains by hydrogen bonds.

## Questions {#esercizi}

::: esercizio An estimate for chloroform [medio]
Chloroform boils at 334 kelvins and does not form hydrogen bonds with itself. Estimate its enthalpy of vaporisation with Trouton’s rule.
>>> soluzione
$\Delta_{\mathrm{vap}}H \approx 87 \times 334 \approx 29$ kilojoules per mole; the measured value is about 29.2.
:::

::: esercizio Recognising the exceptions [medio]
An unknown liquid boils at 391 kelvins and has an enthalpy of vaporisation of 43 kilojoules per mole. Calculate the ratio and say what it suggests about its structure.
>>> soluzione
$43{,}000/391 \approx 110$ joules per mole per kelvin, well above the rule: the liquid probably forms hydrogen bonds, like an alcohol. Butanol, for example, boils at 391 kelvins.
:::
