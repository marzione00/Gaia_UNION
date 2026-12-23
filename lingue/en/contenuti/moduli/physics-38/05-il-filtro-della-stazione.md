---
id: m05
titolo: The station’s filter
sottotitolo: Experiment carried out in the weather station on the plateau, where a filter crossed by the air for an hour collects the daughters of radon and a counter follows their disappearance, to measure a half-life with simple instruments, separate the background from the signal and recognise two different nuclides in one curve
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:stazione
concetti: decay law and half-life; activity and decay chains
fonti: Book of the galaxy, chapter “Nuclei, decays and dating”, paragraphs “The law of radioactive decay”, “An experiment: decay with dice” and “Radiation dose”
c-nh: dayH/2
---
## A filter and a counter {#filtro}

The Verpa weather station stands on the plateau west of {{colonia}}, far from the tunnels and the mines. It is an automatic station, which the technicians visit once a month; beside the instruments it has a small pressurised module where one can work, and an air pump that collects the suspended dust on paper filters, changed every day by an automatic loader. Clotilde Bonacossa has brought Arnaldo Sabatini there with his counter for an experiment that does without any source prepared in the laboratory, because the source is the air itself. The radon that comes out of the ground decays in the air and produces atoms of lead, bismuth and polonium, which attach themselves at once to grains of dust. A filter crossed by the air holds back the dust and, with it, these radioactive atoms.

## The set-up {#montaggio}

The experiment is prepared in a few steps.

1. Arnaldo measures for twenty minutes the background of the counter, with no filter in front of it: 18 counts per minute, due to the rocks and to cosmic rays.
2. Clotilde mounts a new filter on the pump and lets it work for an hour, with the outside air coming in through an intake sheltered from the wind.
3. At the end of the collection she takes off the filter, folds it with the exposed face outwards and rests it in front of the window of the counter tube, at a fixed distance.
4. Arnaldo takes the counts for one minute every fifteen minutes, for three hours, starting ten minutes after the end of the collection, and notes everything in a table.
5. The next morning he measures the filter again, to see whether anything is left.

Clotilde explains why the distance must stay fixed and the filter always turned the same way. The counter records only a fraction of the particles emitted, the one that arrives at the window of the tube; if the geometry changes, the fraction changes, and the curve is distorted. The alpha particles, moreover, are stopped by a few centimetres of air and by the paper itself: the counter sees above all the electrons of the beta decays and the gamma rays.

## The measurements {#misure}

Arnaldo’s table, with the counts per minute and the same numbers after taking away the background of 18, is this.

| minutes since the end of the collection | counts per minute | without the background |
|---|---|---|
| 10 | 930 | 912 |
| 25 | 709 | 691 |
| 40 | 543 | 525 |
| 55 | 417 | 399 |
| 70 | 322 | 304 |
| 85 | 250 | 232 |
| 100 | 196 | 178 |
| 115 | 155 | 137 |
| 130 | 124 | 106 |
| 145 | 100 | 82 |
| 160 | 82 | 64 |
| 175 | 69 | 51 |
| 190 | 59 | 41 |

The next morning, fourteen hours later, the filter still gives 22 counts per minute, four above the background.

## Reading the curve {#curva}

Plotted on a linear graph, the counts drop quickly and then slow down, like any exponential. Arnaldo then plots them on a graph with a logarithmic scale on the vertical axis. In the first part, up to about two hours, the points lie almost on a straight line: the signal halves in about 37 minutes. From 912 counts to 456 takes about 37 minutes; from 456 to 228, another 37. Towards the end the points leave the straight line and drop more slowly: a second component, much longer-lived, emerges when the first is almost exhausted. It is the one that is left the next morning.

Clotilde explains how to separate the two components. The slow component is estimated from the latest measurements and from the morning one, it is subtracted from the data, and the rest falls on a cleaner straight line. Arnaldo tries and finds that the slow component is about a dozen counts per minute at the start and halves in about ten hours; with this removed, the fast component halves in about 36 minutes for the whole duration of the measurements.

## What has been collected {#figli}

The two half-lives identify two families. The fast component comes from the daughters of radon-222: lead-214, with a half-life of 26.8 minutes, decays into bismuth-214, with 19.9 minutes, which in its turn decays almost at once into polonium-214 and then into lead-210, which lives twenty-two years and for the counter is almost silent. Two decays in series, one after the other, produce a signal that drops a little more slowly than that of lead-214 alone: the combination gives the apparent time of a little over half an hour that Arnaldo measured. The slow component comes from the daughters of another gas, radon-220, called thoron, born in the thorium chain: its granddaughter, lead-212, has a half-life of 10.6 hours.

Arnaldo concludes that his counter, a tube and a loudspeaker, has measured two half-lives and recognised two radioactive chains present in the air. Clotilde adds that radiation protection laboratories use the same principle, with detectors able to distinguish the energy of alpha particles, to measure the concentration of radon and of its daughters in the colony’s tunnels.

## The night of the plateau {#notte}

Clotilde suggests repeating the measurement at dawn. On Earth the concentration of outdoor radon grows on calm nights, when the ground cools and the air near it, colder and denser, stays still and accumulates the gas that comes out of the ground; during the day the heating stirs the air and dilutes the radon. On the planet the night lasts about {{nh|1}} hours, and the thin air cools quickly: Clotilde expects a more active filter at dawn. Arnaldo decides to collect a filter every three hours for a whole day of the planet, and to plot the activity of the radon daughters against the hour: the colony’s first experiment in radioactive meteorology. Clotilde advises him to note the wind speed and the temperature too at every change of filter, because on Earth outdoor radon is one of the tracers most used to study how the air near the ground mixes with that higher up.

## Check questions {#controllo}

::: esercizio The half-life from the table [base]
Using the values without the background, how much time passes from 912 to 457 counts per minute, interpolating between the rows of the table?
>>> soluzione
457 falls between 525, at 40 minutes, and 399, at 55. Interpolating, about 48 minutes from the end of the collection, that is about 38 minutes after the first measurement.
:::

::: esercizio The slow component [medio]
The slow component is about 12 counts per minute at the first measurement and halves in 10.6 hours. How many counts per minute are expected fourteen hours later?
>>> soluzione
$12\times2^{-14/10.6}\approx12\times0.40\approx4.8$, in agreement with the four counts above the background measured the next morning.
:::

::: esercizio The uncertainty of a count [medio]
At the end of the measurements 59 counts are recorded in one minute, with a background of 18. What is the uncertainty on the signal, if the uncertainty of a count is the square root of the number of counts?
>>> soluzione
The signal is $59-18=41$. The uncertainties of the two counts, $\sqrt{59}\approx7.7$ and $\sqrt{18}\approx4.2$, combine into $\sqrt{59+18}\approx8.8$: the signal is $41\pm9$ counts per minute, an uncertainty of more than 20%.
:::
