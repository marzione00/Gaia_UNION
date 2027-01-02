---
unit: equazioni-differenziali-3
titolo: Solution methods
sottotitolo: Separating, multiplying by the right factor, trying an exponential, calculating by steps
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Spring and damper of a door
A door has a spring that pulls it back and a damper that slows it. With little braking it slams and bounces, with too much it takes a minute to close. There is a setting that closes it in the shortest time without bouncing. The equation is $x''+2\gamma x'+\omega^2x=0$: how do we get from here to the position of the door at every instant?
:::

There is no general method that solves every differential equation, and for most of them a formula is truly missing. Four families, however, cover a very large part of the applications, and each is recognised at sight: separable equations, first order linear ones, linear ones with constant coefficients, and all the others, for which there is calculation by steps. This lesson is a recipe book: how to recognise the family, what to do, how to check.

## The idea in words {#idea}

::: idea Reducing everything to an integral or an algebraic equation
Integrating and solving quadratic equations are things we know how to do. Every method of this lesson is a trick to get there: separating the variables leads to two integrals, a well-chosen factor turns the left-hand side into a derivative, an exponential turns derivatives into powers.
:::

The last trick deserves a closer look. Differentiating $e^{rx}$ amounts to multiplying it by $r$, and for no other function is the derivative so obedient. In an equation mixing $y$, $y'$ and $y''$ with constant coefficients, putting $y=e^{rx}$ the derivative becomes a number, and there remains a polynomial in $r$. It is the same role as eigenvectors for a matrix: the directions in which a complicated operation reduces to a product.

The recipe book is like a plumber's bag: few tools, each for one kind of joint.

- The analogy holds as long as the joint is of a known kind. An equation can often be turned from one kind into another by a change of variable, and a pipe does not allow this.
- A plumber sees at once whether it leaks. A wrong solution looks right until someone substitutes it into the equation: checking is part of the method.

## The guided experiment {#esperimento}

::: previsione Increase of damping
An oscillator with $\omega=1$ starts from $1$. We increase the damping $\gamma$ from $0.5$ to $1$ and then to $2$. When does it return fastest near zero?
( ) with $\gamma=0.5$, because it is freer
(x) with $\gamma=1$
( ) with $\gamma=2$, because it brakes harder
>>> esito
With $\gamma=0.5$ it overshoots zero and comes back. With $\gamma=2$ the brake slows the return too: the slowest term falls like $e^{-0.27t}$. At $\gamma=\omega$ we have the best compromise, and it is called critical damping.
:::

::: laboratorio pendenze
{"vista":"oscillatore","omega":1,"gamma":0.2,"t":20,"scelte":[{"nome":"ω = 1","omega":1,"gamma":0.2,"t":20},{"nome":"ω = 2","omega":2,"gamma":0.2,"t":20}]}
---
Move the damping from $0$ to $2$ and follow the sentence: when do the oscillations disappear? Compare the position at the end for $\gamma=1$ and for $\gamma=2$. Then choose $\omega=2$: at which damping do we now reach the critical case?
:::

The oscillations disappear exactly when $\gamma$ reaches $\omega$. With little damping the period changes too, by very little. Three behaviours so different come out of a single equation: shortly we shall read them in the sign of a discriminant.

## The formalism {#formalismo}

::: legge Separable equations
If $y'=g(x)\,h(y)$, where $h(y)\neq0$ we write $\displaystyle\int\frac{dy}{h(y)}=\int g(x)\,dx+C$ and solve for $y$. The zeros of $h$ give the constant solutions, to be listed separately.
:::

::: legge First-order linear equation
For $y'+p(x)\,y=q(x)$ take $P(x)=\int p$ and multiply everything by $e^{P}$. The left-hand side becomes $\big(e^{P}y\big)'$, and hence $\displaystyle y=e^{-P(x)}\left(\int e^{P(x)}q(x)\,dx+C\right)$.
:::

::: legge Second-order equation with constant coefficients
For $y''+by'+cy=0$ try $y=e^{rx}$ and find the **characteristic equation** $r^2+br+c=0$. With roots $r_1,r_2$:
:::

| Roots | General solution |
|---|---|
| real and distinct | $c_1e^{r_1x}+c_2e^{r_2x}$ |
| one double root $r$ | $(c_1+c_2x)\,e^{rx}$ |
| complex $\alpha\pm i\beta$ | $e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)$ |

::: lettura Three ways of returning to zero
{"w":412,"h":232,"items":[{"t":"line","p":[34.0,128,404.0,128],"c":"muted","w":1.4},{"t":"line","p":[40,219.2,40,17.6],"c":"muted","w":1.4},{"t":"poly","pts":[[40.0,32.0],[46.0,35.5],[52.0,38.9],[58.0,42.2],[64.0,45.4],[70.0,48.4],[76.0,51.3],[82.0,54.2],[88.0,56.9],[94.0,59.5],[100.0,62.0],[106.0,64.4],[112.0,66.8],[118.0,69.0],[124.0,71.2],[130.0,73.3],[136.0,75.3],[142.0,77.3],[148.0,79.1],[154.0,80.9],[160.0,82.7],[166.0,84.3],[172.0,85.9],[178.0,87.5],[184.0,89.0],[190.0,90.4],[196.0,91.8],[202.0,93.1],[208.0,94.4],[214.0,95.6],[220.0,96.8],[226.0,98.0],[232.0,99.1],[238.0,100.1],[244.0,101.2],[250.0,102.2],[256.0,103.1],[262.0,104.0],[268.0,104.9],[274.0,105.8],[280.0,106.6],[286.0,107.4],[292.0,108.1],[298.0,108.9],[304.0,109.6],[310.0,110.2],[316.0,110.9],[322.0,111.5],[328.0,112.1],[334.0,112.7],[340.0,113.3],[346.0,113.8],[352.0,114.3],[358.0,114.8],[364.0,115.3],[370.0,115.8],[376.0,116.2],[382.0,116.7],[388.0,117.1],[394.0,117.5],[400.0,117.9]],"c":"muted","w":1.5,"dash":true,"parte":"a"},{"t":"poly","pts":[[40.0,224.0],[43.6,221.9],[47.2,219.8],[50.8,217.7],[54.4,215.7],[58.0,213.8],[61.6,211.9],[65.2,210.0],[68.8,208.2],[72.4,206.4],[76.0,204.7],[79.6,203.0],[83.2,201.3],[86.8,199.7],[90.4,198.1],[94.0,196.5],[97.6,195.0],[101.2,193.5],[104.8,192.0],[108.4,190.6],[112.0,189.2],[115.6,187.9],[119.2,186.5],[122.8,185.2],[126.4,183.9],[130.0,182.7],[133.6,181.5],[137.2,180.3],[140.8,179.1],[144.4,178.0],[148.0,176.9],[151.6,175.8],[155.2,174.7],[158.8,173.7],[162.4,172.7],[166.0,171.7],[169.6,170.7],[173.2,169.8],[176.8,168.8],[180.4,167.9],[184.0,167.0],[187.6,166.2],[191.2,165.3],[194.8,164.5],[198.4,163.7],[202.0,162.9],[205.6,162.1],[209.2,161.3],[212.8,160.6],[216.4,159.9],[220.0,159.2],[223.6,158.5],[227.2,157.8],[230.8,157.1],[234.4,156.5],[238.0,155.9],[241.6,155.2],[245.2,154.6],[248.8,154.0],[252.4,153.5],[256.0,152.9]],"c":"muted","w":1.5,"dash":true,"parte":"a"},{"t":"poly","pts":[[40.0,32.0],[42.2,32.2],[44.5,32.6],[46.8,33.3],[49.0,34.3],[51.2,35.6],[53.5,37.1],[55.8,38.9],[58.0,40.9],[60.2,43.1],[62.5,45.5],[64.8,48.1],[67.0,50.9],[69.2,53.8],[71.5,56.9],[73.8,60.2],[76.0,63.5],[78.2,67.0],[80.5,70.5],[82.8,74.2],[85.0,77.9],[87.2,81.6],[89.5,85.4],[91.8,89.2],[94.0,93.1],[96.2,96.9],[98.5,100.7],[100.8,104.5],[103.0,108.3],[105.2,112.1],[107.5,115.7],[109.8,119.3],[112.0,122.9],[114.2,126.4],[116.5,129.7],[118.8,133.0],[121.0,136.2],[123.2,139.2],[125.5,142.1],[127.8,144.9],[130.0,147.6],[132.2,150.2],[134.5,152.6],[136.8,154.8],[139.0,156.9],[141.2,158.9],[143.5,160.7],[145.8,162.4],[148.0,163.9],[150.2,165.2],[152.5,166.4],[154.8,167.5],[157.0,168.4],[159.2,169.1],[161.5,169.7],[163.8,170.1],[166.0,170.5],[168.2,170.6],[170.5,170.6],[172.8,170.5],[175.0,170.3],[177.2,169.9],[179.5,169.5],[181.8,168.9],[184.0,168.1],[186.2,167.3],[188.5,166.4],[190.8,165.4],[193.0,164.3],[195.2,163.1],[197.5,161.9],[199.8,160.5],[202.0,159.1],[204.2,157.7],[206.5,156.2],[208.8,154.6],[211.0,153.0],[213.2,151.4],[215.5,149.8],[217.8,148.1],[220.0,146.4],[222.2,144.7],[224.5,143.0],[226.8,141.3],[229.0,139.6],[231.2,137.9],[233.5,136.2],[235.8,134.6],[238.0,133.0],[240.2,131.4],[242.5,129.8],[244.8,128.3],[247.0,126.8],[249.2,125.4],[251.5,124.0],[253.8,122.6],[256.0,121.3],[258.2,120.1],[260.5,118.9],[262.8,117.8],[265.0,116.8],[267.2,115.8],[269.5,114.9],[271.8,114.0],[274.0,113.2],[276.2,112.5],[278.5,111.9],[280.8,111.3],[283.0,110.8],[285.2,110.3],[287.5,110.0],[289.8,109.7],[292.0,109.4],[294.2,109.2],[296.5,109.1],[298.8,109.1],[301.0,109.1],[303.2,109.1],[305.5,109.3],[307.8,109.4],[310.0,109.7],[312.2,109.9],[314.5,110.3],[316.8,110.6],[319.0,111.1],[321.2,111.5],[323.5,112.0],[325.8,112.6],[328.0,113.1],[330.2,113.7],[332.5,114.4],[334.8,115.0],[337.0,115.7],[339.2,116.4],[341.5,117.1],[343.8,117.8],[346.0,118.6],[348.2,119.3],[350.5,120.1],[352.8,120.8],[355.0,121.6],[357.2,122.3],[359.5,123.1],[361.8,123.8],[364.0,124.6],[366.2,125.3],[368.5,126.0],[370.8,126.7],[373.0,127.4],[375.2,128.1],[377.5,128.7],[379.8,129.4],[382.0,130.0],[384.2,130.6],[386.5,131.1],[388.8,131.7],[391.0,132.2],[393.2,132.7],[395.5,133.1],[397.8,133.5],[400.0,133.9]],"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[40.0,32.0],[46.0,32.9],[52.0,35.0],[58.0,37.7],[64.0,40.7],[70.0,43.9],[76.0,47.0],[82.0,50.1],[88.0,53.1],[94.0,56.0],[100.0,58.8],[106.0,61.5],[112.0,64.2],[118.0,66.7],[124.0,69.1],[130.0,71.4],[136.0,73.6],[142.0,75.8],[148.0,77.8],[154.0,79.8],[160.0,81.7],[166.0,83.5],[172.0,85.3],[178.0,87.0],[184.0,88.6],[190.0,90.1],[196.0,91.6],[202.0,93.1],[208.0,94.4],[214.0,95.8],[220.0,97.0],[226.0,98.2],[232.0,99.4],[238.0,100.5],[244.0,101.6],[250.0,102.7],[256.0,103.7],[262.0,104.6],[268.0,105.5],[274.0,106.4],[280.0,107.3],[286.0,108.1],[292.0,108.9],[298.0,109.6],[304.0,110.4],[310.0,111.0],[316.0,111.7],[322.0,112.4],[328.0,113.0],[334.0,113.6],[340.0,114.1],[346.0,114.7],[352.0,115.2],[358.0,115.7],[364.0,116.2],[370.0,116.7],[376.0,117.1],[382.0,117.5],[388.0,117.9],[394.0,118.3],[400.0,118.7]],"c":"force3","w":3,"parte":"c"},{"t":"poly","pts":[[40.0,32.0],[46.0,33.0],[52.0,35.5],[58.0,39.2],[64.0,43.7],[70.0,48.6],[76.0,53.8],[82.0,59.1],[88.0,64.4],[94.0,69.5],[100.0,74.4],[106.0,79.1],[112.0,83.6],[118.0,87.7],[124.0,91.6],[130.0,95.1],[136.0,98.4],[142.0,101.4],[148.0,104.1],[154.0,106.6],[160.0,108.9],[166.0,110.9],[172.0,112.8],[178.0,114.4],[184.0,115.9],[190.0,117.3],[196.0,118.5],[202.0,119.6],[208.0,120.5],[214.0,121.4],[220.0,122.1],[226.0,122.8],[232.0,123.4],[238.0,124.0],[244.0,124.4],[250.0,124.9],[256.0,125.2],[262.0,125.6],[268.0,125.8],[274.0,126.1],[280.0,126.3],[286.0,126.5],[292.0,126.7],[298.0,126.9],[304.0,127.0],[310.0,127.1],[316.0,127.2],[322.0,127.3],[328.0,127.4],[334.0,127.5],[340.0,127.5],[346.0,127.6],[352.0,127.7],[358.0,127.7],[364.0,127.7],[370.0,127.8],[376.0,127.8],[382.0,127.8],[388.0,127.8],[394.0,127.9],[400.0,127.9]],"c":"force2","w":3,"parte":"b"},{"t":"circle","p":[40,32,5.5],"c":"accent"},{"t":"text","p":[168.0,194.2],"s":"γ < ω","size":16,"c":"force","parte":"a"},{"t":"text","p":[220.0,83.4],"s":"γ > ω","size":16,"c":"force3","parte":"c"},{"t":"text","p":[300.0,152],"s":"γ = ω","size":16,"c":"force2","parte":"b"},{"t":"text","p":[400.0,148],"s":"t","size":16,"c":"muted","i":true}]}
---
$$r=-\gamma\pm\sqrt{\gamma^2-\omega^2}\qquad\parte{a}{\gamma<\omega}\qquad\parte{b}{\gamma=\omega}\qquad\parte{c}{\gamma>\omega}$$

[a] $\gamma<\omega$ : complex roots: it oscillates inside an envelope $e^{-\gamma t}$
[b] $\gamma=\omega$ : double root: the fastest return without bouncing
[c] $\gamma>\omega$ : two real roots: the less negative one is in charge, and the return is sluggish
:::

If on the right there is a forcing term $g(x)$, we look for a particular solution **of the same form**: a polynomial for a polynomial, $Ae^{kx}$ for $e^{kx}$, $A\cos kx+B\sin kx$ for sines and cosines. Substitute, find the coefficients, add the solution of the homogeneous equation. If the proposed form already solves the homogeneous equation, multiply it by $x$: this is the case of resonance.

In front of a new equation it pays to ask the questions in this order.

1. Can it be written as a function of $x$ times a function of $y$? Then separate.
2. Do the unknown and its derivatives appear to the first power? It is linear: integrating factor at first order, roots at second order if the coefficients are constant.
3. Does a change of variable bring it to one of the previous cases? A ratio $\tfrac yx$ suggests $u=\tfrac yx$; a power $y^n$ suggests $u=y^{1-n}$.
4. In all other cases we study the drawing of the slopes, find the equilibria and turn to calculation.

**When no recipe fits** we calculate by steps. Euler uses the slope at the start of the stretch. The method of **Runge and Kutta** reads four of them, one at the start, two at the middle, one at the end, and averages them with weights $1,2,2,1$. The error goes from order $h$ to order $h^4$: halving the step divides it by sixteen. To know how far to trust the result we redo the calculation with half the step: the digits that stay equal in the two versions are, in all probability, right. Serious programs shorten the step by themselves where the solution changes fast.

::: approfondimento Katherine Johnson's orbital computations
In 1962 John Glenn had to complete three orbits around the Earth and splash down at a precise point. The re-entry trajectory passes from an elliptical orbit to a parabolic one, and in between no formula works. At NASA the problem was tackled with step methods like Euler's, two centuries old, because numbers and an estimate of the error were needed, rather than elegant formulas. The calculations were done by the new electronic computers and by people like Katherine Johnson, a mathematician at the Langley centre, whom Glenn asked to recheck by hand the results of the machine before leaving. Carl Runge and Martin Kutta had improved the method around 1900, when “computer” was still the name of a job.
:::

## The proofs {#dimostrazione}

**The integrating factor.** $\big(e^{P}y\big)'=e^{P}y'+P'e^{P}y=e^{P}(y'+p\,y)$, because $P'=p$. If $y$ solves the equation, this quantity is $e^{P}q$; integrating we have $e^{P}y=\int e^{P}q+C$. The steps can be retraced backwards, so the formula gives all the solutions. $\square$

**The double root.** If $r^2+br+c=0$ has a single root, $b=-2r$ and $c=r^2$. Try $y=u(x)e^{rx}$: $y'=(u'+ru)e^{rx}$, $y''=(u''+2ru'+r^2u)e^{rx}$. Substituting, all the terms in $u$ and $u'$ cancel and there remains $u''=0$, that is $u=c_1+c_2x$. $\square$

## Worked examples {#esempi}

::: esempio Solution of the logistic equation
Solve $y'=y(1-y)$ with $y(0)=y_0$ between $0$ and $1$.

**Separating.** $\int\tfrac{dy}{y(1-y)}=\int dx$. The constant solutions $y=0$ and $y=1$ are noted separately.

**Integrating.** $\ln\tfrac y{1-y}=x+C$, already met among the antiderivatives. Hence $\tfrac y{1-y}=Ae^x$, with $A=\tfrac{y_0}{1-y_0}$.

**Solving for y.** $y=\tfrac{Ae^x}{1+Ae^x}$. For large $x$ it tends to $1$; at the start it grows like $y_0e^x$. A growth that looks exponential may be the first part of a curve that stops.
:::

::: esempio Integrating factor
$y'+2xy=x$, $y(0)=3$.

**The factor.** $P=x^2$: multiplying by $e^{x^2}$ we have $\big(e^{x^2}y\big)'=x\,e^{x^2}$.

**The integral.** $e^{x^2}y=\tfrac12e^{x^2}+C$, that is $y=\tfrac12+Ce^{-x^2}$.

**The condition.** $C=\tfrac52$. The structure is the expected one: a particular solution, $\tfrac12$, plus the homogeneous one.
:::

::: esempio Damped oscillations
$x''+2x'+5x=0$, $x(0)=1$, $x'(0)=0$.

**The roots.** $r^2+2r+5=0$ gives $r=-1\pm2i$: $x=e^{-t}(c_1\cos2t+c_2\sin2t)$.

**The conditions.** $x(0)=c_1=1$. $x'(0)=-c_1+2c_2=0$, hence $c_2=\tfrac12$.

**The setting.** Here $\gamma=1$ and $\omega=\sqrt5$: to eliminate the bounces the brake must be brought to $\gamma=2.24$, that is $x''+4.47x'+5x=0$.
:::

::: esempio Response to a sinusoidal forcing
Find a particular solution of $x''+2x'+5x=10\cos t$, the door of before moved by a regular wind.

**The form.** Try $x_p=A\cos t+B\sin t$: both are needed, because the first derivative swaps sine and cosine.

**The substitution.** Collecting, $(4A+2B)\cos t+(4B-2A)\sin t=10\cos t$.

**The coefficients.** $4B=2A$ and $4A+2B=10$ give $B=1$, $A=2$. Hence $x_p=2\cos t+\sin t$, of amplitude $\sqrt5$ and lagging behind the push. The homogeneous part adds a term with $e^{-t}$, which after a few seconds has vanished: in the steady state only $x_p$ remains, whatever the starting position.
:::

The program compares Euler with Runge and Kutta on $y'=x-y$, $y(0)=2$, where we know the answer at $x=1$.

```python One slope or four
from math import exp

f = lambda x, y: x - y

def euler(x, y, h):
    return y + h * f(x, y)

def runge_kutta(x, y, h):
    a = f(x, y)
    b = f(x + h / 2, y + h / 2 * a)
    c = f(x + h / 2, y + h / 2 * b)
    d = f(x + h, y + h * c)
    return y + h / 6 * (a + 2 * b + 2 * c + d)

print("steps   Euler     Runge-Kutta")
for n in (2, 4, 8, 16):
    errors = []
    for method in (euler, runge_kutta):
        y = 2.0
        for k in range(n):
            y = method(k / n, y, 1 / n)
        errors.append(y - 3 * exp(-1))
    print(f"{n:5}  {errors[0]:+.1e}   {errors[1]:+.1e}")
>>> uscita
steps   Euler     Runge-Kutta
    2  -3.5e-01   +8.7e-04
    4  -1.5e-01   +4.4e-05
    8  -7.3e-02   +2.5e-06
   16  -3.5e-02   +1.5e-07
```

With only two steps Runge and Kutta already beats Euler with sixteen, though reading eight slopes against sixteen.

## Common mistakes {#errori}

::: errore Constant solution lost in the separation
In $y'=y^2$ dividing by $y^2$ makes the solution $y=0$ disappear. Before separating we look for the zeros of $h$ and write them down.
:::

::: errore Constant added at the end of the computation
$C$ is born together with the integral. In $y'=y$: $\ln|y|=x+C$ gives $y=Ae^x$. Writing $\ln|y|=x$ and then $y=e^x+C$ produces functions that are solutions only for $C=0$.
:::

::: errore Initial conditions on the homogeneous part alone
The constants $c_1$ and $c_2$ are found on the complete solution, when the particular one has already been added.
:::

## Exercises {#esercizi}

::: esercizio Separation of variables [base]
Solve $y'=2xy$ with $y(0)=3$ and $y'=\tfrac xy$ with $y(0)=2$.
>>> soluzione
**The first.** $\ln|y|=x^2+C$: $y=3e^{x^2}$.
---
**The second.** $\tfrac{y^2}2=\tfrac{x^2}2+C$ with $C=2$: $y=\sqrt{x^2+4}$. Check: $y'=\tfrac x{\sqrt{x^2+4}}$.
:::

::: esercizio Characteristic equations [base]
Write the general solution of $y''-5y'+6y=0$, $y''+6y'+9y=0$, $y''+4y=0$.
>>> soluzione
**Roots $2$ and $3$.** $c_1e^{2x}+c_2e^{3x}$.
---
**Double root $-3$.** $(c_1+c_2x)e^{-3x}$.
---
**Roots $\pm2i$.** $c_1\cos2x+c_2\sin2x$: undamped oscillation.
:::

::: esercizio Equation with a linear forcing term [medio]
Solve $y''+y'-2y=4x$ with $y(0)=0$, $y'(0)=0$.
>>> soluzione
**The homogeneous one.** Roots $1$ and $-2$: $c_1e^x+c_2e^{-2x}$.
---
**The particular one.** Try $Ax+B$: $A-2Ax-2B=4x$ gives $A=-2$, $B=-1$.
---
**The conditions.** $c_1+c_2=1$, $c_1-2c_2=2$: $c_1=\tfrac43$, $c_2=-\tfrac13$. Hence $y=\tfrac43e^x-\tfrac13e^{-2x}-2x-1$.
:::

::: esercizio Transient of an RL circuit [medio]
In a circuit with $R=10\ \Omega$ and $L=2$ H a voltage of $20$ V is switched on: $2i'+10i=20$, $i(0)=0$. Find $i(t)$ and the instant when it reaches $95\%$ of the final value.
>>> soluzione
**The form.** $i'+5i=10$: equilibrium $2$ A, homogeneous part $Ce^{-5t}$.
---
**The solution.** $i=2(1-e^{-5t})$.
---
**The time.** $e^{-5t}=0.05$ gives $t=\tfrac{\ln20}5=0.60$ s, three time constants.
:::

::: esercizio Bernoulli equation [avanzato]
Solve $y'=y-y^2e^x$ with $y(0)=1$ by setting $u=\tfrac1y$.
>>> soluzione
**The new equation.** $u'=-\tfrac{y'}{y^2}=-\tfrac1y+e^x=-u+e^x$: it is linear.
---
**The solution.** Factor $e^x$: $(e^xu)'=e^{2x}$, hence $u=\tfrac12e^x+Ce^{-x}$. From $u(0)=1$ it follows that $C=\tfrac12$.
---
**The return.** $y=\tfrac2{e^x+e^{-x}}$. Equations with a term $y^n$ are all treated this way: they bear the name of Bernoulli.
:::

## Did you get it? {#domande}

::: domanda Classification of an equation
$y'=e^{x+y}$ is:
(x) Separable. | $e^{x+y}=e^xe^y$: we move $e^{-y}$ to the left.
( ) First order linear. | The unknown is inside an exponential.
( ) Solvable only by steps. | The product appears on splitting the exponent.
:::

::: domanda Interpretation of complex roots
A characteristic equation has roots $-0.1\pm3i$. The solution:
( ) Oscillates with growing amplitude. | The real part is negative.
(x) Oscillates fast and dies out slowly. | The imaginary part gives the frequency, $3$; the real one the damping, $e^{-0.1t}$.
( ) Decays without oscillating. | That would happen with real roots.
:::

::: domanda Particular solution at resonance
For $y''+4y=\sin2x$ which form should we try?
( ) $A\cos2x+B\sin2x$ | It already solves the homogeneous equation: substituting gives zero.
( ) $A\sin2x$ | It has the same defect.
(x) $x(A\cos2x+B\sin2x)$ | The forcing is in resonance, and the factor $x$ is the growing amplitude.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Separable: each variable on its own side, then two integrals.
- First order linear: multiply by $e^{\int p}$.
- Constant coefficients: $e^{rx}$ turns the equation into a polynomial.
- The others: Runge and Kutta, with two different steps to estimate the error.
:::

**Before this lesson**: [Existence and uniqueness of the solution](unit:equazioni-differenziali-2) and [Determination of antiderivatives](unit:integrali-propri-e-impropri-3).

**After this lesson**: [Oscillations, epidemics, circuits](unit:equazioni-differenziali-4).

**Further reading**: W. E. Boyce and R. C. DiPrima, *Elementary Differential Equations*, chapters 2, 3 and 8; M. L. Shetterly, *Hidden Figures*.
