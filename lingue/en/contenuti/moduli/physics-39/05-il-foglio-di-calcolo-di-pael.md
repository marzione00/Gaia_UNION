---
id: m05
titolo: Pael's spreadsheet
sottotitolo: Numerical experiment carried out in the automatic weather station during a maintenance visit, where a spreadsheet reconstructs the Gamow peak in the core of the Sun, shows how much the rate of the reactions depends on temperature and why the carbon cycle needs hotter stars
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:stazione
concetti: Gamow peak; Coulomb barrier and tunnel effect; CNO cycle
fonti: Book of the galaxy, chapter “Energy from the nucleus: fusion in stars”, paragraphs “Thermonuclear fusion”, “The CNO cycle” and “An experiment: the Gamow peak in a spreadsheet”
c-dh: dayH
---
## A visit to the station {#visita}

The Pael weather station is automatic: it records an average ground temperature of 84 degrees and a pressure of 30.4 bar, and the technicians of {{colonia}} visit it once a month to clean the sensors and download the data. On this month’s visit Eleonora Bassignana has brought Albertina Quaglieri with her, and while the technicians work the two of them sit down at the terminal of the small pressurised module. Eleonora proposes an experiment that can be done with the terminal alone: repeating with a spreadsheet the reasoning by which, at the end of the 1920s, George Gamow, Robert Atkinson and Fritz Houtermans understood how the stars shine.

## Setting up the spreadsheet {#montaggio}

The spreadsheet is built in five steps.

1. In column A one writes the relative energies of two protons, from 0.5 to 40 keV, in steps of 0.5 keV.
2. In column B one calculates the Maxwell-Boltzmann factor, $e^{-E/kT}$, with $kT=1.353$ keV, the value of the core of the Sun at 15.7 million kelvins. It is the relative fraction of pairs of protons that have that energy.
3. In column C one calculates the tunnel factor, $e^{-\sqrt{E_G/E}}$, with $E_G=493$ keV for two protons. It is the probability that a pair with that energy crosses the electric barrier.
4. In column D one calculates the product of columns B and C, which measures the contribution of each energy to the rate of the reactions.
5. One looks for the maximum of column D, and plots the three columns on a graph, each divided by its own maximum so that they all have the same highest value.

## The results {#risultati}

Albertina fills in the columns and looks at the graph. Column B falls extremely fast: at 10 keV it is about a thousandth of its value at 0.5 keV, at 20 keV about half a millionth. Column C rises just as fast from minute values: at 1 keV it is about $2\cdot10^{-10}$, at 10 keV about $10^{-3}$. Column D is a narrow bell, with its maximum at 6.0 keV, in agreement with the formula for the Gamow peak, which gives 6.1. Almost all the contribution falls between 3 and 10 keV.

Eleonora points out two things. The maximum falls at more than four times the average thermal energy: the reactions are made by the pairs of the fast tail of the distribution. And the value of the maximum of column D is minute, about one and a half millionths: even in the best window the probability that a pair reacts in a collision is extremely small. This is why the star does not explode, and burns slowly.

## The sensitivity to temperature {#temperatura}

The second experiment changes the temperature. Albertina replaces $kT=1.353$ keV with 1.488 keV, an increase of ten per cent, and adds up the values of column D in the two cases: the sum grows by about 65%. An increase of ten per cent in the temperature makes the sum grow by two thirds, and the true rate, which also contains a slow factor neglected by the spreadsheet, by a little less than half. Eleonora explains that it is this sensitivity that makes the star a thermostat, and that for the reaction between two protons the rate grows, in this region, roughly as the fourth power of the temperature.

## The carbon cycle {#carbonio}

The third experiment changes the reaction. For a proton that has to cross the barrier of a carbon-12 nucleus, with six times the charge, the Gamow energy rises to about 32.8 MeV. Albertina extends column A to 100 keV and repeats the calculations. The peak shifts to about 25 keV, much higher. The sum of column D collapses by about eighteen orders of magnitude compared with that of two protons: at the temperature of the Sun carbon is almost inaccessible. An increase of ten per cent in the temperature, however, multiplies this sum by about six, against the 65% of the reaction between protons.

Eleonora sums up the meaning. In the Sun the carbon cycle supplies about one per cent of the energy; in a star a little more massive, with a core just a little hotter, its extreme sensitivity to temperature makes it grow much faster than the proton chain, until, beyond about 1.3 solar masses, it becomes the main source. The star of {{colonia}}, with a little less than 1.2 solar masses, lies close to that boundary.

## What the spreadsheet lacks {#limiti}

Before closing the terminal, Eleonora lists what the spreadsheet neglects. The nuclear factor is missing, which measures how likely the reaction is once the two nuclei are close together: for two protons it is extremely small, because it requires a beta decay, while for a proton and a carbon it is much larger. To compare the rates of the two reactions properly one would have to multiply by that factor, measured or calculated. Also missing are the abundance of carbon, which in the Sun is some thousands of times lower than that of hydrogen, and the screening by the electrons of the plasma, which slightly lowers the barrier. Lastly there is a missing factor of the thermal distribution that decreases as the three-halves power of the temperature: for an increase of ten per cent it is 0.87, and it reduces the 65% to about 43%. Albertina saves the spreadsheet under a name that recalls the place, and takes it to school: in the planet’s day, which lasts {{dh|1}} hours, she has repeated a calculation that once required weeks of work by hand.

## A calculation of 1929 {#storia}

Eleonora tells Albertina who first did this sum. In 1929 Robert Atkinson, a Welsh astronomer, and Fritz Houtermans, a German physicist, published in the Zeitschrift für Physik an article in which they applied to stars the tunnel factor that Gamow had just derived for alpha decay. Many ingredients were missing: the neutron, the positron and deuterium had not yet been discovered, and the composition of stars was poorly known. And yet their reasoning already contained the essential idea, the same one that the spreadsheet shows: the reactions take place in a window of energies where the tail of the thermal distribution meets the probability of tunnelling. Atkinson and Houtermans did the sums by hand, with tables of logarithms; for Albertina a few minutes were enough. Eleonora remarks that the spreadsheet makes the calculation easy, and that what stays difficult is the part that the two physicists of 1929 solved by intuition: understanding which two factors to multiply.

## The spreadsheet as a tool {#strumento}

Before leaving, Eleonora shows one last use of the spreadsheet. By changing the Gamow energy and the temperature, one can compare any pair of nuclei in any star: protons and deuterium, helium and helium, helium and carbon. Astrophysicists do the same with much more complete programs, which include the nuclear factor measured in the laboratory, the screening by the electrons and the abundances of every nucleus, and follow thousands of reactions together. But the logic is that of Albertina’s four columns, and to understand a result of those programs it is always worth redoing by hand, on a small scale, the sum of the Gamow peak.

## Check questions {#controllo}

::: esercizio Column B [base]
Work out the Maxwell-Boltzmann factor, $e^{-E/kT}$, at 6 keV and at 20 keV, with $kT=1.353$ keV.
>>> soluzione
At 6 keV, $e^{-4.43}\approx1.2\times10^{-2}$; at 20 keV, $e^{-14.8}\approx3.8\times10^{-7}$.
:::

::: esercizio Column C [base]
Work out the tunnel factor, $e^{-\sqrt{493/E}}$, at 1 keV, at 6 keV and at 20 keV.
>>> soluzione
At 1 keV, $e^{-22.2}\approx2.3\times10^{-10}$; at 6 keV, $e^{-9.06}\approx1.2\times10^{-4}$; at 20 keV, $e^{-4.96}\approx7.0\times10^{-3}$.
:::

::: esercizio The carbon peak [medio]
With the formula $E_0=(E_G(kT)^2/4)^{1/3}$, work out the Gamow peak for a proton and a carbon-12 nucleus in the core of the Sun, with $E_G=32.8$ MeV.
>>> soluzione
$E_0=(32{,}800\times1.353^2/4)^{1/3}=(15{,}010)^{1/3}\approx24.7$ keV.
:::

::: esercizio The growing sum [medio]
If the sum of column D grows by 65% for an increase of 10% in the temperature, which exponent $\nu$ describes the growth, in the form $r\propto T^\nu$?
>>> soluzione
$1.1^\nu=1.65$, so $\nu=\ln1.65/\ln1.1\approx0.501/0.0953\approx5.3$.
:::
