---
id: m07
titolo: Common errors about the habitable zone
sottotitolo: What the zone says and what it does not say
tipo: errore
livello: base
minuti: 40
luogo: sito:abbandonato
concetti: habitable zone; inner limit; outer limit; liquid water; equilibrium temperature; greenhouse effect; albedo
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; notebook of the zone of {{colonia}}; Book of the galaxy, chapter “The habitable zone”, section “Common mistakes”
c-gr: g/9.81
---

The abandoned outpost on the eastern slope keeps the first registers of the programme, and several errors described here come from those pages.

## What the zone says {#dice}

| Statement in error | Correction |
|---|---|
| a planet in the habitable zone has liquid water | it is only possible there |
| a planet in the habitable zone houses life | the zone concerns the water |
| a planet outside the zone has no liquid water | the oceans under the ice refute it |
| the zone is a sharp boundary | the limits have wide uncertainties |

The third row is the error corrected by the icy bodies of the solar system, where liquid water exists at distances many times higher than the outer limit.

| Frequency in the tests | Before the module | After |
|---|---|---|
| habitable zone confused with the presence of water | 0.66 | 0.21 |
| habitable zone confused with the presence of life | 0.52 | 0.14 |
| oceans under the ice forgotten | 0.71 | 0.26 |

The last row stays the most resistant, and the notebook of the zone attributes it to the fact that the name of the concept suggests the surface without saying it.

## The errors about the calculations {#conti}

| Statement in error | Correction |
|---|---|
| the equilibrium temperature depends on the dimensions of the planet | the radius is simplified |
| a large planet is hotter | for an equal flux and albedo it has the same temperature |
| the flux falls in proportion to the distance | it falls with the square |
| the habitable zone shifts in proportion to the luminosity | it shifts as the root |

The fourth row is the costliest error in the calculations, because it leads to placing the zone of a star twelve times more luminous at eleven astronomical units instead of at three and a half.

| Star with a luminosity | Inner conservative zone, correct calculation | Wrong calculation |
|---|---|---|
| 1.00 solar luminosities | 0.95 astronomical units | 0.90 |
| 4.00 | 1.90 | 3.61 |
| {{Lstar|2}} | 3.33 | 11.11 |

The last row shows an error of a factor of 3.34, and the register of the outpost keeps a table compiled in this way in the first season of the programme.

## The errors about the greenhouse effect {#serra}

| Statement in error | Correction |
|---|---|
| the greenhouse effect is a harmful phenomenon | with no such effect the Earth would be at minus 18 degrees |
| the atmosphere holds the heat like a blanket | it re-emits it, and half returns to the ground |
| more carbon dioxide always means more greenhouse effect | the growth slows through saturation of the lines |
| the greenhouse effect depends on the quantity of gas | it depends on the total pressure as well |

The fourth row is the error that {{pianeta}} refutes with its own data, because it has seven and a half times the terrestrial carbon dioxide in column and a greenhouse effect twelve times smaller.

| Quantity | {{pianeta}} | Earth |
|---|---|---|
| carbon dioxide in column | 3.06 millibar | 0.4 |
| total pressure | {{pBar|3}} bar | 1.013 |
| greenhouse effect | 2.84 degrees | 32.7 |

The second row is the quantity that explains the third, through the broadening of the lines of absorption by collision, which at nine millibar is negligible.

## The errors about the time {#tempo}

| Statement in error | Correction |
|---|---|
| the habitable zone of a star stays where it is | it moves outwards while the star shines more |
| a luminous star offers better conditions | it offers less time |
| the time available depends on the mass alone | it depends on the ratio between mass and luminosity |
| all the stars last billions of years | {{stella}} lasts 1.53 billion years |

The last row is the datum that the programme repeats to every new arrival, because it changes the way of reading the whole system.

| Stellar type | Stay on the main sequence |
|---|---|
| A5, like {{stella}} | 1.53 billion years |
| G2, like the Sun | 10 |
| K5 | 45 |
| M3 | over 200 |

The four rows cover two orders of magnitude, and Thalberg records in the notebook of the zone that the quantity most favourable to life is the one that the luminous stars have in smaller measure.

## An error about the units {#unita}

| Statement in error | Correction |
|---|---|
| the equilibrium temperature can be calculated in degrees | the law of Stefan and Boltzmann requires the kelvins |
| the percentage variations can be calculated in degrees | they have meaning in kelvins alone |
| a planet at 45 degrees is three times hotter than one at 15 | the ratio in kelvins is worth 1.10 |
| an albedo is expressed in per cent or as a fraction indifferently | yes, provided it is coherent in the formula |

The third row is the error that the programme meets most often in the tests, and the notebook of the zone corrects it with the comparison between the two scales.

| Planet | Temperature in degrees | In kelvins | Ratio with the Earth |
|---|---|---|---|
| Earth | 15 | 288.2 | 1.000 |
| {{pianeta}} | {{Tc|1}} | {{T|2}} | 1.114 |
| Venus | 464 | 737.2 | 2.558 |
| Mars | minus 63 | 210.2 | 0.729 |

The four rows show that in kelvins the ratios stay modest, while in degrees the negative numbers would make them devoid of sense.

## An error about the direction of the limit {#direzione}

| Statement in error | Correction |
|---|---|
| a planet inside the inner edge is too cold | it is too hot |
| a planet beyond the outer edge is too hot | it is too cold |
| the inner edge is the outer limit of the zone | it is the one closer to the star |
| moving away from the star heats | it cools |

The third row is the error of nomenclature that the register of the outpost keeps in two tables of the first season, and the notebook of the zone prevents it with a reminder.

| Term | Position | Condition of the planet |
|---|---|---|
| inner edge | close to the star | too hot, water lost |
| outer edge | far from the star | too cold, carbon dioxide condensed |
| {{pianeta}} | inside the inner edge | too hot |

The last row fixes the position of the planet unequivocally, and the notebook of the zone repeats it in the heading of every report.

## Questions {#esercizi}

::: esercizio What the zone says [base]
What exactly does the habitable zone state about a planet?
>>> soluzione
That liquid water at its surface is possible, for a rocky planet with an atmosphere of carbon dioxide, water and nitrogen: nothing about the effective presence of water nor about life.
:::

::: esercizio Luminosity and distance [medio]
Where is the inner conservative limit of a star twelve times more luminous than the Sun?
>>> soluzione
At 3.33 astronomical units: the distance scales as the root of the luminosity, so $\sqrt{12.30/1.107}=3.33$, instead of at twelve times the solar distance.
:::

::: esercizio Column and pressure [avanzato]
Why does {{pianeta}} have more carbon dioxide than the Earth and a greenhouse effect twelve times smaller?
>>> soluzione
Because the infrared absorption of a gas does not depend on its quantity alone. The molecules absorb on discrete lines, and their width grows with the frequency of the collisions, so with the total pressure. At a total pressure of {{pBar|3}} bar the lines stay narrow and let almost all the radiation pass between one and the other; at a pressure of one bar the same lines broaden until they cover continuous intervals, and an absorption of a continuum due to the collisions appears besides. On {{pianeta}} the three millibar of carbon dioxide therefore absorb less than the 0.4 terrestrial millibar immersed in an atmosphere a hundred times denser.
:::
