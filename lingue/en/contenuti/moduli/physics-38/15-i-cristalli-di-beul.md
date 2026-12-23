---
id: m15
titolo: The Beul crystals
sottotitolo: Bridge built in a cavity opened by erosion in the wall of a canyon, where gypsum crystals fifteen metres long grew underwater for hundreds of thousands of years, to see how uranium and thorium date crystals, stalagmites and corals, and how the physics of the nucleus becomes a tool of geology and of the history of climate
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:cristalli
concetti: radiometric dating; activity and decay chains; decay law and half-life
fonti: Book of the galaxy, chapter “Nuclei, decays and dating”, paragraphs “The law of radioactive decay” and “Radiometric dating”; for the Naica crystals, A. E. S. Van Driessche and collaborators, Proceedings of the National Academy of Sciences 108, 15721, 2011, and L. Sanna, P. Forti and S.-E. Lauritzen, Acta Carsologica, 2011; the colony’s measurements are invented
c-tu: -ln(1-0.808)/(0.6931/75584)/1000
c-tup: tu*365.25/year
---
## The Beul cavity {#beul}

In a side canyon, a few hours by vehicle from {{colonia}}, erosion has opened the rock wall and uncovered a cavity full of crystals. They are gypsum crystals, transparent as glass, up to fifteen metres long and as thick as tree trunks. They grew for hundreds of thousands of years in water saturated with calcium sulphate, at an almost constant temperature, before the water table dropped and the cavity was left dry. Viviana Castelbarco brings Arnaldo Sabatini and Gualtiero Sormani there. She wants to show them a bridge between the things studied so far and two different sciences: geology, which wants to know when that water was there, and climatology, which on Earth uses the same method to reconstruct the climates of the past.

## Giants that grew slowly {#naica}

On Earth the largest known gypsum crystals stand in a cave of the Naica mine, in Mexico, three hundred metres down. The largest is 11.4 metres long. To understand how long they had taken, in 2011 Alexander Van Driessche and collaborators measured in the laboratory the growth rate of gypsum in the water of the mine, with an interferometric microscope able to see displacements of a fraction of a nanometre. At 55 degrees they found the slowest growth ever measured: about $1.4\cdot10^{-5}$ nanometres per second, a little more than one nanometre a day. At that pace a crystal one metre thick takes almost a million years.

Gypsum grows slowly in those caves for a chemical reason. Below about 58 degrees, in water, the stable form of calcium sulphate is gypsum; above, it is anhydrite, its form without water. Water that cools slowly to just below that temperature dissolves the anhydrite and deposits gypsum, always close to equilibrium, and the few crystals that are born grow for a long time instead of multiplying. Viviana remarks that the planet’s average temperature, about {{Tc|0}} degrees, makes it plausible that underground the water stayed for a long time just below that threshold.

## The uranium-thorium clock {#uth}

The ages of these crystals are measured with a clock that exploits a decay chain out of equilibrium. Uranium dissolves well in groundwater, thorium hardly at all. A crystal growing from the water therefore takes in a little uranium and almost no thorium. In the uranium-238 chain there is uranium-234, and its direct daughter is thorium-230, with a half-life of about 75,600 years. When it has just formed, the crystal has no thorium-230; from that moment the thorium-230 grows, until its activity reaches that of the uranium that produces it, as in the secular equilibrium studied in another module.

If the uranium-234 is in equilibrium with the uranium-238, the ratio between the activity of thorium-230 and that of uranium grows as
$$\frac{A_{230}}{A_{234}}=1-e^{-\lambda_{230}t},$$
and by measuring it one derives the age. The ratio climbs towards 1 and comes so close to it that, after about half a million years, the difference becomes too small to be measured: beyond that, the clock stops. With modern mass spectrometers samples of a few milligrams are dated with uncertainties of a few hundred years on ages of a hundred thousand. Stein-Erik Lauritzen, dating the Naica crystals with this method, found that they grew for at least half a million years.

## The measurements at Beul {#misure}

With a thin drill Viviana took a sample of the outermost layer of a crystal, the last to be deposited before the water disappeared. The ratio between the activities of thorium-230 and uranium-234 turned out to be 0.808, and the age is about {{tu|0}} thousand years, about {{tup|0}} thousand of the planet’s years. The core of the crystal gave a ratio too close to 1 to be told apart from equilibrium: it is more than half a million years old. The crystal therefore grew for at least three hundred thousand years, and the water table dropped, leaving the cavity dry, about a hundred and eighty thousand years ago.

Gualtiero connects the result with the petrified forest. Thirty million years ago the planet had large trees; as late as a hundred and eighty thousand years ago there was abundant warm water beneath this canyon. Today the colony has to pump its water from deep aquifers, and one outpost has been abandoned because the ice in the ground had run out. The dates of the gypsum say when the water went down, a piece of data that the geologists of {{colonia}} will use to estimate how long the aquifers still in use will last.

## The bridge with climate {#clima}

On Earth the same clock has changed climatology. The stalagmites of caves grow layer upon layer from the water that drips from the ceiling; each layer is dated with uranium and thorium, and the oxygen isotope composition of the same layer records the rains of that time. In 2001 Yongjin Wang and collaborators published the history of the Asian monsoon between seventy-five thousand and ten thousand years ago, reconstructed from the stalagmites of the Hulu cave, in China, with dates precise to a few hundred years. Fossil corals, dated in the same way, mark instead the height of the sea in the warm periods between glaciations. Viviana points out that a decay with a half-life of seventy-five thousand years, discovered out of curiosity in the uranium chain, has become the calendar of the ice ages.

Arnaldo suggests looking for a stalagmite in the canyon. Viviana approves: if there are caves with such formations on the planet, their history could say when the last wet season ended, and the physics of nuclei, once again, would serve to read the climate.

## Check questions {#controllo}

::: esercizio The age of the outer layer [medio]
With a half-life of thorium-230 of 75,600 years and a ratio between the activities of 0.808, work out the age of the outer layer.
>>> soluzione
$\lambda=0.693/75{,}600\approx9.17\times10^{-6}$ per year, and $t=-\ln(1-0.808)/\lambda=1.650/9.17\times10^{-6}\approx{{tu|0}}\,000$ years.
:::

::: esercizio The limit of the clock [medio]
What is the ratio between the activities after 500,000 years? If the measurements have an uncertainty of one thousandth on the ratio, why does the clock become useless a little beyond that age?
>>> soluzione
$1-e^{-9.17\times10^{-6}\times500{,}000}=1-e^{-4.59}\approx0.990$. By now the ratio changes by about one thousandth every ten thousand years, and an uncertainty of one thousandth corresponds to about ten thousand years; a little beyond, the variation becomes smaller than the uncertainty and the ratio cannot be told apart from 1.
:::

::: esercizio One nanometre a day [base]
At $1.4\times10^{-5}$ nm/s, by how much does a face of a crystal grow in a year? How long does it take for half a metre?
>>> soluzione
$1.4\times10^{-5}\times3.156\times10^7\approx440$ nm per year, less than half a micrometre. For half a metre it takes $0.5/4.4\times10^{-7}\approx1.1\times10^6$ years.
:::
