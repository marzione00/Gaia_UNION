---
id: m11
titolo: The potentiostat
sottotitolo: The instrument that imposes a potential and measures the current
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: standard reduction potential; overpotential; electrolysis; anode; cathode; corrosion
fonti: A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapters 1 and 15; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapters 22 and 23; D. A. Jones, Principles and Prevention of Corrosion, 2nd edition, Prentice Hall, 1996, chapter 3; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Electrolysis”
---

## What it is for {#serve}

A potentiostat imposes between a working electrode and a reference electrode a potential difference chosen by the operator, and measures the resulting current.

The operation looks simple and requires a precaution. If the current passed through the reference electrode, it would alter its potential, and the measurement would lose its reference. The instrument therefore uses three electrodes: the working one, where the reaction under study happens; the reference one, which measures the potential without carrying current; and the counter electrode, which closes the circuit and carries all the current.

The internal circuit is a feedback amplifier: it measures the difference between the potential wanted and the one read at the reference, and regulates the current in the counter electrode so as to cancel it.

## What is measured {#misura}

Three types of experiment cover almost all the use that the outpost makes of it.

**Linear sweep voltammetry.** The potential is varied slowly and the current is recorded. The resulting curve shows at which potentials the species present are reduced or oxidised, and how strongly.

**Polarisation curves for corrosion.** The current is recorded over an interval around the free corrosion potential, and by extrapolating the straight stretches one obtains the corrosion current, that is, the rate. It is the method that Ivan Horvat uses for tests on new materials, because in one hour it gives a result that mass-loss probes give in a year.

**Chronoamperometry.** A constant potential is imposed and the current is recorded over time. It serves to study the formation of deposits and passivation.

## The electrodes {#elettrodi}

The working electrode is the sample under study: a disc of the metal to be tested, mounted in resin so that a known area is exposed, or an electrode of platinum or glassy carbon for measurements on species in solution.

The reference electrode, at the outpost, is silver and silver chloride in saturated potassium chloride, which stands at plus 0.197 volts with respect to the standard hydrogen electrode at 25 degrees. It must be kept immersed in its own solution and calibrated monthly against a second reference held in reserve.

The counter electrode is a platinum mesh, with an area much greater than that of the working electrode, because its reaction must not limit the current. When the reaction at the counter electrode produces species that interfere, it is separated with a porous frit.

## The correction for the ohmic drop {#ohmica}

The main problem of every measurement with a potentiostat is the voltage drop in the solution between the working electrode and the tip of the reference.

The potentiostat controls the potential at the point where the reference reads it, and the potential at the interface of the working electrode differs from that by the ohmic drop, that is, by the product of the current and the resistance of the solution in between.

Two precautions reduce it. The first is the Luggin capillary, that is, a thin tube that brings the tip of the reference to less than a millimetre from the surface of the working electrode. The second is the supporting electrolyte, that is, an inert salt at high concentration that lowers the resistance of the solution.

When the two precautions are not enough, the residual resistance is measured and the figure corrected. Modern potentiostats measure it automatically with a current pulse and compensate for it in real time.

The notebook reports the case that made the procedure compulsory: a series of polarisation curves on steel in a poorly conducting solution, where the uncorrected ohmic drop was 0.15 volts at high current, and the slopes extracted were wrong by a factor of two.

## What falsifies the measurements {#falsa}

Four causes, in order of frequency at the outpost.

**Dissolved oxygen.** It is reduced at the cathode at potentials close to those of interest, adding a current to that of the reaction under study. It is removed by bubbling nitrogen for ten minutes before the measurement and keeping a blanket of nitrogen during it.

**The unknown area.** The current is always reported as a density, that is, divided by the area, and an uncertain area shifts the whole result. Electrodes mounted in resin have to be checked under the microscope to rule out seepage at the edges, which creates hidden areas.

**Contamination of the reference.** The potassium chloride of the reference slowly leaves through the frit and contaminates the solution, and species from the solution enter the reference and alter its potential. For long measurements a double frit is used.

**The scan rate.** Too fast a scan does not leave the system time to reach equilibrium, and the resulting curve depends on the scan rate instead of on the system. The check consists in repeating at half the rate and verifying that the curve does not change.

## The comparison with the other methods {#confronto}

For corrosion, the potentiostat competes with two simpler methods.

Mass-loss probes give the mean rate over a long period, are cheap and take months. The potentiostat gives the instantaneous rate in one hour, and extrapolating it to long times requires the hypothesis that the mechanism does not change.

Polarisation resistance, measured with a small signal around the corrosion potential, is a simplified version of the same measurement, which a portable device carries out in the field.

Ivan uses all three, with the rule that the notebook prescribes: the potentiostat for comparing materials, polarisation resistance for monitoring in the field, mass-loss probes for long-term verification. None of the three replaces the others.

## How a polarisation curve is read {#legge}

The polarisation curve is the result most used at the outpost, and reading it requires some caution.

The potential is plotted against the logarithm of the absolute value of the current density. The curve has the shape of a V lying on its side, with its vertex at the corrosion potential, where the measured current vanishes because the two components balance.

Far from the vertex, the two branches become straight: they are the Tafel lines, and their slopes characterise the two reactions. By extrapolating the two lines to the corrosion potential one obtains the corrosion current, that is, the rate at which the metal is oxidised in free conditions.

Three checks accompany the extrapolation.

The two branches must have at least one decade of straight stretch, otherwise the extrapolation is arbitrary.

The two extrapolations must meet at the measured corrosion potential, to within a few millivolts.

The slopes must be compatible with the values expected for the reactions in question, between 0.03 and 0.12 volts per decade.

The notebook reports the mistake that the procedure once produced: on a passivated sample the anodic branch has no straight stretch, because the current is limited by the film instead of by the kinetics of transfer, and the extrapolation had given a corrosion current ten times too high.

## The polarisation resistance method {#resistenza}

For monitoring in the field the outpost uses a simplified version, which requires a portable device instead of the bench potentiostat.

A small perturbation is applied, of twenty millivolts around the corrosion potential, and the resulting current is measured. The ratio of the perturbation to the current is the polarisation resistance, and the corrosion current is inversely proportional to it:

$$i_{\text{corr}} = \frac{B}{R_p} ,$$

where $B$ is a constant that depends on the Tafel slopes and is typically between 0.02 and 0.05 volts.

The method is quick, hardly invasive and less accurate: the uncertainty on $B$ is transferred directly to the result, so the measurement gives a factor of two instead of a number. Ivan uses it for comparisons over time at the same point, where the uncertainty on $B$ cancels, and considers it unreliable for comparisons between different materials.

## Questions {#esercizi}

::: esercizio The three electrodes [base]
Why does a potentiostat use three electrodes instead of two?
>>> soluzione
Because if the current passed through the reference electrode it would alter its potential. The counter electrode carries the current, the reference measures the potential without carrying any, and the working electrode hosts the reaction under study.
:::

::: esercizio The Luggin capillary [medio]
What is the use of bringing the tip of the reference close to the surface of the working electrode?
>>> soluzione
It reduces the ohmic drop in the solution in between, which would otherwise be added to the controlled potential and falsify the measurement. The drop is proportional to the distance and to the current.
:::

::: esercizio The oxygen [medio]
Why does dissolved oxygen falsify cathodic measurements?
>>> soluzione
Because it is reduced at potentials close to those of interest, adding to the measured current a contribution that does not belong to the reaction under study.
:::

::: esercizio The three methods [avanzato]
Why does the potentiostat not replace mass-loss probes?
>>> soluzione
Because it gives the instantaneous rate in the conditions of the measurement, and extrapolating it to long times presupposes that the mechanism stays the same. The probes give the real average over years, including the changes of conditions that no short measurement catches.
:::
