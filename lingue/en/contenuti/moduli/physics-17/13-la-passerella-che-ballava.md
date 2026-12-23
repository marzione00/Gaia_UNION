---
id: m13
titolo: The dancing walkway
sottotitolo: Study of a case in the abandoned outpost, where the walkway hung between two modules on pillars began to sway sideways on the day of its opening, under the steps of the crowd, with the comparison with a bridge in London and the solutions that stopped the dance
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: standing waves and normal modes; energy and power of a wave; superposition and interference; mechanical wave
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraphs “Superposition, reflection and standing waves” and “Real waves: spectrum, dispersion and impedance”, on the quality factor and resonance; P. Dallard et al., “The London Millennium Footbridge”, The Structural Engineer 79 (2001); the case of the outpost is invented
c-fs: 0.9*sqrt(2)
c-qq: 1/(2*0.005)
c-qd: 1/(2*0.05)
---
## The case {#caso}

The Isten outpost, on a plateau to the north of {{colonia}}, was built to serve a mine that ran out in a few years, and today it is abandoned. Its two main modules, on pillars six metres tall, are connected by an enclosed walkway, about thirty metres long, hung without intermediate supports. The outpost’s register tells that the walkway, on the day of its opening, began to sway sideways under people’s steps, so conspicuously that they had to stop and hold on to the handrails. Freya Halvorsen, who deals with vibrations as well as with sounds, takes Davi Brandão there.

## What happened {#accadde}

On the day of the opening about forty settlers crossed the walkway together, from the module with the living quarters to the one with the canteen. When the crowd reached the centre, the walkway began to sway sideways, gently at first, then more and more, with an amplitude of several centimetres. The people, feeling the floor move, instinctively widened their step and began to walk all at the same rhythm, swaying with the walkway; and the more they synchronised, the more the oscillation grew. When the crowd stopped, the walkway settled in less than a minute. The register notes that nobody was hurt, and that the walkway was closed for a month.

## The modes of the walkway {#modi}

A walkway hung between two supports is, for vibrations, a kind of very stiff string: it has its normal modes, each with a natural frequency and a shape. The lowest mode, for sideways oscillations, makes the whole walkway sway from side to side with an antinode at the centre and the nodes at the supports; for a walkway as light and long as the one at Isten, its frequency was about 0.9 hertz, almost one oscillation per second. There are other modes, vertical and torsional, with different frequencies.

Freya explains to Davi that a structure vibrates with a large amplitude when it is pushed with a frequency close to one of its natural frequencies: it is resonance. How large depends on the damping, that is on how much energy the structure loses at every oscillation. One measure of damping is the quality factor $Q$, which indicates, roughly, by how many times the amplitude at resonance exceeds the one that the same force would produce at a very low frequency. A light steel walkway damps very little: with a damping of half a per cent, the quality factor is about {{qq|0}}.

## People’s steps {#passi}

On walking, a person pushes the floor downwards twice for every cycle of the gait, once for each foot, with a frequency of about two hertz; but also pushes it sideways, to the left when the left foot comes down and to the right when the right one does, with a frequency of about one hertz, half that of the steps. The sideways push of one person is small, a few tens of newtons. But the sideways frequency of the steps fell very close to the natural sideways frequency of the walkway.

As long as people walk each at their own rhythm, their sideways pushes have random phases, and largely cancel. The case of Isten shows what happens when the walkway begins to move: so as not to lose their balance, everyone adapts their step to the movement of the floor, and the pushes of all of them come into phase with the oscillation. The pushes, once synchronised, add up, and supply energy to the walkway at every cycle. It is a feedback mechanism: the more the walkway moves, the more people synchronise, and the more the push grows. Beyond a certain number of people, the energy supplied exceeds the energy dissipated, and the oscillation grows until people stop.

## The bridge in London {#londra}

The case of Isten has a famous precedent. On 10 June 2000 a footbridge over the Thames was opened in London, the Millennium Bridge, an elegant, light suspended structure. On the opening day, with thousands of people crossing it, it began to sway sideways, and it was closed two days later. The engineers studied the phenomenon with experiments in which larger and larger groups of people walked on the bridge, and discovered that the oscillation started when the number of people exceeded a threshold, as predicted by the mechanism of synchronisation. The bridge was reopened at the beginning of 2002, after dozens of dampers had been installed.

Freya reminds Davi of another bridge, often mentioned out of place: the Tacoma Narrows Bridge, in the United States, which collapsed in 1940 twisting in the wind. Its collapse is often described as a resonance with the gusts of wind; engineers explain it instead with a different phenomenon, an aerodynamic instability in which the motion of the bridge itself altered the flow of the wind in such a way as to feed the oscillation. There too there was feedback; but the force came from the wind, organised by the bridge.

## Measuring the modes {#misura}

Before deciding how to act, the technicians of Isten measured the natural frequencies of the walkway. Kwabena Ofori, who had then only just arrived at the colony, planted three accelerometers there, one at the centre and two at a quarter of the length from the ends, and asked one person to jump just once, at the centre. The jump shook the walkway with a short blow, which contains all the frequencies; the walkway responded by vibrating in its modes, each at its own frequency, and the vibrations died out slowly. The Fourier analysis of the recordings showed a series of peaks: the sideways mode at 0.9 hertz, a vertical mode at about 1.8 and a torsional mode higher up.

The accelerometers at the quarters of the walkway served to recognise the shapes of the modes. In the lowest mode the three points moved together, with the centre moving most; in the second sideways mode, at about 3.6 hertz, the two points at the quarters moved in opposition and the centre stayed almost still, a node. From the rate at which the vibrations died out, Kwabena measured the damping, and found the value of half a per cent that explained the violence of the oscillations.

## The solutions {#soluzioni}

Freya and Davi go back over the solutions that the technicians of Isten, and the engineers of London, adopted.

**Increasing the damping.** Viscous dampers, cylinders full of oil fixed between the walkway and the pillars, dissipate energy at every oscillation. When the damping is raised from half a per cent to five, the quality factor drops to about {{qd|0}}, and the number of people needed to trigger the oscillation grows a great deal.

**Tuned mass dampers.** A mass hung beneath the walkway with springs and dampers, tuned to the frequency of the sideways mode, oscillates in opposition to the walkway and absorbs its energy.

**Changing the natural frequency.** Stiffening the walkway with sideways bracing raises the frequency of the sideways mode: if it is taken far from the range of frequencies of the steps, the steps excite it little. Doubling the sideways stiffness, for the same mass, multiplies the frequency by $\sqrt 2$, taking it to about {{fs|2}} hertz.

Davi notes that, in the end, the Isten walkway was stiffened and fitted with dampers, and that for years people crossed it without problems. It was closed together with the outpost, for reasons that had nothing to do with the physics of vibrations.

## Check questions {#controllo}

::: esercizio The frequency of the steps [base]
A person takes two steps a second. With what frequency is the floor pushed downwards, and with what frequency sideways?
>>> soluzione
Downwards twice a second, once for every footfall: 2 Hz. Sideways once to the left and once to the right for every pair of steps: 1 Hz.
:::

::: esercizio Four times the stiffness [medio]
By how much does the natural frequency of a structure change if its stiffness becomes four times as great and the mass stays the same?
>>> soluzione
The frequency is proportional to the square root of the ratio between stiffness and mass: it doubles.
:::

::: esercizio The second mode [medio]
In the second sideways mode of a walkway supported at its two ends, where are the nodes and where are the antinodes?
>>> soluzione
The nodes are at the ends and at the centre; the antinodes at one quarter and at three quarters of the length, where the accelerometers record the widest motion, in opposition to each other.
:::
