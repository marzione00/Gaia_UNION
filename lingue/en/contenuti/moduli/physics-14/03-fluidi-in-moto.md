---
id: m03
titolo: Fluids in motion
sottotitolo: A field chapter on flowing water, along the pipeline that brings water from the outpost on the river to the colony, from the flow rate and the continuity equation to Bernoulli’s equation, from the Venturi meter to the velocity of a jet, as far as viscosity and the Reynolds number that separate orderly motion from turbulent motion
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: flow rate and continuity equation; Bernoulli's equation; Venturi effect; efflux speed; viscosity; Reynolds number; laminar and turbulent flow; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Fluids: pressure, floating and ideal motion” and “Fluids in motion: applications of Bernoulli’s equation”; D. Bernoulli, Hydrodynamica (Strasbourg, 1738); O. Reynolds, “An Experimental Investigation of the Circumstances which Determine whether the Motion of Water shall be Direct or Sinuous”, Philosophical Transactions of the Royal Society 174 (1883)
c-q: pi*0.15^2*1.5*1000
c-v2: 1.5*(0.30/0.15)^2
c-dp: 0.5*1000*((1.5*(0.30/0.15)^2)^2-1.5^2)/1000
c-dh: 0.5*1000*((1.5*(0.30/0.15)^2)^2-1.5^2)/((13534-1000)*g)*100
c-vt: sqrt(2*g*25)
c-ve: sqrt(2*9.81*25)
c-xg: 2*sqrt(1.2*0.8)
c-re: round(1000*1.5*0.30/0.00091/1000)*1000
c-rc: 1000*0.1*0.002/0.00091
c-qr: 40*2*0.8
c-vg: 40*2*0.8/(12*3)
c-ph: 1000*g*60/1e5
---
## The outpost’s pipeline {#condotta}

The outpost on the river is a group of low buildings, a day’s boat trip upstream from {{colonia}}, built where the river leaves a rocky gorge. From here starts the pipeline that carries drinking water to the colony: a pipe thirty centimetres in diameter, buried for much of its route, which descends with a gentle slope for many kilometres to the cistern above the harbour. Lieke Vermeulen goes up to the outpost every month to check it, and this time she takes Jonah Petrakis with her. On the pipeline, a few steps from the intake, there is an instrument that Jonah wants to understand: a stretch where the pipe narrows to half its diameter and then widens again, with two pressure taps, one on the wide stretch and one on the constriction, connected to the two arms of a transparent U-tube partly full of mercury. The mercury stands higher in the arm connected to the constriction.

To understand that difference in level two new ideas are needed compared with fluids at rest: the conservation of the quantity of fluid that passes, and the conservation of energy along the motion.

## The flow rate {#portata}

The most important quantity of a fluid flowing in a pipe is its flow rate, the volume that crosses a section in one second. If the fluid crosses a section of area $A$ with velocity $v$, perpendicular to the section and the same at all points, in one second it advances by a stretch $v$ and a volume $Av$ passes:

$$Q = A\,v.$$

The outpost’s pipeline, with a diameter of 30 centimetres, carries water at about 1.5 metres per second, and its flow rate is about {{q|0}} litres per second, much more water than the colony drinks: the rest irrigates the greenhouses and the fields. The river, farther downstream, about forty metres wide and two deep on average, flows at about 0.8 m/s, with a flow rate of about {{qr|0}} cubic metres per second.

## The continuity equation {#continuita}

Water is almost incompressible: a cubic metre of water remains a cubic metre even under very high pressures. In a full pipe, then, the quantity of water that enters a stretch in one second must be equal to the quantity that leaves it, otherwise water would pile up or run short. The flow rate is the same in every section of the pipe:

$$A_1 v_1 = A_2 v_2.$$

It is the [continuity equation](unit:physics-14#s-2-7). Where the pipe narrows, the water accelerates; where it widens, it slows down. In the constriction of the meter, half as wide as the pipe, the area of the section is a quarter, and the water runs four times faster, at about {{v2|1}} m/s.

The continuity equation can be observed everywhere. The water of a river runs slowly in wide plains and fast in gorges; in the gorge upstream of the outpost, twelve metres wide and three deep, the same flow rate of the river passes at about {{vg|1}} m/s. The jet of a garden hose accelerates when the outlet is narrowed with the thumb. For air, which is compressible, the equation has to be written for the mass, $\rho_1 A_1 v_1 = \rho_2 A_2 v_2$, but as long as velocities stay much smaller than that of sound the density of the air changes little, and air behaves like a liquid.

## Bernoulli’s equation {#bernoulli}

In the constriction the water accelerates, and to accelerate it must receive a force. In a horizontal pipe, the only force available is the difference in pressure between the wide part, before the constriction, and the constriction itself: the pressure must be higher where the water is slow and lower where it is fast. This is what the U-tube of the meter shows.

Daniel Bernoulli, in his Hydrodynamica published in 1738, put this idea in quantitative form with an argument about energy. We follow a portion of water along a flow tube, as it passes from one section to another. The pressure forces of the neighbouring portions do work on it, positive where they push it and negative where they slow it down, and this work, by the work–energy theorem, changes its kinetic and potential energy. If the water is incompressible and without internal friction, and if the motion is steady, the balance per unit volume gives

$$p + \tfrac12 \rho v^2 + \rho g z = \text{constant along the flow tube}.$$

It is [Bernoulli’s equation](unit:physics-14#g-bernoulli). The three terms are three forms of energy per unit volume: pressure, which can be thought of as pressure energy; kinetic energy; gravitational potential energy. Along the motion the three forms are exchanged, and the sum stays the same. If the fluid is at rest, the kinetic term vanishes and we find Stevin’s law again: the pressure grows where the height decreases.

## The Venturi meter {#venturi}

In the meter of the pipeline the water passes from the wide stretch, at 1.5 m/s, to the constriction, at about {{v2|1}} m/s, at the same height. By Bernoulli’s equation the pressure in the constriction is lower by

$$\Delta p = \tfrac12 \rho\,(v_2^2 - v_1^2) \approx {{dp|1}}\ \text{kPa},$$

and the U-tube, with the water of the pipeline above the mercury in both arms, shows a difference in level of $\Delta p/[(\rho_\text{Hg} - \rho)g]$, about {{dh|0}} centimetres. The effect takes its name from the physicist Giovanni Battista Venturi, who studied it at the end of the eighteenth century, and the meter works in reverse: from the difference in level the difference in pressure is obtained, from the difference in pressure the velocity, from the velocity the flow rate. Lieke reads it every month, and a lower flow rate than usual tells her that upstream there is a leak or a blockage.

The Venturi effect explains many everyday phenomena: the atomiser, in which a fast jet of air above a thin tube immersed in a liquid lowers its pressure and draws up the liquid; the gas burner, which draws in the air needed for the flame; the carburettor of old engines, which draws petrol into the stream of air.

## The velocity of a jet {#efflusso}

Bernoulli’s equation also answers a question that Jonah asks himself in front of the cistern above the harbour: with what velocity does water come out of a hole opened at the bottom? On the surface of the cistern, which is wide, the water goes down slowly, and its velocity is almost zero; at the outlet of the hole, at a depth $h$ below the surface, the pressure is that of the air, equal to that on the surface. The pressure terms cancel, and there remains

$$\tfrac12 \rho v^2 = \rho g h \quad\Rightarrow\quad v = \sqrt{2gh}.$$

It is the law that Evangelista Torricelli had found experimentally a century before Bernoulli: the water comes out with the same velocity that a stone would have after falling from the surface to the hole. From a hole 25 metres below the surface of the cistern the water would come out on the planet at about {{vt|1}} m/s, against the {{ve|1}} m/s that it would have on Earth with the same height.

The jet that comes out of a hole in the side follows a parabola, like a projectile launched horizontally. If the hole is at a depth $h$ below the surface and at a height $y$ above the ground, the jet touches the ground at a distance $2\sqrt{hy}$, independent of gravity: the gravity that accelerates the water in the cistern is the same that makes it fall outside. For a hole 1.2 metres below the surface and 0.8 metres above the ground, the distance is about {{xg|2}} metres, on this planet as on Earth.

## The friction of fluids {#viscosita}

Bernoulli’s equation ignores a fact that anyone who has poured honey knows: fluids resist flowing. A layer of fluid flowing over another drags it along and is slowed by it, and the friction force between the layers is the greater the more rapidly the velocity changes from one layer to the next. The property that measures this resistance is called viscosity. Water at room temperature has a viscosity of about one thousandth of a pascal second; honey, thousands of times more; air, about fifty times less.

In a pipe, viscosity has two consequences. The first: the water in contact with the wall is at rest, and the velocity grows towards the centre, where it is greatest; the velocity $v$ of the formula for the flow rate is an average velocity. The second: to maintain the flow a difference in pressure is needed between the beginning and the end of the pipe, which makes up for the friction. In the outpost’s pipeline, many kilometres long, the pressure on arrival is lower than the one predicted by Bernoulli’s equation, and the difference is energy transformed into heat. For a narrow pipe and a slow flow, the flow rate is proportional to the difference in pressure and to the fourth power of the radius: a pipe twice as wide, at the same pressure, carries sixteen times more fluid. It is the law of Hagen and Poiseuille, studied in the first half of the nineteenth century by a German engineer and by a French physician who was interested in the flow of blood.

## Order and turbulence {#reynolds}

In 1883 the British engineer Osborne Reynolds made water flow in a glass tube and injected into it a thin thread of ink. At low velocities the thread stayed straight, like a line drawn in the tube: the motion was laminar, ordered in layers sliding over one another. Beyond a certain velocity the thread suddenly broke up into vortices and mixed with all the water: the motion had become turbulent.

Reynolds showed that the transition depends on a pure number, which combines the velocity $v$ with the diameter $D$ of the tube, the density $\rho$ and the viscosity $\eta$ of the fluid:

$$\text{Re} = \frac{\rho v D}{\eta}.$$

The [Reynolds number](unit:physics-14#s-2-7) compares the effects of inertia, which tend to break the motion up into vortices, with those of viscosity, which damp them. In a pipe, the motion usually stays laminar below a value of about two thousand, and becomes turbulent above a few thousand. In the outpost’s pipeline, with a diameter of 30 centimetres and a velocity of 1.5 m/s, the Reynolds number is about {{re|0}}, and the motion is fully turbulent. In the thin two-millimetre tube of a drip system in the greenhouses, with water at 10 centimetres per second, it is about {{rc|0}}, and the motion is laminar.

Turbulence changes the rules. In a turbulent pipe friction grows almost with the square of the velocity, and doubling the flow rate costs almost four times as much in pressure. Vortices mix the fluid, and for this reason a teaspoon stirring in the tea cools it quickly, and the smoke of a chimney, at first straight, frays a little above the chimney pot.

## The limits of the ideal fluid {#limiti}

Bernoulli’s equation holds for an ideal fluid: incompressible, without viscosity, in steady motion, along a flow tube. Each of these assumptions may fail. Viscosity introduces losses, which in long pipelines become the main part of the balance. Turbulence makes the motion unstable, and velocities and pressures oscillate around an average. Pumps and turbines add or remove energy, and have to be put explicitly into the balance. For gases at velocities close to that of sound the density changes, and the equation has to be rewritten.

There is, finally, a recurring misunderstanding: the idea that where a fluid is faster the pressure is always lower. Bernoulli’s equation says so only along one and the same flow tube, for an ideal fluid. Two different jets, produced by two different pumps, may have any velocities and pressures; and the jet that comes out freely from a pipe into the air has the pressure of the air around it, whatever its velocity.

## Summary {#riassunto}

The flow rate of a fluid is the volume that crosses a section in one second, $Q = Av$. For an incompressible fluid the flow rate is the same in every section of a pipe, and the fluid accelerates where the pipe narrows. Along a flow tube of an ideal fluid in steady motion, the sum of the pressure, of the kinetic energy per unit volume and of the potential energy per unit volume stays constant: it is Bernoulli’s equation. From it follow the Venturi effect, the lower pressure in constrictions, and Torricelli’s law for the velocity of efflux, $v = \sqrt{2gh}$. Real fluids are viscous, and viscosity produces pressure losses; the Reynolds number says whether the motion is laminar or turbulent.

## Check questions {#controllo}

::: esercizio The river gorge [base]
A river 30 metres wide and 2 deep flows at 1 m/s. In a gorge 10 metres wide and 3 deep, what is its velocity?
>>> soluzione
The flow rate is $30 \times 2 \times 1 = 60$ m³/s, and in the gorge the section is 30 m²: the velocity is 2 m/s.
:::

::: esercizio The jet from the cistern [medio]
From what depth below the surface of a cistern must the water come out, on the planet, to have a velocity of 10 m/s?
>>> soluzione
$h = v^2/(2g) = 100/(2 \times {{g|2}}) \approx 5.7$ m.
:::

::: esercizio The pressure in the constriction [medio]
In the constriction of a Venturi meter the gauge pressure becomes negative. What does this mean, and what is seen in the vertical tube?
>>> soluzione
The absolute pressure in the constriction is lower than that of the outside air. The vertical tube, open at the top, draws in air instead of supporting a column of water; if it is immersed in a container, it draws up the liquid, as in an atomiser.
:::

::: esercizio The doubled pipe [avanzato]
A pipeline in the laminar regime is replaced with one of twice the diameter, with the same length and the same difference in pressure. By how much does the flow rate grow? And if the regime were turbulent, would it grow more or less?
>>> soluzione
In the laminar regime the flow rate grows with the fourth power of the radius, 16 times. In the turbulent regime friction grows more rapidly with the velocity, and the flow rate grows less, about six and a half times for a smooth pipe.
:::
