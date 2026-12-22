---
id: m02
titolo: Combining displacements and velocities
sottotitolo: The sum of vectors in the caravans’ log and in the wind triangle that drone pilots solve at every delivery
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: sum and difference of vectors; Cartesian components; polar coordinates and course angles; relative velocity; dead reckoning; uncertainty of vector measurements; trigonometry and radians
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Sum and difference: composing displacements, velocities and forces” and “Relative vectors: what is observed depends on who observes”; the data of the deliveries are invented
c-va: 20
c-wv: 8
c-sa: asin(wv/va)*180/3.14159265
c-hd: 360-sa
c-vg: sqrt(va^2-wv^2)
c-tg: 12000/vg/60
c-vn: sqrt(va^2+wv^2)
c-dn: atan(wv/va)*180/3.14159265
c-dr: wv*600/1000
c-lx: 4*sin(50*3.14159265/180)+6*sin(160*3.14159265/180)+3*sin(290*3.14159265/180)
c-ly: 4*cos(50*3.14159265/180)+6*cos(160*3.14159265/180)+3*cos(290*3.14159265/180)
c-lr: sqrt(lx^2+ly^2)
c-lb: 180+atan(lx/ly)*180/3.14159265
c-rb: lb+180
c-ls: -ly
---
## The log of a day that went wrong {#diario}

The colony’s weather station is a lattice tower with three anemometers at different heights, a barometer and a small shed where the cargo drones are recharged. Kwame Mensah, the most experienced pilot, sets out from here every morning with the deliveries for the outposts. His flight log for one day of strong wind begins like this: “07.10, course north, delivery to the outpost at 12 km. Arrived almost five kilometres off to the east. The west wind was stronger than expected. Recalculating and leaving again.”

Kwame’s deviation is the result of a sum of vectors that he had not done. The drone moves with respect to the air with a velocity that depends on its thrust and on the direction in which it points; the air moves with respect to the ground with the velocity of the wind; the velocity of the drone with respect to the ground, the one that counts for arriving, is the sum of the two. This chapter shows how vectors are added, first with drawings and then with components, and how the sum becomes a tool of navigation.

## The rule of tip and tail {#punta-coda}

Two successive displacements are combined in the most natural way possible. If a caravan moves 4 kilometres towards the north-east and then 6 towards the south-south-east, the final position is found by drawing the second arrow from the tip of the first; the overall displacement is the arrow that goes from the tail of the first to the tip of the second. It is the rule of tip and tail, and it defines the sum of two vectors: $\vec c = \vec a + \vec b$.

The same result is obtained with the parallelogram rule: the two arrows are drawn from the same point, the parallelogram that has them as sides is completed, and the diagonal that leaves the common point is the sum. The parallelogram rule shows at once that the sum is commutative: travelling first $\vec a$ and then $\vec b$, or first $\vec b$ and then $\vec a$, leads to the same point, along the two opposite sides of the parallelogram. With three or more vectors we go on attaching each arrow to the tip of the previous one, in any order.

The magnitude of the sum is in general smaller than the sum of the magnitudes. Two displacements of 4 and 6 kilometres give an overall displacement that may be anything between 2 and 10 kilometres: 10 if the two arrows are parallel and in the same sense, 2 if they are opposite, intermediate values in the other cases. It is the triangle inequality, $|\vec a + \vec b| \le |\vec a| + |\vec b|$, the geometrical version of the fact that the straight line is the shortest path.

## Adding with components {#componenti}

Drawings help us to understand; to calculate precisely components are used. The rule is simple: the components of the sum are the sums of the components,

$$ c_x = a_x + b_x, \qquad c_y = a_y + b_y . $$

Selin Aydın uses this rule every evening to reconstruct the legs of the caravans from the logbook. On one of the days noted the caravan travelled three legs: 4.0 km with course 50°, 6.0 km with course 160°, 3.0 km with course 290°. With the $x$ axis towards the east and the $y$ axis towards the north, each leg has components $d\sin\beta$ and $d\cos\beta$:

| Leg | Length | Course | $d_x$ (km) | $d_y$ (km) |
|---|---|---|---|---|
| 1 | 4.0 km | 50° | 3.06 | 2.57 |
| 2 | 6.0 km | 160° | 2.05 | −5.64 |
| 3 | 3.0 km | 290° | −2.82 | 1.03 |
| Total | | | {{lx|2}} | {{ly|2}} |

The overall displacement has a component of about {{lx|2}} km towards the east and a negative component towards the north, that is about {{ls|2}} km towards the south. The magnitude is about {{lr|2}} km, and the course, obtained from the tangent with attention to the quadrant, is about {{lb|0}} degrees. To return to the colony the caravan has to travel {{lr|2}} km on the opposite course, about {{rb|0}} degrees. Thirteen kilometres of track for a displacement of about three: the log shows how much the sand obliges us to turn.

The calculation with components has a decisive advantage over the drawing: it does not accumulate the errors of ruler and protractor, and it extends without effort to a hundred legs or to three dimensions. The $z$ component is added with the same rule as the other two.

## The difference between two vectors {#differenza}

To subtract a vector means to add its opposite: $\vec a - \vec b = \vec a + (-\vec b)$. In the drawing with the two arrows that start from the same point, the difference $\vec a - \vec b$ is the arrow that goes from the tip of $\vec b$ to the tip of $\vec a$. With components, the components are subtracted.

The difference appears wherever two states are compared. The displacement of a drone between two instants is the difference between its positions, $\Delta\vec r = \vec r_2 - \vec r_1$. The change of velocity of a rover taking a bend is the difference between the velocity on leaving and that on entering: if the rover enters the bend at 10 m/s towards the north and leaves at 10 m/s towards the east, the magnitude of the velocity has stayed the same, and yet the velocity has changed. The change is $\Delta\vec v = (10, 0) - (0, 10) = (10, -10)$ m/s, with a magnitude of about 14 m/s directed towards the south-east. A passenger feels it as a sideways push, and it is precisely the acceleration that the bend requires.

## The wind triangle {#vento}

Let us go back to Kwame’s flight. The drone flies at {{va}} m/s with respect to the air. The wind blows from the west at {{wv}} m/s: the air moves towards the east, with respect to the ground, with velocity $\vec w = (8, 0)$ m/s. The velocity of the drone with respect to the ground is

$$ \vec v_\text{ground} = \vec v_\text{air} + \vec w . $$

That morning Kwame pointed the drone towards the north, with $\vec v_\text{air} = (0, 20)$ m/s. The velocity over the ground became $(8, 20)$ m/s, with a magnitude of about {{vn|1}} m/s and a course of about {{dn|1}} degrees. The drone reached the latitude of the outpost after 600 seconds, as expected, but shifted to the east by $8 \times 600$ metres, about {{dr|1}} km: the deviation noted in the log.

To fly really towards the north the drone has to point a little upwind, towards the north-west, so that the eastward component of its velocity with respect to the air cancels that of the wind. The condition is

$$ v_\text{air} \sin\alpha = w \qquad\Rightarrow\qquad \sin\alpha = \frac{8}{20} = 0.4, $$

where $\alpha$ is the correction angle, that is the angle between the drone’s heading and the course wanted. The angle is about {{sa|1}} degrees, and the heading has to be kept at about {{hd|1}} degrees. The speed over the ground, now all towards the north, is $\sqrt{20^2 - 8^2} \approx {{vg|1}}$ m/s, less than the speed with respect to the air: part of the thrust serves to counter the wind. The delivery takes about {{tg|1}} minutes instead of 10.

Pilots and navigators therefore distinguish the heading, that is the direction in which the vehicle points, from the course, that is the direction in which the vehicle really moves with respect to the ground. The two coincide only in the absence of wind, or with the wind exactly from behind or ahead. The triangle formed by the velocity with respect to the air, the velocity of the wind and the velocity over the ground is called the wind triangle, and it is solved with the same rules as any vector sum. The paragraph [Relative vectors](unit:physics-02#s-0-15) of the book generalises it to every pair of observers in motion.

The triangle also has a limit. If the wind were faster than the drone, the sine of the correction angle would have to exceed 1, and no heading would allow it to fly upwind towards the north. On {{pianeta}}, where the atmosphere is thin and drones must have large, light propellers to stay up, the strongest gusts oblige us to leave them on the ground.

## Dead reckoning and uncertainty {#stimata}

Before position receivers, navigators reconstructed their own position by adding the estimated displacements: direction from the compass, speed from the log line, time from the clock. This is dead reckoning. The caravans of {{colonia}} still use it when a sandstorm disturbs the signals, and Selin teaches it to every new driver.

The weak point of dead reckoning is the accumulation of errors. Every leg has an uncertainty on the length and one on the direction. An error of one degree on the course of a 10 km leg shifts the arrival point by about 175 metres sideways, because the lateral shift is $d\,\Delta\beta$ with the angle in radians: $10{,}000 \times 0.0175 \approx 175$ m. Over many legs random errors tend to compensate one another in part and grow like the square root of the number of legs; a systematic error, like a compass with a constant deviation, grows instead in proportion to the distance travelled. For this reason Selin corrects the estimate every time the caravan passes a known point: a ruined lighthouse, a boulder marked on the maps, a recognisable crest.

## What to remember {#ricordare}

The sum of vectors is done tip to tail in the drawing and component by component in the calculation. The difference is the sum with the opposite. A velocity is always observed with respect to something: that of a drone with respect to the air and that with respect to the ground differ by the velocity of the wind, and the heading to be kept is obtained from the wind triangle. Finally the sum of many estimated displacements accumulates uncertainty, in different ways for random and for systematic errors, and has to be corrected with external reference points.

## Check questions {#controllo}

::: esercizio Two legs [base]
A caravan travels 5.0 km towards the east and then 12.0 km towards the north. Work out the magnitude and the course of the overall displacement.
>>> soluzione
The components are $(5.0;\ 12.0)$ km, the magnitude is $\sqrt{25 + 144} = 13.0$ km. The course is $\arctan(5/12) \approx 22.6^\circ$, towards the north-north-east.
:::

::: esercizio Headwind [medio]
Kwame’s drone flies at 20 m/s with respect to the air towards an outpost to the north, with a wind blowing from the north at 8 m/s. What is the speed over the ground? And with the same wind on the way back?
>>> soluzione
On the outward journey the wind is contrary: $20 - 8 = 12$ m/s. On the way back it is a tailwind: $20 + 8 = 28$ m/s. The mean time of a journey there and back is greater than that without wind, because the drone spends more time on the slow stretch.
:::
