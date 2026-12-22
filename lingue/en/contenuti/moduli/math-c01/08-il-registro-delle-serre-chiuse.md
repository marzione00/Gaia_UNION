---
id: m08
titolo: The register of the closed greenhouses
sottotitolo: Colonist’s error reconstructed on the register of a greenhouse abandoned after three lost harvests, where five hasty conclusions seemed reasonable, to recognise the converse mistaken for the implication, the generalisation from a few cases, the wrong negation, the division that loses solutions and the percentages added together
tipo: errore
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: converse and contrapositive; counterexample; negation with quantifiers; equivalent transformations; percentages and successive changes
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “A conclusion must follow from the hypotheses”, “Quantifiers, negations and counterexamples”, “Expressions, domain and transformations” and “Percentages and successive variations”
c-f1: 0.7*1.3
c-p1: 100*(1-f1)
---
## A register left on the bench {#registro}

The Domus vitreae Vadu have been closed for five years. Three consecutive harvests were lost to a parasitic fungus, and the energy of the lamps, indispensable with a star that gives about half the light of the Sun on the Earth, by then cost more than the food produced. Among the broken frames some of the crops of former times still grow, gone wild. On the bench at the entrance there remains the register of Rodolfo Ferretti, the last person in charge of the greenhouses, today assigned to the plants and machinery of {{colonia}}.

Severina Locatelli has recovered it to decide whether to reopen the greenhouses, and reads it with Rodolfo and with Dario Pescarolo. The register contains five conclusions that, reread today, contain an error of reasoning. Each seemed reasonable when it was written, and each had consequences. It is worth looking at them one by one.

## First error: the yellow leaves {#inversa}

The register says: “The fungus makes the leaves turn yellow. The leaves of bench 4 are yellow: the fungus has got there too”. Bench 4 was burnt out of caution.

The error is the use of the converse in place of the implication. The true sentence is “if there is the fungus, the leaves turn yellow”, $F\Rightarrow G$. Rodolfo used its converse, $G\Rightarrow F$, which is another sentence and can be false. Leaves turn yellow also for lack of light, for an excess of salts in the water, for the cold of a night without heating. It was later discovered that in that week a row of lamps of bench 4 had broken down.

The legitimate conclusion from the implication is the contrapositive: “if the leaves stay green, the fungus is not there”, $\neg G\Rightarrow\neg F$. Yellow leaves are a clue to be checked with an analysis, for example by looking for the spores under the microscope.

## Second error: the treatment that worked {#generalizzare}

The register says: “Copper preparation sprayed on five diseased plants: after ten days all five are better. The preparation cures the fungus. Treat the whole greenhouse”.

The error is the generalisation from a few cases. Five favourable outcomes do not prove a universal proposition, nor do they make it certain in practice. Those five plants had been chosen among the sturdiest, and some untreated plants recovered on their own in the same period. A reliable trial requires a comparison with untreated plants, chosen in the same way. The treatment of the whole greenhouse used up the supply of copper, and the fungus returned in the following harvest: the case, left in the register, works as a counterexample to the sentence “the preparation cures the fungus”.

## Third error: the wrong negation {#negazione}

A line of the register, written after an inspection, says: “Not all the plants of bench 2 are diseased”. The night shift read it as “no plant of bench 2 is diseased” and moved some healthy seedlings next to that bench.

The sentence “not all the plants are diseased” is the negation of a universal, and means “there exists at least one healthy plant”. It says little, because it is compatible with a bench where a single plant is healthy and all the others are diseased. The sentence “no plant is diseased” is much stronger: it means “every plant is healthy”. Confusing the two is equivalent to mistaking the negation of a “for every” for a “for every” of the negation. The correct rule is $\neg\forall x\,P(x)\iff\exists x\,\neg P(x)$.

## Fourth error: the lost solution {#divisione}

To size the irrigation system, Rodolfo had to solve an equation in which the unknown $x$, the additional flow rate in litres per minute, satisfied $x^2=3x$. In the register he wrote: “I divide by $x$ and obtain $x=3$”.

The error is a transformation that loses solutions. Dividing by $x$ is permitted only if $x\neq0$, and that condition had to be dealt with separately. The correct procedure brings everything to the left-hand side and factorises:
$$x^2-3x=0\iff x(x-3)=0\iff x=0\ \text{or}\ x=3.$$
A transformation is equivalent when it preserves the set of the solutions: adding the same number to both sides, multiplying them by the same number different from zero. Dividing by an expression that may vanish changes the set of the solutions. Here the lost solution, $x=0$, meant that the existing system was already enough, and the new pump, ordered for the additional flow rate of 3 litres per minute, turned out to be superfluous.

## Fifth error: the percentages that cancel out {#percentuali}

The last page says: “The harvest has fallen by 30% because of the fungus; with the new lamps it will increase by 30%. We will go back to the harvest of before”.

The error is to treat percentage variations as quantities that are added. A decrease of 30% multiplies the quantity by 0.7; a later increase of 30% multiplies the new value by 1.3. The result is
$$0.7\cdot1.3={{f1|2}},$$
that is, {{p1|0}}% less than the initial harvest. The second 30% is calculated on a smaller base, and so adds less than the first had taken away. To go back to the initial value after a fall of 30% an increase of $0.3/0.7$ is needed, about 43%.

## Why errors like these are frequent {#wason}

Rodolfo wonders how he could have gone wrong five times so evidently. Severina tells him about an experiment in the psychology of reasoning proposed by Peter Wason in 1966. Four cards are shown, each with a letter on one side and a number on the other; on the table one sees “E”, “K”, “4” and “7”. The rule to be checked is “if a card has a vowel on one side, then it has an even number on the other”. Which cards must be turned over? Most people choose “E” and “4”. The correct answer is “E” and “7”. The card “4” is useless, because whatever letter is behind it the rule is respected; the card “7” is decisive, because a vowel on the back would be a counterexample. Turning over the “7” means using the contrapositive.

The same experiment, reformulated with a familiar rule, such as “if a person drinks alcohol, then they are over eighteen”, is solved by almost everyone. Abstract rules put even educated people in difficulty, and the tendency to look for confirmations instead of counterexamples is one of the most studied errors of reasoning. Recognising it is the first step towards avoiding it.

## What remains {#bilancio}

Severina sums up the five corrections on the back of the register’s cover. A symptom compatible with a cause does not prove the cause. A few successes do not prove a rule, and a single failure is enough to refute it. “Not all” means “at least one does not”. Before dividing by an expression, we check that it cannot be zero. Successive percentages are multiplied as factors. Rodolfo adds a line: the greenhouses can be reopened, provided that every decision rests on checked evidence.

## Check questions {#controllo}

::: esercizio Another symptom [base]
“If a lamp has broken down, the bench cools”. Bench 6 is cold. What can you conclude? And if bench 6 were warm?
>>> soluzione
From the cold bench nothing certain: the cold may have other causes, and concluding that the lamp has broken down means using the converse. From the warm bench it follows, by contrapositive, that no lamp of the bench has broken down, provided that the rule is true.
:::

::: esercizio Fall and recovery [base]
A harvest falls by 20% and then increases by 25%. Has it gone back to the initial value?
>>> soluzione
Yes: $0.8\cdot1.25=1$. The recovery requires a percentage increase larger than the fall, because it is calculated on the reduced base. Those who answer “there is 5% more” add the percentages as if they referred to the same base.
:::

::: esercizio The prudent division [base]
Solve $x^3=4x$ without losing solutions.
>>> soluzione
$x^3-4x=x(x^2-4)=x(x-2)(x+2)=0$, so $x=0$, $x=2$ or $x=-2$. Dividing by $x$ the zero would be lost; taking the square root of $x^2=4$ as if only $x=2$ were valid, $-2$ would be lost too.
:::
