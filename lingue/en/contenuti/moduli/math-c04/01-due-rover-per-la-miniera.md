---
id: m01
titolo: [tit] Two rovers for the mine
sottotitolo: [sottotitolo] Field chapter in the adapted city, where the choice between two rovers for carrying sulphur becomes an equation, to learn what distinguishes an identity from an equation, which transformations preserve the solutions and how a linear equation with a parameter is discussed
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: equality, identity and equation; solution set; equivalent transformations; linear equations; equations with a parameter; rational equations and domain
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Equality, identity and solution set”, “Equivalent transformations” and “Linear equations and parameters”; unit “Equations and systems” of the guided path
c-p10: 10*gRel
---
## [tit] Two rovers for the mine {#rover}

The colony {{colonia}} is built on blocks raised on piers and on stepped terraces, linked by enclosed walkways. Outside the air is dense and hot, with a pressure of {{pBar|1}} bar and an average of {{Tc|0}} degrees, and the colonists go out with a mask and for short periods. The sulphur-rich ore arrives from the mines on automatic rovers. With a gravity {{gRel|2}} times the Earth’s, ten tonnes of ore weigh as much as {{p10|1}} tonnes on Earth: the mass is the same, the weight changes, and with the weight the friction on the wheels and the energy consumed change too.

The council has to choose between two models of rover for a new transport line. The first uses 5 kilowatt-hours for starting up, between warming the motors and running the checks, and then 2 kilowatt-hours for each kilometre. The second has a more expensive start, 11 kilowatt-hours, and uses 1 kilowatt-hour per kilometre. Ortensia Balestrieri takes the question to her class: for what distance do the two rovers use the same energy?

Livia Righini writes $x$ for the distance in kilometres, with $x\ge0$, and sets down the two consumptions: $5+2x$ and $11+x$. The question becomes
$$5+2x=11+x.$$
Subtracting $x$ and then 5 from both sides leaves $x=6$. At six kilometres the two rovers both use 17 kilowatt-hours. Livia checks at once by substituting: $5+12=17$ and $11+6=17$. The procedure is correct, but Ortensia asks the class to stop and understand what has been done, because the same moves, applied without care, can lose solutions or create false ones.

## [tit] Equalities, identities, equations {#uguaglianze}

An equality compares two expressions. Some equalities are true for every allowed value of the letters: these are identities, such as
$$(x+1)^2=x^2+2x+1,$$
which is checked by expanding the square and holds for every real number. An equation, on the other hand, is a question: for which values of the unknown is the equality true? The set of those values, in the chosen domain, is called the solution set.

The solution set can take very different forms. It may contain a single element, as for $5+2x=11+x$. It may be empty: the equation $0\cdot x=5$ asks for a number that multiplied by zero gives 5, and no number does. It may contain all the real numbers: $0\cdot x=0$ is true for every $x$. It may also contain infinitely many numbers without containing them all: the equation $|x|=x$ is true for every positive or zero number and false for every negative one. It has infinitely many solutions, and yet it is different from an identity over the reals, because there are values that make it false.

The domain is part of the question. In the problem of the rovers the distance is positive or zero, and any negative solution would have to be discarded even if algebra produced it. An equation written for a concrete problem carries the conditions of the problem with it, and the result has to be compared with them.

## [tit] Equivalent transformations {#equivalenti}

Two equations are equivalent, in the domain considered, when they have the same solution set. Solving an equation means replacing it with simpler and simpler equivalent equations, until we reach one that can be read directly, such as $x=6$. The legitimate transformations fall into two families.

The first consists in adding or subtracting the same expression on both sides, provided that it is defined over the whole domain. This is what Livia did by subtracting $x$ and 5. The practical rule of “taking a term to the other side and changing its sign” is only a short way of describing this operation.

The second consists in multiplying or dividing both sides by the same quantity, provided that it is certainly different from zero. The condition is essential. Ortensia writes the equation $x(x-2)=0$ on the board and asks the class to solve it. A pupil divides by $x$ and finds $x-2=0$, that is $x=2$. The result is incomplete: $x=0$ also makes the product zero, and dividing by $x$, which could be zero, has made it disappear. The correct way uses the zero product law: a product is zero if and only if at least one factor is zero, so $x=0$ or $x=2$.

There are also transformations that preserve the solutions and may add others. From $x=2$ it follows that $x^2=4$, but the second equation also has the solution $-2$. Squaring is reversible only if the two sides have the same sign; otherwise the solutions found are candidates to be checked. Checking by substitution reveals the solutions that have been added, while those lost by dividing by zero stay lost: this is why the conditions must be watched during the calculation, and a final check is not enough.

## [tit] The linear equation {#lineare}

The equation of the rovers, after the transformations, has the form $ax+b=0$, with $a=1$ and $b=-6$. It is a linear equation, or equation of the first degree. If $a\neq0$ we can divide by $a$, and the only solution is
$$x=-\frac ba.$$
If $a=0$, the division is forbidden and we must look at $b$. With $b=0$ the equation becomes $0=0$, true for every value in the domain; with $b\neq0$ it becomes a falsehood such as $-6=0$, and the solution set is empty.

The three cases have a geometric picture. The expression $ax+b$ is the height of a straight line in the plane, and solving the equation means looking for the point where the line meets the horizontal axis. An inclined line meets it at a single point; a horizontal line above or below the axis never meets it; a horizontal line that coincides with the axis meets it everywhere. In the problem of the rovers the two consumption lines, $y=5+2x$ and $y=11+x$, meet at the point with abscissa 6 and ordinate 17. Before that point the first rover uses less, after it uses more.

The units of measurement offer a further check. Both sides contain kilowatt-hours: the numbers 5 and 11 are kilowatt-hours, the coefficients 2 and 1 are kilowatt-hours per kilometre, and multiplied by a distance in kilometres they give kilowatt-hours again. An equation that added kilowatt-hours to kilometres would be wrong even before being solved, and the check on the units would reveal it without a single calculation.

## [tit] A parameter {#parametro}

The second rover’s consumption per kilometre depends on the load. Clelia Tornabuoni, the mine’s engineer, suggests writing it as $1+m$ kilowatt-hours per kilometre, where $m$ is a number that grows with the load. The parameter $m$ is a number left variable to describe a family of situations, and it remains distinct from the unknown: for each value of $m$ we obtain a different equation in $x$. The equality of the consumptions becomes
$$5+2x=11+(1+m)x,\qquad\text{that is}\qquad(1-m)\,x=6.$$
Before dividing by $1-m$ we must separate the case in which the coefficient is zero. For $m=1$ the equation becomes $0=6$, impossible: the two rovers have the same consumption per kilometre, their lines are parallel, and the first, which starts with less energy, always uses less. For $m\neq1$ the solution is
$$x=\frac{6}{1-m}.$$
The domain of the problem adds another condition. The distance must be positive, so we need $1-m>0$, that is $m<1$. For $m>1$ the formula returns a negative distance, meaningless in the problem, because the second rover uses more than the first at every distance. With $m=0.5$, for example, the break-even point moves to 12 kilometres. The complete discussion of an equation with a parameter lists all the cases, including the one in which the equation loses its term in $x$.

## [tit] Fractional equations {#frazionarie}

At the mine, Clelia has to enrich a load. Ten tonnes of ore contain 3 tonnes of sulphur, and the smelter asks for an ore with at least half of its weight in sulphur. Clelia can add selected ore, almost pure sulphur. Writing $x$ for the tonnes added, the fraction of sulphur in the load becomes
$$\frac{3+x}{10+x}=\frac12.$$
An equation with the unknown in the denominator requires the domain first of all: the denominator must be different from zero, so $x\neq-10$; the problem also asks for $x\ge0$. On this domain $10+x$ is positive, and both sides can be multiplied by $2(10+x)$ without risk: $6+2x=10+x$, that is $x=4$. The value is allowed, and the check confirms it: $7/14=1/2$. Four tonnes of selected ore are enough.

The course book offers a similar example without a context, $(x-1)/(x+2)=2$. We exclude $x=-2$, multiply by $x+2$, which in the domain is different from zero, and obtain $x-1=2x+4$, that is $x=-5$. The value is different from $-2$, so it is acceptable, and substituted it gives $-6/(-3)=2$. In a physical problem a negative value might have to be discarded; in an equation without a context, with the algebraic domain alone, it is a legitimate solution.

## [tit] An equation from the text {#testo}

Before ending the lesson, Ortensia sets a problem to be translated. A rover leaves the colony with its battery charged to 90% and uses 4% of the charge for each kilometre; a second rover leaves with 80% and uses 3% per kilometre. After how many kilometres do the two have the same charge? Livia writes the two charges, $90-4x$ and $80-3x$, and the equation $90-4x=80-3x$, with solution $x=10$. Then she checks the meaning: after 10 kilometres both rovers have 50% of their charge, a sensible value. If the solution had given a negative charge, the problem would have asked for an impossible situation, because no rover travels with its battery below zero. Translating a text into an equation requires choosing the unknown, writing the quantities in terms of it, equating what the text declares equal, and finally comparing the solution with the conditions of the problem.

## What remains {#bilancio}

An equation is a question with a domain, and its answer is a set. The legitimate transformations are adding the same defined expression and multiplying by a quantity certainly different from zero; dividing by an expression that may be zero loses solutions, and squaring may add some. A linear equation has one solution, none or infinitely many, depending on whether the coefficient of the unknown is different from zero or zero. With a parameter, the zero case is separated before dividing, and the domain of the problem decides which solutions make sense. The colony’s council, meanwhile, chooses the first rover for the short routes and the second for the mines beyond six kilometres.

## Check questions {#controllo}

::: esercizio [blocco] Identity or equation [base]
Decide which of $2(x+3)=2x+6$, $2(x+3)=2x+5$ and $2x+6=10$ are identities, which are impossible equations and which are equations with one solution.
>>> soluzione
The first, expanded, gives $2x+6=2x+6$, true for every $x$: it is an identity. The second reduces to $6=5$, false for every $x$: it is impossible. The third has the single solution $x=2$. The check is made by reducing everything to the form $ax+b=0$ and looking at the coefficient $a$ and at the term $b$.
:::

::: esercizio [blocco] The lost solution [base]
Solve $x^2=3x$ without losing solutions, and explain what happens to anyone who divides by $x$ straight away.
>>> soluzione
We bring everything to the left and factorise: $x(x-3)=0$, so $x=0$ or $x=3$. Anyone who divides by $x$ obtains $x=3$ and loses $x=0$, having divided by a quantity that could be zero. Checking by substitution confirms both solutions.
:::

::: esercizio [tit] A parameter [base]
Discuss the equation $(k-2)x=4$ as the parameter $k$ varies.
>>> soluzione
For $k=2$ the coefficient is zero and the equation becomes $0=4$, impossible. For $k\neq2$ we divide and obtain the single solution $x=4/(k-2)$, positive for $k>2$ and negative for $k<2$. The case $k=2$ has to be separated before the division.
:::
