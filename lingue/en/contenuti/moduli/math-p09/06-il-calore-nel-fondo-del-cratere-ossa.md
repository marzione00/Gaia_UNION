---
id: m06
titolo: The heat in the floor of the Ossa crater
sottotitolo: An estimate of the depth reached by the variation of the day and by that of the year in the ground of a crater, with the diffusion model; the penetration depth of an oscillation, the delay of the maximum, the comparison between the day and the year, the cooling time of the zone heated by the impact and the weight of the uncertain diffusivity
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: decay of the modes in the heat equation; random walk and diffusion; Fick's law and conservation balance; complex exponential and harmonic oscillator
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Il flusso di materia e il flusso di calore”, “Ogni frequenza possiede un proprio tempo di decadimento” and “Un’esponenziale come legge di evoluzione”; the value of the diffusivity of the ground and the measurements are hypotheses of this estimate
---
## A young crater {#cratere}

The Ossa crater opens in the plain a few kilometres from the colony {{colonia}}: 89 metres wide and 9 deep, with its edge still sharp. The body that dug it measured about four and a half metres and arrived at least at the planet’s escape velocity, almost 13 kilometres per second; the thin air slows small bodies, and only the large ones reach the ground. Olindo estimates the energy of the impact: an iron sphere of that diameter has a volume of about 48 cubic metres and a mass of about 370 tonnes, and at 84 megajoules per kilogram it carries about $3\cdot10^{13}$ joules, equal to about seven kilotons of TNT. A part of this energy has remained in the ground as heat. Arduino Tamburrini has driven into the floor of the crater a series of temperature probes at different depths, and Gelsomina Rapisarda’s class has to predict what they will measure. Olindo Ceccarelli asks two questions: to what depth does the heat of the planet’s very long day arrive? And does the floor of the crater still keep the heat of the impact?

## An oscillation that goes down into the ground {#onda}

Gelsomina describes the ground with the heat equation in one dimension, $T_t=\alpha T_{zz}$, where $z$ is the depth. At the surface the temperature oscillates with the period of the day, $P$: Gelsomina writes it as the real part of $A\,e^{i\omega t}$, with $\omega=2\pi/P$. Looking for a solution of the form $e^{i\omega t}e^{-\gamma z}$, the equation requires $\gamma^2=i\omega/\alpha$, and the root with positive real part, the only one that does not grow in depth, is $\gamma=(1+i)/\delta$, with
$$\delta=\sqrt{\frac{2\alpha}\omega}=\sqrt{\frac{\alpha P}\pi}.$$
The solution is
$$T(z,t)=\overline T+A\,e^{-z/\delta}\cos\Big(\omega t-\frac z\delta\Big).$$
The amplitude is reduced by a factor $e$ at every depth $\delta$, and the maximum arrives late, by one radian of phase for every $\delta$. Gelsomina stresses the link with frequencies: faster oscillations penetrate less, because $\delta$ is proportional to the square root of the period. The maximum goes down into the ground like a very slow wave, which covers a depth $\delta$ in a time equal to $P/(2\pi)$; with the values of this planet, as will be seen, it advances about one centimetre an hour and dies away after a few decimetres.

## The day and the year {#stima}

To estimate $\delta$ the diffusivity of the ground is needed, which Arduino has not yet measured. The floor of the crater is covered with porous debris; in the thin air heat passes badly between the grains, and Arduino proposes as a working hypothesis $\alpha\approx10^{-7}$ square metres per second, a value typical of dry and loosely packed sands. The planet’s day lasts about 47.8 hours, that is about $1.7\cdot10^5$ seconds, and the estimate gives
$$\delta\approx\sqrt{\frac{10^{-7}\cdot1.7\cdot10^5}{3.14}}\approx0.074\ \text{metres}.$$
The variation of the day, about 40 degrees between the maximum and the minimum at the surface, is reduced to about two fifths at 7 centimetres, to about a tenth at 17 centimetres, and at 30 centimetres it is less than one degree. The maximum, at 7 centimetres, arrives with a delay of about a sixth of the day, almost eight hours.

The year lasts 201 Earth days, a hundred times as long as the planet’s day. The penetration depth of the oscillation of the year is therefore ten times greater, about 74 centimetres. Olindo notes the practical consequence: at a depth of one metre the ground hardly feels the alternation of day and night any more, and still feels, damped, that of the seasons. Gelsomina recalls that the same principle explains why cellars on Earth stay cool in summer. Arduino adds a consequence for the colony: water tanks buried at a depth of a metre and a half stay almost at the mean temperature of the ground for the whole of the planet’s day, while those at the surface heat up by tens of degrees every noon. To preserve water and reduce the work of the atmospheric processors it is best to dig.

## How much the hypothesis weighs {#incertezza}

Gelsomina asks the class to vary the diffusivity. With $\alpha=3\cdot10^{-8}$, a value for very porous ground, the depth of the day falls to about 4 centimetres; with $3\cdot10^{-7}$, for compact ground, it rises to about 13. A factor of 10 on the diffusivity changes the depth only by a factor $\sqrt{10}\approx3.2$, because $\delta$ depends on the square root. The estimate is therefore robust: whatever the ground, the variation of the day stays confined to the first few decimetres.

Arduino proposes reversing the argument once the probes have collected the data. The ratio between the amplitudes at two depths and the delay between their maxima both depend only on $\delta$, and allow the diffusivity of the ground of the crater to be measured. The two estimates, from the amplitude and from the delay, will have to coincide: if they do not coincide, the model of a homogeneous ground is wrong. Arduino has programmed the probes, placed at 0, 5, 10, 20 and 40 centimetres, to record one temperature every hour for ten of the planet’s days. From each series the discrete Fourier transform will extract the coefficient of the oscillation of one turn a day: its modulus will give the amplitude at that depth, its angle the delay of the maximum. The other frequencies, produced by dust clouds and by days more or less clear, will end up in different coefficients and will disturb the estimate little.

## The heat of the impact {#impatto}

For Olindo’s second question, Gelsomina uses the time scale of diffusion: a contrast of temperature over a distance $\ell$ fades in a time of the order of $\ell^2/\alpha$. The zone heated by the impact has dimensions similar to the depth of the crater, about 9 metres. With the same diffusivity,
$$t\approx\frac{9^2}{10^{-7}}\approx8\cdot10^8\ \text{seconds},$$
about 26 Earth years. With a diffusivity three times as large the time falls to less than ten years. The crater is young for geologists, who measure ages in thousands of years; the heat of the impact was dispersed in a few decades, and today the floor follows only the rhythm of the day and of the seasons.

Olindo asks why the time grows with the square of the distance. Gelsomina traces it back to the random walk: thermal energy moves like a crowd of particles that take random steps, and the typical displacement grows like the square root of the time. To move twice as far away four times as many steps are needed.

## What remains {#bilancio}

The estimate shows how far a periodic perturbation arrives in a medium that diffuses heat: a depth proportional to the square root of the period and of the diffusivity, with an amplitude that decreases exponentially and a maximum that arrives late. The dependence on the square root makes the estimate insensitive to the most uncertain hypothesis, and the scale $\ell^2/\alpha$ gives in one line the cooling time of a hot zone.

## Check questions {#controllo}

::: esercizio An Earth day [base]
With the same diffusivity of $10^{-7}$ square metres per second, how far would the variation of an Earth day of 24 hours penetrate?
>>> soluzione
The period is about half that of the planet, so $\delta$ is reduced by a factor $\sqrt2$: about 5.2 centimetres.
:::

::: esercizio The amplitude at 15 centimetres [base]
With $\delta=7.4$ centimetres and a variation of 40 degrees at the surface, what is the variation at 15 centimetres?
>>> soluzione
$40\,e^{-15/7.4}\approx40\cdot0.13\approx5.3$ degrees.
:::

::: esercizio The diffusivity from the probes [medio]
The probes measure at 10 centimetres a variation equal to a fifth of the one at the surface. What value of $\delta$ and what diffusivity are obtained from it?
>>> soluzione
$e^{-10/\delta}=0.2$ gives $\delta=10/\ln5\approx6.2$ centimetres. From $\delta=\sqrt{\alpha P/\pi}$ we obtain $\alpha=\pi\delta^2/P\approx3.14\cdot0.062^2/(1.72\cdot10^5)\approx7\cdot10^{-8}$ square metres per second.
:::
