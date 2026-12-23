---
id: m10
titolo: A leak under the dome
sottotitolo: How to find where the water of the tanks is leaking into the regolith, choosing between a dye, heavy water and a radioactive isotope
tipo: caso
livello: applica
minuti: 40
luogo: sito:serre
concetti: isotopes as tracers; isotopes; isotopic fractionation; radioactivity and decays; half-life; mass spectrometry
fonti: International Atomic Energy Agency, Guidebook on Radioisotope Tracers in Industry, Technical Reports Series 316, IAEA, Vienna, 1990; I. D. Clark, P. Fritz, Environmental Isotopes in Hydrogeology, CRC Press, 1997, chapters on deuterium and tritium; Book of the galaxy, chapter “Atoms, isotopes and average mass”
c-vt: 40000
c-d0: 156
c-dd: 10
c-md: vt*111*dd*1e-6*2.014
c-mdo: md*20.03/4.028
c-th: 12.32
c-f1: exp(-ln(2)/th*1)*100
---
## The problem {#problema}

The water balance of the greenhouses of {{colonia}} does not add up. Every week the tanks beneath the dome lose about two per cent more water than evaporation, the transpiration of the plants and consumption can explain. On an airless planet without rain every litre counts, because the water has to be extracted from the ice underground at a high price in energy. The head of the greenhouses suspects a leak in one of the buried pipes that link the four tanks to the growing beds, but the network is over a kilometre long and digging at random would cost weeks of work.

The working group, with Ingrid Solheim and Lucía Ferraro, proposes labelling the water of one of the tanks with a tracer and looking for its presence in the regolith at several points along the pipes, with small cores. The water that escapes from the leak will carry the tracer with it, and the points where it is found again will show the area to be dug. It remains to choose the tracer and the way of looking for it.

## The options {#opzioni}

The first option is a fluorescent dye, like those used on Earth to follow groundwater. It is cheap, can be detected at very low concentrations with a fluorimeter and carries no radiological risk. It has, however, a serious defect in the regolith of {{pianeta}}: many dyes become fixed to the surfaces of the fine grains and are degraded by light, and part of the tracer might stay trapped near the leak without reaching the sampling points. Moreover the dye remains in the growing beds, where it has to be removed before it reaches the plants.

The second option is heavy water, that is water enriched in deuterium. Deuterium is a stable isotope of hydrogen: water with a little more deuterium than normal is chemically almost identical to the water of the tank, moves with it without becoming fixed to the grains and is not radioactive. The colony’s spectrometer measures the ratio between deuterium and protium with great precision. The limit is sensitivity: deuterium is already present in natural water, about {{d0|0}} parts per million relative to protium, and the tracer has to increase this value enough to tell it apart from the natural variations, which in the colony’s tanks are a few parts per million because of the fractionation in electrolysis and evaporation.

The third option is tritium, the radioactive isotope of hydrogen, with a half-life of about {{th|1}} years. It can be detected in minimal quantities by measuring its decays, and tritiated water behaves like normal water. It has, however, two problems. Tritium emits low-energy beta radiation, of little danger outside the body but to be avoided in water that will end up in the crops and in the settlers. And with a half-life of twelve years it would stay in the colony’s water for decades: after a year {{f1|0}}% of it would still be left.

## Sizing the heavy water {#dimensionamento}

Ingrid proposes using heavy water and does a sum. The tank to be labelled contains about {{vt|0}} litres. For a signal clearly distinguishable from the natural variations, the water of the tank must contain {{dd|0}} parts per million more deuterium than the natural level. A litre of water contains about 111 moles of hydrogen atoms; adding ten parts per million of deuterium means adding about a thousandth of a mole of deuterium per litre, that is about two milligrams. For the whole tank about {{md|0}} grams of deuterium are needed, contained in about {{mdo|0}} grams of pure heavy water. The colony has some in its store, produced as a by-product of long-term electrolysis.

The quantity is modest and the cost negligible. Ingrid points out a further advantage: at the end of the test there is nothing to remove. Ten extra parts per million of deuterium have no effect on plants or on people; the labelled water can be used normally and, as it mixes with that of the other tanks, will return within a few months close to the starting values.

## The proof {#prova}

The final plan is to label the tank, to wait three days for the labelled water to reach all the pipes, and then to take cores of damp regolith at twenty points along the network. The water extracted from each core is distilled and analysed. The points far from the leak give natural values; those close to it, higher values. To check that the fractionation in the distillation does not introduce errors, every sample is distilled completely, so that all the water passes into the distillate with its isotopic composition.

In the cores taken between the second and the third tank the values come out about eight parts per million higher than the natural values, while elsewhere they stay within two parts per million. The leak is in that stretch, some sixty metres long. The digging finds a cracked joint, probably from the swings in temperature between day and night, which on an airless planet are very wide even beneath a dome.

## The final comparison {#confronto}

| Criterion | Dye | Heavy water | Tritium |
|---|---|---|---|
| Risk to people | negligible | none | low, to be monitored |
| Moves like water | no, becomes fixed to the grains | yes | yes |
| Natural background | absent | 156 ppm, varies little | almost absent |
| Instrument | fluorimeter | mass spectrometer | decay counter |
| Persistence after the test | has to be removed | becomes diluted, harmless | lasts decades |

Choosing heavy water was one reasonable option among several. A colony without a mass spectrometer would have chosen the dye, accepting its losses in the regolith; a colony with large volumes of water to follow for years, as in a natural hydrogeological system, might have preferred tritium, which on Earth has been used precisely to date and follow groundwater.

## Check questions {#controllo}

::: esercizio Too weak a signal [medio]
If the tank had been labelled with two extra parts per million of deuterium instead of ten, would the method have worked? Reason on the natural background.
>>> soluzione
Probably not. The natural variations in the tanks are a few parts per million, so an increase of two parts per million would be confused with them. A tracer is asked for a signal much larger than the variability of the background; being detectable by the instrument is not enough.
:::

::: esercizio The fractionation of distillation [avanzato]
Why must the distillation of the samples be complete? What would happen if just the first half of the water were distilled?
>>> soluzione
The molecules with protium evaporate a little more easily than those with deuterium. The first half of the distillate would be depleted in deuterium compared with the sample, and the residue enriched. When everything is distilled, the composition of the distillate coincides with that of the sample and the fractionation cancels out.
:::
