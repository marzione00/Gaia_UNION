---
id: m16
titolo: A walkway to the Liis greenhouses
sottotitolo: A public discussion on the design of a footbridge between the coast and the islet of the old greenhouses; the modes of vibration of a light bridge, people’s steps as a periodic force, the oscillation that the crowd feeds by itself, the case of London’s Millennium Bridge and the choices that belong to the community
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: forced oscillations and resonance; normal modes of coupled oscillators; damping and free response
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Smorzamento e forza periodica” and “Due masse e due movimenti collettivi”; public accounts of the events at London’s Millennium Bridge, opened on 10 June 2000, closed on 12 June and reopened in February 2002 after the installation of 91 dampers; the design of the walkway is invented
---
## A proposal to the assembly {#proposta}

The Liis greenhouses stand on an islet separated from the coast by a narrow channel. They were left when a fungus ruined three harvests, and since then they can be reached only by boat. Now a group of growers would like to take them up again, with varieties resistant to the fungus, and is asking the assembly of the colony {{colonia}} to build a footbridge of sixty metres, light and economical, grown from the same biomass as the platforms of the harbour. Filiberto Ferrigno presents the design, and Clementina Bertolini has brought the class to listen: the choices that the assembly has to make depend in good part on the physics of oscillations.

## The bridge as a set of modes {#modi}

Filiberto explains that a footbridge has many natural frequencies. Like the springs of the laboratory, it is a system with many coupled coordinates, and possesses many normal modes: vertical oscillations with one, two, three antinodes, lateral oscillations, torsions. For a light structure the first modes have frequencies of a few hertz. In the present design the first vertical mode is at about 1.9 hertz and the first lateral one at about 0.9 hertz. Light structures are also lightly damped, and their free response lasts for many oscillations.

## The step as a periodic force {#passo}

A person walking puts a foot down about twice a second, and at every step pushes the bridge downwards: the vertical force has a periodic component close to two hertz. They also push sideways, alternating right and left foot, and the lateral force is repeated at every pair of steps, so with a frequency close to one hertz. Rosolino Landolfi makes the comparison at once: the vertical mode at 1.9 hertz and the lateral mode at 0.9 hertz are close precisely to those frequencies.

With a single person the forces are small. With a crowd it depends on how they combine. If a hundred people walk with independent steps, their lateral forces have random phases and the sum grows like the square root of the number, that is like ten people in step. If instead they walk in synchrony, the sum grows like the number, a hundred times the force of one person.

The vertical problem has been known for much longer. A unit of soldiers marching in step applies a synchronous periodic force, and for generations military regulations have asked for the step to be broken on bridges. In London, on the Albert Bridge, a sign dating from 1873 still warns troops against crossing it marching in step. For ordinary crowds, which walk in a disorderly way, the vertical risk was considered modest, and the lateral danger had been left out of the account.

## A crowd that synchronises {#sincronia}

Clementina tells what happened in London. The Millennium Bridge, a suspended footbridge over the Thames, was opened on 10 June 2000. On the first day about a hundred thousand people crossed it, and the bridge began to sway sideways in a striking way; many held on to the handrails. On 12 June it was closed. The analyses showed a feedback mechanism, called synchronous lateral excitation. When the bridge swayed a little sideways, people widened their step to keep their balance and ended up walking at the rhythm of the bridge, pushing it in phase with its own motion. The more the bridge swayed, the more people synchronised.

Rosolino recognises the pattern discussed for the parachute of the Toar probe: a force that depends on the motion itself, and that acts like a negative damping. Below a certain number of people the damping of the structure prevails and the oscillations stay small; above a threshold, the energy supplied by the crowd exceeds that dissipated and the oscillation grows.

The engineers considered stiffening the bridge to move its frequencies, but they would have had to change its appearance profoundly. They chose to increase the damping: they installed 91 dampers, viscous and tuned mass ones, tested the structure by having hundreds of people cross it and reopened it in February 2002. The phenomenon had not been foreseen by the designers, and the affair has become a case study for anyone who designs footbridges.

## The choices of the assembly {#scelte}

Filiberto puts three roads before the assembly. The first is to stiffen the walkway with thicker beams, raising the frequencies of the first modes away from those of the step: it costs more material and makes the bridge less light. The second is to keep the design and add tuned mass dampers on the critical modes: it costs less at the beginning, but requires maintenance and a test with many people. The third is to limit the number of people admitted at the same time, an economical solution that, however, entrusts safety to respect for a rule.

The discussion soon moves to questions that physics does not resolve by itself. Who pays for the maintenance of the dampers, the growers or the colony? How much residual risk is acceptable, and who decides it? Is a walkway that vibrates a little, without danger, still acceptable if it frightens those who cross it? Clementina points out something that the London affair makes evident: even expert designers may fail to foresee a phenomenon, and for this reason a test with the real load, before the opening, is worth more than many calculations. The assembly decides to put off the choice until the test of a trial section, which will be crossed by the whole school. Filiberto explains how it will be carried out: first a sharp blow to make the section vibrate and measure its natural frequencies and the logarithmic decrement, as for the mast of the Isse station; then larger and larger groups of people walking freely, while the accelerometers look for the number beyond which the lateral oscillation begins to grow by itself.

::: esercizio Close to resonance [base]
The lateral mode of the walkway is at 0.9 hertz and the lateral force of the step at 1.0 hertz. With a damping ratio of 0.01, work out the amplification factor and compare it with the one there would be at exactly equal frequency.
>>> soluzione
With $r=1.0/0.9\approx1.11$ the factor is $1/\sqrt{(1-1.235)^2+(0.022)^2}\approx4.2$. At equal frequency it is $1/(2\zeta)=50$.
:::

::: esercizio A damper for the walkway [medio]
The lateral mode involves an effective mass of 20 tonnes. A damper is wanted with 2 per cent of that mass, tuned to 0.9 hertz. Find the mass and the constant of the spring.
>>> soluzione
A mass of 400 kilograms; $k=400\cdot(2\pi\cdot0.9)^2\approx1.3\cdot10^4$ newtons per metre.
:::

::: esercizio A random crowd and a synchronous crowd [base]
Every person exerts a periodic lateral force of amplitude 25 newtons. Estimate the amplitude of the total force of 400 people with random phases and of 400 people in synchrony.
>>> soluzione
With random phases about $25\sqrt{400}=500$ newtons; in synchrony $25\cdot400=10{,}000$ newtons, twenty times as much.
:::
