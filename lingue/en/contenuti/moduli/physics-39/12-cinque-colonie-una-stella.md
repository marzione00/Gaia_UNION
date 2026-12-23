---
id: m12
titolo: Five colonies, one star
sottotitolo: Data collected beside the remains of an atmospheric probe, which before its descent measured the light of the star above the clouds, and compared with those of the system’s four other colonies, to check the inverse square law, derive from Kepler’s third law the mass of the star and from its luminosity its radius, and put the mass-luminosity relation to the test
tipo: dati
livello: applica
minuti: 40
luogo: sito:sonda
concetti: mass, luminosity and lifetime of stars; internal structure of stars
fonti: Book of the galaxy, chapter “Energy from the nucleus: fusion in stars”, paragraph “Mass, luminosity and lifetime of stars”; the data of the system’s colonies are those of their respective planets
c-m: a^3/(year/365.25)^2
c-l: flux*a^2
c-al: ln(l)/ln(m)
c-rs: sqrt(l)/(6180/5772)^2
c-t: 10*m/l
---
## The Raver probe {#raver}

The Raver probe was launched from {{colonia}} to study the planet’s atmosphere. Fifteen years ago it lost contact and came down by parachute, measuring pressure and temperature all the way to the ground, where it recorded 30.4 bar and 84 degrees. Before the descent, in orbit, its radiometer had for weeks measured the light of the star above the clouds. Eleonora Bassignana has come with Albertina Quaglieri to recover the radiometer’s memory, and has extracted the average value from it: {{flux|3}} times the flux that the Earth receives from the Sun. Around the same star orbit four other inhabited planets, and their colonies exchange data by radio link. Eleonora has collected in a table the radius of the orbit, the period and the flux of all five.

## The data {#dati}

| colony | orbital radius (AU) | period (days) | flux (Earth = 1) |
|---|---|---|---|
| {{colonia}} | 0.504 | 120.2 | 7.689 |
| Portus Ararel | 0.944 | 308.4 | 2.188 |
| Statio Oratenca | 1.471 | 600.1 | 0.901 |
| Nova Ravadu | 1.628 | 698.4 | 0.736 |
| Portus Sepa | 1.819 | 824.8 | 0.589 |

## The inverse square law {#quadrato}

The first check concerns the flux. If the star emits in all directions and the space between the planets does not absorb the light, the flux decreases as the inverse square of the distance, and the product of the flux and the square of the radius must be the same for all. Albertina calculates it: 1.953 for {{colonia}}, 1.950 for Portus Ararel, 1.950 for Statio Oratenca, 1.951 for Nova Ravadu, 1.949 for Portus Sepa. The differences are two parts in a thousand, comparable with the errors of the radiometers. With the flux measured in Earth units and the distance in astronomical units, that product is precisely the luminosity of the star in solar luminosities: {{l|2}}.

## The mass of the star {#massa}

The second check uses Kepler’s third law. For a planet orbiting a star much more massive than itself, with the radius of the orbit $a$ in astronomical units and the period $P$ in years, the mass of the star in solar masses is $M=a^3/P^2$. Albertina converts the periods into years by dividing by 365.25 and calculates: 1.182 for {{colonia}}, 1.180 for Portus Ararel, 1.179 for Statio Oratenca, 1.180 for Nova Ravadu and for Portus Sepa. Five planets, five different orbits, the same mass: about 1.18 solar masses. Eleonora remarks that the small differences come from the rounding of the periods and from the mass of the planets themselves, neglected in the formula.

## Mass and luminosity {#relazione}

The third step puts the relation between mass and luminosity to the test. If $L\propto M^\alpha$, with $L$ and $M$ in solar units one has $\alpha=\ln L/\ln M$. With the star’s numbers, $\alpha=\ln{{l|2}}/\ln{{m|3}}\approx{{al|1}}$. The value falls in the interval that the theory predicts for stars a little more massive than the Sun, between 3.5 and 4.5. To measure a law one needs more than one star, Eleonora recalls: on Earth the relation is derived from hundreds of double stars, whose masses are obtained from their mutual orbits. But the agreement is a good sign.

## Radius and lifetime {#raggio}

From the luminosity and from the surface temperature, measured from the spectrum, 6180 kelvins, one derives the radius with the law of Stefan and Boltzmann. In solar units, with the Sun at 5772 kelvins,
$$\frac{R}{R_\odot}=\sqrt{\frac{L}{L_\odot}}\left(\frac{T_\odot}{T}\right)^2\approx{{rs|2}}.$$
The star is a fifth larger than the Sun and almost twice as luminous. Its lifetime on the main sequence, estimated as ten billion years times the ratio between mass and luminosity, is about {{t|1}} billion years. Albertina recalls that a meteorite that fell on Portus Ararel, dated with rhenium and osmium, gave the system an age of about three billion two hundred million years: the star has covered a little more than half of its quiet life.

## What the probe says {#sonda}

Eleonora closes with a reflection on the probe’s measurement. The value of {{flux|3}} was measured above the clouds; on the ground, beneath a layer of clouds that sends almost three quarters of the light back into space and thirty bar of air, much less arrives. The luminosity of the star can be measured only outside the atmosphere, and this is why every colony of the system, sooner or later, has launched a radiometer into orbit. Albertina keeps the probe’s memory: the data of fifteen years ago, compared with today’s, will say whether the star is changing.

## The star among the others {#altre}

Eleonora compares the system’s star with two stars close to the Sun, studied for decades. Alpha Centauri A, the brightest of the nearest star system, has about 1.1 solar masses and about 1.5 times the luminosity of the Sun; Procyon A, in Canis Minor, has about 1.5 solar masses and about seven times the luminosity of the Sun, but is a little more evolved, already close to leaving the main sequence. The colony’s star, with 1.18 solar masses and 1.95 solar luminosities, falls between the two, closer to Alpha Centauri A. Albertina works out the exponent for Alpha Centauri A, $\ln1.5/\ln1.1\approx4.3$, and finds a value similar to that of the system’s star.

Eleonora recalls that the masses of those stars are known because they are double stars: Alpha Centauri A and B circle each other in about eighty years, and their orbit, with Kepler’s third law, gives the sum of the masses. The colony’s system offers something better than a double star, five planets with their orbits, and this is why the mass of the star is known so precisely.

## Age from rotation {#rotazione}

Albertina asks whether the age of the star can be measured without meteorites. Eleonora points to a method that is still approximate. Stars similar to the Sun are born rotating fast and slow down with age, because their wind, held by the magnetic field, carries off angular momentum. In 1972 Andrew Skumanich found that the speed of rotation decreases roughly as the square root of the age. The spots that the colony’s observatory sees on the star’s disc, followed for weeks, would give its rotation period, and with that period an estimate of its age. For stars a little hotter than the Sun the rule works less well, and Eleonora regards the method as a check, to be set beside the dating of the meteorite.

## Check questions {#controllo}

::: esercizio The luminosity [base]
Work out the product of the flux and the square of the radius of the orbit for Statio Oratenca and for Portus Sepa.
>>> soluzione
$0.901\times1.471^2\approx1.950$; $0.589\times1.819^2\approx1.949$.
:::

::: esercizio The mass [base]
With the data of {{colonia}}, work out the mass of the star with Kepler’s third law.
>>> soluzione
$P=120.2/365.25\approx0.3291$ years; $M=0.504^3/0.3291^2\approx0.1280/0.1083\approx{{m|2}}$ solar masses.
:::

::: esercizio The prediction with the power 3.5 [medio]
What luminosity would the relation $L=M^{3.5}$ predict for a star of 1.18 solar masses? How far is it from the measurement?
>>> soluzione
$1.18^{3.5}\approx1.78$, about 9% less than the 1.95 measured: the star’s exponent is a little higher than 3.5.
:::

::: esercizio The radius from the luminosity [avanzato]
Check the radius of the star: with $L=1.95\,L_\odot$ and $T=6180$ K, what is $R/R_\odot$, knowing that for the Sun $T_\odot=5772$ K?
>>> soluzione
$R/R_\odot=\sqrt{1.95}\times(5772/6180)^2\approx1.396\times0.872\approx1.22$.
:::
