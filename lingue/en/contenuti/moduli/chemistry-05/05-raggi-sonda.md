---
id: m05
titolo: The X-rays of the old probe
sottotitolo: The fluorescence spectrum recorded by an automatic probe on a rock of {{pianeta}}, to be read with Moseley’s law so as to recognise the elements and uncover a deceptive line
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: atomic number and Moseley's law; periods, groups and blocks; ionisation energy; orders of magnitude
fonti: H. G. J. Moseley, The high-frequency spectra of the elements, Philosophical Magazine 26 (1913) 1024-1034; A. C. Thompson et al., X-ray Data Booklet, Lawrence Berkeley National Laboratory, 3rd edition, 2009, table of the energies of the emission lines; R. Gellert et al., Alpha particle X-ray spectrometer (APXS): results from Gusev crater and calibration report, Journal of Geophysical Research 111 (2006) E02S05; Book of the galaxy, chapter “Periodicity and effective charge”, section “The atomic number”
---
## The probe {#sonda}

Long before the station existed, an automatic probe landed on {{pianeta}} to study its ground. Today it stands still on a plateau a few hours’ walk from {{colonia}}, covered with frost, but its memory has been recovered. Among the data is the spectrum from an instrument that bombarded the rocks with particles and X-rays and recorded their fluorescence: every element struck emits X-rays with characteristic energies, the same lines that Henry Moseley measured in 1913. The detector worked better in the cold, and the probe took its measurements at night. Ayşe Yıldız has extracted the spectrum of a dark rock and handed it to the class with a single instruction: recognise the elements using only Moseley’s law, without tables.

## The data {#dati}

The instrument records the number of photons as a function of their energy. Each peak corresponds to a line of an element; its position says which element, its height gives an indication of the quantity.

| Peak | Energy (keV) | Counts |
|---|---|---|
| 1 | 1.25 | 820 |
| 2 | 1.49 | 1540 |
| 3 | 1.74 | 5200 |
| 4 | 2.31 | 610 |
| 5 | 2.62 | 280 |
| 6 | 3.31 | 450 |
| 7 | 3.69 | 2900 |
| 8 | 4.51 | 520 |
| 9 | 5.90 | 340 |
| 10 | 6.40 | 9800 |
| 11 | 7.06 | 1270 |
| 12 | 7.48 | 90 |
| 13 | 8.64 | 70 |
| 14 | 14.17 | 60 |
| 15 | 15.78 | 110 |

The resolution of the instrument is about 0.15 keV: two lines closer than that merge into a single peak.

## The method {#metodo}

For the $\mathrm{K}\alpha$ line Moseley’s law, in the form of the Bohr model with the charge screened by one unit, gives

$$E \simeq 10.2\un{eV}\,(Z-1)^2\qquad\Longrightarrow\qquad Z \simeq 1 + \sqrt{\frac{E}{10.2\un{eV}}}.$$

For peak 3, at 1740 electronvolts, one obtains $Z \simeq 1 + 13.06 = 14.06$: silicon. Repeating the calculation for all the peaks gives almost whole numbers: 12.1 for the first, magnesium; 13.1 for the second, aluminium; 16.0 for sulfur, 17.0 for chlorine, 19.0 for potassium, 20.0 for calcium, 22.0 for titanium, 25.1 for manganese, 26.1 for iron, 28.1 for nickel, 30.1 for zinc. For the two high-energy peaks one finds 38.3 and 40.3, that is, strontium and zirconium: the deviation from the whole number grows with atomic number, because the real screening is not exactly one unit and the inner electrons of heavy atoms move at speeds for which the Bohr model is no longer enough.

## The deceptive line {#inganno}

Peak 11, at 7.06 keV, gives $Z \simeq 27.3$: the calculation suggests cobalt, whose $\mathrm{K}\alpha$ line falls at 6.93 keV. The difference, 0.13 keV, is close to the resolution of the instrument, and the conclusion seems reasonable. But Ayşe asks the class to look at the counts. Peak 11 contains about 13 per cent of the counts of the iron peak, and that ratio is just the one expected between the $\mathrm{K}\beta$ line and the $\mathrm{K}\alpha$ line of iron. The $\mathrm{K}\beta$ line arises when the vacancy in the shell $n = 1$ is filled by an electron from the shell $n = 3$ instead of the shell $n = 2$: the jump is longer and the energy greater. For iron it falls at 7.06 keV. Peak 11 is therefore iron a second time.

Confirmation comes from the other elements. If there were cobalt in a quantity comparable to nickel, its $\mathrm{K}\beta$ line would appear too, around 7.65 keV, and the spectrum does not show it. The lesson is general: an identification based on a single line is fragile, and it becomes solid when all the expected lines of an element are in their place with the right intensities.

## A line from the data {#retta}

Plotting on a graph the square root of the energy of the $\mathrm{K}\alpha$ peaks against the assigned atomic number, the points fall on a straight line. Between magnesium, with $\sqrt{E} \simeq 35.4\un{eV^{1/2}}$, and iron, with about 80.0, the slope is $(80.0 - 35.4)/(26 - 12) \simeq 3.19$, the predicted value, $\sqrt{10.2}$. It is the same graph that convinced Moseley that the ordinal number of the elements was a physical quantity, and that the atomic numbers of his samples were all consecutive.

## Counts and quantity {#quantita}

The temptation to read the counts as concentrations must be resisted. Iron has the highest peak, and the rock is certainly rich in iron, but the ratio between the counts of iron and those of magnesium exaggerates the difference between their quantities. Light elements emit X-rays less often, because an excited atom tends to get rid of the energy by ejecting another electron instead of emitting a photon; their X-rays, being of low energy, are moreover absorbed by the rock itself and by the air between rock and detector. On Earth portable instruments struggle to see elements lighter than magnesium; on {{pianeta}}, with an atmosphere of {{pBar|2}} bar, the absorption by the air is much smaller. Going from counts to concentrations takes calibrations with rocks of known composition, which the probe carried with it on a small plate.

## What the rock said {#roccia}

Put together, the elements recognised tell the story of the rock. Silicon, magnesium, iron, calcium and aluminium in abundance, with little potassium and some titanium, are the signature of a basalt, a dark volcanic rock made of silicates of iron and magnesium. Sulfur and chlorine, present in larger quantities than a basalt usually contains, point instead to salts deposited on the surface, perhaps by ancient waters that evaporated or by volcanic gases. Nickel, zinc, strontium and zirconium, in traces, are the elements geochemists use as fingerprints to recognise the origin of a rock. The probes sent to Mars have found a similar composition in the Martian ground, basalt covered by a film of sulfates and chlorides. Moseley’s law, born to put the table in order, has become a tool for reading the history of planets.

## Questions about the data {#esercizi}

::: esercizio One more peak [medio]
In a second spectrum a peak appears at 8.05 keV. Use Moseley’s law to identify the element, and say where you should find its $\mathrm{K}\beta$ line, knowing that for the elements in that region it falls at about 1.1 times the energy of the $\mathrm{K}\alpha$.
>>> soluzione
$Z \simeq 1 + \sqrt{8050/10.2} \approx 29.1$: copper. The $\mathrm{K}\beta$ line should fall around 8.9 keV; the measurement gives 8.90.
:::

::: esercizio The slope [medio]
Calculate the slope of the line between calcium and zinc, using peaks 7 and 13. Compare it with that between magnesium and iron.
>>> soluzione
$\sqrt{3690} \approx 60.7$ and $\sqrt{8640} \approx 93.0$; the slope is $(93.0 - 60.7)/(30 - 20) \approx 3.2$, as between magnesium and iron.
:::
