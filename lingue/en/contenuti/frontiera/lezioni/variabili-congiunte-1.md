---
unit: variabili-congiunte-1
titolo: Joint and conditional distributions
sottotitolo: Fathers and sons, rain and delays: what one number says about another
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Regression towards the mean
A very tall father has tall sons, on average less tall than he is. A very short father has short sons, on average less short than he is. Francis Galton noticed this at the end of the nineteenth century and was troubled: if every generation goes back towards the mean height, will we all be the same in a few centuries?
:::

The population stays varied from one generation to the next, and the return towards the mean takes place all the same. To understand how the two things live together we must look at two numbers together: the height of the father and that of the son, as coordinates of a point. Alone, the two numbers each have their own bell. Together they have something more, a link, which neither of the two bells reveals.

## The idea in words {#idea}

::: idea A cloud and its shadows
Every pair is a point, and many pairs form a cloud. Lighting it from above we get a shadow on the horizontal axis: this is the distribution of the first number. Lighting it from the side we get the distribution of the second. The two shadows say how wide and how tall the cloud is. Its tilt, that is the link, can be seen only by looking at the whole cloud, or by cutting it into slices.
:::

A vertical slice contains all the pairs with the same first number. Looking at the slice means answering the question: knowing the first, what do we expect of the second?

The analogy has two limits.

- The shadows of an object depend on where the light is. Here there are two directions, fixed by the axes, and very different clouds can have the same shadows.
- A tilted cloud shows a link and says nothing about the reason. Umbrellas and rain go together, and opening the umbrella leaves the sky as it is.

## The guided experiment {#esperimento}

::: previsione Prediction from an extreme value
Heights are measured in standard deviations from the mean. The link between fathers and sons, called correlation, is about $0.5$. A father is two standard deviations above the mean. What do we expect of the son?
( ) Two standard deviations above the mean.
(x) One standard deviation above the mean.
( ) The mean.
( ) One standard deviation below the mean, to compensate.
>>> esito
The prediction is the correlation multiplied by the known value: $0.5\cdot 2=1$. The exceptional father is so partly for reasons he passes on and partly for circumstances that are only his. The first part goes to the son, the second is reshuffled.
:::

::: laboratorio congiunte
{"vista":"nuvola","rho":0.5,"taglio":2}
---
Every point is a pair of father and son. The strip collects the fathers near two standard deviations. Look at where the centre of the strip is and how long the vertical bar is. Then move the correlation towards zero, towards one and below zero.
:::

In the strip the sons have mean $1$ and standard deviation $\sqrt{1-0.25}\approx 0.87$. Some exceed the father, most are below. The population stays varied precisely thanks to that bar: the sons of tall fathers are less exceptional on average, and the new giants are also born to ordinary fathers, who are far more numerous. With zero correlation the bar has length one in every strip, and the cloud is round; with correlation one the cloud shrinks to a line and the return towards the mean disappears.

## The formalism {#formalismo}

For two discrete variables we use a table. Let us take $X$, equal to $1$ if it rains and $0$ otherwise, and $Y$, the minutes of delay of a train: $0$, $10$ or $20$.

::: definizione Joint probability mass function
$p(x,y)=P(X=x\text{ and }Y=y)$. The **marginals** are the distributions of the single variables: $p_X(x)=\sum_y p(x,y)$ and $p_Y(y)=\sum_x p(x,y)$.
:::

::: definizione Conditional distribution
If $p_X(x)>0$, the distribution of $Y$ given that $X=x$ is $p(y\mid x)=\dfrac{p(x,y)}{p_X(x)}$: row $x$ of the table, brought back to a sum of one.
:::

::: lettura The rain table
{"w":420,"h":204,"items":[{"t":"text","p":[151.0,36],"s":"0 min","size":14,"c":"muted"},{"t":"text","p":[217.0,36],"s":"10 min","size":14,"c":"muted"},{"t":"text","p":[283.0,36],"s":"20 min","size":14,"c":"muted"},{"t":"text","p":[363.0,36],"s":"total","size":14,"c":"muted"},{"t":"text","p":[106,75],"s":"dry","size":14,"c":"muted","a":"end"},{"t":"text","p":[106,117],"s":"rain","size":14,"c":"muted","a":"end"},{"t":"text","p":[106,171],"s":"total","size":14,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[120,50,62,38],"c":"body","r":5},{"t":"text","p":[151.0,75],"s":"0.50","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[186,50,62,38],"c":"body","r":5},{"t":"text","p":[217.0,75],"s":"0.15","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[252,50,62,38],"c":"body","r":5},{"t":"text","p":[283.0,75],"s":"0.05","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[332,50,62,38],"c":"muted","r":5},{"t":"text","p":[363.0,75],"s":"0.70","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[120,92,62,38],"c":"body","r":5},{"t":"text","p":[151.0,117],"s":"0.05","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[186,92,62,38],"c":"body","r":5},{"t":"text","p":[217.0,117],"s":"0.10","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[252,92,62,38],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[283.0,117],"s":"0.15","size":15.5,"c":"accent","parte":"c"},{"t":"rect","vuoto":true,"p":[332,92,62,38],"c":"force","r":5,"parte":"r"},{"t":"text","p":[363.0,117],"s":"0.30","size":15.5,"c":"force","parte":"r"},{"t":"rect","vuoto":true,"p":[120,146,62,38],"c":"muted","r":5},{"t":"text","p":[151.0,171],"s":"0.55","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[186,146,62,38],"c":"muted","r":5},{"t":"text","p":[217.0,171],"s":"0.25","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[252,146,62,38],"c":"force3","r":5,"parte":"m"},{"t":"text","p":[283.0,171],"s":"0.20","size":15.5,"c":"force3","parte":"m"},{"t":"rect","vuoto":true,"p":[332,146,62,38],"c":"muted","r":5},{"t":"text","p":[363.0,171],"s":"1","size":15.5,"c":"ax"}]}
---
$$\begin{aligned}P(Y=20\mid X=1)&=\frac{\parte{c}{0.15}}{\parte{r}{0.30}}=0.5\\ P(Y=20)&=\parte{m}{0.20}\end{aligned}$$

[c] $0.15$ : the cell: it rains and the train is twenty minutes late
[r] $0.30$ : the margin of the row: the probability of rain
[m] $0.20$ : the margin of the column: twenty minutes late, whatever the weather
:::

The words “margin” and “marginal” come precisely from here: in ledgers the totals were written at the edges of the page. From the table to the margins we go by adding. From the margins to the table there is no road: every cell can be shifted without changing the totals, as in a crossword with too many solutions.

| Question | Where to read it |
|---|---|
| how likely are rain and ten minutes of delay together? | a cell |
| how likely is a delay of ten minutes? | the margin of a column |
| it is raining: how much delay do I expect? | the row, divided by its margin |
| the train is late: has it rained? | the column, divided by its margin |

With these numbers the mean delay is $6.5$ minutes. On rainy days it rises to $13.3$, on the others it drops to $3.6$. The last two questions of the table use the same cell with different denominators: it is Bayes' theorem, drawn.

::: approfondimento Regression towards the mean in other fields
Galton's phenomenon appears wherever two measurements are imperfectly linked. Flight instructors used to say that a rebuke after a terrible manoeuvre worked, and praise after an excellent one made the next worse. Daniel Kahneman pointed out that it would have happened in silence too: a terrible manoeuvre is partly bad luck, and the next one is usually better. The same deception concerns the team that dismisses its coach at the worst moment, the patient who takes a remedy when feeling dreadful, the junctions where a traffic light is installed after a year of many accidents. To attribute the improvement to the intervention we need a comparison group, chosen in the same way and left alone.
:::

## The proofs {#dimostrazione}

**The margins are distributions.** The terms are positive, and $\sum_xp_X(x)=\sum_x\sum_yp(x,y)=1$, because the whole table adds up to one. Every conditional row also adds up to one: $\sum_y\tfrac{p(x,y)}{p_X(x)}=\tfrac{p_X(x)}{p_X(x)}$. $\square$

**The mean as a mean of means.** $E(Y)=\sum_yy\sum_xp(x,y)=\sum_xp_X(x)\sum_yy\,p(y\mid x)$. The mean delay is the mean of the mean delays on the two kinds of day, weighted by their frequency: $0.3\cdot 13.33+0.7\cdot 3.57=4+2.5=6.5$. $\square$

## Worked examples {#esempi}

::: esempio Conditional probabilities by rows and by columns
The cells are: without rain $0.50$, $0.15$, $0.05$; with rain $0.05$, $0.10$, $0.15$, for delays of $0$, $10$, $20$ minutes. The train arrives twenty minutes late. How likely is it to be raining?

**The column.** $0.05+0.15=0.20$.

**The share.** $\tfrac{0.15}{0.20}=0.75$, against the starting $0.30$.

**The comparison.** A punctual train instead takes the probability of rain to $\tfrac{0.05}{0.55}\approx 0.09$. The delay informs us about the weather, and the weather about the delay.
:::

::: esempio Joint distribution of a die and a sum
Two dice are thrown; $X$ is the first score, $S$ the sum. How does the distribution of $S$ change if $X=5$? And knowing that $S=10$, what can $X$ be?

**Given the first.** $S=5+$ second die: uniform from $6$ to $11$, with mean $8.5$ instead of $7$.

**Given the sum.** The pairs $(4,6)$, $(5,5)$, $(6,4)$: $X$ is $4$, $5$ or $6$, each with probability $\tfrac13$.

**A special case.** For $S=7$ all the values of $X$ stay equally probable: knowing that the sum is seven is useless for guessing the first die.
:::

::: esempio Equal marginals and different joints
Two fair coins. In the first experiment they are tossed separately; in the second they are glued together, and always give the same face. What sets the two tables apart?

**Separate.** Four cells of $\tfrac14$.

**Glued.** Two cells of $\tfrac12$ on the diagonal, zero elsewhere.

**The margins.** $\tfrac12$ and $\tfrac12$ in both cases. Whoever observes one coin at a time finds the two experiments indistinguishable. With qubits this difference will become the central theme.
:::

## Common mistakes {#errori}

::: errore Joint inferred from the marginals
Knowing how many people smoke and how many fall ill says little about how many smokers fall ill. The link is in the cells.
:::

::: errore Regression towards the mean read as a cause
Nothing pushes the sons towards the mean. An exceptional value usually contains a little luck, and luck rarely repeats itself.
:::

::: errore Conditioning on the wrong margin
“It is raining, how much delay?” divides by the total of the row; “it is late, is it raining?” by the total of the column. After dividing, the numbers of the row or column must add up to one.
:::

## Exercises {#esercizi}

::: esercizio Completion of a joint table [base]
$X$ and $Y$ equal $0$ or $1$. $P(X=0,Y=0)=0.4$, $P(X=0)=0.6$, $P(Y=0)=0.5$. Find the other cells and $P(Y=1\mid X=1)$.
>>> soluzione
**The cells.** $(0,1)$: $0.2$. $(1,0)$: $0.1$. $(1,1)$: $0.3$.
---
**The conditional.** $\tfrac{0.3}{0.4}=0.75$.
:::

::: esercizio Conditional mean from the table [base]
With the rain table calculate the mean delay on rainy days and on dry days.
>>> soluzione
**With rain.** $\tfrac{10\cdot 0.10+20\cdot 0.15}{0.30}=\tfrac{4}{0.3}\approx 13.3$ minutes.
---
**Without.** $\tfrac{10\cdot 0.15+20\cdot 0.05}{0.70}=\tfrac{2.5}{0.7}\approx 3.6$ minutes.
:::

::: esercizio Joint distribution of minimum and maximum [medio]
Two dice are thrown; $A$ is the smaller and $B$ the larger of the scores. What is $P(A=2,B=5)$? And $P(A=3,B=3)$? What is the distribution of $A$ given $B=2$?
>>> soluzione
**Different scores.** $(2,5)$ and $(5,2)$: $\tfrac2{36}$.
---
**Equal scores.** Only $(3,3)$: $\tfrac1{36}$.
---
**Given $B=2$.** The pairs are $(1,2)$, $(2,1)$, $(2,2)$: $A=1$ with probability $\tfrac23$, $A=2$ with $\tfrac13$.
:::

::: esercizio Prediction of a second mark [medio]
In a course the marks of two tests have correlation $0.6$ and the same mean, $24$, and standard deviation, $3$. A student scored $30$ in the first. What mark do we expect in the second, with what standard deviation?
>>> soluzione
**In standard deviations.** $\tfrac{30-24}3=2$; the prediction is $0.6\cdot 2=1.2$ standard deviations.
---
**In marks.** $24+1.2\cdot 3=27.6$.
---
**The spread.** $3\sqrt{1-0.36}=2.4$. A $27$ in the second test would be entirely ordinary, without the student having stopped studying.
:::

::: esercizio Joints compatible with two marginals [avanzato]
$X$ and $Y$ equal $0$ or $1$, each with probability $\tfrac12$. Describe all the possible joint tables with a single parameter. Which values are allowed, and what do the extremes correspond to?
>>> soluzione
**The parameter.** Let $t=P(X=1,Y=1)$. The margins force the other cells: $P(1,0)=P(0,1)=\tfrac12-t$ and $P(0,0)=t$.
---
**The limits.** All the cells must be positive or zero: $0\le t\le\tfrac12$.
---
**The extremes.** $t=\tfrac12$: always equal. $t=0$: always opposite. $t=\tfrac14$: independent.
---
**The reading.** The margins leave one number free, and that number measures the link.
:::

## Did you get it? {#domande}

::: domanda Limits of marginal information
You know the distributions of $X$ and $Y$, separately. What can you obtain?
( ) The joint table. | Many tables have the same margins.
(x) $E(X+Y)$. | The mean of the sum uses only the margins, whatever the link.
( ) Whether they are independent. | Independence is read in the cells.
:::

::: domanda Exceptional performance and the following season
An athlete has an extraordinary season and the next one is good, less so than the previous. The simplest explanation?
( ) Fame has distracted him. | It is possible, and to claim it we need a comparison with athletes who had similar seasons.
( ) He is in decline. | A decline shows over many seasons.
(x) An extraordinary season also contains luck, which rarely repeats itself. | It is the return towards the mean, expected with any correlation below one.
:::

::: domanda Independence from the normalised rows
In a joint table all the rows, divided by their own margin, are identical. What does it mean?
(x) Knowing $X$ is useless for predicting $Y$. | The conditional distribution is the same for every $x$: the variables are independent.
( ) $X$ and $Y$ have the same distribution. | The two distributions can be very different.
( ) $Y$ is constant. | Every row can have several non-zero values.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The joint distribution contains the margins, and the margins lose the link.
- Conditioning is taking a row or a column and bringing it back to a sum of one.
- With an imperfect link an extreme value announces a less extreme one.
- The mean of $Y$ is the weighted mean of the conditional means.
:::

**Before this lesson**: [Random variables and expected value](unit:variabili-discrete-1).

**After this lesson**: [Covariance and independence](unit:variabili-congiunte-2).

**Further reading**: D. Kahneman, *Thinking, Fast and Slow*, the chapter on regression to the mean; J. K. Blitzstein and J. Hwang, *Introduction to Probability*, chapter 7.
