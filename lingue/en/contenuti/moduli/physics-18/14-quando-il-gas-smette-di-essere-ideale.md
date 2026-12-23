---
id: m14
titolo: When the gas stops being ideal
sottotitolo: Limits of the model, discussed in front of a cylinder of liquid carbon dioxide abandoned in the camp of the first expedition, with the isotherms of Thomas Andrews, the van der Waals equation, the critical point, the frosting of the planet’s air and the thermal wavelength that marks the boundary between classical gas and quantum gas
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: real gases; classical limit; ideal gas equation; equipartition of energy; Maxwell-Boltzmann distribution
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Kinetic theory of gases”; T. Andrews, “On the continuity of the gaseous and liquid states of matter”, Philosophical Transactions of the Royal Society 159 (1869); J. D. van der Waals, “Over de continuïteit van den gas- en vloeistoftoestand”, doctoral thesis, Leiden 1873
c-rid: 57.3e5*0.044/(8.314*293)
c-Z: abs(4.27e-5-0.364/(8.314*T))*pPa/(8.314*T)*1e4
c-tfr: 1/(1/194.7+ln(101.3/(pPa/1000))*8.314/25200)
c-tfc: 1/(1/194.7+ln(101.3/(pPa/1000))*8.314/25200)-273.15
c-lth: 6.626e-34/sqrt(2*pi*(0.044/6.022e23)*1.381e-23*T)*1e12
c-sp: (pPa/(1.381e-23*T))^(-1/3)*1e9
c-rat: round(sp*1e-9/(lth*1e-12)/10)*10
c-cub: (lth*1e-12/(sp*1e-9))^3*1e9
c-lhe: 6.626e-34/sqrt(2*pi*(0.004/6.022e23)*1.381e-23*4)*1e9
---
## The cylinder that sloshes {#bombola}

The Castrum primae expeditionis is a group of dismantled modules and of empty crates on a flat stretch near the coast, left by those who arrived on the planet before the colony. Among the crates Oluwaseun Adeyemi finds a steel cylinder marked “CO₂”, and takes it to the laboratory in the modules. The gauge reads about 57 bar, and when the cylinder is shaken a liquid can be heard sloshing inside.

Defne Kaya explains to him that inside there is liquid carbon dioxide. At 20 °C, compressed above about 57 bar, carbon dioxide becomes liquid, and in the cylinder the liquid lives side by side with its vapour. Oluwaseun tries to use the ideal gas equation for the vapour: at 57.3 bar and 293 K, the density ought to be about {{rid|0}} kg/m³. For the saturated vapour, at that temperature, the tables give about 194 kg/m³, almost twice as much, and for the liquid about 773. The equation that worked so well in the planet’s air is wrong here by a factor of two and does not predict the liquid at all.

## Andrews’s isotherms {#andrews}

The first to study this behaviour with care was the Irish chemist Thomas Andrews, who in 1869 published the isotherms of carbon dioxide: the curves of the pressure as a function of the volume at constant temperature. At high temperatures the curves resembled the hyperbolas of Boyle’s law. Below a certain temperature, instead, on compressing the gas a point was reached at which liquid began to form, and the pressure stayed constant until all the gas had liquefied; then it rose abruptly, because a liquid can be compressed very little.

Andrews found that the horizontal stretch became shorter as the temperature grew and disappeared around 31 °C. Above that temperature, the critical temperature, no compression separates a liquid from a gas any more: the substance passes continuously from a rarefied state to a dense one. For carbon dioxide the critical point is at 31.0 °C and 73.8 bar. Andrews gave his work a title on the continuity between the gaseous state and the liquid one, and the word continuity returned four years later in the title of a Dutch thesis.

## The van der Waals equation {#vdw}

In 1873 Johannes Diderik van der Waals defended in Leiden a doctoral thesis in which he proposed a correction to the gas equation, which won him the Nobel Prize in 1910. The corrections are two, and correspond to the two hypotheses of the model of the little balls that fail first.

The first concerns the volume of the molecules. Molecules occupy space, and the volume available for their motion is the volume of the vessel minus that of the molecules themselves: $V - nb$, where $b$ is the volume taken up by one mole of molecules. The second concerns attractions. The molecules close to the wall are held back by those inside, and strike the wall a little less hard; the pressure measured is lower than the ideal one by a term proportional to the square of the density, $a\,n^2/V^2$. The equation becomes

$$\left(p + \frac{a\,n^2}{V^2}\right)(V - nb) = nRT.$$

For carbon dioxide $a \approx 0.364$ Pa·m⁶/mol² and $b \approx 4.27 \times 10^{-5}$ m³/mol. The van der Waals equation reproduces Andrews’s isotherms qualitatively, with a critical point and a region in which gas and liquid coexist. Quantitatively it is inaccurate, and today more elaborate equations are used; its value lies in showing which pieces of physics are missing from the ideal model.

In the planet’s air the van der Waals corrections are tiny. The compressibility factor, the ratio between $pV$ and $nRT$, differs from one by about {{Z|0}} parts in ten thousand. The planet’s air is an excellent ideal gas because it is rarefied: the molecules are far apart, their own volume is negligible and the attractions count for little.

## Turning to frost {#brina}

There is a case, however, in which the planet’s air ceases to be ideal in the most clear-cut way. At a pressure of {{pBar|3}} bar, carbon dioxide passes directly from gas to solid at about {{tfr|0}} K, that is {{tfc|0}} °C. It is the temperature that the ground reaches on polar nights, when on the cap there forms the frost that the module on the lighthouse data weighed. On approaching that temperature the attractions between the molecules become important, and the gas condenses. The ideal model, which ignores attractions, is unable to describe the formation of the frost.

## The classical limit {#classico}

Kinetic theory treats molecules as classical little balls, with well-defined positions and velocities. Quantum mechanics instead associates a wave with every particle, with a wavelength that is greater the lighter and slower the particle is. In a gas at temperature $T$, the typical wavelength, called the thermal wavelength, is

$$\lambda_\text{th} = \frac{h}{\sqrt{2\pi m k_BT}}.$$

The classical model works when this length is much smaller than the average distance between the molecules. In the planet’s air, for carbon dioxide, the thermal wavelength is about {{lth|0}} picometres, while the average distance between the molecules is about {{sp|1}} nanometres, about {{rat|0}} times greater. The precise criterion compares the cube of the two numbers, that is the volume of a wave with the volume available to each molecule: the ratio is about {{cub|0}} billionths. The molecules behave like little balls excellently.

The boundary is reached with light particles at extremely low temperatures. For helium at 4 K the thermal wavelength rises to about {{lhe|2}} nanometres, comparable to the distance between the atoms of liquid helium. In those conditions helium shows behaviours that no classical little ball could have, such as superfluidity below 2.17 K. For the electrons of a metal, lighter still, the classical limit fails already at room temperature.

## The modes that are switched off {#modi}

The same boundary explains the failure of equipartition. The vibrations of a molecule can absorb energy only in steps, of size $h\nu$. If the thermal energy $k_BT$ is much smaller than the step, collisions hardly ever manage to excite the vibration, and the mode stays switched off. For the bending vibration of carbon dioxide the step corresponds to a temperature of about 960 K; at room temperature the mode is excited only in part, and in the cold of the planet even less. For the vibrations of nitrogen, with a step of more than 3000 K, the mode stays switched off almost completely, and the specific heat of nitrogen stays close to $\tfrac{5}{2}R$.

## Summary {#riassunto}

The ideal gas equation fails when the gas is dense or close to condensation: in the cylinder of carbon dioxide at 57 bar it is wrong by a factor of two and ignores the liquid. Andrews measured the isotherms of carbon dioxide in 1869 and found the critical point; van der Waals corrected the equation in 1873 for the volume of the molecules themselves and for their attractions. In the rarefied air of the planet the corrections are tiny, until the polar cold turns the gas to frost. The classical model holds when the thermal wavelength is much smaller than the distance between the molecules; it fails for helium at a few kelvins and for the electrons of metals, and the quantum steps switch off molecular vibrations in the cold.

## Check questions {#controllo}

::: esercizio Above the critical point [base]
A cylinder of carbon dioxide is heated to 40 °C. Can the liquid still be heard sloshing?
>>> soluzione
No. At 40 °C carbon dioxide is above its critical temperature of 31 °C, and liquid and gas become indistinguishable: the cylinder contains a homogeneous fluid.
:::

::: esercizio The sign of the corrections [medio]
At low density, which of the two van der Waals corrections prevails in carbon dioxide at {{T|0}} K, that of the volume of the molecules or that of the attractions? Use the comparison between $b$ and $a/(RT)$.
>>> soluzione
$a/(RT) = 0.364/(8.314 \times {{T|0}}) \approx 1.9 \times 10^{-4}$ m³/mol, more than four times $b$. The attractions prevail, and the gas is a little more compressible than an ideal gas.
:::

::: esercizio The wavelength of hydrogen [avanzato]
By how much does the thermal wavelength change on going from carbon dioxide to molecular hydrogen, at the same temperature?
>>> soluzione
It is inversely proportional to the square root of the mass: the ratio is $\sqrt{44/2} \approx 4.7$. Hydrogen has a thermal wavelength almost five times greater, but in the planet’s air it is still much smaller than the distance between the molecules.
:::
