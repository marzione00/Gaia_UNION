---
id: m05
titolo: The circular polarisation of the sky
sottotitolo: Thirty-two directions measured by the observatory and what they say
tipo: dati
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: circularly polarised light; chirality; enantiomeric excess
fonti: J. Bailey et al., Science 281, 672 (1998); A. M. Shaw, Astrochemistry, §8.6; Book of the galaxy, chapter “Chirality and homochirality”, section “Where the first asymmetry comes from”
c-gr: g/9.81
c-fluxp: 100*flux
---

The observatory of {{pianeta}} has a single dedicated instrument: a circular polarimeter that measures, for each direction of the sky, how much of the light received is circularly polarised and in which direction.

The measurement is possible thanks to the absence of an atmosphere. Scattering in air alters the polarisation before it reaches the ground, and here that scattering is missing.

## The quantity measured {#grandezza}

It is called the degree of circular polarisation, and is defined as

$$V = \frac{I_{\text{d}} - I_{\text{s}}}{I_{\text{d}} + I_{\text{s}}} ,$$

where $I_d$ and $I_s$ are the intensities of the two circular components, right-handed and left-handed.

The value lies between minus one and plus one, is zero for light that is not circularly polarised, and the sign says which direction prevails.

For comparison, direct sunlight has a degree of circular polarisation below $10^{-4}$, and the Orion nebula reaches 17 per cent in the near infrared.

## The thirty-two directions {#direzioni}

The table gives the values measured in eight of the thirty-two directions, chosen because they cover the interesting cases.

| Direction | Object | V (%) | Uncertainty (%) |
|---|---|---|---|
| 1 | the star {{stella}} | +0.02 | 0.01 |
| 7 | nearby molecular cloud, edge | +4.8 | 0.3 |
| 11 | same cloud, centre | +0.6 | 0.3 |
| 14 | same cloud, opposite edge | −4.2 | 0.3 |
| 18 | distant star-forming region | +2.1 | 0.4 |
| 23 | empty sky | +0.01 | 0.02 |
| 27 | debris disc of a nearby star | +1.4 | 0.2 |
| 31 | open cluster | −0.3 | 0.2 |

Rows 7, 11 and 14 are the most important result: the same cloud shows polarisation of opposite sign at its two edges and almost none at the centre.

This structure is exactly the one that scattering on aligned grains predicts, because the sign depends on the angle between the direction of observation, the source and the orientation of the grains.

## What the structure implies {#implica}

A region where stars form therefore receives circularly polarised light of one direction in some areas and of the other direction elsewhere.

The ice that surrounds the dust grains in those areas undergoes a slightly asymmetrical photolysis, and the resulting excess depends on the local direction.

The excess produced is calculated with the dissociation anisotropy $g$, which measures the relative difference between the cross-sections for the two circular components. For amino acids it is between $10^{-3}$ and $10^{-2}$.

The excess produced when a fraction $f$ of the substance has been destroyed is approximately

$$ee \approx -\frac{g \, V}{2} \ln(1-f) .$$

With $g = 5\times10^{-3}$, $V = 0.048$ and a destruction of ninety per cent, that is, $\ln(0.10) = -2.30$:

$$ee \approx \frac{5\times10^{-3} \times 0.048}{2} \times 2.30 = 2.8\times10^{-4} ,$$

that is, 0.028 per cent.

The excess produced by photolysis alone is therefore extremely small, and this is the result that the table serves to establish.

## The comparison with the local ices {#confronto}

The laboratory measures the excess of isovaline in the ices collected at the surface, and the following table compares the two series.

| Site | Exposure | ee of isovaline (%) |
|---|---|---|
| permanently shadowed crater | none | 0.4 ± 0.2 |
| valley floor, seasonal shadow | partial | 1.1 ± 0.3 |
| exposed plain, surface | continuous | 2.7 ± 0.3 |
| exposed plain, 40 cm deep | shielded | 0.6 ± 0.2 |

The fourth row is the check that makes the other three credible: forty centimetres down, where the light does not arrive, the excess goes back to the value of the shadowed craters.

The correlation between exposure and excess is therefore real.

## The problem that remains {#problema}

The calculation in the section above predicts 0.028 per cent, the measurement gives 2.7 per cent: a factor of a hundred of difference.

Three explanations are under discussion in the colony.

**The first** attributes the difference to a dissociation anisotropy greater than the one assumed, possible if the molecule measured is particularly sensitive.

**The second** invokes a later amplification, for example the repeated sublimation and recondensation of the ice, which concentrates the solute and can favour the crystallisation of one form.

**The third** casts doubt on the measurement, and proposes that the chromatography is introducing an asymmetry that grows with the quantity of organic material in the sample, greater in the exposed ices.

Ingrid Halvorsen supports the second, Ferreira the third, and the register notes that the question is decided by measuring the excess of a control molecule that photolysis does not touch.

## How the instrument measures the direction {#verso}

Separating the two circular components requires an optical element that treats them differently, and the standard solution combines a quarter-wave plate with a linear polariser.

The plate turns circularly polarised light into linearly polarised light, with a plane that depends on the direction: one component comes out vertical, the other horizontal.

The polariser that follows selects one of the two planes, so it measures one component at a time.

| Position of the plate | Component transmitted |
|---|---|
| fast axis at +45° | right-handed |
| fast axis at −45° | left-handed |

The instrument alternates the two positions at twenty hertz, and a lock-in amplifier extracts the difference between the two signals.

The modulation is what makes it possible to measure differences of one part in ten thousand: the quantity sought becomes an alternating signal at a known frequency, while the drifts of the instrument and of the source stay continuous and are rejected.

The limit of the technique comes from the plate, which is perfect at a single wavelength. Away from it a spurious component is introduced, and the correction is made by measuring a source of known zero polarisation.

The observatory uses as a reference the star {{stella}} itself, whose circular polarisation is plus 0.02 per cent, that is, close to the threshold of the instrument.

## The weighted average over the sky {#media}

The quantity of interest to astrobiology is the polarisation of the light that actually falls on the surface, instead of that of a single direction.

The calculation weights each direction by the luminosity of the source and by the solid angle:

$$\bar{V} = \frac{\sum_i V_i \, L_i \, \Omega_i}{\sum_i L_i \, \Omega_i} .$$

The contribution of the star dominates the denominator, because its luminosity exceeds by many orders of magnitude that of any source of the night sky.

| Contribution | Relative weight | V (%) |
|---|---|---|
| star {{stella}} | 0.9994 | +0.02 |
| nearby molecular cloud | 4.1×10⁻⁴ | +4.8 and −4.2 according to the edge |
| star-forming regions | 1.2×10⁻⁴ | +2.1 |
| rest of the sky | 6×10⁻⁵ | variable |

With these weights the average is dominated by the star, so it is about plus 0.02 per cent.

The value of plus 0.6 per cent that the annual report gives refers instead to ultraviolet light alone, where the star contributes much less because a red dwarf emits little below three hundred nanometres, while the hot sources of the sky emit more.

The distinction is essential, because the photolysis of amino acids takes place in the ultraviolet, so it is the ultraviolet average that counts.

This is also the reason why a planet around a red dwarf is a good test bench: its star gives little ultraviolet light, so the contribution of the sky becomes relatively important.

## Questions {#esercizi}

::: esercizio Reading the sign [base]
What does a negative value of V mean, and what does a zero value mean?
>>> soluzione
Negative means that the left-handed circularly polarised component prevails. Zero means that the two components arrive in equal quantity, so the light is not circularly polarised.
:::

::: esercizio The excess from photolysis [medio]
Repeat the calculation of the excess with $g = 10^{-2}$ and a destruction of 99 per cent, leaving $V = 0.048$.
>>> soluzione
$\ln(0.01) = -4.61$, so $ee \approx (10^{-2} \times 0.048/2) \times 4.61 = 1.1\times10^{-3}$, that is, 0.11 per cent. Even with the most favourable values the excess stays below a quarter of a percentage point, while destroying 99 per cent of the substance leaves very little of it.
:::

::: esercizio The check at forty centimetres [avanzato]
What does the sample taken forty centimetres down in the exposed plain prove, and which objection remains open?
>>> soluzione
It proves that the high excess is found only where the light arrives, so that the cause is linked to exposure instead of to the composition of the site. The open objection concerns the third hypothesis of the module: if the chromatography introduced an asymmetry that depends on the quantity of organic matter, and if the surface ice contained more of it because exposure changes its composition, the correlation would be explained without calling on the polarisation.
:::
