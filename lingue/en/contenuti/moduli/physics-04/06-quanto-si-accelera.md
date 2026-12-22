---
id: m06
titolo: How much things accelerate
sottotitolo: From the drop that flattens on the floor of a cave to the planet that revolves around its star, a scale of accelerations estimated with the relation between velocity and distance
tipo: stima
livello: applica
minuti: 30
luogo: minore:grotta
concetti: relation between velocity and displacement; average acceleration; free fall and gravitational acceleration; accelerations the body can bear; deceleration and sign of the acceleration
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Uniformly accelerated motion” and “Reaction times, braking and road safety”; S. N. Patek, W. L. Korff and R. L. Caldwell, Deadly strike mechanism of a mantis shrimp, Nature 428 (2004) 819; H. C. Bennet-Clark and E. C. A. Alder, The jump of the flea, Journal of Experimental Biology 47 (1967) 59; the estimates for the planet use the data of its record
c-vg: sqrt(2*g*6)
c-ag: vg^2/(2*0.002)
c-gg: round(ag/9.81/100)*100
c-ac: (50/3.6)^2/(2*0.5)
c-cg: ac/9.81
c-vo: 2*pi*0.300*1.496e11/(year*86400)
c-ao: vo^2/(0.300*1.496e11)
---
## A drop on the floor {#goccia}

In a cave hollowed by water out of the limestone, half an hour’s walk from the colony, drops fall from a stalactite onto a floor of smooth stone, six metres below. Every drop arrives with a small sharp tap and splashes into a wet disc. The question that Bruno Ferraz puts to the children is a curious one: how large is the acceleration of a drop at the instant in which it stops on the floor? Answering with an estimate requires a few hypotheses and the relation between velocity and distance.

## The estimate {#stima}

First hypothesis: over six metres of fall, for a drop of a few millimetres, air resistance is small, and the drop falls almost freely. The velocity on arrival is about $\sqrt{2gh} \approx {{vg|1}}$ m/s. Second hypothesis: the drop stops, flattening, in a distance comparable with its own size, about two millimetres. Third hypothesis: the deceleration during the flattening is roughly constant. With the relation $v^2 = 2 a d$ we obtain

$$ a \approx \frac{v^2}{2d} \approx {{ag}}\ \mathrm{m/s^2} , $$

about {{gg|0}} times the gravitational acceleration of the Earth. Every hypothesis may be wrong by a factor of two, and the estimate should be taken as an order of magnitude: tens of thousands of metres per second squared. An object that stops in a distance that is small compared with the one from which it fell undergoes an acceleration much larger than that of gravity, in the ratio between the two distances: six metres divided by two millimetres makes three thousand.

## Other accelerations {#altre}

The same recipe, velocity squared divided by twice the distance, makes it possible to estimate many accelerations.

A car that hits a wall at 50 km/h and stops by crumpling half a metre of bodywork undergoes a deceleration of about {{ac|0}} m/s², about {{cg|0}} times g. This is why modern cars have a front part designed to deform: lengthening the stopping distance reduces the acceleration of the passengers, in the same ratio.

A sprinter leaving the blocks reaches about ten metres per second in two or three seconds, with an average acceleration of a few metres per second squared, less than half of g. A rocket leaving the launch pad accelerates at a few g; a lift at a few tenths of a metre per second squared.

In the animal world surprising accelerations are found. Fleas, measured in the 1960s with high-speed filming, take off with accelerations of the order of a hundred times the Earth’s gravity, thanks to an elastic protein that stores energy and releases it all at once. Some marine crustaceans, the mantis shrimps, strike their prey with an appendage that accelerates up to about a hundred thousand metres per second squared in water, as measurements of 2004 showed: a blow so rapid that the pressure of the water around the appendage collapses and bubbles of vapour form for an instant.

## The planet and its star {#orbita}

At the other end of the scale there are tiny accelerations. The planet travels along an almost circular orbit around its star, with a radius of {{a|3}} astronomical units, in {{year|1}} Earth days. Its orbital speed is about {{vo|0}} m/s, and its acceleration towards the star, which keeps the orbit curved, is $v^2/r \approx {{ao|3}}$ m/s², a few thousandths of the gravity at the surface. A module in another unit will show where the formula for the acceleration of circular motion comes from; here it is enough to notice that even a motion at constant speed is accelerated, if the direction of the velocity changes.

## Accelerations that are not felt {#minuscole}

Below a few hundredths of a metre per second squared accelerations escape every sensation, and are measured only with very sensitive instruments. The rotation of the Earth gives a point on the equator a centripetal acceleration of about three hundredths of a metre per second squared, just 0.3 per cent of gravity: enough for geodesists to take account of it, too little for anyone to feel. The Sun, in its journey around the centre of the Galaxy, has an acceleration of a few tenths of a billionth of a metre per second squared.

The gravimeters used by geologists to look for minerals and underground cavities measure differences in gravitational acceleration of a hundred-millionth of a metre per second squared, that is of a billionth of gravity. With these measurements a denser mass of rock below the ground, or an empty cave, is recognised from the small difference of gravity that it produces at the surface. The colony’s mining team has asked Earth for a gravimeter of this type: the limestone caves around the lagoon, like the one with the drops, are numerous, and some lie right under the land where the colony would like to build.

## The scale {#scala}

Arranged from the smallest to the largest, the accelerations estimated cover more than six orders of magnitude: a few hundredths of a metre per second squared for the planet around its star; a few tenths for a lift; a few units for a sprinter; about eight for free fall on the planet; a few tens for an aerobatic pilot; about two hundred for a car that hits a wall; about a thousand for a flea; tens of thousands for a drop on the floor of the cave and for the appendage of a crustacean.

The human body withstands accelerations of a few g for minutes, of about ten g for a few seconds, of a few tens of g only for fractions of a second and with the body well supported. The limit depends on the duration and on the direction: a seated pilot tolerates an acceleration that pushes him against the back of the seat better than one that pushes the blood towards his feet. The module on accelerations in the body, on this planet, goes further into the question.

## Check questions {#controllo}

::: esercizio A dive into the lagoon [medio]
A boy dives into the lagoon from a board 3 m high and stops in the water after about 1.5 m. Estimate the velocity of entry into the water on {{pianeta}} and the average deceleration in the water.
>>> soluzione
$v = \sqrt{2 \times {{g|2}} \times 3} \approx 6.9$ m/s. The average deceleration is about $6.9^2/(2 \times 1.5) \approx 16$ m/s², about twice the planet’s gravity.
:::

::: esercizio The bumper [base]
If the front part of the car crumpled by 1 m instead of 0.5 m, how would the deceleration in the impact at 50 km/h change?
>>> soluzione
It would be halved: with $a = v^2/(2d)$, doubling the stopping distance halves the acceleration, to about 96 m/s².
:::

::: esercizio The Earth’s gravity at the equator [medio]
The Earth has a radius of about 6378 km at the equator and rotates once in about 86,164 s. Work out the centripetal acceleration of a point on the equator.
>>> soluzione
$\omega = 2\pi/86{,}164 \approx 7.29 \times 10^{-5}$ rad/s, and $\omega^2 R \approx (7.29 \times 10^{-5})^2 \times 6.378 \times 10^6 \approx 0.034$ m/s², about 0.3 per cent of g.
:::
