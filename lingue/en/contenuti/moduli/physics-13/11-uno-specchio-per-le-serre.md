---
id: m11
titolo: A mirror for the greenhouses
sottotitolo: A dialogue in the sealed greenhouses between the pilot of the shuttle and a student who would like to light the plants during the long night with a mirror in orbit, and who discovers together with him why a low satellite passes in a few minutes, why the synchronous one stays still and why neither of the two solves the problem
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:serre
concetti: synchronous orbit; low orbits; orbital period; circular orbital velocity; Kepler's third law; perturbations and the three-body problem
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “An orbit is a continuous fall” and “Artificial satellites and space missions”; the dialogue is invented
c-t1: 2*pi*sqrt(((R+300)*1000)^3/(g*(R*1000)^2))/60
c-hs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000-R
c-nt: dayH/2
---
## The scene {#scena}

The greenhouses of {{colonia}} are transparent double-walled domes, filled with air and heated, where the base’s vegetables, algae and fruit plants grow. The planet’s day lasts {{dayH|1}} hours, and the night, of about {{nt|0}} hours, is long for plants used to the rhythms of the Earth: the greenhouses interrupt it with lamps, which consume a large part of the base’s energy. Dmitri Volkov, who works in the greenhouses two afternoons a week, has an idea, and explains it to Rui Carvalho, pilot of the shuttle, who has come to collect a load of vegetables for the orbital station.

## The dialogue {#dialogo}

**Dmitri.** I have read that on Earth, in February 1993, a Russian experiment unfolded a thin mirror in orbit, and that its reflected light crossed Europe before dawn like a bright patch. Why don’t we put a mirror in orbit above the greenhouses?

**Rui.** The idea has a problem that can be understood by watching the station from the dome. How long does it stay above us?

**Dmitri.** A few minutes. From one horizon to the other.

**Rui.** A mirror in low orbit would do the same. At a height of 300 km it completes a turn in about {{t1|0}} minutes, and passes above the greenhouses for a few minutes at each turn, when it does pass. The light would arrive in flashes, and almost never at the right moment.

**Dmitri.** Then let’s put it on the synchronous orbit. Up there the communications satellite stays still in the sky, day and night.

**Rui.** That is a better idea. But the synchronous orbit has two properties to keep in mind. The first: a satellite stays still above a point only if it goes round above the equator. For us that is fine, because the base stands near the equator, and from here the synchronous satellite is seen high in the sky; for a settlement near the pole it would be skimming the horizon.

**Dmitri.** Then the mirror could reflect the light of the star towards us from up there.

**Rui.** And so we come to the second property: distance. The synchronous orbit is at a height of about {{hs|0}} km. The star, seen from there, has an apparent diameter that is small but not zero, and a flat mirror reflects a beam that widens with the same angle. At that distance the patch of light on the surface would be more than a hundred kilometres wide. To light the greenhouses like daylight, the mirror would have to be as large as that patch.

**Dmitri.** A mirror of a hundred kilometres.

**Rui.** And as thin as a sheet of paper, and to be kept pointed with precision, because it rotates with respect to the star while it goes round with the planet. The moons would perturb it, the pressure of the star’s light would deform its orbit, and meteorites would make holes in it. The experiment of 1993 used a mirror of twenty metres in low orbit, and its patch of light, about five kilometres wide, had a brightness comparable to that of the full moon and ran over the ground at kilometres per second.

**Dmitri.** Then the physics of orbits says no.

**Rui.** It says what it would cost. A low orbit is near, and the light would arrive concentrated, but it passes quickly; a high orbit stays still, but it is far away, and the light spreads out. It is a choice that is met in every space project: near and fast, or far and slow. The satellites for detailed photographs are low down, those for continuous communications high up.

**Dmitri.** And what if we used many low mirrors, one after another, so that there is always one above the greenhouses?

**Rui.** It is the solution of constellations, which on Earth is used for communications with low satellites: many satellites on different orbits, distributed so that one is always in view. For mirrors, however, hundreds would be needed, each of them to be pointed at the greenhouses as it passes. They would cost more than the lamps for many centuries.

**Dmitri.** The lamps stay.

**Rui.** The lamps stay. But your idea has a merit: in ten minutes it has made you understand the difference between orbits better than any lesson. Tomorrow come with me on the shuttle, and you will see the station from close up.

## The day after {#navetta}

The following morning Dmitri boards the shuttle with the load of vegetables. After the engines are switched off, the crates tied to the walls stop pressing on their supports, and an apple that has slipped out of a net hangs in mid-air in front of his face. Dmitri asks whether gravity has vanished up there. Rui shows him the planet through the porthole: at a height of 100 km the gravitational field is still about 97 per cent of that at the ground. The apple floats because it falls together with the shuttle, with the same acceleration, and neither of the two presses on the other.

When the station appears in front of them, Rui does not point the shuttle towards it. The shuttle left on a slightly lower orbit, gained ground turn after turn and now climbs with a sequence of small firings calculated by the control tower. In the last hundred metres the corrections are a few centimetres per second. Dmitri understands that the station, seen from close up, falls like the apple and like the shuttle: this is why it can stay for years a hundred kilometres from the ground, and this is why a mirror as big as a city, left in low orbit, would pass above the greenhouses for a few minutes and then go on to light the part of the planet where nobody needs it.

## What remains of the dialogue {#resta}

In Dmitri’s notebook the conversation in the greenhouses becomes a page of comparisons. A satellite in low orbit is near and fast: it offers detail and strong signals, but stays in view for a few minutes. A satellite in synchronous orbit is far away and still in the sky: it offers continuity, but only above the equator, and at a distance that weakens every signal and widens every beam. Between the two extremes there are the constellations of low satellites and the elliptical orbits, which spend a long time above one region. Every choice of orbit is a compromise between distance, time of visibility and cost.

## Check questions {#controllo}

::: esercizio The synchronous satellite to the north [base]
Why does a satellite that goes round with the same period as the planet on an orbit inclined to the equator move in the sky?
>>> soluzione
Because in the course of one turn it passes alternately to the north and to the south of the equator: seen from the ground, it swings up and down in the sky, and only an equatorial orbit keeps it still.
:::

::: esercizio The patch of light [medio]
A flat mirror reflects the light of a star that is seen under an angle of 0.25 degrees. How wide is the patch of light 1000 km from the mirror?
>>> soluzione
The width is the distance times the angle in radians: $10^6 \times 0.25 \times \pi/180 \approx 4400$ m, about four and a half kilometres.
:::

::: esercizio The apple in the shuttle [base]
At a height of 100 km the gravitational field of the planet is about 97 per cent of that at the ground. Why then does the apple float in the cabin?
>>> soluzione
Because the apple and the shuttle fall with the same acceleration, that of the field at that point: neither of the two pushes on the other, and in the frame of the cabin the apple appears weightless.
:::
