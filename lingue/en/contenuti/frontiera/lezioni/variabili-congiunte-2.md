---
unit: variabili-congiunte-2
titolo: Covariance and independence
sottotitolo: Measuring a link with a number, and knowing what that number ignores
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Measure of a linear relationship
Rain and delays go together. So do height and weight, price and demand, temperature and gas consumption. Which of these links is tighter? We would need a number that allows us to compare them, the same for all even if the units are minutes, kilograms and euros.
:::

That number exists and is among the most widely used in statistics. It is also among the most misunderstood, because it measures one particular type of link, the one that shows well as a straight line, and it can be zero when the link is very strong. Beside it we need a more demanding notion, independence, which declares any link absent. The lesson builds the two ideas and shows where they part.

## The idea in words {#idea}

::: idea Deviations that move together
For every pair we look at how far the first number strays from its own mean, and how far the second from its own. If when one is above so often is the other, the products of the two deviations are almost always positive. If one rises when the other falls, they are almost always negative. If they ignore each other, positives and negatives compensate. The mean of these products is the **covariance**.
:::

Two neighbouring swings give the picture. If they swing together the product of their positions is positive at every instant; if they swing in opposition it is negative; with different rhythms, over a long time, the mean goes to zero.

The analogy has two limits.

- Swings with different rhythms give zero covariance and are perfectly predictable. Zero covariance and absence of a link are different statements.
- The product grows if we measure in centimetres instead of metres. For a comparable number we must divide by the typical amplitude of each, that is by the standard deviations.

## The guided experiment {#esperimento}

::: previsione Dependence with zero correlation
$X$ equals $-1$, $0$ or $1$ with the same probability, and $Y=X^2$. What is their correlation?
( ) $1$, because $Y$ is determined by $X$.
(x) $0$.
( ) $0.5$.
( ) $-1$.
>>> esito
$E(X)=0$ and $E(XY)=E(X^3)=\tfrac{-1+0+1}3=0$: the covariance is zero. Yet knowing $X$ we know $Y$ with certainty. The two arms of the parabola, one going down and one going up, cancel out in the mean.
:::

::: laboratorio congiunte
{"righe":[0,1],"colonne":[0,10,20],"pesi":[[50,15,5],[5,10,15]]}
---
It is the rain table: $X$ by rows, minutes of delay by columns. Touch row $1$ and then row $0$, and compare the bars with the marks. Then press “Make independent” and repeat: what has changed in the cells, and what in the margins?
:::

At the beginning the correlation is $0.565$, and touching a row the bars move away from the marks. After making the variables independent the margins are the same, every cell has become the product of its two margins, and touching a row leaves the bars still. The cell “rain and twenty minutes” drops from $0.15$ to $0.3\cdot 0.2=0.06$: the difference, $0.09$, is the part of that coincidence due to the link.

## The formalism {#formalismo}

::: definizione Independent variables
$X$ and $Y$ are **independent** if $p(x,y)=p_X(x)\,p_Y(y)$ for all $x$ and $y$; in the continuous case, if the joint density is the product of the marginals. This is equivalent to saying that every conditional distribution coincides with the marginal.
:::

::: definizione Covariance and correlation
$\operatorname{Cov}(X,Y)=E\big((X-E(X))(Y-E(Y))\big)=E(XY)-E(X)E(Y)$. The **correlation** is $\rho=\dfrac{\operatorname{Cov}(X,Y)}{\sigma_X\,\sigma_Y}$, a pure number between $-1$ and $1$.
:::

::: lettura The four quadrants
{"w":412,"h":248,"items":[{"t":"text","p":[334,48],"s":"+","size":30,"c":"accent","parte":"p"},{"t":"text","p":[78,222],"s":"+","size":30,"c":"accent","parte":"p"},{"t":"text","p":[78,48],"s":"−","size":30,"c":"force4","parte":"n"},{"t":"text","p":[334,222],"s":"−","size":30,"c":"force4","parte":"n"},{"t":"line","p":[28,126,388,126],"c":"muted","w":1.6,"dash":true},{"t":"line","p":[206,14,206,236],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[210.9,93.7,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[157.6,127.6,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[192.5,139.2,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[304.8,71.0,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[203.8,109.8,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[264.6,96.3,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[236.6,133.3,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[186.9,146.3,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[136.7,197.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[121.4,175.6,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[197.0,138.3,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[209.6,155.9,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[201.9,122.5,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[245.1,125.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[185.2,184.7,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[179.8,191.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[132.2,138.2,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[91.5,166.5,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[223.1,124.6,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[229.9,101.1,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[260.4,103.2,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[175.2,156.4,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[154.7,153.7,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[165.1,121.8,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[108.8,202.5,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[156.4,201.5,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[304.9,131.9,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[191.3,146.1,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[292.1,128.5,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[261.7,114.4,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[197.9,146.1,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[239.3,135.7,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[201.9,119.7,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[301.7,133.5,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[285.3,62.3,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[180.9,131.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[181.8,99.5,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[216.9,125.5,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[194.1,136.9,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[196.8,151.7,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[313.0,115.8,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[198.4,121.1,3.6],"c":"force4","parte":"n"},{"t":"circle","p":[195.4,135.0,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[223.3,94.0,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[182.7,147.0,3.6],"c":"accent","parte":"p"},{"t":"circle","p":[302,60,6.5],"c":"ax"},{"t":"arrow","p":[206,60,294,60],"c":"force","w":3.2,"parte":"x"},{"t":"arrow","p":[302,126,302,68],"c":"force2","w":3.2,"parte":"y"},{"t":"text","p":[214,234],"s":"means","size":13.5,"c":"muted","a":"start"}]}
---
$$\operatorname{Cov}(X,Y)=E\big(\parte{x}{(X-E(X))}\,\parte{y}{(Y-E(Y))}\big)$$

[x] $X-E(X)$ : the horizontal deviation: to the right of the mean it is positive
[y] $Y-E(Y)$ : the vertical deviation: above the mean it is positive
[p] $+$ : where the product is positive: top right and bottom left
[n] $-$ : where it is negative: top left and bottom right
:::

::: legge Independence and covariance
If $X$ and $Y$ are independent, $E(XY)=E(X)E(Y)$, hence $\operatorname{Cov}(X,Y)=0$. The converse is false in general.
:::

Some rules follow from the definition: $\operatorname{Cov}(X,X)=\operatorname{Var}(X)$; $\operatorname{Cov}(aX+b,Y)=a\operatorname{Cov}(X,Y)$; the covariance of a sum is the sum of the covariances. From these comes the general formula for the variance of a sum, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$.

| $\rho$ | Look of the cloud | Share of variance explained, $\rho^2$ |
|---|---|---|
| $0.2$ | almost round | $4\%$ |
| $0.5$ | oval | $25\%$ |
| $0.9$ | thin cigar | $81\%$ |
| $1$ | rising line | $100\%$ |

A correlation of $0.5$ looks like “half”, and reduces the uncertainty on $Y$ only a little: the conditional standard deviation is $\sqrt{0.75}\approx 0.87$ of the initial one.

To judge a link it is best to follow an order. First we draw the cloud, which shows curves, separate groups and isolated values. Then we calculate $\rho$, if the shape is oval. Finally we look at $\rho^2$, which says how much of the variance of one variable is explained by the other.

::: approfondimento Correlation and inner product
Let us treat variables with zero mean as vectors, with dot product $E(XY)$. The length of $X$ is then $\sqrt{E(X^2)}=\sigma_X$, and $\rho=\tfrac{E(XY)}{\sigma_X\sigma_Y}$ is the cosine of the angle between the two. Uncorrelated variables are perpendicular vectors, the variance of the sum is Pythagoras' theorem, and the best prediction of $Y$ with a straight line is the projection onto $X$. All the geometry of the station on orthogonality carries over without changing a formula. Least squares too are the same calculation: there the vectors were lists of data, here they are random variables. The picture also explains the limit of correlation, which sees the angle between two vectors and is blind to curved functions of one of them.
:::

## The proofs {#dimostrazione}

**The second form.** With $m=E(X)$ and $k=E(Y)$, $E((X-m)(Y-k))=E(XY)-kE(X)-mE(Y)+mk=E(XY)-mk$. $\square$

**Independent, hence uncorrelated.** $E(XY)=\sum_{x,y}xy\,p_X(x)p_Y(y)=\Big(\sum_xx\,p_X(x)\Big)\Big(\sum_yy\,p_Y(y)\Big)$. $\square$

**Correlation lies between $-1$ and $1$.** Let $U=\tfrac{X-E(X)}{\sigma_X}$ and $V=\tfrac{Y-E(Y)}{\sigma_Y}$, with variance one. Then $0\le\operatorname{Var}(U\pm V)=1+1\pm 2\rho$, that is $-1\le\rho\le 1$. If $\rho=1$ the variance of $U-V$ is zero, and $U=V$ with probability one: the points lie on a line. $\square$

## Worked examples {#esempi}

::: esempio Covariance of rain and delay
Calculate covariance and correlation for the rain table: without rain $0.50$, $0.15$, $0.05$; with rain $0.05$, $0.10$, $0.15$.

**The means.** $E(X)=0.3$; $E(Y)=10\cdot 0.25+20\cdot 0.20=6.5$; $E(XY)=10\cdot 0.10+20\cdot 0.15=4$.

**The covariance.** $4-0.3\cdot 6.5=2.05$ minutes.

**The variances.** $\operatorname{Var}(X)=0.21$; $\operatorname{Var}(Y)=25+80-42.25=62.75$.

**The correlation.** $\tfrac{2.05}{\sqrt{0.21\cdot 62.75}}\approx\tfrac{2.05}{3.63}\approx 0.565$.
:::

::: esempio Sum and difference of two dice
Two dice are thrown. Let $S$ be the sum and $D$ the difference, first minus second. Are they correlated? Are they independent?

**The covariance.** $\operatorname{Cov}(X+Y,X-Y)=\operatorname{Var}(X)-\operatorname{Var}(Y)=0$.

**Independence.** If $S=12$ the dice are both six, and $D=0$ with certainty. If $S=7$ the difference is odd. They are dependent.

**The reading.** Zero correlation says that the sum is useless for predicting the difference *with a straight line*.
:::

::: esempio Diversification of an investment
Two shares both have mean return $5\%$ and standard deviation $10\%$. The money is split in half. What is the standard deviation of the total if the correlation is $1$, $0$, $-0.5$?

**The formula.** $\operatorname{Var}\!\left(\tfrac{X+Y}2\right)=\tfrac14\left(100+100+200\rho\right)=50(1+\rho)$, in squared percentage points.

**The values.** $\rho=1$: $10\%$. $\rho=0$: $7.1\%$. $\rho=-0.5$: $5\%$.

**The reading.** The mean return stays $5\%$ in all cases. Splitting reduces risk the more the shares ignore each other, and in crises correlations tend to rise just when we would need them low.
:::

::: esempio Independence check on a table
A site records whether a visitor arrives by phone ($X=1$) and whether they buy ($Y=1$). Out of a thousand visits: $480$ by phone without a purchase, $120$ by phone with a purchase, $320$ by computer without a purchase, $80$ by computer with a purchase. Are the device and the purchase linked?

**The margins.** Phone $0.6$; purchase $0.2$.

**The comparison.** $0.6\cdot 0.2=0.12$, equal to the cell. For values zero and one a single cell is enough: they are independent.

**With the rows.** By phone $\tfrac{120}{600}=20\%$ buy, by computer $\tfrac{80}{400}=20\%$: the same result, read in a way that can be explained to anyone.

**The caution.** In real data perfect equality is rare. The question becomes whether the observed gap is larger than chance would produce, and the limit theorems will help to answer.
:::

## Common mistakes {#errori}

::: errore Independence inferred from zero correlation
$Y=X^2$ with $X$ symmetric has zero correlation and total dependence. Before the number it is best to look at the cloud.
:::

::: errore Covariances in different units
Going from minutes to seconds the covariance of the rain becomes $123$. The correlation stays $0.565$.
:::

::: errore Variance of a sum of dependent variables
$\operatorname{Var}(X+X)=4\operatorname{Var}(X)$, twice what the simple sum would say. The term $2\operatorname{Cov}$ must always be checked.
:::

## Exercises {#esercizi}

::: esercizio Covariance of two binary variables [base]
$X$ and $Y$ equal $0$ or $1$, with $P(1,1)=0.3$, $P(1,0)=0.1$, $P(0,1)=0.2$, $P(0,0)=0.4$. Calculate covariance and correlation.
>>> soluzione
**The covariance.** $E(XY)=0.3$, $E(X)=0.4$, $E(Y)=0.5$: $0.3-0.2=0.1$.
---
**The correlation.** $\tfrac{0.1}{\sqrt{0.24\cdot 0.25}}\approx 0.41$.
:::

::: esercizio Variances of linear combinations [base]
$\operatorname{Var}(X)=4$, $\operatorname{Var}(Y)=9$, $\rho=0.5$. Calculate $\operatorname{Var}(X+Y)$ and $\operatorname{Var}(X-Y)$.
>>> soluzione
**The covariance.** $0.5\cdot 2\cdot 3=3$.
---
**The variances.** $4+9+6=19$ and $4+9-6=7$.
:::

::: esercizio Joint table under independence [medio]
A table has rows with margins $0.2$, $0.8$ and columns with margins $0.5$, $0.3$, $0.2$. Write the table of independent variables with these margins. How many cells can be changed freely without touching the margins?
>>> soluzione
**The products.** First row $0.10$, $0.06$, $0.04$; second $0.40$, $0.24$, $0.16$.
---
**The freedom.** Once two cells of the first row are fixed, the other four are forced: two. In general $(r-1)(c-1)$, the number of degrees of freedom of the chi-square test.
:::

::: esercizio Correlation between an addend and the sum [medio]
$X_1,\dots,X_n$ are independent with the same variance, and $S$ is their sum. What is the correlation between $X_1$ and $S$? Calculate it for $n=4$ and for $n=100$.
>>> soluzione
**The covariance.** $\operatorname{Cov}(X_1,S)=\operatorname{Var}(X_1)=\sigma^2$.
---
**The correlation.** $\tfrac{\sigma^2}{\sigma\cdot\sigma\sqrt n}=\tfrac1{\sqrt n}$: $0.5$ for four, $0.1$ for a hundred.
---
**The reading.** Each part explains $\tfrac1n$ of the variance of the total.
:::

::: esercizio Uncorrelated binary variables [avanzato]
Prove that if $X$ and $Y$ take only the values $0$ and $1$, zero covariance implies independence.
>>> soluzione
**The translation.** $E(XY)=P(X=1,Y=1)$, $E(X)=P(X=1)$, $E(Y)=P(Y=1)$. Zero covariance means that cell $(1,1)$ is the product of its margins.
---
**The other cells.** With $a=P(X=1)$ and $b=P(Y=1)$: $P(1,0)=a-ab=a(1-b)$, $P(0,1)=b(1-a)$ and $P(0,0)=1-a-b+ab=(1-a)(1-b)$.
---
**The reason.** A two by two table with fixed margins has a single free number, and the covariance determines it. With three values, as in the example of the parabola, there are more free numbers and one alone is insufficient.
:::

## Did you get it? {#domande}

::: domanda Correlation and change of sign
The correlation between $X$ and $Y$ is $0.6$. What is that between $-2X+5$ and $Y$?
( ) $-1.2$. | Correlation stays between $-1$ and $1$: the factor $2$ cancels with the standard deviation.
( ) $0.6$. | The factor is negative, and reverses the direction of the link.
(x) $-0.6$. | Only the sign of the factor counts; shifting by $5$ makes no difference.
:::

::: domanda Correlation of a symmetric relationship
The points of a plot form a symmetric U. The correlation is about zero. What should we conclude?
(x) There is a link and it is curved. | Correlation sees only the overall tilt, which here is nil.
( ) The variables are independent. | Knowing $X$ we predict $Y$ well.
( ) The data are wrong. | Shapes of this kind are common, for example energy consumption as temperature varies.
:::

::: domanda Covariance from the variance of a sum
$X$ and $Y$ have variance $1$, and $\operatorname{Var}(X+Y)=1$. What is the correlation?
( ) $0$. | With zero correlation the variance of the sum would be $2$.
(x) $-0.5$. | $1+1+2\rho=1$.
( ) $-1$. | With $\rho=-1$ the sum would have zero variance.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Independent: every cell is the product of the margins.
- Covariance is the mean of the products of the deviations; correlation makes it a pure number between $-1$ and $1$.
- Independent implies uncorrelated; the converse holds only in special cases.
- $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$.
:::

**Before this lesson**: [Joint and conditional distributions](unit:variabili-congiunte-1); [Dot product, orthonormal bases, projections](unit:ortogonalita-e-minimi-quadrati-2) for the geometric reading.

**After this lesson**: [Sums, prediction, conditional mean](unit:variabili-congiunte-3).

**Further reading**: S. Ross, *A First Course in Probability*, the chapter on jointly distributed variables; G. Grimmett and D. Stirzaker, *Probability and Random Processes*, chapters 3 and 4.
