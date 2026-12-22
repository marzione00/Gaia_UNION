---
id: m08
titolo: The register of the evacuation
sottotitolo: [sottotitolo] In the Excubitorium Arne, abandoned after a lava flow and a series of tremors, the register of the sums done in haste during the evacuation shows seven frequent mistakes in equations, each corrected in red by a colleague with the check that reveals it
tipo: errore
livello: base
minuti: 25
luogo: sito:abbandonato
concetti: equivalent transformations; rational equations and domain; solution set; absolute-value equations; linear systems and position of the lines; equations with a parameter
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Equivalent transformations”, “Absolute values and radicals” and “Linear equations and parameters”
---
## [tit] The register {#registro}

The Excubitorium Arne was abandoned twenty-two years ago. A lava flow cut the road to {{colonia}}, and a series of tremors cracked the foundations. The instruments are still in place, covered by the dust of the volcanic cones. In an armoured cabinet Livia Righini finds the register of the last week: pages of sums written in haste, while the researchers were deciding how much water to take, how many trips to make with the only rover left and when to leave.

The register has a peculiarity. Beside the sums of those who were in a hurry there are corrections in red ink, written by a researcher who read every page again before the decision became an order. Ortensia Balestrieri uses the register for a lesson: the mistakes are the usual ones, and the corrections show which check would have avoided them.

## [tit] First mistake: dividing by the unknown {#divisione}

For the rover’s load someone had written the equation $x(x-4)=3x$ and had divided it by $x$, obtaining $x-4=3$, that is $x=7$. In red: “and what if $x=0$?” The value zero makes both sides zero, so it is a solution, and the division has made it disappear. The correct procedure brings everything to the left and factorises: $x(x-4)-3x=x(x-7)=0$, with solutions 0 and 7. In the problem the value zero corresponded to the case “no load”, and the corrector had underlined it because it was precisely the alternative to be considered. The check is simple: divide by an expression only after separating the case in which it is zero.

## [tit] Second mistake: the forgotten domain {#dominio}

A page on water consumption contains the equation
$$\frac{x+2}{x-3}=\frac{5}{x-3},$$
solved by multiplying by $x-3$: $x+2=5$, that is $x=3$. The correction in red is a single word, “impossible”. The value 3 makes the denominator zero, so it was excluded from the start, and the equation has no solutions. Multiplying by $x-3$ is legitimate only where $x-3$ is different from zero, and the result has to be compared with the domain. The check by substitution would immediately have shown a division by zero.

## [tit] Third mistake: the sign inside the bracket {#segno}

A sum on the departure times contained $12-(x-4)=2x$, rewritten as $12-x-4=2x$, from which $8=3x$. The minus sign in front of the bracket changes the sign of all the terms inside it: $12-(x-4)=12-x+4$, and the correct equation is $16-x=2x$, that is $x=16/3$. It is a slip, but a frequent one, and in that case, with $x$ measured in hours, it moved the departure by almost three hours. The check consists in substituting the result into the starting equation, before any transformation: with $x=8/3$ the left-hand side is about 13.3 and the right-hand side about 5.3.

## [tit] Fourth mistake: a single root {#radice}

For the position of a storehouse along the road, measured in kilometres from a crossroads with a sign, positive towards the colony and negative towards the lava flows, someone had written $x^2=16$ and concluded $x=4$. In red: “also $-4$”. The solutions of $x^2=16$ are two opposite numbers, and in that problem both made sense: two storehouses, one on either side of the crossroads, four kilometres away. The confusion comes from the root symbol, which denotes the positive value alone; the equation asks for all the numbers whose square is 16. The check is to ask whether the opposite of the result also satisfies the equation.

## [tit] Fifth mistake: a negative absolute value {#assoluto}

A page on temperature deviations contains $|x-2|=-3$, solved with the two alternatives $x-2=3$ and $x-2=-3$, that is $x=5$ or $x=-1$. The correction: “an absolute value is never negative”. The left-hand side is positive or zero for every $x$, the right-hand side is negative, and the equation is impossible. The two solutions found really solve $|x-2|=3$. The check by substitution shows it: $|5-2|=3$, different from $-3$. Before removing an absolute value it is worth looking at the sign of the other side.

## [tit] Sixth mistake: half of the check {#verifica}

The last page concerns a system for dividing the water between two groups, $x+y=30$ and $2x-y=12$. Those in a hurry had proposed $x=10$, $y=20$, checking that the sum made 30. In red: “and the second one?” Indeed $2\cdot10-20=0$, different from 12. Adding the two equations we obtain $3x=42$, so $x=14$ and $y=16$, and this pair satisfies both: $30$ and $28-16=12$. A solution of a system must satisfy all the equations, and the check must test them all.

## [tit] Seventh mistake: the divided parameter {#parametro}

Among the sums of the last day there is an equation with a parameter, written to regulate the flow of a pump: $(a-1)\,x=a-1$. Whoever had solved it had divided by $a-1$ and written $x=1$, “for every $a$”. In red: “and for $a=1$?” With $a=1$ the equation becomes $0\cdot x=0$, true for every value of $x$: the solution set is the whole domain, and the answer “$x=1$” catches only one element of it. For $a\neq1$ the division is legitimate and the solution really is $x=1$.

The mistake is related to the first, because it divides by a quantity that may be zero; the difference is that here the quantity contains only the parameter and no unknown. The check is the same: before dividing by an expression with letters, we ask for which values it is zero and treat that case separately. In the outpost’s pump the value $a=1$ corresponded to the closed valve, when any setting gave the same result: a true physical case, which the formula had erased.

## Where the errors come from {#origine}

Ortensia groups the seven mistakes. The first, the second and the seventh come from transformations used outside their conditions: dividing by a quantity that may be zero, multiplying without remembering the domain. The third is a mistake in calculation, discovered only by checking. The fourth and the fifth confuse an operation with its inverse: the root with the search for the numbers that have a certain square, the absolute value with an expression that can be negative. The sixth is an incomplete check, which gives a false sense of safety.

The corrector of the Excubitorium Arne always used the same three checks: separating the cases before dividing, comparing the results with the domain, substituting into the starting equation. None of the three takes more than a minute.

## What remains {#bilancio}

The register shows that mistakes in equations do not depend on the difficulty of the problem, and multiply when one works in haste. It also shows that a few systematic checks are enough to discover them all. The researchers of the outpost left on the appointed day, with the load worked out correctly, along a temporary track opened around the lava flow.

## Check questions {#controllo}

::: esercizio [blocco] Do not divide [base]
Solve $2x^2=6x$ without losing solutions and state the solution that would be lost by dividing by $x$.
>>> soluzione
We bring everything to the left and factorise: $2x(x-3)=0$, so $x=0$ or $x=3$. Anyone who divides by $x$ obtains only $x=3$ and loses $x=0$.
:::

::: esercizio [blocco] The domain [base]
Solve $\dfrac{x}{x-1}=\dfrac{1}{x-1}$ and explain the result.
>>> soluzione
The domain excludes $x=1$. Multiplying by $x-1$ we obtain $x=1$, which is excluded: the equation is impossible. Substituting $x=1$ would produce a division by zero.
:::

::: esercizio [blocco] The complete check [base]
Is the pair $x=5$, $y=3$ a solution of the system $x+y=8$, $x-2y=1$? Check both equations.
>>> soluzione
The first equation is satisfied, $5+3=8$. The second gives $5-6=-1$, different from 1: the pair is wrong. Subtracting the second from the first we obtain $3y=7$, so $y=7/3$ and $x=17/3$, and this pair satisfies both.
:::
