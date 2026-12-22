---
id: m15
titolo: Three points are enough
sottotitolo: [sottotitolo] Bridge between the algebra of polynomials, computer science, cryptography and industrial design, built beside a boulder balanced on a pedestal eroded by the sand, to see how the principle that a few points determine a polynomial protects data, shares secrets and draws curves
tipo: ponte
livello: applica
minuti: 30
luogo: raro:masso
concetti: polynomials and degree; identity and checking by expansion; operations with monomials and polynomials
fonti: [fonti] Matematica di base, course book, chapter “Algebra”; I. S. Reed and G. Solomon, Polynomial Codes over Certain Finite Fields, Journal of the Society for Industrial and Applied Mathematics 8, 1960; A. Shamir, How to Share a Secret, Communications of the ACM 22, 1979; P. Bézier, Numerical Control: Mathematics and Applications, Wiley, 1972
c-wk: 306*g
---
## [tit] A boulder and a principle {#masso}

The Saxum Peler has a mass of about 306 tonnes, that is a weight of about {{wk|0}} kN on this planet, and is balanced on a pedestal that the sand-laden wind has worn away lower down, where the grains bounce more often. Lucilla Arcangeli and Ludovica Braghieri stop there during an excursion, and Lucilla draws its profile in her exercise book. To trace the curve of the pedestal she needs only a few measured points and an idea from the previous chapters: a polynomial of degree at most $n$ is determined by $n+1$ of its values. Two points determine a straight line, three points with different abscissae a parabola, four a polynomial of the third degree.

Ludovica remarks that this principle, proved with Ruffini’s theorem, is at work every day far from school exercise books: in disc players, in digital safes and in drawing programs. The bridge of this module crosses three of these territories.

## [tit] Correcting errors {#codici}

A piece of data that is transmitted or recorded gets damaged: a scratch on a disc, a radio disturbance, a stain on a printed code. In 1960 Irving Reed and Gustave Solomon, at the Lincoln Laboratory of the Massachusetts Institute of Technology, proposed a method for protecting data by means of polynomials.

The idea, in simplified form, is this. A message of $k$ numbers is used as the set of coefficients of a polynomial of degree $k-1$. Instead of transmitting the coefficients, we transmit the values of the polynomial at a number of points greater than $k$, for example $k+4$. To rebuild the polynomial any $k$ values are enough, because $k$ points determine a polynomial of degree $k-1$. If some values arrive damaged, the extra ones make it possible to notice and to correct them: the correct values all lie on the same polynomial, and the wrong ones do not. With four extra values, the method corrects up to two wrong values, even without knowing which they are.

In reality the calculations are done with a special arithmetic, on finite sets of numbers in which sums and products “go round” like the hours of a clock, so that the values do not grow without limit. The principle, however, is that of the chapters on algebra. Reed–Solomon codes have been used in compact discs, in QR codes and in many transmissions from space probes: a QR code can still be read with a part of it covered precisely thanks to them.

## [tit] An error unmasked {#esempio}

Ludovica shows a small example of error correction. The message is two numbers, 3 and 2, used as coefficients of the polynomial of the first degree $P(x)=3+2x$. Instead of transmitting 3 and 2, we transmit the values of the polynomial at five points: $P(0)=3$, $P(1)=5$, $P(2)=7$, $P(3)=9$, $P(4)=11$. During transmission a disturbance changes the fourth value, and what arrives is 3, 5, 7, 10, 11.

The receiver knows that the values must lie on a straight line, because the polynomial is of the first degree. The receiver takes any two points, for example the first two, and finds the line $3+2x$; then checks the other three and discovers that only the fourth is off it. Had the wrong point been chosen as one of the two starting ones, the line found would have contradicted at least two of the other points, and a new attempt would have revealed which point to exclude. With three values more than necessary, one error is located and corrected. Real codes use polynomials of higher degree and a different arithmetic, but the reasoning is this: the extra information makes the message verifiable, without repeating it.

## [tit] Sharing a secret {#segreti}

In 1979 the Israeli cryptographer Adi Shamir published a method for dividing a secret among several people, so that a minimum number of them is needed to rebuild it. Suppose that the code that opens the seed store of {{colonia}} has to be entrusted to five people in charge, and that any three of them are needed to open it.

We choose a polynomial of the second degree $P(x)=s+ax+bx^2$, where the constant term $s$ is the secret code and $a$, $b$ are numbers chosen at random and then forgotten. Each person in charge is given one point of the graph: one gets $P(1)$, another $P(2)$, and so on up to $P(5)$. Three people together have three points, which determine the parabola, and therefore the constant term $s=P(0)$. Two people together have only two points, and through two points pass infinitely many parabolas, with any constant term whatever: they know nothing about the code.

Ludovica gives an example with small numbers. The code is 7, and the polynomial chosen is $P(x)=7+3x+2x^2$. The five people in charge receive $P(1)=12$, $P(2)=21$, $P(3)=34$, $P(4)=51$, $P(5)=72$. Whoever has the values at 1, 2 and 3 looks for $c+ax+bx^2$ with $c+a+b=12$, $c+2a+4b=21$, $c+3a+9b=34$. Subtracting the equations in pairs we obtain $a+3b=9$ and $a+5b=13$, so $b=2$, $a=3$ and $c=7$: the code. In reality, here too, clock arithmetic is used, to prevent the values from leaking information about their size.

## [tit] Drawing curves {#bezier}

In the 1960s two engineers of the French car industry, Paul de Casteljau at Citroën and Pierre Bézier at Renault, were looking for a way to describe the curves of car bodies with numbers, so that numerically controlled machines could mill them. Independently they developed the curves that today bear Bézier’s name: polynomial curves defined by a few control points, which attract the curve without the curve necessarily passing through them. A Bézier curve with three control points is an arc of a parabola, one with four is a curve of the third degree.

Bézier curves are everywhere: the outlines of the characters in which this text is written, the paths of graphics programs, the trajectories of industrial robots. Their coefficients contain the numbers of Pascal’s triangle, because a Bézier curve of the third degree combines the four control points with the weights $(1-t)^3$, $3t(1-t)^2$, $3t^2(1-t)$ and $t^3$, that is with the terms of the expansion of $\big((1-t)+t\big)^3$. The sum of the weights is always 1, because $(1-t)+t=1$, and this guarantees that the curve stays inside the figure formed by the control points.

## [tit] The pedestal and the sand {#piedistallo}

Before setting off again, Lucilla asks Ludovica why the pedestal is narrower lower down. The answer comes from geology. The wind lifts the grains of sand only for short hops, which bring them back to the ground after a few decimetres or a few metres; most of the grains travel close to the ground, within a metre or two. It is there that the rock is ground away fastest, while the upper part of the boulder, reached only by the lightest grains, wears little. In time a stone mushroom forms, with a wide cap and a thin stem, until the stem gives way.

The profile that Lucilla has drawn in her exercise book passes through five measured points, from the ground up to the base of the boulder. By the identity principle, five points determine a polynomial of degree at most four, and Lucilla could work it out. Ludovica warns her with the lesson of the flooded outpost: a polynomial of the fourth degree would pass exactly through the five points, but between one point and the next it could draw bulges that the pedestal does not have. To describe a shape like this, she says, it is more prudent to join the points with stretches of curve of low degree, as Bézier curves do, than to use a single polynomial of high degree. The principle that protects codes and secrets becomes, in the drawing of a shape, an invitation to caution.

## What remains {#bilancio}

The principle that $n+1$ points determine a polynomial of degree at most $n$ works in three directions. Reed–Solomon codes transmit more points than necessary and use the extra ones to correct errors. Shamir’s scheme distributes points of a secret polynomial, so that only a sufficiently large group can rebuild its constant term. Bézier curves use the coefficients of Pascal’s triangle to draw smooth shapes controlled by a few points. Lucilla closes her exercise book on the profile of the pedestal, traced through five points, and wonders how much it would have changed with a sixth.

## Check questions {#controllo}

::: esercizio [blocco] The secret with two people [medio]
In Ludovica’s scheme, two people in charge with $P(1)=12$ and $P(2)=21$ try to guess the code. Show that the polynomials $7+3x+2x^2$ and $3+9x+0x^2$ both pass through their two points. What do you conclude?
>>> soluzione
The first gives $12$ and $21$, as expected. The second gives $3+9=12$ and $3+18=21$: it too passes through the two points, with constant term 3. Two points are compatible with infinitely many parabolas, and so with any code: two people together obtain no information at all. The third point is needed.
:::

::: esercizio [blocco] The Bézier weights [medio]
Check that $(1-t)^2+2t(1-t)+t^2=1$ for every $t$, and explain which special product it comes from.
>>> soluzione
Expanding: $1-2t+t^2+2t-2t^2+t^2=1$. It is the expansion of $\big((1-t)+t\big)^2$, that is of the square of a binomial with $a=1-t$ and $b=t$, whose sum is 1: the square of 1 is 1. These are the weights of a Bézier curve with three control points.
:::

::: esercizio [blocco] How many points for the secret [medio]
If the code of the store has to be rebuilt by any four people in charge out of seven, what degree must the polynomial of Shamir’s scheme have? How many points are distributed?
>>> soluzione
Four points determine a polynomial of degree at most 3, so we choose a polynomial of the third degree with the code as its constant term, and distribute seven points, one for each person. Only three people have three points, compatible with infinitely many polynomials of the third degree and so with any code.
:::
