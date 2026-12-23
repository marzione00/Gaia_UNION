---
id: m09
titolo: Why deuterium concentrates in the cold
sottotitolo: Isotopic fractionation, from thermodynamics to the tracer
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:sorgente
concetti: deuterium-to-hydrogen ratio; origin of water; comets; carbonaceous chondrites
fonti: H. C. Urey, The Thermodynamic Properties of Isotopic Substances, Journal of the Chemical Society (1947) 562-581; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 5 and 20; K. Altwegg et al., 67P/Churyumov-Gerasimenko, a Jupiter Family Comet with a High D/H Ratio, Science 347 (2015) 1261952; C. M. O. Alexander et al., The Provenances of Asteroids and Their Contributions to the Volatile Inventories of the Terrestrial Planets, Science 337 (2012) 721-723; Book of the galaxy, chapter “Meteorites, comets and asteroid samples”, section “Deuterium and the origin of the Earth’s water”
---

## The starting point {#partenza}

Two isotopes of the same element have identical chemistry and different masses, and the difference in mass produces measurable effects.

The origin is the zero-point energy. A chemical bond vibrates, and even at absolute zero it keeps an energy

$$E_0 = \frac{1}{2}h\nu , \qquad \nu = \frac{1}{2\pi}\sqrt{\frac{k}{\mu}} ,$$

with $k$ the force constant of the bond and $\mu$ the reduced mass.

A greater mass gives a lower frequency, so a lower zero-point energy, so a more stable bond.

The oxygen-deuterium bond is therefore stronger than the oxygen-hydrogen bond, although it has the same force constant.

## The energy bill {#energia}

For the O-H bond the stretching frequency is 3,657 wavenumbers, for O-D it is 2,671, because the reduced mass goes from 0.948 to 1.789 units.

The ratio of the frequencies is $\sqrt{0.948/1.789} = 0.728$, and indeed $2671/3657 = 0.730$.

The difference in zero-point energy, per bond, is

$$\Delta E_0 = \frac{1}{2}hc(3657 - 2671) = \frac{1}{2} \times 6.626\times10^{-34} \times 3\times10^{10} \times 986 = 9.80\times10^{-21} \ \text{J} ,$$

that is, 5.90 kilojoules per mole.

The value seems small and is enough, because it enters an exponential.

## The exchange constant {#scambio}

Consider the exchange reaction between two species that contain hydrogen:

$$\mathrm{HD} + \mathrm{H_2O} \rightleftharpoons \mathrm{HDO} + \mathrm{H_2} .$$

The equilibrium constant is

$$K = e^{-\Delta G^\circ/RT} \approx e^{\Delta E_0/RT} ,$$

where the difference in zero-point energy between the two sides favours deuterium in the species with the stronger bond.

Deuterium becomes concentrated in the molecule in which it is bound more firmly, that is, in water rather than in molecular hydrogen.

With $\Delta E_0$ of the order of a few kilojoules per mole, the constant is

| Temperature (K) | $e^{3000/RT}$ |
|---|---|
| 10 | 10^15.7 |
| 50 | 1 360 |
| 100 | 36.9 |
| 300 | 3.3 |
| 1 000 | 1.43 |

The last column shows the point: at room temperature the fractionation is modest, at ten kelvins it is enormous.

## Why reactions at ten kelvin do not reach equilibrium {#nonequilibrio}

The calculation above describes equilibrium, and at ten kelvins exchange reactions are extremely slow.

The fractionation observed in the clouds is therefore kinetic instead of an equilibrium one, and the mechanism is different.

The ion $\mathrm{H_3^+}$ reacts with deuterated hydrogen HD giving $\mathrm{H_2D^+}$, and the reverse reaction requires an energy of 232 kelvins, which at ten kelvins is prohibitive.

The result is that the deuterated ion accumulates, and gives up its deuterium to everything it meets.

The resulting fractionation stays far below the theoretical equilibrium value, and it is enormous all the same: it explains the enrichments by a factor of a thousand observed in some molecules of the cold clouds.

## The tracer {#tracciante}

The practical conclusion is the one the chapter uses.

Water formed at low temperature is enriched in deuterium; water formed at high temperature is not.

By measuring the ratio in a body one estimates the temperature at which its water formed, and so the distance from the star.

| Place of formation | Temperature (K) | D/H expected (×10⁻⁴) |
|---|---|---|
| molecular cloud, before the disc | 10 | over 10 |
| outer disc | 30-50 | 3-8 |
| intermediate disc | 100-150 | 1.5-3 |
| inner disc | over 500 | 0.2-0.5 |

The value of the terrestrial oceans, 1.56, corresponds to the intermediate disc, that is, to the region of the asteroid belt.

The value of the protosolar nebula, 0.21, corresponds to the inner disc, as expected for gas that has not been reworked.

## The case of this planet {#qui}

The hot springs of {{pianeta}} have a ratio of $1.52\times10^{-4}$, and the carbonaceous chondrites of the archive $1.41\times10^{-4}$ on average.

The difference of eight per cent requires an explanation, and the module with the report considers three: a mixture of sources, a preferential loss of light water during the evolution of the atmosphere, or an unrepresentative sample of meteorites.

The second hypothesis can be quantified. A planet that loses its atmosphere preferentially loses light hydrogen, so the residual ratio grows over time.

An increase of eight per cent corresponds, with the escape models, to a loss of about twenty-two per cent of the initial inventory of water.

The value is plausible for this planet, and the module with the report compares it with other clues.

## Equilibrium fractionation with temperature {#tempfraz}

The fractionation factor between two phases depends on temperature, and the dependence is what makes deuterium a thermometer.

For the exchange between vapour and liquid, the factor is well approximated by

$$\ln \alpha = \frac{A}{T^2} + \frac{B}{T} + C ,$$

where for water the coefficients are $A = 24{,}844$, $B = -76.248$ and $C = 0.052{,}612$ with $T$ in kelvins.

| T (K) | α | Enrichment of the liquid |
|---|---|---|
| 273 | 1.113 | 11.3 % |
| 290 | 1.089 | 8.9 % |
| 310 | 1.067 | 6.7 % |
| 350 | 1.038 | 3.8 % |
| 400 | 1.017 | 1.7 % |

The enrichment falls as the temperature rises, and the factor tends to one at high temperature.

The physical reason is that the fractionation depends on the difference in zero-point energy between the light and heavy molecules, while the thermal energy grows with temperature: when the thermal energy dominates, the difference becomes irrelevant.

At {{T|0}} kelvins, the mean temperature of the surface of {{pianeta}}, the factor is 1.088, and this is the value expected between water and vapour in equilibrium.

## Why the thermometer works in reverse {#contrario}

The surprising result of the reasoning is that the fractionation measured makes it possible to estimate the temperature at which the exchange took place.

If the D/H ratios of two phases in equilibrium are measured, their ratio gives $\alpha$, and by inverting the relation one obtains $T$.

For the sample discussed, with $\alpha = 1.072$ measured between the water and the vapour that remained in the fluid inclusions of the hydrated minerals, the temperature turns out to be

$$T \approx 305 \ \text{K} ,$$

that is, thirty-two degrees.

The aqueous alteration of the parent body therefore took place around that temperature, a value consistent with what is obtained from the isotopes of oxygen on the same samples.

The agreement between two independent thermometers is the check that makes the method credible, and Solveig Aamodt gives it as the best example of how much isotopes can say about events that took place billions of years ago on a body that no longer exists.

## Questions {#esercizi}

::: esercizio The zero-point energy [avanzato]
Why is a bond with deuterium more stable than one with hydrogen?
>>> soluzione
Because the vibration frequency is inversely proportional to the square root of the reduced mass, so it is lower for deuterium. The zero-point energy, equal to half the frequency times the Planck constant, is lower, and the bond lies deeper in the potential well.
:::

::: esercizio The ratio of the frequencies [medio]
Check that the ratio between the O-D and O-H frequencies is the one predicted by the reduced masses.
>>> soluzione
$\sqrt{\mu_{\mathrm{OH}}/\mu_{\mathrm{OD}}} = \sqrt{0.948/1.789} = 0.728$, against the observed value $2671/3657 = 0.730$. The agreement is within 0.3 per cent.
:::

::: esercizio Kinetic fractionation [avanzato]
Why is the fractionation in cold clouds kinetic instead of an equilibrium one?
>>> soluzione
Because at ten kelvins direct exchanges are too slow. The ion $\mathrm{H_2D^+}$ forms easily and the reverse reaction requires 232 kelvins of energy, prohibitive at ten kelvins. The deuterated ion accumulates and gives up deuterium to everything it meets.
:::

::: esercizio The loss of atmosphere [avanzato]
Why does atmospheric escape increase the D/H ratio of a planet?
>>> soluzione
Because light hydrogen escapes more easily than deuterium, at equal thermal energy, so what remains is progressively enriched in the heavy isotope.
:::
