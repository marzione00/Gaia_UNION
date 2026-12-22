---
id: m07
titolo: Three proofs beside the Tenmo wreck
sottotitolo: [sottotitolo] Between the two halves of a crashed science ship, a check on measured distances introduces three proofs: why a negative factor reverses the direction, why squaring preserves the order among positive numbers and why one side of a triangle never exceeds the sum of the other two
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:relitto
concetti: order and direction of the inequality; transformations that keep or reverse the direction; inequalities with radicals; absolute value as distance; notable inequalities
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Order, transformations and domain”, “The absolute value measures a distance” and “Radicals: first the sign, then the square”; Euclid, Elements, book I, proposition 20
c-ve: vesc
---
## [tit] Three distances to check {#distanze}

The Naufragium Tenmo is a science ship of the same class as those still serving the system. Fifteen years ago, as it was coming down towards {{colonia}}, its braking engines failed, and the ship fell. With just {{pBar|3}} bar of air the descent depended entirely on the engines, and on impact the hull broke in two. To recover it would mean bringing it back above the planet’s escape velocity, {{ve|1}} km/s.

Vanni Brancaleoni has to position three reflectors around the sections for a survey, and Galeazzo Malaspina helps him with the rangefinder. The distances measured between the three reflectors are 120, 85 and 40 metres. Vanni checks at once that $85+40=125$ is at least 120: the three measurements can be the sides of a triangle. Galeazzo asks where that rule comes from, and Vanni promises a proof for the evening, at the colony’s school, together with two others that are used all the time with inequalities.

## [tit] First proof: the negative factor {#negativo}

**Statement.** If $a<b$ and $c<0$, then $ac>bc$.

**Proof.** From $a<b$ it follows that the difference $b-a$ is positive. The product of a positive number and a negative number is negative, so $c\,(b-a)<0$. Expanding, $cb-ca<0$, that is $ca>cb$.

The proof uses only two facts: that $a<b$ is equivalent to $b-a>0$, and the rule of signs for the product. The same road shows that with $c>0$ the direction is preserved, because then $c\,(b-a)$ is positive, and that with $c=0$ we obtain the equality $0=0$, which loses the information. Galeazzo remarks that the rule of reversal, learnt as a prescription, is a consequence of the rule of signs.

## [tit] Second proof: squaring among positive numbers {#quadrato}

**Statement.** If $0\le a<b$, then $a^2<b^2$. Conversely, if $a$ and $b$ are positive or zero and $a^2<b^2$, then $a<b$.

**Proof.** The difference of the squares factorises: $b^2-a^2=(b-a)(b+a)$. If $0\le a<b$, the first factor is positive, and so is the second, because $b>0$ and $a\ge0$. The product is positive, so $b^2>a^2$. For the converse, if $a$ and $b$ are positive or zero and $a^2<b^2$, then $(b-a)(b+a)>0$; the second factor is positive or zero, and the zero case is excluded because the product would be zero; so it is positive, and the first must be positive too: $b>a$.

The proof explains the practical rule for inequalities with radicals. Squaring is an equivalent transformation only when both sides are positive or zero; this is why, before squaring, we check the domain of the root and the sign of the other side. If the signs are different, squaring may reverse the order, as in $-3<2$ and $9>4$, and the proof no longer holds.

**Corollary.** The square root preserves the order: if $0\le a<b$, then $\sqrt a<\sqrt b$. Indeed, if we had $\sqrt a\ge\sqrt b$, squaring two positive or zero numbers we would obtain $a\ge b$, against the hypothesis.

## [tit] Third proof: the triangle inequality {#triangolare}

**Statement.** For every pair of real numbers $a$ and $b$ we have $|a+b|\le|a|+|b|$.

**Proof.** Both sides are positive or zero, so by the second proof it is enough to compare their squares. The square of the left-hand side is $(a+b)^2=a^2+2ab+b^2$. The square of the right-hand side is $(|a|+|b|)^2=a^2+2|a||b|+b^2$, because $|a|^2=a^2$. The difference is $2\,(|a||b|-ab)$, and since every number is less than or equal to its own absolute value, we have $ab\le|ab|=|a||b|$, and the difference is positive or zero. So $(a+b)^2\le(|a|+|b|)^2$, and also $|a+b|\le|a|+|b|$.

Equality holds when $ab=|ab|$, that is when $a$ and $b$ have the same sign or one of the two is zero. If they have opposite signs, when we add them a part cancels, and the absolute value of the sum is strictly less than the sum of the absolute values.

**Geometric reading.** Setting $a=x-y$ and $b=y-z$, the inequality becomes $|x-z|\le|x-y|+|y-z|$: the direct distance between two points of the line does not exceed the sum of the distances passing through a third point. In the plane the same fact holds for the distances between three points, and proposition 20 of the first book of Euclid’s Elements states it for triangles: in every triangle two sides taken together are greater than the third.

Vanni adds that the triangle inequality also holds for the distances between points in the plane and in space, and that navigation programs use it to discard impossible measurements before calculating a position. A check that costs one addition prevents a survey from being built on a wrong figure.

## [tit] A fourth proof: the absolute value as a band {#fascia}

Galeazzo asks for a proof of the rule he uses most as well, the one that turns a distance into a chain. Vanni writes it like this.

**Statement.** If $r\ge0$, then $|x|\le r$ is equivalent to $-r\le x\le r$.

**Proof.** The absolute value of $x$ is the greater of $x$ and $-x$: it is $x$ if $x\ge0$ and $-x$ if $x<0$. Saying that the greater of the two numbers $x$ and $-x$ is at most $r$ is equivalent to saying that both are, that is $x\le r$ and $-x\le r$. The second condition, multiplied by $-1$, becomes $x\ge-r$. The two conditions together form the chain $-r\le x\le r$.

Replacing $x$ with $x-c$ we obtain the form with the centre, $|x-c|\le r$ if and only if $c-r\le x\le c+r$, used in the greenhouses and in the alarms. The proof also shows why with a negative threshold the inequality is impossible: the greater of $x$ and $-x$ is always positive or zero, so it remains greater than any negative number.

## [tit] Vanni’s check {#controllo-vanni}

The third proof justifies the check made beside the wreck. Three measurements can be the distances between three points only if none exceeds the sum of the other two; it is enough to check the largest. With 120, 85 and 40 metres the check passes, because $120\le125$. If the rangefinder had given 30 instead of 40, we would have had $85+30=115<120$, and one of the measurements would certainly have been wrong. The limiting case, $120=85+35$, would correspond to three reflectors in a straight line.

The check leaves open which measurement is wrong and guarantees with certainty that at least one of them is; moreover it is free, because it takes one addition. This is why survey programs apply it automatically to every triple of distances.

## What remains {#bilancio}

The three proofs reduce the rules of inequalities to a few facts: the order is read from the sign of a difference, the sign of a product follows the rule of signs, and the difference of two squares factorises. From these facts follow the reversal of the direction for negative factors, the preservation of the order for squares and roots among positive numbers, and the triangle inequality, which gives an immediate check on every triple of distances. Before ending the lesson, Galeazzo redoes the sum with the triple of measurements of the wreck, and again finds 125, more than 120.

## Check questions {#controllo}

::: esercizio [blocco] The direction with a negative factor [avanzato]
Use the first proof to show that, if $a<b$, then $5-2a>5-2b$.
>>> soluzione
Multiplying $a<b$ by $-2$, negative, we obtain $-2a>-2b$. Adding 5 to both sides the direction is preserved: $5-2a>5-2b$. In terms of the proof, $(-2)(b-a)<0$, that is $-2b+2a<0$.
:::

::: esercizio [blocco] Squares and signs [avanzato]
Can we deduce $16<9$ from $-4<3$? Can we deduce $1<9$ from $1<3$? Explain with the second proof.
>>> soluzione
No in the first case: $-4$ is negative, the hypothesis $0\le a$ of the proof is missing, and indeed $16>9$. Yes in the second: both numbers are positive, $b^2-a^2=(3-1)(3+1)=8>0$, and so $1<9$.
:::

::: esercizio [blocco] Three measurements [avanzato]
The distances between three points measured with a rangefinder are 50, 72 and 125 metres. Are they compatible? And 50, 72 and 120?
>>> soluzione
In the first case $50+72=122<125$: the measurements are incompatible, at least one is wrong. In the second $50+72=122\ge120$, and the other checks pass too, so the measurements are compatible with a triangle.
:::
