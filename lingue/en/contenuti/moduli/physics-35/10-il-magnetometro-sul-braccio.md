---
id: m10
titolo: The magnetometer on the arm
sottotitolo: Instrument recovered from the fallen probe, a fluxgate magnetometer mounted at the tip of a four-metre arm, to understand how a core of magnetically soft material, driven back and forth along its hysteresis loop, measures fields of one nanotesla and why on probes the sensor always stands far from the body of the craft
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: ferromagnetism and domains; hysteresis and Curie temperature; fossil magnetism of planets
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, paragraphs “Ferromagnetism, domains and hysteresis” and “The fossil magnetism of Mars and of the Moon”; for the history of the instrument, the survey published in Physics Today in 2008 on the measurement of the Earth’s field
---
## The wreck of Arsol {#arsol}

The Arsol probe was sent into orbit around the planet before {{colonia}} was founded, to map its surface, and fell when its fuel ran out. The remains are scattered over a slope south of the plateau: a crushed central body, two torn solar panels and, a few metres away, a carbon-fibre arm four metres long, bent but whole. At the tip of the arm there is a cylinder the size of a fist. Costanza Scalzi recognises it: it is a fluxgate magnetometer, the instrument with which the probe measured the field of the rocks from orbit, and she wants to try to put it back into operation for her drone.

## A soft core {#nucleo}

In the laboratory of the Isri outpost, Costanza opens the cylinder with Gioele Albertini. Inside there are three identical sensors, mounted at right angles to measure the three components of the field. Each is a thin ring of an iron-nickel alloy, wrapped by two coils: an excitation coil, which runs around the ring like the icing on a doughnut, and a reading coil, wound around the whole ring.

The alloy is a magnetically **soft** material. Its hysteresis loop is extremely narrow: the domains orient themselves in very small fields, saturate at a few tenths of a millitesla and lose their magnetisation almost entirely as soon as the field drops. It is the opposite of a permanent magnet, and this is precisely what suits it to the instrument.

## How it works {#funziona}

The excitation coil carries an alternating current of a few kilohertz, strong enough to bring the ring to saturation twice in every period, once in one direction and once in the other. The two halves of the ring are magnetised in opposite directions with respect to the reading coil, which embraces them both, and without an external field their contributions cancel out: the reading coil stays silent.

An external field along the axis of the reading coil breaks the symmetry. In one half of the ring it adds to the excitation field, in the other it subtracts, and the two halves reach saturation at slightly different instants. The total flux through the reading coil no longer cancels, and it changes twice in every period of the excitation. A voltage appears in the coil at twice the excitation frequency, with an amplitude proportional to the external field and a sign that shows its direction. The name of the instrument, fluxgate, recalls precisely this gate that the saturated core opens and closes to the flux.

In modern instruments a third coil produces a field that cancels the external one, and the electronics adjusts its current until the signal at twice the frequency disappears: the current required measures the field. A good fluxgate magnetometer measures fields from a few tenths of a nanotesla up to about one millitesla.

## A short history {#storia}

The first sensor of this type was described in 1936 by Hans Aschenbrenner and Georg Goubau, who used a ring made of a bundle of thin soft-iron wire and reached a resolution better than one nanotesla. During the Second World War similar instruments, mounted on aircraft, were used to look for submerged submarines, whose steel hulls distort the Earth’s field; after the war the same instruments passed to geophysicists, to map the rocks from the air and from the sea. In 1958 a fluxgate magnetometer built by Shmaia Dolginov flew on the Soviet satellite Sputnik 3. Since then almost every probe that studies magnetic fields has carried one.

## Far from the body {#braccio}

Gioele asks why the sensor stands at the tip of such a long arm. Costanza answers with the law that describes the field of a small source. The body of a probe contains motors, relays, batteries, pieces of steel and circuits, which together behave like a weak magnetic dipole. The field of a dipole of moment $m$, along its axis, is

$$B=\frac{\mu_0}{2\pi}\,\frac{m}{r^3},$$

and falls with the cube of the distance. When the length of the arm is doubled the disturbance drops eightfold. Many probes mount two sensors on the same arm, one halfway and one at the tip: the external field is the same for both, while the disturbance of the probe is eight times stronger on the inner one, and the comparison of the two readings makes it possible to subtract it.

Measurements from orbit have a limit. An anomaly of the crust a few kilometres wide, seen from an altitude of three hundred kilometres, merges with its neighbours, and the field it produces is thousands of times weaker than on the ground. This is why the maps of Arsol show only the great magnetic provinces of the planet, and Costanza’s drone, a hundred metres above the ground, sees the details that the probe missed.

## Another way of measuring {#protoni}

In the Isri laboratory there is also a second instrument, simpler and slower, which Costanza uses to check the fluxgate magnetometer: a bottle of kerosene wrapped by a coil. The hydrogen nuclei of the liquid, that is the protons, have a magnetic moment of their own. A current in the coil aligns them for a few seconds; when the current is switched off, the moments turn around the external field with a frequency proportional to the field, 42.58 megahertz per tesla, and induce in the coil a signal that slowly dies away. In an Earth field of 50 microtesla the frequency is about 2100 hertz; on the plateau, with a little more than one microtesla, it drops to about fifty hertz. Measuring a frequency is easy and precise, and the instrument gives the magnitude of the field without any need for calibration, because the constant of proportionality depends only on the proton. The fluxgate magnetometer, in return, also gives the direction and measures a hundred times a second.

## The core and the cold {#freddo}

Before mounting it on the drone, Costanza tests the sensor in a cold chamber at {{Tc|0}} degrees, the average temperature of the plateau. The core is extremely far from its Curie temperature, which for these alloys is above four hundred degrees, and its loop stays narrow. The zero of the instrument, however, shifts a little, because the dimensions of the ring and the resistance of the coils vary with temperature. Costanza measures the shift of the zero at different temperatures and notes it in a correction table; then she calibrates the three components by rotating the sensor in a known field, produced by a large coil in the laboratory. After twenty years on the slope, the magnetometer of Arsol is measuring again.

## Check questions {#controllo}

::: esercizio The longer arm [base]
The magnetic disturbance of a probe behaves like a dipole. By how many times is it reduced on going from a sensor at 1 m to one at 4 m from the body?
>>> soluzione
The field of a dipole falls as $1/r^3$: the disturbance is reduced $4^3=64$ times.
:::

::: esercizio The disturbance at the tip of the arm [medio]
The body of a probe has a magnetic moment of 0.50 A·m². What is its field along the axis, at a distance of 4.0 m?
>>> soluzione
$B=\mu_0m/(2\pi r^3)=2\times10^{-7}\times0.50/64\approx1.6\times10^{-9}$ T, that is about 1.6 nT.
:::

::: esercizio The two sensors [avanzato]
A sensor at 2.0 m from the body of the probe measures 120 nT, one at 4.0 m, on the same straight line, 106 nT. Assuming that the disturbance of the probe falls as $1/r^3$, what is the external field?
>>> soluzione
Let $x$ be the disturbance at 4 m; at 2 m it is $8x$: $120=B_0+8x$ and $106=B_0+x$. Subtracting, $7x=14$ nT and $x=2$ nT, so $B_0=104$ nT.
:::
