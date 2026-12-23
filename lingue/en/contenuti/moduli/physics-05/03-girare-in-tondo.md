---
id: m03
titolo: Going round in circles
sottotitolo: The rotating platform of the old observatory, a velocity that changes only its direction and the acceleration that points towards the centre, from the dome to the orbit
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: uniform circular motion; period, frequency and angular velocity; centripetal acceleration; tangential and normal components of acceleration; velocity along the trajectory; parabolic motion; limits of kinematic idealisations
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraphs “Uniform circular motion” and “Motion in the plane: tangential and normal components”; C. Huygens, De vi centrifuga (written in 1659, published in 1703); I. Newton, Philosophiae Naturalis Principia Mathematica (1687), book I; the observatory platform is invented
c-om: 2*pi/40
c-vp: om*4
c-ap: vp^2/4
c-wr: 2*pi/(dayH*3600)
c-vr: wr*R*1000
c-ar: wr^2*R*1000
c-pr: 100*ar/g
c-ao: 0.390*1.496e11
c-to: year*86400
c-vo: 2*pi*ao/to
c-aa: vo^2/ao
c-vs: sqrt(g*R*1000)
c-ts: 2*pi*R*1000/vs/60
c-rc: (25*cos(pi/4))^2/g
---
## The platform of the dome {#piattaforma}

The ruined observatory on the headland has lost its telescope, but still has its revolving dome, mounted on a ring of wheels that runs on a circular track. Under the dome, at floor level, there is a round platform with a radius of four metres, which used to turn together with the dome to bring the instruments round to the right direction. Tavi and the pupils of the school have got the motor working again. The platform makes a complete turn in forty seconds, always at the same speed.

A boy sitting on the edge of the platform moves in a circle at constant speed. And yet, when the platform turns, he feels pushed outwards and has to hold on to the railing. His motion is accelerated, even though a speedometer would always show the same number. This chapter explains why, and measures by how much.

## Period, frequency, angular velocity {#grandezze}

A uniform circular motion is a motion along a circle in which the point travels equal arcs in any equal times. The time for a complete turn is called the period, $T$; the number of turns per second is called the frequency, $f = 1/T$, and is measured in hertz. For the platform, $T = 40$ s and $f = 0.025$ Hz.

The position of a point on the circle is well described by the angle that the radius makes with a reference direction. In a uniform circular motion the angle grows uniformly, and the rate at which it grows is called the angular velocity:

$$ \omega = \frac{\Delta\theta}{\Delta t} = \frac{2\pi}{T} , $$

measured in radians per second. For the platform it is about {{om|3}} rad/s. All the points of the platform have the same angular velocity: a boy near the centre and one on the edge complete a turn in the same time.

The velocity along the circle, instead, depends on the radius. In one turn a point at a distance $r$ from the centre travels $2\pi r$, and its velocity is $v = 2\pi r/T = \omega r$. On the edge of the platform, at four metres, it is about {{vp|2}} m/s, a person’s slow walk; two metres from the centre, half of that. The velocity is always tangent to the circle, perpendicular to the radius.

## A velocity that changes only its direction {#direzione}

Velocity is a vector. In uniform circular motion its magnitude stays constant, but its direction rotates continuously together with the radius. A velocity that changes direction is a velocity that changes, and a velocity that changes requires an acceleration. It is the same conclusion as in the module on vectors with the rover on a bend: entering a bend at 10 m/s northwards and leaving it at 10 m/s eastwards means changing velocity, even without changing its magnitude.

To find the acceleration we compare the velocities at two close instants, separated by an interval $\Delta t$. In that interval the radius rotates through a small angle $\Delta\theta = \omega\,\Delta t$, and the velocity rotates through the same angle, because it stays perpendicular to the radius. Drawing the two velocities with their tails at a common point, we obtain an isosceles triangle with two sides of length $v$ and the angle $\Delta\theta$ between them; the third side is the variation of velocity $\Delta\vec v$. For a small angle, the third side is almost an arc of a circle of radius $v$, and its length is about $v\,\Delta\theta$. Dividing by the time interval:

$$ a = \frac{|\Delta\vec v|}{\Delta t} = \frac{v\,\Delta\theta}{\Delta t} = v\,\omega = \frac{v^2}{r} = \omega^2 r . $$

The direction of $\Delta\vec v$, for small angles, is perpendicular to the velocity and points towards the centre of the circle. For this reason the acceleration of uniform circular motion is called centripetal, centre-seeking. Christiaan Huygens derived the formula around 1659, in a work published only after his death; Newton obtained it independently and put it at the basis of his theory of orbits.

On the edge of the platform the centripetal acceleration is about $\left({{vp|2}}\right)^2/4 \approx {{ap|3}}$ m/s², about a hundredth of gravity. The boy holding on to the railing feels only the small force needed to bend his trajectory. The sensation of being pushed outwards is the way in which his body, which by inertia would tend to go straight on, perceives the railing that forces it to turn.

## The turning planet {#pianeta}

The planet itself is a rotating platform. One turn lasts a day, about {{dayH|1}} hours, and the angular velocity of rotation is about {{wr}} rad/s, about half of the Earth’s. A point on the equator, {{R|0}} km from the axis, moves at about {{vr|0}} m/s, with a centripetal acceleration of about {{ar}} m/s², that is just {{pr|2}} per cent of gravity. On Earth, which rotates more quickly, the same acceleration at the equator is about three hundredths of a metre per second squared. The planet’s slow rotation makes its shape almost perfectly spherical and its gravity almost equal at the equator and at the poles.

The planet also revolves around its star, on an almost circular orbit with a radius of {{a|3}} astronomical units, that is about {{ao}} metres, in {{year|1}} Earth days. Its orbital speed is about {{vo|0}} m/s, and its acceleration towards the star about {{aa|4}} m/s². This acceleration is produced by the gravitational attraction of the star, and Newton’s law of gravitation makes it possible to obtain from its measurement the mass of the star.

## A grazing orbit {#orbita}

Newton’s reasoning about orbits starts precisely from centripetal acceleration. A projectile launched horizontally from a height falls towards the ground as it moves forward. If it were launched fast enough, the curved surface of the planet would drop away beneath it by as much as it falls, and the projectile would always stay at the same height, going round the planet in a circular orbit. The condition is that the acceleration of gravity should be exactly the centripetal acceleration needed for a circle of radius equal to that of the planet:

$$ g = \frac{v^2}{R} \qquad\Rightarrow\qquad v = \sqrt{g R} . $$

On {{pianeta}}, neglecting the atmosphere, the velocity needed for a grazing orbit is about {{vs|0}} m/s, and the whole turn lasts about {{ts|0}} minutes. On Earth the corresponding velocity exceeds seven thousand metres per second. The projectile of the terrace, the line thrower of the lighthouse and a satellite in orbit follow the same physics: they all fall with the acceleration of gravity, and differ only in the horizontal velocity with which they set off.

## Acceleration along the trajectory and perpendicular to it {#componenti}

In uniform circular motion the acceleration is entirely perpendicular to the velocity, and only the direction of the velocity changes. In the launch from the terrace, at the opposite extreme, the acceleration of gravity stays vertical while the velocity rotates, and in general it makes any angle with the velocity. It is then best to split the acceleration into two parts: a tangential component, parallel to the velocity, which changes its magnitude, and a normal component, perpendicular to the velocity, which changes its direction.

The tangential component is the rate at which the magnitude of the velocity changes, $a_t = dv/dt$. The normal component is $a_n = v^2/\rho$, where $\rho$ is the radius of curvature of the trajectory at that point, that is the radius of the circle that best approximates the curve near the point. Uniform circular motion has $a_t = 0$ and $\rho = r$; straight-line motion has $a_n = 0$, because the radius of curvature of a straight line is infinite.

At the highest point of the trajectory of the line launched at 45 degrees, the velocity is horizontal, about 17.7 m/s, and the acceleration of gravity, vertical, is entirely normal. The radius of curvature of the parabola at the vertex is therefore $\rho = v^2/g \approx {{rc|1}}$ m: near the vertex, the trajectory of the line cannot be told apart from an arc of a circle of that radius. On the descending branch, where the velocity also has a downward component, one part of gravity is tangential and makes the speed grow, the other part is normal and goes on bending the trajectory. The Book of the galaxy develops this decomposition in the paragraph [Motion in the plane](unit:physics-05#s-1-15).

## When circular motion is not uniform {#non-uniforme}

When the motor of the platform starts, the angular velocity grows from zero to its steady value in a few seconds. In that phase a boy on the edge has both components of the acceleration: a normal one, $v^2/r$, which grows with the velocity, and a tangential one, which changes the magnitude of the velocity. If the platform accelerates uniformly and reaches its steady speed in eight seconds, the tangential component on the edge is ${{vp|2}}/8 \approx 0.08$ m/s², comparable with the final centripetal one. The boy feels a push backwards, in the direction opposite to the rotation, which stops when the platform reaches its steady speed and leaves only the small push outwards.

## What to take with you {#portare}

Uniform circular motion has period $T$, frequency $f = 1/T$ and angular velocity $\omega = 2\pi/T$, equal for all the points of a rotating body; the velocity along the circle is $v = \omega r$ and is tangent. The acceleration is centripetal, directed towards the centre, and is $v^2/r = \omega^2 r$. In every curvilinear motion the acceleration can be split into a tangential part, which changes the magnitude of the velocity, and a normal one, $v^2/\rho$, which changes its direction. A satellite in circular orbit is a projectile fast enough to go on falling without ever touching the ground.

## Check questions {#controllo}

::: esercizio The centre and the edge [base]
On the platform, with a period of 40 s, compare the velocity and centripetal acceleration of a boy 1 m from the centre and of one 4 m from it.
>>> soluzione
The angular velocity is the same, about {{om|3}} rad/s. The velocities are about 0.16 and 0.63 m/s; the accelerations, proportional to the radius, about 0.025 and 0.099 m/s².
:::

::: esercizio A faster turn [medio]
How much must the period of the platform be reduced for a boy on the edge, at 4 m, to have a centripetal acceleration of 1 m/s²?
>>> soluzione
$\omega^2 r = 1$ gives $\omega = 0.5$ rad/s, so $T = 2\pi/0.5 \approx 12.6$ s, a little less than a third of the present period.
:::

::: esercizio The orbit around the star [avanzato]
With the orbital speed of the planet, about {{vo|0}} m/s, and the radius of the orbit, about {{ao}} m, check the value of the centripetal acceleration and work out how many Earth days the year lasts.
>>> soluzione
$a = v^2/r \approx {{aa|4}}$ m/s². The period is $2\pi r/v \approx {{to}}$ s, that is about {{year|1}} Earth days, in agreement with the planet’s record.
:::
