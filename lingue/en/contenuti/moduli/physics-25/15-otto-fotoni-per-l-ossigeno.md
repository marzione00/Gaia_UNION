---
id: m15
titolo: Eight photons for oxygen
sottotitolo: Bridge between physics and biology in the Armar greenhouses, where the grow lamps are measured in photons instead of watts, to follow the photons absorbed by chlorophyll as far as the oxygen molecule that requires at least eight of them, to calculate the efficiency of photosynthesis and to discover that the eye adapted to the dark is also a photon counter, able to respond to a single quantum
tipo: ponte
livello: approfondisci
minuti: 35
luogo: sito:serre
concetti: energy and momentum of the photon; atomic spectra and energy levels; bands in solids and quantum technologies; wave function and probability
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraph “The crisis of classical physics and the birth of quanta”, section “Photoelectric effect: the discrete energy of radiation”, and paragraph “Molecules, solids, technologies and the classical limit”; the values measured in the greenhouses are invented
c-pf: round(flux*20)*100
---
## Lamps measured in photons {#lampade}

In the Armar greenhouses the salads, beans and potatoes of {{colonia}} grow under panels of red and blue diodes. On the control board, beside the electrical power, each panel has a second number: the micromoles of photons that arrive every second on one square metre of leaves. Ottavia Carrara asks the greenhouse technician why photons are counted instead of watts. The answer takes her to the heart of photosynthesis.

## One photon, one electron {#elettrone}

Chlorophyll absorbs red light at around 680 nanometres and blue light at around 430, and reflects green, which gives leaves their colour. When a chlorophyll molecule absorbs a photon, one of its electrons passes to a higher energy level, as in an atom. The excitation jumps from one molecule to another of the antenna, a set of hundreds of chlorophylls, until it reaches a reaction centre, where an excited electron is given up to a chain of molecules that carry it. For each photon absorbed, one electron at most is moved.

The blue photon carries more energy than the red one, but the excess is quickly lost as heat before it reaches the reaction centre: each photon absorbed, red or blue, moves one electron at most. This is why the growth of plants depends on the number of photons more than on their energy, and the technician counts photons.

## Eight photons {#otto}

To release one oxygen molecule four electrons have to be taken from two water molecules. In plants each electron is pushed twice, by two different reaction centres arranged in series, and each push requires a photon. The minimum count is therefore eight photons for each oxygen molecule, and for each carbon dioxide molecule fixed. Measurements on leaves usually give between eight and ten photons, because some of the excitations are lost.

Calculating the efficiency requires the energy stored. Fixing one molecule of carbon dioxide in a sugar stores about 4.9 electronvolts. Eight red photons of 680 nanometres carry $8 \times 1.82 \approx 14.6$ eV. The greatest efficiency of the transformation is therefore

$$\eta = \frac{4.9}{14.6} \approx 34\%,$$

and it goes down to about 27% with ten photons. With blue light, which carries more energy per photon but does the same work, the energy efficiency is lower. In real crops, which use only part of the light that falls on them and consume sugars in respiration, the overall efficiency stays at a few per cent.

## The micromoles on the board {#micromoli}

A mole of photons is an Avogadro number of photons, and a micromole contains $6 \times 10^{17}$ of them. A red photon of 660 nanometres, the wavelength of the greenhouse diodes, carries about $3 \times 10^{-19}$ joules, and so one joule of red light contains about $3.3 \times 10^{18}$ photons, that is 5.5 micromoles. The diodes turn a little more than half the electrical energy into light, and the panels produce about three micromoles of photons for every joule consumed.

The technician keeps the salads at about three hundred micromoles per second per square metre. The full light of the star, at the edge of the planet’s atmosphere, would bring about {{pf|0}} of them, half that of the Sun at noon on Earth. A plant that receives three hundred micromoles per second, with ten photons per molecule, can fix at most about thirty micromoles of carbon dioxide per second per square metre.

## The eye that counts {#occhio}

Ottavia asks whether the eye counts photons too. The answer comes from an experiment of 1942, in which Selig Hecht, Simon Shlaer and Maurice Pirenne sent flashes of extremely weak blue-green light onto the part of the retina richest in rods, in observers adapted to the dark. The weakest flash that the observers perceived in six trials out of ten brought to the cornea, depending on the observer, between 54 and 148 photons. Some were reflected by the cornea, some absorbed by the fluids of the eye, and some passed through the retina without being caught: in the end, by the authors’ estimate, only from five to fourteen photons were absorbed by the rods. Since the flash was spread over about five hundred rods, it was unlikely that one of them absorbed more than one. It followed that a rod responds to a single photon, and that the sensation of light arises when a few rods respond almost together.

Measurements on the electric current of isolated rods, at the end of the 1970s, confirmed that a single photon produces a measurable response. The photon is absorbed by rhodopsin, which contains a small molecule, retinal. The energy of the photon, about 2.5 electronvolts for blue-green light, changes the shape of the retinal, by rotating part of it around a double bond, and the protein, changed in its turn, starts a chemical cascade that amplifies the signal many thousands of times.

## Why several rods are needed {#rumore}

The eye requires a few photons absorbed together for a statistical reason. Even in complete darkness, now and then, thermal agitation changes the shape of a rhodopsin molecule and simulates the arrival of a photon. These false signals are rare in each rod, but there are millions of rods. By requiring a few neighbouring rods to respond together, the brain distinguishes real light from noise, as Ottavia did with the detector on the rim of the crater by subtracting the counts of the dark.

## Summary {#riassunto}

In photosynthesis each photon absorbed by chlorophyll moves one electron at most, whatever its colour, and this is why greenhouses measure light in micromoles of photons. One oxygen molecule requires four electrons pushed twice, and so at least eight photons; leaves use between eight and ten, with a greatest efficiency of 27-34% with red light. One joule of red light contains about 5.5 micromoles of photons, and the panels produce about three per electrical joule. The eye adapted to the dark is also a photon counter: a rod responds to a single photon absorbed by rhodopsin, and perception requires a few photons absorbed together to distinguish light from thermal noise.

## Check questions {#controllo}

::: esercizio The chlorophyll photon [base]
Calculate the energy of a photon of 680 nm and of one of 430 nm.
>>> soluzione
$1240/680 \approx 1.82$ eV and $1240/430 \approx 2.88$ eV.
:::

::: esercizio The micromoles of blue light [medio]
How many micromoles of photons does one joule of blue light of 450 nm contain?
>>> soluzione
One photon carries $1240/450 \approx 2.76$ eV $= 4.4 \times 10^{-19}$ J, and one joule contains $2.3 \times 10^{18}$ of them, that is about 3.8 micromoles, fewer than for red light.
:::

::: esercizio The oxygen of the greenhouse [medio]
With 300 micromoles of photons per second per square metre and ten photons per oxygen molecule, how much oxygen at most can one square metre of leaves produce in an hour?
>>> soluzione
$300/10 = 30\ \mu$mol per second, that is $0.108$ mol per hour, about 3.5 g of oxygen.
:::

::: esercizio Hecht’s photons [avanzato]
If of the hundred photons that reach the cornea in a flash 4% are reflected, half of the rest are absorbed in the eye before the retina and a fifth of those that reach the retina are caught by the rods, how many photons are absorbed?
>>> soluzione
$100 \times 0.96 \times 0.5 \times 0.2 \approx 9.6$, about ten photons, within the range estimated by Hecht and colleagues.
:::

::: esercizio The efficiency with blue light [avanzato]
Calculate the greatest efficiency of fixing one molecule of carbon dioxide with eight photons of 430 nm.
>>> soluzione
$8 \times 2.88 = 23.0$ eV, and $\eta = 4.9/23.0 \approx 21\%$.
:::
