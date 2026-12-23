---
id: m17
titolo: Redefining the second
sottotitolo: An open question in metrology, and what gravity has to do with it
tipo: aperta
livello: approfondisci
minuti: 20
luogo: sito:osservatorio, sito:stazione
concetti: clocks, from the pendulum to quartz and the atom; natural frequency and resonance; period and frequency; dependence of the period on g and on the length
fonti: Bureau international des poids et mesures, Frequently Asked Questions concerning the Redefinition of the Second (2025 update); N. Dimarcq et al., Roadmap towards the redefinition of the second, Metrologia 61 (2024) 012001; Resolution 5 of the 27th General Conference on Weights and Measures (2022)
c-cl: 2.998e8
c-shiftE: g0*0.01/cl^2
c-shiftP: g*0.01/cl^2
---
## The state of the question {#stato}

Since 1967 the second has been defined through the caesium atom: it is the duration of 9,192,631,770 periods of the radiation emitted in a transition between two levels of the ground state of caesium 133. The clocks that realise this definition have relative uncertainties of the order of $10^{-16}$. In the last two decades, however, optical clocks have been built, based on transitions of atoms or ions with frequencies in or near visible light, which reach uncertainties of a few parts in $10^{18}$: a hundred times better than caesium. It has become possible to realise the second better than its definition allows.

The metrology community is therefore discussing how to redefine it. The Consultative Committee for Time and Frequency has prepared a roadmap, updated several times, that sets mandatory criteria: optical clocks must be compared between different laboratories with adequate uncertainties, they must contribute regularly to the international time scale, the techniques for transferring time at a distance must be up to the task. According to the roadmap the General Conference on Weights and Measures may decide the new definition in 2030, if the criteria are met; adoption would follow the decision.

## The options in the field {#opzioni}

The possibilities discussed are essentially three.

1. **A single optical transition.** An atom or an ion is chosen and the value of the frequency of one of its transitions is fixed, as is done today with caesium. It is the simplest choice to explain. The risk is choosing today a transition that in twenty years’ time will turn out less suitable than another.
2. **A set of transitions.** The second is defined through a weighted mean of the frequencies of several transitions, with weights to be updated as measurements improve. It spreads the risk and makes use of the work of many laboratories, but it is harder to communicate and to maintain.
3. **A fundamental constant.** The value of a constant of nature linked to atomic frequencies is fixed, as was done in 2019 for the kilogram by fixing Planck’s constant. For the second this way is considered today hardly practicable, because no suitable constant is known with the necessary accuracy.

The choice involves technical questions and organisational ones too: which laboratories can realise the definition, how continuity with the present second is guaranteed, how time is transferred to those who do not possess an optical clock.

## Where gravity comes in {#gravita}

Optical clocks are so precise that they are affected by gravity in a way that no pendulum clock could ever show. According to general relativity, a clock placed lower down in a gravitational field runs more slowly than one placed higher up. For small differences in height the relative difference in frequency is about $g\,\Delta h/c^2$, where $c$ is the speed of light. On Earth, for a difference in height of one centimetre, it is

$$\frac{\Delta f}{f} \approx \frac{g_0 \cdot 0.01\un{m}}{c^2} \approx {{shiftE}} ,$$

comparable to the uncertainty of the best optical clocks. Two identical optical clocks, one on the table and one on the floor, show times that are measurably different. On {{pianeta}}, with a lower gravity, the effect per centimetre is a little smaller, about {{shiftP}}.

This fact has two faces. On the one hand it complicates the redefinition: the second realised by an optical clock depends on the height at which the clock is, and laboratories have to know the gravitational potential of their site with an accuracy of centimetres. On the other it opens a new science: by comparing optical clocks in different places it is possible to measure differences in height and in gravitational potential, a relativistic geodesy that is being tried out on Earth. It is an unexpected return to the idea of Richer and of the geodesists of the seventeenth century: a clock that measures the gravity of the place where it is.

## Why the question is open {#aperta}

The question remains open because none of the options dominates the others on all the criteria, because the criteria themselves depend on technical progress still under way and because a definition of the unit of time must last for decades. A wrong choice would cost the whole of metrology dearly, since it derives from the second the metre too and, through Planck’s constant, the kilogram. For a student it is an example of how science handles a decision: with explicit criteria, comparisons between independent laboratories and long times.

For the colony of {{pianeta}} the question has a practical side: the ship in orbit and the weather station on the ground are at different gravitational potentials, and a clock on board the ship runs faster than one on the surface because of gravity, slower because of the orbital velocity. The colony’s navigation systems take both corrections into account, as navigation satellites do on Earth.

## Check questions {#controllo}

::: esercizio The floor and the table [avanzato]
Two identical optical clocks are one on the floor and one on a table one metre tall, on Earth. Which of the two runs faster, and by about how much in one year?
>>> soluzione
The one on the table runs faster, being higher up in the gravitational field. The relative difference is about $g_0\cdot 1\un{m}/c^2 \approx 1.1\cdot 10^{-16}$; in one year, about $3.16\cdot 10^{7}$ s, a difference of about 3.4 nanoseconds accumulates.
:::

::: esercizio Why not at once [medio]
Optical clocks are already a hundred times more precise than caesium. Indicate two reasons why the redefinition still requires years.
>>> soluzione
First reason: it has to be shown that optical clocks in different laboratories agree with one another within the declared uncertainties, with repeated comparisons. Second reason: it must be possible to transfer and disseminate time with an accuracy adequate to the new definition, and optical clocks must contribute regularly to the international time scale. To these is added the choice between the options, which requires consensus.
:::
