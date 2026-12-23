---
id: m02
titolo: The clocks that run in orbit
sottotitolo: Working chapter at the weather station that houses the control aerial of the navigation satellites, where an atomic clock has to be adjusted before launch, to calculate how much its orbital speed slows it down, how much altitude speeds it up and why, without corrections, the planet’s navigation would be out by kilometres every day
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: time dilation; relativity and satellite navigation; postulates of relativity
fonti: Book of the galaxy, chapter “Special relativity”, paragraphs “Time dilation” and “Relativity in orbit: GPS”
c-gm: g*(R*1000)^2
c-rs: R+15000
c-vs: sqrt(gm/(rs*1000))
c-per: 2*pi*rs*1000/vs/3600
c-sr: vs^2/(2*299792458^2)*86400e6
c-gr: gm/299792458^2*(1/(R*1000)-1/(rs*1000))*86400e6
c-net: gr-sr
c-err: net*1e-6*299792458/1000
c-fr: net/8.64
---
## The Rais network {#rete}

The Rais weather station stands on a rise east of {{colonia}}, above the flood level of the river. Besides the anemometer masts and the sounding balloons, it houses a large dish aerial that communicates with the satellites of the planet’s navigation network: eight satellites, in circular orbits 15,000 kilometres above the ground, which the settlers and the {{villaggio}} use to find their way in the forest, guide the vehicles between the mines and coordinate the teams during storms. A ninth satellite is ready for launch, and Velio Gherardini has to adjust its clock. Leonida Pellandini, the station’s technician, is helping him, and Ivano Calamai has come to watch.

## How a position is found {#posizione}

Every satellite continuously transmits a signal with the time of its atomic clock and its own position. A receiver on the ground measures the instant at which it receives each signal and, multiplying by $c$ the difference between the instant of reception and that of emission, obtains the distance from the satellite. Three distances pick out a point in space; a fourth is needed because the receiver’s clock, cheap and imprecise, has an error that must be calculated together with the position. This is why a receiver has to see at least four satellites. Their arrangement in the sky counts too: if the visible satellites are all in the same region, the spheres of distance cut one another at narrow angles and a small timing error widens into a large position error; if they are scattered in different directions, they cut at wide angles and the position is precise. This is why the eight satellites of {{colonia}} are distributed over several orbital planes, so that from every point of the planet at least four well-separated ones are always in view.

The method works only if the clocks of the satellites all beat at the same rate and in agreement with those of the station. An error of one nanosecond in time becomes an error of 30 centimetres in distance. Velio points out to Ivano that here relativity stops being a curiosity: at the speeds and altitudes of the satellites, the clocks shift by microseconds a day.

## The effect of speed {#velocita}

A satellite in a circular orbit of radius $r$ around a planet of mass $M$ has speed $v=\sqrt{GM/r}$. The product $GM$ can be obtained from the gravity at the ground, $GM=gR^2$. With a planetary radius of {{R|0}} kilometres and an orbit at an altitude of 15,000 kilometres, the radius of the orbit is {{rs|0}} kilometres, the speed about {{vs|0}} metres per second, and one revolution takes about {{per|1}} hours.

Because of time dilation, a clock moving at speed $v$ beats more slowly than one at rest, by a fraction $\gamma-1\approx v^2/(2c^2)$ for speeds small compared with $c$. With the speed of the satellite the fraction is about a tenth of a billionth; in a day of 86,400 seconds the orbiting clock falls behind by about {{sr|1}} microseconds compared with one at rest.

Ivano objects that the satellite sees the clock of the station moving, and that it should therefore see it slow down. Velio admits that the question is a good one and puts it off to the module on the twin paradox. Here it is enough to observe that the two clocks are always compared through the same frame of reference, the one that does not rotate with the planet and has its origin at its centre, in which the station and the satellite are both moving; in that frame the satellite is the faster of the two.

## The effect of altitude {#quota}

Special relativity is only part of the story. General relativity, the theory of gravity that Einstein completed in 1915, predicts that a clock higher up in a gravitational field beats faster than one lower down. The fraction by which they differ is the difference in gravitational potential divided by $c^2$:

$$\frac{\Delta f}{f}=\frac{GM}{c^2}\left(\frac1R-\frac1r\right).$$

For the satellites of {{colonia}} the orbiting clock gains about {{gr|1}} microseconds a day through this effect. It is a larger effect than that of speed, and of opposite sign.

Ivano wants to know whether anyone has ever measured this effect without satellites. Velio tells him of three experiments. In 1960, at Harvard, Robert Pound and Glen Rebka sent gamma rays from the bottom to the top of a tower of about 22 metres and measured that they arrived with a frequency lower by about 2.5 parts in $10^{15}$, as predicted, with an uncertainty of ten per cent, later reduced to one per cent. In 1976 the Gravity Probe A mission carried a hydrogen maser clock up to an altitude of 10,000 kilometres on a rocket and confirmed the effect to better than one part in ten thousand. In 2010, at NIST in Boulder, James Chou and his colleagues compared two optical clocks based on aluminium ions, one of them raised by 33 centimetres, and saw the higher one beat faster. With the clocks of today, Velio remarks, the difference in height between two rooms can be measured from the difference in the rate of their clocks.

## The balance {#bilancio}

Adding up the two effects, the clock of a satellite runs ahead by about {{net|1}} microseconds a day compared with those of the station. Multiplied by the speed of light, this is a distance error of about {{err|1}} kilometres a day. Leonida comments that after a week a rover guided by the satellites would be looking for the mine in the middle of the river.

The correction is made before launch. The clock of the satellite is set in the factory to a frequency a little lower than the nominal one, so that, once in orbit, the two effects bring it back exactly to the rate of the clocks on the ground. The fraction by which it must be lowered is {{fr|2}} parts in $10^{10}$: for an oscillator that on the ground should beat at 10 megahertz, a difference of about {{fr|2}} thousandths of a hertz. Velio enters the value in the clock’s program and Ivano copies it into the station log.

## After the launch {#dopo}

The factory correction is only the first step. Once in orbit, the clock of the satellite is compared every day with those of the Rais station through the control aerial. No clock is perfect: even a good atomic clock drifts by a few billionths of a second a day for reasons of its own, such as small variations in temperature. The station calculates the residual offset of each satellite and transmits it back, and each satellite includes it in its signal: the receiver on the ground corrects the time of the satellite before calculating the distance. Leonida shows Ivano the table of the day, with the offsets of the eight satellites, all of a few nanoseconds. Without the relativistic correction, the same table would show offsets of tens of microseconds after the first day.

## The comparison with the Earth {#terra}

On Earth the United States network GPS uses satellites at an altitude of about 20,200 kilometres, which travel at about 3.87 kilometres per second. By special relativity their clocks fall behind by about 7 microseconds a day; by general relativity they run ahead by about 46. The net effect is a lead of about 38 microseconds a day, which without corrections would produce position errors of more than ten kilometres a day. There too the clocks of the satellites are set before launch to a slightly lower frequency, and the same corrections are applied by the other navigation systems, from the European Galileo to the Russian GLONASS and the Chinese BeiDou. Relativity, Velio remarks, has become an engineering correction that billions of telephones use every day.

Small periodic corrections remain. A slightly elliptical orbit takes the satellite higher and lower, and makes it slower and faster, at every revolution; the receiver calculates them from the position transmitted by the satellite. And since the planet rotates while the signal is travelling, the rotation too has to be taken into account in calculating the times of flight. A signal coming down from 15,000 kilometres takes about fifty thousandths of a second, and in that time a receiver on the equator, carried along by the rotation at more than five hundred metres per second, moves by some twenty metres: without this correction the calculated position would be wrong by just that much.

## Summary {#riassunto}

A satellite navigation system measures distances by timing radio signals, and one nanosecond of error is worth 30 centimetres. Orbiting clocks are slowed down by their speed, by a fraction $v^2/(2c^2)$ through time dilation, and speeded up by altitude, by a fraction $GM(1/R-1/r)/c^2$ through general relativity. For the planet’s satellites, at 15,000 kilometres, the balance is a lead of about {{net|1}} microseconds a day, that is an error of about {{err|1}} kilometres a day; for the Earth’s GPS the lead is about 38 microseconds. The clocks are set before launch to a slightly lower frequency.

## Check questions {#controllo}

::: esercizio Nanoseconds and metres [base]
An error of 1 ns in the time of flight corresponds to 30 cm of distance. To how many metres does an error of 1 μs correspond?
>>> soluzione
$1\ \mu{\rm s}=1000$ ns, that is $1000\times0.30=300$ m.
:::

::: esercizio The delay due to speed [medio]
Work out the daily delay, due to speed alone, of a clock travelling at {{vs|0}} m/s, using $\gamma-1\approx v^2/(2c^2)$.
>>> soluzione
$v^2/(2c^2)\approx({{vs|0}})^2/(2\times(3.00\times10^8)^2)$; multiplying by 86,400 s one obtains about {{sr|1}} μs a day.
:::

::: esercizio The factory frequency [avanzato]
The clocks of the satellites run ahead by {{net|1}} μs a day. By what fraction must the frequency of their oscillators be lowered in the factory, and by how many hertz for a 10 MHz oscillator?
>>> soluzione
The fraction is $\Delta t/t={{net|1}}\times10^{-6}/86{,}400\approx{{fr|2}}\times10^{-10}$; for 10 MHz the difference is about ${{fr|2}}\times10^{-3}$ Hz.
:::
