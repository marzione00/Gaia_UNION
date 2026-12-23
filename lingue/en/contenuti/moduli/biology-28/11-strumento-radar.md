---
id: m11
titolo: The radar that sounds the ice
sottotitolo: How the thickness of a crust is measured without drilling it
tipo: strumento
livello: applica
minuti: 55
luogo: sito:sonda
concetti: ice crust; brine; electrical conductivity of salt water
fonti: register of the ice of {{colonia}}, manual of the instrument; Book of the galaxy, chapter “Europa and the oceans under the ice”, section The missions
c-albp: 100*albedo
---

The probe standing on the plateau carries a test copy of the penetrating radar, and the programme uses it on the local ice caps where the drill supplies the true value.

## The principle {#principio}

| Step | Content |
|---|---|
| emission | electromagnetic pulse downwards |
| propagation in the ice | velocity of about 168 metres per microsecond |
| reflection | at every interface with different electrical properties |
| reception | echo, with the time of the return journey |
| calculation | depth from half of the time times the velocity |

The second row is the quantity that has to be known in order to convert times into depths, and in pure ice it is worth about 168 metres per microsecond against the 300 in vacuum.

| Interface | Electrical contrast | Intensity of the echo |
|---|---|---|
| surface | air and ice | strong |
| layers of snow | small differences of density | weak |
| pockets of brine | ice and salt water | strong |
| base of the ice on water | ice and water | very strong |
| base of the ice on rock | ice and rock | medium |

The last two rows have different intensities, and this difference allows a subglacial lake to be distinguished from a contact with the rock.

## The limits {#limiti}

| Limit | Content |
|---|---|
| attenuation in the ice | it grows with the temperature and with the content of salts |
| maximum depth | it depends on the attenuation |
| warm ice | strongly attenuating |
| widespread brine | it absorbs, it obscures what lies below |

The fourth row is the principal problem on Europa, where the crust could contain brine at many depths.

| Quantity | Cold and pure ice | Warm or salty ice |
|---|---|---|
| attenuation | a few decibels per kilometre | tens |
| maximum depth that can be sounded | many kilometres | a few hundred metres |
| probability of seeing the base | high | low |

The last row is the reason why the radar of Europa Clipper might not reach the base of the crust, and the chapter on the limits discusses it.

## The comparison with the drill {#trivella}

| Point | Thickness from the drill | From the radar | Difference |
|---|---|---|---|
| first | 6,105 metres | 6,080 | 25 |
| second | 5,400 | 5,355 | 45 |
| third | 4,900 | 4,870 | 30 |
| fourth | 1,900 | 1,915 | minus 15 |
| fifth | 2,050 | 2,035 | 15 |

The differences stay below fifty metres, and the manual notes that they derive from the uncertainty on the velocity of propagation instead of from the measurement of the times.

| Source of error | Contribution |
|---|---|
| velocity of propagation | 30 metres over 6 kilometres |
| measurement of the time | 2 metres |
| roughness of the interface | 15 metres |
| sum in quadrature | 34 metres |

The last row agrees with the differences observed, and the manual reports it as an internal verification of the method.

## What Europa Clipper will look for {#clipper}

| Target | Instrument | Quantity |
|---|---|---|
| base of the ice | radar REASON | thickness of the crust |
| pockets of water in the crust | radar REASON | position and dimension |
| thickness and salinity of the ocean | magnetometer at several frequencies | conductivity by depth |
| composition of the material expelled | spectrometers MASPEX and SUDA | gases and grains |

The third row is the method that breaks the degeneracy between thickness and salinity, and the chapter on the proofs describes its principle.

## The frequencies and the resolution {#frequenze}

| Frequency | Vertical resolution | Depth that can be sounded |
|---|---|---|
| 9 megahertz | about 10 metres | many kilometres |
| 60 megahertz | about 1 metre | a few hundred metres |

The first row serves to look for the base of the crust, the second to map the surface layers, and the radar REASON of Europa Clipper works at both.

| Quantity | Low frequency | High frequency |
|---|---|---|
| wavelength in the ice | about 19 metres | about 2.8 |
| attenuation | smaller | greater |
| target | deep interface | surface layers and pockets |

The first row explains the difference of resolution, because no radar distinguishes structures much smaller than its own wavelength.

## The verification on the local ice caps {#verifica}

| Test | Result |
|---|---|
| profile on cold and pure ice | base visible down to 6.1 kilometres |
| profile on ice with pockets of brine | base not visible beyond 1.4 kilometres |
| profile on temperate ice at the margins | base visible down to 2.1 kilometres |

The second row is the direct verification of the problem expected on Europa, and the manual reports it as proof that a negative result does not mean the absence of an interface.

| Quantity | Pure ice | With brine |
|---|---|---|
| attenuation measured | 4 decibels per kilometre | 31 |
| maximum depth reached | 6.1 kilometres | 1.4 |
| ratio | not applicable | 0.23 |

The last row shows a reduction of more than four times, and the manual notes that the ratio between the attenuations, about eight, produces a different ratio on the depths because the signal falls in an exponential way.

## The comparison with the seismics {#sismica}

| Method | Physical quantity | Sensitivity to the brine |
|---|---|---|
| radar | contrast of electrical properties | high, the brine absorbs |
| reflection seismics | contrast of acoustic impedance | low |
| gravimetry | contrast of density | none |

The second row is the method that the programme uses where the radar stops, and the chapter on the limits of the missions discusses its applicability to Europa.

| Quantity | Radar | Seismics |
|---|---|---|
| uncertainty on the thickness | 40 metres | 25 |
| maximum depth in pure ice | more than 6 kilometres | more than 6 |
| maximum depth in salty ice | 1.4 kilometres | more than 6 |
| operational requirement | instrument in flight or else on the ground | contact with the surface |

The last row is the reason why the seismics does not enter the orbital designs, because it requires sources and receivers resting on the ice.

## The interpretation of the profiles {#profili}

| Characteristic of the profile | Interpretation |
|---|---|
| strong, flat, continuous echo | interface with water |
| medium, irregular echo | contact with rock |
| multiple close echoes | layers of snow |
| strong isolated echo at a medium depth | pocket of brine |
| no echo beyond a certain level | attenuation, or else crust thicker than the range |

The last row is the ambiguous outcome that the chapter on the limits takes up again, and the manual prescribes reporting it as such instead of deducing a thickness from it.

| Local profile | Outcome | Verified by the drill |
|---|---|---|
| western sector | strong echo at 6,080 metres | yes, water at 6,105 |
| central sector | no deep echo | yes, widespread brine |
| eastern margin | medium echo at 2,035 metres | yes, rock at 2,050 |

The three rows show that the three interpretations have each been verified at least once, and the manual reports them as the basis of its own reliability.

## The planning of a campaign {#campagna}

| Step | Operation |
|---|---|
| 1 | choose the tracks so as to cross known structures |
| 2 | repeat at least one track over a drilled point |
| 3 | work at two frequencies on every track |
| 4 | record the level and the position with metric precision |
| 5 | repeat the doubtful tracks in different conditions |

The second step is the one that makes the data absolute instead of relative, and the manual prescribes it for every campaign.

| Quantity | Requirement |
|---|---|
| precision of the position | 1 metre |
| precision of the level | 0.5 metres |
| step between two pulses | 10 metres |
| coverage per day of the team | 34 kilometres |

The last row follows from the first three, and the report uses it in order to plan the seasons.

## What the radar has found locally {#trovato}

| Structure identified | Number | Typical depth |
|---|---|---|
| subglacial lakes | 19 | from 3.8 to 6.1 kilometres |
| pockets of brine | 7 | from 2.1 to 4.6 |
| layers of snow dated | hundreds | first 300 metres |
| contacts with the rock | along 740 kilometres of tracks | from 1.8 to 2.1 |

The second row comprises the structures that on Europa would be of the most interest, because pockets of water in the crust would be targets accessible to a drill.

| Quantity | Local pockets | Pockets expected on Europa |
|---|---|---|
| depth | from 2.1 to 4.6 kilometres | unknown |
| horizontal dimension | from 200 to 900 metres | unknown |
| content | brine at 120-190 grams per litre | unknown |
| detectability | high, strong electrical contrast | high, if the ice above is pure |

The last row is the condition that decides the result of Europa Clipper, and the chapter on the limits discusses its consequences.

## Questions {#esercizi}

::: esercizio The conversion [base]
An echo returns after 72 microseconds. Calculate the depth of the interface.
>>> soluzione
$h=168\cdot72/2=6048$ metres.
:::

::: esercizio The recognition of the lake [medio]
How is a subglacial lake distinguished from a contact with the rock with the radar?
>>> soluzione
From the intensity of the echo: the electrical contrast between ice and water is far greater than that between ice and rock, so the echo from a lake is far stronger and its profile is flat, while the contact with the rock gives a medium and irregular echo.
:::

::: esercizio The problem of the brine [avanzato]
Why can the brine in the crust prevent the base of the ice from being seen?
>>> soluzione
Because salt water conducts electricity and strongly absorbs electromagnetic waves. The attenuation in an ice that contains widespread pockets or veins of brine can pass from a few decibels per kilometre to tens, and since the attenuation acts twice, on the outward and on the return journey, the maximum depth that can be sounded collapses from many kilometres to a few hundred metres. On Europa the crust could contain brine at many depths, precisely through the process of exclusion of the salt during the freezing, and in that case the radar would see the more superficial pockets without reaching the base: a negative result would therefore not be equivalent to the absence of an interface.
:::

## Sources {#fonti}

Register of the ice of {{colonia}}, manual of the instrument, edition of the fifth season. Book of the galaxy, chapter “Europa and the oceans under the ice”, section The missions.
