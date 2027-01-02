---
unit: equazioni-differenziali-1
titolo: Differential equations and the initial value problem
sottotitolo: When we know the rate of a quantity and look for the quantity
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Newton's law of cooling
A coffee comes out at $90$ degrees in a room at $20$. After five minutes it is at $70$. After ten will it be at $50$? And when will it reach $40$, the temperature at which it is pleasant to drink? Nobody knows the formula for the temperature in advance. Only a rule is known: the hotter the coffee compared with the room, the faster it cools.
:::

Many laws of nature have this form. They say how a quantity **changes** according to what it is worth now: a population, an electric charge, an epidemic, a planet. A rule of this kind is a **differential equation**: the unknown is a whole function, and the available information concerns its derivative. In this lesson we learn to read it as a drawing of slopes, and to follow its solutions with a finger before doing so with formulas.

## The idea in words {#idea}

::: idea An arrow at every point
$y'=f(x,y)$ assigns a slope to every point of the plane. A solution is a curve that, wherever it passes, has exactly the slope written there. The drawing contains all the solutions together; the starting point chooses one of them.
:::

Think of a leaf fallen into a river. At every point the water has a direction, and the leaf follows it instant by instant, without knowing the destination. Two leaves dropped at different points follow different paths, though obeying the same current. The current is the equation, the path is the solution, the point where the leaf falls is the **initial condition**.

For the coffee, $T'=-k(T-20)$. Above twenty degrees the slope is negative and we go down; at twenty it is zero and we stay still; below we go up. Without solving anything we already see the ending: whatever the start, we arrive at the temperature of the room.

The analogy has two limits.

- A leaf has inertia and can cut a bend of the current. A solution follows the slope exactly, at every point.
- In a river the water mixes and two leaves can meet. Under mild hypotheses two solutions of the same equation never touch, and the next lesson explains why.

## The guided experiment {#esperimento}

::: previsione Initial population above equilibrium
$y'=y(1-y)$ describes a population growing until it fills the available space, here equal to $1$. What happens if we start from $1.5$?
( ) it keeps growing
(x) it falls towards $1$
( ) it falls to $0$
( ) it stays at $1.5$
>>> esito
At $1.5$ the slope is $1.5\cdot(-0.5)=-0.75$: we go down. As we approach $1$ the slope dies out, and the curve settles on the level $1$ without crossing it. The excess population is reduced to what the environment sustains.
:::

::: laboratorio pendenze
{"vista":"campo","f":"y*(1-y)","x":[0,8],"y":[-0.4,1.8],"x0":0,"y0":0.1,"scelte":[{"nome":"y′ = y(1 − y)","f":"y*(1-y)","x":[0,8],"y":[-0.4,1.8],"x0":0,"y0":0.1},{"nome":"y′ = x − y","f":"x-y","x":[-1,5],"y":[-2,4],"x0":0,"y0":2},{"nome":"y′ = −y/2","f":"-y/2","x":[0,8],"y":[-3,3],"x0":0,"y0":2.5},{"nome":"y′ = cos x","f":"cos(x)","x":[0,10],"y":[-3,3],"x0":0,"y0":0}]}
---
Touch the plane to change the starting point. For the first equation try above $1$, between $0$ and $1$, below $0$: how many different stories are there? In the last one, where the slope depends only on $x$, what relation is there between any two solutions?
:::

The first has three stories: whoever starts above $1$ falls to $1$, whoever starts in the middle rises to $1$, whoever starts below $0$ plunges. The levels $0$ and $1$ are still solutions. In $y'=\cos x$ all the curves are copies of $\sin x$ shifted vertically: it is the already known case of antiderivatives, where the constant $C$ chooses the copy.

## The formalism {#formalismo}

::: definizione Differential equation and Cauchy problem
A differential equation links an unknown function $y(x)$ to its derivatives. The **order** is that of the highest derivative. A first order **Cauchy problem** is

$$y'=f(x,y),\qquad y(x_0)=y_0.$$

A **solution** is a differentiable function satisfying both conditions on an interval containing $x_0$.
:::

Checking a solution is easy even when finding it is hard: we differentiate and substitute. For example $y=x-1+Ce^{-x}$ satisfies $y'=x-y$ for every $C$, because $y'=1-Ce^{-x}$ and $x-y=1-Ce^{-x}$. The condition $y(0)=2$ gives $C=3$.

When $f$ depends only on $y$ the equation is called **autonomous**: the law is the same today and tomorrow. Its behaviour is read on a single line.

::: lettura A line that tells the future
{"w":412,"h":248,"items":[{"t":"line","p":[21.0,132,394.8,132],"c":"muted","w":1.4},{"t":"poly","pts":[[56.6,249.0],[61.4,236.3],[66.2,224.0],[71.0,212.1],[75.8,200.7],[80.6,189.7],[85.4,179.1],[90.2,169.0],[95.0,159.3],[99.9,150.1],[104.7,141.3],[109.5,132.9],[114.3,125.0],[119.1,117.5],[123.9,110.4],[128.7,103.8],[133.5,97.6],[138.3,91.9],[143.1,86.6],[147.9,81.7],[152.7,77.3],[157.5,73.3],[162.3,69.7],[167.1,66.6],[171.9,63.9],[176.8,61.7],[181.6,59.9],[186.4,58.5],[191.2,57.6],[196.0,57.1],[200.8,57.0],[205.6,57.4],[210.4,58.2],[215.2,59.5],[220.0,61.2],[224.8,63.3],[229.6,65.9],[234.4,68.9],[239.2,72.3],[244.0,76.2],[248.8,80.5],[253.6,85.3],[258.5,90.5],[263.3,96.1],[268.1,102.2],[272.9,108.7],[277.7,115.6],[282.5,123.0],[287.3,130.8],[292.1,139.1],[296.9,147.8],[301.7,156.9],[306.5,166.4],[311.3,176.4],[316.1,186.9],[320.9,197.8],[325.7,209.1],[330.5,220.8],[335.3,233.0],[340.2,245.7],[345.0,258.7]],"c":"force2","w":3,"parte":"f"},{"t":"arrow","p":[88.6,132,35.2,132],"c":"force3","w":3.2,"parte":"f"},{"t":"arrow","p":[142.0,132,184.8,132],"c":"force3","w":3.2,"parte":"f"},{"t":"arrow","p":[209.7,132,252.4,132],"c":"force3","w":3.2,"parte":"f"},{"t":"arrow","p":[362.8,132,316.5,132],"c":"force3","w":3.2,"parte":"f"},{"t":"circle","p":[110,132,7.5],"c":"force","parte":"i"},{"t":"circle","p":[110,132,3.6],"c":"body","parte":"i"},{"t":"circle","p":[288,132,7.5],"c":"accent","parte":"s"},{"t":"text","p":[126,158],"s":"0","size":17,"c":"force","parte":"i"},{"t":"text","p":[272,158],"s":"1","size":17,"c":"accent","parte":"s"},{"t":"text","p":[62,110],"s":"unstable","size":14.5,"c":"force","parte":"i"},{"t":"text","p":[332,110],"s":"stable","size":14.5,"c":"accent","parte":"s"},{"t":"text","p":[199.0,45.0],"s":"y′ = y(1 − y)","size":16,"c":"force2","parte":"f"},{"t":"text","p":[391.2,120],"s":"y","size":16,"c":"muted","i":true}]}
---
$$y'=\parte{f}{y(1-y)}\qquad\parte{i}{y=0}\qquad\parte{s}{y=1}$$

[f] $y(1-y)$ : above the axis we grow, below we decrease: the arrows follow the sign
[i] $y=0$ : unstable equilibrium: the arrows move away from it
[s] $y=1$ : stable equilibrium: the arrows arrive from both sides
:::

::: definizione Equilibria
A value $\bar y$ with $f(\bar y)=0$ is an **equilibrium**: the constant function $y=\bar y$ is a solution. It is **stable** if whoever starts near stays near, and **attracting** if they return to it. If $f'(\bar y)<0$ the equilibrium is stable and attracting; if $f'(\bar y)>0$ it is unstable.
:::

Equations are written by translating a sentence. The safest method is a balance: rate of change equals what enters minus what leaves, each per unit of time.

| Sentence | Equation |
|---|---|
| every nucleus decays with the same probability at every instant | $N'=-\lambda N$ |
| cooling is proportional to the difference | $T'=-k(T-T_a)$ |
| growth is proportional, with a ceiling $K$ | $P'=rP\left(1-\tfrac PK\right)$ |
| mass times acceleration equals force | $m\,x''=F(x,x')$ |

From the drawing we can also calculate. Starting from a point we follow the slope for a stretch $h$, read the slope again at the point reached, and go on: $y_{n+1}=y_n+h\,f(x_n,y_n)$. It is **Euler's method**, and the laboratory shows it by ticking “Euler steps”.

::: approfondimento Newton's anagram to Leibniz
In 1676 Newton wrote Leibniz a long letter, in which he declared that he possessed a powerful method without revealing it. To secure priority he inserted an anagram: a row of letters, `6accdae13eff7i3l…`, which rearranged give a Latin sentence. Freely translated, it says that it is useful to solve equations containing quantities and their rates of change. It was the heart of his physics: the laws of motion fix the derivatives, and the motion of the planets is found by solving. Three centuries later weather forecasts, the orbits of probes and the models of an epidemic start from the same idea, with the computer in place of the pen.
:::

## The proofs {#dimostrazione}

**Why the sign of $f'$ decides stability.** Let $f(\bar y)=0$ and $f'(\bar y)<0$. Near $\bar y$ the function $f$ is positive on the left and negative on the right. A solution starting slightly below $\bar y$ therefore has positive derivative and rises; one starting slightly above falls. Both move towards $\bar y$ and have it as their limit: a different limit $\ell$ would require $f(\ell)=0$, and near $\bar y$ the only zero is $\bar y$. With $f'(\bar y)>0$ the signs are swapped and we move away. $\square$

**How fast.** With $u=y-\bar y$, the Taylor expansion gives $u'=f(\bar y+u)\approx f'(\bar y)\,u$. Near the equilibrium the deviation behaves like $e^{f'(\bar y)\,x}$: the derivative of $f$ is also the speed of return.

## Worked examples {#esempi}

::: esempio Time to reach a given temperature
$T'=-k(T-20)$, $T(0)=90$, $T(5)=70$.

**The solution.** $T=20+70e^{-kt}$: it is checked by differentiating, $T'=-70ke^{-kt}=-k(T-20)$, and $T(0)=90$.

**The constant.** $70=20+70e^{-5k}$ gives $k=\tfrac15\ln\tfrac75=0.0673$ per minute.

**The answers.** After ten minutes it is at $55.7$ degrees: in the second interval it has lost $14.3$ degrees, less than the $20$ of the first. It reaches $40$ when $e^{-kt}=\tfrac27$, that is after $18.6$ minutes.
:::

::: esempio Mixing in a tank
A tank contains $100$ litres of pure water. $2$ litres per minute come in with $30$ grams of salt per litre, the mixture stays uniform, and $2$ litres per minute go out. How much salt is there after a long time?

**The balance.** $60$ grams per minute come in. $2\cdot\tfrac Q{100}=\tfrac Q{50}$ go out. Hence $Q'=60-\tfrac Q{50}$.

**The equilibrium.** $60=\tfrac Q{50}$ gives $Q=3000$ grams, that is the concentration of the incoming water. The derivative of the right-hand side is $-\tfrac1{50}<0$: the equilibrium is stable.

**The time.** The deviation falls like $e^{-t/50}$: to reach $90\%$ takes $50\ln10\approx115$ minutes.
:::

The program follows the slopes of the coffee with Euler's method, with shorter and shorter steps.

```python Following the slopes
from math import exp, log

k = log(7 / 5) / 5
true = 20 + 70 * exp(-20 * k)
print("  h     T(20)    error")
for h in (5, 2, 1, 0.5, 0.1):
    T = 90.0
    for _ in range(round(20 / h)):
        T += h * (-k * (T - 20))
    print(f"{h:4}  {T:7.3f}  {T - true:+.3f}")
print(f"exact {true:7.3f}")
>>> uscita
  h     T(20)    error
   5   33.569  -4.653
   2   36.494  -1.728
   1   37.378  -0.844
 0.5   37.804  -0.417
 0.1   38.139  -0.083
exact  38.222
```

Halving the step halves the error: Euler's is a method of order $1$. The estimate is always below, because every tangent ignores the fact that the cooling slows down.

## Common mistakes {#errori}

::: errore Solution understood as a number
The solution of $y'=2y$ is a function, $Ce^{2x}$. Setting $y'=0$ and finding $y=0$ gives only the equilibrium, one of infinitely many solutions.
:::

::: errore Rate of change believed constant
The coffee loses $20$ degrees in five minutes, and by proportion it would be at $-10$ after twenty-five. The rate changes together with the temperature, and the proportion holds only for very short times.
:::

::: errore Omitted initial condition
An equation alone describes a family. For a second order equation two data are needed: of a thrown stone we must know where it starts and with what velocity.
:::

## Exercises {#esercizi}

::: esercizio Verification of a solution [base]
Check that $y=\tfrac1{1+Ce^{-x}}$ solves $y'=y(1-y)$ and find $C$ if $y(0)=\tfrac1{10}$.
>>> soluzione
**The derivative.** $y'=\tfrac{Ce^{-x}}{(1+Ce^{-x})^2}$.
---
**The right-hand side.** $1-y=\tfrac{Ce^{-x}}{1+Ce^{-x}}$, and the product with $y$ gives the same expression.
---
**The constant.** $1+C=10$, hence $C=9$. It is the starting curve of the laboratory.
:::

::: esercizio Equilibria and stability [base]
Find the equilibria of $y'=y^2-4$, say which are stable and describe what happens to those starting from $1$ and from $3$.
>>> soluzione
**The equilibria.** $y=2$ and $y=-2$. The derivative of the right-hand side is $2y$: at $2$ it is $4$, unstable; at $-2$ it is $-4$, stable.
---
**The two stories.** From $1$ the slope is $-3$: we go down towards $-2$. From $3$ it is $5$, and the growth accelerates without end.
:::

::: esercizio Terminal velocity of a parachutist [medio]
A parachutist of $80$ kg falls with air resistance $c\,v^2$, $c=0.25$ kg/m. Write the equation for $v$ and find the limiting speed.
>>> soluzione
**The equation.** $80\,v'=80\cdot9.81-0.25\,v^2$.
---
**The equilibrium.** $v=\sqrt{\tfrac{784.8}{0.25}}=56$ m/s, about $200$ km/h.
---
**The stability.** The right-hand side decreases for $v>0$: whoever goes slower accelerates, whoever goes faster slows down. Opening the parachute increases $c$, and the equilibrium moves down.
:::

::: esercizio Two steps of Euler's method [medio]
For $y'=x-y$ with $y(0)=2$, take two Euler steps with $h=0.5$ and compare with the solution $y=x-1+3e^{-x}$ at $x=1$.
>>> soluzione
**The first step.** Slope $0-2=-2$: $y=2-1=1$ at $x=0.5$.
---
**The second.** Slope $0.5-1=-0.5$: $y=0.75$ at $x=1$.
---
**The comparison.** The exact value is $3e^{-1}=1.104$. The error is $0.35$, large: with such long steps the initial slope is used for too long.
:::

::: esercizio Maximum sustainable harvest [avanzato]
A fish population follows $y'=y(1-y)-c$, where $c$ is the harvest. Study the equilibria as $c$ varies. What happens at $c=\tfrac14$?
>>> soluzione
**The equilibria.** $y^2-y+c=0$: $y=\tfrac{1\pm\sqrt{1-4c}}2$.
---
**Moderate harvest.** For $c<\tfrac14$ there are two. The larger is stable, the smaller unstable and it is a threshold: below it the population dies out.
---
**The threshold.** At $c=\tfrac14$ the two equilibria merge at $\tfrac12$; beyond it they vanish, and the population collapses from any value. A minimal increase in the harvest changes the fate: it is called a bifurcation, and it is why fish stocks can collapse suddenly.
:::

## Did you get it? {#domande}

::: domanda Slope field of an autonomous equation
In a slope field all the segments on the same horizontal are parallel. What do we deduce?
( ) The slope depends only on $x$. | In that case the segments on the same vertical would be parallel.
(x) The equation is autonomous. | Along a horizontal only $x$ changes, and the slope ignores it.
( ) The solutions are straight lines. | The slope changes going up or down, and the curve bends.
:::

::: domanda Asymptotic behaviour without a formula
$y'=3-y$ with $y(0)=10$. For $x\to\infty$ the solution tends to:
( ) $10$ | That is the starting point, where the slope is $-7$.
(x) $3$ | It is the only equilibrium, and the right-hand side has derivative $-1$: it attracts.
( ) $0$ | At $0$ the slope is $3$: from there we go up again.
:::

::: domanda Mathematical model of a diffusion
“A rumour spreads in proportion to the encounters between those who know it and those who do not.” With $y$ the fraction of those who know it:
( ) $y'=ky$ | Those who do not know are missing: when everyone knows, the spreading must stop.
( ) $y'=k(1-y)$ | With $y=0$ nobody could tell it, and yet the derivative would be positive.
(x) $y'=ky(1-y)$ | The useful encounters are proportional to the product of the two fractions.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A differential equation assigns a slope to every point; a solution respects it everywhere.
- The initial condition chooses one curve in the family.
- The equilibria are the zeros of $f$, stable where $f$ goes from positive to negative.
- A balance between inputs and outputs is the safest way to write one.
:::

**Before this lesson**: [The fundamental theorem of calculus](unit:integrali-propri-e-impropri-2).

**After this lesson**: [Existence and uniqueness of the solution](unit:equazioni-differenziali-2).

**Further reading**: S. H. Strogatz, *Nonlinear Dynamics and Chaos*, chapters 2 and 3; V. I. Arnold, *Ordinary Differential Equations*, the first chapter.
