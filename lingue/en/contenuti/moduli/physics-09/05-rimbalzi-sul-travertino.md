---
id: m05
titolo: Bounces on the travertine
sottotitolo: An experiment on the limestone terraces to measure the coefficient of restitution of two balls by listening to the rhythm of their bounces, and to compare the method of the ear with that of the heights
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:travertino
concetti: coefficient of restitution; inelastic collisions; kinetic energy in collisions; momentum; impulse of a force
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; laboratory notebook of Yara Costa, invented data built for the exercise; R. Cross, Physics of Baseball and Softball (Springer, 2011), chapter 7
c-t0: sqrt(2/g)
c-v0: sqrt(2*g)
c-tot: sqrt(2/g)*(1+0.8)/(1-0.8)
c-tw: sqrt(2/g)*(1+0.55)/(1-0.55)
c-te: sqrt(2/9.80665)
c-fi: 0.06*sqrt(2*g)*1.8/0.004
---
## The terraces {#terrazze}

The travertine terraces, above the harbour, are steps of limestone deposited by the hot waters of a spring, with surfaces as hard, flat and smooth as a floor. Yara Costa chooses them for an experiment on collisions that can be done without expensive instruments: dropping two balls from a height of one metre and measuring their bounces. One is a solid rubber ball, the other a ball of hard wood of the same size. The quantity to be measured is the coefficient of restitution of each ball on travertine.

## Two methods {#metodi}

The most obvious method measures heights. The ratio between the height of the bounce and the starting height is the square of the coefficient of restitution, and a photograph is enough, or better a video, with a graduated rod in the background. The method has a drawback, however: the highest point of a bounce lasts an instant, and reading the height to a centimetre requires a high-speed camera.

The second method uses the ear, or better a recorder. Every bounce produces a sharp knock, and a phone resting on the terrace records it. The time between two successive knocks is the time of flight of the bounce: the ball goes up and comes down again with an initial velocity $v$, and returns to the ground after $2v/g$. The ratio between two successive intervals is therefore the ratio between two successive velocities of rebound, that is the coefficient of restitution. The times are read on the graph of the sound with a precision of one thousandth of a second, much better than the eye can read a height.

## The data {#dati}

Yara drops each ball ten times from one metre, and records the sound. The table gives, for one typical trial of each ball, the instants of the first six knocks, measured from the instant at which the ball is released.

| knock | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| rubber (s) | 0.413 | 1.074 | 1.603 | 2.026 | 2.364 | 2.635 |
| wood (s) | 0.413 | 0.868 | 1.117 | 1.255 | 1.331 | 1.372 |

The first knock arrives for both balls at the same instant, about {{t0|3}} s after the release: the time of fall from one metre on {{pianeta}}, equal for all bodies when air resistance is negligible. On Earth the same time would be about {{te|3}} s.

## The analysis {#analisi}

The intervals between successive knocks, for the rubber ball, are about 0.661, 0.529, 0.423, 0.338 and 0.271 seconds. Every interval is about eighty per cent of the previous one: the ratios are 0.800, 0.800, 0.799 and 0.802. The coefficient of restitution of the rubber on travertine is therefore about 0.80, constant from one bounce to the next. For the wood the intervals are 0.455, 0.249, 0.138, 0.076 and 0.041 seconds, with ratios of around 0.55: the coefficient is about 0.55.

The first interval allows a check. A ball that rebounds with velocity $e\,v_0$, where $v_0$ is the velocity of arrival after one metre of fall, about {{v0|2}} m/s, stays in flight for $2 e v_0/g$. For the rubber the calculation gives 0.661 s, exactly the measured value. The consistency between the time of fall, the first interval and the following ratios shows that the model, a constant coefficient and no air resistance, describes the bounces well.

From the coefficient we also obtain the height of the bounces: for the rubber, 64 centimetres at the first, 41 at the second, 26 at the third; for the wood, 30 centimetres at the first and 9 at the second. The video confirms these values to within two or three centimetres, the uncertainty of the reading by eye.

## How long the bouncing lasts {#durata}

The intervals form a geometric progression, and their sum is finite even though the bounces, in theory, are infinite. The total time, from the release to the stop, is the time of the first fall multiplied by $(1 + e)/(1 - e)$: for the rubber about {{tot|2}} s, for the wood about {{tw|2}} s. In reality, when the bounces become lower than a millimetre, the ball stops jumping and begins to vibrate on the spot, and the last part of the series blurs into a buzz. Yara’s recorder catches about twenty knocks before the sound dies away.

## Where the energy goes {#energia}

At every bounce the rubber ball keeps 64 per cent of its kinetic energy, the wooden one about 30 per cent. The rest goes into the deformation of the ball and of the travertine, into vibrations that die out as heat and into the sound that the recorder hears. The momentum of the ball, in the bounce, changes direction: the floor gives it an impulse equal to the sum of the momentum of arrival and that of departure. For a ball of sixty grams, at the first collision, the impulse is about $0.06 \times {{v0|2}} \times 1.8$ newton seconds, and if the contact lasts four thousandths of a second the average force is about {{fi|0}} N, almost two hundred times the weight of the ball.

## Precautions {#cautele}

The measurement has three limits. The coefficient of restitution depends on the velocity of impact, and for many balls it decreases a little when the velocity grows; in Yara’s measurements, with velocities between half a metre and five metres per second, the differences stay below the uncertainty. It also depends on temperature: warm rubber bounces better than cold rubber, and the measurements should be made at the same time of day. Finally it depends on the floor: the same experiment on the timber of the jetty would give lower coefficients, because the timber, which gives more, absorbs a larger part of the energy.

## A comparison with the Earth {#terra}

Yara closes the notebook with a comparison. On Earth the same experiment, with the same balls and the same travertine, would have given the same coefficients of restitution, because they depend on the materials and are independent of gravity. The intervals between the knocks, instead, would have been longer by about nine per cent, because on a planet with a lower gravity the ball stays longer in flight for the same velocity of rebound. The method of the ear, which measures times, is therefore sensitive to the local gravity; the ratio between two successive intervals, instead, is independent of it, and it is precisely the quantity needed. A good method of measurement chooses, when it can, quantities that depend only on what is to be measured.

## Exercises {#esercizi}

::: esercizio The fourth bounce [base]
To what height does the rubber ball rise at the fourth bounce, starting from one metre?
>>> soluzione
$0.80^8 \approx 0.17$ m, that is about 17 cm.
:::

::: esercizio The same experiment on Earth [medio]
On Earth, with the same rubber ball and the same floor, would the ratios between the intervals change? And the total duration?
>>> soluzione
The ratios stay at 0.80, because the coefficient of restitution depends on the materials. The total duration grows in proportion to $1/\sqrt{g}$: on Earth it would be about 9 per cent longer.
:::
