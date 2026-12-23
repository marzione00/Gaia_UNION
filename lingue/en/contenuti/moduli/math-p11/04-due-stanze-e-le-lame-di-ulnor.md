---
id: m04
titolo: Two rooms and the Ulnor blades
sottotitolo: An analogy between a reversible reaction and a group of people who pass between two connected domes, suggested by the blades of ice that sublimation sculpts; the flows in the two directions, equilibrium as the levelling of the flows, the ratio that fixes the composition and the sum that fixes the speed, the ice that disappears when the vapour does not come back and the limits of the comparison
tipo: analogia
livello: base
minuti: 35
luogo: raro:penitenti
concetti: reaction orders and reversible reactions; equilibrium constant and composition; first-order kinetics and half-life; microstates, multiplicity and entropy
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “L’ordine della reazione non si legge dai coefficienti” and “Composizione, attività e minimo di Gibbs”; the domes and their inhabitants are an invented example
---
## Blades of ice under the star {#penitenti}

A short distance from the colony {{colonia}} the ice forms a field of sharp blades, up to almost four metres high, aligned in rows from east to west and leaning towards the point where the star culminates at noon, high above the northern horizon. They are called penitentes, and they form where the air is cold and dry: here the mean temperature is {{Tc|0}} degrees, and the ice passes directly to the state of vapour without melting. In the hollows between the blades the light is reflected and concentrated, and the ice sublimes faster than on the crests: the hollows deepen, the blades rise. On Earth they form high up in the Andes, and the images of the New Horizons probe suggest similar blades, much larger, on the surface of Pluto.

Tecla Pedrazzini brings the class here to talk about a subject that seems far from ice: reactions that proceed in both directions. The ice that sublimes and the vapour that is deposited again on the ice are an example of a reversible transformation, and to understand it Tecla proposes a comparison with something more familiar.

## Two domes and a corridor {#cupole}

Imagine two of the colony’s domes, $A$ and $B$, joined by a corridor, with sixty people who spend the day there. Every minute each person who is in $A$ has a probability of 0.3 of passing to $B$, and each person who is in $B$ has a probability of 0.1 of returning to $A$; the decisions are independent. If at a certain instant there are $n_A$ people in $A$ and $n_B$ in $B$, in the next minute on average $0.3\,n_A$ people pass from $A$ to $B$ and $0.1\,n_B$ from $B$ to $A$.

At the beginning all the sixty people are in $A$. In the first minute on average eighteen pass towards $B$, and none returns. As $B$ fills, the return flow grows and the outward one decreases. The number of people in $B$ stops changing, on average, when the two flows level out:
$$0.3\,n_A=0.1\,n_B,\qquad\frac{n_B}{n_A}=3.$$
At equilibrium there are 45 people in $B$ and 15 in $A$. Arcangelo Iacobelli notes a detail: the people go on moving at equilibrium too, about four and a half a minute in each direction. Equilibrium is a levelling of flows, and nobody stays still. This is why we speak of dynamic equilibrium.

## The ratio and the sum {#rapporto}

The comparison becomes precise with the equations of kinetics. If $b$ is the mean number of people in $B$ and the time is measured in minutes, the change in time is the outward flow minus the return one:
$$b'=0.3\,(60-b)-0.1\,b=-0.4\,(b-45).$$
It is the same equation as that of a reversible reaction $A\rightleftharpoons B$ with constants $k_f=0.3$ and $k_b=0.1$ per minute. The solution that starts from $b=0$ is $b(t)=45\bigl(1-e^{-0.4t}\bigr)$: the distance from equilibrium is reduced by a factor $e$ every 2.5 minutes, and is halved every $\ln2/0.4\approx1.7$ minutes.

Two numbers therefore govern the system, and Tecla asks the class to separate their roles. The ratio $k_f/k_b=3$ decides the final composition: three people in $B$ for every person in $A$. The sum $k_f+k_b=0.4$ decides the speed with which the composition approaches equilibrium. If all the probabilities doubled, the ratio would still be 3 and the equilibrium the same, while the sum would double and the equilibrium would be reached in half the time. In chemistry the ratio between the rate constants of an elementary reaction is the equilibrium constant, and a catalyst, which speeds up both directions in the same proportion, changes the speed without changing the final composition.

## When the vapour does not come back {#vapore}

The ice of the penitentes behaves like a dome from which the people go out. Water molecules continually leave the surface of the ice, and some molecules of vapour return to it. In a cold closed box, with a piece of ice inside, the vapour accumulates until the return flow levels with the outgoing one: the pressure of the vapour reaches an equilibrium value, and the ice stops decreasing. In the open the situation is different. The dry wind carries the vapour away as soon as it forms, and the return flow stays small: it is as if the dome $B$ had a door open to the outside, through which people go out without returning. The ice then goes on losing molecules, and where the light heats it most, in the hollows, it loses them faster.

Arcangelo sums up the lesson of the penitentes: an equilibrium requires the system to be closed, or at least that what goes out can come back. In an open system the net flow may always stay in the same direction, and the shape of the ice records where that flow was strongest.

## Where the analogy stops {#limiti}

Tecla lists the differences. People choose, molecules do not: the probability that a molecule leaves depends on the temperature and grows very rapidly with it, so much so that a few degrees more appreciably change the speed of sublimation. The people are sixty, the molecules of a grain of ice are a number with some twenty digits. With sixty people the number in $B$ at equilibrium oscillates around 45 by about three or four units, and an instantaneous count might give 42 or 48; with an enormous number of molecules the relative oscillations become negligible, and the equilibrium composition appears constant. It is the same passage from the individual case to the mean behaviour that links the counting of microstates to entropy. Finally the analogy concerns a reaction of the simplest type, one molecule that turns into another; if two molecules had to meet in order to react, the flows would depend on the product of the quantities and the comparison with people who walk by themselves would no longer be enough.

## To check the analogy {#verifica}

::: esercizio Equal probabilities [base]
Eighty people pass between two domes with the same probability of 0.2 per minute in both directions. How many are found on average in each dome at equilibrium?
>>> soluzione
The flows level out when $0.2\,n_A=0.2\,n_B$, that is $n_A=n_B=40$. With equal constants the equilibrium constant is 1.
:::

::: esercizio A more convenient corridor [base]
The probabilities become 0.5 per minute from $A$ to $B$ and 0.1 from $B$ to $A$. What fraction of the people is in $B$ at equilibrium?
>>> soluzione
The ratio is $n_B/n_A=0.5/0.1=5$, so the fraction in $B$ is $5/6$. With sixty people, 50 in $B$ and 10 in $A$.
:::

::: esercizio The oscillations at equilibrium [medio]
At equilibrium each of the sixty people is in $B$ with probability $3/4$, independently of the others. Work out the standard deviation of the number of people in $B$ and the relative one. What would happen with six hundred thousand people?
>>> soluzione
The number in $B$ is binomial: standard deviation $\sqrt{60\cdot\frac34\cdot\frac14}\approx3.35$, that is about 7 per cent of 45. With six hundred thousand people the standard deviation would be $\sqrt{600{,}000\cdot0.1875}\approx335$, 0.07 per cent of 450,000: the relative oscillations decrease like the inverse of the square root of the number.
:::
