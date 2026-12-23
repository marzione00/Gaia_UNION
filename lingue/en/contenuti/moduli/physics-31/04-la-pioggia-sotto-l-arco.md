---
id: m04
titolo: The rain under the arch
sottotitolo: Analogy told under the stone arch of Besil during a downpour, where the rain that passes through a frame held in the hand and the rain that goes into and out of an open tent help to understand what flux is, why through a closed surface without sources the flux is zero, how a source or a sink changes it and where the comparison with water stops working
tipo: analogia
livello: base
minuti: 25
luogo: raro:arco
concetti: flux of a field; Gauss's law
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraphs “The flux of a field”, “Gauss’s law” and “Common mistakes”
---
## The downpour {#acquazzone}

The Besil arch is a bridge of red rock, as tall as a tree, on the grassy plain a few kilometres from {{colonia}}. Lucía Ibarra and Viola Sartirana are sheltering there from an afternoon downpour, one of the many of the warm season. The rain falls almost straight, dense and regular. Viola has with her an empty wooden frame, which was meant for a photograph, and Lucía suggests using it for an experiment: counting how much rain passes through it.

## The frame {#cornice}

Viola holds the frame out beyond the edge of the arch and keeps it horizontal: the rain passes through it in full, and if there were a bucket beneath it would fill quickly. Then she holds it vertical, edge-on to the falling rain: almost no drop passes through it. Tilted halfway, an intermediate amount passes through. The rain that passes every second depends on the intensity of the rain, on the area of the frame and on its tilt: it is the product of the intensity and the area seen from the direction of the rain, $A\cos\theta$, where $\theta$ is the angle between the vertical and the perpendicular to the frame. Lucía tells her that she has just measured a flux. The flux of the electric field through a surface is calculated in the same way, with the field in place of the intensity of the rain.

## The open tent {#tenda}

Then Lucía points to a small field tent pitched under the edge of the arch, with two sides open, where the rain driven slantwise by the wind comes in at one opening and goes out at the other. The drops that come in on one side go out on the other, and none accumulates inside the tent. If we count the flux through the whole surface of the tent, openings included, with the positive sign for the rain that goes out and the negative for the rain that comes in, the total is zero. A closed surface with nothing inside that creates or destroys rain has zero flux, whatever its shape and whatever the intensity of the rain that passes through it.

## The source and the sink {#sorgente}

Now Viola imagines putting inside the tent a small sprinkler, which sprays water in all directions. More water goes out of the tent than comes in, and the total flux becomes positive, equal to the water that the sprinkler sprays every second. If instead there were a drain inside the tent that swallowed water, less would go out than comes in, and the flux would be negative. The flux through the closed surface measures the source or the sink that is inside, and nothing else: the rain that passes through the tent from side to side changes nothing.

This is Gauss’s law. A positive charge is a source of field lines, a negative charge a sink. The flux of the electric field through a closed surface measures the charge that is inside, $q/\varepsilon_0$, and the charges outside, like the rain that passes through the tent, contribute zero flux.

## The sprinkler and distance {#distanza}

Viola notices another detail. The water of the sprinkler spreads over larger and larger spheres: two metres from the sprinkler the same water is distributed over a sphere four times as wide as at one metre, and every square centimetre receives four times less of it. The intensity of the jet falls as the inverse square of the distance, just like the field of a charge. For water it is an obvious consequence: the water sprayed is conserved, and has to cross all the spheres around the sprinkler. For the electric field the same rule arises from Coulomb’s law, and Gauss’s law is its translation.

## The slanting wind {#vento}

The wind changes direction, and the rain begins to fall at a slant, tilted by thirty degrees. Viola repeats the test with the frame horizontal and finds that a little less passes through: the rain crosses the frame obliquely, and the area seen from the direction of the rain has been reduced by the cosine of the tilt. Then she tilts the frame too, until its perpendicular again points in the direction from which the drops arrive, and the flux returns to its greatest value. Lucía points out that to know the flux it is enough to have the product of the intensity of the rain and the component of the area perpendicular to the rain, or, which is the same, of the area and the component of the rain perpendicular to the frame. It is the scalar product of two vectors, the one that in books is written $\vec E \cdot \vec A$, with the area vector perpendicular to the surface and as long as its area.

## Where the analogy stops {#limiti}

Lucía warns Viola of the limits of the comparison. In rain something really moves: the drops fall, and the flux counts the water that passes. In the electric field nothing flows along the lines: the flux is a mathematical quantity, the product of the field and the area, and the field lines are a drawing. The drops, moreover, have a velocity that depends on the wind and on their history, while the field at a point depends only on the charges present at that instant. The water of a sprinkler, finally, goes away for ever, while the lines of an electric field, having started from a positive charge, end on a negative charge and close the drawing.

The central idea remains: the flux through a closed surface counts only what is born or disappears inside it.

## Summary {#riassunto}

The rain that passes through a frame depends on the intensity, on the area and on the tilt, $A\cos\theta$: it is a flux, calculated like that of the electric field. Through a closed surface without sources or sinks the flux is zero, because as much goes out as comes in. A sprinkler inside the surface makes the flux positive, a drain negative, and the flux measures only what is inside: it is Gauss’s law, with positive charges as sources and negative ones as sinks. The jet of a sprinkler falls as the inverse square of the distance, like the field of a charge. The analogy stops at the real motion of the water, at its history and at the lines, which in the field end on negative charges.

## Check questions {#controllo}

::: esercizio The tilted frame [base]
The rain brings 10 litres per second to every horizontal square metre. How much passes through a frame of 0.50 m² tilted by 60° from the horizontal?
>>> soluzione
$10 \times 0.50 \times \cos 60° = 2.5$ litres per second.
:::

::: esercizio The tent with the sprinkler [medio]
3 litres of rain per second come into the tent, and the sprinkler inside sprays 2 litres per second. How much water goes out of the tent every second, and what is the total flux?
>>> soluzione
$3 + 2 = 5$ litres per second go out; the total flux, what goes out minus what comes in, is 2 litres per second, the water of the sprinkler.
:::

::: esercizio The charge in the tent [medio]
A closed surface has an electric field flux of $-1.13 \times 10^{3}$ V·m. How much charge does it enclose, and of what sign?
>>> soluzione
$q = \varepsilon_0\Phi = 8.854 \times 10^{-12} \times (-1.13 \times 10^{3}) \approx -1.0 \times 10^{-8}$ C, a negative charge of 10 nC.
:::
