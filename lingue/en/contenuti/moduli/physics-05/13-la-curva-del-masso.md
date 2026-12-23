---
id: m13
titolo: The bend at the boulder
sottotitolo: A tight bend around a great boulder, the centripetal acceleration that the wheels have to give and the speed limit decided from the radius, the grip and the comfort of the passengers
tipo: caso
livello: applica
minuti: 35
luogo: raro:masso
concetti: centripetal acceleration; uniform circular motion; tangential and normal components of acceleration; velocity along the trajectory; limits of kinematic idealisations
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraphs “Uniform circular motion” and “Motion in the plane: tangential and normal components”; the bend of the track is invented
c-ad: 0.6*g
c-vd: sqrt(ad*30)
c-kd: vd*3.6
c-aw: 0.3*g
c-vw: sqrt(aw*30)
c-kw: vw*3.6
c-ve: sqrt(0.6*9.81*30)
c-vc: sqrt(2*30)
c-kc: vc*3.6
c-bk: atan(100/(30*g))*180/pi
---
## The bend {#curva}

The track that connects the colony with the mine goes round an enormous boulder, a block of rock that fell from the cliff thousands of years ago, with a tight bend: an arc of a circle with a radius of about thirty metres, measured at the centre of the roadway. Before and after the bend the track is straight for hundreds of metres, and the rovers arrive there fast. In one year two rovers went off the road on the bend, fortunately without anyone being hurt. The council of the colony asks Ines Calderón, who also looks after safety on the tracks, to propose a speed limit.

## What the bend asks for {#centripeta}

A rover that goes round the bend at constant speed moves with uniform circular motion, and has a centripetal acceleration $v^2/r$ directed towards the centre of the bend. This acceleration has to be given to it by something. On a level track, the only thing that can push the rover towards the centre is the sideways friction between the tyres and the ground. The study of forces, in another unit, shows that friction can give at most an acceleration equal to the coefficient of grip multiplied by gravity, $\mu g$. If the bend requires a larger centripetal acceleration, the tyres slip, and the rover carries on outwards, almost in a straight line, like a stone released from a sling.

The condition for safety is therefore

$$ \frac{v^2}{r} \le \mu\,g \qquad\Rightarrow\qquad v \le \sqrt{\mu\,g\,r} . $$

## The numbers {#numeri}

On the dry track the coefficient of grip of the rovers is about 0.6. With the planet’s gravity the maximum sideways acceleration is about {{ad|2}} m/s², and with a radius of thirty metres the maximum speed is about {{vd|1}} m/s, that is about {{kd|0}} km/h. On the wet track the grip falls to about 0.3, the maximum acceleration to about {{aw|2}} m/s², and the maximum speed to about {{vw|1}} m/s, about {{kw|0}} km/h.

The two accidents of the year had happened at estimated speeds of about 50 km/h, both on rainy days. The calculation explains them: at that speed the bend requires a centripetal acceleration of about 6.4 m/s², more than twice what the wheels can give on the wet.

The planet’s gravity enters the calculation in a way that settlers arrived from Earth tend to forget. On Earth, with the same grip and the same radius, the maximum speed on the dry would be about {{ve|1}} m/s: the planet’s weaker gravity reduces the grip available and, with it, the speed at which a bend can be taken. A bend that on Earth is taken calmly at 48 km/h requires slowing down here.

## The comfort of the passengers {#comfort}

The grip limit concerns safety, more than comfort. The passengers of a rover feel the centripetal acceleration as a push towards the outside of the bend, and a sideways acceleration of five metres per second squared, close to the limit on the dry, presses them against the doors and makes loads that are not fastened slide. The design standards of roads on Earth use for comfort much lower sideways accelerations, of one or two tenths of g. Ines adopts as her comfort limit two metres per second squared, a sideways push that passengers notice without discomfort. The corresponding speed is $\sqrt{2 \times 30} \approx {{vc|1}}$ m/s, about {{kc|0}} km/h.

## The proposal {#proposta}

Ines’s proposal to the council has three parts. The first is a speed limit of 25 km/h on the bend, which is below the comfort limit and well below the grip limit even on the wet track. The second is a warning sign and a speed bump a hundred metres before the bend, on the straight, so that the rovers arrive already slow: the braking must take place before the bend, on the straight stretch, where the wheels can use all their grip for braking. On the bend, part of the grip is already engaged in giving the centripetal acceleration, and less is left for braking. The third is a banking of the roadway, that is an inclination towards the inside of the bend.

## Banking {#sopraelevazione}

On a roadway inclined towards the inside, the reaction of the ground, perpendicular to the roadway, also has a component directed towards the centre of the bend, and contributes to the centripetal acceleration together with friction. For every speed there is an angle of inclination for which the reaction of the ground is enough by itself, with no need of sideways friction: the study of forces shows that it is $\tan\beta = v^2/(r g)$. For a design speed of 10 m/s, about 36 km/h, on the bend at the boulder the angle is about {{bk|0}} degrees. Ines proposes a more modest inclination, of six degrees, which helps without making the bend dangerous for slow or stationary rovers, which with a strong inclination would tend to slide inwards on a wet surface.

## Entering and leaving the bend {#raccordo}

One detail of the bend at the boulder escapes those who look at it on the map. Between the straight and the arc of the circle, the track passed suddenly from an infinite radius of curvature to one of thirty metres. A rover entering the bend at constant speed therefore passed in an instant from a zero centripetal acceleration to one of a few metres per second squared. The driver had to turn the steering wheel sharply, and the passengers felt a sideways jolt. Roads and railways on Earth avoid these leaps with transition curves, in which the radius of curvature decreases gradually along the road: the centripetal acceleration then grows continuously, and the steering wheel is turned slowly.

Ines proposes redesigning the entrance and the exit of the bend with two transition curves of about forty metres each. Along them the radius passes gradually from very large to thirty metres, and the sideways acceleration grows in about four seconds at the design speed. The change costs little, because the ground beside the track is free, and it makes the bend more predictable: a driver who enters a little too fast notices it on the transition curve, when the sideways acceleration grows more than expected, and has time to brake before the tightest stretch.

## What the case teaches {#insegna}

The case uses centripetal acceleration as a demand: to go round an arc of radius $r$ at speed $v$, a vehicle must receive an acceleration $v^2/r$ towards the centre, and something has to supply it. The speed limit of a bend comes from the comparison between this demand and what the wheels, the ground and the passengers can give. The radius of the bend counts in inverse proportion, the speed with its square: doubling the speed makes the acceleration required four times as large, just as doubling it makes the braking distance four times as long. The council approves the proposal, and the banking works begin in the dry season.

## Check questions {#controllo}

::: esercizio A wider bend [medio]
If the bend had a radius of 60 m, what maximum speed could be kept on the wet on {{pianeta}}? And with the comfort limit of 2 m/s²?
>>> soluzione
On the wet: $\sqrt{{{aw|2}} \times 60} \approx 12.3$ m/s, about 44 km/h. With comfort: $\sqrt{2 \times 60} \approx 11.0$ m/s, about 39 km/h. Doubling the radius multiplies the maximum speeds by $\sqrt 2$.
:::

::: esercizio Braking on a bend [avanzato]
On the wet the grip gives at most {{aw|2}} m/s² in all directions. A rover goes round the 30 m bend at 6 m/s and brakes. What maximum deceleration can it use without slipping?
>>> soluzione
The centripetal acceleration is $36/30 = 1.2$ m/s². The vector sum of the normal and tangential components must not exceed {{aw|2}} m/s², so the maximum deceleration is $\sqrt{{{aw|2}}^2 - 1.2^2} \approx 2.2$ m/s², less than that available on the straight.
:::

::: esercizio Banking [medio]
At what inclination of the roadway could the 30 m bend be taken at 8 m/s with no need of sideways friction, on {{pianeta}}? And on Earth?
>>> soluzione
$\tan\beta = v^2/(rg) = 64/(30 \times {{g|2}}) \approx 0.254$, that is about $14^\circ$. On Earth $64/(30 \times 9.81) \approx 0.217$, about $12^\circ$: with a weaker gravity a greater inclination is needed.
:::
