---
id: m01
titolo: The dice of the command node
sottotitolo: A basic chapter on the means and the spreads of a model, starting from the solar panels and from a service robot of a sealed outpost; expected value and its linearity, variance and independence, the random walk, generating polynomials, Chebyshev’s inequality with the law of large numbers and the normal curve that emerges from sums
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: expected value and linearity; variance and independence; aleatory walk; generating polynomials and convolution; Chebyshev's inequality; law of large numbers; central limit theorem
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Valore atteso e varianza come medie del modello”, “Una passeggiata costruita con monete”, “Le distribuzioni si moltiplicano come polinomi”, “Una disuguaglianza che controlla le frequenze” and “La curva normale emerge dopo un cambio di scala”, and problem AV-P07.06; the panels and the robot of the outpost are invented
---
## A mean calculated before the data {#attesa}

In the colony {{colonia}} the school occupies two modules under the regolith, beside the command node. Speranza Cavalcanti begins the lesson by throwing a die and asks the class what number should be expected. Zelinda Rocchetti observes that every face has the same probability, and works out the weighted mean of the values: $(1+2+3+4+5+6)/6=7/2$. The expected value of a random variable $X$ that takes the values $x_j$ with probability $p_j$ is
$$E[X]=\sum_jx_jp_j,$$
a mean calculated on the model, before any data are collected. No face bears the number 3.5: a mean need not be a possible outcome.

Feliciano Zambelli, the computer technician, brings a real problem. The outpost’s solar field has 40 panels, and after a windy day each, with probability 0.15, is covered with dust to the point of having to be cleaned. How many panels should we expect to clean? Speranza introduces for every panel a variable $X_j$ that is 1 if the panel is dirty and 0 otherwise, with expected value $0.15$. The number of dirty panels is the sum of the forty variables, and its expected value is $40\cdot0.15=6$. The rule used is the linearity of the expected value, $E[aX+bY]=aE[X]+bE[Y]$, which follows from the distributivity of sums and also holds when the variables depend on one another. Zelinda notes that neighbouring panels get dirty together, and Speranza confirms that the mean is still 6. The same happens with drawing without replacement: if among twenty spare filters four are defective and five are taken, every filter drawn is defective with probability $4/20$, and the expected number of defective filters is $5\cdot4/20=1$, although the draws depend on one another.

## How far we move from the mean {#varianza}

The mean does not tell everything. Feliciano wants to know whether one day he might find himself cleaning twenty panels. Calling the mean $\mu$, the variance measures the quadratic spread around it:
$$\mathrm{Var}(X)=E\big[(X-\mu)^2\big]=E[X^2]-\mu^2.$$
Its square root, the standard deviation, has the same units as $X$. For a variable that is 1 with probability $p$ and 0 otherwise, $X^2=X$, so $\mathrm{Var}(X)=p-p^2=p(1-p)$; for one panel, $0.15\cdot0.85\approx0.13$.

If two variables are independent, the variance of the sum is the sum of the variances: expanding the square, the mixed term has zero expected value. If the forty panels got dirty independently, the variance of the total would be $40\cdot0.1275=5.1$, with a standard deviation of about 2.3 panels. Without independence the rule falls. Speranza shows the extreme case: if $Y=X$, the sum $X+Y=2X$ has variance $4\,\mathrm{Var}(X)$, twice the sum of the variances. If the panels get dirty in groups, because the wind sweeps the whole field, the spread grows and days with twenty panels become less rare. The mean is always calculated in the same way; the spread depends on how the events are linked.

## A robot in the corridor {#passeggiata}

The robot that inspects the main corridor, along the buried modules, has a fault in its guidance system: at every cycle it moves forwards or backwards by one metre, with equal probability and independently of the previous cycles. Speranza describes its position with a random walk: after $n$ cycles the robot is at $S_n=Y_1+\dots+Y_n$, where every $Y_j$ is $+1$ or $-1$. If the forward steps are $H_n$, the backward ones are $n-H_n$ and $S_n=2H_n-n$, so
$$P(S_n=2k-n)=\binom nk2^{-n}.$$
After an odd number of cycles the robot cannot be at the starting point. After ten cycles the probability of finding it there is $\binom{10}{5}/2^{10}=252/1024=63/256$, about a quarter: it is the probability of finding it at the origin at that instant, different from the probability of its having passed there at least once. For long times the probability of finding it at the starting point after $2m$ cycles is about $1/\sqrt{\pi m}$: for ten cycles the formula gives 0.252 against the exact value 0.246, and for a hundred cycles it gives about 0.08, almost equal to the exact value. As the cycles go by it becomes less and less probable to find the robot exactly at the point it started from, even though, as Speranza promises to show at another time, sooner or later it passes there again with certainty.

Every step has expected value zero and variance one, so $E[S_n]=0$ and $\mathrm{Var}(S_n)=n$. The standard deviation is $\sqrt n$: after a hundred cycles the robot is typically about ten metres from the starting point; it would arrive at a hundred metres only by moving forwards at every cycle. If the fault made moving forwards more probable, with probability $p$, the mean position would grow like $n(2p-1)$ and the standard deviation like $\sqrt n$: with enough cycles, even a small preference would become visible, because the systematic displacement grows faster than the fluctuations.

## Sums as products of polynomials {#generatori}

Zelinda asks how the distribution of the sum of two dice is calculated without listing all the thirty-six pairs. Speranza gathers the probabilities of one die in the generating polynomial
$$G(z)=\frac{z+z^2+z^3+z^4+z^5+z^6}6,$$
in which the coefficient of $z^k$ is the probability of the value $k$. For two independent variables, the probability that the sum is $n$ is the sum of the products $P(X=j)P(Y=n-j)$, which is precisely the coefficient of $z^n$ in the product of the polynomials. Expanding $G(z)^2$ we find the coefficients 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, divided by 36, from degree 2 to degree 12. Seven is the most probable because it is obtained in six ways. For one panel the polynomial is $0.85+0.15z$, and for forty independent panels $(0.85+0.15z)^{40}$: Newton’s binomial gives back the binomial distribution. The expected value too can be read in the polynomial: the derivative at $z=1$ is $\sum kP(X=k)=E[X]$, and the second derivative at $z=1$ is $E[X(X-1)]$, from which the variance is obtained as $G''(1)+G'(1)-G'(1)^2$. For a die $G'(1)=7/2$ and $G''(1)=70/6$, and the variance is $70/6+7/2-49/4=35/12$.

## Frequencies that settle {#chebyshev}

Feliciano has been recording for months how many times a panel is found dirty, and asks whether the observed frequency will really approach 0.15. Speranza proves an inequality. On the event in which $|X-\mu|\ge\varepsilon$ the square of the deviation is at least $\varepsilon^2$, and elsewhere it is non-negative; so $\mathrm{Var}(X)\ge\varepsilon^2P(|X-\mu|\ge\varepsilon)$, that is
$$P(|X-\mu|\ge\varepsilon)\le\frac{\mathrm{Var}(X)}{\varepsilon^2}.$$
It is Chebyshev’s inequality. For the frequency $F_N$ of successes in $N$ independent trials with probability $p$, the expected value is $p$ and the variance $p(1-p)/N\le1/(4N)$, and hence
$$P(|F_N-p|\ge\varepsilon)\le\frac1{4N\varepsilon^2}.$$
Applied to the panels, the inequality says that, with forty independent panels, the probability of having to clean at least twenty of them, that is of a deviation of at least 14 from the mean 6, is at most $5.1/14^2\approx0.026$. For every fixed threshold the right-hand side of the inequality on frequencies tends to zero as $N$ grows: it is the law of large numbers, in its weak form. To have a deviation of less than one hundredth with probability at least 0.99 the inequality asks for $N\ge250{,}000$ trials, a cautious number, because the estimate uses only the variance.

Speranza puts the hypothesis of independence to the test. If a single coin is tossed and its result is repeated in all the boxes of a register, every box has probability 1/2 of containing heads, but the frequency is always 0 or 1, whatever the length of the register. Zelinda draws a lesson from this for the panels: if Feliciano checks the panels all together after the same storm, the observations are not independent, and the register contains less information than the number of rows would lead one to believe. Nor does the theorem promise that a series of clean panels should be made up for by a series of dirty ones: it controls the probability of large deviations, and is silent about the behaviour of every single sequence.

## The normal curve {#normale}

The law of large numbers divides the sum by $N$ and sees it concentrate. If instead we divide the deviations by the standard deviation, the spread stays visible and takes on a shape. For the robot’s walk, the variable $Z_n=S_n/\sqrt n$ has probabilities that tend to the areas under the curve
$$\varphi(t)=\frac1{\sqrt{2\pi}}\,e^{-t^2/2}.$$
It is the central limit theorem, which holds for sums of independent variables with the same distribution, provided that the variance is finite and different from zero; here it is assumed without proof. After a hundred cycles the standard deviation is ten metres, and the probability that the robot is within ten metres of the starting point is estimated with the area under the curve between $-1$ and $1$, about 0.68. The exact calculation with the binomial gives about 0.73, because the positions are even numbers and the value 10 is included: widening the interval to eleven metres on each side, that is by half of the distance between two possible positions, as is done to compare a discrete distribution with a continuous one, the curve gives precisely 0.73. Speranza warns that the approximation should be checked, especially for rare events, in the tails of the distribution, and that to apply it independence and a finite variance are needed, whatever the number of terms.

## Check questions {#controllo}

::: esercizio The mean of two dice [base]
Work out the expected value of the sum of two dice with linearity, and compare it with the largest coefficient of the generating polynomial.
>>> soluzione
$7/2+7/2=7$. The largest coefficient of $G(z)^2$ is that of $z^7$, equal to $6/36$: the expected value coincides here with the most probable value, because of the symmetry of the distribution.
:::

::: esercizio The variance of the panels [base]
With 40 independent panels, each dirty with probability 0.15, work out the variance and the standard deviation of the number of dirty panels.
>>> soluzione
$40\cdot0.15\cdot0.85=5.1$; the standard deviation is about $2.26$ panels.
:::

::: esercizio The return of the robot [medio]
What is the probability that the robot is at the starting point after 6 cycles? And after 7?
>>> soluzione
After 6 cycles the same number of forward and backward steps is needed: $\binom63/2^6=20/64=5/16$. After 7 cycles the probability is zero, because the position has the parity of the number of cycles.
:::

::: esercizio How many trials are needed [medio]
With Chebyshev’s inequality, how many independent trials guarantee that the frequency is less than 0.05 from the true probability with probability at least 0.95?
>>> soluzione
We need $1/(4N\cdot0.0025)\le0.05$, that is $N\ge2000$.
:::
