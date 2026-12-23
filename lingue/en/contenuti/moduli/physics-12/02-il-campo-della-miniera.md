---
id: m02
titolo: The field in the shaft of the mine
sottotitolo: The gravitational field, the difference between mass and weight, the equality of inertial and gravitational mass and the way in which gravity changes on climbing a peak and going down a shaft, measured with a gravimeter between the summit of the island and the bottom of the mine
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:miniera
concetti: gravitational field; mass and weight; inertial mass and gravitational mass; shell theorem; variation of the field with altitude; field inside a planet; surface gravity; superposition of fields
fonti: Book of the galaxy, chapter “Gravitation”, paragraphs “Gravitational field, mass and weight” and “Spherical bodies and gravity near the surface”; P. Touboul and others, “MICROSCOPE Mission: Final Results of the Test of the Equivalence Principle”, Physical Review Letters 129 (2022), 121102; W. Lowrie, Fundamentals of Geophysics (Cambridge University Press, 2007), chapter on gravity
c-fa: 2*g/(R*1000)*1e5
c-dh: 2*g/(R*1000)*1200*1e5
c-gu: g*600/(R*1000)*1e5
c-br: 4*pi*6.6743e-11*2800*1e5
c-dp: (2*g/(R*1000)-4*pi*6.6743e-11*2800)*1e5
c-d6: (2*g/(R*1000)-4*pi*6.6743e-11*2800)*600*1e5
c-dn: 2*g/(R*1000)*1200
c-dw: 60*2*g/(R*1000)*1200
c-hr: R/2
c-ce: (2*pi/(dayH*3600))^2*R*1000
c-an: 6.6743e-11*4/3*pi*100^3*1000/200^2*1e5
---
## The gravimeter in the shaft {#pozzo}

Lucía Ferreyra, the colony’s geophysicist, takes her gravimeter, a cylindrical box as big as a bucket, to the bottom of the working mine on the main island, six hundred metres below the entrance. Mateus Ribeiro goes down with her. Lucía wants to know whether gravity, down there, is stronger or weaker than at the surface. Mateus has a ready answer: weaker, because on going down we leave above us a part of the planet, which pulls upwards. Lucía smiles and proposes making the measurement before deciding, and meanwhile, during the descent in the cage, she explains to him what her instrument measures.

## The gravitational field {#campo}

The gravimeter measures the gravitational field, the force that the planet exerts on every kilogram of mass found at a point:

$$ \vec g = \frac{\vec F}{m} . $$

The field is measured in newtons per kilogram, a unit equivalent to the metre per second squared, because the field is also the acceleration of a body in free fall at that point. The field is a property of the space around the planet, present even where there is no body to feel it: the planet fills space with a vector quantity, directed towards its centre, whose magnitude decreases with distance. The concept of field, developed in the nineteenth century, answers in part Newton’s unease about action at a distance: a body is affected by the field at the point where it is.

Geophysicists measure the small variations of the field in milligals: a milligal is one hundred-thousandth of a metre per second squared, and a good gravimeter can distinguish a hundredth of a milligal, about one part in a hundred million of the field of the planet.

## Mass and weight {#peso}

The mass of a body measures its inertia and is the same everywhere; the weight is the force with which the local field attracts it, $\vec P = m\,\vec g$, and changes from one place to another. Lucía, with her 60 kg, weighs about 450 N on the planet and about 590 N on Earth. Bathroom scales, however, measure something else: the force with which the floor supports the person. In a mine cage accelerating downwards, the scales would show less; in a cage in free fall, zero. The person would keep their mass and their weight; only the support would be missing.

## Two masses that coincide {#equivalenza}

Mass appears twice in the physics of gravitation. In the second law, $F = m a$, it measures how much a body resists being accelerated: it is the inertial mass. In the law of gravitation it measures how intensely the body is attracted: it is the gravitational mass. Nothing, in Newton’s physics, required the two to be equal, but they are: this is why all bodies fall with the same acceleration. The equality has been checked with growing precision. Loránd Eötvös, between the nineteenth and the twentieth century, compared bodies of different materials with torsion balances and found that the two masses coincide to within a few parts in a billion. Between 2016 and 2018 the French satellite MICROSCOPE compared the free fall of two cylinders, of titanium and of platinum, in orbit, and the final results, published in 2022, rule out differences greater than a few parts in a million billion. Einstein made this equality the starting point of general relativity.

## The planet as a point {#gusci}

The planet is a sphere made of concentric layers of different density, a long way from being a point. Newton proved a theorem that makes the calculation of its field simple: a uniform spherical shell attracts an external body as if all its mass were at the centre, and leaves without force a body inside it, where the attractions of the opposite parts of the shell compensate each other exactly. A planet made of concentric shells, each of them uniform, therefore attracts external bodies like a point of mass $M$ at the centre, whatever the way in which the density changes with depth.

## Climbing to the summit {#cima}

Outside the planet, at a height $h$ above the surface, the field is

$$ g(h) = \frac{G M}{(R + h)^2} = g_0 \left( \frac{R}{R + h} \right)^2 . $$

For small heights the decrease is almost linear: the field falls by about $2g/R$ for every metre climbed. On the planet this gradient is about {{fa|3}} milligals per metre, almost the same value as on Earth, because the planet, which is smaller, also has a lower gravity. On the summit of the island, at a height of 1200 m, the field is lower than at sea level by about {{dh|0}} milligals, about five parts in ten thousand: little, but easily measurable. The mountain itself, with its mass, attracts the gravimeter downwards and partly compensates the decrease, and geophysicists take account of it with a correction.

## Going down the shaft {#scendere}

Inside the planet the shell theorem says that the only masses that count are those closer to the centre than the point where we are: the outer shells do not attract. If the planet had uniform density, the inner mass would grow with the cube of the distance from the centre, and the field, which divides that mass by the square of the distance, would grow in proportion to the distance: greatest at the surface, zero at the centre. In a shaft 600 m deep, the field would decrease by about {{gu|0}} milligals, as Mateus predicted.

At the bottom the gravimeter gives the opposite result: the field is higher than at the entrance, by some tens of milligals. Lucía explains why. On going down, the gravimeter approaches the centre, and this makes the field grow with the same gradient $2g/R$ that is met on climbing. At the same time it leaves above itself a layer of rock, which no longer attracts it downwards; for a layer of crustal rock, with a density of about 2.8 g/cm³, the effect is about {{br|3}} milligals per metre. The first effect is larger than the second, and the field grows by about {{dp|3}} milligals per metre, about {{d6|0}} milligals in six hundred metres. The difference from the uniform model reveals that the crust is much less dense than the average of the planet: the mass is concentrated in depth. On Earth George Airy made a similar measurement in 1854, comparing two pendulums at the top and at the bottom of the Harton coal mine, 383 m deep: at the bottom gravity turned out to be greater by about one part in nineteen thousand, and Airy deduced from it that the mean density of the Earth is much higher than that of the rocks at the surface.

## The field at the equator and at the poles {#rotazione}

Lucía adds a complication that her colleagues never forget. The planet rotates, and a gravimeter at rest on the surface rotates with it: to follow the circle along which it moves it needs a centripetal acceleration, which a part of the planet’s attraction supplies. At the equator this part is $\omega^2 R$, about {{ce|3}} m/s², a little more than half of one hundredth of the field; at the poles it is zero. The field that is measured, the effective gravity, is therefore weaker at the equator than at the poles. With a day of {{dayH|1}} hours, on the planet the effect is more marked than on Earth, where it is about 0.034 m/s². The rotation, moreover, has flattened the planet at the poles, and anyone at the equator is a little farther from the centre: this too reduces the field. The islands of the colony are at middle latitudes, and Lucía corrects every measurement for latitude before comparing it with the others.

## Hidden masses {#nascoste}

Lucía uses the gravimeter above all for looking for minerals. A body denser than the surrounding rocks, hidden underground, adds to the field a small contribution, superimposed on that of the planet. A lens of iron ore, approximated as a sphere 100 m in radius with a density greater than that of the rock by 1 g/cm³, buried with its centre at a depth of 200 m, produces directly above it an increase in the field of about {{an|2}} milligals, well above the sensitivity of the instrument. By measuring the field on a grid of points, Lucía draws a map of the anomalies and decides where to drill. The principle of superposition, here, is a prospecting tool.

## What to take with you {#portare}

The gravitational field is the force per unit mass, and coincides with the acceleration of free fall. Weight is the force of the field on a body; mass stays the same everywhere. Inertial and gravitational mass coincide to within parts in a million billion. A planet with spherical layers attracts from outside like a point; the field decreases on climbing and, inside a real planet, may grow on going down, because the mass is concentrated towards the centre. The paragraphs of the book [“Gravitational field, mass and weight”](unit:physics-12#s-4-3) and [“Spherical bodies and gravity near the surface”](unit:physics-12#s-4-4) develop the calculations.

## Check questions {#controllo}

::: esercizio Weight on the summit [base]
By how many newtons does Lucía’s weight, 60 kg, decrease on climbing from sea level to the summit of the island?
>>> soluzione
The field decreases by about {{dh|0}} milligals, that is by about {{dn|4}} m/s²; the weight decreases by 60 times that value, about {{dw|2}} N.
:::

::: esercizio The centre of the planet [medio]
What is the gravitational field at the centre of a planet? Why?
>>> soluzione
Zero: all the mass is outside the point, and the attractions of the opposite parts compensate each other.
:::

::: esercizio The uniform model [medio]
In a planet of uniform density, at what depth is the field half that at the surface?
>>> soluzione
The field is proportional to the distance from the centre: it is half at half the radius, that is at a depth of about {{hr|0}} km.
:::
