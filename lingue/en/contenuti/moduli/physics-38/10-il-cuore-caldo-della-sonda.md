---
id: m10
titolo: The warm heart of the probe
sottotitolo: Instrument studied beside the remains of a fallen atmospheric probe, whose radioisotope generator is still lukewarm, to understand how the alpha decay of plutonium-238 becomes heat and then electricity, why these batteries have for half a century powered the probes far from the Sun and how their remaining power tells how old they are
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: alpha decay and tunnel effect; decay law and half-life; radiation dose and protection
fonti: Book of the galaxy, chapter “Nuclei, decays and dating”, paragraphs “Alpha decay and the tunnel effect” and “The law of radioactive decay”; the probe and its measurements are invented
c-mpu: 250/0.57
c-pe: 250*0.06
c-pm: 250*2^(-35/87.7)
c-fr: 100*2^(-35/87.7)
c-nh: dayH/2
---
## The Tenel probe {#tenel}

The Tenel probe was launched from {{colonia}} to study the planet’s atmosphere. Thirty-three years ago it lost contact and came down on its retrorockets alone, because the air was too thin for a parachute; during the descent it measured pressure and temperature all the way to the ground, where it recorded 51 hectopascals and 49 degrees. Since then it has lain on a stony plateau, its fairing blackened. Gualtiero Sormani goes back there with Arnaldo Sabatini to recover the most precious part: the radioisotope generator that powered it. Arnaldo’s counter, brought close to the finned cylinder of the generator, crackles barely more than the background. Touched with a glove, the cylinder is lukewarm even in the shade, after decades.

## A nucleus that heats {#plutonio}

The heart of the generator is a few pellets of plutonium-238 oxide, sealed in capsules of tough metal. Plutonium-238 decays by emitting alpha particles of about 5.5 MeV, with a half-life of 87.7 years. The alpha particles stop within a few hundredths of a millimetre inside the oxide itself, and all their energy becomes heat: every gram of plutonium-238 produces about 0.57 watts. The decay is almost free of penetrating gamma rays, and so a thin shield is enough to protect the instruments and the people. Gualtiero explains that it is this combination that makes plutonium-238 almost unique: a half-life long enough to last for decades, short enough to produce a great deal of heat per gram, and a radiation easy to stop.

The heat then has to be turned into electricity. Around the capsules there are dozens of thermocouples, pairs of different semiconductors joined together. When one junction is hot and the other cold, a voltage appears across the ends, the effect discovered by Thomas Seebeck in 1821. The hot side touches the capsules, the cold side the outer fins, which radiate the residual heat into space or into the air. The efficiency is low, about 6 per cent, but the generator has no moving parts and works for decades without maintenance.

## Half a century of probes {#sonde}

Gualtiero recalls the probes from Earth that depend on these generators. The two Voyagers, launched in 1977, each carry three generators with about 4.5 kilograms of plutonium apiece; at launch they supplied in all about 470 electrical watts. Almost fifty years later, in interstellar space, they are still transmitting, while the power drops by about four watts a year, through the decay of the plutonium and the ageing of the thermocouples, and the technicians switch off the instruments one by one. Far from the Sun solar panels become useless, and a radioisotope generator is the only source that works.

On the planet the problem was different. The star is strong, but the night lasts about {{nh|1}} hours, the dust of the canyon covers the panels and a probe that descends through the atmosphere has little room. The Tenel probe carried a small generator: about 250 watts of heat at the start, that is about {{mpu|0}} grams of plutonium-238, and about {{pe|0}} electrical watts, enough for the instruments and the radio.

## The power that remains {#potenza}

Gualtiero wants to know how much heat the generator still produces, to decide whether it can power an automatic station. He takes it to the laboratory, removes the block of capsules and shuts it in a calorimeter: an insulated container, crossed by a water circuit whose flow and rise in temperature are measured. The heat measured is about {{pm|0}} watts, {{fr|0}}% of the initial one.

The rest is the law of decay. The thermal power is proportional to the number of nuclei that decay every second, and therefore to the number of nuclei left:
$$\frac{P}{P_0}=2^{-t/T_{1/2}}\quad\Rightarrow\quad t=T_{1/2}\,\log_2\frac{P_0}{P}.$$
With a ratio of {{fr|1}}% one obtains an age of about 35 years. Arnaldo remarks that the probe lost contact thirty-three years ago, and that the fuel was prepared a couple of years before the launch. Gualtiero agrees: the generator is a clock that measures the time that has passed since the fuel was prepared, and the colony’s register confirms it.

Gualtiero adds why he measured the heat and left the current aside. The electrical power drops faster than the thermal one, because the thermocouples, heated for decades, degrade: after thirty-five years the generator gives less electricity than decay alone would predict. The heat, by contrast, depends only on the nuclei.

## A second life {#riuso}

With about {{pm|0}} watts of heat, the generator can still power a small measuring station for a few decades, with some ten electrical watts if the thermocouples are replaced. Gualtiero decides to mount it in a seismic station at the bottom of the canyon, where dust covers the panels in a few days. Before closing the laboratory, Clotilde Bonacossa checks the capsules: no leaks, and a dose at one metre of a few microsieverts an hour, due to the few gamma rays and to the neutrons produced by the impurities and by the reactions in the oxide. The capsules stay sealed, and the plutonium goes on decaying, half a watt per gram, as it has done since it was born.

## Other generators, other isotopes {#isotopi}

Some generators use isotopes other than plutonium-238. Between the 1970s and the 1980s the Soviet Union built about a thousand strontium-90 generators to power lighthouses and radio beacons along the Arctic coasts, in places where nobody could change a battery. Strontium-90, a fission product with a half-life of 28.8 years, decays by beta emission, and its daughter, yttrium-90, emits even more energetic electrons: heavy shielding is needed, and the generators abandoned after the end of the Soviet Union became a safety problem, largely solved with international recovery programmes.

The European Space Agency is developing generators based on americium-241, an isotope obtained from the waste of the reprocessing of nuclear fuel. It has a half-life of 432 years and produces, per gram, about a fifth of the heat of plutonium-238; in exchange it lasts much longer and is easier to obtain. The choice of isotope, Gualtiero concludes, is always a compromise between how much heat is needed, for how long and with how much shielding.

## Check questions {#controllo}

::: esercizio The probe’s plutonium [base]
The generator produced 250 W of heat at the start. How many grams of plutonium-238 did it contain, if one gram produces 0.57 W? How much electrical power did it give with an efficiency of 6%?
>>> soluzione
$250/0.57\approx{{mpu|0}}$ g. The electrical power was about $250\times0.06\approx{{pe|0}}$ W.
:::

::: esercizio The age from the heat [medio]
The residual heat measured is {{pm|0}} W. How many years have passed since the fuel was prepared, with $T_{1/2}=87.7$ years?
>>> soluzione
$t=87.7\times\log_2(250/{{pm|0}})\approx87.7\times0.40\approx35$ years.
:::

::: esercizio The Voyagers [medio]
If decay alone reduced the power, by how much would the thermal power of a generator that produces 2400 W drop in one year? Why does the electrical power of the Voyagers drop faster than decay alone predicts?
>>> soluzione
The fraction that decays in a year is $1-2^{-1/87.7}\approx0.0079$: about 19 thermal watts a year per generator. With an efficiency of 6% this is about 1.1 electrical watts, and for three generators about 3.4 W. The drop observed, about 4 W a year, is greater because the thermocouples age as well and lose efficiency.
:::
