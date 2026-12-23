---
id: m07
titolo: From the hyperbolic tangent to the cold
sottotitolo: Proof among the ruins of the observatory, where an old X-ray detector was cooled by demagnetising a salt, to derive from Boltzmann statistics the magnetisation of a two-level paramagnet, find Curie’s law again as a limiting case and understand why taking away a magnetic field can bring a temperature down to a few hundredths of a kelvin
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: paramagnetism and Curie's law; magnetic moment of the electron
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, paragraphs “The magnetic moment of the electron” and “Paramagnetism and Curie’s law”; for the history, the proposals of Debye and of Giauque of the mid-1920s and the experiments of Giauque and MacDougall of 1933
---
## The Solmar detector {#rivelatore}

The Solmar observatory is a ruin on a hill east of {{colonia}}: a broken dome, a dismantled telescope and an underground laboratory that has remained almost intact. Among the abandoned instruments, Amparo Carrasco has found an X-ray detector made of tiny thermometers, able to measure the heating produced by a single photon. To work, those thermometers have to be kept at a few hundredths of a kelvin, and the detector cooled them with a refrigerator with no moving parts, built around a crystal of paramagnetic salt and a superconducting magnet. The Resolve spectrometer of the Japanese and American satellite XRISM, launched in 2023, works on the same principle at about 50 millikelvins.

Before trying to put it back into operation, Amparo wants Gioele Albertini to understand why it works. The proof starts from a simple model of a paramagnet.

## Two orientations {#modello}

The salt contains ions with one unpaired electron, and therefore with a magnetic moment close to the **Bohr magneton**,

$$\mu_B=\frac{e\hbar}{2m_e}\approx9.274\times10^{-24}\ {\rm J/T}.$$

As the experiment of Stern and Gerlach showed, the component of the moment along a field $B$ can take only two values, $+\mu_B$ and $-\mu_B$. The two states have energies $-\mu_BB$ and $+\mu_BB$. Suppose that the ions are independent and in equilibrium with the lattice of the crystal at temperature $T$. By Boltzmann statistics, the number of ions in a state of energy $E$ is proportional to $e^{-E/kT}$. With the abbreviation

$$x=\frac{\mu_BB}{kT},$$

the populations of the two states are to each other as $e^{x}$ and $e^{-x}$.

## The magnetisation {#tangente}

Let $N$ be the number of ions per unit volume. Each aligned ion contributes $+\mu_B$ to the magnetisation, each opposite ion $-\mu_B$. The average magnetisation is therefore

$$M=N\mu_B\,\frac{e^{x}-e^{-x}}{e^{x}+e^{-x}}=N\mu_B\tanh x.$$

The product $N\mu_B$ is the saturation magnetisation $M_s$, with all the moments aligned, and the aligned fraction is $M/M_s=\tanh x$. The hyperbolic tangent starts from zero, grows as its argument for small arguments and tends to one for large arguments.

## The Curie limit {#curie}

At ordinary temperature, even with strong fields, $x$ is very small. With $B=1$ T and $T=300$ K it is about $0.0022$. For $x\ll1$ the hyperbolic tangent can be replaced by its argument:

$$M\approx N\mu_B\,x=\frac{N\mu_B^2}{k}\,\frac{B}{T}.$$

The magnetisation is proportional to the field and inversely proportional to the temperature: it is **Curie’s law**, which Pierre Curie had found experimentally in 1895. The proof adds an element unknown to Curie, because the constant of proportionality contains the square of the elementary moment and the number of ions, and can be calculated. At 300 K and 1 T the aligned fraction is about 0.22 per cent. At 1 K, with the same field, $x\approx0.67$ and the fraction rises to about 59 per cent: here Curie’s law, which would predict a larger value, is already inadequate, and the magnetisation is on its way to saturation.

## Taking away the field to cool {#smagnetizzazione}

Gioele has understood the magnetisation, but he cannot yet see the refrigerator. Amparo introduces the last ingredient. In the model, the populations of the two states depend only on $x$, that is on the ratio $B/T$. The disorder of the system too, the entropy of the ions, depends only on the fraction of ions in each state, and therefore only on $B/T$. If the salt is thermally insulated, so that no heat can enter or leave, the disorder of the moments stays what it was, and $B/T$ stays constant.

The cycle works like this. With the salt in contact with a cold bath, at a couple of kelvins, a strong field of a few tesla is switched on: the moments line up, and the heat released by the alignment passes to the bath. Then the thermal contact is broken and the field is slowly lowered. Since $B/T$ stays constant, the temperature falls in proportion to the field:

$$T_f=T_i\,\frac{B_f}{B_i}.$$

Starting from 2 K in a field of 4 T and going down to 0.1 T, the temperature would reach 0.05 K. The temperature, however, stops following the field when the latter becomes very small. The ions also feel one another, and these interactions act as a small internal field, which sets the limit of the method. This is why the salts used in detectors have magnetic ions that are very diluted, far from one another.

When the field is low and the salt is cold, the detector works. The heat that slowly seeps in from outside disorders the moments a little at a time, and after a few hours or a few days the salt has to be magnetised again and the cycle starts over.

## Why so much cold {#perche}

Gioele asks why the detector needs such a low temperature. Amparo answers with a calculation. An X-ray photon of 6 kiloelectronvolts carries about $9.6\times10^{-16}$ joules. If it is absorbed by a small absorber connected to a thermometer, the temperature of the absorber rises by $\Delta T=E/C$, where $C$ is its heat capacity. At room temperature even a tiny absorber has an enormous heat capacity compared with that energy, and the heating would be lost among the thermal fluctuations. The heat capacity of an insulating crystal, however, collapses as the temperature falls, roughly as the cube of the absolute temperature. The absorbers of the detectors, made of specially chosen materials and less than a millimetre wide, at 50 millikelvins have heat capacities of about one picojoule per kelvin, and the photon heats them by about one millikelvin: a clear signal, whose size measures the energy of the photon to within a few electronvolts. The cold therefore serves twice, because it makes the signal large and the thermal noise small.

## A story of the twentieth century {#storia}

The idea was proposed independently by Peter Debye and by William Giauque in the mid-1920s, when the lowest temperatures reached by evaporating liquid helium were a little below one kelvin. In 1933, at Berkeley, Giauque and Duncan MacDougall demagnetised a gadolinium salt and for the first time reached temperatures of a few tenths of a kelvin; almost in the same months a group in Leiden succeeded as well. In 1949 Giauque received the Nobel prize for chemistry for his studies of the properties of matter at extremely low temperatures. Ninety years later, the same principle cools the thermometers of X-ray telescopes in space, where a refrigerator with no pumps and no vibrations is worth a great deal.

## The first trial {#prova}

A few weeks later, Amparo and Gioele try out the Solmar refrigerator. A small helium cooler, put back into operation by the colony’s technicians, brings the salt crystal to about 3 kelvins. Amparo slowly raises the current of the superconducting magnet to a field of 2 tesla and waits half an hour, while the heat released by the alignment of the moments passes to the cooler through a thermal switch. Then she opens the switch, insulating the salt, and lowers the field over the course of an hour. The thermometer drops to about 100 millikelvins, twice the 50 millikelvins or so that the formula promised once the internal field of the salt was taken into account. Gioele looks for the cause and finds it in a copper wire that connects the salt to a sensor and brings in a little heat. With the wire replaced by a thinner one, the second trial reaches 60 millikelvins.

## Check questions {#controllo}

::: esercizio The small argument [base]
Work out $x=\mu_BB/kT$ for $B=1.0$ T and $T=300$ K, with $\mu_B=9.27\times10^{-24}$ J/T and $k=1.38\times10^{-23}$ J/K.
>>> soluzione
$x=9.27\times10^{-24}/(1.38\times10^{-23}\times300)\approx2.2\times10^{-3}$.
:::

::: esercizio The salt at one kelvin [medio]
With the same data and $T=1.0$ K, what is the aligned fraction according to the two-level model, and what according to Curie’s law?
>>> soluzione
$x\approx0.67$ and $\tanh0.67\approx0.59$, that is 59%. Curie’s law would give $x$ itself, 67%: at this temperature it overestimates the magnetisation.
:::

::: esercizio The photon that heats [medio]
A photon of 6.0 keV is absorbed by an absorber with a heat capacity of $1.0\times10^{-12}$ J/K. By how much does the temperature rise?
>>> soluzione
$E=6.0\times10^3\times1.6\times10^{-19}\approx9.6\times10^{-16}$ J, and $\Delta T=E/C\approx9.6\times10^{-4}$ K, about 1 mK.
:::

::: esercizio The magnetic refrigerator [avanzato]
An ideal paramagnetic salt is at 1.5 K in a field of 3.0 T. Once it is insulated, the field is reduced to an effective field of 0.10 T. What temperature does it reach?
>>> soluzione
With $B/T$ constant, $T_f=1.5\times0.10/3.0=0.050$ K, that is 50 mK.
:::
