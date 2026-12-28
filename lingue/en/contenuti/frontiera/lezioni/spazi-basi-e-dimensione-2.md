---
unit: spazi-basi-e-dimensione-2
titolo: Vector spaces, bases, dimension
sottotitolo: The rules shared by arrows, polynomials, signals and tables
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema What an arrow and a polynomial have in common
Two arrows are added by placing them one after the other. Two polynomials are added by collecting like terms. Two sounds are added when two instruments play together. They are very distant objects, and for each we can ask how many ingredients are needed to build them all. Is it better to solve the problem three times, or only once?
:::

Mathematics chooses the second road. It isolates the few rules that addition and multiplication by a number obey in all three cases, and reasons with those alone. Every theorem proved in this way holds for arrows, for polynomials, for sounds, and for objects that nobody has yet imagined. The price is a more abstract language, which examples make familiar.

## The idea in words {#idea}

::: idea Operations matter, the nature of the objects matters little
A vector space is a set in which linear combinations can be made without ever leaving it, with the rules of algebra we expect. A basis is a group of elements with which every other can be written in one way and only one. Once a basis is chosen, every object becomes a list of numbers, and the calculations are again the ones we already know.
:::

The same happens with chess: the pieces can be made of wood, of glass, or be dots of light on a screen. The game depends on the allowed moves, and whoever knows the moves can play on any board.

The analogy has two limits.

- The rules of chess are a convention. Those of a vector space are chosen because sums and multiples really behave like this in very many situations.
- The chess pieces are finite in number, with vectors we work in infinite sets. What makes them manageable is the basis, which often contains few elements.

## The guided experiment {#esperimento}

::: previsione How many numbers to describe a parabola
The polynomials of degree at most $2$ form a space. How many numbers are needed to identify one, and which group of polynomials is a basis?
( ) Two numbers, the highest degree and the leading coefficient; basis $x,\;x^2$.
(x) Three numbers; for example $1,\;x-1,\;(x-1)^2$ is a basis.
( ) Three numbers, and the only basis is $1,\;x,\;x^2$.
( ) Infinitely many numbers, one for each value of $x$.
>>> esito
A polynomial $a+bx+cx^2$ is identified by its three coefficients. The most convenient basis is $1,x,x^2$, and there are infinitely many others. With $1,\,x-1,\,(x-1)^2$ the coefficients are the value, the slope and half the curvature at the point $x=1$: a more useful description, if that point is of interest.
:::

::: laboratorio gauss
{"matrice":[[1,-1,1,3],[0,1,-2,4],[0,0,1,1]],"termini":true}
---
The laboratory converts $3+4x+x^2$ to the basis $1,\,x-1,\,(x-1)^2$. The first three columns contain the three elements of the new basis, the last the polynomial, all written with respect to $1,x,x^2$. Reduce and read the three coordinates.
:::

We find $8,\,6,\,1$, that is $3+4x+x^2=8+6(x-1)+(x-1)^2$. It can be checked in two ways. By expanding: $8+6x-6+x^2-2x+1=3+4x+x^2$. Or with derivatives: at $x=1$ the value is $1+4+3=8$ and the slope $2\cdot 1+4=6$. The matrix worked on polynomials without knowing what they were, because the coordinates were all it needed.

## The formalism {#formalismo}

::: definizione Vector space
A real **vector space** is a set $V$ with an addition and a multiplication by real numbers, whose results stay in $V$, such that: addition is commutative and associative, has a zero element $\vect{0}$ and every $\vect{v}$ has an opposite $-\vect{v}$; moreover $1\vect{v}=\vect{v}$, $a(b\vect{v})=(ab)\vect{v}$, $a(\vect{v}+\vect{w})=a\vect{v}+a\vect{w}$, $(a+b)\vect{v}=a\vect{v}+b\vect{v}$.
:::

Examples are $\mathbb{R}^n$, the polynomials $\mathcal{P}_n$ of degree at most $n$, the $m\times n$ matrices, sequences, functions defined on an interval.

::: definizione Subspace
A subset $U$ of $V$ is a **subspace** if it contains $\vect{0}$ and if, given two of its elements $\vect{u},\vect{w}$ and a number $c$, it also contains $\vect{u}+\vect{w}$ and $c\,\vect{u}$.
:::

A subspace is itself a vector space. Lines and planes of $\mathbb{R}^3$ are subspaces when they pass through the origin; the solutions of a homogeneous system always are.

::: definizione Basis and dimension
A **basis** of $V$ is an ordered group of independent vectors that generates $V$. If $V$ has a basis with $n$ elements, $n$ is called the **dimension** of $V$ and is written $\dim V=n$. The space that contains only $\vect{0}$ has dimension $0$.
:::

For the definition of dimension to make sense, all bases must have the same number of elements. This is the central law of the lesson.

::: legge All bases have the same number of elements
If $V$ is generated by $n$ vectors, every group of more than $n$ vectors of $V$ is dependent. Consequently two bases of $V$ have the same number of elements.
:::

::: lettura An object and its list of coordinates
{"w":460,"h":234,"items":[{"t":"text","p":[104,26],"s":"object","size":14,"c":"muted"},{"t":"text","p":[252,26],"s":"basis","size":14,"c":"muted"},{"t":"text","p":[384,26],"s":"coordinates","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[20,42,168,46],"c":"accent","r":9,"parte":"v"},{"t":"text","p":[104,61],"s":"arrow","size":12.5,"c":"muted"},{"t":"text","p":[104,79],"s":"(3, 3)","size":15,"c":"accent","parte":"v"},{"t":"arrow","p":[194,68,322,68],"c":"force","w":2.6,"parte":"b"},{"t":"text","p":[254,59],"s":"b₁, b₂","size":14,"i":true,"c":"force","parte":"b"},{"t":"rect","vuoto":true,"p":[328,42,112,46],"c":"force2","r":9,"parte":"c"},{"t":"text","p":[384,71],"s":"2, 1","size":16,"c":"force2","parte":"c"},{"t":"rect","vuoto":true,"p":[20,104,168,46],"c":"accent","r":9,"parte":"v"},{"t":"text","p":[104,123],"s":"polynomial","size":12.5,"c":"muted"},{"t":"text","p":[104,141],"s":"3 + 4x + x²","size":15,"c":"accent","parte":"v"},{"t":"arrow","p":[194,130,322,130],"c":"force","w":2.6,"parte":"b"},{"t":"text","p":[254,121],"s":"1, x, x²","size":14,"i":true,"c":"force","parte":"b"},{"t":"rect","vuoto":true,"p":[328,104,112,46],"c":"force2","r":9,"parte":"c"},{"t":"text","p":[384,133],"s":"3, 4, 1","size":16,"c":"force2","parte":"c"},{"t":"rect","vuoto":true,"p":[20,166,168,46],"c":"accent","r":9,"parte":"v"},{"t":"text","p":[104,185],"s":"sound","size":12.5,"c":"muted"},{"t":"text","p":[104,203],"s":"0.5 sin t + 2 sin 2t","size":15,"c":"accent","parte":"v"},{"t":"arrow","p":[194,192,322,192],"c":"force","w":2.6,"parte":"b"},{"t":"text","p":[254,183],"s":"sin t, sin 2t","size":14,"i":true,"c":"force","parte":"b"},{"t":"rect","vuoto":true,"p":[328,166,112,46],"c":"force2","r":9,"parte":"c"},{"t":"text","p":[384,195],"s":"0.5, 2","size":16,"c":"force2","parte":"c"}]}
---
$$\parte{v}{\vect{v}}=\parte{c}{c_1}\parte{b}{\vect{b}_1}+\parte{c}{c_2}\parte{b}{\vect{b}_2}+\dots+\parte{c}{c_n}\parte{b}{\vect{b}_n}\quad\longleftrightarrow\quad\parte{c}{(c_1,c_2,\dots,c_n)}$$

[v] $\vect{v}$ : the object: an arrow, a polynomial, a signal
[b] $\vect{b}_i$ : the elements of the basis, chosen once and for all
[c] $c_i$ : the coordinates, which are unique: with them we calculate as in $\mathbb{R}^n$
:::

| Space | A basis | Dimension |
|---|---|---|
| $\mathbb{R}^n$ | $\vect{e}_1,\dots,\vect{e}_n$ | $n$ |
| $\mathcal{P}_n$ | $1,x,\dots,x^n$ | $n+1$ |
| $m\times n$ matrices | a $1$ in one place and $0$ elsewhere | $mn$ |
| solutions of $A\vect{x}=\vect{0}$, $n$ unknowns | one solution for each free unknown | $n-\operatorname{rg}A$ |
| all polynomials | $1,x,x^2,\dots$ | infinite |

When we know the dimension $n$, half of the work is already done: $n$ independent vectors necessarily generate the whole space, and $n$ vectors that generate the space are necessarily independent. It is therefore enough to check one of the two properties.

::: approfondimento Other numbers in place of the reals
In the definition the coefficients are real numbers, and at no step does it really matter that they are: all we need is to be able to add, multiply and divide by non-zero numbers. We can therefore use complex numbers, as quantum mechanics does, or an arithmetic with only two numbers, $0$ and $1$, in which $1+1=0$. In this second case the vectors are words of bits, addition is the difference bit by bit, and a space of dimension $k$ contains exactly $2^k$ elements. Bases, dimension and theorems remain those of this lesson. This is how the codes that correct transmission errors are born.
:::

## The proofs {#dimostrazione}

**More than $n$ vectors are dependent.** Let $\vect{g}_1,\dots,\vect{g}_n$ be the generators and $\vect{v}_1,\dots,\vect{v}_m$ vectors of $V$ with $m>n$. Every $\vect{v}_j$ is written $\vect{v}_j=\sum_{i}a_{ij}\vect{g}_i$, for certain numbers $a_{ij}$. We look for coefficients $x_1,\dots,x_m$ such that $\sum_j x_j\vect{v}_j=\vect{0}$. Substituting,

$$\sum_j x_j\vect{v}_j=\sum_i\Bigl(\sum_j a_{ij}x_j\Bigr)\vect{g}_i.$$

It is enough for each bracket to be zero. This is a homogeneous system with $n$ equations and $m>n$ unknowns: there are at most $n$ pivots, so at least one unknown is free and the system has solutions other than the zero one. One of these gives the combination sought. $\square$

**Two bases have the same number of elements.** Let $B$ and $C$ be two bases, with $n$ and $m$ elements. $B$ generates and $C$ is independent, so $m\le n$. Swapping the roles, $n\le m$. Hence $m=n$. $\square$

**In dimension $n$, $n$ independent vectors are a basis.** If they did not generate $V$, there would be a vector outside their span, and adding it we would have $n+1$ independent vectors. But $V$ is generated by $n$ vectors, and the first part forbids it. $\square$

## Worked examples {#esempi}

::: esempio Subspaces and sets that are not
Which of these subsets of $\mathbb{R}^2$ are subspaces: the line $y=2x$, the line $y=2x+1$, the first quadrant?

**The line through the origin.** Adding $(a,2a)$ and $(b,2b)$ we get $(a+b,\,2(a+b))$, still on the line; the multiples too. It is a subspace of dimension $1$.

**The shifted line.** It lacks $\vect{0}$, so it is discarded at once.

**The quadrant.** It contains $\vect{0}$ and the sums, yet $-1\cdot(1,1)=(-1,-1)$ leaves it. One combination that escapes is enough to say no.
:::

::: esempio The polynomials that vanish at a point
Find a basis of the polynomials $p$ of $\mathcal{P}_2$ with $p(2)=0$.

**It is a subspace.** If $p(2)=0$ and $q(2)=0$, then also $(p+q)(2)=0$ and $(cp)(2)=0$.

**The condition.** With $p=a+bx+cx^2$ we require $a+2b+4c=0$: one equation in three unknowns, hence two free parameters. With $b=1,c=0$ we find $x-2$; with $b=0,c=1$ we find $x^2-4$.

**The result.** The dimension is $2$, one less than $\mathcal{P}_2$: every independent linear condition removes one dimension.
:::

::: esempio The symmetric matrices
A $2\times 2$ matrix is **symmetric** if it coincides with its transpose, that is $\begin{pmatrix}a&b\\b&d\end{pmatrix}$. What is their dimension?

**The decomposition.** $a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+d\begin{pmatrix}0&0\\0&1\end{pmatrix}$, with free coefficients: dimension $3$.

**In general.** For $n\times n$ matrices we choose the diagonal and the part above: $n+\tfrac{n(n-1)}{2}=\tfrac{n(n+1)}{2}$ numbers.
:::

::: esempio Three sounds and one too many
Are the functions $1$, $\cos 2t$ and $\sin^2 t$ independent?

**The suspicion.** Three different graphs suggest three ingredients. Trigonometry reminds us, however, that $\cos 2t=1-2\sin^2 t$.

**The relation.** $1\cdot 1-1\cdot\cos 2t-2\cdot\sin^2 t=0$ for every $t$. It is a zero combination with non-zero coefficients: the three functions are dependent, and generate a space of dimension $2$.

**Beware of “for every”.** Among functions, being equal to zero means being zero for all values of $t$. The functions $t$ and $t^2$ coincide at $t=1$, and are independent all the same.
:::

## Common mistakes {#errori}

::: errore Confusing a subspace with any subset
A circle, a segment, a parabola are subsets of the plane, and their combinations leave them. A subspace is closed under sums and multiples, which is why it is straight and passes through the origin.
:::

::: errore Confusing the dimension with the number of components
A plane through the origin in $\mathbb{R}^3$ has dimension $2$, although its vectors have three components. The dimension counts the free parameters.
:::

::: errore Believing that the basis is unique
What is unique is the number of elements. There are infinitely many bases, and choosing the right one is often the decisive step: eigenvectors, sine and cosine functions, orthonormal bases are all choices of this kind.
:::

## Exercises {#esercizi}

::: esercizio Subspace or not [base]
Which subsets of $\mathbb{R}^3$ are subspaces: $x+y+z=0$; $x+y+z=1$; $xy=0$?
>>> soluzione
**The first.** Yes: it is the set of solutions of a homogeneous equation, a plane through the origin.
---
**The second.** No: it lacks the zero vector.
---
**The third.** No: it contains $(1,0,0)$ and $(0,1,0)$, and the sum $(1,1,0)$ has $xy=1$.
:::

::: esercizio Counting dimensions [base]
Find the dimension of the diagonal $3\times 3$ matrices, of the upper triangular ones and of the symmetric ones.
>>> soluzione
**Diagonal.** Three free numbers: $3$.
---
**Upper triangular.** Diagonal and part above: $3+3=6$.
---
**Symmetric.** Once the upper triangular part is chosen, the rest is forced: $6$ again.
:::

::: esercizio A basis of a plane [medio]
Find a basis of the plane $2x-y+3z=0$ and the coordinates of $(1,5,1)$ with respect to it.
>>> soluzione
**The parameters.** From $y=2x+3z$: $(x,\,2x+3z,\,z)=x(1,2,0)+z(0,3,1)$.
---
**The basis.** $(1,2,0)$ and $(0,3,1)$ are independent and generate the plane.
---
**The coordinates.** $(1,5,1)$ belongs to the plane, because $2-5+3=0$. With $x=1$ and $z=1$: $(1,2,0)+(0,3,1)=(1,5,1)$, coordinates $(1,1)$.
:::

::: esercizio Three polynomials [medio]
Are the polynomials $1+x$, $x+x^2$, $1+x^2$ a basis of $\mathcal{P}_2$? Write $1$ as a combination of them.
>>> soluzione
**The determinant of the coordinates.** $\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$ has determinant $1(1-0)-0+1(1-0)=2$: the columns are independent.
---
**The basis.** Three independent elements in a space of dimension $3$: it is a basis.
---
**The combination.** $\tfrac12(1+x)-\tfrac12(x+x^2)+\tfrac12(1+x^2)=1$.
:::

::: esercizio Two planes that meet [avanzato]
$U$ and $W$ are subspaces of $\mathbb{R}^3$, both of dimension $2$. Prove that they share at least a line.
>>> soluzione
**The vectors.** Let $\vect{u}_1,\vect{u}_2$ be a basis of $U$ and $\vect{w}_1,\vect{w}_2$ a basis of $W$. They are four vectors of $\mathbb{R}^3$, hence dependent.
---
**The relation.** There are numbers, some different from zero, with $a_1\vect{u}_1+a_2\vect{u}_2+b_1\vect{w}_1+b_2\vect{w}_2=\vect{0}$.
---
**The common vector.** $\vect{v}=a_1\vect{u}_1+a_2\vect{u}_2=-(b_1\vect{w}_1+b_2\vect{w}_2)$ lies in $U$ and in $W$.
---
**It is not zero.** If it were zero, the independence of the two bases would give $a_1=a_2=b_1=b_2=0$, against the choice. All the multiples of $\vect{v}$ form the common line.
:::

## Did you get it? {#domande}

::: domanda A shortcut
In a space of dimension $5$ we find five independent vectors. What is left to check for them to be a basis?
( ) That they generate the space. | It is already guaranteed: if a vector were left out, adding it we would have six independent vectors.
( ) That they are perpendicular. | A basis can have any angles.
(x) Nothing. | The right number and independence are enough together.
:::

::: domanda Polynomials of exact degree
Do the polynomials of degree exactly $2$ form a vector space?
(x) No, because $x^2+(1-x^2)=1$ has degree $0$. | The sum of two elements leaves the set, which moreover lacks the zero polynomial.
( ) Yes, of dimension $3$. | The space of polynomials of degree at most $2$ has dimension $3$.
( ) Yes, of dimension $1$, with basis $x^2$. | The multiples of $x^2$ form a space, yet $x^2+x$ has degree $2$ and is left out.
:::

::: domanda Conditions and dimension
In $\mathcal{P}_3$ consider the polynomials with $p(0)=0$ and $p(1)=0$. What is the dimension of this subspace?
( ) $1$ | The starting space has dimension $4$, one more than the degree.
(x) $2$ | Two independent conditions remove two dimensions from $4$. A basis is $x(x-1)$, $x^2(x-1)$.
( ) $3$ | A single condition would leave dimension $3$; here there are two.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A vector space is a set closed under linear combinations, with the usual rules.
- A basis generates everything and is made of independent vectors; every object becomes the list of its coordinates.
- All the bases of a space have the same number of elements, the dimension.
- In dimension $n$, $n$ independent vectors are already a basis.
- Every independent linear condition lowers the dimension by one.
:::

**Before this lesson**: [Linear combinations and independence](unit:spazi-basi-e-dimensione-1).

**After this lesson**: [Construction and change of basis](unit:spazi-basi-e-dimensione-3), with the procedures for each case.

**Further reading**: S. Axler, *Linear Algebra Done Right*, the first two chapters; P. Halmos, *Finite-Dimensional Vector Spaces*.
