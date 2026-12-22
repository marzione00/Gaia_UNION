---
id: m03
titolo: The number e and continuous growth
sottotitolo: [sottotitolo] From compound interest to the pressure of the air above the monolith
tipo: capitolo
livello: approfondisci
minuti: 45
luogo: raro:inselberg, raro:cratere
concetti: the number e and continuous growth; natural logarithm; exponential function and its graph; exponential atmosphere and scale height; Beer–Lambert law; half-life
fonti: [fonti] Matematica di base, course book; J. Bernoulli, Quæstiones nonnullæ de usuris (1690), problem of compound interest posed in 1683; L. Euler, Introductio in analysin infinitorum (1748); Book of the galaxy, chapter “Planetary atmospheres” for the barometric formula
c-n2: (1+1/2)^2
c-n12: (1+1/12)^12
c-n365: (1+1/365)^365
c-q: 1.3
c-k: ln(q)
c-kp: 100*k
c-Mm: 0.387*0.044+0.613*0.028
c-H: 8.314*T/(Mm*g)
c-h1: 350
c-p1: pPa*exp(-h1/H)
c-loss1: 100*(1-exp(-h1/H))
c-h2: 3000
c-p2: pPa*exp(-h2/H)
c-hhalf: H*ln(2)
c-HE: 8.314*288/(0.029*9.81)
c-t1: 100*exp(-1)
c-t2: 100*exp(-2)
c-t3: 100*exp(-3)
c-l1: 100*ln(1.01)
c-l10: 100*ln(1.1)
c-l30: 100*ln(1.3)
c-s6: 1+1+1/2+1/6+1/24+1/120+1/720
c-es6: exp(1)-s6
c-e365: exp(1)-n365
c-n1m: (1+1/1000000)^1000000
c-e1m: exp(1)-n1m
---
## [tit] A question of interest {#interessi}

The colony’s supply officer, Amira Selassié, has to decide how to reward the colonists who lend the colony the shares of water and energy they have saved. The regulations provide for an interest of 100% a year, an unrealistic figure chosen on purpose to make the effects evident. Amira asks herself a question that, on Earth, the Swiss mathematician Jacob Bernoulli asked in 1683: what changes if the interest is credited more often?

With a single credit at the end of the year, a loan of 1 becomes 2. With two credits, of 50% each, it becomes $1.5^2 = {{n2|2}}$, because in the second half of the year the interest is also calculated on the interest of the first. With twelve monthly credits it becomes $(1 + 1/12)^{12} \approx {{n12|4}}$; with one credit a day, $(1 + 1/365)^{365} \approx {{n365|4}}$.

| Credits per year | Final value of a loan of 1 |
|---|---|
| 1 | 2 |
| 2 | {{n2|4}} |
| 12 | {{n12|4}} |
| 365 | {{n365|4}} |
| infinitely many | $e \approx 2.71828$ |

The value grows with the number of credits, but more and more slowly, and approaches a limit. Bernoulli understood that the limit exists and lies between 2 and 3; today it is written with the letter $e$, introduced by Leonhard Euler in the eighteenth century, and billions of its digits are known:

$$e = \lim_{n\to\infty}\left(1 + \frac1n\right)^n = 2.718281828\ldots$$

The number $e$ is irrational, like $\pi$. Its meaning, in this first reading, is clear: it is the growth factor in one year of a quantity that grows continuously, instant by instant, at a rate of 100% a year.

## [tit] Continuous growth {#continua}

The reasoning extends to any rate. A quantity that grows continuously at rate $k$ per unit of time, that is a quantity that in every very short interval $\Delta t$ increases by a fraction $k\,\Delta t$ of itself, after a time $t$ equals

$$N(t) = N_0\, e^{kt} .$$

It is still an exponential function, with base $e^k$. The comparison with the form of the first chapter, $N_0 q^t$, shows that the two forms are equivalent with $q = e^k$, that is $k = \ln q$. For the algae of the greenhouse, with a daily factor of {{q|1}}, the continuous rate is $k = \ln {{q|1}} \approx {{k|4}}$ a day: a little less than 30%, because a continuous growth of {{kp|1}}% a day, applied instant by instant, produces at the end of the day the same 30% increase applied all at once.

Writing exponentials with base $e$ has a practical advantage and a theoretical one. The practical one is that the rate $k$ is read directly in the formula and has an immediate meaning: for short times the quantity grows by about $k$ per unit of time. The theoretical one concerns the slope of the graph.

## [tit] Why e of all numbers: the slope {#pendenza}

Among all the exponential functions $a^x$, the one with base $e$ has a property that makes it special: at every point the slope of its graph is equal to the value of the function. In particular, at the point $(0; 1)$ the tangent to the graph of $e^x$ has slope exactly 1. For a different base the slope is proportional to the value, but with a factor different from 1: for $2^x$ the factor is $\ln 2 \approx 0.693$, for $10^x$ it is $\ln 10 \approx 2.303$.

This property gives a second definition of exponential growth, perhaps the most important in the sciences: a quantity grows exponentially when its rate of change is proportional to the quantity itself. Algae multiply the faster the more of them there are; a radioactive sample decays the faster the more nuclei it contains; the pressure of the atmosphere decreases with altitude the more quickly the higher it is. In all these cases a relation of the type “variation equal to a constant times the quantity” holds, and the solution is $N_0 e^{kt}$, with $k$ positive for growth and negative for decay.

## [tit] The natural logarithm {#ln}

The logarithm to base $e$ is called the natural logarithm and is written $\ln$. It is the inverse function of $e^x$: $\ln(e^x) = x$ and $e^{\ln x} = x$ for $x > 0$. Its graph is symmetric to that of $e^x$ about the bisector of the first quadrant, passes through $(1; 0)$ and has slope 1 at that point.

From this last property follows the approximation used in the second field chapter for the rule of 70. Near $x = 1$ the graph of $\ln x$ is almost indistinguishable from its tangent, the line $y = x - 1$. Setting $x = 1 + r$ we obtain

$$\ln(1 + r) \approx r \qquad \text{for } r \text{ small}.$$

The table shows the quality of the approximation: $\ln 1.01 \approx {{l1|3}}$ hundredths, almost exactly 1; $\ln 1.1 \approx {{l10|2}}$ hundredths against 10; $\ln 1.3 \approx {{l30|1}}$ hundredths against 30. For rates of a few percentage points the error is negligible; for rates of 30% it no longer is.

## [tit] The air above the monolith {#atmosfera}

The great monolith of the area, an isolated rise of rock that dominates the plain, offers an example of continuous growth in reverse. Going up, the pressure of the air decreases, because there is less air left above to press down. The reasoning, set out in the chapter of the book on atmospheres, is this. Between height $h$ and height $h + \Delta h$ the pressure decreases by the weight of the layer of air per unit of area, $\rho g\,\Delta h$. The density of the air, for an ideal gas, is proportional to the pressure: $\rho = pM/(RT)$, where $M$ is the molar mass of the air and $R$ the gas constant. So

$$\frac{\Delta p}{\Delta h} = -\frac{Mg}{RT}\,p = -\frac{p}{H}, \qquad H = \frac{RT}{Mg} .$$

The pressure decreases at a rate proportional to the pressure itself: it is the condition of exponential growth, with a minus sign. If the temperature is roughly constant with height, the solution is

$$p(h) = p_0\, e^{-h/H} .$$

The quantity $H$, with the dimensions of a length, is called the scale height: on going up by $H$ the pressure is reduced by the factor $1/e$, about 37% of the starting value. For the atmosphere of {{pianeta}}, rich in carbon dioxide, with a mean molar mass of about {{Mm|4}} kg/mol, a temperature of {{T|0}} K and a gravity of {{g|2}} m/s², the scale height is about {{H|0}} m. On Earth it is about {{HE|0}} m.

The top of the monolith is about {{h1}} metres above the plain. Up there the pressure is $p_0 e^{-{{h1}}/H} \approx {{p1|0}}$ Pa, against {{pPa|0}} Pa at the bottom: a decrease of {{loss1|1}}%. An explorer climbing a rise {{h2}} m high would find {{p2|0}} Pa. The pressure halves every $H\ln 2 \approx {{hhalf|0}}$ metres of ascent, a halving height analogous to the half-life of a decay.

## [tit] Light in the dust {#polvere}

In the planet’s dust storms the light of the star is attenuated as it crosses the air loaded with particles. Every thin layer of dust absorbs or deflects a fixed fraction of the light that reaches it, and so the intensity decreases at a rate proportional to the intensity itself. Once again the solution is exponential: this is the Beer–Lambert law,

$$I = I_0\, e^{-\tau},$$

where $\tau$, the optical depth, is a pure number that measures how much dust there is along the path of the light. With $\tau = 1$ {{t1|0}}% of the light reaches the ground; with $\tau = 2$ {{t2|0}}%; with $\tau = 3$ just {{t3|0}}%. The law also holds in chemistry, where it is used to measure the concentration of a substance in solution from the light it absorbs, and in the biology of aquatic environments, where it fixes the depth reached by the light useful for photosynthesis.

## [tit] An exponential that dies away: cooling {#raffreddamento}

The model of continuous growth also describes the way in which a hot body comes to the temperature of its surroundings. In the colony’s canteen the air is kept at 20 degrees; a cup of tea made at 80 degrees cools down, and the rate at which it loses heat is proportional to the difference between its temperature and that of the air. This is the law of cooling formulated by Newton at the beginning of the eighteenth century, valid to a good approximation when the difference in temperature is not too large. The difference $D$ between the temperature of the tea and that of the air then follows

$$D(t) = D_0\, e^{-t/\tau},$$

where $\tau$, the characteristic time, depends on the shape of the cup, on the material and on the movement of the air. If the initial difference of 60 degrees is reduced to 30 in a quarter of an hour, the halving time of the difference is fifteen minutes: after half an hour the difference is 15 degrees and the tea is at 35 degrees, after three quarters of an hour at 27.5. The temperature approaches that of the air without ever reaching it in a finite time, like every exponential decay.

The same reasoning serves the colony’s engineers for a less everyday problem: if the heating of a living module breaks down during the night, how much time is left before the inside reaches a dangerous temperature? The answer requires the external temperature, which on the planet exceeds {{Tc|0}} degrees on average during the day and falls a great deal at night, and the characteristic time of the module, which is measured by switching off the heating for an hour under controlled conditions and observing how the difference in temperature changes.

## [tit] Calculating e digit by digit {#cifre}

The limit $(1 + 1/n)^n$ defines $e$, but it is a slow way of calculating it. With $n = 365$ we obtain {{n365|5}}, which differs from the true value by about {{e365|4}}; with a million periods, {{n1m|7}}, the error is still about one unit in the sixth decimal place. For each additional correct digit $n$ has to be multiplied by about ten.

Euler, in the *Introductio in analysin infinitorum* of 1748, wrote $e$ as the sum of a series:

$$e = 1 + \frac{1}{1} + \frac{1}{1 \cdot 2} + \frac{1}{1 \cdot 2 \cdot 3} + \frac{1}{1 \cdot 2 \cdot 3 \cdot 4} + \cdots$$

The denominators are the factorials, $k! = 1 \cdot 2 \cdots k$, which grow very fast, and each term is much smaller than the previous one. Adding only the first seven terms, up to $1/6! = 1/720$, we obtain {{s6|6}}, with an error of about {{es6}}: seven simple fractions give a result sixteen times more precise than the limit with 365 periods. With eleven terms the error falls below one ten-millionth, fifty times less than the one the limit leaves with a million periods. With this series Euler calculated $e$ to twenty-three decimal places, a patient piece of work done entirely by hand.

The series also has a meaning that links up with the rest of the chapter. The function $e^x$ is written in the same way, $1 + x + x^2/2! + x^3/3! + \cdots$, and differentiating each term we obtain the previous one: the series reproduces itself, just as the function $e^x$ coincides with its own slope. For the colonists of {{pianeta}} the series has a practical use. A portable computer with flat batteries leaves only paper and pencil, and for small rates the first two or three terms are enough: $e^{0.05} \approx 1 + 0.05 + 0.00125 = 1.05125$, against the true value of 1.05127.

## [tit] The common thread {#filo}

Compound interest, the growth of algae, the pressure of the air and light in the dust are phenomena very far apart. The number $e$ unites them because they all obey the same rule: the variation is proportional to the quantity present. Once this rule is recognised, the exponential function with base $e$ and the natural logarithm are the tools with which to write and solve the problem. The “Bridge between disciplines” module of this planet collects other examples, from the dating of rocks to the pH of solutions.

::: sintesi [blocco] What to take away
- $e = \lim (1 + 1/n)^n \approx 2.718$ is the growth factor of continuous growth at a rate of 100%.
- Continuous growth at rate $k$ is written $N_0 e^{kt}$; it is equivalent to $N_0 q^t$ with $q = e^k$, $k = \ln q$.
- The function $e^x$ has a slope equal to its own value; a quantity whose variation is proportional to itself grows or decreases exponentially.
- For small $r$, $\ln(1 + r) \approx r$.
- The pressure of an isothermal atmosphere follows $p_0 e^{-h/H}$ with $H = RT/(Mg)$; light in the dust follows $I_0 e^{-\tau}$.
:::

## Check questions {#controllo}

::: esercizio [blocco] The continuous rate [medio]
A population grows continuously at rate $k = 0.05$ a year. By what percentage does it grow in one year? And in how long does it double?
>>> soluzione
In one year it is multiplied by $e^{0.05} \approx 1.0513$, that is it grows by 5.13%, a little more than 5%. It doubles when $e^{0.05\,t} = 2$, that is after $t = \ln 2/0.05 \approx 13.9$ years.
:::

::: esercizio [blocco] The scale height [medio]
Why is the scale height of the atmosphere of {{pianeta}} similar to the Earth’s, even though the air is a hundred times thinner?
>>> soluzione
The scale height $H = RT/(Mg)$ depends on the temperature, on the molar mass and on gravity, and the surface pressure has no influence. The surface pressure fixes the starting value $p_0$, while the rate at which the pressure decreases with height depends only on $H$.
:::

::: esercizio [blocco] Two storms [avanzato]
In one dust storm the optical depth is 2; in a second storm there is twice as much dust. What fraction of the light reaches the ground in the second, and why is it not half of the first?
>>> soluzione
With twice the dust the optical depth doubles, $\tau = 4$, and $e^{-4} \approx 1.8\%$ of the light arrives, against {{t2|1}}% in the first storm. The ratio of the two is $e^{-2}$, about 0.14: each layer of dust takes away a fraction of what is left, and the effects multiply instead of adding up.
:::
