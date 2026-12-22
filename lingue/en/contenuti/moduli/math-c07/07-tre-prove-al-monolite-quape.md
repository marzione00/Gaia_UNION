---
id: m07
titolo: Three proofs at the Monolithus Quape
sottotitolo: [sottotitolo] During the survey of a granite monolith, three proofs that support analytic geometry: why two perpendicular lines have gradients with product minus one, where the formula for the distance of a point from a line comes from, and how the definition of the ellipse becomes its equation, checked in both directions
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: parallel and perpendicular lines; distance of a point from a line; ellipse, foci and semi-axes; geometric locus; distance between two points
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “La retta e la scelta della forma”, with the sub-paragraph “Distanza di un punto da una retta”, and “Ellisse: somma di distanze costante”, with the sub-paragraph “Dalle distanze all’equazione dell’ellisse”
---
## [tit] The survey of the monolith {#rilievo}

The Monolithus Quape is a block of granite 59 metres high and 147 long, left standing while erosion removed the more fractured rocks around it. At its base the rock bears the weight of the column above, with a pressure of about 1.4 megapascals, and the granite, relieved of the weight of the eroded rocks, comes away in curved slabs, like the layers of an onion. The council of {{colonia}} wants a precise plan of the monolith and its surroundings, to decide where to run a path.

Ercole Canossa works on the survey with Fulvio Gherardesca, and every time he uses a formula Fulvio asks where it comes from. Ercole decides to answer with three proofs, to be written in the evening in the survey notebook. Ludmilla Ghislieri will then use them in class.

## [tit] First proof: perpendicular lines {#perpendicolari}

**Statement.** Two lines that are not vertical are perpendicular if and only if the product of their gradients is $-1$.

**Proof.** Perpendicularity does not change if the lines are moved parallel to themselves, so we can make them both pass through the origin: $y=m_1x$ and $y=m_2x$. On the first there is the point $P(1,m_1)$, on the second the point $Q(1,m_2)$. The two lines are perpendicular if and only if the triangle $OPQ$ has a right angle at $O$, and by Pythagoras’ theorem and its converse this happens if and only if $OP^2+OQ^2=PQ^2$. With the distance formula:
$$(1+m_1^2)+(1+m_2^2)=(m_1-m_2)^2=m_1^2-2m_1m_2+m_2^2.$$
Simplifying, $2=-2m_1m_2$, that is $m_1m_2=-1$.

The proof uses Pythagoras’ theorem in both directions: the direct theorem to say that the right angle implies the equality between the squares, the converse to say that the equality implies the right angle. For vertical lines the gradient does not exist, and the case of a vertical line and a horizontal one has to be treated separately: they are perpendicular, even though the product of the gradients makes no sense.

In the survey the rule serves to trace the access paths perpendicular to the base of the monolith. The east wall, on Ercole’s map, follows the line $y=2x-30$; a perpendicular path has gradient $-\tfrac12$.

## [tit] Second proof: the distance from a line {#distanza}

**Statement.** The distance of the point $P(x_0,y_0)$ from the line $Ax+By+C=0$ is
$$d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}.$$

**Proof.** A displacement $(\Delta x,\Delta y)$ along the line satisfies $A\Delta x+B\Delta y=0$, because the two ends satisfy the equation. The displacement $(A,B)$ is perpendicular to the line: if $A$ and $B$ are both different from zero, the gradients $-A/B$ of the line and $B/A$ of the displacement have product $-1$, by the first proof; if one of the two is zero, we have the pair of a horizontal line and a vertical one. The foot $H$ of the perpendicular from $P$ is therefore sought in the form $H=(x_0-At,\;y_0-Bt)$, for a suitable number $t$. Requiring $H$ to lie on the line,
$$A(x_0-At)+B(y_0-Bt)+C=0,\qquad t=\frac{Ax_0+By_0+C}{A^2+B^2}.$$
The distance $PH$ is $\sqrt{(At)^2+(Bt)^2}=|t|\sqrt{A^2+B^2}$, and substituting $t$ we obtain the formula.

Fulvio remarks that the proof does without vectors and angles, and uses only the equation of the line, the first proof and the formula for the distance between two points. The absolute value appears because $t$ can be negative, when the point lies on the other side of the line, while a distance is positive or zero. The denominator never vanishes, because $A$ and $B$ are not both zero.

Ercole uses the formula for the boulder closest to the east wall, at $(40,40)$: the line $2x-y-30=0$ is $|80-40-30|/\sqrt5=10/\sqrt5\approx4.5$ metres from the boulder. The path has to pass between the boulder and the wall, and there is enough room.

## [tit] Third proof: the equation of the ellipse {#ellisse}

**Statement.** The points whose sum of the distances from the foci $F_\pm(\pm c,0)$ is $2a$, with $a>c\ge0$, are all the points of the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$, with $b^2=a^2-c^2$, and no others.

**Proof, first direction.** Let $d_-=\sqrt{(x+c)^2+y^2}$ and $d_+=\sqrt{(x-c)^2+y^2}$, and suppose $d_-+d_+=2a$. The difference of the squares is
$$d_-^2-d_+^2=(x+c)^2-(x-c)^2=4cx.$$
Dividing by $d_-+d_+=2a$ we obtain $d_--d_+=2cx/a$. Adding this equality to the one we started from and dividing by 2: $d_-=a+cx/a$. Squaring,
$$x^2+2cx+c^2+y^2=a^2+2cx+\frac{c^2x^2}{a^2},$$
and simplifying $x^2\left(1-\tfrac{c^2}{a^2}\right)+y^2=a^2-c^2=b^2$, which divided by $b^2$ gives the canonical form.

**Proof, second direction.** Squaring may add points, and we must check that every point of the ellipse really does satisfy the condition on the distances. From the canonical equation it follows that $|x|\le a$, because $y^2/b^2$ is positive or zero. Then $a+cx/a\ge a-c>0$ and $a-cx/a\ge a-c>0$. Going back through the calculations we find that $d_-^2=(a+cx/a)^2$ and $d_+^2=(a-cx/a)^2$, and since both bases are positive we can take the positive roots: $d_-=a+cx/a$ and $d_+=a-cx/a$. Their sum is $2a$.

Ercole stresses that the second direction is the part most often forgotten, and that without it the proof is left half done: we would know that the points with the property lie on the curve, and it would remain open whether all the points of the curve have the property. The same check of the signs, with the opposite inequalities, works for the hyperbola.

## [tit] Examples and proofs {#esempi}

Before starting, Fulvio had checked the rule of perpendicular lines on five pairs of lines drawn on graph paper, and he asked whether five successful checks were enough. Ludmilla answers with a famous example, studied by Euler. The expression $n^2+n+41$ gives a prime number for $n=0,1,2,\dots$ up to $n=39$: forty successful checks in a row. For $n=40$ it gives $1681=41^2$, which is composite. A finite number of examples can support a conjecture and suggest the way to a proof; the rule holds for all lines only when a proof covers the general case.

Examples keep two precise uses. One example that fails is enough to refute a general statement, and it is called a counterexample. An example that succeeds checks the formula obtained at the end of a proof, because an error of calculation in the steps almost always produces a formula that fails on simple cases too. This is why Ludmilla asks the class to substitute a point into every equation derived: the numerical check uncovers errors, and the proof guarantees general validity.

## What remains {#bilancio}

The three proofs show that the formulas of analytic geometry follow from Pythagoras’ theorem and from the distance formula. The condition $m_1m_2=-1$ is Pythagoras’ theorem applied to a triangle with a vertex at the origin. The formula for the distance from a line comes from looking for the foot of the perpendicular along the direction $(A,B)$. The equation of the ellipse is derived from the definition with a careful use of squares, and is checked in the opposite direction with inequalities. The path of the monolith, traced perpendicular to the east wall and far from the boulder, follows the formulas of the notebook.

## Check questions {#controllo}

::: esercizio [blocco] Perpendiculars [avanzato]
Are the lines $y=\tfrac23x+1$ and $3x+2y-6=0$ perpendicular? Use the first proof.
>>> soluzione
The second line has gradient $-\tfrac32$. The product is $\tfrac23\cdot\left(-\tfrac32\right)=-1$: the lines are perpendicular.
:::

::: esercizio [blocco] The foot of the perpendicular [avanzato]
With the method of the second proof find the foot of the perpendicular from $P(0,4)$ to the line $x-y=0$.
>>> soluzione
With $A=1$, $B=-1$, $C=0$: $t=(0-4)/2=-2$, and $H=(0-1\cdot(-2),\;4-(-1)(-2))=(2,2)$. The distance is $|t|\sqrt2=2\sqrt2$.
:::

::: esercizio [blocco] The converse check [avanzato]
For the ellipse $x^2/25+y^2/9=1$, with foci $(\pm4,0)$, check that the point $(3;\tfrac{12}5)$ has a sum of distances equal to 10.
>>> soluzione
The point lies on the ellipse: $9/25+(144/25)/9=9/25+16/25=1$. With $a=5$, $c=4$ and $x=3$: $d_-=5+12/5=37/5$ and $d_+=5-12/5=13/5$, and the sum is $50/5=10$. The direct calculation confirms it: $d_-=\sqrt{49+144/25}=\sqrt{1369/25}=37/5$.
:::
