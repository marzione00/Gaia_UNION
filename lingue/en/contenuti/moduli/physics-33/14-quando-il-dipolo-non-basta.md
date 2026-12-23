---
id: m14
titolo: When the dipole is not enough
sottotitolo: Limits discussed in the abandoned tunnels of the Elra mine, where compasses go haywire near a body of magnetite and rusty rails, to see where the laws of these modules stop holding: with currents that change in time, without symmetry, inside magnetic materials, close to the source of a field and in the distant regions where the planet’s field meets the wind of the star
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: Ampère's law; dipole field; Biot-Savart law; fields and magnetospheres of planets; planetary dynamo
fonti: Book of the galaxy, chapter “Currents, dipoles and planetary dynamos”, paragraphs “Ampère’s law”, “Loops and magnetic dipoles”, “The Earth’s magnetic field”, “The dynamo of the planets”, “The magnetopause” and “Common mistakes”
---
## The tunnel of the compasses {#galleria}

The Elra mine was dug to extract magnetite from a body of dark rock beneath a hill, to the west of {{colonia}}, and was abandoned when the seam ran out. In the tunnels there remain rusty rails and a few overturned trucks. Sigrun Vatne takes Edoardo Caprioli there with a compass and a magnetometer, because she wants to show him a place where the formulas he has learned are no longer enough. A few steps from the entrance the compass indicates a north that is thirty degrees out; further on, beside the working face, it turns almost the wrong way round. At certain points the magnetometer shows 120 microteslas, more than twice the planet’s field.

## The material changes everything {#materiali}

The laws of Biot-Savart and of Ampère, in the form used in these modules, concern currents in a vacuum or in materials that are not magnetised. Magnetite and the iron of the rails, instead, are strongly magnetised in the field they are in, and become sources of field in their turn. In soft iron the field can be thousands of times more intense than the one the same currents would produce in a vacuum, until the material saturates, at around two teslas. It is the principle of electromagnets and of motors, which use iron cores to multiply the field of the coils. To include materials one has to take account of their microscopic currents, or introduce magnetic permeability, as in the clamp meter: Ampère’s law stays valid, but the field of a wire near a block of iron is no longer $\mu_0 I/(2\pi r)$.

## A law without symmetry {#simmetria}

Ampère’s law holds for every closed line, and Edoardo has used it for wires, solenoids and toroids. Sigrun points out to him that those three cases have in common a symmetry that makes the field tangent and constant along the path. In the tunnel, with an irregular body of magnetite and broken rails, no path has this property. The law still says what the circulation is along any line, but the circulation is a sum, and from a sum one cannot work back to the single values of the field. To calculate the field in a geometry without symmetry one needs the Biot-Savart law, with a computer, or a measurement point by point.

## Currents that change {#variabili}

There is a deeper limit. The laws of Biot-Savart and of Ampère hold for steady currents, constant in time. Sigrun proposes a thought experiment to Edoardo: a capacitor being charged, with a wire that carries current up to the plates. A closed line around the wire bounds a flat surface, crossed by the current; the same line also bounds a surface in the shape of a sack, which passes between the plates of the capacitor, where no current flows. Ampère’s law would give two different results for the same line. In the 1860s James Clerk Maxwell resolved the contradiction by adding to the current a term proportional to the variation of the electric field, the displacement current. With that term the laws of the magnetic field are linked to those of the electric field, and from them electromagnetic waves are born, to be studied later.

## Close to the source {#vicino}

The dipole field describes well a loop, a magnet or a planet from far away. Close to the source the shape of the source counts. As early as 1839 Carl Friedrich Gauss broke Earth’s field down into a sum of terms, the dipole, the quadrupole, the octupole and so on, each with a different behaviour: the dipole falls as the inverse cube of the distance, the quadrupole as the inverse fourth power, the octupole as the fifth. Gauss also showed that the field observed at the surface arises almost entirely from inside Earth. At Earth’s surface the terms beyond the dipole are about a tenth of the total; at a distance of a few radii they are negligible. For {{pianeta}} the same happens, and the Elra mine shows the extreme case: a body of magnetised rock a few metres away, which dominates the local field and which a few kilometres away becomes invisible.

## Far from the planet {#lontano}

At the opposite extreme, far from the planet, the field stops being that of a dipole for another reason. The currents that flow on the magnetopause, those that during storms circulate around the planet in the radiation belts and those of the long tail of the magnetosphere, on the side away from the star, produce fields of their own, which are added to that of the dipole and deform it. The side towards the star is compressed, and the opposite one is stretched into a tail that extends for hundreds of planetary radii. The data of the Capa probe show the beginning of this deformation, with a measured field about 30 per cent greater than the dipole at six radii. To describe the magnetosphere one needs models that include these currents, built on satellite measurements.

## The dynamo is not a loop {#dinamo}

Finally Sigrun reminds Edoardo of the comparison used for the planet’s field: a loop as large as the core, carrying billions of amperes. The comparison gives the correct dipole moment, and is silent about everything else. In the core the currents flow in a moving fluid, and their field acts on the fluid in its turn. Currents, fields and motions influence one another, and the equations that describe them, those of magnetohydrodynamics, are solved only by computer. Simulations reproduce the dipole, its slow drift and the reversals, and show that reversals arise from the chaotic behaviour of the fluid. The loop is useful for estimating the strength of the field; to understand why the field exists and how it changes one needs the dynamics of the conducting fluid.

## Summary {#riassunto}

The laws of these modules hold in a vacuum and for constant currents. In magnetic materials, such as magnetite and iron, the field is multiplied and deformed, and magnetisation or permeability has to be introduced. Ampère’s law gives the field only with a symmetry; otherwise the Biot-Savart law with a computer is needed. For varying currents Maxwell added the displacement current, which links magnetic fields to electric ones. The dipole describes a planet at intermediate distances: near the surface the higher-order terms and the rocks of the crust count, far away the currents of the magnetosphere. The dynamo, finally, requires the physics of conducting fluids.

## Check questions {#controllo}

::: esercizio The quadrupole from far away [base]
At the surface of a planet the quadrupole is a tenth of the dipole. What is the ratio at three planetary radii from the centre?
>>> soluzione
The quadrupole falls as $r^{-4}$ and the dipole as $r^{-3}$, so the ratio falls as $1/r$: at three radii it is $0.1/3 \approx 0.033$.
:::

::: esercizio The iron that multiplies [medio]
A solenoid of 1000 turns per metre, with 0.50 A, contains an iron core that multiplies the field 2000 times. What field would be obtained? Is it realistic?
>>> soluzione
In a vacuum $B = \mu_0 nI = 4\pi\times10^{-7}\times1000\times0.50 \approx 6.3\times10^{-4}$ T, and with the iron $1.26$ T. It is realistic, because it stays below the saturation of iron, at around 2 T; with twice the current the field would grow by much less than double.
:::

::: esercizio The body of magnetite [avanzato]
A body of magnetite with a magnetic moment of $2\times10^{6}$ A·m² produces at 10 m, on its equatorial plane, a field $\mu_0\mu/(4\pi r^3)$. What is it at 10 m and at 1 km?
>>> soluzione
At 10 m $B = 10^{-7}\times2\times10^{6}/1000 = 2.0\times10^{-4}$ T, that is 200 µT, four times the planet’s field. At 1 km the field is a million times weaker, 0.2 nT, invisible beside the 51 µT of the planet.
:::
