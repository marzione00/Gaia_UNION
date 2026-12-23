---
id: m08
titolo: The cold that arrives
sottotitolo: Error discussed in the cabin of the Solva wreck, where an old note from the crew warns that the ice behind the porthole “sends out cold”, on the idea that a cold body emits cold or that it does not emit at all, and on how the theory of exchanges explains why one cools down in front of a frozen wall even without touching it
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: thermal radiation and emissivity; Stefan-Boltzmann law; black body
fonti: Book of the galaxy, chapter “Thermal radiation and starlight”, paragraphs “Heat that crosses a vacuum” and “Common mistakes”; for the experiment of the mirrors with ice, the histories of the physics of heat that describe the work of Pictet and of Prévost
c-pi: 5.67e-8*(273.15-60)^4
---
## The note on the porthole {#biglietto}

The Solva wreck is a transport module of the first expedition, stuck in a tongue of ice a few kilometres from {{colonia}}. Its cabin is still pressurised, and the ice, which has grown against one side, covers half of the porthole. Under the porthole someone in the crew has stuck a note: “Don’t sit here, the ice sends out cold even through the glass”. Elin Gustafsson and Samuele Vianello read it and laugh, then sit down right there. After a few minutes Samuele feels his face and hands growing cold, even though the air in the cabin, according to the thermometer, is at eighteen degrees. The note, it seems, was right. Elin tells him that it was right about the effect and wrong about the cause.

## The error {#errore}

The error has two forms. The first is to think that cold is something that travels, emitted by cold bodies as heat is by hot ones: the ice would “send out cold” towards the face. The second is its opposite: to think that cold bodies do not radiate at all, because only hot bodies glow. Both are natural. In front of a frozen wall the face really does feel something arriving from the wall; and a piece of ice, in the dark, stays invisible.

## Why it is wrong {#perche}

Every body above absolute zero radiates, and the power it emits per square metre is $\varepsilon\sigma T^4$. The ice behind the porthole, at sixty degrees below zero, that is at about 213 kelvin, emits about {{pi|0}} watts per square metre of infrared radiation: far from nothing, and invisible only because its wavelength lies around fourteen micrometres, where the eye is blind. A thermal camera shows it at once as a faintly glowing surface.

Samuele’s face, at about 307 kelvin, emits about five hundred watts per square metre. In front of a wall at eighteen degrees it would receive from the wall about four hundred watts per square metre, and the net loss would be about a hundred watts. In front of the porthole, half of its view is taken up by a glass that lets little infrared through and by a very cold ice, and the radiation it receives from that side falls a great deal. The face goes on emitting five hundred watts per square metre, receives far fewer, and cools down. No cold travels towards the face: it is the face that sends out more energy than it receives.

## The mirrors and the ice {#pictet}

The question divided the physicists of the eighteenth century. In 1790 Marc-Auguste Pictet, of Geneva, placed two concave mirrors facing each other, a few metres apart, with a thermometer at the focus of one. When he put a hot body at the focus of the other, the thermometer went up. When he put a piece of ice there, the thermometer went down. It seemed proof that cold propagates and is reflected like heat. The following year his fellow citizen Pierre Prévost proposed the explanation that is still used: every body radiates continually, whatever its temperature, and receives the radiation of the others; its temperature goes up or down according to the balance between what it emits and what it receives. Pictet’s thermometer went down because the ice, at the focus of the opposite mirror, sent it less radiation than the walls of the room that had occupied that part of its field of view before. This was the theory of exchanges, and the Stefan-Boltzmann law, a century later, gave it its quantitative form.

## The trap of degrees {#gradi}

Elin takes advantage of the conversation to point out to Samuele another, more technical error. The Stefan-Boltzmann law holds only with absolute temperature. Anyone who writes $T = 18$ for a wall at eighteen degrees obtains a ridiculous power, tens of thousands of times smaller than the true one; anyone who writes $T = -60$ for the ice obtains a positive number that means nothing. With degrees Celsius differences of temperature work, because a degree Celsius and a kelvin are the same size; fourth powers do not.

## What is done in the village {#borgo}

The note contained good advice, and the village applies it with physics. The windows of the domes have a coating that reflects the infrared radiation of the rooms back inside, so that anyone sitting near a pane receives back part of what they emit. The inner walls are kept close to the temperature of the air, because comfort depends on the average between the temperature of the air and that of the surfaces that surround a person. In the modules where a cold wall is unavoidable, a curtain or a light panel in front of the wall is enough to change the sensation, even if the air stays at the same temperature.

## The sensation and the measurement {#sensazione}

Elin shows Samuele why the thermometer for the cabin air is not enough to say whether a person will be comfortable. The body exchanges heat with the air by convection and with the surfaces around it by radiation, and in a calm environment the two routes carry similar weight. Comfort engineers therefore use the operative temperature, which is roughly the average between the temperature of the air and the mean temperature of the surfaces that surround the person, weighted by how much of their field of view each of them takes up. In the cabin of the wreck the air is at eighteen degrees; the walls are at eighteen, but half of Samuele’s field of view, near the porthole, is taken up by much colder glass and ice, and the mean temperature of the surfaces goes below ten degrees. The operative temperature is fourteen or fifteen degrees: Samuele feels the cold of a room at fourteen degrees, even though the thermometer reads eighteen. The crew’s note, in its own way, described a correct measurement.

## Summary {#riassunto}

In front of a frozen wall one cools down because the body emits more radiation than it receives; no cold travels towards it. Every body above absolute zero radiates: ice at −60 °C emits about 117 W/m² in the infrared, invisible to the eye and visible to a thermal camera. In 1790 Pictet’s experiment, with ice at the focus of a concave mirror, seemed to show that cold is reflected; in 1791 Prévost explained it with the theory of exchanges, by which the temperature of a body follows the balance between radiation emitted and received. In the Stefan-Boltzmann law the temperature always goes in kelvin. In the village comfort is obtained with panes that reflect infrared and with lukewarm inner walls.

## Check questions {#controllo}

::: esercizio The power of ice [base]
How much power per square metre does ice at −20 °C emit, with emissivity 0.97?
>>> soluzione
$0.97 \times 5.67 \times 10^{-8} \times 253^4 \approx 0.97 \times 5.67 \times 10^{-8} \times 4.10 \times 10^{9} \approx 225$ W/m².
:::

::: esercizio The face in front of the porthole [medio]
A face at 307 K, with emissivity 0.98, receives from half of its field of view the radiation of walls at 291 K and from the other half that of ice at 213 K. How much net power does it lose per square metre?
>>> soluzione
It emits $0.98\sigma \times 307^4 \approx 493$ W/m² and absorbs $0.98\sigma \times (0.5 \times 291^4 + 0.5 \times 213^4) \approx 0.98\sigma \times 4.61 \times 10^{9} \approx 256$ W/m², so it loses about 240 W/m².
:::

::: esercizio The error of degrees [medio]
By how many times is someone wrong who calculates the power of a wall at 18 °C by writing $T = 18$ instead of $T = 291$?
>>> soluzione
The ratio is $(291/18)^4 \approx 6.8 \times 10^{4}$: the wrong result is almost seventy thousand times too small.
:::
