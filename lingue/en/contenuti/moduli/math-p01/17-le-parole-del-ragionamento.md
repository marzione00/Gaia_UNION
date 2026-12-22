---
id: m17
titolo: The words of reasoning
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from Boolean algebra to finite descriptions, with the definition of each term, an example taken from the modules and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: Boolean algebra; binary adder; exhaustive check on a finite domain; principle of induction; strong induction; recursive definition; invariant; necessary condition and sufficient condition; decision tree and lower bound; Catalan numbers; Dyck paths and the reflection principle; one-to-one correspondence; formal series; countable sets; diagonal argument; algebraic and transcendental numbers
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs from “Dalla logica a un circuito che somma” to “Problemi: riconoscere la struttura prima di contare”
---
Taoni has kept all year a list of the new words, beside the examples in which she had met them: the gates of the bioreactors, the frames of the greenhouses, the test tubes of the outpost, the infinite hotel. Cesira Bellincioni helped her to order them into thirty entries for the school of the colony {{colonia}}. Each entry gives a definition, an example and, where needed, the most common misunderstanding.

## How the entries are ordered {#ordine}

The entries follow the path of the unit, from finite cases to infinite ones. The first group concerns logic and circuits, the second induction and recursive definitions, the third invariants and lower bounds. The fourth group collects the tools for counting shapes without listing them, the fifth the words with which infinite sets are compared. In each group the entries go from the most general to the most particular.

## Logic and circuits {#logica}

**Boolean algebra.** Calculation with the values 0 and 1 alone, in which negation is $1-a$, conjunction $ab$ and inclusive disjunction $a+b-ab$. It describes both reasoning and circuits, like the valve of the bioreactors. The formulas hold for inputs equal to 0 or 1, and elsewhere they lose their meaning.

**Truth table.** The table that lists all the combinations of the inputs of a logical formula and the corresponding output. With three inputs it has eight rows. Two formulas with the same table are equivalent.

**Exclusive disjunction.** The operation $a\oplus b$, which is 1 when just one of the two inputs is 1. It is the units digit of the sum of two binary digits, and the parity of a row of bits is the exclusive disjunction of all the bits.

**Full adder.** The circuit that adds two binary digits and a carry, producing a digit and a new carry with $a+b+r=s+2c$. Several adders in a row add numbers with many digits, as in the counter of the Ismo mine.

**Overflow.** The carry that leaves the last digit of a register, when the sum exceeds the largest number that can be represented. A register of eight digits goes back to zero after 255; the misunderstanding is to believe that the counter has been reset.

**Exhaustive check.** The verification of all the possible cases. It is a proof when the cases are finite and all checked, like the eight rows of a full adder; it becomes impracticable when the number of cases doubles with every input added.

## Induction and recursion {#induzione}

**Principle of induction.** If a statement holds for the first natural number and, when it holds for $n$, it also holds for $n+1$, then it holds for all the natural numbers. It replaces infinitely many checks with two finite proofs, and it is applied to a formula already guessed.

**Initial case.** The part of induction that proves the statement for the first value. Without it the chain stays still at the origin, and “$n^2+n$ is odd” has a correct step and no true case.

**Inductive step.** The proof that case $n$ implies case $n+1$, for any $n$. It must hold for every $n$, including the first values: in the argument of the test tubes all of the same species, the step failed from 1 to 2.

**Strong induction.** The variant in which to prove case $n$ all the previous cases are supposed true. It proves that every integer greater than 1 is a product of primes, because the factors of a composite number may be any smaller number.

**Recursive definition.** A rule that gives one or more initial values and the way of obtaining the next ones from the previous ones, like $T_n=2T_{n-1}+1$. Induction proves its explicit formula.

**Towers of Hanoi.** The game of the discs to be moved between three pegs without ever putting a disc on top of a smaller one. It requires $2^n-1$ moves, and the constraint imposed by the largest disc proves that no strategy uses fewer.

## Invariants and lower bounds {#invarianti}

**Invariant.** A quantity that does not change under the moves allowed, like the product of the signs of the flags turned over in twos. A configuration with a different value of the invariant is unreachable.

**Parity.** The property of an integer of being even or odd, and for a row of bits the fact that the number of 1s is even or odd. The parity bit makes every row even, and a single changed bit makes the parity odd.

**Necessary condition.** A condition without which a fact cannot occur. The balance of the colours is necessary for covering a strip with tiles of two squares; the misunderstanding is to read it as a guarantee.

**Sufficient condition.** A condition that, on its own, guarantees a fact. An even number of red flags is sufficient for reaching the configuration with moves in twos, because they can be turned over in pairs; necessary and sufficient together give a characterisation.

**Decision tree.** The representation of a procedure with yes or no questions, in which each node is a question and each leaf an answer. A tree of depth $k$ has at most $2^k$ leaves, and so distinguishing $N$ cases requires at least $\lceil\log_2N\rceil$ questions.

**Binary search.** The procedure that halves at each question the set of the remaining cases. It reaches the limit of the tree: ten tests are enough for one contaminated test tube among a thousand. It requires that the cases can be divided into two halves, as in an ordered list.

## Counting shapes {#contare}

**One-to-one correspondence.** A rule that associates with each element of a set one and only one element of another, so that every element of the second is reached once. Two finite sets in one-to-one correspondence have the same number of elements.

**Catalan numbers.** The sequence 1, 1, 2, 5, 14, 42, defined by $C_0=1$ and $C_{n+1}=\sum C_kC_{n-k}$, with $C_n=\binom{2n}{n}/(n+1)$. They count the correct strings of parentheses, the triangulations of polygons, binary trees and the orders obtainable with a stack.

**Dyck path.** A path of upward and downward steps that starts from zero, returns to zero and never goes below it. It corresponds to a correct string of parentheses, with the height counting the open parentheses.

**Reflection principle.** The procedure that reverses a path up to its first arrival at a height, in order to count the paths that reach it. It gives the formula of the Catalan numbers and the probability $(a-b)/(a+b)$ that the winner of a ballot count is always in the lead.

**Stack.** A structure in which the last element inserted is the first to come out, like the siding of the Marse mine. With $n$ elements entering in order it produces $C_n$ exit orders, and never an order that contains the pattern 3, 1, 2.

**Formal series.** An expression $a_0+a_1z+a_2z^2+\dots$ in which $z$ is a symbol and the coefficients preserve some counts. It is added and multiplied by calculating each coefficient with finite sums; its numerical value, if it exists, is a separate question.

## Infinite sets {#infinito}

**Countable set.** An infinite set whose elements can be arranged in a list that reaches them all in a finite number of steps. Integers, rational numbers, finite words and algebraic numbers are countable.

**Visit along diagonals.** The way of listing an infinite table by reading the diagonals, each of them finite, one after the other. It lists the fractions, the pairs of natural numbers and the unions of infinitely many lists.

**Diagonal argument.** Cantor’s construction which, for any list of real numbers, produces a number different from the first at the first digit, from the second at the second, and so on. It proves that the real numbers are uncountable; adding the missing number to the list produces a new list and a new missing number.

**Algebraic number.** A number that is a root of a non-zero polynomial with integer coefficients, such as $\tfrac23$, $\sqrt2$ or the cube root of 2. The real algebraic numbers can be listed, layer after layer.

**Transcendental number.** A number that is not a root of any non-zero polynomial with integer coefficients, such as $e$ and $\pi$. The transcendental numbers are uncountable, and so far more numerous than the algebraic ones, even though proving that a particular number is transcendental is difficult.

**Finite description.** A writing of finite length, in a fixed language, that identifies an object. Finite descriptions are countable, so almost all the real numbers are left without a name; the misunderstanding is to think that a short name makes a number algebraic.

## To check the entries {#verifica}

::: esercizio Necessary or sufficient [base]
“To reach a configuration with moves that turn over two flags, the number of red flags must be even.” Is it a necessary condition, a sufficient one or both?
>>> soluzione
Both: the product of the signs makes it necessary, and the construction by pairs makes it sufficient.
:::

::: esercizio Two entries compared [base]
Explain with an example the difference between a dense set and an uncountable set.
>>> soluzione
The rational numbers are dense, because between two of them there is always another, and yet they are countable. The real numbers are dense and uncountable. Density concerns order, countability the existence of a list.
:::
