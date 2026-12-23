---
id: m09
titolo: Where the Clausius-Clapeyron equation comes from
sottotitolo: In an abandoned outpost of {{pianeta}}, Mariam Tchelidze derives step by step, on the whiteboard still hanging on the wall, the Clapeyron equation for an equilibrium line and its approximate form for vapour pressure, checking every hypothesis with numbers
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: Clausius-Clapeyron equation; evaporation and vapour pressure; latent heat; state diagram of water; orders of magnitude
fonti: B. P. É. Clapeyron, Mémoire sur la puissance motrice de la chaleur, Journal de l’École Polytechnique 14 (1834) 153-190; R. Clausius, Über die bewegende Kraft der Wärme, Annalen der Physik 155 (1850) 368-397 and 500-524; P. Atkins, J. de Paula, J. Keeler, Atkins’ Physical Chemistry, 11th edition, Oxford University Press, 2018, section 4B; Book of the galaxy, chapter “States of matter and transitions”, section “The Clausius–Clapeyron equation”
---
## The shelter {#riparo}

A dust storm catches Mariam Tchelidze and Kaito Shimizu on the way back, and the two shelter in an abandoned outpost, a pressurised dome used in the colony’s first years and then left empty. A whiteboard has been left on the wall. Kaito, who has to explain the Clausius–Clapeyron equation the next day, confesses that he has always used it without knowing where it comes from. Mariam picks up a marker.

## The starting point {#partenza}

Two states of a substance, for example liquid and vapour, are in equilibrium when a mole can pass from one to the other without anything changing: when they have the same molar free energy, or Gibbs energy. For each state, a small change in pressure and temperature changes the molar Gibbs energy according to the relation

$$dG = V\,dP - S\,dT ,$$

where $V$ is the molar volume and $S$ the molar entropy. The Gibbs energy grows with pressure, the more so the larger the volume, and decreases with temperature, the more so the larger the entropy.

## Staying on the line {#linea}

If pressure and temperature are changed so as to stay on the equilibrium line, the Gibbs energies of the two states must stay equal, and so change by the same amount:

$$V_\alpha\,dP - S_\alpha\,dT = V_\beta\,dP - S_\beta\,dT .$$

Collecting the terms,

$$\frac{dP}{dT} = \frac{S_\beta - S_\alpha}{V_\beta - V_\alpha} = \frac{\Delta S}{\Delta V} .$$

At equilibrium the passage takes place at constant temperature and the entropy of the passage is $\Delta S = \Delta H/T$. The Clapeyron equation follows, published by Émile Clapeyron in 1834:

$$\frac{dP}{dT} = \frac{\Delta H}{T\,\Delta V} .$$

It is exact, and holds for every line of the phase diagram: melting, vaporisation, sublimation.

## Two approximations for the vapour {#approssimazioni}

For vaporisation Mariam introduces two approximations, which Rudolf Clausius used in 1850. The first: the volume of the liquid is negligible compared with that of the vapour, so $\Delta V \approx V_{\mathrm{vap}}$. The second: the vapour behaves like an ideal gas, so $V_{\mathrm{vap}} = RT/P$. Substituting,

$$\frac{dP}{dT} = \frac{P\,\Delta H}{R\,T^2} , \qquad \text{that is} \qquad \frac{d\ln P}{dT} = \frac{\Delta H}{R\,T^2} .$$

## The integration {#integrazione}

If the enthalpy of vaporisation is constant over the range considered, the relation is easily integrated, because the derivative of $-1/T$ is $1/T^2$:

$$\ln P = -\frac{\Delta H}{R}\,\frac{1}{T} + C .$$

Written between two temperatures, it is the form used in problems:

$$\ln\frac{P_2}{P_1} = -\frac{\Delta H}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) .$$

The graph of the logarithm of the pressure against the inverse of the temperature is a straight line, with slope $-\Delta H/R$: it is the line that the probe on the plain uses for its tables.

## Checking the hypotheses {#controllo}

Kaito asks how good the approximations are. Mariam does the sums for water at a hundred degrees. A mole of liquid occupies 18.8 millilitres, one of vapour 30.6 litres: neglecting the liquid is wrong by six hundredths of a per cent. Saturated vapour at a hundred degrees has a compressibility factor of about 0.985: the hypothesis of the ideal gas is wrong by one and a half per cent. The enthalpy of vaporisation is 45.0 kilojoules per mole at zero degrees and 40.7 at a hundred: over ranges of a few tens of degrees it changes by a few per cent. Over wide ranges it is best to use the average value for the range.

With the numbers of water at a hundred degrees, the slope of the vapour pressure curve is

$$\frac{dP}{dT} = \frac{101{,}325 \times 40{,}660}{8.314 \times 373.15^2} \approx 3560\ \text{Pa/K} .$$

The tables give 3620: the approximation is wrong by less than two per cent, in agreement with the estimates of the two hypotheses.

## Why melting needs the exact form {#fusione}

For melting neither of the two approximations holds: solid and liquid have almost equal molar volumes, and neither of the two is a gas. The exact Clapeyron equation is therefore used. For ice the change in volume is negative, and the slope of the melting curve comes out at about $-135$ bars per degree. The two equations thus describe two very different curves: the vapour pressure grows exponentially with temperature, the melting curve is almost vertical.

## An entropy almost the same for many liquids {#trouton}

Kaito notices that in the proof there appears the entropy of vaporisation, $\Delta S = \Delta H/T$, calculated at the boiling temperature. Mariam writes down a few values. Benzene, which boils at 80 degrees with 30.7 kilojoules per mole, has an entropy of vaporisation of about 87 joules per mole per kelvin; cyclohexane and carbon tetrachloride give similar values. As early as 1884 Frederick Trouton had noticed that for many liquids this number is between 85 and 88: it is Trouton’s rule. The reason is that the passage from liquid to vapour, at a pressure of one atmosphere, increases the disorder by more or less the same amount for every liquid. Water is an exception, with about 109 joules per mole per kelvin, and so is ethanol, with about 110: hydrogen bonds order the liquid more than usual, and the passage to vapour releases greater disorder. The rule makes it possible to estimate the enthalpy of vaporisation of a liquid knowing only its boiling temperature, and hence, with the Clausius–Clapeyron equation, the whole vapour pressure curve.

## What the proof required {#richiesto}

The proof uses the equality of the Gibbs energies at equilibrium, the relation between the enthalpy and entropy of a passage, and, for the approximate form, the equation of state of ideal gases with a constant enthalpy. Each hypothesis corresponds to an error that can be estimated with numbers. Outside the storm dies down, and Kaito photographs the whiteboard before leaving the outpost.

## Questions {#esercizi}

::: esercizio The slope for ethanol [avanzato]
Ethanol boils at 78.3 degrees at one atmosphere, with an enthalpy of vaporisation of 38.6 kilojoules per mole. Calculate the slope of the vapour pressure curve at that point.
>>> soluzione
$dP/dT = P\,\Delta H/(RT^2) = 101{,}325 \times 38{,}600/(8.314 \times 351.45^2) \approx 3810$ pascals per degree.
:::

::: esercizio The slope at twenty degrees [medio]
Calculate the slope of the vapour pressure curve of water at 20 degrees, where the vapour pressure is 2339 pascals and the enthalpy of vaporisation 44.2 kilojoules per mole. By how much does the vapour pressure grow on going to 21 degrees?
>>> soluzione
$dP/dT = 2339 \times 44{,}200/(8.314 \times 293.15^2) \approx 145$ pascals per degree: at 21 degrees the vapour pressure is about 2484 pascals, six per cent more.
:::
