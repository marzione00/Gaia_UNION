---
id: m11
titolo: The sensor of the airlocks
sottotitolo: How an infrared detector measures carbon dioxide in the airlocks of {{colonia}}, why it sees that gas and ignores nitrogen, and which errors threaten it
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: vibrational levels and infrared spectroscopy; absorption spectroscopy and Beer–Lambert law; energy of a mole of photons; black-body radiation and Wien's law
fonti: M. J. Swickrath, M. Anderson, S. McMillin, Application of commercial non-dispersive infrared spectroscopy sensors for sub-ambient carbon dioxide detection, NASA Johnson Space Center, 2012; D. C. Harris, Quantitative Chemical Analysis, 9th edition, W. H. Freeman, 2015, chapters 18 and 20; Hamamatsu Photonics, NDIR gas sensing: improve your detector design, technical note, 2024; Book of the galaxy, chapter “Atomic levels and spectra”, section “Quantised levels in molecules too”
c-co2p: 100*co2
c-pco2: co2*pBar
---
## What it is for {#scopo}

Anyone returning to {{colonia}} from an outing in the open passes through an airlock. Outside, the air has a pressure of {{pBar|1}} bar and contains {{co2p|0}}% carbon dioxide, that is, a partial pressure of about {{pco2|2}} bar of this gas: breathing it for a few minutes would be fatal. Before the inner door opens, the airlock is emptied and refilled several times with air from the dome, until the carbon dioxide falls below a safety threshold. What decides when the threshold has been reached is a small instrument fixed to the wall, a non-dispersive infrared sensor. At the southern outpost, where the technicians repair a dozen of them a year, Hanne Sørli has taken one apart to explain how it works.

## Why carbon dioxide absorbs the infrared {#perche}

A molecule can vibrate, with its atoms oscillating around their equilibrium positions, and the energy of vibration is quantised too. The distances between vibrational levels correspond to infrared photons. The linear molecule of carbon dioxide has two modes of vibration that matter for the instrument: in the first the two bonds stretch asymmetrically, one lengthening while the other shortens, and the jump to the first excited level absorbs light at about 2349 per centimetre, that is, 4.26 micrometres; in the second the molecule bends, and absorbs at about 667 per centimetre, that is, 15 micrometres.

For a vibration to absorb light, the molecule must, as it vibrates, change the distribution of its charges, that is, its electric dipole moment: only then can the electric field of the wave exchange energy with the motion of the atoms. In carbon dioxide the asymmetric stretch and the bend shift the charges, and they absorb. The molecules of nitrogen and oxygen, made of two identical atoms, vibrate without changing their dipole, which stays zero: they are transparent to thermal infrared. This is why the sensor sees carbon dioxide and ignores nitrogen, the most abundant gas in the domes.

## How it is made {#struttura}

The instrument Hanne has dismantled is a cylinder a few centimetres long. At one end there is a small infrared source, a filament heated to a few hundred degrees, whose black-body spectrum has its maximum right around four micrometres. The gas of the airlock enters the cylinder through a mesh. At the opposite end there are two thermal detectors, each covered by a filter that lets through a narrow band: the first is centred at 4.26 micrometres, where carbon dioxide absorbs; the second at 3.9 micrometres, where no gas in the domes absorbs. The second channel serves as a reference: if the source ages or the window gets dirty, the two signals fall together and their ratio stays the same.

The instrument is called non-dispersive because it does not separate the light into a spectrum with a grating, as the observatory’s spectrograph does. It only needs to isolate a single band with a filter, and this makes it small, robust and cheap.

## The Beer-Lambert law {#lambert-beer}

The fraction of light transmitted in the carbon dioxide band depends on the number of molecules the light meets along its path. For a gas with number density $N$ of absorbing molecules and an optical path $L$, the Beer-Lambert law holds:

$$\frac{I}{I_0} = e^{-\sigma N L},$$

where $\sigma$ is the absorption cross-section, a sort of effective area that each molecule presents to the light. In analytical chemistry the same law is written with the absorbance, $A = \varepsilon c \ell$, proportional to the concentration and to the path. The instrument measures the ratio between the two channels, compares it with that obtained in the absence of carbon dioxide and derives the concentration from it.

The law contains a warning. At high concentrations the central band becomes almost opaque, and an increase in concentration changes the signal little: the instrument loses sensitivity. The airlock sensors have to measure both the outside air, extremely rich in carbon dioxide, and the almost clean air at the end of the flushing; for this reason they have a short optical path and a non-linear calibration curve, obtained with mixtures of known composition.

## Pressure and temperature {#pressione}

The sensor counts molecules, that is, it measures a number density, while the safety threshold is expressed as a fraction of the air. The two quantities coincide only at the pressure and temperature of the calibration. If the pressure in the airlock rises by twenty per cent, a gas with the same fraction of carbon dioxide contains twenty per cent more molecules per cubic centimetre, and the uncorrected sensor reads a higher value. At high pressures, moreover, collisions between molecules broaden the lines of the band and change its shape. Every sensor in the colony is therefore coupled to a pressure gauge and a thermometer, and the program corrects the reading instant by instant, an indispensable operation in a chamber whose pressure changes during every cycle.

## Calibration {#taratura}

Calibration is done with two gases: pure nitrogen for the zero and a certified mixture for a high point. Many commercial terrestrial sensors also have an automatic zero correction, which assumes that at least once a day the sensor sees clean outside air, with about 420 parts per million of carbon dioxide, and takes the lowest reading as its reference. On Earth the correction works in an office that empties at night. At {{colonia}} it would be a disaster: the outside air is anything but clean, and an airlock never returns to that value. The outpost’s technicians disable the function on every new sensor, and note it on the label.

## A case from the register {#registro}

The outpost’s register reports an instructive episode. One evening the inner door of an airlock stayed locked: the sensor showed two per cent carbon dioxide after a flushing that usually brings it below 0.2. A second, portable sensor, taken into the airlock, measured normal values. The culprit was the compensation pressure gauge, which was showing a pressure much lower than the real one: the program, believing the gas to be more rarefied, attributed the signal to a larger fraction of carbon dioxide. Once the gauge had been replaced, the door opened. The episode is a reminder that an instrument that measures with light also depends on quantities that have nothing to do with light.

## Questions {#esercizi}

::: esercizio Transparent gases [base]
Why are nitrogen and oxygen transparent to light of 4.26 micrometres, while carbon dioxide absorbs it? Would carbon monoxide, made of two different atoms, absorb?
>>> soluzione
Molecules made of two identical atoms vibrate without changing their dipole moment, which stays zero; the field of the wave has nothing to give energy to. Carbon monoxide has different atoms and a dipole that changes as it vibrates: it absorbs, around 4.7 micrometres.
:::

::: esercizio Doubling [medio]
In a cell the light transmitted in the band is 90 per cent with a thousand parts per million of carbon dioxide. What would it be with three thousand parts per million, if the Beer-Lambert law holds?
>>> soluzione
The exponent triples, and the transmission becomes $0.90^3 \approx 0.73$, that is, 73 per cent.
:::
