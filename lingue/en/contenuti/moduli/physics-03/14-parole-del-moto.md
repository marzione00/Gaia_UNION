---
id: m14
titolo: Words of motion
sottotitolo: A reasoned glossary of the terms used on the planet, with the typical mistake that each one helps to avoid
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: position and origin on the line; position law and trajectory; displacement and distance travelled on the line; average velocity; instantaneous velocity; uniform rectilinear motion; position-time graph and slope; velocity-time graph and area; sampling and finite differences; limit and derivative; models and domain of validity
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, section “Glossary”; JCGM 200:2012, International vocabulary of metrology, for the measurement terms
---
## How to use the glossary {#uso}

The entries are ordered according to the path of the modules, from position to derivative. Each entry gives a definition, an example taken from the planet and, when needed, the most frequent mistake that the definition helps to avoid. Terms in italics within a definition refer to other entries of the glossary.

## Describing {#descrivere}

**Point particle.** Model of an extended object reduced to a single point, whose motion is followed. The trolley of the straight street is represented by the edge of its wheel. It works when all the parts of the object move in the same way.

**Origin.** The point of the straight line to which position zero is assigned. On the straight street it is the door of the domes. It is a choice, and must be declared together with the *positive direction*.

**Positive direction.** The direction in which positions increase. An object that moves in the opposite direction has a negative *velocity*: the sign indicates the direction, never slowness.

**Position.** The number, with sign and unit, that indicates where an object is on the straight line with respect to the *origin*.

**Instant and interval.** The instant is a value of time, read on a clock starting from an origin of times; the interval is the difference between two instants. They are often confused in ordinary language, where “time” indicates both.

**Trajectory.** The set of points occupied by an object during its motion. For the little mine train it is the track. It says where the object passes, and is silent about when.

**Equation of motion.** The relation that associates a *position* with every instant. It is written as a table, a formula or a graph. Two objects with the same trajectory may have very different equations of motion.

## Measuring change {#cambiamento}

**Displacement.** The difference between the final and the initial position, with its sign. After a round trip it is zero.

**Distance travelled.** The total length of the path, always positive. The odometer measures it; the position receiver measures the *displacement*.

**Average velocity.** The ratio between the *displacement* and the duration of the interval. It has a sign. The average velocity of several stretches is calculated by dividing the total displacement by the total time: the arithmetic mean of the velocities of the stretches gives the right result only when the stretches last for equal times.

**Average speed.** The ratio between the *distance travelled* and the duration. It is the one that matters for consumption and for planning journeys.

**Instantaneous velocity.** The limit of the *average velocity* when the interval tends to zero; the *derivative* of the position with respect to time. In the position-time graph it is the slope of the tangent.

**Uniform straight-line motion.** Motion on a straight line with constant velocity, in which the distances travelled in any equal times are equal. The equation of motion is $x = x_0 + vt$. The word “any” in Galileo’s definition excludes motions that seem uniform only for intervals chosen on purpose.

## Graphs {#grafici}

**Position-time graph.** Graph with time horizontally and position vertically. The slope is the velocity; the height is the position. It must be distinguished from a drawing of the trajectory, because a rising line indicates an object moving away from the origin.

**Velocity-time graph.** Graph with time horizontally and velocity vertically. The signed area between the curve and the time axis is the displacement.

**Space-time diagram.** Position-time graph with the lines of many objects together, such as the trains of a railway line. Invented in the nineteenth century by Charles Ibry for timetables. The crossings between the lines are meetings and overtakings.

**Relative velocity.** The velocity of an object measured from another moving object: on a straight line, the difference of the two velocities with respect to the ground, with the sign. Two trains coming towards each other at 6 and 5 m/s approach at 11 m/s.

## From data to the law {#dati}

**Sampling.** The recording of a quantity at separate instants, usually equally spaced. A film at thirty frames a second samples the position every 33 milliseconds.

**Finite difference.** The ratio between the difference of two successive values of a quantity and the time interval that separates them. It estimates the *velocity* from the samples of position. It amplifies the noise the more, the shorter the interval.

**Central difference.** Finite difference calculated with the two samples on either side of the point of interest. It is more accurate than the forward one when the velocity changes.

**Least-squares line.** The straight line that makes smallest the sum of the squares of the *residuals*. For a uniform motion it gives the velocity with a smaller uncertainty than that of single finite differences.

**Residual.** The difference between a measured value and the one predicted by the model. Small, disordered residuals confirm the model; large or ordered residuals, for example in the shape of an arc, contradict it.

**Limit.** The value that a sequence of numbers, for example the average velocities over shorter and shorter intervals, approaches as closely as we like and without moving away from it again.

**Derivative.** The limit of the ratio between the variation of a quantity and the interval in which it takes place, when the interval tends to zero. Instantaneous velocity is the derivative of the position with respect to time.

**Domain of validity.** The set of conditions, durations, velocities and precisions within which a model describes reality well. The uniform motion of the glacier holds for a month of measurements; over a year, with the seasons, it might stop holding.

## Check questions {#controllo}

::: esercizio Matching [base]
Match each instrument of the colony with the quantity it measures: the odometer of the rover, the position receiver, the speedometer, a train driver’s stopwatch.
>>> soluzione
The odometer measures the distance travelled; the position receiver measures the position, and so the displacement between two readings; the speedometer measures the instantaneous speed, or rather an average over a very short interval; the stopwatch measures intervals of time.
:::

::: esercizio True or false [base]
An object with negative velocity is slowing down. A horizontal line in the position-time graph indicates an object at rest. The displacement may be greater than the distance travelled.
>>> soluzione
False: a negative velocity indicates the direction, and an object can move very fast with negative velocity. True. False: the magnitude of the displacement is at most equal to the distance travelled.
:::
