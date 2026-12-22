---
id: m14
titolo: Real trajectories
sottotitolo: When Galileo’s parabola ceases to describe a launch: the air, the spin of the projectile, the curvature and the rotation of the planet
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:cristalli
concetti: limits of kinematic idealisations; air resistance in trajectories; parabolic motion; centripetal acceleration; relative motion in launches; independence of horizontal and vertical motions
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraphs “Limits of kinematic idealisations” and “Measurement, uncertainty and validity of the model”; I. Newton, A Treatise of the System of the World (1728), for the thought experiment of the cannon on the mountain; G. Magnus, Über die Abweichung der Geschosse, Annalen der Physik 164 (1853) 1
c-d1: 1000^2/(2*R*1000)
c-d2: 100000^2/(2*R*1000)
c-vs: sqrt(g*R*1000)
---
## A shuttlecock among the crystals {#volano}

In the field of crystals, where columns of quartz rise from the sand and give shelter from the wind, the children of the colony have marked out a court for playing with a shuttlecock, the small cork hemisphere with a crown of feathers. Tavi, who has just followed the modules on trajectories, observes that the shuttlecock draws something quite unlike a parabola: it goes up almost straight, stops, and then falls almost vertically, along a trajectory that is more like the drawings of the sixteenth century than Galileo’s curve. The shuttlecock is an extreme case, but it raises a general question: when does the parabola really describe a launch, and when not?

## First cause: the air {#aria}

The parabola comes from a hypothesis: the only acceleration of the projectile is that of gravity, constant and vertical. The air adds an acceleration directed against the velocity, which grows with the velocity itself, roughly with its square for objects of ordinary size. This acceleration has two effects. It reduces the horizontal component of the velocity, which is no longer constant, and it breaks the independence of the horizontal and vertical motions: each component of the resistance depends on the whole velocity, and so on both components.

The result is an asymmetrical trajectory. The rising branch is longer and gentler, the descending one shorter and steeper, and the point of arrival is closer to the launching point than the parabola predicts. For an object that is braked a great deal, like the shuttlecock, the horizontal component of the velocity is almost completely exhausted before the descent, and the object falls almost vertically, close to its terminal velocity. Tartaglia, who drew a final vertical fall, was describing well a projectile that is strongly braked.

The importance of the air depends on the ratio between the resistance and the weight. A steel ball thrown by hand feels the air very little; a tennis ball already measurably; a shuttlecock or a ball of paper overwhelmingly. For the same shape and material, larger and heavier objects are braked less. On the planet, with air at a little more than half an atmosphere, the resistance is smaller than on Earth, and the parabola describes launches better; the children’s shuttlecock, in any case, flies like a shuttlecock.

## Second cause: the spin of the projectile {#magnus}

A football or a ball that spins as it flies drags a little of the air along around it, and the pressure of the air becomes different on the two sides. The result is a force perpendicular to the velocity, which bends the trajectory sideways or upwards and downwards, according to the direction of the spin. The effect was studied in 1853 by the German physicist Gustav Magnus, who was trying to understand why spinning projectiles from firearms deviated from the predicted trajectory, and it bears his name. It is the effect that makes free kicks curve in football, that makes tennis balls hit with topspin drop more steeply and that makes a golf ball hit with backspin climb for longer. The ideal parabola ignores it, because it knows only gravity, while the effect comes from the air and from the spin.

## Third cause: a curved planet {#curvatura}

The parabola supposes that gravity is always vertical and always equal, that is that the ground is an infinite plane. The true ground is the surface of a sphere. Over a horizontal distance $x$, the surface of a planet of radius $R$ drops below the tangent line by about $x^2/(2R)$. On {{pianeta}}, for a range of one kilometre, the drop is about {{d1|2}} metres, completely negligible for a launch; for a hundred kilometres it is about {{d2|0}} metres, and the parabola no longer describes the motion. Moreover, over distances of this order, the direction of gravity changes along the trajectory, because it always points towards the centre of the planet.

Newton described the consequences with a famous thought experiment: a cannon on the top of a very high mountain, beyond the atmosphere, which fires projectiles horizontally at greater and greater velocities. The first fall near the mountain, the others further and further away, until one, fast enough, falls continuously without ever touching the ground, because the curved surface drops away beneath it by as much as it comes down: it is in orbit. The velocity of that grazing orbit, on {{pianeta}}, is about {{vs|0}} m/s. The intermediate trajectories, for Newton, are arcs of an ellipse with one focus at the centre of the planet. Galileo’s parabola is the limit of those ellipses for launches that are short compared with the radius of the planet, when the small portion of ellipse near the vertex cannot be told apart from a parabola.

## Fourth cause: a rotating planet {#rotazione}

The parabola is described in the frame of the ground, which rotates together with the planet. For a long launch, the rotation produces small sideways deviations, which in the frame of the ground appear as the effect of the Coriolis force, discussed on the planet of vectors. On {{pianeta}}, which rotates very slowly, the effect is even smaller than on Earth, and for everyday launches it is irrelevant. For the long-range projectiles of artillery on Earth, firing tables already took account of it more than a century ago.

## Measuring in order to choose {#misurare}

How do we decide, in practice, whether the parabola is enough? The simplest method is to compare two times. The first is the time of flight of the ideal trajectory. The second is the time that the air would take to brake the projectile appreciably, which for an object of terminal velocity $v_L$ is of the order of $v_L/g$. If the time of flight is much shorter than $v_L/g$, the air does not have time to act, and the parabola describes the launch well; if it is comparable or longer, the air counts.

For a steel ball of one centimetre, with a terminal velocity of several tens of metres per second, the characteristic time is several seconds: a launch of one second is almost ideal. For a tennis ball, with a terminal velocity of about twenty metres per second, the characteristic time is a couple of seconds, and a three-second lob already feels it. For the shuttlecock, with a terminal velocity of six or seven metres per second, the characteristic time is less than a second, and every stroke is dominated by the air. On the planet the same criterion has to be calculated with the planet’s gravity and with terminal velocities higher than those on Earth, because the air is thinner.

## A hierarchy of models {#gerarchia}

The four causes do not have the same importance. For a stone thrown by hand, the parabola is an excellent model, with a small correction for the air. For a sports ball, the air and the spin are already decisive. For a projectile that flies for tens of kilometres, all four count, and the trajectory is calculated step by step with a complete model. For a satellite, the curvature of the planet becomes the main effect, and the parabola gives way to the ellipse.

The good use of the parabola consists in knowing on which step of the hierarchy we are. Tavi sums it up like this in the notebook of launches: the parabola is right when the projectile is heavy and compact, when the range is small compared with the planet, and when the projectile does not spin too much; in all other cases it is a starting point.

## Check questions {#controllo}

::: esercizio The planet drops away [base]
By how much does the surface of {{pianeta}} drop below the horizontal tangent at a distance of 10 km? Is it relevant for a launch?
>>> soluzione
$x^2/(2R) = 10^8/(2 \times {{R|0}} \times 10^3) \approx 9.2$ m. For an ordinary launch, with ranges of tens of metres, it is completely irrelevant; for a projectile that travelled ten kilometres, it would already be a correction to consider.
:::

::: esercizio The best angle with the air [medio]
Why, with air resistance, is the angle that gives the maximum range less than 45°? Answer using the time of flight.
>>> soluzione
The air takes away more speed the longer the projectile spends in flight, and the time of flight grows with the angle. Lowering the angle below 45° loses very little of the ideal range, which is at its maximum and therefore not very sensitive to the angle, and gains a shorter flight that is braked less.
:::

::: esercizio The criterion of the two times [medio]
A tennis ball has a terminal velocity of about 20 m/s. A lob on Earth starts at 15 m/s at an angle of 60°. Compare the ideal time of flight with the characteristic time $v_L/g$. Is the parabola a good model?
>>> soluzione
The ideal time of flight is $2 \times 15\sin 60^\circ/9.81 \approx 2.65$ s; the characteristic time is $20/9.81 \approx 2.0$ s. The two times are comparable: the air counts, and the parabola overestimates the range.
:::
