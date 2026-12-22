---
id: m06
titolo: The scale of speeds
sottotitolo: From drifting continents to light, seventeen orders of magnitude of uniform motions estimated beside a meteorite
tipo: stima
livello: applica
minuti: 30
luogo: minore:meteorite
concetti: units of speed and conversions; average velocity; uniform motions of sound and light; uniform rectilinear motion; models and domain of validity
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraph “Velocity: how quickly position changes”; C. DeMets, R. Gordon and D. Argus, Geologically current plate motions, Geophysical Journal International 181 (2010) 1; the estimates for the planet use the data of its record
c-hv: 0.12/(365.25*86400)
c-dv: 0.025/(365.25*86400)
c-gv: 0.11/86400
c-rv: 2*pi*R*1000/(dayH*3600)
c-ov: 2*pi*a*1.496e11/(year*86400)/1000
c-lc: 2*pi*R*1000/299792458
c-rt: 299792458/dv
---
## A stone from far away {#sasso}

On a gravel slope near the colony, Noah Brandt found an iron meteorite as big as a fist, its surface melted and furrowed by friction with the atmosphere. The stone arrived on the planet at a speed of several kilometres per second. On the same afternoon Noah filmed a jellyfish moving at a metre and a half per second, and read in Mirela Popescu’s notebook that the glacier flows at eleven centimetres a day. The question comes to him naturally: between the slowest motion known and the fastest, how many orders of magnitude are there?

Answering requires estimates, more than measurements: for each motion the order of magnitude is enough, that is the nearest power of ten, together with an idea of the uncertainty.

## Starting from the slowest {#lenti}

Hair grows by about one centimetre a month, that is by about a dozen centimetres a year. An Earth year lasts about $3.16 \times 10^7$ seconds, and the speed of growth is about {{hv}} metres per second, a few billionths. It is an almost uniform motion over times of weeks, and people who have their hair cut check it at every visit to the barber.

The plates of the Earth’s crust move even more slowly. The Atlantic Ocean widens by about two and a half centimetres a year, because the American plates and the Eurasian and African plates are moving apart along the Mid-Atlantic Ridge. In metres per second this is about {{dv}}, less than a billionth. Over an interval of one year the motion cannot be told from immobility; over millions of years it has opened an ocean thousands of kilometres wide.

The colony’s glacier, with 0.11 metres a day, goes at about {{gv}} metres per second: more than a thousand times faster than the continents, and a million times slower than a person walking.

## Everyday speeds {#quotidiane}

A person walking goes at about 1.4 metres per second, Noah’s jellyfish at 1.5, the little mine train at 6, a rover on the track at about ten. These are the speeds for which intuition works, those that are judged by eye. Sound in the planet’s air, at about 250 metres per second, is already at the limit: it is too fast to follow, and slow enough to keep us waiting, like the boom of the geyser.

## The planet that turns and runs {#pianeta}

Every point of the equator of {{pianeta}} completes a turn in a day. With a radius of {{R|0}} kilometres and a day of {{dayH|1}} hours, the speed of rotation at the equator is about {{rv|0}} metres per second, faster than sound in the planet’s air. Nobody notices it, because the ground, the air and the settlers move together: it is a uniform motion common to everything around, and a common uniform motion is not perceived.

The planet, meanwhile, revolves around its star. Its orbit is almost circular, with a radius of {{a|3}} astronomical units, and it travels along it in {{year|1}} Earth days. The orbital speed is about

$$ v = \frac{2\pi a}{T} \approx {{ov|1}}\ \mathrm{km/s} , $$

more than that of the Earth, which travels along its orbit at about 30 kilometres per second. Noah’s meteorite arrived at a speed of the same order: a body that falls on the planet from far away arrives at the top of the atmosphere at least at the escape velocity, about {{vesc|1}} kilometres per second, and often much more.

## Up to light {#luce}

At the top of the scale there is light, with 299,792,458 metres per second. A ray of light would go round the planet’s equator in about {{lc|3}} seconds. The ratio between the speed of light and that of the Earth’s continents is about {{rt}}: more than seventeen orders of magnitude. On a graph with a linear scale, the two extremes could not be on the same sheet; logarithmic scales are needed, in which every mark corresponds to a factor of ten.

## Drawing the scale {#disegnare}

Noah draws the scale on a strip of paper eighteen centimetres long, with a mark every centimetre. Every mark is a power of ten in metres per second: the first is $10^{-10}$, the second $10^{-9}$, and so on up to $10^{8}$, about the speed of light. To place a speed on the strip it is enough to calculate its decimal logarithm: the continents, with about $8 \times 10^{-10}$ m/s, fall just below the mark of $10^{-9}$; the glacier, with a little more than $10^{-6}$, is just above its mark; a person walking, with 1.4 m/s, is a little above the zero mark, that is 1 m/s.

On a scale made in this way, the distance between two points measures the ratio between the speeds, instead of their difference. A person’s walk and the run of a rover are less than a centimetre apart, because a rover goes less than ten times faster than someone walking; the glacier and the person are six centimetres apart, because the ratio between their speeds is a million. Logarithmic scales are the natural tool when the quantities to be compared extend over many orders of magnitude, and they appear in the measurement of sounds in decibels, in the acidity of solutions and in the brightness of the stars.

## How uncertain these estimates are {#incertezza}

The estimates of the scale have very different uncertainties. The speed of light is exact by definition. That of the orbit is known apart from the eccentricity, which is small. That of hair varies from person to person by a factor of about two. That of the continents depends on the plate: the Pacific moves more than twice as fast as the Atlantic. For a logarithmic scale that goes from $10^{-9}$ to $10^8$ metres per second, none of these uncertainties matters: every motion stays at its mark. It is the advantage of order-of-magnitude estimates, which allow reliable comparisons even with uncertain numbers.

## Check questions {#controllo}

::: esercizio The glacier and the life of a settler [base]
How far does the ice at the centre of the tongue move in eighty Earth years, at 0.11 m a day? And the Earth’s crust, at 2.5 cm a year?
>>> soluzione
The ice: $0.11 \times 365.25 \times 80 \approx 3200$ m, about three kilometres. The crust: $0.025 \times 80 = 2$ m.
:::

::: esercizio Light and sound [medio]
How many orders of magnitude separate the speed of light from that of sound in the planet’s air? How long do light and sound take to travel the 300 m of the colony’s straight street?
>>> soluzione
$3 \times 10^8/250 \approx 1.2 \times 10^6$: about six orders of magnitude. Light takes a microsecond, sound 1.2 s.
:::

::: esercizio Rotation and orbit [medio]
What is the ratio between the orbital speed of the planet and its speed of rotation at the equator? How many centimetres apart would the two speeds be on Noah’s strip, with one centimetre for every factor of ten?
>>> soluzione
The ratio is about ${{ov|1}} \times 1000/{{rv|0}} \approx 82$. The decimal logarithm of 82 is about 1.9: the two speeds would be about 1.9 cm apart.
:::
