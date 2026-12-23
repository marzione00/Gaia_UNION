---
id: m08
titolo: Two swings in the village
sottotitolo: A dialogue on mass, push and rhythm, to be judged argument by argument
tipo: dialogo
livello: applica
minuti: 25
luogo: villaggio, sito:campo
concetti: simple pendulum; isochronism; kinetic energy and elastic potential energy; dependence of the period on g and on the length; natural frequency and resonance
fonti: Book of the galaxy, chapter “Harmonic oscillations”, sections 5.5 and 5.7; W. B. Case, M. A. Swanson, The pumping of a swing from the seated position, American Journal of Physics 58 (1990); the characters are invented
c-Ls: 2.5
c-Ps: 2*pi*sqrt(Ls/g)
c-PsE: 2*pi*sqrt(Ls/g0)
c-Lst: 2.1
c-Pst: 2*pi*sqrt(Lst/g)
c-half: Ps/2
c-npush: 60/Ps
---
## The scene {#scena}

On the edge of the {{villaggio}}, two swings hang from the same branch of a large umbrella-shaped tree. The ropes are about {{Ls|1}} metres long. Teo Brannick, engineer of the colony’s walkways, has come to the village for a site visit and stops to watch the children. With him is Sabri Oduya, who teaches physics at the colony’s school and often brings her students to the village. The dialogue that follows is reconstructed from Sabri’s notes. The reader is invited to read it like a referee: for every statement it is necessary to decide whether it is correct, wrong or only partly correct, and why.

## The dialogue {#dialogo}

**Teo.** Look at those two. The bigger child goes up and down more slowly than the small one. It’s natural: he weighs twice as much, and twice the mass is harder to move.

**Sabri.** They are sitting on identical swings, hanging from the same branch. Let’s count. I’ll count the big one’s swings there and back, you count the small one’s, for one minute.

**Teo.** Sixteen and a half.

**Sabri.** For me too. The same rhythm. A swing is a pendulum, and the period of a pendulum depends on the length of the rope and on gravity, and the mass of whoever is on it makes no difference. With ropes of {{Ls|1}} metres, here on {{pianeta}}, the period is {{Ps|1}} seconds, so in one minute there are about {{npush|1}} swings.

**Teo.** All right, but then why does the big one seem slower? I saw it.

**Sabri.** Because he goes higher. A wider swing covers more space in the same time, and the eye confuses it with a slower motion. Look at his feet: they reach farther, and there they stop for a moment before coming back. The time between two stops is the same as for the small one.

**Teo.** Agreed, the rhythm is the same. But if I push him harder, he goes faster. You can’t tell me I’m wrong about this.

**Sabri.** He goes faster in the sense that he passes through the lowest point with a greater velocity, yes. But he takes the same time to complete a swing, at least as long as the amplitude stays moderate. A harder push increases the amplitude and the maximum velocity, which grow together; the period stays what it was. If you push him until he is almost horizontal, though, the period grows a little: for large amplitudes the pendulum ceases to be isochronous.

**Teo.** So when I push a swing, the important thing is the strength of the push.

**Sabri.** The important thing is the moment of the push. If you push when the swing is moving away from you, you give it energy. If you push while it is coming towards you, you take energy away. To make it go up well you have to push once per swing, always at the same point of the cycle: with the same frequency as the swing. It is a resonance. A weak push repeated at the right moment is worth more than a strong push given at random.

**Teo.** This I know from the walkways. But look at that little girl on the other swing: nobody is pushing her, and yet she goes higher and higher.

**Sabri.** She pushes herself, by changing position. She stands up on the seat when she passes through the lowest point and crouches when she reaches the extremes. By standing up at the lowest point she raises her centre of mass right where the centripetal force required is greatest, and that work adds energy; by crouching at the extremes, where she is almost still, she gives back less than she has added. She repeats the movement twice per swing, once for each passage through the lowest point.

**Teo.** Twice? I thought there had to be one push per swing.

**Sabri.** For a push from outside, yes. This is another mechanism: she changes the length of the pendulum, because by standing up she shortens the distance between the branch and her centre of mass. Changing a parameter of the system with twice its natural frequency is the most effective way of making it grow. It is called parametric resonance. The same mechanism explains how a seated child manages to build up a swing by bending the trunk and the legs.

**Teo.** One last thing. When the little girl is standing, her centre of mass is closer to the branch. Then, while she is standing, does she swing faster?

**Sabri.** For that stretch, yes. Standing up, the effective length drops to about {{Lst|1}} metres and the corresponding period would be {{Pst|2}} seconds instead of {{Ps|2}}. Since she alternates the two positions, her average period is in between. It is a small effect, and you would see it only by counting many swings.

**Teo.** And on Earth, with the same swing?

**Sabri.** Faster: {{PsE|2}} seconds instead of {{Ps|2}}. On this planet gravity is weaker and all swings are a little slower. The children of the village, who have never seen the Earth, would find our swings frantic.

## The referee’s verdict {#giudizio}

Here is a possible assessment of the main statements, to be compared with your own.

1. **“He weighs twice as much, so he goes more slowly” (Teo).** Wrong. The period of the pendulum is independent of the mass: the weight, which acts as the restoring force, grows with the mass exactly as the inertia does. The count of the swings confirms it.
2. **“He seems slower because he goes higher” (Sabri).** Correct as an explanation of the visual impression. The eye estimates the velocity from the movement of the extremes, and a wider swing with the same period gives a different impression from a narrow one.
3. **“Pushed harder, he goes faster” (Teo).** Only partly correct. It is true of the maximum velocity, false of the period, which does not change as long as the amplitude stays moderate. The statement confuses two different quantities of the motion.
4. **“The moment of the push counts” (Sabri).** Correct. A periodic external force transfers energy to the oscillator effectively only if it has the natural frequency of the oscillator and the right phase: it is resonance.
5. **“She pushes herself by changing length, twice per swing” (Sabri).** Correct in substance. The mechanism is parametric resonance; the explanation in terms of energy given by Sabri is simplified, but it catches the point: the work done against the centripetal force at the lowest point exceeds the work given back at the extremes.
6. **“Standing up she swings faster” (Sabri).** Correct, with the caution that Sabri herself expresses: the effect is small and is mixed with the crouching phase.

The dialogue shows a typical feature of scientific discussions: Teo’s wrong statements come from true observations interpreted with a wrong or incomplete model, and the correction goes through a measurement, the count of the swings, before it goes through a formula.

## Check questions {#controllo}

::: esercizio The higher branch [base]
If the ropes hung from a higher branch, four times as long, how many swings would a child complete in one minute?
>>> soluzione
The period grows with the square root of the length: with ropes four times as long it doubles. In one minute the swings are halved, from about {{npush|1}} to about half of that number.
:::

::: esercizio The wrong rhythm [medio]
An adult pushes the child every 3 seconds, convinced that pushing more often helps. What happens to the amplitude?
>>> soluzione
The period of the swing is {{Ps|2}} s, so the pushes arrive each time at a different point of the cycle. For a while they fall when the swing is moving away and add energy, then, as the phase difference grows, they fall when the swing is arriving and take energy away. The amplitude grows and falls in turn without increasing steadily: to make the swing go up one push per period is needed, with the natural frequency.
:::
