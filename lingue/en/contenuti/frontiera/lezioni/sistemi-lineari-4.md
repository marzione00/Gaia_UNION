---
unit: sistemi-lineari-4
titolo: Networks, balancing of reactions, interpolation
sottotitolo: From the problem to the system, and from the system to the answer
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Flows in a road network
In a neighbourhood four crossroads are linked in a ring by one-way streets. Sensors count the cars entering and leaving the neighbourhood at rush hour: $400$ enter at the first crossroads, $250$ leave at the second, $300$ enter at the third, $450$ leave at the fourth. The four inner streets have no sensors. How many cars travel along them in one hour?
:::

The law governing traffic is simple: at a crossroads no car vanishes and none appears, so as many arrive as depart. Each crossroads supplies an equation, each inner street is an unknown. Four equations, four unknowns: everything seems in order, and the answer holds a surprise.

## The idea in words {#idea}

::: idea One balance for every node
Many linear systems come from a balance. At every point of a network, in every reaction, in every exchange there is a quantity that is conserved, and the sentence “what goes in equals what comes out” becomes a row. The hard work is choosing the unknowns and writing one balance at a time; the solution is left to elimination.
:::

It resembles the bookkeeping of a family with several bank accounts. For each account we write how much came in and how much went out; an internal transfer appears twice, as an outflow on one side and an inflow on the other. If the totals agree, the missing movements can be reconstructed.

The analogy has two limits.

- A bank statement tells everything. In a network with few sensors the balances may leave some flow undetermined, and one more measurement is needed.
- In an account the amounts come with a written sign. In a network the direction must be chosen first, and a negative result means that the actual flow runs the other way.

## The guided experiment {#esperimento}

Let $x_1$ be the cars between the first and second crossroads, $x_2$ between the second and third, $x_3$ between the third and fourth, $x_4$ between the fourth and first. The balances are $x_1-x_4=400$, $x_1-x_2=250$, $x_3-x_2=300$, $x_3-x_4=450$. In the lab the numbers are divided by $50$.

::: previsione Dependent balances in a network
How many solutions will the system of the four crossroads have?
( ) One, because there are four equations and four unknowns.
(x) Infinitely many: the balances leave one flow free.
( ) None, because the counters disagree.
( ) It depends on the number of lanes.
>>> esito
Adding the four balances with the right signs, each inner street appears once as an inflow and once as an outflow, and cancels: what remains is $400+300-250-450=0$, that is “as much enters the neighbourhood as leaves it”. One equation is therefore a consequence of the other three. The flow that stays free is that of whoever drives round the block: adding ten cars that travel the whole ring, every balance stays even.
:::

::: laboratorio gauss
{"matrice":[[1,0,0,-1,8],[1,-1,0,0,5],[0,-1,1,0,6],[0,0,1,-1,9]]}
---
Press “To the end”. The fourth row becomes all zeros and the fourth column has no pivot. Read the other three rows: each ties one street to the street $x_4$.
:::

Multiplying by $50$ again we find $x_1=x_4+400$, $x_2=x_4+150$, $x_3=x_4+450$. A single sensor, on any street, is enough to know the other three. Knowing also that flows are positive, we can already conclude that at least $450$ cars travel along the third street: even an incomplete solution can give certain information.

## The formalism {#formalismo}

::: definizione Node law
In a network at steady state, at every node the sum of the incoming flows equals the sum of the outgoing flows. With $n$ nodes and $m$ links we obtain a system of $n$ equations in $m$ unknowns, whose coefficients are $1$, $-1$ and $0$.
:::

The same law holds for water in pipes, for goods between warehouses and for electric current, where it bears the name of Kirchhoff.

::: lettura The balance of a crossroads
{"w":412,"h":246,"items":[{"t":"arrow","p":[116,66,296,66],"c":"force","parte":"u"},{"t":"text","p":[206.0,56.0],"s":"x₁","size":18,"i":true,"c":"force","parte":"u"},{"t":"arrow","p":[316,86,316,186],"c":"ax"},{"t":"text","p":[336.0,141.0],"s":"x₂","size":18,"i":true,"c":"ax"},{"t":"arrow","p":[296,206,116,206],"c":"ax"},{"t":"text","p":[206.0,228.0],"s":"x₃","size":18,"i":true,"c":"ax"},{"t":"arrow","p":[96,186,96,86],"c":"force2","parte":"e"},{"t":"text","p":[76.0,141.0],"s":"x₄","size":18,"i":true,"c":"force2","parte":"e"},{"t":"arrow","p":[28,66,76,66],"c":"force3","w":2.6,"parte":"s"},{"t":"text","p":[54.0,55],"s":"400","size":15,"c":"force3","parte":"s"},{"t":"arrow","p":[336,66,384,66],"c":"muted","w":2.6},{"t":"text","p":[358.0,55],"s":"250","size":15,"c":"ax"},{"t":"arrow","p":[384,206,336,206],"c":"muted","w":2.6},{"t":"text","p":[358.0,195],"s":"300","size":15,"c":"ax"},{"t":"arrow","p":[76,206,28,206],"c":"muted","w":2.6},{"t":"text","p":[54.0,195],"s":"450","size":15,"c":"ax"},{"t":"circle","p":[96,66,17],"c":"body"},{"t":"text","p":[96,72],"s":"1","size":16,"c":"ax"},{"t":"circle","p":[316,66,17],"c":"body"},{"t":"text","p":[316,72],"s":"2","size":16,"c":"ax"},{"t":"circle","p":[316,206,17],"c":"body"},{"t":"text","p":[316,212],"s":"3","size":16,"c":"ax"},{"t":"circle","p":[96,206,17],"c":"body"},{"t":"text","p":[96,212],"s":"4","size":16,"c":"ax"},{"t":"poly","pts":[[156,102],[256,102],[256,170],[156,170],[156,116]],"c":"accent","dash":true,"w":2.2,"parte":"g"},{"t":"text","p":[206,141],"s":"loop","size":15,"c":"accent","parte":"g"}]}
---
$$\parte{e}{x_4}+\parte{s}{400}=\parte{u}{x_1}$$

[e] $x_4$ : the cars reaching the first crossroads from the inner street
[s] $400$ : the cars entering from outside, counted by the sensor
[u] $x_1$ : the cars leaving the crossroads towards the second
[g] loop : the flow that travels the whole ring and escapes every balance
:::

Other problems lead to the same type of system by different routes. The table gathers the three we shall use.

| Problem | Unknowns | One row says |
|---|---|---|
| network | the flows in the links | at a node as much enters as leaves |
| chemical reaction | the coefficients of the substances | the atoms of an element are the same before and after |
| curve through given points | the coefficients of the polynomial | the curve passes through one point |

In the third case we look for a polynomial $p(x)=c_0+c_1x+\dots+c_nx^n$ that takes given values at $n+1$ points. It looks like a problem of a different nature, because $x$ appears raised to powers. The unknowns, however, are the coefficients $c_0,\dots,c_n$, and with respect to them each condition $p(x_i)=y_i$ is linear:

$$\begin{pmatrix}1&x_0&\cdots&x_0^n\\1&x_1&\cdots&x_1^n\\\vdots&&&\vdots\\1&x_n&\cdots&x_n^n\end{pmatrix}\begin{pmatrix}c_0\\c_1\\\vdots\\c_n\end{pmatrix}=\begin{pmatrix}y_0\\y_1\\\vdots\\y_n\end{pmatrix}.$$

Recognising which quantities are unknown is often the decisive step: a problem can be complicated in its data and linear in what we are looking for.

## The proofs {#dimostrazione}

::: legge Uniqueness of the interpolating polynomial
Given $n+1$ points with all different x-coordinates, there is one and only one polynomial of degree at most $n$ passing through all of them.
:::

**Proof.** The system has $n+1$ equations and $n+1$ unknowns. Consider the associated homogeneous system: it asks for a polynomial of degree at most $n$ that equals zero at $n+1$ different points. A non-zero polynomial of degree at most $n$ has at most $n$ roots, so the only solution is the zero polynomial.

The homogeneous system thus has no free parameters, and the rank of the matrix is $n+1$, the number of rows. With a pivot in every row the column of constant terms has no pivot, and the system has a solution, a unique one, for any choice of the y-coordinates. $\square$

The argument is instructive because it avoids any calculation on the matrix: knowing how many roots a polynomial can have tells how many solutions the system has.

## Worked examples {#esempi}

::: esempio Balancing the combustion of propane
Find the smallest whole coefficients of $a\,\mathrm{C_3H_8}+b\,\mathrm{O_2}\to c\,\mathrm{CO_2}+d\,\mathrm{H_2O}$.

**One row per element.** Carbon: $3a=c$. Hydrogen: $8a=2d$. Oxygen: $2b=2c+d$. Three homogeneous equations in four unknowns: at least one parameter stays free, as it should, since a reaction can also be written with all coefficients doubled.

**The solution.** With $a=t$: $c=3t$, $d=4t$, $2b=6t+4t$, so $b=5t$.

**The choice.** With $t=1$ we have $\mathrm{C_3H_8}+5\,\mathrm{O_2}\to 3\,\mathrm{CO_2}+4\,\mathrm{H_2O}$. Ten oxygen atoms on the left, $6+4$ on the right.
:::

::: esempio Parabola through three points
Find $p(x)=c_0+c_1x+c_2x^2$ through $(1,2)$, $(2,3)$ and $(4,11)$.

**The system.** One row per point:

$$\left(\begin{array}{rrr|r}1&1&1&2\\1&2&4&3\\1&4&16&11\end{array}\right).$$

**The moves.** Subtracting the first row from the others gives $(0,1,3\mid 1)$ and $(0,3,15\mid 9)$. Then $R_3\leftarrow R_3-3R_2$ gives $(0,0,6\mid 6)$.

**Backwards.** $c_2=1$, $c_1=1-3=-2$, $c_0=2+2-1=3$. The parabola is $p(x)=x^2-2x+3$, and indeed $p(4)=16-8+3=11$.
:::

::: esempio Two-loop circuit
A $10$ volt battery feeds a $2$ ohm resistor, after which the current $I_1$ splits into $I_2$, through $4$ ohms, and $I_3$, through $4$ ohms. Find the currents.

**The equations.** The node gives $I_1=I_2+I_3$. Along the first loop the drops add up to $10$: $2I_1+4I_2=10$. Along the second, $4I_2-4I_3=0$.

**The solution.** From the last $I_2=I_3$, so $I_1=2I_2$ and $4I_2+4I_2=10$. The currents are $I_2=I_3=1.25$ and $I_1=2.5$ amperes.
:::

## Common mistakes {#errori}

::: errore Link direction changed during the computation
The direction of every link is fixed at the start and holds in all the balances. If a street is positive when it leaves one crossroads, it enters the next. Deciding the sign each time according to what seems plausible produces an inconsistent system. A wrong direction, as long as it is kept the same throughout, is harmless: the result comes out negative and gives its own warning.
:::

::: errore Indeterminate system discarded
In real problems a free parameter is information. In the neighbourhood it says that another sensor is needed; in the reaction, that only the proportion among the coefficients matters.
:::

::: errore Result without a physical check
A flow of $-30$ cars on a one-way street, $2.5$ molecules or a negative quantity of metal are solutions of the system and wrong answers to the problem. The equations ignore the constraints nobody wrote down.
:::

## Exercises {#esercizi}

::: esercizio Network with an additional sensor [base]
In the neighbourhood of the problem a sensor counts $120$ cars an hour on street $x_4$. Find the other three flows.
>>> soluzione
**The relations.** $x_1=x_4+400$, $x_2=x_4+150$, $x_3=x_4+450$.
---
**The values.** $x_1=520$, $x_2=270$, $x_3=570$.
---
**A check.** At the third crossroads $270+300=570$ cars arrive, as many as depart.
:::

::: esercizio Composition of an alloy [base]
We have two alloys, one with $60\%$ copper and one with $85\%$. How many grams of each are needed for $500$ grams of a $70\%$ alloy?
>>> soluzione
**The system.** $x+y=500$ and $0.60x+0.85y=350$.
---
**The elimination.** Subtracting $0.60$ times the first: $0.25y=50$, so $y=200$ and $x=300$.
---
**The check.** $180+170=350$ grams of copper, $70\%$ of $500$.
:::

::: esercizio Oxidation of iron [medio]
Balance $a\,\mathrm{Fe}+b\,\mathrm{O_2}\to c\,\mathrm{Fe_2O_3}$.
>>> soluzione
**The rows.** Iron: $a=2c$. Oxygen: $2b=3c$.
---
**The parameter.** With $c=t$: $a=2t$ and $b=\tfrac32t$.
---
**Whole numbers.** The smallest $t$ that removes the fraction is $2$: $4\,\mathrm{Fe}+3\,\mathrm{O_2}\to 2\,\mathrm{Fe_2O_3}$.
:::

::: esercizio Cubic Hermite interpolation [medio]
Find the polynomial $p(x)=c_0+c_1x+c_2x^2+c_3x^3$ with $p(0)=1$, $p'(0)=0$, $p(1)=0$, $p'(1)=0$, used to join two pieces of a curve.
>>> soluzione
**At zero.** $c_0=1$ and $c_1=0$.
---
**At one.** $1+c_2+c_3=0$ and, from the derivative, $2c_2+3c_3=0$.
---
**The elimination.** Subtracting twice the first from the second: $c_3-2=0$, so $c_3=2$ and $c_2=-3$. The polynomial is $2x^3-3x^2+1$.
---
**The reading.** Conditions on the derivative too are linear in the coefficients: this is what makes the curves used in computer drawing tractable.
:::

::: esercizio Redundant measurements [avanzato]
In the neighbourhood the counters now read $450$ cars leaving the fourth crossroads and $260$ the second, while $400$ and $300$ still enter. What does the system say? Where can the inconsistency come from?
>>> soluzione
**The sum of the balances.** $700$ cars enter and $710$ leave. Adding the four equations the inner streets cancel and what remains is $700=710$.
---
**The verdict.** In the augmented matrix a pivot appears in the column of constant terms: the system is impossible.
---
**The origin.** The model assumes that no car stays parked in the neighbourhood and that the sensors are exact. Ten cars leaving a car park, or an inaccurate counter, violate one of the two assumptions.
---
**What to do.** With imprecise measurements one looks for the flows that respect the balances “as closely as possible”: this is the problem of [least squares](unit:ortogonalita-e-minimi-quadrati-1).
:::

## Did you get it? {#domande}

::: domanda Dependence of balances in a closed network
In a closed network every link goes from one node to another. Why are the node equations always dependent?
(x) Because every link appears once with $+1$ and once with $-1$, and the sum of all the rows is zero. | What leaves one node enters another: adding over all the nodes the inner flows cancel.
( ) Because the flows are all positive. | The sign of the flows concerns the solutions. The dependence is already visible in the coefficients.
( ) Because there are as many nodes as links. | The sum of the rows is zero for any number of nodes and links.
:::

::: domanda Linearity in the coefficients
We look for $A$ and $B$ such that $A\sin t+B\cos t$ takes two given values at two given instants. Is the system linear?
( ) Never, because sine and cosine are curved functions. | The instants are given, so $\sin t$ and $\cos t$ are numbers: they play the part of coefficients.
(x) Yes, because the unknowns $A$ and $B$ appear to the first degree. | Linearity is judged with respect to what we are looking for. The data may enter in as complicated a way as we like.
( ) Only if the two instants are the same. | With equal instants the two rows would be the same, and a single equation would remain.
:::

::: domanda Overdetermined interpolation
We want a parabola through five points chosen at random. What should we expect?
( ) Infinitely many parabolas. | The unknowns are three and the conditions five: there are plenty of conditions and no freedom.
( ) One parabola, because there is always one through different points. | This holds for three points with different x-coordinates. Each additional point adds a row that usually contradicts the others.
(x) None, barring coincidences. | The system has five rows and three columns: the two extra rows reduce to zero only if the points already lie on a parabola.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- One balance for every node, every element, every point: each is a row.
- Linearity is judged with respect to the unknowns.
- A free parameter signals a missing measurement or an arbitrary scale.
- An impossible system signals a violated assumption or an imprecise datum.
- The solution of the system must be compared with the constraints of the problem.
:::

**Before this lesson**: [The Gaussian elimination algorithm](unit:sistemi-lineari-3).

**After this lesson**: [Orthogonal projection](unit:ortogonalita-e-minimi-quadrati-1), for systems with too many equations, and the station on [matrices and determinants](unit:matrici-e-determinanti-1).

**Further reading**: G. Strang, *Introduction to Applied Mathematics*, on networks and equilibrium equations; for reactions, the chemistry units of the first galaxy.
