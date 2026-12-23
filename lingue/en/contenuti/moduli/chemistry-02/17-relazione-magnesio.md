---
id: m17
titolo: Report on the atomic mass of magnesium
sottotitolo: From the ion currents of a spectrum to the isotopic abundances and the average mass, with the brief for the report and the marking grid
tipo: relazione
livello: approfondisci
minuti: 90
luogo: sito:abbandonato
concetti: mass spectrometry; isotopic abundance; average atomic mass; isotopes; atomic mass unit
fonti: J. Meija et al., Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; M. Wang et al., The AME 2020 atomic mass evaluation, Chinese Physics C 45 (2021) 030003; JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement, BIPM, 2008; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraphs “The mass spectrometer” and “The average atomic mass”
c-i24: 157.3
c-i25: 20.03
c-i26: 22.11
c-r25: i25/i24*1.003
c-r26: i26/i24*1.006
c-s: 1+r25+r26
c-x24: 1/s*100
c-x25: r25/s*100
c-x26: r26/s*100
c-mm: (23.985042+r25*24.985837+r26*25.982593)/s
c-d1: (23.985042+r25*1.002*24.985837+r26*25.982593)/(1+r25*1.002+r26)
c-um: abs(d1-mm)*sqrt(2)
c-dev: (mm-24.305)*1000
---
## The context {#contesto}

In an old abandoned building on the edge of {{colonia}}, which the first settlers used as a laboratory before the domes were ready, Matteo Brizzi has found a register with a series of measurements of magnesium, made on a sample of olivine, the green mineral of the planet’s basalts. The register contains the ion currents measured by the spectrometer and the day’s calibration factors, but no calculation. Ingrid Solheim proposes making a scientific writing exercise of it: deriving from the raw data the abundances of the three isotopes of magnesium and the average atomic mass of the sample, estimating its uncertainty and comparing the result with the reference value on Earth.

## The data of the register {#dati}

| Mass | Ion current (pA) | Calibration factor |
|---:|---:|---:|
| 24 | {{i24|1}} | reference |
| 25 | {{i25|2}} | 1.003 |
| 26 | {{i26|2}} | 1.006 |

The ion currents are proportional to the number of ions of each isotope that arrive at the detector. The calibration factors correct the discrimination of the instrument, that is its tendency to record the heavier ions with a slightly different efficiency from the light ones. They were obtained on the same day by measuring a reference material with certified abundances: the true ratio between magnesium-25 and magnesium-24 turned out to be 1.003 times the measured ratio, that between magnesium-26 and magnesium-24 1.006 times.

The masses of the three nuclides, from the international evaluation of atomic masses, are 23.985042, 24.985837 and 25.982593 units.

## The method {#metodo}

The calculation proceeds in three steps. First one forms the ratios between the currents of the minor isotopes and that of magnesium-24, and multiplies them by the calibration factors:

$$R_{25} = \frac{I_{25}}{I_{24}}\,K_{25}, \qquad R_{26} = \frac{I_{26}}{I_{24}}\,K_{26} .$$

Then one derives the abundances, which must add up to one:

$$x_{24} = \frac{1}{1 + R_{25} + R_{26}}, \qquad x_{25} = R_{25}\,x_{24}, \qquad x_{26} = R_{26}\,x_{24} .$$

Finally the average mass is the sum of the masses weighted by the abundances. With the data of the register one obtains ratios of {{r25|5}} and {{r26|5}}, abundances of {{x24|2}}%, {{x25|2}}% and {{x26|2}}%, and an average mass of {{mm|4}} units.

## An estimate of the uncertainty {#incertezza}

The register states that every ratio between currents is reproducible to within about 0.2%. To see how much this uncertainty weighs on the average mass, one can repeat the calculation increasing one of the two ratios by 0.2% and observing how much the result changes; increasing $R_{25}$ the average mass becomes {{d1|5}}. Considering that both ratios are uncertain in a similar and independent way, the uncertainty on the average mass comes out at about {{um|5}} units, that is two ten-thousandths. The value found differs from the reference value on Earth, 24.305, by about {{dev|1}} thousandths of a unit: a difference greater than the estimated uncertainty.

## How much magnesium can vary {#variazioni}

The discussion needs an order of magnitude. In materials on Earth the ratio between magnesium-26 and magnesium-24 varies through fractionation by a few parts per thousand at most, among waters, rocks and organisms. A variation of one part per thousand in that ratio shifts the average mass by about two ten-thousandths of a unit. To shift it by three thousandths would take a fractionation of over ten parts per thousand, much larger than is observed in basalts on Earth.

There is, however, one known case of stronger anomalies. In some light-coloured inclusions of certain meteorites, the oldest minerals of the solar system, magnesium-26 is in excess because it was produced there by the decay of aluminium-26, a radioactive isotope with a half-life of about seven hundred thousand years, present at the beginning of the solar system and today extinct. The anomalies, discovered in the 1970s, are the proof that aluminium-26 was still active when those minerals formed. For an olivine from a basalt of {{pianeta}}, formed much later, similar anomalies would be unexpected: this argument too suggests looking first for an error in the data.

## The brief {#consegna}

Write a report of about three pages containing:

- an aim, formulated as a question: does the average atomic mass of the magnesium of this olivine coincide with that on Earth?
- a description of the principle of the mass spectrometer and of the meaning of the ion currents, in half a page at most;
- the raw data and the calibration factors in a table, with the units;
- the calculation of the corrected ratios, of the abundances and of the average mass, with all the steps;
- the estimate of the uncertainty of the average mass, explaining the method used;
- a discussion of the difference between the value found and that on Earth, considering at least three possible explanations: an error in the calibration factors, an underestimated uncertainty, a real difference in the isotopic composition of the planet’s magnesium;
- a conclusion saying which additional measurement would make it possible to choose between the explanations.

## The marking grid {#griglia}

| Criterion | What is looked at | Marks |
|---|---|---:|
| Aim and structure | Clear question, sections in order, text readable by someone who has not seen the register | 3 |
| Principle of the instrument | Correct and concise explanation of the link between ion current and abundance | 3 |
| Calculations | Correct and checkable ratios, abundances and average mass, with a consistent number of figures | 5 |
| Uncertainty | Method stated, plausible result, distinction between random uncertainty and systematic correction | 4 |
| Discussion | At least three explanations, each assessed with arguments | 3 |
| Conclusion | Proposal of a measurement that discriminates between the explanations | 2 |

The total is twenty marks. Ingrid adds a note for the writers: a difference of three thousandths of a unit on the mass of magnesium would be a scientifically remarkable result, because natural processes shift the abundances of magnesium much less. Before maintaining it, a good report must have carefully ruled out the ordinary explanations.

## Check questions {#controllo}

::: esercizio Without calibration [medio]
Recalculate the average mass ignoring the calibration factors. By how much does the result change? What does this say about the importance of calibration?
>>> soluzione
Without the factors the ratios are about 0.12734 and 0.14056, the abundances about 78.87%, 10.04% and 11.09%, and the average mass about 24.3070. The difference from the correct value, about 1.3 thousandths of a unit, is over six times the random uncertainty: without calibration the result would be dominated by a systematic error, which repeating the measurements would not reveal.
:::
