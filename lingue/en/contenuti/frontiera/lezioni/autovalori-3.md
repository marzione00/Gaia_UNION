---
unit: autovalori-3
titolo: The diagonalisation procedure
sottotitolo: Changing basis to make a matrix easy
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Generic power of a matrix
A system changes at each step according to the matrix $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$. To know its state after $n$ steps we need the power $M^n$. Computing it for $n=2$ takes eight multiplications; for $n=50$ the direct calculation is long and hides the behaviour. Is there a formula that gives $M^n$ for any $n$?
:::

For a **diagonal** matrix the formula exists and is immediate. If there are only zeros off the diagonal, each coordinate evolves on its own and the power acts number by number:

$$\begin{pmatrix}3&0\\0&2\end{pmatrix}^{\!n}=\begin{pmatrix}3^n&0\\0&2^n\end{pmatrix}.$$

The matrix $M$ mixes the two coordinates, and in its powers the four numbers become entangled. This lesson shows how to untangle them: we change coordinates, choosing the eigendirections as axes, and in those coordinates $M$ becomes diagonal.

## The idea in words {#idea}

::: idea Translate, calculate, translate back
Along an eigenvector the matrix behaves like a number. If every vector can be written as a sum of pieces along the eigenvectors, it pays to work on the pieces: we split the vector, multiply each piece by its eigenvalue, and put them back together. **Diagonalising** a matrix means writing these three operations as a product of three matrices.
:::

The procedure resembles the work of someone who solves a problem set in a foreign language by going through their own. The question is translated into the language in which the reasoning is simple, the reasoning is done, and the answer is translated into the original language. The convenient language, here, is that of the eigendirections.

The analogy has two limits.

- A translation between languages loses nuances. A change of basis is exact: translating and translating back returns the same vector.
- Every problem can be told in another language. The language of the eigenvectors, instead, exists only if there are enough eigenvectors to form a basis. For the shear, which has a single direction, it is missing.

## The guided experiment {#esperimento}

Before the calculation it is worth observing what happens when the same matrix is applied many times. In the lab the button “Put v where Av is” moves $\vect{v}$ to the direction of its image, bringing the length back to $1$. The green dots mark the positions it has gone through.

::: previsione Limiting direction of an orbit
The matrix $M$ has eigenvectors $(2,1)$, with eigenvalue $3$, and $(1,1)$, with eigenvalue $2$. We start from $\vect{v}$ at $100°$ and apply $M$ many times. Towards which line does $\vect{v}$ go?
( ) That of $(1,1)$, because it is the closest.
(x) That of $(2,1)$.
( ) None: it keeps turning.
( ) It depends on the starting point.
>>> esito
The line is that of $(2,1)$, reached here in the opposite sense, at about $207°$. At each application the piece along $(2,1)$ is multiplied by $3$ and the one along $(1,1)$ by $2$. After $n$ steps the ratio of the two pieces has grown by a factor of $\left(\tfrac32\right)^n$, and the first prevails. All starting points behave in this way, except those that lie exactly on the line of $(1,1)$, where the piece along $(2,1)$ is absent.
:::

::: laboratorio autovettori
{"matrice":[[4,-2],[1,1]],"angolo":100,"direzioni":true}
---
Press “Put v where Av is” about ten times and watch how the dots crowd together. Then try the shear: there too $\vect{v}$ approaches a line, much more slowly.
:::

Computers use precisely this procedure, called the **power method**, to find the principal eigenvector of huge matrices. The speed depends on the ratio of the two eigenvalues that are largest in absolute value: the further apart they are, the fewer steps are needed.

## The formalism {#formalismo}

::: definizione Diagonalisable matrix
An $n\times n$ matrix $A$ is **diagonalisable** if there are a diagonal matrix $D$ and an invertible matrix $P$ such that $A=PDP^{-1}$.
:::

::: lettura Three matrices, three operations
{"w":440,"h":262,"items":[{"t":"text","p":[62,62],"s":"x","size":22,"i":true,"c":"ax"},{"t":"text","p":[372,62],"s":"Ax","size":22,"i":true,"c":"ax"},{"t":"text","p":[62,212],"s":"c","size":22,"i":true,"c":"ax"},{"t":"text","p":[372,212],"s":"Dc","size":22,"i":true,"c":"ax"},{"t":"arrow","p":[88,55,344,55],"c":"force","parte":"A"},{"t":"text","p":[216,44],"s":"A","size":19,"i":true,"c":"force","parte":"A"},{"t":"arrow","p":[62,78,62,186],"c":"force2","parte":"Q"},{"t":"text","p":[36,138],"s":"P⁻¹","size":18,"i":true,"c":"force2","parte":"Q"},{"t":"arrow","p":[88,205,344,205],"c":"force3","parte":"D"},{"t":"text","p":[216,196],"s":"D","size":19,"i":true,"c":"force3","parte":"D"},{"t":"arrow","p":[372,186,372,78],"c":"accent","parte":"P"},{"t":"text","p":[394,138],"s":"P","size":19,"i":true,"c":"accent","parte":"P"},{"t":"text","p":[216,24],"s":"original coordinates","size":13,"c":"muted"},{"t":"text","p":[216,246],"s":"coordinates along the eigenvectors","size":13,"c":"muted"}]}
---
$$\parte{A}{A}\,\vect{x}=\parte{P}{P}\;\parte{D}{D}\;\parte{Q}{P^{-1}}\,\vect{x}$$

The product is read from the right: the first to meet $\vect{x}$ is $P^{-1}$.
[Q] $P^{-1}$ : the translation into the new language; from the coordinates of $\vect{x}$ it obtains the coefficients $c$ along the eigenvectors
[D] $D$ : the easy calculation; it multiplies each coefficient by its eigenvalue
[P] $P$ : the translation back; it adds up the eigenvectors with the coefficients found
[A] $A$ : the direct transformation, which reaches the same point in a single step
:::

Let us follow a vector through the three steps, with the matrix $M$ of the problem. Its three matrices will be found shortly, in the examples; for now it is enough to know that the eigenvectors are $\vect{v}_1=(2,1)$ and $\vect{v}_2=(1,1)$, with eigenvalues $3$ and $2$. Take $\vect{x}=(5,3)$.

1. **Translate.** We look for the coefficients: $(5,3)=2\,(2,1)+1\,(1,1)$, so $c=(2,1)$.
2. **Calculate.** Each coefficient is multiplied by its eigenvalue: $2$ becomes $6$ and $1$ becomes $2$.
3. **Translate back.** We put the vector together again: $6\,(2,1)+2\,(1,1)=(14,8)$.

The direct product gives the same result: $M\vect{x}=(20-6,\;5+3)=(14,8)$. For a single step the direct route is shorter. For fifty steps it is enough to replace $3$ and $2$, in the second step, with $3^{50}$ and $2^{50}$.

The three matrices are built in a precise way.

- The **columns of $P$** are linearly independent eigenvectors. Indeed, multiplying $P$ by the coefficients $c_1,\dots,c_n$ gives $c_1\vect{v}_1+\dots+c_n\vect{v}_n$.
- The **diagonal of $D$** contains the eigenvalues, in the same order: the first eigenvalue is that of the first column of $P$, and so on.
- The matrix $P^{-1}$ is the inverse of $P$, and is computed after choosing $P$.

::: metodo Diagonalisation of an $n\times n$ matrix
1. Write the characteristic polynomial and find the eigenvalues with their algebraic multiplicities.
2. For each eigenvalue solve $(A-\lambda I)\vect{v}=\vect{0}$ and choose a basis of the eigenspace.
3. Count the eigenvectors found. If they are fewer than $n$ the matrix has no basis of eigenvectors and the procedure stops.
4. Put the eigenvectors in the columns of $P$ and the eigenvalues, in the same order, on the diagonal of $D$.
5. Compute $P^{-1}$ and verify. The quickest check is $AP=PD$, which avoids the inverse.
:::

The benefit shows at once in the powers. In the product $A^2=PDP^{-1}\,PDP^{-1}$ the two central factors cancel, because $P^{-1}P=I$. Repeating,

$$A^n=P\,D^n\,P^{-1}.$$

The power of a diagonalisable matrix has been reduced to the power of a few numbers.

## The proof {#dimostrazione}

::: legge Criterion for diagonalisability
An $n\times n$ matrix $A$ is diagonalisable if and only if it has $n$ linearly independent eigenvectors.
:::

**From the eigenvectors to the factorisation.** Let $\vect{v}_1,\dots,\vect{v}_n$ be independent eigenvectors, with $A\vect{v}_i=\lambda_i\vect{v}_i$. We build $P$ with these vectors as columns and $D$ with the eigenvalues on the diagonal. The product of $A$ and $P$ is done column by column:

$$AP=\big(A\vect{v}_1\;\cdots\;A\vect{v}_n\big)=\big(\lambda_1\vect{v}_1\;\cdots\;\lambda_n\vect{v}_n\big).$$

$PD$ too is read by columns: multiplying on the right by a diagonal matrix multiplies each column of $P$ by the corresponding number, so $PD=(\lambda_1\vect{v}_1\;\cdots\;\lambda_n\vect{v}_n)$. The two products coincide: $AP=PD$. The columns of $P$ are independent, hence $P$ is invertible, and multiplying on the right by $P^{-1}$ we obtain $A=PDP^{-1}$.

**From the factorisation to the eigenvectors.** Let $A=PDP^{-1}$. Then $AP=PD$. The $i$-th column of this equality says $A\vect{p}_i=d_i\vect{p}_i$, where $\vect{p}_i$ is the $i$-th column of $P$. The columns of an invertible matrix are independent and therefore non-zero: they are $n$ independent eigenvectors. $\square$

::: approfondimento Diagonalisability and independent eigenvectors
Eigenspaces of different eigenvalues share only the zero vector, and the union of their bases is an independent set. The independent eigenvectors are therefore as many as the sum of the geometric multiplicities. Over the complex numbers the sum of the algebraic multiplicities is $n$. The matrix is diagonalisable exactly when, for every eigenvalue, the two multiplicities coincide.
:::

## Worked examples {#esempi}

::: esempio Closed formula for $M^n$
Diagonalise $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ and derive $M^n$.

**Eigenvalues and eigenvectors.** The previous lesson found $\lambda=3$ with $(2,1)$ and $\lambda=2$ with $(1,1)$. The eigenvalues are distinct, so the eigenvectors are independent and the procedure goes through.

**The matrices.** We put the eigenvectors in columns:

$$P=\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad D=\begin{pmatrix}3&0\\0&2\end{pmatrix},\qquad P^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}.$$

The inverse is found at once because $\det P=2\cdot 1-1\cdot 1=1$: we swap the numbers on the diagonal and change the sign of the other two.

**The check.** $MP=\begin{pmatrix}6&2\\3&2\end{pmatrix}$ and $PD=\begin{pmatrix}6&2\\3&2\end{pmatrix}$. They coincide.

**The power.** Substituting $D^n$ and multiplying,

$$M^n=P\begin{pmatrix}3^n&0\\0&2^n\end{pmatrix}P^{-1}=\begin{pmatrix}2\cdot 3^n-2^n&-2\cdot 3^n+2\cdot 2^n\\3^n-2^n&-3^n+2\cdot 2^n\end{pmatrix}.$$

**Verifying a case.** For $n=1$ we recover $M$: $6-2=4$, $-6+4=-2$, $3-2=1$, $-3+4=1$. For $n=5$, with $3^5=243$ and $2^5=32$, we obtain $M^5=\begin{pmatrix}454&-422\\211&-179\end{pmatrix}$.

**What we read in it.** For large $n$ the terms with $3^n$ dominate. The two columns become almost multiples of $(2,1)$, the eigenvector of the larger eigenvalue: this is what the lab has shown.
:::

::: esempio Diagonalisable matrix with a double eigenvalue
Diagonalise $A=\begin{pmatrix}2&0&0\\1&2&1\\-1&0&1\end{pmatrix}$.

**The polynomial.** Expanding along the first row, which contains two zeros, $p(\lambda)=(2-\lambda)\big[(2-\lambda)(1-\lambda)-0\big]=(2-\lambda)^2(1-\lambda)$. The eigenvalue $2$ is double, so its directions have to be counted.

**The eigenspace of $2$.** The matrix $A-2I=\begin{pmatrix}0&0&0\\1&0&1\\-1&0&-1\end{pmatrix}$ gives a single condition, $x+z=0$. Two unknowns stay free, $y$ and $z$: the eigenspace is a plane, and a basis for it is $(0,1,0)$, $(1,0,-1)$. The geometric multiplicity is $2$, like the algebraic one.

**The eigenspace of $1$.** From $A-I=\begin{pmatrix}1&0&0\\1&1&1\\-1&0&0\end{pmatrix}$ we get $x=0$ and $y+z=0$: the line of $(0,1,-1)$.

**The matrices.** Three independent eigenvectors are enough:

$$P=\begin{pmatrix}0&1&0\\1&0&1\\0&-1&-1\end{pmatrix},\qquad D=\begin{pmatrix}2&0&0\\0&2&0\\0&0&1\end{pmatrix}.$$

**The comparison.** The matrix $T$ of the previous lesson also had a double eigenvalue equal to $2$, and it had a single direction. The polynomial alone is not enough to decide: we have to look at the eigenspaces.
:::

## Common mistakes {#errori}

::: errore Different orders in $P$ and in $D$
If the first column of $P$ is the eigenvector of $3$ and the first number of $D$ is $2$, the product $PDP^{-1}$ gives another matrix. The order can be chosen freely, provided it is the same in the two matrices. The check $AP=PD$ reveals the swap at once.
:::

::: errore Swap of $PDP^{-1}$ and $P^{-1}DP$
The two expressions look equivalent and give different results. To remember the right order it is enough to follow the vector: it first meets $P^{-1}$, which takes it to the coordinates of the eigenvectors, and so $P^{-1}$ stands on the right.
:::

::: errore Diagonalisability confused with invertibility
They are independent properties. The shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ is invertible and resists diagonalisation. The projection $\begin{pmatrix}1/2&1/2\\1/2&1/2\end{pmatrix}$ can be diagonalised and has no inverse, because it has eigenvalue $0$. Invertibility depends on the absence of the eigenvalue zero; diagonalisability on the number of eigenvectors.
:::

## Exercises {#esercizi}

::: esercizio Matrix from a given diagonalisation [base]
Compute $A=PDP^{-1}$ with $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $D=\begin{pmatrix}3&0\\0&1\end{pmatrix}$.
>>> soluzione
**The inverse.** $\det P=-1-1=-2$, so $P^{-1}=-\tfrac12\begin{pmatrix}-1&-1\\-1&1\end{pmatrix}=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
---
**The first product.** $PD=\begin{pmatrix}3&1\\3&-1\end{pmatrix}$: the first column of $P$ has been multiplied by $3$, the second by $1$.
---
**The second product.** $PDP^{-1}=\tfrac12\begin{pmatrix}3+1&3-1\\3-1&3+1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. It is the matrix with which the station began.
:::

::: esercizio Complete diagonalisation [base]
Diagonalise $B=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, writing $P$, $D$ and $P^{-1}$.
>>> soluzione
**The eigenvalues.** Trace $7$, determinant $10$: $\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$, so $5$ and $2$.
---
**The eigenvectors.** For $5$: $B-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}$ gives $(1,1)$. For $2$: $B-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}$ gives $(1,-2)$.
---
**The matrices.** $P=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$ and $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$. The check: $BP=\begin{pmatrix}5&2\\5&-4\end{pmatrix}=PD$.
---
**The inverse.** $\det P=-3$, so $P^{-1}=-\tfrac13\begin{pmatrix}-2&-1\\-1&1\end{pmatrix}=\tfrac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}$.
:::

::: esercizio Third power by diagonalisation [medio]
Use the previous diagonalisation to compute $B^3$. Compare with the direct calculation.
>>> soluzione
**The powers of the numbers.** $D^3$ has $5^3=125$ and $2^3=8$ on the diagonal.
---
**The first product.** $PD^3=\begin{pmatrix}125&8\\125&-16\end{pmatrix}$.
---
**The second product.** $B^3=\tfrac13\begin{pmatrix}250+8&125-8\\250-16&125+16\end{pmatrix}=\begin{pmatrix}86&39\\78&47\end{pmatrix}$.
---
**The comparison.** $B^2=\begin{pmatrix}18&7\\14&11\end{pmatrix}$ and $B^2B=\begin{pmatrix}72+14&18+21\\56+22&14+33\end{pmatrix}=\begin{pmatrix}86&39\\78&47\end{pmatrix}$. The results agree.
:::

::: esercizio Square root of a matrix [medio]
Find a matrix $R$ such that $R^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$.
>>> soluzione
**The idea.** If $A=PDP^{-1}$ and $E$ is a diagonal matrix with $E^2=D$, then $R=PEP^{-1}$ satisfies $R^2=PE^2P^{-1}=A$. It is enough to take the root of the eigenvalues.
---
**The eigenvalues.** Trace $10$, determinant $9$: $\lambda=9$ and $\lambda=1$, with eigenvectors $(1,1)$ and $(1,-1)$.
---
**The choice of roots.** $E$ has $3$ and $1$ on the diagonal.
---
**The result.** $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ is the matrix of the first exercise, and $E$ coincides with its $D$. So $R=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Indeed $R^2=\begin{pmatrix}4+1&2+2\\2+2&1+4\end{pmatrix}$. Choosing $-3$ or $-1$ gives three more roots.
:::

::: esercizio Cayley-Hamilton theorem [avanzato]
Let $A$ be diagonalisable with characteristic polynomial $p$. Prove that $p(A)$ is the zero matrix, where in $p(A)$ the constant term is multiplied by $I$. Use the result to compute $M^{-1}$ when $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$.
>>> soluzione
**The polynomial and the diagonalisation.** Since $A^k=PD^kP^{-1}$, adding up the terms we have $p(A)=P\,p(D)\,P^{-1}$.
---
**The polynomial of a diagonal matrix.** $p(D)$ is diagonal, with $p(\lambda_1),\dots,p(\lambda_n)$ on the diagonal. Each $\lambda_i$ is a root of $p$, so all these numbers are zero. Hence $p(A)=P\cdot 0\cdot P^{-1}=0$.
---
**The application.** For $M$ we have $p(\lambda)=\lambda^2-5\lambda+6$, so $M^2-5M+6I=0$. Moving the first terms to the right, $6I=5M-M^2=M(5I-M)$.
---
**The inverse.** Hence $M^{-1}=\tfrac16(5I-M)=\tfrac16\begin{pmatrix}1&2\\-1&4\end{pmatrix}$. The check: $M\begin{pmatrix}1&2\\-1&4\end{pmatrix}=\begin{pmatrix}4+2&8-8\\1-1&2+4\end{pmatrix}=6I$. The result extends to every square matrix: it is the Cayley-Hamilton theorem.
:::

## Did you get it? {#domande}

::: domanda Non-diagonalisability of the shear
Why does the matrix $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ have no diagonalisation?
( ) Because its determinant is $1$. | The determinant has nothing to do with it: the identity matrix has determinant $1$ and is already diagonal.
( ) Because symmetry is absent. | $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ lacks symmetry too, and yet it can be diagonalised. Symmetry guarantees diagonalisation, and many other matrices admit it.
(x) Because the eigenvectors all lie on a single line. | The only eigenvalue is $1$, and its eigenspace is the line of $(1,0)$. A basis of the plane needs two directions.
:::

::: domanda Permutation of the columns of $P$
In a correct diagonalisation $A=PDP^{-1}$ the first and second columns of $P$ are swapped. What must be done for the equality to stay true?
(x) Swap the first and second numbers on the diagonal of $D$ as well. | Each eigenvalue must occupy the same place as its eigenvector. $P^{-1}$ must also be recomputed from the new $P$.
( ) Change the sign of $D$. | Swapping the columns changes the sign of the determinant of $P$, and the eigenvalues stay the same.
( ) Nothing: the order of the columns does not matter. | The order can be chosen freely, provided it is the same in $P$ and in $D$. Changing it in $P$ alone breaks the correspondence.
:::

::: domanda Asymptotic behaviour of the powers
A $2\times 2$ matrix is written $PDP^{-1}$ with $D=\begin{pmatrix}1&0\\0&\tfrac12\end{pmatrix}$. What happens to $A^n$ as $n$ grows?
( ) It tends to the zero matrix. | Only the part tied to $\tfrac12$ tends to zero. The eigenvalue $1$ stays $1$ at every power.
(x) It tends to a matrix that preserves the vectors along the first eigendirection and annihilates those along the second. | $D^n$ tends to $\begin{pmatrix}1&0\\0&0\end{pmatrix}$, and $PD^nP^{-1}$ tends to the projection onto the first eigendirection, parallel to the second.
( ) It grows without bound. | Growth requires an eigenvalue of modulus greater than $1$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Diagonalising means writing $A=PDP^{-1}$, with the eigenvectors in the columns of $P$ and the eigenvalues, in the same order, in $D$.
- The product is read from the right: translate, calculate, translate back.
- The diagonalisation exists when there are $n$ independent eigenvectors. With eigenvalues that are all distinct the condition is automatic.
- Powers become easy: $A^n=PD^nP^{-1}$.
- The check to make every time is $AP=PD$.
:::

**Before this lesson**: [Characteristic polynomial and eigenspaces](unit:autovalori-2).

**After this lesson**: [Dynamical systems and stochastic matrices](unit:autovalori-4), with populations, web pages, sequences and oscillations.

**Elsewhere in the cluster**: when the matrix is symmetric the eigenvectors can be chosen perpendicular to one another and of length $1$, and $P^{-1}$ is obtained by exchanging rows and columns. This is the spectral theorem, which has a station of its own.

**Further reading**: G. Strang, *Introduction to Linear Algebra*, the sections on diagonalisation and on the powers of a matrix.
