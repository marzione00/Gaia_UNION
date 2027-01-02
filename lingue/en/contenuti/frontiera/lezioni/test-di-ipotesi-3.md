---
unit: test-di-ipotesi-3
titolo: Choice of the test
sottotitolo: Measurements, pairs and counts: the question chooses the calculation
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Independence of class and survival
In the sinking of the Titanic $203$ first-class passengers out of $325$ were saved, $118$ in second out of $285$, $178$ in third out of $706$, and $212$ members of the crew out of $885$. In all $711$ out of $2201$, $32\%$. Can differences like these come out by chance, if class did not count?
:::

Here means and standard deviations are missing: there are people counted in boxes. The reasoning is the same as ever, we imagine a world in which class is irrelevant and measure the distance. What changes is the way of measuring it, which depends on the type of data and on the question.

## The idea in words {#idea}

::: idea Seen and expected
If class were irrelevant, every row would have the overall share, $32\%$. In first class we would expect $105$ saved, and there were $203$. For every box we compare the **seen** number and the **expected** one. A deviation of $98$ weighs a lot when $105$ were expected, it would weigh little when ten thousand were expected: this is why the squared deviation is divided by the expected.
:::

It is the way a barista realises that one table has taken the others' croissants: he knows how many a morning usually orders, and looks at where the count moves away from the usual.

The analogy has two limits.

- The barista compares with past mornings. Here the expected is calculated from the totals of the same table, supposing only that rows and columns are independent.
- The barista also discovers who it was. The test says that the shares are different; to know where and why we must look at the boxes and at the story.

## The guided experiment {#esperimento}

::: previsione Chi-squared statistic and sample size
One treatment works in $30$ patients out of $50$, another in $18$ out of $50$. In a larger study $300$ out of $500$ and $180$ out of $500$. The shares are identical. What does the distance $\chi^2$ do?
( ) It stays the same: the shares count.
(x) It becomes ten times larger.
( ) It becomes a hundred times larger.
( ) It decreases, because the error is smaller.
>>> esito
It passes from $5.8$ to $57.7$. Each deviation is ten times larger, its square a hundred times, the expected ten. The distance measures how hard the result is to attribute to chance, and with more data the same difference becomes harder. The size of the effect is read in the shares.
:::

::: laboratorio verifica
{"vista":"conteggi","scelte":[{"nome":"The Titanic, by class","righe":["first class","second class","third class","crew"],"colonne":["saved","died"],"T":[[203,122],[118,167],[178,528],[212,673]]},{"nome":"Two treatments","righe":["treatment A","treatment B"],"colonne":["recovered","still ill"],"T":[[30,20],[18,32]]}],"mostra":"visti","volte":1}
---
Go from the seen counts to the expected ones, then to the contributions. On the Titanic which box weighs the most? With the two treatments change the number of data keeping the shares, and find when the difference stops being convincing.
:::

Almost half of the total distance, $91.5$ out of $190.4$, comes from a single box: those saved in first class. A world in which class is irrelevant would usually give a distance of around $3$.

## The formalism {#formalismo}

::: definizione Chi-square test
In a table with $r$ rows and $c$ columns, let $O$ be the count seen in a box and $E=\tfrac{\text{row total}\,\times\,\text{column total}}{\text{total}}$ the one expected if rows and columns are independent. The statistic is $\chi^2=\sum\tfrac{(O-E)^2}E$. With expected counts large enough, at least $5$ almost everywhere, it follows the chi-square law with $(r-1)(c-1)$ degrees of freedom.
:::

::: lettura Shares by class
{"w":430,"h":226,"items":[{"t":"line","p":[36,176,404,176],"c":"muted","w":1.6},{"t":"rect","p":[52,39.599999999999994,58,136.4],"c":"force","parte":"o"},{"t":"text","p":[81,196],"s":"62%","size":16,"c":"force","parte":"o"},{"t":"text","p":[81,216],"s":"first","size":15,"c":"muted"},{"t":"rect","p":[140,85.8,58,90.2],"c":"force","parte":"o"},{"t":"text","p":[169,196],"s":"41%","size":16,"c":"force","parte":"o"},{"t":"text","p":[169,216],"s":"second","size":15,"c":"muted"},{"t":"rect","p":[228,121.0,58,55.00000000000001],"c":"force","parte":"o"},{"t":"text","p":[257,196],"s":"25%","size":16,"c":"force","parte":"o"},{"t":"text","p":[257,216],"s":"third","size":15,"c":"muted"},{"t":"rect","p":[316,123.19999999999999,58,52.800000000000004],"c":"force","parte":"o"},{"t":"text","p":[345,196],"s":"24%","size":16,"c":"force","parte":"o"},{"t":"text","p":[345,216],"s":"crew","size":15,"c":"muted"},{"t":"line","p":[36,105.6,404,105.6],"c":"force2","w":2.6,"dash":true,"parte":"t"},{"t":"text","p":[398,96.6],"s":"all 32%","size":15,"c":"force2","a":"end","parte":"t"}]}
---
$$\frac{(\parte{o}{203}-\parte{t}{105.0})^2}{\parte{t}{105.0}}\approx 91.5$$

[o] $O$ : the saved seen; the shares go from $62\%$ to $24\%$
[t] $E=\tfrac{325\cdot 711}{2201}$ : the saved expected in first class if all had had the common share, $32\%$
:::

The same sum compares the counts with a law declared in advance: it is the **goodness of fit** test, with $E=nq_j$ and $k-1$ degrees for $k$ categories. When the expected counts are small we use **Fisher's exact** test, that of the cups of tea.

| The question | The data | The test |
|---|---|---|
| does a mean equal a value? | measurements | one-sample Student |
| two conditions on the same units? | pairs | Student on the differences |
| two separate groups? | measurements | Student in Welch's form |
| more than two groups? | measurements | [analysis of variance](unit:anova-e-test-non-parametrici-1) |
| are two attributes linked? | counts | chi-square, or Fisher |
| do the counts follow a law? | counts | chi-square goodness of fit |
| does only the order count? | ranks | [rank tests](unit:anova-e-test-non-parametrici-4) |

Values beyond which the chi-square is significant at $5\%$: $3.84$ with one degree, $5.99$ with two, $7.81$ with three, $11.07$ with five.

::: approfondimento Mendel's data
In one of his crosses Gregor Mendel counted $315$ round and yellow peas, $108$ round and green, $101$ wrinkled and yellow, $32$ wrinkled and green. His theory predicted $9:3:3:1$, and the distance is $0.47$ with three degrees: a splendid agreement. In $1936$ Ronald Fisher added up the distances of all Mendel's experiments and found about $42$ with $84$ degrees of freedom. Genuine data usually give a distance close to the number of degrees; an agreement this good happens less than once in ten thousand times. Perhaps an assistant knew what was expected, perhaps the experiments stopped when the sums came out right. The discussion has lasted ever since. Mendel's theory is right, and his numbers are slightly too good.
:::

## The proofs {#dimostrazione}

**Two categories.** With $n$ trials and declared shares $q$ and $1-q$, let $X$ be the count of the first. The second deviation is the opposite of the first, so

$$\chi^2=\frac{(X-nq)^2}{nq}+\frac{(X-nq)^2}{n(1-q)}=\frac{(X-nq)^2}{nq(1-q)}=Z^2,$$

the square of a standardised binomial. By the central limit theorem $Z$ is almost normal, and $Z^2$ has a chi-square law with one degree: two boxes, a single free deviation. $\square$

**The degrees of a table.** The deviations $O-E$ add up to zero in every row and in every column. Once those of $r-1$ rows and $c-1$ columns are chosen freely, the others are forced: $(r-1)(c-1)$ directions remain. For a $2\times2$ table one remains, and $\chi^2$ is the square of the difference between the two shares divided by its standard error, calculated with the common share. $\square$

## Worked examples {#esempi}

::: esempio Darwin's maize data
Darwin grew fifteen pairs of maize seedlings in the same pot: one born of crossing, one of self-fertilisation. The differences in height, in inches, have mean $2.62$ and standard deviation $4.72$; thirteen out of fifteen are positive. Does crossing give taller plants?

**The test.** They are pairs: Student on the differences. $t=\tfrac{2.62}{4.72/\sqrt{15}}\approx 2.15$ with $14$ degrees, $p\approx 0.050$.

**Only the signs.** If crossing were irrelevant every difference would be positive with probability $\tfrac12$. At least $13$ out of $15$, or at most $2$: $p=\tfrac{2\cdot 121}{32768}\approx 0.0074$.

**The reading.** The two tests give different weights to the two pairs in which the self-fertilised plant is much taller. The first feels them fully, the second counts two minus signs. Which to use is decided beforehand, thinking about how plausible far values are.
:::

::: esempio Paired data and independent data
Four situations: (a) blood pressure of twenty people before and after a treatment; (b) salaries of thirty technicians and forty clerks; (c) marks of two examiners on the same papers; (d) duration of batteries of two brands. Which test for each?

**Pairs.** (a) and (c): every number of the first group has a natural partner in the second.

**Groups.** (b) and (d): changing the order within a group changes nothing. Salaries are also very asymmetric, and it is better to switch to logarithms or to ranks.
:::

The program calculates the Titanic table and the fit of the peas.

```python Seen and expected
classes = {"first": (203, 122), "second": (118, 167),
          "third": (178, 528), "crew": (212, 673)}
columns = [sum(r[j] for r in classes.values()) for j in (0, 1)]
total = sum(columns)
distance = 0
for name, r in classes.items():
    expected = [sum(r) * c / total for c in columns]
    parts = [(o - e) ** 2 / e for o, e in zip(r, expected)]
    distance += sum(parts)
    print(f"{name:11} {r[0]:4} {expected[0]:6.1f} {parts[0]:6.1f}")
print("chi-square", f"{distance:.1f}")

peas = [315, 108, 101, 32]
expected = [q * sum(peas) / 16 for q in (9, 3, 3, 1)]
print("peas", expected, f"{sum((o - e) ** 2 / e for o, e in zip(peas, expected)):.2f}")
>>> uscita
first        203  105.0   91.5
second       118   92.1    7.3
third        178  228.1   11.0
crew         212  285.9   19.1
chi-square 190.4
peas [312.75, 104.25, 104.25, 34.75] 0.47
```

For each class we read the saved seen, those expected and the contribution of the box.

## Common mistakes {#errori}

::: errore Percentages in place of counts
The chi-square works on counts. With percentages in their place we pretend to have always a hundred observations, and the result loses meaning.
:::

::: errore Unit counted several times
Every unit must be in one box only. If twenty people taste both drinks, forty answers in the table violate independence: we work on the pairs.
:::

::: errore Cause inferred from a table
Third class also had more men, cabins farther from the decks and different rules. The test excludes chance; the explanations are compared with other data.
:::

## Exercises {#esercizi}

::: esercizio Goodness-of-fit test for a die [base]
In $60$ throws a die gives $12,8,10,14,6,10$. Calculate $\chi^2$ and compare it with $11.07$. Is the die suspicious?
>>> soluzione
**The expected.** Ten per face.
---
**The distance.** $\tfrac{4+4+0+16+16+0}{10}=4$, with five degrees: entirely ordinary.
:::

::: esercizio Choice of the appropriate test [base]
Which test for: (a) whether the day of the week affects the number of accidents, with seven counts; (b) whether the mean height of a sample is $175$; (c) smokers and non-smokers by age group; (d) the same exercise done with the right hand and with the left?
>>> soluzione
**The counts.** (a) Goodness of fit to equal shares, six degrees. (c) Chi-square of a table.
---
**The measurements.** (b) One-sample Student. (d) Student on the differences, because every person used both hands.
:::

::: esercizio Chi-squared test on two treatments [medio]
For the table $30,20$ and $18,32$ calculate the expected counts, $\chi^2$ and the $z$ statistic of the difference between the shares with common share $0.48$. Check that $z^2=\chi^2$.
>>> soluzione
**The expected.** $24$ and $26$ in both rows; every deviation is $6$.
---
**The distance.** $2\cdot\tfrac{36}{24}+2\cdot\tfrac{36}{26}\approx 5.77$, beyond $3.84$: $p\approx 0.016$.
---
**The difference.** $z=\tfrac{0.60-0.36}{\sqrt{0.48\cdot 0.52\cdot\frac2{50}}}=\tfrac{0.24}{0.0999}\approx 2.40$, and $2.40^2\approx 5.77$.
:::

::: esercizio Cramér's $V$ [medio]
For $2\times2$ tables we use $V=\sqrt{\tfrac{\chi^2}n}$. Calculate it for the two treatments, with a hundred and with a thousand patients. What does it measure? Why is it always better to give the shares beside $p$?
>>> soluzione
**The values.** $\sqrt{\tfrac{5.77}{100}}\approx 0.24$ and $\sqrt{\tfrac{57.7}{1000}}\approx 0.24$: equal.
---
**The meaning.** It measures the strength of the link, from $0$ to $1$, without the number of data.
---
**The shares.** $60\%$ against $36\%$ tells the doctor what is needed. $p$ only says how hard it is to blame chance.
:::

::: esercizio Fisher's exact test [avanzato]
In a tiny study $5$ treated out of $6$ and $1$ control out of $6$ recover. Calculate $\chi^2$ and then the exact two-sided $p$, as for twelve cups of tea. Why do the two results differ?
>>> soluzione
**The chi-square.** The expected are all $3$, the deviations $2$: $4\cdot\tfrac43\approx 5.33$, which would give $p\approx 0.021$.
---
**The exact one.** With six recovered in all, the choices are $924$; at least five among the treated: $36+1$. With the other tail $\tfrac{74}{924}\approx 0.080$.
---
**The reason.** The distance can take only four different values, and the smooth curve of the chi-square is a very bad approximation. With expected counts under $5$ we count exactly.
:::

## Did you get it? {#domande}

::: domanda Nearly zero chi-squared statistic
A table with four degrees of freedom gives $\chi^2=0.02$. What does it suggest?
(x) An agreement almost too good, to be checked. | Chance usually produces distances close to four.
( ) That rows and columns are certainly independent. | Independence is compatible; certainty is missing.
( ) That there is a sign error. | The statistic is a sum of squares.
:::

::: domanda Computation of an expected frequency
In a table one row has total $80$, one column $30$, and the grand total is $240$. How many are expected in the common box?
( ) $55$ | It is the mean of the two totals, meaningless here.
(x) $10$ | $\tfrac{80\cdot 30}{240}$: the row is a third of the total, and a third of $30$ is $10$.
( ) $30$ | It would be if the whole column were in that row.
:::

::: domanda Before-and-after measurements
Forty people are weighed before and after a month of walking. A colleague uses the test for two separate groups. What happens?
(x) He probably loses the effect, covered by the variety of weights between people. | Within each person that variety cancels out.
( ) He gets the same result, because the means are the same. | The difference is equal, the standard error is different.
( ) He gets too many false alarms. | Usually the opposite happens: the standard error is overestimated.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- First the question and the type of data, then the test: measurements, pairs, counts, ranks.
- The chi-square adds the squared deviations between seen and expected, divided by the expected.
- The distance grows with the data; the strength of the link is read in the shares.
- With small expected counts we use the exact calculation.
:::

**Before this lesson**: [Type I and type II errors](unit:test-di-ipotesi-2).

**After this lesson**: [Multiple comparisons](unit:test-di-ipotesi-4).

**Further reading**: R. A. Fisher, “Has Mendel's Work Been Rediscovered?”, *Annals of Science*, 1936; R. J. M. Dawson, “The ‘Unusual Episode’ Data Revisited”, *Journal of Statistics Education*, 1995.
