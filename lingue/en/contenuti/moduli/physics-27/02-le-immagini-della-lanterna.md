---
id: m02
titolo: The images of the lantern
sottotitolo: Field chapter in the lantern of the old Momar lighthouse, on the reef of the atoll, where a great stepped lens concentrated the light of a lamp into a beam visible from the open sea, to understand how a converging or diverging lens forms images, how the position and size of an image are calculated, what the power of a lens in dioptres measures and why the lens of a lighthouse is made in steps
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:faro
concetti: thin lenses and conjugate points; magnification; refraction and Snell's law; refractive index and dispersion
fonti: Book of the galaxy, chapter “Mirrors, lenses and telescopes”, paragraph “Thin lenses”
c-hz: (sqrt(2*R*1000*30)+sqrt(2*R*1000*3))/1000
---
## The Momar lantern {#lanterna}

The Momar lighthouse stands on the coral reef that closes the lagoon of {{colonia}}, and it guided boats through the only channel of the atoll before the lighted buoys replaced it. Lorenzo Gatti, the engineer who is still responsible for it, goes up with Eitan Mizrahi to check the great lens of the lantern, which the colony wants to preserve. It is a cylinder of glass as tall as a person, made of concentric rings, and at its centre, where the lamp once was, there is now only an empty support. Lorenzo explains that the job of the lens was to turn the light that the lamp emitted in all directions into a horizontal beam, visible from far away.

## Converging and diverging lenses {#lenti}

A lens is a piece of glass or transparent plastic with two curved surfaces. Every ray that passes through it is refracted twice, on entering and on leaving, and changes direction. A lens thicker at the centre than at the edges bends rays towards its own axis: it is converging, and a beam of rays parallel to the axis, after passing through it, goes through one point, the focus. The distance between the lens and the focus is the focal length $f$. A lens thinner at the centre than at the edges spreads rays out instead: it is diverging, and parallel rays leave it as if they came from a virtual focus, on the side of the incident light. By convention its focal length is negative.

A lens is called thin when its thickness is small compared with the focal length and with the radii of curvature of its surfaces. In this case the deviation can be treated as if it took place in a single plane, that of the lens.

## Three rays to find an image {#raggi}

To find the image of a point through a converging lens two of the three simplest rays are enough. A ray parallel to the axis comes out passing through the focus on the other side. A ray that passes through the centre of the lens continues without deviating, because there the two surfaces are almost parallel. A ray that passes through the focus on the side of the object comes out parallel to the axis. The point where the outgoing rays meet is the image of the starting point; if the outgoing rays diverge, the image is the point they seem to come from, and it lies on the side of the object.

In his notebook Eitan draws a distant object and sees the rays meet a little beyond the focus, in an inverted and reduced image. He brings the object closer to the lens, and the image moves away and grows. When the object is at the focus, the rays come out parallel and the image goes to infinity: this is the arrangement of the lighthouse, with the lamp at the focus and the parallel beam out to sea.

::: figura libro-lente
{"w":760,"h":290,"items":[{"t":"line","p":[40,150,740,150],"c":"ax","w":1.2},{"t":"poly","pts":[[390,50],[400,42],[410,50],[410,250],[400,258],[390,250]],"c":"body","w":2.4,"close":true},{"t":"circle","p":[305,150,3.5],"c":"ax"},{"t":"text","p":[305,170],"s":"F","c":"ax","size":12},{"t":"circle","p":[495,150,3.5],"c":"ax"},{"t":"text","p":[495,170],"s":"F′","c":"ax","size":12},{"t":"arrow","p":[115,150,115,90],"c":"force","w":2.6,"head":8},{"t":"text","p":[115,80],"s":"object","c":"force","size":11},{"t":"arrow","p":[542.5,150,542.5,180],"c":"force2","w":2.6,"head":8},{"t":"text","p":[548.5,198],"s":"image","c":"force2","size":11,"a":"start"},{"t":"line","p":[115,90,400,90],"c":"force3","w":1.4},{"t":"line","p":[400,90,582.5,205.3],"c":"force3","w":1.4},{"t":"line","p":[115,90,582.5,188.4],"c":"muted","w":1.4},{"t":"line","p":[115,90,400,180],"c":"force4","w":1.4},{"t":"line","p":[400,180,582.5,180],"c":"force4","w":1.4},{"t":"text","p":[115,170],"s":"3f","c":"muted","size":11},{"t":"text","p":[400,30],"s":"converging lens","c":"body","size":11}]}
---
Formation of the image in a thin converging lens for an object at $3f$: the ray parallel to the axis passes through the second focus, the ray through the centre of the lens goes straight on, the ray through the first focus comes out parallel. The image is real, inverted and half the size.
:::

## The lens equation {#equazione}

The drawings translate into an equation. If $p$ is the distance of the object from the lens and $q$ that of the image, positive if the image is on the other side of the lens, then

$$\frac{1}{p} + \frac{1}{q} = \frac{1}{f},$$

which is the conjugate-point equation. The linear magnification, the ratio between the height of the image and that of the object, is

$$m = -\frac{q}{p},$$

where the minus sign indicates that a real image is inverted.

With a converging lens of focal length 20 centimetres and an object at 60 centimetres, $1/q = 1/20 - 1/60 = 1/30$, and the image is real, inverted, 30 centimetres from the lens and half the size of the object. With the object at 30 centimetres the image goes to 60 centimetres and is twice as large. With the object at 10 centimetres, inside the focal length, $1/q = 1/20 - 1/10 = -1/20$: the image is virtual, on the same side as the object, upright and twice as large. This is how a magnifying glass works.

## Real and virtual {#reali}

A real image forms where the rays really meet, and can be caught on a screen: it is the one that a lens projects onto a wall, or that the objective of a camera forms on the sensor. A virtual image forms where the rays seem to come from, and is seen only by looking through the lens. A diverging lens always forms virtual, upright, reduced images of real objects; this is why the spyhole in the doors of the stilt houses shows the whole landing in miniature.

## The power of a lens {#potere}

Opticians measure a lens by the inverse of its focal length, the power, expressed in dioptres when the length is in metres. A lens of 20 centimetres has a power of 5 dioptres, a diverging lens of half a metre one of $-2$ dioptres. Power is convenient because, for thin lenses in contact, the powers add up: two lenses of 5 and $-2$ dioptres are equivalent to one lens of 3 dioptres.

The power depends on the shape and on the material. For a thin lens of index $n$, with surfaces of radii of curvature $R_1$ and $R_2$ taken with their sign, the lensmaker’s formula holds:

$$\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right).$$

A biconvex glass lens with $n = 1.5$ and two surfaces of radius 20 centimetres therefore has $1/f = 0.5 \times 2/0.20$, that is 5 dioptres. The same lens immersed in the water of the lagoon, where the difference in index is smaller, bends light much less.

## Two lenses in a row {#serie}

When there are two lenses, separated by a certain distance, the method stays the same, applied twice. The first lens forms an image of the object; that image acts as the object for the second lens, which forms another one. The overall magnification is the product of the two magnifications. Eitan tries with two lenses found in the lighthouse store, one of 20 centimetres and one of 5, placed 40 centimetres apart, with an object 30 centimetres from the first. The first forms a real image at 60 centimetres, that is 20 centimetres beyond the second lens: for the second it is a virtual object, towards which the rays converge instead of diverging from it, and in the equation it has to be entered with a negative distance, $p = -20$ centimetres. Then $1/q = 1/5 + 1/20 = 1/4$, and the final image forms 4 centimetres from the second lens. The second lens has a magnification $-q/p = 0.2$, and the overall one is $(-2) \times 0.2 = -0.4$: the final image is inverted and smaller. Lorenzo points out to him that, if the lenses are brought together so that the image of the first falls at the focus of the second, the rays come out parallel: it is the principle of the telescope.

## The stepped lens {#gradini}

A lens able to gather the light of a lamp from almost all directions would have to be large and strongly curved, and so extremely thick and heavy. At the beginning of the nineteenth century the French physicist Augustin Fresnel observed that the deviation of a ray depends only on the inclination of the surfaces at the points where the ray crosses them, while the thickness of glass in between makes no difference. He therefore cut the lens into concentric rings, each with the right inclination and with little thickness, eliminating the useless glass. In 1823 the first lens of this type was mounted in the Cordouan lighthouse, at the mouth of the Gironde, and within a few decades stepped lenses had spread to lighthouses all over the world. The Momar lens is one of these, with rings of prisms above and below that also exploit total reflection to gather the most steeply inclined rays.

## The lamp out of focus {#fuori}

Lorenzo also shows Eitan what happens if the lamp is not exactly at the focus. If it is a little closer to the lens, the rays come out diverging and the beam widens: it covers the sea nearby but soon fades with distance. If it is a little further away, the rays converge, cross some tens of metres out and then diverge even more. The lighthouse keeper therefore had to centre the lamp at the focus with a precision of a few millimetres, and to check it after every replacement. The same adjustment is made today with the diode lamps of the buoys, which have small lenses in front of each diode.

## How far the lighthouse can be seen {#orizzonte}

Lorenzo reminds Eitan that the range of a lighthouse also depends on the curvature of the planet. The Momar lantern is about thirty metres above the sea, and the eye of a sailor on a boat about three metres. On a planet of radius {{R|0}} kilometres the distance of the horizon from a height $h$ is about $\sqrt{2Rh}$, and the light of the lighthouse stays visible as long as the sum of the horizon distances of the lighthouse and of the sailor exceeds the distance between them: about {{hz|0}} kilometres. Beyond that, the light passes over the sailor’s head, hidden by the curve of the sea.

## Summary {#riassunto}

A converging lens concentrates parallel rays at the focus, at distance $f$; a diverging one spreads them out, with $f$ negative. Images are found with the parallel ray, the central one and the focal one, or with the equation $1/p + 1/q = 1/f$ and the magnification $m = -q/p$. An object beyond the focus gives a real, inverted image, one inside the focus a virtual, upright image. The power in dioptres is the inverse of the focal length in metres, and for lenses in contact the powers add up; the lensmaker’s formula links the power to the index and to the curvatures. Fresnel reduced the lenses of lighthouses to thin rings with the same inclination of the surfaces.

## Check questions {#controllo}

::: esercizio The image in the lantern [base]
A converging lens of focal length 15 cm forms the image of an object placed at 45 cm. Where is the image, and how large is it compared with the object?
>>> soluzione
$1/q = 1/15 - 1/45 = 2/45$, so $q = 22.5$ cm; $m = -22.5/45 = -0.5$: real, inverted, half the size.
:::

::: esercizio The magnifying glass [medio]
An 8-dioptre lens is used to read some writing placed at 10 cm. Where does the image form and by how much is it magnified?
>>> soluzione
$f = 12.5$ cm. $1/q = 1/12.5 - 1/10 = -0.02$, so $q = -50$ cm: a virtual image 50 cm from the lens, on the side of the writing, magnified $m = 50/10 = 5$ times and upright.
:::

::: esercizio Two lenses in contact [base]
What power and what focal length does a 4-dioptre lens have when placed against one of $-1.5$ dioptres?
>>> soluzione
$4 - 1.5 = 2.5$ dioptres, that is $f = 40$ cm.
:::

::: esercizio The lensmaker [medio]
A plano-convex glass lens with $n = 1.52$ has a curved surface of radius 26 cm. What is its focal length?
>>> soluzione
With the flat surface $1/R_2 = 0$: $1/f = 0.52/0.26 = 2.0$ dioptres, $f = 50$ cm.
:::

::: esercizio The second lens [avanzato]
The first lens forms a real image 12 cm before a second converging lens of 8 cm. Where does the final image form, and what magnification does the second lens introduce?
>>> soluzione
$1/q = 1/8 - 1/12 = 1/24$, so $q = 24$ cm beyond the second lens, with $m_2 = -24/12 = -2$.
:::
