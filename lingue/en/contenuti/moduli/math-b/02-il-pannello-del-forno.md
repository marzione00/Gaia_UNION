---
id: m02
titolo: The panel of the oven
sottotitolo: Field chapter in the silicate mine, where the panel that cools the glass furnace reaches a temperature fixed by a fourth-degree equation, to learn to prove existence and uniqueness in a physical problem, choose the number of bisection steps from the precision required, record every decision and distrust signs calculated with few digits
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:miniera
concetti: existence of a root; uniqueness and strict monotonicity; bisection method; interval containing the root; maximum error of the midpoint; stopping criterion; number of steps needed; sign computed with rounded values
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraph “Bisection: an interval that certifies the answer”, and worked exercises B.04 and B.05; for the Stefan-Boltzmann constant, $5.67\cdot10^{-8}$ W/(m²·K⁴), CODATA; the data of the panel are invented
---
## The glass furnace {#forno}

At the Fodina Dura nine people extract silicates for glass and semiconductors, and a rover carries the load to the colony {{colonia}}, 0.9 km away. Part of the ore is melted on the spot, in a small furnace, and Adalgisa Bonomi, who is in charge, has to replace the panel that disposes of its heat. The panel receives from the furnace 600 W for every square metre. It gives up a part by radiating towards the sky, and the rest by conduction through the frame, which is at the temperature of the surroundings, about 241 K, that is, {{Tc|0}} degrees. With such thin air cooling by convection is negligible. Adalgisa wants to know at what temperature the panel will settle, because the paint that protects it withstands up to 300 K.

Nerina Orlandini brings the class here. Iacopo Testoni asks at once how precise the answer must be. Adalgisa answers: half a degree, because the new panel will be mounted close to the limit of the paint only if the calculation allows it with a safe margin.

## The equation of equilibrium {#equazione}

At equilibrium the heat that goes in is equal to the heat that goes out. A body at absolute temperature $T$ radiates, for every square metre, a power $\varepsilon\sigma T^4$, where $\sigma$ is the Stefan-Boltzmann constant and $\varepsilon$, for this paint about 0.9, measures how close the body comes to an ideal radiator. By conduction it gives up $k\,(T-241)$, with $k$ equal to 5 W per square metre and per kelvin. The equation is
$$0.9\cdot5.67\cdot10^{-8}\,T^4+5\,(T-241)=600.$$
To work with convenient numbers the class sets $u=T/100$, that is, measures temperatures in hundreds of kelvins. The equation becomes
$$f(u)=5.103\,u^4+500\,u-1805=0.$$
It is a fourth-degree equation, without convenient rational roots and with a solution formula too awkward to use.

## Existence and uniqueness {#esistenza}

Before calculating, Iacopo establishes that the solution exists and is the only one, because a numerical procedure applied to an equation without solutions, or with several solutions, would give a number without meaning. The function $f$ is a polynomial, so it is continuous. At the ends of the interval $[2;3]$, that is, between 200 K and 300 K, it is equal to $f(2)=81.6+1000-1805\approx-723$ and $f(3)\approx413.3+1500-1805\approx108$: opposite signs. By the intermediate zero theorem there is at least one root between 2 and 3.

For uniqueness monotonicity is enough. For $0<u<v$,
$$f(v)-f(u)=5.103\,(v^4-u^4)+500\,(v-u),$$
and both addends are positive, because the powers of positive numbers grow with the base. The function is strictly increasing for $u>0$, and has at most one positive root. Absolute temperatures are positive, and the physical solution is unique. Iacopo notices that the proof has a physical meaning too: the hotter the panel, the more heat it gives up, both by radiation and by conduction, and there is a single temperature at which the heat given up balances the heat received.

## How many steps, decided beforehand {#passi}

Adalgisa wants half a degree, that is, an error on $u$ not greater than 0.005. Starting from an interval of length 1, after $n$ steps of bisection the error of the midpoint is at most $\tfrac1{2^{n+1}}$. We need $2^{n+1}\ge200$; since $2^7=128$ and $2^8=256$, we must have $n+1\ge8$, that is, $n=7$. The number of steps is established before beginning, and the calculation stops there, whatever the digits show. Seven evaluations of the polynomial, each with four multiplications thanks to Ruffini’s scheme, are a few minutes’ work.

## Bisection, step by step {#bisezione}

Iacopo calculates, Nerina checks that every decision is written next to the number that justifies it.

| Step | Midpoint $u$ | $f(u)$ | Interval kept |
|---|---|---|---|
| 1 | 2.5 | $-355.7$ | $[2.5;\,3]$ |
| 2 | 2.75 | $-138.2$ | $[2.75;\,3]$ |
| 3 | 2.875 | $-18.86$ | $[2.875;\,3]$ |
| 4 | 2.9375 | 43.71 | $[2.875;\,2.9375]$ |
| 5 | 2.90625 | 12.17 | $[2.875;\,2.90625]$ |
| 6 | 2.890625 | $-3.407$ | $[2.890625;\,2.90625]$ |
| 7 | 2.8984375 | 4.367 | $[2.890625;\,2.8984375]$ |

At every step the sign of $f$ at the midpoint decides which half to keep: if it is negative, like that of the left end, the root lies on the right; if it is positive, on the left. After seven steps the interval is $\tfrac1{128}\approx0.0078$ long, and the midpoint, $u\approx2.8945$, is at most 0.0039 away from the root. The temperature of the panel is about 289.5 K, with a guaranteed error of less than 0.4 K: about 16 degrees, well below the 300 K of the paint.

Iacopo observes that after the fourth step the first decimal digit, the 8, stayed the same, and that after the sixth the second too seemed stable. Nerina insists: the stability of the digits is not a guarantee. The guarantee is the length of the interval, and a digit that stays the same for three steps can change at the fourth, if the root lies close to the border between two values.

## When the sign is uncertain {#segno}

Near the root the values of $f$ become small, and the calculated sign can be wrong if too few digits are used. Nerina shows it with the point $u=2.894$, a few thousandths from the root. With all the digits, $u^4\approx70.1446$ and $f(2.894)\approx-0.05$: negative, so the root lies to the right of 2.894. If Iacopo had rounded $u^4$ to three significant figures writing 70.2, he would have obtained $f\approx+0.23$, positive, and would have kept the wrong half. From that moment on every later interval would have excluded the root, and bisection would have gone on halving, in an orderly way, an interval without the solution.

The practical rule is simple: when $|f(m)|$ is of the same order as the rounding errors of the calculation, the sign is not reliable, and more digits are needed. In this problem the coefficients themselves, such as 0.9 for the paint, are known with two or three figures, and a precision beyond a tenth of a degree would make no physical sense.

## The stopping criterion {#arresto}

Iacopo asks whether it would not be convenient to stop when $|f(m)|$ is small, instead of counting the steps. Nerina answers that a small value of the function, the residual, is silent about the distance from the root, because everything depends on how steep the function is. Here $f$ grows by about 1000 for every unit of $u$ near the root, and a residual of 1 corresponds to a deviation of about a thousandth. For a much flatter function the same residual might correspond to an enormous deviation. The criterion that counts is the length of the interval, which concerns the position of the root directly.

## A check with the original equation {#controllo-fisico}

Before handing over the result, Nerina asks the class to go back to the original equation, with the temperatures in kelvins. With $T=289.45$ K the panel radiates $5.103\cdot10^{-8}\cdot289.45^4\approx358$ W per square metre and gives up by conduction $5\cdot48.45\approx242$ W: in all about 600 W, as much as it receives from the furnace. The check serves to discover an error in the passage from $T$ to $u$, which bisection, working on the function already transformed, would let through unnoticed. Iacopo also notices how the work is divided: about six tenths of the heat go away by radiation, four by conduction.

## If the frame conducts more {#telaio}

Adalgisa is thinking of mounting the panel on a copper frame, which conducts heat about twice as well. With $k=10$ the equation in $u$ becomes $5.103\,u^4+1000\,u-3010=0$. Iacopo repeats the checks: the function is again continuous and strictly increasing for $u>0$, and $f(2)\approx-928$, $f(3)\approx403$. The root exists, is unique, and lies again between 2 and 3. Seven steps of bisection place it near $u\approx2.73$, that is, at about 273 K, sixteen degrees lower. The reasoning on existence and uniqueness does without the precise numbers and rests on the form of the function, a sum of increasing terms, and is valid for every panel of the same type.

## With the furnace off {#spento}

Iacopo asks what happens to the panel when the furnace stops, at night. Without the heat of the furnace the equation becomes $5.103\,u^4+500\,u-1205=0$. At the ends of $[2;\,2.41]$ the function is equal to about $-123$ and $+172$: the root lies between 200 K and the temperature of the surroundings. Bisection brings it close to $u\approx2.18$, that is, about 218 K, more than twenty degrees below the frame. The result surprises the class, and Nerina explains it: the panel goes on radiating towards the sky, which is much colder than the ground, and the frame cannot replace all the heat lost. Adalgisa takes it into account: the paint must bear the cold too, and the cycles between 218 K and 290 K, repeated every day of {{dayH|1}} hours, tire the material more than the maximum temperature.

## What remains {#bilancio}

Before approximating a solution we prove that it exists and is unique: continuity and change of sign for existence, strict monotonicity for uniqueness. The number of bisection steps is chosen before the calculations, from the precision required: after $n$ steps from an interval of length $L$, the error of the midpoint is at most $L/2^{n+1}$. Every decision must be recorded with the number that justifies it. The stability of the digits and the smallness of the residual do not guarantee the error; the length of the interval does. Near the root signs calculated with few digits can deceive. Adalgisa mounts the panel, with a margin of more than ten degrees on the paint.

## Check questions {#controllo}

::: esercizio Three steps from an interval of length two [medio]
Make three steps of bisection for $x^2-2=0$ starting from $[0;2]$, and indicate the maximum error of the final midpoint.
>>> soluzione
$f(1)=-1$: $[1;2]$. $f(1.5)=0.25$: $[1;1.5]$. $f(1.25)=-0.4375$: $[1.25;1.5]$. Midpoint 1.375, error at most 0.125.
:::

::: esercizio How many steps for a hundredth [medio]
How many subdivisions are needed, starting from an interval of length 2, to guarantee an error of the midpoint not greater than 0.01?
>>> soluzione
$2/2^{n+1}=1/2^n\le0.01$, that is, $2^n\ge100$: $n=7$, with guaranteed error $1/128\approx0.0078$.
:::

::: esercizio A more exposed panel [medio]
If the panel received 900 W/m², the equation would become $5.103\,u^4+500\,u-2105=0$. Show that the root lies between 3 and 3.5 and say whether the paint would stay below 300 K.
>>> soluzione
$f(3)\approx413+1500-2105=-192$ and $f(3.5)\approx766+1750-2105=411$: the root lies between 3 and 3.5, that is, between 300 K and 350 K. The paint would exceed its limit.
:::
