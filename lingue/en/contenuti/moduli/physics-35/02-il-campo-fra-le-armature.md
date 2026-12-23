---
id: m02
titolo: The field between the plates
sottotitolo: Laboratory chapter in the weather station, where a small coil placed between the plates of a capacitor measures a magnetic field produced without any current of charges, to understand Maxwell’s displacement current, write the four equations of the field and derive the speed of light from laboratory constants
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: displacement current; Maxwell's equations; speed of light from the constants
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, paragraphs “Induced magnetic fields and displacement current” and “Maxwell’s equations”; for the history, the measurement by Weber and Kohlrausch of 1855-1856 and Maxwell’s memoir of 1865
---
## A laboratory among the anemometers {#stazione}

The Rapa weather station stands on a ridge north of {{colonia}}, among poles laden with anemometers, shielded thermometers and dust traps. Iolanda Brivio, the meteorologist who runs it, measures the wind, the pressure, the dust raised by the storms and also the electric field of the air, which during sand whirls grows a great deal because the grains become charged as they rub together. In the instrument room, heated and pressurised, there is an electronics bench with signal generators, amplifiers and an oscilloscope, and Amparo Carrasco has asked to borrow it for an afternoon.

She wants to show Gioele Albertini a magnetic field that arises without any current of charges. On the bench she has assembled a capacitor made of two aluminium discs 10 centimetres in radius, 2 centimetres apart and kept parallel by three plastic spacers. Between the discs, near the edge, she has slipped a flat coil of two hundred very thin turns, with a cross-section of one square centimetre, connected to an amplifier. Before switching on the generator, Amparo asks Gioele to predict what the coil will measure.

## The problem of the capacitor {#problema}

Ampère’s law, which the class has already studied, ties the magnetic field around a closed line to the current that crosses a surface bounded by that line:

$$\oint\vec B\cdot d\vec s=\mu_0\,i_{\rm conc}.$$

Gioele imagines a circle around the wire that brings current to the capacitor. A flat surface stretched over that circle is crossed by the wire, and the linked current is $i$. Amparo asks him to deform the surface, like a soap bubble pulled to one side, until it passes between the two discs without touching the wire. The edge is still the same, and therefore so is the field along the circle; yet between the discs no charge crosses the surface, and the linked current is zero. The law, as it is written, gives two different answers for the same line.

James Clerk Maxwell met this difficulty around 1861 and solved it by observing that between the plates something really does change. While the capacitor is charging, the electric field between the discs grows, and with it its flux.

## The displacement current {#spostamento}

Maxwell added to Ampère’s law a term proportional to the rate of change of the electric flux, which he named the **displacement current**:

$$i_s=\varepsilon_0\,\frac{d\Phi_E}{dt}.$$

The name is historical, and Amparo warns Gioele to take it as a label: between the plates no charge is displaced, and the displacement current is a changing electric field. The completed law becomes

$$\oint\vec B\cdot d\vec s=\mu_0\,i+\mu_0\varepsilon_0\,\frac{d\Phi_E}{dt}.$$

For a parallel-plate capacitor the calculation is short. With a charge $q$ on plates of area $A$, the field between the discs is $q/(\varepsilon_0A)$ and its flux $q/\varepsilon_0$. The displacement current is therefore $dq/dt$, that is exactly the current $i$ that flows in the wire. The flat surface is crossed by the conduction current, the deformed one by the displacement current, and the two give the same result. Ampère’s law is consistent again.

::: figura libro-spostamento
{"w":760,"h":290,"items":[{"t":"line","p":[40,150,300,150],"c":"body","w":4},{"t":"line","p":[460,150,720,150],"c":"body","w":4},{"t":"rect","p":[300,60,14,180],"c":"force4","r":2},{"t":"rect","p":[446,60,14,180],"c":"force2","r":2},{"t":"arrow","p":[120,150,220,150],"c":"force","w":2.6,"head":9},{"t":"text","p":[170,138],"s":"i","c":"force","size":13},{"t":"arrow","p":[560,150,660,150],"c":"force","w":2.6,"head":9},{"t":"text","p":[610,138],"s":"i","c":"force","size":13},{"t":"arrow","p":[318,85,442,85],"c":"muted","w":1.4,"head":7},{"t":"arrow","p":[318,115,442,115],"c":"muted","w":1.4,"head":7},{"t":"arrow","p":[318,185,442,185],"c":"muted","w":1.4,"head":7},{"t":"arrow","p":[318,215,442,215],"c":"muted","w":1.4,"head":7},{"t":"text","p":[380,52],"s":"E grows","c":"muted","size":11},{"t":"poly","pts":[[402,150],[401.9,156.3],[401.5,162.5],[400.9,168.5],[400.1,174.4],[399.1,180],[397.8,185.3],[396.3,190.1],[394.7,194.6],[392.9,198.5],[391,202],[388.9,204.8],[386.8,207.1],[384.6,208.7],[382.3,209.7],[380,210],[377.7,209.7],[375.4,208.7],[373.2,207.1],[371.1,204.8],[369,202],[367.1,198.5],[365.3,194.6],[363.7,190.1],[362.2,185.3],[360.9,180],[359.9,174.4],[359.1,168.5],[358.5,162.5],[358.1,156.3],[358,150],[358.1,143.7],[358.5,137.5],[359.1,131.5],[359.9,125.6],[360.9,120],[362.2,114.7],[363.7,109.9],[365.3,105.4],[367.1,101.5],[369,98],[371.1,95.2],[373.2,92.9],[375.4,91.3],[377.7,90.3],[380,90],[382.3,90.3],[384.6,91.3],[386.8,92.9],[388.9,95.2],[391,98],[392.9,101.5],[394.7,105.4],[396.3,109.9],[397.8,114.7],[399.1,120],[400.1,125.6],[400.9,131.5],[401.5,137.5],[401.9,143.7],[402,150]],"c":"accent","w":1.8},{"t":"poly","pts":[[414,150],[413.8,159.6],[413.3,169.1],[412.3,178.4],[411.1,187.4],[409.4,196],[407.5,204.1],[405.3,211.6],[402.8,218.4],[400,224.4],[397,229.7],[393.8,234],[390.5,237.5],[387.1,240],[383.6,241.5],[380,242],[376.4,241.5],[372.9,240],[369.5,237.5],[366.2,234],[363,229.7],[360,224.4],[357.2,218.4],[354.7,211.6],[352.5,204.1],[350.6,196],[348.9,187.4],[347.7,178.4],[346.7,169.1],[346.2,159.6],[346,150],[346.2,140.4],[346.7,130.9],[347.7,121.6],[348.9,112.6],[350.6,104],[352.5,95.9],[354.7,88.4],[357.2,81.6],[360,75.6],[363,70.3],[366.2,66],[369.5,62.5],[372.9,60],[376.4,58.5],[380,58],[383.6,58.5],[387.1,60],[390.5,62.5],[393.8,66],[397,70.3],[400,75.6],[402.8,81.6],[405.3,88.4],[407.5,95.9],[409.4,104],[411.1,112.6],[412.3,121.6],[413.3,130.9],[413.8,140.4],[414,150]],"c":"accent","w":1.8},{"t":"poly","pts":[[184,150],[183.9,154.2],[183.7,158.3],[183.3,162.4],[182.8,166.3],[182.1,170],[181.3,173.5],[180.4,176.8],[179.4,179.7],[178.2,182.4],[177,184.6],[175.7,186.5],[174.3,188],[172.9,189.1],[171.5,189.8],[170,190],[168.5,189.8],[167.1,189.1],[165.7,188],[164.3,186.5],[163,184.6],[161.8,182.4],[160.6,179.7],[159.6,176.8],[158.7,173.5],[157.9,170],[157.2,166.3],[156.7,162.4],[156.3,158.3],[156.1,154.2],[156,150],[156.1,145.8],[156.3,141.7],[156.7,137.6],[157.2,133.7],[157.9,130],[158.7,126.5],[159.6,123.2],[160.6,120.3],[161.8,117.6],[163,115.4],[164.3,113.5],[165.7,112],[167.1,110.9],[168.5,110.2],[170,110],[171.5,110.2],[172.9,110.9],[174.3,112],[175.7,113.5],[177,115.4],[178.2,117.6],[179.4,120.3],[180.4,123.2],[181.3,126.5],[182.1,130],[182.8,133.7],[183.3,137.6],[183.7,141.7],[183.9,145.8],[184,150]],"c":"accent","w":1.6},{"t":"poly","pts":[[624,150],[623.9,154.2],[623.7,158.3],[623.3,162.4],[622.8,166.3],[622.1,170],[621.3,173.5],[620.4,176.8],[619.4,179.7],[618.2,182.4],[617,184.6],[615.7,186.5],[614.3,188],[612.9,189.1],[611.5,189.8],[610,190],[608.5,189.8],[607.1,189.1],[605.7,188],[604.3,186.5],[603,184.6],[601.8,182.4],[600.6,179.7],[599.6,176.8],[598.7,173.5],[597.9,170],[597.2,166.3],[596.7,162.4],[596.3,158.3],[596.1,154.2],[596,150],[596.1,145.8],[596.3,141.7],[596.7,137.6],[597.2,133.7],[597.9,130],[598.7,126.5],[599.6,123.2],[600.6,120.3],[601.8,117.6],[603,115.4],[604.3,113.5],[605.7,112],[607.1,110.9],[608.5,110.2],[610,110],[611.5,110.2],[612.9,110.9],[614.3,112],[615.7,113.5],[617,115.4],[618.2,117.6],[619.4,120.3],[620.4,123.2],[621.3,126.5],[622.1,130],[622.8,133.7],[623.3,137.6],[623.7,141.7],[623.9,145.8],[624,150]],"c":"accent","w":1.6},{"t":"text","p":[380,272],"s":"magnetic field induced by the displacement current","c":"accent","size":10}]}
---
Parallel-plate capacitor being charged. The conduction current $i$ flows in the wires; between the plates the electric field grows, and the displacement current $\varepsilon_0\,d\Phi_E/dt$, equal to $i$, produces circular magnetic field lines like those around the wires.
:::

## The field between the plates {#campo}

Between the discs the displacement current is spread uniformly over the area, and produces circular magnetic field lines around the axis, like those around a wire. Applying the completed Ampère’s law to a circle of radius $r$ smaller than the radius $R$ of the discs, the linked current is the fraction $r^2/R^2$ of the total current, and the field is

$$B=\frac{\mu_0\,i\,r}{2\pi R^2}.$$

It grows in proportion to the distance from the axis and at the edge reaches $\mu_0i/(2\pi R)$, the same value it would have at that distance from a wire carrying the current $i$. Outside the discs it decreases as $1/r$.

The field is extremely weak. With a current of one ampere and discs 5 centimetres in radius, it is about 2.4 microtesla at 3 centimetres from the axis. On Earth, where the planet’s field is about fifty, this field would have to be looked for under a background twenty times larger. On the planet of {{colonia}} the background is much weaker, but Amparo still prefers another trick.

## The measurement {#misura}

The trick is to make the field change. Amparo connects the capacitor to a generator that applies an alternating voltage of 200 volts in amplitude at 1 megahertz. The capacitance of the discs is about 14 picofarads, and in the wire flows an alternating current of about 17.5 milliamperes in amplitude. Between the discs the displacement current has the same amplitude, and at 8 centimetres from the axis the magnetic field oscillates with an amplitude of about 28 nanotesla.

Such a small field, if it were constant, would be almost impossible to measure with a coil. A field that oscillates a million times a second, by contrast, induces in the coil an electromotive force proportional to its rate of change: for two hundred turns of one square centimetre the expected amplitude is about 3.5 millivolts. The amplifier, set to listen only to that frequency, ignores the static field of the rocks and the disturbances of the power grid. The oscilloscope shows a sine wave of 3.4 millivolts. Gioele turns the coil by a quarter of a circle, with its axis in the radial direction, and the signal almost disappears, as predicted for circular field lines around the axis. Then he moves it outside the discs, to 16 centimetres from the axis, and the signal drops to about 2.7 millivolts, as predicted for a field that decreases with distance.

The field measured is produced by a changing electric field. It is the first half of a symmetry that Maxwell had sensed: a varying magnetic field generates an electric field, by Faraday’s law, and a varying electric field generates a magnetic field.

Before changing subject, Gioele asks whether the air of the station disturbed the measurement. Amparo answers that between the plates there is the air of the instrument room, at the pressure of a city on Earth, and that its dielectric constant exceeds that of vacuum by a few ten-thousandths. The capacitance of the discs and the displacement current change by the same small fraction, far below the uncertainty of the coil. With a solid insulator, such as a sheet of plastic, Maxwell’s term would have to be multiplied by the dielectric constant of the material, and the magnetic field between the plates, for the same voltage, would grow in the same proportion together with the current in the wires.

## The four equations {#equazioni}

With Maxwell’s term the laws of the field are summed up in four **Maxwell’s equations**, valid for any distribution of charges and currents:

$$\begin{aligned}\oint\vec E\cdot d\vec A&=\frac{q_{\rm int}}{\varepsilon_0},\\ \oint\vec B\cdot d\vec A&=0,\\ \oint\vec E\cdot d\vec s&=-\frac{d\Phi_B}{dt},\\ \oint\vec B\cdot d\vec s&=\mu_0\varepsilon_0\frac{d\Phi_E}{dt}+\mu_0i.\end{aligned}$$

The first is Gauss’s law: charges are the sources of the electric field. The second is Gauss’s law for magnetism: the magnetic field has no point sources. The third is Faraday’s law, the fourth the completed Ampère’s law. Gioele notices that in empty space, with no charges and no currents, the equations become almost symmetrical: a changing magnetic flux makes the electric field circulate, a changing electric flux makes the magnetic field circulate, and the two fields can feed each other far from any source.

## Light from the constants {#luce}

Combining the equations in vacuum one obtains, for each field, a wave equation. The waves travel at the speed

$$c=\frac1{\sqrt{\mu_0\varepsilon_0}},$$

and with the present values of the constants, $\mu_0\approx1.2566\times10^{-6}$ T·m/A and $\varepsilon_0\approx8.854\times10^{-12}$ F/m, the calculation gives about $2.998\times10^8$ metres per second.

The two constants had been measured with capacitors, coils and galvanometers, without any reference to light. In 1855 and 1856, in Göttingen, Wilhelm Weber and Rudolf Kohlrausch had discharged a Leyden jar through a galvanometer and compared two ways of measuring the same charge, one electrostatic and one magnetic. The ratio between the two units had the dimensions of a speed and was about $3.1\times10^8$ metres per second. The measurements of the speed of light available at the time gave similar numbers: Hippolyte Fizeau, in 1849, had found a little over 310,000 kilometres per second, and Léon Foucault, in 1862, about 298,000. In 1865 Maxwell presented his complete theory and wrote that light must be an electromagnetic wave. Twenty-two years later Heinrich Hertz produced and detected in the laboratory waves a few metres long, with the predicted properties.

Today the relation is turned round. Since 1983 the speed of light has had an exact value by definition, 299,792,458 metres per second, and since 2019 the constant $\mu_0$ has been a measured quantity, from which $\varepsilon_0$ is derived through $c$. Before the capacitor is taken apart, Iolanda points out that the signals of her weather probes reach the station in just this way, as radio waves travelling at the speed calculated from the constants of a capacitor and a coil.

## Summary {#riassunto}

Ampère’s law, applied to a charging capacitor, gives different results for different surfaces with the same edge. Maxwell completed it with the displacement current $\varepsilon_0\,d\Phi_E/dt$, which between the plates of a parallel-plate capacitor is equal to the current in the wires and produces a circular magnetic field, proportional to the distance from the axis up to the edge. A coil between the plates, with a high-frequency alternating voltage, measures that field and confirms its shape. Maxwell’s four equations sum up electromagnetism; in vacuum they predict waves that travel at $1/\sqrt{\mu_0\varepsilon_0}$, the speed of light, already suggested by the measurement of Weber and Kohlrausch.

## Check questions {#controllo}

::: esercizio The field of the book [base]
A capacitor with circular plates 5.0 cm in radius is charged with a current of 1.0 A. What is the magnetic field between the plates 3.0 cm from the axis?
>>> soluzione
$B=\mu_0ir/(2\pi R^2)=2\times10^{-7}\times1.0\times0.030/0.0025\approx2.4\times10^{-6}$ T, that is 2.4 μT.
:::

::: esercizio The growing field [medio]
Between two plates of 0.020 m² the electric field grows by $1.0\times10^{12}$ V/m every second. What is the displacement current?
>>> soluzione
$i_s=\varepsilon_0A\,dE/dt=8.85\times10^{-12}\times0.020\times1.0\times10^{12}\approx0.18$ A.
:::

::: esercizio The constants of Göttingen [avanzato]
Work out $1/\sqrt{\mu_0\varepsilon_0}$ with $\mu_0=1.2566\times10^{-6}$ T·m/A and $\varepsilon_0=8.854\times10^{-12}$ F/m, and say by what percentage the value of Weber and Kohlrausch, $3.107\times10^8$ m/s, exceeds the result.
>>> soluzione
$\mu_0\varepsilon_0\approx1.1126\times10^{-17}$ s²/m², and $c\approx2.998\times10^8$ m/s. The ratio $3.107/2.998\approx1.036$: the historical value is about 3.6% higher.
:::
