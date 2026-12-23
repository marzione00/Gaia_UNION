---
id: m14
titolo: From drift to the tree of life
sottotitolo: Where this chapter joins on between selection and phylogeny
tipo: ponte
livello: base
minuti: 35
luogo: raro:fossili
concetti: genetic drift; molecular clock; substitution rate; divergence; genetic distance; coalescence; neutral theory
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §21.5, 22.3; Book of the galaxy, chapter “Genetic drift”, section “The general picture”
c-gr: g/9.81
---

The outcrop of fossil microbial mats in the deepest gallery of the tube preserves structures over two billion years old, and the register of the lines uses it as a reminder of an archive legible only by knowing the pace at which the time has settled into it.

## What arrives from the previous chapter {#precedente}

| Acquisition | Form in which it arrives |
|---|---|
| allele frequencies | the quantity that drift shifts |
| fitness and coefficients | the term with which drift competes |
| Hardy-Weinberg equilibrium | the reference in the absence of processes |
| effective population | the quantity that decides the weight of drift |

The fourth row is the closest connection: the chapter on selection introduces the size as a correction, and this one puts it at the centre.

| Process | Dependence on the size |
|---|---|
| selection | none, it acts on the coefficient |
| drift | inverse, as one over N |
| mutation | none, per site |
| competition between drift and selection | through the product 4Ns |

The last row is the proper content of this chapter.

## What the chapter hands over {#consegna}

| Ability described here | Why it is needed afterwards |
|---|---|
| neutral rate of substitution equal to the rate of mutation | supplies the molecular clock |
| divergence proportional to the time | allows the separations to be dated |
| coalescence | allows the genealogies to be reconstructed |
| effective size estimable from a sample | supplies the parameter of the reconstructions |

The first row is the bridge towards phylogeny: without the independence of the rate from the size, the molecular clock would not work, because populations of different sizes would accumulate differences at different paces.

| Quantity | Relation |
|---|---|
| divergence between two lines | 2μt |
| time of separation | divergence divided by twice the rate |
| rate of substitution | equal to the rate of mutation for neutral sites |

The second row is the practical use, and it requires the rate to be known from an independent calibration, usually fossil.

## The two passages that remain {#restano}

**The reconstruction of the trees.** The following chapter describes how the topology of their kinship is reconstructed from the genetic distances between many lines, and which methods work best according to the type of data.

**The calibration.** A clock gives relative times until it is calibrated with an event of known age, and the chapter on the fossils describes how it is done.

| Source of calibration | Typical precision |
|---|---|
| fossil dated radiometrically | 5-10% |
| geological event, such as the separation of two lands | 10-20% |
| ancient sample sequenced | 1-5% |
| documented colonisation | below 1% |

The last row describes the situation of the colony: the date of the founding is known to the day, so the lines of the programme supply a calibration more precise than any fossil.

## The contribution of the programme {#contributo}

| Quantity | Value measured in the lines |
|---|---|
| time elapsed since the founding | 2,900 generations |
| mean divergence between two lines | 8.1×10⁻⁶ per site |
| rate derived | 1.4×10⁻⁹ per site per generation |
| uncertainty | ±8% |

The third row agrees with the rate measured by the direct count of the mutants, and the register of the lines notes that the agreement between a clock calibrated on three thousand generations and a direct measurement is the result that the programme is proudest of.

| Comparison | Rate per site per generation |
|---|---|
| direct count of the mutants | 1.4×10⁻⁹ |
| divergence between the lines | 1.5×10⁻⁹ |
| residual heterozygosity | 1.6×10⁻⁹ |

The three values agree within fifteen per cent, and their agreement checks the neutral theory and the chain of measurement at the same time.

## The limits of the clock {#limiti}

The molecular clock works within precise limits, and the register of the lines of {{colonia}} lists them because the programme supplies a direct check of them.

| Limit | Effect |
|---|---|
| saturation | beyond a divergence of 0.2 multiple substitutions hide events |
| variation of the rate between lines | different rates produce distances that cannot be compared |
| variation of the rate between sites | the fast sites saturate first |
| selection at a part of the sites | the rate falls below the one of mutation |

The first row imposes a correction: by counting the differences observed one underestimates the number of substitutions that have happened, and the correction is calculated from a model of substitution.

| Divergence observed | Substitutions corrected |
|---|---|
| 0.05 | 0.052 |
| 0.10 | 0.107 |
| 0.20 | 0.233 |
| 0.50 | 0.824 |
| 0.75 | over 2, very uncertain |

The last row shows the point at which the correction becomes unreliable, and the method ceases to supply useful times.

| Interval of time | Adequate method |
|---|---|
| up to 10⁶ years | direct count of the differences |
| from 10⁶ to 10⁸ | count with correction for multiple substitutions |
| from 10⁸ to 10⁹ | slow sites only, conserved proteins |
| beyond 10⁹ | structure of the proteins instead of the sequences |

The last row describes the extreme limit, where the sequences are saturated and only the three-dimensional shape keeps a memory of the kinship.

The programme of the colony works at the opposite limit, with divergences of a few millionths, where the correction is irrelevant and the direct count is exact.

## Questions {#esercizi}

::: esercizio The clock and the size [base]
Why is the independence of the rate from the size necessary to the molecular clock?
>>> soluzione
Because otherwise populations of different sizes would accumulate differences at different paces, and the divergence would not measure the time elapsed.
:::

::: esercizio From the time to the rate [medio]
With 2,900 generations and a divergence of 8.1×10⁻⁶, what rate?
>>> soluzione
From $d = 2\mu t$ it follows that $\mu = 8.1\times10^{-6}/(2 \times 2900) = 1.4\times10^{-9}$ per site per generation.
:::

::: esercizio The calibration of the colony [medio]
Why do the lines of the programme supply a better calibration than a fossil?
>>> soluzione
Because the date of the founding is known to the day and the number of generations is counted, while a radiometric dating has an uncertainty of five or ten per cent and a geological calibration even greater.
:::
