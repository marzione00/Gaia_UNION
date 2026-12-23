---
id: m04
titolo: The hail on the lighthouse
sottotitolo: During a hailstorm, sheltering in the lighthouse, the diver and the student translate the drumming of the hailstones on the dome into the image with which Daniel Bernoulli explained the pressure of a gas, and look for the point where the image ceases to work
tipo: analogia
livello: base
minuti: 30
luogo: minore:faro
concetti: pressure; atmospheric pressure; absolute and gauge pressure; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraph “Pressure as a quantity”; D. Bernoulli, Hydrodynamica (Strasbourg, 1738), tenth section, on the properties of elastic fluids
c-pg: 0.002*12*400
c-vr: sqrt(3*pPa/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-nn: pPa/(1.381e-23*T)/1e25
c-vm: sqrt(8*8.314*T/(pi*(co2*0.044+(1-co2)*0.028)))
c-fl: 0.25*pPa/(1.381e-23*T)*sqrt(8*8.314*T/(pi*(co2*0.044+(1-co2)*0.028)))/1e27
---
## The lighthouse {#faro}

The navigation lighthouse on the tip of the bar of {{colonia}} is a tower about ten metres tall, with a lamp and a radio aerial on top, which guides rovers and boats when the fog rises from the sea. Jonah Petrakis and Haruto Mori take shelter there one afternoon, surprised by a storm. A few minutes later, hail begins to fall on the metal dome of the lantern. The noise, at first, is made of separate blows; then the blows become so close together that they merge into a continuous rumble.

Haruto asks Jonah how hard that hail is pushing on the dome. Jonah thinks about it: every hailstone, on striking the metal and stopping, gives up its momentum; many hailstones per second produce a force; divided by the surface of the dome, the force becomes a pressure. The hail, at that moment, is pressing on the dome like a fluid.

## The pressure of the hailstones {#chicchi}

Jonah makes an estimate. A hailstone of 2 grams, in the dense air of the planet, falls at about a dozen metres per second; if it strikes the dome and stops, it gives up to it a momentum of $0.002 \times 12 = 0.024$ kg·m/s. If every second four hundred hailstones fall on each square metre, the force on a square metre is $400 \times 0.024 \approx {{pg|0}}$ newtons, and the pressure of the hail is about ten pascals. The calculation shows the recipe: the pressure grows with the number of collisions per unit area and time, with the mass of the projectiles and with their velocity.

The second observation concerns regularity. A few hailstones produce a series of blows, each of them distinguishable; many hailstones produce an almost constant push, because the fluctuations of the single blows compensate one another. A stable pressure is the average result of an enormous number of collisions.

## Bernoulli’s image {#bernoulli}

In 1738, in his Hydrodynamica, Daniel Bernoulli proposed explaining the pressure of the air in this way. He imagined air as a set of tiny particles in extremely rapid motion, which continually strike the walls of the container, bounce and go back. The pressure of the air on the walls would be the average of these collisions. With this image Bernoulli found that, for the same velocity of the particles, the pressure is proportional to their density, the law that Robert Boyle had found experimentally almost eighty years earlier, and that the pressure grows when the velocity of the particles grows, as happens when a gas is heated.

His idea was almost forgotten for a century, and came back in the middle of the nineteenth century with the kinetic theory of gases. Today we know that the planet’s air, at the temperature and pressure of the ground, contains about {{nn|1}} × 10²⁵ molecules per cubic metre, which move on average at about {{vm|0}} metres per second, as fast as a pistol bullet. On every square metre of the dome of the lighthouse there arrive about {{fl|1}} × 10²⁷ collisions per second. With numbers so large the fluctuations disappear altogether, and the pressure of the air is perfectly regular.

## What the analogy explains {#spiega}

The image of the hailstones explains some properties of the pressure of gases that would otherwise seem arbitrary. It explains why the pressure grows when a gas is compressed: in the same volume there are more molecules, and collisions become more frequent. It explains why it grows when the gas is heated: the molecules go faster, and every collision is stronger and more frequent. It explains why a gas presses in all directions with the same intensity: the molecules move in random directions, and no direction is privileged. And it explains why a thin wall withstands the pressure of the air as long as the air strikes it from both sides: the collisions on the two faces balance.

## Where the analogy stops {#limiti}

Haruto, who knows water better than air, points out three differences to Jonah.

The first: hail falls from above, and presses only on the surfaces facing the sky. The vertical walls of the lighthouse stay dry. The molecules of a gas move in all directions, and press in the same way on the roof, on the walls and on the floor; inside the lighthouse too, where the hail does not enter, the air presses on the panes from within with the same force with which it presses from outside.

The second: hailstones almost all fall at the same velocity, while molecules have very different velocities, distributed around an average value, and they also collide with one another, billions of times a second. Collisions between molecules are essential, because they redistribute the velocities and keep the gas in equilibrium.

The third concerns liquids, which are Haruto’s trade. In a liquid the molecules are in contact with one another, and the pressure arises more from their resistance to being brought still closer than from the collisions of free molecules. The water of the harbour, at a depth of ten metres, presses on Haruto’s helmet because it is compressed, imperceptibly, by the weight of the water above, and its molecules push against those of the helmet. The image of hail, suited to gases, applies to liquids only in part.

## What remains {#resta}

When the hail stops, Jonah writes a sentence in his notebook: the pressure of a gas is invisible hail, dense and fast, falling from all sides. It is an imprecise sentence, like all analogies; but it will allow him to remember why the pressure of a tyre rises in the sun, why a cylinder empties faster when it is hot and why a balloon inflated on the plain swells further on the way up a mountain.

## Check questions {#controllo}

::: esercizio Twice as many hailstones [base]
If the number of hailstones that fall every second doubles, and their velocity stays the same, what happens to the pressure on the dome? What property of gases corresponds to this case?
>>> soluzione
The pressure doubles. For a gas, it is the case of twice the density at the same temperature: the pressure is proportional to the density, as Boyle’s law says.
:::

::: esercizio The hailstone that bounces [medio]
If the hailstones bounced off the dome with the same velocity with which they strike it, instead of stopping, would the pressure be the same, double or half?
>>> soluzione
Double: in an elastic bounce the momentum of the hailstone is reversed, and the variation is twice that of a hailstone that stops. The molecules of a gas bounce off walls in this way.
:::
