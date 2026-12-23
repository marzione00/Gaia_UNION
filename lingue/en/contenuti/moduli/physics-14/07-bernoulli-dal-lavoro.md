---
id: m07
titolo: Bernoulli from work
sottotitolo: A derivation, written in a notebook at the foot of the rock pinnacles where the wind accelerates between the columns, of Bernoulli’s equation starting from the work–energy theorem, with its assumptions lined up and three particular cases that follow from it
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:camini
concetti: Bernoulli's equation; flow rate and continuity equation; Stevin's law; efflux speed; Venturi effect; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Fluids: pressure, floating and ideal motion” and “Fluids in motion: applications of Bernoulli’s equation”; L. Euler, “Principes généraux du mouvement des fluides”, Mémoires de l’Académie des sciences de Berlin 11 (1757)
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-dw: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*(12^2-8^2)
---
## The wind between the columns {#vento}

The pinnacles of soft rock to the north of {{colonia}}, each with its cap of harder stone, stand so close together that between some of them a person can barely pass. When the wind blows from the sea, in the narrowest passages it accelerates and whistles, and the sand that it raises draws paler stripes on the ground. Lieke Vermeulen takes Jonah Petrakis there with an anemometer: in the open the wind blows at 8 metres per second, in the passage between two columns at 12.

The acceleration is continuity at work: the air that arrives from a wide section has to pass through a narrow section, and runs faster. But what pushes the air to accelerate? Lieke opens the notebook and suggests that Jonah prove, with the work–energy theorem, the relation that links velocity and pressure.

## The hypotheses {#ipotesi}

The proof requires four assumptions, which Lieke writes at the top of the page.

The fluid is incompressible: its density $\rho$ is the same everywhere. For water it is an excellent approximation; for the air of the wind between the pinnacles, which goes much more slowly than sound, it is too.

The fluid has no viscosity: the layers slide over one another without friction, and the work of the internal friction forces is zero.

The motion is steady: at every point the velocity and the pressure stay constant over time, although each particle of fluid changes velocity as it moves from one point to another.

The reasoning follows a flow tube, a thin bundle of trajectories that do not cross, and that the particles do not traverse sideways.

## The stretch of tube {#tratto}

We consider the portion of fluid contained, at a certain instant, between two sections of the flow tube: section 1, of area $A_1$, at height $z_1$, where the pressure is $p_1$ and the velocity $v_1$; and section 2, of area $A_2$, at height $z_2$, with pressure $p_2$ and velocity $v_2$. In a small interval of time $\Delta t$, the portion advances: its rear face moves by $v_1 \Delta t$, its front face by $v_2 \Delta t$.

By continuity, the volumes swept by the two faces are equal:

$$A_1 v_1 \Delta t = A_2 v_2 \Delta t = \Delta V.$$

Here is the decisive step. Since the motion is steady, the fluid contained between the two sections, in the part common to the two positions, always has the same distribution of velocities and heights. The only change, after $\Delta t$, is that a small volume $\Delta V$ of mass $\rho \Delta V$ has vanished from the area of section 1 and has appeared in the area of section 2. Everything goes as if that small volume had been transported from 1 to 2.

## Work and energy {#lavoro}

Three types of forces act on the portion. The fluid behind it pushes it forwards with a force $p_1 A_1$, which does work $p_1 A_1 v_1 \Delta t = p_1 \Delta V$. The fluid in front of it slows it down with a force $p_2 A_2$, which does negative work $-p_2 \Delta V$. The pressures on the side walls of the flow tube are perpendicular to the motion and do no work. Gravity does the work $-\rho \Delta V g (z_2 - z_1)$, negative if the small volume rises.

By the work–energy theorem, the total work is equal to the variation in kinetic energy, which concerns only the small volume transported:

$$p_1 \Delta V - p_2 \Delta V - \rho \Delta V g (z_2 - z_1) = \tfrac12 \rho \Delta V (v_2^2 - v_1^2).$$

Dividing by $\Delta V$ and collecting the terms with the same index:

$$p_1 + \tfrac12 \rho v_1^2 + \rho g z_1 = p_2 + \tfrac12 \rho v_2^2 + \rho g z_2.$$

The two sections are arbitrary, and so the sum is the same in every section of the flow tube. It is Bernoulli’s equation. Leonhard Euler, in 1757, derived it in a more general form from the equations of motion of fluids that bear his name; the proof with energy, which is simpler, is close to the spirit of Daniel Bernoulli’s Hydrodynamica.

## Three particular cases {#casi}

The first case is the fluid at rest. With $v_1 = v_2 = 0$ there remains $p_1 + \rho g z_1 = p_2 + \rho g z_2$, Stevin’s law: statics is a particular case of dynamics.

The second case is the horizontal duct. With $z_1 = z_2$ there remains $p_1 - p_2 = \tfrac12 \rho (v_2^2 - v_1^2)$: where the fluid accelerates, the pressure falls. Between the pinnacles, with air at {{ra|2}} kg/m³ passing from 8 to 12 metres per second, the pressure in the passage is lower than that in the open by about {{dw|0}} pascals. It is this difference that pushes the air forwards in the stretch where it accelerates, at the entrance to the passage, and slows it down at the exit.

The third case is the tank with a hole. Between the surface, at rest and at the pressure of the air, and the jet, which comes out at the same pressure at a depth $h$, there remains $\rho g h = \tfrac12 \rho v^2$, that is Torricelli’s law, $v = \sqrt{2gh}$.

## What the proof excludes {#esclude}

Jonah reads the assumptions again and tries to imagine what happens when they fail. If the fluid is viscous, the friction forces between the layers do negative work, and the Bernoulli sum decreases along the motion: it is the head loss of pipelines. If a pump or a turbine is between the two sections, it does work that has to be added or taken away. If the motion changes over time, as when a tap is suddenly opened, the fluid between the two sections accumulates or loses kinetic energy, and the balance does not close with the end sections alone. If the fluid is compressible, part of the work of the pressures changes its volume and its temperature.

Finally, the sum is constant along a flow tube, and in general changes from one tube to another. Between the pinnacles, the air that has scraped along the ground has lost energy through friction, and its Bernoulli sum is smaller than that of the air passing higher up. Comparing two points on different tubes with the equation is the most frequent error in its use.

## Check questions {#controllo}

::: esercizio The walls that do no work [base]
Why, in the proof, do the pressure forces on the side walls of the flow tube do no work?
>>> soluzione
Because they are perpendicular to the wall, and the fluid flows parallel to the wall: force and displacement are perpendicular.
:::

::: esercizio Bernoulli uphill [medio]
Water flows in a pipe of constant section that climbs by 5 metres. How do the velocity and the pressure change between the bottom and the top, on the planet?
>>> soluzione
The velocity stays the same, by continuity. The pressure decreases by $\rho g \Delta z = 1000 \times {{g|2}} \times 5 \approx 44$ kPa, as in a fluid at rest.
:::

::: esercizio Energy per unit volume [avanzato]
Show that each term of Bernoulli’s equation is measured in joules per cubic metre, and explain why pressure can be interpreted as an energy per unit volume.
>>> soluzione
A pascal is a newton per square metre, that is a newton times a metre divided by a cubic metre: a joule per cubic metre. The same holds for $\rho v^2$ and for $\rho g z$. Pressure is the work that the fluid behind does to push forwards a unit volume of fluid, as the term $p\,\Delta V$ of the proof shows.
:::
