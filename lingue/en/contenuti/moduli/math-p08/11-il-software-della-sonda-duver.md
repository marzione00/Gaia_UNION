---
id: m11
titolo: The software of the Duver probe
sottotitolo: A dialogue in front of the memory of a probe that calculated its own altitude from the pressure, with a Newton method and derivatives obtained from dual numbers; the rules of duals, the chain rule built into the operations, the comparison with the difference quotient, derivatives in one direction and the points at which the procedure loses its meaning
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: dual numbers and automatic differentiation; Newton's method and quadratic convergence; rounding and finite precision; numerical cancellation
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraph “Numeri duali: il valore e la sua variazione nello stesso calcolo”, and problems AV-P08.07, AV-P08.08 and AV-P08.09; the probe, its software and the dialogue are invented
---
## The scene {#scena}

The Duver probe was launched from the colony {{colonia}} to study the atmosphere. It lost contact during the descent and reached the ground by parachute, after measuring pressure and temperature all the way down, where it recorded {{pBar|2}} bar and {{Tc|0}} degrees. A team has recovered its memory, and Romualdo Pezzimenti, who looks after the computers of the central hall, has reconstructed the program that estimated the probe’s altitude from the pressure. Soravi, a student who comes from the {{villaggio}}, joins him in the central hall while the code scrolls across the screen.

## The dialogue {#dialogo}

**Soravi.** The probe knew the pressure and wanted to know at what altitude it was. Was a formula not enough?

**Romualdo.** In a first version, yes. The software used the model $p(h)=p_0e^{-h/H}$, with the pressure at the ground $p_0=0.736$ bar and a scale height $H$ of 5.4 kilometres, and the inverse formula $h=H\ln(p_0/p)$ gives the altitude in one step. But then the designers added corrections for the temperature, which changed with altitude, and the inverse formula no longer existed. The program solved the equation $p(h)-p_{\text{measured}}=0$ with Newton’s method.

**Soravi.** And Newton needs the derivative. Who calculated it?

**Romualdo.** The program itself, with dual numbers. A dual number is a pair of real numbers written $a+b\epsilon$, where $\epsilon$ is a symbol with the rule $\epsilon^2=0$. They are added component by component, and the product is $(a+b\epsilon)(c+d\epsilon)=ac+(ad+bc)\epsilon$, because the term $bd\epsilon^2$ disappears.

**Soravi.** The coefficient of $\epsilon$ in the product is $ad+bc$. It looks like the product rule for derivatives.

**Romualdo.** It is exactly that. If you put the number $a+\epsilon$ into the function, every operation carries along together the value and its derivative with respect to the input. For a polynomial, $(a+\epsilon)^n=a^n+na^{n-1}\epsilon$, because all the other terms of the binomial contain $\epsilon^2$. So $p(a+\epsilon)=p(a)+p'(a)\epsilon$, exactly.

**Soravi.** And the exponential? It is not a polynomial.

**Romualdo.** For elementary functions the extension to duals is defined with the rule $f(a+b\epsilon)=f(a)+f'(a)\,b\,\epsilon$. For the exponential, $e^{a+b\epsilon}=e^a+be^a\epsilon$. Then composition does the rest: applying $f$ to $g(a+\epsilon)=g(a)+g'(a)\epsilon$ we obtain $f(g(a))+f'(g(a))g'(a)\epsilon$. The chain rule is built into the algebra.

**Soravi.** Try it with the probe.

**Romualdo.** Suppose that the pressure measured is 0.60 bar and that the program starts from an altitude of 2 kilometres. Let us put $h=2+\epsilon$. The quotient $-h/H$ becomes $-0.3704-0.1852\epsilon$; the exponential gives $0.6905-0.1279\epsilon$; multiplying by $p_0$ we obtain $0.5082-0.0941\epsilon$. The value is the pressure predicted at 2 kilometres, 0.508 bar; the coefficient of $\epsilon$ is the derivative, $-0.0941$ bar per kilometre.

**Soravi.** Then Newton’s step is $2-\frac{0.5082-0.60}{-0.0941}$, that is about 1.02 kilometres.

**Romualdo.** At the next step the program obtains 1.1027, then 1.1032, which is the true altitude to the digits that count. Nobody ever wrote the formula for the derivative. It was born from the operations, one after another, while the program was calculating the value.

**Soravi.** Why not use the difference quotient, $(p(h+\delta)-p(h))/\delta$ with small $\delta$? It seems simpler.

**Romualdo.** Because it hides a delicate choice. The quotient differs from the derivative by an error proportional to $\delta$, and if you reduce $\delta$ you subtract two values closer and closer together: the rounding errors of each are divided by $\delta$ and grow. With a ten-digit computer it is best to have a step of around one hundred-thousandth, and even so the derivative has only five correct digits. With duals both the choice of the step and the subtraction between nearby values disappear, and there remain only the rounding errors of the operations themselves.

**Soravi.** And division? With $\epsilon^2=0$ something must go wrong.

**Romualdo.** A dual $a+b\epsilon$ has an inverse only if $a\ne0$, and then $(a+b\epsilon)^{-1}=\frac1a-\frac b{a^2}\epsilon$, as you can check by multiplying. The number $\epsilon$ alone has no inverse. If it had one, multiplying $\epsilon^2=0$ by the inverse you would obtain $\epsilon=0$. Duals form a ring in which the product of two elements different from zero may be zero.

**Soravi.** Try the function $x/(1+x^2)$ at 1.

**Romualdo.** With $x=1+\epsilon$, the denominator is $2+2\epsilon$, and the quotient is $\frac12+\frac{2\cdot1-1\cdot2}{4}\epsilon=\frac12+0\epsilon$. The derivative at 1 is zero: the point is stationary, although this alone does not say whether it is a maximum or a minimum.

**Soravi.** The temperature changed during the descent. The pressure depended on two variables.

**Romualdo.** In that case we choose a direction. If the pressure depends on the altitude $h$ and on the temperature $T$, you assign $h=a+u\epsilon$ and $T=b+v\epsilon$, and the coefficient of $\epsilon$ in the output is the derivative in the direction $(u,v)$. To have the two partial derivatives it is enough to repeat the calculation with $(1,0)$ and with $(0,1)$. With many variables and a single output it is best to have a backward propagation, which the probe’s software did not use.

**Soravi.** How much does all this cost? Every number becomes a pair.

**Romualdo.** The cost is of the same order as calculating the value alone: every sum becomes two sums, every product three products and one sum. The probe had a slow processor, and the extra time was in any case small compared with that of the measurement. The gain was large, because the designers could change the temperature model without rewriting the derivative by hand, at the risk of getting it wrong.

**Soravi.** So duals always work.

**Romualdo.** They work on differentiable functions and along the calculation that the program really carries out. For $|x|$ at zero there is no derivative to be carried along. If the program chooses a branch with a condition, the derivative of the branch carried out says nothing about the neighbouring branch. And if a loop stops after a number of steps decided by a tolerance, differentiating that fixed number of steps is different from differentiating the exact solution. The probe’s software did have a branch for altitudes above twenty kilometres, with another law for the temperature, and on the border the two derivatives did not coincide.

**Soravi.** And Newton? Duals give it the right derivative, so does it always converge?

**Romualdo.** No. Duals automate the derivative; the conditions for convergence are still those of Newton. If Newton cycles for a polynomial, it will cycle even with a perfectly calculated derivative.

## What remains {#bilancio}

The probe’s software shows forward automatic differentiation. Every operation carries along a pair formed by the value and its first-order variation, and the chain rule is built into the algebra of duals, where $\epsilon^2=0$. The method avoids the choice of the step and the cancellation of the difference quotient, calculates derivatives in one direction for functions of several variables, and calls for attention at the points where the function calculated is not differentiable or the program changes branch.

## Check questions {#controllo}

::: esercizio A dual inverse [base]
Work out the inverse of $2+3\epsilon$ and check it with the product.
>>> soluzione
$(2+3\epsilon)^{-1}=\frac12-\frac34\epsilon$; indeed $(2+3\epsilon)(\frac12-\frac34\epsilon)=1+(\frac32-\frac32)\epsilon=1$.
:::

::: esercizio A transcendental composition [medio]
Use duals to evaluate $f(x)=e^{x^2}\sin x$ at $x=0$, keeping the derivative.
>>> soluzione
From $0+\epsilon$ the square is $0$, the exponential is $1$ and the sine is $\epsilon$; the product is $0+1\epsilon$. So $f(0)=0$ and $f'(0)=1$.
:::

::: esercizio One direction and two variables [medio]
For $H(x,y)=xy+y^2$ at the point $(2,1)$, propagate the dual input $(2+\epsilon,\ 1-2\epsilon)$ and obtain the derivative in the direction $(1,-2)$.
>>> soluzione
$xy=(2+\epsilon)(1-2\epsilon)=2-3\epsilon$ and $y^2=1-4\epsilon$, so the output is $3-7\epsilon$: the derivative in the direction $(1,-2)$ is $-7$. Along the path $(2+t,1-2t)$ we have $H=3-7t+2t^2$, with derivative $-7$ at zero.
:::

::: esercizio A dual quotient [base]
Work out $f(1+\epsilon)$ for $f(x)=x/(1+x)$ and check the derivative.
>>> soluzione
The denominator is $2+\epsilon$; with the division rule, $\frac{1+\epsilon}{2+\epsilon}=\frac12+\frac{1\cdot2-1\cdot1}{4}\epsilon=\frac12+\frac14\epsilon$. Indeed $f'(x)=1/(1+x)^2$ gives $f'(1)=\frac14$.
:::
