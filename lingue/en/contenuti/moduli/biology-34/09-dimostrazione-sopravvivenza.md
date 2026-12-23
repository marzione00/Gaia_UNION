---
id: m09
titolo: The law of survival
sottotitolo: From the decimal dose to the fraction that remains
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: decimal reduction dose; annual dose; crossing; shielding
fonti: register of the collection of {{colonia}}, notebook of calculation; Book of the galaxy, chapter “Panspermia and planetary protection”, section Surviving in space
c-albp: 100*albedo
---

The natural arch to the north of the crater houses the calculation room of the programme, and the session on the law of survival is held there.

## The statement {#enunciato}

With a constant annual dose $d$ and a decimal dose $D_{10}$, after a time $t$ the fraction of cells that survived is worth

$$S=10^{-d\,t/D_{10}}.$$

The number of reductions of ten times is the ratio between the dose accumulated and the decimal dose, and the time that reduces the survivors by ten times is worth $D_{10}/d$.

## The steps {#passi}

The first step concerns the definition of the decimal dose. The decimal dose is by definition the dose that reduces the population to a tenth, so after a dose equal to $D_{10}$ the fraction that survived is worth a tenth, after $2D_{10}$ it is worth a hundredth, and after $nD_{10}$ it is worth ten raised to minus $n$.

The second step expresses the dose accumulated. With a constant annual dose, after a time $t$ the dose accumulated is worth the product $d\,t$, and the number of decimal doses contained in it is worth $n=d\,t/D_{10}$.

The third step combines the two results:

$$S=10^{-n}=10^{-d\,t/D_{10}}$$

which is the statement.

The fourth step verifies the coherence with the natural exponential form. Since ten raised to minus $n$ equals the exponential of minus $n$ multiplied by the natural logarithm of ten, the law is also written as an exponential decay with a time constant equal to $D_{10}/(d\ln 10)$, that is, 0.434 times the time that reduces by ten times.

## What the law implies {#implica}

| Quantity | Effect on the survival |
|---|---|
| annual dose | it appears in the exponent, in proportion |
| duration | it appears in the exponent, in proportion |
| decimal dose | it appears in the exponent, in the denominator |
| initial population | no effect on the fraction |

The last row deserves attention: the fraction that survived is independent of the initial population, while the absolute number of survivors is proportional to it.

| Annual dose | Decimal dose | Time for a reduction of ten times |
|---|---|---|
| 0.17 grays a year | 2 kilograys | about 12,000 years |
| 0.17 | 10 kilograys | about 59,000 years |
| one milligray a year | 2 kilograys | 2 million years |
| one milligray | 10 kilograys | 10 million years |

The four rows cover four orders of magnitude, and show that the shielding weighs more than the resistance of the organism: a factor of one hundred and seventy on the annual dose exceeds the factor of five on the decimal dose.

## Where the law stops {#limiti}

| Hypothesis | Reality |
|---|---|
| constant annual dose | it varies with the position and with the stellar activity |
| damage proportional to the dose | it falls for the organisms with active repair |
| no degradation without radiation | hydrolysis and oxidation proceed in any case |
| homogeneous population | the resistance varies between the cells |

The third row constitutes the least quantified limit, because the chemical degradation of the genetic material over times of millions of years stays little known.

The second row holds for the spores, which are devoid of an active metabolism, and falls for the organisms capable of repairing the damage while they undergo it: their curve of survival shows an initial shoulder, because the repair compensates the damage up to a threshold. The simple law therefore applies better to the spores than to any other organism, and this is one of the reasons why the requirements of planetary protection are expressed in spores.

## The local verification {#verifica}

| Trial | Dose accumulated | Reductions foreseen | Survival foreseen | Survival measured |
|---|---|---|---|---|
| outside rack, blind housing, 3 years | 0.5 grays | 0.00025 | 99.9 per cent | 12 per cent |
| cave at twenty metres, 4 years | 0.004 grays | 0.000002 | practically 100 | 94 |

The departure between prediction and measurement in the first row is enormous, and its cause constitutes the most instructive result of the trial.

The cause is not the radiation, but rather the thermal excursions and the vacuum, which act on the structure of the spores independently of the dose. The trial therefore shows that the law describes a single mechanism of damage among several, and that for brief exposures the radiation contributes little: it becomes dominant only over times of thousands or millions of years, where the other mechanisms reach their own asymptote.

## The calculation for the notable cases {#casi}

| Case | Annual dose | Duration | Reductions | Survival |
|---|---|---|---|---|
| local flight towards the basins | 0.17 grays a year | 4 weeks | 0.0000065 | practically complete |
| outside rack | 0.17 | 3 years | 0.00025 | 99.9 per cent |
| fragment with light shielding | 0.17 | 1 million years | 85 | nil |
| fragment with a shielding of metres | 0.001 | 1 million years | 0.5 | 32 per cent |
| fragment with a shielding of metres | 0.001 | 16 million years | 8 | one part in a hundred million |

The fourth and the fifth row describe the same regime of shielding over different durations, and show that the practical time of halving falls around the million years.

The comparison between the third and the fourth row supplies the most important result of the law applied to lithopanspermia. The difference between the two rows concerns only the shielding, and produces a factor of one hundred and seventy on the number of reductions: the transfer on a scale of millions of years stays possible only for the organisms housed in depth inside the fragment, metres from the surface. This conclusion constrains the minimum dimension of the fragments useful to the transfer, because a fragment of a few centimetres offers metres of shielding to no part of itself.

| Dimension of the fragment | Maximum shielding available | Annual dose at the centre |
|---|---|---|
| 10 centimetres | 5 centimetres | 0.15 grays a year |
| one metre | 50 centimetres | 0.05 |
| three metres | 1.5 metres | 0.004 |
| ten metres | 5 metres | 0.001 |

The last row corresponds to the shielded case of the preceding table, and the first shows that the small fragments offer no useful protection over long times, because the transfer over millions of years requires blocks of metres, much rarer than the small ones.

Ingrid Vollan notes that the constraint operates in the opposite sense to that of the ejection. The ejection favours the small fragments, which reach the escape velocity more easily, while the survival over long times favours the large blocks: the combination of the two constraints defines a narrow window, and estimating its width constitutes one of the open problems of lithopanspermia.

## Questions {#esercizi}

::: esercizio The fraction and the number [base]
Why does the initial population not appear in the law?
>>> soluzione
Because the law supplies the fraction that survived, equal for any initial population: the absolute number of survivors is instead proportional to it.
:::

::: esercizio Shielding or resistance [medio]
Which weighs more, a better shielding or a more resistant organism?
>>> soluzione
The shielding: passing from 0.17 grays a year to one milligray reduces the dose by one hundred and seventy times, while passing from a decimal dose of two kilograys to ten reduces it by five.
:::

::: esercizio The departure of the local trial [avanzato]
Why is the survival measured on the rack much lower than the one foreseen?
>>> soluzione
Because the law describes the damage from radiation and neglects the other mechanisms. In three years of exposure the blind housing accumulates about 0.5 grays, that is, less than a thousandth of a decimal dose: the law foresees a survival of 99.9 per cent, and the measurement gives twelve. The difference comes from the thermal excursions, which on the rack exceed one hundred degrees between the day and the night, and from the vacuum, which dehydrates the spores further and damages their structures. The trial therefore shows that over brief times the radiation contributes little and other mechanisms dominate, and that the contribution of the radiation becomes decisive only over times of thousands or millions of years, when the other mechanisms have already produced their effect.
:::

## Sources {#fonti}

Register of the collection of {{colonia}}, notebook of calculation. Book of the galaxy, chapter “Panspermia and planetary protection”, section Surviving in space.
