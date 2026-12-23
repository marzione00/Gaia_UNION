---
id: m07
titolo: The batch with short chains
sottotitolo: A mistake in stoichiometry in a polycondensation
tipo: errore
livello: applica
minuti: 40
luogo: sito:serre
concetti: condensation polymerisation; Carothers equation; degree of polymerisation; number-average molar mass; monomer
fonti: W. H. Carothers, Polymers and Polyfunctionality, Transactions of the Faraday Society 32 (1936) 39-49; G. Odian, Principles of Polymerization, 4th edition, Wiley, 2004, chapter 2; P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, chapter 3; Book of the galaxy, chapter “Polymers and materials”, section “Common mistakes”
---

## The episode {#episodio}

The chain register reports the episode on page thirty-three, with Aurora Benedetti’s signature and a date in the seventh year.

The greenhouses had ordered five hundred kilograms of polyester for the nets that support climbing crops. The material was produced on the polycondensation line, and on arrival the nets tore under the weight of the plants.

The tensile test gave a breaking load of 14 megapascals, against the 55 of the specification.

## The diagnosis {#diagnosi}

The characterisation took half a day.

The number-average molar mass was 4,800, against the 22,000 expected. The corresponding degree of polymerisation was 25 units instead of 115.

The composition was correct, the crystallinity normal for that degree, and no impurity detectable.

The problem was therefore the length of the chains, and for a polycondensation the length depends on two things: the conversion and the stoichiometry.

## The calculation {#conto}

The conversion measured, from the titration of the end groups, was 0.994, that is, 99.4 per cent. The Carothers equation with that conversion would give

$$\bar{X}_n = \frac{1}{1-0.994} = 167 ,$$

that is, a degree of polymerisation of 167 instead of the 25 observed.

The conversion was therefore good, and the problem lay in the stoichiometry.

The version of the Carothers equation that takes account of an imbalance between the monomers is this:

$$\bar{X}_n = \frac{1+r}{1+r-2rp} ,$$

where $r$ is the ratio between the moles of the functional groups, always written so that it is less than or equal to one, and $p$ the conversion of the monomer in short supply.

At complete conversion, that is, $p = 1$, the formula reduces to

$$\bar{X}_n = \frac{1+r}{1-r} ,$$

which gives the maximum degree attainable with that imbalance.

Inverting for $\bar{X}_n = 25$ one obtains $r = 24/26 = 0.923$, that is, an imbalance of 7.7 per cent between the two monomers.

## Where the mistake lay {#dove}

Checking the weighings revealed the cause.

The diacid used had been taken from a drum kept in the store without climate control. The acid absorbs moisture, and the drum, opened three months earlier, contained 7.2 per cent of it by mass.

The weighing had been made on the damp product, so the actual quantity of diacid was 7.2 per cent lower than the one wanted, and the resulting imbalance almost coincides with the one calculated from the degree of polymerisation: the half point that is missing comes from the conversion, which was not quite complete.

The additional water, besides falsifying the weighing, shifts the equilibrium of the condensation back, and the line had had to distil it off before reaching the conversion wanted.

## Why the margin is so narrow {#stretto}

The aspect that the register underlines is the sensitivity of polycondensation to imbalance.

The table shows the maximum degree attainable as a function of the imbalance, at complete conversion.

| Imbalance | $r$ | Maximum degree |
|---|---|---|
| 0 | 1.000 | infinite |
| 0.1 % | 0.999 | 1 999 |
| 0.5 % | 0.995 | 399 |
| 1 % | 0.990 | 199 |
| 2 % | 0.980 | 99 |
| 5 % | 0.950 | 39 |
| 7.7 % | 0.923 | 25 |

An imbalance of one per cent limits the degree to 199, half of what half a per cent allows; one of five per cent reduces it again to a fifth.

The comparison with addition polymerisation is a sharp one: there an imbalance between the reagents changes the yield without touching the length of the chains, because every chain grows by itself. In condensation the length is a collective result, and an end group in excess blocks a chain for ever.

## The general form of the mistake {#forma}

The register states the mistake like this: weighing a reagent without knowing its actual purity.

The form appears in three variants.

Absorbed moisture, as in the episode, which concerns all hygroscopic reagents and in particular dicarboxylic acids and amines.

Solvent of crystallisation, which many reagents contain in a variable quantity depending on how they have been dried.

Partial decomposition, which reduces the purity without changing the appearance.

In all three cases the weighing is correct and the quantity of active reagent is another.

## What changed {#cambio}

Three permanent changes.

The first concerns the store: the reagents for polycondensation are kept in a climate-controlled cabinet with a desiccant, and opened drums have an expiry date of thirty days.

The second concerns the check: every batch of diacid is titrated before use, and the weighing is corrected for the purity measured. The titration takes twenty minutes.

The third concerns verification in progress: the viscosity of the melt is measured halfway through the polymerisation and compared with the expected curve, so that an imbalance is discovered before the end of the batch instead of on delivery.

Aurora notes that the third change is the one that saved two later batches, and that the first two serve to have no need of it.

## Questions {#esercizi}

::: esercizio Sensitivity [base]
What maximum degree of polymerisation does an imbalance of one per cent between the monomers allow?
>>> soluzione
$\bar{X}_n = (1+r)/(1-r) = 1.99/0.01 = 199$. A small imbalance severely limits the length.
:::

::: esercizio The difference between the mechanisms [medio]
Why is an imbalance between the reagents much more serious in a condensation than in an addition?
>>> soluzione
Because in condensation the length is a collective result, and an end group in excess blocks a chain definitively; in addition every chain grows on its own and the imbalance changes only the yield.
:::

::: esercizio Moisture in the drum [medio]
Why does the moisture absorbed by the diacid produce an imbalance?
>>> soluzione
Because the weighing includes the water, so the actual quantity of diacid is lower than the one wanted by the same percentage. The additional water, moreover, shifts the equilibrium of the condensation back.
:::

::: esercizio Verification in progress [avanzato]
Why does measuring the viscosity halfway through the polymerisation intercept the mistake before the end?
>>> soluzione
Because the viscosity grows with the average molar mass, and a growth curve lower than expected signals that the degree of polymerisation is tending to a limit below the one wanted, that is, that there is an imbalance.
:::
