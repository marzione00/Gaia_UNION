---
id: m09
titolo: Balancing with algebra
sottotitolo: In an abandoned outpost of {{pianeta}}, Olumide Adebayo turns the balancing of an equation into a system of linear equations, one for each element, solves it for the reaction of copper with nitric acid, and proves that a balanced equation conserves mass and that the limiting reactant is the one with the smallest extent
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: chemical equations and balancing; conservation of mass; extent of reaction; limiting reactant and excess reactant
fonti: R. Risteski, A new pseudoinverse matrix method for balancing chemical equations and their stability, Journal of the Korean Chemical Society 52 (2008) 223-238; IUPAC, Compendium of Chemical Terminology (Gold Book), entry “extent of reaction”; Book of the galaxy, chapter “Stoichiometry and limiting reactant”, sections “Writing and balancing an equation” and “The extent of a reaction”
---
## The wall of the outpost {#avamposto}

During an inspection of an abandoned outpost, a prospecting dome that has stood empty for years, Olumide Adebayo and Henrique Lacerda are waiting for a rescue vehicle to reach them. Henrique says that his students balance combustions well and get lost with more complicated reactions, such as that of copper with nitric acid, which produces a brown gas at the rim of the test tube. Olumide picks up a marker and shows that balancing by trial and error has a safer cousin: algebra.

## An unknown for every coefficient {#incognite}

The reaction is written with unknown coefficients:

$$a\,\mathrm{Cu} + b\,\mathrm{HNO_3} \longrightarrow c\,\mathrm{Cu(NO_3)_2} + d\,\mathrm{NO} + e\,\mathrm{H_2O} .$$

The equation is balanced if every element has the same number of atoms on the left and on the right. Every element therefore gives a linear equation:

$$\begin{aligned}
\text{copper:} &\quad a = c \\
\text{hydrogen:} &\quad b = 2e \\
\text{nitrogen:} &\quad b = 2c + d \\
\text{oxygen:} &\quad 3b = 6c + d + e
\end{aligned}$$

Four equations, five unknowns. The system leaves a scale free, and rightly so: if a set of coefficients balances the equation, twice that set balances it too, or half. One coefficient is therefore fixed at will and the others are obtained.

## The solution {#soluzione}

Olumide chooses $c = 3$, which has the advantage of avoiding fractions. From copper, $a = 3$. From hydrogen, $e = b/2$. From nitrogen, $d = b - 6$. Substituting in the equation for oxygen,

$$3b = 18 + (b - 6) + \frac{b}{2} \quad\Longrightarrow\quad \frac{3}{2}\,b = 12 \quad\Longrightarrow\quad b = 8 .$$

So $d = 2$ and $e = 4$, and the balanced equation is

$$\mathrm{3\,Cu + 8\,HNO_3 \longrightarrow 3\,Cu(NO_3)_2 + 2\,NO + 4\,H_2O} .$$

A final check counts the atoms: three of copper on each side, eight of hydrogen, eight of nitrogen on the left and $6 + 2$ on the right, twenty-four of oxygen on the left and $18 + 2 + 4$ on the right. Henrique notes that by trial and error it would have taken him quite a while to find the eight: the algebraic method finds it by itself.

## When the system says no {#impossibile}

The method has a second advantage: it says when an equation cannot be balanced. If the system allows only the solution with all the coefficients zero, the reaction as written is wrong, because a product or a reactant is missing, or a formula is written wrongly. If instead it allows two independent solutions, the equation really describes two overlapping reactions, which can take place in any proportions; in that case experimental data are needed to know how much of one and how much of the other takes place. Copper with concentrated nitric acid, for example, produces nitrogen dioxide instead of nitric oxide, and the two reactions mix according to the concentration.

## Mass is conserved {#massa}

Olumide then proves that a balanced equation automatically conserves mass. Writing the coefficients of the reactants with a minus sign and those of the products with a plus sign, $\nu_i$, the balance for every element says that the sum of the $\nu_i$ multiplied by the number of atoms of that element in the substance $i$ is zero. The molar mass of every substance is the sum of the masses of its atoms. Adding up, element by element, one obtains

$$\sum_i \nu_i\,M_i = 0 ,$$

that is, the mass of the products is equal to that of the reactants, for any balanced reaction. For copper: $3 \times 63.55 + 8 \times 63.01 = 694.7$ grams on the left, $3 \times 187.56 + 2 \times 30.01 + 4 \times 18.02 = 694.8$ on the right, equal within the rounding.

## The limiting reactant and the extent {#avanzamento}

Finally the proof of the criterion for the limiting reactant. With the extent $\xi$, the amount of every substance is $n_i = n_{i,0} + \nu_i\,\xi$. For a reactant, with $\nu_i$ negative, the amount decreases as $\xi$ grows, and reaches zero when $\xi = n_{i,0}/|\nu_i|$. No amount can become negative, so the extent stays at most equal to the smallest of these values:

$$\xi_{\max} = \min_i \frac{n_{i,0}}{|\nu_i|} .$$

The reactant that gives the minimum is the limiting one. It is exactly the practical rule of moles divided by coefficients, which thus turns out to be a consequence of the definition of extent.

## What the proof required {#richiesto}

Algebraic balancing uses only the conservation of the atoms of each element; the conservation of mass is a consequence of it; the criterion for the limiting reactant follows from the fact that amounts cannot be negative. Three practical rules of the modules thus become three theorems, proved in a night of waiting. Before the vehicle arrives, Henrique photographs the wall.

## Charge as an extra element {#carica}

Ionic equations require one more linear equation: besides the atoms, charge has to be conserved. Olumide tries it on the reaction with which laboratories measure iron in solution, permanganate oxidising the iron(II) ion under acidic conditions:

$$a\,\mathrm{MnO_4^-} + b\,\mathrm{Fe^{2+}} + c\,\mathrm{H^+} \longrightarrow d\,\mathrm{Mn^{2+}} + e\,\mathrm{Fe^{3+}} + f\,\mathrm{H_2O} .$$

Manganese gives $a = d$, iron $b = e$, oxygen $4a = f$, hydrogen $c = 2f$. They are four equations for six unknowns. Fixing $a = 1$ one obtains $d = 1$, $f = 4$, $c = 8$, while $b$ and $e$ stay free: the atoms alone leave the number of iron ions that react undetermined. Charge closes the system. On the left it is $-1 + 2b + 8$, on the right $2 + 3b$; setting them equal one obtains $b = 5$. The balanced equation is

$$\mathrm{MnO_4^- + 5\,Fe^{2+} + 8\,H^+ \longrightarrow Mn^{2+} + 5\,Fe^{3+} + 4\,H_2O} ,$$

with a charge of seventeen on each side. Charge behaves like an extra element, and the proof given for atoms holds for it too: its conservation adds a row to the system. The five-to-one ratio is the one that makes it possible to calculate the iron in a sample from the volume of permanganate consumed in a titration.

## When the solutions are infinite {#infinite}

The system can also have too many solutions. Olumide writes on the wall a reaction in which hydrogen and oxygen together form water and hydrogen peroxide:

$$a\,\mathrm{H_2} + b\,\mathrm{O_2} \longrightarrow c\,\mathrm{H_2O} + d\,\mathrm{H_2O_2} .$$

Hydrogen gives $2a = 2c + 2d$, oxygen $2b = c + 2d$. They are two equations for four unknowns, and even after fixing one coefficient another stays free: every choice of $d$ gives a different balanced equation. The chemical meaning is that that equation adds two independent reactions, $\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}$ and $\mathrm{H_2 + O_2 \rightarrow H_2O_2}$, and every combination of the two conserves the atoms. Algebra says that all the combinations are possible; which one really takes place is decided by the conditions of the reaction, that is, the catalyst, the temperature, the amounts of the reactants. When the system leaves more than one coefficient free, the equation describes several reactions together, and measurements are needed to know the amounts of the products.

## Questions {#esercizi}

::: esercizio Ethanol [avanzato]
Balance the combustion of ethanol with the algebraic method, $a\,\mathrm{C_2H_5OH} + b\,\mathrm{O_2} \rightarrow c\,\mathrm{CO_2} + d\,\mathrm{H_2O}$.
>>> soluzione
Carbon: $2a = c$; hydrogen: $6a = 2d$; oxygen: $a + 2b = 2c + d$. With $a = 1$: $c = 2$, $d = 3$, $2b = 4 + 3 - 1 = 6$, $b = 3$. The equation is $\mathrm{C_2H_5OH + 3\,O_2 \rightarrow 2\,CO_2 + 3\,H_2O}$.
:::

::: esercizio The maximum extent [avanzato]
Take 0.50 moles of copper and 1.0 mole of nitric acid. What is the maximum extent of the reaction balanced in the module, and which reactant is limiting?
>>> soluzione
For copper $0.50/3 \approx 0.167$, for the acid $1.0/8 = 0.125$: the maximum extent is 0.125 moles, and the limiting reactant is nitric acid.
:::

::: esercizio Copper and silver [avanzato]
Balance with the algebraic method, using charge as well, the equation $a\,\mathrm{Cu} + b\,\mathrm{Ag^+} \rightarrow c\,\mathrm{Cu^{2+}} + d\,\mathrm{Ag}$.
>>> soluzione
Copper gives $a = c$, silver $b = d$, charge $b = 2c$. With $a = 1$: $c = 1$, $b = 2$, $d = 2$. The equation is $\mathrm{Cu + 2\,Ag^+ \rightarrow Cu^{2+} + 2\,Ag}$.
:::
