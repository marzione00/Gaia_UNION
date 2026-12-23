---
id: m08
titolo: The quick rules of the Isten outpost
sottotitolo: On the wall of an abandoned outpost, a laminated sheet with six quick rules for equations, all wrong in some case; equal signs at the ends, a change of sign taken for uniqueness, a discontinuous function, a small residual mistaken for a small error, a sign calculated with too few digits and a solution checked in the wrong equation
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: existence of a root; uniqueness and strict monotonicity; continuity as a hypothesis; residual; error on the root; sign computed with rounded values; checking in the original equations
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Existence and uniqueness are distinct results”, “Bisection: an interval that certifies the answer” and “From the exact solution to the controlled error”, and worked exercises B.01, B.03 and B.06; the sheet and its rules are invented
---
## The sheet on the wall {#foglio}

At the Excubitorium Isten the staff worked until twenty-three years ago, when a flare of the star struck the ground with charged particles and the colony {{colonia}} called everyone back. The planet has no magnetic field able to deflect them. Baldassarre Spadoni returns to the outpost to recover two spectrometers, and Nerina Orlandini accompanies him with some students. In the main module, next to the console, there is a laminated sheet entitled “Quick rules for equations”, written by someone on the staff. It contains six rules. Nerina asks the students to find, for each, a case in which it is wrong.

## First rule: equal signs, no roots {#uguali}

The rule says: “If $f(a)$ and $f(b)$ have the same sign, there are no roots in $[a;b]$”. Iacopo Testoni takes $f(x)=x^2-3x+2.1$ on $[0;3]$. At the ends $f(0)=2.1$ and $f(3)=2.1$, both positive, and yet the roots are two, about 1.113 and 1.887. Even a table with step 1 hides them: $f(1)=0.1$ and $f(2)=0.1$. With step 0.5 there appears $f(1.5)=-0.15$, and the changes of sign become two.

The intermediate zero theorem speaks in one direction only. A change of sign guarantees a root, and its absence leaves all the possibilities open: no roots, two, four, or a root at which the function touches zero without crossing it, like $(x-1)^2$ at $x=1$.

## Second rule: a change of sign, a root {#una}

The rule says: “If $f(a)$ and $f(b)$ have opposite signs, in $[a;b]$ there is one root”. The word “one” is ambiguous, and the student who read it as “only one” is wrong. For $f(x)=(x-1)(x-2)(x-3)$ on $[0;4]$ we have $f(0)=-6$ and $f(4)=6$, and the roots are three. The intermediate zero theorem guarantees at least one root. To exclude others a different piece of information is needed, for example the strict monotonicity of the function on the interval, proved with a separate argument.

## Third rule: it changes sign, so it passes through zero {#continuita}

The rule says: “A function that changes sign between two points vanishes in between”. The hypothesis of continuity is missing. Iacopo takes $f(x)=(x+1)/(x-2)$ on $[0;3]$: $f(0)=-0.5$ and $f(3)=4$. The only zero of the function is $-1$, outside the interval, and at $x=2$ the function is not defined. Applying bisection we obtain $f(1.5)=-5$, then $f(2.25)=13$, then $f(1.875)=-23$: the intervals close in around 2 and the values of $f$ grow instead of decreasing. It is the signal that the procedure is chasing a point at which the function jumps, and no zero.

Nerina adds that the same thing happens when an equation has a denominator that vanishes inside the interval. Before looking for the changes of sign it is convenient to write the domain and split the interval at the excluded points.

## Fourth rule: small residual, good answer {#residuo}

The rule says: “If $|f(x)|$ is less than a millionth, $x$ is the root with six exact figures”. For $f(x)=(x-1)^3$ the number $x=1.01$ gives $f(x)=0.000001$, a millionth, and yet it is 0.01 away from the root. The function is flat near the root and very small values correspond to large distances. Conversely, for $f(x)=1000\,(x-1)$, the number $x=1.0001$ gives a residual of 0.1, large, and is a mere ten-thousandth away from the root.

The residual measures how well the equation is satisfied; the error measures how far $x$ is from the root. To pass from one to the other we need to know how steep the function is near the root. The bisection interval gives instead a guarantee on the position, which is almost always the one that matters.

## Fifth rule: the sign can be seen by eye {#arrotondamento}

The rule says: “To decide the sign of $f(m)$ three decimal digits are enough”. For $f(x)=x^3-x-1$ and $m=1.3247$ the cube is $2.3246234\dots$ and the exact value of $f(m)$ is about $-0.0000766$, negative. Those who round the cube to 2.325 obtain $2.325-1.3247-1=0.0003$, positive, and keep the wrong half. Near the root $f(m)$ is small by definition, and the rounding can exceed it. The digits necessary depend on how close $f(m)$ is to zero, and an uncertain sign must be recalculated with more digits.

## Sixth rule: checking in the last equation {#controllo-finale}

The rule says: “Once the solution has been found, it is enough to substitute it in the last equation written”. Iacopo solves $\sqrt{x+3}=x-3$ by squaring: $x+3=x^2-6x+9$, that is, $x^2-7x+6=0$, with solutions 1 and 6. Both satisfy the last equation. In the original equation, $x=6$ gives $\sqrt9=3$ and $6-3=3$, while $x=1$ gives $\sqrt4=2$ and $1-3=-2$: it is an extraneous solution, which appeared with the squaring. A bisection applied to $x^2-7x+6$ on $[0;3]$ would find with great precision precisely 1, the wrong number.

The check must be made in the original equations, all of them, and with approximate values the check is a comparison between two close numbers, with the same attention to rounding as in the fifth rule.

## Why the rules seemed right {#origine}

Nerina asks the students not to mock the author of the sheet, because each rule is true in a frequent case. The first holds for monotonic functions, which with equal signs at the ends really do not vanish. The second holds when the function is strictly increasing or decreasing. The third holds for polynomials and for all continuous functions. The fourth holds when the function near the root has a slope close to 1, because then residual and error have the same size. The fifth holds far from the root, where $f(m)$ is large. The sixth holds when every step transforms the equation into an equivalent one, such as adding the same number to both sides or multiplying them by a number different from zero.

Whoever wrote the sheet, Nerina concludes, had seen every rule work many times. The rules go wrong where an unspoken hypothesis fails: monotonicity, continuity, a reasonable slope, enough digits, reversible steps. The corrected sheet writes them all down.

## The sheet put to the test {#prova}

To test the corrected sheet Nerina proposes a new equation: $x^3-3x+1=0$ on $[0;2]$. At the ends $f(0)=1$ and $f(2)=3$, both positive: the old first rule would have closed the question. The corrected sheet asks for a table. With step 0.5 the students find $f(0.5)=-0.375$, $f(1)=-1$, $f(1.5)=-0.125$: the changes of sign are two, in $(0;0.5)$ and in $(1.5;2)$. The value at 1.5 is small, and Iacopo recalculates it with all the digits before trusting the sign, as the corrected fifth rule asks.

Two roots in $[0;2]$, then, about 0.347 and 1.532. A third-degree polynomial has at most three, and the third change of sign is found outside the interval, between $-2$ and $-1$, where $f(-2)=-1$ and $f(-1)=3$. For uniqueness in each stretch a proof of monotonicity would be needed; here the count is enough, because three changes of sign for a third-degree polynomial exhaust the possible roots.

## The corrected sheet {#corretto}

The students rewrite the sheet. A change of sign of a continuous function guarantees at least one root; equal signs at the ends leave every possibility open. Uniqueness requires a separate argument, such as strict monotonicity. Continuity must be checked, and the excluded points split the interval. A small residual is different from a small error. Signs near the root must be calculated with enough digits. Solutions are checked in the original equations. Baldassarre takes down the old sheet and carries it to the colony together with the spectrometers.

## Check questions {#controllo}

::: esercizio Equal signs and two roots [base]
Find a function with $f(0)>0$ and $f(4)>0$ that has two roots in $[0;4]$.
>>> soluzione
For example $f(x)=(x-1)(x-3)$: $f(0)=3$, $f(4)=3$, roots 1 and 3.
:::

::: esercizio The hidden jump [base]
The function $f(x)=1/(x-1)$ changes sign between 0 and 2. Does it have a zero in that interval? Which hypothesis is missing?
>>> soluzione
No zero: $1/(x-1)$ never vanishes. Continuity is missing, because the function is not defined at $x=1$.
:::

::: esercizio The extraneous solution [base]
Solve $\sqrt{x}=x-2$ by squaring and check the solutions in the original equation.
>>> soluzione
$x=x^2-4x+4$, that is, $x^2-5x+4=0$, with solutions 1 and 4. For $x=4$: $2=2$, it holds. For $x=1$: $1$ against $-1$, an extraneous solution.
:::

::: esercizio Three changes of sign [base]
Tabulate $x^3-3x+1$ at the integers from $-2$ to $2$ and indicate the intervals that contain the three roots.
>>> soluzione
Values: $f(-2)=-1$, $f(-1)=3$, $f(0)=1$, $f(1)=-1$, $f(2)=3$. Changes of sign in $(-2;-1)$, $(0;1)$ and $(1;2)$: three roots, all those possible for a third-degree polynomial.
:::
