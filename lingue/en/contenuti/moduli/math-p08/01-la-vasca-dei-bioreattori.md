---
id: m01
titolo: The tank of the bioreactors
sottotitolo: An introductory chapter on repeated functions, starting from the renewal of a tank of nutrients in the colony’s central hall; orbits and fixed points, the cobweb construction, cycles, contractions with their estimates of the error before and after the calculation, and the iteration of the cosine
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: orbits and fixed points; cobweb construction; contractions and error estimates; stability and derivative at the fixed point
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Orbite, punti fissi e costruzione a ragnatela” and “Un intero intervallo che si contrae”, and worked exercises B.10 and B.11; the tank, the regulator and the measurements are invented
---
## A renewal every hour {#vasca}

In the central hall of the colony {{colonia}} the bioreactors grow algae that produce a part of the food and of the oxygen. Every bioreactor is fed by a tank of nutrient solution, and Romualdo Pezzimenti, who looks after the computers and the control systems, shows Benvenuta Lazzarotto’s class how it is regulated. Every hour a system of pumps replaces two thirds of the liquid in the tank with fresh solution. If the concentration is measured in units such that the fresh solution is 1, the concentration after the renewal is
$$c_{n+1}=\frac{c_n}3+\frac23=\frac{c_n+2}3,$$
because a third of the old liquid remains and two thirds of new liquid arrive. Romualdo makes clear that the model neglects the consumption of the nutrients by the algae between one renewal and the next, which the control system corrects separately.

Soravi, a student who comes from the {{villaggio}} and attends the colony’s school, asks what happens when the renewal is repeated for many hours, starting from a tank of pure water, with zero concentration. Romualdo runs the values across the screen: $\frac23$, $\frac89$, $\frac{26}{27}$, $\frac{80}{81}$. The concentration rises towards 1 and seems never to reach it exactly.

## Orbits and fixed points {#orbite}

Benvenuta introduces the language. Given a function $f$ that maps an interval $I$ into itself, and an initial value $x_0$ in $I$, the sequence $x_{n+1}=f(x_n)$ is called the orbit of $x_0$. The requirement that $f$ maps $I$ into $I$ guarantees that every result is an admissible input for the next step; for the tank it means that the concentration stays between 0 and 1, as it must for a mixture of water and fresh solution. A number $p$ with $f(p)=p$ is a fixed point: starting from $p$ the orbit stays constant. For the tank the fixed point is $p=1$, because $(1+2)/3=1$.

Soravi asks why the orbit approaches the fixed point. Benvenuta subtracts 1 from both sides of the recurrence and obtains
$$c_{n+1}-1=\frac{c_n-1}3,\qquad c_n-1=\frac{c_0-1}{3^n}.$$
Every renewal divides by three the distance from 1. After ten hours, starting from zero, the distance is $3^{-10}$, about seventeen millionths. The formula describes all the hours together, and the convergence does not depend on the number of steps that can be calculated on the screen.

Romualdo tells of an accident that happened some years earlier. A trial regulator, mounted with a wrong sign, corrected the deviation from the desired concentration in the opposite direction, and its law was $g(c)=2c-1$. The fixed point is still 1, but this time $g(c)-1=2(c-1)$: every deviation doubles. A tank that started with concentration 0.99 arrived after an hour at 0.98, then at 0.96, then at 0.92, and after six hours it had fallen below 0.4, until the safety control stopped the pumps. The two laws have the same fixed point: that of the first attracts nearby orbits, that of the second repels them.

## The cobweb construction {#ragnatela}

To see an orbit on the graph, Benvenuta draws the curve $y=f(x)$ and the diagonal $y=x$. We start from the x-coordinate $x_0$ and go up vertically to the curve, at the point $(x_0,f(x_0))$; then we move horizontally to the diagonal, where the y-coordinate just found becomes the new x-coordinate $x_1$. Repeating the two movements we read all the iterates. The intersections between the curve and the diagonal are the fixed points.

For the tank the line $y=(x+2)/3$ is less steep than the diagonal, and the stepped path climbs towards the intersection with shorter and shorter segments. For the wrong regulator the line $y=2x-1$ is steeper than the diagonal, and the steps move away from the intersection. Soravi notes that the slope of the line, compared with that of the diagonal, decides the behaviour. Benvenuta confirms and generalises: near a fixed point $p$ of a differentiable function we have $f(p+h)-p\approx f'(p)\,h$, and a slope with absolute value less than 1 suggests that small perturbations are reduced, a slope greater than 1 that they grow.

The construction also reveals cycles. If $f(a)=b$ and $f(b)=a$ with $a\ne b$, the orbit of $a$ alternates two values and has period two; in the cobweb the path closes into a rectangle. The function $f(x)=1-x$, for example, sends every number different from $\frac12$ into a cycle of period two. Benvenuta gives a warning about a notation: $f^k$ indicates the function repeated $k$ times, while $[f(x)]^k$ is a power of the number $f(x)$. For $f(x)=1-x$ we have $f^2(x)=x$, while $[f(x)]^2=(1-x)^2$.

::: figura calcolo-math-p08
{"w":460,"h":420,"items":[{"t":"arrow","p":[42,359.43,448,359.43],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[64.48,380,64.48,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[448,393.43],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[73.48,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[269.77,359.43,269.77,364.43],"c":"ax"},{"t":"text","p":[269.77,378.43],"s":"2/3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[372.41,359.43,372.41,364.43],"c":"ax"},{"t":"text","p":[372.41,378.43],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[59.48,175.3,64.48,175.3],"c":"ax"},{"t":"text","p":[55.48,179.3],"s":"2/3","c":"muted","size":12,"a":"end"},{"t":"line","p":[59.48,83.24,64.48,83.24],"c":"ax"},{"t":"text","p":[55.48,87.24],"s":"1","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[49.08,373.24],[427.84,33.52]],"c":"muted","w":2},{"t":"poly","pts":[[49.08,179.9],[53.29,178.65],[57.5,177.39],[61.7,176.13],[65.91,174.87],[70.12,173.61],[74.33,172.36],[78.54,171.1],[82.75,169.84],[86.96,168.58],[91.16,167.32],[95.37,166.06],[99.58,164.81],[103.79,163.55],[108,162.29],[112.21,161.03],[116.41,159.77],[120.62,158.52],[124.83,157.26],[129.04,156],[133.25,154.74],[137.46,153.48],[141.67,152.22],[145.87,150.97],[150.08,149.71],[154.29,148.45],[158.5,147.19],[162.71,145.93],[166.92,144.68],[171.12,143.42],[175.33,142.16],[179.54,140.9],[183.75,139.64],[187.96,138.38],[192.17,137.13],[196.38,135.87],[200.58,134.61],[204.79,133.35],[209,132.09],[213.21,130.83],[217.42,129.58],[221.63,128.32],[225.83,127.06],[230.04,125.8],[234.25,124.54],[238.46,123.29],[242.67,122.03],[246.88,120.77],[251.09,119.51],[255.29,118.25],[259.5,116.99],[263.71,115.74],[267.92,114.48],[272.13,113.22],[276.34,111.96],[280.54,110.7],[284.75,109.45],[288.96,108.19],[293.17,106.93],[297.38,105.67],[301.59,104.41],[305.8,103.15],[310,101.9],[314.21,100.64],[318.42,99.38],[322.63,98.12],[326.84,96.86],[331.05,95.61],[335.26,94.35],[339.46,93.09],[343.67,91.83],[347.88,90.57],[352.09,89.31],[356.3,88.06],[360.51,86.8],[364.71,85.54],[368.92,84.28],[373.13,83.02],[377.34,81.77],[381.55,80.51],[385.76,79.25],[389.97,77.99],[394.17,76.73],[398.38,75.47],[402.59,74.22],[406.8,72.96],[411.01,71.7],[415.22,70.44],[419.42,69.18],[423.63,67.92],[427.84,66.67]],"c":"force2","w":2.4},{"t":"poly","pts":[[64.48,359.43],[64.48,175.3],[269.77,175.3],[269.77,113.93],[338.2,113.93],[338.2,93.47],[361.01,93.47],[361.01,86.65],[368.61,86.65]],"c":"force","w":2.2},{"t":"circle","p":[372.41,83.24,5.5],"c":"force3"},{"t":"text","p":[203.81,257.43],"s":"y = x","c":"muted","size":13,"a":"start"},{"t":"text","p":[156.86,125.68],"s":"y = (x + 2)/3","c":"force2","size":13,"a":"middle"},{"t":"text","p":[382.41,99.24],"s":"fixed point","c":"force3","size":13,"a":"start"}]}
---
The cobweb construction for the tank, with $f(x)=(x+2)/3$ and starting from zero. The broken line climbs between the line and the diagonal towards the fixed point 1; the iterates are $\tfrac23$, $\tfrac89$, $\tfrac{26}{27}$.
:::

## An interval that contracts {#contrazioni}

To design a calculation, Romualdo prefers a guarantee that holds on a whole interval. A function $g$ that maps the closed interval $I$ into itself is called a contraction if there is a number $q$, with $0\le q<1$, such that
$$|g(x)-g(y)|\le q\,|x-y|\quad\text{for every }x,y\text{ in }I.$$
Every application of $g$ brings any two points closer by at least the factor $q$. The function of the tank is a contraction on $[0,1]$ with $q=\frac13$.

For a contraction the distance between two consecutive iterates satisfies $|x_{n+1}-x_n|\le q^n|x_1-x_0|$, and adding these distances we find that the iterates approach one another without limit. From the completeness of the real numbers it follows that the orbit converges to a point $p$ of the interval, which is a fixed point, and that the fixed point is unique: two different fixed points $p$ and $r$ would give $|p-r|\le q|p-r|$, possible only with $p=r$. Benvenuta writes the two estimates of the error that follow from the same argument:
$$|x_n-p|\le\frac{q^n}{1-q}|x_1-x_0|,\qquad |x_n-p|\le\frac{q}{1-q}|x_n-x_{n-1}|.$$
The first is called the a priori estimate, because it allows the number of steps to be decided before beginning; the second the a posteriori estimate, because it uses a difference already calculated. For the tank, starting from zero, $|x_1-x_0|=\frac23$ and $q=\frac13$: the a priori estimate gives exactly $3^{-n}$, the true distance.

Soravi proposes a simpler criterion: stopping when two consecutive iterates are almost equal. Benvenuta explains that the closeness of two iterates becomes a guarantee only through the factor $q/(1-q)$. With $q=0.99$ the factor is 99, and two iterates that differ by a thousandth may be almost a tenth away from the fixed point. Without knowing $q$, an orbit that proceeds slowly may seem still when it is far away.

## The cosine on a calculator {#coseno}

Romualdo proposes an experiment that everyone can repeat: write a number on the calculator, set to radians, and press the cosine key several times. Starting from 0.7 we obtain 0.7648, 0.7215, 0.7508, 0.7311, 0.7444, 0.7355, and the values oscillate around a number close to 0.7391. Benvenuta proves that the experiment always converges, from every point of $[0,1]$. The cosine maps $[0,1]$ into $[\cos1,1]$, which is contained in $[0,1]$; its derivative, in absolute value, is $\sin x\le\sin1\approx0.8415$. By the mean value theorem the cosine is a contraction with $q=0.85$, and the equation $x=\cos x$ has a single solution in $[0,1]$, about 0.739085.

The oscillations around the solution depend on the fact that the cosine is decreasing in the interval: a value that is too small produces one that is too large, and vice versa. The a priori estimate, with $q=0.85$ and $|x_1-x_0|\approx0.065$, guarantees an error of less than one millionth after 80 steps. In reality 27 are enough, because near the solution the slope is about 0.67, much less than 0.85. The a priori estimate is cautious because it uses the worst slope of the interval; the a posteriori estimate, which exploits the differences actually calculated, comes closer to the true error. After ten presses, for example, the last two values are about 0.74019 and 0.73834, with a difference of about 0.0018; multiplied by $0.85/0.15$, the difference guarantees an error of less than 0.011. The actual error is about seven ten-thousandths, fifteen times smaller, but the guarantee was obtained without knowing the solution.

## When the slope is one {#soglia}

Soravi asks what happens when the slope at the fixed point is exactly 1 in absolute value. Benvenuta proposes pressing the sine key repeatedly, starting from 1. The function $\sin x$ has the fixed point 0, with derivative $\cos0=1$. The values decrease, but very slowly: after ten presses we arrive at about 0.46, after a hundred at about 0.17, after a thousand at about 0.055. For orbits of this type the distance from zero behaves roughly like $\sqrt{3/n}$, and to halve it the number of steps has to be made four times as large. With the function $x+x^3$, which has the same fixed point and the same derivative, the opposite happens: every positive number grows at every step and the orbit moves away.

When the absolute value of the derivative is 1, the slope criterion is silent, and the behaviour depends on the later terms of the expansion: for the sine the term $-x^3/6$ brings the orbit closer to zero, for $x+x^3$ it takes it away. Benvenuta adds that the criterion with slope less than 1 also has a limited range. If the derivative is continuous and $|g'(p)|<1$, there is a small interval around $p$ in which $g$ is a contraction, and the orbits that start there converge; the criterion says nothing about the orbits that start far away.

## Check questions {#controllo}

::: esercizio Three renewals [base]
Starting from a tank with concentration $\frac12$, what is the concentration after three renewals? How far is it from 1?
>>> soluzione
The initial distance from 1 is $\frac12$ and is divided by 3 at every renewal: after three renewals it is $\frac1{54}$, and the concentration is $\frac{53}{54}\approx0.981$.
:::

::: esercizio A slower renewal [base]
If only half of the liquid is replaced every hour, which function describes the renewal? What is the contraction factor?
>>> soluzione
$c_{n+1}=\frac{c_n}2+\frac12$, with fixed point 1 and factor $q=\frac12$: the distance from 1 is halved every hour.
:::

::: esercizio An a posteriori estimate [medio]
For the tank with $q=\frac13$, two consecutive iterates differ by 0.006. What maximum error does the a posteriori estimate guarantee for the last iterate?
>>> soluzione
The factor is $\frac{1/3}{2/3}=\frac12$, so the error is at most $0.003$.
:::

::: esercizio The wrong regulator [medio]
With the law $g(c)=2c-1$ and initial concentration 0.99, after how many hours does the concentration fall below 0.5?
>>> soluzione
$g^n(c)-1=2^n(c-1)=-0.01\cdot2^n$. We need $0.01\cdot2^n>0.5$, that is $2^n>50$: after 6 hours the concentration is $1-0.64=0.36$, while after 5 hours it is still $0.68$.
:::
