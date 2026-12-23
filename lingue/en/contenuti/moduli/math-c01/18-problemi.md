---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from intervals to truth tables, from counterexamples to proofs, from units of measurement to compound percentages with the numbers of the planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: number sets; fractions and operations; order of operations; sets and intervals; union, intersection and difference; propositions and open statements; connectives and truth tables; implication and biconditional; converse and contrapositive; necessary and sufficient conditions; quantifiers; negation with quantifiers; counterexample; direct proof; proof by contradiction; expressions and domain; equivalent transformations; units of measurement and dimensional analysis; percentages and successive changes
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “Revision and links” and “Multiple-choice questions”; original problems written for this planet
c-mm: co2*0.044+(1-co2)*0.028
c-hs: 8.314*T/(mm*g)
c-mon: year/30
c-rem: 0.97^mon
c-som: 100-3*mon
c-pc: 100*co2
---
## The data {#dati}

Some problems use the data of the planet of {{colonia}}: average temperature at the ground {{T|1}} K, gravity {{g|2}} m/s², year of {{year|1}} Earth days, atmosphere made up of about {{pc|0}}% carbon dioxide, with molar mass 0.044 kg/mol, and for the rest of nitrogen, with molar mass 0.028 kg/mol. The gas constant is $R=8.314$ J/(mol·K).

## How to check a result {#verifica}

The problems of this planet ask above all for sentences to be judged, and the most useful check is to look for the extreme case. For a universal proposition we try zero, one, negative numbers, the ends of the intervals: if a counterexample exists, it is often hiding there. For an equivalence we check that it holds in both directions. For a calculation with units we write the units next to every number and check that the result has those of the quantity sought. For a chain of percentages we multiply the factors and check that the final result is plausible, never negative and never greater than the maximum possible.

## Basic level {#base}

::: esercizio Three operations [base]
Let $A=[-3,4)$ and $B=(1,6]$. Write $A\cap B$, $A\cup B$ and $A\setminus B$.
>>> soluzione
$A\cap B=(1,4)$: 1 is excluded from $B$, 4 from $A$. $A\cup B=[-3,6]$. $A\setminus B=[-3,1]$: 1 stays, because it belongs to $A$ and not to $B$.
:::

::: esercizio Proposition or not [base]
Which are propositions? (a) “7 is a prime number”; (b) “$x+2=5$”; (c) “What time is it?”; (d) “for every real $x$, $x^2\ge0$”.
>>> soluzione
(a) is a true proposition; (d) is a true proposition. (b) is an open statement, which becomes true for $x=3$; (c) is a question, without a truth value.
:::

::: esercizio Two negations [base]
Negate “every sensor of the station is calibrated” and “there exists a night without wind”.
>>> soluzione
“There exists at least one sensor of the station that is not calibrated”; “every night there is wind”. The negation exchanges the quantifiers and negates the property.
:::

::: esercizio Fractions and signs [base]
Calculate $\frac23-\frac38$ and $-(-2)^3+3\cdot2^2$.
>>> soluzione
$\frac{16}{24}-\frac{9}{24}=\frac{7}{24}$. Then $(-2)^3=-8$, so $-(-8)=8$; $3\cdot2^2=3\cdot4=12$; the total is 20.
:::

::: esercizio Two conversions [base]
Convert 54 km/h into metres per second and 2.5 m² into square centimetres.
>>> soluzione
$54/3.6=15$ m/s. $2.5\cdot10{,}000=25{,}000$ cm², because a square metre contains $100^2$ square centimetres.
:::

## Intermediate level {#medio}

::: esercizio The contrapositive with the table [medio]
Fill in the truth table of $P\Rightarrow Q$ and of $\neg Q\Rightarrow\neg P$ and show that they coincide. Do the same for $Q\Rightarrow P$ and show that it differs.
>>> soluzione
$P\Rightarrow Q$ is false only in the row with $P$ true, $Q$ false; $\neg Q\Rightarrow\neg P$ is false only when $\neg Q$ is true and $\neg P$ is false, that is, in the same row. $Q\Rightarrow P$ is false in the row with $Q$ true, $P$ false, which is different: the two tables differ in two rows.
:::

::: esercizio Necessary or sufficient [medio]
For real $x$: (a) $x>5$ with respect to $x>2$; (b) $|x|=3$ with respect to $x=3$; (c) $x^2<4$ with respect to $-2<x<2$.
>>> soluzione
(a) Sufficient, without being necessary: $x=3$ satisfies $x>2$ and not $x>5$. (b) Necessary, without being sufficient: $x=-3$ has $|x|=3$. (c) Necessary and sufficient: the two conditions describe the same set.
:::

::: esercizio The counterexample [medio]
Refute “for every natural number $n\ge1$, $n^2+n+1$ is prime”.
>>> soluzione
For $n=1,2,3$ we obtain 3, 7, 13, all prime. For $n=4$ we obtain $16+4+1=21=3\cdot7$, which is composite. Three favourable cases were not enough.
:::

::: esercizio Increase and discount [medio]
A price increases by 25% and then goes down by 20%. What is the overall variation? After a fall of 20%, which increase brings it back to the initial value?
>>> soluzione
$1.25\cdot0.8=1$: the price goes back to the initial value. After a fall of 20% a factor $1/0.8=1.25$ is needed, that is, an increase of 25%.
:::

::: esercizio Without losing solutions [medio]
Solve $x(x-4)=3x$.
>>> soluzione
$x^2-4x-3x=0$, that is, $x(x-7)=0$: $x=0$ or $x=7$. Dividing by $x$ we would obtain only $x-4=3$, and the solution $x=0$ would be lost.
:::

## Advanced level {#avanzato}

::: esercizio Three consecutive integers [avanzato]
Prove that the sum of three consecutive integers is always a multiple of 3.
>>> soluzione
Three consecutive integers are written $n-1$, $n$, $n+1$ with $n$ an integer. The sum is $3n$, a multiple of 3 for every $n$. Writing them with the central number simplifies the calculation.
:::

::: esercizio Rational times irrational [avanzato]
Prove by contradiction that, if $r$ is a rational different from zero and $s$ is irrational, the product $rs$ is irrational.
>>> soluzione
Suppose $rs=q$ rational. Since $r\neq0$, we have $s=q/r$, a quotient of two rationals with a divisor different from zero, so rational: a contradiction with the hypothesis that $s$ is irrational. Without the condition $r\neq0$ the statement would fall, because $0\cdot s=0$ is rational.
:::

::: esercizio The order of the quantifiers [avanzato]
Decide whether they are true, for real $x$ and $y$: (a) $\forall x\ \exists y:\ y>x^2$; (b) $\exists y\ \forall x:\ y>x^2$. Write the negation of (b).
>>> soluzione
(a) It is true: given $x$, it is enough to take $y=x^2+1$. (b) It is false: for a fixed $y$, $x=\sqrt{|y|}+1$ gives $x^2>y$. The negation of (b) is $\forall y\ \exists x:\ y\le x^2$, which is true.
:::

::: esercizio The units of the scale height [avanzato]
The scale height of an atmosphere is $H=RT/(Mg)$, with $M$ the average molar mass. Check that $H$ is a length and calculate it for the planet.
>>> soluzione
The units are $\frac{\text{J/(mol·K)}\cdot\text{K}}{(\text{kg/mol})\cdot(\text{m/s}^2)}=\frac{\text{J}}{\text{kg·m/s}^2}=\frac{\text{N·m}}{\text{N}}=\text{m}$. The average molar mass is $M\approx{{mm|4}}$ kg/mol, and $H\approx8.314\cdot{{T|1}}/({{mm|4}}\cdot{{g|2}})\approx{{hs|0}}$ m.
:::

::: esercizio A loss for a year [avanzato]
A store loses 3% of its reserve every thirty days. What fraction remains after a year of the planet? What result would the sum of the percentages give?
>>> soluzione
In a year there are about {{mon|1}} periods of thirty days, and there remains a fraction $0.97$ raised to {{mon|1}}, that is, about {{rem|3}}. Adding the losses we would say that about {{som|0}}% of the reserve remains, too low a value, because every loss is applied to a reserve already reduced.
:::
