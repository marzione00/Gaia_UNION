---
id: m18
titolo: Interference and interferometer problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the fringes of the red laser to the ground that sinks under the mine, by way of the advancing mirror, the visor coating, the soap bubble, the coherence of the diode, the rover’s gyroscope, the steel bar, the baseline of the telescopes, the carriage of the delay line, the synthetic wave, the quarter of a fringe, the tilted film of oil, power against noise and the invar bar
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: superposition and phase; path difference; coherence; Young's experiment; intensity of the fringes; interference in thin films; antireflection layers and dielectric mirrors; Michelson interferometer; length measurements with light; astronomical interferometers
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraph “Exercises”; original problems written for this planet
c-dh: dayH
c-omu: 2*pi/(dayH*3600)*1e6
c-gy: 8*pi*2000*pi*0.04^2*(2*pi/(dayH*3600))/(1.55e-6*3e8)*1e6
c-vr: 200*(2*pi/(dayH*3600))*cos(30*pi/180)*1000
---
## The data {#dati}

The problems use the speed of light $c = 3.00 \times 10^{8}$ m/s, Planck’s constant $h = 6.63 \times 10^{-34}$ J·s and, where nothing else is stated, visible light of 550 nm. On {{pianeta}} the day lasts about {{dh|2}} hours, and the planet therefore rotates with an angular velocity of about {{omu|1}} microradians per second. Without an atmosphere light travels everywhere with an index equal to one, and optical paths in the open coincide with geometrical distances.

## How to check a result {#verifica}

Three checks unmask almost all the errors in these problems. The first concerns units: wavelengths in nanometres, thicknesses in nanometres, distances in metres, and the conversion has to be made before every product. The second concerns factors of two: in a reflection interferometer a mirror that moves by $x$ lengthens the path by $2x$, and in a thin film light crosses the thickness twice. The third concerns the inversions at reflections, to be counted one by one before writing the condition for reinforcement. An order of magnitude always helps: the fringes of two slits a few tenths of a millimetre apart, on a screen a few metres away, are a few millimetres apart.

## Basic level {#base}

::: esercizio The fringes of the red laser [base]
Two slits 0.30 mm apart, lit by a laser, produce on a screen 3.0 m away bright fringes 6.3 mm apart. What is the wavelength?
>>> soluzione
$\lambda = \Delta y\, d/L = 6.3 \times 10^{-3} \times 0.30 \times 10^{-3}/3.0 = 6.3 \times 10^{-7}$ m, 630 nm.
:::

::: esercizio The advancing mirror [base]
In a Michelson interferometer lit with green light of 532 nm, 400 fringes pass while a mirror is moving. How far has it moved?
>>> soluzione
Each fringe corresponds to $\lambda/2 = 266$ nm, so $400 \times 266 \approx 1.06 \times 10^{5}$ nm, about 106 µm.
:::

::: esercizio The visor coating [base]
What thickness must an antireflection coating of index 1.38 on the visor have in order to cancel the reflection of light of 600 nm?
>>> soluzione
$d = \lambda/(4n) = 600/(4 \times 1.38) \approx 109$ nm.
:::

::: esercizio The soap bubble [base]
A film of soapy water, of index 1.33 and 400 nm thick, is looked at from the front in white light. Which visible wavelengths does it reflect with the strongest reinforcement?
>>> soluzione
Between air and film there is a single inversion, so reinforcement requires $2nd = (m + 1/2)\lambda$. With $2nd = 1064$ nm we obtain 709 nm for $m = 1$ and 426 nm for $m = 2$: a dark red and a violet, which together give a purple hue.
:::

::: esercizio The coherence of the diode [base]
A yellow light-emitting diode emits around 590 nm with a band of 15 nm. Up to what path difference does it produce fringes?
>>> soluzione
$\ell_c \approx \lambda^2/\Delta\lambda = 590^2/15 \approx 2.3 \times 10^{4}$ nm, about 23 µm.
:::

## Intermediate level {#medio}

::: esercizio The rover’s gyroscope [medio]
A gyroscope smaller than the Mois one has 2000 turns of fibre on a cylinder 8 cm in diameter and uses light of 1550 nm. What phase difference does it measure, at rest and with its axis parallel to the axis of the planet?
>>> soluzione
The effective area is $2000 \times \pi \times 0.04^2 \approx 10$ m². With the angular velocity of the planet, $\Delta\varphi = 8\pi A\Omega/(\lambda c)$ is about {{gy|0}} microradians.
:::

::: esercizio The steel bar [medio]
A steel bar 150 mm long, with an expansion coefficient of $12 \times 10^{-6}$ per kelvin, goes from −60 °C to +90 °C as an arm of an interferometer with a laser of 633 nm. How many fringes pass?
>>> soluzione
$\Delta L = 12 \times 10^{-6} \times 0.150 \times 150 = 270$ µm and $N = 2\Delta L/\lambda = 540 \times 10^{-6}/633 \times 10^{-9} \approx 850$ fringes.
:::

::: esercizio The baseline of the telescopes [medio]
A star has an angular diameter of 2.0 thousandths of an arcsecond. What baseline makes the fringes disappear for the first time at 700 nm?
>>> soluzione
$\theta = 2.0 \times 10^{-3}/206{,}265 \approx 9.7 \times 10^{-9}$ rad, and $B = 1.22\,\lambda/\theta = 1.22 \times 7.0 \times 10^{-7}/9.7 \times 10^{-9} \approx 88$ m.
:::

::: esercizio The carriage of the delay line [medio]
Two telescopes are 200 m apart. A star that passes in the plane of the two telescopes is 30° from the vertical and moves because of the rotation of the planet. At what speed must the carriage that compensates for the path difference move?
>>> soluzione
The path difference is $B\sin\theta$, and it changes at the rate $B\cos\theta\,\Omega$. With the angular velocity of the planet we obtain about {{vr|0}} millimetres per second, and the carriage has to keep to this speed with an error of a few nanometres.
:::

::: esercizio The synthetic wave [medio]
Two lasers work at 632.8 nm and at 633.0 nm. What synthetic wavelength do they produce, and why is it useful?
>>> soluzione
$\Lambda = 632.8 \times 633.0/0.2 \approx 2.0 \times 10^{6}$ nm, about 2 mm. It makes it possible to establish the whole number of fringes for distances already known to the millimetre, without counting them all.
:::

## Advanced level {#avanzato}

::: esercizio The quarter of a fringe [avanzato]
Two coherent waves of equal intensity $I_0$ overlap with a path difference of a quarter of a wavelength. What is the resulting intensity, compared with the maximum?
>>> soluzione
$I = 4I_0\cos^2(\Delta\varphi/2)$ with $\Delta\varphi = \pi/2$, so $I = 4I_0 \times 0.5 = 2I_0$, half the maximum $4I_0$ and equal to the sum of the two separate intensities.
:::

::: esercizio The tilted film of oil [avanzato]
A film of oil of index 1.45 floats on the water of a greenhouse tank, of index 1.33. Looked at from the front, it appears green through the reinforcement of 550 nm at the first order. How thick is it, and what colour does it reinforce when looked at with an incidence of 45°?
>>> soluzione
There is a single inversion, at the upper face, so $2nd = \lambda/2$ and $d = 550/(4 \times 1.45) \approx 95$ nm. At 45° $\sin\theta_t = 0.707/1.45 \approx 0.488$ and $\cos\theta_t \approx 0.873$, so $\lambda = 4nd\cos\theta_t \approx 480$ nm: the film appears blue.
:::

::: esercizio Power against noise [avanzato]
With 1 W of light of 1064 nm, in one millisecond, photon noise limits the measurable displacement of a mirror to about 1.2 fm. What power is needed to get down to 0.1 fm in the same time?
>>> soluzione
The smallest displacement goes as $1/\sqrt P$, so a factor $(1.2/0.1)^2 = 144$ in power is needed: about 140 W.
:::

::: esercizio The invar bar [avanzato]
Lunardi repeats his measurement with an invar bar of 200 mm, with coefficient $1.2 \times 10^{-6}$ per kelvin, from −40 °C to +80 °C and with the 632.8 nm laser. How many fringes does he count, and what relative error does one lost fringe introduce?
>>> soluzione
$\Delta L = 1.2 \times 10^{-6} \times 0.200 \times 120 \approx 28.8$ µm and $N = 2\Delta L/\lambda \approx 91$ fringes. One lost fringe is about 1.1% of the total, seven times more than with titanium: to measure materials that expand little, counters are needed that follow fractions of a fringe.
:::

::: esercizio The sinking ground [avanzato]
The radar of the Para probe, with waves of 10 cm, looked at the ground at an inclination of 35° to the vertical. Above the Duora mine the interferogram shows four fringes. If the ground has moved only vertically, by how much has it sunk?
>>> soluzione
Four fringes are $4 \times 5 = 20$ cm in the direction of the probe. A vertical displacement $h$ has in that direction the component $h\cos 35°$, so $h = 20/0.819 \approx 24$ cm.
:::
