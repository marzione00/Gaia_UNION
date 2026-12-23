---
id: m10
titolo: The walkways and the step of the colonists
sottotitolo: A design case, a natural frequency to be shifted and four solutions to be compared
tipo: caso
livello: applica
minuti: 35
luogo: colonia, sito:avamposto
concetti: natural frequency and resonance; period and frequency; Hooke's law and spring constant; dependence of the period on g and on the length; limits of the ideal model (large amplitudes, friction)
fonti: Book of the galaxy, chapter “Harmonic oscillations”, section 5.7; P. Dallard et al., The London Millennium Footbridge, The Structural Engineer 79 (2001); the data of the walkway are invented
c-fE: 1.9
c-fP: fE*sqrt(gRel)
c-flE: fE/2
c-flP: fP/2
c-mw: 2000
c-fw: 0.86
c-kw: 4*pi^2*mw*fw^2
c-ft: 1.3
c-kt: 4*pi^2*mw*ft^2
c-kr: kt/kw
c-dist: abs(fw-flP)/fw*100
c-distE: abs(fw-flE)/fw*100
---
## The problem {#problema}

The new walkway that connects the settlement {{colonia}} to the island of the stores crosses the widest part of the lagoon. It is made of light spans resting on floats and held sideways by mooring cables. In the trials, with about ten workers walking in line, a slow sideways swaying was noticed, of a few centimetres. No immediate danger; but the engineer in charge, Teo Brannick, has to decide whether to act before the opening, when hundreds of people will pass over the walkway.

This module tackles the case as a design problem. The data are collected, the mechanism is identified, the possible solutions are drawn up and they are compared according to explicit criteria: effectiveness, cost, side effects. As in every real problem, the correct answer depends on the constraints, and more than one solution may be reasonable.

## A precedent on Earth {#precedente}

The case has a famous precedent. The Millennium Bridge in London, a footbridge over the Thames, was opened to the public on 10 June 2000 and closed two days later, because under the crowd of the opening it swayed sideways conspicuously. The engineers’ investigations showed an unexpected mechanism. On walking, a person pushes the ground forwards, downwards and also sideways, alternating right and left at every step: the frequency of this sideways push is half the frequency of the steps, about one hertz for a normal walk. The bridge had a mode of sideways oscillation close to that frequency. When the bridge began to move, the pedestrians, to keep their balance, widened their step and synchronised it with the movement of the bridge, pushing it still more at the right phase. The bridge was reopened in 2002, after dampers had been installed.

## The data of the case {#dati}

The measurements of the trials give for a typical span a mass of about {{mw}} kg, floats and people included, and a natural frequency of the sideways oscillation of {{fw|2}} Hz. From the formula for the frequency of an oscillator, $f = \frac{1}{2\pi}\sqrt{k/m}$, we obtain the effective sideways stiffness supplied by the mooring cables:

$$k = 4\pi^2 m f^2 = {{kw|0}}\un{N/m}.$$

The frequency of the steps has to be estimated for the planet. On Earth a person walks at about {{fE|1}} steps per second. The natural rhythm of the step is largely fixed by the swinging of the legs as pendulums, with a frequency proportional to $\sqrt{g}$; on {{pianeta}} we therefore expect a slower rhythm, about $1.9 \cdot \sqrt{{{gRel|2}}} = {{fP|2}}$ steps per second. The sideways push has half the frequency: {{flP|2}} Hz on {{pianeta}}, against {{flE|2}} Hz on Earth.

The natural frequency of the walkway, {{fw|2}} Hz, differs from the frequency of the settlers’ sideways push by about {{dist|0}}% of its value. The same walkway on Earth would differ from it by {{distE|0}}%. On this planet, with slower steps, the walkway is closer to resonance than it would be on Earth: the designers, who used tables from Earth for the step of pedestrians, realised it only at the trials.

## The mechanism {#meccanismo}

An oscillator pushed by a periodic force responds with an amplitude that depends on the distance between the frequency of the force and its own. When the two frequencies are far apart, every push arrives at a different moment of the cycle and the average effect is small. When they are close, the pushes always arrive at the same phase, the energy accumulates and the amplitude grows until dissipation balances it. For a light, weakly damped structure, like a walkway on floats, the steady amplitude near resonance may be many times the one produced by a constant push of the same strength.

To this is added the effect observed in London, the synchronisation of the pedestrians. On a surface that sways, people adapt their step to the movement, and their push ceases to be random: it becomes coherent with the motion of the structure. It is a mechanism of positive feedback, in which the oscillation generates the conditions for its own growth. A number of people above a threshold is enough for the swaying to start almost all of a sudden.

## Four solutions {#soluzioni}

**Solution A: stiffening the moorings.** The natural frequency is shifted away from that of the steps, for example to {{ft|1}} Hz, well above the sideways push. Since $f \propto \sqrt{k}$, the stiffness must become $4\pi^2 m f^2 = {{kt|0}}\un{N/m}$, that is about {{kr|1}} times the present one: sturdier or more numerous cables are needed and more solid anchorages on the bottom of the lagoon. It is a definitive solution for the sideways push. It has to be checked that the new frequency does not come close to the full frequency of the steps, about {{fP|2}} Hz, which acts vertically and in part sideways as well.

**Solution B: adding dampers.** The frequency is left unchanged and the dissipation is increased, so that the resonance amplitude stays small. In London viscous dampers and tuned mass dampers were used, that is masses mounted on springs and immersed in a fluid, with a natural frequency chosen close to that of the bridge: when the bridge oscillates, the mass oscillates in opposition and absorbs energy. On the lagoon walkway the dampers can be mounted beneath the spans, in the water, which offers a free fluid. It is a solution that is effective against other pushes too, such as waves, but it requires maintenance.

**Solution C: making the spans heavier.** Increasing the mass lowers the natural frequency, because $f \propto 1/\sqrt{m}$. Lowering it far below the frequency of the pushes would take resonance away, but enormous masses would be needed: to come down to half the frequency the mass would have to be four times as great, with much larger floats. The solution is discarded because of its cost, and because of a further flaw: reducing the frequency slightly would bring it still closer to the settlers’ push.

**Solution D: regulating the traffic.** The number of people on the walkway is limited and they are asked not to walk in step, as is done on bridges crossed by marching units. It costs little and is put into effect at once, but it leaves the problem open, because the synchronisation of the pedestrians is spontaneous and hard to prevent with signs.

## The comparison {#confronto}

| Solution | Effectiveness | Cost | Time | Side effects |
|---|---|---|---|---|
| A, stiffer moorings | high | medium | weeks | the vertical frequency of the steps has to be checked |
| B, dampers | high | medium | weeks | periodic maintenance |
| C, heavier spans | low or negative | high | months | risk of bringing resonance closer |
| D, transit rules | partial | low | at once | depends on people’s behaviour |

A reasonable decision combines the solutions: the transit rules at once, as a provisional measure, and one of the two works A and B before the opening. The choice between A and B depends on data that the case does not supply, such as the cost of the cables and the ease of access beneath the spans. It is a typical result of design problems: physics rules out some solutions and quantifies the others, the final decision also requires economic and practical considerations.

## Check questions {#controllo}

::: esercizio The factor of the stiffness [base]
Why, to bring the frequency from {{fw|2}} to {{ft|1}} Hz, must the stiffness grow by a factor {{kr|1}} instead of a factor 1.3/0.86?
>>> soluzione
Because the frequency is proportional to the square root of the stiffness: $f \propto \sqrt k$. To increase the frequency by the factor $1.3/0.86 \approx 1.51$ the stiffness has to be increased by the square of that factor, about {{kr|1}}.
:::

::: esercizio The planet and the tables [medio]
Explain why tables from Earth on the step of pedestrians are unsuited to the design on {{pianeta}}, and in which direction they are wrong.
>>> soluzione
The natural rhythm of the step depends on the swinging of the legs, which behave like pendulums with a frequency proportional to $\sqrt g$. With a lower gravity the settlers walk with slower steps, and the sideways push has a lower frequency than on Earth: in this case closer to the natural frequency of the walkway. The tables from Earth overestimate the frequency of the steps and make the walkway seem farther from resonance than it is.
:::
