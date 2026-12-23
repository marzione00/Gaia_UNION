---
id: m03
titolo: The missing mass and the clocks in the rocks
sottotitolo: Mass defect and binding energy of nuclei, radioactive decays, half-life and the dating of the lava flows of {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: mass defect and binding energy; radioactivity and decays; half-life; isotopes as tracers; atomic mass unit; nuclide notation
fonti: M. Wang et al., The AME 2020 atomic mass evaluation, Chinese Physics C 45 (2021) 030003; R. H. Steiger, E. Jäger, Subcommission on geochronology. Convention on the use of decay constants in geo- and cosmochronology, Earth and Planetary Science Letters 36 (1977) 359-362; G. B. Dalrymple, The Age of the Earth, Stanford University Press, 1991; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraphs “Radioactivity” and “Non-integer masses”
c-dhe: 2*1.007825+2*1.008665-4.002603
c-ehe: dhe*931.494
c-ehn: ehe/4
c-dfe: 26*1.007825+30*1.008665-55.934936
c-efe: dfe*931.494
c-efn: efe/56
c-th: 1.248e9
c-lam: ln(2)/th
c-r: 0.025
c-age: 1/lam*ln(1+r/0.1072)/1e6
c-fk: exp(-lam*age*1e6)*100
c-hf: 4*1.007825-4.002603
c-pf: hf/(4*1.007825)*100
---
## A sum that does not add up {#conto}

In the diary of the laboratory of {{colonia}} there is a page that Matteo Brizzi filled with calculations on his second day of work. He added up the masses of two protons, two neutrons and two electrons, the constituents of a helium-4 atom, and compared the result with the mass of the helium atom measured by the spectrometer. The two numbers differ by about three hundredths of a unit: the helium atom weighs less than its pieces. Matteo looked for a long time for the error in his sums. There was none.

This chapter explains the missing mass, links it to the energy that holds nuclei together and to their instability, and shows how unstable nuclei become clocks with which Kofi Mensah, the colony’s geologist, dates the planet’s lava flows.

## The mass defect {#difetto}

Using the masses of hydrogen atoms, which already include an electron, the mass of the constituents of a helium-4 atom is $2 \times 1.007825 + 2 \times 1.008665 = 4.032980$ units. The measured mass of the helium-4 atom is 4.002603. The difference

$$\Delta m = {{dhe|6}}\, u$$

is called the mass defect. The explanation comes from relativity: a mass $\Delta m$ is equivalent to an energy $E = \Delta m\, c^2$. When two protons and two neutrons join into a helium nucleus, they release an energy equal to the mass defect multiplied by $c^2$; to separate them again the same energy has to be given back. This energy is called the binding energy of the nucleus.

For nuclei it is convenient to use the electronvolt, the energy gained by an electron through a potential difference of one volt, and its multiples. One atomic mass unit is equivalent to about 931.494 megaelectronvolts. The binding energy of helium-4 is therefore about {{ehe|1}} megaelectronvolts, that is {{ehn|2}} for every nucleon.

## The binding energy curve {#curva}

The same calculation for iron-56, with 26 protons and 30 neutrons, gives a mass defect of {{dfe|4}} units and a binding energy of about {{efe|0}} megaelectronvolts, that is {{efn|2}} per nucleon. The binding energy per nucleon, calculated for all the nuclides, draws a characteristic curve. It climbs rapidly from the light nuclei, reaches a maximum of about 8.8 megaelectronvolts in the region of iron and nickel, and then slowly descends to uranium, with about 7.6.

The shape of the curve explains where nuclear energy comes from. Joining light nuclei into heavier nuclei, fusion, leads towards the top of the curve and releases energy: it is what happens at the centre of stars, where four hydrogen nuclei become one helium nucleus and about {{pf|2}}% of their mass turns into energy. Splitting heavy nuclei into lighter nuclei, fission, also leads towards the top and releases energy: it is what happens in uranium reactors. The nuclei close to iron are the most tightly bound, and neither of the two transformations releases energy starting from them.

The energies involved are millions of times greater than those of chemical reactions. The combustion of a methane molecule releases about nine electronvolts; the formation of a helium nucleus releases about twenty-eight million. This is why chemical reactions leave the mass unchanged within any laboratory measurement, and Lavoisier’s law of conservation of mass holds in chemistry to an excellent approximation, while in nuclear reactions the change in mass is easily measured.

## Nuclei that are transformed {#decadimenti}

A nucleus with too many or too few neutrons compared with its protons is unstable and is spontaneously transformed into a more stable nucleus, emitting radiation. The commonest decays are three. In alpha decay the nucleus emits an alpha particle, that is a helium-4 nucleus: the atomic number decreases by two and the mass number by four. In beta-minus decay a neutron is transformed into a proton, emitting an electron and an antineutrino: the atomic number increases by one and the mass number stays the same. In beta-plus decay, or in electron capture, a proton becomes a neutron: the atomic number decreases by one. After a decay the daughter nucleus is often left in an excited state and gives up its excitation by emitting a gamma photon.

Potassium-40, present in all rocks with potassium, decays in both beta ways. In about 89% of cases it becomes calcium-40 by beta-minus decay; in about 11% it becomes argon-40 by electron capture. Argon is a noble gas, foreign to the bonds of the mineral: when a lava melts, the accumulated argon escapes; when the lava solidifies, the crystal begins to hold back the argon produced from that moment on.

## The law of decay {#legge}

The decay of a single nucleus is a random event: one cannot predict when it will happen. For a large number of nuclei, however, the fraction that decays in an interval of time is constant. It follows that the number of nuclei still present decreases exponentially:

$$N(t) = N_0\, e^{-\lambda t} ,$$

where $\lambda$ is the decay constant. The half-life $t_{1/2}$ is the time after which half the nuclei are left, and is $t_{1/2} = \ln 2/\lambda$. For potassium-40 the half-life is about 1.25 billion years. After one half-life half the initial potassium-40 is left, after two a quarter, after three an eighth, regardless of how much of it there was at the start and of the chemical or physical conditions of the rock. It is this independence that makes radioactive nuclei reliable clocks.

## How radioactive a stone is {#attivita}

The number of decays per second is called activity and is measured in becquerels, one decay per second. From the law of decay it follows that the activity is proportional to the number of nuclei present, $A = \lambda N$. A kilogram of basalt with 1% of potassium contains ten grams of potassium, of which about 0.0117% is potassium-40: a little more than a milligram, that is about $1.8\cdot10^{19}$ nuclei. With a decay constant of about $1.76\cdot10^{-17}$ per second, the activity comes out at about 310 becquerels. The basalt of the lava flow is therefore weakly radioactive, like almost all rocks, and the effect can be measured with a sensitive detector but stays very far from any dangerous level.

The comparison between the number of nuclei and the activity shows why long half-lives give low activities. Eighteen billion billion nuclei produce three hundred decays per second, because every nucleus has a minute probability of decaying in one second. An isotope with a half-life of one day, for the same number of nuclei, would have an activity hundreds of billions of times greater.

## The age of a lava flow {#datazione}

Kofi has collected a sample of basalt from a lava flow that crosses the plain north of {{colonia}}. The spectrometer measures in the sample the potassium-40 and the argon-40 produced by the decay, and gives a ratio of the second to the first of {{r|3}}. Every atom of argon-40 represents a decay that took place after solidification, but only a fraction of the decays, about 0.107, produces argon. Taking this into account, the age of the rock is derived from the law of decay:

$$t = \frac{1}{\lambda}\,\ln\!\left(1 + \frac{1}{0.107}\,\frac{^{40}\mathrm{Ar}}{^{40}\mathrm{K}}\right) \approx {{age|0}}\ \text{million years} .$$

In that time the potassium-40 has been reduced to {{fk|1}}% of the initial quantity. The method rests on three hypotheses, which Kofi checks one by one: that at the moment of solidification the rock contained no argon, that afterwards it neither lost nor gained any, and that potassium was not added or removed by circulating waters. On an airless planet there is an advantage, because the atmospheric argon that contaminates samples on Earth is missing. There is also a complication: cosmic rays, which reach the ground without any shield, produce small quantities of argon and of other isotopes in surface rocks. This is why the best samples are taken a few metres down, where cosmic rays do not reach.

## Other clocks {#orologi}

Potassium-40 is suited to volcanic rocks aged between a few hundred thousand and a few billion years. For other intervals other isotopes are needed. Uranium-238 and uranium-235, which decay through long chains to two different isotopes of lead, with half-lives of about 4.5 and 0.7 billion years, date the oldest minerals with an internal check: the two clocks must give the same age. Carbon-14, with a half-life of about 5730 years, dates organic remains up to about fifty thousand years old, and is useless on a planet without a biosphere such as {{pianeta}}.

On the colony’s regolith Kofi also uses clocks of a different type, which measure how long a rock has been at the surface instead of its age of formation. Cosmic rays produce in exposed minerals rare isotopes, such as neon-21, at a known rate: by measuring how much neon-21 has accumulated, one derives how long the stone has been exposed. This is how the age of a crater is estimated, by dating the blocks that the impact brought to the surface.

## Check questions {#controllo}

::: esercizio The binding of deuterium [medio]
Deuterium has an atomic mass of 2.014102 units. Work out its binding energy per nucleon and compare it with that of helium-4.
>>> soluzione
The mass defect is $1.007825 + 1.008665 - 2.014102 = 0.002388$ units, that is about 2.22 megaelectronvolts, 1.11 per nucleon: six times less than helium. Deuterium is a loosely bound nucleus, and this is why the fusion of hydrogen into helium releases so much energy.
:::

::: esercizio Three half-lives [base]
A rock contains today one eighth of the potassium-40 that it had when it solidified. How old is it?
>>> soluzione
One eighth corresponds to three halvings, that is about $3 \times 1.25 = 3.75$ billion years.
:::
