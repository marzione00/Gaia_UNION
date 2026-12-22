---
id: m11
titolo: Spinning tops on the ice
sottotitolo: A dialogue on the frozen lake near the outpost between a skating coach and a student, about spins, jumps and dizziness, in which angular momentum enters into the practice of a sport
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:avamposto
concetti: conservation of angular momentum; angular momentum; moment of inertia; rotational kinetic energy; torque and angular acceleration; angular position and velocity
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Conservation of angular momentum”; the dialogue is invented, and the moments of inertia of the skater are rounded estimates
c-k1: 0.5*3.2*(2*pi*1.5)^2
c-k2: 0.5*1.2*(2*pi*4)^2
c-dk: 0.5*1.2*(2*pi*4)^2-0.5*3.2*(2*pi*1.5)^2
c-tv: 2*3.0/g
c-nr: 5*2*3.0/g
c-te: 2*3.0/9.81
---
## The scene {#scena}

The lake behind the eastern outpost freezes at the beginning of winter and stays frozen for months, with a thick crust that bears the weight of a cart. Amani Njoroge takes the young people of the colony there every sunny morning: after the run along the shore, they skate. Ravi Menon has come with a stopwatch and a notebook, because he wants to measure Amani’s spins. She agrees, on condition that he tries to skate.

## The dialogue {#dialogo}

**Ravi.** Start with your arms open, please. I’ll count the revolutions for ten seconds.

**Amani.** There. Now I’ll close them.

**Ravi.** With your arms open you were doing one and a half revolutions a second. With your arms tight against your chest and your free leg close to the other, four. You sped up without pushing on the ice.

**Amani.** Every skater knows that. I close my arms and I spin faster. I open them again and I slow down.

**Ravi.** It’s the conservation of angular momentum. The ice is almost without friction, and while you spin on the spot no external force has an important torque with respect to your axis. The product of the moment of inertia and the angular velocity stays the same. If the ratio between the velocities is four to one and a half, your moment of inertia with your arms open is about two and two thirds times the one with your arms closed.

**Amani.** How much is that, more or less?

**Ravi.** An estimate: with your arms open, about 3.2 kg·m²; closed, about 1.2. The body stays the same, and what changes is the distance of the mass of your arms from the axis, which counts squared.

**Amani.** But where does the extra velocity come from? I’m not pushing.

**Ravi.** You’re pulling. When you close your arms while you’re spinning, you have to pull them inwards, because they would tend to go on straight. Do you feel a force that takes them outwards?

**Amani.** Yes, in fast spins my arms seem to weigh twice as much. I have to make an effort to keep them closed.

**Ravi.** That force does work, and the work becomes energy of rotation. With your arms open your energy of rotation was about {{k1|0}} joules; with your arms closed, about {{k2|0}}. Your muscles supplied about {{dk|0}} of them. Angular momentum is conserved, kinetic energy is not.

**Amani.** And when I open them again?

**Ravi.** Your arms push your hands outwards, and you let them go while holding them back. The energy returns to the muscles, which disperse it as heat. You slow down, with the same angular momentum.

**Amani.** Then explain to me how I start spinning. When I’m at rest my angular momentum is zero.

**Ravi.** There you need an external torque. When you enter the spin you push with the edge of the blade against the ice, sideways, and the ice pushes you in the opposite direction. That force, far from your axis, has a torque. To stop you do the same in reverse: you open your arms to slow down, then set the blade crosswise.

**Amani.** And in jumps? There I’m in the air, the ice isn’t touching me.

**Ravi.** In the air the angular momentum about your centre of mass stays what it was at take-off, because the weight acts at the centre of mass and has no torque. You can only change its distribution. You take off with your arms a little open and an angular momentum given by the push on the ice, then you close your arms and the angular velocity grows.

**Amani.** So the number of revolutions in the jump is decided at take-off.

**Ravi.** And it also depends on the time of flight. If you take off with a vertical velocity of three metres per second, you stay in the air for twice that velocity divided by gravity: here about {{tv|2}} seconds, on Earth about {{te|2}}. Spinning at five revolutions a second with your arms closed, you complete about {{nr|1}} revolutions.

**Amani.** On this planet gravity is a little lower than on Earth. The coaches who came from Earth used to say that jumps seem easier.

**Ravi.** By very little: the time of flight grows by a few percentage points. On a planet with a third of the Earth’s gravity, jumps would last three times as long, and the revolutions would multiply.

**Amani.** One last question. Why does my head spin after a long spin, and even more so for the children who are starting?

**Ravi.** I’ll tell you about an experiment in the crater. We had two identical tins, one full of ice and one of brine. The one with brine rolled differently, because the liquid inside did not turn together with the metal. In the inner ear there are small canals full of liquid, which the body uses to notice the rotations of the head. When you begin to spin, the liquid lags behind; when you stop, it goes on turning for a while, and your brain believes that you are still rotating.

**Amani.** That’s why we teach them to fix their eyes on one point for as long as possible and to turn the head with a jerk. And training helps.

**Ravi.** The physics of the liquid stays the same; the brain learns to trust that signal less. Is it my turn now?

**Amani.** It’s your turn. Arms open, and no spins until you can brake.

## What remains of the dialogue {#resta}

In Ravi’s notebook the page on the lake sums up four ideas. A skater who closes her arms reduces her own moment of inertia and, for constant angular momentum, spins faster. The extra energy comes from the work of the muscles, which pull the arms towards the axis. To start and to stop spinning an external torque is needed, supplied by the ice; in the air the angular momentum stays fixed, and the revolutions of the jump depend on the take-off and on the time of flight. Dizziness, finally, has the same origin as the surprise of the tin of brine: a liquid that follows the rotation with a delay.

## Check questions {#controllo}

::: esercizio The ratio [base]
With the moments of inertia estimated by Ravi, at what velocity would Amani spin on closing her arms if she started from two revolutions per second?
>>> soluzione
$\omega_2 = 2 \times 3.2/1.2 \approx 5.3$ revolutions per second.
:::

::: esercizio The work of the muscles [medio]
Check the work of the muscles calculated by Ravi, starting from the velocities measured and from the moments of inertia estimated.
>>> soluzione
With the arms open $\tfrac12 \times 3.2 \times (2\pi \times 1.5)^2 \approx 142$ J; closed $\tfrac12 \times 1.2 \times (2\pi \times 4)^2 \approx 379$ J. The difference is about 237 J.
:::

::: esercizio The jump on the Moon [avanzato]
On the Moon, with a gravity of about 1.62 m/s², how many revolutions would the same skater complete with the same take-off velocity and the same angular velocity in the air?
>>> soluzione
The time of flight would be $2 \times 3.0/1.62 \approx 3.7$ s, and the revolutions about $5 \times 3.7 \approx 18.5$.
:::
