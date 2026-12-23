---
id: m05
titolo: The kitchen capacitor
sottotitolo: Experiment in the shed of the abandoned greenhouses of Nemar, where a student builds a capacitor with two sheets of aluminium foil and cling film, measures its capacitance with one, two, three and four layers of film and, by plotting the inverse of the capacitance, obtains the thickness of the film and the veil of air that remains between the layers
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: capacitance and capacitors; dielectrics; field of a wire, a plane and a sphere
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraphs “Potential and capacitance”, “Dielectrics” and “An experiment: a kitchen capacitor”; the measurements of the experiment are invented
---
## The Nemar shed {#capannone}

The Nemar greenhouses were abandoned when {{colonia}} built larger greenhouses near the coast, and their tool shed has become a small laboratory for the students. Amaranta Celli, who designs the settlement’s electrical plants, takes Viola Sartirana there with a roll of aluminium foil, a roll of cling film, two heavy books and a multimeter with a capacitance function. She suggests that Viola build the simplest capacitor possible and use it to check the law that describes it.

## The parallel-plate capacitor {#piano}

Two parallel conducting plates, of area $A$, a distance $d$ apart, with opposite charges, form a parallel-plate capacitor. Gauss’s law says that the field between the plates is uniform and equal to $\sigma/\varepsilon_0$, where $\sigma = q/A$ is the charge density; the potential difference is $Ed$, and the capacitance

$$C = \frac{q}{V} = \frac{\varepsilon_0 A}{d}.$$

If there is an insulator between the plates, its molecules are polarised in the field, and on the faces of the insulator induced charges appear that reduce the internal field by a factor $\kappa$, the relative permittivity of the material. For the same charge the potential difference decreases, and the capacitance grows by the same factor: $C = \kappa\varepsilon_0 A/d$. For polyethylene film $\kappa$ is about 2.3.

## Setting up {#montaggio}

Viola cuts out two squares of aluminium foil twenty centimetres on a side, each with a tab sticking out for the probes of the multimeter. She spreads one sheet on a book, covers it with a single layer of film pulled tight, without creases, and lays the second sheet on top, with its tab on the opposite side. She checks that the two sheets do not touch at any point, puts the second book on top to press the layers together, and measures the capacitance. Then she repeats with two, three and four layers of film, taking each measurement three times. Amaranta reminds her to use only the multimeter, which works with voltages of a few volts, and never to connect the capacitor to a power supply or to the mains.

## The measurements {#misure}

| Layers of film | Capacitance (nF) | $1/C$ (nF⁻¹) |
|---|---|---|
| 1 | 40.3 | 0.0248 |
| 2 | 26.1 | 0.0383 |
| 3 | 19.3 | 0.0518 |
| 4 | 15.3 | 0.0654 |

The capacitance decreases when the layers increase, as predicted: more thickness means more distance between the plates. But the decrease is not proportional. In going from one layer to two, the capacitance ought to halve if there were only film between the plates, and instead it goes down by a third.

## The graph of the inverse {#grafico}

Amaranta suggests plotting $1/C$ instead of $C$. If between the plates there is a thickness $nt$ of film, with $n$ layers of thickness $t$, and in addition a veil of trapped air of total thickness $d_a$, the two layers behave like two capacitors one after the other, and the inverses of the capacitances add up:

$$\frac{1}{C} = \frac{nt}{\kappa\varepsilon_0 A} + \frac{d_a}{\varepsilon_0 A}.$$

The graph of $1/C$ against the number of layers is a straight line: the slope depends on the thickness of one layer, the intercept on the veil of air. Viola’s points lie on a straight line with a slope of about 0.0135 nF⁻¹ per layer and an intercept of about 0.0113 nF⁻¹.

## The thickness of the film {#spessore}

With an area of 0.040 square metres, $\varepsilon_0 A$ is $3.54 \times 10^{-13}$ farad metres. The slope, $1.35 \times 10^{7}$ per farad, gives a thickness per layer

$$t = 1.35 \times 10^{7} \times \kappa\varepsilon_0 A \approx 1.35 \times 10^{7} \times 2.3 \times 3.54 \times 10^{-13} \approx 1.1 \times 10^{-5}\ \text{m},$$

eleven micrometres, a typical value for cling film. The intercept, $1.13 \times 10^{7}$ per farad, gives a veil of air of about four micrometres in all, distributed among the creases and roughness of the layers. Viola checks the estimate with a mechanical micrometer: ten layers of film, pressed together, measure about a tenth of a millimetre, that is ten micrometres each.

## Prediction and reality {#previsione}

Without the veil of air, a single layer of ten micrometres would give a capacitance of about 80 nanofarads, twice the one measured. The veil of air weighs so much because it has a smaller relative permittivity than the film and because the layer of film is extremely thin: four micrometres of air are worth as much as nine micrometres of film. The graph of the inverse has made it possible to separate the two effects with four measurements, without needing to eliminate the air. Amaranta adds that in industrial capacitors the metal sheets are deposited directly on the dielectric, precisely to eliminate the veil of air and obtain predictable capacitances.

## How the multimeter measures {#multimetro}

Viola asks Amaranta how the multimeter manages to measure a capacitance. Amaranta explains it to her with a circuit that Viola can build by herself. The instrument charges the capacitor through a known resistance, with a voltage of a few volts, and measures the time that the voltage on the capacitor takes to reach a fixed fraction of the final voltage. At the beginning the current is large, because the discharged capacitor opposes no voltage; as it charges, its voltage grows and the current decreases, and the charging slows down. The characteristic time of the charging is the product $RC$ of the resistance and the capacitance: with a resistance of a million ohms and a capacitance of forty nanofarads it is forty milliseconds. The multimeter measures that time, divides it by the resistance, and shows the capacitance. This is why Viola’s measurements needed a few moments to settle, and why a very large capacitor, of thousands of microfarads, takes seconds to give a reading. Amaranta adds that the method works only with an insulating dielectric: a veil of moisture between the layers, which let a small current through, would falsify the reading, exactly as happens to the sensors of the greenhouses.

## Summary {#riassunto}

A parallel-plate capacitor with plates of area $A$ a distance $d$ apart has capacitance $\varepsilon_0A/d$, multiplied by the relative permittivity $\kappa$ if there is an insulator between the plates. With two sheets of aluminium foil 20 cm on a side and from one to four layers of polyethylene film, with $\kappa \approx 2.3$, Viola measures capacitances from about 40 to 15 nF. The graph of $1/C$ against the number of layers is a straight line, because film and trapped air behave like capacitors in series: the slope gives a thickness of about 11 µm per layer, the intercept a veil of air of about 4 µm. Without the air a single layer would give about 80 nF.

## Check questions {#controllo}

::: esercizio The capacitance of two plates [base]
What capacitance do two plates of 1.0 m² have, 1.0 mm apart, with air between them?
>>> soluzione
$C = \varepsilon_0A/d = 8.854 \times 10^{-12} \times 1.0/1.0 \times 10^{-3} \approx 8.9$ nF.
:::

::: esercizio The sheet of paper [medio]
With the same plates of 0.040 m² and a sheet of paper 0.10 mm thick, with $\kappa = 3.5$, what capacitance would be measured, neglecting the air?
>>> soluzione
$C = 3.5 \times 8.854 \times 10^{-12} \times 0.040/1.0 \times 10^{-4} \approx 12$ nF.
:::

::: esercizio Five layers [avanzato]
With Viola’s straight line, what capacitance do you predict for five layers of film?
>>> soluzione
$1/C = 0.0113 + 5 \times 0.0135 = 0.0788$ nF⁻¹, so $C \approx 12.7$ nF.
:::

::: esercizio The charging time [medio]
The multimeter charges the capacitor through a resistance of 1.0 MΩ. What is the characteristic time $RC$ with one layer and with four layers of film?
>>> soluzione
With 40.3 nF, $RC \approx 10^{6} \times 4.03 \times 10^{-8} \approx 40$ ms; with 15.3 nF about 15 ms.
:::
