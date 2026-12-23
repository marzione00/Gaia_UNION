---
id: m07
titolo: Is more light enough?
sottotitolo: A photocell that ignores a very powerful red floodlight and responds to a violet diode, at the outpost of {{colonia}}, and the mistake of confusing intensity with photon energy
tipo: errore
livello: base
minuti: 30
luogo: sito:avamposto
concetti: photoelectric effect; photons and Planck's energy; energy of a mole of photons
fonti: A. Einstein, Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt, Annalen der Physik 322 (1905) 132-148; R. A. Millikan, A direct photoelectric determination of Planck’s h, Physical Review 7 (1916) 355-388; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, table of work functions; Book of the galaxy, chapter “Atomic levels and spectra”, box “Intensity and frequency in the photoelectric effect”
---
## The error {#errore}

At the eastern outpost of {{colonia}} an old twilight switch turns on the outdoor lights when evening falls. The heart of the switch is a vacuum photocell with a potassium cathode: as long as daylight extracts electrons from it, the current keeps the lights off. One evening the lights stay on even under a bright sky, and the technician on duty tests the photocell by pointing at it the most powerful work light he has, a fifty-watt red lamp. No current. Conclusion: the photocell is broken, and must be replaced.

The next day Raffaele Gentile, passing through with his class, repeats the test with a tiny violet diode of a few milliwatts, the one he uses to point out stars during observations. The voltmeter moves at once. The photocell works; it was the technician’s reasoning that did not. The mistake has a precise name: thinking that a more intense light can always do everything a fainter light does, and more.

## Why it seems right {#perche-sembra}

The mistake springs from a reasonable intuition, that of classical physics. If light is a wave, its energy depends on the amplitude, and a more intense wave shakes the electrons of the metal harder. A fifty-watt floodlight should therefore extract more electrons, and faster ones, than a diode of a few milliwatts. And even if a weak wave were not enough straight away, the electron should store up energy little by little, until it had enough to get out. Until 1905 almost all physicists reasoned this way, and the measurements seemed strange to them precisely because they contradicted this intuition.

## What the experiments say {#esperimenti}

Experiments on the photoelectric effect give three clear answers. Below a threshold frequency no electron comes out, however intense the light and however long it is left to act. Above the threshold the electrons come out at once, even with very faint light. The maximum kinetic energy of the electrons depends on the frequency of the light and not at all on its intensity; the intensity changes only the number of electrons emitted each second.

For potassium the work function is about 2.29 electronvolts, and the threshold falls at about 541 nanometres, in the green. The light of the red floodlight, around 650 nanometres, has photons of about 1.91 electronvolts: too little, always, whatever their number. The violet diode, at 405 nanometres, has photons of about 3.06 electronvolts, and each of them can tear out an electron, leaving it with up to 0.77 electronvolts of kinetic energy.

## The correct reasoning {#corretto}

Einstein explained the three facts with a single idea: light exchanges energy with matter in packets, the photons, and each photon gives all its energy to a single electron. The quantity that decides whether an electron comes out is the energy of the single photon, $E = hc/\lambda$; the intensity of the light only counts how many photons arrive per second. An electron struck by a photon that is too weak stays in the metal, and the energy absorbed is dispersed in the metal as heat long before a second photon arrives.

Comparing the numbers makes the point. If all the power of the floodlight were red light, it would emit about $1.6\cdot10^{20}$ photons a second; the diode, with five milliwatts of violet light, emits about $10^{16}$, sixteen thousand times fewer. And yet the photons of the floodlight, all together, leave the circuit without current, while those of the diode extract thousands of billions of electrons a second. It is like trying to clear a wall one metre high with many half-metre jumps: the number of jumps does not count, the height of each one does.

## Other mistakes of the same family {#famiglia}

The same misunderstanding turns up in many forms. Some people think that an electric heater, which gives a lot of heat, can tan or burn the skin more than the ultraviolet light of a clear day; but the infrared photons of the heater carry a few tenths of an electronvolt and do no more than make molecules vibrate, while ultraviolet photons, with four electronvolts and more, break chemical bonds in cells. Some believe that in a solar panel a stronger light produces a proportionally higher voltage; in reality the intensity mainly increases the current, that is, the number of electrons, while the voltage grows only a little. And some think that the greenhouse lamps should be chosen by looking only at the power in watts, forgetting that plants count photons, as the module on lighting the greenhouses explains.

In all these cases the question to ask is the same: does the effect depend on the energy of each single event, or on the number of events? Breaking a bond, extracting an electron, exciting an atom are single events, and require photons with enough energy. Heating an object, charging a battery with a current, growing a plant depend on the number of events as well.

## How to notice it {#controllo}

The technician could have avoided the replacement with a simple check: testing the photocell with lights of different colours before lights of different intensities. A device that responds to violet and ignores red has a threshold, and a threshold points to a process in which every event requires a minimum energy. It is a check that holds for every light detector, from photocells to eyes: the pigments of the retina too respond only to photons with enough energy, and ordinary infrared light, however intense, stays invisible.

## Questions {#esercizi}

::: esercizio Two sources [base]
A yellow lamp at 589 nanometres and a blue diode at 470 nanometres shine on the potassium photocell. Which of the two extracts electrons? With what maximum kinetic energy?
>>> soluzione
The yellow photons carry 2.10 electronvolts, less than the 2.29 needed: no electrons. The blue ones carry 2.64 electronvolts and extract electrons with a maximum kinetic energy of about 0.35 electronvolts.
:::

::: esercizio Doubling [medio]
The intensity of the violet diode is doubled. What happens to the number of electrons emitted and to their maximum kinetic energy? And if one switches instead to an ultraviolet diode of 365 nanometres with the same power?
>>> soluzione
Doubling the intensity doubles the number of electrons, and the maximum kinetic energy stays at 0.77 electronvolts. With the 365-nanometre diode each photon carries 3.40 electronvolts: the maximum kinetic energy rises to about 1.11 electronvolts, and at the same power the photons, and hence the electrons, decrease by about a tenth.
:::
