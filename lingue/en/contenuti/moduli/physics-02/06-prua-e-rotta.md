---
id: m06
titolo: Heading and course
sottotitolo: A dialogue at the ruined lighthouse on how to cross a corridor of wind, and on which wind a drone in flight really measures
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:faro
concetti: relative velocity; sum and difference of vectors; reference frames; Cartesian components; polar coordinates and course angles
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraph “Relative vectors: what is observed depends on who observes”; the dialogue and its numbers are invented
c-tp: 3000/12
c-dp: 8*tp
c-al: asin(8/12)*180/pi
c-vg: sqrt(144-64)
c-tc: 3000/vg
c-am: sqrt(64+vg^2)
c-ab: 180-atan(8/vg)*180/pi
c-af: ab+180
---
## The scene {#scena}

The ruined lighthouse stands on a spur of rock, beyond a corridor three kilometres wide in which the wind is channelled between two chains of hills and blows almost always from the west, constant, at about eight metres per second. The old colonists call it the river of sand. The colony wants to put the lantern of the lighthouse back into operation as a signal for the caravans, and every day a light drone has to carry spare parts and batteries to the other side of the corridor. The drone flies at twelve metres per second with respect to the air. Kwame Mensah and Selin Aydın are discussing the flight plan sitting on the steps of the lighthouse, with Kwame’s tablet between them.

## The dialogue {#dialogo}

**Kwame.** The simplest drone to program is the one that always points towards the lighthouse. You give it the coordinates of the target, it corrects the heading every second and sooner or later it arrives.

**Selin.** Sooner or later, exactly. If the drone always points towards the lighthouse, the wind pushes it sideways, and it corrects by turning its heading back towards the lighthouse, which, however, is now further upwind from it. Draw the trajectory: it is a curve that bends downwind and reaches the lighthouse climbing back against the wind. It is called a pursuit curve, and it is longer than the straight line.

**Kwame.** All right, then I’ll point it straight across the corridor, perpendicular to the wind. It’s the fastest way to cross, isn’t it?

**Selin.** It’s the fastest way to cross the corridor, yes. The component of the drone’s velocity perpendicular to the corridor is its whole speed with respect to the air, twelve metres per second, and the wind, which blows along the corridor, leaves that component intact. You cross three kilometres in about {{tp|0}} seconds. In those seconds, however, the wind drags you along the corridor by $8 \times {{tp|0}}$ metres, that is by about {{dp|0}} metres. You arrive on the other side two kilometres downwind of the lighthouse.

**Kwame.** And then I go back up along the far side.

**Selin.** Against the wind, at twelve minus eight, that is at four metres per second with respect to the ground. Two kilometres at four metres per second are more than eight minutes. In all it makes more than twelve minutes.

**Kwame.** Then it’s best to point a little upwind from the start, so that the drift cancels out.

**Selin.** Yes. You want the velocity with respect to the ground to be all perpendicular to the corridor. The drone’s component along the corridor, upwind, must then be eight metres per second, exactly as much as the wind. With a speed of twelve with respect to the air, the angle $\alpha$ between the heading and the perpendicular to the corridor satisfies $12\sin\alpha = 8$. It comes to about {{al|1}} degrees.

**Kwame.** Almost forty-two degrees upwind. The drone flies sideways like a crab.

**Selin.** And the component left for crossing is $12\cos\alpha$, that is $\sqrt{12^2 - 8^2}$, about {{vg|2}} metres per second. You cross in about {{tc|0}} seconds, a little more than five and a half minutes, and you arrive right below the lighthouse. It’s slower than the perpendicular crossing, and much quicker than the perpendicular crossing followed by the climb back.

**Kwame.** Two strategies, two different questions. The first minimises the time to reach the far side, the second minimises the drift.

**Selin.** Exactly. And if the wind blew faster than the drone, the second strategy would become impossible: no heading would cancel the drift, because the sine of an angle does not exceed one. The drone would arrive downwind in any case, and the best choice would become the one that reduces the drift to a minimum, with a heading different from both the previous ones.

**Kwame.** That worries me less than the second question. The drone has an anemometer on board. During the crossing with the heading upwind it reports a wind of about twelve metres per second, arriving from the north-west. Meanwhile the weather station says eight metres per second from the west. Is one of the two instruments broken?

**Selin.** Neither. The drone’s anemometer measures the wind with respect to the drone, that is the velocity of the air in the frame of the drone. It is the apparent wind, the one you feel on your face when you run on a calm day. In the frame of the ground the air has velocity $\vec w$, the drone has velocity $\vec v$; in the frame of the drone the air has velocity $\vec w - \vec v$.

**Kwame.** Give me an example with numbers.

**Selin.** Take the $x$ axis towards the east, along the corridor, and the $y$ axis towards the north, across the corridor. During the crossing the drone moves with respect to the ground towards the north at about {{vg|2}} metres per second, and the true wind blows towards the east at eight. The apparent wind is $(8,\ 0) - (0,\ {{vg|2}})$ metres per second: a magnitude of about {{am|1}} metres per second, directed towards the south-east, that is on a course of about {{ab|0}} degrees. It therefore arrives from about {{af|0}} degrees, from the north-west. The drone feels a wind that is stronger and more head-on than the true one, because it adds the wind of its own run. And the magnitude is exactly twelve for a simple reason: the apparent wind is the opposite of the drone’s velocity with respect to the air.

**Kwame.** So to obtain the true wind from the drone I have to add to the apparent wind the velocity of the drone with respect to the ground.

**Selin.** Just so: $\vec w = \vec w_\text{apparent} + \vec v$. And the velocity with respect to the ground you get from the position receiver; the propeller knows only the velocity with respect to the air. Sailors have been doing this calculation for centuries, by eye, when they trim their sails: a sailing boat goes up into the wind thanks to the apparent wind that it produces itself.

**Kwame.** One last thing. If all these winds depend on who measures them, which is the true one?

**Selin.** The one we call true is the wind in the frame of the ground, because it is the one that shifts the sand and moves the dunes. It is a choice of convention, useful for forecasts. For the drone the wind that counts is the apparent one, because it is the one that acts on its propellers. Two correct descriptions, each suited to its purpose.

## What remains of the dialogue {#resta}

The dialogue uses a single rule, the composition of velocities, in four different situations: the perpendicular crossing, the crossing with correction of the drift, the limit in which the wind exceeds the drone and the difference between apparent wind and true wind. In every case the key is to write explicitly with respect to what each velocity is measured. Velocity of the drone with respect to the air, of the air with respect to the ground, of the drone with respect to the ground: with three pairs of subscripts, one for each pair, the sum is written without ambiguity as $\vec v_{DS} = \vec v_{DA} + \vec v_{AS}$, and the rule of adjacent subscripts that cancel avoids mistakes of sign.

## Check questions {#controllo}

::: esercizio A faster drone [medio]
With the same wind of 8 m/s, a drone that flies at 20 m/s with respect to the air has to cross the corridor without drift. What correction angle is needed and how long does the 3 km crossing last?
>>> soluzione
$\sin\alpha = 8/20 = 0.4$, so $\alpha \approx 23.6^\circ$. The crossing speed is $\sqrt{20^2 - 8^2} \approx 18.3$ m/s, and the crossing lasts about $3000/18.3 \approx 164$ s.
:::

::: esercizio Apparent wind from behind [base]
The drone flies towards the east, in the direction of the wind, at 12 m/s with respect to the ground, with a true wind of 8 m/s towards the east. What apparent wind does its anemometer measure?
>>> soluzione
$\vec w - \vec v = (8,\ 0) - (12,\ 0) = (-4,\ 0)$ m/s: an apparent wind of 4 m/s that arrives from the east, that is in front of the drone, even though the true wind blows from behind it.
:::
