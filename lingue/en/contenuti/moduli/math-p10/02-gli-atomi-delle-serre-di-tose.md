---
id: m02
titolo: The atoms of the Tose greenhouses
sottotitolo: An applied chapter on the balancing of reactions as a problem of linear algebra, starting from photosynthesis, from a biogas burner and from nitrification in the tanks of the greenhouses; the composition matrix, the stoichiometric vector in its null space, the extent of reaction and the limiting reactant, the charge row, the matrix of the reactions with the conserved quantities and the steady flows
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:serre
concetti: composition matrix and balancing; stoichiometric vector and null space; extent of reaction and limiting reactant; charge balance; conserved quantities and left null space; steady flows and right null space
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Atomi, reazioni e quantità conservate”, “Le colonne sono specie, le righe sono elementi” and “Le colonne diventano reazioni”; the quantities used in the greenhouses are invented
---
## The Tose greenhouses and their accounts {#serre}

The Tose greenhouses produce a part of the food of the colony {{colonia}}. Eight growers work there, and the light of the star, which at this distance is about six tenths of the light that the Earth receives from the Sun, is supplemented by red and blue lamps. Guendalina Carandini, the chemist of the greenhouses and of the bioreactors, keeps a register of the substances that come in and go out: the carbon dioxide absorbed by the plants, the oxygen they produce, the biogas burnt at night to heat the growing beds, the nitrogen salts dissolved in the tanks. Every entry of the register depends on a chemical equation, and every equation must be balanced before it becomes a reliable number. Rosalinda Sanfelice has brought the class to the greenhouses precisely to see how balancing is translated into a problem of linear algebra.

Before beginning, Guendalina makes clear what she means by balancing. In an ordinary chemical transformation the atoms of each element pass from one species to another, without appearing or disappearing; if there are ions in the reaction, the total charge stays the same too. They are the only conditions that we shall use. Balancing establishes a necessary compatibility between the formulas written; it leaves entirely open the speed of the reaction, its spontaneous direction and the heat that it exchanges. A balanced reaction may be impossible in practice, or extremely slow; an unbalanced reaction, on the other hand, is certainly written wrongly.

## Counting the atoms in the species {#composizione}

The reaction on which everything else rests is photosynthesis, which we shall write in the simplified form in which plants produce glucose:
$$\alpha\,\mathrm{CO_2}+\beta\,\mathrm{H_2O}\longrightarrow\gamma\,\mathrm{C_6H_{12}O_6}+\delta\,\mathrm{O_2}.$$
The species are already decided: the model excludes, for this equation, every other product. We build a composition matrix $E$ with one row per element and one column per species, in the order in which they are written; the box contains the number of atoms of that element in one molecule of that species:
$$E=\begin{pmatrix}1&0&6&0\\0&2&12&0\\2&1&6&2\end{pmatrix}\begin{matrix}\mathrm C\\\mathrm H\\\mathrm O\end{matrix}.$$
Corradino Scarpellini reads the columns as if they were reactions, and Guendalina corrects him at once: the columns describe the four species, each with its content of atoms. The first column says that a molecule of carbon dioxide contains one atom of carbon, none of hydrogen and two of oxygen. Reactions come into play only with the next step.

## The stoichiometric vector in the null space {#nucleo}

A reaction is represented by a stoichiometric vector $\nu$, which has one component per species: negative for the species consumed, positive for those produced. Here $\nu=(-\alpha,-\beta,\gamma,\delta)^T$. The product $E\nu$ counts, element by element, the atoms produced minus those consumed; the conservation of atoms is therefore written
$$E\nu=0.$$
The balanced stoichiometric vectors are exactly the elements of the null space of the composition matrix. The three equations are $\alpha=6\gamma$ for carbon, $2\beta=12\gamma$ for hydrogen and $2\alpha+\beta=6\gamma+2\delta$ for oxygen. The first two give $\alpha=6\gamma$ and $\beta=6\gamma$; substituting in the third, $12\gamma+6\gamma=6\gamma+2\delta$, so $\delta=6\gamma$. The null space has dimension one, and choosing the smallest positive integer coefficients we obtain
$$6\,\mathrm{CO_2}+6\,\mathrm{H_2O}\longrightarrow\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}.$$
Multiplying all the coefficients by the same positive number leaves the ratios unchanged, and so the reaction; the smallest integer multiple is a convention of writing. Multiplying them by a negative number, by contrast, would exchange reactants and products and would describe respiration, which consumes glucose and oxygen. The null space contains both directions; the sign is chosen by the chemist, on the basis of the process to be described.

The count also catches a very common mistake. To make the atoms come out right one might be tempted to change the subscripts of the formulas, writing for example $\mathrm{O_3}$ in place of $\mathrm{O_2}$. In the language of the matrix, this means changing a column of $E$, that is replacing one species with another. Coefficients multiply whole molecules; the formulas remain those of the species declared.

## When the null space has two dimensions {#bruciatore}

In nights of almost sixteen hours the growing beds are heated by a burner that uses the methane produced by the colony’s bioreactors, with oxygen collected from the greenhouses themselves. If the combustion is complete, methane becomes carbon dioxide and water; if oxygen is scarce, carbon monoxide also forms, a toxic gas. Guendalina wants to know what the balance of atoms alone allows when the possible products are three. The species, in order, are $\mathrm{CH_4}$, $\mathrm{O_2}$, $\mathrm{CO_2}$, $\mathrm{CO}$, $\mathrm{H_2O}$, and the composition matrix has three rows and five columns:
$$E=\begin{pmatrix}1&0&1&1&0\\4&0&0&0&2\\0&2&2&1&1\end{pmatrix}.$$
Its rank is three, so the null space has dimension $5-3=2$. With $\nu=(-a,-b,c,e,d)^T$, carbon gives $a=c+e$, hydrogen $d=2a$, oxygen $2b=2c+e+d$. Two quantities remain free, for example $c$ and $e$. Choosing $c=1$, $e=0$ we obtain complete combustion, $\mathrm{CH_4}+2\,\mathrm{O_2}\to\mathrm{CO_2}+2\,\mathrm{H_2O}$; choosing $c=0$, $e=2$ we obtain incomplete combustion, $2\,\mathrm{CH_4}+3\,\mathrm{O_2}\to2\,\mathrm{CO}+4\,\mathrm{H_2O}$. Every other balanced vector with these species is a combination of the two.

The conclusion is important for safety. The balance of atoms allows both combustions and all their mixtures: deciding how much of the methane becomes carbon monoxide is up to the conditions of the burner, the quantity of oxygen, the temperature and the mixing of the gases. Stoichiometry marks out the possibilities; the physics and chemistry of the flame choose among them.

## From molecules to moles {#avanzamento}

To pass to the quantities that are weighed, substances are measured in moles. A reaction that proceeds by an extent $\xi$, also measured in moles, changes the vector of the quantities according to
$$n=n_0+\nu\,\xi,$$
where $n_0$ is the vector of the initial quantities. The coefficients of $\nu$ are pure numbers, while $n$ and $\xi$ are measured in moles. The admissible values of $\xi$ are only those for which every component of $n$ stays greater than or equal to zero.

Suppose that the burner receives 4 mol of methane and 7 mol of oxygen, and that the combustion is complete. The quantities after an extent $\xi\ge0$ are $4-\xi$ for methane and $7-2\xi$ for oxygen, in moles. The first condition requires $\xi\le4$ mol, the second $\xi\le3.5$ mol. Oxygen is the limiting reactant: at most 3.5 mol of carbon dioxide and 7 mol of water form, and 0.5 mol of methane remain unburnt. Really reaching that limit is a further hypothesis, which concerns the efficiency of the burner; the linear system fixes only the maximum compatible with the atoms available.

With two reactions, the formula becomes $n=n_0+\nu_1\xi_1+\nu_2\xi_2$. If the methane burnt completely with the same 7 mol of oxygen, the extents would have to satisfy $\xi_1+2\xi_2=4$ for methane and $2\xi_1+3\xi_2=7$ for oxygen, with $\xi_1$ and $\xi_2$ the extents of the complete and of the incomplete combustion. It follows that $\xi_2=1$ mol and $\xi_1=2$ mol: 2 mol of carbon dioxide, 2 mol of carbon monoxide and 8 mol of water would form. It is an outcome allowed by the atoms and dangerous for those who work in the greenhouses; for this reason the burner is set with an excess of oxygen and a carbon monoxide sensor.

## Charge as an extra row {#carica}

In the tanks of the greenhouses nitrogen also reaches the plants as the ammonium ion, which certain bacteria turn into the nitrate ion by consuming oxygen. The species are $\mathrm{NH_4^+}$, $\mathrm{O_2}$, $\mathrm{NO_3^-}$, $\mathrm H^+$ and $\mathrm{H_2O}$. With the rows of nitrogen, hydrogen and oxygen alone, the matrix has rank three and the null space has dimension two: there are too many solutions. One of them is $2\,\mathrm{NH_4^+}+3\,\mathrm O_2\to2\,\mathrm{NO_3^-}+8\,\mathrm H^+$, which balances the atoms but turns two positive charges into six net positive charges.

The remedy is to add to $E$ a row with the charge number of every species: $(1,0,-1,1,0)$. Unlike the counts of atoms, these entries may be negative. The extended matrix has rank four, the null space has dimension one, and the balanced vector is $\nu=(-1,-2,1,2,1)^T$:
$$\mathrm{NH_4^+}+2\,\mathrm{O_2}\longrightarrow\mathrm{NO_3^-}+2\,\mathrm H^++\mathrm{H_2O}.$$
The check is quick: one atom of nitrogen on each side; four atoms of hydrogen on the left and $2+2$ on the right; four atoms of oxygen on the left and $3+1$ on the right; charge $+1$ on the left and $-1+2=+1$ on the right. The equation has a practical consequence that Guendalina knows well: for every mole of ammonium transformed two moles of hydrogen ions appear, and the water of the tanks becomes more acidic. The register of the greenhouses does indeed record the periodic additions of a base to bring the pH back to the value suited to the roots.

## The columns become reactions {#reazioni}

When several reactions involve the same species, their stoichiometric vectors are gathered as columns of a new matrix $S$, the stoichiometric matrix: it has one row per species and one column per reaction. The two matrices have different roles, and Rosalinda asks the class not to confuse them. In $E$ the rows are elements and the columns species; in $S$ the rows are species and the columns reactions. The product $ES$ is possible because the columns of $E$ and the rows of $S$ list the same species in the same order; if every reaction is balanced, $ES=0$.

In the closed greenhouse the main reactions are two: photosynthesis, during the hours of light, and the respiration of the plants and of the microorganisms of the soil, always. With the species $\mathrm{CO_2}$, $\mathrm{H_2O}$, $\mathrm{C_6H_{12}O_6}$, $\mathrm{O_2}$:
$$S=\begin{pmatrix}-6&6\\-6&6\\1&-1\\6&-6\end{pmatrix}.$$
The second column is the opposite of the first. With extents $\xi_1$ and $\xi_2$ the balance is $n=n_0+S\xi$, and only the difference $\xi_1-\xi_2$ counts: if in one day photosynthesis and respiration proceed by the same amount, the composition of the air returns to that of the morning.

## Conserved quantities and steady flows {#conservate}

A vector $\ell$ with $S^T\ell=0$ has a precious property: $\ell^Tn=\ell^Tn_0+\ell^TS\xi=\ell^Tn_0$. The combination $\ell^Tn$ stays constant whatever the admissible reactions do. These vectors form the left null space of $S$, the space of the conserved quantities. Since $ES=0$, every row of $E$ belongs to it: the total number of atoms of carbon, of hydrogen and of oxygen stays constant. In our example $S$ has rank one, so the left null space has dimension $4-1=3$, and the three rows of $E$, which are independent, generate the whole of it. In a closed greenhouse the only conserved quantities are the atoms.

It is not always so. If only complete combustion is admitted in the burner, the matrix $S$ has a single column, $(-1,-2,1,0,2)^T$, and the left null space has dimension four. To the three rows of the elements a fourth conserved quantity is added, the quantity of carbon monoxide, which that reaction leaves intact. A network that admits only certain transformations may conserve more than the chemistry of atoms imposes, and the left null space reveals it.

Mass too is found in this space. If $a$ is the vector of the molar masses of the elements, the molar masses of the species are $m=E^Ta$, and so $m^TS=a^TES=0$: the total mass $m^Tn$ stays constant, while the total number of molecules may change. In photosynthesis there are twelve molecules on the left and seven on the right, with the same mass.

The right null space of $S$, finally, contains objects of a different nature: vectors in the space of the reactions. If $v_1$ and $v_2$ are the speeds of the two reactions, in moles per second, the composition changes according to $\dot n=Sv$, and a steady situation requires $Sv=0$. Here the right null space is generated by $(1,1)^T$: it is enough that $v_1=v_2$, with photosynthesis and respiration proceeding at the same speed, without either of the two stopping. A vector of the right null space describes flows that balance one another, and leaves open the question whether those flows are compatible with the light available, with the temperature or with the quantity of plants. The null space describes the possibilities, and the model of growth chooses among them.

## Check questions {#controllo}

::: esercizio Urea in the tanks [base]
Urea, $\mathrm{CO(NH_2)_2}$, reacts with water forming ammonia and carbon dioxide. Build the composition matrix for the species $\mathrm{CO(NH_2)_2}$, $\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{CO_2}$ and find the smallest integer stoichiometric vector.
>>> soluzione
With the rows C, H, O, N the columns are $(1,4,1,2)$, $(0,2,1,0)$, $(0,3,0,1)$, $(1,0,2,0)$. Carbon gives $a=d$, nitrogen $c=2a$, hydrogen $b=a$, and oxygen is satisfied: $\mathrm{CO(NH_2)_2}+\mathrm{H_2O}\to2\,\mathrm{NH_3}+\mathrm{CO_2}$.
:::

::: esercizio The dimension of the null space [base]
A composition matrix has 3 independent rows and 6 columns. How many independent reactions can be written with those species? What changes if a charge row independent of the others is added?
>>> soluzione
The null space has dimension $6-3=3$: three independent reactions can be written, and every other balanced reaction is a combination of them. With an independent charge row the rank rises to four and the null space falls to dimension two.
:::

::: esercizio The burner with little oxygen [medio]
The burner receives 3 mol of methane and 5 mol of oxygen. Find the maximum extent of the complete combustion and the final quantities. Then suppose that all the methane burns, with both combustions: how many moles of carbon monoxide form?
>>> soluzione
With the complete combustion alone, $3-\xi\ge0$ and $5-2\xi\ge0$ give $\xi\le2.5$ mol: 0.5 mol of methane remain and 2.5 mol of carbon dioxide and 5 mol of water form. With both, $\xi_1+2\xi_2=3$ and $2\xi_1+3\xi_2=5$ give $\xi_2=1$ mol and $\xi_1=1$ mol: 1 mol of carbon dioxide, 2 mol of carbon monoxide and 6 mol of water form.
:::

::: esercizio A conserved quantity for those who measure gases [medio]
For the species $\mathrm{CO_2}$, $\mathrm{H_2O}$, $\mathrm{C_6H_{12}O_6}$, $\mathrm{O_2}$ and for photosynthesis alone, find a vector of the left null space of $S$ that is not a row of $E$ and interpret the conserved quantity.
>>> soluzione
The condition is $-6\ell_1-6\ell_2+\ell_3+6\ell_4=0$, satisfied for example by $\ell=(1,0,0,1)$: the sum of the moles of carbon dioxide and of oxygen stays constant. It is the combination of the rows of $E$ with coefficients $0$, $-1/4$, $1/2$, and so a consequence of the conservation of atoms.
:::
