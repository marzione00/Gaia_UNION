---
id: m07
titolo: From fields to pressure
sottotitolo: Proof written in a notebook in the shade of the Daal monolith, which at sunset gives back the heat of the day, to derive from the energy density of the fields the intensity of a wave, its momentum and the pressure on a surface that absorbs it, and then the pressure of a radiation that arrives from all directions, one third of its energy density, with its consequences in furnaces and at the centre of the stars
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: intensity and Poynting vector; momentum of light; radiation pressure; propagating fields; luminosity of stars
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “The energy carried and the intensity” and “Light pushes: radiation pressure”
c-tk: T
c-pf: 4*5.67e-8*T^4/(3*3e8)*1e6
c-ue: flux*1361/3e8*1e6
c-e0: sqrt(2*flux*1361/(3e8*8.854e-12))
---
## The monolith at sunset {#tramonto}

The Daal monolith is a dome of smooth granite about a hundred metres high, standing alone in the middle of the plain south of {{colonia}}. At sunset its western wall, which has caught the light of the star all afternoon, is still warm to the touch. Chidinma Nnamdi and Benedetta Ruggeri sit at its foot, and Benedetta asks where exactly the formula $p = I/c$ for the pressure of light comes from. Chidinma opens her notebook and proposes deriving it from the fields, and then arriving at a result that holds for the light that fills a furnace or the interior of a star.

## The energy in the fields {#energia}

An electric field stores energy: in a charged capacitor, the energy per unit volume is $\tfrac12\varepsilon_0E^2$. A magnetic field stores energy too, with density $B^2/(2\mu_0)$, as in a coil carrying a current. In an electromagnetic wave in a vacuum $B = E/c$, and with $c^2 = 1/(\mu_0\varepsilon_0)$:

$$\frac{B^2}{2\mu_0} = \frac{E^2}{2\mu_0c^2} = \frac{\varepsilon_0E^2}{2}.$$

The two forms of energy are equal at every point and at every instant. The total energy density of the wave is therefore

$$u = \varepsilon_0E^2.$$

## From energy to intensity {#intensita}

The wave travels at speed $c$. In an interval $\mathrm{d}t$, through a surface $A$ perpendicular to the propagation there passes all the energy contained in a cylinder of base $A$ and length $c\,\mathrm{d}t$, that is $u\,A\,c\,\mathrm{d}t$. The energy that crosses one square metre every second is therefore

$$S = uc = c\,\varepsilon_0E^2 = \frac{EB}{\mu_0},$$

which is the magnitude of the Poynting vector. For a sinusoidal wave the square of the field has mean value $\tfrac12E_0^2$, and the intensity, the average of $S$, is $\tfrac12c\,\varepsilon_0E_0^2$. The same argument of the cylinder says that, on average, the intensity is the mean energy density multiplied by $c$: $I = \bar u\,c$.

## From energy to momentum {#quantita}

A wave that carries an energy $U$ carries a momentum $U/c$. Each cubic metre of light therefore contains a momentum $u/c$, pointing along the propagation. Through a perpendicular surface there passes every second the momentum contained in the usual cylinder of length $c$: for each square metre,

$$\frac{u}{c} \cdot c = u.$$

If the surface absorbs all the light, it receives this momentum every second, and the force per unit area is the pressure

$$p = \bar u = \frac{I}{c}.$$

The radiation pressure on a perpendicular absorber is equal to the energy density of the light. With the light of the star at the edge of the atmosphere, the energy density is about three microjoules per cubic metre, and three micropascals is the pressure.

## A check with numbers {#controllo-numeri}

Benedetta checks the formulas with the light of the star. At the edge of the atmosphere the mean energy density is $I/c$, about {{ue|2}} microjoules per cubic metre. A sinusoidal wave with the same intensity would have an electric field of amplitude about {{e0|0}} volts per metre, and its mean energy density, $\tfrac12\varepsilon_0E_0^2$, gives back the same value. In a cubic metre of space lit by the star there is therefore an energy of a few microjoules, enough to lift a coarse grain of sand by a few centimetres: light is an enormous river of energy only because it flows at three hundred thousand kilometres per second.

## Light arriving from all sides {#isotropa}

Inside a closed furnace, or in the interior of a star, radiation arrives from all directions with the same intensity. Chidinma asks Benedetta what pressure it exerts on a wall. The calculation requires adding up the contributions of the various directions.

A part of the radiation, of energy density $\mathrm{d}u$, that travels at an angle $\theta$ to the normal of the wall brings, for each square metre of wall, two factors $\cos\theta$: one because it crosses the wall with a velocity component $c\cos\theta$, the other because only the normal component of its momentum, $\cos\theta$, counts for the pressure. The contribution to the pressure is $\mathrm{d}u\,\cos^2\theta$. Averaging $\cos^2\theta$ over all the directions of space gives $1/3$, as we see by observing that the squares of the cosines with respect to the three axes always add up to one and that, by symmetry, each is on average one third. The radiation that goes towards the wall and is absorbed contributes for half of the directions; that which the wall emits in its turn, at equilibrium, contributes the same pressure for the other half. The result is

$$p = \frac{u}{3}.$$

## In the furnace and at the centre of the stars {#stelle}

The energy density of radiation at thermal equilibrium depends only on the temperature, $u = 4\sigma T^4/c$, where $\sigma$ is the Stefan-Boltzmann constant. The radiation pressure is therefore

$$p = \frac{4\sigma T^4}{3c}.$$

At the mean temperature of the planet, about {{tk|0}} kelvin, it is about {{pf|1}} millionths of a pascal, about half the pressure that the light of the star exerts on a black surface. In a furnace at a thousand kelvin it is about $2.5 \times 10^{-4}$ pascals, still negligible. But it grows as the fourth power of the temperature: at the centre of the Sun, at about fifteen million kelvin, it is about $10^{13}$ pascals, less than a thousandth of the pressure of the gas, which supports the weight of the layers above. In much more massive and hotter stars radiation pressure becomes a large part of the support, and beyond a certain luminosity light would push away the outer layers of the star more strongly than gravity holds them.

## The push of heat {#calore}

Benedetta rests her hand on the warm wall of the monolith and asks whether the light that the rock emits pushes it too. Chidinma says yes, and that the calculation is the same, with a difference in the geometry. A hot surface emits in all directions of the half-space in front of it, with an intensity per unit angle that falls as $\cos\theta$ away from the normal. Adding up over those directions the momentum carried away along the normal, which brings in another factor $\cos\theta$, we find that a surface emitting a flux $F$ receives a recoil

$$p = \frac{2}{3}\,\frac{F}{c}.$$

The wall of the monolith, at about three hundred kelvin, emits $\sigma T^4 \approx 460$ watts per square metre and receives a recoil of about one micropascal, directed towards the rock. For a monolith it is irrelevant. For an asteroid a few hundred metres across that rotates, the push of the heat emitted by the afternoon side, which is hotter, exceeds that of the morning side, and over millions of years it shifts the orbit measurably.

## Summary {#riassunto}

In an electromagnetic wave in a vacuum the electric and magnetic energy densities are equal, and the total density is $\varepsilon_0E^2$. The energy that crosses one square metre every second is the density multiplied by $c$, and its average is the intensity $\tfrac12c\varepsilon_0E_0^2$. Since each cubic metre of light contains a momentum $u/c$, a perpendicular absorber receives a pressure equal to the energy density, $p = I/c$. For radiation arriving from all directions the factor $\cos^2\theta$ averaged over the directions gives $p = u/3$, and at thermal equilibrium $p = 4\sigma T^4/(3c)$, negligible in furnaces and important in the most massive stars.

## Check questions {#controllo}

::: esercizio The energy density [base]
How much energy per cubic metre does the light of the Sun contain at one astronomical unit, 1361 W/m²?
>>> soluzione
$u = I/c = 1361/(3.00 \times 10^{8}) \approx 4.5 \times 10^{-6}$ J/m³.
:::

::: esercizio The two energies [medio]
In a wave with $E_0 = 300$ V/m, calculate the mean density of the electric energy and that of the magnetic energy.
>>> soluzione
Each is on average $\tfrac14\varepsilon_0E_0^2 = 0.25 \times 8.854 \times 10^{-12} \times 9 \times 10^{4} \approx 2.0 \times 10^{-7}$ J/m³, and the total is $4.0 \times 10^{-7}$ J/m³.
:::

::: esercizio The furnace [medio]
Check the radiation pressure in a furnace at 1000 K.
>>> soluzione
$p = 4 \times 5.67 \times 10^{-8} \times 10^{12}/(3 \times 3.00 \times 10^{8}) \approx 2.5 \times 10^{-4}$ Pa.
:::

::: esercizio The average of the cosines [avanzato]
Check that the mean value of $\cos^2\theta$ over all directions is one third by calculating the integral $\tfrac12\int_0^{\pi}\cos^2\theta\,\sin\theta\,\mathrm{d}\theta$.
>>> soluzione
With $x = \cos\theta$ the integral becomes $\tfrac12\int_{-1}^{1}x^2\,\mathrm{d}x = \tfrac12 \cdot \tfrac23 = \tfrac13$.
:::

::: esercizio The recoil of a panel [medio]
A flat panel emits 300 W/m² of heat from one face only, with the distribution of a hot surface. What recoil pressure does it receive?
>>> soluzione
$p = \tfrac23 F/c = \tfrac23 \times 300/(3.00 \times 10^{8}) \approx 6.7 \times 10^{-7}$ Pa, directed towards the opposite face.
:::
