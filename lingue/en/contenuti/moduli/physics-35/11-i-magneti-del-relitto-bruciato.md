---
id: m11
titolo: The magnets of the burnt wreck
sottotitolo: A dialogue between a materials engineer and a mechanic who are taking apart the motors of a burnt-out vehicle to recover its neodymium magnets, and who discover that those left near the flames have lost almost all their field, to understand what heat, the Curie temperature and the coercive field do to the domains of a permanent magnet
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:relitto
concetti: hysteresis and Curie temperature; ferromagnetism and domains
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, paragraph “Ferromagnetism, domains and hysteresis”; for neodymium magnets, the account of Masato Sagawa and John Croat published by IEEE Spectrum; the dialogue is invented
---
## The scene {#scena}

The wreck of Verora is a large cargo vehicle that caught fire during a sandstorm, years ago, on a track between the colony and the mines. The fire started in the battery pack and burned the cab and half the engine bay. The driving wheels, with their electric motors, are still in place: six motors, each with a rotor that carries a crown of neodymium magnets. Magnets of this type are precious to {{colonia}}, which cannot yet produce them, and Rinaldo Sfondrini has come with Tullio Garbagnati, the workshop mechanic, to recover them. Tullio has just taken out two rotors, one from the front wheel, far from the flames, and one from the middle wheel, under the batteries, and has laid them on a tarpaulin.

## The dialogue {#dialogo}

**Tullio.** Before loading them I wanted to try them with the field meter. The front one gives 0.42 tesla in contact with a magnet. The middle one, 0.05. And yet they’re identical.

**Rinaldo.** Identical when they left the factory. The middle one was close to the fire. What temperature did it reach, in your opinion?

**Tullio.** The paint on the rotor has gone and the copper of the coils is blackened. A few hundred degrees, at least.

**Rinaldo.** Then the magnet went past its Curie temperature. For the alloy of neodymium, iron and boron it is about 585 kelvins, a little over three hundred degrees. Above that threshold thermal agitation beats the exchange interaction that keeps the moments of neighbouring atoms aligned, and the spontaneous magnetisation disappears.

**Tullio.** But now it’s cold. As it cools, shouldn’t the moments line up again?

**Rinaldo.** They do line up, inside each domain. Every grain of the material becomes ferromagnetic again. But when it cools without a strong external field, the domains choose their directions so as to close the field lines among themselves, half one way and half the other. The material is ferromagnetic once more, and the magnet, taken as a whole, almost dead. It’s like a rock that cools in a very weak field: it records next to nothing.

**Tullio.** So all it would take is to magnetise it again.

**Rinaldo.** If the structure of the grains is intact, yes. We need a pulse of three or four tesla, with a coil and a bank of capacitors; in the colony we have one, for the magnets of the separators. But if the magnet got to seven or eight hundred degrees, the grains have coarsened and oxidised, and the alloy has lost its coercivity. It would be magnetised, and at the first contrary field it would lose everything again.

**Tullio.** Coercivity: is that the coercive field of the hysteresis loop?

**Rinaldo.** Exactly. The opposite field needed to cancel the residual magnetisation. Neodymium magnets are good because they have at the same time a high residual magnetisation, more than one tesla, and an enormous coercive field. It’s the wide loop of hard materials. In a motor they work all the time against the fields of the coils, which try to demagnetise them at every turn, and they hold out.

**Tullio.** Then I’ll check the other four motors as well. The ones at the sides were further from the fire.

**Rinaldo.** Good. But watch out: even a magnet that never went past the Curie temperature may have lost part of its field. The coercive field drops a great deal with temperature. A common alloy, at around 100 degrees, already has a coercivity low enough to let the internal field of the magnet itself and those of the coils overturn part of the domains. That loss stays even after cooling.

**Tullio.** That’s why vehicle motors have liquid cooling.

**Rinaldo.** That’s one of the reasons. And it’s why the magnets of the hottest motors contain a little dysprosium or terbium, two heavy rare earths that raise the coercive field at high temperature. They cost a lot, and their use is one of the problems the council will have to discuss.

**Tullio.** And the cold? Outside we’re at {{Tc|0}} degrees. The rotors have been here for years.

**Rinaldo.** The cold, at these temperatures, helps: the magnetisation and the coercivity grow a little. For this alloy the trouble starts much lower down, around 135 kelvins, where the preferred direction of the moments changes and the magnet loses part of its strength. Our planet never gets that low, even on polar nights.

**Tullio.** Who invented it, this alloy?

**Rinaldo.** Two people, almost together. Masato Sagawa, at Sumitomo in Japan, and John Croat, at General Motors in the United States, worked without knowing of each other and presented their results at the same conference, in Pittsburgh, in 1983. Before that the best magnets were of samarium and cobalt, and dearer. Today the neodymium alloy is in motors, wind generators, hard discs and loudspeakers all over the world.

**Tullio.** And in our rotors. Shall I load the good ones and take the others to the foundry?

**Rinaldo.** Load everything. The ones that have lost their field we’ll try in the magnetiser. If they hold, they go back into the motors; if they don’t, we’ll grind them and send them to the laboratory that is trying to recover the neodymium. Every kilo counts.

**Tullio.** One more thing. When we grind them, the good magnets will stick to everything: to the mill, to the sieves, to one another.

**Rinaldo.** That’s why, before grinding them, we heat them on purpose above the Curie temperature, in an oven. They come out dead, they can be handled without risk and they don’t hold on to iron dust. It’s what the recycling plants on Earth do too. And handle them with gloves as long as they’re charged: two magnets of that size attracting each other can break a finger or shatter like glass.

## What remains {#bilancio}

A permanent magnet is a hard ferromagnet: its domains, aligned by a strong field in the factory, stay aligned thanks to a high coercive field, and the residual magnetisation produces the field measured at the surface. Above the Curie temperature, about 585 K for the alloy of neodymium, iron and boron, the spontaneous magnetisation disappears; on cooling without a strong field, the domains arrange themselves so as to cancel out, and the magnet stays almost dead. It can be magnetised again with a pulse of a few tesla if the structure of the grains is intact. Even below the Curie temperature heat lowers the coercive field and can cause permanent losses; dysprosium and terbium help magnets to hold out at high temperature.

## Check questions {#controllo}

::: esercizio The threshold of the alloy [base]
Express in degrees Celsius the Curie temperature of the alloy of neodymium, iron and boron, 585 K.
>>> soluzione
$585-273=312$ °C.
:::

::: esercizio How much field is left [medio]
A new rotor gives 0.42 T in contact with its magnets, one that was close to the fire 0.05 T. Assuming the field proportional to the residual magnetisation, what fraction of it is left?
>>> soluzione
$0.05/0.42\approx0.12$: about 12%, so 88% has been lost.
:::

::: esercizio The rare earths of the wreck [avanzato]
Each motor carries 1.2 kg of magnets, which contain 31% by mass of rare earths. How much rare earth is recovered from the six motors, and how much from the four motors far from the fire alone?
>>> soluzione
Per motor $1.2\times0.31\approx0.37$ kg; for six motors about 2.2 kg, for four about 1.5 kg.
:::
