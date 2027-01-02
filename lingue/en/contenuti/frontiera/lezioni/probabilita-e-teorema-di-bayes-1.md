---
unit: probabilita-e-teorema-di-bayes-1
titolo: Conditional probability and Bayes' theorem
sottotitolo: An almost perfect test, a rare disease and a confidence to recalculate
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Probability of disease after a positive test
A disease affects one person in a hundred. The test for detecting it recognises ninety ill people in a hundred, and is wrong with five healthy ones in a hundred, declaring them positive. A person chosen at random takes the test and is positive. How likely is it that they are ill?
:::

Many answer ninety per cent, and the right answer is about fifteen. The difference comes from one question mistaken for another. Knowing how many ill people test positive is one thing; knowing how many positives are ill is a different one, and to obtain it we need a piece of data that tends to be neglected: how many ill people there are to begin with. This lesson builds the reasoning by counting people. The next ones turn it into formulas, into a method of calculation and into tools for filtering mail, finding faults and judging evidence.

## The idea in words {#idea}

::: idea A clue narrows the crowd
Let us imagine all the people who could be in our situation. A clue sends some of them away and leaves the others. The new probability is the share of right cases among those that remain. If there were very few right cases to begin with, even a good clue can leave a majority of wrong ones.
:::

An angler looks for salmon in a lake full of trout. The net holds almost all the salmon and only a few trout. If in the lake the trout are a thousand times more numerous, the raised net will contain mostly trout. The net is good; the lake counts as much as the net.

The analogy has two limits.

- The angler can look at the fish one by one and tell them apart. Someone who receives a positive test only sees that they have stayed in the net.
- A net thrown twice catches new fish. A second test concerns the same person, and its value depends on how closely the two errors are linked.

## The guided experiment {#esperimento}

::: previsione Intuitive estimate and base rate
Ill people, one in a hundred; positive, ninety ill in a hundred and five healthy in a hundred. How likely is the disease after a positive test?
( ) About $90\%$.
( ) About $50\%$.
(x) About $15\%$.
( ) About $1\%$, as before the test.
>>> esito
Out of $10\,000$ people the ill are $100$, and $90$ test positive. The healthy are $9900$, and $495$ test positive by mistake. The positives are $585$ in all, and the ill among them $90$: about $15\%$. The test has multiplied the probability by fifteen, starting however from a tiny value.
:::

::: laboratorio bayes
{"storia":"esame","prima":1,"vero":90,"falso":5}
---
Every dot is a person. The positives are the solid orange dots and the red ones. Take the ill from one to ten in a hundred and watch what changes in the group of positives. Then go back to the beginning and press “A second signal arrives” twice.
:::

With ten ill people in a hundred the confidence after a positive rises to $66.7\%$: the test is the same, the population has changed. Starting again from one in a hundred, the second positive takes us from $15.4\%$ to $76.6\%$ and the third to $98.3\%$. Each signal works on the confidence left by the previous one, and the last estimate becomes the starting point of the next. The calculation assumes that the errors of the three tests are independent; further on we see what happens when this assumption fails.

## The formalism {#formalismo}

We write $P(A)$ for the probability of an event, a number between $0$ and $1$, and $A\cap B$ for the event “both happen”.

::: definizione Conditional probability
If $P(B)>0$, the probability of $A$ knowing that $B$ has happened is $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$: the part of $B$ that also lies in $A$.
:::

The vertical bar is read “given”. On its right is what is known, on its left what we want to estimate.

::: legge Bayes' theorem
If $P(A)$ and $P(B)$ are greater than zero, $P(A\mid B)=\dfrac{P(B\mid A)\,P(A)}{P(B)}$.
:::

::: lettura The areas of the square
{"w":440,"h":262,"items":[{"t":"rect","vuoto":true,"p":[40,26,300,190],"c":"muted","r":2},{"t":"poly","pts":[[40,216],[40,45.0],[100.0,45.0],[100.0,216]],"close":true,"fill":true,"c":"accent","parte":"s"},{"t":"poly","pts":[[100.0,216],[100.0,168.5],[340,168.5],[340,216]],"close":true,"fill":true,"c":"force3","parte":"f"},{"t":"line","p":[100.0,26,100.0,216],"c":"muted","w":1.6},{"t":"line","p":[42,229,98.0,229],"c":"force","w":4,"parte":"a"},{"t":"text","p":[70.0,249],"s":"ill","size":15,"c":"force","parte":"a"},{"t":"text","p":[220.0,249],"s":"healthy","size":15,"c":"muted"},{"t":"text","p":[220.0,102.0],"s":"negatives","size":15,"c":"muted"},{"t":"text","p":[110.0,46],"s":"ill and positive","size":15,"c":"accent","a":"start","parte":"s"},{"t":"text","p":[352,197.25],"s":"healthy","size":15,"c":"force3","a":"start","parte":"f"},{"t":"text","p":[352,215.25],"s":"positive","size":15,"c":"force3","a":"start","parte":"f"}]}
---
$$P(M\mid +)=\frac{\parte{s}{P(+\mid M)}\,\parte{a}{P(M)}}{\parte{s}{P(+\mid M)}\,\parte{a}{P(M)}+\parte{f}{P(+\mid S)}\,P(S)}$$

[a] $P(M)$ : the width of the column of the ill, before the test
[s] $P(+\mid M)$ : the height of the positive part among the ill: the sensitivity of the test
[f] $P(+\mid S)$ : the height of the positive part among the healthy: the false positives
:::

The square has area one and contains everybody. The result of the test keeps only the two coloured regions, and the probability we want is the share that the first occupies in their sum. A narrow column gives a small region even when it is coloured almost entirely.

| Out of $10\,000$ people | Positive | Negative | Total |
|---|---|---|---|
| ill | $90$ | $10$ | $100$ |
| healthy | $495$ | $9405$ | $9900$ |
| total | $585$ | $9415$ | $10\,000$ |

Read by rows the table says how good the test is; read by columns it says how much to trust the result. The two readings have different denominators, and this is the whole secret of the problem.

::: approfondimento Natural frequencies
The same problem can be put with percentages or with people: “ten in a thousand are ill, nine of them test positive, another fifty are positive although healthy”. The research of Gerd Gigerenzer and Ulrich Hoffrage, in the 1990s, showed that with the second form the correct answers increase markedly, even among doctors. One reason is that whole numbers carry with them the size of the groups, while percentages hide it. When a problem of this kind is confusing, it helps to choose a crowd of a thousand or ten thousand cases and count. Bayes' theorem is the same count, written for a crowd of size one.
:::

## The proofs {#dimostrazione}

**The theorem.** From the definition, $P(A\cap B)=P(A\mid B)\,P(B)$. Exchanging the roles, $P(A\cap B)=P(B\mid A)\,P(A)$. The two right-hand sides are the same quantity, the probability that both happen; equating them and dividing by $P(B)$ we have the statement. $\square$

**The denominator.** Every positive is either ill or healthy, and never both at once. The probability of a positive is therefore the sum of the two regions: $P(+)=P(+\cap M)+P(+\cap S)=P(+\mid M)P(M)+P(+\mid S)P(S)$. Substituting it into the theorem we get the formula in the box. $\square$

**The rare case.** If $P(M)=a$ is very small, the denominator is about $P(+\mid S)=f$, and $P(M\mid +)\approx\tfrac{s}{f}\,a$ as long as the result stays small. A positive multiplies the probability by the ratio $\tfrac sf$, here $\tfrac{0.9}{0.05}=18$. To reach high values we need a less rare start or a very large ratio. $\square$

## Worked examples {#esempi}

::: esempio Predictive value of a negative test
With the same numbers, how likely is the disease after a negative test?

**The group.** The negatives are $10+9405=9415$, and the ill among them $10$.

**The calculation.** $\tfrac{10}{9415}\approx 0.0011$, about one in a thousand.

**The reading.** The probability drops from one in a hundred to one in a thousand. The same test is weak at confirming and strong at ruling out, and this is why it is used as a first check on many people.
:::

::: esempio Repetition of a positive test
All the $585$ positives repeat the test, and the errors of the second are independent of those of the first. How likely is the disease for those who are positive again?

**The ill.** Of $90$, those positive again are $0.9\cdot 90=81$.

**The healthy.** Of $495$ there remain $0.05\cdot 495=24.75$.

**The share.** $\tfrac{81}{81+24.75}=\tfrac{81}{105.75}\approx 76.6\%$, as in the laboratory.
:::

::: esempio Origin of a defective part
Machine A makes $60\%$ of the parts, with two defective in a hundred; machine B the rest, with five defective in a hundred. A part is defective. Which machine does it more probably come from?

**The crowd.** Out of $1000$ parts, A makes $600$, of which $12$ defective; B makes $400$, of which $20$ defective.

**The share.** There are $32$ defective parts, and those from B are $\tfrac{20}{32}=62.5\%$.

**The comparison.** Before knowing about the defect B had $40\%$. The clue has shifted confidence towards the less precise machine, and stopped it at just over six tenths because A works more.
:::

## Common mistakes {#errori}

::: errore Exchange of conditional probabilities
$P(+\mid M)$ and $P(M\mid +)$ have the same numerator and different denominators. Almost all top-division footballers have two legs, and very few people with two legs play in the top division.
:::

::: errore Neglected base rate
“The test is wrong in only five per cent of cases” describes the test. Confidence in the result also requires the frequency of the disease in the group the person comes from.
:::

::: errore Dependent evidence counted twice
Repeating a test is useful if the second error can go differently from the first. If a drug always alters the result, the second positive repeats the first and adds very little.
:::

## Exercises {#esercizi}

::: esercizio Conditioning on an even outcome [base]
A die has been thrown and the result is even. How likely is it to be $6$? And if the clue were “greater than $3$”?
>>> soluzione
**Even.** What remains is $2,4,6$: the probability is $\tfrac13$.
---
**Greater than three.** What remains is $4,5,6$: again $\tfrac13$.
---
**Both together.** What remains is $4$ and $6$: $\tfrac12$.
:::

::: esercizio Test in a high-prevalence ward [base]
In a ward twenty people in a hundred are ill. The test still recognises ninety ill in a hundred and is wrong with five healthy in a hundred. What is a positive worth?
>>> soluzione
**The crowd.** Out of $1000$: $200$ ill, $180$ positive; $800$ healthy, $40$ positive.
---
**The share.** $\tfrac{180}{220}\approx 81.8\%$.
:::

::: esercizio Required false-positive rate [medio]
With one ill person in a hundred and a sensitivity of $90\%$, what false positive rate is needed for a positive to be worth $50\%$?
>>> soluzione
**The condition.** The two coloured regions must have the same area: $0.9\cdot 0.01=f\cdot 0.99$.
---
**The value.** $f=\tfrac{0.009}{0.99}\approx 0.0091$, less than one healthy person in a hundred.
---
**The rule.** For rare events the false positives must be as rare as the event itself.
:::

::: esercizio Bertrand's box paradox [medio]
Three drawers contain two coins each: two gold in the first, two silver in the second, one gold and one silver in the third. A drawer is opened at random and a coin drawn at random: it is gold. How likely is it that the other coin in the same drawer is gold?
>>> soluzione
**The coins.** The three gold coins are equally likely to be the one drawn: two are in the first drawer, one in the third.
---
**The share.** In two cases out of three the other coin is gold: $\tfrac23$.
---
**With the theorem.** $\dfrac{1\cdot\frac13}{1\cdot\frac13+0\cdot\frac13+\frac12\cdot\frac13}=\dfrac{\frac13}{\frac12}=\tfrac23$. Narrowing down to the possible drawers and saying $\tfrac12$ forgets that the first drawer produces gold twice as often.
:::

::: esercizio Correlated errors in two tests [avanzato]
The false positives are five in a hundred. In four cases out of ten the cause is permanent, and the same person will also test positive the second time; in the other cases the second test errs like the first, with probability $5\%$. With one ill person in a hundred and a sensitivity of $90\%$, independent in the two tests, what are two positives worth?
>>> soluzione
**The healthy positive twice.** $0.05\cdot(0.4+0.6\cdot 0.05)=0.05\cdot 0.43=0.0215$, against the $0.0025$ of independent errors.
---
**The ill positive twice.** $0.81$.
---
**The confidence.** $\dfrac{0.0081}{0.0081+0.99\cdot 0.0215}\approx 27.6\%$, far from the $76.6\%$ of the independent case.
---
**The lesson.** It is better to confirm with a test of a different kind, which errs for different reasons.
:::

## Did you get it? {#domande}

::: domanda Data needed to invert a conditional probability
“Ninety-five per cent of fires set off the alarm.” The alarm goes off. What is needed to estimate the probability of a fire?
( ) Nothing: the probability is $95\%$. | That number says how many fires set off the alarm, and the question asks the reverse.
( ) Only the frequency of fires. | Without knowing how many alarms go off for nothing the denominator stays unknown.
(x) The frequency of fires and that of false alarms. | With the two we build the two coloured regions of the square.
:::

::: domanda Effect of the tested population
The same test is used for a check on all the citizens and in a ward where thirty people in a hundred are ill. Where is a positive more reliable?
(x) In the ward. | The column of the ill is wider, and its coloured region weighs more.
( ) Among the citizens, because there are more people. | The number of people changes the counts and leaves the shares equal.
( ) It is the same, because the test is the same. | The heights of the coloured regions are the same; the widths change.
:::

::: domanda Information from a negative result
One ill person in a hundred, sensitivity $90\%$, false positives $5\%$. After a negative test the probability of being ill is about:
( ) $10\%$, because the test misses ten ill people in a hundred. | Ten in a hundred is the share of the ill who test negative, and here we ask for the share of the negatives who are ill.
( ) zero. | Some ill people test negative, ten out of ten thousand people.
(x) $0.1\%$. | Ten ill people among $9415$ negatives.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Conditional probability is a share: the right cases among those compatible with the clue.
- $P(A\mid B)$ and $P(B\mid A)$ answer different questions.
- Bayes' theorem goes from one to the other using the starting frequency.
- For rare events, even a good signal leaves a majority of false alarms.
- The estimate obtained becomes the starting point for the next clue.
:::

**After this lesson**: [Events, rules, independence](unit:probabilita-e-teorema-di-bayes-2), where the rules used here by counting people become axioms and theorems.

**Further reading**: G. Gigerenzer, *Reckoning with Risk*, on whole numbers instead of percentages; J. K. Blitzstein and J. Hwang, *Introduction to Probability*, the chapter on conditional probability.
