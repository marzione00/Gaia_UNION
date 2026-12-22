---
id: m11
titolo: Parameters in the Arva greenhouses
sottotitolo: [sottotitolo] Dialogue among the frames of the abandoned greenhouses, where three rules of the old control program, each with a parameter, show how the solution set of an inequality changes when a number other than the unknown changes
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:serre-abbandonate
concetti: inequalities with a parameter; sign of the quadratic and discriminant; rational inequalities and excluded points; quadratic inequalities; absolute value as distance
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Order, transformations and domain”, “Quadratics: factors, vertex and discriminant” and “Fractions: distinguishing zeros and forbidden points”; the dialogue is invented
c-fl: flux
---
## The scene {#scena}

The Domus vitreae Arva were abandoned twenty-one years ago, after a parasitic fungus had destroyed three harvests in a row. There was light enough, because the star’s flux, {{fl|2}} times the one the Earth receives from the Sun, was sufficient for the crops with the help of lamps, but the water for irrigating them came from {{colonia}}, and after the third lost harvest the council decided to concentrate its resources elsewhere. Under the broken panes, a few plants of the old crops have spread by themselves and gone back to the wild.

Mirella Scarabelli, who worked here as an apprentice, goes with Sveva Chiaramonti and Galeazzo Malaspina to recover the old control computer. Its memory holds the rules of the program, and Mirella wants to understand whether any of them can be reused in the Domus vitreae Liva.

## The dialogue {#dialogo}

**Mirella.** The first rule concerns the pumps. It says: the flow rate $x$ must satisfy $(a-1)\,x\le a^2-1$, where $a$ is a number that the technician set every season.

**Galeazzo.** I divide by $a-1$ and obtain $x\le a+1$.

**Sveva.** Can you always do that?

**Galeazzo.** No, sorry. The direction depends on the sign of $a-1$. If $a>1$ the divisor is positive and $x\le a+1$ is left. If $a<1$ it is negative, the direction is reversed, and we get $x\ge a+1$.

**Sveva.** And if $a=1$?

**Galeazzo.** Then the inequality becomes $0\cdot x\le0$, that is $0\le0$, true for every $x$. With $a=1$ any flow rate will do.

**Mirella.** That is why the log says, beside the rule: “with $a=1$ the control is disabled”. I thought it was a mistake.

**Sveva.** It is the rule that disables itself. Three cases for the parameter, three sets of different form: a half-line to the left, one to the right, the whole line. The discussion must list them all, and the case in which the coefficient of the unknown is zero has to be treated first.

**Mirella.** The second rule is for the lamps. The margin between the light provided and the light required by the plants, during the day, was written as $x^2-kx+4$, where $x$ is a quantity linked to the hour and $k$ a parameter of the variety grown. The program wanted the margin to be positive for every value of $x$.

**Galeazzo.** That is $x^2-kx+4>0$ for every $x$. The coefficient of $x^2$ is positive, the parabola opens upwards, and it stays entirely above the axis when it never touches it, that is when the discriminant is negative.

**Sveva.** What is the discriminant?

**Galeazzo.** $k^2-16$. It must be negative: $k^2<16$, that is $|k|<4$, that is $-4<k<4$.

**Sveva.** And for $k=4$?

**Galeazzo.** The discriminant is zero, the trinomial becomes $(x-2)^2$, which is zero at $x=2$. The margin is positive everywhere except at one point, where it is zero. The strict requirement is not satisfied.

**Mirella.** So with a variety that had $k$ equal to 4, at a certain moment of the day the light would have been just enough, with no margin at all.

**Sveva.** Exactly. Notice that here the question is different from the usual ones: we are looking for the values of the parameter for which the inequality holds for all $x$, instead of the values of $x$ for which it holds. The answer is an interval of values of $k$.

**Galeazzo.** And if the coefficient of $x^2$ had been negative?

**Sveva.** Then the parabola would open downwards, and sooner or later it would go below the axis: no value of the parameter would make the margin positive everywhere. The sign of the leading coefficient is looked at before the discriminant.

**Mirella.** The last rule is the strangest. It concerns the ratio of two flows of water, and says: $\dfrac{x-a}{x-2}\ge0$.

**Galeazzo.** The denominator forbids $x=2$ in any case. The numerator is zero at $x=a$. The solution depends on where $a$ lies relative to 2.

**Sveva.** Go through the cases.

**Galeazzo.** If $a<2$, the zeros in order are $a$ and 2: the quotient is positive before $a$, negative between $a$ and 2, positive after 2. With equality allowed at $a$ and forbidden at 2, the solution is $(-\infty;a]\cup(2;+\infty)$. If $a>2$, the order is swapped: $(-\infty;2)\cup[a;+\infty)$.

**Sveva.** And if $a=2$?

**Galeazzo.** The quotient becomes $(x-2)/(x-2)$, which equals 1 where it exists. The inequality is true for every $x$ except 2: the solution is $(-\infty;2)\cup(2;+\infty)$.

**Mirella.** Here too the special case changes everything.

**Sveva.** And here too the forbidden point stays forbidden, even when the quotient can be simplified. It is the same principle as in the first rule: the values of the parameter that make two special points coincide, or make a coefficient zero, have to be treated separately.

## [tit] A check with the graph {#grafico}

Back at the colony, Galeazzo draws the graphs of the three cases of the last rule. For $a=0$, the graph of $y=x/(x-2)$ cuts the horizontal axis at the origin and has a vertical asymptote at $x=2$: it is above the axis before 0 and after 2, below between the two. For $a=4$ the crossing point moves to the right of the asymptote, and the zone below the axis becomes the interval between 2 and 4. For $a=2$ the graph is the horizontal line $y=1$ with a hole at $x=2$, always above the axis where it exists.

Sveva points out that, as $a$ varies, the zero of the numerator slides along the axis and crosses the asymptote. The special case $a=2$ is the moment in which the zero and the forbidden point coincide, and the negative zone shrinks to nothing. A graph that moves with the parameter makes visible why the discussion has three cases.

**Galeazzo.** Is there a way to check the discussion without redoing all the calculations?

**Sveva.** Choose one value of the parameter for each case and solve the inequality with that number, as if it were an exercise without letters. If the results match the formulas of the discussion, the discussion is probably right. It is the test number, applied to the parameter instead of the unknown.

## What remains {#bilancio}

An inequality with a parameter is a family of inequalities, and its discussion lists how the solution set changes as the parameter varies. The case in which the coefficient of the unknown is zero, or in which two special points coincide, is treated first. A different question asks for which values of the parameter the inequality holds for every $x$: for a trinomial the answer comes from the sign of the leading coefficient and from the discriminant. Mirella copies the three rules into her notebook, with the discussions beside them, for the program of the Domus vitreae Liva.

## Check questions {#controllo}

::: esercizio [blocco] A parameter and a coefficient [avanzato]
Discuss the inequality $(k+3)\,x>k+3$ as $k$ varies.
>>> soluzione
For $k>-3$ the coefficient is positive and we obtain $x>1$. For $k<-3$ it is negative, the direction is reversed and we obtain $x<1$. For $k=-3$ the inequality becomes $0>0$, false for every $x$: the solution set is empty.
:::

::: esercizio [blocco] Always positive [avanzato]
For which values of $m$ is the trinomial $x^2+mx+9$ positive for every $x$? And for which is it positive or zero for every $x$?
>>> soluzione
The coefficient of $x^2$ is positive. The discriminant is $m^2-36$: negative for $-6<m<6$, and then the trinomial is always positive. For $m=\pm6$ the discriminant is zero and the trinomial is a square, positive or zero everywhere. So “positive or zero for every $x$” holds for $-6\le m\le6$.
:::

::: esercizio [blocco] The quotient with a parameter [avanzato]
Solve $\dfrac{x-a}{x+1}<0$ in the cases $a=3$, $a=-1$ and $a=-4$.
>>> soluzione
With $a=3$ the quotient is negative between $-1$ and 3: $(-1;3)$. With $a=-1$ the quotient equals 1 where it exists, and the inequality has no solutions. With $a=-4$ the quotient is negative between $-4$ and $-1$: $(-4;-1)$.
:::
