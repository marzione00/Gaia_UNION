---
id: m06
titolo: The energy of a spinning planet
sottotitolo: An estimate, made at the weather station, of the energy and the angular momentum of the planet’s rotation, compared with the rotor of a turbine and with the energy that humanity consumes in a year
tipo: stima
livello: applica
minuti: 35
luogo: sito:stazione
concetti: rotational kinetic energy; moment of inertia; notable moments of inertia; angular momentum; rotation of the planet; flywheels and energy storage
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraphs “Notable moments of inertia” and “Rotational energy and rolling”; Energy Institute, Statistical Review of World Energy 2026, on world energy consumption in 2025; F. D. Stacey, P. M. Davis, Physics of the Earth (Cambridge University Press, 2008), on the moment of inertia of the Earth
c-om: 2*pi/(dayH*3600)*1e5
c-iu: 0.4*M*(R*1000)^2/1e37
c-ip: 0.33*M*(R*1000)^2/1e37
c-kr: 0.5*0.33*M*(R*1000)^2*(2*pi/(dayH*3600))^2/1e29
c-lp: 0.33*M*(R*1000)^2*2*pi/(dayH*3600)/1e33
c-it: 12000*50^2/1e7
c-kt: 0.5*12000*50^2*(15*2*pi/60)^2/1e6
c-kh: 0.5*12000*50^2*(15*2*pi/60)^2/3.6e6
c-ra: 0.5*0.33*M*(R*1000)^2*(2*pi/(dayH*3600))^2/6e20/1e6
c-dt: dayH*3600*6e20/(2*0.5*0.33*M*(R*1000)^2*(2*pi/(dayH*3600))^2)*1e6
c-mm: M/1e24
c-sc: 0.5*12000*50^2*(15*2*pi/60)^2/3.6e6*3600/(20000/24)
---
## A question at the station {#domanda}

The weather station on the plain to the north of {{colonia}} measures the wind for the wind power station: cup anemometers on three lattice towers, a log that notes speed and direction every ten minutes. Henrik Aalto takes a class there to show how it is decided where to mount a new turbine, and a student asks him a question far from the wind: the turbines turn, the planet turns; how much energy is there in the rotation of the planet?

Henrik proposes estimating it together, with the few data that the station knows by heart. The mass of the planet, its radius, the length of the day and an idea of how the mass is distributed inside are needed.

## The data {#dati}

The planet has a mass of about {{mm|2}} × 10²⁴ kg and a radius of about {{R|0}} km. The day lasts {{dayH|1}} hours, and the angular velocity of rotation is $2\pi$ divided by the length of the day in seconds, about {{om|2}} hundred-thousandths of a radian per second. Strictly speaking the day that counts is the one measured with respect to the stars, a little shorter than the solar day, but for an estimate the difference is negligible.

## The moment of inertia of a planet {#inerzia}

If the planet were a uniform sphere, its moment of inertia would be $\tfrac25 MR^2$, about {{iu|1}} × 10³⁷ kg·m². A rocky planet, however, has an iron core denser than the mantle, and the mass concentrated towards the centre lowers the moment of inertia. For the Earth the ratio between the moment of inertia and $MR^2$ is about 0.33, measured from the precession of the axis and from the orbits of satellites. Henrik assumes the same value for the planet, which has a similar density: the moment of inertia becomes about {{ip|1}} × 10³⁷ kg·m².

## The calculation {#conto}

The kinetic energy of rotation is $\tfrac12 I \omega^2$:

$$ K \approx \tfrac12 \times 0.33\, M R^2\, \omega^2 \approx {{kr|1}} \times 10^{29}\ \text{J} . $$

The angular momentum is $I\omega$, about {{lp|1}} × 10³³ kg·m²/s. For the Earth, with a longer day and a slightly greater mass and radius, the energy of rotation is about $2 \times 10^{29}$ J.

## The comparisons {#confronti}

The number is hard to imagine, and Henrik compares it with two more familiar quantities. The first is the rotor of one of the large turbines of the power station: three blades fifty metres long, of about twelve tonnes each, which turn at fifteen revolutions per minute. Treating every blade as a uniform rod rotating about one end, with moment of inertia $\tfrac13 m L^2$, the rotor has a moment of inertia of about {{it|1}} × 10⁷ kg·m² and an energy of rotation of about {{kt|0}} MJ, that is about {{kh|0}} kWh. It is the estimate of a maximum value, because real blades have their mass concentrated towards the hub, where they are thicker.

The second quantity is the energy that humanity consumes. In 2025, according to the statistical review of the Energy Institute, world consumption of primary energy exceeded six hundred exajoules for the first time, $6 \times 10^{20}$ J. The energy of rotation of the planet would be enough for about {{ra|0}} million years of that consumption.

## How much longer the day would become {#giorno}

Henrik pushes the estimate one step further. If an imaginary technology extracted from the rotation of the planet the entire annual consumption of humanity, by how much would the day lengthen? Since the energy is proportional to the square of the angular velocity, a small relative change in the energy produces a relative change in the angular velocity half as large, and the length of the day grows in the same proportion:

$$ \frac{\Delta T}{T} \approx \frac{\Delta K}{2K} . $$

With the numbers of the estimate, the day would lengthen by about {{dt|0}} microseconds a year. The tides, on Earth, lengthen the day by about two thousandths of a second a century, twenty microseconds a year: a civilisation that lived on energy drawn from the rotation would act on the day with an effect of the same order of magnitude as that of the tides on Earth. The student notes that the turbines of the colony, fortunately, take their energy from the wind, which the star feeds by heating the atmosphere unevenly; the rotation of the planet decides only which way the winds turn.

## The wind and the rotation {#vento}

The student also asks whether the turbines, by braking the wind, brake the planet too. Henrik answers with angular momentum. The planet and its atmosphere form a system on which the star exerts only a very small torque, that of the tides; the total angular momentum of the system therefore stays constant. The turbines, the wind and the surface exchange angular momentum with one another, with forces internal to the system, and whatever the turbines take from the air ends up, through their towers, in the rock. The sum does not change.

The internal exchanges, however, can be seen. On Earth, when the great high-altitude winds strengthen in winter, the atmosphere gains angular momentum and the solid Earth loses it, turning a little more slowly; when the winds die down, the return of it speeds up the rotation. Measurements of the length of the day with atomic clocks and radio telescopes show these seasonal variations, of the order of a thousandth of a second. On {{pianeta}}, with a much thinner atmosphere, the effect should be smaller, and measuring it would require instruments that the colony is still building.

## The uncertainties {#incertezze}

The estimate has two weak points. The factor 0.33 is taken from the Earth; for a planet with a larger or smaller core it might be 0.30 or 0.36, with an error of about ten percentage points on the energy. The mass and the radius, instead, are known precisely from orbital measurements. The order of magnitude, $10^{29}$ joules, is therefore solid, and the comparison with the energy of humanity has a margin of many orders of magnitude.

## Check questions {#controllo}

::: esercizio The uniform sphere [base]
By how much would the estimate of the energy of rotation change if the planet were a uniform sphere?
>>> soluzione
The factor would pass from 0.33 to 0.40, and the energy would grow in the same proportion, by about 21%.
:::

::: esercizio The rotor and the colony [medio]
If the colony consumed 20 MWh a day, for how many seconds would the energy of rotation of one rotor of the estimate be enough to cover the consumption?
>>> soluzione
The colony consumes on average about 830 kW, that is 20 MWh divided by 24 hours. The rotor contains about {{kh|0}} kWh, which at that power cover the consumption for about {{sc|0}} s. A rotor is a very poor store of energy, and for this reason the colony uses flywheels designed for the purpose.
:::

::: esercizio A shorter day [avanzato]
On an identical planet but with a day half as long, how would the energy and the angular momentum of rotation change?
>>> soluzione
The angular velocity doubles: the angular momentum doubles, the energy, proportional to the square, becomes four times as large.
:::
