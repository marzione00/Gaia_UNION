---
id: m11
titolo: Who gets there first
sottotitolo: A dialogue in the greenhouses between a train driver and a boy about convoys, messengers and drones that shuttle back and forth, solved by changing point of view
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:serre
concetti: relative motion on the line; meeting and overtaking of two bodies; uniform rectilinear motion; average velocity; position-time graph and slope
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraphs “Frame of reference, position and trajectory” and “Uniform straight-line motion”; the dialogue and its numbers are invented
c-tg: 600/(10-5)
c-tb: 600/(10+5)
c-tt: tg+tb
c-td: 2400/11
c-dd: 15*td
---
## The scene {#scena}

In the inhabited greenhouses of {{colonia}} it is warm, and in winter even those who do not have to work there take refuge in them. Tariq Haddad is waiting for his driving shift, drinking tea among the benches of lettuce, and Noah Brandt, who has come to film the plants under the lamps, shows him a problem he cannot solve. Tomorrow a caravan of rovers will leave for the mines, and the caravan leader wants to know how long a messenger rover takes to carry a message from the tail to the head and come back.

## The dialogue {#dialogo}

**Noah.** The caravan is 600 metres long and travels at 5 metres per second. The messenger leaves the tail, reaches the head at 10 metres per second, delivers the message and returns to the tail at the same speed. I tried to write everyone’s equations of motion, but I get lost with the positions.

**Tariq.** Because you are standing in the wrong place. You are watching the caravan from the track, standing still. Get on the caravan. For someone travelling on the caravan, the caravan is at rest, 600 metres long. And the messenger?

**Noah.** On the way out it goes in the same direction as the caravan. If the caravan goes at 5 and the messenger at 10, with respect to the caravan the messenger goes at 5.

**Tariq.** And it has to travel 600 metres, those of the caravan. How long?

**Noah.** A hundred and twenty seconds. On the way back it goes against the caravan: with respect to the caravan it goes at 15 metres per second, and it covers 600 metres in 40 seconds. In all {{tt|0}} seconds.

**Tariq.** You see? No equation of motion. In the frame of the caravan the problem becomes that of a rover going back and forth in a corridor at rest, at two different speeds.

**Noah.** But it seems strange to me. The messenger always goes at 10 metres per second with respect to the track. How come it takes three times as long on the way out as on the way back?

**Tariq.** Because on the way out the head of the caravan runs away in front of it, and on the way back the tail comes to meet it. With respect to the track, on the way out the messenger travels $10 \times 120 = 1200$ metres, twice the length of the caravan, and on the way back it travels $10 \times 40 = 400$. In the position-time graph the line of the head and that of the messenger are at a small angle to each other, and meet late; on the way back the line of the messenger goes down while that of the tail goes up, and they meet early.

**Noah.** So the average speed of the messenger with respect to the caravan, over the round trip, how much is it?

**Tariq.** Careful, it is a trap you know. The messenger travels 1200 metres with respect to the caravan, 600 on the way out and 600 on the way back, in 160 seconds: the average speed with respect to the caravan is 7.5 metres per second, less than the arithmetic mean of 5 and 15. Equal distances, so harmonic mean. The displacement with respect to the caravan, instead, is zero: the messenger returns to the point from which it left.

**Noah.** And with respect to the track? There the messenger does not return to its starting point.

**Tariq.** No, because in the meantime the tail of the caravan has moved by $5 \times 160 = 800$ metres. The displacement of the messenger with respect to the track is precisely 800 metres, like that of the tail. Two frames, two displacements, both right.

**Noah.** I have another one. Two trains on the mine track are coming towards each other, 2400 metres apart, one at 6 and the other at 5 metres per second. A drone leaves the first train, flies to the second at 15 metres per second, returns to the first, then again to the second, and goes on like this until the two trains meet. How far does the drone travel?

**Tariq.** Did you start adding up the drone’s trips, one after the other, shorter and shorter?

**Noah.** Yes. The first trip lasts $2400/(15 + 5)$ seconds, the second a little less, the third less still. An infinite series comes out.

**Tariq.** It can be done like that, and the sum of the series gives the right result. But there is a shorter way. How long does the drone fly?

**Noah.** As long as the trains take to meet. They approach at $6 + 5 = 11$ metres per second, and they cover 2400 metres in about {{td|0}} seconds.

**Tariq.** And in that time the drone always flies at 15 metres per second, back and forth. The distance it travels is speed times time.

**Noah.** About {{dd|0}} metres. All that series for one multiplication.

**Tariq.** The series describes the single trips; the multiplication uses a quantity that sums them all up, the total time. When a problem seems complicated, it is worth asking which quantity is simple. Here it is the time, because the drone always flies at the same speed for the whole time in which the trains approach each other.

**Noah.** So the rule is: choose the frame in which things are at rest, and the quantity that stays simple.

**Tariq.** It is a good rule. But remember that it works so easily because all the motions are uniform. If the caravan accelerated, the frame of the caravan would no longer be inertial, and the messenger seen from there would seem to be pushed by a mysterious force. For today, in any case, the caravan goes at 5 an hour... at 5 metres per second, I mean.

**Noah.** I’m writing this one in my notebook as an example of a wrong unit.

## What remains of the dialogue {#resta}

The dialogue uses two tools. The first is the change of frame: for a relative motion on a straight line, the velocity of one object with respect to another is the difference of their velocities with respect to the ground, with the sign, and problems of pursuit and meeting become problems about a single object moving with respect to another at rest. The second is the choice of the simple quantity: instead of following the details of the motion, we look for a quantity that sums them up, such as the total time of the drone’s flight. Both tools reduce the number of equations and therefore the probability of error.

## The graph of the messenger {#grafico}

Noah redraws the messenger problem in his notebook, with time horizontally and the position along the track vertically. The head and the tail of the caravan are two parallel lines, 600 metres apart vertically, with slope 5 m/s. The messenger starts from the line of the tail with twice the slope, 10 m/s, and climbs until it touches the line of the head after 120 seconds; then it goes down with negative slope, minus 10 m/s, until it touches the line of the tail again after a further 40 seconds.

In the graph the asymmetry between the way out and the way back leaps to the eye. On the way out the line of the messenger and that of the head have slopes that are close, and they meet after a long time; on the way back the line of the messenger and that of the tail have slopes of opposite sign, and they meet early. The graph also shows what would happen if the messenger went at the same speed as the caravan: its line would be parallel to that of the head, and the two would never meet. Every question about meetings becomes a question about slopes, and every slope is a velocity.

## Check questions {#controllo}

::: esercizio A faster caravan [medio]
With the caravan at 8 m/s and the messenger still at 10 m/s, how long does the round trip along 600 m take? What happens if the caravan goes at 10 m/s?
>>> soluzione
Way out: $600/(10 - 8) = 300$ s; way back: $600/(10 + 8) \approx 33$ s; in all about 333 s. With the caravan at 10 m/s the messenger, with respect to the caravan, is at rest on the way out: it never reaches the head.
:::

::: esercizio The slower drone [base]
In the problem of the two trains, how far would a drone flying at 9 m/s travel?
>>> soluzione
The time is still that of the meeting, about {{td|0}} s, and the drone travels about $9 \times {{td|0}} \approx 1964$ m.
:::
