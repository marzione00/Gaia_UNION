---
id: m08
titolo: Why uncertainties add in quadrature
sottotitolo: The variance of a sum, the general formula of propagation and the case of correlated quantities
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:masso
concetti: propagation of uncertainties; relative uncertainty; mean, standard deviation and uncertainty of the mean; random errors and systematic errors
fonti: JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM), clause 5 on the law of propagation; JCGM 101:2008, Propagation of distributions using a Monte Carlo method; Book of the galaxy, chapter “Measurements, units and uncertainty”, paragraph “From data to the model”
c-hh: 20
c-uh: 0.05
c-tt: 2.217
c-ut: 0.002
c-gg: 2*hh/tt^2
c-rh: uh/hh*100
c-rt: 2*ut/tt*100
c-rq: sqrt(rh^2+rt^2)
c-rl: rh+rt
---
## The question {#domanda}

Beside the large isolated boulder to the east of the colony, where Emeka Obi has set up his field table, Nora Lindqvist repeats to the students a rule that they have been using for weeks: when a quantity is calculated from other independent quantities, the uncertainties combine in quadrature, like the sides of a right-angled triangle, instead of simply being added. One student asks why. The rule has a short proof, which also explains when the rule ceases to hold.

## A fact of statistics: the variance of a sum {#somma}

Represent every measurement as a random variable, that is a quantity which, when the measurement is repeated, takes different values with a certain distribution. Let $x$ be a measurement with mean value $\mu_x$ and variance $\sigma_x^2$, that is with the mean of the squares of the deviations from the mean value equal to $\sigma_x^2$; similarly $y$, with $\mu_y$ and $\sigma_y^2$. The standard deviation, which is the root of the variance, is the typical uncertainty of each measurement.

Consider the sum $s = x + y$. Its deviation from the mean is the sum of the deviations, $s - \mu_s = (x - \mu_x) + (y - \mu_y)$, and the square of the deviation is

$$(s - \mu_s)^2 = (x - \mu_x)^2 + (y - \mu_y)^2 + 2\,(x - \mu_x)(y - \mu_y) .$$

Taking the mean over many repetitions, the first term gives $\sigma_x^2$ and the second $\sigma_y^2$. The third is twice the covariance of $x$ and $y$. If the two measurements are independent, a positive deviation of $x$ is accompanied with the same probability by positive and negative deviations of $y$: the products compensate one another and the covariance is zero. There remains

$$\sigma_s^2 = \sigma_x^2 + \sigma_y^2 \qquad \Rightarrow \qquad \sigma_s = \sqrt{\sigma_x^2 + \sigma_y^2} .$$

This is addition in quadrature. The argument holds for the difference $x - y$ too, because the minus sign changes the sign of the cross term but leaves the two squares positive.

The intuition is this: two independent errors have the same probability of adding up and of compensating each other in part. The simple sum of the uncertainties would describe the worst case, in which both errors are always at their maximum and in the same direction, a rare case. The sum in quadrature describes the typical case.

## The general formula {#generale}

For any quantity $f(x, y)$, a small variation of the measurements produces, to first order, a variation of $f$ given by the partial derivatives:

$$\delta f \approx \frac{\partial f}{\partial x}\,\delta x + \frac{\partial f}{\partial y}\,\delta y .$$

The partial derivatives are called sensitivity coefficients: they say by how much the result changes for a small variation of each datum. The relation has the form of a sum of two terms, each proportional to a deviation, and the argument of the previous paragraph applies without changes. For independent measurements

$$u_f^2 = \left(\frac{\partial f}{\partial x}\right)^2 u_x^2 + \left(\frac{\partial f}{\partial y}\right)^2 u_y^2 .$$

It is the law of propagation of uncertainties of the international guide. The practical rules are particular cases of it.

## Products, quotients and powers {#prodotti}

Take $f = x^m y^n$, with any exponents. The derivatives are $\partial f/\partial x = m f/x$ and $\partial f/\partial y = n f/y$. Substituting in the general formula and dividing by $f^2$:

$$\left(\frac{u_f}{f}\right)^2 = m^2 \left(\frac{u_x}{x}\right)^2 + n^2 \left(\frac{u_y}{y}\right)^2 .$$

In products and quotients the relative uncertainties add in quadrature, and each is multiplied by the absolute value of its exponent. For the gravity obtained from the fall, $g = 2h t^{-2}$, the height has exponent 1 and the time exponent $-2$. With a fall from {{hh}} metres timed at {{tt|3}} seconds, and uncertainties of {{uh|2}} metres and {{ut|3}} seconds, the contribution of the height is about {{rh|2}}% and that of the time about {{rt|2}}%. In quadrature they give about {{rq|2}}%; added simply they would have given {{rl|2}}%, an overestimate.

## When the measurements are correlated {#correlate}

The hypothesis of independence is essential. Suppose that the length of a bar is measured as the difference between two readings of the same tape measure, one for each end. If the tape has a zero shifted by one millimetre, both readings are shifted by the same amount: the errors are perfectly correlated, the covariance is at its maximum, and in the difference the error of the zero cancels completely. Applying addition in quadrature would say that the difference is uncertain by $\sqrt{2}$ millimetres because of the zero: an error of judgement.

At the opposite extreme, if two quantities are correlated in the wrong direction, the uncertainty of the sum is greater than the sum in quadrature. The term with the covariance, which had vanished for the independent measurements, must therefore always be considered when two data share an instrument, a calibration or a constant. The international guide includes it in the complete formula, with a correlation coefficient between $-1$ and $+1$.

## When the formula ceases to hold {#limiti}

The proof uses a first-order approximation: it supposes that the uncertainties are small enough for the function to be treated as a straight line over the interval of the variations. When the uncertainties are large compared with the values, or the function is very curved, the approximation gives way. The extreme case is the quotient by a quantity close to zero: a denominator uncertain by fifty per cent produces a quotient with an asymmetric distribution, which the linear formula describes badly.

In these cases the international guide suggests a numerical method, called Monte Carlo. Many values of the data are drawn at random, each with its own distribution, the result is calculated for each draw and the distribution of the results is examined. With a computer it is a simple and robust method, and the colony’s laboratories use it for the more complicated calculations; the analytical formula remains useful because it shows at once which datum weighs most.

## Check questions {#controllo}

::: esercizio The area of a panel [medio]
A rectangular panel measures $(2.00 \pm 0.01)$ m by $(1.50 \pm 0.01)$ m. Work out the area and its uncertainty with the formula for products.
>>> soluzione
$A = 3.00$ m². The relative uncertainties are 0.5% and about 0.67%; in quadrature they give about 0.83%, that is $u_A \approx 0.025$ m². Result: $A = (3.00 \pm 0.03)$ m².
:::

::: esercizio The volume of a sphere [medio]
The diameter of a sphere is measured with a relative uncertainty of 1%. What relative uncertainty does the volume have?
>>> soluzione
$V \propto d^3$: the relative uncertainty of the volume is three times that of the diameter, that is 3%.
:::

::: esercizio The zero that cancels [avanzato]
A thickness gauge with its zero shifted by 0.02 mm measures two sheets, 1.50 mm and 1.20 mm. What is the uncertainty due to the zero on the difference of the thicknesses? And on the sum?
>>> soluzione
The shift of the zero acts in the same way on the two measurements. In the difference it cancels and does not contribute; in the sum it doubles, 0.04 mm. Addition in quadrature, which would give about 0.028 mm in both cases, is wrong for perfectly correlated errors.
:::
