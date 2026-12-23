---
id: m02
titolo: The closed path
sottotitolo: Field chapter at the Lito station, where a large calibration solenoid cancels the planet’s field in order to test magnetometers and the busbars of the power panel are held by sturdy brackets, to understand why two parallel currents attract each other, how Ampère’s law derives the field from symmetry and why inside a solenoid the field is uniform and outside almost zero
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: forces between currents; Ampère's law; solenoids and toroids; field of a wire and of a loop
fonti: Book of the galaxy, chapter “Currents, dipoles and planetary dynamos”, paragraphs “Forces between currents” and “Ampère’s law”
c-ic: 51e-6/(4*pi*1e-7*500)*1000
---
## The tube that cancels the planet {#tubo}

The Lito station stands on an isolated rise a few kilometres from {{colonia}}, far from cables and machines. Sigrun Vatne takes Edoardo Caprioli there to test a new magnetometer, intended for one of the village’s satellites. In a room with wooden walls is the calibration solenoid: a plastic tube two metres long and sixty centimetres wide, on which a thousand turns of copper wire are wound, resting on a support that can be turned. The magnetometer has to be tested in a known field, and the planet’s field, about 51 microteslas, would disturb the test. Sigrun turns the axis of the solenoid along the planet’s field, measured with a dip compass, and adjusts the current until the field of the solenoid, opposite to that of the planet, cancels it. At the centre of the tube the magnetometer shows a few nanoteslas.

## Two currents that attract each other {#forze}

Before explaining the solenoid, Sigrun takes Edoardo into the room of the power panel. Two copper bars as wide as a hand run parallel along the wall, ten centimetres apart, held by steel brackets screwed into the concrete. One carries the current towards the station, the other brings it back. Each bar is in the field produced by the other, and so undergoes a force: for two parallel conductors a distance $d$ apart, carrying the currents $I_1$ and $I_2$, the force on a stretch of length $L$ is

$$F = \frac{\mu_0 I_1 I_2 L}{2\pi d}.$$

Currents in the same direction attract each other, those in opposite directions repel. Edoardo notes that the behaviour is the opposite of that of charges at rest, where charges of the same sign repel. With a thousand amperes in opposite directions the two bars repel with about 2 newtons per metre, a modest force. Sigrun explains, though, what the brackets are for. If a fault short-circuits the line, the current may rise for a few moments to twenty thousand amperes, and the force, which grows as the square of the current, becomes four hundred times greater, about 800 newtons per metre: enough to bend the bars and tear them from their supports. The brackets are designed for that force.

## The definition of the ampere {#ampere-unita}

The force between currents long had a special role. Until 2019 the ampere was defined precisely by it: the current that, in two infinitely long parallel straight wires one metre apart, produces a force of $2\times10^{-7}$ newtons for every metre of length. With this definition $\mu_0$ was by construction exactly $4\pi\times10^{-7}$ tesla metres per ampere. Since 2019 the ampere has been defined by fixing the value of the charge of the electron, and $\mu_0$ has become a measured quantity, equal to the historical value to within about one part in a billion. The forces between currents are still important in large magnets: in the superconducting windings of the Large Hadron Collider, carrying about twelve thousand amperes, the turns tend to spread apart under the effect of their own forces, and steel collars hold them in place.

## Ampère’s law {#legge}

Back in the solenoid room, Sigrun presents to Edoardo a tool that does for magnetic fields what Gauss’s law does for electric fields. Any closed line is chosen and followed, adding up, stretch by stretch, the component of the field along the line times the length of the stretch. The result is called the circulation, and for steady currents it is

$$\oint \vec B\cdot d\vec s = \mu_0 I_{\rm conc},$$

with $I_{\rm conc}$ the total current that crosses a surface bounded by the line, counted as positive if it has the direction given by the right hand relative to the direction of travel. The currents that pass outside the line contribute zero circulation. The law holds for every closed line; it becomes useful when symmetry makes it possible to choose a line along which the field is tangent and constant.

## The wire found again {#filo}

For a straight wire the natural line is a circle of radius $r$ centred on the wire. By symmetry the field is tangent to the circle and has the same magnitude at all its points, and the circulation is $B\cdot2\pi r$. Ampère’s law gives at once

$$B = \frac{\mu_0 I}{2\pi r},$$

the same result that with the Biot-Savart law requires an integration. Sigrun then sets Edoardo a new case: the field inside a thick bar, of radius $a$, with the current spread uniformly over the cross-section. A circle of radius $r$ smaller than $a$ embraces only the fraction $r^2/a^2$ of the current, and the field is

$$B = \frac{\mu_0 I r}{2\pi a^2}:$$

it grows linearly from the centre, where it is zero, to the surface, and then falls as $1/r$. Edoardo recognises the behaviour of gravity inside a uniform planet, and Sigrun confirms that the reason is the same: in both cases what counts is only what is inside the surface or the line chosen.

## The solenoid {#solenoide}

A solenoid is a wire wound as a helix in many closely spaced turns. Inside, the fields of the turns add up and produce an almost uniform field, parallel to the axis; outside, far from the ends, they cancel almost completely. To derive the internal field Sigrun draws a rectangle with one side of length $h$ inside the solenoid, parallel to the axis, and the opposite side outside. On the outer side the field is almost zero, on the short sides it is perpendicular to the path, and only the inner side contributes, with $Bh$. The rectangle is crossed by $nh$ turns, if $n$ is the number of turns per metre, and Ampère’s law gives

$$B = \mu_0 n I.$$

The field does not depend on the radius of the solenoid or on the position inside it, provided one is far from the ends. The solenoid of the station has a thousand turns over two metres, that is 500 turns per metre. To cancel the planet’s field about {{ic|0}} milliamperes are needed, and with a tenth of an ampere the field is about 63 microteslas. Edoardo notes that, with so small a current, an error of one per cent in the current gives an error of half a microtesla, and Sigrun shows him the precision current source that feeds the tube.

::: figura libro-solenoide
{"w":760,"h":290,"items":[{"t":"circle","p":[130,80,8],"c":"force4"},{"t":"circle","p":[130,80,2.5],"c":"ax"},{"t":"circle","p":[130,220,8],"c":"force2"},{"t":"line","p":[125,215,135,225],"c":"ax","w":2.4},{"t":"line","p":[125,225,135,215],"c":"ax","w":2.4},{"t":"circle","p":[155,80,8],"c":"force4"},{"t":"circle","p":[155,80,2.5],"c":"ax"},{"t":"circle","p":[155,220,8],"c":"force2"},{"t":"line","p":[150,215,160,225],"c":"ax","w":2.4},{"t":"line","p":[150,225,160,215],"c":"ax","w":2.4},{"t":"circle","p":[180,80,8],"c":"force4"},{"t":"circle","p":[180,80,2.5],"c":"ax"},{"t":"circle","p":[180,220,8],"c":"force2"},{"t":"line","p":[175,215,185,225],"c":"ax","w":2.4},{"t":"line","p":[175,225,185,215],"c":"ax","w":2.4},{"t":"circle","p":[205,80,8],"c":"force4"},{"t":"circle","p":[205,80,2.5],"c":"ax"},{"t":"circle","p":[205,220,8],"c":"force2"},{"t":"line","p":[200,215,210,225],"c":"ax","w":2.4},{"t":"line","p":[200,225,210,215],"c":"ax","w":2.4},{"t":"circle","p":[230,80,8],"c":"force4"},{"t":"circle","p":[230,80,2.5],"c":"ax"},{"t":"circle","p":[230,220,8],"c":"force2"},{"t":"line","p":[225,215,235,225],"c":"ax","w":2.4},{"t":"line","p":[225,225,235,215],"c":"ax","w":2.4},{"t":"circle","p":[255,80,8],"c":"force4"},{"t":"circle","p":[255,80,2.5],"c":"ax"},{"t":"circle","p":[255,220,8],"c":"force2"},{"t":"line","p":[250,215,260,225],"c":"ax","w":2.4},{"t":"line","p":[250,225,260,215],"c":"ax","w":2.4},{"t":"circle","p":[280,80,8],"c":"force4"},{"t":"circle","p":[280,80,2.5],"c":"ax"},{"t":"circle","p":[280,220,8],"c":"force2"},{"t":"line","p":[275,215,285,225],"c":"ax","w":2.4},{"t":"line","p":[275,225,285,215],"c":"ax","w":2.4},{"t":"circle","p":[305,80,8],"c":"force4"},{"t":"circle","p":[305,80,2.5],"c":"ax"},{"t":"circle","p":[305,220,8],"c":"force2"},{"t":"line","p":[300,215,310,225],"c":"ax","w":2.4},{"t":"line","p":[300,225,310,215],"c":"ax","w":2.4},{"t":"circle","p":[330,80,8],"c":"force4"},{"t":"circle","p":[330,80,2.5],"c":"ax"},{"t":"circle","p":[330,220,8],"c":"force2"},{"t":"line","p":[325,215,335,225],"c":"ax","w":2.4},{"t":"line","p":[325,225,335,215],"c":"ax","w":2.4},{"t":"circle","p":[355,80,8],"c":"force4"},{"t":"circle","p":[355,80,2.5],"c":"ax"},{"t":"circle","p":[355,220,8],"c":"force2"},{"t":"line","p":[350,215,360,225],"c":"ax","w":2.4},{"t":"line","p":[350,225,360,215],"c":"ax","w":2.4},{"t":"circle","p":[380,80,8],"c":"force4"},{"t":"circle","p":[380,80,2.5],"c":"ax"},{"t":"circle","p":[380,220,8],"c":"force2"},{"t":"line","p":[375,215,385,225],"c":"ax","w":2.4},{"t":"line","p":[375,225,385,215],"c":"ax","w":2.4},{"t":"circle","p":[405,80,8],"c":"force4"},{"t":"circle","p":[405,80,2.5],"c":"ax"},{"t":"circle","p":[405,220,8],"c":"force2"},{"t":"line","p":[400,215,410,225],"c":"ax","w":2.4},{"t":"line","p":[400,225,410,215],"c":"ax","w":2.4},{"t":"circle","p":[430,80,8],"c":"force4"},{"t":"circle","p":[430,80,2.5],"c":"ax"},{"t":"circle","p":[430,220,8],"c":"force2"},{"t":"line","p":[425,215,435,225],"c":"ax","w":2.4},{"t":"line","p":[425,225,435,215],"c":"ax","w":2.4},{"t":"circle","p":[455,80,8],"c":"force4"},{"t":"circle","p":[455,80,2.5],"c":"ax"},{"t":"circle","p":[455,220,8],"c":"force2"},{"t":"line","p":[450,215,460,225],"c":"ax","w":2.4},{"t":"line","p":[450,225,460,215],"c":"ax","w":2.4},{"t":"circle","p":[480,80,8],"c":"force4"},{"t":"circle","p":[480,80,2.5],"c":"ax"},{"t":"circle","p":[480,220,8],"c":"force2"},{"t":"line","p":[475,215,485,225],"c":"ax","w":2.4},{"t":"line","p":[475,225,485,215],"c":"ax","w":2.4},{"t":"circle","p":[505,80,8],"c":"force4"},{"t":"circle","p":[505,80,2.5],"c":"ax"},{"t":"circle","p":[505,220,8],"c":"force2"},{"t":"line","p":[500,215,510,225],"c":"ax","w":2.4},{"t":"line","p":[500,225,510,215],"c":"ax","w":2.4},{"t":"circle","p":[530,80,8],"c":"force4"},{"t":"circle","p":[530,80,2.5],"c":"ax"},{"t":"circle","p":[530,220,8],"c":"force2"},{"t":"line","p":[525,215,535,225],"c":"ax","w":2.4},{"t":"line","p":[525,225,535,215],"c":"ax","w":2.4},{"t":"circle","p":[555,80,8],"c":"force4"},{"t":"circle","p":[555,80,2.5],"c":"ax"},{"t":"circle","p":[555,220,8],"c":"force2"},{"t":"line","p":[550,215,560,225],"c":"ax","w":2.4},{"t":"line","p":[550,225,560,215],"c":"ax","w":2.4},{"t":"circle","p":[580,80,8],"c":"force4"},{"t":"circle","p":[580,80,2.5],"c":"ax"},{"t":"circle","p":[580,220,8],"c":"force2"},{"t":"line","p":[575,215,585,225],"c":"ax","w":2.4},{"t":"line","p":[575,225,585,215],"c":"ax","w":2.4},{"t":"circle","p":[605,80,8],"c":"force4"},{"t":"circle","p":[605,80,2.5],"c":"ax"},{"t":"circle","p":[605,220,8],"c":"force2"},{"t":"line","p":[600,215,610,225],"c":"ax","w":2.4},{"t":"line","p":[600,225,610,215],"c":"ax","w":2.4},{"t":"circle","p":[630,80,8],"c":"force4"},{"t":"circle","p":[630,80,2.5],"c":"ax"},{"t":"circle","p":[630,220,8],"c":"force2"},{"t":"line","p":[625,215,635,225],"c":"ax","w":2.4},{"t":"line","p":[625,225,635,215],"c":"ax","w":2.4},{"t":"arrow","p":[120,115,650,115],"c":"force","w":1.8,"head":8},{"t":"arrow","p":[120,140,650,140],"c":"force","w":1.8,"head":8},{"t":"arrow","p":[120,165,650,165],"c":"force","w":1.8,"head":8},{"t":"arrow","p":[120,190,650,190],"c":"force","w":1.8,"head":8},{"t":"poly","pts":[[300,150],[450,150],[450,260],[300,260]],"close":true,"c":"accent","w":1.8,"dash":true},{"t":"text","p":[375,278],"s":"Amperian path, side h","c":"accent","size":10},{"t":"text","p":[660,158],"s":"B = μ₀nI","c":"force","size":12,"a":"start"},{"t":"text","p":[110,84],"s":"I out","c":"force4","size":10,"a":"end"},{"t":"text","p":[110,224],"s":"I in","c":"force2","size":10,"a":"end"}]}
---
Solenoid in section. The currents come out of the page in the upper turns and go into it in the lower ones; the internal field is uniform and parallel to the axis, the external one almost zero. The dashed rectangular Amperian path has a side of length $h$ inside and embraces $nh$ turns.
:::

## The tube is short {#corto}

With the reference magnetometer Edoardo measures the field at the centre of the solenoid with a tenth of an ampere and finds about 60 microteslas, a little less than the 63 predicted. Sigrun explains the difference to him. The formula $\mu_0 nI$ holds for an infinitely long solenoid; for a solenoid of length $L$ and diameter $D$ the field at the centre is

$$B = \mu_0 nI\,\frac{L}{\sqrt{L^2 + D^2}},$$

and with two metres of length and sixty centimetres of diameter the factor is about 0.96. At the ends the field goes down to half of the central value, because half of the turns are missing on one side. This is why the magnetometer has to be tested in the central region of the tube, where the field stays uniform to within a few thousandths, and the current to cancel the planet has to be adjusted by measurement, without trusting the calculation alone.

## The cable that does not disturb {#coassiale}

The magnetometer is connected to the electronics by a coaxial cable: a central conductor surrounded by a metal tube, which brings back the same current. Sigrun asks Edoardo what field the cable produces outside the tube. A circle around the cable embraces the outgoing current and the return current, equal and opposite, and the circulation is zero; by symmetry the field is zero at every point of the circle. The external field of the coaxial cable is therefore zero, and the magnetometer can stand a few centimetres from it.

## The toroid {#toroide}

If the solenoid is bent until it closes on itself, in the shape of a doughnut, we obtain a **toroid**. A circle of radius $r$ inside the doughnut embraces all the $N$ turns, and Ampère’s law gives

$$B = \frac{\mu_0 N I}{2\pi r}.$$

Outside the doughnut the circles embrace currents that go in and come out in equal number, and the field is zero. The toroid confines the field within itself, and this is why the cores of precision transformers and of current sensors are often ring-shaped. Experimental fusion reactors of the tokamak type, such as ITER, under construction in France, use large coils arranged in a toroid to produce a field of several teslas that keeps the plasma away from the walls.

## Summary {#riassunto}

Two parallel conductors carrying currents exert on each other the force $\mu_0 I_1 I_2 L/(2\pi d)$, attractive for currents in the same direction and repulsive for opposite currents; until 2019 it defined the ampere. Ampère’s law, $\oint\vec B\cdot d\vec s = \mu_0 I_{\rm conc}$, holds for every closed line and, with symmetry, gives the field of a wire, $\mu_0 I/(2\pi r)$, the field inside a bar, which grows linearly from the centre, the uniform field of a solenoid, $\mu_0 nI$, and the confined field of a toroid, $\mu_0 NI/(2\pi r)$.

## Check questions {#controllo}

::: esercizio The busbars of the panel [base]
Two bars 10 cm apart carry 1000 A in opposite directions. What force do they exert on each other per metre of length, and in which direction?
>>> soluzione
$F/L = \mu_0 I^2/(2\pi d) = 2\times10^{-7}\times10^{6}/0.10 = 2.0$ N/m, repulsive because the currents are opposite.
:::

::: esercizio The field of the bar [medio]
A cylindrical bar of 1.0 cm radius carries 1000 A spread uniformly. What is the field 0.5 cm from the axis, on the surface and at 5.0 cm?
>>> soluzione
At 0.5 cm $B = \mu_0 Ir/(2\pi a^2) = 2\times10^{-7}\times1000\times0.005/10^{-4} = 1.0\times10^{-2}$ T; on the surface $2\times10^{-7}\times1000/0.010 = 2.0\times10^{-2}$ T; at 5.0 cm $4.0\times10^{-3}$ T.
:::

::: esercizio Zero field in the tube [avanzato]
The planet’s field, 51 µT, is inclined at 59° to the horizontal. If by mistake the solenoid is left horizontal, aligned with the horizontal component of the field, what field remains at the centre with the current adjusted to cancel that component?
>>> soluzione
The horizontal component is $51\cos59° \approx 26$ µT and is cancelled; there remains the vertical component, perpendicular to the axis, $51\sin59° \approx 44$ µT, which the solenoid does not touch.
:::
