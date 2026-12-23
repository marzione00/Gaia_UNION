---
id: m12
titolo: The registers of the Rasol probe
sottotitolo: Data recovered from the memory of the Rasol probe, which fell on a hill after years spent measuring the wind of the star, to calculate day by day the pressure of the wind, the position of the magnetopause and the Larmor radii of the protons, recognise in the numbers the arrival of a storm and check that the field travels together with the plasma
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: stellar wind and magnetosphere; Larmor radius; cyclotron frequency
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “Circular motion: radius and cyclotron frequency” and “The solar wind and the magnetosphere”; the data of the probe are invented
c-mq: (2*(2.6e-5)^2/(4*pi*1e-7*10.15e-9))^(1/6)*R/1000
c-ms: (2*(2.6e-5)^2/(4*pi*1e-7*73.7e-9))^(1/6)*R/1000
---
## The fallen probe {#sonda}

The Rasol probe was the first sentinel that the settlers placed between the planet and the star, where the wind arrives before it meets the magnetosphere. After years of measurements it lost control of its orbit, re-entered the atmosphere and came down, partly whole, on the side of a hill to the east of {{colonia}}. Ascanio Ferrucci has recovered its memory module, and Ginevra Montaldi has extracted the logs of its last week of operation. She takes them to Leandro Bassetti on the hill, beside the remains of the probe, with a precise task: to reconstruct what happened to the planet’s magnetosphere in those days.

## The data {#dati}

The probe measured the velocity of the wind, the density of the protons and the magnetic field carried by the plasma. Here are the daily means of the last eight days.

| Day | Velocity (km/s) | Density (protons/cm³) | Field (nT) |
|---|---|---|---|
| 1 | 380 | 42 | 25 |
| 2 | 410 | 36 | 27 |
| 3 | 400 | 38 | 26 |
| 4 | 430 | 33 | 29 |
| 5 | 720 | 85 | 58 |
| 6 | 650 | 60 | 44 |
| 7 | 520 | 40 | 33 |
| 8 | 440 | 34 | 28 |

## The pressure of the wind {#pressione}

Leandro begins with the dynamic pressure, $P = nm_pv^2$, with $m_p = 1.673\times10^{-27}$ kg. For the first day he obtains

$$P = 42\times10^{6}\times1.673\times10^{-27}\times(3.8\times10^{5})^2 \approx 1.01\times10^{-8}\ \text{Pa},$$

that is about 10 nanopascals. On days 2, 3 and 4 the pressure stays between 10.1 and 10.2 nanopascals, even though velocity and density change: when the wind is faster it is also thinner. On day 5 everything changes. The velocity almost doubles, the density more than doubles, and the pressure rises to about 74 nanopascals, more than seven times the value of the previous days. In the days that follow it goes down to 42, 18 and 11 nanopascals. Leandro recognises the arrival of a cloud thrown out by the star, and the slow recovery of the ordinary wind.

## The magnetopause {#magnetopausa}

With the formula for the distance of the magnetopause,

$$\frac{r_{\rm mp}}{R_p} = \left(\frac{2B_0^2}{\mu_0 P}\right)^{1/6},$$

and the equatorial field of 26 microteslas, Leandro finds for the quiet days about 6.9 planetary radii, that is about {{mq|0}} thousand kilometres from the centre of the planet. On day 5 the magnetopause goes down to about 4.9 radii, about {{ms|0}} thousand kilometres; on days 6, 7 and 8 it goes back up to 5.4, 6.2 and 6.8 radii. A pressure seven times greater has moved the boundary by only 28 per cent, the effect of the power of one sixth. Ginevra points out to Leandro a practical detail: on day 5 the satellites of the base in orbit at six planetary radii found themselves outside the magnetosphere, directly exposed to the wind of the star.

## The Larmor radii {#larmor}

Leandro then calculates the Larmor radius of a proton that moves with the velocity of the wind perpendicularly to the field. On the first day,

$$r = \frac{m_pv}{eB} = \frac{1.673\times10^{-27}\times3.8\times10^{5}}{1.602\times10^{-19}\times2.5\times10^{-8}}\ \text{m} \approx 159\ \text{km}.$$

On day 5, with velocity and field both larger, the radius is about 130 kilometres. The radii stay at a hundred kilometres or a little more on all the days, extremely small compared with the 39 thousand kilometres of the magnetopause. The cyclotron period, which depends only on the field, goes from about 2.6 seconds on the first day to about 1.1 seconds on day 5. Leandro concludes that, on all the days of the logs, the protons of the wind stayed tied to the field lines that they were carrying.

::: figura libro-larmor
{"w":760,"h":285,"items":[{"t":"rect","p":[168.3,80,181.7,170],"c":"muted","r":0},{"t":"text","p":[259.8,74],"s":"solar wind","c":"ax","size":10},{"t":"axes","o":[90,250],"x":[660,"B, nT"],"y":[225,"Larmor radius, km"],"sx":260,"sy":50,"xt":[[0,"1"],[1,"10"],[2,"100"]],"yt":[[0,"10¹"],[1,"10²"],[2,"10³"],[3,"10⁴"]]},{"t":"plot","o":[90,250],"sx":260,"sy":50,"pts":[[0,2.6207474],[0.04,2.5807474],[0.08,2.5407474],[0.12,2.5007474],[0.16,2.4607474],[0.2,2.4207474],[0.24,2.3807474],[0.28,2.3407474],[0.32,2.3007474],[0.36,2.2607474],[0.4,2.2207474],[0.44,2.1807474],[0.48,2.1407474],[0.52,2.1007474],[0.56,2.0607474],[0.6,2.0207474],[0.64,1.9807474],[0.68,1.9407474],[0.72,1.9007474],[0.76,1.8607474],[0.8,1.8207474],[0.84,1.7807474],[0.88,1.7407474],[0.92,1.7007474],[0.96,1.6607474],[1,1.6207474],[1.04,1.5807474],[1.08,1.5407474],[1.12,1.5007474],[1.16,1.4607474],[1.2,1.4207474],[1.24,1.3807474],[1.28,1.3407474],[1.32,1.3007474],[1.36,1.2607474],[1.4,1.2207474],[1.44,1.1807474],[1.48,1.1407474],[1.52,1.1007474],[1.56,1.0607474],[1.6,1.0207474],[1.64,0.9807474],[1.68,0.9407474],[1.72,0.9007474],[1.76,0.8607474],[1.8,0.8207474],[1.84,0.7807474],[1.88,0.7407474],[1.92,0.7007474],[1.96,0.6607474],[2,0.6207474]],"c":"force2","w":2.4},{"t":"text","p":[616,223],"s":"400 km/s","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":260,"sy":50,"pts":[[0,2.9217774],[0.04,2.8817774],[0.08,2.8417774],[0.12,2.8017774],[0.16,2.7617774],[0.2,2.7217774],[0.24,2.6817774],[0.28,2.6417774],[0.32,2.6017774],[0.36,2.5617774],[0.4,2.5217774],[0.44,2.4817774],[0.48,2.4417774],[0.52,2.4017774],[0.56,2.3617774],[0.6,2.3217774],[0.64,2.2817774],[0.68,2.2417774],[0.72,2.2017774],[0.76,2.1617774],[0.8,2.1217774],[0.84,2.0817774],[0.88,2.0417774],[0.92,2.0017774],[0.96,1.9617774],[1,1.9217774],[1.04,1.8817774],[1.08,1.8417774],[1.12,1.8017774],[1.16,1.7617774],[1.2,1.7217774],[1.24,1.6817774],[1.28,1.6417774],[1.32,1.6017774],[1.36,1.5617774],[1.4,1.5217774],[1.44,1.4817774],[1.48,1.4417774],[1.52,1.4017774],[1.56,1.3617774],[1.6,1.3217774],[1.64,1.2817774],[1.68,1.2417774],[1.72,1.2017774],[1.76,1.1617774],[1.8,1.1217774],[1.84,1.0817774],[1.88,1.0417774],[1.92,1.0017774],[1.96,0.9617774],[2,0.9217774]],"c":"force","w":2.4},{"t":"text","p":[616,207.9],"s":"800 km/s","c":"force","size":10,"a":"start"},{"t":"circle","p":[271.7,153.9,5],"c":"accent"},{"t":"text","p":[279.7,169.9],"s":"5 nT, about 840 km","c":"accent","size":10,"a":"start"}]}
---
Larmor radius of a proton as a function of the magnetic field, for velocities perpendicular to the field of $400$ and $800$ km/s, on logarithmic scales. The radius is inversely proportional to the field and proportional to the velocity. The band indicates the typical fields of the solar wind at the distance of the Earth.
:::

## The field and the plasma {#congelato}

Ginevra proposes one last check. If the field is frozen into the plasma, when the plasma is compressed the field lines crowd together along with the particles, and the field grows with the density. Leandro calculates the ratio of field to density: 0.60, 0.75, 0.68 and 0.88 nanoteslas per proton per cubic centimetre on the first four days, 0.68 on day 5, then 0.73, 0.83 and 0.82. The ratio oscillates, because the wind of each day comes from different regions of the corona, and meanwhile it stays of the same order even when the density doubles: the cloud of day 5 was plasma compressed together with its field, as predicted. Ginevra adds that the complete model is more complicated, because compression also changes the shape of the lines, and that two quantities growing together are already enough to show that field and plasma travel as one.

## The pressure of the field {#confronto}

Finally Leandro compares the dynamic pressure with the pressure of the field of the wind, $B^2/(2\mu_0)$. On the first day, with 25 nanoteslas, the magnetic pressure is about 0.25 nanopascals, forty times less than the dynamic pressure. On day 5, with 58 nanoteslas, it is about 1.3 nanopascals, against 74. In the wind of the star the motion of the plasma dominates, and drags the field with it. Near the planet the roles are reversed: at the magnetopause the pressure of the planetary field is equal to that of the wind, and inside it exceeds it, and there the field guides the particles.

## Day 5 seen from the ground {#terra}

Ginevra compares the logs of the probe with those of the magnetometer of the Vasol station on the same days. About an hour after the probe had recorded the jump in the wind, the field at the ground grew by some thirty nanoteslas in a few minutes: the cloud had compressed the magnetosphere, and the currents on the magnetopause, pushed closer to the planet, had strengthened its field. In the hours that followed the field at the ground instead went down by more than a hundred nanoteslas below the normal value, and took more than a day to return to it. Leandro asks what weakened the field. Ginevra explains to him that the storm had filled the belts with particles, and that their drifts, opposite for protons and electrons, formed around the planet a ring current with a field opposite to the planetary one. The two trends, a brief rise and a long fall, are the signature that every magnetometer records when a storm arrives.

## Summary {#riassunto}

The logs of the Rasol probe show an ordinary wind with a dynamic pressure $nm_pv^2$ of about 10 nanopascals and a stellar cloud, on day 5, with a pressure seven times greater. The magnetopause, which depends on the power $-1/6$ of the pressure, went down from about 6.9 to about 4.9 planetary radii. The Larmor radii of the protons, of a hundred kilometres or so, stayed much smaller than the size of the magnetosphere, and the cyclotron period went down as the field increased. The field grew together with the density, as predicted for a field frozen into the plasma. In the wind the magnetic pressure is much smaller than the dynamic one.

## Check questions {#controllo}

::: esercizio The pressure on day 6 [base]
Calculate the dynamic pressure of the wind on day 6, with 650 km/s and 60 protons per cm³.
>>> soluzione
$P = 60\times10^{6}\times1.673\times10^{-27}\times(6.5\times10^{5})^2 \approx 4.2\times10^{-8}$ Pa, about 42 nPa.
:::

::: esercizio The magnetopause on day 6 [medio]
With $2B_0^2/\mu_0 = 1.08\times10^{-3}$ Pa, where was the magnetopause on day 6?
>>> soluzione
$(1.08\times10^{-3}/4.24\times10^{-8})^{1/6} = (2.5\times10^{4})^{1/6} \approx 5.4$ planetary radii.
:::

::: esercizio The period on day 7 [medio]
How long did a proton take to turn once around the field on day 7? And what was the Larmor radius at the velocity of the wind?
>>> soluzione
$T = 2\pi m_p/(eB) = 2\pi\times1.673\times10^{-27}/(1.602\times10^{-19}\times3.3\times10^{-8}) \approx 2.0$ s; $r = m_pv/(eB) \approx 8.70\times10^{-22}/5.29\times10^{-27} \approx 1.6\times10^{5}$ m, about 165 km.
:::

::: esercizio The pressure that moves it by half [avanzato]
By how much would the pressure have had to grow, compared with the quiet days, to bring the magnetopause from 6.9 to 3.0 planetary radii? What would happen to satellites at four radii?
>>> soluzione
The distance goes as $P^{-1/6}$, so the pressure has to grow by a factor of $(6.9/3.0)^6 \approx 150$, to about 1500 nPa. The satellites at four radii would find themselves in the wind of the star, outside the magnetosphere.
:::
