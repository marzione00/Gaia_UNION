---
id: m10
titolo: The belt generator
sottotitolo: Instrument studied on an old Van de Graaff generator found among the equipment of the first expedition, on the belt that carries charge inside a hollow sphere, on the limit that the dielectric strength of the air sets to its potential and on the tank of compressed gas that turned a laboratory toy into a particle accelerator
tipo: strumento
livello: applica
minuti: 35
luogo: minore:attrezzatura
concetti: conductors in equilibrium and the power of points; capacity; dielectric strength and discharge in gases; potential of point charges; electronvolt; energy of the capacitor
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraphs “Potential, conductors, capacitance and dielectrics” and “The electronvolt”; for the history of pressurised generators, the biographical memoir of R. G. Herb of the National Academy of Sciences (1997) and R. G. Herb, “The Pelletron accelerator”, Particle Accelerator Conference (1971)
---
## The crate under the sand {#cassa}

A sandstorm has uncovered, a short way from the camp of the first expedition, an aluminium crate that had been buried for years. Inside, wrapped in insulating sheets, there is an apparatus as tall as a child: a column of transparent plastic with a motor at its base and, on top, a sphere of polished steel thirty centimetres in diameter. Rodrigo Albornoz recognises it at once: it is a Van de Graaff generator, the machine that in every school laboratory makes the hair of anyone who touches the sphere stand on end. The first expedition used it to test the insulators of its instruments.

## How it works {#funzionamento}

Inside the column runs a rubber belt, stretched between two rollers, one at the bottom, turned by the motor, and one at the top, inside the sphere. Near the lower roller a comb of metal points is connected to a supply of a few thousand volts. The points concentrate the field, the air around them is ionised by the corona effect, and the ions settle on the passing belt: the belt goes up charged. At the top, inside the sphere, a second comb connected to the sphere itself collects the charge from the belt, which comes back down discharged.

The delicate point is precisely this last passage. The sphere becomes more and more charged, and its potential grows: how can the belt go on delivering charge to it, if every new charge must be brought to an ever higher potential? The answer lies in the shape of the sphere. Inside a hollow conductor in equilibrium the field due to the charges of the sphere is zero, whatever charge it carries, because the charges arrange themselves on the outer surface. The inner comb, connected to the sphere, feels only the field of the charges on the belt, which are very close to its points: that strong field ionises the air between the points and the belt, the charge passes to the comb and from there moves at once to the outer surface of the sphere. The work needed is done by the motor, which must push the charged belt upwards against the repulsion of the sphere while the belt climbs along the column.

## The limit of the potential {#limite}

The sphere, of radius $R$, has the capacitance of an isolated conductor, $C = 4\pi\varepsilon_0 R$, and with a charge $Q$ it reaches the potential $V = Q/C$. At its surface the field is

$$E = \frac{V}{R}.$$

When $E$ reaches the dielectric strength of the air, the air near the sphere becomes a conductor and the charge leaks away, silently by the corona effect or with a spark towards the nearest object. The maximum potential is therefore

$$V_{\max} = E_{\text{breakdown}}\,R.$$

With 3 MV/m and a radius of 15 centimetres, in the air of Earth we would reach 450,000 volts. School machines of that size usually stop at a few hundred thousand volts, because the sphere has scratches and welds that concentrate the field and the air is never perfectly dry. To raise the potential the sphere must be enlarged, or else surrounded with a better insulator.

## How much charge, how much energy {#carica}

At the maximum voltage the sphere carries $Q = CV \approx 1.7 \times 10^{-11}\ \text{F} \cdot 4.5 \times 10^5\ \text{V} \approx 7.5$ µC and contains an energy $\frac12CV^2$ of a little less than two joules. The spark that jumps to a finger is painful but harmless, because the energy is small: hundreds of thousands of volts, with a few joules, do less damage than a few hundred volts on a large capacitor.

The current that the belt carries is also limited by the dielectric strength of the air. The surface charge that the belt can carry without the surrounding air breaking down is of the order of $\varepsilon_0 E_{\text{breakdown}} \approx 2.7 \times 10^{-5}$ C/m². A belt five centimetres wide running at ten metres per second then carries at most

$$I \approx 2.7 \times 10^{-5} \cdot 0.05 \cdot 10\ \text{A} \approx 13\ \mu\text{A},$$

a few tens of microamperes at the very most, as in real machines. With this current the sphere would reach its maximum voltage in less than a second; in practice it takes a few seconds, because part of the charge leaks away along the column and into the air.

## Van de Graaff’s machine {#storia}

Robert J. Van de Graaff began working on the belt generator at Princeton in the autumn of 1929, and in 1931 he presented to the American Physical Society a machine with two spheres, one positive and one negative, between which he measured a million and a half volts. The aim was to accelerate particles: a proton that crosses a potential difference of a million volts acquires an energy of a million electronvolts, one MeV, enough to cause nuclear reactions in light nuclei.

The limit was always the same: the air around the sphere. To overcome it one had to build enormous spheres, or change the insulator. In 1933 Raymond Herb, at the University of Wisconsin, tried the second road. He enclosed the generator in a steel tank full of compressed air, and obtained with a compact machine voltages that in the open air would have needed spheres of several metres. In 1940 Herb’s group had an accelerator of 4.5 MeV. Later the tanks were filled with even more insulating gases, such as sulphur hexafluoride, and in the machines Herb built in the 1960s the belt was replaced by a chain of small metal cylinders joined by insulating links. The largest machines, enclosed in tanks as tall as buildings, have exceeded twenty million volts.

## The generator on the planet {#pianeta}

Rodrigo and Elisa reassemble the generator in the colony’s workshop, where the air is at one bar, and obtain sparks of about ten centimetres. Then they take it out, to the pressurised test chamber with the air of the planet at {{pBar|1}} bar. The dense air does for them what Herb’s tank did in Wisconsin: the sparks become rare and the potential of the sphere climbs much higher before the air gives way. On {{pianeta}} every electrostatic generator works, with no need of tanks, inside a pressurised insulator.

## Summary {#riassunto}

In the Van de Graaff generator an insulating belt carries inside a hollow sphere the charge deposited by a comb of points; since the field inside a hollow conductor is zero, the sphere goes on receiving charge even at high potential, and the work needed is supplied by the motor. The maximum potential is the product of the dielectric strength of the insulator and the radius of the sphere, and the current is a few tens of microamperes. By enclosing the generator in a tank of compressed gas, Herb obtained voltages of millions of volts with compact machines, used for decades as particle accelerators.

## Check questions {#controllo}

::: esercizio The larger sphere [base]
What maximum potential does a sphere 50 cm in radius reach in the air of Earth, with a dielectric strength of 3 MV/m?
>>> soluzione
$V_{\max} = 3 \times 10^6 \cdot 0.50 = 1.5 \times 10^6$ V.
:::

::: esercizio The accelerated protons [base]
What energy does a proton accelerated by a 4.5 MV generator acquire, in electronvolts and in joules?
>>> soluzione
4.5 MeV, that is $4.5 \times 10^6 \cdot 1.602 \times 10^{-19} \approx 7.2 \times 10^{-13}$ J.
:::

::: esercizio The tank [medio]
If the gas of a tank withstands a field six times as great as air, what radius should a sphere in the open air have to reach the same potential as a sphere of 0.5 m in the tank?
>>> soluzione
$V_{\max} = ER$: for the same potential the radius must be six times as large, 3 m.
:::
