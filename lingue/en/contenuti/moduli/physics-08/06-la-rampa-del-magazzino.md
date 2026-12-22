---
id: m06
titolo: The ramp of the warehouse
sottotitolo: An experiment with a trolley, a three-metre ramp and a light gate to check the conservation of energy and to measure how much of it friction takes away, in the warehouse of the outpost
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: conservation of mechanical energy; work of dissipative forces; kinetic energy; gravitational potential energy; kinetic energy theorem
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Conservation of mechanical energy and dissipation” and “Case studies and experimental activities”; measurements by Ananya Rao’s class, invented data built for the exercise
c-vi: sqrt(2*g*0.6)
c-ep: 2*g*0.6
c-ek: 0.5*2*(0.05/0.017)^2
c-dl: 2*g*0.6-0.5*2*(0.05/0.017)^2
c-ff: (2*g*0.6-0.5*2*(0.05/0.017)^2)/3
c-mu: (2*g*0.6-0.5*2*(0.05/0.017)^2)/3/(2*g*cos(asin(0.2)))
---
## The warehouse of the outpost {#magazzino}

The outpost to the south of the colony has a long, narrow warehouse, with a concrete floor and a loading ramp that the technicians use for bringing the trolleys down from the lorries. Ananya Rao and her classmates get permission to use it for an afternoon, with a two-kilogram laboratory trolley, four wheels on bearings and a five-centimetre flag fixed on top. The ramp is three metres long; at the foot, a light gate measures the time that the flag takes to pass in front of the beam. The question of the experiment is simple: does all the potential energy lost by the trolley on the way down become kinetic energy?

## The prediction {#previsione}

If the only force that does work is the weight, mechanical energy is conserved, and the trolley, starting from rest, arrives at the foot with $\tfrac12 m v^2 = m g h$. With the ramp raised by 60 cm at its high end, the prediction is $v = \sqrt{2 g h}$, about {{vi|2}} m/s. The mass of the trolley, the length of the ramp and its shape do not count. The prediction ignores three effects: the friction in the bearings and between wheels and ramp, air resistance and the kinetic energy of rotation of the wheels. The air of the planet is so thin that its resistance, at the velocities of the trolley, is altogether negligible; the wheels are light, and their rotation absorbs less than one per cent of the energy. There remains friction, and it is precisely what the experiment wants to measure.

## The measurement {#misura}

The class repeats the descent for four heights of the high end, releasing the trolley from rest with a snap catch, always from the same point, and measures the time of passage five times for each height. The velocity at the foot is the length of the flag divided by the time of passage.

| height (m) | mean time of passage (ms) | measured velocity (m/s) | velocity without friction (m/s) |
|---:|---:|---:|---:|
| 0.30 | 26.1 | 1.92 | 2.23 |
| 0.45 | 20.1 | 2.49 | 2.73 |
| 0.60 | 17.0 | 2.94 | 3.15 |
| 0.75 | 15.0 | 3.33 | 3.52 |

The measured velocities are always smaller than the predicted ones, as we expect if friction takes energy away. The absolute difference decreases a little as the height grows; the relative one decreases more, from 14 per cent for the lowest descent to 5 per cent for the highest.

## The energy lost {#perduta}

For the height of 60 cm, the trolley loses a potential energy $m g h$ of about {{ep|2}} J and arrives at the foot with a kinetic energy of about {{ek|2}} J. The difference, about {{dl|2}} J, is the energy taken away by friction along the three metres of the ramp, that is the work, with its sign changed, of the dissipative forces. Repeating the calculation for the other heights, the class finds very similar values: 1.29 J, 1.25 J, 1.27 J and 1.29 J, from the lowest descent to the highest.

The result has a simple explanation. The work of friction is the product of the friction force and the length travelled, and the length is always the same, three metres. The force of rolling friction is proportional to the normal force, which is $m g \cos\theta$ and changes very little for inclinations of a few degrees. The energy lost should therefore be almost independent of the height, with a decrease of about three hundredths of a joule between the least inclined ramp and the most inclined, and the data, within their uncertainties, confirm it.

## The coefficient of friction {#coefficiente}

From the energy lost we obtain the average friction force: divided by three metres, the energy of about {{dl|2}} J gives a force of about {{ff|2}} N. The ratio between this force and the normal force, the effective coefficient of rolling friction of the trolley, is about {{mu|3}}. The value includes the friction of the bearings, that of the wheels on the concrete of the ramp and the small contribution of the rotation of the wheels. It is a typical value for a laboratory trolley on bearings.

## The uncertainties {#incertezze}

The light gate measures the times with a resolution of a tenth of a millisecond, and the dispersion of the five measurements is about two tenths of a millisecond: the uncertainty on the velocity is about one per cent, and that on the kinetic energy two per cent, about 0.2 J. The energy lost, which is a difference between two large and close numbers, therefore has a much larger relative uncertainty, about fifteen per cent. It is a general lesson: when a quantity is obtained as the difference of two similar measurements, the relative uncertainty grows. The differences between the four values of the energy lost, of a few hundredths of a joule, are smaller than the uncertainty: the data are compatible with a constant energy lost, and the small decrease predicted remains below what the measurement can reveal.

## What the class learns from it {#conclusione}

The conservation of mechanical energy, with the weight alone, predicts velocities a little higher than those measured. The correct balance, which includes the work of friction, explains the data of all four heights with a single coefficient. The class concludes that the model with a constant rolling friction describes the ramp well, and that the energy taken away by friction, a little more than one joule per descent, becomes internal energy of the bearings, of the wheels and of the concrete, which warm up by an amount too small to be measured with a thermometer.

## The planet and the Earth {#terra}

Ananya proposes comparing the result with the one that the same class would obtain on Earth. With the same ramp and the same trolley, the velocity without friction at the foot would grow with the square root of gravity, and the potential energy lost would be about 19 per cent larger. Rolling friction too would grow in the same proportion, because it is proportional to the normal force, and so to the weight. The ratio between the energy dissipated and the potential energy lost, which depends only on the coefficient and on the inclination, would stay the same. The conclusion of the experiment, the model of a constant rolling friction, is therefore independent of the planet on which it is checked; only the numbers change.

## Exercises {#esercizi}

::: esercizio A longer ramp [medio]
If the ramp were 6 m long instead of 3, with the same height of 60 cm, what velocity would the class expect at the foot?
>>> soluzione
The energy lost doubles, about 2.53 J, and the kinetic energy at the foot falls to about $9.92 - 2.53 \approx 7.39$ J. The velocity is $\sqrt{2 \times 7.39/2} \approx 2.72$ m/s.
:::

::: esercizio The difference of two close numbers [base]
With an uncertainty of 0.2 J on the kinetic energy and of 0.05 J on the potential energy, what uncertainty does the energy lost, about 1.26 J, have? What relative uncertainty?
>>> soluzione
Adding the uncertainties, about 0.25 J; the relative uncertainty is about 20 per cent. Combining them as independent uncertainties, about 0.21 J, a little less than 17 per cent.
:::
