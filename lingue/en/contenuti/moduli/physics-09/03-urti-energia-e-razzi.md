---
id: m03
titolo: Collisions, energy and rockets
sottotitolo: Elastic, inelastic and perfectly inelastic collisions, the coefficient of restitution, collisions in the plane and the rocket equation, studied at the weather station that launches sounding rockets into the heavy air of the planet
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: elastic collisions; inelastic collisions; perfectly inelastic collisions; coefficient of restitution; kinetic energy in collisions; collisions in two dimensions; rocket equation; variable-mass systems; conservation of momentum
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; K. E. Tsiolkovsky, The Exploration of Cosmic Space by Means of Reaction Devices (1903); International Tennis Federation, ITF Approved Tennis Balls, rules on the rebound; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapter 4
c-vc: 200*1.5/300
c-k0: 0.5*200*1.5^2
c-k1: 0.5*300*1^2
c-dv: 2000*ln(3)
c-gl: g*10
c-th: 2000*4
c-pw: 60*g
c-tw: 2000*4/(60*g)
c-fb: 3*2
---
## The rockets of the station {#razzi}

The weather station on the northern tip of the island launches a sounding rocket every week, a cylinder two metres long with a solid-fuel engine, which carries a package of instruments up to some tens of kilometres and lets it come down hanging from a parachute. Pavel Novák, who is in charge of it, has to solve two problems of opposite kinds. The first concerns collisions: the trolleys that carry the rockets to the ramp couple together with a bang, and the package of instruments, on landing, has to survive contact with the ground. The second concerns propulsion: a rocket is a system that loses mass while it accelerates, and its final velocity depends on how much mass it expels and at what velocity.

Both problems are solved with the conservation of momentum, completed by some attention to energy.

## What is conserved in a collision {#conserva}

In a collision between two bodies, isolated from everything else for the short duration of the contact, the total momentum is always conserved. The total kinetic energy, instead, may be conserved or decrease. Collisions are classified in just this way. A collision is elastic if the total kinetic energy after the collision is equal to that before: it is the case, approximately, of two steel marbles or of two billiard balls. A collision is inelastic if a part of the kinetic energy is transformed into other forms, permanent deformation, heat, sound. A collision is perfectly inelastic when the two bodies stay joined and go on together: it is the case that dissipates the most kinetic energy compatible with the conservation of momentum.

The distinction has practical consequences. In a perfectly inelastic collision, a part of the kinetic energy disappears from the mechanical account, and it is energy that deforms, breaks and heats the bodies. A fender that deforms permanently protects what lies behind it precisely because it absorbs energy; a perfectly elastic fender would give it back, and the body would bounce back.

## The coupling of the trolleys {#aggancio}

A trolley of 200 kilograms, pushed at one and a half metres per second along the track of the ramp, hits a trolley of 100 kilograms at rest, and the two couple together. The momentum before the collision is three hundred kilogram metres per second, and after the collision the same momentum is shared by three hundred kilograms: the two trolleys go on at about {{vc|2}} m/s.

The kinetic energy before the collision is about {{k0|0}} J, after the collision about {{k1|0}} J. A third of the initial kinetic energy has gone into the deformation of the coupling and of the shock absorbers, into heat and into the sharp noise of the bang. The calculation has a general rule: in a perfectly inelastic collision with the second body at rest, the fraction of kinetic energy lost is equal to the ratio between the mass of the body at rest and the total mass. A light trolley that hits a very heavy one loses almost all its kinetic energy; a heavy trolley that hits a light one loses little of it.

## The coefficient of restitution {#restituzione}

Between the elastic collision and the perfectly inelastic one there are all the intermediate cases, and a number describes them: the coefficient of restitution. In a collision along a straight line, it is the ratio between the velocity with which the two bodies move apart after the collision and the velocity with which they were approaching before:

$$ e = \frac{|v_2' - v_1'|}{|v_1 - v_2|} . $$

The coefficient is 1 in an elastic collision, zero in a perfectly inelastic collision, in which the bodies stay joined. For a ball that bounces on a fixed and very heavy floor, the coefficient is the ratio between the velocity of rebound and the velocity of arrival, and since the height reached is proportional to the square of the velocity, the ratio between the height of the rebound and the starting height is $e^2$.

Sports federations fix the coefficients of restitution of their balls. The International Tennis Federation, for example, requires that a ball dropped from 254 centimetres onto a rigid surface should rebound to between 135 and 147 centimetres: a coefficient between about 0.73 and 0.76. Pavel’s package of instruments, on landing, has a much lower coefficient, because it is wrapped in a foam shell designed to absorb energy instead of giving it back.

## The elastic collision along a straight line {#elastico}

For an elastic collision between two bodies along a straight line, with the second at rest, the conservation of momentum and that of kinetic energy together determine the velocities after the collision:

$$ v_1' = \frac{m_1 - m_2}{m_1 + m_2}\, v_1 , \qquad v_2' = \frac{2 m_1}{m_1 + m_2}\, v_1 . $$

One module of the planet derives the two formulas step by step; here it is worth reading their limiting cases. If the masses are equal, the first body stops and the second sets off with the velocity of the first: it is the principle of Newton’s cradle, the row of hanging steel balls in which a ball thrown against the others makes only the last one move off. If the first body is much lighter, it bounces back with almost the same speed, like a ball against a wall. If the first body is much heavier, it goes on almost undisturbed, and the second sets off with almost twice its velocity.

## Collisions in the plane {#piano}

In real collisions the bodies seldom move along a single straight line. A billiard ball struck a glancing blow sets off in one direction, the ball that struck it is deflected in another. The conservation of momentum holds in this case too, component by component: the sum of the components along the initial direction is conserved, and so is the sum of the perpendicular components, which before the collision was zero.

An elegant result concerns two bodies of equal mass, with the second at rest, in an elastic collision. The two conditions of conservation, written with vectors, imply that after the collision the two bodies move along directions perpendicular to each other. Billiard players know it without knowing the reason: after a clean glancing shot, the cue ball and the ball struck move apart at right angles.

## The rocket {#razzo}

The rocket is the most important case of a system that changes mass. A rocket in a vacuum, far from every external force, expels gas backwards with a velocity $u$ with respect to itself. In a short interval, the rocket of mass $m$ expels a small mass $\Delta m$ of gas. By the conservation of momentum, in the frame in which the rocket was at rest at the beginning of the interval, the gas acquires a momentum $u\,\Delta m$ backwards, and the rocket acquires the same momentum forwards: its velocity grows by $\Delta v = u\,\Delta m/m$.

The formula says that every kilogram of gas expelled accelerates the rocket more the lighter the rocket is. Adding up the intervals from ignition to burnout, while the mass falls from the initial value $m_0$ to the final value $m_f$, we obtain the rocket equation, published by Konstantin Tsiolkovsky in 1903:

$$ \Delta v = u \ln\frac{m_0}{m_f} . $$

The logarithm has a severe consequence. Doubling the fuel leaves the change in velocity a long way short of double: to double it the ratio between the initial mass and the final mass has to be squared. For this reason rockets that go into orbit are almost all fuel, and are divided into stages that separate when they are empty.

## Pavel’s sounding rocket {#sonda}

The sounding rocket of the station has an initial mass of sixty kilograms, forty of them fuel, and the gases come out at about two thousand metres per second with respect to the rocket. The ratio between the initial mass and the final mass is three, and the rocket equation gives a change in velocity of about {{dv|0}} m/s, in a vacuum and without gravity.

On {{pianeta}} the rocket has to reckon with gravity and with the air. The fuel burns in ten seconds, at a rate of four kilograms per second, and the thrust, the product of the velocity of the gases and the mass expelled every second, is about {{th|0}} N. The initial weight of the rocket is about {{pw|0}} N, and the thrust exceeds it by about {{tw|1}} times. During the ten seconds of burning, however, gravity takes about {{gl|0}} m/s away from the velocity, and the air, denser than the Earth’s, takes away another part. The planet, with its greater gravity, is a difficult place from which to launch rockets: to go into orbit, too, a rocket has to reach higher velocities than on Earth.

## Systems that gain mass {#guadagnano}

The rocket equation describes a system that loses mass. There are also systems that gain it. A conveyor belt that receives sand from a hopper, at a constant velocity of two metres per second, has to accelerate every kilogram of sand that falls onto it from zero to two metres per second. If the hopper discharges three kilograms per second, the belt has to supply every second a momentum of six kilogram metres per second, that is a constant force of about {{fb|0}} N, even though its velocity never changes. It is the impulse theorem applied to a system whose mass grows: the force is equal to the momentum added every second.

## The package that lands {#atterraggio}

Pavel’s second problem, the package of instruments that comes down with the parachute, is a collision with the planet. The package, of four kilograms, touches the ground at four metres per second. The foam shell that wraps it is squashed by five centimetres before stopping it, and the average deceleration is the square of the velocity divided by twice the distance, about a hundred and sixty metres per second squared, almost fourteen times the gravity of the planet. The instruments are designed to withstand thirty. Without the shell, the package would stop in a few millimetres against the hard ground, with decelerations ten times greater, and the sensors would break. The shell dissipates the kinetic energy of the package instead of giving it back: its coefficient of restitution, measured at the station, is about two tenths, and the package hardly bounces. It is the same principle as the fenders of the jetty, applied to an object of four kilograms instead of a barge of thirty tonnes.

## What to take with you {#portare}

In every collision the total momentum is conserved; kinetic energy is conserved only in elastic collisions. In perfectly inelastic collisions the bodies stay joined and the most kinetic energy compatible with the conservation of momentum is lost. The coefficient of restitution measures how elastic a collision is, and the ratio between the heights of a rebound is its square. In the plane momentum is conserved component by component. A rocket gains velocity by expelling mass, according to Tsiolkovsky’s equation, and a system that gains mass requires a force equal to the momentum added every second.

## Check questions {#controllo}

::: esercizio The heavy trolley [base]
A trolley of 300 kg at 1 m/s hits a trolley of 100 kg at rest and couples to it. At what velocity do they go on? What fraction of the kinetic energy is lost?
>>> soluzione
$v = 300/400 = 0.75$ m/s. The fraction lost is $100/400$, a quarter.
:::

::: esercizio The bounce of the instrument package [medio]
The package of instruments touches the ground at 4 m/s and rebounds at 0.8 m/s. What is the coefficient of restitution? To what height does it rise again?
>>> soluzione
$e = 0.8/4 = 0.2$. It rises to $0.8^2/(2 \times {{g|2}}) \approx 0.027$ m, less than three centimetres.
:::

::: esercizio Two stages [avanzato]
A rocket with gases at 2000 m/s has a mass ratio of 3 in each of two stages. What is the total change in velocity in a vacuum? What mass ratio would a single-stage rocket need in order to obtain the same result?
>>> soluzione
Each stage gives $2000 \ln 3 \approx 2197$ m/s, about 4394 m/s in all. A single-stage rocket would require a mass ratio of $3 \times 3 = 9$.
:::
