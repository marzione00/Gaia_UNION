---
unit: autovalori-2
titolo: Characteristic polynomial and eigenspaces
sottotitolo: From the determinant to the roots, and how many directions go with each
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Algebraic search for the invariant directions
In the previous lesson the eigendirections were found by eye, by rotating a vector. With the matrix

$$M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$$

the lab points to two of them, one at about $27°$ and one at about $45°$. What are their exact values? And how do we proceed with a $3\times 3$ matrix, or a $100\times 100$ one, where there is no figure to look at?
:::

Two guarantees are needed that the eye cannot give: that the values found are exact and that the list is complete. Both come from an equation. The idea is to reverse the order of the search: first we find the eigenvalues, which are numbers, and only afterwards, for each of them, the directions.

At first sight the equation $M\vect{v}=\lambda\vect{v}$ looks intractable, because it contains two unknowns at once, the number $\lambda$ and the vector $\vect{v}$, and multiplies them together. The decisive step consists in obtaining an equation that contains $\lambda$ alone.

## The idea in words {#idea}

::: idea Looking for the number that makes the matrix collapse
If the matrix $M$ stretches $\vect{v}$ by a factor of $\lambda$, then taking a scaling by $\lambda$ away from $M$ leaves a matrix that sends $\vect{v}$ to the origin. A matrix that squashes a whole direction reduces every area to zero, and its determinant is zero. The eigenvalues are therefore the numbers $\lambda$ for which the determinant of $M-\lambda I$ vanishes.
:::

In this formulation the vector has disappeared: what remains is an equation in the single unknown $\lambda$. Once the number has been found, the squashed direction is obtained by solving a linear system.

An analogy with the radio makes the mechanism clear. Turning the dial we cross many frequencies where only noise is heard, until at one precise value a station appears. Here the dial is $\lambda$: for almost all values the matrix $M-\lambda I$ behaves in an ordinary way and can be inverted, while at a few isolated values it collapses. Those values are the eigenvalues.

The analogy has two limits.

- A radio can be heard well even with the dial slightly off. The matrix $M-\lambda I$ is invertible for every $\lambda$ different from the eigenvalue, however close.
- On a radio there are always stations. A real matrix may have no real eigenvalues, like the rotation by $90°$: in that case the solutions are found among the complex numbers.

## The guided experiment {#esperimento}

The lab starts from the matrix $\begin{pmatrix}1&1\\1&1\end{pmatrix}$, which has two perpendicular eigendirections. We shall change a single number, the one at the bottom left, which we call $c$.

::: previsione Eigenvectors as a parameter varies
The number $c$ goes down from $1$ to $-1$, passing through $0$, while the other three stay equal to $1$. What happens to the two eigendirections?
( ) They rotate together, staying perpendicular.
( ) They move apart until they lie on the axes.
(x) They approach each other, merge into one and then disappear.
( ) They stay still, because the first row is the same.
>>> esito
With $c=1$ the directions are $(1,1)$ and $(1,-1)$. With $c=\tfrac12$ they have moved closer to the horizontal, one from above and one from below. With $c=0$ they coincide: the matrix is the shear, which preserves a single direction. With negative $c$ no direction of the plane is preserved. The calculation will say why: the eigenvalues are $1+\sqrt{c}$ and $1-\sqrt{c}$, and below zero the root is no longer a real number.
:::

::: laboratorio autovettori
{"matrice":[[1,1],[1,1]],"angolo":70,"direzioni":true}
---
Lower $c$ with the “−” button and watch the two dashed lines. Then open “Working out the eigenvalues” and follow how the equation changes at each step.
:::

Two facts deserve attention. The first concerns the number of solutions: in every trial the equation is quadratic, and a quadratic equation has at most two solutions. The list we find is therefore complete. The second concerns the passage from two directions to none: it goes through an intermediate case, that of the double solution, where two eigenvalues coincide and the directions have merged as well.

## The formalism {#formalismo}

The definition $A\vect{v}=\lambda\vect{v}$ can be rewritten by moving everything to the left. Since $\lambda$ is a number and $A$ a matrix, the difference $A-\lambda$ has no meaning; we then use the identity matrix $I$, which leaves vectors as they are, and write $\lambda\vect{v}=\lambda I\vect{v}$:

$$A\vect{v}-\lambda I\vect{v}=\vect{0}\quad\Longleftrightarrow\quad (A-\lambda I)\vect{v}=\vect{0}.$$

::: definizione Characteristic polynomial
Let $A$ be an $n\times n$ matrix. The expression $p(\lambda)=\det(A-\lambda I)$ is a polynomial of degree $n$ in $\lambda$, called the **characteristic polynomial** of $A$. The eigenvalues of $A$ are the solutions of the **characteristic equation** $p(\lambda)=0$.
:::

For a $2\times 2$ matrix the determinant takes one line:

$$\det\begin{pmatrix}a-\lambda&b\\c&d-\lambda\end{pmatrix}=(a-\lambda)(d-\lambda)-bc=\lambda^2-(a+d)\lambda+(ad-bc).$$

The coefficients are two known quantities: the **trace** $\operatorname{tr}A=a+d$, the sum of the numbers on the diagonal, and the determinant of $A$.

::: lettura The polynomial of the matrix B
{"w":430,"h":262,"items":[{"t":"axes","o":[56,200],"x":[350,"λ"],"y":[182,"p(λ)"],"sx":46,"sy":15,"xt":[[1,"1"],[3,"3"],[4,"4"],[6,"6"],[7,"7"]]},{"t":"plot","o":[56,200],"sx":46,"sy":15,"pts":[[0.0,10.0],[0.25,8.312],[0.5,6.75],[0.75,5.312],[1.0,4.0],[1.25,2.812],[1.5,1.75],[1.75,0.812],[2.0,0.0],[2.25,-0.688],[2.5,-1.25],[2.75,-1.688],[3.0,-2.0],[3.25,-2.188],[3.5,-2.25],[3.75,-2.188],[4.0,-2.0],[4.25,-1.688],[4.5,-1.25],[4.75,-0.688],[5.0,0.0],[5.25,0.812],[5.5,1.75],[5.75,2.812],[6.0,4.0],[6.25,5.312],[6.5,6.75],[6.75,8.312],[7.0,10.0]],"c":"accent","parte":"p"},{"t":"line","p":[217.0,245,217.0,80],"c":"force3","dash":true,"parte":"t"},{"t":"text","p":[217.0,69.5],"s":"7 / 2","size":14,"c":"force3","parte":"t"},{"t":"circle","p":[56,50,5],"c":"force4","parte":"d"},{"t":"text","p":[80,55],"s":"10","size":15,"c":"force4","parte":"d"},{"t":"circle","p":[148,200,5.5],"c":"force","parte":"l"},{"t":"circle","p":[286,200,5.5],"c":"force","parte":"l"},{"t":"text","p":[144,222],"s":"2","size":16,"c":"force","parte":"l"},{"t":"text","p":[290,222],"s":"5","size":16,"c":"force","parte":"l"}]}
---
$$\parte{p}{p(\lambda)}=\lambda^2-\parte{t}{\operatorname{tr}B}\;\lambda+\parte{d}{\det B}$$

The figure refers to $B=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, for which $p(\lambda)=\lambda^2-7\lambda+10$.
[p] $p(\lambda)$ : the determinant of $B-\lambda I$ as $\lambda$ varies; for a $2\times 2$ matrix it is a parabola
[t] $\operatorname{tr}B$ : the trace, here $7$; the axis of the parabola lies at half the trace, at $3.5$
[d] $\det B$ : the determinant, here $10$; it is the height at which the parabola crosses the vertical axis, because $p(0)=\det B$
[l] $\lambda_1,\lambda_2$ : the eigenvalues, here $2$ and $5$: the points where the parabola reaches zero
:::

Comparing with $(\lambda-\lambda_1)(\lambda-\lambda_2)=\lambda^2-(\lambda_1+\lambda_2)\lambda+\lambda_1\lambda_2$ we obtain two relations that hold for matrices of any size, counting complex and repeated solutions as well:

$$\lambda_1+\lambda_2+\dots+\lambda_n=\operatorname{tr}A,\qquad \lambda_1\lambda_2\cdots\lambda_n=\det A.$$

They provide a quick check: if the sum of the eigenvalues found differs from the trace, there is a mistake somewhere.

| Discriminant $\Delta=(\operatorname{tr}A)^2-4\det A$ | Eigenvalues of a $2\times 2$ matrix |
|---|---|
| $\Delta>0$ | two, real and distinct, with two eigendirections |
| $\Delta=0$ | a single one, double; the directions are one or all of them |
| $\Delta<0$ | two complex conjugates; no direction in the real plane |

::: definizione Eigenspace and multiplicity
The **eigenspace** of an eigenvalue $\lambda$ is the set of all solutions of $(A-\lambda I)\vect{v}=\vect{0}$: the eigenvectors belonging to $\lambda$, together with the zero vector. The **geometric multiplicity** of $\lambda$ is the dimension of the eigenspace. The **algebraic multiplicity** is the number of times $\lambda$ appears as a solution of the characteristic equation.
:::

The distinction is needed when a solution is repeated. The identity matrix and the shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ have the same polynomial, $(\lambda-1)^2$, and hence algebraic multiplicity $2$ in both cases. The geometric multiplicities, however, are $2$ and $1$: the first preserves the whole plane, the second a line. For every eigenvalue we always have

$$1\le\text{geometric multiplicity}\le\text{algebraic multiplicity}.$$

## The proofs {#dimostrazione}

::: legge Roots of the characteristic polynomial
A number $\lambda$ is an eigenvalue of $A$ if and only if $\det(A-\lambda I)=0$.
:::

**Proof.** The number $\lambda$ is an eigenvalue when there is $\vect{v}\neq\vect{0}$ with $(A-\lambda I)\vect{v}=\vect{0}$. Let $N=A-\lambda I$. If $N$ were invertible, multiplying by $N^{-1}$ would give $\vect{v}=N^{-1}\vect{0}=\vect{0}$, against the hypothesis. So $N$ has no inverse, and a square matrix without an inverse has zero determinant. Conversely, if $\det N=0$ the columns of $N$ are linearly dependent: there is a combination of them, with coefficients $v_1,\dots,v_n$ that are not all zero, giving the zero vector. That combination is precisely $N\vect{v}=\vect{0}$ with $\vect{v}\neq\vect{0}$. $\square$

::: legge Independence of eigenvectors
Eigenvectors $\vect{v}_1,\dots,\vect{v}_k$ belonging to eigenvalues that are all different from one another are linearly independent.
:::

**Proof.** We proceed by induction on $k$. A single eigenvector is independent, because it is different from zero. Suppose the statement true for $k-1$ eigenvectors and consider a vanishing combination of $k$ eigenvectors:

$$a_1\vect{v}_1+a_2\vect{v}_2+\dots+a_k\vect{v}_k=\vect{0}.$$

Applying $A$, each term is multiplied by its own eigenvalue; multiplying the whole equality by $\lambda_k$ instead, each term is multiplied by $\lambda_k$. Subtracting the two equalities, the last term disappears:

$$a_1(\lambda_1-\lambda_k)\vect{v}_1+\dots+a_{k-1}(\lambda_{k-1}-\lambda_k)\vect{v}_{k-1}=\vect{0}.$$

By the induction hypothesis the $k-1$ remaining vectors are independent, so every coefficient is zero. The differences $\lambda_i-\lambda_k$ are different from zero, hence $a_1=\dots=a_{k-1}=0$. The initial equality reduces to $a_k\vect{v}_k=\vect{0}$, which gives $a_k=0$. $\square$

The most useful consequence is immediate: an $n\times n$ matrix with $n$ distinct eigenvalues has a basis of eigenvectors. The [next lesson](unit:autovalori-3) rests on this fact.

::: approfondimento Inequality between the two multiplicities
Let $g$ be the dimension of the eigenspace of $\lambda_0$. We take a basis of the eigenspace, made of $g$ eigenvectors, and complete it to a basis of the whole space. In this basis the first $g$ columns of the matrix of the transformation contain $\lambda_0$ on the diagonal and zeros elsewhere. The determinant of that matrix minus $\lambda I$ then contains the factor $(\lambda_0-\lambda)^g$. The characteristic polynomial is the same in every basis, so $\lambda_0$ is a root repeated at least $g$ times.
:::

## Worked examples {#esempi}

::: esempio Eigenvalues and eigenspaces of a matrix
Find the eigenvalues and eigenspaces of $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$.

**The polynomial.** The trace is $4+1=5$, the determinant is $4\cdot 1-(-2)\cdot 1=6$. So $p(\lambda)=\lambda^2-5\lambda+6$.

**The eigenvalues.** The polynomial factorises as $(\lambda-2)(\lambda-3)$, hence $\lambda_1=3$ and $\lambda_2=2$. The check works: the sum is $5$, the product $6$.

**The eigenspace of $3$.** We solve $(M-3I)\vect{v}=\vect{0}$, with

$$M-3I=\begin{pmatrix}1&-2\\1&-2\end{pmatrix}.$$

The two rows give the same condition, $x-2y=0$. This is what we should expect: $\lambda=3$ was chosen precisely so that the matrix would collapse. The solutions are the multiples of $(2,1)$.

**The eigenspace of $2$.** The matrix $M-2I=\begin{pmatrix}2&-2\\1&-1\end{pmatrix}$ gives $x-y=0$, that is, the multiples of $(1,1)$.

**The answer to the problem.** The direction of $(1,1)$ lies at exactly $45°$. That of $(2,1)$ has slope $\tfrac12$ and forms with the $x$ axis an angle of $\arctan\tfrac12\approx 26.6°$.
:::

::: esempio Eigenvalue of multiplicity two
Find the eigenvalues and multiplicities of $T=\begin{pmatrix}2&1&0\\0&2&0\\0&0&5\end{pmatrix}$.

**The polynomial.** The matrix $T-\lambda I$ has only zeros below the diagonal, and the determinant of a triangular matrix is the product of the numbers on the diagonal: $p(\lambda)=(2-\lambda)^2(5-\lambda)$. The eigenvalues are $2$, with algebraic multiplicity $2$, and $5$, with algebraic multiplicity $1$.

**The eigenspace of $2$.** From the system

$$\begin{pmatrix}0&1&0\\0&0&0\\0&0&3\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$$

we get $y=0$ and $z=0$, while $x$ stays free. The eigenspace is the line of $(1,0,0)$, and the geometric multiplicity is $1$.

**The eigenspace of $5$.** The conditions are $-3x+y=0$ and $-3y=0$, so $x=y=0$. The eigenspace is the line of $(0,0,1)$.

**What it means.** There are two independent eigendirections, and the space has three dimensions. The eigenvectors of $T$ are too few to form a basis.
:::

## Common mistakes {#errori}

::: errore Subtraction of $\lambda$ from every entry
Writing $A-\lambda$ tempts one to take $\lambda$ away from every element of the matrix. The correct expression is $A-\lambda I$, and the matrix $\lambda I$ has zeros off the diagonal: $\lambda$ is subtracted from the numbers on the diagonal alone.
:::

::: errore Cancellation of the vector
From $A\vect{v}=\lambda\vect{v}$ some conclude $A=\lambda$, as if one could divide by $\vect{v}$. Division by a vector has no meaning, and the conclusion would put a number in the place of a matrix. The equality holds for that particular $\vect{v}$ and for its multiples.
:::

::: errore Row reduction before the computation
Gaussian elimination preserves the solutions of a system, so it looks harmless. The eigenvalues, however, change. The matrix $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ has eigenvalues $0$ and $2$. Subtracting the first row from the second gives $\begin{pmatrix}1&1\\0&0\end{pmatrix}$, which has eigenvalues $1$ and $0$. Elimination is used afterwards, to solve $(A-\lambda I)\vect{v}=\vect{0}$ once $\lambda$ is known.
:::

## Exercises {#esercizi}

::: esercizio Complete computation for a symmetric matrix [base]
Find the eigenvalues and eigenspaces of $S=\begin{pmatrix}5&2\\2&2\end{pmatrix}$.
>>> soluzione
**The polynomial.** Trace $7$, determinant $5\cdot 2-2\cdot 2=6$. So $p(\lambda)=\lambda^2-7\lambda+6$.
---
**The eigenvalues.** $\lambda^2-7\lambda+6=(\lambda-6)(\lambda-1)$, so $\lambda_1=6$ and $\lambda_2=1$. Sum $7$, product $6$.
---
**The eigenspace of $6$.** The matrix $S-6I=\begin{pmatrix}-1&2\\2&-4\end{pmatrix}$ gives $x=2y$: the multiples of $(2,1)$.
---
**The eigenspace of $1$.** The matrix $S-I=\begin{pmatrix}4&2\\2&1\end{pmatrix}$ gives $y=-2x$: the multiples of $(1,-2)$. The two directions are perpendicular, as happens with symmetric matrices.
:::

::: esercizio Eigenvalues of a triangular matrix [base]
Write the characteristic polynomial and the eigenvalues of $\begin{pmatrix}3&7&-1\\0&-2&4\\0&0&3\end{pmatrix}$ without expanding the determinant.
>>> soluzione
**The observation.** Below the diagonal there are only zeros. Subtracting $\lambda I$ the matrix stays triangular.
---
**The determinant.** The determinant of a triangular matrix is the product of the numbers on the diagonal: $p(\lambda)=(3-\lambda)(-2-\lambda)(3-\lambda)=(3-\lambda)^2(-2-\lambda)$.
---
**The eigenvalues.** They are $3$, with algebraic multiplicity $2$, and $-2$, with algebraic multiplicity $1$. The sum $3+3-2=4$ agrees with the trace.
:::

::: esercizio Condition for coincident eigenvalues [medio]
For which value of $k$ does the matrix $\begin{pmatrix}1&k\\1&3\end{pmatrix}$ have a double eigenvalue? How many eigendirections does it have in that case?
>>> soluzione
**The polynomial.** Trace $4$, determinant $3-k$, so $p(\lambda)=\lambda^2-4\lambda+3-k$.
---
**The condition.** The discriminant is $\Delta=16-4(3-k)=4+4k$. It vanishes for $k=-1$.
---
**The eigenvalue.** With $k=-1$ we have $\lambda^2-4\lambda+4=(\lambda-2)^2$, so $\lambda=2$.
---
**The directions.** The matrix $\begin{pmatrix}1&-1\\1&3\end{pmatrix}-2I=\begin{pmatrix}-1&-1\\1&1\end{pmatrix}$ gives $x+y=0$. There is a single eigendirection, that of $(1,-1)$: the algebraic multiplicity is $2$, the geometric one $1$.
:::

::: esercizio Eigenvalues from trace and determinant [medio]
A $3\times 3$ matrix has trace $6$, determinant $6$ and an eigenvalue equal to $1$. Find the other two.
>>> soluzione
**The sum.** The trace is the sum of the eigenvalues: $1+\lambda_2+\lambda_3=6$, so $\lambda_2+\lambda_3=5$.
---
**The product.** The determinant is their product: $1\cdot\lambda_2\lambda_3=6$, so $\lambda_2\lambda_3=6$.
---
**The equation.** Two numbers with sum $5$ and product $6$ solve $t^2-5t+6=0$, that is, $t=2$ and $t=3$. The eigenvalues are $1$, $2$ and $3$.
:::

::: esercizio Complex eigenvalues of a rotation [avanzato]
The rotation by an angle $\theta$ has matrix $R=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$. Find the eigenvalues and verify that $(1,-i)$ is a complex eigenvector.
>>> soluzione
**The polynomial.** Trace $2\cos\theta$, determinant $\cos^2\theta+\sin^2\theta=1$. So $p(\lambda)=\lambda^2-2\cos\theta\,\lambda+1$.
---
**The eigenvalues.** $\Delta=4\cos^2\theta-4=-4\sin^2\theta$, so $\lambda=\cos\theta\pm i\sin\theta=e^{\pm i\theta}$. They are real only when $\sin\theta=0$, that is, for the zero rotation and for the one by $180°$.
---
**The eigenvector.** $R(1,-i)=(\cos\theta+i\sin\theta,\;\sin\theta-i\cos\theta)$. The first element is $e^{i\theta}$. The second is $-i(\cos\theta+i\sin\theta)=-i\,e^{i\theta}$. Hence $R(1,-i)=e^{i\theta}(1,-i)$.
---
**How to read it.** Multiplying by $e^{i\theta}$ means rotating by $\theta$ in the complex plane. The rotation has survived inside the eigenvalue, as a phase. The same idea returns in the station [The qubit and the Bloch sphere](unit:qubit-2), where gates change the phases of the amplitudes.
:::

## Did you get it? {#domande}

::: domanda Nature of the eigenvalues from trace and determinant
A real $2\times 2$ matrix has trace $4$ and determinant $5$. How many directions of the real plane does it preserve?
( ) Two, because the characteristic equation is quadratic. | The degree gives the maximum number of real solutions. Here $\Delta=16-20=-4$ is negative.
(x) None. | The equation $\lambda^2-4\lambda+5=0$ has $\Delta=-4$ and solutions $2\pm i$. Without real eigenvalues there are no real eigendirections.
( ) One, that of the double eigenvalue $2$. | A double eigenvalue requires $\Delta=0$, that is, determinant $4$ with trace $4$.
:::

::: domanda Consequences of distinct eigenvalues
A $3\times 3$ matrix has eigenvalues $1$, $2$ and $3$. Which statement is certainly true?
( ) The matrix is symmetric. | Triangular matrices with $1$, $2$, $3$ on the diagonal have these eigenvalues and may have any numbers above the diagonal.
(x) There is a basis of the space made of eigenvectors. | Eigenvectors belonging to distinct eigenvalues are independent, and three independent vectors form a basis of three-dimensional space.
( ) The determinant is $3$, the largest eigenvalue. | The determinant is the product of the eigenvalues, here $1\cdot 2\cdot 3=6$.
:::

::: domanda Different algebraic and geometric multiplicity
An eigenvalue has algebraic multiplicity $2$ and geometric multiplicity $1$. What follows?
( ) The characteristic equation was solved wrongly. | The two multiplicities can differ without any mistake: the shear is the simplest example.
( ) The eigenvalue is complex. | The difference between the two multiplicities also occurs with real eigenvalues, such as $1$ for the shear.
(x) That eigenvalue has fewer independent eigendirections than its repetition would lead one to hope. | The root appears twice, while the eigenspace is a line. In this case the eigenvectors are too few to form a basis.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The eigenvalues are found before the eigenvectors, by solving $\det(A-\lambda I)=0$.
- For a $2\times 2$ matrix the equation is $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.
- The sum of the eigenvalues is the trace, the product is the determinant: it is the check to make every time.
- Each eigenspace comes from a linear system that must have infinitely many solutions; if the only solution is zero, the eigenvalue is wrong.
- Distinct eigenvalues give independent eigenvectors. With a repeated eigenvalue the directions have to be counted.
:::

**Before this lesson**: [Eigenvectors and eigenvalues](unit:autovalori-1), determinants and linear systems.

**After this lesson**: [The diagonalisation procedure](unit:autovalori-3), where the basis of eigenvectors becomes a tool for calculation.

**Further reading**: G. Strang, *Introduction to Linear Algebra*, the chapter on eigenvalues; S. Axler, *Linear Algebra Done Right*, for an approach that reaches eigenvalues without determinants.
