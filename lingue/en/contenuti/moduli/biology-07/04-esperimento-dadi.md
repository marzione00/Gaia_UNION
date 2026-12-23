---
id: m04
titolo: Dice that are born and die
sottotitolo: Simulating production and decomposition with a tray of dice
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: steady value; first-order decomposition; half-life
fonti: Book of the galaxy, chapter “Miller-Urey and prebiotic synthesis”, section “An experiment: dice that are born and die”; J. R. Taylor, An Introduction to Error Analysis, 2nd ed., ch. 11
c-gr: g/9.81
---

The greenhouses of {{colonia}} host the lesson on dice because they are the only place where the noise of sixty dice thrown onto a tray disturbs nobody.

Vittorio Salas uses it as an introduction to the model of accumulation, before any formula.

## Material and procedure {#procedura}

You need about sixty ordinary dice, a tray with raised edges and a sheet of squared paper.

**The procedure goes by turns.**

1. Start with the empty tray.
2. At every turn throw all the dice present in the tray.
3. Remove the dice that show a six.
4. Add six new dice.
5. Count how many dice there are and write down the number.

Repeat for at least thirty turns and plot the count on a graph.

The lesson then has two variants: adding three dice instead of six, and removing the dice that show five or six.

## What it represents {#rappresenta}

The correspondence with the chemical model holds point by point.

| Element of the experiment | Chemical quantity |
|---|---|
| dice in the tray | molecules in solution |
| dice added per turn | production $P$ |
| probability of showing a six | decomposition constant $k$ |
| turn | unit of time |
| steady-state number of dice | steady-state concentration |

Every die has a probability of one sixth of being removed at each turn, independently of how long it has been in the tray.

This independence of the past is the property that defines a first-order process, and the experiment makes it tangible: nobody looks at how many turns a die has been there.

The half-life follows from

$$\left(\frac{5}{6}\right)^{n} = \frac{1}{2} \quad \Longrightarrow \quad n = \frac{\ln 2}{\ln(6/5)} = 3.80 \ \text{turns} .$$

## The prediction {#previsione}

The steady-state value is obtained by setting the dice removed on average equal to those added.

If there are $N$ dice in the tray, those removed on average at each turn are $N/6$, so

$$\frac{N}{6} = 6 \quad \Longrightarrow \quad N = 36 .$$

| Variant | Dice added | Probability of leaving | Predicted steady-state N |
|---|---|---|---|
| basic | 6 | 1/6 | 36 |
| production halved | 3 | 1/6 | 18 |
| loss doubled | 6 | 2/6 | 18 |
| both | 3 | 2/6 | 9 |

The two middle rows give the same value, and this coincidence is the teaching point of the lesson: halving the production and halving the stability have the same effect on the steady-state value.

## The results of the class {#risultati}

The table reports the average of six groups, with thirty turns each.

| Turn | Dice present, average of the groups |
|---|---|
| 1 | 6.0 |
| 2 | 11.2 |
| 4 | 19.4 |
| 6 | 25.1 |
| 8 | 29.0 |
| 12 | 33.4 |
| 20 | 35.8 |
| 30 | 36.2 |

The trend reproduces the predicted exponential curve, and the final value coincides with the prediction within the uncertainty.

The quantitative comparison is made with the formula of the model, which for whole turns gives

$$N(t) = 36 \left[1 - \left(\frac{5}{6}\right)^{t}\right] .$$

| Turn | Prediction | Observed |
|---|---|---|
| 2 | 11.0 | 11.2 |
| 4 | 18.6 | 19.4 |
| 8 | 27.6 | 29.0 |
| 12 | 32.0 | 33.4 |
| 20 | 35.1 | 35.8 |

The deviations are positive in all five rows, and they grow up to turn twelve, and this trend is the one that the lesson is meant to get people discussing.

## A deviation to be judged {#errore}

The classes often propose a systematic error, and Salas asks them to put it to the test before believing in it.

In the procedure the new dice come in after the throw and the count comes last: the formula for whole turns describes exactly this sequence.

Adding the dice before the throw would expose the new ones at once as well, and the steady-state value would fall to thirty, far from the data.

There remains the hypothesis of a turn missed in the count, that is, of a prediction shifted forward by one turn.

| Turn | Prediction shifted by one turn | Observed |
|---|---|---|
| 2 | 15.2 | 11.2 |
| 4 | 21.5 | 19.4 |
| 8 | 29.0 | 29.0 |
| 12 | 32.6 | 33.4 |
| 20 | 35.2 | 35.8 |

The shift improves the agreement in the later turns and ruins it in the first ones, where one turn weighs much more, so this hypothesis falls too.

The explanation that remains is chance. The standard deviation of one group is about four dice, so that of the average of six groups reaches 1.6, as much as the largest deviation in the table; the common sign comes from the fact that every turn inherits almost all the dice of the previous one.

## The fluctuation {#fluttuazione}

The last part of the lesson concerns the amplitude of the oscillations around the steady-state value.

In the last ten turns the six groups recorded an average standard deviation of 3.8 dice around 36.

The theoretical prediction is 4.0: the exits fluctuate, while the entries are fixed at six. If the entries were random too, as in a solution, the standard deviation would rise to the square root of the steady-state value, that is, to six.

The agreement between 3.8 and 4.0 closes the lesson, and introduces the fact that a steady-state concentration always oscillates, with a relative amplitude that is smaller the larger the number of molecules.

For a volume of solution with $10^{15}$ molecules, the relative amplitude of the fluctuation is one part in thirty-two million, and therefore invisible.

## Questions {#esercizi}

::: esercizio The steady-state value with eight dice [base]
Adding eight dice per turn and removing those that show a six, what steady-state value is predicted?
>>> soluzione
$N/6 = 8$, so $N = 48$ dice.
:::

::: esercizio The halving time [medio]
What half-life has a process in which the dice that show four, five or six are removed?
>>> soluzione
The probability of surviving one turn is one half, so the half-life is exactly one turn.
:::

::: esercizio Why the amplitude is the square root [avanzato]
Explain why in a solution the fluctuation around the steady-state value has an amplitude equal to the square root of that value, and what this implies for chemical concentrations.
>>> soluzione
Because the arrival and the disappearance of each molecule are independent events with a fixed probability, so the number of molecules present follows a Poisson distribution, whose standard deviation is the square root of the mean. With many molecules the relative amplitude becomes invisible. In the dice the entries are fixed, so the deviation is smaller.
:::
