---
id: m19
titolo: Summary of reaction rate
sottotitolo: The definition and the ways of measuring it, the factors that change it, the rate law with its orders, the three integrated laws with their graphs and half-lives, the mechanisms with their slow step, with the links between the modules of {{pianeta}} and the mistakes that come back most often
tipo: sintesi
livello: base
minuti: 25
luogo: minore:affioramento, minore:cippo
concetti: reaction rate; average velocity and instantaneous velocity; measuring velocity; factors that change the rate; collision theory; rate law; rate constant; reaction order; method of initial rates; zero-order reactions; first-order reactions; half-life; second-order reactions; elementary steps and mechanism; recognising the order from graphs
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapters 1-3; Book of the galaxy, chapter “Reaction rate”, summary
---
## What it brings together {#riunisce}

The modules of {{pianeta}} have followed a single question in many places: how fast a transformation takes place, and what its pace depends on. The question holds for the colony’s slow reactor, for the cross that disappears under a flask in the greenhouses, for the probe’s film on the terrace, for the wreck’s bulkhead that wears away by eighty micrometres a year and for the gypsum crystals grown over millions of years. On an outcrop beside a boundary stone, along the path to the observatory, somebody has carved the sentence that in the laboratory is repeated as a rule: first how much, then how fast.

## The speed {#velocita}

The rate of reaction is the change in concentration per unit of time, divided by the coefficient and taken as positive. The average rate depends on the interval chosen; the instantaneous one is the slope of the curve, and the initial rate is the most useful value, because the products have no effect yet. It is measured by following a property linked to the concentration, such as the absorbance, the pressure or the conductivity, or by timing a clearly visible event.

## The factors {#fattori}

Five factors change the rate: the nature of the reactants, the concentration, the temperature, the contact surface in reactions between different phases and the presence of a catalyst. Collision theory explains them by counting the encounters and estimating what fraction has sufficient energy and orientation.

## The rate law {#legge}

$$v = k\,[\mathrm{A}]^m[\mathrm{B}]^n$$

The constant depends on the reaction and on the temperature, and its units reveal the overall order. The orders are measured with the method of initial rates, changing one concentration at a time, and coincide with the coefficients only in elementary steps.

## The integrated laws {#integrate}

| Order | Integrated law | Straight-line graph | $t_{1/2}$ |
|---|---|---|---|
| zero | $[\mathrm{A}] = [\mathrm{A}]_0 - kt$ | $[\mathrm{A}]$ against $t$ | $[\mathrm{A}]_0/2k$ |
| first | $\ln[\mathrm{A}] = \ln[\mathrm{A}]_0 - kt$ | $\ln[\mathrm{A}]$ against $t$ | $0.693/k$ |
| second | $1/[\mathrm{A}] = 1/[\mathrm{A}]_0 + kt$ | $1/[\mathrm{A}]$ against $t$ | $1/(k[\mathrm{A}]_0)$ |

The first order is the only one with a constant half-life, and describes every process in which each particle has, at every instant, the same probability of being transformed.

## The mechanisms {#meccanismi}

Almost no reaction takes place in a single collision. The mechanism is the sequence of elementary steps that adds up to the overall equation, and the slowest step dictates the rate law. The steady-state approximation makes it possible to obtain the rate law from a mechanism, by eliminating the concentrations of the intermediates.

## The mistakes that come back {#errori}

There are six, in the modules of {{pianeta}}. Reading the orders in the coefficients of the equation. Confusing average and instantaneous rate. Forgetting to divide by the coefficient when comparing the rates of two substances. Using a constant half-life for a reaction that is not first-order. Extrapolating a law outside the interval in which it was measured. Mistaking a mechanism compatible with the data for a proven mechanism.

## Links {#collegamenti}

The first module defined the rate and the ways of measuring it, the second the rate law with collisions and initial rates, the third the integrated laws and the mechanisms. The experiment in the greenhouses and the report from the mine determined orders in the laboratory; the probe’s data and the chronicle of the wreck measured them over weeks and years; the estimate of the crystals and the bridge of the crater took the same mathematics to geological times; the module on the limits said where the laws fall. There are two links with other units: temperature and activation energy are the subject of the next planet, and chemical equilibrium, that is, the point at which the two opposite rates balance, that of the planet after it.

## A guided example {#esempio}

A first-order reaction has a constant of $4.0 \times 10^{-3}$ per second. The half-life is $0.693/4.0 \times 10^{-3} \approx 173$ seconds. After ten minutes, that is, 600 seconds, $e^{-2.4} = 0.091$ is left, nine per cent. To get to one per cent takes $\ln(100)/4.0 \times 10^{-3} \approx 1150$ seconds, a little under twenty minutes. The students note that the time to go from 100 to 50 per cent and the time to go from 10 to 5 are equal: it is the signature of the first order.

## The numbers to remember {#numeri}

The factor $0.693$, that is, the natural logarithm of two, which links the constant to the half-life; the units of the constants for the three orders; the practical rule that a typical reaction doubles its rate every ten degrees; and the fact that three half-lives leave an eighth, seven leave less than one per cent.

## How to check a result {#controllo}

Before accepting a number it is best to submit it to four quick checks, which the modules have used several times.

The units: the rate constant must have the units of the order found, and a disagreement signals a mistake in the order or in the formula used.

The order of magnitude of the time: a first-order constant of $10^{-3}$ per second gives a half-life of about ten minutes, one of $10^{-6}$ about eight days, one of $10^{-9}$ twenty-two years. Keeping these three points in mind makes it possible to notice an absurd result at once.

The direction of the dependence: the rate must grow with the concentration, with the temperature and with the contact surface, and it must grow with the catalyst. A result that goes in the opposite direction indicates a mistake in sign or in calculation, or a further phenomenon to be explained.

The consistency between methods: the same order obtained from the initial rates and from the graphs, the same constant obtained from two trials with different concentrations. It is the check that the report from the abandoned mine made systematic.

## Questions {#esercizi}

::: esercizio The path of the calculation [base]
A first-order reaction has $k = 1.2 \times 10^{-2}$ per second. What is the half-life, and how much is left after three minutes?
>>> soluzione
$t_{1/2} = 0.693/1.2 \times 10^{-2} \approx 58$ seconds; after 180 seconds $e^{-2.16} = 0.115$ is left, 11.5 per cent.
:::

::: esercizio The order from the half-life [base]
A reaction halves in 100 seconds starting from 1.0 molar and in 200 starting from 0.50 molar. What is the order?
>>> soluzione
The half-life is inversely proportional to the initial concentration: the reaction is second-order.
:::
