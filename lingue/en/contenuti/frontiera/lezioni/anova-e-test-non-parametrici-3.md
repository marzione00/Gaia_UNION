---
unit: anova-e-test-non-parametrici-3
titolo: Comparisons, blocks, interactions
sottotitolo: After the first F: which groups, equal in what, and when effects add up
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Two-factor experiment
Sixty guinea pigs receive vitamin C, as orange juice or as pure vitamin, at three doses. At the end the length of the cells that make the teeth grow is measured. Is the juice better than the pure vitamin? At the low doses by over five units, at the high dose by nothing. The question “is it better?” has two different answers. How does an analysis notice?
:::

An experiment with two factors answers three questions together: the effect of the first, the effect of the second, and whether one changes with the other. This lesson shows how to ask questions more precise than the simple “there is a difference”, and how to arrange the trials so that the answers are clean.

## The idea in words {#idea}

::: idea Comparing at home
Three flours are to be tried in four ovens, and every oven bakes in its own way. If each flour ended up in different ovens, the difference between ovens would cover that between flours. If each oven tries all three, the comparison takes place within each oven and its hand disappears from the calculation. The oven is a **block**.
:::

::: idea When two effects talk to each other
Salt improves the soup, lemon improves the soup. Together they may give the sum of the two improvements, or spoil it. If the effect of one factor depends on the level of the other there is an **interaction**, and speaking of the effect of salt in general becomes imprecise.
:::

The image has two limits.

- In the soup there is a single taste. The interaction depends on the scale: effects that multiply talk to each other on the values and stop doing so on the logarithms.
- An oven can be chosen. Many blocks are imposed: the day, the batch, the person.

## The guided experiment {#esperimento}

::: previsione Interaction plot
The mean growth is drawn against the dose, one broken line for the juice and one for the pure vitamin. What does the drawing look like if the two factors are independent in their effects?
( ) The two broken lines cross.
(x) The two broken lines are parallel.
( ) The two broken lines coincide.
( ) One of the two is horizontal.
>>> esito
Parallel: going from the juice to the vitamin takes away the same quantity at every dose. The two real broken lines start $5.3$ apart, stay $5.9$ apart and touch at the highest dose. The analysis gives the interaction $F=4.1$ and $p=0.022$: the lack of parallelism is hard to attribute to chance.
:::

::: laboratorio varianza
{"vista":"fattori","righe":["orange juice","pure vitamin"],"colonne":["0.5 mg","1 mg","2 mg"],"fattori":["the substance","the dose"],"C":[[[15.2,21.5,17.6,9.7,14.5,10,8.2,9.4,16.5,9.7],[19.7,23.3,23.6,26.4,20,25.2,25.8,21.2,14.5,27.3],[25.5,26.4,22.4,24.5,24.8,30.9,26.4,27.3,29.4,23]],[[4.2,11.5,7.3,5.8,6.4,10,11.2,11.2,5.2,7],[16.5,16.5,15.2,17.3,22.5,17.3,13.6,14.5,18.8,15.5],[23.6,18.5,33.9,25.5,26.4,32.5,26.7,21.5,23.3,29.5]]],"sposta":0}
---
Move the last box down until the broken lines become parallel: what does the $F$ of the interaction do? Then swap the two factors between axis and lines. Which of the two drawings tells the story better?
:::

## The formalism {#formalismo}

**The comparisons after the analysis.** For two groups with $n$ data each the standard error of the difference uses the common variance: $\sqrt{\tfrac{2\,QM_d}n}$, with the degrees of all the groups. The $p$-values of the pairs are corrected, for example with Holm's rule.

::: definizione Block design
In every block all the treatments appear, in an order drawn by lot. The model is $y_{ij}=\mu+\alpha_j+\beta_i+\varepsilon_{ij}$, with $\alpha_j$ the effect of the treatment and $\beta_i$ that of the block. The spread due to the blocks is removed from the rest.
:::

::: definizione Two-factor model
With $a$ levels of the first, $b$ of the second and $n$ data in each box, $y_{ijl}=\mu+\alpha_i+\beta_j+\gamma_{ij}+\varepsilon_{ijl}$. The **interaction** $\gamma_{ij}$ is what remains of a box after the sum of the two effects: $\bar y_{ij}-\bar y_{i\cdot}-\bar y_{\cdot j}+\bar y$. It has $(a-1)(b-1)$ degrees.
:::

::: lettura Two broken lines that meet
{"w":430,"h":242,"items":[{"t":"line","p":[44,192,400,192],"c":"muted","w":1.6},{"t":"line","p":[44,24,44,192],"c":"muted","w":1.6},{"t":"poly","pts":[[86,137.4],[206,71.1],[326,47.6]],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[86,137.4,5.5],"c":"force","parte":"a"},{"t":"circle","p":[206,71.1,5.5],"c":"force","parte":"a"},{"t":"circle","p":[326,47.6,5.5],"c":"force","parte":"a"},{"t":"poly","pts":[[86,174.1],[206,112.6],[326,47.0]],"c":"force2","w":3,"parte":"v"},{"t":"circle","p":[86,174.1,5.5],"c":"force2","parte":"v"},{"t":"circle","p":[206,112.6,5.5],"c":"force2","parte":"v"},{"t":"circle","p":[326,47.0,5.5],"c":"force2","parte":"v"},{"t":"line","p":[86,145.4,86,166.1],"c":"force3","w":2.2,"dash":true,"parte":"d"},{"t":"line","p":[206,79.1,206,104.6],"c":"force3","w":2.2,"dash":true,"parte":"d"},{"t":"text","p":[78,160],"s":"5.3","size":15,"c":"force3","a":"end","parte":"d"},{"t":"text","p":[199,100],"s":"5.9","size":15,"c":"force3","a":"end","parte":"d"},{"t":"text","p":[340,66],"s":"−0.1","size":15,"c":"force3","a":"start","parte":"d"},{"t":"text","p":[140,74],"s":"orange","size":15,"c":"force","a":"end","parte":"a"},{"t":"text","p":[270,128],"s":"pure vitamin","size":15,"c":"force2","a":"start","parte":"v"},{"t":"text","p":[86,211],"s":"0.5","size":14,"c":"muted"},{"t":"text","p":[206,211],"s":"1","size":14,"c":"muted"},{"t":"text","p":[326,211],"s":"2","size":14,"c":"muted"},{"t":"text","p":[220,232],"s":"dose, milligrams per day","size":14,"c":"muted"},{"t":"text","p":[50,20],"s":"length","size":14,"c":"muted","a":"start"}]}
---
$$\parte{a}{\bar y_{1j}}-\parte{v}{\bar y_{2j}}=\parte{d}{5.3},\ \parte{d}{5.9},\ \parte{d}{-0.1}$$

[a] $\bar y_{1j}$ : the means with the orange juice: $13.2;\ 22.7;\ 26.1$
[v] $\bar y_{2j}$ : the means with the pure vitamin: $8.0;\ 16.8;\ 26.1$
[d] $\text{distance}$ : the effect of the substance at every dose; if it were always the same there would be no interaction
:::

| Source | Sum | Degrees | $F$ | $p$ |
|---|---|---|---|---|
| substance | $205.4$ | $1$ | $15.6$ | $0.0002$ |
| dose | $2426.4$ | $2$ | $92.0$ | tiny |
| interaction | $108.3$ | $2$ | $4.1$ | $0.022$ |
| rest | $712.1$ | $54$ | | |

**The order of reading.** We look at the interaction first. If it is there, the main effects are means of different things, and we tell the effects at every level: the juice pays up to one milligram, beyond that it makes no difference.

::: approfondimento Factorial designs
The old rule of the laboratory said to change only one thing at a time. In $1926$ Fisher overturned it: nature, he wrote, answers a well-built questionnaire better than an isolated question, and often refuses to answer one until another is asked. Trying all the combinations of the factors together has two advantages. Every observation serves to estimate all the effects, so fewer are wasted. And only in this way are the interactions seen, which those who change one thing at a time usually meet later, in production or on the ward.
:::

## The proofs {#dimostrazione}

**The decomposition with blocks.** With one datum for every pair we write

$$y_{ij}-\bar y=(\bar y_{\cdot j}-\bar y)+(\bar y_{i\cdot}-\bar y)+(y_{ij}-\bar y_{\cdot j}-\bar y_{i\cdot}+\bar y).$$

The three terms, seen as vectors, are perpendicular: the first depends only on $j$ and has sum zero over $j$, the second only on $i$ and has sum zero over $i$, the third has sum zero over every row and every column. The squares therefore add up, and the number of degrees is $(k-1)+(b-1)+(k-1)(b-1)=kb-1$. $\square$

**What a block gains.** The rest without blocks contains $\operatorname{Var}(\beta)+\sigma^2$, with the blocks only $\sigma^2$. We lose $b-1$ degrees and gain a factor $1+\tfrac{\operatorname{Var}(\beta)}{\sigma^2}$ in precision. With two treatments the calculation is that of [pairs](unit:intervalli-di-confidenza-3). $\square$

## Worked examples {#esempi}

::: esempio Pairwise comparisons with Holm's correction
For the three groups of plants $QM_d=0.389$ with $27$ degrees and ten plants per group. Compare the pairs with Holm's correction.

**The error.** $\sqrt{\tfrac{2\cdot 0.389}{10}}\approx 0.279$ for every pair.

**The p-values.** Treatments $1$ and $2$: difference $0.865$, $p=0.0045$. Control and $2$: $0.494$, $p=0.088$. Control and $1$: $0.371$, $p=0.194$.

**The correction.** $3\cdot 0.0045=0.013$; $2\cdot 0.088=0.175$; $0.194$.

**The reading.** The two treatments differ from each other. That either differs from the control remains to be proven: a situation only apparently strange, because the control lies in the middle.
:::

::: esempio Analysis of a block design
Height of the bread in centimetres, constructed data. Oven $1$: $9.1;\ 10.2;\ 11.0$. Oven $2$: $7.3;\ 8.1;\ 9.3$. Oven $3$: $11.8;\ 12.6;\ 13.9$. Oven $4$: $8.2;\ 9.6;\ 10.1$. Does the flour matter?

**Ignoring the ovens.** Flours $7.8$ with $2$ degrees, rest $33.9$ with $9$: $F\approx 1.0$. No clue.

**With the ovens.** $33.7$ due to the ovens leaves the rest; $0.23$ remains with $6$ degrees: $F\approx 102.5$.

**The reading.** In every oven the order of the flours is the same. An analysis that ignores it sees only different ovens.
:::

The program repeats the two calculations.

```python With the ovens and without
T = [[9.1, 10.2, 11.0], [7.3, 8.1, 9.3], [11.8, 12.6, 13.9], [8.2, 9.6, 10.1]]
b, k = len(T), len(T[0])
m = sum(map(sum, T)) / (b * k)
flours = b * sum((sum(r[j] for r in T) / b - m) ** 2 for j in range(k))
ovens = k * sum((sum(r) / k - m) ** 2 for r in T)
total = sum((y - m) ** 2 for r in T for y in r)

without = total - flours
left = without - ovens
print(f"{flours:.2f} {ovens:.2f} {left:.2f}")
print("without the ovens", f"F = {flours / (k - 1) / (without / (b * k - k)):.1f}")
print("with the ovens", f"F = {flours / (k - 1) / (left / ((k - 1) * (b - 1))):.1f}")
>>> uscita
7.80 33.71 0.23
without the ovens F = 1.0
with the ovens F = 102.5
```

## Common mistakes {#errori}

::: errore Mean effect in the presence of interaction
“The juice gives on average $3.7$ units more.” It is the mean of $5.3$, $5.9$ and $-0.1$, and no guinea pig has seen it. We describe the effect at every dose.
:::

::: errore Interaction inferred from separate tests
“In females the effect is significant, in males it is not, so it depends on the sex.” The two effects may be almost equal, with $p$ on either side of the threshold. The interaction must be measured directly, with its own error.
:::

::: errore Blocks omitted from the analysis
If the trials were organised by day, the day goes into the table. Leaving it out inflates the rest and throws away the effort made to organise them.
:::

## Exercises {#esercizi}

::: esercizio Recognition of an interaction [base]
Two tables of means, with fertiliser in rows and irrigation in columns. A: $10,14$ and $12,16$. B: $10,14$ and $12,20$. Calculate in both the interaction as the difference between the two row differences.
>>> soluzione
**A.** $(16-12)-(14-10)=0$: the effects add up, $4$ for the water and $2$ for the fertiliser.
---
**B.** $(20-12)-(14-10)=4$: with the fertiliser the water yields twice as much.
:::

::: esercizio Number of comparisons and thresholds [base]
With four groups how many pairs are compared? What thresholds does Holm use for the smallest and for the second $p$-value, with $\alpha=0.05$? If only the comparison of three treatments with the control matters, what changes?
>>> soluzione
**The pairs.** Six. The thresholds: $\tfrac{0.05}6\approx 0.0083$ and $\tfrac{0.05}5=0.010$.
---
**The control.** The comparisons are three, decided beforehand: we start from $0.0167$. Asking less makes the answers easier.
:::

::: esercizio Two-way analysis-of-variance table [medio]
Boxes with three data each: $8,10,12$; $11,13,15$ in the first row, $9,11,13$; $20,22,24$ in the second. Calculate the means, the sums for rows, columns, interaction and rest, and the three ratios $F$.
>>> soluzione
**The means.** Boxes $10,13,11,22$; rows $11.5$ and $16.5$; columns $10.5$ and $17.5$; overall $14$.
---
**The effects.** Rows: $12\cdot 2.5^2=75$. Columns: $12\cdot 3.5^2=147$. Interaction: every box is $2$ away from the sum of the effects, $12\cdot 4=48$.
---
**The rest.** $4\cdot 8=32$ with $8$ degrees: $4$.
---
**The ratios.** $18.75$; $36.75$; $12$. All beyond the threshold $5.32$. The effect of the rows comes almost entirely from the second column: $1$ in the first, $9$ in the second.
:::

::: esercizio Efficiency of blocking [medio]
In the example of the bread the mean square of the rest is $0.038$ with the blocks and $3.77$ without. How many bakes per flour would be needed, without blocks, for the same precision as four ovens?
>>> soluzione
**The precision.** The error of a mean is $\sqrt{\tfrac{QM}n}$: we need $\tfrac{3.77}n=\tfrac{0.038}4$.
---
**The number.** $n\approx 397$. The data are constructed to be extreme, and the principle is this: organising well replaces hundreds of trials.
:::

::: esercizio Linear contrasts [avanzato]
A **contrast** is $L=\sum c_i\bar y_i$ with $\sum c_i=0$. Find its variance with $n$ data per group. For the plants calculate the contrast between the control, $5.03$, and the mean of the two treatments, $4.66$ and $5.53$, with its $t$. What do you conclude?
>>> soluzione
**The variance.** $\tfrac{\sigma^2}n\sum c_i^2$, because the means are independent.
---
**The contrast.** $c=(1,-\tfrac12,-\tfrac12)$: $L=5.03-5.09=-0.06$. The error is $\sqrt{0.389\cdot\tfrac{1.5}{10}}\approx 0.24$, and $t\approx -0.25$.
---
**The conclusion.** “Treating”, on average, leaves things as they are, because the two treatments push in opposite directions. The first $F$ signalled a difference that this question does not see, and a different question does.
:::

## Did you get it? {#domande}

::: domanda Interaction with opposite effects
A drug lowers the blood pressure of the young and raises that of the elderly, by the same amount. What does the table show?
( ) Nothing: the effects cancel. | They cancel in the mean, and the interaction keeps them.
( ) A strong effect of the drug. | On average over the two groups the effect is zero.
(x) No main effect of the drug and a strong interaction. | Whoever looked only at the mean would call it useless.
:::

::: domanda Advantage of blocks
What advantage comes from trying every treatment on every working day?
( ) It doubles the data. | The number stays the same; their arrangement changes.
( ) It allows us to do without the draw. | The order within the day must be drawn by lot anyway.
(x) The differences between days leave the rest, and the comparison between treatments becomes more precise. | The day affects all of them equally.
:::

::: domanda Recommendation conditional on the dose
In the experiment on the teeth, what can be recommended?
( ) Always the juice: its mean effect is significant. | At the high dose the difference is nil.
( ) Either substance: the effects compensate. | At the low doses the difference is over five units.
(x) The juice for doses up to one milligram; beyond that, whichever costs less. | The interaction says where the choice matters.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- After $F$ we compare the pairs with the common variance and corrected $p$-values.
- A block removes a known source of variety from the noise.
- Two factors together give three answers; the interaction is read first.
- Parallel broken lines: the effects add up. Otherwise we tell every level.
:::

**Before this lesson**: [The analysis of variance table and the F distribution](unit:anova-e-test-non-parametrici-2); [Multiple comparisons](unit:test-di-ipotesi-4).

**After this lesson**: [Rank-based tests](unit:anova-e-test-non-parametrici-4).

**Further reading**: R. A. Fisher, “The Arrangement of Field Experiments”, *Journal of the Ministry of Agriculture*, 1926; G. E. P. Box, J. S. Hunter and W. G. Hunter, *Statistics for Experimenters*, chapters 4 and 5. The data on the teeth come from C. I. Bliss, 1952.
