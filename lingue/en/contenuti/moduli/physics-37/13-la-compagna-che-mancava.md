---
id: m13
titolo: The missing companion
sottotitolo: Case of a small outpost observatory that announced the discovery of an invisible companion around a nearby star, on the basis of a shift of the lines of eighty kilometres per second, and had to withdraw the announcement, to understand why wavelengths measured in air and in vacuum differ and how much the planet’s thin air counts
tipo: caso
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: spectral series and Rydberg formula; stellar lines and temperature
fonti: Book of the galaxy, chapter “Matter waves, atoms and spectral lines”, paragraphs “The spectral series”, “The lines of stars” and “Common mistakes”; the story of the outpost is invented
c-hp: pPa/100
c-fd: pPa/101325*273.15/T
c-ni: 4.17e-4*fd*1e5
c-dloc: 656.46*4.17e-4*fd
c-vloc: dloc/656.46*299792.458
---
## The case {#caso}

The Cari outpost is an inhabited module on high ground inland, far from the lights of the harbour of {{colonia}}, with a small telescope and a spectrograph that its inhabitants use to follow some nearby stars. Ludmila Novak, the technician who looks after it, had for two years kept the velocity measurements of a yellow star not far away, with results stable to within one kilometre per second. Then the calibration lamp failed and was replaced with a different model, with a new list of the wavelengths of its lines. The following measurements showed the star suddenly approaching at about 82 kilometres per second, and staying like that.

A jump of that size could mean only one interesting thing: an invisible companion, a star or a compact object, pulling the yellow star along a tight orbit. The outpost announced the discovery in the colony’s bulletin. Lavinia Corbetta, at the Elne observatory, read the news with a doubt: an orbit ought to have made the velocity oscillate, while the data showed a step. She asked for the raw data, and with Tobia Merlini began to search.

## The clue {#indizio}

The first clue was the date. The step fell exactly on the night when the new lamp had been mounted. A celestial phenomenon that begins on the very night when a part of the instrument is changed is almost always a phenomenon of the instrument. The second clue was the size: 82 kilometres per second, divided by the speed of light and multiplied by the wavelength of the H alpha line, give a shift of about 0.18 nanometres. Lavinia recognised that number.

## Two ways of measuring a wavelength {#aria}

Light travels in air a little more slowly than in vacuum, by a factor equal to the refractive index $n$. The frequency stays the same, and so the wavelength in air is shorter than that in vacuum: $\lambda_{\rm air}=\lambda_{\rm vuoto}/n$. For the Earth’s air at sea level, $n-1$ is about three ten-thousandths in the visible. The H alpha line falls at 656.46 nanometres in vacuum and at 656.28 in air: the difference is precisely 0.18 nanometres.

Astronomers use both systems. The tables of visible lines compiled in laboratories on Earth often give the wavelengths measured in standard air; those of the lines below 200 nanometres and beyond two micrometres, and many modern programs, give them in vacuum. Neither of the two is wrong, as long as they are never mixed. The new list for the outpost’s lamp was in standard Earth air; the program that compared the lines of the lamp with those of the star worked in vacuum. Every wavelength on the scale came out shifted by three ten-thousandths, and the star seemed to be approaching at about 82 kilometres per second.

## The planet’s air {#pianeta}

Tobia asks which, then, is the “right” wavelength inside the Cari spectrograph, which works immersed in the planet’s air. Lavinia shows him that that one too has to be calculated. The planet’s air is made almost entirely of carbon dioxide, which refracts a little more than the Earth’s air, but it is much thinner: it presses with about {{hp|0}} hectopascals at about {{T|0}} kelvins. The refractive index of a gas grows in proportion to its density, and for the planet’s air $n-1$ is about {{ni|1}} parts in a hundred thousand. In the outpost’s spectrograph the H alpha line is therefore shortened by about {{dloc|3}} nanometres compared with vacuum, the equivalent of some fifteen kilometres per second. Until then Ludmila had calibrated and measured everything in the same air, and the effect cancelled out; the trouble began when a number taken from another system entered the chain.

## The correction and the lesson {#lezione}

With the calculations done again with the lamp’s list converted to vacuum, the step disappeared: the yellow star went on moving at its usual velocity, to within one kilometre per second. The outpost published a correction in the bulletin, with an explanation of the error, and Lavinia praised its promptness. The case has become an example in the school of {{colonia}}, for three reasons. An instrument must be recalibrated and checked with a reference star every time one of its parts is changed. A result that appears at the moment of work on the instrument must be suspected before it is announced. And a wavelength is an incomplete number until one says in which medium it was measured.

Tobia also notes his favourite calculation: 0.18 nanometres in 656 are almost three parts in ten thousand, and almost three parts in ten thousand of the speed of light are 82 kilometres per second. An error of one digit in the fourth decimal place, in the wrong spot, can manufacture a star.

## A precedent on Earth {#barnard}

Lavinia tells Tobia about a precedent on Earth, much longer and more painful. From 1938 Peter van de Kamp, at the Sproul observatory of Swarthmore College, photographed for decades Barnard’s star, a red dwarf among the nearest to the Sun, looking for minute oscillations in its position on the sky. In 1963, after measuring more than two thousand plates, he announced a companion of about one and a half times the mass of Jupiter, and the discovery entered the textbooks. Ten years later George Gatewood, with another telescope and plates measured by a machine, found that the oscillation was absent. In the same period John Hershey, an astronomer at the same observatory, showed that the positions of many stars photographed with that refractor changed suddenly after work on the objective, when the lens was taken apart, cleaned and put back. Hundreds of stars swinging together are impossible: the oscillation belonged to the telescope.

The Cari case has the same structure on a small scale, with a lamp in place of a lens. Lavinia adds that the most effective check is also the simplest: observing, with the same instrument and on the same night, some comparison stars of known, stable velocity. A jump common to all of them belongs to the instrument; a jump in a single star deserves to be studied.

## Check questions {#controllo}

::: esercizio Air and vacuum [base]
The H alpha line is at 656.46 nm in vacuum and 656.28 nm in the Earth’s air. What is the refractive index of air, $n=\lambda_{\rm vuoto}/\lambda_{\rm air}$?
>>> soluzione
$n=656.46/656.28\approx1.00027$, that is $n-1\approx2.7\times10^{-4}$.
:::

::: esercizio The phantom velocity [medio]
To what velocity does a shift of 0.18 nm of the H alpha line correspond, if read as a Doppler effect?
>>> soluzione
$v=c\,\Delta\lambda/\lambda=3.00\times10^5\times0.18/656.46\approx82$ km/s.
:::

::: esercizio The planet’s air [avanzato]
Under normal conditions on Earth the planet’s air, almost all carbon dioxide, would have $n-1\approx4.17\times10^{-4}$. The index grows as the density. With {{hp|0}} hPa instead of 1013 and {{T|0}} K instead of 273 K, what is $n-1$, and to what apparent velocity does the shift of the H alpha line correspond?
>>> soluzione
The density is $({{hp|0}}/1013)\times(273/{{T|0}})\approx{{fd|3}}$ times the reference one, and $n-1\approx{{ni|1}}\times10^{-5}$. The shift is about {{dloc|3}} nm, the equivalent of about {{vloc|0}} km/s.
:::
