---
id: m11
titolo: Differential calorimetry
sottotitolo: The instrument that measures glass transition, melting and crystallinity
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: glass transition temperature; crystallinity; thermoplastic; polymer; degradation
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7th edition, Cengage, 2018, chapter 31; R. J. Young, P. A. Lovell, Introduction to Polymers, 3rd edition, CRC Press, 2011, chapter 4; F. W. Billmeyer, Textbook of Polymer Science, 3rd edition, Wiley, 1984, chapter 7; Book of the galaxy, chapter “Polymers and materials”, section “From structure to properties”
---

## What it measures {#cosa}

A differential scanning calorimeter measures the difference in thermal power between the sample and an inert reference, while both are heated or cooled at the same rate.

When a transformation that absorbs or releases heat takes place in the sample, the power needed to keep it at the same temperature as the reference changes, and the instrument records the difference.

The result is a curve of power against temperature, and the transformations appear as steps or as peaks.

## The three features that are read {#tre}

The curve of a semicrystalline polymer shows three features, in order of increasing temperature.

**The glass transition** appears as a step, that is, a change of level of the baseline. The reason is that above the transition the material has a greater heat capacity, because the chains have more degrees of freedom. The temperature is read at the midpoint of the step.

**Cold crystallisation**, when present, appears as an exothermic peak. It is observed in samples cooled rapidly, in which a part of the material has stayed amorphous although it could crystallise, and which crystallises as soon as the chains acquire mobility.

**Melting** appears as an endothermic peak, broad instead of narrow. The breadth is a characteristic of polymers: the crystals have different sizes and degrees of perfection, and melt at different temperatures.

## How the crystallinity is obtained {#cristallinita}

The area of the melting peak gives the heat absorbed, that is, the enthalpy of fusion of the sample.

By comparing it with the enthalpy of fusion of the completely crystalline polymer, which is a literature value, one obtains the crystalline fraction:

$$\chi = \frac{\Delta H_{\text{measured}}}{\Delta H_{100\%}} .$$

For polyethylene, the enthalpy of fusion of the perfectly crystalline material is 293 joules per gram. A sample that absorbs 205 therefore has a crystallinity of seventy per cent.

The method requires two precautions. The first is the correct subtraction of the baseline, which for a broad peak is the most uncertain step. The second is the presence of cold crystallisation, whose area has to be subtracted from that of melting, because it corresponds to crystals formed during the measurement instead of in the sample.

## The outpost’s procedure {#procedura}

Zainab Osei uses a temperature programme in three phases, and the chain register prescribes it for every batch.

**First heating**, from minus a hundred and fifty to two hundred degrees at ten degrees per minute. It gives the thermal history of the sample as it arrived, that is, as it was processed.

**Controlled cooling**, at ten degrees per minute. It gives the crystallisation temperature and the corresponding heat.

**Second heating**, identical to the first. It gives the properties of the material with a known thermal history, wiping out the previous one, and it is the curve used to compare different materials.

The comparison between the first and the second heating is informative in itself: a large difference indicates that the processing has left the material far from its state of equilibrium.

## What falsifies the measurements {#falsa}

Four causes, in order of frequency.

**The mass of the sample.** Too little sample gives a weak signal; too much, a temperature gradient inside it that broadens the transitions. The good interval is between five and ten milligrams.

**The contact with the crucible.** A sample that does not adhere to the bottom conducts heat badly, and the transitions turn out shifted and broadened. The remedy is melting the sample in the crucible before the measurement, which however wipes out its thermal history.

**The scan rate.** High rates raise the apparent temperatures of the transitions, because the sample lags behind the furnace. Ten degrees per minute is the standard compromise.

**Oxidation.** Above two hundred degrees, in air, polyethylene oxidises releasing heat, and the exothermic peak overlaps everything. The work is done under nitrogen.

## What the instrument does not say {#tace}

Three limits, which the register gives beside the procedure.

**It does not give the molar mass.** Thermal transitions depend little on the length of the chains, beyond a threshold value. For the mass one needs chromatography or viscometry.

**It does not always distinguish copolymers from blends.** A statistical copolymer and a blend in which the two homopolymers are miscible can give similar curves, and telling them apart requires other techniques.

**It says very little about orientation.** A drawn film and an undrawn one of the same material have similar curves and very different mechanical properties.

Zainab points out that the third limit is the one that counts most for the department, because almost all the plant’s products are oriented by the processing.

## The department’s other techniques {#altre}

Calorimetry is the first measurement that Zainab carries out on a sample, and it is accompanied by three more.

**Thermogravimetric analysis** measures the mass of the sample while the temperature rises, and records the temperature at which degradation begins. For polyethylene in nitrogen the loss of mass begins at around four hundred degrees, and in air at around two hundred and forty: the difference measures the effect of oxygen. The technique serves to set the processing limits and to quantify inorganic fillers, which stay behind as a residue.

**Dynamic mechanical analysis** measures the stiffness of the sample under an oscillating stress, while the temperature varies. It reveals the glass transition as a collapse of the modulus by two or three orders of magnitude in amorphous materials and, something that calorimetry does not see, the secondary transitions due to the motion of limited portions of chain. The chain register reports that those secondary transitions govern impact strength at low temperatures.

**Polarised light microscopy** shows the spherulites, that is, the aggregates of crystalline lamellae, as cross-shaped figures. Their size, which can be measured directly, depends on how many crystallisation nuclei are formed: many nuclei give small spherulites and a tough material, few nuclei give large spherulites and a brittle material, because fractures run along the boundaries between spherulites.

For this reason the department adds a nucleating agent at 0.1 per cent to the parts intended for impact stresses, and microscopy is the measurement with which it verifies the effect.

## Questions {#esercizi}

::: esercizio Step or peak [base]
Why does the glass transition appear as a step and melting as a peak?
>>> soluzione
Because the glass transition is a change of heat capacity, without latent heat, so it shifts the baseline; melting absorbs latent heat, so it produces a peak whose area is that heat.
:::

::: esercizio The crystallinity [medio]
A sample of polyethylene absorbs 205 joules per gram on melting. What is its crystallinity, if the perfectly crystalline material would absorb 293?
>>> soluzione
$\chi = 205/293 = 0.70$, that is, seventy per cent.
:::

::: esercizio The two heatings [medio]
Why does the procedure provide for two heatings and what does their comparison say?
>>> soluzione
The first gives the properties of the material with the thermal history of its processing, the second with a known and controlled thermal history. A large difference indicates that the processing has left the material far from equilibrium.
:::

::: esercizio The invisible orientation [avanzato]
Why do a drawn film and an undrawn one give almost the same calorimetric curve?
>>> soluzione
Because calorimetry measures thermal transformations, which depend on the quantity of crystalline phase and on the mobility of the chains, leaving out their direction. Orientation changes the mechanical properties while changing the quantities of phase little.
:::
