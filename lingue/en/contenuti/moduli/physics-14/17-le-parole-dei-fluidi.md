---
id: m17
titolo: The words of fluids
sottotitolo: Thirty-one terms of the statics and dynamics of fluids, from pressure to water hammer, each with the meaning that it has in these modules and, where it is useful, with the misunderstanding into which people fall most often
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: pressure; Stevin's law; absolute and gauge pressure; communicating vessels; manometers and barometers; atmospheric pressure; Pascal's principle; hydraulic machines; viscosity; Reynolds number; laminar and turbulent flow; flow rate and continuity equation; Bernoulli's equation; Venturi effect; efflux speed; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs from the first to the last
c-hw: pPa/(1000*g)
c-ga: 1000*g/1e5
---
## How the entries are ordered {#ordine}

The entries follow the course of the planet’s modules: pressure and its units, fluids at rest, instruments, hydraulic machines, fluids in motion and finally the phenomena that mark the limits of the ideal model. Lieke Vermeulen wrote them for the apprentices of the aqueduct of {{colonia}}, and every time an apprentice gets a calculation wrong she adds to the corresponding entry the misunderstanding that caused it.

## Pressure {#pressione}

**Fluid.** A substance that flows and takes the shape of its container: a liquid or a gas. At rest, a fluid cannot withstand stresses that make one layer slide over another.

**Pressure.** The force perpendicular to a surface divided by the area of the surface, $p = F/A$. In a fluid at rest it has at every point the same value in all directions. *Common misunderstanding:* treating it like a force with a direction; the direction belongs to the force that the pressure exerts on a given surface, perpendicular to it.

**Pascal.** The unit of pressure in the International System, one newton per square metre.

**Bar, atmosphere, millimetre of mercury.** Practical units: the bar is a hundred thousand pascals; the atmosphere, 101,325 pascals, is the average pressure of the Earth’s air at sea level; the millimetre of mercury, about 133 pascals, survives in medicine.

**Density.** The mass per unit volume, in kilograms per cubic metre: about a thousand for fresh water, a little more for that of the harbour, about 1.7 for the planet’s air.

## Fluids at rest {#quiete}

**Stevin’s law.** In an incompressible fluid at rest the pressure grows with depth, $p = p_0 + \rho g h$. In fresh water, on the planet, every metre of depth adds about {{ga|3}} bar. *Common misunderstanding:* believing that the pressure depends on the quantity of fluid or on the shape of the container; it depends only on the depth below the free surface.

**Absolute pressure.** The pressure measured starting from the vacuum. It decides the volume of a gas and the boiling temperature of a liquid.

**Gauge pressure.** The difference between the pressure of a fluid and that of the surrounding air, also called relative pressure. It decides the net force on a wall with air on the other side.

**Communicating vessels.** Containers connected at the bottom, in which a liquid at rest settles at the same height. They are the principle of gravity-fed aqueducts and of the water level.

**Hydrostatic paradox.** The fact that a small quantity of liquid, arranged in a tall column, exerts on a wide bottom a force much greater than its own weight.

**Atmospheric pressure.** The pressure of the air at the ground, equal to the weight of the column of air above every square metre. On the planet it is about {{pBar|2}} bar.

**Scale height.** The height over which the pressure of an atmosphere at constant temperature is reduced by a factor $e$, about 2.7; it is $RT/(Mg)$ and on the planet a little more than seven kilometres.

## Instruments and machines {#strumenti}

**Barometer.** An instrument that measures atmospheric pressure. In Torricelli’s barometer the pressure supports a column of liquid: on the planet, a column of water of about {{hw|1}} metres.

**Manometer.** An instrument that measures the pressure of a fluid in a container, usually with respect to atmospheric pressure: a U-tube with a liquid, or a curved metal tube that straightens under pressure.

**Pascal’s principle.** A variation in pressure applied to an enclosed fluid is transmitted unchanged to every point of the fluid and to the walls.

**Hydraulic press.** A machine with two pistons of different areas connected by a fluid, which multiplies the force in the ratio between the areas. *Common misunderstanding:* thinking that it also multiplies energy; the large piston moves less, in the same ratio, and the work stays the same.

## Fluids in motion {#moto}

**Flow rate.** The volume of fluid that crosses a section in one second, $Q = Av$, in cubic metres per second or in litres per second.

**Continuity equation.** For an incompressible fluid the flow rate is the same in every section of a pipe, $A_1v_1 = A_2v_2$: the fluid accelerates where the pipe narrows.

**Bernoulli’s equation.** Along a flow tube of an ideal fluid in steady motion, the sum $p + \tfrac12\rho v^2 + \rho g z$ stays constant. It is the work–energy theorem applied to a fluid. *Common misunderstanding:* applying it between points on different flow tubes, or between two jets produced by different pumps.

**Dynamic pressure.** The term $\tfrac12\rho v^2$ of Bernoulli’s equation: the increase in pressure obtained by bringing the fluid to a halt. The Pitot tube measures it to obtain the velocity.

**Venturi effect.** The decrease in pressure in a constriction, where the fluid accelerates. It is used in flow meters, in atomisers and in burners.

**Torricelli’s law.** A liquid comes out of a hole at a depth $h$ below the surface with velocity $v = \sqrt{2gh}$, like a body that has fallen from that height.

**Vena contracta.** The narrowing of a jet just after it leaves a hole with a sharp edge, which reduces the real flow rate to about sixty per cent of the ideal one.

## The limits of the ideal model {#limiti}

**Viscosity.** The resistance of a fluid to the sliding of one layer over another. It causes the pressure losses in pipes and the heating of flowing fluids.

**Law of Hagen and Poiseuille.** For laminar motion in a pipe, the flow rate is proportional to the difference in pressure and to the fourth power of the radius, and inversely proportional to the viscosity and to the length of the pipe.

**Reynolds number.** The pure number $\rho vD/\eta$, which compares the inertia of the fluid with its viscosity. In a pipe, below about two thousand the motion is usually laminar, above a few thousand turbulent.

**Laminar motion.** An orderly motion, in which the fluid flows in layers that do not mix. It prevails in thin tubes and in slow flows.

**Turbulent motion.** An irregular motion, full of vortices that mix the fluid. It prevails in large pipelines and in fast flows, and in it friction grows almost with the square of the velocity.

**Cavitation.** The formation of vapour bubbles in a liquid where the pressure drops below the vapour pressure, and their violent implosion when the pressure rises again. It erodes the blades of pumps and propellers.

**Water hammer.** The wave of overpressure produced in a pipeline by the sudden stopping of the fluid, estimated with Zhukovsky’s formula, $\Delta p = \rho\,a\,\Delta v$.

**Ideal fluid.** The model of an incompressible fluid without viscosity. It describes well many flows far from walls, slow compared with sound and in large containers.

## To check the entries {#verifica}

::: esercizio Absolute or gauge [base]
The gauge of a cylinder shows 150 bar. To calculate how much air the cylinder contains with the gas law, which pressure must be used?
>>> soluzione
The absolute pressure, which on the planet is about 150 bar plus the pressure of the air, {{pBar|2}} bar: the gas law links the volume to the pressure measured from the vacuum.
:::

::: esercizio The jet and the hose [base]
The jet of a garden hose comes out faster when the outlet is narrowed with the thumb. Which of the entries of the glossary explains it, and why does the jet reach farther?
>>> soluzione
The continuity equation: for the same flow rate, a smaller section requires a greater velocity, and a faster jet follows a longer parabola. In reality the flow rate falls a little, because the thumb increases the resistance at the outlet.
:::
