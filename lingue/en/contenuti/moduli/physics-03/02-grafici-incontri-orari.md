---
id: m02
titolo: Graphs, meetings and timetables
sottotitolo: The little mine train on a single track, read with the position-time graph, the velocity-time graph and the timetable diagram invented by Ibry
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:miniera
concetti: position-time graph and slope; velocity-time graph and area; meeting and overtaking of two bodies; space-time diagrams and timetables; relative motion on the line; uniform rectilinear motion; average velocity
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraphs “Uniform straight-line motion” and “Functions and graphs: seeing a law before calculating it”; É.-J. Marey, La méthode graphique dans les sciences expérimentales (1878), which attributes the graph of railway timetables to Charles Ibry; the timetables of the mine are invented
c-ta: 2400/6
c-tb: 2400/5
c-tm: 5400/11
c-xm: 6*tm
c-to: 300/3
c-xo: 9*to
c-tr: 4800/6+100+60
c-vr: 4800/tr
---
## One track for two trains {#binario}

The little mine train connects the station of {{colonia}} with the inhabited mine by a single track, 4800 metres long, laid on the stable ice at the margins of the glacier. Half-way, at the 2400-metre mark, there is a passing loop: a stretch of double track a few hundred metres long where two trains can pass each other. On every other stretch, if two trains going in opposite directions are at the same point at the same instant, the meeting is a collision.

Tariq Haddad, the oldest driver, draws up the timetables every week. He does it with a method that requires only graph paper and the law of uniform motion. This chapter follows him, and uses his work to learn how to read the graphs of motion.

## Two graphs of the same motion {#due-grafici}

The empty train travels at 6 m/s, that is 21.6 km/h, a low speed imposed by the ice under the rails. With the origin at the colony’s station and the positive direction towards the mine, its equation of motion is $x = 6t$, and the position-time graph is a straight line that rises with slope 6 m/s. The train reaches the passing loop after ${{ta|0}}$ seconds.

The same motion can be represented by a second graph, the velocity as a function of time. For a uniform motion it is a horizontal line at the height $v = 6$ m/s. The velocity-time graph has a remarkable property: the area between the line and the time axis, between two instants, is the displacement in that interval. Between 0 and 400 seconds the area is a rectangle of base 400 s and height 6 m/s, that is 2400 m, exactly the distance of the passing loop. The units agree: seconds times metres per second give metres.

The property also holds when the velocity changes in steps. If the train stops at the loop for 80 seconds and then sets off again at 6 m/s, the velocity-time graph is a line at level 6, then a stretch on the time axis, then again a line at level 6. The total area is the sum of the areas of the two rectangles, and the stop, with zero area, leaves the displacement unchanged. In the position-time graph the same stop appears as a horizontal stretch. A later module proves that the area gives the displacement even when the velocity changes continuously.

## When two trains meet {#incontro}

The loaded train, which comes down from the mine towards the colony, is slower: 5 m/s. Suppose, as a trial, that the empty train leaves the colony at instant zero and the loaded one leaves the mine two minutes later, at $t = 120$ s. Their equations of motion are

$$ x_A = 6t, \qquad x_B = 4800 - 5\,(t - 120) \quad (t \ge 120\ \mathrm{s}). $$

The two trains are at the same point when $x_A = x_B$. The equation $6t = 4800 - 5t + 600$ gives $11t = 5400$, that is $t \approx {{tm|0}}$ s, and the position of the meeting is about {{xm|0}} m. The meeting falls beyond the passing loop, on the single track: the trial timetable is dangerous, and has to be changed.

There is a quicker way of finding the instant of the meeting, with relative motion. When the loaded train leaves, the empty train has already travelled 720 m, and the two are 4080 m apart. From that moment the distance between them is reduced by $6 + 5 = 11$ metres every second: the approach speed is the sum of the speeds, because the two trains move in opposite directions. The time to cancel the distance is $4080/11 \approx 371$ s, which added to the initial 120 gives the same instant. In the frame of the empty train, the loaded train comes towards it at 11 m/s.

## Ibry’s diagram {#ibry}

Tariq builds the timetable by drawing on a single sheet all the lines of all the trains of the day, with time horizontally and the position along the track vertically. The method has a history. In the 1840s the French railway engineer Charles Ibry invented it for the line between Paris and Le Havre, in an age when trains left and arrived with great irregularity and collisions were frequent. In 1878 the physiologist Étienne-Jules Marey reproduced it in his book on the graphic method, citing Ibry, and since then the diagram has been known all over the world.

In the diagram every train is a broken line: inclined stretches when it is travelling, horizontal stretches when it is standing at a station. Two lines that cross indicate two trains at the same point at the same instant. The safety rules become geometrical rules: the lines of trains in opposite directions may cross only at the level of the passing loop, and the lines of trains in the same direction must never cross outside the stations, because a crossing between two trains in the same direction is a rear-end collision.

To make the trains pass at the loop, Tariq calculates the arrival times. The empty train, having left the colony at $t = 0$, arrives at the loop at {{ta|0}} s. The loaded train, which travels 2400 m at 5 m/s, takes {{tb|0}} s. If it leaves the mine at $t = 0$ as well, it arrives at the loop at 480 s. The timetable approved makes the empty train enter the loop, makes it wait at rest on the side track until the loaded train passes, and makes it set off again at $t = 500$ s, with twenty seconds of margin. In the diagram the line of the empty train has a horizontal stretch between 400 and 500 seconds, precisely at the level of the loop, and the line of the loaded train crosses it in that stretch.

## The price of the stop {#sosta}

With the stop the empty train arrives at the mine at $t = 500 + 400 = 900$ s. Its average velocity over the whole route is $4800/900 \approx 5.3$ m/s, less than its running speed. The average velocity includes the stops too, and for this reason a train that always travels at 6 m/s has a lower commercial average speed. Without the stop the train would arrive at 800 s. With one more minute of stop at the loop, to take on water, it would arrive at {{tr|0}} s, with an average velocity of about {{vr|2}} m/s.

## An overtaking {#sorpasso}

Beside the track runs a road for the rovers. A rover sets off from the station 300 m behind the empty train, which is travelling at 6 m/s, and chases it at 9 m/s. In the same direction the relative velocity is the difference of the velocities, 3 m/s, and the 300 m of separation are cancelled in {{to|0}} seconds. The overtaking takes place at the position $x = 9 \times 100 = {{xo|0}}$ m, measured from the starting point of the rover. In the position-time graph the line of the rover, which is steeper, cuts that of the train at precisely that point.

## Height and slope {#altezza}

The first mistake of new drivers, Tariq says, is to read the height of a line as if it were its velocity. At the point where the lines of two trains cross, the two trains have the same position: the lines are at the same height. Their velocities may be very different, and even of opposite sign, because they depend on the slopes, which at that point are different. In the same way, a train that is higher in the graph is further from the colony, and may be slower than one that is lower.

The second mistake is to read the position-time graph as a photograph of the route. A rising line does not indicate a train climbing a hill; it indicates a train moving away from the origin. The mine track is almost level, and all the climbs in Tariq’s diagram are climbs in time, never on the ground. Those who confuse the two things draw on the diagram the bends of the track, which in the one-dimensional model disappear, because the position is measured along the track, whatever its shape.

The third mistake concerns the units on the axes. Tariq’s diagram has the times in minutes and the positions in kilometres, to fit on one sheet; the slope is then read in kilometres per minute, and has to be multiplied by 1000/60 to go back to metres per second. A slope of 0.36 km/min corresponds to 6 m/s.

## Reading a graph like a driver {#leggere}

Tariq teaches new drivers three questions to ask of every position-time graph. The first: where is the line at the instant that interests me? It gives the position. The second: how steep is it? It gives the velocity, positive if the line rises, negative if it falls. The third: where does it meet the other lines? It gives the meetings and the overtakings. Of the velocity-time graph he asks another question: how much area lies under the line? It gives the displacement. With these four questions the timetable of a single track is built and checked with no calculations other than a division by the velocity.

The Book of the galaxy goes further into the reading of graphs in the paragraph [Functions and graphs](unit:physics-03#s-0-25).

## Check questions {#controllo}

::: esercizio A wrong timetable [medio]
The empty train leaves the colony at $t = 0$ at 6 m/s, the loaded one leaves the mine at $t = 300$ s at 5 m/s. Where and when do they meet? Is the timetable safe?
>>> soluzione
When the loaded train leaves, the empty one is at 1800 m, and the distance is 3000 m. It is cancelled in $3000/11 \approx 273$ s, so the meeting is at $t \approx 573$ s, at $x \approx 3436$ m. The meeting falls outside the passing loop, and the timetable is dangerous.
:::

::: esercizio Area and displacement [base]
A train travels for 200 s at 6 m/s, stops for 60 s and then travels for a further 150 s at 4 m/s, always in the same direction. What is the displacement? And the average velocity?
>>> soluzione
The displacement is the sum of the areas: $1200 + 0 + 600 = 1800$ m. The average velocity is $1800/410 \approx 4.4$ m/s.
:::
