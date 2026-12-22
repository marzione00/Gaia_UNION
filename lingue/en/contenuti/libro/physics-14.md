---
unit: physics-14
titolo: Fluids and pressure
sottotitolo: Pressure, viscosity, continuity and Bernoulli
volume: Physics volume
fonte: Dispensa di fisica, section 2.7 and materials from sections 2.23
origine: dispensa
---
## Before you start {#apertura}

A sensor is lowered into a basin and the display shows a pressure that grows with depth. The value read includes the pressure of the atmosphere above the surface, and whoever interprets the data must separate the contribution of the fluid from the absolute pressure.

The chapter deals with fluids starting from the course notes: hydrostatic equilibrium and Pascal’s principle, viscosity and the Reynolds number, the continuity equation and Bernoulli’s equation. The sections added for the site develop pressure as a quantity, Stevin’s law, manometers and barometers, and some applications of the motion of fluids. The [buoyant force](unit:physics-15) has a chapter of its own.

## Fluids: pressure, floating and ideal motion {#s-2-7}

### Hydrostatic equilibrium and Pascal’s principle {#equilibrio-idrostatico-e-principio-di-pascal}

In an incompressible fluid, at rest and of uniform density, choosing the axis $y$ pointing upwards,

::: legge Hydrostatic variation of pressure
$$\frac{\dd p}{\dd y}=-\rho g,
\qquad
p_2-p_1=\rho g(y_1-y_2).$$

At a depth $h$ below a surface at pressure $p_0$,

$$p=p_0+\rho gh.$$
:::

Points at the same height in the same connected fluid have the same pressure, provided that the fluid is in equilibrium and the density can be treated as uniform. Absolute pressure includes the atmospheric one; relative or gauge pressure is $p-p_{\mathrm{atm}}$.

A change in pressure applied to a confined fluid is transmitted to the whole fluid. In an ideal hydraulic press,

$$\frac{F_1}{A_1}=\frac{F_2}{A_2}.$$

The gain in force creates no energy: if the fluid is incompressible, the large piston travels a smaller distance, so that ideally $F_1\Delta x_1=F_2\Delta x_2$.

::: esempio Hydraulic press and conservation of work
A piston of area $A_1=5.0\un{cm^2}$ receives a force of $150\un{N}$ and communicates with a piston of area $A_2=200\un{cm^2}$. Neglecting differences in height and losses,

$$F_2=F_1\frac{A_2}{A_1}=150\frac{200}{5}=6.0\times10^{3}\un{N}.$$

The second piston exerts a force forty times as large, and moves by a distance forty times smaller for the same volume of fluid transferred.
:::

### Viscosity and the Reynolds number {#viscosita-e-numero-di-reynolds}

The dynamic viscosity $\eta$ measures the response of the fluid to velocity gradients. The comparison between inertial and viscous effects is organised by the dimensionless number

::: legge Reynolds number
$$\mathrm{Re}=\frac{\rho vL}{\eta},$$
:::

### Continuity and Bernoulli {#continuita-e-bernoulli}

In a duct, the conservation of mass requires in steady state

::: legge Mass flow rate and continuity
$$\dot m=\rho Av=\text{constant}.$$

For an incompressible fluid,

$$A_1v_1=A_2v_2=Q,$$
:::

where $Q$ is the volume flow rate. A narrower section implies a higher average velocity because the same volume must cross every section in the unit of time.

For an ideal, incompressible fluid, in steady motion and along a single streamline, the balance of mechanical energy per unit of volume gives

::: legge Bernoulli’s equation
$$p+\frac12\rho v^2+\rho gy=\text{constant}.$$
:::

The relation compares pressure, kinetic energy and height. Its validity is limited: viscosity, pumps, turbines, heat exchange, turbulent motion and rapid changes require additional terms or different models.

::: esempio Efflux velocity from a tank
A small hole lies $h=1.80\un{m}$ below the free surface of a large open tank. If the velocity of the surface is negligible and the pressure is atmospheric both at the surface and at the outlet, Bernoulli gives Torricelli’s law:

$$v=\sqrt{2gh}=\sqrt{2(9.81)(1.80)}=5.94\un{m/s}.$$

The formula leaves out the contraction of the jet, viscosity and any appreciable change of the level during emptying.
:::

::: errore “Faster” does not always mean “lower pressure”
Bernoulli links two points only under precise assumptions and, in its elementary form, along a streamline. The pressure can increase together with the velocity if a pump supplies energy, and it can decrease through friction even without an increase in velocity. The catchphrase cannot replace the complete balance.
:::

::: sintesi Checking the regime of a fluid
Before using a formula, ask: is the fluid at rest or in motion? Is it reasonable to treat it as incompressible? Is the motion steady? Are viscosity and turbulence negligible? Do the points compared belong to the same streamline? With a negative answer the problem can still be solved, with a richer model.
:::

## Pressure as a quantity {#g-pressione}

A force spread over a surface produces effects that depend on the area on which it acts. A person of $70\un{kg}$ standing in two shoes, with a total supporting surface of about $0.040\un{m^2}$, exerts on the floor an average pressure

$$p=\frac{F_\perp}{A}=\frac{70\cdot9.81}{0.040}\un{Pa}\simeq1.7\times10^{4}\un{Pa}.$$

The same person on a thin heel concentrates their weight on an area a hundred times smaller and the pressure grows by the same factor. Pressure is the ratio between the magnitude of the normal component of the force and the area; in the International System it is measured in pascals, $1\un{Pa}=1\un{N/m^2}$.

::: definizione Pressure
At a point of a surface, the pressure is the limit of the ratio between the normal component of the force and the area of the surface element on which it acts:
$$p=\lim_{\Delta A\to0}\frac{\Delta F_\perp}{\Delta A}.$$
Units in frequent use: $1\un{bar}=10^5\un{Pa}$; $1\un{atm}=101{,}325\un{Pa}$.
:::

In a fluid at rest pressure has a notable property: at a given point it takes the same value whatever the orientation of the test surface. For this reason pressure is a scalar quantity, even though the force that it produces on a wall is a vector, always perpendicular to the wall. A fluid at rest exerts no tangential forces; if it did, its layers would slide and the fluid would no longer be at rest.

::: errore Pressure and force
Pressure and force have different units and answer different questions. The force on a dam depends on the area of the wall; the pressure at a point of the wall depends only on the depth and on the density of the water. Two dams with the same water level undergo the same pressure at the base, and the wider dam withstands a greater total force.
:::

## Stevin’s law {#g-stevino}

Consider, inside a liquid at rest of uniform density $\rho$, an imaginary vertical cylinder of base area $A$ and height $h$, with its upper base at depth $z$ and its lower base at depth $z+h$. The lateral forces balance by symmetry. Along the vertical there act the weight of the liquid contained, $\rho Ahg$, the downward force $p(z)A$ on the upper base and the upward force $p(z+h)A$ on the lower one. Equilibrium requires

$$p(z+h)A=p(z)A+\rho Ahg\qquad\Longrightarrow\qquad p(z+h)=p(z)+\rho gh.$$

If the free surface is at atmospheric pressure $p_0$, at depth $h$ **Stevin’s law** holds

$$p(h)=p_0+\rho gh.$$

In fresh water every $10\un{m}$ of depth adds $\rho gh=1000\cdot9.81\cdot10\un{Pa}=9.81\times10^{4}\un{Pa}$, slightly less than one atmosphere. A diver at $25\un{m}$ in the sea, with $\rho=1025\un{kg/m^3}$, is at an absolute pressure of about $3.5\times10^{5}\un{Pa}$, that is, about $3.5$ times the pressure at the surface.

The law contains a consequence that is hardly intuitive, known as the hydrostatic paradox: the pressure on the bottom depends only on the depth and on the density of the liquid, and stays the same in vessels of different shape filled to the same level. In communicating vessels the liquid reaches the same height in all the branches, because in a liquid at rest points at the same depth are at the same pressure.

::: nota Absolute pressure and relative pressure
Many instruments measure the difference between the pressure of the system and the atmospheric one, called relative or gauge pressure: $p_\mathrm{rel}=p-p_0$. A tyre gauge that reads $2.2\un{bar}$ indicates an absolute pressure of about $3.2\un{bar}$. The sensor on the planet of this unit must state which of the two quantities it shows.
:::

## Manometers and barometers {#g-manometri}

A U-tube manometer contains a liquid of density $\rho_\ell$. One branch is connected to the vessel that contains the gas, the other is open to the atmosphere. If the liquid in the open branch rises by a difference in level $\Delta h$ with respect to the other branch, Stevin’s law applied to the two branches gives

$$p_\mathrm{gas}-p_0=\rho_\ell g\,\Delta h.$$

With water and a difference in level of $12\un{cm}$ the gauge pressure of the gas is $1000\cdot9.81\cdot0.12\un{Pa}\simeq1.18\times10^{3}\un{Pa}$.

::: figura manometro
{"w":520,"h":310,"items":[{"t":"rect","p":[30,30,110,70],"c":"muted","s":"gas"},{"t":"poly","pts":[[140,65],[170,65],[170,40]],"c":"ax","w":2},{"t":"rect","p":[150,160,40,95],"c":"force2","r":0},{"t":"rect","p":[290,105,40,150],"c":"force2","r":0},{"t":"rect","p":[150,225,180,40],"c":"force2","r":0},{"t":"poly","pts":[[150,40],[150,265],[160,280],[320,280],[330,265],[330,30]],"c":"ax","w":2.4},{"t":"poly","pts":[[190,40],[190,225],[290,225],[290,30]],"c":"ax","w":2.4},{"t":"arrow","p":[310,8,310,95],"c":"muted","w":1.6,"s":"p","sub":"0","off":[18,-60]},{"t":"line","p":[190,160,420,160],"c":"muted","dash":true,"w":1.2},{"t":"line","p":[330,105,420,105],"c":"muted","dash":true,"w":1.2},{"t":"arrow","p":[405,160,405,108],"c":"accent","w":1.8,"head":8},{"t":"arrow","p":[405,108,405,157],"c":"accent","w":1.8,"head":8},{"t":"text","p":[418,138],"s":"Δh","c":"accent","size":15,"a":"start","i":true},{"t":"text","p":[85,125],"s":"gas pressure","c":"muted","size":12}]}
---
U-tube manometer: the liquid rises in the open branch until the difference in height $\Delta h$ balances the difference between the pressure of the gas and the atmospheric one, $p_\mathrm{gas}-p_0=\rho_\ell g\,\Delta h$.
:::

Torricelli’s barometer reverses the same reasoning. A tube closed at one end, filled with mercury and turned upside down in a dish, lets the mercury descend until the remaining column balances the pressure of the atmosphere on the free surface of the dish; above the column there stays an almost empty volume, occupied only by mercury vapour at a negligible pressure. At $0\,{}^\circ\mathrm{C}$, with a density of mercury of $13{,}595\un{kg/m^3}$ and $g=9.80665\un{m/s^2}$, a column $760\un{mm}$ high exerts $101{,}325\un{Pa}$: hence the standard atmosphere and the unit millimetre of mercury. With water the equivalent column exceeds $10\un{m}$, because water is about $13.6$ times less dense.

::: storia An ocean of air
In 1644 Evangelista Torricelli described to Michelangelo Ricci his experiments with tubes filled with mercury and concluded that we live at the bottom of an ocean of air that presses with its own weight. Blaise Pascal proposed a decisive test: if the column is supported by the weight of the air, on climbing it must become shorter. On 19 September 1648 his brother-in-law Florin Périer measured the column at the foot and at the top of the Puy de Dôme, in the Massif Central, and found at the summit a markedly smaller value.
:::

## Pascal and hydraulic machines {#g-pascal}

By Stevin’s law, a change in the pressure on the surface of a liquid at rest is added to the pressure at every point of the liquid: this is Pascal’s principle, discussed in the section [Hydrostatic equilibrium and Pascal’s principle](#s-2-7). A hydraulic lift makes use of it. A small piston of area $A_1$ pushes the liquid with force $F_1$; the additional pressure $F_1/A_1$ reaches the large piston of area $A_2$, which exerts the force

$$F_2=F_1\frac{A_2}{A_1}.$$

The gain in force has a price. The liquid is practically incompressible, so the volume displaced by the small piston, $A_1d_1$, coincides with that received by the large one, $A_2d_2$. It follows that $F_1d_1=F_2d_2$: in the absence of friction the work done on the small piston equals the work done by the large piston, and the multiplied force is paid for with a displacement reduced in the same ratio.

::: esempio A car on the hydraulic lift
A car of $1200\un{kg}$ rests on a piston of area $400\un{cm^2}$; the control piston has area $2.0\un{cm^2}$. Neglecting the masses of the pistons, the force needed to support the car is
$$F_1=mg\,\frac{A_1}{A_2}=1200\cdot9.81\cdot\frac{2.0}{400}\un{N}\simeq59\un{N}.$$
To raise the car by $10\un{cm}$ the control piston must travel $0.10\cdot400/2.0\un{m}=20\un{m}$. Real pumps obtain this stroke with many short pushes and a valve that prevents the liquid from flowing back.
:::

## Fluids in motion: applications of Bernoulli’s equation {#g-bernoulli}

Bernoulli’s equation, presented in the section on continuity, links pressure, velocity and height along a streamline of an ideal fluid in steady motion:

$$p+\tfrac12\rho v^2+\rho gz=\text{constant}.$$

Three applications show how it is used.

**Efflux from a tank.** An open tank has a small hole at depth $h$ below the surface. At the surface and at the outlet the pressure is atmospheric; if the tank is wide, the surface descends slowly and its velocity is negligible. The equation reduces to $\rho gh=\tfrac12\rho v^2$, that is, to **Torricelli’s law**

$$v=\sqrt{2gh}.$$

The liquid comes out with the speed of a body that has fallen freely from a height $h$. With $h=1.8\un{m}$ we obtain $v\simeq5.9\un{m/s}$; from a hole of $1.0\un{cm^2}$ about $0.59$ litres per second ideally come out. The flow rate measured is smaller, because the jet narrows just after the hole and internal friction is not zero.

**The Venturi tube.** In a constriction the velocity increases by continuity, $A_1v_1=A_2v_2$, and the pressure decreases by $\Delta p=\tfrac12\rho(v_2^2-v_1^2)$. If in a water pipe the cross-section is reduced to one third and the velocity upstream is $1.2\un{m/s}$, in the constriction the velocity becomes $3.6\un{m/s}$ and the pressure falls by $5.76\times10^{3}\un{Pa}$. Measuring this difference with a manometer gives the flow rate: this is the principle of Venturi meters.

**Limits of the model.** The equation holds for an ideal, incompressible fluid without viscosity, in steady motion. In long, narrow pipes viscosity dissipates energy and the pressure falls along the way even at constant cross-section; in turbulent jets the motion is not steady. The [Reynolds number](#s-2-7) helps to decide which regime to expect.

::: esercizio Pressure at 25 metres [base]
A diver descends to a depth of $25\un{m}$ in the sea ($\rho=1025\un{kg/m^3}$). Atmospheric pressure is $101{,}325\un{Pa}$. Calculate the relative pressure and the absolute one.
>>> soluzione
The relative pressure is $\rho gh=1025\cdot9.81\cdot25\un{Pa}\simeq2.51\times10^{5}\un{Pa}$. Adding atmospheric pressure we obtain the absolute pressure, about $3.53\times10^{5}\un{Pa}$, equal to about $3.5$ atmospheres.
:::

::: esercizio Water manometer [base]
A water manometer connected to a gas pipe shows a difference in level of $4.0\un{cm}$ between the two branches, with the liquid higher in the open branch. Calculate the gauge pressure of the gas.
>>> soluzione
The higher liquid in the open branch indicates that the gas is at a pressure greater than the atmospheric one. The gauge pressure is $\rho g\Delta h=1000\cdot9.81\cdot0.040\un{Pa}\simeq392\un{Pa}$, about $0.4\%$ of atmospheric pressure.
:::

::: esercizio A jet from a barrel [medio]
An open barrel contains wine ($\rho\simeq990\un{kg/m^3}$) up to $1.25\un{m}$ above a tap. With Torricelli’s model calculate the outlet velocity. Then say whether the result depends on the density of the liquid.
>>> soluzione
The velocity is $v=\sqrt{2gh}=\sqrt{2\cdot9.81\cdot1.25}\un{m/s}\simeq4.95\un{m/s}$. The density cancels out, because in Bernoulli’s equation the kinetic energy and the potential energy per unit of volume are both proportional to $\rho$.
:::

::: esercizio Lift and work [medio]
The control piston of a lift has diameter $2.0\un{cm}$, the load piston $25\un{cm}$. What force is needed to support a load of $800\un{kg}$? How far must the control piston descend for the load to rise by $5.0\un{mm}$? Check that the two works coincide.
>>> soluzione
The ratio between the areas is the square of the ratio between the diameters, $(25/2.0)^2=156.25$. The force is $F_1=800\cdot9.81/156.25\un{N}\simeq50.2\un{N}$. The control piston descends by $5.0\un{mm}\cdot156.25\simeq0.78\un{m}$. Work on the control: $50.2\cdot0.781\un{J}\simeq39.2\un{J}$; work on the load: $800\cdot9.81\cdot0.0050\un{J}\simeq39.2\un{J}$.
:::

::: esercizio Force on a dam [avanzato]
A dam has a vertical rectangular wall $50\un{m}$ wide; fresh water reaches a height of $20\un{m}$. Considering only the relative pressure, calculate the total force of the water on the wall and the height of its point of application above the bottom.
>>> soluzione
At depth $z$ the relative pressure is $\rho gz$ and acts on a strip of area $W\dd z$. Integrating from $0$ to $H$:
$$F=\int_0^H\rho g z\,W\,\dd z=\tfrac12\rho gWH^2=\tfrac12\cdot1000\cdot9.81\cdot50\cdot20^2\un{N}\simeq9.8\times10^{7}\un{N}.$$
The torque with respect to the bottom is $\int_0^H\rho gzW(H-z)\,\dd z=\rho gWH^3/6$; dividing by $F$ we find that the force acts at $H/3\simeq6.7\un{m}$ from the bottom. The pressure grows with depth, so the lower part of the dam withstands the greatest load, and for this reason gravity dams are thicker at the base.
:::

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Summary problems: dynamics {#problemi-di-sintesi-dinamica}

::: esercizio Hydraulic press [base]
In a hydraulic press the areas of the pistons are $0.0004\un{m^2}$ and $0.02\un{m^2}$. A force of $180\un{N}$ acts on the small piston. What ideal force is obtained on the large one?
>>> soluzione
**Pascal.**  $F_1/A_1=F_2/A_2$.

$$F_2=F_1\frac{A_2}{A_1}=9000\un{N}.$$

The displacement of the large piston is reduced in the same ratio, so the ideal work is conserved.
:::

::: esercizio Constriction in a pipe [medio]
Water flows horizontally in a pipe. In a section $A_1=0.01\un{m^2}$ the velocity is $2\un{m/s}$; in a constriction $A_2=0.004\un{m^2}$. Calculate $v_2$ and $p_1-p_2$ in the ideal model.
>>> soluzione
**Continuity.**  $v_2=v_1A_1/A_2=5.00\un{m/s}$.

**Bernoulli.**  At equal height,

$$p_1-p_2=\frac12\rho(v_2^2-v_1^2)=1.05\times10^{4}\un{Pa}.$$
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (section 2.7 and materials from sections 2.23), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.
