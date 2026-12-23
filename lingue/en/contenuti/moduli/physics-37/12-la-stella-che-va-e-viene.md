---
id: m12
titolo: The star that comes and goes
sottotitolo: Data from a spectrometer that stayed switched on aboard a fallen probe and for a whole year measured the red hydrogen line of a distant star, to recognise in the oscillation of the line the motion of the planet around its star and derive its orbital speed, the radius of the orbit and the mass of the star
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: spectral series and Rydberg formula; stellar lines and temperature
fonti: Book of the galaxy, chapter “Matter waves, atoms and spectral lines”, paragraphs “The spectral series” and “The lines of stars”; the data of the probe are invented, calculated with the parameters of the planet’s orbit
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
c-dl: 656.46*vo/299792.458
c-am: vo*year*86400/(2*pi)/1e6
c-ms: (vo*1000)^2*(a*1.496e11)/6.674e-11/1.989e30
c-t1: year/8
c-t2: year/4
c-t3: 3*year/8
c-t4: year/2
c-t5: 5*year/8
c-t6: 3*year/4
c-t7: 7*year/8
c-l0: 656.46*(1+12/299792.458)
c-l1: 656.46*(1+(12+vo*0.70711)/299792.458)
c-l2: 656.46*(1+(12+vo)/299792.458)
c-l3: 656.46*(1+(12+vo*0.70711)/299792.458)
c-l5: 656.46*(1+(12-vo*0.70711)/299792.458)
c-l6: 656.46*(1+(12-vo)/299792.458)
c-vs: vo*1000*MRel*3.003e-6/ms
c-yr: year/365.25
---
## The probe’s spectrometer {#sonda}

The Isdu probe was set down by the first expedition on a rocky plateau south of {{colonia}}, to study the sky from a place without lights. Its spectrometer, shut in a vacuum chamber and fed by a steerable mirror, observed every night a bright, distant star, a white star of type A, chosen because its red hydrogen line, H alpha, is intense and sharp. The measurements went on for more than one of the planet’s years, until a storm overturned the mirror. Lavinia Corbetta has recovered the archive and has given it to Tobia Merlini with a question: why does the line of an extremely distant star move back and forth?

## The data {#dati}

The table gives, for eight dates spread along the planet’s year, the measured wavelength of the centre of the H alpha line, in vacuum. In the laboratory, from a source at rest, the same line falls at 656.460 nanometres.

| Day of the year | Wavelength (nm) |
|---|---|
| 0 | {{l0|3}} |
| {{t1|0}} | {{l1|3}} |
| {{t2|0}} | {{l2|3}} |
| {{t3|0}} | {{l3|3}} |
| {{t4|0}} | {{l0|3}} |
| {{t5|0}} | {{l5|3}} |
| {{t6|0}} | {{l6|3}} |
| {{t7|0}} | {{l5|3}} |

Tobia notices two things at once. The measurements are on average a little longer than 656.460 nanometres, and they oscillate: they grow to a maximum at a quarter of the year, go back to the starting value at half the year, drop to a minimum at three quarters of the year and rise again. The cycle lasts exactly one of the planet’s years.

## Two motions {#moti}

Lavinia guides him in separating two motions. The line shifts because of the Doppler effect: for speeds small compared with that of light, the relative shift $\Delta\lambda/\lambda$ is equal to the recession speed divided by $c$. The average of the measurements, about {{l0|3}} nanometres, is longer than the laboratory value by about 0.026 nanometres: the distant star is receding from the planet’s system at about 12 kilometres per second. This part is constant.

The oscillation, by contrast, follows the planet’s year, a rhythm of which the distant star knows nothing at all. It comes from the planet itself, racing around its star. When the planet, along its orbit, moves away from the direction of the distant star, the line shifts towards the red; half a year later, when it races towards it, to the blue. The amplitude of the oscillation therefore measures the orbital speed of the planet, provided the distant star lies close to the plane of the orbit, like the one chosen by the probe.

## The speed of the planet {#velocita}

The maximum and the minimum are about {{l2|3}} minus {{l6|3}} nanometres apart, and the half-amplitude is about {{dl|3}} nanometres. Divided by 656.46 and multiplied by the speed of light, it gives an orbital speed of about {{vo|1}} kilometres per second. On Earth the same phenomenon shifts the lines of the stars by about 30 kilometres per second over the year, and astronomers correct for it in every measurement of stellar velocity.

## The orbit and the star {#orbita}

From here one can go a long way. In a circular orbit the planet travels in one year a circumference of radius $r$, and the speed is $2\pi r/P$. With a year of {{year|1}} Earth days, the radius of the orbit comes out at about {{am|0}} million kilometres. The star has to supply the centripetal force: $GM/r^2=v^2/r$, that is $M=v^2r/G$. With the probe’s numbers the mass of the star comes out at about {{ms|2}} times that of the Sun, a typical value for a yellow-white star of type F.

Tobia remarks with wonder that the mass of his own star is written in the light of another star, at enormous distances. Lavinia adds that the measurement works in reverse with the planets of other stars: the motion of a planet makes its star swing around their common centre of mass, and the most stable spectrographs, on Earth, measure swings of less than one metre per second in the stellar lines, enough to discover planets of a few Earth masses.

## The precautions {#cautele}

Lavinia points out three precautions to Tobia. The first: the probe measured in vacuum, and the reference value is the one in vacuum; comparing with the value in air, 656.28 nanometres, would produce an error of tens of kilometres per second, as a case at the Cari outpost teaches. The second: the planet’s rotation adds an oscillation of a few hundred metres per second in the course of every day, which is removed by always measuring at the same hour. The third: a slightly elliptical orbit would distort the sine wave, and the probe’s data are too few to measure it.

## The star’s answer {#risposta}

Tobia asks whether the planet makes its star move as well. Lavinia answers that it does: star and planet circle around their common centre of mass, and the speed of the star is to that of the planet as the mass of the planet is to that of the star. With a mass of {{MRel|2}} Earth masses and a star of {{ms|2}} solar masses, the star of {{colonia}} swings by about {{vs|2}} metres per second, a few centimetres per second, with a period of {{yr|1}} Earth years. An astronomer in another system who wished to discover the planet from those lines would have to measure shifts of a few ten-billionths of the wavelength.

On Earth this measurement, made in the opposite direction, has revealed hundreds of planets. In 1995 Michel Mayor and Didier Queloz found the first one around a star similar to the Sun, 51 Pegasi b, from an oscillation of about 59 metres per second that repeated every four and a quarter days. Jupiter makes the Sun swing by about 12 metres per second in twelve years, the Earth by about nine centimetres per second in one year. The ESPRESSO spectrograph, at the Very Large Telescope, was built to reach a precision of about ten centimetres per second, close to that needed for a planet like that of {{colonia}}.

## Check questions {#controllo}

::: esercizio The speed of the distant star [base]
The average of the measurements exceeds the laboratory value by 0.026 nm. To what recession speed does this correspond?
>>> soluzione
$v=c\,\Delta\lambda/\lambda=3.00\times10^5\times0.026/656.46\approx12$ km/s.
:::

::: esercizio The speed of the planet [medio]
The half-amplitude of the oscillation is {{dl|3}} nm. What orbital speed does this give?
>>> soluzione
$v=3.00\times10^5\times{{dl|3}}/656.46\approx{{vo|1}}$ km/s.
:::

::: esercizio The mass of the star [avanzato]
With the orbital speed of the previous exercise and a year of {{year|1}} days, work out the radius of the orbit and the mass of the star, with $G=6.67\times10^{-11}$ N·m²/kg² and a solar mass of $1.99\times10^{30}$ kg.
>>> soluzione
$r=vP/(2\pi)\approx{{am|0}}$ million km; $M=v^2r/G$, about {{ms|2}} solar masses.
:::
