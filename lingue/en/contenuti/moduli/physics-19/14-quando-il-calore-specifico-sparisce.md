---
id: m14
titolo: When specific heat vanishes
sottotitolo: Limits of the models, discussed in front of the liquid-helium cryostat of an abandoned telescope, on the specific heat of solids that collapses in the cold according to Debye’s law, on phonons, on the contribution of electrons in metals, on the sensors that make use of tiny heat capacities and on the cases in which Fourier’s law and Newton’s law cease to hold
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: Debye model and phonons; Einstein model; Dulong-Petit law; thermal conduction; Newton's cooling; specific heat and heat capacity
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraphs “The Debye model, phonons and the low-temperature limit” and “Expansion and conduction require something more”; P. Debye, “Zur Theorie der spezifischen Wärmen”, Annalen der Physik 39 (1912)
c-cdc: 12*pi^4/5*8.314*(4/343)^3*1000
c-ce: 0.695*4
c-rr: round(3*8.314/(12*pi^4/5*8.314*(4/343)^3)/100)*100
c-thd: 1.055e-34*2600*(6*pi^2*8.5e28)^(1/3)/1.381e-23
c-cg: 12*pi^4/5*8.314*(4/374)^3*0.010/72.6/1e-7
c-dtg: 1e-9/(12*pi^4/5*8.314*(4/374)^3*0.010/72.6)*1000
c-dtr: 1e-9/(3*8.314*0.010/72.6)*1e6
---
## The cryostat {#criostato}

The Observatorium Isel is a gutted dome on a ridge, where the first expedition mounted a small telescope to observe the moons and the nearby stars. The telescope was fitted with an infrared camera, and its sensors were enclosed in a cryostat, a metal vacuum flask cooled with liquid helium to about 4 K, a little above absolute zero. Lukas Steiner finds it among the debris with Wanjiru Kamau, who wants to recover its vacuum pump.

Lukas wonders why so much effort was made to cool a sensor. Wanjiru answers him that at those temperatures solids become strange, and that precisely this strangeness makes the sensors sensitive. To understand it we need to see where the models used so far stop.

## The collapse of specific heat {#crollo}

The Dulong-Petit law, with its constant value of $3R$ per mole of atoms, works well at room temperature for many solids. The Einstein model explains why specific heat falls in the cold: the quanta of vibration become too large compared with the thermal energy, and the modes are switched off. But the measurements made at the beginning of the twentieth century, in particular those of Walther Nernst’s laboratory in Berlin, showed that in extreme cold the specific heat falls more slowly than Einstein predicts: it follows a power of the temperature, gentler than the exponential.

The flaw of the Einstein model is the hypothesis that all the atoms vibrate with the same frequency. In a real crystal the atoms are coupled, and vibrate together in collective modes: waves that cross the lattice, with wavelengths ranging from that of the whole crystal down to the distance between two atoms. The long waves have low frequencies, and their quanta are extremely small: even in extreme cold some of them manage to receive energy.

## The Debye model {#debye}

In 1912 Peter Debye treated the crystal as a continuous medium, in which the vibrations are sound waves, with a maximum frequency fixed by the number of atoms. The quanta of these waves are called phonons, the quanta of sound, as photons are the quanta of light. The model introduces a characteristic temperature, the Debye temperature $\theta_D$, linked to the speed of sound in the crystal and to the density of the atoms:

$$k_B\,\theta_D = \hbar\,v\,(6\pi^2 n)^{1/3}.$$

For copper, with an average speed of sound of about 2600 m/s and $8.5 \times 10^{28}$ atoms per cubic metre, the formula gives about {{thd|0}} K, very close to the measured value of 343 K.

At temperatures much lower than $\theta_D$, the model predicts a molar capacity

$$C_m \approx \frac{12\pi^4}{5}\,R\,\left(\frac{T}{\theta_D}\right)^3,$$

Debye’s cube law. For copper at 4 K, the contribution of the phonons is about {{cdc|1}} mJ/(mol·K), about {{rr|0}} times less than the Dulong-Petit value.

## The electrons of metals {#elettroni}

In metals, at extremely low temperatures, another contribution is added. The conduction electrons are free to move, and according to classical physics they too ought to contribute $\tfrac{3}{2}R$ per mole: measurements show instead that at room temperature their contribution is tiny. The explanation, given in the 1920s with the statistics of Fermi and Dirac, is that only the electrons with energies close to the highest occupied level can receive thermal energy. Their contribution grows in proportion to the temperature, $C_e = \gamma T$, with $\gamma \approx 0.695$ mJ/(mol·K²) for copper.

At 4 K the electronic contribution of copper is about {{ce|1}} mJ/(mol·K), almost the same as that of the phonons. Below a few kelvins, in metals, the electrons dominate; at room temperature they are a detail.

## The sensitive sensor {#sensore}

The heat capacity that collapses in the cold is the key to the sensors of the cryostat. A bolometer measures radiation from the warming that it produces: if the heat capacity is small, a small energy produces a large warming, easy to measure.

Wanjiru does the calculation for a germanium chip of 10 milligrams, with a Debye temperature of 374 K. At 4 K its heat capacity is about {{cg|1}} × 10⁻⁷ J/K, and an energy of one nanojoule warms it by about {{dtg|1}} thousandths of a kelvin. The same chip at room temperature, with the Dulong-Petit capacity, would warm up by just {{dtr|2}} millionths of a kelvin. The cold makes the sensor ten thousand times more sensitive, and this is why the detectors of infrared astronomy and of particles work close to absolute zero.

## The limits of the laws of transport {#trasporto}

The laws of heat transport have their boundaries too. Fourier’s law treats heat as a fluid that flows in proportion to the difference in temperature. In insulating solids heat is carried by phonons, which collide with one another and with the defects of the crystal; Fourier’s law holds when the mean free path of the phonons is much smaller than the dimensions of the body. In the smallest electronic devices, with structures of a few tens of nanometres, phonons can cross them without collisions, and the effective conductivity depends on the dimensions: Fourier’s law, as it stands, fails.

Newton’s law of cooling, with a constant exchange coefficient, is in its turn an approximation. As early as 1817 Dulong and Petit, before finding their law on specific heats, measured the cooling of thermometers in vessels with cold walls, and found that for large differences in temperature the rate of cooling grows more than in proportion. Radiation grows with the fourth power of the temperature, and in natural convection the exchange coefficient grows with the difference in temperature: Newton’s law holds well only for small differences.

## Summary {#riassunto}

The specific heat of solids collapses in extreme cold, and it does so like the cube of the temperature: the Debye model, which treats the vibrations of the crystal as quantised sound waves, phonons, explains this with a characteristic temperature linked to the speed of sound. In metals, below a few kelvins, a contribution of the electrons proportional to the temperature is added. The tiny heat capacities of the cold make cryogenic bolometers extremely sensitive. Fourier’s law fails when phonons cross a body without collisions, and Newton’s law when the differences in temperature are large or radiation counts.

## Check questions {#controllo}

::: esercizio Doubling in the cold [base]
In the regime of Debye’s cube law, by how much does the specific heat of an insulator grow if the temperature goes from 2 to 4 K?
>>> soluzione
By a factor of $2^3 = 8$.
:::

::: esercizio Diamond and lead [medio]
Diamond has a Debye temperature of about 2200 K, lead of about 105 K. Which of the two follows Dulong and Petit at room temperature? Why?
>>> soluzione
Lead, because at 300 K the temperature is almost three times its Debye temperature, and all the modes are excited. Diamond, with a Debye temperature seven times higher than room temperature, is still far from the classical limit.
:::

::: esercizio The sensor at 0.1 K [avanzato]
By how much does the phonon heat capacity of the germanium chip change if it is cooled from 4 K to 0.1 K?
>>> soluzione
It falls by a factor of $(4/0.1)^3 = 64{,}000$. The same nanojoule would warm it a great deal: the formula, however, would have to be corrected, because such a large warming takes the chip outside the regime in which its capacity is constant.
:::
