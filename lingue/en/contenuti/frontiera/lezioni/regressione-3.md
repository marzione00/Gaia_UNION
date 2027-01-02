---
unit: regressione-3
titolo: Multiple regression
sottotitolo: What “all else being equal” means, and when it can be said
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Apparent effect of a fertiliser
In ten plots fertiliser and harvest are measured. The line goes down: more fertiliser, less harvest. The supplier protests. Looking more closely, five plots are in a rich field, where the farmers use little, and five in a poor field, where they use plenty. How much does a kilo of fertiliser really yield?
:::

The single line mixes two effects: that of the fertiliser and that of the field. To separate them we could calculate one line for each field. The linear model does better: it adds a column saying which field we are in, and estimates everything together.

## The idea in words {#idea}

::: idea Comparing those who are alike
The coefficient of a column, when the others are present, compares observations that differ in that column and are equal in the others. “One kilo more, in the same field.” When no pair of observations is really equal in the rest, the model builds the comparison by calculation, supposing that the effects add up.
:::

It is what one does when judging two runners who raced on different days: take away the wind, take away the slope, and compare what remains.

The analogy has two limits.

- Wind and slope are known. The model takes away only what someone has measured and put in a column.
- Taking away the wind is always legitimate. Taking away a consequence of the effect under study deletes precisely the effect.

## The guided experiment {#esperimento}

::: previsione Coefficient at fixed field
With the fertiliser column alone the slope is $-0.45$ quintals per kilo. Adding the column “poor field”, what does it become?
( ) It stays $-0.45$: the fertiliser is the same.
( ) About zero: everything was due to the field.
(x) About $+0.6$.
( ) About $-6$.
>>> esito
It becomes $+0.63$, with error $0.03$. The poor field yields $6.5$ quintals less for the same fertiliser, and since it receives more fertiliser the single line blamed the latter for the former. Changing the columns present has changed the question, and therefore the answer.
:::

::: laboratorio regressione
{"vista":"cause","gruppi":[{"nome":"rich field","coppie":[[1,6.1],[2,6.9],[3,7.2],[4,8.1],[5,8.6]]},{"nome":"poor field","coppie":[[5,2.2],[6,2.7],[7,3.6],[8,3.9],[9,4.8]]}],"nomi":["fertiliser","harvest"],"modello":"sola"}
---
The data are constructed. Go from the model with a single line to the one with two parallel lines, then to the one with two free lines. Follow the slope, its error and the spread $s$. Does the last step improve anything?
:::

With the parallel lines $s$ falls from $2.1$ to $0.14$. Leaving them free it stays $0.15$, and the difference between the two slopes is $0.02\pm 0.17$: no reason to complicate the model.

## The formalism {#formalismo}

The quantities on which $y$ depends are called **explanatory variables**. A group enters the model with an **indicator** column: $1$ if the observation belongs to it, $0$ otherwise.

::: lettura Two parallel lines
{"w":430,"h":222,"items":[{"t":"line","p":[28,196,404,196],"c":"muted","w":1.6},{"t":"line","p":[28,18,28,196],"c":"muted","w":1.6},{"t":"line","p":[43.2,61.6,392.8,135.6],"c":"accent","w":2.4,"dash":true,"parte":"s"},{"t":"line","p":[43.2,92.6,256,29.1],"c":"force","w":3,"parte":"c"},{"t":"line","p":[180,168.1,392.8,104.6],"c":"force2","w":3,"parte":"c"},{"t":"arrow","p":[199.0,48.4,199.0,159.1],"c":"force3","w":2.4,"parte":"g"},{"t":"text","p":[191.0,134.8],"s":"−6.46","size":15,"c":"force3","a":"end","parte":"g"},{"t":"text","p":[259.8,32.2],"s":"rich field","size":15,"c":"force","a":"start","parte":"c"},{"t":"text","p":[396.6,161.8],"s":"poor field","size":15,"c":"force2","a":"end","parte":"c"},{"t":"text","p":[396.6,82.6],"s":"all together","size":15,"c":"accent","a":"end","parte":"s"},{"t":"text","p":[216,214],"s":"fertiliser","size":14,"c":"muted"},{"t":"text","p":[34,14],"s":"harvest","size":14,"c":"muted","a":"start"},{"t":"circle","p":[66,86.2,5],"c":"force"},{"t":"circle","p":[104,71.8,5],"c":"force"},{"t":"circle","p":[142,66.4,5],"c":"force"},{"t":"circle","p":[180,50.2,5],"c":"force"},{"t":"circle","p":[218,41.2,5],"c":"force"},{"t":"circle","p":[218,156.4,5],"c":"force2"},{"t":"circle","p":[256,147.4,5],"c":"force2"},{"t":"circle","p":[294,131.2,5],"c":"force2"},{"t":"circle","p":[332,125.8,5],"c":"force2"},{"t":"circle","p":[370,109.6,5],"c":"force2"}]}
---
$$y=5.49+\parte{c}{0.63\,x}\;\parte{g}{-\,6.46\,g}$$

[c] $0.63$ : the effect of one kilo more in the same field; it is the common slope of the two lines
[g] $-6.46$ : the vertical distance between the two lines; $g=1$ in the poor field
[s] $-0.45$ : the slope of the single line, which ignores the field
:::

With $k$ groups $k-1$ indicators are needed: the one without a column acts as reference. One more column would be the difference between the column of ones and the others, and $X^{\mathsf T}X$ would lose its inverse.

**Interaction.** If the effect of $x$ changes from one group to another we add the product column $gx$. With $y=b_0+b_1x+b_2g+b_3gx$ the slope is $b_1$ in the reference group and $b_1+b_3$ in the other.

::: legge Omitted-variable bias
If the right model is $y=b_0+b_1x+b_2z$ and $z$ is omitted, the slope found is $b_1+b_2\,d$, where $d$ is the slope of the line of $z$ on $x$.
:::

The bias disappears in two cases: $z$ has no influence on $y$, or it is unconnected with $x$. The second is what a draw achieves, and this is why an experiment can afford to ignore everything that nobody has measured.

**Columns that resemble one another.** The standard error of $b_j$ is $\tfrac s{\sqrt{S_{jj}}}\cdot\sqrt{\tfrac1{1-R_j^2}}$, where $R_j^2$ measures how well column $j$ is rebuilt from the others. The factor $\tfrac1{1-R_j^2}$ is called **variance inflation**.

| What $z$ is | Put it in the model? |
|---|---|
| cause of $x$ and of $y$ | yes: it is the confusion to be removed |
| cause of $y$ only | useful: it reduces $s$ |
| consequence of $x$ on the way to $y$ | no, if the overall effect matters |
| consequence of $x$ and of $y$ | no: it creates a false link |

The table requires knowing how the phenomenon works. No calculation on the data alone can fill it in.

::: approfondimento Udny Yule and English pauperism
The first great use of regression with several variables in the social sciences is by George Udny Yule. In $1899$ he studied whether in England the relief given outside the workhouses made the number of assisted poor grow, taking into account the population and the share of the elderly. He found a strong effect and wrote it in firm words. In a footnote he added that, strictly speaking, where he had written “due to” the reader should understand “associated with”. More than a century has passed, the columns have become hundreds, and that footnote should still be printed under many tables.
:::

## The proofs {#dimostrazione}

**What a coefficient estimates among the others (Frisch, Waugh, Lovell).** Let $Z$ be the set of the other columns. We fit $x$ with $Z$ and keep the residuals $\tilde x$; the same for $y$, residuals $\tilde y$. Writing $y=Zc+b\,x+e$ with $e$ perpendicular to $Z$ and to $x$, and taking away from each term its shadow on $Z$, there remains $\tilde y=b\,\tilde x+e$. Since $e\perp\tilde x$, the number $b$ is the slope of the line of $\tilde y$ on $\tilde x$: the effect of what in $x$ remains unexplained by the others. $\square$

**The omitted variable.** We write $z=a+d\,x+r$, with $r$ perpendicular to $x$ and to the column of ones. Substituting, $y=(b_0+b_2a)+(b_1+b_2d)\,x+(b_2r+e)$. The last bracket is perpendicular to the two remaining columns: those written are precisely the coefficients of the single line. $\square$

**The inflation.** From the first point $\operatorname{Var}(b_j)=\tfrac{\sigma^2}{\sum\tilde x_i^2}$, and $\sum\tilde x_i^2=(1-R_j^2)\,S_{jj}$ by definition of $R_j^2$. $\square$

## Worked examples {#esempi}

::: esempio Computation of the bias of a slope
Rebuild the slope $-0.45$ of the single line from the coefficients $0.63$ and $-6.46$.

**The line of $g$ on $x$.** The $x$ have mean $5$ and $S_{xx}=60$. The sum of the products with $g$ is $0+1+2+3+4=10$, so $d=\tfrac16$.

**The sum.** $0.63-6.46\cdot\tfrac16\approx 0.63-1.08=-0.45$.

**The reading.** Every extra kilo brings with it, on average, a sixth of “poor field”. The single line adds the effect of the kilo and that of the field that comes with it.
:::

::: esempio Control for a mediating variable
We study whether running makes people lose weight. The minutes of running and the calories burned in a day enter the model. The coefficient of running turns out almost zero. Is running useless?

**What it measures.** The effect of running more for the same calories burned, that is burning fewer in other ways.

**The trouble.** The calories are the way through which running acts. Keeping them fixed blocks the way.

**The correction.** For the overall effect we remove that column and leave age, height and previous habits.
:::

The program solves the normal equations by elimination, first without and then with the column of the field.

```python With and without the field
def least(X, y):
    p = len(X[0])
    A = [[sum(r[i] * r[j] for r in X) for j in range(p)] + [sum(r[i] * v for r, v in zip(X, y))]
         for i in range(p)]
    for k in range(p):
        A[k] = [v / A[k][k] for v in A[k]]
        for i in range(p):
            if i != k:
                A[i] = [a - A[i][k] * b for a, b in zip(A[i], A[k])]
    return [r[p] for r in A]

x = [1, 2, 3, 4, 5, 5, 6, 7, 8, 9]
g = [0] * 5 + [1] * 5
y = [6.1, 6.9, 7.2, 8.1, 8.6, 2.2, 2.7, 3.6, 3.9, 4.8]
models = {
    "single": [[1, a] for a in x],
    "parallel": [[1, a, b] for a, b in zip(x, g)],
    "free": [[1, a, b, a * b] for a, b in zip(x, g)],
}
for name, X in models.items():
    b = least(X, y)
    rest = sum((v - sum(c * r for c, r in zip(b, q))) ** 2 for v, q in zip(y, X))
    print(f"{name:9}", [round(c + 0.0, 2) for c in b], f"{rest:.2f}")
>>> uscita
single    [7.64, -0.45] 34.92
parallel  [5.49, 0.63, -6.46] 0.14
free      [5.52, 0.62, -6.56, 0.02] 0.14
```

The last number of each row is the sum of the squared residuals. The field makes it collapse; the fourth column leaves it where it was.

## Common mistakes {#errori}

::: errore Complete control presumed
We control for what was measured, and in the form in which it was put in. An unknown cause, or a badly measured one, lets part of the confusion through.
:::

::: errore Comparison of coefficients in different units
$0.63$ per kilo and $-6.46$ per field measure different things. To compare them we ask by how much $y$ changes for a realistic variation of each.
:::

::: errore Variable removed because of its $p$-value
If two columns resemble each other, both may have enormous errors, and together be indispensable. We look at the $F$ of the two together and at what they mean.
:::

## Exercises {#esercizi}

::: esercizio Interpretation of three coefficients [base]
Monthly salary $=1200+40\times$ years of work $+300\times$ diploma, with diploma $0$ or $1$. How much does someone with ten years and the diploma earn on average? What does the $300$ say?
>>> soluzione
**The prediction.** $1200+400+300=1900$.
---
**The $300$.** The mean difference between those with the diploma and those without, for the same years of work. In the model it is the same for every seniority, because the interaction is missing.
:::

::: esercizio Indicator variables for the seasons [base]
How many indicator columns are needed for the season? If winter is the reference, what are the coefficients? What changes by choosing summer?
>>> soluzione
**The columns.** Three.
---
**The coefficients.** The differences between each of the other seasons and winter; the constant is the mean of winter.
---
**The reference.** The numbers change, the predictions and the differences between seasons stay the same.
:::

::: esercizio Sign of a bias [medio]
The effect of the hours of study on the mark is estimated ignoring the initial preparation. Those who start worse study more, and preparation helps the mark. Is the effect found too large or too small? And if those who start better studied more?
>>> soluzione
**The signs.** $b_2>0$ and $d<0$: the term $b_2d$ is negative, and the effect turns out too small, perhaps negative.
---
**The other case.** $d>0$: the effect of study is exaggerated, because it takes the credit for the preparation.
:::

::: esercizio Collinearity [medio]
The height measured in the morning and that measured in the evening enter the model, with correlation $0.99$. By how much does the standard error of each grow compared with unconnected columns? Do the predictions get worse? What would you do?
>>> soluzione
**The inflation.** $\tfrac1{1-0.9801}\approx 50$: the error is about $7$ times larger.
---
**The predictions.** Almost the same: the sum of the two effects is well estimated, what is uncertain is how it divides.
---
**The remedy.** Use the mean of the two measurements, or only one.
:::

::: esercizio Interaction term [avanzato]
$y=10+2x+3g+1.5\,gx$, with $g=1$ for the treated. Find the slope in the two groups, the effect of the treatment at $x=0$ and at $x=4$. How must $x$ be rewritten for the coefficient of $g$ to be the effect at $x=4$?
>>> soluzione
**The slopes.** $2$ in the controls, $3.5$ in the treated.
---
**The effect.** $3+1.5x$: it is $3$ at $x=0$ and $9$ at $x=4$. With an interaction the effect of the treatment stops being a single number.
---
**The rewriting.** With $u=x-4$: $y=18+2u+9g+1.5\,gu$. The coefficient of $g$ is now $9$. The model is identical, and what has changed is the point at which it is read.
:::

## Did you get it? {#domande}

::: domanda Meaning of a conditional coefficient
In a model with area and number of rooms, the coefficient of the rooms is negative. What does it mean?
( ) Houses with more rooms cost less. | In general they cost more, because they are larger.
( ) There is an error in the data. | The sign is entirely plausible, once the condition is read.
(x) For the same area, dividing into more rooms lowers the mean price. | The comparison is between equally large houses.
:::

::: domanda Random assignment and control variables
In an experiment the fertiliser is assigned by lot. Is the column of the field still needed?
( ) No, it is forbidden to add it. | It is legitimate, if decided beforehand, and often worthwhile.
( ) Yes, otherwise the estimate is biased. | The draw makes fertiliser and field unconnected on average.
(x) For correctness no; for precision yes. | It removes a large part of the variety from the residuals.
:::

::: domanda Post-treatment variable
We study whether a course improves the final marks. Which column is it better to leave out?
( ) The age. | It may affect the mark, and removing it from the residuals helps.
(x) The self-confidence measured after the course. | It is a consequence of the course: keeping it fixed hides part of the effect.
( ) The mark before the course. | It is a possible common cause: it should be included.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A coefficient compares observations equal in the other columns: changing the columns changes the question.
- Omitting a common cause adds $b_2d$ to the slope.
- Groups enter with columns of zeros and ones; a product lets the effect vary.
- Which columns to put in is decided by knowledge of the phenomenon.
:::

**Before this lesson**: [The linear model](unit:regressione-2); [Correlation, causation, confounding](unit:variabili-congiunte-4).

**After this lesson**: [Model diagnostics](unit:regressione-4).

**Further reading**: G. U. Yule, “An Investigation into the Causes of Changes in Pauperism in England”, *Journal of the Royal Statistical Society*, 1899; D. A. Freedman, *Statistical Models: Theory and Practice*, chapters 1 and 6.
