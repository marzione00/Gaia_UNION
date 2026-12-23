---
id: m03
titolo: Surface, volume and diffusion
sottotitolo: Why cells are small
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: surface-to-volume ratio; diffusion; Fick's law; size limit; shapes that increase the surface; compartmentalisation
fonti: A. Fick, Über Diffusion, Annalen der Physik 170 (1855) 59-86; H. C. Berg, Random Walks in Biology, Princeton University Press, 1993, chapters 1 and 2; S. Vogel, Life in Moving Fluids, 2nd edition, Princeton University Press, 1994, chapter 5; N. A. Campbell, J. B. Reece, Biology, 12th edition, Pearson, 2021, chapters 6 and 7; Book of the galaxy, chapter “Cells, scale and surface”, sections “Surface and volume” and “Diffusion: why cells are small”
c-co2p: 100*co2
---

## The problem of supply {#rifornimento}

A cell consumes substances in proportion to its own volume, because the reactions happen everywhere in the cytoplasm.

A cell is supplied through its own surface, because that is where substances enter.

The volume grows with the cube of the linear dimension, the surface with the square. When the radius is doubled, the consumption is multiplied by eight and the capacity for supply by four.

The ratio of surface to volume is therefore the critical quantity, and for a sphere it is

$$\frac{S}{V} = \frac{4\pi r^2}{\frac{4}{3}\pi r^3} = \frac{3}{r} ,$$

that is, it falls in inverse proportion to the radius.

## The numbers {#numeri}

The table gives the ratio for spheres of increasing radius, with the characteristic diffusion time that the module calculates further on.

| Radius | Surface (μm²) | Volume (μm³) | S/V (μm⁻¹) | Diffusion time |
|---|---|---|---|---|
| 0.25 μm | 0.79 | 0.065 | 12 | 5.0 μs |
| 1 μm | 12.6 | 4.19 | 3.0 | 79 μs |
| 5 μm | 314 | 524 | 0.60 | 2.0 ms |
| 25 μm | 7 850 | 65,400 | 0.12 | 50 ms |
| 100 μm | 1.26×10⁵ | 4.19×10⁶ | 0.030 | 0.79 s |
| 1 mm | 1.26×10⁷ | 4.19×10⁹ | 0.0030 | 79 s |
| 1 cm | 1.26×10⁹ | 4.19×10¹² | 0.00030 | 2.2 hours |

The last column grows with the square of the dimension, because diffusion is a random-walk process, and this is the deep reason for the limit.

## Fick’s law {#fick}

The flux of a substance due to diffusion is proportional to the concentration gradient:

$$J = -D\frac{\mathrm{d}c}{\mathrm{d}x} ,$$

with $D$ the diffusion coefficient, which for oxygen in water at twenty-five degrees is $2.1\times10^{-9}$ square metres per second, and for an average protein about a hundred times less.

From the law descends the relation between time and distance covered:

$$\langle x^2 \rangle = 2Dt \quad \text{in one dimension}, \qquad \langle r^2 \rangle = 6Dt \quad \text{in three}.$$

The time needed to cover a distance therefore grows with the square of the distance:

$$t = \frac{r^2}{6D} .$$

The result is counterintuitive and decisive. Covering one micrometre costs 79 microseconds; covering a hundred costs ten thousand times as much, that is, 0.79 seconds; covering a centimetre costs more than two hours.

## The critical radius {#critico}

The condition for a spherical cell to be able to supply itself by diffusion alone is that the consumption does not exceed the supply.

Calling $M$ the consumption per unit of volume and $c_0$ the external concentration, the solution of the diffusion equation in the steady state gives the concentration at the centre:

$$c(0) = c_0 - \frac{M r^2}{6D} .$$

The cell stays supplied as long as $c(0) > 0$, that is, as long as

$$r < \sqrt{\frac{6Dc_0}{M}} .$$

The relation is called Krogh’s critical radius, and the module on the proof obtains it in full.

With the values for oxygen in a tissue at rest, $D = 2.1\times10^{-9}$ square metres per second, $c_0 = 0.20$ moles per cubic metre and $M = 0.010$ moles per cubic metre per second, the critical radius is 0.50 millimetres.

The value explains why organisms thicker than a millimetre have a circulatory system, and why those that lack one, such as flatworms, stay thin.

## Why cells lie below the limit {#sotto}

The critical radius of half a millimetre seems generous compared with the five or ten micrometres of a typical cell, and the discrepancy has three explanations.

**The consumption of a cell is concentrated.** The value used above is the average for a tissue, in which much of the volume is inert matrix. Inside an active cell the consumption per unit of volume is a hundred times greater, that is, 1.0 mole per cubic metre per second, and the critical radius falls to 50 micrometres.

**Oxygen is not enough.** A cell has to let nutrients in, let waste products out, and distribute large molecules internally, whose diffusion coefficient is a hundred times smaller. The diffusion time for a protein in a cell of a hundred micrometres rises to about eighty seconds.

**Speed of response is needed.** A cell that responds to a signal has to do so in useful time. A diffusion time of seconds makes any quick coordination impossible.

The practical limit, therefore, is given by the most stringent of the requirements, which as a rule is the internal distribution of large molecules.

## The solutions that biology uses {#soluzioni}

Three strategies make it possible to exceed the limit, and all appear in the following modules.

**Changing shape.** A flattened or elongated cell has a surface-to-volume ratio much greater than a sphere of the same volume. A disc two micrometres thick and twenty wide has the same volume as a sphere of 5.3 micrometres in radius and a surface 2.1 times greater.

**Adding active transport.** The cytoplasm of many large cells is in motion, with flows that carry material much faster than diffusion. The phenomenon is called cytoplasmic streaming.

**Multiplying cells instead of enlarging them.** The solution of multicellular organisms, which build large structures with small cells.

| Strategy | Typical gain | Cost |
|---|---|---|
| flattening | factor of 2-10 in S/V | mechanical fragility |
| membrane protrusions | factor of 20-30 in surface | material and energy |
| cytoplasmic streaming | factor of 100 in speed | continuous energy |
| multicellularity | unlimited | coordination, specialisation |

## The sum for the photobioreactors {#reattori}

Teodora Marchetti’s department applies these relations every time it chooses a species.

The productivity of a culture, per unit volume of reactor, depends on the rate at which the cells absorb carbon dioxide, which is proportional to the total surface.

For a given concentration of biomass, the total surface is inversely proportional to the radius of the cells. Passing from cells of 5.5 micrometres to cells of 1.5, for the same biomass, the total surface is multiplied by 3.7.

The calculation explains why the department prefers *Synechococcus*, which is small, although harvesting is more difficult: small cells pass through filters, and separation requires centrifuges instead of filtration.

The final choice therefore depends on the comparison between the gain in productivity and the cost of separation, which the department does again for every species.

## The case of colonies and biofilms {#biofilm}

The model also applies to structures made up of many cells, and the commonest case in the reactors of {{colonia}} is the biofilm.

A biofilm is a layer of cells immersed in a matrix of polymers, adhering to a surface. In the reactors it forms on the walls of the tubes and reduces the transmission of light.

From the point of view of transport, a biofilm is a slab: the supply arrives from one face alone, because the other is attached to the wall.

For a slab of thickness $L$ with consumption $M$, the balance gives

$$c(x) = c_0 - \frac{M}{2D}\left(L^2 - x^2\right) ,$$

and the critical thickness, beyond which the bottom stays without substrate, is

$$L_c = \sqrt{\frac{2 D c_0}{M}} .$$

The coefficient 2 instead of 6 reflects the plane geometry, so the critical thickness turns out to be $\sqrt{3}$ times smaller than the critical radius of a sphere with the same consumption.

With the consumption of a dense culture, $M = 0.059$ moles per cubic metre per second, the critical thickness is 0.12 millimetres.

The measurements in the reactors give biofilms up to 0.8 millimetres thick, that is, almost seven times the critical thickness. The deep layers are therefore without oxygen, and the analysis confirms it: the part in contact with the glass contains anaerobic bacteria and products of fermentation.

| Depth in the biofilm | Condition | Prevalent organisms |
|---|---|---|
| 0 - 0.12 mm | oxygen present | algae and aerobic bacteria |
| 0.12 - 0.4 mm | oxygen absent, nitrate present | denitrifying bacteria |
| over 0.4 mm | oxygen and nitrate absent | fermenters and sulfate reducers |

The layering reproduces in less than a millimetre the one that in terrestrial sediments occupies decimetres, and the chapter on metabolisms will return to it.

## Why the biofilm forms all the same {#perche-biofilm}

It remains to be understood why cells build a structure in which most of them are left without oxygen.

Three reasons, measured on terrestrial biofilms.

**Protection.** The polymer matrix slows the diffusion of disinfectants, and the deep cells survive treatments that kill free ones. The resistance measured reaches a thousand times.

**Stability.** An adhering cell is not carried away by the flow, so it stays where the conditions are good.

**Cooperation.** The deep layers produce substances that the surface ones use, and vice versa, with exchanges that no isolated cell could sustain.

Saoirse Doyle’s department fights biofilms with geometry instead of with disinfectants: by increasing the speed of the flow in the tubes, the shear forces at the wall prevent the initial adhesion.

The speed needed, as measured, is 0.42 metres per second, and the cost in pumping power is 180 watts per reactor, that is, 1.4 per cent of the energy produced.

## The calculation for the tubes of the reactors {#tubi}

Saoirse Doyle’s department uses the same relations to choose the diameter of the tubes, and the sum deserves to be followed because it combines two opposite constraints.

**The first constraint is light.** In a dense culture the intensity falls exponentially with depth, according to the law of Lambert and Beer:

$$I(x) = I_0 e^{-\alpha c x} ,$$

with $\alpha$ the specific absorption coefficient, measured at 0.18 square metres per gram, and $c$ the concentration of biomass.

At 1.8 grams per litre, that is, 1.8 kilograms per cubic metre, the product $\alpha c$ is 0.324 per millimetre, so the light is halved every 2.1 millimetres and falls to one per cent at 14 millimetres.

A tube with a diameter greater than about thirty millimetres therefore has a dark core, where the cells respire instead of photosynthesising.

**The second constraint is pumping.** The pressure drop in a tube, for the same flow rate, grows with the inverse of the fourth power of the diameter, according to the law of Hagen and Poiseuille. Halving the diameter multiplies the power required by sixteen.

| Diameter (mm) | Fraction lit | Relative pumping power |
|---|---|---|
| 16 | 0.97 | 16.0 |
| 24 | 0.86 | 3.2 |
| 32 | 0.74 | 1.0 |
| 48 | 0.56 | 0.20 |
| 64 | 0.44 | 0.063 |

The balance between the two columns, weighted with the cost of the energy, has its best value at 32 millimetres, which is the one chosen.

The calculation has to be done again at every change in concentration, because the fraction lit depends on it: at 3.0 grams per litre the optimum falls to 22 millimetres.

## Why the colony does not use open ponds {#vasche}

On the Earth most of the production of microalgae happens in shallow open ponds, which cost much less than tubes.

On {{pianeta}} the choice is impossible for three reasons, and it is worth listing them because they show how environmental constraints enter into the geometry.

**The pressure.** At {{pBar|3}} bars the water would evaporate rapidly from a free surface, and recovering the vapour would cost more than the saving on the structure.

**The carbon dioxide.** An open system exchanges gases with the atmosphere, which here is {{co2p|1}} per cent carbon dioxide. The partial pressure, almost two hundred times the terrestrial one, would acidify the water of the pond beyond what many algae tolerate.

**Contamination.** An open pond gathers dust, which the previous module has shown to be of the same size as cells.

The third reason is the one that decided, because the dust of this planet contains perchlorates, toxic to algae at concentrations of a few hundred parts per million.

## Questions {#esercizi}

::: esercizio The ratio for a sphere [base]
Why is the ratio of surface to volume of a sphere 3/r?
>>> soluzione
Because the surface is $4\pi r^2$ and the volume $\frac{4}{3}\pi r^3$, so the ratio is $3/r$, inversely proportional to the radius.
:::

::: esercizio The diffusion time [medio]
How long does oxygen take to diffuse over 100 μm in water, with $D = 2.1\times10^{-9}$ m²/s?
>>> soluzione
$t = r^2/(6D) = (10^{-4})^2/(6 \times 2.1\times10^{-9}) = 10^{-8}/1.26\times10^{-8} = 0.79$ seconds.
:::

::: esercizio The critical radius [avanzato]
Calculate the critical radius for a tissue at rest, with $D = 2.1\times10^{-9}$ m²/s, $c_0 = 0.20$ mol/m³ and $M = 0.010$ mol/(m³·s), and then for an active cell with $M = 1.0$.
>>> soluzione
In the first case $r = \sqrt{6 \times 2.1\times10^{-9} \times 0.20/0.010} = \sqrt{2.52\times10^{-7}} = 5.0\times10^{-4}$ metres, that is, half a millimetre. In the second, with a consumption a hundred times greater, the radius is reduced ten times, to 50 micrometres.
:::

::: esercizio The disc and the sphere [avanzato]
Compare the surface of a disc 2 μm thick and 20 μm wide with that of a sphere of equal volume.
>>> soluzione
The volume of the disc is $\pi \times 10^2 \times 2 = 628$ μm³; the sphere of equal volume has radius $r = (3 \times 628/(4\pi))^{1/3} = 5.31$ μm and surface $4\pi r^2 = 355$ μm². The disc has surface $2\pi r^2 + 2\pi r h = 628 + 126 = 754$ μm², that is, 2.1 times as much.
:::
