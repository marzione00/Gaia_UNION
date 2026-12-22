---
id: m01
titolo: Two motions together
sottotitolo: Two balls released together from the terrace of {{colonia}}, one that falls and one that flies, and the idea that makes every trajectory simple
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: composition of motions; independence of horizontal and vertical motions; horizontal launch; parabolic motion; equation of the trajectory; time of flight; velocity along the trajectory
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraph “Projectile motion: two motions that happen together”; G. Galilei, Two New Sciences (1638), fourth day; the test on the terrace is invented
c-tv: sqrt(2*5/g)
c-gx: 3*tv
c-vy: g*tv
c-vv: sqrt(9+vy^2)
c-an: atan(vy/3)*180/pi
c-ge: 3*sqrt(2*5/9.81)
c-tb: sqrt(2*12/g)
c-vb: 8/tb
c-eb: 0.5*tb
---
## A single thud {#colpo}

The highest terrace of {{colonia}} looks out over the beach from five metres up. Tavi, the student from the village who follows the colony’s lessons, takes there two equal wooden balls and a small board with a spring, which Matteo Rinaldi has built for the occasion. When the spring is released, the board pushes one of the two balls horizontally and, at the same instant, lets the other fall from the edge. On the beach, below the terrace, a classmate listens.

Matteo asks the pupils to predict which ball will touch the sand first. Some say the one that falls straight down, because it has less far to go; some say the one that is launched, because it has more speed. Tavi releases the spring. The ball that was dropped arrives below the terrace, the one that was launched a few metres further out. The classmate on the beach hears a single thud: the two balls touched the sand at the same instant.

Tavi repeats the test three times, loading the spring more and more. The launched ball arrives further away each time, at two, at three, at almost five metres from the base of the terrace; the classmate on the beach hears a single thud each time. Then Matteo proposes a variant: launching the ball from the lowest terrace, two and a half metres above the sand. There too the two balls arrive together, but earlier, and the launched ball falls closer. The launching velocity decides where the ball arrives; the height decides when.

This chapter explains why, and turns the explanation into the main tool for studying motions in the plane.

## Two motions that do not disturb each other {#indipendenza}

The launched ball moves horizontally and vertically at the same time. The decisive idea, which Galileo set out in the fourth day of the Two New Sciences of 1638, is that the two motions can be studied separately, as if each took place on its own.

Horizontally, once it has left the board, the ball is neither pushed nor braked by anything, if the air is neglected. By the law of inertia it keeps the horizontal velocity received from the spring: its horizontal motion is uniform. Vertically, the ball starts with zero vertical velocity, exactly like the one that is dropped, and is accelerated downwards by the planet’s gravity, {{g|2}} m/s². Its vertical motion is identical to that of the ball that falls straight down. The two balls therefore come down vertically in the same way, instant by instant, and arrive at the ground together. The horizontal velocity neither speeds up nor slows down the fall.

The idea is called the principle of composition, or of independence, of motions. It holds because gravity acts only vertically and does not depend on the velocity of the ball. If the air braked the launched ball strongly, its horizontal and vertical motions would influence each other, and the principle would hold only approximately: a later module discusses this limit.

## Horizontal launch in formulas {#formule}

We put the origin of the axes at the foot of the terrace, below the launching point, with the $x$ axis horizontal towards the sea and the $y$ axis vertical upwards. The ball starts at instant zero from the point $(0,\ h)$, with horizontal velocity $v_0$. The two motions are written separately:

$$ x(t) = v_0\,t, \qquad y(t) = h - \tfrac12\,g\,t^2 . $$

The ball touches the sand when $y = 0$, that is after a time of flight

$$ t_v = \sqrt{\frac{2h}{g}} , $$

which depends only on the height and on gravity, whatever the launching velocity. With $h = 5$ m, on {{pianeta}}, the time of flight is about {{tv|2}} seconds. In that time the ball launched at 3 m/s travels horizontally about {{gx|2}} metres: it is the range of the launch, $v_0\,t_v$. On Earth, with a stronger gravity, the flight would last less, and the same ball would arrive at about {{ge|2}} metres.

## The shape of the trajectory {#traiettoria}

The two equations give the position as a function of time. To know the shape of the curve drawn by the ball we eliminate time: from the first, $t = x/v_0$; substituting in the second,

$$ y = h - \frac{g}{2\,v_0^2}\,x^2 . $$

It is the equation of a parabola with its vertex at the launching point and opening downwards. The launched ball draws an arc of a parabola, wider if the launching velocity is large, narrower if it is small. Galileo was the first to prove it: the trajectory of a projectile launched horizontally is a half-parabola. Before him, treatises on trajectories drew them as broken lines, with a straight stretch followed by a curved stretch and a vertical fall.

A photograph with a flash that fires at equal intervals makes the composition of the two motions visible. The images of the launched ball are equally spaced horizontally, because the horizontal motion is uniform; vertically they move further and further apart, with the same intervals as the images of the dropped ball, which all lie on the same vertical. Every image of the launched ball is at the same height as the corresponding image of the other.

## The velocity at a point {#velocita}

Velocity can be split into components too. At every instant the velocity of the launched ball has a constant horizontal component, $v_x = v_0$, and a vertical component that grows downwards, $v_y = -g\,t$. The magnitude of the velocity is $\sqrt{v_x^2 + v_y^2}$, and its direction makes with the horizontal an angle $\alpha$ such that $\tan\alpha = |v_y|/v_x$.

At the instant at which it touches the sand, the ball launched at 3 m/s has a vertical component of about {{vy|1}} m/s, the same as the dropped ball, and an overall velocity of about {{vv|1}} m/s, inclined at about {{an|0}} degrees below the horizontal. The velocity is always tangent to the trajectory: its direction indicates at every instant which way the ball is moving along the parabola.

## Hitting a precise point {#bersaglio}

A horizontal launch is also useful the other way round: given a target, we look for the velocity that reaches it. Ines Calderón, who is in charge of coastal rescue, teaches it to the volunteers with an exercise. A swimmer in difficulty is in the water 8 metres from the base of a cliff 12 metres high. The rescuer, at the top, throws horizontally a lifebuoy tied to a rope. At what velocity must it be thrown to fall near the swimmer?

The time of flight depends only on the height: $\sqrt{2 \times 12/{{g|2}}} \approx {{tb|2}}$ seconds. In that time the lifebuoy has to travel 8 metres horizontally, and the launching velocity is therefore about $8/{{tb|2}} \approx {{vb|1}}$ m/s, a vigorous throw but an easy one. The calculation also shows how much precision matters. An error of half a metre per second on the velocity shifts the point of fall by about {{eb|2}} metres, because every extra metre per second adds to the range as many metres as the seconds of the time of flight. An error of one metre on the estimated height of the cliff, instead, changes the time of flight by only a few hundredths of a second, and the point of fall by a few tens of centimetres.

In practice no rescuer makes the calculation before throwing. Ines has the volunteers do it during training so that they learn which errors matter: the strength of the throw matters a lot, the height little, and the wind, which the calculation neglects, may matter more than both.

## An idea of great scope {#portata}

The principle of composition is more general than the case of the terrace. Whenever the forces acting on an object can be split into directions in which the motions do not influence each other, motion in the plane or in space is reduced to two or three motions in one dimension, which are studied with the laws already known. This is why the chapters on straight-line motion, uniform and uniformly accelerated, are useful here too: a launch is a uniform motion and a uniformly accelerated motion that take place together.

Galileo used the same principle to answer the opponents of Copernicus, who maintained that a stone dropped from the mast of a moving ship ought to fall astern, because during the fall the ship moves forward. The stone, he replied, shares the horizontal motion of the ship even while it is falling, and arrives at the foot of the mast. In the frame of the ship it falls vertically; in the frame of the shore it describes a parabola. A module of this planet returns to this idea with the rain seen from a moving rover.

## What to take with you {#portare}

A launched object, as long as the air is negligible, moves with uniform motion horizontally and with uniformly accelerated motion vertically, and the two motions are independent. In a horizontal launch from a height $h$ the time of flight is $\sqrt{2h/g}$, independent of the velocity, and the range is $v_0\sqrt{2h/g}$. The trajectory is an arc of a parabola, and the velocity, tangent to the trajectory, is obtained by combining a constant horizontal component with a vertical one that grows linearly in time.

## Check questions {#controllo}

::: esercizio A faster ball [base]
From the same 5 m terrace, how far does a ball launched horizontally at 6 m/s go? How long does the flight last?
>>> soluzione
The flight still lasts about {{tv|2}} s, because the time does not depend on the velocity. The range doubles: about $6 \times {{tv|2}} \approx 6.6$ m.
:::

::: esercizio Where it is half-way through the flight [base]
After half the time of flight, at what height is the ball launched at 3 m/s, and at what horizontal distance from the edge?
>>> soluzione
In half the time it has travelled half the range horizontally, about 1.64 m. Vertically it has come down by $\tfrac12 g (t_v/2)^2$, that is by a quarter of the total height, 1.25 m: it is 3.75 m above the ground.
:::
