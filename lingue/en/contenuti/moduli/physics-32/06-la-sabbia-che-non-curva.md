---
id: m06
titolo: The sand that does not bend
sottotitolo: Estimate made on the barchans of Dacor, where the wind raises grains of sand charged with electricity, to compare by orders of magnitude the magnetic force with weight and with the electric force, understand why in the dense air of the planet electrons cannot complete a turn around the field and find the altitude at which the field begins to guide charges
tipo: stima
livello: applica
minuti: 35
luogo: raro:barcane
concetti: Lorentz force; cyclotron frequency; Larmor radius; auroras and cosmic rays
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “The magnetic field and the Lorentz force”, “Circular motion: radius and cyclotron frequency” and “Aurorae”; for the charge of the grains, the measurements by Schmidt, Schmidt and Dent on moving sand, published in 1998
c-am: 6e-5*3*4.2e-5/g*1e10
c-ae: 6e-5*1.6e5/g
c-nn: pPa/(1.381e-23*T)/1e26
c-nu: nn*1e26*1e-19*1.1e5/1e12
c-hh: 1.381e-23*T/(30*1.661e-27*g)/1000
c-zz: hh*ln(nu*1e12/7.4e6)
---
## The crescent dunes {#barcane}

The barchans of Dacor are isolated crescent-shaped dunes, with their horns pointing in the direction of the wind, that advance by a few metres every year over a plain of rock to the west of {{colonia}}. Ginevra Montaldi and Leandro Bassetti arrive there on an afternoon of stiff wind. On the crest of the nearest dune the sand runs in a low veil, in leaps of a few centimetres. Ginevra rests a small electric field meter on the sand and the instrument shows values of tens of thousands of volts per metre: the grains, as they rub and strike one another, become charged, and the cloud of sand becomes a cloud of moving charges. Leandro asks whether the planet’s magnetic field curves those grains as it curves the electrons of the tube. Ginevra suggests that he answer with an estimate.

## The charged grain {#granello}

Measurements on dunes on Earth, made with moving sand a few centimetres above the ground, have found a mean charge of about 60 microcoulombs for every kilogram of sand. Leandro takes this value for the Dacor grains and a velocity of 3 metres per second, perpendicular to the field of 42 microteslas. The magnetic acceleration is

$$a_B = \frac{q}{m}vB \approx 6\times10^{-5}\times3\times4.2\times10^{-5} \approx 7.6\times10^{-9}\ \text{m/s}^2.$$

Compared with the gravity of {{g|2}} metres per second squared, it is about {{am|1}} ten-billionths of it. A grain in flight for half a second would be deflected by the field by about a billionth of a metre, the size of a few atoms. The answer to Leandro’s question is clear-cut: the planet’s magnetic field has no appreciable effect on the sand.

## The electric force {#elettrica}

The electric field that the grains themselves produce near the surface is another matter. In the measurements on Earth it exceeded 160 thousand volts per metre less than two centimetres above the ground. With these values the electric acceleration is

$$a_E = \frac{q}{m}E \approx 6\times10^{-5}\times1.6\times10^{5} \approx 9.6\ \text{m/s}^2,$$

about {{ae|1}} times the planet’s gravity. Leandro did not expect so large a number. Ginevra confirms that it is a known result: in strong winds the electric force on flying sand is comparable with the weight, and changes the height and length of the leaps. The ratio of magnetic force to electric force on the same charge is $vB/E$, and with a velocity of a few metres per second the magnetic force lags behind by about nine orders of magnitude. For the magnetic field to count as much as the electric field, the charge has to move at the velocity $E/B$, that of Thomson’s selector.

## The electron in dense air {#elettrone}

Ginevra changes particle. A free electron in the planet’s air has an extremely high cyclotron frequency, about 7.4 million radians per second in the field of 42 microteslas, and might seem a good candidate for being guided by the field. One has to ask, though, how often it strikes molecules. At a pressure of four bar and a temperature of {{Tc|0}} degrees, the air contains about {{nn|2}} × 10²⁶ molecules per cubic metre. With a collision cross-section of about $10^{-19}$ square metres and a thermal velocity of about $1.1\times10^{5}$ metres per second, the electron strikes a molecule about {{nu|1}} × 10¹² times a second. Between one collision and the next, its motion around the field covers an angle of a few millionths of a radian. Leandro concludes that, at the ground, the magnetic field is irrelevant for electrons too: the next collision comes long before the trajectory can bend.

## Where the air thins {#quota}

Higher up, the density of the air falls, and with it the frequency of the collisions. The field begins to guide electrons when the collision frequency goes down to the cyclotron frequency, that is when the density is about a hundred and fifty thousand times less than at the ground. In an atmosphere at constant temperature the density falls by a factor $e$ every scale height, $H = kT/(\bar m g)$. With a mean mass of 30 atomic mass units, a reasonable estimate for an air of nitrogen with a little carbon dioxide, the scale height is about {{hh|1}} kilometres, and the altitude sought about {{zz|0}} kilometres. The estimate is rough, because the temperature of the air changes with altitude and so does its composition. The result, though, points precisely to the region in which aurorae light up: above a hundred kilometres or so electrons turn around the field and follow it, below they are dragged along by collisions.

## The cosmic ray {#cosmico}

To finish, Ginevra proposes the opposite extreme. A cosmic-ray proton with a kinetic energy of 10 gigaelectronvolts has a momentum of about 10.9 gigaelectronvolts divided by the speed of light. In the field of 42 microteslas its Larmor radius is

$$r = \frac{pc}{ecB} \approx \frac{1.09\times10^{10}}{3.0\times10^{8}\times4.2\times10^{-5}}\ \text{m} \approx 870\ \text{km},$$

about a sixth of the radius of the planet. The field curves the trajectory appreciably, without managing to hold the proton. Between the grain of sand, which the field ignores, and the cosmic ray, which the field has trouble deflecting, stand the particles that the field dominates: the slow electrons and protons of space, where no collision disturbs them.

## What the estimates teach {#bilancio}

Leandro gathers the estimates into a line in his notebook. The magnetic force counts when the specific charge $q/m$ is large, the velocity high and collisions rare. Sand has a specific charge millions of billions of times smaller than that of the electron and moves slowly: for it the electric force counts. The electron in dense air collides too often. In the upper atmosphere and in space, where collisions are rare, the magnetic field guides charges. Ginevra adds that an estimate does not replace a measurement, and that the numbers for the sand come from dunes on Earth: on the barchans of Dacor they would have to be measured.

## Check questions {#controllo}

::: esercizio The grain in flight [base]
A grain with a specific charge of 60 µC/kg flies at 3.0 m/s perpendicularly to the field of 42 µT. What is its magnetic acceleration?
>>> soluzione
$a_B = 6.0\times10^{-5}\times3.0\times4.2\times10^{-5} \approx 7.6\times10^{-9}$ m/s².
:::

::: esercizio The velocity of parity [medio]
At what velocity would the magnetic force on a charged grain equal the electric force of a field of 160 kV/m, with the magnetic field of 42 µT?
>>> soluzione
We need $v = E/B = 1.6\times10^{5}/4.2\times10^{-5} \approx 3.8\times10^{9}$ m/s, more than the speed of light: for sand the magnetic force always stays much smaller than the electric one.
:::

::: esercizio The angle between two collisions [avanzato]
With a cyclotron frequency of $7.4\times10^{6}$ rad/s and $1.1\times10^{12}$ collisions per second, what angle does an electron cover on average around the field between two collisions? At what altitude, with a scale height of 9 km, does this angle reach one radian?
>>> soluzione
The angle is $7.4\times10^{6}/1.1\times10^{12} \approx 6.7\times10^{-6}$ rad. It reaches one radian when the collisions decrease by about $1.5\times10^{5}$ times, that is after $\ln(1.5\times10^{5}) \approx 11.9$ scale heights, about 107 km.
:::
