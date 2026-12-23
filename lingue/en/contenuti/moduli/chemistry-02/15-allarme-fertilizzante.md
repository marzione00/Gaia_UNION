---
id: m15
titolo: The fertiliser alarm
sottotitolo: Chronicle of a detector that went off in front of a load of potassium chloride, and of the sum that restored calm
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:serre-abbandonate, sito:abbandonato
concetti: radioactivity and decays; half-life; isotopic abundance; isotopes; average atomic mass
fonti: International Atomic Energy Agency, Naturally Occurring Radioactive Material (NORM V), Proceedings Series, IAEA, Vienna, 2008, for the activity of potassium in fertilisers; J. Meija et al., Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraph “Radioactivity”
c-wk: 39.098/74.55
c-nk: 1000*wk/39.098
c-n40: nk*1.17e-4*6.02214076e23
c-lam: ln(2)/(1.248e9*3.15576e7)
c-act: n40*lam
c-mass: 600
c-acar: act*mass/1e6
c-body: 70*0.002*1000*31
---
## The bulletin {#bollettino}

The bulletin of {{colonia}} for the fortieth day of the season reports an episode that for a few hours threw the warehouse into agitation. A load of six hundred kilograms of potassium chloride, the fertiliser for the greenhouses, which had arrived with the last shuttle and was stored in the depot of the old abandoned greenhouses, set off the radioactivity detector installed at the gate of the depot. The detector, calibrated to signal an increase in the counts to more than double the natural background, recorded a value almost three times as high. The warehouseman closed the gate and called Lucía Ferraro, the radiation protection technician.

## The first hypothesis {#ipotesi}

The warehouseman’s first hypothesis was contamination: a sack of the load might have touched, during the journey, a radioactive material from some other shipment. Lucía arrived with the portable detector, measured the background far from the sacks, then approached the load and passed the instrument over it sack by sack. The counts were higher close to the sacks, but equal for all of them, with no sack more active than the others. Accidental contamination would almost certainly have given an increase concentrated at one point. Lucía formulated another hypothesis and checked it with a calculation.

## The calculation {#conto}

Natural potassium contains three isotopes: potassium-39, about 93.3%, potassium-41, about 6.7%, and a small fraction of potassium-40, about 0.0117%. Potassium-40 is radioactive, with a half-life of about 1.25 billion years. Every substance that contains potassium is therefore weakly radioactive, and potassium chloride, which contains a lot of it, is more so than almost any other common material.

Lucía calculated the activity of a kilogram of potassium chloride. The mass fraction of potassium in the compound is the ratio between the atomic mass of potassium and the formula mass: $39.098/74.55 \approx {{wk|3}}$. A kilogram of chloride therefore contains about {{nk|2}} moles of potassium, and of these 0.0117% is potassium-40: about {{n40}} nuclei. The decay constant of potassium-40 is $\lambda = \ln 2/t_{1/2} \approx {{lam}}$ per second. The activity is

$$A = \lambda N \approx {{act|0}}\un{Bq} ,$$

that is about sixteen thousand decays per second for every kilogram of fertiliser. The whole load, six hundred kilograms, has an activity of about {{acar|1}} million becquerels. The detector at the gate, which normally measures nothing but the natural background of the regolith and of the walls of the depot, had simply seen, for the first time, a large quantity of potassium all together.

## How the detector counts {#rivelatore}

The detector at the gate is a large scintillator crystal coupled to a photomultiplier: every gamma photon that deposits energy in the crystal produces a flash of light, which the photomultiplier turns into an electrical pulse. The instrument counts the pulses in ten-second intervals and compares the count with the background, that is with the number of pulses that arrive when there is nothing in the gate. The background of the depot was about fifty pulses per second, due to the potassium, thorium and uranium of the regolith and of the walls and to cosmic rays.

Decays are random events, and the background count fluctuates too. For a count of $N$ events the typical fluctuation is about $\sqrt N$: in ten seconds the background gives about five hundred pulses, with fluctuations of some twenty. A count double the background, a thousand pulses, exceeds the average value by more than twenty times the typical fluctuation, and rules out chance. The alarm, then, signalled a real increase; it remained to find out where it came from.

## A comparison for understanding {#confronto}

The number, by itself, impressed the warehouseman. Lucía put it into perspective. The human body too contains potassium, about two grams for every kilogram of mass: in a person of seventy kilograms the activity of the potassium-40 is about {{body|0}} becquerels, roughly a quarter of that of a kilogram of fertiliser. The settlers who work in the depot have always carried with them a radioactive source of the same nature. The load is more active because it is much larger and much richer in potassium.

For the dose received by those who work beside the sacks, the energy of the radiation and the distance count as well. Potassium-40 emits beta electrons, almost all of which are stopped by the sacks themselves, and in about one decay in nine a gamma photon of 1.46 megaelectronvolts, which is the radiation seen by the detector. Lucía estimated that a warehouseman who spent an hour a day beside the load would receive in a year an additional dose much lower than the one the settlers receive in any case from cosmic rays, which on an airless planet reach the surface and are screened by nothing but the walls of the domes and the regolith that covers them.

## The decisions {#decisioni}

The meeting of the following day took three decisions, recorded in the bulletin. The first was to reopen the gate and deliver the fertiliser to the greenhouses, because it presented no particular risk. The second was to change the procedure of the detector: instead of a fixed threshold, the gate would record for each load the ratio between the counts and the mass, and would signal only the loads with an anomalous ratio for the type of material declared. The third was to add to the warehouse register a list of common naturally radioactive materials, with their typical activity: potassium chloride, some thorium minerals used in alloys, the ashes of the waste combustion plant.

The bulletin closes with a note by Lucía: the alarm was not wrong, because the detector had correctly measured a real increase in radiation. What was wrong was the rule that translated the measurement into an alarm, because it did not take into account that some materials are radioactive through their very isotopic composition.

## Check questions {#controllo}

::: esercizio Dietary table salt [medio]
A “low-sodium” table salt contains 50% by mass of potassium chloride. Estimate the activity of a 300-gram jar.
>>> soluzione
The jar contains 150 grams of potassium chloride, with an activity of about ${{act|0}} \times 0.150 \approx 2500$ becquerels. It is a value comparable to that of a part of the human body and free of risk; a sensitive detector, however, can tell it from the background.
:::

::: esercizio In a billion years [base]
By how much will the activity of the load be reduced in 1.25 billion years? And in a hundred years?
>>> soluzione
In 1.25 billion years, one half-life, the activity will be half today’s. In a hundred years it will be practically identical: with so long a half-life, the change is a few parts in a hundred million.
:::
