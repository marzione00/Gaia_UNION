---
id: m07
titolo: Buoyancy for every shape
sottotitolo: A proof, in the shade of a rock arch, that the buoyant force on a body of any shape is equal to the weight of the displaced fluid, with the body cut into thin vertical and horizontal columns, the line of action that passes through the centre of buoyancy and the extension to fluids whose density changes with depth
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: origin of buoyancy from pressure; Archimedes' buoyant force; displaced volume; centre of gravity and centre of buoyancy; floating in gases
fonti: Book of the galaxy, chapter “Buoyancy and Archimedes”, paragraph “Where the buoyant force comes from”; Archimedes, On Floating Bodies, book one, propositions 5 and 7
c-fa: 968*g*0.004
---
## Beneath the arch {#arco}

To the north-west of {{colonia}}, the wind and the rare rains have dug out of a wall of lava a natural arch, a vault of rock that spans the void for more than twenty metres. Amara Diallo often stops there with the airship, because the passage beneath the arch offers shelter from the sun, and this time she takes Tamar Ben-David there with a problem. The school book proves Archimedes’ buoyant force for a cube, adding up the pressure forces on its faces; for any other body it uses the argument of the fluid that replaces the body. Tamar would like a direct proof, one that adds up the pressure forces on a curved surface, like the hull of the airship or the vault of the arch.

## The hypotheses {#ipotesi}

Amara writes the hypotheses in the pocket book. The fluid is at rest, and so the pressure at every point depends only on the depth, according to Stevin’s law, $p(z) = p_0 + \rho g (z_0 - z)$, with the $z$ axis pointing upwards and $z_0$ the height of the free surface. The pressure acts on every element of the surface of the body perpendicularly to the element, inwards. The body is completely immersed, and its surface is closed.

## The vertical columns {#verticali}

The body is cut by a bundle of vertical lines into extremely thin columns, each with a horizontal cross-section $dA$. Every column pierces the surface of the body at two points: at the top, at height $z_2$, and at the bottom, at height $z_1$. At the two points the surface has any inclination whatever, and the element of surface pierced by the column has an area $dS$ larger than $dA$. The pressure force on that element, $p\,dS$, is perpendicular to the element, and so inclined; but its vertical component is $p\,dS\cos\theta$, where $\theta$ is the angle between the normal to the element and the vertical, and $dS\cos\theta$ is precisely the horizontal projection of the element, that is $dA$.

The vertical component of the force on the lower element, which pushes upwards, is therefore $p(z_1)\,dA$; that on the upper element, which pushes downwards, is $p(z_2)\,dA$. The vertical resultant on the column is

$$dF = \big[p(z_1) - p(z_2)\big]\,dA = \rho g (z_2 - z_1)\,dA = \rho g\, dV,$$

where $dV$ is the volume of the column. Adding up over all the columns, that is integrating over the whole body:

$$F_z = \rho g \int dV = \rho g V.$$

The shape of the surface has vanished from the calculation. For a concave body, which a column pierces at more than two points, the argument is repeated for pairs of points, and each pair contributes the volume of the stretch inside the body.

## The horizontal columns {#orizzontali}

It remains to show that the horizontal resultant is zero. The body is cut by a bundle of horizontal lines parallel to any direction. Every horizontal column pierces the surface at two points at the same height, and so at the same pressure. By the same argument about projections, the horizontal components of the two forces, along that direction, are $p\,dA'$ in opposite senses, and they cancel. Since the direction is arbitrary, the horizontal component of the buoyant force is zero in every direction. The buoyant force is vertical, directed upwards, and is $\rho g V$: it is Archimedes’ principle, which the Greek author stated in his treatise on floating bodies, with a different, geometrical argument, more than two thousand years ago.

## Where the buoyant force acts {#retta}

For a floating body, knowing where the buoyant force acts counts as much as knowing how large it is. Every vertical column contributes a force $\rho g\,dV$ applied along its own vertical line. The resultant of many parallel forces, each proportional to the volume of its column, passes through the point through which the resultant of the weights of many columns of uniform fluid would pass: the centroid of the immersed volume. This point is called the centre of buoyancy. For a uniform, completely immersed body, the centre of buoyancy coincides with the centre of gravity of the body; for a body with ballast at the bottom, the centre of gravity is lower than the centre of buoyancy, and the body, when tilted, tends to right itself.

## A layered fluid {#strati}

Amara points out to Tamar that her airship flies in the air, whose density changes with height. Does the proof hold? Tamar goes over the steps again. Stevin’s law, for a fluid of variable density at rest, becomes $dp/dz = -\rho(z)\,g$, and the difference in pressure between the two ends of a column is

$$p(z_1) - p(z_2) = g \int_{z_1}^{z_2} \rho(z)\,dz,$$

the weight, per unit cross-section, of the fluid that would fill the column. Adding up over all the columns, the buoyant force is

$$F_z = g \int \rho\, dV,$$

the weight of the fluid that would occupy the volume of the body, each part with the density of the fluid at its height. Archimedes’ principle holds in a layered fluid too, on condition that the displaced fluid is understood as the one that would really be there in place of the body. For the airship, whose height is small compared with the scale height of the atmosphere, the difference from the calculation at constant density is tiny; for a balloon kilometres tall, or for a body suspended at the boundary between a layer of fresh water and a salty one, it becomes essential.

## Check questions {#controllo}

::: esercizio A cone-shaped body [base]
A cone of 4 litres is immersed in the colony’s pool, at 968 kg/m³, once with its point upwards and once with its point downwards. What is the buoyant force in the two cases?
>>> soluzione
The same, $\rho g V \approx {{fa|1}}$ N: the buoyant force depends only on the immersed volume, whatever the orientation.
:::

::: esercizio A hemisphere on the bottom [avanzato]
A hemisphere rests with its flat face on a smooth bottom, so that the water cannot slip underneath. Does the proof with the vertical columns still hold? What changes?
>>> soluzione
The columns pierce the wetted surface only at the top: the upward force on the lower face, which touches the bottom, is missing. The resultant force of the water is directed downwards, and the hemisphere is pressed against the bottom instead of being pushed up.
:::

::: esercizio Centre of gravity and centre of buoyancy [medio]
A closed cylindrical tube, long and thin, is filled with sand for half of its length and floats in water. Why does it float upright, with the sand at the bottom?
>>> soluzione
In a horizontal position the centre of gravity, shifted towards the end with the sand, stays off the vertical line of the centre of buoyancy, which is at the middle of the tube, and the couple formed by weight and buoyant force makes the end with the sand go down. The tube rotates to the upright position, in which the centre of gravity is below the centre of buoyancy and every tilt produces a couple that rights it. It is the principle of the hydrometer.
:::
