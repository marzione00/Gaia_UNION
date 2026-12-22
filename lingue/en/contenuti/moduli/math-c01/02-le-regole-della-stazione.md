---
id: m02
titolo: The rules of the station
sottotitolo: Field chapter at the automatic weather station, whose program is written as a list of “if... then” rules, to learn what a proposition is, how propositions are combined with connectives and when a condition is necessary, sufficient or both
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:stazione
concetti: propositions and open statements; connectives and truth tables; implication and biconditional; converse and contrapositive; necessary and sufficient conditions
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraph “A conclusion must follow from the hypotheses”; for the triple point of water, IAPWS, Revised Release on the Pressure along the Melting and Sublimation Curves of Ordinary Water Substance, 2011
c-pt: pPa/611.657
---
## A program made of sentences {#programma}

The Statio tempestatum Solten works on its own for weeks. It records an average temperature at the ground of {{Tc|0}} °C and a pressure of {{pBar|2}} bar, and a small computer decides what to transmit to the colony. When Ginevra Altobelli goes up to the station for the monthly visit, she takes with her the listing of the program, which the technicians have written in readable form as a list of rules. She copies three of them into her notebook:

1. If the pressure falls below 0.10 bar, the station sends an alarm.
2. The station sends the complete bulletin if and only if the battery is charged above 40%.
3. If the wind exceeds 20 m/s or the temperature falls below −70 °C, the arm of the rain gauge folds up.

Every rule is built with simpler sentences linked by words such as “if... then”, “and”, “or”, “if and only if”. To understand what the station does, and when the program is wrong, we must know exactly what those words mean. Mathematical logic fixes their meaning so that it does not depend on tone or context.

## Propositions and open statements {#proposizioni}

A proposition is a statement of which we can say whether it is true or false. “The pressure at the ground is less than 0.2 bar” is a true proposition on this planet. “The planet has two moons” is a false proposition, because it has one. “Close the bulkheads!” is an order, with no truth value, and the same goes for a question.

Many useful sentences contain a variable: “$x$ is less than −40”. Its truth value depends on $x$, and the sentence is called an open statement, or predicate, and is written $P(x)$. An open statement becomes a proposition when a value is assigned to the variable, as in “−46 is less than −40”, which is true, or when it is closed with a quantifier, as in “for every real $x$, $x$ is less than −40”, which is false. The rules of the station are open statements in the quantities measured: they become true or false every time that a new measurement arrives.

## The connectives {#connettivi}

From simple propositions, denoted by letters such as $P$ and $Q$, compound ones are built with connectives. Their meaning is described with a truth table, which lists all the possible cases. The negation $\neg P$ is true when $P$ is false, and vice versa. The conjunction $P\wedge Q$, “$P$ and $Q$”, is true only when both are true. The disjunction $P\vee Q$, “$P$ or $Q$”, is true when at least one of the two is true, and so also when both are:

| $P$ | $Q$ | $\neg P$ | $P\wedge Q$ | $P\vee Q$ |
|---|---|---|---|---|
| T | T | F | T | T |
| T | F | F | F | T |
| F | T | T | F | T |
| F | F | T | F | F |

The third rule of the station uses a disjunction. The arm of the rain gauge folds up with strong wind, with extreme cold, and also when the two events happen together. A technician who meant an exclusive “or”, true when only one of the two conditions holds, would have written a program that leaves the arm open precisely in the worst situation. Mathematics uses the inclusive “or”; for the exclusive one we must say so explicitly.

## Implication {#implicazione}

The first rule has the form $P\Rightarrow Q$, “if $P$ then $Q$”, with $P$ the proposition “the pressure is below 0.10 bar” and $Q$ the proposition “the station sends an alarm”. $P$ is called the premise, or hypothesis, $Q$ the consequence, or thesis. When is the rule violated? In one case only: the pressure falls below the threshold and the alarm is missing. In the other cases the rule is respected:

| $P$ | $Q$ | $P\Rightarrow Q$ |
|---|---|---|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

The last two rows often surprise those who meet the table for the first time. If the pressure is normal, the rule is silent: an alarm sent for another reason, for example a fault in the battery, is compatible with the rule, and so is silence. An implication with a false premise is true, because no case contradicts it. Ginevra explains it to the technicians like this: an “if... then” rule is a conditional promise, and a conditional promise is broken only when the condition comes true and the promise is missing.

## Converse, inverse and contrapositive {#contronominale}

From an implication $P\Rightarrow Q$ three related implications are obtained: the converse $Q\Rightarrow P$, the inverse $\neg P\Rightarrow\neg Q$ and the contrapositive $\neg Q\Rightarrow\neg P$. Applied to the first rule, they say:

- converse: if the station sends an alarm, the pressure is below 0.10 bar;
- inverse: if the pressure is at least 0.10 bar, the station stays silent;
- contrapositive: if the station stays silent, the pressure is at least 0.10 bar.

The contrapositive has the same truth table as the original implication: it is false only when $Q$ is false and $P$ is true, that is, in the same single case. The two sentences say the same thing in two ways, and those who receive the silence of the station can conclude that the pressure has not fallen below the threshold, provided that the rule works. The converse and the inverse, instead, are equivalent to each other and different from the rule: the station can send alarms for other reasons, and an alarm does not say on its own what the cause is. Confusing an implication with its converse is one of the most frequent errors of reasoning, in mathematics as in everyday life.

## Necessary and sufficient conditions {#condizioni}

When $P\Rightarrow Q$ holds we say that $P$ is a sufficient condition for $Q$, because it is enough to guarantee it, and that $Q$ is a necessary condition for $P$, because without $Q$ there cannot be $P$. A numerical example: being a multiple of 6 is sufficient for being even, because $6k=2(3k)$; being even is necessary for being a multiple of 6, because no multiple of 6 is odd. Being even is not sufficient: 8 is even and is not a multiple of 6.

A physical example comes from the geysers of the area. Water can exist in the liquid state only if the pressure exceeds that of its triple point, about 611 pascals. Here the pressure at the ground is about {{pt|0}} times greater, and the necessary condition is satisfied. The condition, however, is not sufficient: a temperature between the melting point and the boiling point is needed too, and the latter at this pressure is around 47 °C. With −46 °C outside, the water of the geysers freezes in a few minutes, and the fact that the pressure is suitable does not change this outcome.

The second rule of the station uses the double implication $P\Leftrightarrow Q$, “if and only if”: a battery charged above 40% is a necessary and sufficient condition for the complete bulletin. The double implication is true when $P$ and $Q$ have the same truth value, and is equivalent to the conjunction of $P\Rightarrow Q$ and $Q\Rightarrow P$. In a mathematical definition the “if and only if” is often understood: “a number is called even if it is divisible by 2” means that it is so if and only if it is divisible by 2.

## “If” and “only if” {#solose}

The two halves of “if and only if” are easily confused. The sentence “$P$ if $Q$” means $Q\Rightarrow P$: the condition after the “if” is sufficient. The sentence “$P$ only if $Q$” means instead $P\Rightarrow Q$: the condition after the “only if” is necessary. “The station transmits only if the antenna is free from ice” states that an iced antenna prevents the transmission; a free antenna might nevertheless not be sufficient, because the battery or the signal might be missing. In the regulations of the colony the two expressions often appear in the same sentence, and an attentive technician separates them by rewriting them as two distinct implications before deciding what to do.

## What remains {#bilancio}

On her return, Ginevra rewrites the three rules in the register of the radio room with the symbols of logic. The first is an implication, and its contrapositive makes it possible to read the silence of the station; the second is a double implication, which links battery and bulletin in both directions; the third is an implication with an inclusive disjunction in the premise. She adds a note for the night shifts: an alarm is a signal to be checked, and the rule on its own does not indicate its cause.

## Check questions {#controllo}

::: esercizio The rule of the arm [base]
The third rule says: if the wind exceeds 20 m/s or the temperature falls below −70 °C, the arm folds up. One night the wind is 25 m/s, the temperature −50 °C, and the arm stays open. Has the rule been violated?
>>> soluzione
Yes. The premise is a disjunction, true because the wind exceeds 20 m/s; the consequence is false. It is the only case in which an implication is false. Those who answer that the rule holds because the temperature was not extreme read the “or” as a conjunction.
:::

::: esercizio Which sentence is equivalent [medio]
Among the converse, the inverse and the contrapositive of “if a number is a multiple of 4, then it is even”, which always has the same truth value as the given sentence? Check with the number 6 that the other two are false.
>>> soluzione
The contrapositive, “if a number is odd, then it is not a multiple of 4”, is equivalent to the given sentence. The converse, “if a number is even, then it is a multiple of 4”, is false for 6; the inverse, “if a number is not a multiple of 4, then it is odd”, is false again for 6, which is not a multiple of 4 and is even.
:::

::: esercizio Necessary or sufficient [medio]
For each pair indicate whether the first condition is necessary, sufficient, both or neither for the second, for real $x$: (a) $x>3$ for $x^2>9$; (b) $x^2=4$ for $x=2$; (c) $x\ge0$ for $\sqrt{x^2}=x$.
>>> soluzione
(a) Sufficient, without being necessary. $x>3$ guarantees $x^2>9$, and yet $x=-4$ too gives $x^2=16>9$. (b) Necessary, without being sufficient. If $x=2$ then $x^2=4$, and yet $x=-2$ satisfies $x^2=4$. (c) Necessary and sufficient: $\sqrt{x^2}=|x|$, which coincides with $x$ exactly when $x\ge0$.
:::
