---
id: m02
titolo: The pollinators of the Vapa greenhouses
sottotitolo: An applied chapter on the logistic map, starting from a population of pollinating insects bred in the membrane greenhouses; the fixed points and their stability read in the derivative, the passage from an equilibrium to a cycle of period two with its multiplier, the bifurcation diagram, a window of period three and two nearby orbits that separate
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: logistic map; stability and derivative at the fixed point; cycles and multiplier; bifurcations; sensitivity to initial conditions; orbits and fixed points
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “La parabola logistica e i suoi equilibri”, “Una pendenza misura l’effetto delle perturbazioni”, “Quando un equilibrio lascia posto a un ciclo” and “Biforcazioni e limiti dell’esplorazione numerica”, and problem AV-P08.02; the insects, the greenhouses and the parameters are invented
---
## Insects under the membranes {#serre}

In the Vapa greenhouses six growers produce food for the colony {{colonia}}. At this distance the orange star gives about two thirds of the energy that the Earth receives from the Sun, and the year of 258 days marks out seasons of its own under the membranes too. To pollinate the plants the growers breed small insects brought from the Earth, which reproduce in separate generations: the adults lay their eggs and die, and the next generation emerges about three weeks later, so that a year of the planet contains a dozen of them and every season just three or four. Ausilia Bertoglio, one of the growers, counts the insects at every generation, sampling a certain number of plants in every greenhouse, and shows the registers to Benvenuta Lazzarotto’s class.

In some seasons the population settles, in others it alternates a numerous generation with a scarce one, in others again it changes irregularly. Benvenuta proposes studying the simplest model capable of producing all these behaviours.

## The logistic parabola {#logistica}

Let the population be measured as a fraction $x$ of the maximum that the greenhouse can hold. The discrete-time logistic model is
$$x_{n+1}=f_r(x_n)=r\,x_n(1-x_n),\qquad0\le x\le1,\quad0\le r\le4.$$
The factor $x$ represents a growth proportional to the insects present, the factor $1-x$ slows it when the greenhouse becomes crowded, and the parameter $r$ sums up the fertility of the generation, which changes with temperature and light. Benvenuta warns that this is a drastic simplification: validity for a concrete population would require data and biological hypotheses that the model ignores.

Completing the square we have $x(1-x)=\frac14-(x-\frac12)^2$, which on $[0,1]$ is at most $\frac14$. So $f_r$ maps $[0,1]$ into $[0,r/4]$, contained in $[0,1]$ if $r\le4$. With $r>4$ already $f_r(\frac12)$ exceeds 1, and the population would exceed the capacity of the greenhouse: the limit on the parameter comes from a condition that can be checked.

The fixed points solve $rx(1-x)=x$, that is $x[(r-1)-rx]=0$. Zero is always a fixed point, and for $r\ge1$ there appears also $p_r=1-1/r$. For $r<1$ we have $f_r(x)<rx$, so $x_n\le r^nx_0$ and the population dies out.

## The slope decides {#stabilita}

The derivative of the parabola is $f_r'(x)=r(1-2x)$, and at the positive fixed point it is $r(1-2p_r)=2-r$. Benvenuta also writes an exact relation for the deviation $e_n=x_n-p_r$:
$$e_{n+1}=(2-r)\,e_n-r\,e_n^2.$$
The first term dominates for small deviations; the second measures how much linearisation neglects. If $|2-r|<1$ an interval around $p_r$ can be chosen small enough for the second term not to interfere, and the deviations tend to zero. The positive fixed point is therefore attracting for $1<r<3$ and repelling for $r>3$; at the thresholds $r=1$ and $r=3$ the criterion is silent.

Ausilia estimates that in spring the fertility is about $r=2.6$. The equilibrium is $p=1-1/2.6\approx0.615$, and the derivative is $-0.6$. Starting from a population of 0.2 the registers of the model give 0.416, 0.632, 0.605, 0.621, 0.612, 0.618: the population approaches the equilibrium alternating the two sides, because the derivative is negative, and the deviation is reduced each time by about 40 per cent. For $1<r<2$ the derivative is positive, and small perturbations are reduced while keeping their sign. For $r=2$ the derivative vanishes, the relation becomes $e_{n+1}=-2e_n^2$, and the approach is extremely fast.

## Estimating the fertility from the registers {#registri}

Soravi asks where the value 2.6 comes from. Ausilia explains that she obtains it from the counts: if the model holds, the ratio $x_{n+1}/\big(x_n(1-x_n)\big)$ should give $r$ for every pair of consecutive generations. In the registers of one spring the population goes from 0.40 to 0.62, then to 0.55, then to 0.66, and the three ratios are about 2.58, 2.33 and 2.67. The mean value is close to 2.5, and the differences between one ratio and another say how approximate the model is.

Benvenuta warns of an amplification effect. The counts have an error of a few percentage points, because the insects are estimated by sampling few plants. An error of 5 per cent on the population 0.62 moves the estimate of $r$ from about 2.45 to about 2.71. For values close to the thresholds, such as 2.9 or 3.1, an estimate so uncertain is not enough to say whether the population will settle or oscillate. The problem of estimating the parameter is sensitive to the data precisely where the behaviour of the model changes.

## A cycle in place of the equilibrium {#ciclo}

In summer the fertility rises and the model behaves in another way. With $r=3.2$ the population, after a few generations, alternates two values, about 0.513 and 0.800: a scarce generation, a numerous one, then a scarce one again. Soravi, a student who comes from the {{villaggio}}, recognises the trend of Ausilia’s summer registers.

Benvenuta looks for the points that return after two generations, solving $f_r(f_r(x))=x$. The equation has degree four and factorises:
$$f_r(f_r(x))-x=-x\,(rx-r+1)\big(r^2x^2-r(r+1)x+r+1\big).$$
The first two factors give the fixed points already known; the quadratic factor gives
$$a_r,\ b_r=\frac{r+1\mp\sqrt{(r-3)(r+1)}}{2r},$$
real and distinct for $r>3$. At $r=3$ both coincide with $\frac23$, the value of the fixed point: the cycle is born precisely from the equilibrium that loses its attraction.

For the stability of the cycle what counts is how a perturbation changes after a complete round, that is after two generations. By the chain rule the derivative of $f_r\circ f_r$ is the product of the derivatives at the two points, and with the sum and the product of the roots of the quadratic factor we obtain the multiplier
$$f_r'(a_r)\,f_r'(b_r)=4+2r-r^2.$$
The cycle is attracting when the multiplier has absolute value less than 1, that is for $3<r<1+\sqrt6\approx3.449$. With $r=3.2$ the multiplier is $0.16$: a small perturbation is reduced to less than a sixth at every pair of generations, and the cycle is quickly restored after a disturbance.

Romualdo Pezzimenti, who programmed the model, carries out a revealing experiment: he starts exactly from the fixed point $p=1-1/3.2=0.6875$. In exact arithmetic the population would stay constant; the computer, which rounds every result, moves away after some tens of generations and reaches the cycle. A repelling fixed point is still a fixed point, but no real orbit, disturbed by rounding or by the seasons, stays there.

## The bifurcation diagram {#biforcazioni}

Romualdo makes $r$ vary from 2.8 to 4 and, for every value, calculates a long orbit, discards the first six hundred generations and draws the following ones above the parameter. The result is a bifurcation diagram. An attracting equilibrium leaves a single point for every parameter; the cycle of period two leaves two; shortly after $r\approx3.449$ the branches split again, into four, then into eight, at closer and closer intervals, until the drawing seems to fill whole bands.

Benvenuta distinguishes what has been proved from what the drawing suggests. The birth of the cycle of period two and its stability were obtained algebraically. The later structures require deeper results of the theory of dynamical systems, and the drawing contains surprises: inside the irregular bands periodic windows reappear. With $r=3.83$ the calculated orbit repeats three values, about 0.505, 0.957 and 0.156. The numerical calculation observes a cycle of period three, and by itself proves neither the exact period nor its attraction on a whole neighbourhood. Overlapping points in the drawing do not distinguish a long period from a behaviour without a period.

## Two orbits that separate {#sensibilita}

With $r=4$ a substitution reveals an exact formula. Setting $x=\sin^2\theta$, the double-angle formula gives
$$f_4(\sin^2\theta)=4\sin^2\theta\cos^2\theta=\sin^2(2\theta),\qquad x_n=\sin^2(2^n\theta_0).$$
Every generation doubles the angle. Two initial angles that differ by one millionth differ by about one thousandth after ten doublings and by about one after twenty. Romualdo checks it starting from 0.3 and from 0.300001: after five generations the two populations coincide in the first four digits, after fifteen they differ by about 0.03, after twenty one is 0.94 and the other 0.03.

Soravi concludes that, with $r=4$, knowing the initial population to six digits is enough to predict some twenty generations and nothing more. Benvenuta makes clear that the formula explains the mechanism of stretching and folding: the doubling of the angle moves nearby states apart, the passage from the angle to $x$ folds them back inside the interval. It would be incorrect to deduce from it that all the distances between values of $x$ double at every step, because near the ends the passage from angle to population flattens the differences.

Romualdo translates the observation into a rule for predictions. If an initial error $\varepsilon$ doubles on average at every generation, the prediction loses its value when $2^n\varepsilon$ becomes comparable with the whole interval, that is after about $\log_2(1/\varepsilon)$ generations. Every additional decimal digit in the initial measurement adds only $\log_210\approx3.3$ generations to the horizon of the prediction. To gain ten generations three more exact digits would be needed in the counts, a precision that no sampling of insects can reach. The limit depends on the model, and no more powerful computer moves it.

## Check questions {#controllo}

::: esercizio The equilibrium of a cold season [base]
With $r=1.5$, find the positive fixed point and the derivative there. Do small perturbations change sign?
>>> soluzione
$p=1-1/1.5=\frac13$ and $f'(p)=2-1.5=0.5$. The derivative is positive, so the perturbations are roughly halved at every generation while keeping their sign.
:::

::: esercizio The cycle at 3.3 [medio]
Work out the two values of the cycle of period two and the multiplier for $r=3.3$.
>>> soluzione
$\sqrt{(0.3)(4.3)}=\sqrt{1.29}\approx1.136$, so $a\approx(4.3-1.136)/6.6\approx0.479$ and $b\approx(4.3+1.136)/6.6\approx0.824$. The multiplier is $4+6.6-10.89=-0.29$: the cycle is attracting.
:::

::: esercizio The zero multiplier [medio]
For which value of $r$ greater than 3 does the multiplier of the cycle vanish? Which point of the cycle is responsible?
>>> soluzione
$4+2r-r^2=0$ gives $r=1+\sqrt5\approx3.236$. One of the two points of the cycle is $\frac12$, where $f_r'(\frac12)=0$, and the product of the derivatives vanishes.
:::

::: esercizio Twenty generations [base]
With $r=4$, if the initial angle is known with an error of $10^{-9}$, after how many generations does the error on the angle exceed $0.1$?
>>> soluzione
The error doubles at every generation: we need $2^n\cdot10^{-9}>0.1$, that is $2^n>10^8$. Since $2^{26}\approx6.7\cdot10^7$ and $2^{27}\approx1.3\cdot10^8$, 27 generations are needed.
:::
