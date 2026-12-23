---
id: m06
titolo: Ice in the craters that never see the star
sottotitolo: Designing the search for ice in the polar cold traps, from the estimate of the stability to the choice of the instruments
tipo: progetto
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: ice in cold traps; sublimation; vapour pressure and boiling; phase diagram of water
fonti: D. M. Murphy, T. Koop, Quarterly Journal of the Royal Meteorological Society 131 (2005) 1539-1565, for the vapour pressure of the ice; D. A. Paige et al., Diviner Lunar Radiometer observations of cold traps in the Moon’s south polar region, Science 330 (2010) 479-482; A. Colaprete et al., Detection of water in the LCROSS ejecta plume, Science 330 (2010) 463-468; D. J. Lawrence et al., Evidence for water ice near Mercury’s north pole from MESSENGER Neutron Spectrometer measurements, Science 339 (2013) 292-296; W. C. Feldman et al., Fluxes of fast and epithermal neutrons from Lunar Prospector, Science 281 (1998) 1496-1500
c-k: 1.380649e-23
c-mw: 18.015e-3/6.022e23
c-p110: exp(9.550426-5723.265/110+3.53068*ln(110)-0.00728332*110)
c-p150: exp(9.550426-5723.265/150+3.53068*ln(150)-0.00728332*150)
c-p210: exp(9.550426-5723.265/210+3.53068*ln(210)-0.00728332*210)
c-j110: p110*sqrt(mw/(2*3.14159265*k*110))
c-j150: p150*sqrt(mw/(2*3.14159265*k*150))
c-j210: p210*sqrt(mw/(2*3.14159265*k*210))
c-v110: j110/917*3.156e7*1e9*100
c-tl: abs(tilt)
c-v150: j150/917*3.156e7*1000
c-v210: j210/917*3.156e7
---
## The question {#domanda}

The axis of rotation of {{pianeta}} is almost perpendicular to the plane of the orbit: it is inclined by barely {{tl|1}} degrees, against the 23 of the Earth. The planet has no seasons, and near the poles the star stays always low above the horizon. The floor of the deepest polar craters, sheltered by the edges, stays always with no direct light. In those places the temperature could be extremely low even though the mean of the planet is {{Tc|0}} degrees. The group of the observatory wants to know whether water ice is preserved there. The answer counts for the colony, which would have a reserve of water, and for science, because the ice of the cold traps preserves the water brought by comets and asteroids over the course of billions of years.

The module follows the design of the measurement in four phases: to establish at which temperatures the ice can resist, to decide where to look for it, to choose the instruments, to estimate the uncertainties.

## First phase: when the ice resists {#stabilita}

In the vacuum a block of ice loses molecules from the surface without taking any back, because around it there is no vapour to return them. The velocity of loss is estimated with the formula of Hertz and Knudsen, which counts how many molecules strike and leave a surface in equilibrium with its own vapour:

$$J = p_\mathrm{v}(T)\,\sqrt{\frac{m}{2\pi k T}} ,$$

where $J$ is the mass lost per unit of surface and of time, $p_\mathrm{v}$ the vapour pressure of the ice at the temperature $T$, $m$ the mass of a molecule of water and $k$ the constant of Boltzmann. The vapour pressure of the ice diminishes dizzyingly with the temperature, and the velocity of loss follows it.

| Temperature of the ice | Vapour pressure (Pa) | Thickness lost |
|---|---|---|
| 210 K, like the mean of Mars | {{p210|2}} | about {{v210|0}} m a year |
| 150 K | {{p150}} | about {{v150|1}} mm a year |
| 110 K | {{p110}} | about {{v110|0}} cm per billion years |

The result fixes a threshold. At 210 kelvins a deposit of ice exposed to the vacuum would disappear in a few years; at 150 kelvins it would lose a layer of one metre in a few thousand years; below 110 kelvins it would resist for the entire history of the planet. The cold traps capable of preserving the ice therefore have to stay below 100-110 kelvins.

## Second phase: where to look {#dove}

The temperature of the floor of a crater in shadow depends on the heat that it receives. With the direct light lacking, the floor is heated only by the infrared radiation emitted by the illuminated walls, by the light that they scatter and by the heat that rises from the interior of the planet. On the Moon, which has an axis inclined by about one and a half degrees, the radiometer Diviner of the probe Lunar Reconnaissance Orbiter measured in 2010 on the floor of some polar craters temperatures lower than 40 kelvins, among the lowest of the solar system.

For {{pianeta}} the team proceeds in two steps. With a digital model of the terrain, obtained from the stereo images of the observatory and from the altimeter of the probe, it calculates which zones never see the star, taking account of its maximum height above the horizon at every latitude. Then it estimates the temperature of those zones with a thermal model that sums the heat received from the walls and from the subsurface. The zones with an estimated temperature below 100 kelvins become the targets of the search.

## Third phase: the instruments {#strumenti}

No instrument on its own demonstrates the presence of the ice. The project combines four of them, each sensitive to a different property.

1. **Thermal radiometer.** It measures the temperature of the surface from orbit and verifies the predictions of the model. It says where the ice could be stable, leaving open the question of its presence.
2. **Neutron spectrometer.** The cosmic rays that strike the soil produce neutrons, which bounce between the nuclei before escaping into space. The impacts with the nuclei of hydrogen, light as the neutrons, slow them far more effectively than the impacts with heavy nuclei. A soil rich in hydrogen therefore emits fewer neutrons of intermediate energy, called epithermal. The technique showed in 1998, with the probe Lunar Prospector, an excess of hydrogen at the poles of the Moon, and in 2013, with the probe MESSENGER, water ice at the north pole of Mercury. It detects the hydrogen down to about one metre of depth, yet from a high orbit it sees areas tens of kilometres wide.
3. **Radar.** Pure ice reflects the radio waves in a characteristic way, partly preserving the direction of rotation of the polarisation. The signal is however similar to the one of very rough surfaces, and is to be interpreted together with the other data.
4. **Impactor.** In 2009 the mission LCROSS made a stage of a rocket crash into the lunar crater Cabeus, permanently in shadow, and observed the cloud of material thrown up. The spectra showed water in a quantity equal to a few per cent of the mass of the soil. It is a direct measurement, yet it destroys what it measures and samples a single point.

The team chooses to start from the first two instruments, which can be mounted on a probe in polar orbit, and to reserve the impactor or a drill for the most promising target.

## Fourth phase: the uncertainties {#incertezze}

A design of a measurement has to say in advance how reliable the result will be. Two sources of uncertainty dominate.

The first is statistical. The spectrometer counts neutrons, and as for the craters the uncertainty of a count $N$ is about $\sqrt{N}$. In order to distinguish a diminution of 5% of the epithermal neutrons, counts large enough are needed for the relative uncertainty, $1/\sqrt{N}$, to be far smaller than 5%: at least a few thousand neutrons for every zone, that is, many orbits above the same crater.

The second is the spatial dilution. If the instrument sees an area of 40 kilometres and the crater in shadow occupies only 10 of them, the signal of the ice is mixed with the one of the dry terrain around it. A crater with 30% of ice in the soil, occupying a sixteenth of the area seen, produces the same signal as a uniform area with less than 2%. The measurement from orbit therefore gives a lower limit to the concentration in the cold traps, and the true concentration is estimated with models that take account of the geometry.

## The final plan {#piano}

The project approved by the observatory foresees the map of the shadows and of the temperatures, six months of measurements with the neutron spectrometer from a low orbit, in order to reduce the dilution, and a robotic drill in the crater that will give the strongest signal. The diary of the first crew, in another module, recounts how the drilling went.

## Check questions {#controllo}

::: esercizio Why the neutrons precisely [base]
Why do the nuclei of hydrogen slow the neutrons more than the nuclei of silicon or of iron?
>>> soluzione
In an elastic impact a neutron gives up more energy to a target of a mass similar to its own. The nucleus of hydrogen, a proton, has almost the same mass as the neutron and absorbs a large fraction of its energy; a heavy nucleus barely bounces and the neutron preserves almost all its energy.
:::

::: esercizio The threshold of the 110 kelvins [medio]
Use the table in order to explain why a deposit of ice at 150 K cannot be a residue of billions of years ago, while one at 110 K can be.
>>> soluzione
At 150 K the ice loses about {{v150|1}} mm a year, that is, about one kilometre in a few million years: an ancient deposit would have disappeared. At 110 K it loses about {{v110|0}} cm per billion years, less than one metre in the whole history of the planet: a deposit a few metres thick survives.
:::

::: esercizio Dilution [avanzato]
The spectrometer sees an area of 40 km on a side and detects a signal equivalent to 1% of ice uniformly distributed. The crater in shadow is 8 km wide. Which concentration of ice in the crater would explain the signal?
>>> soluzione
The crater occupies about $(8/40)^2 = 1/25$ of the area seen. If all the signal comes from the crater, the concentration in the crater is about $25 \times 1\% = 25\%$, an estimate to be treated with prudence because it depends on the shape of the crater and on the response of the instrument.
:::
