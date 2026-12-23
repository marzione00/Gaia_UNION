---
id: m01
titolo: Pressure, composition and optical depth
sottotitolo: From the column of gas to the opacity in the infrared
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: atmospheric pressure; atmospheric composition; optical depth; Beer–Lambert law; emissivity; greenhouse effect
fonti: J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; notebook of the climate of {{colonia}}; Book of the galaxy, chapter “Atmospheres, greenhouse effect and climate”, section “Pressure and composition”
c-gr: g/9.81
c-co2p: 100*co2
---

{{colonia}} measures every day the pressure, the composition and the attenuation of the infrared, because the whole notebook of the climate depends on those three quantities.

## The column of gas {#colonna}

| Quantity | Definition | Value on {{pianeta}} |
|---|---|---|
| surface pressure | weight of the column per unit of area | {{pPa|0}} pascals |
| mass per unit of area | pressure divided by the gravity | 134 kilograms per square metre |
| gravity | from the mass and from the radius | {{g|2}} metres per second squared |
| composition | fraction of the components | {{co2p|1}} per cent of carbon dioxide |

The second row follows from the first divided by the third, and the notebook of the climate records that it is the mass per unit of area, instead of the pressure, that determines the absorption.

| Comparison | {{pianeta}} | Earth | Mars |
|---|---|---|---|
| surface pressure | {{pBar|4}} bar | 1.013 | 0.0061 |
| gravity | {{g|2}} metres per second squared | 9.81 | 3.72 |
| mass per unit of area | 134 kilograms per square metre | 10,330 | 164 |
| carbon dioxide in column | 131 kilograms per square metre | 6.6 | 156 |

The last row shows that {{pianeta}} has twenty times the terrestrial carbon dioxide in column, and nevertheless a greenhouse effect four times smaller: the reason lies in the total pressure, which determines the width of the lines of absorption.

## The law of Beer and Lambert {#beer}

| Element | Content |
|---|---|
| law | $I=I_0e^{-\tau}$ |
| optical depth | dimensionless quantity that measures the opacity |
| attenuation with $\tau=0.5$ | 61 per cent passes |
| attenuation with $\tau=1$ | 37 per cent passes |
| attenuation with $\tau=5$ | less than 1 per cent passes |

The third row and the fourth are the values that the programme uses as a reference, because the local atmosphere has an infrared optical depth intermediate between the two.

| Quantity | Value |
|---|---|
| infrared optical depth of {{pianeta}} | 0.207 |
| fraction of the radiation of the ground that reaches space directly | 0.813 |
| fraction absorbed by the atmosphere | 0.187 |
| comparison with the Earth | optical depth 0.84, fraction transmitted 0.43 |

The last row shows a difference of a factor of four in the optical depth, and the notebook of the climate reports it as the most synthetic measure of the difference between the two atmospheres.

## Why the carbon dioxide absorbs {#assorbe}

| Condition for the infrared absorption | Satisfied by |
|---|---|
| dipole moment that varies during the vibration | carbon dioxide, water, methane |
| no dipole moment in any mode of vibration | nitrogen, oxygen, argon |
| bands in the interval of the planetary emission | carbon dioxide at 15 micrometres |

The second row explains why an atmosphere of nitrogen alone produces no greenhouse effect, whatever its pressure is.

| Band | Wavelength | Relative intensity |
|---|---|---|
| bending of the carbon dioxide | 15 micrometres | dominant |
| asymmetric stretching | 4.3 micrometres | outside the planetary emission |
| weak bands | from 9 to 11 micrometres | secondary |

The first row coincides with the maximum of emission of a body at 225 kelvins, which the law of Wien places at 12.9 micrometres, and this coincidence makes the carbon dioxide particularly effective on a cold planet.

::: figura libro-spettro
{"w":800,"h":305,"items":[{"t":"rect","p":[91,96.6,28,173.4],"c":"muted","r":0},{"t":"rect","p":[117.6,96.6,8.4,173.4],"c":"muted","r":0},{"t":"rect","p":[145.6,96.6,7,173.4],"c":"muted","r":0},{"t":"rect","p":[203,96.6,49,173.4],"c":"muted","r":0},{"t":"rect","p":[294,96.6,280,173.4],"c":"muted","r":0},{"t":"text","p":[105,86.4],"s":"H₂O","c":"ax","size":10},{"t":"text","p":[121.8,66],"s":"CH₄","c":"ax","size":10},{"t":"text","p":[149.1,86.4],"s":"O₃","c":"ax","size":10},{"t":"text","p":[227.5,86.4],"s":"CO₂","c":"ax","size":10},{"t":"text","p":[434,86.4],"s":"H₂O","c":"ax","size":10},{"t":"axes","o":[70,270],"x":[700,"wavelength, μm"],"y":[245,"emission, normalised"],"sx":14,"sy":170,"xt":[[0,"4"],[6,"10"],[16,"20"],[26,"30"],[36,"40"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"]]},{"t":"plot","o":[70,270],"sx":14,"sy":170,"pts":[[0,0.0539897],[0.2,0.0766752],[0.4,0.1043394],[0.6,0.1368724],[0.8,0.1739514],[1,0.2150766],[1.2,0.2596153],[1.4,0.3068475],[1.6,0.3560094],[1.8,0.4063313],[2,0.4570688],[2.2,0.5075261],[2.4,0.5570737],[2.6,0.6051578],[2.8,0.6513065],[3,0.6951301],[3.2,0.7363189],[3.4,0.7746388],[3.6,0.8099251],[3.8,0.8420748],[4,0.8710399],[4.2,0.8968191],[4.4,0.9194511],[4.6,0.9390069],[4.8,0.9555845],[5,0.9693021],[5.2,0.9802939],[5.4,0.988705],[5.6,0.9946883],[5.8,0.9984005],[6,1],[6.2,0.9996442],[6.4,0.9974882],[6.6,0.9936829],[6.8,0.9883742],[7,0.9817019],[7.2,0.9737995],[7.4,0.9647934],[7.6,0.9548028],[7.8,0.9439398],[8,0.9323092],[8.2,0.9200085],[8.4,0.9071284],[8.6,0.8937528],[8.8,0.879959],[9,0.8658183],[9.2,0.8513958],[9.4,0.8367514],[9.6,0.8219394],[9.8,0.8070092],[10,0.7920059],[10.2,0.7769699],[10.4,0.7619379],[10.6,0.7469425],[10.8,0.7320133],[11,0.7171764],[11.2,0.7024552],[11.4,0.6878701],[11.6,0.6734394],[11.8,0.6591787],[12,0.645102],[12.2,0.631221],[12.4,0.6175459],[12.6,0.6040853],[12.8,0.5908462],[13,0.5778345],[13.2,0.5650548],[13.4,0.5525108],[13.6,0.5402052],[13.8,0.5281396],[14,0.5163151],[14.2,0.504732],[14.4,0.4933901],[14.6,0.4822884],[14.8,0.4714257],[15,0.4608003],[15.2,0.4504098],[15.4,0.440252],[15.6,0.4303241],[15.8,0.4206229],[16,0.4111454],[16.2,0.4018881],[16.4,0.3928474],[16.6,0.3840196],[16.8,0.3754011],[17,0.3669878],[17.2,0.3587759],[17.4,0.3507613],[17.6,0.34294],[17.8,0.3353081],[18,0.3278613],[18.2,0.3205958],[18.4,0.3135075],[18.6,0.3065924],[18.8,0.2998464],[19,0.2932658],[19.2,0.2868465],[19.4,0.2805848],[19.6,0.2744768],[19.8,0.2685188],[20,0.2627071],[20.2,0.2570382],[20.4,0.2515084],[20.6,0.2461144],[20.8,0.2408526],[21,0.2357197],[21.2,0.2307125],[21.4,0.2258277],[21.6,0.2210622],[21.8,0.2164129],[22,0.2118769],[22.2,0.2074511],[22.4,0.2031328],[22.6,0.1989191],[22.8,0.1948073],[23,0.1907948],[23.2,0.186879],[23.4,0.1830572],[23.6,0.1793272],[23.8,0.1756864],[24,0.1721326],[24.2,0.1686634],[24.4,0.1652766],[24.6,0.1619701],[24.8,0.1587418],[25,0.1555897],[25.2,0.1525116],[25.4,0.1495058],[25.6,0.1465702],[25.8,0.1437031],[26,0.1409028],[26.2,0.1381673],[26.4,0.1354952],[26.6,0.1328846],[26.8,0.1303341],[27,0.127842],[27.2,0.1254069],[27.4,0.1230273],[27.6,0.1207017],[27.8,0.1184288],[28,0.1162072],[28.2,0.1140356],[28.4,0.1119127],[28.6,0.1098372],[28.8,0.1078081],[29,0.105824],[29.2,0.1038839],[29.4,0.1019866],[29.6,0.100131],[29.8,0.0983162],[30,0.096541],[30.2,0.0948045],[30.4,0.0931057],[30.6,0.0914437],[30.8,0.0898176],[31,0.0882264],[31.2,0.0866693],[31.4,0.0851455],[31.6,0.0836542],[31.8,0.0821945],[32,0.0807656],[32.2,0.0793669],[32.4,0.0779975],[32.6,0.0766569],[32.8,0.0753442],[33,0.0740588],[33.2,0.0728],[33.4,0.0715672],[33.6,0.0703599],[33.8,0.0691773],[34,0.0680189],[34.2,0.066884],[34.4,0.0657723],[34.6,0.064683],[34.8,0.0636158],[35,0.0625699],[35.2,0.0615451],[35.4,0.0605407],[35.6,0.0595563],[35.8,0.0585914],[36,0.0576457]],"c":"force","w":2.6},{"t":"text","p":[177.8,219],"s":"window","c":"force2","size":11},{"t":"text","p":[177.8,233],"s":"8-13 μm","c":"force2","size":10}]}
---
Emission of a black body at $288$ K as a function of wavelength, with the main absorption bands of the atmosphere of the Earth indicated schematically. Between about $8$ and $13$ micrometres the atmospheric window opens, interrupted by the ozone band.
:::

## The saturation of the lines {#saturazione}

| Regime | Dependence of the absorption on the quantity of gas |
|---|---|
| lines not saturated | linear |
| lines saturated at the centre | as the square root |
| band completely saturated | as the logarithm |

The third row describes the regime of the carbon dioxide in the terrestrial atmosphere, where doubling its quantity adds a fixed quantity of greenhouse effect instead of doubling it.

| Quantity of carbon dioxide in column | Optical depth of {{pianeta}} |
|---|---|
| present, 131 kilograms per square metre | 0.207 |
| double | 0.293 |
| quadruple | 0.414 |
| tenfold | 0.655 |

The four rows grow as the square root of the quantity, which is the regime of the lines saturated at the centre, and the notebook of the climate records that in order to multiply the optical depth tenfold a hundred times the present gas would be needed, that is, an atmosphere of a bar and a half.

## What the pressure adds {#pressione}

| Mechanism | Dependence on the pressure |
|---|---|
| broadening of the lines by collision | proportional to the total pressure |
| absorption of a continuum by pairs of molecules | proportional to the square of the density |
| overlap of the bands | it grows with the broadening |

The second row is the mechanism that makes the dense atmospheres opaque, and on {{pianeta}}, at {{pBar|4}} bar, it is entirely negligible.

| Total pressure | Typical width of a line | Contribution of the continuum |
|---|---|---|
| 0.015 bar | 0.001 wavenumbers | negligible |
| 0.15 | 0.01 | negligible |
| 1.5 | 0.1 | appreciable |
| 15 | 1.0 | dominant |

The last row describes the regime of the dense atmospheres, and Sparacino records in the notebook of the climate that on {{pianeta}} the same mass of gas, compressed into an atmosphere of fifteen bar, would produce a greenhouse effect an order of magnitude greater.

## The composition measured {#composizione}

| Component | Fraction | Partial pressure |
|---|---|---|
| carbon dioxide | {{co2p|1}} per cent | 14.98 millibar |
| nitrogen | 1.4 | 0.21 |
| argon | 0.5 | 0.08 |
| water vapour | below 0.01 | below 0.002 |

The last row is the quantity that the programme considers most significant, because at {{Tc|1}} degrees the vapour pressure of the ice is worth 0.05 millibar and the atmosphere contains much less of it: the water vapour, which on the Earth produces two thirds of the greenhouse effect, does not exist here.

| Quantity | {{pianeta}} | Earth |
|---|---|---|
| water vapour in column | below 0.02 millimetres of precipitable water | about 25 |
| contribution of the vapour to the greenhouse effect | negligible | about two thirds |
| contribution of the carbon dioxide | all of it | about a fifth |

The second row explains why on {{pianeta}} the greenhouse effect depends on one gas alone, and this makes the balance simpler to model than the terrestrial one.

## What the measurement requires {#misura}

| Quantity | Instrument | Uncertainty |
|---|---|---|
| surface pressure | capacitance barometer | 1.2 per cent |
| composition | mass spectrometer | 0.8 per cent on the major components |
| infrared optical depth | radiometer with band filters | 7 per cent |
| surface temperature | network of probes in the ice | 0.2 degrees |

The third row has the greatest uncertainty, and the notebook of the climate records that it derives from the need to separate the emission of the ground from that of the atmosphere over a narrow band.

| Method for the optical depth | Quantity measured | Value obtained |
|---|---|---|
| attenuation of the emission of the ground | ratio between two altitudes | 0.21 |
| radiation descending from the sky | emission of the atmosphere | 0.20 |
| inversion of the grey model from the temperatures | ratio between the two temperatures | 0.207 |

The three rows agree within five per cent, and Sparacino records that the agreement is better than the uncertainty of the single method allows one to hope.

## The comparison with the hot planet {#caldo}

| Quantity | {{pianeta}} | The planet inside the inner edge |
|---|---|---|
| flux in terrestrial units | {{flux|4}} | 2.246 |
| albedo | {{albedo|2}} | 0.240 |
| equilibrium temperature | {{Teq|2}} kelvins | 318.19 |
| pressure | {{pBar|4}} bar | 0.009 |
| carbon dioxide in column | 131 kilograms per square metre | 3.7 |
| optical depth | 0.207 | 0.035 |
| greenhouse effect | 7.99 degrees | 2.84 |

The two columns describe the two ways in which a planet can lack liquid water: by excess of flux and by excess of albedo.

| Common element | Content |
|---|---|
| atmosphere of a few millibar | yes, in both |
| no water vapour | yes |
| no cloud | yes |
| radiative balance legible with few parameters | yes |

The last row is the reason why the programme of the sector studies them together, and the notebook of the climate calls them the two test benches of the radiative balance.

## Why the band at fifteen micrometres counts {#banda}

| Quantity | Value |
|---|---|
| surface temperature | {{T|2}} kelvins |
| maximum of emission from the law of Wien | 12.9 micrometres |
| centre of the band of the carbon dioxide | 15.0 micrometres |
| fraction of the emission between 13 and 17 micrometres | 0.19 |

The last row follows from the integration of the black-body spectrum over the interval from 13 to 17 micrometres, and the notebook of the climate reports it because it measures how much of the planetary emission the carbon dioxide can intercept.

| Temperature of the emitting body | Maximum of emission | Fraction in the band at 15 micrometres |
|---|---|---|
| 150 kelvins | 19.3 micrometres | 0.114 |
| 225 kelvins | 12.9 | 0.192 |
| 288 kelvins | 10.1 | 0.188 |
| 464 kelvins | 6.2 | 0.111 |

The second row is the maximum of the fraction, and the coincidence between the maximum of emission of {{pianeta}} and the band of the carbon dioxide makes this gas more effective here than on a planet that is much colder or much hotter, where the fraction descends below 0.12.

## The measurement of the pressure {#misura-pressione}

| Quantity | Value |
|---|---|
| mean pressure at the level of reference | {{pPa|0}} pascals |
| daily excursion | 11 pascals |
| seasonal excursion | 47 pascals |
| variation with the altitude, at the ground | 0.46 pascals per metre |

The fourth row follows from the hydrostatic law, and the notebook of the climate records that a difference of level of twenty-five metres suffices to produce a difference higher than the daily excursion.

| Site of measurement | Altitude with respect to the reference | Mean pressure |
|---|---|---|
| settlement | 0 metres | 1,528 pascals |
| eastern outpost | plus 310 | 1,390 |
| base of sounding | minus 85 | 1,567 |
| crater | minus 640 | 1,854 |

The four rows follow the hydrostatic law within one per cent, and the programme uses them in order to calibrate the barometric altimeters of the teams going out.

## The loss of the atmosphere {#perdita}

| Mechanism | Dependence | Effectiveness on {{pianeta}} |
|---|---|---|
| thermal escape of Jeans | on the temperature and on the molecular mass | negligible for the carbon dioxide |
| hydrodynamic escape | on the ultraviolet flux | possible in the past |
| erosion from the stellar wind | on the absence of a magnetic field | high |
| impacts | episodic | unknown |

The third row is the mechanism that the programme considers dominant, because {{stella}} is a star of class A with an intense wind and {{pianeta}} has no magnetosphere.

| Quantity | Value |
|---|---|
| velocity of escape | {{vesc|2}} kilometres per second |
| mean thermal velocity of the carbon dioxide at 225 kelvins | 0.33 kilometres per second |
| ratio | 39.6 |
| loss by thermal escape in a billion years | negligible |

The last row follows from the ratio of the preceding row, because the thermal escape becomes significant only when the thermal velocity passes about a sixth of that of escape.

## Questions {#esercizi}

::: esercizio The mass of the column [base]
Calculate the atmospheric mass per unit of area on {{pianeta}}.
>>> soluzione
By dividing the pressure by the gravity: $1528/11.42=134$ kilograms per square metre.
:::

::: esercizio Column and greenhouse [medio]
Why does {{pianeta}} have twenty times the terrestrial carbon dioxide and a greenhouse effect four times smaller?
>>> soluzione
Because the absorption depends on the width of the lines as well, which grows with the total pressure through the effect of the collisions: at {{pBar|4}} bar the lines stay extremely narrow and the radiation passes in the intervals between one and the other.
:::

::: esercizio The saturation [avanzato]
Why does doubling the carbon dioxide increase the optical depth by less than double?
>>> soluzione
Because at the centre of the lines the absorption is already complete: adding gas takes no further radiation away from those wavelengths, and the increase comes from the wings of the lines alone, where the absorption is still partial. The overall effect grows as the square root of the quantity in the intermediate regime and as the logarithm when the wings saturate as well. On {{pianeta}} the passage from 131 to 262 kilograms per square metre takes the optical depth from 0.207 to 0.293, that is, by forty-one per cent instead of by a hundred.
:::
