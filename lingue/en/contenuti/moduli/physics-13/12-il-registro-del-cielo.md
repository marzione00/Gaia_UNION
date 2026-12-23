---
id: m12
titolo: The register of the sky
sottotitolo: At the marker of the first expedition, which carries the value of g measured with a pendulum, the base’s astronomer compares that number with the periods and the radii of six objects in orbit, obtains the constant of Kepler’s third law, finds the object that violates it and weighs the planet
tipo: dati
livello: applica
minuti: 40
luogo: minore:cippo
concetti: Kepler's third law; orbital period; elliptic, parabolic and hyperbolic orbits; synchronous orbit; low orbits; circular orbital velocity
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “Kepler’s three laws” and “Artificial satellites and space missions”; the measurements are invented, built for the exercise from the planet’s data
c-r1: R+100
c-t1: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))/60*1.0004
c-r2: R+800
c-t2: 2*pi*sqrt(((R+800)*1000)^3/(g*(R*1000)^2))/60*0.9996
c-r3: R+5000
c-t3: 2*pi*sqrt(((R+5000)*1000)^3/(g*(R*1000)^2))/3600*1.0002
c-r4: R+20000
c-t4: 2*pi*sqrt(((R+20000)*1000)^3/(g*(R*1000)^2))/3600*0.9998
c-r5: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-t5: dayH*1.0001
c-rf: R+12000
c-pf: R+300
c-af: R+6150
c-tf: 2*pi*sqrt(((R+6150)*1000)^3/(g*(R*1000)^2))/3600
c-k1: 4*pi^2*((R+100)*1000)^3/(t1*60)^2/1e14
c-k4: 4*pi^2*((R+20000)*1000)^3/(t4*3600)^2/1e14
c-kf: 4*pi^2*((R+12000)*1000)^3/(tf*3600)^2/1e14
c-gm: g*(R*1000)^2/1e14
c-mm: g*(R*1000)^2/6.674e-11/1e24
c-rho: g*(R*1000)^2/6.674e-11/(4/3*pi*(R*1000)^3)
c-gr: g*(R*1000)^2/(R*1000)^2
---
## The marker {#cippo}

On the upland to the south of {{colonia}} there is a marker of dry stones, more than a metre tall, with the plaque of the first crew to come down onto the planet. Beside the names, the plaque carries a measurement: here the crew set swinging a pendulum one metre long, timed its period and obtained the gravity of the place, {{g|2}} metres per second squared. Adaeze Okafor brings the colony’s students here once a year, and this year she has also brought a sheet of paper: the register of the tracking aerial, with the radii and the periods of six objects that go round the planet. The question that she puts to Dmitri Volkov is simple: do the sky and the pendulum tell of the same planet?

## The table {#tabella}

The distances are measured from the centre of the planet. For the first five objects the orbits are almost circular and the table gives the radius; for the sixth, a fragment of the shuttle that crashed in the founding years, the register gives the maximum distance. The periods are obtained by tracking with the aerial and contain small measurement errors.

| object | distance from the centre (km) | period |
|:---|---:|---:|
| orbital station | {{r1|0}} | {{t1|2}} min |
| mapping satellite | {{r2|0}} | {{t2|2}} min |
| navigation satellite | {{r3|0}} | {{t3|3}} h |
| relay satellite | {{r4|0}} | {{t4|3}} h |
| synchronous satellite | {{r5|0}} | {{t5|3}} h |
| shuttle fragment | {{rf|0}} (maximum) | {{tf|3}} h |

## The method {#metodo}

Kepler’s third law, in the form that Newton gave it, links the period $T$ and the radius $r$ of a circular orbit to the mass of the central body:

$$\frac{r^3}{T^2} = \frac{GM}{4\pi^2}.$$

The ratio on the left, then, depends only on the planet. If $4\pi^2 r^3/T^2$ is calculated for each object, with the radius in metres and the period in seconds, the same number should always be obtained, the planet’s gravitational parameter $GM$. Dmitri begins with the orbital station: with $r = {{r1|0}}$ km and $T = {{t1|2}}$ minutes, he finds $GM \approx {{k1|3}} \times 10^{14}$ m³/s². For the relay satellite, at a distance four times as great and with a period of many hours, he finds $GM \approx {{k4|3}} \times 10^{14}$ m³/s². The two values differ by about one thousandth, as is to be expected from the errors in the periods.

A more visible way of carrying out the same check is a graph. If the logarithms of the radii are plotted on the horizontal axis and the logarithms of the periods on the vertical axis, the points of a system that obeys the third law lie on a straight line of slope 3/2: a radius ten times as great gives a period about thirty-two times as great. On the logarithmic graph paper that Adaeze has brought, the first five points lie on the line to within less than the thickness of the pencil.

## The row that does not add up {#riga}

The sixth point falls off the line, shifted to the right. If Dmitri uses the maximum distance of the fragment as the radius, he finds $GM \approx {{kf|2}} \times 10^{14}$ m³/s², a value much higher than the others. The planet is the same, and so the error lies in the number used. The fragment follows an ellipse, and the third law holds for ellipses on condition that the radius is replaced with the semi-major axis, the mean of the minimum distance and the maximum distance from the centre. In a note in the margin the register also gives the minimum distance of the fragment: {{pf|0}} km. The semi-major axis is

$$a = \frac{ {{pf|0}} + {{rf|0}} }{2} \approx {{af|0}}\ \text{km},$$

and with this value the sixth point returns to the line. The row that looked like an error of the instrument contained an extra piece of information: the orbit of the fragment is very elongated, with a maximum distance almost three times the minimum, and Kepler’s law reveals it by itself, before we have even looked at the note.

## From the sky to the pendulum {#pendolo}

Averaging the five values of the circular orbits, Dmitri obtains $GM \approx {{gm|3}} \times 10^{14}$ m³/s². With the constant of universal gravitation, $G = 6.674 \times 10^{-11}$ N m²/kg², the mass of the planet turns out to be

$$M = \frac{GM}{G} \approx {{mm|2}} \times 10^{24}\ \text{kg},$$

and dividing by the volume of a sphere of radius {{R|0}} km the mean density is about {{rho|0}} kg/m³, that of a planet of rock with an iron core.

Adaeze’s question remains. The pendulum of the marker measures the gravity at the surface, $g = GM/R^2$. If Dmitri divides the value of $GM$ obtained from the satellites by the square of the radius of the planet, he gets {{gr|2}} m/s², the same number engraved on the plaque. A pendulum one metre long, timed by a crew that had just stepped out of a spaceship, and an aerial that tracks six objects up to tens of thousands of kilometres away give the same value, because they measure the same quantity: the attraction of the mass of the planet, at different distances. This coincidence is the content of the law of universal gravitation, the same that Newton checked by comparing the acceleration of the Moon with that of a falling stone.

## Weighing a celestial body with a satellite {#pesare}

Dmitri’s method is the most precise way that astronomy knows of weighing a celestial body: it is enough for something to go round it. Newton was the first to apply it, to the satellites of Jupiter and of Saturn, and derived from it the masses of the two planets in relation to that of the Sun. For bodies without moons the task remains much harder, and their mass is estimated from the perturbations that they exert on other bodies or on the probes that skim past them.

Two episodes of the twentieth century show how much a moon is worth. Until 1978 the mass of Pluto was known only very uncertainly; in that year James Christy, at the United States Naval Observatory, discovered the satellite Charon on some photographic plates, and from the period and the distance of its orbit it was found that Pluto has a mass of just two thousandths of that of the Earth, much smaller than had been thought. In 1993 the Galileo probe flew past the asteroid Ida and photographed a tiny satellite of it, Dactyl, recognised in the images at the beginning of 1994: its orbit made it possible to estimate the density of Ida, about 2.6 grams per cubic centimetre, that of a compact rock. A pebble a kilometre and a half across was enough to weigh an asteroid about sixty kilometres long.

## Check questions {#controllo}

::: esercizio The slope of the line [base]
Two satellites have orbital radii in the ratio 4 to 1. What is the ratio between their periods?
>>> soluzione
The period grows as the power 3/2 of the radius: $4^{3/2} = 8$. The more distant satellite takes eight times as long to complete a turn.
:::

::: esercizio The error on a period [medio]
If the period of a satellite is measured with a relative error of 0.04%, what relative error is made on the value of $GM$ obtained from the third law?
>>> soluzione
$GM$ is proportional to $1/T^2$, and the relative error doubles: about 0.08%.
:::

::: esercizio A satellite halfway [medio]
What period would a satellite have on a circular orbit with a radius equal to the semi-major axis of the fragment?
>>> soluzione
The same period as the fragment, about {{tf|2}} hours: by the third law, the period depends only on the semi-major axis, however elongated the ellipse.
:::

::: esercizio A moon for weighing [medio]
A natural satellite goes round an asteroid on a circular orbit 100 km in radius in 20 days. What is the mass of the asteroid?
>>> soluzione
$M = 4\pi^2 r^3/(G T^2) = 39.5 \times 10^{15}/(6.674 \times 10^{-11} \times (1.728 \times 10^6)^2) \approx 2 \times 10^{14}$ kg, that of a rocky asteroid of five or six kilometres.
:::
