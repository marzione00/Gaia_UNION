---
id: m12
titolo: The register of the Eldu wreck
sottotitolo: In the memory of a crashed courier, the register of the twelve bisection steps with which the guidance computer calculated the instant for firing the engines; a value with the wrong sign, the wrong half kept for eight steps, and the checks that make it possible to find the error and correct it using only the recorded data
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: bisection method; interval containing the root; monotonicity proved without derivatives; uniqueness and strict monotonicity; certifying an approximation; checking in the original equations
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Existence and uniqueness are distinct results” and “Bisection: an interval that certifies the answer”, and worked exercises B.02 and B.04; the register and the flight data are invented
---
## The memory of the courier {#memoria}

The Naufragium Eldu is what is left of a courier that crashed seven years ago while it was coming down towards the colony {{colonia}}. With such thin air the braking depended entirely on the engines, and the engines failed. The commission of inquiry recovered the memory of the guidance computer, which preserves the registers of every calculation of the last descent. Quirino Lazzarini brings a copy of it to the school, because one of those registers contains an error that the computer itself discovered and corrected, a few seconds before firing the engines.

The calculation concerned the instant of firing. The courier was coming down in free fall, at an altitude of 3000 m and at 100 m/s downwards at the instant taken as zero; with the engine on, it would have braked with a net deceleration of 12 m/s². Firing at the instant $t$ is correct if the altitude at that moment is equal to the distance needed to stop:
$$F(t)=3000-100\,t-\frac{g\,t^2}{2}-\frac{(100+g\,t)^2}{2\cdot12}=0,$$
with $g={{g|2}}$ m/s². The first term after 3000 is the altitude lost in coming down, the second that lost through the acceleration of gravity, the last the braking distance at the speed reached. The equation is of second degree and has a formula, but the computer uses bisection for all equations, because the procedure is always the same and its error is always guaranteed.

## The data {#dati}

The register gives, for every step, the current interval $[a;b]$, the midpoint $m$ and the calculated value of $F(m)$, in metres. The initial interval was $[0;20]$ s, with $F(0)\approx2583.3$ and $F(20)\approx-3796.8$.

| step | $a$ | $b$ | $m$ | $F(m)$ recorded |
|---|---|---|---|---|
| 1 | 0 | 20 | 10 | 130.3 |
| 2 | 10 | 20 | 15 | −1649.0 |
| 3 | 10 | 15 | 12.5 | −713.2 |
| 4 | 10 | 12.5 | 11.25 | 279.9 |
| 5 | 11.25 | 12.5 | 11.875 | −493.7 |
| 6 | 11.875 | 12.5 | 12.1875 | −602.8 |
| 7 | 12.1875 | 12.5 | 12.34375 | −657.8 |
| 8 | 12.34375 | 12.5 | 12.421875 | −685.5 |
| 9 | 12.421875 | 12.5 | 12.4609375 | −699.4 |
| 10 | 12.4609375 | 12.5 | 12.48046875 | −706.3 |
| 11 | 12.48046875 | 12.5 | 12.490234375 | −709.8 |
| 12 | 12.490234375 | 12.5 | 12.4951171875 | −711.5 |

After twelve steps the interval was $[12.4951;12.5]$ and the midpoint, 12.4976 s, was the proposal for the firing.

## First check: the final interval {#finale}

Iacopo Testoni looks at the last values. The register gives $F(12.4951)\approx-711.5$, and $F(12.5)\approx-713.2$ had already been calculated at the third step. The two ends of the final interval have the same sign, while bisection should preserve at every step ends of opposite sign. Moreover the values are enormous: a root inside an interval five thousandths of a second long would require $F$ to pass from $-711$ to zero in that stretch, while in the previous steps $F$ changed by a few tens of metres every tenth of a second.

The computer made precisely this check before firing: it reread the values at the ends, found equal signs and did the calculation again from the beginning. Iacopo wants to understand where the register went wrong, using only the data.

## Second check: monotonicity {#monotonia}

Nerina Orlandini suggests proving first how $F$ must behave. For $t>0$ every variable term decreases when $t$ grows: $-100\,t$ has a negative coefficient, $-g\,t^2/2$ decreases because $t^2$ grows, and $-(100+g\,t)^2/24$ decreases because $100+g\,t$ is positive and increasing. The function $F$ is therefore strictly decreasing on $[0;20]$. It has a single root, and the recorded values, ordered by $m$, must decrease.

Iacopo puts them in order: $F(10)=130.3$, $F(11.25)=279.9$, $F(11.875)=-493.7$, $F(12.1875)=-602.8$, and so on. The second value is larger than the first, although $11.25>10$. It is impossible for a decreasing function. The error lies in the fourth step.

## Third check: the expected value {#atteso}

What should $F(11.25)$ have been? Iacopo observes that $F$ is a second-degree polynomial, and three correct values of it determine it: for example those at 10, 12.5 and 15, calculated at the first three steps. The second-degree polynomial that passes through $(10;\,130.3)$, $(12.5;\,-713.2)$ and $(15;\,-1649.0)$ is equal at 11.25 to about $-279.9$. The recorded value has the right size and the opposite sign.

Quirino knows the cause. The planet has no magnetic field and has thin air, and energetic particles get down to the ground and pass through the electronics on board. One of them can flip a single bit in the memory. In floating-point numbers the first bit indicates the sign, and flipping it changes the sign of the value leaving its size intact. With the wrong sign, the computer kept $[11.25;12.5]$, a half in which the root was absent, and from that moment on every midpoint gave a negative value and the interval slid towards the right end.

Quirino adds that on-board computers defend themselves against these flips in several ways. The simplest is to repeat every critical calculation and compare the results; another, used on many spacecraft, is to entrust the same calculation to three independent units and accept the result on which at least two agree. The courier had a single guidance unit and the final check of the signs: a flip every now and then was expected, and the procedure had been written to notice it.

## The correction {#correzione}

Starting again from the fourth step with the correct sign, we keep $[10;11.25]$. The next steps give $F(10.625)\approx-71.9$, $F(10.3125)\approx29.9$, $F(10.46875)\approx-20.8$, $F(10.390625)\approx4.6$, and after the twelfth step the interval is $[10.4004;10.4053]$. At the ends the signs are opposite, and the midpoint, 10.4028 s, has an error of less than 0.0025 s. It is the value with which the computer fired the engines.

Iacopo calculates what the wrong value would have meant. Firing at 12.4976 s, the courier would have been at an altitude of about 1079 m at 207 m/s, and to stop with 12 m/s² it would have needed about 1790 m. The check of the signs at the ends, which costs two evaluations of $F$, had avoided an error of two seconds.

## What remains {#bilancio}

A bisection register is checked with its own numbers. The ends of the final interval must have opposite signs; the recorded values must respect the proved properties of the function, such as monotonicity; a suspect value is compared with the one expected from other correct values. A single wrong sign makes us keep the wrong half, and from that moment on the interval moves away from the root without the procedure noticing. An error in the first steps weighs much more than one in the last. The check of the signs at the ends, before using the result, costs little and catches the error.

## Check questions {#controllo}

::: esercizio The formula in place of bisection [medio]
Write $F(t)$ in the form $c_2t^2+c_1t+c_0$ with $g=8.591$ and check with the solution formula that the positive root is about 10.40 s.
>>> soluzione
$c_2=-g/2-g^2/24\approx-7.3707$, $c_1=-100-100\,g/12\approx-171.59$, $c_0=3000-10{,}000/24\approx2583.33$. The positive root is $\dfrac{-c_1-\sqrt{c_1^2-4c_2c_0}}{2c_2}\approx10.405$ s.
:::

::: esercizio A check at every step [medio]
Propose a check to be made at every step, instead of at the end, that would have discovered the error already at the fourth step. How much does it cost in calculations?
>>> soluzione
Since $F$ is decreasing, every new value $F(m)$ must lie between the values at the ends of the current interval: at the fourth step $279.9$ exceeds $F(10)=130.3$. The check requires one comparison per step and no new evaluation of $F$.
:::

::: esercizio An error at the last step [medio]
If the bit had flipped at the twelfth step instead of at the fourth, how large would the error on the instant of firing have been?
>>> soluzione
At the twelfth step the interval is $20/2^{11}\approx0.0098$ s long; choosing the wrong half leads to an interval about 0.005 s long adjacent to the right one, with an error of less than 0.01 s, negligible. An error at the beginning weighs much more than one at the end.
:::
