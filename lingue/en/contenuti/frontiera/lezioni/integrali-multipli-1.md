---
unit: integrali-multipli-1
titolo: The double integral and Fubini's theorem
sottotitolo: From strips to columns, and from columns to sections
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Rain volume over an area
A storm passes over a valley three kilometres wide and two deep. The rain gauges say that thirty millimetres fell in the west, forty in the east, and that towards the north the rain decreases. The lake at the bottom of the valley must receive all that water. How many cubic metres?
:::

With uniform rain a multiplication would do: height times area. Here the height changes from point to point, in two directions. The problem is that of the area under a curve, raised by one dimension: above a region of the plane there is an irregular roof, and we need the volume beneath it. The surprise is that finding it requires no new theory. It is enough to know how to integrate one variable at a time.

## The idea in words {#idea}

::: idea A loaf can be measured in two ways
We can cut the loaf into small cubes and add up the volumes of the little columns. Or cut it into slices, measure the area of every slice and add up the slices. The bread is the same, and the two calculations give the same number. The first way **defines** the volume, the second **calculates** it.
:::

The columns are the natural heirs of Riemann's strips. We cover the base with a chessboard of small squares, on each we raise a column with the height the roof has at that point, and we add up the volumes. As the squares shrink the steps merge into the roof.

The slices are the trick. Once a position $x$ is fixed, the section is a plane figure, and its area is an ordinary integral in $y$. That area depends on $x$: it is a function of a single variable, and adding it up along $x$ is another ordinary integral. A two-dimensional problem has become two one-dimensional ones.

The analogy of the loaf has two limits.

- The roof can go below the base. In that case the columns count as negative volumes, and the integral gives the difference between what lies above and what lies below.
- The height can be anything other than a length: a density, a temperature, a probability. Then the integral is a mass, an average, the probability of an event.

## The guided experiment {#esperimento}

::: previsione Volume estimate with few columns
The roof $4-x^2-y^2$ covers a square of side $1$. The exact volume is $3.333$. Using **a single** column, with the height taken at the centre, we get:
( ) about $2.5$
(x) $3.5$
( ) about $5$
>>> esito
At the centre, at $(0.5;\,0.5)$, the roof is $3.5$ high. The error is $5\%$ with one column, and is divided by four every time the side is halved: $3.375$ with four columns, $3.344$ with sixteen. The centre of the cell almost balances what sticks out with what is missing.
:::

::: laboratorio doppi
{"f":"4-x^2-y^2","x":[0,1],"y":[0,1],"n":2,"scelte":[{"nome":"a domed roof","f":"4-x^2-y^2","x":[0,1],"y":[0,1],"n":2},{"nome":"the rain in the valley","f":"30+4*x-2*y","x":[0,3],"y":[0,2],"n":3},{"nome":"hills","f":"2+sin(3*x)*cos(2*y)","x":[-1.5,1.5],"y":[-1.5,1.5],"n":6},{"nome":"above and below","f":"x*y","x":[-1,1],"y":[-1,1],"n":8}]}
---
Increase the columns and watch the steps merge into the orange net. With the rain, how many columns are needed for the exact volume? Why? In the last choice turn the view: where are the red columns, and why is the sum zero?
:::

For the rain one is enough: on a flat sloping roof the height at the centre is the exact average. In “above and below” the four corners cancel in pairs. The volume of bread, without a sign, would be $1$; the integral is $0$.

## The formalism {#formalismo}

::: definizione Double integral
Divide the rectangle $R=[a,b]\times[c,d]$ into cells of sides $\Delta x$, $\Delta y$, and choose a point in each. If the sums

$$\sum_{i,j}f(x_i,y_j)\,\Delta x\,\Delta y$$

approach a number as the cells shrink, however the points are chosen, that number is $\iint_Rf\,dA$. For a continuous $f$ this always happens.
:::

::: lettura A column, a slice
{"w":412,"h":282,"items":[{"t":"poly","pts":[[66,216],[288.0,255.0],[364.0,201.0],[142.0,162.0]],"close":true,"c":"muted","w":1.6},{"t":"line","p":[103.0,222.5,179.0,168.5],"c":"muted","w":1},{"t":"line","p":[140.0,229.0,216.0,175.0],"c":"muted","w":1},{"t":"line","p":[177.0,235.5,253.0,181.5],"c":"muted","w":1},{"t":"line","p":[214.0,242.0,290.0,188.0],"c":"muted","w":1},{"t":"line","p":[251.0,248.5,327.0,194.5],"c":"muted","w":1},{"t":"line","p":[85.0,202.5,307.0,241.5],"c":"muted","w":1},{"t":"line","p":[104.0,189.0,326.0,228.0],"c":"muted","w":1},{"t":"line","p":[123.0,175.5,345.0,214.5],"c":"muted","w":1},{"t":"poly","pts":[[232.5,245.2],[232.5,117.1],[235.7,114.9],[238.8,113.0],[242.0,111.4],[245.2,109.9],[248.3,108.6],[251.5,107.6],[254.7,106.7],[257.8,106.0],[261.0,105.5],[264.2,105.1],[267.3,104.8],[270.5,104.6],[273.7,104.4],[276.8,104.3],[280.0,104.2],[283.2,104.1],[286.3,103.9],[289.5,103.7],[292.7,103.4],[295.8,103.0],[299.0,102.4],[302.2,101.7],[305.3,100.9],[308.5,99.8],[308.5,191.2]],"close":true,"c":"force2","w":2.8,"parte":"s"},{"t":"line","p":[242.0,238.5,242.0,111.4],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[251.5,231.8,251.5,107.6],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[261.0,225.0,261.0,105.5],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[270.5,218.2,270.5,104.6],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[280.0,211.5,280.0,104.2],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[289.5,204.8,289.5,103.7],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[299.0,198.0,299.0,102.4],"c":"force2","w":1,"parte":"s"},{"t":"poly","pts":[[122.0,209.0],[159.0,215.5],[178.0,202.0],[141.0,195.5]],"close":true,"c":"force3","w":2.8,"parte":"b"},{"t":"poly","pts":[[122.0,73.9],[159.0,80.4],[178.0,66.9],[141.0,60.4]],"close":true,"c":"force","w":2.8,"parte":"h"},{"t":"line","p":[122.0,209.0,122.0,73.9],"c":"force","w":2.4,"parte":"h"},{"t":"line","p":[159.0,215.5,159.0,80.4],"c":"force","w":2.4,"parte":"h"},{"t":"line","p":[178.0,202.0,178.0,66.9],"c":"force","w":2.4,"parte":"h"},{"t":"line","p":[141.0,195.5,141.0,60.4],"c":"force","w":2.4,"parte":"h"},{"t":"poly","pts":[[66.0,84.9],[73.4,83.9],[80.8,83.1],[88.2,82.4],[95.6,81.9],[103.0,81.6],[110.4,81.5],[117.8,81.7],[125.2,82.2],[132.6,82.9],[140.0,83.9],[147.4,85.1],[154.8,86.7],[162.2,88.5],[169.6,90.6],[177.0,92.9],[184.4,95.5],[191.8,98.3],[199.2,101.4],[206.6,104.6],[214.0,108.0],[221.4,111.5],[228.8,115.2],[236.2,118.9],[243.6,122.8],[251.0,126.6],[258.4,130.4],[265.8,134.2],[273.2,138.0],[280.6,141.6],[288.0,145.1]],"c":"muted","w":1.3},{"t":"poly","pts":[[85.0,75.4],[92.4,74.5],[99.8,73.6],[107.2,72.9],[114.6,72.4],[122.0,72.1],[129.4,72.1],[136.8,72.3],[144.2,72.7],[151.6,73.4],[159.0,74.4],[166.4,75.7],[173.8,77.2],[181.2,79.0],[188.6,81.1],[196.0,83.4],[203.4,86.0],[210.8,88.9],[218.2,91.9],[225.6,95.1],[233.0,98.5],[240.4,102.1],[247.8,105.7],[255.2,109.5],[262.6,113.3],[270.0,117.1],[277.4,121.0],[284.8,124.8],[292.2,128.5],[299.6,132.2],[307.0,135.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[104.0,72.4],[111.4,71.4],[118.8,70.6],[126.2,69.9],[133.6,69.4],[141.0,69.1],[148.4,69.1],[155.8,69.2],[163.2,69.7],[170.6,70.4],[178.0,71.4],[185.4,72.6],[192.8,74.2],[200.2,76.0],[207.6,78.1],[215.0,80.4],[222.4,83.0],[229.8,85.8],[237.2,88.9],[244.6,92.1],[252.0,95.5],[259.4,99.0],[266.8,102.7],[274.2,106.5],[281.6,110.3],[289.0,114.1],[296.4,117.9],[303.8,121.7],[311.2,125.5],[318.6,129.1],[326.0,132.6]],"c":"muted","w":1.3},{"t":"poly","pts":[[123.0,71.5],[130.4,70.6],[137.8,69.7],[145.2,69.0],[152.6,68.5],[160.0,68.2],[167.4,68.2],[174.8,68.4],[182.2,68.8],[189.6,69.5],[197.0,70.5],[204.4,71.7],[211.8,73.3],[219.2,75.1],[226.6,77.2],[234.0,79.5],[241.4,82.1],[248.8,84.9],[256.2,88.0],[263.6,91.2],[271.0,94.6],[278.4,98.2],[285.8,101.8],[293.2,105.6],[300.6,109.4],[308.0,113.2],[315.4,117.1],[322.8,120.9],[330.2,124.6],[337.6,128.2],[345.0,131.8]],"c":"muted","w":1.3},{"t":"poly","pts":[[142.0,67.7],[149.4,66.7],[156.8,65.8],[164.2,65.2],[171.6,64.7],[179.0,64.4],[186.4,64.3],[193.8,64.5],[201.2,64.9],[208.6,65.6],[216.0,66.6],[223.4,67.9],[230.8,69.4],[238.2,71.2],[245.6,73.3],[253.0,75.7],[260.4,78.3],[267.8,81.1],[275.2,84.1],[282.6,87.4],[290.0,90.8],[297.4,94.3],[304.8,98.0],[312.2,101.7],[319.6,105.5],[327.0,109.4],[334.4,113.2],[341.8,117.0],[349.2,120.7],[356.6,124.4],[364.0,127.9]],"c":"muted","w":1.3},{"t":"poly","pts":[[66.0,84.9],[69.8,82.4],[73.6,80.2],[77.4,78.3],[81.2,76.7],[85.0,75.4],[88.8,74.4],[92.6,73.7],[96.4,73.1],[100.2,72.7],[104.0,72.4],[107.8,72.2],[111.6,72.1],[115.4,72.0],[119.2,71.8],[123.0,71.5],[126.8,71.2],[130.6,70.6],[134.4,69.9],[138.2,68.9],[142.0,67.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[121.5,81.9],[125.3,79.4],[129.1,77.2],[132.9,75.3],[136.7,73.7],[140.5,72.5],[144.3,71.4],[148.1,70.7],[151.9,70.1],[155.7,69.7],[159.5,69.4],[163.3,69.2],[167.1,69.1],[170.9,69.0],[174.7,68.8],[178.5,68.5],[182.3,68.2],[186.1,67.6],[189.9,66.9],[193.7,65.9],[197.5,64.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[177.0,92.9],[180.8,90.4],[184.6,88.2],[188.4,86.3],[192.2,84.7],[196.0,83.4],[199.8,82.4],[203.6,81.6],[207.4,81.1],[211.2,80.7],[215.0,80.4],[218.8,80.2],[222.6,80.1],[226.4,80.0],[230.2,79.8],[234.0,79.5],[237.8,79.2],[241.6,78.6],[245.4,77.9],[249.2,76.9],[253.0,75.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[232.5,117.1],[236.3,114.5],[240.1,112.3],[243.9,110.5],[247.7,108.9],[251.5,107.6],[255.3,106.6],[259.1,105.8],[262.9,105.2],[266.7,104.8],[270.5,104.6],[274.3,104.4],[278.1,104.3],[281.9,104.1],[285.7,103.9],[289.5,103.7],[293.3,103.3],[297.1,102.8],[300.9,102.0],[304.7,101.1],[308.5,99.8]],"c":"muted","w":1.3},{"t":"poly","pts":[[288.0,145.1],[291.8,142.6],[295.6,140.4],[299.4,138.5],[303.2,137.0],[307.0,135.7],[310.8,134.7],[314.6,133.9],[318.4,133.3],[322.2,132.9],[326.0,132.6],[329.8,132.5],[333.6,132.3],[337.4,132.2],[341.2,132.0],[345.0,131.8],[348.8,131.4],[352.6,130.9],[356.4,130.1],[360.2,129.1],[364.0,127.9]],"c":"muted","w":1.3},{"t":"text","p":[116,236],"s":"Δx Δy","c":"force3","size":16,"parte":"b"},{"t":"text","p":[84,128],"s":"f","c":"force","size":19,"i":true,"parte":"h"},{"t":"text","p":[330,176],"s":"A(x)","c":"force2","size":17,"parte":"s"},{"t":"text","p":[300,272],"s":"x","c":"muted","size":17,"i":true},{"t":"text","p":[380,214],"s":"y","c":"muted","size":17,"i":true}]}
---
$$\iint_Rf\,dA\approx\sum\parte{h}{f(x_i,y_j)}\,\parte{b}{\Delta x\,\Delta y}\qquad\parte{s}{A(x)=\int_c^df(x,y)\,dy}$$

[b] $\Delta x\,\Delta y$ : the area of the base of a column, which in the limit is written $dA$
[h] $f(x_i,y_j)$ : the height of the roof above the cell
[s] $A(x)$ : the area of a slice: $x$ is held still, we integrate in $y$
:::

::: legge Fubini's theorem, on the rectangle
If $f$ is continuous on $[a,b]\times[c,d]$,

$$\iint_Rf\,dA=\int_a^b\!\left(\int_c^df(x,y)\,dy\right)\!dx=\int_c^d\!\left(\int_a^bf(x,y)\,dx\right)\!dy.$$
:::

We calculate from the inside. In the inner integral the other variable is a fixed number, as in partial derivatives. The result contains only the outer variable, and the outer integral gives a number.

The usual rules hold: the integral of a sum is the sum of the integrals, constants come out, a larger function has a larger integral. One shortcut is often used: if $f(x,y)=g(x)\,h(y)$ on a rectangle, the integral splits into a product,

$$\iint_Rg(x)\,h(y)\,dA=\int_a^bg(x)\,dx\cdot\int_c^dh(y)\,dy.$$

**The average.** The uniform height that would give the same volume is $\bar f=\dfrac1{|R|}\iint_Rf\,dA$, where $|R|$ is the area of the base. It is the right way of saying “the average rain in the valley”.

::: approfondimento Method of indivisibles
Calculating a volume by slicing it is an ancient idea. Archimedes compared the slices of a sphere with those of a cone and a cylinder, ideally hung on a balance, and found that the sphere fills two thirds of the cylinder containing it: he was so proud of it that he wanted the figure on his own tomb. In China, in the fifth century, Zu Geng formulated the principle in general: two solids with sections of equal area at every height have equal volume. In 1615 Kepler, made suspicious by the way a merchant measured the wine for his wedding by dipping a rod into the barrel, wrote a book on the volumes of barrels. Twenty years later Bonaventura Cavalieri gave the principle the name with which it is studied at school. What everybody lacked was a rule for adding up the slices without inventing a different trick each time. The rule is the integral.
:::

## The proofs {#dimostrazione}

**Why the two roads lead to the same number.** The sums are finite, and can be grouped by columns or by rows:

$$\sum_{i,j}f(x_i,y_j)\,\Delta x\,\Delta y=\sum_i\Big(\sum_jf(x_i,y_j)\,\Delta y\Big)\Delta x=\sum_j\Big(\sum_if(x_i,y_j)\,\Delta x\Big)\Delta y.$$

With $i$ fixed, the sum in brackets approximates the area of the slice $A(x_i)$. A function continuous on a closed rectangle is continuous in a **uniform** way: chosen an error $\varepsilon$, there is a cell size for which $f$ varies by less than $\varepsilon$ inside each of them, wherever it lies.

Hence the error on each slice is at most $\varepsilon(d-c)$, the same for all. Adding up the slices, the total error is at most $\varepsilon(d-c)(b-a)$: it tends to zero with $\varepsilon$, and the double limit gives $\int_a^bA(x)\,dx$. Exchanging the roles we get the other order. $\square$

Uniformity is the delicate point. If the errors of the slices were different and without a common bound, adding them up could give anything.

## Worked examples {#esempi}

::: esempio Iterated integral of a rainfall
With $x$ eastwards and $y$ northwards, in kilometres, $p=30+4x-2y$ millimetres fell. The valley is $[0,3]\times[0,2]$.

**The inner one, in $y$.** $\int_0^2(30+4x-2y)\,dy=60+8x-4=56+8x$.

**The outer one, in $x$.** $\int_0^3(56+8x)\,dx=168+36=204$.

**The units.** Millimetres times square kilometres: one millimetre over one square kilometre is a thousand cubic metres. $204\,000$ m³ of water fell, on average $\tfrac{204}6=34$ millimetres.
:::

::: esempio Integrand with separated variables
Calculate $\iint_Rx\,e^{-y}\,dA$ on $[0,2]\times[0,1]$.

**The separation.** $\int_0^2x\,dx\cdot\int_0^1e^{-y}\,dy=2\left(1-\tfrac1e\right)=1.264$.

**Where we meet it.** In probability: if the density of two quantities is a product, the two are independent, and the probability of a rectangle is the product of the probabilities of its sides.
:::

::: esempio Choice of the order of integration
Calculate $\iint_Ry\cos(xy)\,dA$ on $[0,1]\times[0,\pi]$.

**First in $y$.** An integration by parts is needed, with $x$ in the denominator: unpleasant.

**First in $x$.** $\int_0^1y\cos(xy)\,dx=\big[\sin(xy)\big]_0^1=\sin y$, and $\int_0^\pi\sin y\,dy=2$.

**The lesson.** The result is the same, the effort is quite different. Before starting it is worth looking at both orders.
:::

The program compares columns with slices for the domed roof, and measures how the error falls.

```python Ever thinner columns
def f(x, y):
    return 4 - x * x - y * y

def columns(n):
    h = 1 / n
    centres = [(k + 0.5) * h for k in range(n)]
    return sum(f(x, y) for x in centres for y in centres) * h * h

exact = 10 / 3
before = None
for n in (1, 2, 4, 8, 16, 32):
    error = columns(n) - exact
    ratio = "" if before is None else f"divided by {before / error:.2f}"
    print(f"{n * n:5} columns  {columns(n):.6f}  {error:.6f}  {ratio}")
    before = error
>>> uscita
    1 columns  3.500000  0.166667  
    4 columns  3.375000  0.041667  divided by 4.00
   16 columns  3.343750  0.010417  divided by 4.00
   64 columns  3.335938  0.002604  divided by 4.00
  256 columns  3.333984  0.000651  divided by 4.00
 1024 columns  3.333496  0.000163  divided by 4.00
```

Doubling the divisions per side the error is divided by four, as in one dimension. The columns, though, become four times as many: in ten dimensions the same precision would require a prohibitive number.

## Common mistakes {#errori}

::: errore Variable constant in the inner integral
In $\int_0^2(30+4x-2y)\,dy$ the term $4x$ is a constant, and gives $8x$. Integrating it as $2x^2$ mixes up the two variables.
:::

::: errore Swapped limits and differentials
In $\int_0^3\int_0^2f\,dy\,dx$ the inner limits, $0$ and $2$, are those of $y$, the inner differential. Changing the order they travel together with their variable: $\int_0^2\int_0^3f\,dx\,dy$.
:::

::: errore Separation of a sum into a product
$\iint(x+y)\,dA$ is a sum of two integrals. The product shortcut holds for $g(x)\,h(y)$ on a rectangle, and only there.
:::

## Exercises {#esercizi}

::: esercizio Volume under an inclined plane [base]
Find the volume under $z=6-x-2y$ above $[0,2]\times[0,1]$, in both orders.
>>> soluzione
**First $y$.** $\int_0^1(6-x-2y)\,dy=5-x$, then $\int_0^2(5-x)\,dx=8$.
---
**First $x$.** $\int_0^2(6-x-2y)\,dx=10-4y$, then $\int_0^1(10-4y)\,dy=8$.
---
**The check.** At the centre, at $(1;\,0.5)$, the height is $4$ and the area $2$: on a flat roof the product is exact.
:::

::: esercizio Riemann sum on four columns [base]
Estimate $\iint_R(x^2+y)\,dA$ on $[0,2]\times[0,2]$ with four columns, height at the centre. Compare with the exact value.
>>> soluzione
**The centres.** $x,y\in\{0.5;\,1.5\}$, bases of area $1$.
---
**The sum.** $0.75+1.75+2.75+3.75=9$.
---
**The exact value.** $\int_0^2(2x^2+2)\,dx=\tfrac{16}3+4=\tfrac{28}3=9.33$. The whole error comes from $x^2$: the part linear in $y$ is already right.
:::

::: esercizio Mean temperature of a plate [medio]
A plate $[0,1]\times[0,1]$ has temperature $T=20+60\sin(\pi x)\,y$ degrees. Find the average temperature. At which point of the side $x=\tfrac12$ do we read exactly that value?
>>> soluzione
**The constant part.** It gives $20$.
---
**The product.** $60\int_0^1\sin(\pi x)\,dx\cdot\int_0^1y\,dy=60\cdot\tfrac2\pi\cdot\tfrac12=\tfrac{60}\pi=19.1$.
---
**The average.** $39.1$ degrees. For $x=\tfrac12$, $20+60y=39.1$ at $y=\tfrac1\pi=0.318$.
:::

::: esercizio Square of an integral as a double integral [medio]
Show that $\left(\int_0^1f(x)\,dx\right)^2=\iint_{[0,1]^2}f(x)\,f(y)\,dA$. Use it with $f(x)=e^{-x^2}$: what does the integrand become?
>>> soluzione
**The name of the variable.** $\int_0^1f(x)\,dx=\int_0^1f(y)\,dy$: the letter inside an integral is a dummy.
---
**The product.** Read from right to left, the shortcut for products gives the claim.
---
**The Gaussian.** $e^{-x^2}e^{-y^2}=e^{-(x^2+y^2)}$: it depends only on the distance from the origin. It is the clue with which, two lessons on, the area under the bell will be calculated.
:::

::: esercizio Failure of the exchange of orders [avanzato]
Let $f(x,y)=\dfrac{x-y}{(x+y)^3}$ on $[0,1]\times[0,1]$. Knowing that an antiderivative in $y$ is $\dfrac y{(x+y)^2}$, calculate the two iterated integrals. What went wrong?
>>> soluzione
**First in $y$.** $\Big[\tfrac y{(x+y)^2}\Big]_0^1=\tfrac1{(1+x)^2}$, and $\int_0^1\tfrac{dx}{(1+x)^2}=\tfrac12$.
---
**First in $x$.** Exchanging the letters $f$ changes sign: the other order gives $-\tfrac12$.
---
**The fault.** Near the origin $f$ is unbounded, and the hypothesis of continuity is missing. The positive part and the negative part have infinite volume: the result depends on how they are made to cancel, as in a series that converges only thanks to its signs.
:::

## Did you get it? {#domande}

::: domanda Result of the inner integral
In $\int_0^1\int_0^2f(x,y)\,dy\,dx$ the inner part has been calculated. The result is:
( ) A number. | The number comes after the second integral.
(x) A function of $x$. | It is the area of the section, which changes as the slice moves.
( ) A function of $y$. | $y$ has been summed over, and has disappeared from the result.
:::

::: domanda Conclusions from a zero double integral
$\iint_Rf\,dA=0$. What can we conclude?
( ) $f$ is zero everywhere. | That would follow knowing also that $f\ge0$ and is continuous.
( ) The region has zero area. | A large region can give zero by cancellation.
(x) The average of $f$ on $R$ is zero. | The average is the integral divided by the area: the volume above balances the one below.
:::

::: domanda Scaling of an integral over a rectangle
If $f=5$ is constant and both sides of the rectangle are doubled, the integral:
( ) Doubles. | It doubles for each of the two sides.
(x) Is multiplied by four. | The area of the base is multiplied by four, the height stays.
( ) Is multiplied by eight. | We would have to double the height too.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The double integral is the limit of a sum of columns: height times area of the base.
- To calculate it we slice: an inner integral with one variable held still, then an outer one.
- On a rectangle, for a continuous function, the two orders give the same number.
- Divided by the area of the base, the integral is the average.
:::

**Before this lesson**: [The definite integral](unit:integrali-propri-e-impropri-1), [Partial derivatives and gradient](unit:funzioni-di-piu-variabili-1).

**After this lesson**: [Integration over general regions](unit:integrali-multipli-2).

**Further reading**: Archimedes, *The Method*; M. Bramanti, C. D. Pagani and S. Salsa, *Analisi matematica 2*, the chapter on multiple integrals.
