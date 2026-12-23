---
id: m05
titolo: Two little balls in the lighthouse
sottotitolo: Experiment in the lantern room of a ruined lighthouse, where two light balls hanging from silk threads repel each other after being charged, to check that Coulomb’s force is proportional to the product of the charges, to estimate the charge of the balls and to discuss the sources of error of an electrostatic measurement made by hand
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:faro
concetti: Coulomb's law; conductors and insulators; electric charge and its conservation; charging by rubbing and by induction
fonti: Book of the galaxy, chapter “Charges and the electric field”, paragraph “Electric charge, force and field”
c-F: 1e-4*g*0.040/(2*0.50)*1e5
c-q: 0.040*sqrt(1e-4*g*0.040/(2*0.50)/8.99e9)*1e9
c-d2: 4.0*0.5^(1/3)
c-d3: 4.0*0.25^(1/3)
c-w: 1e-4*g*1e3
c-fr: 0.040/(2*0.50)*100
---
## The lantern room {#stanza}

The Pharus Orato is a stone tower on the point of the fjord, built by the first expedition to guide boats among the rocks and abandoned when the colony installed the radio beacons. At the top, the lantern room has lost its great lens, but it still has closed windows and a level floor: it is one of the few places sheltered from the wind between {{colonia}} and the open sea. Nicola Barbieri climbs up there with Akosua Boateng for an experiment that needs still air.

The equipment is simple. Two polystyrene balls, one centimetre in diameter and a tenth of a gram in mass each, are coated with conductive paint and hung from the same hook by two silk threads half a metre long. A ruler fixed behind the balls and a camera make it possible to measure the distance between them. A plastic rod, rubbed with a woollen cloth, is used to charge them.

## The principle {#principio}

Nicola touches the two balls with the charged rod. The balls, equal and conducting, share the charge in equal parts and repel each other: the threads open into a V, and the balls stop at a certain distance $d$ from each other.

In equilibrium three forces act on each ball: the weight $mg$ downwards, the tension of the thread along the thread and the Coulomb force $F$ horizontally. If the thread makes an angle $\theta$ with the vertical, equilibrium gives $\tan\theta = F/(mg)$. For small angles the tangent is about equal to $(d/2)/L$, where $L$ is the length of the thread, and therefore

$$F \approx mg\,\frac{d}{2L}.$$

The force is obtained from the distance, by measuring a length instead of a minute force.

## The first measurement {#misura}

With the balls charged, the photograph shows a distance of 4.0 centimetres. The repulsive force is then

$$F \approx 10^{-4} \times {{g|2}} \times \frac{0.040}{2 \times 0.50} \approx {{F|1}} \times 10^{-5}\ \text{N},$$

about {{fr|0}} per cent of the weight of a ball, which is about {{w|1}} × 10⁻³ N. If the balls have the same charge $q$ and can be treated as point charges, Coulomb’s law gives $F = kq^2/d^2$, and the charge of each is

$$q = d\,\sqrt{\frac{F}{k}} \approx {{q|1}}\ \text{nC}.$$

A few nanocoulombs: a charge that a rubbed rod gives up without effort.

## Halving the charge {#dimezzare}

The heart of the experiment is changing the charge in a controlled way. Nicola takes a third ball, identical to the first two, neutral, hanging from an insulating stick, and lets it touch one of the two charged balls. The two equal balls share the charge: the one hanging from the thread is left with half its previous charge. The conservation of charge thus makes it possible to halve a charge without measuring it.

Now the product of the two charges is half what it was. Combining Coulomb’s law with equilibrium at small angles, $kq_1q_2/d^2 = mg\,d/(2L)$, we find that the cube of the distance is proportional to the product of the charges:

$$d^3 = \frac{2kL}{mg}\,q_1q_2.$$

If the product is halved, the distance must become $4.0 \times (1/2)^{1/3} \approx {{d2|1}}$ centimetres. The photograph shows 3.2 centimetres. Nicola repeats the operation with the other ball, halving its charge too: the product becomes a quarter of the initial one, and the predicted distance is $4.0 \times (1/4)^{1/3} \approx {{d3|1}}$ centimetres. The photograph shows 2.5 centimetres.

The three measurements lie on the predicted curve. When the logarithm of the distance is plotted against the logarithm of the product of the charges, the points line up on a straight line with a slope close to one third: confirmation that the force is proportional to the product of the charges and, at the same time, to the inverse of the square of the distance.

## The sources of error {#errori}

Akosua asks Nicola to list what could distort the measurement.

The first source is the leakage of charge. The balls slowly lose charge to the air and along the threads. In the dry air of the planet the loss is slow, much slower than in a humid laboratory on Earth, but in half an hour it shows; this is why the three photographs must be taken within a few minutes.

The second is the shape of the balls. Coulomb’s law holds for point charges, or for spheres with the charge spread uniformly. When two conducting spheres are close together, the charges of each move by induction towards the side farther from the other, and the force turns out a little weaker than predicted. At distances of a few centimetres, with balls of one centimetre, the effect is a few per cent.

The third is the small-angle approximation. With threads of half a metre and distances of four centimetres, the angle is just over two degrees, and the tangent differs from the ratio $(d/2)/L$ by less than one part in a thousand: a negligible error.

The fourth is air currents and stray charges: a breath too close makes the balls swing, and a charged hand coming near attracts them by induction. This is why Nicola works with a glove connected to earth and holds his breath while he takes the picture.

## What the slope says {#pendenza}

Nicola wonders what he would have seen if the force had fallen with another power of the distance, for example with the cube. Akosua has him redo the calculation. With a force proportional to $q_1q_2/d^n$ and equilibrium at small angles, the equilibrium distance satisfies $d^{n+1} \propto q_1q_2$. For $n = 2$ the cube of the distance is proportional to the product of the charges, and the slope of the logarithmic plot is one third; for $n = 3$ it would be one quarter.

With Nicola’s three measurements the slope is close to one third, and one quarter is ruled out: with $n = 3$, halving the product of the charges would have brought the distance down to $4.0 \times 2^{-1/4} \approx 3.4$ centimetres instead of 3.2. The difference is two millimetres, large enough to be seen in the photographs. The experiment therefore distinguishes between different exponents, but with modest precision: with distances measured to the millimetre, an exponent of 2 and one of 2.05 would be indistinguishable. Precise tests call for different methods, as another module shows.

## A historical measurement {#storia}

Coulomb, in 1785, used a torsion balance: a rod suspended from a thin wire, with a charged ball at one end, which turned when another charged ball was brought near, twisting the wire. The angle of torsion measured the force. Among his methods was precisely that of halving the charges by touching the balls with other identical ones. Nicola’s experiment is a simplified version of his, with gravity in place of torsion.

## Summary {#riassunto}

Two light conducting balls, hung from threads and given the same charge, repel each other and stop at a distance that depends on the Coulomb force: for small angles $F \approx mg\,d/(2L)$. From the distance the charge can be estimated, a few nanocoulombs. By halving a charge through contact with an identical neutral ball, without measuring it, we verify that the cube of the distance is proportional to the product of the charges, as Coulomb’s law predicts. The main sources of error are the leakage of charge, the rearrangement of the charges by induction between balls close together, air currents and stray charges.

## Check questions {#controllo}

::: esercizio The longer thread [base]
If the threads were one metre long instead of half a metre, with the same charges, how would the distance between the balls change?
>>> soluzione
$d^3$ is proportional to $L$: if $L$ is doubled, $d$ grows by a factor of $2^{1/3} \approx 1.26$.
:::

::: esercizio The heavier ball [medio]
With balls of twice the mass and the same charges, what distance would we expect in place of 4.0 cm?
>>> soluzione
$d^3$ is inversely proportional to $m$: $d = 4.0 \times (1/2)^{1/3} \approx 3.2$ cm.
:::

::: esercizio Conservation at work [medio]
Why does touching a charged ball with an identical neutral one halve its charge exactly? What would happen with a larger neutral ball?
>>> soluzione
Two identical conductors in contact share the charge in equal parts by symmetry, and the total charge is conserved. With a larger ball the sharing would be unequal: the large ball would take more charge.
:::
