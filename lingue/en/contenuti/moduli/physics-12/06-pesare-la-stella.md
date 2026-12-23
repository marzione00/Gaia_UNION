---
id: m06
titolo: Weighing the star
sottotitolo: Estimates made at the weather station, with few data and declared assumptions, of the mass of the star from the length of the year, of the mass of the planet from its gravity, of the mass of the air from the pressure and of the lifetime of the star from its luminosity
tipo: stima
livello: applica
minuti: 40
luogo: sito:stazione
concetti: law of universal gravitation; gravitational constant; surface gravity; gravitational field; mass and weight
fonti: Book of the galaxy, chapter “Gravitation”, paragraphs “The law of universal gravitation” and “Spherical bodies and gravity near the surface”; B. W. Carroll, D. A. Ostlie, An Introduction to Modern Astrophysics (Cambridge University Press, 2017), on the relation between the mass and the luminosity of stars
c-am: a*1.496e11/1e11
c-ts: year*86400/1e8
c-ms: 4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/1e30
c-mo: 4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/1.989e30
c-mp: g*(R*1000)^2/6.6743e-11/1e24
c-ma: pPa*4*pi*(R*1000)^2/g/1e18
c-ml: (4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/1.989e30)^4
c-vt: (4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/1.989e30)/Lstar*10
c-rb: a*1.496e11*(g*(R*1000)^2/6.6743e-11)/(4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2))/1000
c-vb: 2*pi*a*1.496e11*(g*(R*1000)^2/6.6743e-11)/(4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2))/(year*86400)*100
c-rs: 4*pi^2*(a*1.496e11)^3/(6.6743e-11*(year*86400)^2)/(g*(R*1000)^2/6.6743e-11)/1e6
---
## The station’s question {#domanda}

The weather station on the eastern island of {{colonia}} measures wind, pressure and temperature, but the person in charge has a weakness for astronomy, and every year, when the star returns to the same position with respect to the constellations, organises an evening with Bao Tran. This year Mateus Ribeiro proposes a game: weighing everything that can be weighed with the data hanging on the wall of the station, the length of the year, the distance from the star, the gravity, the radius of the planet and the pressure at the ground. The estimates have to be made with rounded numbers and with the assumptions written beside them.

## The star {#stella}

The planet goes round the star on an almost circular orbit, and the force that keeps it in orbit is the attraction of the star. Setting the gravitational force equal to the centripetal force needed for a circular orbit of radius $a$ and period $T$,

$$ \frac{G M_\star m}{a^2} = m\, \frac{4\pi^2 a}{T^2} \quad\Longrightarrow\quad M_\star = \frac{4\pi^2 a^3}{G T^2} . $$

The mass of the planet cancels: to weigh the star it is enough to know how far away it is and how long the year lasts. The distance, about {{am|2}} × 10¹¹ m, is known from the measurements of the ship; the year lasts about {{ts|2}} × 10⁸ s. The mass of the star turns out to be about {{ms|2}} × 10³⁰ kg, about {{mo|2}} times that of the Sun. The assumptions are two: the orbit is circular, and the mass of the planet is negligible compared with that of the star. Both are good, and the estimate holds to within a few percentage points.

## The planet {#pianeta}

To weigh the planet, Mateus uses the field at the surface: $g = GM/R^2$, and so $M = gR^2/G$. With the measured field and the known radius, the mass of the planet is about {{mp|2}} × 10²⁴ kg. The star weighs about {{rs|2}} million times as much as the planet. Bao observes that this estimate requires the constant $G$, and that before Cavendish measured it only the ratios between the masses of celestial bodies could be known, without their value in kilograms: for this reason Cavendish’s experiment was called “weighing the Earth”.

## The star that moves {#oscilla}

Mateus asks whether the planet also attracts the star. Certainly, answers Bao: by the third law, with the same force. Star and planet both go round their common centre of mass, and the star describes a small circle whose radius is to the distance of the planet as the mass of the planet is to that of the star. For the colony’s planet, the small circle has a radius of about {{rb|0}} km, a trifle compared with the size of the star, covered in a year at a velocity of about {{vb|1}} centimetres per second. It is with oscillations of this kind, measured in the spectrum of the light of stars, that astronomers on Earth have discovered many planets of other stars: Jupiter makes the Sun swing at about twelve metres per second, the Earth at about nine centimetres per second. A distant astronomer observing the planet’s star would struggle to discover the colony.

## The air {#aria}

Then it is the turn of the atmosphere. The pressure at the ground is the weight of the column of air above every square metre. Multiplying it by the surface of the planet, $4\pi R^2$, we obtain the weight of all the air; dividing by $g$, its mass. With a pressure of about {{pBar|2}} bar, the mass of the atmosphere turns out to be about {{ma|2}} × 10¹⁸ kg, about a third of that of the Earth’s atmosphere, which is about $5 \times 10^{18}$ kg. The assumption is that the field is the same at all the heights where there is air, and it is good because almost all the mass of the atmosphere is in the first thirty kilometres, a small fraction of the radius. The person in charge of the station is satisfied: the air measured there every day has been weighed.

## The life of the star {#vita}

The last estimate is the boldest. For stars that, like the Sun, burn hydrogen in their core, the luminosity grows very rapidly with the mass: roughly with the fourth power. A star of about {{mo|2}} solar masses should be about {{ml|1}} times as luminous as the Sun; the measurements of the ship give about {{Lstar|1}}, a reasonable agreement for so rough a rule. The lifetime of a star is proportional to the fuel that it possesses, that is to its mass, divided by the rate at which it consumes it, that is its luminosity. The Sun has a lifetime of about ten billion years; the planet’s star, with a mass {{mo|2}} times as great and a luminosity {{Lstar|1}} times as great, should live for about {{vt|0}} billion years.

Bao warns that the last number is the most uncertain of the evening: the relation between mass and luminosity changes with the type of star, and the fraction of the fuel that is actually burned is not the same for all stars. But the order of magnitude is instructive. A star larger than the Sun lives less long, and a planet going round it has had less time to evolve.

## What stays outside {#fuori}

Bao ends the evening with the estimates that the station’s data do not allow. The mass of the moon, for example: to weigh it, a body going round it would be needed, or the measurement of how much the moon makes the planet swing around their common centre of mass in the course of a month. The ship has a figure of this kind in its archives, but Bao prefers the colony to measure it by itself, with the tides of the strait and with a satellite that one day, perhaps, will go round it. The mass of the islands too escapes any direct estimate: it can be obtained only with Lucía’s gravity maps, one station at a time. Mateus notes that gravitation weighs with ease bodies that are distant and large, provided they have something orbiting around them, and with difficulty those that are near and small.

## The uncertainties {#incertezze}

In Mateus’s notebook the evening closes with a table of the uncertainties. The mass of the star depends on the cube of the distance and on the square of the period: an error of one per cent on the distance gives an error of three per cent on the mass. The mass of the planet depends on the square of the radius and on the constant $G$, known with an uncertainty of a few parts in a hundred thousand. The mass of the air depends on the average pressure, which changes with the weather by a few percentage points. The lifetime of the star, finally, is reliable at most to within a factor of two.

## Check questions {#controllo}

::: esercizio Twice the distance [base]
If a planet went round the same star at twice the distance, how long would its year last?
>>> soluzione
$T^2$ is proportional to $a^3$: the period would grow $2^{3/2} \approx 2.8$ times.
:::

::: esercizio The Sun [medio]
With the distance of the Earth from the Sun, $1.496 \times 10^{11}$ m, and the length of the year, $3.156 \times 10^7$ s, work out the mass of the Sun.
>>> soluzione
$M = 4\pi^2 a^3/(G T^2) \approx 4\pi^2 \times 3.35 \times 10^{33}/(6.67 \times 10^{-11} \times 9.96 \times 10^{14}) \approx 2.0 \times 10^{30}$ kg.
:::

::: esercizio The Earth’s air [medio]
With a pressure at the ground of 101,300 Pa, a radius of 6371 km and a field of 9.81 m/s², estimate the mass of the Earth’s atmosphere.
>>> soluzione
$M = p \cdot 4\pi R^2/g \approx 101{,}300 \times 5.10 \times 10^{14}/9.81 \approx 5.3 \times 10^{18}$ kg.
:::
