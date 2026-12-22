---
id: m05
titolo: Two sensors out of three
sottotitolo: Quick laboratory at the outpost that studies the traces of the glaciers of the past, where an alarm goes off because of a single sensor gone mad, to design with truth tables a majority-vote rule and check that two different circuits say the same thing
tipo: laboratorio
livello: applica
minuti: 30
luogo: sito:avamposto
concetti: connectives and truth tables; implication and biconditional; propositions and open statements
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “A conclusion must follow from the hypotheses” and “Quantifiers, negations and counterexamples”; unit “Language and mathematical reasoning” of the guided path
c-rig: 2^3
c-rig4: 2^4
---
## One alarm too many {#allarme}

At the Excubitorium Mosol nine researchers study the traces of the glaciers of the past and a species that grows only on the moraines of the area, Pulvinessa morenica. On the slope above the outpost three inclinometers, called $A$, $B$ and $C$, watch over a tongue of ice that might slide. Until now the alarm sounded as soon as one of the three signalled a movement. In one week it sounded four times, and four times it was the fault of a single sensor, $B$, with a cable damaged by the frost.

Agnese Montanari, the technician of the outpost, proposes a different rule: the alarm must sound when at least two sensors out of three signal movement. Before reprogramming the control unit she wants to be certain that the new rule does what it says. The laboratory follows her work again, with paper, pencil and a truth table.

## The propositions in play {#proposizioni}

Every sensor produces a statement open in time: “sensor $A$ signals movement” is true or false depending on the instant. At a fixed instant the three sentences become three propositions, which we denote by the letters $A$, $B$, $C$ and with the values T and F. With three propositions there are $2\cdot2\cdot2={{rig|0}}$ possible combinations of values, and a truth table lists them all, one per row. It is convenient to write them in a systematic order, as numbers are counted in base two, to be sure of forgetting none.

## First formula: three pairs {#coppie}

“At least two sensors out of three” means that at least one of the three pairs $A$ and $B$, $A$ and $C$, $B$ and $C$ is true. Agnese writes
$$M_1=(A\wedge B)\vee(A\wedge C)\vee(B\wedge C).$$
The table is filled in column by column: first the three conjunctions, then the disjunction.

| $A$ | $B$ | $C$ | $A\wedge B$ | $A\wedge C$ | $B\wedge C$ | $M_1$ |
|---|---|---|---|---|---|---|
| T | T | T | T | T | T | T |
| T | T | F | T | F | F | T |
| T | F | T | F | T | F | T |
| T | F | F | F | F | F | F |
| F | T | T | F | F | T | T |
| F | T | F | F | F | F | F |
| F | F | T | F | F | F | F |
| F | F | F | F | F | F | F |

$M_1$ is true in the four rows with at least two trues and false in the other four. The mad sensor $B$, on its own, produces the sixth row, where $M_1$ is false: the alarm is silent, as intended.

## Second formula: another road {#seconda}

A colleague of Agnese’s, who prefers to reason by cases, proposes a different circuit: if $A$ signals movement, it is enough for one of $B$ and $C$ to signal it too; if $A$ is silent, both must signal it. His formula is
$$M_2=\big(A\wedge(B\vee C)\big)\vee\big(\neg A\wedge B\wedge C\big).$$
Are the two formulas equivalent? Two compound propositions are logically equivalent when they have the same truth value in every row; in that case the double implication $M_1\Leftrightarrow M_2$ is true in all the rows, and is a tautology. The laboratory consists in filling in the table of $M_2$ and comparing it with that of $M_1$. In the first row $A$ is true and $B\vee C$ is true, so $M_2$ is true. In the fourth row $A$ is true and $B\vee C$ is false, and the second part requires $\neg A$, which is false: $M_2$ is false. In the fifth row $A$ is false and $B\wedge C$ is true, so the second part is true. Proceeding in this way for all eight rows we find the same column as $M_1$: the two circuits are equivalent, although written differently.

The check by rows works because the cases are finite. With $n$ propositions the rows are $2^n$: for the four inputs of the next paragraph they become {{rig4|0}}, for twenty inputs more than a million. Beyond a certain size we use the laws of logic, which transform one formula into another without listing the cases.

## The maintenance button {#manutenzione}

The technicians ask for a maintenance button $T$: when someone is working on the slope, the sensors get knocked and the alarm must be silent. The final rule is
$$\text{allarme}=M_1\wedge\neg T.$$
Agnese also writes the condition for silence, that is, the negation of the alarm, to print it on the panel. With De Morgan’s law $\neg(P\wedge Q)\iff\neg P\vee\neg Q$ she obtains
$$\neg\,\text{allarme}=\neg M_1\vee T,$$
which in words says: the alarm is silent if fewer than two sensors signal movement, or if the maintenance button is on. The panel shows the sentence in this form, easier to check for those who pass by.

## The test in the field {#collaudo}

The following day Agnese tests the control unit by disconnecting the sensors one at a time and simulating the movements with a spirit level. For each of the eight combinations she records whether the alarm sounds, with the maintenance button off, and then repeats three combinations with the button on. The eleven trials coincide with the table. Sensor $B$ is repaired, and the majority rule stays: a single fault now produces a maintenance message and leaves the alarm mute.

## The same idea in space {#spazio}

Majority voting is not an invention of the outpost. Engineers call it triple redundancy: three copies of the same circuit carry out the same calculation, and a voting circuit chooses the result on which at least two copies agree. A fault in one copy is thus masked by the other two. The guidance computer of the Saturn V rocket, which carried the crews of the Apollo programme towards the Moon, used precisely this technique in its logic, because an error during the launch could not have been corrected. The same idea is found today in many control systems of aeroplanes and power stations.

Agnese’s truth table describes the voting circuit exactly. It has, however, a limit that Agnese notes in the register: the majority protects from a single fault, and gives way if two sensors break down in the same way, for example because the same frost has damaged two identical cables. For this reason, in the most critical systems, the three copies are built differently, with components from different manufacturers, so that a common defect is less probable. Logic guarantees that the rule does what it says; the choice of the sensors decides whether what it says is enough.

## Check questions {#controllo}

::: esercizio One more sensor [medio]
With four sensors, how many rows of the table does the rule “at least three out of four” make true?
>>> soluzione
The rows are {{rig4|0}}. Those with exactly three trues are 4, one for each sensor off, and the one with four trues is one: in all 5 rows. Those who count only the rows with three trues forget that “at least three” also includes the case with all the sensors active.
:::

::: esercizio The condition for silence [medio]
Write the negation of $(A\wedge B)\vee C$ using De Morgan’s laws, and check it in the row $A$ true, $B$ false, $C$ false.
>>> soluzione
$\neg\big((A\wedge B)\vee C\big)\iff\neg(A\wedge B)\wedge\neg C\iff(\neg A\vee\neg B)\wedge\neg C$. In the row indicated the original formula is false, because $A\wedge B$ and $C$ are false; the negation is true, because $\neg B$ and $\neg C$ are true.
:::

::: esercizio Equivalent or not [medio]
Are the formulas $A\Rightarrow B$ and $\neg A\vee B$ equivalent? Answer by filling in the four rows.
>>> soluzione
Yes. Both are false only in the row with $A$ true and $B$ false, and true in the other three. For this reason an implication can always be rewritten as a disjunction, and it is the form to use when a programming language offers only “and”, “or” and “not”.
:::
