---
id: m07
titolo: From the equations to light
sottotitolo: Proof, under a rock arch that frames the sea, that the laws of Faraday and of Ampère and Maxwell applied to two small rectangles in empty space lead to the wave equation, that the speed of the wave is $1/\sqrt{\mu_0\varepsilon_0}$, that the fields of the wave are perpendicular to each other and to the direction of propagation and that the energy flows according to the Poynting vector
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:arco
concetti: Maxwell's equations; electromagnetic waves; displacement current; energy and Poynting vector; magnetic flux and Faraday's law
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Electromagnetic waves, energy and momentum”, with the sections “Derivation of the wave equation” and “Poynting’s theorem: derivation”
---
## The arch over the sea {#arco}

The Zaul arch is a bridge of rock carved by the sea in a point of the coast, south of the harbour. From beneath the arch the gulf is seen as through a window, and Thandiwe Mokoena takes Tommaso Rizzi there on a day off. Tommaso has asked her for one precise thing: he wants to see with his own eyes how the speed of light comes out of Maxwell’s equations, without going through the operators he does not yet know well. Thandiwe suggests working with two small rectangles and with a wave that travels in one direction only.

## The hypotheses {#ipotesi}

We consider empty space, without charges and without currents. We look for a wave that travels along the $x$ axis and depends only on $x$ and on the time $t$, like a plane wave. We suppose that the electric field is directed along the $y$ axis, $E_y(x,t)$, and the magnetic field along the $z$ axis, $B_z(x,t)$. Later on we shall see why these directions are forced.

## Faraday on a vertical rectangle {#faraday}

In the $xy$ plane we take a small rectangle, $\mathrm{d}x$ wide along the $x$ axis and $h$ high along the $y$ axis. The circulation of the electric field along its edge receives a contribution only from the two vertical sides, because the field is along $y$. On the right-hand side, at $x + \mathrm{d}x$, the contribution is $E_y(x + \mathrm{d}x)\,h$, on the left-hand one, travelled the opposite way, $-E_y(x)\,h$. The circulation is therefore

$$\oint \vec E \cdot \mathrm{d}\vec l = \left[E_y(x + \mathrm{d}x) - E_y(x)\right] h = \frac{\partial E_y}{\partial x}\,\mathrm{d}x\,h.$$

The magnetic flux through the rectangle is $B_z\,h\,\mathrm{d}x$. Faraday’s law requires the circulation to be the opposite of the derivative of the flux:

$$\frac{\partial E_y}{\partial x} = -\frac{\partial B_z}{\partial t}.$$

## Ampère and Maxwell on a horizontal rectangle {#ampere}

Now we take a rectangle in the $xz$ plane, $\mathrm{d}x$ wide and $\ell$ deep along the $z$ axis. The circulation of the magnetic field receives a contribution from the sides parallel to $z$, and with the direction of travel set by the right-hand rule relative to the $y$ axis it is $-\frac{\partial B_z}{\partial x}\,\mathrm{d}x\,\ell$. In empty space there are no charges, and only the displacement current remains: the electric flux through the rectangle is $E_y\,\ell\,\mathrm{d}x$. The Ampère–Maxwell law gives

$$-\frac{\partial B_z}{\partial x} = \mu_0\varepsilon_0\,\frac{\partial E_y}{\partial t}.$$

Without the displacement current the right-hand side would be zero, and the wave would be impossible: in empty space a varying magnetic field would produce an electric field, but the varying electric field would give nothing back.

## The wave equation {#onde}

The two equations link the derivatives of the two fields. Differentiating the first with respect to $x$ and the second with respect to $t$, and exchanging the order of the mixed derivatives of $B_z$, we eliminate the magnetic field:

$$\frac{\partial^2 E_y}{\partial x^2} = -\frac{\partial^2 B_z}{\partial x\,\partial t} = \mu_0\varepsilon_0\,\frac{\partial^2 E_y}{\partial t^2}.$$

It is the wave equation, $\partial^2\psi/\partial x^2 = (1/v^2)\,\partial^2\psi/\partial t^2$, already met for waves on a string, and the speed of the wave is

$$v = \frac{1}{\sqrt{\mu_0\varepsilon_0}} = \frac{1}{\sqrt{4\pi \times 10^{-7} \cdot 8.854 \times 10^{-12}}}\ \text{m/s} \approx 2.998 \times 10^8\ \text{m/s}.$$

Two constants measured with coils and capacitors give the speed of light. Any function of the form $E_y = f(x - ct)$ is a solution: a wave of any shape that advances undistorted towards positive $x$.

## The ratio between the fields {#rapporto}

With $E_y = f(x - ct)$, the first equation gives $\partial B_z/\partial t = -f'(x - ct)$. The function $B_z = f(x - ct)/c$ satisfies it, because its derivative with respect to time is $-f'$. Therefore, at every point and at every instant,

$$B_z = \frac{E_y}{c}.$$

The two fields oscillate in phase, and the magnetic field is smaller than the electric field by a factor $c$ in the units of the International System.

## Why the wave is transverse {#trasversale}

It remains to justify the choice of the directions. If the electric field had a component along the direction of propagation, $E_x(x,t)$, Gauss’s law in a vacuum, applied to a small box with faces perpendicular to the $x$ axis, would give $\partial E_x/\partial x = 0$: that component could not vary along $x$, and so could not be part of an advancing wave. The same holds for the magnetic field with Gauss’s law for magnetism. The fields of a plane wave are perpendicular to the direction of propagation. The equations of Faraday and of Ampère and Maxwell show moreover that a component $E_y$ goes with a $B_z$, and a component $E_z$ with a $B_y$: the two fields are perpendicular to each other too, and their vector product points the way the wave advances.

## The wave inside matter {#materia}

The same proof holds inside a transparent material, provided that the permittivity of free space is replaced by that of the material, $\varepsilon_r\varepsilon_0$, and the permeability of free space by its own, which for almost all transparent materials is practically equal to $\mu_0$. The speed of the wave becomes $c/\sqrt{\varepsilon_r}$, and the ratio between the speed in a vacuum and that in the material, the refractive index, is $n = \sqrt{\varepsilon_r}$.

The result hides a trap that Tommaso discovers for himself. Water has a relative permittivity of about 80, and the formula would give an index of almost 9; the water of the gulf has instead an index of 1.33. The explanation is that the relative permittivity depends on the frequency. The value 80 describes slow fields, which the water molecules have time to follow by orienting themselves; at the frequencies of light the molecules stay almost still, and only the cloud of their electrons responds, with a relative permittivity of about 1.8. Its square root is precisely 1.33.

## Where the energy goes {#poynting}

The energy density of the fields is $u = \frac12\varepsilon_0E^2 + B^2/2\mu_0$. Differentiating it with respect to time and using the two equations found,

$$\frac{\partial u}{\partial t} = \varepsilon_0E_y\frac{\partial E_y}{\partial t} + \frac{B_z}{\mu_0}\frac{\partial B_z}{\partial t} = -\frac{1}{\mu_0}\left(E_y\frac{\partial B_z}{\partial x} + B_z\frac{\partial E_y}{\partial x}\right) = -\frac{\partial}{\partial x}\left(\frac{E_yB_z}{\mu_0}\right).$$

It is a continuity equation for energy: the energy in a stretch of space changes only because of a flow of energy $S_x = E_yB_z/\mu_0$ that enters or leaves through its edges. In three dimensions the flow becomes the Poynting vector, $\vec S = \vec E \times \vec B/\mu_0$, and the complete relation, with currents, adds the work that the field does on the charges. For the wave, with $B_z = E_y/c$, we find $S_x = c\varepsilon_0E_y^2 = cu$: the energy travels at the speed of light.

## Hertz’s test {#hertz}

For twenty years Maxwell’s prediction remained a mathematical consequence; the one who put it to the test was Heinrich Hertz, in Karlsruhe. Between 1886 and 1888 he built an oscillator made of two conductors separated by a small gap, across which an induction coil struck extremely rapid sparks. A few metres away a ring of wire interrupted by a narrow gap revealed the wave with minute sparks, visible only in the dark. By reflecting the wave from a wall of zinc, Hertz obtained standing waves and measured the distance between their nodes, that is half a wavelength; knowing the frequency of the oscillator, he calculated the speed of the wave and found a value close to that of light. He also showed that his waves are reflected, are refracted as they pass through a large prism of pitch and are polarised, because a grid of parallel wires blocks them or lets them through depending on how it is oriented. They were waves like light, with a wavelength of a few metres instead of half a micrometre.

::: esercizio Standing waves [base]
If the nodes of the standing waves are 3.0 m apart, what wavelength and what frequency does the wave have?
>>> soluzione
$\lambda = 6.0$ m and $f = c/\lambda = 5.0 \times 10^7$ Hz, fifty million oscillations a second.
:::

## Summary {#riassunto}

Applying Faraday’s law to a small rectangle in the $xy$ plane and that of Ampère and Maxwell to one in the $xz$ plane, for a plane wave in a vacuum we obtain two equations that link the derivatives of $E_y$ and $B_z$. Eliminating $B_z$ we find the wave equation, with speed $1/\sqrt{\mu_0\varepsilon_0}$, the speed of light; without the displacement current the wave would not exist. The fields are in phase, with $B = E/c$, and perpendicular to each other and to the direction of propagation by Gauss’s laws. The energy density obeys a continuity equation with the flow $\vec E \times \vec B/\mu_0$, the Poynting vector, and in the wave the energy travels at the speed $c$.

## Check questions {#controllo}

::: esercizio The speed in glass [medio]
In a transparent material with $\varepsilon = \varepsilon_r\varepsilon_0$ and $\mu \approx \mu_0$, what speed do waves have if $\varepsilon_r = 2.25$?
>>> soluzione
$v = 1/\sqrt{\mu_0\varepsilon_r\varepsilon_0} = c/\sqrt{2.25} = c/1.5 = 2.0 \times 10^8$ m/s: the refractive index is 1.5.
:::

::: esercizio The wave to the left [medio]
Show that $E_y = f(x + ct)$ also solves the wave equation. What relation then links $B_z$ and $E_y$?
>>> soluzione
The second derivatives with respect to $x$ and $t$ give $f''$ and $c^2f''$, and the equation is satisfied. From the first equation $\partial B_z/\partial t = -f'$, solved by $B_z = -f/c$: for the wave going towards negative $x$ $B_z = -E_y/c$, and the Poynting vector points to the left.
:::

::: esercizio The energy that travels [avanzato]
Check that in a wave $\frac12\varepsilon_0E^2 = B^2/2\mu_0$.
>>> soluzione
With $B = E/c$, $B^2/2\mu_0 = E^2/(2\mu_0c^2) = \frac12\varepsilon_0E^2$, because $1/\mu_0c^2 = \varepsilon_0$.
:::
