---
id: m01
titolo: The law of gravitation
sottotitolo: How Newton understood that the force that makes a stone fall keeps the Moon in orbit, the inverse-square law with its constant, the weakness of gravity between common objects and the sum of the contributions of several masses, starting from a stone dropped from the jetty of the colony
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: law of universal gravitation; gravitational constant; superposition of fields; surface gravity; mass and weight
fonti: Book of the galaxy, chapter “Gravitation”, paragraphs “From the ancient sky to universal gravitation” and “The law of universal gravitation”; I. Newton, Philosophiae Naturalis Principia Mathematica (London, 1687), book III; CODATA 2018, recommended value of the gravitational constant
c-gm: 6.6743e-11*M/1e14
c-gs: 6.6743e-11*M/(R*1000)^2
c-mr: M/5.972e24
c-rr: R/6371
c-fp: 70*g
c-dr: M/(4/3*pi*(R*1000)^3)/1000
---
## A stone on the jetty {#sasso}

On the jetty of {{colonia}}, at sunset, Mateus Ribeiro drops a stone into the water of the strait and looks at the planet’s moon rising above the islands. The stone falls in a little more than one second from a height of four metres; the moon stays up there, and crosses the sky without falling. Bao Tran, astronomer at the eclipse observatory, who was passing by, asks him whether the two things have anything in common. Mateus answers no, then thinks again. It was exactly the question of Isaac Newton, more than three centuries ago, and Newton’s answer is the starting point of these modules.

## The Moon that falls {#luna}

Newton reasoned about the Earth’s Moon. The Moon goes round the Earth on an almost circular orbit, and a body moving in a circle has an acceleration directed towards the centre, the centripetal acceleration. The Moon, then, falls continually towards the Earth: if it did not fall, it would go on in a straight line and move away. Its sideways velocity prevents it from reaching the ground, and the fall is transformed into an orbit.

With today’s data the calculation is simple. The Moon is about 384,400 km from the centre of the Earth, about sixty Earth radii, and completes a turn in about 27.3 days. Its centripetal acceleration, $4\pi^2 r/T^2$, is about $2.7 \times 10^{-3}$ m/s². The acceleration of a stone at the surface of the Earth is 9.81 m/s², about 3600 times more. And 3600 is the square of sixty. If the force that makes the stone fall decreases with the square of the distance from the centre of the Earth, at sixty Earth radii it must be 3600 times weaker: just what is needed to explain the motion of the Moon. Newton made a similar comparison with the data of his time, and found an agreement that convinced him that he had a single force for the sky and for the Earth.

## The law {#legge}

In the Principia, published in 1687, Newton stated the law in a general form. Two point-like bodies of masses $m_1$ and $m_2$, at a distance $r$, attract each other with equal and opposite forces, directed along the straight line that joins them, of magnitude

$$ F = G\, \frac{m_1 m_2}{r^2} . $$

The force is proportional to each of the two masses and inversely proportional to the square of the distance. The constant $G$, the gravitational constant, is the same for all the bodies of the universe; the value recommended today is $G = 6.674\,30 \times 10^{-11}$ N·m²/kg², with an uncertainty of about two parts in a hundred thousand, large for a fundamental constant. The law respects the third law of dynamics: the force with which the stone attracts the planet is equal and opposite to that with which the planet attracts the stone, and the planet, enormously more massive, moves imperceptibly.

## An extremely weak force {#debole}

Bao has Mateus do a calculation. Two people of 70 kg, one metre apart, attract each other with a force of about $3 \times 10^{-7}$ N, the weight of a grain of sand. Two steel spheres of one kilogram, at ten centimetres, with about $7 \times 10^{-9}$ N. Between everyday objects gravitation is so weak that it escapes every common measurement, and to measure it in the laboratory an extremely delicate torsion balance is needed, like the one that Mateus is building.

And yet gravitation governs the sky. The reason lies in its sign. Electric forces are much more intense, but positive and negative charges compensate one another, and a large body is almost always neutral. Masses, instead, have a single sign and always add up: a planet attracts with the sum of the contributions of all its atoms, and no screen can cancel them. On the scale of planets and stars, the weakest force becomes the dominant one.

## What universal means {#universale}

Newton called his law universal because he applied it to all bodies: to the stone and to the Moon, to the planets around the Sun, to the satellites of Jupiter, to comets. The most spectacular proof of its universality arrived more than a century and a half later. Observations of Uranus showed small deviations from the orbit calculated with the attractions of the Sun and of the known planets. Urbain Le Verrier, in France, supposed that they were produced by a planet still unknown, calculated its position with Newton’s law and communicated it to the astronomer Johann Galle, who in September 1846, in Berlin, found Neptune less than one degree from the predicted point. A planet was discovered with mathematics before it was discovered with the telescope.

Newton himself, however, was dissatisfied with one aspect of his own law. Two bodies attract each other across empty space, without touching and without anything seeming to pass between them, and Newton considered absurd the idea of an action at a distance without a medium. In the Principia he gave up explaining its cause and confined himself to describing its effects exactly. The question remained open for more than two centuries; the concept of field, introduced in the next module, and then general relativity, gave it two different answers.

## The planet attracts {#pianeta}

For the stone on the jetty, the mass that attracts is the planet. The law holds for point-like bodies, but a later module will show that a spherical planet attracts external bodies as if all its mass were concentrated at the centre. At the surface, at a distance $R$ from the centre, the acceleration of a body in free fall is therefore

$$ g = \frac{G M}{R^2} . $$

The planet has a mass of about {{mr|2}} times that of the Earth and a radius of about {{rr|2}} times the Earth’s. With these values the formula gives about {{gs|1}} m/s², in agreement with the {{g|2}} m/s² that the settlers measure. The mass is less than half that of the Earth, but the smaller radius brings the surface closer to the centre, and gravity is reduced only to three quarters of the Earth’s. The product $GM$, which appears in all the calculations on the planet’s gravitation, is about {{gm|2}} × 10¹⁴ m³/s².

A person of 70 kg on the jetty is attracted by the planet with about {{fp|0}} N. It is their weight. The same number is obtained as the mass times $g$: the weight of a body is the gravitational force that the planet exerts on it.

## Everything falls in the same way {#cadono}

The law contains a consequence that Mateus checks at once on the jetty, dropping together the stone and a much smaller pebble. The force that the planet exerts on a body is proportional to the mass of the body; the acceleration, by the second law, is the force divided by the same mass. The mass of the body cancels, and the acceleration depends only on the mass of the planet and on the distance from its centre. The stone and the pebble touch the water together. If the air were denser, a sheet of paper would fall more slowly, because air resistance counts for much more on a light, wide body; in a vacuum, a feather and a hammer fall together, as an astronaut showed on the Moon in 1971. The fact that the mass that appears in the law of gravitation is the same that measures inertia is one of the deepest properties of nature, and a later module shows its consequences.

## The sum of the contributions {#somma}

When several masses attract the same body, the forces add up as vectors: it is the principle of superposition. The stone on the jetty is attracted by the planet, by the moon, by the star, by the nearby islands, by the jetty itself, and the total force is the sum of all those attractions. Almost all the contribution comes from the planet, but the others, however small, exist: the attraction of the moon and of the star, which changes from one point of the planet to another, is the cause of the tides studied in another module.

Superposition also makes it possible to find points at which two attractions balance. Between the Earth and the Moon, for example, there is a point at which a body is attracted with the same force by the two: since the Earth has a mass about 81 times greater, the point is where the ratio between the distances is the square root of 81, that is nine, about nine tenths of the way to the Moon.

## The units of G {#unita}

Mateus asks why the constant $G$ has such strange units, newton metres squared per kilogram squared. Bao answers that the units serve to make the calculations come out right: the force must come out in newtons when two masses in kilograms are multiplied and divided by the square of a distance in metres. Written with the base units of the international system, $G$ is measured in cubic metres per kilogram per second squared. The small numerical value, almost seven hundred-billionths, measures how weak gravity is compared with the other forces in the units that we use for everyday objects. For celestial bodies, it is often best to work with the product $GM$ of each of them, which is measured directly from orbits with a precision much higher than that of $G$ and $M$ separately.

## Mass and density {#densita}

The law makes it possible to obtain the mass of a planet from its gravity and its radius, as the settlers did for theirs. Dividing the mass by the volume we obtain the mean density, about {{dr|2}} grams per cubic centimetre, similar to that of the Earth. Bao observes that it is a precious piece of information: the rocks at the surface have densities of around three grams per cubic centimetre, and a higher mean value means that the interior of the planet is denser, probably with an iron core.

## What to take with you {#portare}

Two masses attract each other with a force proportional to the product of the masses and inversely proportional to the square of the distance, with the constant $G$. The same force makes a stone fall and keeps the moon in orbit. It is extremely weak between common objects and dominates the sky because masses always add up. The attractions of several masses add up as vectors. At the surface of a spherical planet, $g = GM/R^2$, and from $g$ and $R$ the mass of the planet is obtained. The paragraph of the book [“The law of universal gravitation”](unit:physics-12#s-4-2) gives the vector form of the law.

## Check questions {#controllo}

::: esercizio The tripled distance [base]
By how much is the gravitational force between two bodies reduced if their distance triples?
>>> soluzione
Nine times, the square of three.
:::

::: esercizio The two spheres [base]
Work out the force of attraction between two lead spheres of 10 kg, with their centres 20 cm apart.
>>> soluzione
$F = 6.67 \times 10^{-11} \times 100/0.04 \approx 1.7 \times 10^{-7}$ N.
:::

::: esercizio The gravity of a planet [medio]
A planet has the same density as the Earth and twice its radius. What is its surface gravity compared with the Earth’s?
>>> soluzione
The mass grows with the cube of the radius, eight times; divided by the square of the radius, four times, it gives twice the gravity. For the same density, $g$ is proportional to the radius.
:::
