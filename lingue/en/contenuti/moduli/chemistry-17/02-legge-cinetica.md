---
id: m02
titolo: The law that links rate and concentrations
sottotitolo: Collision theory, the rate law with its constant and its orders, the method of initial rates by which the exponents are determined, and the reason why the orders cannot be read in the coefficients of the equation, told in the research station of {{pianeta}}
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: collision theory; rate law; rate constant; reaction order; method of initial rates; factors that change the rate; measuring velocity
fonti: M. Trautz, Das Gesetz der Reaktionsgeschwindigkeit, Zeitschrift für anorganische und allgemeine Chemie 96 (1916) 1-28; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 17B and 18A; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 2; Book of the galaxy, chapter “Reaction rate”, sections “Collision theory”, “The rate law” and “The method of initial rates”
---
## The station {#stazione}

The research station of {{pianeta}}, three hours by rover from the colony, has the kinetics bench: four small thermostatted reactors, each with its own spectrophotometer. Anjali Raghunathan takes Rasmus Thorvald’s class there for the lesson that, she says, separates those who can measure a rate from those who can predict it.

“The previous module taught you to measure how fast a reaction proceeds at a certain instant. Today the question is: if I double the concentration of a reactant, what happens to the rate?”

## Collisions {#urti}

The answer begins with an image. For two molecules to react they have to meet: collision theory, developed at the beginning of the twentieth century, builds kinetics on this simple idea. The number of encounters per second in a given volume grows with the number of particles present, and therefore with the concentrations.

Some collisions produce a reaction and many do not, and the theory recognises this with two conditions. The first is energy: the collision has to be violent enough to break the bonds that must be broken, and the fraction of collisions that are energetic enough depends strongly on the temperature, as the next chapter will show. The second is orientation: many molecules react only if they meet the right way round, and a collision with plenty of energy and the wrong direction bounces off without consequences.

The rate therefore turns out to be the product of three factors: how many collisions take place, what fraction has enough energy, what fraction has the right orientation. The first depends on the concentrations, the other two on the temperature and on the shape of the molecules, which at constant temperature stay fixed. It is from here that the form of the rate law is born.

## The rate law {#legge}

For many reactions, at constant temperature, the rate is proportional to the product of the concentrations of the reactants, each raised to a power:

$$v = k\,[\mathrm{A}]^m [\mathrm{B}]^n .$$

The constant $k$ is called the rate constant and depends on the reaction and on the temperature; the exponents $m$ and $n$ are the orders of reaction with respect to A and B, and their sum is the overall order.

Anjali writes on the board the warning she repeats in every course: orders are determined experimentally, and in general they differ from the coefficients of the balanced equation. The reaction between hydrogen and iodine, $\mathrm{H_2 + I_2 \rightarrow 2\,HI}$, has the rate law $v = k[\mathrm{H_2}][\mathrm{I_2}]$, with exponents equal to the coefficients; the one between hydrogen and bromine, written in the same way, has a complicated rate law, with an exponent of one half and a term in the denominator. The two equations look alike, their mechanisms are different, and kinetics reveals it.

## The units of the constant {#unita}

The units of $k$ depend on the overall order, because the rate always has the units of moles per litre per second.

| Overall order | Units of $k$ |
|---|---|
| zero | mol L⁻¹ s⁻¹ |
| first | s⁻¹ |
| second | L mol⁻¹ s⁻¹ |
| third | L² mol⁻² s⁻¹ |

The students notice the practical consequence: by reading the units of a rate constant in a table one knows the order of the reaction at once, without needing anything else. It is also a quick check on a calculation, because a result with the wrong units signals a wrong order.

## The method of initial rates {#iniziali}

The orders are determined with a series of trials in which one concentration at a time is changed and the initial rate is measured. Anjali shows one, done on the bench the week before, on a reaction between two solutions that the colony uses for treating metals.

| Trial | $[\mathrm{A}]_0$ (mol L⁻¹) | $[\mathrm{B}]_0$ (mol L⁻¹) | $v_0$ (mol L⁻¹ s⁻¹) |
|---|---|---|---|
| 1 | 0.100 | 0.100 | $2.0 \times 10^{-4}$ |
| 2 | 0.200 | 0.100 | $4.0 \times 10^{-4}$ |
| 3 | 0.100 | 0.200 | $8.0 \times 10^{-4}$ |
| 4 | 0.200 | 0.200 | $1.6 \times 10^{-3}$ |

The comparison between the first and second trials isolates A, because B is the same: doubling A doubles the rate, so the order with respect to A is one. The comparison between the first and the third isolates B: doubling B quadruples the rate, so the order with respect to B is two. The rate law is

$$v = k\,[\mathrm{A}][\mathrm{B}]^2 ,$$

of overall order three, and the fourth trial serves as a check: doubling both concentrations the rate ought to grow eight times, and it grows eight times.

The constant is obtained from any one of the rows: $k = v_0/([\mathrm{A}][\mathrm{B}]^2) = 2.0 \times 10^{-4}/(0.100 \times 0.0100) = 0.20$ litres squared per mole squared per second, with the units of the third order, as it had to be.

## When the ratio is not a whole number {#intero}

Rasmus asks what happens if, on doubling a concentration, the rate grows one and a half times instead of two or four. Anjali replies that the order is then fractional, and is obtained with logarithms:

$$m = \frac{\ln(v_2/v_1)}{\ln([\mathrm{A}]_2/[\mathrm{A}]_1)} .$$

With a ratio of rates of 1.5 and a ratio of concentrations of 2, the order is $\ln 1.5/\ln 2 \approx 0.58$, that is, about one half. Fractional orders are common in chain reactions and in those catalysed on a surface, and are a precious clue to the mechanism.

## Why orders differ from coefficients {#perche}

The reason lies in the mechanisms, which the next module will deal with. An overall reaction almost always takes place in several elementary steps, and the rate of the whole is dictated by the slowest step: the orders reflect that step and the species that take part in it, while the coefficients of the overall equation reflect the balance of the atoms.

Only for an elementary step, that is, for a reaction that really takes place in a single collision, do the orders coincide with the coefficients. It is the reason why a chemist who sees a rate law with orders equal to the coefficients suspects a single step, and one who sees a zero or fractional order knows that the mechanism is complex.

## Zero-order reactions {#zero}

One case deserves attention, because it seems absurd and yet is common. A zero order with respect to a substance means that the rate stays the same as its concentration varies. The substance is there and reacts, and adding more of it leaves the pace unchanged.

It happens when the slow step concerns something else. In reactions catalysed on a surface, when the catalyst is saturated, every active site is already occupied and the rate depends on the number of sites instead of on the concentration of the reactant: adding reactant puts more molecules in the queue. The same happens in reactions started by light, where the rate depends on the photons absorbed, and in many reactions catalysed by enzymes when the substrate is abundant.

Anjali shows the case that concerns the colony. The slow reactor has a solid catalyst, and at high concentrations its rate stops growing: the register of times shows eleven days per cycle at the design concentration, and twenty-two with the concentration doubled. Anyone who had tried to speed it up by loading more reactant would have occupied the plant for twice the time without gaining a gram a day.

## Checking a rate law {#verifica}

Once the orders have been determined, the law has to be checked on a trial that was not used to obtain it. It is what Anjali does with the fourth row of the table, and the principle holds in general: a law obtained from three measurements and checked on a fourth is much more solid than a law obtained from four measurements.

The second check is the constancy of $k$. Calculated row by row, the constant must come out equal within experimental error; if it grows or falls systematically as a concentration grows, the law chosen is wrong, and usually an order is missing or the term of a product that slows the reaction. On the station’s bench the four rows give 0.20, 0.20, 0.20 and 0.20 litres squared per mole squared per second, and that column of equal numbers counts as confirmation.

## What is worth remembering {#ricordare}

The rate is born of effective collisions, that is, collisions energetic enough and well oriented. The rate law links the rate to the concentrations with a constant and with experimental exponents. The units of the constant reveal the overall order. The method of initial rates determines the orders by changing one concentration at a time. The orders coincide with the coefficients only in elementary steps.

## The case of products that slow things down {#prodotti}

There is one last complication that the bench often meets. In some reactions the rate falls faster than the consumption of the reactants justifies, because a product slows the reaction, by occupying the catalyst or by forming the reactants again. The rate law then contains the concentration of a product with a negative exponent, or in the denominator.

The method of initial rates is immune to this problem, and it is the main reason why it is used: at time zero the products are not yet there, and the rate measured concerns only the reactants that were put into the vessel. If instead the law is obtained from a curve followed to the end, the effect of the products mixes with that of the reactants, and the orders that come out are apparent.

The check is simple: a trial is repeated adding a small quantity of the product from the beginning. If the initial rate falls, the product slows the reaction, and the rate law must contain it.

## Questions {#esercizi}

::: esercizio The orders from the trials [medio]
Three trials with initial rates: with A 0.10 and B 0.10 the rate is $1.0 \times 10^{-3}$; with A 0.20 and B 0.10 it is $2.0 \times 10^{-3}$; with A 0.10 and B 0.20 it is $1.0 \times 10^{-3}$. What is the rate law?
>>> soluzione
The order with respect to A is one, that with respect to B is zero: $v = k[\mathrm{A}]$, with $k = 1.0 \times 10^{-2}$ per second.
:::

::: esercizio The units [medio]
A rate constant is $3.5 \times 10^{-2}$ litres per mole per second. What is the overall order of the reaction? What is the rate with all the concentrations at 0.50 moles per litre, if the orders are one and one?
>>> soluzione
The overall order is two. The rate is $3.5 \times 10^{-2} \times 0.50 \times 0.50 = 8.8 \times 10^{-3}$ moles per litre per second.
:::
