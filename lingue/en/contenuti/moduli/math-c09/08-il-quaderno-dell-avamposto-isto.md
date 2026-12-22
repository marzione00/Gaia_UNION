---
id: m08
titolo: The notebook of the Isto outpost
sottotitolo: [sottotitolo] In the notebook of an outpost abandoned after a storm surge, six mistakes of trigonometry: the calculator in radians, a single solution where there were two, the sine of a sum split in two, a division that loses solutions, the period of a double argument and a wrong sign in the quadrant
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: radians and arc length; inverse trigonometric functions; addition formulas; trigonometric equations; sinusoids, amplitude, period and phase; related angles
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Angoli orientati e radianti”, “La circonferenza goniometrica”, “Le identità come conseguenze delle rotazioni” and “Equazioni e famiglie di soluzioni”
---
## [tit] The outpost and the storm surge {#mareggiata}

The Excubitorium Isto was abandoned seven years ago, after a storm surge had flooded the lower floors; the salt air corroded the systems, and the instruments that remained are covered by the dust of the plateau. Elisabetta Tornielli, the volcanologist of the Excubitorium Solten, recovered from the upper floor the notebook of the researchers, who were studying the waves and tides of the coast, and entrusted it to Ottavia Lanzoni.

The notebook is tidy, and contains six mistakes. Ottavia asks the class to find them, explain them and give for each one the check that would have uncovered it. Nicolò Fabbriani takes notes.

## [tit] First mistake: the calculator in radians {#radianti}

One page works out how far below the top of a cliff a wave lies: horizontal distance 50 metres, angle of depression 30 degrees, and so a difference in height of $50\tan30$. The author writes $50\cdot(-6.41)=-320$ metres, and goes on without noticing the absurdity. The calculator was set to radians, and worked out the tangent of 30 radians. The right value is $50\tan30°=50\sqrt3/3\approx28.9$ metres. The check is immediate: the tangent of an acute angle between 0 and 45 degrees lies between 0 and 1, and a difference in height that is negative, or many times greater than the distance, signals that the calculator setting is wrong.

## [tit] Second mistake: a single solution {#una-sola}

To find the instants at which the wave reaches half of its maximum amplitude, the author solves $\sin x=\tfrac12$ and writes $x=30°+k\cdot360°$. The calculator gives back a single angle, the arcsine, between $-90°$ and $90°$. On the unit circle the points with ordinate $\tfrac12$ are two, symmetric about the vertical axis, with angles $30°$ and $150°$, and the families of solutions are two: $x=30°+k\cdot360°$ or $x=150°+k\cdot360°$. The check is a drawing of the circle with the horizontal line $y=\tfrac12$, which cuts it at two points.

## [tit] Third mistake: the sine of a sum {#somma}

To add two waves out of phase the author uses $\sin(a+b)=\sin a+\sin b$. With $a=b=30°$ the formula would give $\sin60°=\tfrac12+\tfrac12=1$, while $\sin60°=\tfrac{\sqrt3}2\approx0.866$. The right formula is the addition one, $\sin(a+b)=\sin a\cos b+\cos a\sin b$, which with the same angles gives $2\cdot\tfrac12\cdot\tfrac{\sqrt3}2=\tfrac{\sqrt3}2$. The sine does not turn sums into sums, as happens with the square and the square root too. The check is a simple case: $a=b=90°$ would give $\sin180°=2$, a sine greater than 1.

## [tit] Fourth mistake: a division that loses solutions {#divisione}

The equation $\sin x\cos x=\cos x$ is simplified by dividing by $\cos x$, and the author obtains $\sin x=1$, that is $x=90°+k\cdot360°$. The division is allowed only where $\cos x\neq0$, and the angles with zero cosine have to be checked separately. Bringing everything to the left we obtain $\cos x\,(\sin x-1)=0$: a zero product requires a factor to vanish. The first factor gives $\cos x=0$, that is $x=90°+k\cdot180°$, which also includes the angles of $270°$; the second gives $\sin x=1$, already included in the first. The author has lost half of the solutions. The check is to substitute $x=270°$ into the initial equation: $(-1)\cdot0=0$, true.

## [tit] Fifth mistake: the period of a double argument {#periodo}

A secondary tidal wave is described with $\sin(2t)$, and the author states that its period is equal to $4\pi$, thinking that doubling the argument also doubles the period. Doubling the argument makes the angle run twice as fast, and the turn is completed in half the time: the period of $\sin(2t)$ is $\pi$. In general $\sin(\omega t)$ has period $2\pi/|\omega|$. The check is to follow a point: $\sin(2t)$ returns to zero while increasing for $2t=2\pi$, that is $t=\pi$.

The same mistake appears in the solutions. For $\sin2t=\tfrac12$ the author writes $t=15°+k\cdot360°$, dividing the angle by 2 and forgetting to divide the periodic term too. The right solutions are $t=15°+k\cdot180°$ or $t=75°+k\cdot180°$.

## [tit] Sixth mistake: the sign of the quadrant {#segno}

The last page works out the horizontal component of a current that flows in the direction of $120°$: $v\cos120°$, with $\cos120°=+\tfrac12$. The angle of $120°$ lies in the second quadrant, where the cosine is negative: $\cos120°=-\cos60°=-\tfrac12$. The current therefore has a component towards west, and the author sent it towards east. The check is the drawing: an arrow at $120°$ points to the left and upwards, and its horizontal component is negative.

## Where the errors come from {#origine}

Ottavia groups the mistakes into three families. The first and the sixth concern the reading of an angle: the unit of measurement and the quadrant. The second and the fourth lose solutions: because of the convention of the inverse functions or because of an unchecked division by zero. The third and the fifth attribute to the trigonometric functions properties that only linear functions have, such as respecting sums, or a period that grows with the argument. In all cases the most effective check is the same: a drawing of the unit circle and the substitution of a simple value.

## [tit] One more mistake: the arctangent without the quadrant {#arcotangente}

On the back of the cover Nicolò finds a seventh mistake, of the first family. The author works out the direction of a current with components $-3$ metres per second towards east and $-4$ towards north, and writes $\arctan\tfrac{-4}{-3}=\arctan\tfrac43\approx53.1°$, a direction towards north-east. The components are both negative, and the current flows towards south-west: the right direction is $53.1°+180°=233.1°$. The arctangent gives back angles between $-90°$ and $90°$, and confuses opposite directions, which have the same tangent. The check is the same as for the sixth mistake: the drawing of the arrow, and the comparison between the signs of the components and those of the cosine and the sine of the angle found.

## [tit] A check for every page {#controlli}

Ottavia turns the corrections into a list of checks to be applied to every calculation of trigonometry. First: write the unit beside every angle, degrees or radians. Second: draw the unit circle and mark the point, to decide the quadrant and the signs. Third: for every equation, count how many solutions there are in one turn before adding the periodicity. Fourth: before dividing, look for the values that make the divisor vanish. Fifth: substitute into the original equation at least one solution of each family. The class glues the list onto the first page of the Isto notebook, before the corrections.

## What remains {#bilancio}

Before every calculation the unit of the angles is checked. Trigonometric equations usually have two families of solutions in one turn, and the calculator shows only one of them. The sine and cosine of a sum are worked out with the addition formulas. Before dividing by an expression the values that make it vanish are checked. Multiplying the argument by $\omega$ divides the period by $\omega$, and the same division has to be applied to the periodic term of the solutions. The arctangent must always be accompanied by the quadrant. The sign of sine and cosine depends on the quadrant. Elisabetta returns the notebook to the colony’s archive, with the class’s corrections attached.

## Check questions {#controllo}

::: esercizio [blocco] The two families [base]
Solve $\cos x=-\tfrac{\sqrt2}2$ in degrees, with all the solutions.
>>> soluzione
The angles of one turn with cosine $-\tfrac{\sqrt2}2$ are $135°$ and $225°$: $x=\pm135°+k\cdot360°$.
:::

::: esercizio [blocco] A division to be avoided [base]
Solve $\sin^2x=\sin x$ in $[0°;360°)$.
>>> soluzione
$\sin x\,(\sin x-1)=0$: $\sin x=0$ gives $0°$ and $180°$, $\sin x=1$ gives $90°$. The solutions are three; dividing by $\sin x$ we would have lost $0°$ and $180°$.
:::

::: esercizio [blocco] A period [base]
What is the period of $\cos(3t)$? And of $\cos(t/2)$?
>>> soluzione
$2\pi/3$ and $4\pi$. Multiplying the argument by 3 shortens the period to a third, dividing it by 2 doubles it.
:::

::: esercizio [blocco] A direction with the quadrant [base]
A current has components $4$ towards east and $-4$ towards north. What direction does it have?
>>> soluzione
$\tan\theta=-1$, with positive cosine and negative sine: fourth quadrant, $\theta=-45°$, that is $315°$, towards south-east.
:::
