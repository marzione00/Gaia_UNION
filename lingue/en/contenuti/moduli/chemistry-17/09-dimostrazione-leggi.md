---
id: m09
titolo: From how it changes to where it will be
sottotitolo: In an abandoned plant on {{pianeta}}, Anjali Raghunathan derives the integrated laws of the three orders starting from the differential laws, deduces the half-lives from them and shows why the slow step dictates the rate law of a mechanism in two steps
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: zero-order reactions; first-order reactions; second-order reactions; half-life; elementary steps and mechanism; rate law
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17B; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 3; J. E. House, Principles of Chemical Kinetics, 2nd edition, Academic Press, 2007, chapter 2; Book of the galaxy, chapter “Reaction rate”, sections “First-order reactions” and “Elementary steps and mechanism”
---
## The reactor at a standstill {#fermo}

Along the west tunnel there is the colony’s first reactor, idle for years and left in place with its stirrer and its taps. Anjali Raghunathan takes Rasmus Thorvald’s older students there because that vessel, she says, is the system to which all the formulas of the chapter refer: a closed volume, stirred, at constant temperature.

“You’ve used the three integrated laws. Today we derive them, because each comes from an integration of half a line and because knowing where they come from also says when they hold.”

## Zero order {#zero}

The differential law is

$$-\frac{\mathrm{d}[\mathrm{A}]}{\mathrm{d}t} = k ,$$

that is, the concentration falls at a constant pace. Separating the variables and integrating from zero to $t$:

$$\int_{[\mathrm{A}]_0}^{[\mathrm{A}]} \mathrm{d}[\mathrm{A}] = -k \int_0^t \mathrm{d}t \qquad \Longrightarrow \qquad [\mathrm{A}] = [\mathrm{A}]_0 - k\,t .$$

The half-life is obtained by setting $[\mathrm{A}] = [\mathrm{A}]_0/2$:

$$t_{1/2} = \frac{[\mathrm{A}]_0}{2k} ,$$

proportional to the initial concentration. The law holds as long as there is reactant: when it runs out the reaction stops abruptly, and the straight line would go to negative values, which make no sense.

## First order {#primo}

The differential law is

$$-\frac{\mathrm{d}[\mathrm{A}]}{\mathrm{d}t} = k\,[\mathrm{A}] .$$

Dividing by $[\mathrm{A}]$ and integrating:

$$\int_{[\mathrm{A}]_0}^{[\mathrm{A}]} \frac{\mathrm{d}[\mathrm{A}]}{[\mathrm{A}]} = -k \int_0^t \mathrm{d}t \qquad \Longrightarrow \qquad \ln\frac{[\mathrm{A}]}{[\mathrm{A}]_0} = -k\,t ,$$

that is, $[\mathrm{A}] = [\mathrm{A}]_0 e^{-kt}$. The half-life:

$$\frac{1}{2} = e^{-k t_{1/2}} \qquad \Longrightarrow \qquad t_{1/2} = \frac{\ln 2}{k} ,$$

which does not contain the initial concentration. Anjali underlines the point: the constancy of the half-life is an algebraic consequence of the form of the law, and much more than an observed regularity.

## The second order {#secondo}

With

$$-\frac{\mathrm{d}[\mathrm{A}]}{\mathrm{d}t} = k\,[\mathrm{A}]^2$$

one divides by $[\mathrm{A}]^2$ and integrates:

$$\int_{[\mathrm{A}]_0}^{[\mathrm{A}]} \frac{\mathrm{d}[\mathrm{A}]}{[\mathrm{A}]^2} = -k\,t \qquad \Longrightarrow \qquad \frac{1}{[\mathrm{A}]} - \frac{1}{[\mathrm{A}]_0} = k\,t .$$

The half-life is $t_{1/2} = 1/(k[\mathrm{A}]_0)$, inversely proportional to the initial concentration: a dilute solution takes much longer, and the tail of a second-order reaction is extremely long. It is the reason why removing the last traces of an impurity with a second-order reaction is almost impossible.

## The table of the three {#tabella}

| Order | Integrated law | Straight-line graph | $t_{1/2}$ |
|---|---|---|---|
| zero | $[\mathrm{A}] = [\mathrm{A}]_0 - kt$ | $[\mathrm{A}]$ against $t$ | $[\mathrm{A}]_0/2k$ |
| first | $\ln[\mathrm{A}] = \ln[\mathrm{A}]_0 - kt$ | $\ln[\mathrm{A}]$ against $t$ | $\ln 2/k$ |
| second | $1/[\mathrm{A}] = 1/[\mathrm{A}]_0 + kt$ | $1/[\mathrm{A}]$ against $t$ | $1/(k[\mathrm{A}]_0)$ |

## The slow step {#lento}

There remains to be proved the statement used in the modules: in a mechanism with one step much slower than the others, the overall rate law is that of the slow step.

Consider the mechanism

$$\mathrm{A + B \xrightarrow{\ k_1\ } I} \qquad \mathrm{I + C \xrightarrow{\ k_2\ } P} ,$$

with the first step much slower than the second. The intermediate I forms at a rate $k_1[\mathrm{A}][\mathrm{B}]$ and is consumed at a rate $k_2[\mathrm{I}][\mathrm{C}]$. Since the second step is extremely fast, every molecule of I is consumed almost at once, and its concentration stays tiny and almost constant: it is the steady-state approximation, by which the rate of formation equals that of consumption,

$$k_1[\mathrm{A}][\mathrm{B}] = k_2[\mathrm{I}][\mathrm{C}] .$$

The rate of formation of the product is $v = k_2[\mathrm{I}][\mathrm{C}]$, which by the equality just written is

$$v = k_1[\mathrm{A}][\mathrm{B}] .$$

The constant $k_2$ and the concentration of C have vanished: the rate law is that of the slow step, and the species that take part afterwards do not appear. It is the proof of the criterion used to interpret the orders.

## When the two steps have similar rates {#simili}

The last observation concerns the case in which no step dominates. The rate law then contains the constants of both, in a fraction, and the orders observed turn out fractional or dependent on the concentrations. The students recognise here the origin of the complicated rate laws mentioned in the second module, like that of the reaction between hydrogen and bromine.

Anjali closes by listing the hypotheses of the whole module: constant volume, constant temperature, complete mixing and a reaction that proceeds in one direction only. In a real reactor the first is violated with gases, the second with very exothermic reactions, the third in viscous liquids, and the fourth as soon as the reverse reaction becomes appreciable, that is, when equilibrium is approached.

## A fourth law: the reversible first order {#reversibile}

Anjali adds a proof that opens the way to the following planets. Consider a first-order reaction that proceeds in both directions,

$$\mathrm{A} \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \mathrm{B} ,$$

with the total concentration constant, $[\mathrm{A}] + [\mathrm{B}] = c_0$. The net rate of consumption of A is

$$-\frac{\mathrm{d}[\mathrm{A}]}{\mathrm{d}t} = k_1[\mathrm{A}] - k_{-1}[\mathrm{B}] = k_1[\mathrm{A}] - k_{-1}(c_0 - [\mathrm{A}]) .$$

The rate becomes zero when $k_1[\mathrm{A}] = k_{-1}[\mathrm{B}]$, that is, when the ratio between the concentrations is $k_1/k_{-1}$. That ratio is the equilibrium constant, and the proof shows the link that the following planets will develop: equilibrium is the point at which two opposite rates balance, and its constant is the ratio between two rate constants.

Integrating, one finds that the concentration approaches the equilibrium value exponentially, with a time constant of $1/(k_1 + k_{-1})$: the faster the two reactions, the sooner the system reaches equilibrium, independently of where that equilibrium lies.

The students note the consequence that Anjali considers the most important in the module: kinetics says when one arrives, thermodynamics says where. They are two independent questions, and two different measurements are needed to answer.

## Questions {#esercizi}

::: esercizio The half-life of the second order [avanzato]
A second-order reaction has $k = 0.25$ litres per mole per second. What are the half-lives starting from 1.0 and from 0.10 moles per litre?
>>> soluzione
$t_{1/2} = 1/(0.25 \times 1.0) = 4.0$ seconds and $1/(0.25 \times 0.10) = 40$ seconds: the dilute solution takes ten times as long.
:::

::: esercizio The steady state [avanzato]
In the module’s mechanism, what would change if the first step were extremely fast and the second slow?
>>> soluzione
The intermediate would build up and the rate would be $v = k_2[\mathrm{I}][\mathrm{C}]$, with $[\mathrm{I}]$ fixed by the first step: the rate law would contain C, which vanished in the previous case.
:::

::: esercizio The time to approach equilibrium [avanzato]
A reversible first-order reaction has $k_1 = 0.020$ and $k_{-1} = 0.005$ per second. What is the equilibrium constant, and with what time constant does the system approach it?
>>> soluzione
$K = k_1/k_{-1} = 4$; the time constant is $1/(k_1 + k_{-1}) = 1/0.025 = 40$ seconds.
:::
