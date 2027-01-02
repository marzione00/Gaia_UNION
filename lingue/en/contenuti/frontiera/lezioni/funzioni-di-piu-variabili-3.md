---
unit: funzioni-di-piu-variabili-3
titolo: The chain rule and second derivatives
sottotitolo: Differentiating composite functions, curves hidden in an equation, surfaces that bend
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Derivative along a path
In a hall the temperature $T(x,y)$ depends on the place. A person crosses the hall following a trajectory $(x(t),y(t))$, and a thermometer in their pocket shows a number that changes in time. At what rate? The hall is still, the person moves: the rate depends on both the slope of the field and the velocity.
:::

When quantities are nested inside one another, calculating derivatives becomes a bookkeeping of paths: how much every variable influences, along every road. In this lesson we learn to keep it in order. Then we take a step beyond the tangent plane and describe how a surface curves, with four second derivatives gathered in a matrix. They are the tools with which, in the next station, we shall look for maxima and minima.

## The idea in words {#idea}

::: idea Adding the contributions of every road
If $z$ depends on $x$ and on $y$, and both depend on $t$, a small change of $t$ reaches $z$ by two roads. Along each the effects multiply, like the ratios of a train of gears. At the end the contributions of the roads add up.
:::

It is the way a rise in the price of oil reaches the price of bread: through transport, through fertilisers, through the oven. On every road the sensitivities multiply, and the total effect is the sum. If a road is missing its contribution is zero; if a sensitivity is negative that road offsets the others.

For curvature we need another image. A horse's saddle bends upwards from head to tail and downwards from one flank to the other. A single number is insufficient to describe it: we need the curvature in $x$, that in $y$, and a third quantity saying how twisted the surface is, that is how much the slope in $x$ changes as we move in $y$.

The analogy of prices has two limits.

- In the economy effects arrive at different times. Here they are instantaneous, and hold for very small changes.
- The roads of an economy can form cycles. In the chain rule the path goes from the variables to the result without returns.

## The guided experiment {#esperimento}

::: previsione Saddle point with positive pure derivatives
$f=x^2+3xy+y^2$. Along the $x$ axis it is a parabola going up, along the $y$ axis too. What is the origin?
( ) a minimum, because it goes up in both directions
( ) a maximum
(x) a saddle
>>> esito
Along $y=-x$ we have $f=x^2-3x^2+x^2=-x^2$: it goes down. The mixed term, invisible on the axes, wins on the diagonal. Looking at two directions is not enough, and the mixed derivative is there for this.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"x^2+3*x*y+y^2","x":[-3,3],"x0":0,"y0":0,"angolo":0,"scelte":[{"nome":"x² + 3xy + y²","f":"x^2+3*x*y+y^2","x":[-3,3],"x0":0,"y0":0,"angolo":0},{"nome":"x² + xy + y²","f":"x^2+x*y+y^2","x":[-3,3],"x0":0,"y0":0,"angolo":0},{"nome":"x³ − 3xy²","f":"x^3-3*x*y^2","x":[-3,3],"x0":0,"y0":0,"angolo":0}]}
---
Stay at the origin and turn the direction: does the profile below the map bend upwards or downwards? For which angles does it change? In the second function the mixed term is smaller: what happens? In the third count how many times the profile turns over in one round.
:::

In the first the profile is upwards around $45°$ and downwards around $135°$. In the second it is always upwards: the mixed term is too weak to win. In the third the curvature is zero in every direction, and the profile is a cubic; the landscape has three climbs and three descents, and it is called a monkey saddle, because there is room for the tail too.

## The formalism {#formalismo}

::: legge Chain rule
If $z=f(x,y)$ with $x=x(t)$, $y=y(t)$, all smooth,

$$\frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}=\nabla f\cdot\mathbf r'(t).$$

If $x$ and $y$ depend on several variables, we write a line like this for each of them.
:::

::: lettura The roads from t to z
{"w":412,"h":212,"items":[{"t":"arrow","p":[74,92,176,52],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[234,52,336,92],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[74,120,176,160],"c":"force2","w":3,"parte":"b"},{"t":"arrow","p":[234,160,336,120],"c":"force2","w":3,"parte":"b"},{"t":"rect","p":[23.0,86,46,40],"c":"body","r":9},{"t":"text","p":[46,112],"s":"t","c":"ax","size":19,"i":true},{"t":"rect","p":[182.0,24,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[205,50],"s":"x","c":"force","size":19,"i":true,"parte":"a"},{"t":"rect","p":[182.0,148,46,40],"c":"body","r":9,"parte":"b"},{"t":"text","p":[205,174],"s":"y","c":"force2","size":19,"i":true,"parte":"b"},{"t":"rect","p":[343.0,86,46,40],"c":"body","r":9},{"t":"text","p":[366,112],"s":"z","c":"ax","size":19,"i":true},{"t":"text","p":[108,56],"s":"dx/dt","c":"force","size":16,"parte":"a"},{"t":"text","p":[306,56],"s":"∂z/∂x","c":"force","size":16,"parte":"a"},{"t":"text","p":[108,168],"s":"dy/dt","c":"force2","size":16,"parte":"b"},{"t":"text","p":[306,168],"s":"∂z/∂y","c":"force2","size":16,"parte":"b"}]}
---
$$\frac{dz}{dt}=\parte{a}{\frac{\partial z}{\partial x}\frac{dx}{dt}}+\parte{b}{\frac{\partial z}{\partial y}\frac{dy}{dt}}$$

[a] $\tfrac{\partial z}{\partial x}\tfrac{dx}{dt}$ : the road through $x$: multiply along the path
[b] $\tfrac{\partial z}{\partial y}\tfrac{dy}{dt}$ : the one through $y$: at the end, add
:::

In matrix form the rule is a single line: the Jacobian of a composition is the **product** of the Jacobians. Composing smooth functions, from close up, is composing linear maps.

The rule also solves an ancient problem. An equation $F(x,y)=0$ often describes a curve without our being able to solve for $y$. If we think of it as $y(x)$ and differentiate $F(x,y(x))=0$, we obtain $F_x+F_y\,y'=0$.

::: legge Implicit function
If $F$ is smooth, $F(a,b)=0$ and $F_y(a,b)\neq0$, near $(a,b)$ the equation defines a single smooth function $y(x)$, with $y'=-\dfrac{F_x}{F_y}$.
:::

**Differentiating twice.** The second derivatives are four: $f_{xx}$, $f_{xy}$, $f_{yx}$, $f_{yy}$. If they are continuous, the order is irrelevant: $f_{xy}=f_{yx}$, **Schwarz's theorem**. They are gathered in the **Hessian** matrix, which is therefore symmetric:

$$H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}.$$

::: legge Taylor's formula in two variables
With $\mathbf h=(h,k)$ and the derivatives calculated at $(a,b)$,

$$f(a+h,b+k)=f(a,b)+\nabla f\cdot\mathbf h+\tfrac12\,\mathbf h^T H\,\mathbf h+o\big(|\mathbf h|^2\big).$$
:::

The quadratic term is $\tfrac12(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2)$: a quadratic form. The curvature along a direction $\mathbf u$ is $\mathbf u^TH\mathbf u$, and the eigenvectors of $H$ are the directions in which the mixed term vanishes. The linear algebra sector has already done the work.

| What we look for | Formula |
|---|---|
| rate along a path | $\nabla f\cdot\mathbf r'$ |
| slope of a curve $F=0$ | $-F_x/F_y$ |
| curvature in the direction $\mathbf u$ | $\mathbf u^TH\,\mathbf u$ |

::: approfondimento Maxwell relations
The free energy $F(T,V)$ of a gas depends on temperature and volume, and its derivatives are the entropy, $S=-F_T$, and the pressure, $p=-F_V$. Schwarz's theorem says that $F_{TV}=F_{VT}$, that is $\tfrac{\partial S}{\partial V}=\tfrac{\partial p}{\partial T}$. On the left there is a quantity no instrument measures, on the right one that is read by heating a closed vessel with a pressure gauge. James Clerk Maxwell published four equalities of this kind in 1871, and engineers still use them to compile steam tables. A fact of pure analysis, that the order of differentiation is irrelevant, makes it possible to know one thing by measuring another.
:::

## The proofs {#dimostrazione}

**The chain.** By differentiability, $\Delta z=f_x\,\Delta x+f_y\,\Delta y+o\left(\sqrt{\Delta x^2+\Delta y^2}\right)$. Divide by $\Delta t$ and let $\Delta t$ tend to zero: $\tfrac{\Delta x}{\Delta t}\to x'$, $\tfrac{\Delta y}{\Delta t}\to y'$, and the last term, which is $o(1)$ times a bounded quantity, vanishes. $\square$

**Taylor from one variable.** Set $\varphi(t)=f(a+th,b+tk)$. By the chain rule $\varphi'(t)=f_xh+f_yk$ and $\varphi''(t)=f_{xx}h^2+2f_{xy}hk+f_{yy}k^2$, where Schwarz has been used. Taylor's formula for $\varphi$ between $0$ and $1$, $\varphi(1)=\varphi(0)+\varphi'(0)+\tfrac12\varphi''(\xi)$, is the one we want; the continuity of the second derivatives lets us replace $\xi$ with $0$ up to $o(|\mathbf h|^2)$. $\square$

## Worked examples {#esempi}

::: esempio Temperature change along a trajectory
$T(x,y)=20+0.5x-0.1y^2$ in degrees, with $x$ and $y$ in metres. We pass through $(2,3)$ with velocity $(1,\,0.5)$ metres per second.

**The field.** $\nabla T=(0.5,\,-0.2y)=(0.5,\,-0.6)$ degrees per metre.

**The rate.** $0.5\cdot1-0.6\cdot0.5=0.2$ degrees per second: the thermometer rises.

**If the hall warms up too.** With $T(x,y,t)$ a third road is added, $\tfrac{\partial T}{\partial t}$. Meteorologists and fluid dynamicists call the sum the material derivative: it is the rate felt by whoever moves with the air.
:::

::: esempio Implicit differentiation
The curve $x^3+y^3=6xy$ passes through $(3,3)$. What is the tangent?

**The function.** $F=x^3+y^3-6xy$: $F_x=3x^2-6y=9$, $F_y=3y^2-6x=9$.

**The slope.** $y'=-\tfrac99=-1$: the tangent is $x+y=6$.

**Where the method stops.** At the origin $F_x=F_y=0$: the curve crosses itself, and there is no single tangent.
:::

::: esempio Second-order Taylor polynomial
Approximate $f=e^x\ln(1+y)$ near $(0,0)$ up to second order.

**The derivatives.** $f_x=0$, $f_y=1$; $f_{xx}=0$, $f_{xy}=1$, $f_{yy}=-1$.

**The polynomial.** $y+xy-\tfrac{y^2}2$. It is the same as multiplying $1+x$ by $y-\tfrac{y^2}2$ and discarding the third degree.

**The check.** At $(0.1;\,0.2)$ it gives $0.2$; the true value is $0.2015$.
:::

The program uses the Jacobian for Newton's method in two variables: it looks for where the circle $x^2+y^2=4$ meets the hyperbola $xy=1$.

```python Newton with a matrix
x, y = 2.0, 0.5
for round_ in range(1, 6):
    F, G = x * x + y * y - 4, x * y - 1
    a, b, c, d = 2 * x, 2 * y, y, x          # the Jacobian
    det = a * d - b * c
    x -= (d * F - b * G) / det
    y -= (a * G - c * F) / det
    residual = abs(x * x + y * y - 4) + abs(x * y - 1)
    print(f"{round_}  x = {x:.12f}  y = {y:.12f}  {residual:.0e}")
>>> uscita
1  x = 1.933333333333  y = 0.516666666667  6e-03
2  x = 1.931852741096  y = 0.517637054822  5e-06
3  x = 1.931851652579  y = 0.517638090204  3e-12
4  x = 1.931851652578  y = 0.517638090205  4e-16
5  x = 1.931851652578  y = 0.517638090205  2e-16
```

At every round the two equations are replaced by their tangent planes and a linear system is solved. The correct digits double, as in one variable.

## Common mistakes {#errori}

::: errore Neglected contribution in the chain rule
For $f(x,y)$ with $y=x^2$ the total derivative is $f_x+2x\,f_y$. Writing only $f_x$ keeps $y$ fixed, while it moves with $x$.
:::

::: errore Sign in implicit differentiation
$y'=-\tfrac{F_x}{F_y}$: the minus sign comes from moving a term to the other side. For the circle $x^2+y^2=1$ we obtain $-\tfrac xy$, which in the first quadrant goes down, as it must.
:::

::: errore Curvature judged from the axes alone
$f_{xx}>0$ and $f_{yy}>0$ leave open the possibility of a saddle. The determinant $f_{xx}f_{yy}-f_{xy}^2$ decides.
:::

## Exercises {#esercizi}

::: esercizio Derivative of a composite function [base]
$z=x^2y$ with $x=\cos t$, $y=\sin t$. Calculate $\tfrac{dz}{dt}$ with the chain rule and check by substituting first.
>>> soluzione
**The chain.** $2xy(-\sin t)+x^2\cos t=-2\cos t\sin^2t+\cos^3t$.
---
**The check.** $z=\cos^2t\sin t$, with derivative $-2\cos t\sin^2t+\cos^3t$. They agree.
:::

::: esercizio Hessian matrix and Schwarz's theorem [base]
Calculate the Hessian of $f=x^3y+y^2$ and check Schwarz. What is it at $(1,2)$?
>>> soluzione
**The first ones.** $f_x=3x^2y$, $f_y=x^3+2y$.
---
**The second ones.** $f_{xx}=6xy$, $f_{xy}=3x^2$, $f_{yx}=3x^2$, $f_{yy}=2$.
---
**At the point.** $\begin{pmatrix}12&3\\3&2\end{pmatrix}$, with determinant $15$.
:::

::: esercizio Pressure change of a gas [medio]
For one mole of ideal gas $p=\tfrac{RT}V$. At an instant $T=300$ K grows by $2$ K/s and $V=0.025$ m³ grows by $10^{-4}$ m³/s. Does the pressure rise or fall? ($R=8.314$)
>>> soluzione
**The two roads.** $p'=\tfrac RV\,T'-\tfrac{RT}{V^2}\,V'$.
---
**The numbers.** $\tfrac{8.314}{0.025}\cdot2=665$ Pa/s; $\tfrac{8.314\cdot300}{0.000625}\cdot10^{-4}=399$ Pa/s.
---
**The balance.** $p'=266$ Pa/s: it rises, because heating prevails over expansion.
:::

::: esercizio Gradient in polar coordinates [medio]
With $x=r\cos\theta$, $y=r\sin\theta$ express $f_r$ and $\tfrac1rf_\theta$ by means of $f_x$ and $f_y$, and show that $f_r^2+\tfrac1{r^2}f_\theta^2=|\nabla f|^2$.
>>> soluzione
**The chain.** $f_r=f_x\cos\theta+f_y\sin\theta$; $f_\theta=-f_xr\sin\theta+f_yr\cos\theta$.
---
**The reading.** $f_r$ and $\tfrac1rf_\theta$ are the components of $\nabla f$ along two perpendicular directions, the radial one and the one that turns.
---
**The sum.** Squaring, the mixed terms cancel and $f_x^2+f_y^2$ remains. The length of a vector is the same in every orthonormal basis.
:::

::: esercizio Wave equation [avanzato]
Show that $u(x,t)=g(x-ct)+h(x+ct)$, with $g$ and $h$ any smooth functions, solves $u_{tt}=c^2u_{xx}$. What do the two pieces represent?
>>> soluzione
**In x.** $u_x=g'+h'$, $u_{xx}=g''+h''$.
---
**In t.** By the chain rule $u_t=-c\,g'+c\,h'$, $u_{tt}=c^2g''+c^2h''$. It coincides with $c^2u_{xx}$.
---
**The meaning.** $g(x-ct)$ is a shape moving to the right at speed $c$ without deforming, $h(x+ct)$ one going to the left. It is the general solution of the equation of the string, found by d'Alembert in 1747.
:::

## Did you get it? {#domande}

::: domanda Number of contributions in the chain rule
$w$ depends on $x,y,z$, and each depends on $s$ and $t$. How many terms does $\tfrac{\partial w}{\partial s}$ have?
( ) Two. | Those are the final variables, $s$ and $t$; the terms correspond to the intermediate ones.
(x) Three. | One for each intermediate variable through which $s$ acts.
( ) Six. | Those are the roads in total, counting also those of $t$.
:::

::: domanda Symmetry of mixed derivatives
A student calculates $f_{xy}=2x$ and $f_{yx}=2y$ for a polynomial. What do we conclude?
( ) The polynomial violates the theorem. | Polynomials have continuous derivatives of every order.
(x) There is an error in the calculations. | The two mixed derivatives must coincide: the comparison is a free check.
( ) Both are fine, it depends on the order. | For functions this regular the order is irrelevant.
:::

::: domanda Points with a vertical tangent
For the curve $F(x,y)=0$, at a point $F_y=0$ and $F_x\neq0$. Then:
( ) The curve has a horizontal tangent. | That happens when it is $F_x$ that is zero.
( ) Near the point there is no curve. | The point is regular: it is enough to swap the roles of the variables.
(x) The tangent is vertical, and it is better to think of $x$ as a function of $y$. | The gradient is horizontal, and the curve is perpendicular to it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Chain: multiply along every road and add over the roads.
- A curve $F=0$ has slope $-\tfrac{F_x}{F_y}$, even when $y$ is impossible to solve for.
- The mixed derivatives coincide, and the Hessian is a symmetric matrix.
- At second order a function is a number, a gradient and a quadratic form.
:::

**Before this lesson**: [Differentiability and the tangent plane](unit:funzioni-di-piu-variabili-2). For quadratic forms: [Quadratic forms in two variables](unit:teorema-spettrale-e-forme-quadratiche-1).

**After this lesson**: [Propagation of uncertainties and backpropagation](unit:funzioni-di-piu-variabili-4).

**Further reading**: J. H. Hubbard and B. B. Hubbard, *Vector Calculus, Linear Algebra, and Differential Forms*, chapters 1 and 2; H. B. Callen, *Thermodynamics*, on Maxwell's relations.
