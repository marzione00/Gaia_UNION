---
id: m01
titolo: The flux of a star and equilibrium temperature
sottotitolo: From the luminosity to the radiative balance of a planet
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: luminosity; stellar flux; inverse-square law; albedo; equilibrium temperature; Stefan–Boltzmann law; radiative balance
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; notebook of the zone of {{colonia}}; Book of the galaxy, chapter “The habitable zone”, section “The flux of a star”
c-gr: g/9.81
c-fluxp: 100*flux
c-albp: 100*albedo
---

{{colonia}} measures every day the flux that arrives from the sky and the radiation that the ground sends back, because all the rest of the notebook of the zone depends on those two quantities.

## From the luminosity to the flux {#flusso}

| Quantity | Definition | Unit |
|---|---|---|
| luminosity | total power emitted by the star | watts |
| flux | power per unit of surface perpendicular to the rays | watts per square metre |
| relation | $S=L/(4\pi d^2)$ | not applicable |
| form in terrestrial units | $S/S_\oplus=L/d^2$, with $L$ in solar luminosities and $d$ in astronomical units | not applicable |

The fourth row is the form that the programme uses in the calculations, because it eliminates the constants and leaves two numbers already known from the card of the planet.

| Quantity of {{pianeta}} | Value |
|---|---|
| luminosity of {{stella}} | {{Lstar|2}} solar luminosities |
| orbital distance | {{a|3}} astronomical units |
| flux calculated | {{S|0}} watts per square metre |
| ratio with the terrestrial flux | {{fluxp|0}} per cent |

The third row follows from the two preceding ones through the law in terrestrial units, and it coincides with the value measured by the radiometric station within two per cent.

## The inverse square law {#inverso}

| Distance | Flux in terrestrial units |
|---|---|
| 1.0 astronomical units | 12.30 |
| 2.0 | 3.076 |
| {{a|3}} | {{flux|3}} |
| 4.0 | 0.769 |
| 6.0 | 0.342 |

The five rows show the fall with the square of the distance, and the notebook of the zone records that doubling the distance reduces the flux to a quarter instead of to half.

| Observation | Consequence |
|---|---|
| the flux depends on the square of the distance | a band of orbits that is wide in distance is narrow in flux |
| the flux depends linearly on the luminosity | a star twelve times more luminous shifts the band by a factor of 3.5 in distance |
| the band shifts as the root of the luminosity | $d\propto\sqrt L$ |

The third row is the relation that the programme uses in order to place the habitable zone of any star, because it requires the luminosity alone.

## The radiative balance {#bilancio}

| Term | Expression | Meaning |
|---|---|---|
| energy intercepted | $\pi R^2 S$ | the planet intercepts a disc instead of a sphere |
| energy absorbed | $\pi R^2(1-A)S$ | the fraction reflected does not heat |
| energy emitted | $4\pi R^2\sigma T^4$ | the emission happens from the whole surface |
| condition of equilibrium | the two equal each other | not applicable |

The first row and the third contain the factor of four that appears in the final formula, because the planet gathers on a disc and radiates from a sphere.

| Passage | Result |
|---|---|
| equality of the two terms | $\pi R^2(1-A)S=4\pi R^2\sigma T^4$ |
| simplification of the radius | the result does not depend on the dimensions of the planet |
| solution | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |

The second row is the property that makes the formula useful: a large planet and a small one at the same distance, with the same albedo, have the same equilibrium temperature.

::: figura libro-bilancio
{"w":760,"h":290,"items":[{"t":"arrow","p":[60,90,377.9,90],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,120,350.8,120],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,150,344,150],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,180,350.8,180],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,210,377.9,210],"c":"force","w":2,"head":8},{"t":"text","p":[60,72],"s":"light of the star, flux S","c":"force","size":12,"a":"start"},{"t":"circle","p":[420,150,70],"c":"body"},{"t":"line","p":[420,80,420,220],"c":"ax","w":1.4,"dash":true},{"t":"text","p":[420,242],"s":"cross-section πR²","c":"ax","size":11},{"t":"arrow","p":[358,110,290,55],"c":"muted","w":1.8,"head":7},{"t":"text","p":[286,50],"s":"reflected: fraction A","c":"muted","size":11,"a":"end"},{"t":"arrow","p":[406.8,75.2,399.9,35.8],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[458,84.2,478,49.5],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[491.4,124,529,110.3],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[491.4,176,529,189.7],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[458,215.8,478,250.5],"c":"force4","w":1.8,"head":7},{"t":"text","p":[550,70],"s":"infrared emitted","c":"force4","size":12,"a":"start"},{"t":"text","p":[550,86],"s":"from the whole surface, 4πR²","c":"force4","size":11,"a":"start"}]}
---
Energy balance of a planet. The light of the star is intercepted by a disc of area $\pi R^2$, and a fraction $A$ is reflected; infrared radiation is emitted by the whole sphere, of area $4\pi R^2$. The factor of four between the two areas appears in the formula for the equilibrium temperature.
:::

## The calculation for {{pianeta}} {#conto}

| Quantity | Value |
|---|---|
| flux | {{S|0}} watts per square metre |
| albedo | {{albp|1}} per cent |
| fraction absorbed | {{albedo|4}} subtracted from one, that is, 0.7604 |
| constant of Stefan and Boltzmann | 5.670×10⁻⁸ watts per square metre per kelvin to the fourth |
| equilibrium temperature | {{Teq|2}} kelvins |
| in degrees | 45.04 |

The last row is to be compared with the mean surface temperature of {{Tc|1}} degrees, and the difference of 2.84 degrees measures the whole greenhouse effect of the local atmosphere.

| Comparison with the Earth | {{pianeta}} | Earth |
|---|---|---|
| flux | {{S|0}} watts per square metre | 1,361 |
| albedo | {{albp|1}} per cent | 29 |
| equilibrium temperature | 45.04 degrees | minus 17.7 |
| surface temperature | {{Tc|1}} | 15 |
| greenhouse effect | 2.84 degrees | 32.7 |

The last row shows a difference of a factor of twelve, and the notebook of the zone attributes it entirely to the atmospheric pressure, which on {{pianeta}} is worth {{pBar|3}} bar against a little over one on the Earth.

## Why the measurement counts {#misura}

| Quantity measured | Instrument | Uncertainty |
|---|---|---|
| flux arriving | cavity radiometer | 2 per cent |
| radiation reflected | albedometer | 4 per cent |
| surface temperature | network of probes | 0.3 degrees |
| equilibrium temperature calculated | from the first two | 1.1 degrees |

The last row follows from the two preceding ones through the formula, and the uncertainty is attenuated because the temperature depends on the fourth root of the flux.

| Quantity | Relative uncertainty on the flux | On the temperature |
|---|---|---|
| 2 per cent | 2 | 0.5 |
| 4 | 4 | 1.0 |
| 10 | 10 | 2.4 |

The third row shows the attenuation: an error of ten per cent on the flux produces less than two and a half per cent on the temperature, because the fourth root divides the relative error by four.

Thalberg records in the notebook of the zone that this attenuation is the reason why the equilibrium temperature is a robust quantity, and that the albedo stays the least secure input of the calculation.

## The albedo as an input of the calculation {#albedo}

| Surface | Albedo |
|---|---|
| dark basalt of the plateau | 0.09 |
| pale dust of the barchans | 0.31 |
| crusts of sulphate | 0.44 |
| seasonal ice of the poles | 0.58 |
| mean of the planet | {{albedo|4}} |

The last row is the mean weighted on the extents, and the notebook of the zone records that its uncertainty of four per cent comes from the partial coverage of the measurements instead of from the instrument.

| Quantity | Albedo 0.24 | Albedo 0.29, like the Earth | Albedo 0.40 |
|---|---|---|---|
| fraction absorbed | 0.760 | 0.710 | 0.600 |
| equilibrium temperature | 318.2 kelvins | 312.8 | 299.9 |
| in degrees | 45.0 | 39.6 | 26.7 |

The three columns show how much the albedo counts: taking it from 0.24 to 0.40 would lower the equilibrium temperature by eighteen degrees, and this is the quantity that the programme considers the principal margin of intervention on a planet.

## Day and night {#giorno}

| Quantity | Value |
|---|---|
| duration of the day | {{dayH|1}} hours |
| thermal excursion measured at the equator | 71 degrees |
| maximum daytime temperature | 84 degrees |
| minimum nocturnal temperature | 13 |

The second row passes by a long way the terrestrial one, because the atmosphere of {{pBar|3}} bar transports and holds very little heat, and the mean temperature of {{Tc|1}} degrees is a mean between distant extremes.

| Consequence | Content |
|---|---|
| the equilibrium temperature describes the mean | yes |
| it describes the instantaneous conditions | no |
| liquid water requires the pressure as well | yes, absent here |

The last row closes the module: even where the mean falls within the interval of liquid water, the local pressure excludes it.

## From the equilibrium temperature to liquid water {#acqua}

| Condition for liquid water | On {{pianeta}} |
|---|---|
| temperature between the point of fusion and that of boiling | satisfied on average |
| pressure above the triple point, that is, 6.1 millibar | satisfied by little, at {{pPa|0}} pascals |
| pressure sufficient to contain the evaporation | not satisfied |
| water present | in the containers of the colony alone |

The third row is the condition that the planet lacks: at forty-eight degrees the vapour pressure of the water is worth 112 millibar, twelve times the local atmospheric pressure, so every exposed sheet of water boils.

| Temperature | Vapour pressure of the water | Comparison with {{pBar|3}} bar |
|---|---|---|
| 0 degrees | 6.1 millibar | lower |
| 20 | 23.3 | higher |
| 48 | 111 | higher by twelve times |
| 84 | 564 | higher by sixty-three times |

The first row is the only one in which the local pressure would suffice, and it corresponds to a temperature that on {{pianeta}} is reached only at the poles in the cold season.

## What the colony measures and why {#perche}

| Measurement | Immediate use | Use for the catalogue |
|---|---|---|
| flux | sizing of the shielding | check of the stellar luminosity |
| albedo | thermal balance of the buildings | item of the archive of the sector |
| temperature of the ground | programming of the outings | comparison with the calculation |
| infrared radiation | emissivity of the atmosphere | comparison with other thin planets |

The last row is the contribution that the programme considers most original, because the planets with an atmosphere of a few millibar are rare in the archive and their radiative balances are read with no corrections.

## The three quantities and their sources {#fonti-dati}

| Quantity | Where it comes from | Uncertainty |
|---|---|---|
| luminosity of {{stella}} | catalogue of the sector, from parallax and photometry | 3 per cent |
| orbital distance | orbital elements of the planet | 0.1 per cent |
| albedo | local and orbital measurements | 4 per cent |
| flux calculated | from the first two | 3 per cent |
| equilibrium temperature | from flux and albedo | 1.1 degrees |

The first row carries the dominant uncertainty on the flux, and the programme considers it irreducible with the local instruments, because it depends on the distance of the star instead of on a measurement executable from the planet.

| Independent check of the flux | Value | Discrepancy from the calculation |
|---|---|---|
| cavity radiometer of the station | 3,010 watts per square metre at midday | not directly comparable |
| corrected for the zenithal angle and for the atmosphere | 3,062 | 0.2 per cent |
| value calculated from the luminosity | {{S|0}} | reference |

The second row closes the comparison, and the discrepancy of 0.2 per cent is much lower than the uncertainty of three per cent on the luminosity: the local measurement is therefore more precise than the catalogue and the programme proposes it as a correction of the stellar entry.

## The surfaces of the planet {#superfici}

| Class of surface | Extent | Albedo | Contribution to the mean |
|---|---|---|---|
| dark basalt | 0.41 | 0.09 | 0.037 |
| pale dust and barchans | 0.29 | 0.31 | 0.090 |
| crusts of sulphate | 0.21 | 0.44 | 0.092 |
| seasonal ice | 0.09 | 0.58 | 0.052 |

The sum of the last column is worth 0.271, higher than the mean albedo measured of {{albedo|4}}, and the difference derives from the geometry: the pale surfaces are concentrated at the high latitudes, where the oblique incidence reduces the weight in the global balance.

| Correction | Extent |
|---|---|
| arithmetic mean weighted on the extents | 0.271 |
| mean weighted on the insolation | 0.240 |
| difference | 0.031 |

The last row is worth thirteen per cent, and for this reason the notebook of the zone prescribes weighting the surfaces on the insolation instead of on the area.

## Questions {#esercizi}

::: esercizio The local flux [base]
Calculate the flux on {{pianeta}} from the luminosity of {{stella}} and from the orbital distance.
>>> soluzione
$S/S_\oplus=L/d^2=12.30/2.3402^2=12.30/5.477=2.246$, so $S=2.246\cdot1361=3057$ watts per square metre.
:::

::: esercizio The factor of four [medio]
Why does a four appear at the denominator in the formula of the equilibrium temperature?
>>> soluzione
Because the planet intercepts the radiation on a disc of area $\pi R^2$ and re-emits it from its whole surface, of area $4\pi R^2$: the ratio between the two areas is worth four.
:::

::: esercizio The attenuation of the error [avanzato]
Why does an error of ten per cent on the flux produce less than two and a half per cent on the temperature?
>>> soluzione
Because the temperature depends on the fourth root of the flux. Differentiating $T\propto S^{1/4}$ one obtains $\mathrm dT/T=(1/4)\,\mathrm dS/S$, so the relative error on the temperature is worth a quarter of that on the flux. With ten per cent on the flux, two and a half remain on the temperature, that is, about eight degrees out of 318 kelvins. The same attenuation holds for the albedo, which enters the formula through the factor $(1-A)$.
:::
