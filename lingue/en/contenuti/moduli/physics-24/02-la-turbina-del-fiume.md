---
id: m02
titolo: The turbine of the river
sottotitolo: Field chapter at the power station on the river, where the water coming down the valley turns a generator, on magnetic flux and Faraday’s law, on Lenz’s law, which gives the direction of induced currents, on eddy currents, on self-induction, on alternating-current generators and on the transformers that change the voltage
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:avamposto
concetti: magnetic flux and Faraday's law; Lenz's law and eddy currents; self-inductance and transformers; generators and alternating current; magnetic forces on currents
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Induction and Maxwell’s equations”, with the section on Faraday and the non-conservative electric field
---
## The Dusol power station {#centrale}

The Dusol outpost lies upstream of the colony, where the river leaves a narrow gorge before spreading out over the coastal plain. A small dam diverts part of the water into a canal, which after a drop of a few tens of metres passes through a turbine and returns to the river. The shaft of the turbine turns a generator, and the generator feeds {{colonia}} day and night. Thandiwe Mokoena takes Tommaso Rizzi into the machine room, where the noise of the water drowns their voices, and shows him the inside of a spare generator that has been taken apart: a cylinder of copper coils wound on a core of thin iron sheets, and inside it a rotor with large magnets.

The generator turns motion into current. To understand how, we must start from a discovery by Michael Faraday: a changing magnetic field produces a current.

## Magnetic flux {#flusso}

For a flat surface of area $A$ in a uniform field $\vec B$, the magnetic flux is

$$\Phi = BA\cos\theta,$$

where $\theta$ is the angle that the field makes with the normal to the surface. The flux measures how many field lines pass through the surface: it is greatest when the surface is perpendicular to the field and zero when it is parallel. It is measured in webers, one tesla times one square metre. For a coil of $N$ turns the flux linkage is $N$ times that of one turn.

## Faraday’s law {#faraday}

Faraday found in 1831 that in a closed circuit a current appears every time the magnetic flux through the circuit changes, and only while it changes. The induced electromotive force is equal to the rate at which the flux varies, with its sign changed:

$$\mathcal{E} = -\frac{\mathrm{d}\Phi}{\mathrm{d}t}.$$

The flux can change in three ways: because the field changes, as when a magnet is brought near a coil; because the area of the circuit changes; because the orientation of the circuit relative to the field changes, as in a rotating coil. The result is the same in all three cases. In the first the electromotive force arises from an electric field produced by the varying magnetic field, a field whose lines close on themselves: an electric field that, unlike that of charges at rest, does non-zero work along a closed path. In the second and third it arises from the Lorentz force on the charges of the moving conductor.

## The direction of the current {#lenz}

The minus sign of the law is Lenz’s law, of 1834: the induced current circulates so as to produce a magnetic field that opposes the change of flux that generated it. If a magnet approaches a coil with its north pole first, the coil becomes a magnet with its north facing it and repels it; if the magnet moves away, the coil attracts it. In both cases whoever moves the magnet has to do work, and that work becomes the energy of the induced current.

Lenz’s law is a consequence of the conservation of energy. If the induced current favoured the change of flux, the approaching magnet would be attracted, would speed up, would induce a larger current, and energy would be obtained from nothing.

## The bar on the rails {#sbarra}

A simple case shows the balance. A bar of length $L$ slides at speed $v$ on two rails connected by a resistor $R$, in a field $B$ perpendicular to the plane of the rails. The area of the circuit grows by $Lv$ every second, and the electromotive force is

$$\mathcal{E} = BLv.$$

The current $I = BLv/R$ flows along the bar, which in the field feels the force $ILB$, directed against the motion: Lenz’s law brakes the bar. To keep it at constant speed it has to be pushed with the power $Fv = B^2L^2v^2/R$, which is exactly the power $\mathcal{E}^2/R$ dissipated in the resistor. The mechanical work becomes electrical energy, and the electrical energy heat. In a generator the turbine plays the part of the hand that pushes the bar, and the load of the colony that of the resistor: the more energy the colony calls for, the more the turbine feels the water resisted.

## The generator {#generatore}

In the generator a coil of $N$ turns and area $A$ rotates with angular velocity $\omega$ in a field $B$, or, as in the power station, the magnets rotate in front of stationary coils: what counts is the relative motion. The flux linkage varies as $NBA\cos\omega t$, and the electromotive force is

$$\mathcal{E}(t) = NBA\omega\,\sin\omega t.$$

It is an alternating voltage, which changes direction twice at each turn. The spare generator has coils of 120 turns and 0.05 m², in a field of 0.9 T, and rotates at 50 turns per second: the voltage has an amplitude of $120 \cdot 0.9 \cdot 0.05 \cdot 2\pi \cdot 50 \approx 1700$ V. Alternating voltages are usually given by their root mean square value, the amplitude divided by $\sqrt2$, which gives in a resistor the same heating as a direct voltage of that value: here about 1200 V.

## Many poles, few turns {#poli}

The main generator of the power station turns much more slowly than the spare one: the water of the canal has a modest drop, and the turbine makes only 250 turns per minute. To obtain all the same a voltage at 50 cycles per second, its rotor carries twelve pairs of magnetic poles arranged in a ring, north and south alternating. Each coil of the stator sees twelve north poles and twelve south poles pass in front of it at each turn, and its voltage completes twelve full cycles per turn. The frequency is the product of the number of pole pairs and the turns per second: $12 \cdot 250/60 = 50$ Hz. The steam turbines of the great power stations on Earth, which turn at three thousand turns per minute, have instead a single pair of poles.

::: esercizio The poles of the generator [base]
How many pairs of poles does a generator turning at 150 turns per minute need to produce 50 Hz?
>>> soluzione
$p = 50/(150/60) = 20$ pairs of poles.
:::

## Eddy currents {#parassite}

Tommaso asks why the core of the coils is made of thin sheets, insulated from each other, instead of a block of iron. The answer lies in eddy currents. A block of metal in a varying magnetic field is a set of infinitely many closed circuits, and Faraday’s law induces in it currents that circulate inside the metal and heat it by the Joule effect. When the core is divided into thin sheets, separated by an insulating layer, the paths of the currents are interrupted, and the currents stay small.

The same currents, elsewhere, are useful. A disc of metal rotating between the poles of a magnet is braked by the currents induced in it, without contact and without wear: it is the electromagnetic brake of trains and of the cranes in the harbour. And the induction hobs of the colony’s kitchen heat the pans by making eddy currents circulate in their bases, with a field that changes tens of thousands of times a second.

## Self-induction {#autoinduzione}

A coil carrying a current produces a magnetic field, and so a flux through its own turns. If the current changes, the flux changes, and in the coil an electromotive force is induced that opposes the change. The flux linkage is proportional to the current, $N\Phi = LI$, and the constant $L$ is the inductance of the coil:

$$\mathcal{E} = -L\,\frac{\mathrm{d}I}{\mathrm{d}t}.$$

This is the behaviour of the coil that the path had met in [circuits](unit:physics-23), and now has its explanation. To set up a current $I$ in a coil that electromotive force must be overcome, and the work done stays stored in the magnetic field as energy $\frac12 LI^2$.

## The transformer {#trasformatore}

Two coils wound on the same iron core share almost all their flux. An alternating voltage applied to the first, the primary, produces a varying flux that also passes through the second, the secondary, and induces a voltage in it. Since each turn feels the same change of flux, the voltages are in the ratio of the numbers of turns:

$$\frac{V_2}{V_1} = \frac{N_2}{N_1}.$$

In an ideal transformer the power is conserved, $V_1I_1 = V_2I_2$, and the currents are in the inverse ratio. At the outlet of the power station a transformer raises the 1200 V of the generator to 15,000 V for the line that runs down the valley, and the current is reduced in the same proportion, with losses in the cables more than a hundred times smaller. On arrival another transformer lowers the voltage for the colony. The transformer works only with varying currents: with a direct current the flux stays fixed, and nothing is induced in the secondary. It is one of the reasons why the electricity grids of Earth, and that of the colony, use alternating current.

## Summary {#riassunto}

Magnetic flux measures the field lines that pass through a surface. When the flux through a circuit changes, an electromotive force equal to the rate of the change is induced in the circuit, with the direction that opposes the change itself: these are the laws of Faraday and Lenz, and the second expresses the conservation of energy. A coil rotating in a field produces an alternating voltage of amplitude $NBA\omega$. In solid metals varying fields induce eddy currents, harmful in cores and useful in brakes and induction hobs. A coil opposes changes in its own current by self-induction, and stores the energy $\frac12LI^2$. The transformer changes alternating voltages in the ratio of the numbers of turns.

## Check questions {#controllo}

::: esercizio The flux [base]
A loop of 0.20 m² is in a field of 0.50 T, with its perpendicular tilted at 60° to the field. What is the flux?
>>> soluzione
$\Phi = 0.50 \cdot 0.20 \cdot \cos 60° = 0.050$ Wb.
:::

::: esercizio The bar [base]
A bar of 0.50 m slides at 4.0 m/s in a field of 0.30 T. What electromotive force is induced?
>>> soluzione
$\mathcal{E} = BLv = 0.30 \cdot 0.50 \cdot 4.0 = 0.60$ V.
:::

::: esercizio The transformer [medio]
A transformer has 400 turns on the primary and 20,000 on the secondary. With 230 V on the primary, what voltage does the secondary give? If the secondary supplies 0.10 A, what current does the primary draw?
>>> soluzione
$V_2 = 230 \cdot 50 = 11{,}500$ V. By conservation of power, $I_1 = 0.10 \cdot 50 = 5.0$ A.
:::

::: esercizio The energy of the coil [medio]
How much energy does a 0.20 H coil carrying 10 A store?
>>> soluzione
$U = \frac12 LI^2 = \frac12 \cdot 0.20 \cdot 100 = 10$ J.
:::
