---
id: m06
titolo: The narrow passage
sottotitolo: An analogy told by Rasmus Thorvald in a cave on {{pianeta}} with a narrow passage in the middle: a row of people going through it, the step that dictates everybody’s pace, and a bag of dice that explains why so many reactions are first-order
tipo: analogia
livello: base
minuti: 35
luogo: minore:grotta
concetti: elementary steps and mechanism; first-order reactions; collision theory; reaction rate; factors that change the rate
fonti: K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 8; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17C; J. E. House, Principles of Chemical Kinetics, 2nd edition, Academic Press, 2007, chapter 1; Book of the galaxy, chapter “Reaction rate”, section “Elementary steps and mechanism”
---
## The cave {#grotta}

An hour’s walk from the tunnels of {{colonia}} there is a cave with three chambers in a row. The first two are connected by a wide opening, the last two by a passage four metres long through which one person at a time can pass, bent double. The survey team uses it as a store, and Rasmus Thorvald takes the class there with a question: how fast can twenty people get through the cave?

## The slow step {#lento}

The students try it. From the first chamber to the second they pass in a group, in a few seconds; from the second to the third they take almost ten seconds each. The total time, for twenty people, is dominated by the passage: two hundred seconds, against the fifteen of the first stretch.

From this follows the rule that the class recognises from the module on mechanisms: in a sequence of steps, the slowest dictates the pace of the whole chain. Widening the opening between the first and second chambers would be of no use, while widening the passage would change everything.

Rasmus adds the consequence that interests chemists. Anyone who looks only at the entrance and the exit of the cave measures a rate that concerns the passage, and from the measurement obtains information about that stretch alone: it is the reason why the rate law of an overall reaction tells of the determining step and is silent about the others.

## Who reaches the passage {#chi}

The class tries a variant. In the second chamber there is a fork: half the people, before reaching the passage, stop to look at a rock formation. The rate of leaving then depends on how many people reach the passage, that is, on the outcome of the fork, and by measuring the exit one also obtains information about that earlier step.

It is the equivalent of a mechanism in which a fast equilibrium precedes the slow step: the rate law then contains the concentrations of the species involved in the equilibrium, even if those species do not take part directly in the slow step. The orders observed, in those cases, can turn out fractional.

## The bag of dice {#dadi}

For the first order Rasmus has brought a bag with two hundred dice. The rule is simple: at every throw the dice that show a six are removed, and the others are thrown again.

| Throw | Dice left |
|---|---|
| 0 | 200 |
| 1 | 167 |
| 2 | 139 |
| 3 | 116 |
| 4 | 96 |

Every throw removes about a sixth of the dice present, and the number left falls exponentially. The number of dice removed per throw is proportional to the dice present: it is exactly the definition of the first order, with the throw in place of time.

The students calculate the half-life in throws: $0.693/\ln(6/5) \approx 3.8$ throws. In the table one goes from 200 to 100 at about the fourth throw, and the agreement is good.

The point that Rasmus wants to get across is another. No die knows how many companions it has around it, and none has a deadline of its own: each has, at every throw, the same probability of leaving. From this independence the exponential is born, and from there radioactive decay, the disappearance of a medicine from the blood and the decomposition of the probe’s film.

## Where the analogy stops {#limiti}

The students look for the limits, as is the habit in Rasmus’s modules.

The people in the passage go through one at a time at a constant pace, that is, like a zero-order reaction with respect to how many are waiting; molecules, on the other hand, reach the slow step in proportion to their concentration, and the pace changes.

The dice are thrown at discrete intervals, while molecules are transformed in continuous time; the difference vanishes when the throws become very frequent and the probability per throw very small.

Finally, in the cave a person who has gone through the passage does not come back, while many chemical reactions are reversible, and the path is travelled in both directions. Reversible reactions and their equilibrium are the subject of the following planets.

## What remains {#resta}

There remains the distinction between two questions that the students used to confuse. The first is “how hard is the narrowest passage”, which decides the rate; the second is “how much does one gain by going through”, which decides whether the reaction is favourable. They are independent: a very narrow passage can lead to a very beautiful chamber, and a wide one to a dead end.

## A third experiment: the crowded room {#affollata}

For the dependence on concentration, Rasmus proposes one last trial. The students walk about at random in a chamber of the cave, and have to count how many times they meet, that is, pass within a step of one another, in one minute.

With ten people there are about forty encounters; with twenty, in a chamber of the same size, there are about a hundred and sixty. When the number doubles, the encounters quadruple, because every pair is a possible encounter and the pairs grow like the square of the number.

The class recognises the second-order dependence. If the reaction requires the collision of two molecules of the same type, the rate is proportional to the square of the concentration; if it requires the collision of two different molecules, it is proportional to the product of the two concentrations, because the encounters between one type and the other grow like the product of the two numbers.

The trial also shows the limit of the count: with fifty people in the same chamber the encounters no longer grow like the square, because the chamber is full and nobody manages to move freely. It is the analogue of very concentrated solutions, where simple collision theory ceases to describe reality well.

## Questions {#esercizi}

::: esercizio The chain of three [base]
Three steps take respectively 2, 9 and 1 seconds per person. How long do fifteen people take, and which step is worth widening?
>>> soluzione
The nine-second step dominates: about 135 seconds, plus the starting times. That is the one worth widening.
:::

::: esercizio The dice that are left [base]
With two hundred dice and the rule of the six, how many are left after six throws?
>>> soluzione
$200 \times (5/6)^6 \approx 67$ dice.
:::
