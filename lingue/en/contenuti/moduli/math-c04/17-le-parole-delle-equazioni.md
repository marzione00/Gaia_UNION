---
id: m17
titolo: The words of equations
sottotitolo: [sottotitolo] Reasoned glossary of the terms met in the modules of the planet, from the solution set to the ill-conditioned system, with the correct use of each and the mistake that most often goes with it
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: equality, identity and equation; solution set; equivalent transformations; linear equations; equations with a parameter; rational equations and domain; completing the square; quadratic formula and discriminant; relations between coefficients and roots; equations of higher degree and substitution; absolute-value equations; radical equations and checking; proportions; linear systems and position of the lines; substitution, comparison and elimination; Cramer's method; non-linear systems; parameter that changes the degree; from the text to the equation
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs from “Equality, identity and solution set” to “Review and connections”; unit “Equations and systems” of the guided path
---
Ortensia Balestrieri has collected these entries for the school of {{colonia}}, starting from the words that Livia Righini had noted down between the mine, the lava lake and the greenhouses. Each term comes with a definition, a short example and, where needed, the mistake that turns up most often.

## How the entries are ordered {#ordine}

The entries follow the order in which the words are needed by someone solving a problem: first the names of things, then the legitimate transformations, then equations of the first and second degree, then the special structures that require conditions, and finally systems. Each group collects six terms.

## [tit] The basic words {#base}

**Equality.** The statement that two expressions have the same value, written with the sign $=$. It may be true always, sometimes or never, depending on the values of the letters.

**Identity.** An equality that is true for every allowed value of the letters, such as $(x+1)^2=x^2+2x+1$. It is verified by transforming one side into the other, without looking for particular values.

**Equation.** An equality understood as a question: for which values of the unknown is it true? The equation $5+2x=11+x$ is true only for $x=6$.

**Unknown.** The letter whose values we are looking for. In a problem with a parameter we must declare which letter is the unknown, because the discussion changes completely.

**Solution set.** The set of the values in the domain that make the equation true. It may be empty, as for $0\cdot x=5$, finite, or infinite, as for $|x|=x$, true for every $x\ge0$.

**Domain of an equation.** The set of the values for which both sides have a meaning, intersected with the conditions of the problem. For $\frac{3+x}{10+x}=\frac12$ the algebraic domain excludes $-10$, and a problem about masses also requires $x\ge0$.

## [tit] Transforming without mistakes {#trasformare}

**Equivalent equations.** Equations with the same solution set in the same domain. Solving means passing through simpler and simpler equivalent equations.

**Addition principle.** Adding or subtracting on both sides the same expression, defined over the whole domain, gives an equivalent equation. The rule of “taking to the other side and changing the sign” is an abbreviation of it.

**Multiplication principle.** Multiplying or dividing both sides by a quantity certainly different from zero gives an equivalent equation. Dividing by an expression that may be zero loses solutions.

**Zero product law.** A product is zero if and only if at least one factor is zero. From $x(x-2)=0$ it follows that $x=0$ or $x=2$, and neither of the two may be forgotten.

**Extraneous solution.** A value that solves an equation obtained with a non-equivalent transformation, typically squaring, and that makes the starting one false. In $\sqrt{x+6}=x$ the value $-2$ is extraneous.

**Check by substitution.** Testing a result by inserting it into the starting equation, before any transformation. It reveals extraneous solutions and mistakes in calculation; for lost solutions the separation of the cases is needed instead.

## [tit] First and second degree {#gradi}

**Linear equation.** An equation that can be reduced to the form $ax+b=0$. If $a\neq0$ it has the single solution $-b/a$; if $a=0$ it is impossible or indeterminate depending on the value of $b$.

**Parameter.** A letter that represents a number fixed but left variable, to describe a family of equations. In the discussion of $(k-2)x=4$ the value $k=2$ has to be separated before dividing.

**Completing the square.** Adding to both sides the number that turns $x^2+bx$ into a perfect square: $x^2+6x+9=(x+3)^2$. It is the procedure from which the quadratic formula comes.

**Quadratic formula.** For $ax^2+bx+c=0$ with $a\neq0$ and $\Delta\ge0$, the solutions are $x=\frac{-b\pm\sqrt\Delta}{2a}$. With $a=0$ the formula is unusable and the equation is of the first degree.

**Discriminant.** The number $\Delta=b^2-4ac$. Positive, two distinct real solutions; zero, one double solution; negative, no real solution. In a concrete problem its sign often says whether the problem is possible.

**Relations between coefficients and roots.** For the real roots $r_1$ and $r_2$ of $ax^2+bx+c=0$ we have $r_1+r_2=-b/a$ and $r_1r_2=c/a$. If $c/a$ is negative the roots are real and of opposite sign.

## [tit] Structures that call for conditions {#strutture}

**Fractional equation.** An equation with the unknown in the denominator. Before multiplying by the denominators we write the domain, and at the end we discard the excluded values.

**Biquadratic equation.** An equation of the form $ax^4+bx^2+c=0$, which with the substitution $t=x^2$ becomes quadratic. Negative solutions in $t$ have to be discarded, because a real square is positive or zero.

**Absolute-value equation.** An equation in which the unknown appears inside an absolute value. We divide the axis into intervals according to the sign of the expressions inside, and in each interval we keep only the candidates that belong to it.

**Radical equation.** An equation with the unknown under a root. With an even index we impose the domain of the radical and the sign of the side without the root, then we square and check the candidates.

**Proportion.** An equality between two ratios, $a/b=c/d$, with $b$ and $d$ different from zero. It is equivalent to $ad=bc$, and it is the natural form of problems about blending and about division into proportional parts.

**Remainder theorem.** Dividing a polynomial $P(x)$ by the binomial $x-r$, we obtain as remainder the number $P(r)$. It follows that $r$ is a zero if and only if $x-r$ divides the polynomial, and that a polynomial of degree $n$ has at most $n$ zeros.

## [tit] Systems {#sistemi}

**Linear system.** A set of equations of the first degree that must hold together. With two unknowns each equation is a straight line, and the solutions are the common points: one, none or infinitely many.

**Substitution method.** We obtain one unknown from one equation and insert it into the others. It is convenient when a coefficient equals 1; in non-linear systems every value found has to be paired with its own partner.

**Elimination method.** We combine the equations by multiplying them by suitable numbers and adding them, so that one unknown disappears. It is the method of the rods in the Nine Chapters and of Gaussian elimination.

**Determinant.** For a system of two equations in two unknowns, the number $D=a_1b_2-a_2b_1$. If it is different from zero, the solution exists and is unique; if it is zero, the lines are parallel or coincident.

**Cramer’s rule.** If $D\neq0$, the solutions are $x=D_x/D$ and $y=D_y/D$, where the numerators are obtained by replacing one column of coefficients with the constant terms. Useful for general formulas, slow for many unknowns.

**Ill-conditioned system.** A system in which small errors in the data produce large variations in the solution, because the lines are almost parallel and the determinant is small compared with the coefficients. No method cures it: the measurements have to be changed.

## To check the entries {#verifica}

::: esercizio [blocco] Equivalent or not [base]
Are the equations $x^2=4x$ and $x=4$ equivalent? Which entry of the glossary explains the answer?
>>> soluzione
No: the first has the solutions 0 and 4, the second only 4. We pass from the first to the second by dividing by $x$, which may be zero; the entry “Multiplication principle” explains that division is legitimate only by quantities certainly different from zero, and the “Zero product law” gives the correct procedure.
:::

::: esercizio [blocco] The discriminant and the signs [base]
Without solving, what can you say about the roots of $2x^2-3x-5=0$? State the entries used.
>>> soluzione
The product of the roots is $c/a=-5/2$, negative: the roots are real and of opposite sign. The sum is $-b/a=3/2$, positive, so the positive root has the greater absolute value. The entries used are “Relations between coefficients and roots” and “Discriminant”, which here equals $9+40=49$ and confirms two distinct roots, $-1$ and $5/2$.
:::
