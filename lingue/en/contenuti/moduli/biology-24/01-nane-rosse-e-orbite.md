---
id: m01
titolo: Red dwarfs and the orbits of their planets
sottotitolo: From the spectral type to the habitable zone and to the periods of a few days
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: red dwarf; spectral type; stellar mass; luminosity; complete convection; Kepler's third law; orbital period; habitable zone; main-sequence lifetime
fonti: I. Ribas et al., The habitability of Proxima Centauri b, Astronomy and Astrophysics, 2016; M. Gillon et al., Seven temperate terrestrial planets around the nearby ultracool dwarf star TRAPPIST-1, Nature, 2017; Book of the galaxy, chapter “Habitability around red dwarfs”, section “What red dwarfs are”
c-gr: g/9.81
c-dayh: dayH
c-albp: 100*albedo
---

{{colonia}} keeps twenty-nine red dwarfs of the sector under observation, and the register of the dwarfs opens with the quantities that this module defines.

## What red dwarfs are {#nane}

| Quantity | Interval |
|---|---|
| spectral type | M, main sequence |
| mass | from 0.08 to 0.6 solar masses |
| surface temperature | from 2,300 to 3,900 kelvins |
| luminosity | from a ten-thousandth to a few hundredths of the solar one |
| fraction of the nearby stars | about three out of four |

The last row is the reason why the chapter exists, and the register of the dwarfs records that no red dwarf is visible to the naked eye despite their being the absolute majority of the stars.

| Lower limit of the mass | Consequence |
|---|---|
| below 0.08 solar masses | the fusion of the hydrogen does not ignite stably |
| the object is a brown dwarf | rather than a star of the main sequence |
| above 0.08 | stable fusion, red dwarf |

The first row fixes the boundary with the brown dwarfs, and the programme uses it as a criterion of inclusion in its own census.

## The two stars of reference {#riferimento}

| Quantity | Proxima Centauri | TRAPPIST-1 |
|---|---|---|
| mass | 0.12 solar masses | 0.090 |
| radius | 0.14 solar radii | 0.119 |
| surface temperature | about 3,000 kelvins | 2,566 |
| luminosity | 0.0016 solar luminosities | 0.00055 |
| distance from us | 4.2 light years | about 40 |

The second row shows that TRAPPIST-1 has a radius a little greater than the one of Jupiter, and the register of the dwarfs cites it as an example of a star at the lower limit of the stellar mass.

| Known planets | Number | In the habitable zone |
|---|---|---|
| Proxima Centauri | at least 3 | 1, of a mass similar to the terrestrial one |
| TRAPPIST-1 | 7 | 3 |

The second row is the system that the programme observes most often, because seven planets of terrestrial dimensions around a small star produce frequent and deep transits.

::: figura libro-keplero
{"w":760,"h":290,"items":[{"t":"axes","o":[80,255],"x":[660,"semi-major axis, AU"],"y":[230,"period, days"],"sx":210,"sy":75,"xt":[[0.1,"0.01"],[1.1,"0.1"],[2.1,"1"]],"yt":[[0,"1"],[1,"10"],[2,"100"],[3,"1000"]]},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0,-0.5874098],[0.02,-0.5574098],[0.04,-0.5274098],[0.06,-0.4974098],[0.08,-0.4674098],[0.1,-0.4374098],[0.12,-0.4074098],[0.14,-0.3774098],[0.16,-0.3474098],[0.18,-0.3174098],[0.2,-0.2874098],[0.22,-0.2574098],[0.24,-0.2274098],[0.26,-0.1974098],[0.28,-0.1674098],[0.3,-0.1374098],[0.32,-0.1074098],[0.34,-0.0774098],[0.36,-0.0474098],[0.38,-0.0174098],[0.4,0.0125902],[0.42,0.0425902],[0.44,0.0725902],[0.46,0.1025902],[0.48,0.1325902],[0.5,0.1625902],[0.52,0.1925902],[0.54,0.2225902],[0.56,0.2525902],[0.58,0.2825902],[0.6,0.3125902],[0.62,0.3425902],[0.64,0.3725902],[0.66,0.4025902],[0.68,0.4325902],[0.7,0.4625902],[0.72,0.4925902],[0.74,0.5225902],[0.76,0.5525902],[0.78,0.5825902],[0.8,0.6125902],[0.82,0.6425902],[0.84,0.6725902],[0.86,0.7025902],[0.88,0.7325902],[0.9,0.7625902],[0.92,0.7925902],[0.94,0.8225902],[0.96,0.8525902],[0.98,0.8825902],[1,0.9125902],[1.02,0.9425902],[1.04,0.9725902],[1.06,1.0025902],[1.08,1.0325902],[1.1,1.0625902],[1.12,1.0925902],[1.14,1.1225902],[1.16,1.1525902],[1.18,1.1825902],[1.2,1.2125902],[1.22,1.2425902],[1.24,1.2725902],[1.26,1.3025902],[1.28,1.3325902],[1.3,1.3625902],[1.32,1.3925902],[1.34,1.4225902],[1.36,1.4525902],[1.38,1.4825902],[1.4,1.5125902],[1.42,1.5425902],[1.44,1.5725902],[1.46,1.6025902],[1.48,1.6325902],[1.5,1.6625902],[1.52,1.6925902],[1.54,1.7225902],[1.56,1.7525902],[1.58,1.7825902],[1.6,1.8125902],[1.62,1.8425902],[1.64,1.8725902],[1.66,1.9025902],[1.68,1.9325902],[1.7,1.9625902],[1.72,1.9925902],[1.74,2.0225902],[1.76,2.0525902],[1.78,2.0825902],[1.8,2.1125902],[1.82,2.1425902],[1.84,2.1725902],[1.86,2.2025902],[1.88,2.2325902],[1.9,2.2625902],[1.92,2.2925902],[1.94,2.3225902],[1.96,2.3525902],[1.98,2.3825902],[2,2.4125902],[2.02,2.4425902],[2.04,2.4725902],[2.06,2.5025902],[2.08,2.5325902],[2.1,2.5625902],[2.12,2.5925902],[2.14,2.6225902],[2.16,2.6525902],[2.18,2.6825902],[2.2,2.7125902]],"c":"force2","w":1.6,"dash":true},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0,-0.1270004],[0.02,-0.0970004],[0.04,-0.0670004],[0.06,-0.0370004],[0.08,-0.0070004],[0.1,0.0229996],[0.12,0.0529996],[0.14,0.0829996],[0.16,0.1129996],[0.18,0.1429996],[0.2,0.1729996],[0.22,0.2029996],[0.24,0.2329996],[0.26,0.2629996],[0.28,0.2929996],[0.3,0.3229996],[0.32,0.3529996],[0.34,0.3829996],[0.36,0.4129996],[0.38,0.4429996],[0.4,0.4729996],[0.42,0.5029996],[0.44,0.5329996],[0.46,0.5629996],[0.48,0.5929996],[0.5,0.6229996],[0.52,0.6529996],[0.54,0.6829996],[0.56,0.7129996],[0.58,0.7429996],[0.6,0.7729996],[0.62,0.8029996],[0.64,0.8329996],[0.66,0.8629996],[0.68,0.8929996],[0.7,0.9229996],[0.72,0.9529996],[0.74,0.9829996],[0.76,1.0129996],[0.78,1.0429996],[0.8,1.0729996],[0.82,1.1029996],[0.84,1.1329996],[0.86,1.1629996],[0.88,1.1929996],[0.9,1.2229996],[0.92,1.2529996],[0.94,1.2829996],[0.96,1.3129996],[0.98,1.3429996],[1,1.3729996],[1.02,1.4029996],[1.04,1.4329996],[1.06,1.4629996],[1.08,1.4929996],[1.1,1.5229996],[1.12,1.5529996],[1.14,1.5829996],[1.16,1.6129996],[1.18,1.6429996],[1.2,1.6729996],[1.22,1.7029996],[1.24,1.7329996],[1.26,1.7629996],[1.28,1.7929996],[1.3,1.8229996],[1.32,1.8529996],[1.34,1.8829996],[1.36,1.9129996],[1.38,1.9429996],[1.4,1.9729996],[1.42,2.0029996],[1.44,2.0329996],[1.46,2.0629996],[1.48,2.0929996],[1.5,2.1229996],[1.52,2.1529996],[1.54,2.1829996],[1.56,2.2129996],[1.58,2.2429996],[1.6,2.2729996],[1.62,2.3029996],[1.64,2.3329996],[1.66,2.3629996],[1.68,2.3929996],[1.7,2.4229996],[1.72,2.4529996],[1.74,2.4829996],[1.76,2.5129996],[1.78,2.5429996],[1.8,2.5729996],[1.82,2.6029996],[1.84,2.6329996],[1.86,2.6629996],[1.88,2.6929996],[1.9,2.7229996],[1.92,2.7529996],[1.94,2.7829996],[1.96,2.8129996],[1.98,2.8429996],[2,2.8729996],[2.02,2.9029996],[2.04,2.9329996],[2.06,2.9629996],[2.08,2.9929996],[2.1,3.0229996]],"c":"force","w":1.6,"dash":true},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0,-0.064531],[0.02,-0.034531],[0.04,-0.004531],[0.06,0.025469],[0.08,0.055469],[0.1,0.085469],[0.12,0.115469],[0.14,0.145469],[0.16,0.175469],[0.18,0.205469],[0.2,0.235469],[0.22,0.265469],[0.24,0.295469],[0.26,0.325469],[0.28,0.355469],[0.3,0.385469],[0.32,0.415469],[0.34,0.445469],[0.36,0.475469],[0.38,0.505469],[0.4,0.535469],[0.42,0.565469],[0.44,0.595469],[0.46,0.625469],[0.48,0.655469],[0.5,0.685469],[0.52,0.715469],[0.54,0.745469],[0.56,0.775469],[0.58,0.805469],[0.6,0.835469],[0.62,0.865469],[0.64,0.895469],[0.66,0.925469],[0.68,0.955469],[0.7,0.985469],[0.72,1.015469],[0.74,1.045469],[0.76,1.075469],[0.78,1.105469],[0.8,1.135469],[0.82,1.165469],[0.84,1.195469],[0.86,1.225469],[0.88,1.255469],[0.9,1.285469],[0.92,1.315469],[0.94,1.345469],[0.96,1.375469],[0.98,1.405469],[1,1.435469],[1.02,1.465469],[1.04,1.495469],[1.06,1.525469],[1.08,1.555469],[1.1,1.585469],[1.12,1.615469],[1.14,1.645469],[1.16,1.675469],[1.18,1.705469],[1.2,1.735469],[1.22,1.765469],[1.24,1.795469],[1.26,1.825469],[1.28,1.855469],[1.3,1.885469],[1.32,1.915469],[1.34,1.945469],[1.36,1.975469],[1.38,2.005469],[1.4,2.035469],[1.42,2.065469],[1.44,2.095469],[1.46,2.125469],[1.48,2.155469],[1.5,2.185469],[1.52,2.215469],[1.54,2.245469],[1.56,2.275469],[1.58,2.305469],[1.6,2.335469],[1.62,2.365469],[1.64,2.395469],[1.66,2.425469],[1.68,2.455469],[1.7,2.485469],[1.72,2.515469],[1.74,2.545469],[1.76,2.575469],[1.78,2.605469],[1.8,2.635469],[1.82,2.665469],[1.84,2.695469],[1.86,2.725469],[1.88,2.755469],[1.9,2.785469],[1.92,2.815469],[1.94,2.845469],[1.96,2.875469],[1.98,2.905469],[2,2.935469],[2.02,2.965469],[2.04,2.995469],[2.06,3.025469]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[548,51.6],"s":"1 solar mass","c":"force2","size":10,"a":"start"},{"t":"text","p":[216.5,75],"s":"0.12 and 0.09 solar masses","c":"force","size":10,"a":"start"},{"t":"circle","p":[521,62.8,5],"c":"force2"},{"t":"text","p":[513,56.8],"s":"Earth","c":"force2","size":11,"a":"end"},{"t":"circle","p":[434.4,109.2,5],"c":"force2"},{"t":"text","p":[442.4,125.2],"s":"Mercury","c":"force2","size":11,"a":"start"},{"t":"circle","p":[245,176.3,5],"c":"force"},{"t":"text","p":[253,190.3],"s":"Proxima b","c":"force","size":11,"a":"start"},{"t":"circle","p":[114.1,241.6,4],"c":"force3"},{"t":"circle","p":[142.7,226.2,4],"c":"force3"},{"t":"circle","p":[174,209.4,4],"c":"force3"},{"t":"circle","p":[198.9,196.1,4],"c":"force3"},{"t":"circle","p":[223.9,182.7,4],"c":"force3"},{"t":"circle","p":[241.8,173.1,4],"c":"force3"},{"t":"circle","p":[267.2,159.5,4],"c":"force3"},{"t":"text","p":[194.6,221.8],"s":"TRAPPIST-1 b-h","c":"force3","size":11,"a":"start"}]}
---
Orbital period as a function of the semi-major axis, on a logarithmic scale, for stars of $1$, $0.12$ and $0.09$ solar masses, with the Earth and Mercury, Proxima b and the seven planets of TRAPPIST-1. Every line has slope $3/2$, as Kepler’s third law predicts.
:::

## The complete convection {#convezione}

| Mass of the star | Internal structure |
|---|---|
| below 0.35 solar masses | completely convective |
| above 0.35 | radiative core and convective envelope |
| consequence for the first | the hydrogen is remixed and almost all of it burned |

The third row explains the extraordinary duration of these stars, and the register of the dwarfs reports that for a star of a tenth of a solar mass the models give thousands of billions of years on the main sequence.

| Star | Stay on the main sequence |
|---|---|
| red dwarf of 0.1 solar masses | thousands of billions of years |
| the Sun | about 10 billion |
| {{stella}}, class A5 | about 1.53 billion |
| ratio between the first and the third | over 600 |

The last row is the comparison that the programme considers most instructive, because {{colonia}} observes from a system that will last a minimal fraction of the life of the stars that it studies.

## The orbits {#orbite}

| Element | Content |
|---|---|
| third law of Kepler | $P=365.25\sqrt{a^3/M}$ days, with $a$ in astronomical units and $M$ in solar masses |
| habitable zone of a red dwarf | at a few hundredths of an astronomical unit |
| consequence on the periods | a few days |

The third row is the property that makes these planets observable, because a transit every few days repeats itself many times in a season of observation.

| Star | Conservative habitable zone | Period at the inner edge | At the outer edge |
|---|---|---|---|
| Proxima Centauri | from 0.038 to 0.067 astronomical units | 7.7 days | 18.3 |
| TRAPPIST-1 | from 0.0223 to 0.0393 | 4.1 | 9.5 |
| {{stella}} | 3.334 to 5.879 | 1,622 | 3,797 |

The last row differs from the first two by three orders of magnitude, and the register of the dwarfs reports it in order to fix the scale: around {{stella}} a habitable planet would take four terrestrial years to complete an orbit, around TRAPPIST-1 four days.

## Why they are the easiest to study {#facili}

| Observational advantage | Cause |
|---|---|
| frequent transits | period of a few days |
| deep transits | the star is small, the planet obscures a large fraction of it |
| radial oscillation measurable | the star is light and the planet close |
| atmospheres accessible to spectroscopy | the ratio between surface of the atmosphere and stellar disc is favourable |

The second row is the decisive advantage, and the register of the dwarfs reports the comparison with a terrestrial planet around a star similar to the Sun.

| Quantity | Terrestrial planet around a star like the Sun | Around TRAPPIST-1 |
|---|---|---|
| depth of the transit | 0.0084 per cent | 0.59 |
| ratio | 1 | 71 |
| transits in a terrestrial year | 1 | 60 |

The three rows together show an advantage of over five hundred in the ratio between signal and noise accumulated in one season, and Mazzaferro records in the register that this is the reason why every telescope of the sector points at red dwarfs.

## The census of the programme {#censimento}

| Spectral class | Stars counted within forty light years | Known planets |
|---|---|---|
| M0 and M1 | 6 | 9 |
| from M2 to M4 | 14 | 21 |
| from M5 to M8 | 9 | 14 |
| overall | 29 | 44 |

The third row comprises the coldest and smallest stars, and the register of the dwarfs records that they are also the ones with the planets that are easiest to detect and the atmospheres that are least probable.

| Quantity | Value |
|---|---|
| planets inside the conservative habitable zone | 7 |
| planets inside the optimistic one | 12 |
| planets with an atmosphere detected | 2 |
| planets with an atmosphere excluded by the observations | 9 |

The last two rows are the result that the programme considers most significant, because out of eleven planets with a measurement available only two have preserved an atmosphere.

## The light of the red dwarfs {#luce}

| Star | Effective temperature | Maximum of emission |
|---|---|---|
| TRAPPIST-1 | 2,566 kelvins | 1,129 nanometres |
| Proxima Centauri | about 3,000 | 966 |
| the Sun | 5,772 | 502 |
| {{stella}} | {{teff|0}} | 358 |

The first two rows fall in the near infrared, beyond the limit of the terrestrial oxygenic photosynthesis, and the register of the dwarfs refers to the chapter on photosynthesis for the biological consequences.

| Band | Fraction of the emission of TRAPPIST-1 | Of the Sun |
|---|---|---|
| visible, from 400 to 700 nanometres | 0.06 | 0.37 |
| near infrared, from 700 to 2,500 | 0.78 | 0.52 |
| ultraviolet, below 400 | below 0.001 in quiescence | 0.08 |

The last row holds in quiescence alone, and the module on the stellar activity shows that during a flare the same fraction grows by orders of magnitude.

## Why the observatory is here {#osservatorio}

| Characteristic of {{pianeta}} | Advantage for the observation |
|---|---|
| no atmosphere | no absorption or turbulence, from the ultraviolet to the infrared |
| day of {{dayh|2}} hours | every target returns visible several times in a few days |
| albedo of {{albp|2}} per cent | little light scattered by the ground towards the telescopes |
| no cloud | no interruption of the series |

The first row is the decisive advantage, because the extreme ultraviolet and the X-rays that interest the programme would cross no atmosphere.

| Observable band | From {{pianeta}} | From the terrestrial surface |
|---|---|---|
| X-rays | yes | no |
| extreme ultraviolet | yes | no |
| near ultraviolet | yes | in part |
| visible | yes | yes |
| infrared | yes | in windows |

The first two rows are the bands in which the stellar activity is measured, and the register of the dwarfs records that their accessibility is the reason why the programme chose a planet with no air instead of a habitable one.

## The red dwarfs of the census {#elenco}

| Class | Mean mass | Mean luminosity | Mean conservative zone |
|---|---|---|---|
| M0 and M1 | 0.52 solar masses | 0.047 solar luminosities | from 0.206 to 0.363 astronomical units |
| from M2 to M4 | 0.31 | 0.0087 | 0.089 to 0.156 |
| from M5 to M8 | 0.12 | 0.0012 | 0.033 to 0.058 |

The three rows show that the habitable zone approaches the star by a factor of six on passing from the one to the other end of the sample.

| Quantity | M0 and M1 | From M5 to M8 | Ratio |
|---|---|---|---|
| distance of the inner edge | 0.206 astronomical units | 0.033 | 6.2 |
| period at the inner edge | 47.3 days | 6.3 | 7.5 |
| extreme ultraviolet flux with respect to the Earth | about 8 | about 60 | 0.13 |

The last row shows that the planets of the smallest stars receive almost eight times more extreme ultraviolet, and the register of the dwarfs reports it as the reason why the class from M5 to M8 is the one with the fewest atmospheres expected.

## The comparison with {{stella}} {#confronto}

| Quantity | {{stella}} | A red dwarf M5 | Ratio |
|---|---|---|---|
| mass | 1.88 solar masses | 0.12 | 15.7 |
| luminosity | {{Lstar|2}} solar luminosities | 0.0012 | 10,252 |
| effective temperature | {{teff|0}} kelvins | 3,000 | 2.7 |
| radius | 1.785 solar radii | 0.15 | 11.9 |
| stay on the main sequence | 1.53 billion years | thousands of billions | over 10⁻³ |

The second row shows a difference of four orders of magnitude in luminosity in the face of a factor of sixteen in mass, and the register of the dwarfs records that the luminosity grows far more rapidly than the mass.

| Relation between mass and luminosity | Exponent |
|---|---|
| for the small stars, below half a solar mass | about 2.5 |
| for the stars similar to the Sun | about 4 |
| for the massive stars, like {{stella}} | about 3.5 |

The third row applied to 1.88 solar masses gives a luminosity of 9.1 times the solar one, against the {{Lstar|2}} measured, and the register records that the relation holds as an order of magnitude instead of as an exact law.

## Why the red dwarfs are faint {#fioche}

| Cause | Content |
|---|---|
| core less dense and less hot | the fusion proceeds more slowly |
| dependence of the fusion on the temperature | very steep, as the fourth power or more |
| smaller radius | reduced emitting surface |
| lower surface temperature | reduced emission per unit of surface |

The last two rows together explain the factor of ten thousand, because the surface is one hundred and forty-two times smaller and the emission per unit of surface fifty-three times smaller.

| Quantity | {{stella}} | Red dwarf M5 | Ratio |
|---|---|---|---|
| surface | 1.785 solar radii squared | 0.15 squared | 142 |
| emission per unit of surface | as the fourth power of {{teff|0}} | as the one of 3,000 | 53 |
| product | not applicable | not applicable | 7,500 |

The last row approaches the ratio between the luminosities, and the residual difference derives from the rounding of the radii and of the temperatures.

## The twenty-nine stars of the census {#ventinove}

| Class | Number of stars | Median distance |
|---|---|---|
| M0 and M1 | 7 | 28 light years |
| from M2 to M4 | 14 | 31 |
| from M5 to M8 | 8 | 19 |

The last row has the smallest median distance because the smallest stars are detected only from close by, and the register of the dwarfs records that the sample stays incomplete precisely for the most numerous class in the galaxy.

| Quantity | Value in the census |
|---|---|
| radius of the volume counted | 40 light years |
| stars of every type in the volume | 68 |
| red dwarfs expected from the function of mass | about 51 |
| red dwarfs included in the census | 29 |
| fraction included | 0.57 |

The last row is the limit that the report of the sixth season declares openly, and the programme corrects it statistically instead of ignoring it.

## Questions {#esercizi}

::: esercizio The period at the inner edge [base]
Calculate the orbital period at the inner edge of the habitable zone of TRAPPIST-1.
>>> soluzione
$P=365.25\sqrt{0.0223^3/0.090}=365.25\sqrt{1.232\times10^{-4}}=4.1$ days.
:::

::: esercizio The complete convection [medio]
Why do the smallest red dwarfs last so long?
>>> soluzione
Because they are completely convective: the remixing takes almost all the hydrogen of the star to the core, so the fuel available is the entire mass instead of the core alone, and the very low luminosity consumes it slowly.
:::

::: esercizio The observational advantage [avanzato]
Why does a terrestrial planet around TRAPPIST-1 produce a far greater signal?
>>> soluzione
Because two factors multiply. The depth of the transit is the ratio between the area of the planet and the one of the stellar disc: with a stellar radius of 0.119 solar radii instead of one, the area of the disc is seventy-one times smaller and the transit seventy-one times deeper. The period of a few days produces in addition some sixty transits a year instead of one, and the ratio between signal and noise grows with the root of the number of transits. The product of the two advantages therefore exceeds the factor of five hundred in a single season of observation.
:::
