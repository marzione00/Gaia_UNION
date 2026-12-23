---
id: m03
titolo: Reading time in a graph
sottotitolo: The integrated laws of zero, first and second order, the half-life that does not depend on the amount, the three graphs that recognise the order from a series of measurements and the mechanisms in several steps with their slow step, in the observatory of {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:osservatorio
concetti: zero-order reactions; first-order reactions; half-life; second-order reactions; recognising the order from graphs; elementary steps and mechanism; rate law; rate constant
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17B; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapters 3 and 8; J. E. House, Principles of Chemical Kinetics, 2nd edition, Academic Press, 2007, chapters 2 and 4; Book of the galaxy, chapter “Reaction rate”, sections “First-order reactions”, “Second-order reactions”, “Elementary steps and mechanism” and “Recognising the order from the data”
---
## The room of the graphs {#sala}

The observatory of {{pianeta}}, built to exploit the black, steady sky of a planet without air, has a room with a wall of screens where curves are drawn, and Anjali Raghunathan uses it for kinetics too. “A series of measurements,” she tells Rasmus Thorvald’s class, “is mute until you put it in the right graph. Today we learn which are the right graphs.”

## From the rate to the concentration {#integrare}

The rate law gives the rate as a function of the concentrations, that is, it says how the slope changes. To know where the concentration will be in an hour one has to integrate that relation, and the result depends on the order.

**Zero order.** With $v = k$ the concentration falls linearly with time:

$$[\mathrm{A}] = [\mathrm{A}]_0 - k\,t .$$

The graph of $[\mathrm{A}]$ against time is a straight line of slope $-k$, and the reaction ends abruptly when the reactant runs out.

**First order.** With $v = k[\mathrm{A}]$ the concentration decays exponentially:

$$[\mathrm{A}] = [\mathrm{A}]_0\,e^{-kt} , \qquad \ln[\mathrm{A}] = \ln[\mathrm{A}]_0 - k\,t .$$

The graph of the natural logarithm of the concentration against time is a straight line of slope $-k$.

**Second order.** With $v = k[\mathrm{A}]^2$ one obtains

$$\frac{1}{[\mathrm{A}]} = \frac{1}{[\mathrm{A}]_0} + k\,t ,$$

and the graph of the reciprocal of the concentration against time is a straight line of slope $+k$.

## The three graphs {#grafici}

From here follows the method that the laboratory uses every day. Given a series of measurements of concentration over time, three graphs are drawn: the concentration, its logarithm and its reciprocal, all against time. The one that turns out to be a straight line gives the order, and the slope gives the constant.

| Graph that turns out straight | Order | Slope |
|---|---|---|
| $[\mathrm{A}]$ against $t$ | zero | $-k$ |
| $\ln[\mathrm{A}]$ against $t$ | first | $-k$ |
| $1/[\mathrm{A}]$ against $t$ | second | $+k$ |

Anjali warns of two pitfalls. The first is that over a short interval all three curves look straight, and to tell them apart the reaction has to be followed for at least two or three half-lives. The second is that a fractional order gives none of the three straight lines, and in that case the determination has to be made with initial rates.

## The halving time {#dimezzamento}

The half-life is the time in which the concentration falls to half. For the first order, setting $[\mathrm{A}] = [\mathrm{A}]_0/2$ in the integrated law one obtains

$$t_{1/2} = \frac{\ln 2}{k} \approx \frac{0.693}{k} ,$$

which does not depend on the initial concentration. It is the property that makes first-order reactions recognisable by eye: a substance that halves in ten minutes will halve again in the next ten minutes, whatever the starting quantity.

For the other orders things change. At second order $t_{1/2} = 1/(k[\mathrm{A}]_0)$, and so a more concentrated solution halves faster; at zero order $t_{1/2} = [\mathrm{A}]_0/(2k)$, and a more concentrated solution takes longer. The way in which the half-life depends on the initial concentration is therefore a second method for recognising the order.

## An example from the reactor {#esempio}

Anjali brings the data of a first-order reaction measured on the bench, with a constant of $1.5 \times 10^{-3}$ per second.

| Time (s) | $[\mathrm{A}]$ (mol L⁻¹) | $\ln[\mathrm{A}]$ |
|---|---|---|
| 0 | 0.500 | −0.693 |
| 600 | 0.203 | −1.594 |
| 1200 | 0.083 | −2.492 |
| 1800 | 0.034 | −3.381 |
| 2400 | 0.014 | −4.269 |

The column of logarithms falls by about 0.90 every ten minutes, that is, regularly: it is the straight line that confirms the first order. The slope, $-0.90/600 = -1.5 \times 10^{-3}$ per second, gives back the constant. The half-life is $0.693/1.5 \times 10^{-3} \approx 460$ seconds, a little under eight minutes, and the table confirms it: between 0.500 and 0.203 there is a little more than one halving, and between 0.203 and 0.083 there is another.

## Mechanisms {#meccanismi}

There remains the question that the previous module left open: why orders differ from coefficients. The answer lies in the fact that almost no reaction takes place in a single collision.

An **elementary step** is a transformation that really takes place in a single event: a molecule that breaks, two molecules that collide, rarely three. For an elementary step, and for that alone, the orders coincide with the coefficients, because the rate law directly describes the frequency of the collisions.

A **mechanism** is the sequence of elementary steps that leads from the reactants to the products. Added together, the steps must give the overall equation, and the species that appear and disappear in the middle are the intermediates.

When one step is much slower than the others, it is that step that dictates the pace, as the narrowest stretch of a corridor dictates the flow of a queue: it is called the rate-determining step. The overall rate law then reflects that step and the species that reach it.

## A mechanism in two steps {#due}

Anjali proposes the classic example. The overall reaction is

$$\mathrm{2\,NO_2 + F_2 \longrightarrow 2\,NO_2F} ,$$

and the rate law measured is $v = k[\mathrm{NO_2}][\mathrm{F_2}]$, with order one with respect to nitrogen dioxide instead of two. The proposed mechanism has two steps:

$$\mathrm{NO_2 + F_2 \longrightarrow NO_2F + F} \qquad\text{(slow)}$$

$$\mathrm{NO_2 + F \longrightarrow NO_2F} \qquad\text{(fast)}$$

The first step, slow, is bimolecular and gives the rate law observed; the second consumes the fluorine atom just formed. The sum of the two gives back the overall equation, and the fluorine atom, which appears and disappears, is the intermediate.

The students note the criterion that makes a mechanism acceptable: it has to add up to the right equation, it has to predict the rate law observed and it has to be made of plausible steps. None of these three conditions proves that the mechanism is true, and this is why mechanisms remain models, replaceable by better ones.

## Why the first order is so frequent {#frequente}

Rasmus asks why, among all the possible orders, the first appears so often: in the decomposition of many substances, in the transformation of medicines in the body, in radioactive decay, in the disappearance of a pollutant from a lake.

Anjali replies that the cause is always the same. The first order describes every process in which each particle has, at every instant, the same probability of being transformed, independently of the others. If in one second one molecule in a thousand decomposes, then out of a million molecules a thousand will decompose, out of half a million five hundred: the rate turns out proportional to the number present, which is the definition of the first order.

From this also follows the property of the constant half-life, because the time needed to halve a population in which every individual has a constant risk does not depend on how many there are. The students recognise the same mathematics as in radioactive decay and in the discharge of a capacitor, and Anjali confirms: the first-order law is the same exponential function, applied to different systems.

## When two reactants are consumed together {#due-reagenti}

The integrated formulas written above hold for a single species. In reactions with two reactants, the road most used in the laboratory is the method of isolation: one of the two is put in large excess, so that its concentration stays almost constant during the trial, and the rate law is reduced to that of a single reactant.

The constant measured under those conditions is called a pseudo-first-order constant, and it contains the concentration of the reactant in excess: with $v = k[\mathrm{A}][\mathrm{B}]$ and B in excess one observes $v = k'[\mathrm{A}]$ with $k' = k[\mathrm{B}]$. Repeating the trial with three values of B and plotting $k'$ against $[\mathrm{B}]$ one obtains a straight line whose slope is the true constant $k$.

Anjali points out the practical use on the station’s bench: the method of isolation turns every complicated reaction into a series of first-order reactions, where the graphs work and the half-life has a meaning.

## Catalysts in mechanisms {#catalizzatori}

The mechanism also explains what a catalyst does. A substance that takes part in one step and is given back in another opens an alternative path, with an easier slow step. The overall reaction stays the same, with the same enthalpy and the same end point, and only the road changes.

Dagny Solheim, who has been looking for two years for a catalyst for the slow reactor, sums up her work in precisely this way: she is looking for a wider corridor for the reaction that already takes place.

## A check on the data of the slow reactor {#lento}

Before closing, the class applies the method to the data of the slow reactor, which Dagny has brought on a memory stick: eleven points taken one a day. The graph of the concentration against time is almost a straight line, and that of the logarithm curves: the reaction is of zero order with respect to the reactant, as was predictable for a system catalysed on a saturated surface.

The slope gives a constant of $1.9 \times 10^{-2}$ moles per litre per day, and from there one reads the reactor’s fate: as long as the catalyst stays saturated, the cycle time depends only on the quantity to be transformed, and doubling the load doubles the days. A catalyst with twice the active sites would halve the time, and a more concentrated reactant would leave the daily production the same.

Rasmus points out how useful a well-chosen graph is: eleven points, three drawings and a slope have said, in an afternoon, what it is worth changing in a plant that has been working for years.

## What is worth remembering {#ricordare}

The integrated laws say where the concentration will be at a given time, and are different for every order. The three graphs recognise the order from a series of measurements. The half-life of the first order is constant, while for the other orders it depends on the initial concentration. The orders observed reflect the slow step of the mechanism, and coincide with the coefficients only in elementary steps.

## Questions {#esercizi}

::: esercizio Halving [avanzato]
A first-order reaction has a constant of $2.3 \times 10^{-4}$ per second. What is the half-life? After how long is an eighth of the reactant left?
>>> soluzione
$t_{1/2} = 0.693/2.3 \times 10^{-4} \approx 3010$ seconds, that is, fifty minutes. An eighth corresponds to three half-lives, about 9000 seconds, two and a half hours.
:::

::: esercizio The order from the graph [avanzato]
In a series of measurements the reciprocal of the concentration grows linearly with time, with a slope of 0.040 litres per mole per second. What is the order, and how long does it take for a 0.20 molar solution to halve?
>>> soluzione
The order is two, with $k = 0.040$ litres per mole per second; $t_{1/2} = 1/(k[\mathrm{A}]_0) = 1/(0.040 \times 0.20) = 125$ seconds.
:::
