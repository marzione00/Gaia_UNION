---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the flux through a closed surface to the memory of the smallest grains, set among the station, the mines, the observatory and the magnetised plateau of the planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Gauss's law for magnetism; magnetic monopoles; displacement current; Maxwell's equations; speed of light from the constants; magnetic moment of the electron; diamagnetism; paramagnetism and Curie's law; ferromagnetism and domains; hysteresis and Curie temperature; palaeomagnetism; fossil magnetism of planets
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, paragraph “Exercises”; original problems written for this planet
c-lbi: 4*pi*1e-7*9780*g/1.7e-4
c-zh: (677-Tc)/20
c-lsp: (60*1.381e-23*T/2e4)^(1/3)*1e9
---
## The data {#dati}

The problems use $\mu_0=4\pi\times10^{-7}$ T·m/A, $\varepsilon_0=8.85\times10^{-12}$ F/m, $\mu_B=9.27\times10^{-24}$ J/T and $k=1.38\times10^{-23}$ J/K. The planet of {{colonia}} has a radius of {{R|0}} km and a gravity of {{g|2}} m/s²; the average temperature at the ground is {{Tc|0}} °C, that is about {{T|0}} K. The planet has no global magnetic field, and at the ground one measures only the field of the magnetised rocks, from a few tens of nanotesla to a few microtesla.

## How to check a result {#verifica}

In these problems the sign already says a great deal. A negative susceptibility indicates a material repelled from regions of strong field, a positive one a material attracted to them; if a diamagnet comes out attracted, a sign has been lost on the way. Orders of magnitude help too: at ordinary temperature the fraction of aligned moments in a paramagnet is a few thousandths, while a ferromagnet, inside its domains, is almost completely aligned. A hyperbolic tangent, finally, always lies between $-1$ and $1$, and an aligned fraction greater than one signals an error.

The units offer a last check. The product of field and gradient is measured in T²/m, the magnetisation in A/m, the flux in webers. The ratio $\mu_BB/kT$ must come out as a pure number; if it comes out in tesla or in kelvins, a quantity is missing.

## Basic level {#base}

::: esercizio The cylinder around the wire [base]
A closed cylinder surrounds a stretch of wire carrying 5.0 A. What is the total magnetic flux through its surface?
>>> soluzione
Zero, as for any closed surface: the circular lines around the wire enter and leave the cylinder in equal number.
:::

::: esercizio The charging capacitor [base]
In the wires of a charging capacitor flows a current of 0.25 A. What is the value, between the plates, of the displacement current?
>>> soluzione
0.25 A as well: for a parallel-plate capacitor the displacement current between the plates is equal to the conduction current in the wires.
:::

::: esercizio The signal of the satellite [base]
A satellite of the colony orbits 1000 km above the ground, directly over the Rapa station. How long does a radio signal take to reach the station?
>>> soluzione
$t=1.0\times10^6/3.0\times10^8\approx3.3\times10^{-3}$ s, about 3.3 ms.
:::

::: esercizio A field four times stronger [base]
A paramagnetic salt, far from saturation, passes at constant temperature from a field of 0.50 T to one of 2.0 T. How does its magnetisation change?
>>> soluzione
By Curie’s law it is proportional to $B$: it becomes four times greater.
:::

::: esercizio Haematite in the cold [base]
Haematite has a Curie temperature of 950 K. How many degrees Celsius is that? Is haematite at the surface, at {{Tc|0}} °C, above or below the threshold?
>>> soluzione
$950-273=677$ °C. At {{Tc|0}} °C it is well below the threshold, and it is magnetically ordered.
:::

## Intermediate level {#medio}

::: esercizio Inside and outside the plates [medio]
A capacitor with circular plates 4.0 cm in radius is charged with 2.0 A. What is the magnetic field 2.0 cm from the axis, at the edge of the plates and 6.0 cm from the axis?
>>> soluzione
Inside: $2\times10^{-7}\times2.0\times0.020/0.0016=5.0\times10^{-6}$ T. At the edge: $2\times10^{-7}\times2.0/0.040=1.0\times10^{-5}$ T. Outside: $2\times10^{-7}\times2.0/0.060\approx6.7\times10^{-6}$ T.
:::

::: esercizio The salt at four kelvins [medio]
Work out with the two-level model the fraction of moments aligned in a field of 2.0 T at 4.0 K.
>>> soluzione
$x=9.27\times10^{-24}\times2.0/(1.38\times10^{-23}\times4.0)\approx0.34$ and $\tanh0.34\approx0.32$: about 32%.
:::

::: esercizio Suspended bismuth [medio]
Bismuth has a susceptibility of $-1.7\times10^{-4}$ and a density of 9780 kg/m³. What product $B\,dB/dz$ is needed to levitate it on the planet?
>>> soluzione
$\mu_0\rho g/|\chi|=4\pi\times10^{-7}\times9780\times{{g|2}}/1.7\times10^{-4}\approx{{lbi|0}}$ T²/m.
:::

::: esercizio The block under the drone [medio]
A block of magnetised crust behaves like a dipole of moment $5.0\times10^{12}$ A·m². What is its field along the axis 10 km from the centre?
>>> soluzione
$B=\mu_0m/(2\pi r^3)=2\times10^{-7}\times5.0\times10^{12}/(1.0\times10^4)^3=1.0\times10^{-6}$ T, that is 1.0 μT.
:::

::: esercizio The memory of haematite [medio]
In the crust the temperature grows by 20 °C per kilometre starting from the surface, at {{Tc|0}} °C. Down to what depth can haematite, with a Curie temperature of 677 °C, preserve magnetisation?
>>> soluzione
$(677-({{Tc|0}}))/20\approx{{zh|0}}$ km.
:::

## Advanced level {#avanzato}

::: esercizio Weiss’s field for nickel [avanzato]
Nickel has a Curie temperature of 627 K. Estimate the equivalent molecular field $kT_C/\mu_B$ and compare it with the 0.3 T field that an atom produces on its neighbour.
>>> soluzione
$1.38\times10^{-23}\times627/9.27\times10^{-24}\approx930$ T, about three thousand times more than the real magnetic field: the alignment comes from the exchange interaction.
:::

::: esercizio The refrigerator of the observatory [avanzato]
An ideal paramagnetic salt is at 1.0 K in a field of 2.0 T. Down to what field must one go, after insulating it, to bring it to 20 mK?
>>> soluzione
With $B/T$ constant, $B_f=2.0\times0.020/1.0=0.040$ T.
:::

::: esercizio The field of an ancient lava [avanzato]
Heated to 820 K, a sample loses a magnetisation of $3.6\times10^{-3}$ A/m; cooled from that temperature in a laboratory field of 25 μT, it regains $2.0\times10^{-3}$ A/m of it. What ancient field does this give, and how does it compare with the Earth’s present field?
>>> soluzione
$25\times3.6/2.0=45$ μT, within the range of the Earth’s present field at the ground, between 25 and 65 μT.
:::

::: esercizio The smallest grain that remembers [avanzato]
A cubic grain has $K=2\times10^4$ J/m³. For its magnetisation to stay stable for billions of years, the barrier $KV$ must be at least 60 times $kT$. How long must its side be, at the average temperature of the planet?
>>> soluzione
$V=60kT/K=60\times1.38\times10^{-23}\times{{T|0}}/2\times10^4$, and the side is $V^{1/3}\approx{{lsp|0}}$ nm.
:::

::: esercizio The displacement current of a wave [avanzato]
A radio wave of 100 MHz has an electric field with an amplitude of 0.10 V/m. What is the amplitude of the displacement current density $\varepsilon_0\,dE/dt$?
>>> soluzione
With $E=E_0\sin\omega t$, the amplitude is $\varepsilon_0\omega E_0=8.85\times10^{-12}\times2\pi\times10^8\times0.10\approx5.6\times10^{-4}$ A/m².
:::
