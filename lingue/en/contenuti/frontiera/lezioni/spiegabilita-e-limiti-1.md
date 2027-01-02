---
unit: spiegabilita-e-limiti-1
titolo: Variable importance and explanations
sottotitolo: Questioning a model that nobody can read
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Justification of an automatic refusal
A bank refuses you a loan. You ask why. The clerk looks at the screen: it says “risk 0.71”. The program that produced that number has three hundred trees, or three million weights, and none of its authors could say why precisely to you. What can you demand to know?
:::

The question has more than one answer, because “why” means different things: what the model relies on in general, what counted in **my** case, what I should change to get a yes.

## The idea in words {#idea}

::: idea The cook who will not give the recipe
A cook makes an excellent soup and keeps the recipe secret. We can discover how much each ingredient counts even without reading it: it is enough to replace it with one taken at random from the pantry, leave everything else as it was, and taste. If the soup stays good, that ingredient counted little. If it becomes inedible, it counted a lot.
:::

It is the method of this lesson: we disturb one input at a time and see how much the answers get worse. It works with any model, because we question it from outside.

The analogy has two limits.

- If the soup contains salt and soy sauce, removing one or the other changes little. Both look useless, and removing them together ruins everything.
- The tasting says what counts **for the soup**. An importance says what counts for the model, and the world may work in another way.

## The guided experiment {#esperimento}

A forest of sixty trees recognises the grape variety of a wine from three chemical measurements. Out of $60$ wines never seen it guesses $58$.

::: laboratorio lente
{"vista":"importa"}
---
Each bar says by how much the share of right answers falls when that measurement is shuffled among the wines. Which counts most? Then add other measurements and watch the bars of the first ones.
:::

::: previsione Redundant variables and importance
With three measurements, shuffling the flavanoids costs $22$ points. We train a new forest adding total phenols and absorbance, which say almost the same thing. How much does shuffling the flavanoids cost now?
( ) Still about $22$: the chemistry of the wine is the same.
(x) Less than $5$.
( ) More than $30$.
( ) Exactly a third of before.
>>> esito
$4.6$ points, and even less for the other two. If one is disturbed, the twins replace it. Shuffling **all three together** costs $29.7$: the information counts a great deal, and it is repeated.
:::

::: laboratorio lente
{"vista":"importa","misure":[6,5,11,9,12]}
---
Switch on the shuffling of the twin measurements and compare. What would you have concluded by looking at the single bars alone?
:::

## The formalism {#formalismo}

**Three different questions.**

- **Global**: which measurements does the model rely on, on average over all cases?
- **Local**: what pushed the answer for this case? It is the subject of the next lesson.
- **Counterfactual**: what is the smallest change that would have reversed the answer?

::: lettura Shuffling a column
{"w":428,"h":214,"items":[{"t":"rect","p":[26,46,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[29.0,49.0,18.0,18.0],"c":"force3","r":2},{"t":"rect","p":[66,46,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[73.0,53.0,10.0,10.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,46,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[112.0,52.0,12.0,12.0],"c":"force3","r":2},{"t":"rect","p":[26,74,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[36.0,84.0,4.0,4.0],"c":"force3","r":2},{"t":"rect","p":[66,74,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[71.5,79.5,13.0,13.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,74,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[114.0,82.0,8.0,8.0],"c":"force3","r":2},{"t":"rect","p":[26,102,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[32.0,108.0,12.0,12.0],"c":"force3","r":2},{"t":"rect","p":[66,102,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[75.0,111.0,6.0,6.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,102,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[108.5,104.5,19.0,19.0],"c":"force3","r":2},{"t":"rect","p":[26,130,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[34.5,138.5,7.0,7.0],"c":"force3","r":2},{"t":"rect","p":[66,130,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[70.0,134.0,16.0,16.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,130,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[111.0,135.0,14.0,14.0],"c":"force3","r":2},{"t":"rect","p":[26,158,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[30.5,162.5,15.0,15.0],"c":"force3","r":2},{"t":"rect","p":[66,158,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[76.5,168.5,3.0,3.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,158,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[116.0,168.0,4.0,4.0],"c":"force3","r":2},{"t":"text","p":[78,32],"s":"shuffled","size":15,"c":"accent","parte":"m"},{"t":"arrow","p":[150,116,186,116],"c":"ax","w":2.6},{"t":"rect","p":[190,90,96,52],"c":"force","r":6,"vuoto":true,"w":2.6,"parte":"f"},{"t":"text","p":[238,113],"s":"model","size":15.5,"c":"force","parte":"f"},{"t":"text","p":[238,132],"s":"unchanged","size":15.5,"c":"force","parte":"f"},{"t":"arrow","p":[288,116,324,116],"c":"ax","w":2.6},{"t":"rect","p":[334,60,24,126],"c":"force3","r":3},{"t":"rect","p":[376,88,24,98],"c":"accent","r":3,"parte":"d"},{"t":"text","p":[346,50],"s":"97%","size":15,"c":"force3"},{"t":"text","p":[394,78],"s":"75%","size":15,"c":"accent","parte":"d"},{"t":"text","p":[346,204],"s":"before","size":14.5,"c":"force3"},{"t":"text","p":[394,204],"s":"after","size":14.5,"c":"accent","parte":"d"}]}
---
The column keeps all its values, and loses the link with the rows.

$$I_j=\text{right}-\parte{d}{\text{right}(\parte{m}{x_j\to x_j'})}$$

[m] the column : every case receives the value of another case drawn by lot; we repeat several times and take the mean
[f] the model : stays the one already trained, and is only questioned
[d] after : the difference from before is the importance of the column
:::

We use cases **never seen** in training. On those seen, a model that has learned by heart would give importance even to noise.

**The average answer.** To see **how** a measurement acts, we give it the same value $v$ in all cases, average the answers, and repeat for many $v$:

$$\bar f_j(v)=\frac1n\sum_{i=1}^nf\big(x_{i1},\dots,v,\dots,x_{ip}\big).$$

The resulting curve says whether the risk rises, falls or has a threshold.

::: legge Faithfulness and audience of an explanation
An importance, an average curve, a sentence summarise millions of operations in a few words. Something is always lost. Of every explanation it is worth asking: how **faithful** is it to the model, and for **whom** was it made?
:::

**Or a model that can be read.** A sum of a few terms, a shallow tree, a table of points explain themselves. On tabular data they often lose very little accuracy. For decisions that change someone's life they are the first thing to try.

::: approfondimento Asthma and apparent pneumonia risk
In the nineteen nineties some researchers trained models to estimate the risk of death in pneumonia. One, made of readable rules, had learned an absurd one: whoever has asthma is at **lower** risk. It was true in the data. In that hospital asthma patients with pneumonia went straight to intensive care, and so died less. Used to decide whom to send home, the rule would have killed. The neural networks, more accurate, had almost certainly learned the same thing, and nobody could see it: they were discarded.
:::

## The proofs {#dimostrazione}

**What importance is worth in a simple case.** The model is $f(x)=\sum_j\beta_jx_j$, the error is measured with the square, and $e=y-f(x)$ is uncorrelated with the measurements. Shuffling column $j$, the new error is $e+\beta_j(x_j-x_j')$, where $x_j'$ is independent and has the same variance $\sigma_j^2$. On average

$$\mathbb E[e^2]+\beta_j^2\,\mathbb E\big[(x_j-x_j')^2\big]=\mathbb E[e^2]+2\beta_j^2\sigma_j^2.$$

The importance is $I_j=2\beta_j^2\sigma_j^2$. $\square$

**Two twins.** If $x_1$ and $x_2$ are identical with variance $1$, and $y=x_1$, the model may use $\beta=(1;0)$ or $(\tfrac12;\tfrac12)$, with the same answers. In the first case the importances are $2$ and $0$, in the second $\tfrac12$ and $\tfrac12$. Shuffling them together, in the same order, always gives $2$. The single bars depend on the model that turned up, that of the group does not. $\square$

**A mean may hide everything.** If $f(x_1,x_2)=x_1x_2$ and $x_2$ is $+1$ or $-1$ half of the time, the average curve of $x_1$ is $\tfrac12v-\tfrac12v=0$: flat. And yet for every single case $x_1$ counts, half in one direction and half in the other. It is worth drawing the curves of the single cases too. $\square$

## Worked examples {#esempi}

::: esempio Counterfactual explanation of a loan
A bank uses $z=0.5r-1.2d+0.3a-1$, with monthly income $r$ in thousands, debt instalment $d$ in thousands, years of work $a$, and grants the loan if $z\ge0$. Someone with $r=2$, $d=0.9$, $a=2$ gets a no. Which single changes reverse it?

**The score.** $1-1.08+0.6-1=-0.48$.

**The changes.** Income higher by $\tfrac{0.48}{0.5}=0.96$ thousand; instalment lower by $\tfrac{0.48}{1.2}=0.4$; more years $\tfrac{0.48}{0.3}=1.6$.

**The reading.** “With four hundred euros less in instalments we would have said yes” is an explanation that can be used. “The risk is 0.71” is not.
:::

::: esempio Uncertainty of an importance
Shuffling the colour twenty times, the mean fall is $19.8$ points with deviation $3.3$; for proline $18.7$ with deviation $3.4$. Can we say that colour counts more?

**The error of the means.** $\tfrac{3.3}{\sqrt{20}}\approx 0.74$ and $\tfrac{3.4}{\sqrt{20}}\approx 0.76$; on the difference $\sqrt{0.74^2+0.76^2}\approx 1.06$.

**The difference** is $1.1$, just one error: no.

**The reading.** And this doubt takes only the shuffling into account. The test wines are $60$, and another forest would give yet other bars.
:::

::: esempio Spurious correlation with the background
A classifier tells wolves from dogs with $95\%$ right answers. Covering the animal and leaving the background, the right ones stay at $90\%$. Covering the background they fall to $55\%$. What has it learned?

**The falls.** Animal $5$ points, background $40$, with $50\%$ as a random guess.

**The reading.** It has learned to recognise snow, because the wolves had been photographed in winter. The $95\%$ is true on those photos, and will collapse in spring.
:::

```python Bars that lie, groups that tell the truth
from random import Random

r = Random(2)
n = 4000
a = [r.gauss(0, 1) for _ in range(n)]
X = [[u + r.gauss(0, 0.1), u + r.gauss(0, 0.1), r.gauss(0, 1), r.gauss(0, 1)] for u in a]
y = [2 * u + x[2] + r.gauss(0, 0.5) for u, x in zip(a, X)]

def error(b, rows):
    return sum((v - sum(p * q for p, q in zip(b, x))) ** 2 for x, v in zip(rows, y)) / n

def importance(b, columns):
    others = r.sample(range(n), n)
    new = [[X[k][j] if j in columns else x[j] for j in range(4)] for x, k in zip(X, others)]
    return round(error(b, new) - error(b, X), 1)

models = {"only the first": (2, 0, 1, 0), "half each": (1, 1, 1, 0)}
for name, b in models.items():
    print(f"{name:15} {error(b, X):.2f}", [importance(b, {j}) for j in range(4)],
          importance(b, {0, 1}))
>>> uscita
only the first  0.29 [8.0, 0.0, 2.1, 0.0] 7.7
half each       0.27 [2.0, 1.9, 2.0, 0.0] 8.0
```

Two models with almost the same error. The first two columns are twins: the single bars tell different stories, the last number, that of the group, tells the same.

## Common mistakes {#errori}

::: errore Importance interpreted as a cause
The model uses the number of umbrellas sold to forecast rain, and the importance is very high. Banning umbrellas leaves the weather as it is. An importance speaks about the model: causes are sought with an experiment, or by reasoning on the graph.
:::

::: errore Simultaneous removal of redundant variables
Three twins all have a low bar. Eliminating them as a block deletes the information that counts most. We remove one at a time, and redo the sums every time.
:::

::: errore Plausible but unverified explanation
A fluent sentence produced by a writing model may be made up: it explains what sounds good, and the true calculation may have been another. An explanation is verified by changing what it says counts, and seeing whether the answer changes.
:::

## Exercises {#esercizi}

::: esercizio Permutation importance of two measurements [base]
A model guesses $180$ cases out of $200$. Shuffling measurement A it guesses $150$, B $178$, C $110$. What are the importances in points? The model distinguishes two equal classes: what can be said of C?
>>> soluzione
**In points.** From $90\%$ to $75\%$, $89\%$, $55\%$: importances $15$, $1$, $35$.
---
**C.** Without it, the model almost guesses at random: the other measurements are useful mostly together with C.
:::

::: esercizio Minimal counterfactual [base]
With the score of the example, a person has $r=1.6$, $d=0.2$, $a=1$. Do they get a yes? Which single change in income is enough? And why may “having five more years of work” be a useless explanation?
>>> soluzione
**The score.** $0.8-0.24+0.3-1=-0.14$: no.
---
**The income** must rise by $\tfrac{0.14}{0.5}=0.28$ thousand a month.
---
**The years** pass on their own, and nobody can hurry them: a good explanation points to what the person can really change.
:::

::: esercizio Importance of copies of the same variable [medio]
A measurement with variance $1$ is copied $k$ times, and the model gives every copy the coefficient $\tfrac1k$ to answer $y=x$. Using $I_j=2\beta_j^2\sigma_j^2$, what are the importance of one copy, their sum, and that of the group? For $k=5$?
>>> soluzione
**In general.** One copy $\tfrac2{k^2}$, the sum $\tfrac2k$, the group $2$.
---
**With $k=5$.** $0.08$, $0.4$ and $2$: the single bars are worth a twenty-fifth of the true one.
:::

::: esercizio Permutation and impossible cases [medio]
A model uses height and weight. Shuffling the weight, a person $1.90$ metres tall gets the weight of a child, $25$ kilos. Why is this a problem for importance? What remedies do you see?
>>> soluzione
**The problem.** The model has never seen such cases, and answers at random there. The fall also measures its ignorance about impossible people.
---
**The remedies.** Swapping the weights only among people of similar height. Shuffling height and weight together. Or retraining without one of the two, and comparing: it costs more and answers another question, whether that measurement is **necessary**.
:::

::: esercizio Partial dependence with interaction [avanzato]
Let $f(x_1,x_2)=3x_1x_2+x_1$, with $x_2=\pm1$ equally likely, independent of $x_1$ which has mean $0$ and variance $1$. Find the average curve of $x_1$ and that of $x_2$. Then compute, with the squared error and $y=f$, the importance of both. What do the importances see that the curves hide?
>>> soluzione
**The curves.** For $x_1$: $v$. For $x_2$: $3v\,\mathbb E[x_1]+\mathbb E[x_1]=0$, flat.
---
**The importance of $x_1$.** The error is $(3x_2+1)(x_1-x_1')$, whose mean square is $\mathbb E[(3x_2+1)^2]\cdot2=\tfrac{16+4}2\cdot2=20$.
---
**That of $x_2$.** $\mathbb E[9x_1^2(x_2-x_2')^2]=9\cdot2=18$: huge, with a flat curve. The effect of $x_2$ depends on the sign of $x_1$, and the mean cancels it.
:::

## Did you get it? {#domande}

::: domanda Importance on the test data
Why is importance measured on cases never used for training?
( ) Because shuffling spoils the training data. | We shuffle a copy, and the original stays as it was.
(x) Because on cases already seen even a useless measurement may look precious. | A model may have used it to remember the single cases.
( ) Because those used are too many. | They are often more numerous, and the reason is another.
:::

::: domanda Meaning of a zero importance
A measurement has zero importance. Which conclusion is safe?
( ) It is independent of the result. | It may even be its cause, covered by a twin.
( ) It is useless for predicting the result. | Another measurement might say the same thing in its place.
(x) This model, given the other measurements, does without it. | The sentence concerns the model and its companions in the table.
:::

::: domanda Explanation suited to the recipient
A person who has been refused a loan asks why. Which answer is most useful to them?
(x) “With an instalment four hundred euros lower the answer would have been yes”. | It concerns them, and points to what can be done.
( ) The list of the weights of the model. | Complete and faithful, and almost nobody could use it.
( ) “Income is the most important measurement”. | It is true on average, and may have nothing to do with their case.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- “Why?” may mean in general, in my case, or what I should change.
- Shuffling a column and measuring the fall works with any model.
- Twin measurements cover for each other: they must be shuffled together.
- An importance describes the model, and a cause must be sought elsewhere.
- Where the stakes are high, a model that can be read is the first choice to try.
:::

**Before this lesson**: [Random forests](unit:alberi-ed-ensemble-3); [Multiple regression](unit:regressione-3).

**After this lesson**: [Shapley values](unit:spiegabilita-e-limiti-2).

**Further reading**: C. Molnar, *Interpretable Machine Learning*; R. Caruana and others, “Intelligible Models for HealthCare”, 2015; S. Wachter, B. Mittelstadt, C. Russell, “Counterfactual Explanations without Opening the Black Box”, 2017; C. Rudin, “Stop Explaining Black Box Machine Learning Models for High Stakes Decisions”, 2019.
