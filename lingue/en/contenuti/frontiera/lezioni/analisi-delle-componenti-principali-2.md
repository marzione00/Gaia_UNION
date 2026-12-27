---
unit: analisi-delle-componenti-principali-2
titolo: The axes of a cloud
sottotitolo: Sixty-four squares, twenty numbers: rebuilding with few doses
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema A digit in twenty numbers
A handwritten digit is a grid of eight by eight squares, so a point in a space with sixty-four dimensions. Almost all that space is empty: a grid of random shades resembles no digit. How many numbers are really needed to describe one?
:::

If the digits lay near a plane, two would be enough. They lie near something richer, and much poorer than sixty-four. Principal components find the axes of that something, in order of importance.

## The idea in words {#idea}

::: idea Painting with few hues
A painter mixes thousands of colours starting from a few tubes. To describe a colour it is enough to give the doses: three of red, one of white. For digits the tubes are **pictures**: an average picture, the same for all, and then corrections, each with zones to darken and zones to lighten. A digit becomes the recipe of its doses.
:::

The components are the best tubes: with the first $k$ every digit is rebuilt, on average, better than with any other choice of $k$ pictures.

The analogy has two limits.

- The doses may be negative: colour is taken away, as well as added.
- The painter's tubes have a name. A component is a blot without a meaning of its own: it exists because it suits the calculation.

## The guided experiment {#esperimento}

::: previsione Recognising with ten numbers
The nearest-neighbour method, using all $64$ squares, recognises $193$ digits out of $200$. If we give the method only the first ten doses of every digit, how many does it recognise?
( ) About $30$, because one sixth of the numbers is left.
( ) About $100$.
(x) $193$.
( ) None.
>>> esito
With two doses it recognises $111$, with five $173$, with ten $193$, with twenty $195$. Beyond a certain point the extra numbers bring mostly the irregularities of the hand.
:::

::: laboratorio componenti
{"vista":"cifre"}
---
Start from zero doses and add one at a time. At how many do you recognise the digit by eye? Which component makes the difference?
:::

## The formalism {#formalismo}

We put the data in a table $X$, one row per example and one column per measurement, already centred.

::: definizione Components and scores
$$S=\frac{X^{\mathsf T}X}{n-1}=\sum_k\lambda_ku_ku_k^{\mathsf T},\qquad \parte{t}{t_{ik}=x_i\cdot u_k},\qquad \parte{r}{\hat x_i=\bar x+\sum_{k\le q}t_{ik}\,u_k}$$

[t] punteggio, o dose : score, or dose : how much of component $k$ there is in example $i$
[r] ricostruzione : reconstruction : the mean plus the first $q$ doses, each times its picture
:::

The scores of two different components are **uncorrelated**: every dose says something the others do not know, at least along a straight line.

::: legge It cannot be done better
Among all the ways of writing the examples with $q$ pictures and $q$ doses, the first $q$ eigenvectors give the smallest mean squared error. That error is $\sum_{k>q}\lambda_k$, the variance left out.
:::

| doses | variance kept | error per square, digits seen | new digits |
|---|---|---|---|
| $0$ | none | $18.9$ | $18.8$ |
| $2$ | $28.5\%$ | $13.5$ | $13.1$ |
| $5$ | $54.5\%$ | $8.6$ | $8.6$ |
| $10$ | $74.1\%$ | $4.9$ | $5.0$ |
| $20$ | $90.2\%$ | $1.9$ | $2.1$ |
| $40$ | $99.0\%$ | $0.2$ | $0.3$ |

The pictures found on three hundred digits rebuild almost equally well two hundred digits never seen. They are pictures of digits in general.

**How they are calculated.** The singular value decomposition $X=U\Sigma V^{\mathsf T}$, which has a [The factorisation of every matrix](unit:decomposizione-ai-valori-singolari-2), gives everything at one stroke: the columns of $V$ are the axes, $U\Sigma$ the scores, $\lambda_k=\tfrac{\sigma_k^2}{n-1}$. It is also the most precise way, because it avoids squaring the data. If we need a few components of an enormous table we use the **power method**: we start from any vector and multiply it by $S$ many times, bringing it back to length one.

**How many at most.** The components with variance are at most $\min(p,\,n-1)$. For the digits seven eigenvalues are zero: there are squares that are always white.

::: approfondimento Faces made of faces
In $1987$ Lawrence Sirovich and Michael Kirby showed that a hundred numbers are enough to rebuild well the photograph of a face; four years later Matthew Turk and Alex Pentland used those doses to recognise people. The basic pictures looked like ghosts, and were called *eigenfaces*. The method soon showed an instructive flaw: the first components described the **light**, from the right or from the left, more than the identity. The largest variance was the one that mattered least.
:::

## The proofs {#dimostrazione}

**The error is the variance left out.** The axes are an orthonormal basis: $x_i-\bar x=\sum_kt_{ik}u_k$. Taking away the first $q$ doses $\sum_{k>q}t_{ik}u_k$ remains, of squared length $\sum_{k>q}t_{ik}^2$. Adding over the examples and dividing by $n-1$ we have $\sum_{k>q}\lambda_k$. $\square$

**No other subspace does better.** Given a subspace of dimension $q$, the best reconstruction is the projection, and the variance it keeps is $\sum_k\lambda_kw_k$, where $w_k$ is the square of the projection of $u_k$. We have $0\le w_k\le1$ and $\sum_kw_k=q$: the maximum is $\lambda_1+\dots+\lambda_q$. $\square$

**Powers find the first axis.** If $v=\sum_kc_ku_k$ with $c_1\ne0$, then $S^mv=\sum_kc_k\lambda_k^mu_k=\lambda_1^m\Big(c_1u_1+\sum_{k>1}c_k\big(\tfrac{\lambda_k}{\lambda_1}\big)^mu_k\Big)$. If $\lambda_2<\lambda_1$ the sum in brackets tends to $c_1u_1$, the faster the smaller $\tfrac{\lambda_2}{\lambda_1}$ is. $\square$

## Worked examples {#esempi}

::: esempio Three measurements, two axes
A cloud in three dimensions has eigenvalues $5$, $2$, $0.2$. How much variance does the best plane keep, and how much is the mean error when rebuilding?

**The share.** $\tfrac7{7.2}\approx 97.2\%$.

**The error.** On average the squared distance from the plane is $0.2$: a typical distance of $\sqrt{0.2}\approx 0.45$, against $\sqrt{7.2}\approx 2.7$ from the centre.

**The reading.** The cloud is almost a sheet. The third axis is its thickness.
:::

::: esempio How much is saved
Ten thousand digits of $64$ numbers. How many numbers are written with twenty components? How much do the pictures weigh?

**Before.** $640\,000$.

**After.** $200\,000$ doses, plus $20\cdot64$ numbers for the pictures and $64$ for the mean: $201\,344$, less than one third.

**The reading.** With a hundred digits there would still be a saving, and a smaller one: $3344$ numbers instead of $6400$. The pictures are paid for once.
:::

::: esempio Finding the intruder
How can a reconstruction help to discover that an image is **not** a digit?

**The idea.** The pictures are made for digits. A true digit comes back almost the same, with an error of about $2$ per square using twenty doses.

**The intruder.** A letter, or a blot, has pieces the twenty pictures cannot render: its error is much higher.

**The reading.** It is the check that softmax lacked, forced always to choose one of the ten classes.
:::

```python The power method
from math import sqrt
from random import Random

chance = Random(6)
X = []
for _ in range(300):
    a, b = chance.gauss(0, 3), chance.gauss(0, 1.2)
    X.append([a + b, a - b, 0.5 * a, 2 * b])
X = [[v + chance.gauss(0, 0.3) for v in r] for r in X]
p, n = 4, len(X)
m = [sum(r[j] for r in X) / n for j in range(p)]
S = [[sum((r[j] - m[j]) * (r[k] - m[k]) for r in X) / (n - 1) for k in range(p)] for j in range(p)]
total = sum(S[j][j] for j in range(p))

kept = 0
for q in range(1, 5):
    v = [1.0] * p
    for step in range(1, 501):
        w = [sum(S[j][k] * v[k] for k in range(p)) for j in range(p)]
        l = sqrt(sum(c * c for c in w))
        w = [c / l for c in w]
        still = sum(abs(a - b) for a, b in zip(v, w)) < 1e-10
        v = w
        if still:
            break
    kept += l
    print(q, f"{l:7.3f} {kept / total:.4f}", [round(c, 2) for c in v], step)
    # the axis found is removed, and we start again
    S = [[S[j][k] - l * v[j] * v[k] for k in range(p)] for j in range(p)]
>>> uscita
1  22.657 0.7382 [0.7, 0.62, 0.34, 0.09] 22
2   7.868 0.9945 [0.34, -0.48, -0.03, 0.81] 7
3   0.095 0.9976 [-0.2, 0.56, -0.71, 0.38] 104
4   0.074 1.0000 [-0.6, 0.28, 0.62, 0.43] 2
```

The four measurements are born from two hidden numbers plus a little noise. The eigenvalues reveal it: two large, two near $0.09$, the variance of the noise. The last column counts the rounds. The third axis asks for more than a hundred, because its eigenvalue and the fourth are almost equal, and the method struggles to choose between two directions worth the same.

## Common mistakes {#errori}

::: errore Finding the components on the test data too
The axes are learned. If they are calculated on all the data, the test has partly been seen already. They are calculated on the learning data, and applied to the others.
:::

::: errore Believing that uncorrelated means independent
Points on a circle have uncorrelated components, and each determines the other up to sign. Principal components see only straight-line relations.
:::

::: errore Mistaking compression for meaning
Ten doses rebuild the digit well. The third dose, alone, may correspond to nothing we can name.
:::

## Exercises {#esercizi}

::: esercizio Reading the eigenvalues [base]
The eigenvalues are $6$, $3$, $0.6$, $0.3$, $0.1$. Find the share of variance of each, that kept with two components and the mean squared error of the reconstruction.
>>> soluzione
**The shares.** The sum is $10$: $60\%$, $30\%$, $6\%$, $3\%$, $1\%$.
---
**With two.** $90\%$, error $0.6+0.3+0.1=1$.
:::

::: esercizio Doses and back [base]
Mean $(2,1,0)$, axes $u_1=\tfrac13(2,2,1)$ and $u_2=\tfrac13(-2,1,2)$. Find the doses of $(5,4,3)$ and the reconstruction with two axes. How large is the error?
>>> soluzione
**The doses.** The centred point is $(3,3,3)$: $t_1=\tfrac{6+6+3}3=5$, $t_2=\tfrac{-6+3+6}3=1$.
---
**The way back.** $5u_1+u_2=\tfrac13(8,11,7)$, so $(2+\tfrac83,1+\tfrac{11}3,\tfrac73)\approx(4.67,\,4.67,\,2.33)$.
---
**The error.** $27-25-1=1$, the square of the third dose.
:::

::: esercizio More measurements than data [medio]
Ten patients with twenty thousand genes each. How many components can have variance? How do we find them without building a table of four hundred million numbers?
>>> soluzione
**How many.** Ten centred points lie in a space of dimension $9$.
---
**How.** We use $XX^{\mathsf T}$, which is $10\times10$. If $XX^{\mathsf T}a=\mu a$, then $X^{\mathsf T}X(X^{\mathsf T}a)=\mu(X^{\mathsf T}a)$: the axes are the vectors $X^{\mathsf T}a$, brought to length one. It is the kernel trick.
:::

::: esercizio How many rounds [medio]
In the power method the eigenvalues are $10$ and $9$. How many rounds are needed for the wrong part to shrink a thousand times? And with $10$ and $2$?
>>> soluzione
**Close.** $0.9^m<10^{-3}$: $m\ge\tfrac{6.908}{0.1054}\approx 65.6$, sixty-six rounds.
---
**Far apart.** $0.2^m<10^{-3}$: $m\ge4.3$, five rounds.
:::

::: esercizio The noise in the components [avanzato]
The data are $x=As+e$: a signal $s$ of dimension $q$ with identity covariance, and noise $e$ of variance $\tau^2$ equal in every measurement, independent of the signal. Find the eigenvalues of the covariance of $x$. When do the first $q$ components find the space of the signal? What changes if one measurement is much noisier than the others?
>>> soluzione
**The covariance.** $AA^{\mathsf T}+\tau^2I$: the eigenvectors are those of $AA^{\mathsf T}$, the eigenvalues $\mu_k+\tau^2$ for the first $q$ and $\tau^2$ for the others.
---
**When.** If $A$ has rank $q$, all the $\mu_k$ are positive, and the first $q$ components generate exactly the column space of $A$.
---
**Different noises.** The covariance becomes $AA^{\mathsf T}+D$ with $D$ diagonal: the noisy measurement has a lot of variance of its own, and an axis turns towards it. The right method is factor analysis, which estimates $D$ separately.
:::

## Did you get it? {#domande}

::: domanda One more dose
Going from ten to eleven doses, what happens to the first ten?
(x) They stay the same. | The axes are perpendicular: every dose is calculated without the others.
( ) They decrease, to make room for the new one. | The eleventh adds a correction, and leaves the rest as it was.
( ) They are all recalculated. | It would happen with overlapping pictures, as in a regression with correlated columns.
:::

::: domanda A photograph of a cat
You reduce the photo of a cat to $8\times8$ and rebuild it with the twenty pictures of the digits. What do you get?
( ) An error message. | The doses can be calculated for any grid of sixty-four numbers.
( ) The cat, slightly blurred. | The pictures were chosen for digits, and the space of cats is another.
(x) A sort of confused digit, with a high error. | It is the projection of the cat on the space of digits.
:::

::: domanda Why few numbers are enough
Twenty doses keep $90\%$ of the variance of the digits. What does it reveal about the sixty-four squares?
(x) That they are strongly tied to each other: neighbouring squares darken together. | The covariances let us tell many of them with few numbers.
( ) That there are only ten digits. | Ten classes, written in ever different ways: the doses tell that too.
( ) That forty-four are always white. | Those always white are seven.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every example is the mean plus a sum of pictures, each with its own dose.
- The eigenvectors of the covariance are the best pictures; the error is the sum of the discarded eigenvalues.
- The doses are uncorrelated and are added without changing the others.
- Ten numbers recognise the digits as well as sixty-four.
:::

**Data**: E. Alpaydin, C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI Machine Learning Repository, CC BY 4.0 licence.

**Before this lesson**: [The longest shadow](unit:analisi-delle-componenti-principali-1); [Finding the axes](unit:teorema-spettrale-e-forme-quadratiche-3).

**After this lesson**: [How many components to keep](unit:analisi-delle-componenti-principali-3).

**Further reading**: M. Turk, A. Pentland, “Eigenfaces for Recognition”, *Journal of Cognitive Neuroscience*, 1991; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, chapter 14.
