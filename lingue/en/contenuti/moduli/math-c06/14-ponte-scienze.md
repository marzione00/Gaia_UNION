---
id: m14
titolo: The meteorite and the other exponentials
sottotitolo: [sottotitolo] Dating, reaction rates, medicines and pH: the same mathematics in four sciences
tipo: ponte
livello: approfondisci
minuti: 35
luogo: minore:meteorite
concetti: radioactive decay and dating; the number e and continuous growth; natural logarithm; logarithmic scales (decibels, magnitudes, pH); half-life; exponential equations
fonti: [fonti] Matematica di base, course book; Book of the galaxy, chapters “Acids, bases and pH” and “Reaction rates”; A. Bouvier, M. Wadhwa, The age of the Solar System redefined by the oldest Pb-Pb age of a meteoritic inclusion, Nature Geoscience 3 (2010); S. Arrhenius, Über die Reaktionsgeschwindigkeit bei der Inversion von Rohrzucker durch Säuren (1889)
c-tK: 1.248
c-ageS: 4.568
c-nK: ageS/tK
c-fK: 100*0.5^nK
c-Ea: 50000
c-TE: 288
c-ark: exp(Ea/8.314*(1/TE-1/T))
c-t2f: 6
c-dose: 100*0.5^(24/t2f)
c-ph3: 10^(-3)
---
## [tit] A stone older than the planet {#sasso}

The meteorite of the area is a block of iron and nickel half buried in a ring of churned-up earth. The colony’s geologist has sampled it and taken the fragment to the laboratory, where a chemist, a biologist and a doctor work together. Each of them, looking at the results of the analyses, recognised the same mathematics in their own work: exponentials and logarithms. This module follows the fragment from one laboratory to another.

## [tit] Geology: the age of the stone {#eta}

Meteorites are the oldest materials we can touch. On Earth, the oldest inclusions found in some meteorites have an age of about {{ageS|3}} billion years, measured with the decay of uranium into lead: it is the age attributed to the formation of the Solar System. A meteorite that has fallen on {{pianeta}} might have a similar age with respect to the system of its star.

Dating is based on exponential decay. If an isotope has half-life $t_{1/2}$, the fraction of original nuclei left after a time $t$ is $(1/2)^{t/t_{1/2}}$, and the time is obtained from the fraction with a logarithm:

$$t = t_{1/2}\,\frac{\ln(N_0/N)}{\ln 2} .$$

For potassium-40, with a half-life of {{tK|3}} billion years, in a mineral formed {{ageS|3}} billion years ago about {{nK|2}} half-lives have passed, and of the initial potassium-40 about {{fK|0}} nuclei in a hundred are left. The mathematics is that of the radioactive dice, with a half-life of billions of years instead of four throws.

## [tit] Chemistry: reactions in the heat of the planet {#reazioni}

The colony’s chemist deals with a more everyday matter: the preservation of food. On the surface of {{pianeta}} the average temperature is about {{Tc|0}} °C, and in badly insulated warehouses food spoils quickly. The rate of many chemical reactions grows with temperature according to the Arrhenius law, proposed by the Swedish chemist Svante Arrhenius in 1889:

$$k = A\,e^{-E_a/(RT)},$$

where $E_a$ is the activation energy of the reaction, $R$ the gas constant and $T$ the absolute temperature. The law contains an exponential with the temperature in the denominator of the exponent. To compare two temperatures it is best to take the ratio, in which the constant $A$ cancels:

$$\frac{k_2}{k_1} = e^{\frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)} .$$

For a spoilage reaction with an activation energy of 50 kJ/mol, going from the Earth’s average temperature, about 288 K, to that of the planet, about {{T|0}} K, multiplies the rate by a factor of about {{ark|1}}. A difference in temperature of twenty degrees or so produces an effect much larger than linear reasoning would suggest: it is the reason why the colony’s warehouses are underground and refrigerated.

## [tit] Medicine: how long a drug lasts {#farmaco}

The colony’s doctor works with another exponential. Many drugs are eliminated from the body at a rate proportional to their concentration in the blood: the liver and the kidneys remove a fixed fraction of them every hour. The concentration therefore decreases exponentially, and each drug has its own half-life, which goes from a few minutes to many days. For a drug with a half-life of {{t2f}} hours, after one day about {{dose|1}}% of the initial dose is left: four halvings.

The half-life decides the rhythm at which doses are given. If a dose is given at intervals much shorter than the half-life, the drug accumulates; if at much longer intervals, the concentration falls too far between one dose and the next. For many drugs an interval close to the half-life is chosen: the concentration oscillates between a minimum and a maximum which, after a few doses, settle down. The calculation of this regime is a sum of exponentials, one for each dose, and its total is found with the formula for the geometric series. The colony’s doctor checks carefully the half-lives of the drugs brought from the Earth: some depend on body temperature and on the activity of the enzymes, which in a different environment may change.

## [tit] Biology: the bacterial colonies of the fragment {#batteri}

The biologist looked in the fragment for traces of contamination by bacteria brought by the colony, to make sure that the analyses concern the meteorite and not the colonists’ micro-organisms. She put a sample into culture. Bacteria, in favourable conditions, divide at regular intervals: their number grows as $N_0 \cdot 2^{t/t_d}$, with $t_d$ the doubling time, which for many species in the laboratory is twenty or thirty minutes. After ten hours of culture a single cell with a doubling time of thirty minutes would have become about a million cells, $2^{20}$. This makes the test sensitive: even a minimal contamination becomes visible overnight.

## [tit] Chemistry again: the pH of the meltwater {#ph}

The fragment of meteorite contains iron minerals which, in contact with water, may change its acidity. The chemist measures the pH of the meltwater from the ice in which the fragment was washed. The pH is defined as the decimal logarithm, with the sign changed, of the concentration of hydrogen ions expressed in moles per litre:

$$\mathrm{pH} = -\log_{10}[\mathrm{H^+}] .$$

A pH of 3 corresponds to a concentration of {{ph3}} mol/L; each unit less multiplies the concentration by ten. It is a logarithmic scale, like the magnitude of stars and decibels, chosen because the concentrations of hydrogen ions in common solutions vary over more than ten orders of magnitude. The book of the galaxy deals with pH in the chapter on acids and bases, and the planet that hosts that unit makes it the centre of its modules.

## [tit] The common thread {#filo}

The fragment of meteorite has passed through four laboratories, and in each one the same structure has appeared. The decay of nuclei, the elimination of drugs and the multiplication of bacteria follow a law in which the variation is proportional to the quantity present; the rate of reactions depends exponentially on the inverse of the temperature; pH uses the logarithm to compress a quantity that varies over many orders of magnitude. In every case the logarithm serves to answer the inverse question: how much time has passed, what temperature is needed, which concentration corresponds to a measurement. Recognising the common structure makes it possible to carry the methods from one science to another.

## Check questions {#controllo}

::: esercizio [blocco] The refrigerated warehouse [medio]
By what factor does the spoilage of a food, with an activation energy of 50 kJ/mol, slow down if the warehouse goes from 306 K to 278 K, that is from about 33 °C to 5 °C?
>>> soluzione
The ratio of the rates is $e^{(E_a/R)(1/306 - 1/278)}$. The exponent is about $6014 \cdot (0.003268 - 0.003597) \approx -1.98$, and the factor about $e^{-1.98} \approx 0.14$. The spoilage slows down about sevenfold.
:::

::: esercizio [blocco] Dating in reverse [medio]
In a mineral 60% of the initial potassium-40 is left. How old is it?
>>> soluzione
$t = t_{1/2}\ln(1/0.6)/\ln 2 = {{tK|3}} \cdot 0.511/0.693 \approx 0.92$ billion years.
:::
