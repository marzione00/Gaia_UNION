---
unit: equazioni-differenziali-2
titolo: Existence and uniqueness of the solution
sottotitolo: When the future is determined, when it forks, when it ends ahead of time
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Emptying of a bucket and uniqueness
You find a bucket with a hole in the bottom, empty. How long ago did it stop leaking? It may have emptied a minute ago or yesterday: from the present it is impossible to know. The law of emptying is a differential equation, $y'=-\sqrt y$, and looked at backwards it has many solutions passing through the same point. When can we be certain that a law and an initial state fix a single destiny?
:::

The question has practical weight. A program simulating a bridge or an orbit calculates a solution step by step; if there were two with the same start, the number on the screen would be arbitrary. We need a theorem saying when the solution exists, when it is unique and how far it can be extended. Then we shall look at the most important family, linear equations, in which the set of all solutions has a structure known before calculating them.

## The idea in words {#idea}

::: idea If slopes change gradually, roads do not touch
Two nearby solutions have nearby slopes. If the slope varies in a controlled way as $y$ varies, the distance between the two can shrink fast, yet only in proportion to itself: a tenth, a hundredth, a thousandth, without ever reaching zero. Two distinct roads stay distinct.
:::

It is the situation of the coffee. Two cups, one at $90$ and one at $50$ degrees, both approach $20$ and their difference halves at regular intervals. After hours it is imperceptible, and in principle a perfect thermometer could still tell which one was hotter.

In the bucket, instead, the slope $-\sqrt y$ changes with infinite speed near $y=0$: the derivative of $\sqrt y$ blows up there. The solutions have time to close the gap, and several different roads flow into the same one.

The comparison with roads has two limits.

- Two roads can cross at a bridge. For a second order equation the graphs of two motions cross without violating anything: they have the same position with different velocities. What stays separate are the pairs of position and velocity.
- A road goes on as long as there is ground. A solution can go to infinity in a finite time, and there the road ends.

## The guided experiment {#esperimento}

::: previsione Finite-time blow-up
$y'=y$ and $y'=y^2$, both with $y(0)=1$. The first gives $e^x$. What does the second do at $x=1$?
( ) it is $e^2$
( ) it is $2$
(x) it has already gone to infinity
( ) it depends on the step of the calculation
>>> esito
The solution is $y=\tfrac1{1-x}$: at $x=0.9$ it is $10$, at $x=0.99$ it is $100$, and for $x\to1$ it blows up. The law is smooth everywhere; it is the self-feeding growth that consumes in a finite time all the available space.
:::

::: laboratorio pendenze
{"vista":"campo","f":"y^2","x":[0,2],"y":[0,6],"x0":0,"y0":1,"scelte":[{"nome":"y′ = y²","f":"y^2","x":[0,2],"y":[0,6],"x0":0,"y0":1},{"nome":"y′ = y","f":"y","x":[0,2],"y":[0,6],"x0":0,"y0":1},{"nome":"y′ = 2√y","f":"2*sqrt(abs(y))","x":[0,4],"y":[-0.5,6],"x0":0,"y0":0.05}]}
---
With $y'=y^2$ lower the starting point and watch where the solution leaves the drawing: at which $x$ does it blow up starting from $\tfrac12$? Then choose $y'=2\sqrt y$: start from values closer and closer to zero, and finally exactly from zero. What does the laboratory calculate, and what would you have expected?
:::

Starting from $y_0$ the explosion comes at $x=\tfrac1{y_0}$: from $\tfrac12$ at $2$. In the last equation the curves starting from tiny values all resemble $x^2$; from exactly zero the laboratory stays at zero. Both, $y=x^2$ and $y=0$, satisfy the equation and the condition $y(0)=0$. The program chose one without warning.

## The formalism {#formalismo}

::: legge Existence and uniqueness
Let $f(x,y)$ be continuous near $(x_0,y_0)$, with $\tfrac{\partial f}{\partial y}$ continuous. Then there exists an interval around $x_0$ in which the problem $y'=f(x,y)$, $y(x_0)=y_0$ has a solution, and only one. If $f$ is merely continuous, existence remains and uniqueness may fail.
:::

::: lettura Where the future forks
{"w":412,"h":240,"items":[{"t":"line","p":[25.4,206,394.4,206],"c":"muted","w":1.4},{"t":"line","p":[50,214.8,50,16.8],"c":"muted","w":1.4},{"t":"poly","pts":[[50.0,206.0],[52.8,206.0],[55.5,205.8],[58.3,205.6],[61.0,205.2],[63.8,204.8],[66.6,204.2],[69.3,203.6],[72.1,202.8],[74.8,202.0],[77.6,201.0],[80.4,200.0],[83.1,198.8],[85.9,197.6],[88.6,196.2],[91.4,194.8],[94.2,193.2],[96.9,191.6],[99.7,189.8],[102.5,188.0],[105.2,186.1],[108.0,184.0],[110.7,181.9],[113.5,179.6],[116.3,177.3],[119.0,174.8],[121.8,172.3],[124.5,169.6],[127.3,166.9],[130.1,164.1],[132.8,161.1],[135.6,158.1],[138.3,154.9],[141.1,151.7],[143.9,148.3],[146.6,144.9],[149.4,141.4],[152.1,137.7],[154.9,134.0],[157.7,130.1],[160.4,126.2],[163.2,122.2],[165.9,118.0],[168.7,113.8],[171.5,109.4],[174.2,105.0],[177.0,100.5],[179.8,95.8],[182.5,91.1],[185.3,86.3],[188.0,81.3],[190.8,76.3],[193.6,71.1],[196.3,65.9],[199.1,60.6],[201.8,55.1],[204.6,49.6],[207.4,44.0],[210.1,38.2],[212.9,32.4],[215.6,26.5]],"c":"force","w":2.4,"parte":"c"},{"t":"circle","p":[50,206,4.5],"c":"force","parte":"c"},{"t":"poly","pts":[[107.4,206.0],[110.2,206.0],[112.9,205.8],[115.7,205.6],[118.4,205.2],[121.2,204.8],[124.0,204.2],[126.7,203.6],[129.5,202.8],[132.2,202.0],[135.0,201.0],[137.8,200.0],[140.5,198.8],[143.3,197.6],[146.0,196.2],[148.8,194.8],[151.6,193.2],[154.3,191.6],[157.1,189.8],[159.9,188.0],[162.6,186.1],[165.4,184.0],[168.1,181.9],[170.9,179.6],[173.7,177.3],[176.4,174.8],[179.2,172.3],[181.9,169.6],[184.7,166.9],[187.5,164.1],[190.2,161.1],[193.0,158.1],[195.7,154.9],[198.5,151.7],[201.3,148.3],[204.0,144.9],[206.8,141.4],[209.5,137.7],[212.3,134.0],[215.1,130.1],[217.8,126.2],[220.6,122.2],[223.3,118.0],[226.1,113.8],[228.9,109.4],[231.6,105.0],[234.4,100.5],[237.2,95.8],[239.9,91.1],[242.7,86.3],[245.4,81.3],[248.2,76.3],[251.0,71.1],[253.7,65.9],[256.5,60.6],[259.2,55.1],[262.0,49.6],[264.8,44.0],[267.5,38.2],[270.3,32.4],[273.0,26.5]],"c":"force","w":2.4,"parte":"c"},{"t":"circle","p":[107.4,206,4.5],"c":"force","parte":"c"},{"t":"poly","pts":[[164.8,206.0],[167.6,206.0],[170.3,205.8],[173.1,205.6],[175.8,205.2],[178.6,204.8],[181.4,204.2],[184.1,203.6],[186.9,202.8],[189.6,202.0],[192.4,201.0],[195.2,200.0],[197.9,198.8],[200.7,197.6],[203.4,196.2],[206.2,194.8],[209.0,193.2],[211.7,191.6],[214.5,189.8],[217.3,188.0],[220.0,186.1],[222.8,184.0],[225.5,181.9],[228.3,179.6],[231.1,177.3],[233.8,174.8],[236.6,172.3],[239.3,169.6],[242.1,166.9],[244.9,164.1],[247.6,161.1],[250.4,158.1],[253.1,154.9],[255.9,151.7],[258.7,148.3],[261.4,144.9],[264.2,141.4],[266.9,137.7],[269.7,134.0],[272.5,130.1],[275.2,126.2],[278.0,122.2],[280.7,118.0],[283.5,113.8],[286.3,109.4],[289.0,105.0],[291.8,100.5],[294.6,95.8],[297.3,91.1],[300.1,86.3],[302.8,81.3],[305.6,76.3],[308.4,71.1],[311.1,65.9],[313.9,60.6],[316.6,55.1],[319.4,49.6],[322.2,44.0],[324.9,38.2],[327.7,32.4],[330.4,26.5]],"c":"force","w":2.4,"parte":"c"},{"t":"circle","p":[164.8,206,4.5],"c":"force","parte":"c"},{"t":"poly","pts":[[222.2,206.0],[225.0,206.0],[227.7,205.8],[230.5,205.6],[233.2,205.2],[236.0,204.8],[238.8,204.2],[241.5,203.6],[244.3,202.8],[247.0,202.0],[249.8,201.0],[252.6,200.0],[255.3,198.8],[258.1,197.6],[260.8,196.2],[263.6,194.8],[266.4,193.2],[269.1,191.6],[271.9,189.8],[274.7,188.0],[277.4,186.1],[280.2,184.0],[282.9,181.9],[285.7,179.6],[288.5,177.3],[291.2,174.8],[294.0,172.3],[296.7,169.6],[299.5,166.9],[302.3,164.1],[305.0,161.1],[307.8,158.1],[310.5,154.9],[313.3,151.7],[316.1,148.3],[318.8,144.9],[321.6,141.4],[324.3,137.7],[327.1,134.0],[329.9,130.1],[332.6,126.2],[335.4,122.2],[338.1,118.0],[340.9,113.8],[343.7,109.4],[346.4,105.0],[349.2,100.5],[352.0,95.8],[354.7,91.1],[357.5,86.3],[360.2,81.3],[363.0,76.3],[365.8,71.1],[368.5,65.9],[371.3,60.6],[374.0,55.1],[376.8,49.6],[379.6,44.0],[382.3,38.2],[385.1,32.4],[387.8,26.5]],"c":"force","w":2.4,"parte":"c"},{"t":"circle","p":[222.2,206,4.5],"c":"force","parte":"c"},{"t":"line","p":[25.4,206,386.2,206],"c":"force2","w":3.2,"parte":"z"},{"t":"circle","p":[50,206,6],"c":"accent"},{"t":"text","p":[164.8,230],"s":"c","size":17,"c":"force","i":true,"parte":"c"},{"t":"text","p":[349.3,196],"s":"y = 0","size":15.5,"c":"force2","i":true,"parte":"z"},{"t":"text","p":[330.4,164.2],"s":"(x − c)²","size":16,"c":"force","a":"start","i":true,"parte":"c"},{"t":"text","p":[28,228],"s":"(0, 0)","size":14.5,"c":"accent"}]}
---
$$y'=2\sqrt y\qquad\parte{z}{y=0}\qquad\parte{c}{y=(x-c)^2\;\;\text{for}\;\;x\ge c}$$

[z] $y=0$ : a still solution, valid for ever
[c] $(x-c)^2$ : we may stay at zero until any instant $c$ and then leave
:::

The theorem guarantees an interval, without saying how long it is. The solution extends as long as $(x,y)$ stays where $f$ is regular: it can end only by leaving that zone or by going to infinity. If the slope grows at most in proportion to $|y|$, explosion is excluded and the solution lives for every $x$. This is the case of linear equations.

An equation of order $n$ becomes a first order **system** by giving names to the derivatives. $x''=-x$ becomes $x'=v$, $v'=-x$: the state is the pair $(x,v)$, and the theorem holds for pairs. This is why two initial data are needed, position and velocity.

::: definizione Linear equation
$a_n(x)\,y^{(n)}+\dots+a_1(x)\,y'+a_0(x)\,y=g(x)$ is **linear**; it is **homogeneous** if $g=0$. The unknown and its derivatives appear to the first power, without products among them.
:::

::: legge Structure of the solutions
The solutions of a homogeneous linear equation of order $n$, with continuous coefficients and $a_n\neq0$, form a vector space of dimension $n$. The solutions of the complete equation are $y=y_p+y_o$: one particular solution plus all the solutions of the homogeneous one.
:::

It is the same structure as linear systems $A\mathbf x=\mathbf b$: any one solution plus the null space. For the homogeneous equation the **superposition principle** holds: if $y_1$ and $y_2$ are solutions, so is $c_1y_1+c_2y_2$. Two waves on a string pass through each other undisturbed for this reason; two high waves on the sea, where the law is nonlinear, interact.

| Equation | Linear | Unique from every start | Lives for ever |
|---|---|---|---|
| $y'=x-y$ | yes | yes | yes |
| $y'=y(1-y)$ | no | yes | yes, if $y_0\ge0$ |
| $y'=y^2$ | no | yes | no |
| $y'=2\sqrt y$ | no | no, from $y_0=0$ | yes |

::: approfondimento Determinism and unpredictability
Laplace wrote in 1814 that an intelligence able to know the positions and velocities of all bodies would have the future before its eyes like the past. It is the uniqueness theorem turned into philosophy. A detail is missing: two almost equal states stay distinct, and nothing forbids them to move apart fast. In 1961 the meteorologist Edward Lorenz restarted a simulation typing $0.506$ in place of $0.506127$; after a couple of simulated months the weather was completely different. The system is determined, and long-term prediction is impossible, because every error multiplies at regular intervals. It is called chaos, and it coexists with uniqueness without contradiction.
:::

## The proofs {#dimostrazione}

**Uniqueness.** Let $y$ and $z$ be two solutions with the same start and $\left|\tfrac{\partial f}{\partial y}\right|\le L$ in the zone where they lie. By the mean value theorem $|y'-z'|=|f(x,y)-f(x,z)|\le L|y-z|$. Set $u=(y-z)^2$, which is positive or zero and is $0$ at $x_0$. Then $u'=2(y-z)(y'-z')\le2Lu$, and hence

$$\big(u\,e^{-2Lx}\big)'=(u'-2Lu)\,e^{-2Lx}\le0.$$

The function $u\,e^{-2Lx}$ starts from zero and can only decrease, staying positive or zero: it is zero for every $x\ge x_0$. On the left the argument is the same. $\square$

**Existence, in brief.** The problem is equivalent to $y(x)=y_0+\int_{x_0}^xf(t,y(t))\,dt$. We start from any function, for example the constant $y_0$, and apply the right-hand side repeatedly. On a short enough interval each application brings two functions closer by a factor less than $1$, and the sequence converges to a function that the right-hand side leaves still: it is the solution. These are **Picard's approximations**.

## Worked examples {#esempi}

::: esempio Multiple solutions of Torricelli's law
The level follows $y'=-\sqrt y$. Find all the histories leading to $y(0)=0$.

**A family.** For $c\le0$ set $y=\left(\tfrac{c-x}2\right)^2$ for $x\le c$ and $y=0$ afterwards. Differentiating, $y'=-\tfrac{c-x}2=-\sqrt y$.

**The reading.** $c$ is the instant of emptying, and any value is fine. The present $y=0$ has infinitely many possible pasts.

**The future.** Forwards, from $y_0>0$, the solution is unique: as long as $y>0$ the theorem holds. Uniqueness fails at the point where the derivative of $\sqrt y$ is infinite.
:::

::: esempio Combination of fundamental solutions
$y''+y=0$. Find the solution with $y(0)=2$ and $y'(0)=-3$.

**Two solutions.** $\cos x$ and $\sin x$ are both fine, and neither is a multiple of the other: they form a basis.

**The combination.** $y=c_1\cos x+c_2\sin x$ has $y(0)=c_1$ and $y'(0)=c_2$. Hence $y=2\cos x-3\sin x$.

**The certainty.** By uniqueness it is the one, and looking for others is pointless. The theorem saves work.
:::

The program applies Picard's approximations to $y'=y$, $y(0)=1$, with polynomials with exact coefficients.

```python An exponential that builds itself
from fractions import Fraction as F

def integrate(p):
    return [F(0)] + [a / (k + 1) for k, a in enumerate(p)]

def value(p, x):
    return float(sum(a * F(x) ** k for k, a in enumerate(p)))

y = [F(1)]
for round_ in range(1, 6):
    y = integrate(y)
    y[0] += 1
    print(round_, *y, f"  y(1) = {value(y, 1):.4f}")
>>> uscita
1 1 1   y(1) = 2.0000
2 1 1 1/2   y(1) = 2.5000
3 1 1 1/2 1/6   y(1) = 2.6667
4 1 1 1/2 1/6 1/24   y(1) = 2.7083
5 1 1 1/2 1/6 1/24 1/120   y(1) = 2.7167
```

Every round adds a term of the series of $e^x$. The same procedure works for equations without a solution in formula, and there the sequence is the proof that a solution exists.

## Common mistakes {#errori}

::: errore Existence confused with explicit expression
$y'=e^{-x^2}+\sin y$ has no solution in formula. The theorem ensures that there is one and it is unique, and a numerical method calculates it with the desired precision.
:::

::: errore Superposition for a non-homogeneous equation
If $y_1$ and $y_2$ solve $y'+y=1$, their sum solves $y'+y=2$. Superposition holds for the homogeneous equation; in the complete one we add a particular solution and a homogeneous one.
:::

::: errore Simulation beyond the blow-up
With step $h=0.1$ Euler crosses $x=1$ in $y'=y^2$, $y(0)=1$ and returns a finite number at $x=1.1$. It is meaningless: the solution ended before. When the values grow a lot, we halve the step and compare.
:::

## Exercises {#esercizi}

::: esercizio Checking the hypotheses of the theorem [base]
Say whether the theorem guarantees existence and uniqueness for $y'=\sqrt[3]{y}$ from $y(0)=0$, for $y'=x\,y^2$ from $y(0)=5$, for $y'=\tfrac yx$ from $y(0)=1$.
>>> soluzione
**The first.** The function is continuous and the derivative with respect to $y$ is infinite at $0$: existence yes, uniqueness without guarantee.
---
**The second.** Everything is regular: one solution, only one, near $0$.
---
**The third.** At $x=0$ the function has no value, and the theorem is silent. In fact the solutions $y=Cx$ all pass through the origin and none through $(0,1)$.
:::

::: esercizio Reduction to a first-order system [base]
Write as a system $x''+0.2x'+4x=\cos t$ and give the initial state of a body at rest at $x=1$.
>>> soluzione
**The system.** $x'=v$, $v'=\cos t-0.2v-4x$.
---
**The state.** $(x,v)=(1,0)$. In this form every first order method applies without changes.
:::

::: esercizio Blow-up time [medio]
Check that $y=\tfrac{y_0}{1-y_0x}$ solves $y'=y^2$ with $y(0)=y_0$. For which $y_0$ does the solution live for every $x\ge0$?
>>> soluzione
**The check.** $y'=\tfrac{y_0^2}{(1-y_0x)^2}=y^2$, and $y(0)=y_0$.
---
**The explosion.** The denominator vanishes at $x=\tfrac1{y_0}$, which lies to the right of zero when $y_0>0$.
---
**The answer.** For $y_0\le0$ the solution lives for ever, and tends to zero from below.
:::

::: esercizio Particular solution and general solution [medio]
Check that $y_p=x-1$ solves $y'+y=x$ and write all the solutions. What do they have in common for large $x$?
>>> soluzione
**The particular one.** $1+(x-1)=x$.
---
**The homogeneous one.** $y'+y=0$ has solutions $Ce^{-x}$. Hence $y=x-1+Ce^{-x}$.
---
**For large $x$.** The term with $C$ vanishes and all settle on the line $x-1$: the initial condition is forgotten.
:::

::: esercizio Grönwall's inequality [avanzato]
Two solutions of $y'=f(x,y)$ with $\left|\tfrac{\partial f}{\partial y}\right|\le L$ start at distance $\delta$. Show that after a time $x$ they are at most $\delta\,e^{Lx}$ apart. If $L=1$ and the initial error is $10^{-6}$, until when does the prediction have error below $0.1$?
>>> soluzione
**The same inequality.** With $u=(y-z)^2$ we have $u'\le2Lu$, hence $u\,e^{-2Lx}$ decreases and $u(x)\le\delta^2e^{2Lx}$.
---
**The root.** $|y-z|\le\delta\,e^{Lx}$.
---
**The guaranteed time.** $10^{-6}e^x\le0.1$ for $x\le\ln10^5=11.5$. Improving the initial measurement a thousand times lengthens the horizon only by $\ln1000=6.9$: it is the problem of whoever forecasts the weather.
:::

## Did you get it? {#domande}

::: domanda Intersection of integral curves
Two solutions of the same first order equation, with $f$ regular, have graphs that cross at a point. Then:
( ) One of the two must have the wrong sign. | The sign is irrelevant: what matters is that they pass through the same point.
(x) They are the same solution. | From that point only one starts, forwards and backwards.
( ) It is normal, as for two motions of a pendulum. | The pendulum has a second order equation: there the velocity counts too.
:::

::: domanda Local character of the theorem
$f$ is regular in the whole plane. The theorem guarantees that the solution from $(0,1)$:
( ) Exists for every $x$. | $y'=y^2$ is regular everywhere and blows up at $x=1$.
( ) Can be written with a formula. | Existence and formula are different things.
(x) Exists and is unique on an interval around $0$. | The length of the interval depends on the case.
:::

::: domanda Linearity and superposition principle
For which equation is the sum of two solutions still a solution?
( ) $y'=y^2$ | $(y_1+y_2)^2$ contains the double product: the law lacks linearity.
(x) $y''+x\,y=0$ | It is linear and homogeneous; the coefficient $x$ may vary freely.
( ) $y'+y=3$ | It is linear and complete: the sum would solve the equation with $6$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With $f$ and $\tfrac{\partial f}{\partial y}$ continuous, from every point one solution starts, only one.
- The guarantee is local: a solution can blow up in a finite time.
- An equation of order $n$ is a first order system with $n$ initial data.
- In linear ones the general solution is a particular one plus the space of the homogeneous ones.
:::

**Before this lesson**: [Differential equations and the initial value problem](unit:equazioni-differenziali-1). For the linear structure: [Null space, image and the rank theorem](unit:applicazioni-lineari-2).

**After this lesson**: [Solution methods](unit:equazioni-differenziali-3).

**Further reading**: M. W. Hirsch, S. Smale and R. L. Devaney, *Differential Equations, Dynamical Systems, and an Introduction to Chaos*, chapter 7; J. Gleick, *Chaos*.
