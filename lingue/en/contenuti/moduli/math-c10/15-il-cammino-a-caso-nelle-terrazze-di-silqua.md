---
id: m15
titolo: The random walk on the Silqua terraces
sottotitolo: [sottotitolo] A molecule of carbon dioxide dissolved in the water of a travertine pool moves in random steps; Pascal’s triangle counts the paths, the binomial distribution gives the position after n steps, the typical distance grows like the square root of n, and diffusion explains why limestone is deposited on the edges where the water runs
tipo: ponte
livello: applica
minuti: 35
luogo: raro:travertino
concetti: binomial distribution; binomials and Pascal's triangle; combinations; variance and standard deviation; relative frequency and the law of large numbers
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Ordine e ripetizione”, with the sub-paragraph “Il binomio ritrovato attraverso il conteggio”, “Prove ripetute e modello binomiale” and “Probabilità teorica e frequenza osservata”; for the diffusion coefficient of carbon dioxide in water, the tables of physical chemistry, about 1.9·10⁻⁹ m²/s at 25 °C and a little less at 20 °C; Karl Pearson, The problem of the random walk, Nature, 1905
---
## [tit] The pools and the gas {#vasche}

The Scalae Silqua are nine travertine pools that step down the slope one below the other, a few hours’ walk from {{colonia}}. The groundwater, rich in carbon dioxide, dissolves limestone; when it emerges it loses the gas, and the calcium carbonate precipitates:

$$\mathrm{Ca^{2+}}+2\,\mathrm{HCO_3^-}\to\mathrm{CaCO_3}+\mathrm{CO_2}+\mathrm{H_2O}.$$

The edges grow faster than the bottom, because there the current is swift and the gas escapes sooner; this is why the pools rise along their rim and hold back the water. Ippolito Gualandi asks why the gas comes out mostly where the water runs. Annunziata Varchi answers with a model that belongs to probability: the random walk.

## [tit] The simplest model {#modello}

A molecule dissolved in the water continually collides with the neighbouring molecules, and each collision moves it in an unpredictable direction. The simplest model considers only the vertical direction, towards the surface or towards the bottom, and imagines that at regular intervals the molecule takes a step of length $\ell$, up or down with probability $\tfrac12$ each, independently of the previous steps. The name random walk comes from a question put by Karl Pearson in the journal Nature in 1905; in the same year Albert Einstein used similar ideas to explain the irregular motion of grains suspended in a liquid.

After $n$ steps, if $K$ of them were upwards, the other $n-K$ were downwards, and the net displacement is

$$S=K\ell-(n-K)\ell=(2K-n)\,\ell.$$

Everything depends on $K$, the number of successes in $n$ independent trials with probability $\tfrac12$: a variable with a binomial distribution.

## [tit] Counting the paths {#percorsi}

Every sequence of $n$ steps is a path, and the paths are $2^n$, all equally probable. Those that contain exactly $k$ upward steps are $\binom nk$, as many as the ways of choosing the positions of the upward steps. The probability of being at height $(2k-n)\ell$ is therefore $\binom nk/2^n$, and row $n$ of Pascal’s triangle lists the numbers of paths for each height.

With ten steps, the row is 1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1, with sum 1024. The molecule returns to its starting height, with five steps up and five down, with probability $252/1024\approx0.246$, the most probable case. It moves away by six steps or more, with $K\le2$ or $K\ge8$, with probability $2\cdot(1+10+45)/1024\approx0.109$. A displacement of ten steps all in the same direction has probability $2/1024$, about two in a thousand.

## [tit] The square root of n {#radice}

The expected value of $K$ is $n/2$, and that of the displacement is zero: on average the molecule stays where it was. The typical distance from the starting point is measured with the standard deviation. For the binomial distribution with probability $\tfrac12$ the variance of $K$ is $n/4$; the displacement is $2K-n$ times $\ell$, and its variance is four times that of $K$, multiplied by $\ell^2$:

$$\operatorname{Var}(S)=4\cdot\frac n4\,\ell^2=n\,\ell^2,\qquad\sigma_S=\sqrt n\,\ell.$$

After a hundred steps the typical distance is ten steps; after ten thousand, a hundred. To go twice as far four times the steps are needed. With a hundred steps the probability of staying within ten steps of the starting point, that is with $K$ between 45 and 55, is about 0.73; within twenty steps, with $K$ between 40 and 60, it is about 0.96. These values are close to those of de Moivre’s bell curve, which describes the binomial distribution when $n$ is large.

## [tit] From the molecule to the pool {#diffusione}

The behaviour of a very large number of molecules together is diffusion. By the law of large numbers, the fraction of molecules that after a certain time is at a given distance is close to the probability calculated for a single molecule. Physics sums up the growth with the square root in one formula: in a time $t$ the typical distance covered along one direction is $\sqrt{2Dt}$, where $D$ is the diffusion coefficient. For carbon dioxide in water at about 20 °C, $D$ is about $1.7\cdot10^{-9}$ m²/s.

The times grow with the square of the distance, $t\approx x^2/(2D)$. One millimetre requires about 300 seconds, five minutes. One centimetre requires a hundred times as long, about eight hours. Ten centimetres, the depth of a shallow pool, require about thirty-four days. By diffusion alone, the gas dissolved at the bottom of a still pool would take weeks to reach the surface.

On the edges the water flows fast and mixes: the eddies bring the deep water close to the surface in a few seconds, and the gas is left with only a thin layer, fractions of a millimetre, to cross by diffusion. There the loss of carbon dioxide is rapid, the carbonate precipitates, and the edge grows. At the centre of the pool, where the water is almost still, the gas comes out slowly and the deposit stays thin. The random walk model thus explains the shape of the terraces.

## [tit] A trial with coins {#monete}

Before leaving the terraces the class puts the square root of $n$ to the test. Each of the twenty students tosses a coin sixteen times, marks a step up for every head and one down for every tail, and notes the final displacement. According to the model the mean displacement should be close to zero and the standard deviation close to $\sqrt{16}=4$ steps. The displacements collected go from $-8$ to $+6$, with mean $-0.4$ and standard deviation about 3.7. Ippolito observes that twenty walks are few, and that by the law of large numbers the agreement would improve with many more tosses; for now the difference between 3.7 and 4 is entirely compatible with chance.

## [tit] How much the model is worth {#limiti}

The model is a rough one. A molecule moves in three dimensions, its steps have different lengths, and successive collisions are slightly correlated. The growth with the square root of the number of steps survives all these corrections, provided that the steps have finite variance and the memory is short: this is why the result applies to molecules, to dust grains suspended in the air and to the random errors that build up in a long series of measurements.

## What remains {#bilancio}

A random walk of $n$ steps counts the paths with the binomial coefficients, and its final position follows the binomial distribution. The mean displacement is zero, the typical distance grows like $\sqrt n$, and to double it four times the steps are needed. Over a very large number of molecules the walk becomes diffusion, with times that grow like the square of the distance. In the pools of Silqua diffusion alone is too slow, and the limestone is deposited where the current brings the gas close to the surface. Ippolito decides to measure the thickness of the deposit on the edge and at the centre of a pool, to check the prediction.

## Check questions {#controllo}

::: esercizio [blocco] Four steps [medio]
Write down the probabilities of the possible heights after four steps, and check that their sum is 1.
>>> soluzione
Row 1, 4, 6, 4, 1 over 16. Heights $-4\ell$, $-2\ell$, 0, $2\ell$, $4\ell$ with probabilities $1/16$, $4/16$, $6/16$, $4/16$, $1/16$; the sum is $16/16=1$.
:::

::: esercizio [blocco] The variance after four steps [medio]
With the probabilities of the previous exercise, work out the variance of the displacement and compare it with $n\ell^2$.
>>> soluzione
The mean displacement is zero. $\operatorname{Var}(S)=\tfrac{1}{16}(16+4\cdot4+0+4\cdot4+16)\ell^2=\tfrac{64}{16}\ell^2=4\ell^2=n\ell^2$.
:::

::: esercizio [blocco] A deeper pool [medio]
How long does a molecule of carbon dioxide typically take to cover 20 cm by diffusion, with $D=1.7\cdot10^{-9}$ m²/s? And 0.2 mm?
>>> soluzione
$t\approx\dfrac{0.2^2}{2\cdot1.7\cdot10^{-9}}\approx1.2\cdot10^7$ s, about four and a half months. For 0.2 mm: $\dfrac{(2\cdot10^{-4})^2}{3.4\cdot10^{-9}}\approx12$ s.
:::

::: esercizio [blocco] Return to the origin [medio]
What is the probability of returning to the starting height after twenty steps? Is it larger or smaller than after ten?
>>> soluzione
$\binom{20}{10}/2^{20}=184{,}756/1{,}048{,}576\approx0.176$, smaller than 0.246: with more steps the possible heights increase, and the probability of each decreases.
:::
