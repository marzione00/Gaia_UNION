---
unit: statistica-descrittiva-4
titolo: Graphical representation of data
sottotitolo: Axes, areas, rates and fair comparisons
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Extreme rates in small municipalities
A newspaper publishes the ranking of the towns with the highest frequency of a rare disease. At the top there are ten tiny mountain villages, and the article wonders what is in their water. A reader scrolls the ranking backwards: the ten healthiest towns are tiny mountain villages too. The numbers are all correct. What is the ranking really showing?
:::

A chart is a claim. It chooses what to compare, on which scale, with which reference, and whoever looks usually accepts those choices without seeing them. This lesson collects the questions to ask a drawing before believing it, and the rules for making an honest one.

## The idea in words {#idea}

::: idea Compared with what?
A number alone is mute. “Three hundred accidents” means little as long as we ignore how many vehicles pass, how many there were the year before, how many happen elsewhere. Reading a chart means looking for three things: the **denominator**, that is, relative to what we measure; the **reference**, that is, where the scale starts; the **uncertainty**, that is, how much the number would change by chance.
:::

A chart is like testimony in court. The witness can say only true things and leave a false impression, by keeping quiet about a circumstance. Cross-examination looks for the circumstance left out.

The analogy has two limits.

- A reticent witness usually knows it. Many deceptive charts come from the settings of a program, in perfect good faith.
- In court one side speaks at a time. In front of a chart, cross-examination is up to the reader.

## The guided experiment {#esperimento}

::: previsione Anscombe's quartet
Four groups of eleven pairs $(x,y)$ have the same mean of $x$ and of $y$, the same standard deviations, the same correlation and the same least squares line, up to the second digit. How much do the four drawings resemble one another?
( ) They are almost identical.
( ) They differ by a few points moved slightly.
(x) They can be completely different.
( ) It is impossible for the groups to be different with all those numbers equal.
>>> esito
Seven numbers fix seven conditions, and eleven pairs contain twenty-two free numbers: a great deal of room remains. One group is a cloud around a line, one is a parabola, one is a perfect line with one wrong point, the last is a column with a single far point that decides everything.
:::

::: laboratorio dati
{"vista":"misure","visibile":false,"x":[2,21],"y":[2,14],"scelte":[{"nome":"First group","coppie":[[10,8.04],[8,6.95],[13,7.58],[9,8.81],[11,8.33],[14,9.96],[6,7.24],[4,4.26],[12,10.84],[7,4.82],[5,5.68]]},{"nome":"Second group","coppie":[[10,9.14],[8,8.14],[13,8.74],[9,8.77],[11,9.26],[14,8.1],[6,6.13],[4,3.1],[12,9.13],[7,7.26],[5,4.74]]},{"nome":"Third group","coppie":[[10,7.46],[8,6.77],[13,12.74],[9,7.11],[11,7.81],[14,8.84],[6,6.08],[4,5.39],[12,8.15],[7,6.42],[5,5.73]]},{"nome":"Fourth group","coppie":[[8,6.58],[8,5.76],[8,7.71],[8,8.84],[8,8.47],[8,7.04],[8,5.25],[19,12.5],[8,5.56],[8,7.91],[8,6.89]]}]}
---
The drawing is off. Go from one group to another reading only the numbers. Then turn it on and go through again. In the third group touch the highest point to remove it: what does the correlation become? And removing the far point of the fourth?
:::

The numbers are the same and the drawings tell four stories. In the third group, with one point removed, the correlation becomes $1$ and the slope falls from $0.5$ to $0.35$. In the fourth, with the far point removed, the line ceases to exist. The four groups were built by Francis Anscombe in $1973$ against the idea that “numerical calculations are exact, but graphs are rough”.

## The formalism {#formalismo}

::: definizione Lie factor
For a drawing that compares two values we define, following Edward Tufte, the ratio

$$\text{exaggeration}=\frac{\text{relative change in the drawing}}{\text{relative change in the data}}.$$

A faithful drawing has a value close to $1$.
:::

::: lettura The same comparison with two axes
{"w":430,"h":202,"items":[{"t":"rect","vuoto":true,"p":[56,54.53846153846153,44,113.46153846153847],"c":"force","parte":"z"},{"t":"text","p":[78,46.53846153846153],"s":"100","size":15,"c":"force","parte":"z"},{"t":"text","p":[78,188],"s":"A","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[122,51.13461538461539,44,116.86538461538461],"c":"force","parte":"z"},{"t":"text","p":[144,43.13461538461539],"s":"103","size":15,"c":"force","parte":"z"},{"t":"text","p":[144,188],"s":"B","size":15,"c":"muted"},{"t":"line","p":[30,168,188,168],"c":"muted","w":1.6},{"t":"line","p":[30,168,30,34],"c":"muted","w":1.6},{"t":"text","p":[110,16],"s":"axis from 0","size":15.5,"c":"force","parte":"z"},{"t":"text","p":[25,172],"s":"0","size":13.5,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[276,102.44444444444444,44,65.55555555555556],"c":"force2","parte":"t"},{"t":"text","p":[298,94.44444444444444],"s":"100","size":15,"c":"force2","parte":"t"},{"t":"text","p":[298,188],"s":"A","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[342,63.111111111111114,44,104.88888888888889],"c":"force2","parte":"t"},{"t":"text","p":[364,55.111111111111114],"s":"103","size":15,"c":"force2","parte":"t"},{"t":"text","p":[364,188],"s":"B","size":15,"c":"muted"},{"t":"line","p":[250,168,408,168],"c":"muted","w":1.6},{"t":"line","p":[250,168,250,34],"c":"muted","w":1.6},{"t":"text","p":[330,16],"s":"axis from 95","size":15.5,"c":"force2","parte":"t"},{"t":"text","p":[245,172],"s":"95","size":13.5,"c":"muted","a":"end"}]}
---
$$\frac{103-100}{100}=3\%\qquad\parte{z}{\frac{103}{100}-1=3\%}\qquad\parte{t}{\frac{103-95}{100-95}-1=60\%}$$

[z] $\text{axis from }0$ : the heights of the bars are to each other as the values: exaggeration $1$
[t] $\text{axis from }95$ : bar B is $60\%$ taller for a difference of $3\%$: exaggeration $20$
:::

Bars are read by length, so their axis starts from zero. A line is read by slope and position, and may use an axis that starts elsewhere: a fever going from $36.5$ to $39$ degrees drawn from zero would look flat. In both cases the axis must be written clearly.

::: legge Areas and volumes
If a figure grows in height and width by a factor $k$, the area grows by $k^2$; a solid drawn in perspective suggests $k^3$. To represent twice a quantity with a circle we multiply the radius by $\sqrt2$.
:::

::: definizione Rate and index
A **rate** is a count divided by the exposure, that is, by how many occasions there were: inhabitants, kilometres, hours. An **index** is the ratio to a reference year multiplied by $100$. A **price index** weights each good by the initial expenditure: $I=100\,\dfrac{\sum_ip_i'\,q_i}{\sum_ip_i\,q_i}$, where $q_i$ are the quantities of the initial basket.
:::

The rates of small populations fluctuate a lot. With probability $p$ and $n$ inhabitants, the observed rate has standard deviation $\sqrt{\tfrac{p(1-p)}n}$: a hundred times fewer inhabitants, ten times more fluctuation. This is why both ends of a ranking belong to the small ones.

| Question to ask | What is often discovered |
|---|---|
| Where does the axis start? | a tiny difference blown up |
| Count or rate? | the most populous places at the top of everything |
| How many cases are behind it? | percentages calculated on five people |
| Why does it start in that year? | a starting point chosen with care |
| What is missing? | the groups that tell the opposite |

::: approfondimento Florence Nightingale's diagram
During the Crimean War Florence Nightingale collected the causes of death in the British military hospitals. In $1858$ she published them in a diagram of wedges, one per month, with area proportional to the deaths. The wedge of preventable diseases covered almost everything; that of wounds was a strip. The drawing, sent to ministers and generals, supported a sanitary reform, and the reform came. In the same year Nightingale was the first woman admitted to the statistical society of London. An honest chart can also be a powerful argument.
:::

## The proofs {#dimostrazione}

**The exaggeration of a cut axis.** Two values $a<b$ are drawn with bars starting from $t<a$. The heights are proportional to $a-t$ and $b-t$, so the relative change in the drawing is $\tfrac{b-a}{a-t}$ and that in the data is $\tfrac{b-a}a$. The ratio is $\tfrac a{a-t}$: it depends only on where we cut. With $a=100$ and $t=95$ it gives $20$, and it grows without limit as $t$ approaches $a$. $\square$

**A price index is a weighted mean.** Let $w_i=\tfrac{p_iq_i}{\sum_jp_jq_j}$ be the initial expenditure share of good $i$. Then

$$\frac{\sum_ip_i'q_i}{\sum_ip_iq_i}=\sum_iw_i\,\frac{p_i'}{p_i}.$$

Every family with different expenditure shares therefore has a different inflation from the same rise in prices. $\square$

## Worked examples {#esempi}

::: esempio Counts and rates
City A had $900$ thefts with $600\,000$ inhabitants, city B $200$ with $80\,000$. Where is there more theft?

**The counts.** A has more than four times as many.

**The rates.** A: $\tfrac{900}{600\,000}=1.5$ per thousand inhabitants. B: $\tfrac{200}{80\,000}=2.5$ per thousand.

**The reading.** The denominator reverses the comparison. It remains to ask whether it is the right one: a tourist city has many more people than its inhabitants.
:::

::: esempio Price index of a basket
A family spends $600$ euros on rent, $300$ on food and $100$ on transport. In a year rent rises by $2\%$, food by $10\%$, transport by $5\%$. What is its inflation? And for someone who owns their home, with the other two items unchanged?

**With rent.** $0.6\cdot 2+0.3\cdot 10+0.1\cdot 5=4.7\%$.

**Without rent.** The shares become $0.75$ and $0.25$: $0.75\cdot 10+0.25\cdot 5=8.75\%$.

**The simple mean.** $\tfrac{2+10+5}3\approx 5.7\%$ describes neither of the two.
:::

The program builds four hundred towns with the same risk, one per cent, and looks at who ends up at the extremes of the ranking.

```python A ranking made by chance
import random

random.seed(4)
towns = []
for _ in range(400):
    people = random.choice([500, 2000, 10000])
    cases = sum(random.random() < 0.01 for _ in range(people))
    towns.append((1000 * cases / people, people))
towns.sort()
for name, group in (("healthiest", towns[:20]), ("sickest", towns[-20:])):
    rates = [t for t, _ in group]
    small = sum(n == 500 for _, n in group)
    print(name, min(rates), max(rates), small)
>>> uscita
healthiest 2.0 5.0 19
sickest 14.5 20.0 15
```

The columns are the lowest and highest rate of the group, per thousand inhabitants, and how many of the twenty towns have five hundred: nineteen among the healthiest and fifteen among the sickest. All the others have two thousand, and there is no trace at the extremes of towns of ten thousand. The true risk is ten per thousand everywhere, and the water is innocent.

## Common mistakes {#errori}

::: errore Double vertical axis
With two scales chosen at will, any two curves can be made to overlap. To compare trends we start both from $100$ in the same year, or we draw them in two panels.
:::

::: errore Percentage points confused with percentages
A rate that goes from $4\%$ to $5\%$ grows by one percentage point and by $25\%$. Both sentences are correct, and whoever chooses one also chooses the effect.
:::

::: errore Relative risk without a baseline
“Doubles the risk” can mean from one to two in a million, or from one to two in ten. Beside every ratio both values are needed.
:::

## Exercises {#esercizi}

::: esercizio Lie factor of a chart [base]
Two bars represent $48$ and $52$, with the axis starting from $44$. What is the exaggeration?
>>> soluzione
**In the data.** $\tfrac{52-48}{48}\approx 8.3\%$.
---
**In the drawing.** The heights are $4$ and $8$: a change of $100\%$.
---
**The ratio.** $12$, as the formula $\tfrac a{a-t}=\tfrac{48}4$ says.
:::

::: esercizio Areas and volumes in an infographic [base]
An infographic represents a tripled consumption with a coin of triple diameter. By how much does the area grow? Which diameter would be correct?
>>> soluzione
**The area.** $3^2=9$ times.
---
**The right diameter.** $\sqrt3\approx 1.73$ times the starting one.
:::

::: esercizio Choice of the denominator of a risk [medio]
A means X has $2$ serious accidents per billion kilometres and travels on average $1000$ kilometres per trip. A means Y has $6$ per billion kilometres and travels $10$ kilometres per trip. Compare the risk per kilometre and per trip.
>>> soluzione
**Per kilometre.** X is three times safer.
---
**Per trip.** X: $2\cdot 10^{-9}\cdot 1000=2\cdot 10^{-6}$. Y: $6\cdot 10^{-9}\cdot 10=6\cdot 10^{-8}$. Y is about thirty-three times safer.
---
**The choice.** For the same journey the kilometre matters. To decide how many times to leave the house the trip matters. The denominator depends on the question.
:::

::: esercizio Dependence of the index on the base [medio]
The prices of two products are $P=(10,20)$ in the first year and $(20,20)$ in the second. Calculate the simple mean of the indices with the first year as base, then with the second as base. Which paradox appears?
>>> soluzione
**First year as base.** The indices of the second are $200$ and $100$, mean $150$: prices would have risen by $50\%$.
---
**Second as base.** The indices of the first are $50$ and $100$, mean $75$: from the first to the second prices would have risen by $\tfrac{100}{75}$, that is by $33\%$.
---
**The reason.** The arithmetic mean of ratios depends on the base. The geometric one gives $\sqrt2$ in one direction and $\tfrac1{\sqrt2}$ in the other, consistent with each other.
:::

::: esercizio Correction of rates in small municipalities [avanzato]
A town of $n=500$ inhabitants has $10$ cases of a disease that in the country affects $1\%$. How many standard deviations is it from the expected value? With four hundred equal towns, how many do you expect that far by chance, using the Poisson law, for which $P(X\ge 10)\approx 0.032$ with mean $5$?
>>> soluzione
**The distance.** Expected $5$, standard deviation $\sqrt{500\cdot 0.01\cdot 0.99}\approx 2.22$: $z\approx 2.25$.
---
**The expected towns.** $400\cdot 0.032\approx 13$ towns with at least ten cases, twice the national average, without any local cause.
---
**A better drawing.** We put the number of inhabitants on the horizontal axis and the rate on the vertical one, with the two curves $p\pm 2\sqrt{\tfrac{p(1-p)}n}$: the fan narrows to the right, and the towns outside the fan deserve attention.
---
**Another way.** We can move each rate towards the national average, the more so the smaller the town. It is the idea that the station on estimation will call shrinkage.
:::

## Did you get it? {#domande}

::: domanda Truncated axis in a bar chart
A bar chart compares two departments with $92$ and $96$ good pieces out of a hundred, with the axis from $90$ to $100$. What does a hurried viewer see?
( ) A difference of about four per cent. | It is the true difference, which the cut in the axis hides.
( ) Two equal departments. | The cut in the axis enlarges the difference.
(x) One department that produces three times as much as the other. | The bars are $2$ and $6$ high, and the eye compares heights.
:::

::: domanda Rankings and group sizes
In a ranking of a thousand schools by average mark, the top twenty are almost all small. Which explanation should be checked first?
( ) Large schools have weaker students. | The large ones lie in the middle of the ranking, in both directions.
(x) The averages of few students fluctuate more. | Then small ones abound at the bottom of the ranking too.
( ) Small schools teach better. | If so, there would be few of them among the last twenty: this must be checked.
:::

::: domanda Missing absolute risk
“With the new drug heart attacks fall by $30\%$.” What is needed to understand how much it matters?
( ) A chart with the axis starting from zero. | It helps to see the comparison, provided we already have the two values.
( ) The name of the company. | It may suggest caution, and leaves the size of the effect unknown.
(x) How many heart attacks there are without the drug. | From $10$ to $7$ in a hundred and from $10$ to $7$ in a million are both a fall of $30\%$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Before the summaries we look at the data: equal numbers can hide opposite shapes.
- Bars start from zero; an area grows with the square of the sides.
- A count becomes a comparison when it is divided by the right denominator.
- At the extremes of a ranking of rates lie the small groups, even when the risk is the same for all.
:::

**Before this lesson**: [Histograms and density estimation](unit:statistica-descrittiva-3); [Correlation, causation, confounding](unit:variabili-congiunte-4).

**After this lesson**: [Estimators and mean squared error](unit:stima-1).

**Further reading**: E. R. Tufte, *The Visual Display of Quantitative Information*; F. J. Anscombe, “Graphs in Statistical Analysis”, *The American Statistician*, 1973; H. Wainer, “The Most Dangerous Equation”, *American Scientist*, 2007.
