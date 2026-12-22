---
id: m04
titolo: Two paths and a descent
sottotitolo: [sottotitolo] Guided analogy among the rock pinnacles protected by a harder cap, where two different paths lead to the same terrace and the colony’s rule imposes a single way down, to see squaring as an operation that blurs two starting points and the square root as a return that always chooses the same road
tipo: analogia
livello: base
minuti: 25
luogo: raro:camini
concetti: square root and nth root; even index and odd index; root of a square and absolute value; radical equations and extraneous solutions
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraph “Even index and odd index”; unit “Radicals” of the guided path
---
## [tit] The terrace of the chimneys {#terrazza}

The Obelisci Ulos are thirteen pinnacles of soft rock, up to eighteen metres high, each protected by a cap of harder rock. Where the cap holds, the column stays standing; where it falls, the column wears away quickly. Among the pinnacles rises a natural terrace from which the whole canyon can be seen, and the colonists of {{colonia}} are glad to climb up to it on visiting days. Two paths lead to the terrace: one goes up the eastern slope, the other the western, and they start from points at the same distance from the centre of the valley, one to the east and one to the west. For the way down, the colony’s regulations impose a single path, the eastern one, which is better equipped.

Elena Castagnola takes the class there, and Nora Buscaglia is the first to notice that the rules for the paths resemble a rule of mathematics.

## [tit] Where the analogy works {#funziona}

Let us number the starting points by their position relative to the centre of the valley: the eastern point with a positive number, for example $+3$, the western one with its opposite, $-3$. Going up to the terrace is like squaring: from $+3$ and from $-3$ we arrive at the same point, $9$, because $3^2=(-3)^2=9$. Someone standing on the terrace cannot know which path a companion came up, just as from the number 9 we cannot go back to the sign of the number that produced it.

Going down the compulsory path is like taking the square root: from terrace 9 we always return to the eastern point, $+3$. The symbol $\sqrt9$ denotes the non-negative value, 3, by convention, because an operation must give a single result. Those who had come up from the west, starting at $-3$, go down to the east: the round trip does not take them back to where they started. This is exactly what the identity says
$$\sqrt{x^2}=|x|:$$
for $x=-3$ we go up to 9 and come down to 3, that is to the absolute value of $-3$.

The analogy also explains the solutions of the equation $x^2=9$. The question is “from which points might someone have come up?”, which is different from “where does the compulsory descent lead?”, and the answer includes both paths: $x=3$ or $x=-3$. The equation answers the first question, the root symbol the second.

The extraneous solutions of radical equations have their picture too. Solving $\sqrt{x+2}=x$ by squaring is equivalent to going up to the terrace: two different starting points arrive there together, the right one and the one that would have come up the other slope. Coming back down by the rule, we notice that one of the two points is incompatible with the compulsory path. For this reason, after squaring, we must always check.

## [tit] Where the analogy stops working {#limiti}

Elena asks the class to look for the weak points.

The first concerns odd indices. Cubing keeps the starting points separate: $2^3=8$ and $(-2)^3=-8$ lead to different terraces. Every number has a single cube and every terrace a single path up, and the cube root always comes down at the right point: $\sqrt[3]{x^3}=x$ for every $x$. For roots of odd index the picture of the two paths is no longer needed, because the paths never meet.

The second concerns the unreachable terraces. In the canyon every terrace has at least one path; among numbers, negative values are not squares of any real number, and so a “terrace” such as $-4$ has no paths. The root $\sqrt{-4}$ does not exist among the reals, and the analogy, which always presupposes a way down, is silent on this case.

The third concerns zero. A single path leads to zero, because $0$ and $-0$ coincide. In the canyon there is no terrace with a single access hidden between two slopes; among numbers there is, and it is the only case in which the equation $x^2=a$ has a single solution.

The fourth concerns sums. Two successive climbs add up: going up 3 metres and then another 4 takes us to 7 metres. Roots behave differently: $\sqrt{9+16}=5$, while $\sqrt9+\sqrt{16}=7$. The analogy of the paths describes one operation at a time, and is silent on how roots combine. This is why we need the properties of the product and of the quotient, which hold, and the awareness that for the sum no similar property holds.

## [tit] A second picture: the folded line {#retta}

Agata Morosini, who has followed the class up to the terrace, suggests another picture, taken from her work with sheets of glass. Imagine the number line drawn on a strip of transparent film. Squaring resembles folding the strip at zero, bringing the negative half over the positive one: $-3$ ends up over $+3$, $-1.5$ over $+1.5$, and every point of the folded part overlaps its opposite. After the fold the strip shows only the positive or zero numbers, each of them covered twice, except zero, which lies on the fold line and is covered only once.

Taking the square root, in this picture, means reading the position on the folded strip, that is on the positive half. Someone who asks where a point comes from receives two opposite numbers in answer, those that the fold has placed over each other; someone who uses the root symbol receives one, the one that already lies on the half left in view. With a single gesture the fold explains the absolute value, the two solutions of $x^2=9$ and the special case of zero, which the picture of the paths had left open.

The fold has its limits too: it is good at signs and poor at distances, because the true square function stretches the line unevenly, compressing the numbers between 0 and 1 and expanding those greater than 1. No analogy carries with it all the properties of the object it illustrates, and this is why it is useful to have more than one.

## What remains {#bilancio}

The picture of the two paths reminds us that squaring takes opposite numbers to the same point, that the square root by convention chooses the non-negative return, that the root of a square is the absolute value, that an equation with a square asks for all the possible starting points and that, after squaring, we must check which starting point is compatible with the compulsory return. The picture gives way for odd indices, where the paths never meet, for negative radicands, which have no paths, for zero and for sums. On the way back, the class goes down the eastern path, as the regulations prescribe.

## Check questions {#controllo}

::: esercizio [blocco] There and back [base]
Using the picture of the paths, explain why $\sqrt{(-7)^2}=7$ and why $\sqrt[3]{(-7)^3}=-7$.
>>> soluzione
With the square, $-7$ goes up to terrace 49 together with $+7$, and the compulsory descent leads back to $+7$: the result is the absolute value. With the cube, $-7$ goes up to a terrace of its own, $-343$, which has a single path, and the cube root comes down to $-7$ again. Writing $\sqrt{(-7)^2}=-7$ means forgetting that a square root is never negative.
:::

::: esercizio [blocco] All the starting points [base]
Solve $x^2=16$ and work out $\sqrt{16}$. Why are the two answers different?
>>> soluzione
The equation has two solutions, $x=4$ and $x=-4$: they are the two starting points that arrive at terrace 16. The symbol $\sqrt{16}$ equals only 4: it is the compulsory descent. The equation asks from where we can arrive; the symbol asks where we end up when we go down by the rule.
:::

::: esercizio [blocco] A single starting point [base]
For which values of $a$ does the equation $x^2=a$ have two solutions, only one or none?
>>> soluzione
Two opposite solutions, $\pm\sqrt a$, if $a>0$; only one, $x=0$, if $a=0$; no real solution if $a<0$, because no real square is negative. In the picture of the paths, the positive terraces have two accesses, terrace zero only one, the negative ones none.
:::
