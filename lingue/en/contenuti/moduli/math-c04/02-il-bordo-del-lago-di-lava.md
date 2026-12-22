---
id: m02
titolo: The rim of the lava lake
sottotitolo: [sottotitolo] Field chapter on the rim of a pit crater, where a safety strip, a platform for the instruments and the floating plates of crust lead to quadratic equations, completing the square, the discriminant, the relations between coefficients and roots and biquadratic equations
tipo: capitolo
livello: applica
minuti: 45
luogo: raro:lava
concetti: completing the square; quadratic formula and discriminant; relations between coefficients and roots; equations of higher degree and substitution; from the text to the equation
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Completing the square”, “Relations between coefficients and roots” and “Higher degree: reducing the structure”
c-x: 26*(sqrt(2)-1)
---
## [tit] The lava lake {#lago}

The Lacus ignis Coros fills the bottom of a pit crater 13 metres deep, and is 52 metres wide. Its surface cools into plates of dark crust; the convection of the lava beneath pushes them, breaks them and makes them sink, and in the fractures the lava stays incandescent. At about 1130 degrees one square metre of exposed lava radiates about 218 kilowatts, nineteen times the light that the star brings to one square metre of the planet. A lake like this stays liquid for years only if magma keeps rising and sinking back in the conduit.

Arrigo Sacchetti, the volcanologist of the outpost of {{colonia}} that studies the cooling of lava flows, has to prepare the rim of the pit for a round of measurements. He takes Livia Righini with him, and entrusts the sums to her. There are three problems, simple to state, and all three lead to a quadratic equation.

## [tit] A safety strip {#fascia}

The first problem concerns a safety strip around the lake, where nobody may linger without protection. The regulations ask for the strip to have the same area as the lake. The lake is roughly a circle of radius 26 metres; writing $x$ for the width of the strip, the outer circle has radius $26+x$, and the condition is
$$\pi(26+x)^2-\pi\cdot26^2=\pi\cdot26^2,\qquad\text{that is}\qquad(26+x)^2=2\cdot26^2.$$
The equation is already in the most convenient form: a square equal to a positive number. The solutions are $26+x=26\sqrt2$ or $26+x=-26\sqrt2$. The second would give a negative width and is ruled out by the meaning of the problem. What is left is $x=26(\sqrt2-1)\approx{{x|1}}$ metres. The check is immediate: with an outer radius of about 36.8 metres the area of the large circle is twice that of the lake.

The factor $\pi$ disappeared in the first step, and with it every dependence on the exact form of the number. The same calculation, repeated for a lake of any radius $R$, gives a strip of width $R(\sqrt2-1)$, about 41% of the radius: the width grows in proportion to the lake, and the rule holds for every circular crater.

Livia notes that the calculation was easy because the unknown appeared only inside a square. Arrigo answers that every quadratic equation can be brought to that form, and that the procedure has a name: completing the square.

## [tit] Completing the square {#completare}

Consider the equation $x^2+6x+5=0$. The first step isolates the terms that will have to form a square: $x^2+6x=-5$. A square of the type $(x+h)^2$ expands into $x^2+2hx+h^2$; to obtain the term $6x$ we need $h=3$, and the term $h^2=9$ is missing. Adding 9 to both sides,
$$x^2+6x+9=4,\qquad\text{that is}\qquad(x+3)^2=4.$$
Now $x+3=2$ or $x+3=-2$, and the solutions are $-1$ and $-5$. The check in the starting equation gives $1-6+5=0$ and $25-30+5=0$.

The procedure has a geometric picture, when $x$ is positive. The term $x^2$ is a square of side $x$; the term $6x$ is divided into two rectangles with sides $x$ and 3, set against two sides of the square. The figure obtained is a square of side $x+3$ with a corner missing, a small square of side 3 and area 9. Adding 9 means completing the figure. The drawing explains the choice of the number to be added; the algebraic identity $(x+3)^2=x^2+6x+9$ then holds for every $x$, negative ones included.

The same reasoning, applied to the general equation $ax^2+bx+c=0$ with $a\neq0$, leads to the quadratic formula. We divide by $a$, take the constant term to the right, add the square of half the coefficient of $x$, that is $b^2/(4a^2)$, and obtain
$$\left(x+\frac b{2a}\right)^2=\frac{b^2-4ac}{4a^2}.$$
The number $\Delta=b^2-4ac$ is called the discriminant. When it is positive or zero we can take the root, and
$$x=\frac{-b\pm\sqrt\Delta}{2a}.$$
Every step is an equivalent transformation: we divided by $a\neq0$ and added the same quantity to both sides.

## [tit] Shortcuts worth recognising {#scorciatoie}

The quadratic formula always works, but the structure of the equation often suggests a shorter road. If the constant term is missing, as in $3x^2-12x=0$, we take out $x$ and use the zero product law: $3x(x-4)=0$, so $x=0$ or $x=4$. If the term of the first degree is missing, as in $2x^2-50=0$, we isolate the square: $x^2=25$, and the solutions are $\pm5$. If the trinomial factorises at sight, like $x^2-5x+6=(x-2)(x-3)$, the solutions can be read in the factors.

When the coefficient of $x$ is even it is convenient to use the reduced formula, which avoids carrying around useless factors of 2. Writing $b=2k$, the formula becomes
$$x=\frac{-k\pm\sqrt{k^2-ac}}{a}.$$
For the equation of the safety strip, expanded, $x^2+52x-676=0$, we have $k=26$ and $k^2-ac=676+676=1352$, from which $x=-26\pm\sqrt{1352}=-26\pm26\sqrt2$, the same result obtained before. Livia concludes that the choice of method is part of the solution: every correct road leads to the same solution set, but some are shorter and leave less room for mistakes in the calculation.

## [tit] The discriminant decides {#discriminante}

The second problem concerns a rectangular platform for the instruments, to be mounted on the rim of the pit. The frame available is 40 metres long, and has to become the perimeter of the platform; Arrigo asks what area can be obtained. If one side is $x$, the other is $20-x$, and for a fixed area $A$ we have
$$x(20-x)=A,\qquad\text{that is}\qquad x^2-20x+A=0.$$
The discriminant is $\Delta=400-4A$. With $A=96$ square metres we have $\Delta=16$ and two solutions, $x=(20\pm4)/2$, that is 8 and 12: the platform measures 8 metres by 12. With $A=100$ the discriminant is zero, there is a single solution, $x=10$, and the platform is a square. With $A=110$ the discriminant is negative, $-40$, and no real number solves the equation: with 40 metres of frame we cannot enclose a rectangle of 110 square metres.

The sign of the discriminant therefore has a concrete meaning: it says whether the problem is possible. The limiting case, $\Delta=0$, corresponds to the greatest area, obtained with the square. The check on the sign of $\Delta$ always comes before taking the root.

On the graph the situation is clear. The graph of the function $y=x^2-20x+A$ is a parabola opening upwards; as $A$ varies the parabola moves up or down without changing shape. For $A<100$ it cuts the horizontal axis at two points, for $A=100$ it touches it, for $A>100$ it stays entirely above.

::: figura calcolo-math-c04
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,228.12,552,228.12],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,284,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,262.12],"s":"x (m)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[115,228.12,115,233.12],"c":"ax"},{"t":"text","p":[115,247.12],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[205,228.12,205,233.12],"c":"ax"},{"t":"text","p":[205,247.12],"s":"8","c":"muted","size":12,"a":"middle"},{"t":"line","p":[295,228.12,295,233.12],"c":"ax"},{"t":"text","p":[295,247.12],"s":"10","c":"muted","size":12,"a":"middle"},{"t":"line","p":[385,228.12,385,233.12],"c":"ax"},{"t":"text","p":[385,247.12],"s":"12","c":"muted","size":12,"a":"middle"},{"t":"line","p":[475,228.12,475,233.12],"c":"ax"},{"t":"text","p":[475,247.12],"s":"14","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,228.12,52,228.12],"c":"ax"},{"t":"text","p":[43,232.12],"s":"0","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,154,52,154],"c":"ax"},{"t":"text","p":[43,158],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,79.88,52,79.88],"c":"ax"},{"t":"text","p":[43,83.88],"s":"20","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[61,57.35],[66.2,66.16],[71.4,74.77],[76.6,83.18],[81.8,91.4],[87,99.41],[92.2,107.23],[97.4,114.85],[102.6,122.27],[107.8,129.5],[113,136.53],[118.2,143.36],[123.4,149.99],[128.6,156.42],[133.8,162.65],[139,168.69],[144.2,174.53],[149.4,180.17],[154.6,185.62],[159.8,190.86],[165,195.91],[170.2,200.76],[175.4,205.41],[180.6,209.86],[185.8,214.12],[191,218.18],[196.2,222.04],[201.4,225.7],[206.6,229.16],[211.8,232.43],[217,235.5],[222.2,238.37],[227.4,241.04],[232.6,243.51],[237.8,245.79],[243,247.87],[248.2,249.75],[253.4,251.43],[258.6,252.92],[263.8,254.2],[269,255.29],[274.2,256.18],[279.4,256.87],[284.6,257.37],[289.8,257.67],[295,257.76],[300.2,257.67],[305.4,257.37],[310.6,256.87],[315.8,256.18],[321,255.29],[326.2,254.2],[331.4,252.92],[336.6,251.43],[341.8,249.75],[347,247.87],[352.2,245.79],[357.4,243.51],[362.6,241.04],[367.8,238.37],[373,235.5],[378.2,232.43],[383.4,229.16],[388.6,225.7],[393.8,222.04],[399,218.18],[404.2,214.12],[409.4,209.86],[414.6,205.41],[419.8,200.76],[425,195.91],[430.2,190.86],[435.4,185.62],[440.6,180.17],[445.8,174.53],[451,168.69],[456.2,162.65],[461.4,156.42],[466.6,149.99],[471.8,143.36],[477,136.53],[482.2,129.5],[487.4,122.27],[492.6,114.85],[497.8,107.23],[503,99.41],[508.2,91.4],[513.4,83.18],[518.6,74.77],[523.8,66.16],[529,57.35]],"c":"force3","w":2.4},{"t":"text","p":[295,275.76],"s":"A = 96","c":"force3","size":13,"a":"middle"},{"t":"poly","pts":[[61.17,28],[66.37,36.8],[71.57,45.39],[76.76,53.79],[81.96,62],[87.15,70],[92.35,77.81],[97.55,85.42],[102.74,92.83],[107.94,100.04],[113.13,107.06],[118.33,113.88],[123.53,120.5],[128.72,126.92],[133.92,133.15],[139.12,139.18],[144.31,145.01],[149.51,150.64],[154.7,156.08],[159.9,161.31],[165.1,166.35],[170.29,171.2],[175.49,175.84],[180.68,180.29],[185.88,184.54],[191.08,188.59],[196.27,192.44],[201.47,196.1],[206.67,199.56],[211.86,202.82],[217.06,205.88],[222.25,208.75],[227.45,211.42],[232.65,213.89],[237.84,216.16],[243.04,218.24],[248.23,220.11],[253.43,221.79],[258.63,223.28],[263.82,224.56],[269.02,225.65],[274.22,226.54],[279.41,227.23],[284.61,227.72],[289.8,228.02],[295,228.12],[300.2,228.02],[305.39,227.72],[310.59,227.23],[315.78,226.54],[320.98,225.65],[326.18,224.56],[331.37,223.28],[336.57,221.79],[341.77,220.11],[346.96,218.24],[352.16,216.16],[357.35,213.89],[362.55,211.42],[367.75,208.75],[372.94,205.88],[378.14,202.82],[383.33,199.56],[388.53,196.1],[393.73,192.44],[398.92,188.59],[404.12,184.54],[409.32,180.29],[414.51,175.84],[419.71,171.2],[424.9,166.35],[430.1,161.31],[435.3,156.08],[440.49,150.64],[445.69,145.01],[450.88,139.18],[456.08,133.15],[461.28,126.92],[466.47,120.5],[471.67,113.88],[476.87,107.06],[482.06,100.04],[487.26,92.83],[492.45,85.42],[497.65,77.81],[502.85,70],[508.04,62],[513.24,53.79],[518.43,45.39],[523.63,36.8],[528.83,28]],"c":"force2","w":2.4},{"t":"text","p":[295,219.12],"s":"A = 100","c":"force2","size":13,"a":"middle"},{"t":"poly","pts":[[109.46,28],[113.58,33.54],[117.71,38.95],[121.83,44.24],[125.95,49.4],[130.08,54.44],[134.2,59.36],[138.32,64.15],[142.45,68.82],[146.57,73.36],[150.69,77.78],[154.81,82.07],[158.94,86.24],[163.06,90.28],[167.18,94.2],[171.31,98],[175.43,101.67],[179.55,105.22],[183.68,108.64],[187.8,111.94],[191.92,115.11],[196.05,118.16],[200.17,121.08],[204.29,123.88],[208.41,126.56],[212.54,129.11],[216.66,131.54],[220.78,133.84],[224.91,136.02],[229.03,138.07],[233.15,140],[237.28,141.8],[241.4,143.48],[245.52,145.04],[249.65,146.47],[253.77,147.78],[257.89,148.96],[262.02,150.02],[266.14,150.95],[270.26,151.76],[274.38,152.44],[278.51,153],[282.63,153.44],[286.75,153.75],[290.88,153.94],[295,154],[299.12,153.94],[303.25,153.75],[307.37,153.44],[311.49,153],[315.62,152.44],[319.74,151.76],[323.86,150.95],[327.98,150.02],[332.11,148.96],[336.23,147.78],[340.35,146.47],[344.48,145.04],[348.6,143.48],[352.72,141.8],[356.85,140],[360.97,138.07],[365.09,136.02],[369.22,133.84],[373.34,131.54],[377.46,129.11],[381.59,126.56],[385.71,123.88],[389.83,121.08],[393.95,118.16],[398.08,115.11],[402.2,111.94],[406.32,108.64],[410.45,105.22],[414.57,101.67],[418.69,98],[422.82,94.2],[426.94,90.28],[431.06,86.24],[435.19,82.07],[439.31,77.78],[443.43,73.36],[447.55,68.82],[451.68,64.15],[455.8,59.36],[459.92,54.44],[464.05,49.4],[468.17,44.24],[472.29,38.95],[476.42,33.54],[480.54,28]],"c":"force","w":2.4},{"t":"text","p":[295,145],"s":"A = 110","c":"force","size":13,"a":"middle"},{"t":"circle","p":[205,228.12,4.5],"c":"force3"},{"t":"circle","p":[385,228.12,4.5],"c":"force3"},{"t":"circle","p":[295,228.12,4.5],"c":"force2"}]}
---
The parabola $y=x^2-20x+A$ for three areas of the platform. With $A=96$ it cuts the axis at 8 and at 12, with $A=100$ it touches it at 10, with $A=110$ it stays entirely above: with 40 metres of frame that area is out of reach.
:::

## [tit] A check without a calculator {#verifica}

Livia asks how the result for the strip, $x=26(\sqrt2-1)$, can be checked without a calculator. Arrigo suggests comparing the areas in another way: the strip has the same area as the lake if the outer circle has twice the area, that is if its radius is $\sqrt2$ times the inner one. Since $1.4^2=1.96$ and $1.42^2\approx2.02$, the factor lies between 1.4 and 1.42, and the outer radius between 36.4 and 36.9 metres. The width of the strip therefore lies between 10.4 and 10.9 metres, in agreement with the value calculated. Estimates of this kind go hand in hand with the calculation and immediately reveal a gross mistake, such as a strip of a hundred metres or of one metre.

## [tit] Sum and product of the roots {#vieta}

Livia remarks that the two solutions found for $A=96$, that is 8 and 12, are precisely the two sides of the platform, and that their sum is 20 and their product is 96: the coefficients of the equation, apart from the sign. This is a general fact. If a trinomial $ax^2+bx+c$ has the real roots $r_1$ and $r_2$, then it factorises into $a(x-r_1)(x-r_2)$; expanding and comparing the coefficients we obtain
$$r_1+r_2=-\frac ba,\qquad r_1\,r_2=\frac ca.$$
These relations make it possible to say a great deal about the roots without calculating them. If $c/a$ is negative, the roots always exist and have opposite signs: the discriminant $b^2-4ac$ is then greater than $b^2$, hence positive. If the product is positive, we must first check that the discriminant is not negative, and then the sign of the sum distinguishes two positive roots from two negative ones. In the case of the platform, a positive sum and a positive product say that, if the roots exist, they are both positive: exactly what is needed for two sides.

## [tit] Plates of crust and degree four {#superiore}

The third problem comes from a photograph. An almost rectangular plate of crust, seen from above, has a diagonal of 5 metres and an area of 12 square metres, and Arrigo wants its sides. With positive sides $x$ and $y$ we have $x^2+y^2=25$ and $xy=12$. Obtaining $y=12/x$ and substituting,
$$x^2+\frac{144}{x^2}=25,\qquad\text{that is}\qquad x^4-25x^2+144=0.$$
The equation is of the fourth degree, but it contains only even powers of $x$. Setting $t=x^2$, with $t\ge0$, it becomes $t^2-25t+144=0$, a quadratic equation with solutions 9 and 16. Both are positive and therefore allowed; from $x^2=9$ and $x^2=16$ follow $x=\pm3$ and $x=\pm4$, and the meaning of the problem leaves the positive values. The plate measures 3 metres by 4. The two positive solutions of the equation in $x$ are the two sides of the plate, swapped with each other: the symmetry of the problem, in which $x$ and $y$ play the same role, is found again in the solutions.

Substitution is the general strategy for higher degrees: we look for a structure that reduces the problem to one already known. When the structure is missing, for polynomials with integer coefficients we look for rational roots with Ruffini’s rule, lowering the degree by one for each root found. A polynomial of degree $n$ has at most $n$ distinct real zeros, because every zero corresponds to a factor of the first degree.

## What remains {#bilancio}

A quadratic equation is solved by completing the square, and the quadratic formula is that completion done once and for all. The discriminant says how many real solutions exist, and in a concrete problem it says whether the problem is possible; the case $\Delta=0$ often signals a maximum or a minimum. The sum and the product of the roots can be read in the coefficients and make it possible to predict their signs. Equations with even powers alone are lowered in degree by a substitution, checking that the new unknown respects its own constraint. At the end of the day the safety strip is marked out, a little less than eleven metres wide, and the platform of 8 by 12 is mounted.

## Check questions {#controllo}

::: esercizio [tit] Completing the square [medio]
Solve $x^2-8x+7=0$ by completing the square, and check with the sum and the product of the roots.
>>> soluzione
We write $x^2-8x=-7$ and add 16: $(x-4)^2=9$, so $x-4=\pm3$ and the solutions are 1 and 7. Sum $1+7=8=-b/a$ and product $7=c/a$: the check works.
:::

::: esercizio [blocco] An impossible area [medio]
With 30 metres of frame, can a rectangular platform of 60 square metres be built? Answer with the discriminant.
>>> soluzione
With sides $x$ and $15-x$ the equation is $x^2-15x+60=0$, with discriminant $225-240=-15$, negative: no real solution. The greatest area with 30 metres of perimeter is that of the square of side 7.5 m, about 56 square metres, less than 60.
:::

::: esercizio A biquadratic [medio]
Solve $x^4-10x^2+9=0$ with the substitution $t=x^2$.
>>> soluzione
The equation becomes $t^2-10t+9=0$, with solutions $t=1$ and $t=9$, both positive. From $x^2=1$ and $x^2=9$ follow the four solutions $\pm1$ and $\pm3$. If a solution in $t$ were negative, it would have to be discarded, because a real square cannot be negative.
:::
