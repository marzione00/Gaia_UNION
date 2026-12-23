---
id: m07
titolo: The exponents taken from the equation
sottotitolo: A mistake noted in the register of the lighthouse of {{pianeta}}: a prediction about the time of a reaction made by reading the orders in the coefficients of the balanced equation, a stock used up in half the time predicted and the measurement that put things right
tipo: errore
livello: base
minuti: 35
luogo: sito:faro
concetti: rate law; reaction order; rate constant; method of initial rates; elementary steps and mechanism
fonti: K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 2; IUPAC, Compendium of Chemical Terminology (Gold Book), entries “order of reaction” and “elementary reaction”; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17B; Book of the galaxy, chapter “Reaction rate”, section “Common mistakes”
---
## The note {#annotazione}

The lighthouse that marks the entrance to the valley of {{pianeta}} has a reserve chemical generator, which produces heat by making two solutions kept in separate tanks react. The register bears, with a date two months ago, this note by the keeper on duty: “Loaded tank A at twice the concentration to have four times the heat and twice the running time, as per the rate law. Actual running time: half that predicted, and the heat only doubled. Revise the calculation.”

Rasmus Thorvald takes the page to class together with the sheet of sums.

## The keeper’s reasoning {#ragionamento}

The equation of the reaction is

$$\mathrm{2\,A + B \longrightarrow products} ,$$

and the keeper had written the rate law by reading the exponents in the coefficients:

$$v = k\,[\mathrm{A}]^2[\mathrm{B}] .$$

With that law, doubling the concentration of A the rate becomes four times as great, and the keeper had deduced that the generator would consume the reactant four times faster, giving however four times the heat per second and, because of the doubled moles, twice the running time.

## Where the mistake lies {#errore}

Anjali Raghunathan, called to the class, points to the exact spot. Orders of reaction are determined experimentally, and coincide with the coefficients only if the equation describes an elementary step, that is, a reaction that takes place in a single collision. A simultaneous collision between three molecules, two of A and one of B, is a rare event; almost always an equation with coefficients like these hides several steps.

The measurement at the bench, made with the method of initial rates, gave for this reaction

$$v = k\,[\mathrm{A}][\mathrm{B}] ,$$

that is, order one with respect to A. When A is doubled the rate only doubles, and the generator consumes the reactant at twice the pace instead of four times. Hence the discrepancy in the heat produced.

## The mechanism {#meccanismo}

The explanation lies in the steps. The proposed mechanism is

$$\mathrm{A + B \longrightarrow I} \qquad\text{(slow)}$$

$$\mathrm{I + A \longrightarrow products} \qquad\text{(fast)}$$

where I is an intermediate. The first step, which is the determining one, involves one molecule of A and one of B, and dictates the rate law. The second molecule of A, although it appears in the overall equation, enters in a fast step, and the overall rate ignores it.

The students note that the balanced equation remains correct: two moles of A are consumed for every mole of B, and the stoichiometry of the running time stays the same. It is the exponents that do not derive from the coefficients.

## The correct sum {#conto}

With the right law the sum for the running time is done again in two lines. The energy available is proportional to the moles loaded, which double with the concentration; the power is proportional to the rate, which doubles too. The running time, that is, energy divided by power, therefore stays the same, while the power doubles.

It was precisely what the lighthouse needed on a cold night, and the keeper had obtained it; the mistake lay in expecting a longer running time as well. With the law the keeper had imagined, on the other hand, the running time would have been half: four times the power and twice the energy.

## The rule in the register {#regola}

The register now has a new line, which Rasmus has the class copy: orders are measured, coefficients are balanced, and only in elementary steps do the two numbers coincide. Beneath it, the next keeper added the table of the three rate laws measured on the colony’s three chemical generators, with the date of the measurement and the name of the person who made it.

Anjali approves, and adds the observation that she keeps for last in her courses: when a kinetic prediction is wrong by a factor of two or four, the first thing to suspect is the exponents.

## Why the mistake is so common {#comune}

Anjali explains to the class why this mistake recurs in every course and in many laboratories. The cause is a similarity of form: the balanced equation and the rate law contain the same substances and some numbers, and the temptation to read them as if they were the same numbers is strong.

The difference, however, is one of nature. The balanced equation is an accounting of the atoms, and the coefficients say in what proportions the substances are consumed and formed; the rate law is an experimental description of the pace, and the exponents say how much the rate is affected by each concentration. An account and a pace are different things, and no general rule links the one to the other.

There is a single case in which they coincide, and it is that of an elementary step, because there the number of molecules that have to meet is also the number of molecules that the equation counts. Anjali suggests a quick check for recognising equations too crowded to be elementary. If the sum of the coefficients of the reactants exceeds three, the event would require the simultaneous collision of four or more particles, which is practically impossible.

Since then the lighthouse register has borne the warning at the head of the page on the chemical generators: exponents are measured.

## Questions {#esercizi}

::: esercizio The right prediction [base]
With $v = k[\mathrm{A}][\mathrm{B}]$, what happens to the rate if both concentrations are doubled? And with $v = k[\mathrm{A}]^2[\mathrm{B}]$?
>>> soluzione
In the first case the rate quadruples; in the second it becomes eight times as great.
:::

::: esercizio The order from the mechanism [base]
If the slow step were $\mathrm{A + A \rightarrow I}$, what rate law would be observed?
>>> soluzione
$v = k[\mathrm{A}]^2$, with order zero with respect to B, because B does not take part in the determining step.
:::

::: esercizio The check on the coefficients [base]
Which of these equations could describe an elementary step: $\mathrm{A \rightarrow B + C}$, $\mathrm{2\,A + 2\,B \rightarrow P}$, $\mathrm{A + B \rightarrow P}$?
>>> soluzione
The first, unimolecular, and the third, bimolecular. The second would require the simultaneous collision of four particles, which is practically impossible.
:::
