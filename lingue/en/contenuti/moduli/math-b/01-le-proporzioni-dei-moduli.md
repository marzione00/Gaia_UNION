---
id: m01
titolo: The proportions of the modules
sottotitolo: Field chapter among the sealed modules of the colony, whose lengths follow a sequence in which every term is the sum of two earlier ones, to learn the intermediate zero theorem and the role of continuity, the uniqueness that comes from strict monotonicity, the separation of roots with a table and the first steps of the bisection method
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: intermediate value theorem for zeros; continuity as a hypothesis; existence of a root; uniqueness and strict monotonicity; monotonicity proved without derivatives; separating the roots; tabulation and sign changes; bisection method
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Existence and uniqueness are distinct results”, with example B.1, and “Bisection: an interval that certifies the answer”, and worked exercises B.01, B.02 and B.03; Ian Stewart, Tales of a neglected number, Scientific American, June 1996
---
## Modules of growing length {#moduli}

The colony {{colonia}} grows one module at a time, and every module is a sealed cylinder resting on the ground, connected to the others by corridors. Quirino Lazzarini, the technician who looks after the antennas and the navigation calculations, has inherited from the first expedition the expansion plan too. The lengths of the modules, in units of six metres, follow an unusual rule: every new module is as long as the sum of the second and the third modules before it. Starting from three modules of length 1, the sequence is
$$1,\ 1,\ 1,\ 2,\ 2,\ 3,\ 4,\ 5,\ 7,\ 9,\ 12,\ 16,\ 21,\ 28,\ 37,\ 49,\ \dots$$
It is called the Padovan sequence, from the name of the English architect Richard Padovan, who attributed it to the Dutch architect Hans van der Laan, and it was made known by Ian Stewart in an article of 1996. The rule has a practical advantage: every new module can be replaced with two modules already in use, joined end to end, if material is scarce, and the connecting corridors always have the same sizes. Nerina Orlandini, the teacher, takes the class to measure the modules. Iacopo Testoni, the student who does not trust digits that seem stable, calculates the ratios between consecutive lengths: $\tfrac{21}{16}\approx1.3125$, $\tfrac{28}{21}\approx1.3333$, $\tfrac{37}{28}\approx1.3214$, $\tfrac{49}{37}\approx1.3243$. The ratios oscillate and seem to approach a number close to 1.32.

## An equation for the ratio {#equazione}

Nerina asks which number it is. If in the long run the ratio of a term to the previous one settled on a value $x$, a term would be $x$ times the previous one, $x^2$ times the one before that and $x^3$ times the one three places earlier. The rule, which says that a term is the sum of those two and three places earlier, would become $x^3=x+1$, that is,
$$x^3-x-1=0.$$
The limit ratio, if it exists, is a root of this equation. Iacopo tries the rational candidates: with leading coefficient and constant term equal to 1 and to $-1$, they are only $\pm1$, and $f(1)=-1$, $f(-1)=-1$. Neither works. If there is a root, it is irrational, and no fraction will write it exactly.

Before calculating it, Nerina asks two different questions. Does the root exist? And, if it exists, is it the only one?

## The intermediate zero theorem {#zeri}

For existence we need a result that the class assumes, because its proof requires a rigorous treatment of continuity: the intermediate zero theorem. If a function $f$ is continuous on the interval $[a;b]$ and the values at the ends have opposite signs, that is, $f(a)\,f(b)<0$, then there exists at least one point inside the interval at which $f$ vanishes.

For $f(x)=x^3-x-1$ we have $f(1)=-1$ and $f(2)=8-2-1=5$: opposite signs. A polynomial is continuous, and the theorem guarantees at least one root between 1 and 2. Iacopo observes that the theorem says where to look, and is silent on the number of the roots and on their value. A purely analytic proof of the theorem was published in Prague in 1817 by Bernard Bolzano, and for this reason the result often bears his name.

## Continuity is a hypothesis {#continuita}

Nerina shows why continuity is not a detail. The function $g(x)=\tfrac1x$ is equal to $-1$ at $x=-1$ and to 1 at $x=1$: opposite signs. And yet it never vanishes, because $\tfrac1x=0$ would lead, multiplying by $x$, to $1=0$. The theorem is out of play, because $g$ is not defined at zero, and so is not continuous on the whole interval $[-1;1]$. The graph jumps from very negative values to very positive values without passing through zero.

The same goes for many functions with a denominator: before deducing a root from a change of sign, we must check that the function is continuous between the two points, that is, that the denominator does not vanish in between. For polynomials continuity is guaranteed everywhere, and for functions built with sums, products and quotients of polynomials it is guaranteed where the denominators are different from zero.

## Uniqueness {#unicita}

For uniqueness we need one more piece of information. A strictly increasing function takes every value at most once, and so vanishes at most once, because from $x_1<x_2$ there follows $f(x_1)<f(x_2)$. Non-strict monotonicity is not enough, because a function that is constant over a stretch might be zero at all the points of that stretch.

Iacopo proves that $f(x)=x^3-x-1$ has a single root, without derivatives, in two stages. First he shows that for $x\le1$ the function is negative. For $x\le-1$ we have $x^3-x=x(x^2-1)\le0$, because $x$ is negative and $x^2-1$ is not negative, and so $f(x)\le-1<0$. For $-1<x<0$, setting $t=-x$, with $t$ between 0 and 1, $f(x)=-t^3+t-1$, and since $t-t^3<1$ the value is negative. For $0\le x\le1$ we have $x^3\le x$, so $f(x)\le-1$. At no point with $x\le1$ is there a root.

Then he shows that for $x\ge1$ the function is strictly increasing. For $y>x\ge1$,
$$f(y)-f(x)=y^3-x^3-(y-x)=(y-x)\,(y^2+xy+x^2-1).$$
The first factor is positive. In the second, $y^2$, $xy$ and $x^2$ are all at least 1, and the bracket is at least 2. The product is positive, so $f(y)>f(x)$. A strictly increasing function on $[1;+\infty)$ vanishes at most once.

Putting everything together: no root for $x\le1$, at most one for $x\ge1$, and at least one between 1 and 2. The equation has exactly one real root, between 1 and 2. Nerina stresses that the reasoning has done without graphs drawn by eye, and that every statement has been proved.

## Separating the root with a table {#tabella}

Before calculating with precision it is convenient to narrow the interval with a few values. Iacopo calculates $f$ in steps of a tenth between 1 and 2:

| $x$ | 1.1 | 1.2 | 1.3 | 1.4 | 1.5 |
|---|---|---|---|---|---|
| $f(x)$ | $-0.769$ | $-0.472$ | $-0.103$ | 0.344 | 0.875 |

The sign changes between 1.3 and 1.4. By the intermediate zero theorem the root lies there, and by uniqueness it is the only one. With an equation that has several roots, a table like this serves to separate them: every change of sign indicates an interval with at least one root, and monotonicity in the single stretches says whether there is only one.

## The bisection method {#bisezione}

To approach the root without ever denser tables, Nerina introduces bisection. We start from an interval at whose ends $f$ has opposite signs, calculate the value at the midpoint, and keep the half at whose ends the signs are still opposite. Repeating, the interval is halved at every step and continues to contain a root.

Starting from $[1;2]$:

| Step | Midpoint $m$ | $f(m)$ | New interval |
|---|---|---|---|
| 1 | 1.5 | 0.875 | $[1;\,1.5]$ |
| 2 | 1.25 | $-0.297$ | $[1.25;\,1.5]$ |
| 3 | 1.375 | 0.225 | $[1.25;\,1.375]$ |
| 4 | 1.3125 | $-0.052$ | $[1.3125;\,1.375]$ |

At the first step $f(1.5)=3.375-1.5-1=0.875$, positive; since $f(1)$ is negative, the root lies in the left half. At the second, $f(1.25)$ is negative, and the right half is kept. After four steps the interval is $\tfrac1{16}=0.0625$ long, and its midpoint, 1.34375, is at most half of that length, 0.03125, away from the root.

Iacopo compares with the ratios of the modules: $\tfrac{49}{37}\approx1.3243$ falls inside the interval. Bisection says where the root is and with what maximum error; the ratios of the sequence approach it, without a guaranteed error at every step.

::: figura calcolo-math-b
{"w":560,"h":430,"items":[{"t":"arrow","p":[48,206.97,548,206.97],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,264,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[548,240.97],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"f(x)","c":"ax","size":13,"a":"start"},{"t":"line","p":[81.6,206.97,81.6,211.97],"c":"ax"},{"t":"text","p":[81.6,225.97],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[187.3,206.97,187.3,211.97],"c":"ax"},{"t":"text","p":[187.3,225.97],"s":"1.25","c":"muted","size":12,"a":"middle"},{"t":"line","p":[293,206.97,293,211.97],"c":"ax"},{"t":"text","p":[293,225.97],"s":"1.5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[398.7,206.97,398.7,211.97],"c":"ax"},{"t":"text","p":[398.7,225.97],"s":"1.75","c":"muted","size":12,"a":"middle"},{"t":"line","p":[504.4,206.97,504.4,211.97],"c":"ax"},{"t":"text","p":[504.4,225.97],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,240.11,52,240.11],"c":"ax"},{"t":"text","p":[43,244.11],"s":"−1","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,173.83,52,173.83],"c":"ax"},{"t":"text","p":[43,177.83],"s":"1","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,107.54,52,107.54],"c":"ax"},{"t":"text","p":[43,111.54],"s":"3","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,41.26,52,41.26],"c":"ax"},{"t":"text","p":[43,45.26],"s":"5","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[68.91,242.01],[73.85,241.3],[78.78,240.55],[83.71,239.78],[88.64,238.98],[93.58,238.16],[98.51,237.3],[103.44,236.42],[108.37,235.51],[113.31,234.57],[118.24,233.6],[123.17,232.6],[128.11,231.58],[133.04,230.52],[137.97,229.43],[142.9,228.31],[147.84,227.16],[152.77,225.98],[157.7,224.77],[162.63,223.52],[167.57,222.25],[172.5,220.94],[177.43,219.6],[182.37,218.22],[187.3,216.81],[192.23,215.37],[197.16,213.89],[202.1,212.38],[207.03,210.83],[211.96,209.25],[216.89,207.64],[221.83,205.98],[226.76,204.29],[231.69,202.57],[236.63,200.81],[241.56,199.01],[246.49,197.17],[251.42,195.3],[256.36,193.39],[261.29,191.44],[266.22,189.45],[271.15,187.42],[276.09,185.36],[281.02,183.25],[285.95,181.11],[290.89,178.92],[295.82,176.69],[300.75,174.43],[305.68,172.12],[310.62,169.77],[315.55,167.38],[320.48,164.95],[325.42,162.47],[330.35,159.95],[335.28,157.39],[340.21,154.79],[345.15,152.14],[350.08,149.44],[355.01,146.71],[359.94,143.93],[364.88,141.1],[369.81,138.23],[374.74,135.31],[379.68,132.35],[384.61,129.34],[389.54,126.29],[394.47,123.19],[399.41,120.04],[404.34,116.84],[409.27,113.6],[414.2,110.3],[419.14,106.96],[424.07,103.57],[429,100.14],[433.94,96.65],[438.87,93.11],[443.8,89.52],[448.73,85.89],[453.67,82.2],[458.6,78.46],[463.53,74.67],[468.46,70.83],[473.4,66.94],[478.33,62.99],[483.26,58.99],[488.2,54.94],[493.13,50.84],[498.06,46.68],[502.99,42.47],[507.93,38.21],[512.86,33.89]],"c":"force2","w":2.4},{"t":"line","p":[218.89,206.97,218.89,404],"c":"force","dash":1},{"t":"line","p":[81.6,288,504.4,288],"c":"force3","w":4},{"t":"line","p":[81.6,282,81.6,294],"c":"force3"},{"t":"line","p":[504.4,282,504.4,294],"c":"force3"},{"t":"text","p":[73.6,292],"s":"start","c":"muted","size":12,"a":"end"},{"t":"line","p":[81.6,314,293,314],"c":"force3","w":4},{"t":"line","p":[81.6,308,81.6,320],"c":"force3"},{"t":"line","p":[293,308,293,320],"c":"force3"},{"t":"text","p":[525.54,318],"s":"step 1","c":"muted","size":12,"a":"end"},{"t":"line","p":[187.3,340,293,340],"c":"force3","w":4},{"t":"line","p":[187.3,334,187.3,346],"c":"force3"},{"t":"line","p":[293,334,293,346],"c":"force3"},{"t":"text","p":[525.54,344],"s":"step 2","c":"muted","size":12,"a":"end"},{"t":"line","p":[187.3,366,240.15,366],"c":"force3","w":4},{"t":"line","p":[187.3,360,187.3,372],"c":"force3"},{"t":"line","p":[240.15,360,240.15,372],"c":"force3"},{"t":"text","p":[525.54,370],"s":"step 3","c":"muted","size":12,"a":"end"},{"t":"line","p":[213.72,392,240.15,392],"c":"force3","w":4},{"t":"line","p":[213.72,386,213.72,398],"c":"force3"},{"t":"line","p":[240.15,386,240.15,398],"c":"force3"},{"t":"text","p":[525.54,396],"s":"step 4","c":"muted","size":12,"a":"end"},{"t":"text","p":[218.89,420],"s":"root","c":"force","size":13,"a":"middle"},{"t":"circle","p":[218.89,206.97,4.5],"c":"force"}]}
---
The first four steps of bisection for $f(x)=x^3-x-1$ on $[1;2]$. Under the graph are the intervals kept, each half as long as the one before; the dashed line indicates the root, about $1.3247$.
:::

## How many steps are needed {#passi}

Quirino needs the ratio with three exact decimals, that is, with an error not greater than a thousandth. Iacopo calculates how many steps are needed before making them. Starting from an interval of length 1, after $n$ steps the interval is $\tfrac1{2^n}$ long and the error of the midpoint is at most $\tfrac1{2^{n+1}}$. We need $\tfrac1{2^{n+1}}\le\tfrac1{1000}$, that is, $2^{n+1}\ge1000$. Since $2^9=512$ and $2^{10}=1024$, we must have $n+1\ge10$: nine steps are enough. Nerina stresses the order of the operations: the number of steps is decided before calculating, from the precision required and from the length of the interval, while stopping when the digits on the screen seem to change no more is a deceptive criterion.

Iacopo makes the five missing steps and arrives at the interval $[1.32422;\,1.32617]$, with midpoint 1.3252 and a guaranteed error of less than a thousandth. The value that mathematicians give for this root, called the plastic number, is 1.32472.

## The ratio of the modules and the guarantee {#garanzia}

Iacopo compares the two roads. The ratio $\tfrac{49}{37}\approx1.3243$ is less than half a thousandth away from the plastic number, closer than bisection with nine steps. Without already knowing the root, however, someone who looked only at the ratios would not know how close they are, because the ratios go up and down, and a digit that seems stable can change at the next term. Bisection, instead, carries its maximum error with it. Quirino will use the plastic number for the next module: the rule gives $28+37=65$ units, and the ratio $\tfrac{65}{49}\approx1.327$ confirms the tendency.

## What remains {#bilancio}

The intermediate zero theorem guarantees at least one root between two points at which a continuous function has opposite signs; without continuity, as for $\tfrac1x$, the change of sign is not enough. Uniqueness requires one more piece of information, such as strict monotonicity, which can be proved even without derivatives, by factorising the difference $f(y)-f(x)$. A table of values separates the roots. Bisection halves at every step an interval that contains the root, and the error of the midpoint is at most half the length of the interval. The ratio of the modules of the colony tends to a number close to 1.325, and Quirino will use it to size the next one.

## Check questions {#controllo}

::: esercizio Another root to locate [base]
Show that $x^3+x-3=0$ has at least one root between 1 and 2.
>>> soluzione
$f(1)=1+1-3=-1$ and $f(2)=8+2-3=7$: opposite signs. The polynomial is continuous, and the intermediate zero theorem guarantees a root in $(1;2)$.
:::

::: esercizio A deceptive change of sign [base]
The function $h(x)=\dfrac{1}{x-2}$ is equal to $-1$ at $x=1$ and to 1 at $x=3$. Does it have a root between 1 and 3?
>>> soluzione
No. $h$ is not defined at 2, so it is not continuous on $[1;3]$, and the theorem does not apply. Moreover $\tfrac1{x-2}$ never vanishes.
:::

::: esercizio Two steps of bisection [base]
Make two steps of bisection for $x^2-3=0$ starting from $[1;2]$, and indicate the maximum error of the final midpoint.
>>> soluzione
$f(1.5)=-0.75$: interval $[1.5;2]$. $f(1.75)=0.0625$: interval $[1.5;1.75]$. Midpoint 1.625, error at most 0.125.
:::
