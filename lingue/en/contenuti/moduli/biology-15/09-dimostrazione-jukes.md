---
id: m09
titolo: Where the Jukes-Cantor formula comes from
sottotitolo: Demonstration of the correction of the distances starting from the model
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:travertino
concetti: Jukes-Cantor model; evolutionary distance; saturation; homologous sequence; alignment
fonti: T. H. Jukes, C. R. Cantor, Evolution of protein molecules, in Mammalian Protein Metabolism, 1969; Z. Yang, Computational Molecular Evolution, 2006, §1.2; Book of the galaxy, chapter “The universal tree and LUCA”, section “Saturation”
c-gr: g/9.81
---

The travertine terrace exposes sections in which the laminae are counted one by one, and the demonstration that follows was written on those sections during the surveys.

## The assumptions of the model {#ipotesi}

| Assumption | Statement |
|---|---|
| equiprobability of the bases | the four bases have the same frequency |
| uniformity of the substitutions | every base changes into each of the other three at the same rate |
| independence of the sites | every position evolves on its own |
| constancy over time | the rate stays the same along the whole branch |

The second row is the assumption that gives the model its name, and it is the one that the later models relax first, because the transitions between bases of the same chemical type are more frequent than the transversions.

## A single sequence over time {#una}

Consider one position and call $P(t)$ the probability that the base after a time $t$ coincides with the initial one. With a rate $\alpha$ towards each of the other three bases, the total rate of substitution is $3\alpha$.

| Quantity | Meaning |
|---|---|
| $\alpha$ | rate towards one specific base |
| $3\alpha$ | total rate of substitution |
| $P(t)$ | probability of coincidence with the initial base |

The second row is the quantity that is measured in experiments, and the first the one that appears in the equations, hence the factor of three that runs through the whole demonstration.

The probability of coincidence changes in two ways: it decreases when the present base changes, it increases when a different base returns to the initial one. The resulting equation gives

$$P(t)=\frac14+\frac34\mathrm e^{-4\alpha t}$$

| Value of $t$ | $P(t)$ |
|---|---|
| 0 | 1 |
| large | 1/4 |

The second row is the asymptotic behaviour expected: after a long time the present base is independent of the initial one, and it coincides with probability one quarter.

## Two sequences compared {#due}

Two sequences that separate at time zero each evolve for a time $t$, so the comparison concerns an overall path of length $2t$. The probability that the two bases coincide is

$$P_{\text{ug}}=\frac14+\frac34\mathrm e^{-8\alpha t}$$

and the probability that they differ is its complement.

| Passage | Result |
|---|---|
| probability of coincidence | $\frac14+\frac34\mathrm e^{-8\alpha t}$ |
| probability of difference $p$ | $\frac34-\frac34\mathrm e^{-8\alpha t}$ |
| collected form | $p=\frac34\left(1-\mathrm e^{-8\alpha t}\right)$ |

The last row is already the formula sought, and it remains to express the exponent in the quantity of interest.

## The change of variable {#variabile}

The evolutionary distance $d$ is the expected number of substitutions per position along the whole path that separates the two sequences, so

$$d=2\cdot 3\alpha t=6\alpha t$$

whence $8\alpha t=\frac43 d$ and

$$p=\frac34\left(1-\mathrm e^{-4d/3}\right)$$

| Quantity | Expression |
|---|---|
| total path | $2t$ |
| rate of substitution | $3\alpha$ |
| distance $d$ | $6\alpha t$ |
| exponent as a function of $d$ | $4d/3$ |

The third row contains the convention that makes different trees comparable: the distance sums the changes of the two branches, so it is twice the time multiplied by the rate.

Inverting the relation one obtains the formula used in the calculations:

$$d=-\frac34\ln\left(1-\frac{4p}{3}\right)$$

## Checks on the formula {#verifiche}

| Check | Outcome |
|---|---|
| $p=0$ gives $d=0$ | yes, the logarithm of one vanishes |
| small $p$ gives $d\approx p$ | yes, from the series expansion |
| $p\to 3/4$ gives $d\to\infty$ | yes, the argument of the logarithm vanishes |
| $p>3/4$ | the formula loses its meaning |

The second row justifies the practice of omitting the correction for very similar sequences, and the third describes saturation in the form in which it appears in the mathematics of the model.

The series expansion gives $p\approx d-\frac23 d^2$ for small $d$: at $d=0,1$ the approximation is 0.0933 against the exact value 0.0936, and at $d=0,3$ it is 0.2400 against 0.2473.

| Quantity | $d=0,1$ | $d=0,3$ |
|---|---|---|
| exact value of $p$ | 0.0936 | 0.2473 |
| approximation to second order | 0.0933 | 0.2400 |
| relative error | 0.3% | 3.0% |

The third row grows by a factor of ten passing from one column to the other, so the approximation holds only in the region of very similar sequences.

## What changes in the later models {#successivi}

The assumptions of the model are relaxed one at a time, and every relaxation adds parameters to be estimated from the data.

| Model | Assumption relaxed | Additional parameters |
|---|---|---|
| Jukes and Cantor | none | 0 |
| Kimura with two parameters | transitions and transversions distinguished | 1 |
| Felsenstein 1981 | different base frequencies | 3 |
| general time reversible | all the rates distinct | 8 |
| with variation among the sites | uniform rate among the positions | 1 or more |

The last row carries the relaxation that bears most on the long distances, because the conserved sites stay equal even after very long times, and treating them like the others makes the distance underestimated.

| Correction applied to $p=0,40$ | Distance estimated |
|---|---|
| none | 0.400 |
| Jukes and Cantor | 0.572 |
| Jukes and Cantor with variation among the sites | greater than 0.572 |

The third row lacks a numerical value because it depends on the parameter of variation, which has to be estimated from the alignment, and the register of the branches reports it case by case together with the distance.

The station uses the simplest model for the comparisons within a group and the model with variation among the sites for the trees that cross the domains, with the reason noted in every deposit.

## The equation one starts from {#equazione}

The explicit form of $P(t)$ follows from a balance between two flows of probability.

| Flow | Contribution to $\mathrm dP/\mathrm dt$ |
|---|---|
| the present base changes | $-3\alpha P$ |
| a different base returns to the initial one | $+\alpha(1-P)$ |

The second row gathers the three states different from the initial one, each of which returns to the starting base at rate $\alpha$, so the overall contribution is proportional to the probability of being in one of them.

| Passage | Result |
|---|---|
| sum of the two contributions | $\mathrm dP/\mathrm dt=\alpha-4\alpha P$ |
| stationary value | $P=1/4$ |
| solution with $P(0)=1$ | $P(t)=\frac14+\frac34\mathrm e^{-4\alpha t}$ |

The second row is obtained by setting the derivative to zero, and corresponds to the state in which the four bases are equiprobable; the third is the complete solution, which tends to that value with a time constant $1/4\alpha$.

| Quantity | Value |
|---|---|
| time constant of the loss of memory | $1/4\alpha$ |
| time to halve the departure from 1/4 | $\ln 2/4\alpha$ |
| time to reduce it to a tenth | $\ln 10/4\alpha$ |

The last row is about 3.3 times the previous one, and the ratio between the two is the same regularity that appears in every exponential decay, from radioactivity to the clearance of a substance.

## Questions {#esercizi}

::: esercizio The asymptotic value [base]
Why does $P(t)$ tend to one quarter and not to zero?
>>> soluzione
Because after a long time the present base is independent of the initial one: it coincides with it by chance in one case out of four, given that the bases are four and equiprobable.
:::

::: esercizio The factor of two [medio]
Why does the exponent contain $8\alpha t$ instead of $4\alpha t$?
>>> soluzione
Because the two sequences both evolve for a time $t$ after the separation: the path that separates them is $2t$ long, so in the exponent there appears twice the value that holds for the comparison between one sequence and its own initial state.
:::

::: esercizio The limit of the expansion [avanzato]
Up to which value of $d$ does the approximation to second order stay useful?
>>> soluzione
The relative error grows as the square of the distance: it is 0.3 per cent at $d=0,1$ and 3 per cent at $d=0,3$. Accepting an error of one per cent the limit falls around $d=0,17$, so the approximation serves only for sequences that differ in less than fifteen per cent of the positions, where moreover the complete correction too is small.
:::
