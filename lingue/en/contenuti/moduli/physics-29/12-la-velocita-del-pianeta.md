---
id: m12
titolo: The velocity of the planet
sottotitolo: Data from the log kept at the camp of the first expedition, which for more than three years measured with a spectrograph the radial velocity of a distant star close to the plane of the orbit, and an analysis that obtains from the oscillations of that velocity the speed of the planet along its orbit, the radius of the orbit and the mass of the star around which the planet goes
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: spectrographs and radial velocities; resolving power of a grating; diffraction gratings
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraph “Spectrographs and radial velocities”; for the measurement of Earth’s orbital velocity from radial velocities, the citation for the gold medal of the Royal Astronomical Society in 1910; the data of the log and the name of the person who kept it are invented
c-kk: 2*pi*a*1.496e11/(year*86400)/1000
c-aa: 19.75e3*year*86400/(2*pi)/1.496e11
c-ms: (19.75e3*year*86400/(2*pi)/1.496e11)^3/(year/365.25)^2
c-yy: year/365.25
---
## The log of the star {#registro}

At the camp of the first expedition, in a module that served as an observatory, {{colonia}} has found the log of Corinna Rinaldini, the expedition’s astronomer. For more than three Earth years, one night about every five months, Rinaldini had pointed the expedition’s small spectrograph at a distant star, chosen because it lies almost exactly in the plane of the planet’s orbit, and had measured its radial velocity by comparing its lines with those of a reference lamp. The aim was to measure the motion of the planet itself. The distant star has a constant velocity of its own; the planet, as it goes round its star, now runs towards it, now moves away, and the measured velocity oscillates with the rhythm of the planet’s year, which lasts about {{yy|2}} Earth years.

## The data {#dati}

The log gives the velocities already corrected for the rotation of the planet, which adds a few hundred metres per second every day. Rinaldini estimated the uncertainty of each measurement at about thirty metres per second. Positive velocities indicate that the star is moving away.

| Days from the start | Radial velocity (km/s) |
|---|---|
| 0 | 27.97 |
| 150 | 27.33 |
| 300 | 23.41 |
| 450 | 16.79 |
| 600 | 8.62 |
| 750 | 0.47 |
| 900 | −6.26 |
| 1050 | −10.43 |
| 1200 | −11.18 |

## The shape of the curve {#forma}

Ettore Valsecchi, to whom Iñaki Echeverría entrusts the analysis, plots the points against time. The velocity goes down smoothly from almost 28 kilometres per second to about −11, in the shape of a stretch of wave: flat at the beginning, steep in the middle, flat again at the end. It is the sign of a circular motion seen edge-on. If the planet travels along its orbit with speed $v$ and the distant star lies in the plane of the orbit, the component of the planet’s velocity towards the star varies as $v\cos(2\pi t/P)$, where $P$ is the period of the orbit. To the star’s own velocity, which is constant, a sinusoid of amplitude $v$ is therefore added.

The measurements cover a little more than half of the planet’s year, enough to see a maximum near the beginning and a minimum near the end.

## The amplitude and the star’s own velocity {#ampiezza}

The simplest method takes the highest and the lowest value in the table. Half their sum gives the distant star’s own velocity, $(27.97 - 11.18)/2 \approx 8.40$ kilometres per second, away from us. Half their difference gives the amplitude, $(27.97 + 11.18)/2 \approx 19.58$ kilometres per second. This value is a little too small, because the true maximum and minimum fall between two measurements. Iñaki shows Ettore how to fit to the nine points a sinusoid with the period of the year, known from the positions of the stars: the calculation finds the maximum fifty days after the start, an amplitude of $19.75 \pm 0.02$ kilometres per second and the same own velocity of 8.40. The residuals, the differences between the points and the curve, all lie within thirty metres per second, in agreement with the stated uncertainty.

## The choice of the star {#scelta}

Iñaki points out to Ettore that the result depends on a choice made by Rinaldini before she began: which star to look at. A star with a constant velocity of its own was needed, and so a single star, without companions to make it oscillate in its turn, and without pulsations to shift its lines. Rinaldini chose an orange giant for which the catalogues had reported a stable velocity for decades, rich in thin lines and bright enough for the expedition’s spectrograph. Then a star close to the plane of the planet’s orbit was needed. If the star is at an angle $\beta$ above that plane, the planet runs towards it only with the component $v\cos\beta$ of its velocity, and the measured amplitude is reduced accordingly. The star chosen by Rinaldini is about one degree from the plane, and the factor $\cos\beta$ is 0.9998: a negligible error.

## The radius of the orbit {#raggio}

With the amplitude in hand, the radius of the orbit follows from a sum in geometry. In one period the planet travels round a circumference of radius $a$ at speed $v$, and

$$a = \frac{vP}{2\pi}.$$

With $v = 19.75$ kilometres per second and a period of {{yy|2}} years, that is about $1.92 \times 10^{8}$ seconds, the radius is about $6.0 \times 10^{11}$ metres, {{aa|2}} astronomical units. It is the same value that the settlers obtain today from the position of the stars and from the signals of the probes, and that corresponds to an orbital speed of {{kk|2}} kilometres per second: Rinaldini’s measurement, with a field spectrograph, was right to one part in a thousand.

## The mass of the star {#massa}

Ettore goes one step further. With the radius of the orbit and the period known, Kepler’s third law gives the mass of the star:

$$M = \frac{4\pi^2 a^3}{GP^2}.$$

Expressed in solar masses, with $a$ in astronomical units and $P$ in years, the formula becomes simply $M = a^3/P^2$. With the values found the star has a mass of about {{ms|2}} solar masses, a typical value for a blue-white star of type A. The spectrograph, pointed at another star, has weighed the star of the planet.

## The precedent on Earth {#terra}

On Earth the same method was used at the beginning of the twentieth century. Earth’s orbital velocity, about thirty kilometres per second, makes the radial velocities of the stars near the ecliptic oscillate with a period of one year. The German astronomer Friedrich Küstner measured these oscillations with the photographic spectrographs of his time and obtained from them Earth’s orbital velocity, and with it the scale of the solar system; in 1910 the Royal Astronomical Society awarded him its gold medal, citing among his merits this very determination, a pioneering one, from motions along the line of sight. Today the spectrographs that look for planets around other stars correct their measurements for Earth’s motion with a precision of centimetres per second.

## Summary {#riassunto}

The log of the first expedition follows for more than three years the radial velocity of a distant star close to the plane of the orbit, corrected for the rotation of the planet. The velocities describe a stretch of sinusoid: half the sum of the extremes gives the star’s own velocity, 8.40 km/s, and a fit with the known period gives an amplitude of 19.75 km/s, the orbital velocity of the planet. From $a = vP/(2\pi)$ a radius of about 4.0 astronomical units follows, and from Kepler’s third law, $M = a^3/P^2$ in solar units, a mass of the star of about 1.8 solar masses. On Earth Küstner measured Earth’s orbital velocity in the same way, and received an award in 1910.

## Check questions {#controllo}

::: esercizio The shifted line [base]
By how much does a line at 500 nm shift for a radial velocity of 19.75 km/s?
>>> soluzione
$\Delta\lambda = 500 \times 19{,}750/(3.00 \times 10^{8}) \approx 0.033$ nm.
:::

::: esercizio The resolving power needed [medio]
The expedition’s spectrograph had a resolving power of 20,000. What velocity corresponds to one resolution element, and how many times finer was the precision of thirty metres per second?
>>> soluzione
$c/R = 3.00 \times 10^{5}/20{,}000 = 15$ km/s, and thirty metres per second is 500 times less: the position of the lines is measured much better than their width.
:::

::: esercizio A star out of the plane [avanzato]
If the distant star had been 30° above the plane of the orbit, what amplitude would Rinaldini have measured, and what orbital radius would she have obtained by ignoring the inclination?
>>> soluzione
The amplitude would have been $19.75 \times \cos 30° \approx 17.1$ km/s, and the radius obtained about 13% smaller, about 3.5 astronomical units.
:::
