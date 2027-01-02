---
unit: spazi-complessi-e-prodotto-tensoriale-1
titolo: Complex numbers and the tensor product
sottotitolo: Numbers with a direction, and the way to describe two things together
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Interference and composite systems
Two loudspeakers emit the same note. At one point of the room the sound is loud, one step further it almost disappears. By adding only two positive intensities this is impossible. What kind of numbers describes a wave? Second question: two biased coins are tossed together. How many numbers are needed to describe all the possibilities, and are the two numbers of the single coins always enough?
:::

The two questions open the two doors that are still closed on the way to quantum physics and quantum computing. The first asks for numbers with a size and a direction, which can reinforce or cancel each other: the **complex numbers**. The second asks how to build the space of a system made of two parts: the **tensor product**. The linear algebra seen so far remains valid almost word for word.

## The idea in words {#idea}

::: idea A complex number is a clock hand, two systems are a table
A complex number is an arrow in the plane, like the hand of a clock. Adding two numbers means placing the arrows one after the other; multiplying them means multiplying the lengths and adding the angles. Two arrows of equal length and opposite direction cancel, and so do two waves. When instead two systems are joined, the possibilities of the first cross with those of the second: a table is filled, and the numbers of the cells are products if the two systems ignore each other.
:::

A wardrobe with three shirts and four pairs of trousers contains twelve combinations. If I choose at random, and the shirt does not influence the trousers, the probability of a combination is the product. If instead I have precise tastes, some combinations appear often and others never, and the table must be filled in cell by cell.

The analogy has two limits.

- The probabilities of the combinations are positive numbers. In quantum systems the cells contain complex numbers, which can cancel one another.
- A clock hand moves in ticks and in one sense. A complex number can have any angle, and its length can change.

## The guided experiment {#esperimento}

::: previsione Non-factorisable joint distribution
Two coins give these results: heads-heads half of the time, tails-tails the other half, the other two never. Can the table $\begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$ be described by giving each coin its own probabilities and multiplying?
( ) Yes, with $\tfrac12$ and $\tfrac12$ for each.
( ) Yes, with suitably biased coins.
(x) No, no choice works.
( ) It depends on who tosses first.
>>> esito
With probabilities $(p,1-p)$ and $(q,1-q)$ the heads-tails cell equals $p(1-q)$, and must be zero: so $p=0$ or $q=1$. In the first case heads-heads equals zero, in the second tails-tails equals zero. In both the table is different. The two coins are **correlated**, and the description belongs to the pair.
:::

::: laboratorio circuiti
{"qubit":2,"porte":"RY(pi/3) 1; H 0","esempi":false,"strumenti":["ampiezze"]}
---
Two quantum systems, one per wire, with two possibilities each. The four bars are the four cells of the table. Advance one gate at a time and observe how the numbers of the first are shared among the possibilities of the second.
:::

After the first gate the top wire is described by about $(0.87;\;0.5)$ and the bottom one by $(1;\,0)$: the four cells are $0.87;\,0;\,0.5;\,0$. After the second the bottom wire becomes about $(0.71;\;0.71)$, and each cell is the product of a number of the first and one of the second. In this circuit the two wires ignore each other, and the table of four numbers is rebuilt from two pairs. Adding a gate that links them this possibility fails, as for the coins of the prediction.

## The formalism {#formalismo}

::: definizione Complex number
A **complex number** is $z=x+iy$, with $x,y$ real and $i^2=-1$. Its **conjugate** is $\bar z=x-iy$, the **modulus** is $|z|=\sqrt{x^2+y^2}$, and $z\bar z=|z|^2$. The set of complex numbers is denoted by $\mathbb{C}$.
:::

With **Euler's formula**, $e^{i\theta}=\cos\theta+i\sin\theta$, every non-zero number is written $z=re^{i\theta}$, where $r=|z|$ is the length of the arrow and $\theta$ its angle, called the **phase**. The product becomes transparent: $r_1e^{i\theta_1}\cdot r_2e^{i\theta_2}=r_1r_2\,e^{i(\theta_1+\theta_2)}$. Multiplying by $e^{i\theta}$ means rotating by $\theta$, and multiplying by $i$ means rotating by $90°$.

The space $\mathbb{C}^n$ contains the lists of $n$ complex numbers. Sums, multiples, independence, bases, matrices, determinants and eigenvalues work as in $\mathbb{R}^n$, with complex coefficients. Only the dot product changes, the subject of the next lesson.

::: definizione Tensor product of two vectors
Let $\vect{a}=(a_1,\dots,a_m)$ and $\vect{b}=(b_1,\dots,b_n)$. The **tensor product** $\vect{a}\otimes\vect{b}$ is the list of the $mn$ products $a_ib_j$, in order: first all those with $a_1$, then those with $a_2$, and so on.
:::

::: lettura Two pairs, four cells
{"w":400,"h":186,"items":[{"t":"rect","vuoto":true,"p":[150,14,84,32],"c":"force2","r":7,"parte":"b"},{"t":"text","p":[192.0,36],"s":"b₁","size":18,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[242,14,84,32],"c":"force2","r":7,"parte":"b"},{"t":"text","p":[284.0,36],"s":"b₂","size":18,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[62,58,70,38],"c":"force","r":7,"parte":"a"},{"t":"text","p":[97,83],"s":"a₁","size":18,"i":true,"c":"force","parte":"a"},{"t":"rect","vuoto":true,"p":[150,58,84,38],"c":"accent","r":5},{"t":"text","p":[192.0,83],"s":"a₁ b₁","size":17,"i":true,"c":"ax"},{"t":"text","p":[225,71],"s":"1","size":11,"c":"muted"},{"t":"rect","vuoto":true,"p":[242,58,84,38],"c":"accent","r":5},{"t":"text","p":[284.0,83],"s":"a₁ b₂","size":17,"i":true,"c":"ax"},{"t":"text","p":[317,71],"s":"2","size":11,"c":"muted"},{"t":"rect","vuoto":true,"p":[62,104,70,38],"c":"force","r":7,"parte":"a"},{"t":"text","p":[97,129],"s":"a₂","size":18,"i":true,"c":"force","parte":"a"},{"t":"rect","vuoto":true,"p":[150,104,84,38],"c":"accent","r":5},{"t":"text","p":[192.0,129],"s":"a₂ b₁","size":17,"i":true,"c":"ax"},{"t":"text","p":[225,117],"s":"3","size":11,"c":"muted"},{"t":"rect","vuoto":true,"p":[242,104,84,38],"c":"accent","r":5},{"t":"text","p":[284.0,129],"s":"a₂ b₂","size":17,"i":true,"c":"ax"},{"t":"text","p":[317,117],"s":"4","size":11,"c":"muted"},{"t":"text","p":[200,172],"s":"the small numbers give the order in the list","size":13.5,"c":"muted"}]}
---
$$\begin{pmatrix}\parte{a}{a_1}\\\parte{a}{a_2}\end{pmatrix}\otimes\begin{pmatrix}\parte{b}{b_1}\\\parte{b}{b_2}\end{pmatrix}=\begin{pmatrix}\parte{a}{a_1}\parte{b}{b_1}\\\parte{a}{a_1}\parte{b}{b_2}\\\parte{a}{a_2}\parte{b}{b_1}\\\parte{a}{a_2}\parte{b}{b_2}\end{pmatrix}$$

[a] $a_1,a_2$ : the numbers of the first system: each multiplies a whole copy of the second
[b] $b_1,b_2$ : the numbers of the second, which run faster
:::

The space of a composite system contains all these products and their sums too. Its dimension is the product of the two.

| Two systems | Joining the catalogues | Joining the systems |
|---|---|---|
| example | an arrow in the plane and a number | a coin and a die |
| description | one list after the other | the possibilities are multiplied |
| dimension | $m+n$ | $m\cdot n$ |
| three two-state systems | $6$ | $8$ |
| fifty two-state systems | $100$ | more than a million billion |

::: legge Separability criterion
A vector $(c_{11},c_{12},c_{21},c_{22})$ is a product $\vect{a}\otimes\vect{b}$ exactly when $c_{11}c_{22}=c_{12}c_{21}$. A vector of this kind is called **separable**.
:::

The condition is a zero determinant: the $2\times 2$ table of the $c_{ij}$ has rank at most $1$.

::: approfondimento Origin and use of complex numbers
Complex numbers were born in the sixteenth century as a device for solving equations of third degree, and for centuries they were called imaginary with a certain suspicion. Electrical engineering adopted them because an alternating current has an amplitude and a delay, just as an arrow has length and angle. In these cases they are a convenience: we could work with sines and cosines. In quantum mechanics they have a deeper role. The states of a system are described by complex amplitudes, probabilities are the squares of the moduli, and the phases, invisible when we look at a single amplitude, decide what happens when several amplitudes are added.
:::

## The proofs {#dimostrazione}

**The product adds the angles.** $(\cos\alpha+i\sin\alpha)(\cos\beta+i\sin\beta)=(\cos\alpha\cos\beta-\sin\alpha\sin\beta)+i(\sin\alpha\cos\beta+\cos\alpha\sin\beta)$, by $i^2=-1$. The two brackets are the addition formulas: the result is $\cos(\alpha+\beta)+i\sin(\alpha+\beta)$. The lengths $r_1$ and $r_2$ are multiplied separately. $\square$

**The condition for products.** If $c_{ij}=a_ib_j$, then $c_{11}c_{22}=a_1b_1a_2b_2=c_{12}c_{21}$.

Conversely, suppose $c_{11}c_{22}=c_{12}c_{21}$. If the table is all zero it is enough to take $\vect{a}=\vect{0}$. Otherwise one row is non-zero, say the first, $(c_{11},c_{12})$: we call it $\vect{b}$. The zero determinant says that the second row is a multiple $k$ of the first, so $c_{2j}=kb_j$. With $\vect{a}=(1,k)$ we have $c_{ij}=a_ib_j$. If the first row is zero and the second is not, we take $\vect{a}=(0,1)$ and $\vect{b}$ equal to the second row. $\square$

## Worked examples {#esempi}

::: esempio Sum of two waves out of phase
At one point the two waves arrive with amplitude $1$ and a phase difference $\theta$. How loud is the sound for $\theta=0°$, $90°$, $180°$?

**The sum.** $1+e^{i\theta}$, with intensity $|1+e^{i\theta}|^2=(1+\cos\theta)^2+\sin^2\theta=2+2\cos\theta$.

**The three cases.** $4$, $2$, $0$. A single source would give $1$: together they can give four times as much, or silence.

**The reading.** On average over the points of the room we find $2$, the sum of the intensities. Interference moves energy from one place to another, without creating it.
:::

::: esempio Power in polar form
Calculate $(1+i)^8$.

**The polar form.** $|1+i|=\sqrt2$ and the angle is $45°$: $1+i=\sqrt2\,e^{i\pi/4}$.

**The power.** $(\sqrt2)^8=16$ and $8\cdot45°=360°$: the result is $16$, a real number.

**The check.** $(1+i)^2=2i$, $(2i)^2=-4$, $(-4)^2=16$.
:::

::: esempio Joint distribution of a coin and a die
The coin has probabilities $(0.6;\;0.4)$, the die $(0.5;\;0.3;\;0.2)$. Write the description of the pair, if they ignore each other.

**The product.** $(0.30;\;0.18;\;0.12;\;0.20;\;0.12;\;0.08)$: six numbers, with sum $1$.

**The way back.** Adding the first three we recover $0.6$; adding the first and the fourth we recover $0.5$. From a description of the pair we can always obtain those of the parts, by adding over the possibilities of the other.

**The hard direction.** From the parts to the pair we can go only knowing that they are independent. The coins of the prediction have parts $\left(\tfrac12,\tfrac12\right)$, identical to those of two fair and separate coins, and the pair is something quite different.
:::

## Common mistakes {#errori}

::: errore Sum of the moduli
$|z+w|$ is in general smaller than $|z|+|w|$. With $z=1$ and $w=-1$ the sum is zero, while the moduli give $2$. The difference is the whole of interference.
:::

::: errore Sum of the dimensions of two systems
Three bits have $2\cdot2\cdot2=8$ configurations. Whoever thinks of $6$ is counting the drawers, while what we need is the combinations of what they contain.
:::

::: errore Order of the factors in the tensor product
$(1,2)\otimes(3,4)=(3,4,6,8)$ and $(3,4)\otimes(1,2)=(3,6,4,8)$. The numbers are the same and are in different places: we must decide at the start which system comes first.
:::

## Exercises {#esercizi}

::: esercizio Elementary operations on complex numbers [base]
With $z=3+4i$ and $w=1-2i$ calculate $z+w$, $zw$, $|z|$ and $\tfrac zw$.
>>> soluzione
**Sum and modulus.** $4+2i$ and $\sqrt{9+16}=5$.
---
**The product.** $3-6i+4i-8i^2=11-2i$.
---
**The quotient.** We multiply above and below by $\bar w=1+2i$: $\tfrac{(3+4i)(1+2i)}{5}=\tfrac{3+6i+4i-8}{5}=-1+2i$.
:::

::: esercizio Computation of a tensor product [base]
Calculate $(2,-1)\otimes(1,0,3)$ and state the dimension.
>>> soluzione
**The calculation.** Two copies of the second, multiplied by $2$ and by $-1$: $(2,0,6,-1,0,-3)$.
---
**The dimension.** $2\cdot3=6$.
:::

::: esercizio Recognition of product vectors [medio]
Which of these vectors are products: $(2,4,3,6)$; $(1,1,1,-1)$; $(0,0,5,-5)$? Find the factors when they exist.
>>> soluzione
**The first.** $2\cdot6=4\cdot3$: yes. $(2,3)\otimes(1,2)$.
---
**The second.** $1\cdot(-1)=-1$ and $1\cdot1=1$: no.
---
**The third.** $0=0$: yes. $(0,1)\otimes(5,-5)$.
:::

::: esercizio Fourth roots of unity [medio]
Find the four complex numbers with $z^4=1$ and calculate their sum. What changes with $z^n=1$?
>>> soluzione
**The solutions.** Length $1$, angle that multiplied by $4$ gives a multiple of $360°$: $1,\,i,\,-1,\,-i$.
---
**The sum.** $1+i-1-i=0$.
---
**In general.** With $\omega=e^{2\pi i/n}$ the solutions are $1,\omega,\dots,\omega^{n-1}$, the vertices of a regular polygon. The sum $S$ satisfies $\omega S=S$, because multiplying by $\omega$ permutes them, and with $\omega\neq1$ we get $S=0$.
:::

::: esercizio Parameters of product vectors [avanzato]
A vector of $\mathbb{C}^4$ is described by four complex numbers. How many free complex numbers are needed to describe a product $\vect{a}\otimes\vect{b}$ with $\vect{a},\vect{b}$ in $\mathbb{C}^2$? And for $n$ two-state systems?
>>> soluzione
**The naive count.** Two for $\vect{a}$ and two for $\vect{b}$: four.
---
**The redundancy.** $(c\,\vect{a})\otimes\left(\tfrac1c\vect{b}\right)$ is the same vector for every $c\neq0$. One parameter is superfluous: three remain.
---
**The comparison.** Three against four: the products are a thin part of the space, identified by the equation $c_{11}c_{22}=c_{12}c_{21}$.
---
**With $n$ systems.** The products have $2n-(n-1)=n+1$ parameters, the space $2^n$. With $n=10$ they are $11$ against $1024$: almost all the states of a composite system have no description by parts.
:::

## Did you get it? {#domande}

::: domanda Invariance of the modulus under rotation
A complex number is multiplied by $e^{i\theta}$. What changes?
( ) The length of the arrow. | $|e^{i\theta}|=\sqrt{\cos^2\theta+\sin^2\theta}=1$, so the modulus stays the same.
(x) The angle of the arrow. | The phase increases by $\theta$.
( ) Nothing. | This happens only when $\theta$ is a multiple of $360°$.
:::

::: domanda Dimension of ten joined systems
Ten systems are joined, each with three states. What is the dimension of the overall space?
( ) $30$ | It is the sum, which holds when lists are placed side by side.
( ) $1000$ | That would be $10^3$, that is three systems with ten states.
(x) $59\,049$ | $3^{10}$: every system triples the combinations.
:::

::: domanda Equal marginals and different distributions
Two pairs of coins have the same probabilities for every single coin. Do the two pairs behave in the same way?
( ) Yes, because the parts determine the whole. | The parts give only the row and column sums of the table.
(x) Not necessarily. | $\begin{pmatrix}\tfrac14&\tfrac14\\\tfrac14&\tfrac14\end{pmatrix}$ and $\begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$ have the same sums and different contents.
( ) No, never. | If in both pairs the coins ignore each other, the tables coincide.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A complex number is an arrow: in the product the lengths are multiplied and the angles are added.
- Arrows can cancel: this is interference.
- Linear algebra holds with complex coefficients too.
- Joining two systems the dimensions are multiplied, and $\vect{a}\otimes\vect{b}$ contains all the products.
- Almost all the vectors of the composite system escape the products; for two two-state systems $c_{11}c_{22}=c_{12}c_{21}$ decides.
:::

**Before this lesson**: [Linear combinations and independence](unit:spazi-basi-e-dimensione-1) and [Linear maps and matrices](unit:applicazioni-lineari-1).

**After this lesson**: [Hermitian product and unitary matrices](unit:spazi-complessi-e-prodotto-tensoriale-2).

**Further reading**: T. Needham, *Visual Complex Analysis*, the first chapter; R. Feynman, *QED: The Strange Theory of Light and Matter*, where amplitudes are told as clock hands.
