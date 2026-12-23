---
id: m20
titolo: Problems on light and photosynthesis
sottotitolo: Fourteen exercises on the data of {{pianeta}}
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: photon; light-response curve; compensation point; light saturation; quantum yield; stellar spectrum; vegetation index; photosynthetically active radiation
fonti: notebook of the light of {{colonia}}; H. Lambers et al., Plant Physiological Ecology, 3rd ed.; Book of the galaxy, chapter “Photosynthesis and the light of other stars”, section “Exercises”
c-gr: g/9.81
c-fluxp: 100*flux
c-dayh: dayH
---

The wreck of the first landing module, left where it set down, houses the station of calculation where the programme gathers the data used in these problems.

## Reference data {#dati}

| Quantity | Symbol | Value |
|---|---|---|
| maximum assimilation | $A_{max}$ | 20 micromoles of carbon dioxide per square metre per second |
| constant of half saturation | $K$ | 200 micromoles of photons |
| respiration in the dark | $R_d$ | 2 micromoles |
| irradiance at midday | $I$ | 3,400 micromoles |
| relative stellar flux | not applicable | {{fluxp|0}} per cent |
| duration of the day | not applicable | {{dayh|2}} hours |

The first row and the second define the curve used in all the problems, in the form $A=A_{max}I/(K+I)-R_d$.

| Constant | Value |
|---|---|
| constant of Planck | 6.626×10⁻³⁴ joules per second |
| speed of the light | 2.998×10⁸ metres per second |
| constant of Avogadro | 6.022×10²³ per mole |
| constant of Wien | 2.898×10⁻³ metres per kelvin |

The four rows suffice for all the calculations of this module, and the notebook of the light recommends checking the units before every numerical substitution.

## Warnings {#avvertenze}

| Indication | Content |
|---|---|
| significant figures | three, unless indicated otherwise |
| dimensional check | required at every step |
| comparison with the value measured | reported where available |

The third row signals that several problems have a calculated solution and a measured one, and the comparison between the two is part of the answer expected.

## Method of resolution {#metodo}

| Step | Content |
|---|---|
| to identify the quantity required | with its unit of measurement |
| to write the relation in symbolic form | before substituting |
| to check the dimensions | product and ratio of the units |
| to substitute and calculate | with three significant figures |
| to compare with the value measured | where the table reports it |

The third row is the control that the notebook of the light recommends most insistently, because most of the errors of the registers arise from a conversion missed between micromoles and moles or between nanometres and metres.

| Recurrent conversion | Factor |
|---|---|
| from micromoles to moles | 10⁻⁶ |
| from nanometres to metres | 10⁻⁹ |
| from hours to seconds | 3,600 |
| from moles of carbon dioxide to grams of carbon | 12.011 |
| from grams of carbon to dry matter | about 2.5 |

The last row is the least obvious, because the dry matter contains oxygen and hydrogen besides the carbon, and neglecting it leads to underestimating the yield by a factor of two and a half.

## Exercises {#esercizi}

::: esercizio Energy of a green photon [base]
Calculate the energy of a photon at 550 nanometres in joules and in kilojoules per mole.
>>> soluzione
$E=hc/\lambda=6.626\times10^{-34}\cdot2.998\times10^{8}/550\times10^{-9}=3.61\times10^{-19}$ joules. Per mole: $3.61\times10^{-19}\cdot6.022\times10^{23}=2.18\times10^{5}$ joules, that is, 218 kilojoules per mole.
:::

::: esercizio Assimilation at midday [base]
Calculate the net assimilation at 3,400 micromoles.
>>> soluzione
$A=20\cdot3400/(200+3400)-2=18.89-2=16.9$ micromoles of carbon dioxide per square metre per second.
:::

::: esercizio Point of compensation [base]
Determine the irradiance at which the net assimilation goes to zero.
>>> soluzione
Setting $A=0$ one obtains $I_c=KR_d/(A_{max}-R_d)=200\cdot2/18=22.2$ micromoles.
:::

::: esercizio The maximum of emission [base]
Calculate the wavelength of the maximum of emission of a star at 4,800 kelvins.
>>> soluzione
$\lambda_{max}=b/T=2.898\times10^{-3}/4800=6.04\times10^{-7}$ metres, that is, 604 nanometres.
:::

::: esercizio Vegetation index [base]
Calculate the index with a reflectance of 0.06 in the red and 0.44 in the infrared.
>>> soluzione
$(0.44-0.06)/(0.44+0.06)=0.38/0.50=0.76$.
:::

::: esercizio Photons per molecule [medio]
With eight photons at 620 nanometres per molecule of carbon dioxide and 478 kilojoules per mole conserved, calculate the energetic yield.
>>> soluzione
Energy of a photon at 620 nanometres: 193 kilojoules per mole. Eight photons: 1,544 kilojoules per mole. Yield: $478/1544=0.310$.
:::

::: esercizio Effect of the screening [medio]
Calculate the loss of assimilation introduced by a net at twenty per cent at midday.
>>> soluzione
With screening the irradiance is worth $3400\cdot0.80=2720$ micromoles and $A=20\cdot2720/2920-2=16.63$. With no screening $A=16.89$. The loss is worth 0.26 micromoles, that is, 1.5 per cent.
:::

::: esercizio Respiration increased [medio]
If the respiration rises from 2 to 3 micromoles, how does the point of compensation change?
>>> soluzione
$I_c=200\cdot3/(20-3)=35.3$ micromoles, against 22.2 in the case of reference: an increase of fifty-nine per cent.
:::

::: esercizio Maximum assimilation greater [medio]
With $A_{max}=25$ and the other parameters unchanged, calculate the new point of compensation.
>>> soluzione
$I_c=200\cdot2/(25-2)=17.4$ micromoles, lower than the value of reference: a more efficient apparatus compensates for the respiration with less light.
:::

::: esercizio Daily balance of the photons [medio]
Estimate the moles of photons gathered in one local day by one square metre, assuming a mean irradiance equal to half of the value of midday.
>>> soluzione
Duration of the day: {{dayh|2}} hours, that is, 69,300 seconds, of which half are illuminated. With a mean of 1,700 micromoles: $1.7\times10^{-3}\cdot34{,}650=58.9$ moles of photons.
:::

::: esercizio From the curve to the harvests [avanzato]
With the assimilation of 16.9 micromoles for twelve equivalent hours of full light, calculate the mass of carbon fixed per square metre per local day and compare it with the yield measured.
>>> soluzione
$16.9\times10^{-6}\cdot43{,}200=0.730$ moles of carbon dioxide, equal to 8.76 grams of carbon and to about 21.9 grams of dry matter. In a cycle of ninety-seven terrestrial days this would give over two kilograms per square metre, while the yield measured is 3.6 kilograms per harvest: the calculation stays below the measurement because it starts from the assimilation of a single leaf, while the canopy superimposes several layers of them per unit of surface of ground, and the balance of the greenhouses takes separate account of the losses to nocturnal respiration, incomplete interception and parts that are not edible.
:::

::: esercizio Surface necessary [avanzato]
Calculate the cultivated surface necessary for a crew of nine people for one local year.
>>> soluzione
Requirement: $0.55\cdot193.67\cdot9=959$ kilograms of dry matter. Annual yield: 7.2 kilograms per square metre. Surface: $959/7.2=133$ square metres, against the 640 installed, with a margin equal to a factor of 4.8 on the cover of the requirement alone.
:::

::: esercizio The edge and the star [avanzato]
Explain why the position expected of the spectral edge depends on the star, while the energy of threshold of oxygenic photosynthesis does not depend on it.
>>> soluzione
The energy of threshold follows from the chemistry of the centres of reaction, that is, from the potential necessary in order to oxidise the water and reduce the final acceptor, and this does not depend on the luminous source. The position of the edge depends instead on where the pigment stops absorbing, that is, on the number of photons that the organism combines in order to reach the threshold. Around a cold star, where the photons are less energetic, an organism could use a greater number of them and shift the cutoff towards the infrared, keeping the same overall energy. The energetic threshold stays fixed, and what changes is the way of reaching it.
:::

::: esercizio Curve and photoinhibition [avanzato]
At 3,400 micromoles the model predicts 16.9 and the measurement gives 14.2. Discuss why a new calibration of the parameters does not resolve the discrepancy.
>>> soluzione
A calibration modifies $A_{max}$, $K$ and $R_d$, that is, it shifts the curve while keeping its shape monotonically growing towards the asymptote. The discrepancy observed has the opposite sign: the assimilation decreases beyond 2,600 micromoles, so no choice of the three parameters reproduces it. The departure grows with the time of exposure besides, while the parameters are constants. A term dependent on the cumulative dose of light would be needed, which the model with three parameters does not contain, and the programme treats it with a separate empirical correction.
:::
