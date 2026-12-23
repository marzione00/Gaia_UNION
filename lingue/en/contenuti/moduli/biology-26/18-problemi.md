---
id: m18
titolo: Problem bank on water and habitability
sottotitolo: Thirteen problems on three levels, with the numbers of {{pianeta}} and of Mars
tipo: problemi
livello: applica
minuti: 70
luogo: base
concetti: vapour pressure and boiling; triple point; sublimation; water activity; habitable environment and inhabited environment; dating by crater counting; ice in cold traps; loss of the atmosphere; habitable zone; sedimentary rocks and water minerals
fonti: Book of the galaxy, chapters “Mars: water and past habitability” and “Searching for life on Mars”; original problems written for this planet
c-seff: (round(Lstar*100)/100)/(round(a*100)/100)^2
c-xh: (4.18*30+334)/(2450+4.18*30+334)
c-t2: 1/(1/373.15-8.314/42000*ln(70/101.3))-273.15
c-vn: sqrt(2*1.380649e-23*1000/(44*1.6605e-27))
c-lc: (vesc*1000/vn)^2
c-p130: exp(9.550426-5723.265/130+3.53068*ln(130)-0.00728332*130)
c-s130: sqrt(18.015e-3/6.022e23/(2*3.14159265*1.380649e-23*130))
c-j130: p130*s130
c-m130: j130*3.156e13
c-h130: m130/917
---
## How to use the bank {#uso}

The problems are divided into three levels. Those of the basic level require a definition or a comparison; those of the intermediate level a calculation with a relation of the unit; those of the advanced level a reasoning with several passages or the criticism of an assertion. The solutions are brief: it is worth writing one’s own before reading them.

## Basic level {#base}

::: esercizio The triple point [base]
At a pressure of 400 Pa, which phases of water can exist? And at 2000 Pa and 10 °C?
>>> soluzione
At 400 Pa, below the triple point, ice and vapour alone. At 2000 Pa and 10 °C the pressure exceeds the one of the triple point and also the vapour pressure of water at 10 °C, about 1230 Pa: the liquid water is stable.
:::

::: esercizio Habitable or inhabited [base]
Classify: a) an ancient lake with clays, nitrates and minerals of oxidised and reduced iron; b) a rock with stromatolites and confirmed microfossils; c) a brine with a water activity of 0.4.
>>> soluzione
a) Habitable environment, with no proofs of life. b) Inhabited environment. c) Environment not habitable for the known organisms, because the activity of the water is below the limits observed.
:::

::: esercizio The right witness [base]
Which witness of the water indicates a lake that dried up almost entirely? Which one a current of a river?
>>> soluzione
A sequence of salts that arrives at the rock salt indicates an almost complete evaporation. Rounded pebbles in a conglomerate and oblique festooned laminae indicate a current.
:::

::: esercizio Flux [base]
Calculate the flux received by {{pianeta}} with respect to the terrestrial one, with a star of a luminosity {{Lstar|2}} times the one of the Sun and an orbit of {{a|2}} AU.
>>> soluzione
$S/S_\oplus = {{Lstar|2}}/{{a|2}}^2 \approx {{seff|2}}$.
:::

## Intermediate level {#intermedio}

::: esercizio The glass at 30 degrees [medio]
A glass of water at 30 °C is taken into the vacuum. Estimate the fraction that evaporates before the rest freezes.
>>> soluzione
$x = (4.18 \times 30 + 334)/(2450 + 4.18 \times 30 + 334) \approx {{xh|2}}$: about 16%.
:::

::: esercizio The habitat at 70 kPa [medio]
With the equation of Clausius and Clapeyron and $L = 42$ kJ/mol, at what temperature does water boil in a habitat at 70 kPa?
>>> soluzione
$1/T_2 = 1/373.15 - (8.314/42{,}000)\ln(70/101.3)$, which gives about {{t2|0}} °C.
:::

::: esercizio The brine [medio]
Above a brine at 20 °C the vapour pressure of the water is 1.6 kPa; the one of pure water is 2.34 kPa. Calculate the activity of the water and compare it with the threshold of the special regions.
>>> soluzione
$a_\mathrm{w} = 1.6/2.34 \approx 0.68$, above the threshold of 0.5 of the special regions and below the limit of 0.9 of the greater part of the bacteria.
:::

::: esercizio Two counts [medio]
A terrain of 1000 km² has 16 craters of at least 1 km; another of 4000 km² has 36 of them. Calculate the densities with the uncertainties and decide whether the ages are distinguishable.
>>> soluzione
First: $16{,}000 \pm 4000$ per million km². Second: $9000 \pm 1500$. The difference, 7000, is larger than the sum of the uncertainties, 5500: the first terrain is probably older.
:::

::: esercizio The escape of the carbon dioxide [medio]
Calculate the Jeans parameter for carbon dioxide at 1000 K on {{pianeta}}, with an escape velocity of {{vesc|1}} km/s.
>>> soluzione
The typical velocity is $\sqrt{2kT/m} \approx {{vn|0}}$ m/s; the parameter is worth $(v_\mathrm{escape}/v)^2 \approx {{lc|0}}$, far above a few tens: the thermal escape of the carbon dioxide is negligible.
:::

## Advanced level {#avanzato}

::: esercizio The dilution of the ice [avanzato]
The neutron spectrometer sees an area of 30 km on a side and measures a signal equivalent to 2% of ice distributed uniformly. The crater in shadow has a diameter of 10 km. Estimate the concentration in the crater and indicate the limit of the estimate.
>>> soluzione
The area of the crater is about $\pi \times 5^2 \approx 79$ km² out of 900 km², about one eleventh. If all the signal comes from the crater, the concentration is about $11 \times 2\% = 22\%$. The estimate supposes that the rest of the area is entirely dry and that the instrument weights all the points of the area seen in the same way.
:::

::: esercizio The opinion on the meteorite [avanzato]
A colleague asserts that a meteorite of {{pianeta}} with simple organic molecules proves that the planet was inhabited. Write in four lines an answer that uses the distinction between candidate and confirmed biosignatures.
>>> soluzione
Simple organic molecules also form with no life, for example in the primitive meteorites, and they can be contaminations. They are at most a weak candidate biosignature. Independent biosignatures would be needed, such as structures, isotopic signatures or molecular regularities typical of biology, and the exclusion of the explanations with no life.
:::

::: esercizio The ice at 130 K [avanzato]
At 130 K the vapour pressure of the ice is about {{p130}} Pa. Estimate, with the formula of Hertz and Knudsen, the thickness lost in a million years and decide whether a deposit one metre thick survives for a billion years.
>>> soluzione
$J = p\sqrt{m/(2\pi kT)} \approx {{j130}}$ kg/(m²·s). In a million years, about $3.2 \times 10^{13}$ s, about {{m130|0}} kg/m² are lost, that is, about {{h130|1}} m of ice. A deposit of one metre would disappear in a few million years: at 130 K the ice is not stable over geological times.
:::

::: esercizio The forest and the habitable zone [avanzato]
Explain why the forest of {{pianeta}} is compatible with the physics of the climate even though the planet today is found inside the optimistic border of the habitable zone.
>>> soluzione
The forest is about 3.5 billion years old, when the star was about 25% less luminous and the flux was about 1.56 times the terrestrial one. For a dry planet, with little water confined to basins, the inner border of the habitable zone corresponds to about 1.69 times the terrestrial flux: the planet could therefore maintain liquid water then and no longer today.
:::
