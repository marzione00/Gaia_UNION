---
id: m11
titolo: The instrument that weighs heat one degree at a time
sottotitolo: How the differential scanning calorimeter at the outpost on {{pianeta}} compares a sample with an empty reference while both are heated, and how from the curve that comes out one reads melting, crystallisation, decomposition and the purity of a solid
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: enthalpy of phase changes; heat capacity and specific heat; enthalpy and enthalpy change; constant-pressure calorimeter; exothermic and endothermic reactions
fonti: G. W. H. Höhne, W. F. Hemminger, H.-J. Flammersheim, Differential Scanning Calorimetry, 2nd edition, Springer, 2003, chapters 2 and 6; ASTM E793-06, Standard Test Method for Enthalpies of Fusion and Crystallization by Differential Scanning Calorimetry; IUPAC, Compendium of Chemical Terminology (Gold Book), entry “differential scanning calorimetry”; Book of the galaxy, chapter “Thermochemistry and calorimetry”, section “Enthalpy and changes of state”
---
## What it is for {#scopo}

In the laboratory of the outpost on {{pianeta}}, beside the bomb calorimeter, there is an instrument as small as a shoebox, with two metal wells under a screw-on lid. It is a differential scanning calorimeter, and it answers a different question from the bomb’s. It says at what temperature a substance changes, and how much energy that change requires.

Kiran Mehta uses it for the colony’s materials: the waxes of the seals, the polymers of the pipes, the salts that store heat in the tanks, the laboratory’s medicines. Tiago Ferreira takes the class there because, he says, it is the instrument that best shows what an enthalpy of transition is.

## The principle {#principio}

Two aluminium capsules are placed in the two wells: one contains a few milligrams of sample, the other is empty and serves as a reference. The instrument heats both according to a programme, for example ten degrees a minute, and measures how much power it has to supply to each to keep them at the same temperature.

As long as the sample stays unchanged, the difference in power is small and constant, because it serves only to warm the extra mass, and is proportional to its specific heat. When the sample melts, it absorbs heat without warming up, and the instrument has to supply it with much more power to keep it in step with the reference: a peak appears on the curve. When the sample crystallises or decomposes releasing heat, the opposite happens, and the peak points the other way.

$$\text{area of the peak} = \Delta H \times \text{mass of the sample}$$

The area, measured in joules, divided by the mass gives the specific enthalpy of the transition; multiplied by the molar mass it gives the molar one.

## What is read on a curve {#curva}

| Phenomenon | Direction of the peak | What is measured |
|---|---|---|
| melting | endothermic | melting temperature, enthalpy of fusion |
| crystallisation | exothermic | crystallisation temperature, enthalpy |
| evaporation | endothermic | enthalpy of vaporisation |
| transition between crystal forms | usually endothermic | temperature and enthalpy of the transition |
| decomposition | variable | onset temperature, heat of decomposition |
| glass transition of a polymer | step, without a peak | transition temperature, change in specific heat |

The glass transition is the only one that appears as a step instead of a peak, because it concerns the specific heat instead of the state: above that temperature the chains of the polymer acquire freedom of movement. Imani Okoro uses it to choose the seals: a seal that crosses its glass transition in the planet’s nights becomes rigid and stops sealing.

## An example: the wax of the seals {#cera}

Kiran analyses ten milligrams of a replacement wax. The curve shows an endothermic peak that begins at 54 degrees, with its maximum at 58 and an area of 1.95 joules. The enthalpy of fusion is therefore $1.95/0.010 = 195$ joules per gram, and the temperature at which melting begins, 54 degrees, is the figure that matters to the plant: the seal has to be fitted where the temperature stays below that value.

A second sample, taken from a different batch, shows a peak that begins at 49 degrees and spreads over eight degrees instead of four. The difference indicates an impurity: a pure solid melts within a narrow range, while impurities lower and broaden the melting. The instrument also makes it possible to estimate the purity from the shape of the peak, with an analysis that exploits precisely the lowering of the melting point.

## The salts that store heat {#sali}

The most recent use, in the colony, concerns the heat-storage tanks. Some hydrated salts melt at around thirty or forty degrees absorbing a lot of heat, and give it back as they solidify again: a kilogram that melts with an enthalpy of 200 joules per gram stores 200 kilojoules, as much as 1.6 kilograms of water heated by thirty degrees, in less than half the volume.

The differential calorimeter serves to choose them. It measures the melting temperature, the enthalpy, and above all checks that the salt melts again in the same way after many cycles: some hydrates, dissolving in their own water of crystallisation, separate into two phases and after twenty cycles store half as much. Kiran subjects every candidate to fifty cycles of melting and solidification, and compares the first curve with the last.

## Precautions {#cautele}

The instrument has pitfalls that the laboratory notebook lists. The mass of the sample has to be weighed to the microgram, because the enthalpy is obtained by dividing by it. The contact between capsule and plate has to be good, and a deformed capsule gives peaks shifted by a few degrees. The scanning rate changes the shape of the peaks: the higher it is, the more the peaks shift towards higher temperatures, and values should be compared only at equal rates. The capsules have to be hermetically sealed for samples that evaporate, and pierced for those that decompose releasing gas, otherwise the capsule bursts inside the instrument. Finally the calibration is checked with pure metals whose melting point and enthalpy are known precisely, such as indium, which melts at 156.6 degrees with 28.6 joules per gram.

## Why it is also useful to the pharmaceutical laboratory {#farmaceutico}

The use that Kiran considers most precious concerns medicines. Many organic substances crystallise in different forms, with the same chemical content and different lattices, and the forms have different melting points, solubilities and rates of dissolution. A tablet prepared with the wrong form may dissolve too slowly in the body and turn out to be ineffective.

The differential calorimeter recognises the forms because each melts at a temperature of its own, and because the passage from one to another, when it happens on heating, appears on the curve as a small peak before the melting. In the laboratory of {{colonia}} every batch of active ingredient is analysed before packaging: the curve must coincide with the reference one, and a different form, or a mixture of forms, is seen at once.

Tiago points out to the students that the instrument, in this case, measures heat in order to answer a question about the identity of a solid. It is an example of a frequent strategy in analytical chemistry, that is, using a physical quantity that can be measured precisely as the fingerprint of a structure that cannot be seen.

## Questions {#esercizi}

::: esercizio The enthalpy from the peak [medio]
A sample of 8.4 milligrams gives a melting peak with an area of 2.30 joules. What is the enthalpy of fusion per gram? And per mole, if the molar mass is 180 grams per mole?
>>> soluzione
$2.30/0.0084 \approx 274$ joules per gram, that is, about 49 kilojoules per mole.
:::

::: esercizio Storage in a salt [medio]
How many kilograms of a salt that melts with 180 joules per gram are needed to store 20 megajoules?
>>> soluzione
$20 \times 10^3/180 \approx 111$ kilograms.
:::
