---
id: m12
titolo: The winds of the chimneys
sottotitolo: Twelve hours of recordings from an anemometer, three different means and an index that says how constant the wind is
tipo: dati
livello: applica
minuti: 35
luogo: raro:camini
concetti: Cartesian components; sum and difference of vectors; polar coordinates and course angles; unit vectors and product by a scalar; uncertainty of vector measurements; magnitude, line of action and direction
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Sum and difference: composing displacements, velocities and forces” and “Vector measurements, resolution and uncertainty”; World Meteorological Organization, Guide to Instruments and Methods of Observation, chapter on wind; the data are invented
---
## An anemometer among the rock towers {#camini}

To the north-west of the colony the wind has carved out of the soft rock a group of chimneys, columns up to twenty metres high with a cap of harder rock at the top. The colony’s geologists want to know from which direction the wind really blows at that point, because the shape of the chimneys keeps a memory of thousands of years of it. For one day the team installs an ultrasonic anemometer on a three-metre pole, at the centre of the group, and records the speed and direction of the wind every hour.

## The meteorologists’ convention {#convenzione}

The first thing to clear up is the convention. In meteorology the direction of the wind indicates the point of the compass from which the wind comes, counted like a course: a wind of 270 degrees blows from the west towards the east. The velocity vector of the air therefore points in the opposite sense to the direction declared. It is the third convention on angles met on this planet, after the navigators’ course and the mathematicians’ angle, and confusing it with the others reverses the sense of the wind.

With the $x$ axis towards the east and the $y$ axis towards the north, a wind of speed $s$ that comes from the direction $\delta$ has components

$$ u = -s\sin\delta, \qquad v = -s\cos\delta . $$

The minus signs translate the convention: a wind from the west, with $\delta = 270^\circ$, has $\sin\delta = -1$ and therefore $u = +s$, that is it blows towards the east.

## The recordings {#dati}

| Hour | Speed (m/s) | Direction of origin | $u$ (m/s) | $v$ (m/s) |
|---|---|---|---|---|
| 1 | 7.2 | 250° | 6.77 | 2.46 |
| 2 | 8.1 | 245° | 7.34 | 3.42 |
| 3 | 6.5 | 260° | 6.40 | 1.13 |
| 4 | 9.0 | 255° | 8.69 | 2.33 |
| 5 | 7.8 | 240° | 6.75 | 3.90 |
| 6 | 5.2 | 270° | 5.20 | 0.00 |
| 7 | 3.1 | 300° | 2.68 | −1.55 |
| 8 | 2.4 | 330° | 1.20 | −2.08 |
| 9 | 4.0 | 10° | −0.69 | −3.94 |
| 10 | 6.6 | 250° | 6.20 | 2.26 |
| 11 | 8.4 | 248° | 7.79 | 3.15 |
| 12 | 7.5 | 252° | 7.13 | 2.32 |
| Sum | 75.8 | | 65.47 | 13.40 |

For most of the day the wind blows from the west-south-west, between 240 and 260 degrees, with speeds of seven or eight metres per second. Between the sixth and the ninth hour it turns towards the north and weakens, because of a passage of cooler air from the hills, then it returns to its earlier direction.

## Three different means {#medie}

The team calculates three means, and obtains three answers.

The first is the scalar mean of the speed: the sum of the speeds divided by twelve, about 6.32 m/s. It says how much wind has passed the anemometer on average, whatever its direction. It is the quantity of interest to those who want to install a wind turbine, because the blades turn into the wind by themselves.

The second is the vector mean: the mean of the components, $\bar u \approx 65.47/12 \approx 5.46$ m/s and $\bar v \approx 13.40/12 \approx 1.12$ m/s. The mean vector has a magnitude of about 5.57 m/s and points on a course of about 78 degrees; the mean wind therefore comes from about 258 degrees. The magnitude of the vector mean is smaller than the mean of the magnitudes, because in the hours when the wind turns the components compensate one another in part. It is the quantity of interest to the geologists: it says where the sand is carried, on average, in the course of the day.

The third is the arithmetic mean of the directions, which one of the pupils calculates first: the sum of the twelve angles divided by twelve gives 242.5 degrees. The value seems reasonable, and it is wrong. The ninth reading, 10 degrees, represents a wind almost from the north, close to the readings of 330 and 300; in the arithmetic mean it weighs instead like an angle very far from all the others, and drags the result towards smaller values. If the wind of the ninth hour had arrived from 350 degrees instead of 10, a direction only twenty degrees away, the arithmetic mean would have risen by over 28 degrees. A mean that changes so much for such a small difference in the data is unreliable.

## To weight or not to weight the speed {#pesi}

The vector mean uses the speeds as weights: the hours of strong wind count more than those of weak wind. If only the prevailing direction is of interest, independently of the strength, the unit vectors can be averaged, that is vectors of magnitude one in the direction of each reading. With the data of the day the mean of the unit vectors indicates an origin of about 268 degrees, some ten degrees further west than the weighted mean: the hours of weak wind from the north-west and from the north, which counted little in the weighted mean, now weigh as much as the others.

Neither of the two means is the right one in absolute terms. The choice depends on the question. For the transport of sand, which grows a great deal with the speed of the wind, the geologists would even use weights stronger than the speed itself; to know where the air comes from most of the time, the mean of the unit vectors is more suitable.

## How constant the wind is {#costanza}

The ratio between the magnitude of the vector mean and the scalar mean of the speed is called the constancy of the wind, or persistence. It is one if the wind always blows in the same direction, and approaches zero if it changes direction at random. For the day at the chimneys it is about $5.57/6.32 \approx 0.88$: a very constant wind, like the one that shapes the crescent dunes of the plain. The magnitude of the mean of the unit vectors too, about 0.81, measures the same property without the weight of the speeds.

Persistence is an example of how a ratio between two means, one vector and one scalar, sums up in a single number a piece of information that neither of the two contains by itself.

## What the chimneys say {#interpretazione}

The rock chimneys are more eroded on the west-south-west side and have their sheltered part, on the east-north-east side, still covered with sand. Their shape therefore agrees with the vector mean of the day. To claim that this is the direction of thousands of years, however, a single day is very little, and the team proposes to leave the anemometer installed for a whole year of {{pianeta}}, that is about {{year|0}} Earth days, and to repeat the calculations season by season.

## Check questions {#controllo}

::: esercizio A reading in components [base]
The anemometer records a wind of 6.0 m/s coming from 300°. Work out the components $u$ and $v$ of the velocity of the air. In which direction is the air moving?
>>> soluzione
$u = -6.0\sin 300^\circ \approx 5.20$ m/s and $v = -6.0\cos 300^\circ = -3.00$ m/s. The air moves towards the east-south-east, on a course of 120°, opposite to the direction of origin.
:::

::: esercizio Opposite winds [medio]
In two consecutive hours the wind blows at 10 m/s, first from the east and then from the west. Work out the scalar mean of the speed, the magnitude of the vector mean and the persistence. What would a geologist say about the net transport of sand?
>>> soluzione
The scalar mean is 10 m/s; the two velocities are opposite, the vector mean is zero and the persistence is 0. The wind has moved sand in both directions, with a net transport of about zero, even though in each hour it moved a great deal.
:::
