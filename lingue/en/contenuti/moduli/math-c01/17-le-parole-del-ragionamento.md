---
id: m17
titolo: The words of reasoning
sottotitolo: Reasoned glossary of the terms met in the modules of the planet, from the sets of numbers to proofs, with the correct use of each and the misunderstanding that most often accompanies it
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: number sets; fractions and operations; order of operations; sets and intervals; union, intersection and difference; propositions and open statements; connectives and truth tables; implication and biconditional; converse and contrapositive; necessary and sufficient conditions; quantifiers; negation with quantifiers; counterexample; direct proof; proof by contradiction; expressions and domain; equivalent transformations; function as dependence; units of measurement and dimensional analysis; approximation and error; percentages and successive changes
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs from “From quantities to numbers” to “Revision and links”; unit “Language and mathematical reasoning” of the guided path
---
Matilde Ferrabosco has collected these entries for the school of {{colonia}}, after Dario Pescarolo had filled a notebook with words heard in the radio room, at the outpost and at the assembly. Every entry gives the definition, a short example and, when needed, the error that the word most often provokes.

## How the entries are ordered {#ordine}

The entries follow the path of a complete piece of reasoning: first the objects we speak of, that is, numbers and sets; then the operations carried out on them; then the sentences with which statements are made; then the rules for drawing consequences from them; finally the tools with which a result is proved and a number is checked. Each of the five groups contains six terms.

## Numbers and sets {#numeri}

**Natural number.** One of the numbers $0,1,2,3,\dots$ with which we count; the set is denoted by $\mathbb{N}$ and, in this path, contains zero.

**Rational number.** A number that can be written as the ratio $p/q$ of two integers with $q\neq0$; its decimal form is finite or recurring.

**Real number.** An element of the number line, rational or irrational; physical measurements are described with the reals, and $\sqrt2$ is an irrational example of them.

**Set.** A well-defined collection of objects, for which it can be decided of every object whether or not it belongs; we write $x\in A$ for belonging.

**Interval.** The set of the reals between two ends, denoted with square brackets for the included ends and round ones for the excluded ends; $\infty$ indicates a direction and always goes with the round one.

**Empty set.** The set without elements, denoted by $\varnothing$; it is the solution set of an impossible equation and the intersection of two disjoint sets.

## Operations {#operazioni}

**Intersection.** The set $A\cap B$ of the elements that belong both to $A$ and to $B$; it corresponds to the connective “and”.

**Union.** The set $A\cup B$ of the elements that belong to at least one of the two sets; it corresponds to the inclusive “or”.

**Set difference.** The set $A\setminus B$ of the elements of $A$ that do not belong to $B$; the ends of the intervals must be checked one by one.

**Domain.** The set of the values for which an expression has a meaning, or the set of which a statement with quantifiers speaks; it is part of the statement, and changing it can change its truth value.

**Equivalent transformation.** A step that preserves the set of the solutions, such as adding the same number to both sides; dividing by an expression that may be zero is not one.

**Order of operations.** The convention by which brackets are carried out first, then powers, then products and quotients, finally sums and differences; for this reason $-3^2=-9$ and $(-3)^2=9$.

## Propositions and connectives {#proposizioni}

**Proposition.** A statement of which we can say whether it is true or false; orders and questions are not propositions.

**Open statement.** A sentence with a variable, such as “$x<-40$”, which becomes a proposition when the variable is fixed or a quantifier is added.

**Conjunction.** The proposition $P\wedge Q$, true only when both propositions are true.

**Inclusive disjunction.** The proposition $P\vee Q$, true when at least one of the two is true, even when both are; the exclusive “or” must be declared separately.

**Implication.** The proposition $P\Rightarrow Q$, false only when $P$ is true and $Q$ is false; with a false premise it is always true.

**Double implication.** The proposition $P\Leftrightarrow Q$, “if and only if”, true when $P$ and $Q$ have the same truth value; it is equivalent to the two implications in the two directions.

## Consequences and quantifiers {#conseguenze}

**Contrapositive.** The implication $\neg Q\Rightarrow\neg P$, which has the same truth table as $P\Rightarrow Q$; used as a rule of deduction it is called *modus tollens*.

**Converse.** The implication $Q\Rightarrow P$, which may be false even when $P\Rightarrow Q$ is true; mistaking it for the implication is the most widespread error of everyday reasoning.

**Necessary condition.** In $P\Rightarrow Q$, the proposition $Q$: without it $P$ is impossible; it is recognised by the expression “only if”.

**Sufficient condition.** In $P\Rightarrow Q$, the proposition $P$: it is enough to guarantee $Q$; it is recognised by the expression “if”.

**Quantifier.** One of the expressions “for every”, $\forall$, and “there exists”, $\exists$, which specify of how many elements of the domain a property is stated; negation exchanges them and negates the property.

**Counterexample.** An element of the domain that makes the hypothesis true and the thesis false in a universal statement; one is enough to refute it.

## Proving and measuring {#dimostrare}

**Direct proof.** A chain of justified steps that starts from the hypotheses and arrives at the thesis, valid for all the cases of the domain.

**Proof by contradiction.** A proof that supposes the negation of the thesis to be true and draws a contradiction from it; in this way the irrationality of $\sqrt2$ and the infinity of the primes are proved.

**Dimensional analysis.** The check of the units of measurement at every step of a calculation; a result with the wrong units is wrong, whatever its numerical value.

**Significant figures.** The digits of a number that carry reliable information; writing too many suggests a precision that the measurement does not have.

**Relative error.** The ratio of the absolute error to the value of the quantity; the same rounding weighs more on small values.

**Percentage variation.** The ratio of the variation of a quantity to its starting value, expressed in hundredths; successive variations are compounded by multiplying the factors $1\pm p/100$.

## To check the entries {#verifica}

::: esercizio Three entries together [base]
Write the contrapositive and the negation of “for every plant of the bench, if it is diseased then it has yellow leaves”.
>>> soluzione
Contrapositive: “for every plant of the bench, if it has green leaves then it is not diseased”. Negation: “there exists a diseased plant of the bench with green leaves”, that is, a counterexample that makes the hypothesis true and the thesis false.
:::

::: esercizio The right factor [base]
A reserve falls by 10% and then by 20%. What percentage of the initial reserve remains?
>>> soluzione
What remains is $0.9\cdot0.8=0.72$, that is, 72%. Adding the falls, 30%, would give 70%, because the second fall applies to a reserve already reduced.
:::
