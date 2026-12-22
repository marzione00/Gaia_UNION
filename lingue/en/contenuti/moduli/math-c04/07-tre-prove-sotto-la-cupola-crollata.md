---
id: m07
titolo: Three proofs under the collapsed dome
sottotitolo: [sottotitolo] Among the ruins of the first expedition’s observatory, the calibration of a micrometer introduces three proofs: Cramer’s rule with the full discussion of the cases, the limit on the number of roots of a polynomial and the reason why squaring adds solutions without ever removing any
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: Cramer's method; linear systems and position of the lines; equations of higher degree and substitution; radical equations and checking; equivalent transformations
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Proportions and systems”, “Higher degree: reducing the structure” and “Candidates and actual solutions”
c-yr: year
---
## [tit] The calibration of the micrometer {#micrometro}

The Observatorium Sedu was built by the first expedition and left behind when {{colonia}} had one of its own. From here the planet’s year was measured, about {{yr|0}} Earth days, and its distance from the star, 0.93 astronomical units, two numbers that Kepler’s third law links together. The dome has collapsed and the telescope has been taken to the colony; the stone base remains, with a slate board set into the wall, where the astronomers wrote down their sums.

Ortensia Balestrieri brings her class here, and writes on the board a problem that the expedition’s astronomers really had to solve. The telescope’s micrometer measured the angular distances between two stars in divisions of a screw; converting them into arcseconds required a linear law, $\alpha=kr+c$, where $r$ is the reading and $k$ and $c$ are constants of the instrument. Two pairs of stars with known separations give two equations: a separation of 31 arcseconds read as 120 divisions, one of 51 read as 200. The system
$$\begin{cases}120k+c=31\\200k+c=51\end{cases}$$
is solved by subtracting the first equation from the second: $80k=20$, so $k=0.25$ and $c=1$. Livia Righini asks whether one can know in advance, for any system, if the solution exists and is unique. Ortensia answers with the first proof.

## [tit] First proof: Cramer’s rule {#cramer}

**Statement.** Consider the system $a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$, and set $D=a_1b_2-a_2b_1$, $D_x=c_1b_2-c_2b_1$, $D_y=a_1c_2-a_2c_1$. If $D\neq0$ the system has the single solution $x=D_x/D$, $y=D_y/D$.

**Proof.** Suppose that the pair $(x,y)$ is a solution. Multiplying the first equation by $b_2$ and the second by $b_1$, and subtracting, the terms in $y$ cancel:
$$(a_1b_2-a_2b_1)\,x=c_1b_2-c_2b_1,\qquad\text{that is}\qquad D\,x=D_x.$$
In the same way, multiplying the first by $a_2$ and the second by $a_1$ and subtracting, we obtain $D\,y=D_y$. Since $D\neq0$, we can divide: every solution, if there is one, is necessarily $x=D_x/D$, $y=D_y/D$. This proves uniqueness.

It remains to prove that the pair really is a solution, because the argument has shown only that a solution could not be different. Substituting into the first equation,
$$a_1\frac{D_x}D+b_1\frac{D_y}D=\frac{a_1c_1b_2-a_1c_2b_1+b_1a_1c_2-b_1a_2c_1}{D}=\frac{c_1(a_1b_2-a_2b_1)}{D}=c_1,$$
and a similar calculation holds for the second. The pair satisfies both equations, and existence is proved.

Ortensia stresses the structure of the proof, which recurs throughout mathematics: first we show that a solution, if there is one, must have a certain form, then we verify that this form works. Skipping the second step means treating a necessary condition as if it were sufficient.

**The case $D=0$.** The relations $Dx=D_x$ and $Dy=D_y$ hold for every solution even when $D=0$, and become $0=D_x$ and $0=D_y$. If one of the two numbers $D_x$, $D_y$ is different from zero, we obtain a falsehood, and the system is impossible. If instead $D$, $D_x$ and $D_y$ are all zero, and in each equation at least one coefficient of the unknowns is different from zero, the two equations are proportional: the second is a multiple of the first, constant term included, and the system has infinitely many solutions, all those of the first equation. In the language of geometry, $D=0$ says that the two lines have the same slope; $D_x$ and $D_y$ say whether they are distinct or coincident.

For the micrometer, $D=120-200=-80$, different from zero: the calibration was determined by two pairs of stars. If the astronomers had used two pairs read with the same number of divisions, the determinant would have been zero, and two measurements would have been too few to separate $k$ from $c$.

## [tit] Second proof: at most $n$ roots {#radici}

**Statement.** A polynomial of degree $n\ge1$ has at most $n$ distinct real zeros.

**Proof.** We use the remainder theorem: dividing a polynomial $P(x)$ by $x-r$, the remainder is the number $P(r)$. So, if $r$ is a zero, the division is exact and $P(x)=(x-r)\,Q(x)$, with $Q$ of degree $n-1$.

Suppose that $r_1,\dots,r_k$ are distinct zeros of $P$. From the first we have $P(x)=(x-r_1)Q_1(x)$. Substituting $x=r_2$ we obtain $0=(r_2-r_1)\,Q_1(r_2)$; the first factor is different from zero because the zeros are distinct, so $Q_1(r_2)=0$, and $Q_1(x)=(x-r_2)Q_2(x)$. Going on, after $k$ steps
$$P(x)=(x-r_1)(x-r_2)\cdots(x-r_k)\,Q_k(x),$$
where $Q_k$ has degree $n-k$. A degree cannot be negative, so $k\le n$.

The consequence is a valuable check. An equation of the third degree has at most three solutions, and anyone who finds four has made a mistake in the calculation. The statement says “at most”: a polynomial may have fewer real zeros than its degree, like $x^2+1$, which has none.

## [tit] A consequence: the identity principle {#identita}

The second proof has a useful corollary. If two polynomials of degree at most $n$ take the same value at $n+1$ distinct points, then they are identical. Indeed their difference is a polynomial of degree at most $n$ with $n+1$ zeros, and the only polynomial with this property is the zero polynomial. The principle makes it possible to verify a polynomial identity with a few numerical checks: to check that two expressions of the second degree coincide, it is enough that they give the same value at three points. Ortensia shows it with $(x+1)^2$ and $x^2+2x+1$, which equal 1, 4 and 9 at 0, 1 and 2.

## [tit] Third proof: squaring adds and never removes {#quadrato}

**Statement.** Let $A$ and $B$ be two expressions in the same unknown. Every solution of $A=B$ is a solution of $A^2=B^2$; the solutions of $A^2=B^2$ are exactly those of $A=B$ together with those of $A=-B$.

**Proof.** If for a certain value of the unknown $A$ and $B$ are equal, their squares are equal too: the first claim is immediate. For the second we write
$$A^2-B^2=(A-B)(A+B),$$
and by the zero product law this quantity is zero if and only if $A-B=0$ or $A+B=0$. So $A^2=B^2$ is equivalent to $A=B$ or $A=-B$.

The proof explains precisely where the extraneous solutions of radical equations come from: they are the solutions of the “twin” equation $A=-B$ that do not solve the starting one. In the equation $\sqrt{x+6}=x$, squaring gives 3 and $-2$; the value $-2$ solves $\sqrt{x+6}=-x$, because $\sqrt4=2$, while it makes the given equation false. To avoid the twin it is enough to impose that $A$ and $B$ have the same sign before squaring: with a principal root on the left, positive or zero, we need $x\ge0$.

## What remains {#bilancio}

The three proofs share one lesson: a calculation that produces candidates has to be completed by an argument that confirms or excludes them. Cramer’s rule is proved in two stages, uniqueness and existence, and the case $D=0$ is discussed with the other two determinants. The remainder theorem limits the number of roots of a polynomial to its degree. The factorisation $A^2-B^2=(A-B)(A+B)$ explains why squaring adds exactly the solutions of the equation with the sign changed. On the slate board, before leaving, Livia copies out the calibration of the micrometer, $\alpha=0.25\,r+1$.

## Check questions {#controllo}

::: esercizio [blocco] A degenerate system [avanzato]
Work out $D$, $D_x$ and $D_y$ for the system $2x+4y=6$, $3x+6y=9$, and decide whether it is impossible or indeterminate.
>>> soluzione
$D=2\cdot6-3\cdot4=0$, $D_x=6\cdot6-9\cdot4=0$, $D_y=2\cdot9-3\cdot6=0$. The three determinants are zero and each equation has at least one coefficient different from zero. The second is the first multiplied by 1.5, and the system is indeterminate, with infinitely many solutions of the type $x=3-2y$.
:::

::: esercizio [blocco] Four roots? [avanzato]
A classmate claims that $x^3-7x+6=0$ has the solutions $1$, $2$, $-3$ and $3$. Without solving the equation, what can you say? Then check by substitution which value is wrong.
>>> soluzione
A polynomial of the third degree has at most three distinct zeros, so at least one of the four values is wrong. Substituting: $1-7+6=0$, $8-14+6=0$, $-27+21+6=0$, while $27-21+6=12$. The value 3 is wrong; the solutions are 1, 2 and $-3$.
:::

::: esercizio [blocco] The twin [avanzato]
Squaring $\sqrt{2x+3}=x$ we find 3 and $-1$. Write the twin equation $A=-B$ and show which of the two values solves it.
>>> soluzione
The twin is $\sqrt{2x+3}=-x$. For $x=-1$ we have $\sqrt1=1=-(-1)$: the value $-1$ solves the twin and is extraneous to the given equation. For $x=3$ we have $\sqrt9=3$, and the value solves the starting equation.
:::
