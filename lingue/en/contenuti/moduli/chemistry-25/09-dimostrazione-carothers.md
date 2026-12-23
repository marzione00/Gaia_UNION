---
id: m09
titolo: Where the Carothers equation comes from
sottotitolo: Counting the molecules and the Flory distribution
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:stromatoliti
concetti: Carothers equation; degree of polymerisation; condensation polymerisation; number-average molar mass; polydispersity index
fonti: W. H. Carothers, Polymers and Polyfunctionality, Transactions of the Faraday Society 32 (1936) 39-49; P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, chapter 8; G. Odian, Principles of Polymerization, 4th edition, Wiley, 2004, chapter 2; R. J. Young, P. A. Lovell, Introduction to Polymers, 3rd edition, CRC Press, 2011, chapter 3; Book of the galaxy, chapter “Polymers and materials”, section “Long chains from almost complete reactions”
---

## The elementary derivation {#elementare}

The Carothers equation is obtained with a count that takes three lines.

Consider a polycondensation that starts from $N_0$ molecules of monomer, each with two functional groups, and define $p$ as the fraction of groups that have reacted.

Every reaction joins two molecules into one, so it reduces by one the number of molecules present. The number of reactions that have taken place is $N_0 p$, because every molecule carries two groups and every reaction consumes two, one on each side.

The number of remaining molecules is therefore

$$N = N_0 - N_0 p = N_0(1-p) .$$

The average degree of polymerisation is the number of units per molecule, that is,

$$\bar{X}_n = \frac{N_0}{N} = \frac{1}{1-p} .$$

The derivation is independent of the mechanism, because it holds for any reaction that joins two molecules into one, however it happens.

## The version with the imbalance {#squilibrio}

The case with two different monomers in quantities not exactly equal requires one more step, and the module on the mistake used its result.

Let $N_A$ and $N_B$ be the numbers of functional groups of the two types, with $N_A \le N_B$, and let $r = N_A/N_B$ be their ratio.

The number of initial molecules is $(N_A + N_B)/2$, because every molecule carries two groups of the same type.

Calling $p$ the fraction of A groups that have reacted, the reactions that have taken place are $N_A p$, and the remaining molecules are

$$N = \frac{N_A + N_B}{2} - N_A p .$$

The degree of polymerisation is the ratio of the initial molecules to the remaining ones:

$$\bar{X}_n = \frac{(N_A+N_B)/2}{(N_A+N_B)/2 - N_A p} = \frac{1+r}{1+r-2rp} ,$$

where numerator and denominator have been divided by $N_B/2$.

At complete conversion, $p = 1$, the expression reduces to $(1+r)/(1-r)$, which is the insuperable limit imposed by the imbalance.

## The Flory distribution {#flory}

The Carothers equation gives the average, and in that same 1936 Paul Flory obtained the complete distribution.

The hypothesis is that all the functional groups have the same reactivity, whatever the length of the chain to which they belong. The hypothesis is called the principle of equal reactivity and is verified experimentally for most polycondensations.

Under that hypothesis, the probability that a molecule chosen at random contains exactly $x$ units is

$$P(x) = p^{x-1}(1-p) ,$$

that is, the probability that $x-1$ bonds have been formed and the next one has not.

The distribution is geometric, and from it one obtains the two averages.

The number average is $\bar{X}_n = 1/(1-p)$, which reproduces the Carothers equation.

The weight average, weighting every molecule by its own mass, is $\bar{X}_w = (1+p)/(1-p)$.

The polydispersity index is therefore

$$D = \frac{\bar{X}_w}{\bar{X}_n} = 1 + p ,$$

which tends to two for conversions close to one.

## Why the index is two {#due}

The result is remarkable and deserves a comment, because it is one of the few exact values of polymer science.

For an ideal polycondensation, taken to high conversion, the polydispersity index is two whatever else changes: the monomer, the temperature, the rate of reaction, the catalyst.

The reason is that the geometric distribution is completely determined by the single parameter $p$, and for $p$ close to one the ratio between the two averages tends to its limit.

The value two is therefore a criterion for checking. A batch with an index very different from two signals that something violates the hypothesis: side reactions, different reactivity between the groups, imperfect mixing, or a distribution of lengths imposed from outside.

The chain register gives the rule that the line applies: an index between 1.9 and 2.2 is normal, one outside that interval requires an investigation.

## What the derivation presupposes {#presuppone}

Three hypotheses, which it is best to keep in mind.

**Equal reactivity.** The Flory distribution needs it, while the count of the molecules does without it. It holds well for molecules beyond a few units, and falls for the first stages, where a group on a small molecule is more accessible.

**The absence of cyclisation.** A chain can close on itself forming a ring instead of bonding to another, and every cyclisation consumes two groups without lengthening anything. The probability depends on the length and on the dilution, and it is the reason why polycondensations are carried out concentrated.

**The absence of monomers with more than two groups.** A trifunctional monomer produces branches and, beyond a certain conversion, a network: the derivation ceases to hold and the theory of gelation is needed.

## Questions {#esercizi}

::: esercizio The count [base]
Why is the number of remaining molecules $N_0(1-p)$?
>>> soluzione
Because every reaction joins two molecules into one, reducing their number by one, and the reactions that have taken place are $N_0 p$. Subtracting them from the initial number one obtains the result.
:::

::: esercizio The index that is two [medio]
Why does an ideal polycondensation have a polydispersity index of two?
>>> soluzione
Because the distribution of the lengths is geometric, determined by the single parameter $p$, and the ratio of the weight average to the number average is $1+p$, which tends to two for high conversions.
:::

::: esercizio Cyclisation [avanzato]
Why are polycondensations carried out in concentrated solution or in bulk?
>>> soluzione
Because in dilution a chain is more likely to meet its own end than another molecule, so it closes into a ring. Every cyclisation consumes two groups without lengthening the chain, lowering the degree of polymerisation.
:::

::: esercizio The trifunctional monomer [avanzato]
What happens if a monomer with three functional groups is added?
>>> soluzione
Branches are formed, and beyond a critical conversion the branches link all the chains into a single network: the system gels. The Carothers equation ceases to hold and the theory of gelation is needed.
:::
