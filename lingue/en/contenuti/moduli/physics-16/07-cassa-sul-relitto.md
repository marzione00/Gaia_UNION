---
id: m07
titolo: The crate that fell on the wreck
sottotitolo: The report on an unloading accident and the two errors that caused it
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: simple pendulum; dependence of the period on g and on the length; period and frequency; isochronism; limits of the ideal model (large amplitudes, friction)
fonti: Book of the galaxy, chapter “Harmonic oscillations”, sections 5.2 and 5.5; the report and the characters are invented
c-Lg: 6
c-Pg: 2*pi*sqrt(Lg/g)
c-Pexp: 2*Pg
c-half: Pg/2
c-fg: 1/Pg
c-PgE: 2*pi*sqrt(Lg/g0)
c-th: 25*pi/180
c-corr: 1+th^2/16
c-Pbig: Pg*corr
---
## The report {#verbale}

The wreck that lies in the area is the hull of an old cargo barge, damaged during an unloading and never repaired. In the colony’s register the accident is described by a short report, of which we give the essential parts.

::: storia Accident report
During the unloading of the barge, the quay crane was lifting the crates of material out of the hold and setting them down on the platform alongside. To gain time the operator avoided bringing each crate over the vertical of the platform; the crate was lifted, left swinging from the cable and released at the farthest point of the swing, when it stopped for an instant above the platform. The cable was six metres long. With the 400 kg crates the operator had timed the complete swing and had learned to wait for the right time. When a crate of 800 kg arrived, the operator reasoned that, weighing twice as much, it would swing with twice the period, and waited twice the time before releasing it. The crate fell on the deck of the barge and smashed through it.
:::

The task of this module is to find the errors, understand why they seemed reasonable and establish what the operator should have done. The case is invented, but the errors are among the most common in the study of oscillations.

## First error: the mass and the period {#massa}

The crate hanging from the crane is a pendulum. If the dimensions of the crate are small compared with the cable and the cable is taut and almost inextensible, the model of the simple pendulum describes the motion well, with period

$$T = 2\pi\sqrt{\frac{L}{g}} = 2\pi\sqrt{\frac{{{Lg}}\un{m}}{{{g|2}}\un{m/s^2}}} = {{Pg|2}}\un{s}.$$

The mass does not appear in the formula. The 800 kg crate swings with the same period as the 400 kg one. The operator expected a period of {{Pexp|1}} s; the true period was {{Pg|2}} s.

The error is plausible for a deep reason. In everyday life heavier objects really do move more slowly under the same push, and a swing with an adult seems “lazier” than one with a child. The case of the pendulum is special because the force that moves it is the weight itself, which doubles with the mass: twice the force on twice the inertia gives the same acceleration. For a mass on a spring, instead, the force comes from the spring and does not depend on the hanging body; there a heavier body really does oscillate more slowly, with a period that grows as the square root of the mass. Anyone who has springs in mind applies to the pendulum a rule that holds for another oscillator.

There is also a second layer in the error: for a spring too the period would grow with the square root of the mass, and so by a factor $\sqrt2 \approx 1.41$, and never double. The operator confused direct proportionality and proportionality to the square root. It is an error of mathematical model, distinct from the first, which is an error of physical model.

## Second error: how long to wait {#tempo}

The second error concerns the choice of the instant. Allowed to swing from the edge of the hold, the crate reaches the opposite point, above the platform, after half a period, and returns to the starting point after a whole period. With the light crates the operator waited half a period: {{half|2}} s. With the heavy crate, in the belief that the period had doubled, the operator waited twice as long, that is one whole true period. At that instant the crate had returned exactly above the barge. Released there, it fell on the deck.

The disaster is therefore the consequence of wrong reasoning combined with a true fact: the motion of the pendulum is periodic. If the operator had waited some arbitrary time, the crate would have fallen at some point between the hold and the platform; waiting exactly one period brought it back precisely to the starting point.

::: errore Period and frequency
A third error, absent from the report and frequent in exercises, is confusing the period with the frequency. The period of the crate is {{Pg|2}} s; the frequency is its inverse, {{fg|3}} oscillations per second. When one of the two quantities doubles, the other is halved.
:::

## What should have been done {#rimedio}

A careful operator could have reasoned in three ways. The first is calculation: the formula of the pendulum would have shown that the period depends only on the length of the cable and on gravity, and that therefore the waiting time stayed the same for any crate. The second is measurement: one swing of the heavy crate could have been timed before releasing it, as had been done with the light ones. The third, the simplest, is the practical rule that follows from the model: same cable, same time.

One last point completes the remedy. To launch the crate above the platform, the operator made it swing with a large amplitude, about 25 degrees. At that amplitude the small-angle approximation begins to give way and the true period is a little longer than that of the formula: about {{Pbig|2}} s instead of {{Pg|2}} s, according to the correction that the module “When the pendulum stops being harmonic” explains. For a precise release it is best to measure the period at the amplitudes actually used.

## What changes on the planet {#pianeta}

On Earth, the same cable of six metres would give a period of {{PgE|2}} s. Operators who arrive from Earth with the habits of harbours there find slower swings on {{pianeta}}, and tend to release too early. In the cabin of the crane the colony has hung a table with the periods corresponding to the different lengths of the cable, calculated with the planet’s gravity. It is a small safety measure that comes from a formula.

## Check questions {#controllo}

::: esercizio The shortened cable [base]
With a cable a quarter as long, that is one and a half metres, how long must the operator wait to release the crate above the platform?
>>> soluzione
The period is proportional to the square root of the length: with a cable a quarter as long the period is halved. The half period to wait becomes half of {{half|2}} s. The mass of the crate, once again, is irrelevant.
:::

::: esercizio The wrong rule [medio]
Explain in two lines why the rule “twice the mass, twice the period” is wrong twice for a pendulum and once for a mass on a spring.
>>> soluzione
For the pendulum the period is independent of the mass, so the rule is wrong both about the dependence and about the factor. For a mass on a spring the period depends on the mass, but as the square root: twice the mass gives a period longer by the factor $\sqrt2$, and the rule is wrong only about the factor.
:::
