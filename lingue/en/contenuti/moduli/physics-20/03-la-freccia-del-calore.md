---
id: m03
titolo: The arrow of heat
sottotitolo: Field chapter at the weather station, on the second law of thermodynamics, on the entropy of Clausius and on the statistical one of Boltzmann, on the entropy of mixing of the air, on the production of entropy that measures how much an energy loses in quality, on the free energies of Helmholtz and of Gibbs and on the entropy balance of a planet that receives hot light and gives back infrared
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:stazione
concetti: second law; Clausius entropy; Boltzmann's statistical entropy; entropy of mixing; entropy production and quality of energy; Helmholtz free energy; enthalpy and Gibbs free energy
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraphs “Second law and statistical entropy” and “Thermodynamic potentials and free energies”; R. Clausius, “Über verschiedene für die Anwendung bequeme Formen der Hauptgleichungen der mechanischen Wärmetheorie”, Annalen der Physik 125 (1865)
c-dsi: 8.314*ln(2)
c-co2p: 100*co2
c-dst: 1000*(1/295-1/340)
c-mix: -8.314*(co2*ln(co2)+(1-co2)*ln(1-co2))
c-ex1: 1000*(1-T/993)
c-ex2: 1000*(1-T/340)
c-pa: flux*1361*(1-albedo)/4
c-te: (flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-sin: 4/3*flux*1361*(1-albedo)/4/3560
c-sout: 4/3*flux*1361*(1-albedo)/4/((flux*1361*(1-albedo)/(4*5.67e-8))^0.25)
---
## A question at the station {#stazione}

The Statio tempestatum Tomar stands on a ridge of red rock, a few kilometres from {{colonia}}, where the afternoon winds raise veils of sand from the dunes. Paloma Reyes, the colony’s chemist, goes up there with Fatou Ndiaye to read the instruments that measure the radiation of the star and that which the ground sends back towards the sky. Fatou has a question left over from the visit to the power station: why does heat always go from hot to cold, and never the other way round, if the first law would allow both?

Paloma answers that the first law says only that energy is conserved. To understand the direction of processes we need a second law, and a new quantity: entropy.

## The second law {#principio}

The [second law of thermodynamics](unit:physics-20#s-6-9) has several equivalent forms. In the form of Rudolf Clausius it says that heat does not pass spontaneously from a colder body to a hotter one; to make it pass work is needed, as in refrigerators. In Kelvin’s form it says that no cyclic machine can turn into work all the heat received from a single reservoir. The two forms can be proved equivalent: a machine that violated one of them, combined with an ordinary engine or refrigerator, would violate the other too.

Both forms speak of processes that happen in one direction and are never seen in the other. The hot glass cools down in the room, and never warms up by itself; the gas expands into the vacuum, and never gathers by itself in a corner. Clausius looked for a quantity that measured this direction, and in 1865 he gave it the name of entropy, from a Greek word that means transformation.

## The entropy of Clausius {#clausius}

Clausius defined the variation of entropy of a system that receives, in a reversible transformation, a small quantity of heat $\delta Q$ at the absolute temperature $T$:

$$dS = \frac{\delta Q_\text{rev}}{T}.$$

Entropy is a state function, like internal energy. To calculate its variation between two states we can imagine any reversible transformation that connects them, even if the real process is irreversible. For an ideal gas that doubles its volume at constant temperature, one mole receives a heat $RT\ln 2$ and its entropy grows by

$$\Delta S = R\ln 2 \approx {{dsi|2}}\ \text{J/K}.$$

With this quantity the second law becomes a very compact statement: in an isolated system entropy never decreases. It stays constant in reversible, ideal processes, and grows in all real ones.

## Heat going downhill {#scende}

We then understand why heat goes from hot to cold. If a heat $Q$ passes from a body at temperature $T_1$ to one at temperature $T_2$, the first loses an entropy $Q/T_1$ and the second gains $Q/T_2$ of it. The total variation is

$$\Delta S = Q\left(\frac{1}{T_2} - \frac{1}{T_1}\right),$$

positive only if $T_2 < T_1$. The opposite passage would make the total entropy decrease, and is forbidden.

Fatou does the calculation for the radiators of the power station: a kilojoule that passes from the radiators at 340 K to the air of the modules at 295 K, if it got there by conduction, would produce about {{dst|2}} J/K of entropy. It is the production of entropy of an irreversible process: energy is conserved, and in the meantime something has been lost.

## What is lost {#qualita}

What is lost is the quality of the energy, that is its capacity to produce work. A kilojoule of heat available at 993 K, like that of the head of the engines of the power station, could give at most, with a Carnot engine that gave up its heat to surroundings at {{T|0}} K, about {{ex1|0}} J of work. The same kilojoule at 340 K would give just {{ex2|0}} of them. The energy is the same, its usefulness is very different.

Every irreversible process, friction, a passage of heat through a difference in temperature, a mixing, produces entropy and degrades energy towards less useful forms. The work lost in a process is proportional to the entropy produced, with a factor equal to the temperature of the surroundings: it is the theorem that engineers call the Gouy–Stodola theorem.

## The entropy of Boltzmann {#boltzmann}

In the 1870s Ludwig Boltzmann gave entropy a microscopic meaning. A macrostate, described by a few quantities such as pressure and temperature, corresponds to an enormous number $\Omega$ of microstates, the possible configurations of all the molecules. Entropy is the logarithm of that number:

$$S = k_B \ln \Omega.$$

The formula is carved on Boltzmann’s tomb in Vienna. It connects thermodynamics to the counting of the microstates that the modules on heat did with the pebbles in the holes. An isolated system evolves towards the macrostates with more microstates, because they are enormously more probable, and its entropy grows.

The statistical definition reproduces that of Clausius. If the volume of a gas of $N$ molecules doubles, every molecule has twice as many positions available, and the number of microstates is multiplied by $2^N$. The entropy grows by $k_B\ln 2^N = Nk_B\ln 2$, which for one mole is precisely $R\ln 2$.

## The entropy of mixing {#mescolamento}

The planet’s air is a mixture, {{co2p|1}} per cent carbon dioxide and the rest nitrogen. If the two gases were separate, each at the same pressure and temperature, and were then mixed, each gas would expand into the whole volume, and the entropy would grow. For one mole of mixture with mole fractions $x_i$, the increase is

$$\Delta S_\text{mix} = -R\sum_i x_i \ln x_i \approx {{mix|2}}\ \text{J/K}.$$

Mixing is irreversible, and separating the gases requires a work at least equal to $T\,\Delta S_\text{mix}$. It is the minimum work that Paloma’s machines have to spend to extract pure carbon dioxide from the air outside, before turning it into oxygen and methane.

## Free energies {#libere}

For processes that take place in contact with surroundings at constant temperature, the entropy of the surroundings changes together with that of the system, and it is best to use quantities that take both into account. The Helmholtz free energy,

$$F = U - TS,$$

measures the greatest work that a system can do at constant temperature: the part of the internal energy that is “free” to become work. A spontaneous process at constant temperature and volume always makes $F$ decrease.

For processes at constant temperature and pressure, such as chemical reactions in an open vessel, we use the enthalpy $H = U + pV$, the heat exchanged at constant pressure, and the Gibbs free energy,

$$G = H - TS.$$

A reaction takes place spontaneously if it makes $G$ decrease, and the decrease is the greatest work, other than expansion work, that can be obtained from it, for example in the form of electrical work in a battery. When Paloma separates water into hydrogen and oxygen with an electric current, she has to supply at least the increase in Gibbs free energy of the reaction, about 237 kJ per mole of water at room temperature, even though the enthalpy of the reaction is greater, about 286 kJ: the difference can be supplied as heat by the surroundings.

## The entropy of a planet {#pianeta}

Paloma closes with the balance of the whole planet. The planet absorbs on average about {{pa|0}} watts per square metre of light, which arrives from the surface of the star at about 3560 K, and gives them back to space as infrared, radiated at an effective temperature of about {{te|0}} K. The energy that comes in is equal to the energy that goes out; the entropy is very different. For radiation, the entropy carried is about $\tfrac{4}{3}$ of the energy divided by the temperature of the source: every square metre receives about {{sin|2}} W/K of entropy and gives back about {{sout|2}} of it.

The planet exports much more entropy than it receives. It is this difference that allows, on its surface, the winds to blow, the dunes to move, the crystals to grow and the plants to live: all processes that produce entropy, which the planet disposes of by radiating into space. The same happens on Earth, with the Sun in place of the red dwarf.

## Summary {#riassunto}

The second law establishes the direction of processes: heat does not pass spontaneously from cold to hot, and no cyclic machine turns into work all the heat of a single reservoir. Clausius defined entropy, $dS = \delta Q_\text{rev}/T$, a state function that in an isolated system never decreases. Boltzmann interpreted it as the logarithm of the number of microstates, $S = k_B\ln\Omega$. The passage of heat through a difference in temperature, friction and mixing produce entropy and degrade energy; the work lost is proportional to the entropy produced. At constant temperature the greatest work is given by the decrease of the Helmholtz free energy, and at constant temperature and pressure by that of the Gibbs free energy, $G = H - TS$. A planet receives light at low entropy and gives back infrared at high entropy, and the difference feeds all the processes of its surface.

## Check questions {#controllo}

::: esercizio The entropy of an ice cube [base]
An ice cube of 30 g melts at 0 °C. By how much does its entropy grow?
>>> soluzione
$\Delta S = Q/T = 0.030 \times 334{,}000/273 \approx 37$ J/K.
:::

::: esercizio The direction of heat [medio]
A heat of 500 J passes from a body at 400 K to one at 300 K. Work out the variation of total entropy and verify that it is positive.
>>> soluzione
$\Delta S = 500\,(1/300 - 1/400) \approx 0.42$ J/K, positive.
:::

::: esercizio The lost work [medio]
In the passage of the previous exercise, if the surroundings are at 300 K, how much work has been lost compared with a Carnot engine working between the two bodies?
>>> soluzione
The lost work is $T_0\,\Delta S = 300 \times 0.42 \approx 125$ J, that is $500\,(1 - 300/400)$, the work that the Carnot engine would have produced.
:::

::: esercizio Ice and Boltzmann [avanzato]
Why, according to Boltzmann’s interpretation, is the entropy of liquid water greater than that of ice at the same temperature?
>>> soluzione
In ice the molecules occupy ordered positions in a lattice; in the liquid they can move and rotate in many more ways. The liquid macrostate corresponds to a much greater number of microstates, and its logarithm is larger.
:::
