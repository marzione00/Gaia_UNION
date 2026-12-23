---
id: m14
titolo: From the balance of a planet to that of any body
sottotitolo: What the equilibrium temperature shares with satellites, buildings and radiators
tipo: ponte
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: radiative balance; equilibrium temperature; albedo; emissivity; Stefan–Boltzmann law
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11th ed., chapter 7; manual of the instruments of {{colonia}}; Book of the galaxy, chapter “The habitable zone”, section “The equilibrium temperature”
c-gr: g/9.81
---

The isolated inselberg at the centre of the plain offers a rocky body that exchanges heat by radiation alone on three sides, and the programme uses it as a natural example of the balance described here.

## The same equation, different objects {#oggetti}

| Object | Input | Output |
|---|---|---|
| planet | stellar flux absorbed | infrared emission |
| artificial satellite | stellar flux plus internal heat | infrared emission |
| radiator of a vehicle | heat to be disposed of | infrared emission |
| building of the colony | stellar flux plus internal heat | emission and conduction |
| inselberg | stellar flux absorbed | infrared emission |

The five rows share the same equation, because in all the cases the temperature settles where the energy emitted equals the energy received.

| Element | In the planet | In a satellite |
|---|---|---|
| area that intercepts | geometrical section | the same |
| area that emits | total surface | the same |
| ratio between the two | four, for a sphere | it depends on the shape |
| albedo | of the ground | of the external paint |
| emissivity | of the atmosphere and of the ground | of the external paint |

The third row is the only structural difference, and it is worth four only for a sphere illuminated by a distant source: a flat plate turned towards the star has a ratio of two, because it emits from two faces and intercepts from one.

## The case of the plates and of the radiators {#radiatori}

| Geometry | Ratio between emitting and intercepting area | Relative equilibrium temperature |
|---|---|---|
| sphere | 4 | 1.000 |
| cylinder illuminated from the side | $\pi$ | 1.062 |
| flat plate, two faces | 2 | 1.189 |
| plate with an insulated back | 1 | 1.414 |

The last row describes the configuration of the experiment on the plates, and the factor of 1.414 explains why the plates reach temperatures much higher than the equilibrium temperature of a planet at the same flux.

| Quantity on {{pianeta}} | Value |
|---|---|
| equilibrium temperature of a sphere, albedo 0.06 | 62 degrees |
| of a plate with an insulated back, the same albedo | 206 |
| ratio in kelvins | 1.429 |

The last row passes 1.414 by little because the plate of the experiment has an emissivity of 0.96 instead of unitary, and the notebook of the zone reports the comparison as a check of the geometrical factor.

## Designing a paint {#vernice}

| Requirement | Albedo in the visible | Emissivity in the infrared |
|---|---|---|
| radiator, it has to cool | high | high |
| solar absorber, it has to heat | low | low |
| isothermal surface | intermediate | intermediate |
| thermal mirror | high | low |

The first row describes the most useful combination and the most difficult to obtain, because many materials that are pale in the visible emit well in the infrared as well, while the polished metals reflect in both the bands.

| Material | Albedo | Emissivity | Equilibrium temperature on {{pianeta}} |
|---|---|---|---|
| white paint with titanium dioxide | 0.80 | 0.91 | minus 40 degrees |
| polished aluminium | 0.86 | 0.05 | 168 |
| black paint | 0.06 | 0.96 | 66 |
| silver on glass | 0.95 | 0.80 | minus 103 |

The second row shows the effect of the low emissivity: the aluminium reflects more than the white paint and reaches a temperature higher by two hundred and eight degrees, because it fails to dispose of the little that it absorbs.

## The bridge towards the astrobiology {#astrobiologia}

| Question | Answer from the radiative balance |
|---|---|
| which temperature a planet at a known distance has | from the equilibrium temperature |
| how much the greenhouse modifies it | from the emissivity of the atmosphere |
| where the habitable zone passes | from the effective fluxes of the limits |
| how an orbital station cools itself | from the same equation, with another geometry |

The four rows show that the same balance answers questions of very different scale, and the notebook of the zone records that this is the reason why the chapter opens the volume on the habitability.

| Quantity | Planet | Orbital station |
|---|---|---|
| input | stellar flux | stellar flux plus heat of the installations |
| regulation possible | none | surface of the radiators and their orientation |
| temperature required | the one that results | fixed by the needs of the crew |

The second row is the practical difference that counts, because a station chooses its own temperature by sizing the radiators while a planet takes the one that the balance assigns to it.

## The radiators of the colony {#colonia}

| Element | Value |
|---|---|
| surface of the radiators | 86 square metres |
| orientation | towards the nocturnal zenith and towards the north by day |
| temperature of operation | 65 degrees |
| net power disposed of per square metre | 127 watts |
| overall power | 10.9 kilowatts |

The fourth row follows from the law of Stefan and Boltzmann with an emissivity of 0.91, subtracting the emission of the surrounding ground at {{Tc|1}} degrees: the difference between the two fourth powers leaves only 127 watts per square metre, and this is the reason why the radiative cooling yields little on a hot planet.

| Strategy of cooling | Effectiveness on {{pianeta}} |
|---|---|
| radiators turned to the sky by night | good, no atmosphere to reflect |
| radiators turned to the ground | null, the ground is hotter |
| cooling by evaporation | costly, the water is the scarcest resource |
| exchange with the subsoil at 4.7 metres | good, temperature constant at 48 degrees |

The last row describes the solution adopted for the life support, because at that depth the temperature stays constant for the whole local year and the exchange does not depend on the hour.

## The balance of a building {#edificio}

| Term | Value for a habitation module |
|---|---|
| external surface | 112 square metres |
| flux absorbed at midday, albedo 0.80 | 602 watts per square metre for the illuminated part |
| heat produced inside | 4.8 kilowatts |
| dispersion by radiation | 3.1 kilowatts |
| disposal necessary with the radiators | 1.7 kilowatts |

The last row is the residual load, and the notebook of the zone records that on a planet at {{Tc|1}} degrees a building is to be cooled by night as well, because the ground stays hotter than the interior.

| Comparison | {{pianeta}} | A planet at minus 60 degrees |
|---|---|---|
| direction of the radiative exchange | from the outside to the inside | from the inside to the outside |
| intervention necessary | cooling | heating |
| surface of the radiators | sized on the internal load plus the solar one | on the internal load alone |

The last row shows why the habitation modules of {{colonia}} have more extensive radiators than those of a cold colony for an equal crew.

## Questions {#esercizi}

::: esercizio The geometrical factor [base]
Why is the ratio between emitting and intercepting area worth four for a sphere?
>>> soluzione
Because it intercepts the radiation on a disc of area $\pi R^2$ and emits it from a spherical surface of area $4\pi R^2$.
:::

::: esercizio The hot plate [medio]
Why does a plate with an insulated back reach a temperature higher than that of a sphere at the same flux?
>>> soluzione
Because it emits from one face alone while the sphere emits from an area four times the one that it intercepts: the ratio descends from four to one, and the equilibrium temperature grows by the fourth root of four, that is, by 41 per cent in kelvins.
:::

::: esercizio Albedo and emissivity together [avanzato]
Why is the polished aluminium hotter than the white paint although it reflects more?
>>> soluzione
Because the equilibrium temperature depends on the ratio between the fraction absorbed and the emissivity. The aluminium reflects 86 per cent against the 80 of the paint, so it absorbs 14 per cent against 20, an advantage of a factor of 1.4. Its infrared emissivity is worth 0.05 against 0.91, though, a disadvantage of a factor of 18. The ratio between the two factors gives an increase of temperature equal to the fourth root of 12.7, that is, of eighty-nine per cent in kelvins: the aluminium absorbs little and disposes of even less.
:::
