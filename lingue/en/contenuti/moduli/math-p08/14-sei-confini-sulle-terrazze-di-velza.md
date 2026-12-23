---
id: m14
titolo: Six borders on the Velza terraces
sottotitolo: Six situations in which the tools of the path stop guaranteeing the result; a convergence that is only local, a precision that no method exceeds, a problem that no algorithm makes stable, a calculated orbit that forgets the true one, a drawing that does not prove and an automatic derivative at the wrong points
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:travertino
concetti: basins of attraction in the complex plane; rounding and finite precision; conditioning; multiple roots; sensitivity to initial conditions; bifurcations; dual numbers and automatic differentiation
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Biforcazioni e limiti dell’esplorazione numerica”, “Condizionamento: quanto cambia la soluzione se cambia il dato”, “Tre radici e una trasformazione del piano complesso” and “Numeri duali: il valore e la sua variazione nello stesso calcolo”; the observations at the terraces are invented
---
## Pools that grow from their edges {#terrazze}

The Velza terraces are eight stepped pools of travertine, coming down one from another along a slope a few kilometres from the colony {{colonia}}. The underground water, rich in carbon dioxide, dissolves limestone at depth; when it springs out it loses the gas, and calcium carbonate is deposited. The deposit grows faster on the edges, where the water runs quickly and loses more gas: the edges rise and the pools stay full. Benvenuta Lazzarotto brings the class here for the last examination of the tools of the path. She points to an edge just higher than the others: it grows faster because it is already higher, and a small initial difference is amplified. In which situations do the iterations, the precision and the guarantees studied stop working?

## First border: a guarantee that holds nearby {#locale}

Newton’s method converges quadratically near a simple root, and for $z^3-1$ the proof has marked out discs of radius $\frac14$ around the three roots in which convergence is certain. Outside those discs the situation changes. The basins of attraction of the three roots extend far beyond, but their boundaries are intertwined: near every boundary point there are points of the three basins, on smaller and smaller scales. An initial point chosen near the boundary may lead to any of the roots, and a tiny error in the initial point changes the root found.

Soravi, a student who comes from the {{villaggio}}, asks whether there is an initial point that is always good. Benvenuta answers that for a generic polynomial no single point guarantees convergence to a root, and that there are points from which Newton cycles, like zero for $x^3-2x+2$. To find all the roots sets of initial points are needed, chosen with an analysis of the basins: the local guarantee does not become global by itself.

## Second border: the precision of the arithmetic {#precisione}

With a computer that keeps about sixteen decimal digits, like most of the colony’s computers, no method supplies a result with seventeen correct digits. Romualdo Pezzimenti, who is accompanying the class, shows Newton for the root of 2: the errors fall from $10^{-1}$ to $10^{-3}$, then to $10^{-6}$, then to $10^{-12}$, and at the next step they should arrive at $10^{-24}$; instead they stop around $10^{-16}$, and the following iterates oscillate in the last digit. Quadratic convergence describes the exact algorithm and stops holding when the error reaches the resolution of the operations.

The same border affects stopping criteria. A program that asks for a difference between iterates of less than $10^{-20}$ will never stop, because two distinct representable numbers near 1 differ by at least about $10^{-16}$. A tolerance should be chosen in relation to the precision of the arithmetic and to the scale of the solution.

## Third border: a problem that amplifies {#condizionamento}

Conditioning belongs to the problem. For the double root of $x^2-2x+1$, a perturbation of $10^{-16}$ in the constant term, unavoidable in a computer, moves the roots by about $10^{-8}$: half of the digits are lost before any algorithm. James Wilkinson showed at the end of the 1950s that even the simple and well-separated roots of a polynomial of degree twenty, the integers from 1 to 20, may move enormously for a tiny perturbation of one of the coefficients. A backward stable algorithm gives back the exact solution of a nearby problem; if the problem is ill conditioned, that solution may be far from the solution sought.

Benvenuta shows the possible remedy: reformulating the problem. If the roots of a polynomial serve to describe a physical quantity, it is sometimes best to work with the original data, for example with a matrix, instead of with the coefficients, which may be much more sensitive.

## Fourth border: a calculated orbit that forgets {#caos}

For the logistic map with $r=4$ the formula $x_n=\sin^2(2^n\theta_0)$ shows that every step doubles the angle, and in terms of binary digits it shifts the representation of the angle by one place. A computer that keeps about 53 binary digits loses one digit at every step: after some fifty iterations the calculated orbit no longer has any digit in common with the true orbit that starts from the same number. Romualdo checks it by calculating the same orbit with two different precisions: the two sequences stay close for some fifty steps and then separate completely.

Soravi asks whether simulations of chaotic systems are then useless. Benvenuta makes a distinction: the calculated orbit is wrong as a point-by-point prediction, but for many chaotic systems it stays close to some true orbit with a slightly different initial point, and average properties, such as the fraction of time spent in an interval, can be calculated reliably. Proving these properties requires theorems that go beyond the path.

## Fifth border: a drawing that does not prove {#disegni}

The bifurcation diagram of the logistic map is built with a finite number of parameters, a finite number of iterations and points of finite size. A cycle of period 64 and an orbit without a period produce the same cloud of points in the drawing; a long transient may look like a definitive behaviour. The same holds for the pictures of the Newton basins: a grid of coloured points suggests the boundaries, but does not resolve them, and an unclassified point may converge slowly, end up on a singularity or belong to a cycle.

Benvenuta fixes the rule: pictures serve for formulating questions, and the answers require arguments. The birth of the cycle of period two of the logistic map is proved by the algebra of the multiplier; the periodicity observed at $r=3.83$ requires an explicit check in order to become a theorem.

## Sixth border: derivatives at the wrong points {#derivate}

Dual numbers calculate the derivative of the function that the program carries out. If the program contains $|x|$ and is evaluated at zero, there is no derivative to be carried along, and the result depends on how the absolute value function was programmed. If the program chooses a branch with a condition, the derivative of the branch carried out ignores the jump that there may be on the border. If a loop stops when the difference between iterates falls below a tolerance, the number of steps changes in jumps as the data vary, and the function calculated may be discontinuous even when the exact solution is regular.

Romualdo cites an example: by automatically differentiating a program that solves an equation with ten steps of Newton we obtain the derivative of the ten steps, which near the solution approximates well the derivative of the solution, but may differ greatly from it if the steps have not yet arrived near the root. Differentiating the algorithm and differentiating the solution are different operations.

## What remains {#bilancio}

The six borders show what to check before trusting a number: whether the initial point falls where the guarantee holds, whether the precision required is compatible with the arithmetic, whether the problem itself amplifies errors, whether the prediction goes beyond the horizon allowed by the sensitivity, whether a picture is being used as a proof, whether the derivative calculated corresponds to the function of interest. Every border has a partial way out: sets of initial points, suitable tolerances, reformulations, average properties, proofs, checks on the branches and on the number of steps.

## Check questions {#controllo}

::: esercizio An impossible tolerance [base]
A program with about sixteen significant digits looks for a root close to 1000 and stops when two iterates differ by less than $10^{-15}$. Why may it never stop?
>>> soluzione
Near 1000 two distinct representable numbers differ by about $1000\cdot10^{-16}=10^{-13}$, more than the tolerance: the tolerance should be chosen relative to the scale of the solution.
:::

::: esercizio The horizon of the logistic map [base]
With an arithmetic of 24 binary digits, after how many iterations of $x\mapsto4x(1-x)$ does the calculated orbit lose every correct digit?
>>> soluzione
About one binary digit is lost per iteration: after about 24 iterations.
:::

::: esercizio The perturbed double root [medio]
By how much do the roots of $x^2-2x+1-\delta$ separate for $\delta=10^{-12}$? How many digits of the root are lost with respect to the precision of the datum?
>>> soluzione
The roots are $1\pm\sqrt\delta=1\pm10^{-6}$, separated by $2\cdot10^{-6}$. A perturbation at the twelfth digit moves the root at the sixth: half of the digits are lost.
:::
