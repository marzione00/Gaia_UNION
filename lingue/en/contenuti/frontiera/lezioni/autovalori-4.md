---
unit: autovalori-4
titolo: Dynamical systems and stochastic matrices
sottotitolo: Populations, web pages, sequences, oscillations
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Migration between city and countryside
In a region of one and a half million inhabitants, every year $10\%$ of those who live in the city move to the countryside and $20\%$ of those who live in the countryside move to the city. At the beginning there are $600$ thousand people in the city and $900$ thousand in the countryside.

Do the two populations settle down? At which values? And how long does it take?
:::

In the first year the city loses $60$ thousand inhabitants and gains $180$ thousand. In the second year the numbers are already different, because the percentages apply to new populations. Going on year by year we obtain a table; to understand where it leads we need something more.

If $x$ and $y$ are the inhabitants of city and countryside, in thousands, the year after they become

$$\begin{pmatrix}x'\\y'\end{pmatrix}=\begin{pmatrix}0.9&0.2\\0.1&0.8\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}.$$

The state after $n$ years is obtained by applying the same matrix $T$ $n$ times, and the previous lessons have shown what governs the powers of a matrix: its eigenvalues.

## The idea in words {#idea}

::: idea Each piece has its own fate
When the same change is repeated at every step, the initial state splits along the eigenvectors and each piece evolves on its own. The eigenvalue decides its fate: a piece with an eigenvalue of modulus less than $1$ dies out, one with eigenvalue $1$ stays, one with an eigenvalue of modulus greater than $1$ grows. In the long run only the most resistant piece can be seen.
:::

We can think of a chord played on the piano and left to ring. The notes start together, fade at different speeds, and after a few seconds only one is heard, the one that lasts longest. The eigenvectors are the notes, the eigenvalues the speed at which each one fades.

The analogy has two limits.

- The strings of a piano all fade. In a mathematical system a piece may stay the same for ever or grow without bound.
- The note that lasts longest depends on the piano and on which keys are pressed. Here too, if the initial state has no piece along the most resistant direction, that direction stays silent.

## The guided experiment {#esperimento}

::: previsione Eigenvalue governing the convergence
The matrix $T$ has two eigenvalues, $1$ and $0.7$. Which number determines how long the populations take to settle?
( ) The eigenvalue $1$, because it is the largest.
(x) The eigenvalue $0.7$.
( ) The number $0.9$, that is, the share of those who stay in the city.
( ) The total population.
>>> esito
The eigenvalue $1$ describes the part that stays, so it says *where* we arrive. The distance from equilibrium lies in the other piece, which every year shrinks to $70\%$ of what it was. After $5$ years $17\%$ of it is left, after $10$ years $3\%$. With an eigenvalue of $0.95$ in place of $0.7$ it would take about $68$ years to get down to $3\%$.
:::

::: laboratorio autovettori
{"matrice":[[0.9,0.2],[0.1,0.8]],"angolo":85,"direzioni":true,"esempi":false}
---
The vector $\vect{v}$ shows how the population is divided: to the right the city, upwards the countryside. Start from $85°$, almost everyone in the countryside, and press “Put v where Av is” several times. The steps get shorter and shorter, and the dots crowd around one direction.
:::

The direction reached is that of $(2,1)$: two inhabitants in the city for each one in the countryside. Repeating the trial from different angles, provided they lie between $0°$ and $90°$, we always end up there. The equilibrium belongs to the matrix; the starting point affects only the path.

## The formalism {#formalismo}

::: definizione Linear dynamical system
A discrete-time **linear dynamical system** is a sequence of states $\vect{x}_0,\vect{x}_1,\vect{x}_2,\dots$ with $\vect{x}_{n+1}=A\vect{x}_n$. The state after $n$ steps is $\vect{x}_n=A^n\vect{x}_0$.
:::

If $A$ is diagonalisable and $\vect{x}_0=c_1\vect{v}_1+\dots+c_k\vect{v}_k$ is the decomposition along the eigenvectors, then

$$\vect{x}_n=c_1\lambda_1^{\,n}\vect{v}_1+c_2\lambda_2^{\,n}\vect{v}_2+\dots+c_k\lambda_k^{\,n}\vect{v}_k.$$

| Eigenvalue | What its piece does |
|---|---|
| $\lvert\lambda\rvert<1$ | it dies out, the faster the closer $\lvert\lambda\rvert$ is to $0$ |
| $\lambda=1$ | it stays the same |
| $\lambda=-1$ | it flips at every step, without dying out |
| $\lvert\lambda\rvert>1$ | it grows |
| complex $\lambda$ | it rotates, and meanwhile fades or grows according to the modulus |

For the matrix $T$ the trace is $1.7$ and the determinant $0.72-0.02=0.7$, so the eigenvalues are $1$ and $0.7$. The eigenvectors are $(2,1)$ and $(1,-1)$.

::: lettura The equilibrium and the shrinking distance
{"w":390,"h":270,"items":[{"t":"axes","o":[56,236],"x":[290,"city"],"y":[212,"countryside"],"sx":0.205,"sy":0.205,"xt":[[500,"500"],[1000,"1000"]],"yt":[[500,"500"],[1000,"1000"]]},{"t":"line","p":[158.5,31.0,322.5,195.0],"c":"muted","dash":true},{"t":"arrow","p":[56,236,261.0,133.5],"c":"force3","parte":"e"},{"t":"text","p":[199.0,199.5],"s":"e","size":20,"i":true,"c":"force3","parte":"e"},{"t":"arrow","p":[270.0,124.5,188.0,42.5],"c":"accent","parte":"d"},{"t":"text","p":[246.0,82.5],"s":"d","size":20,"i":true,"c":"accent","parte":"d"},{"t":"circle","p":[179.0,51.5,4.6],"c":"force","parte":"x"},{"t":"circle","p":[203.6,76.1,4.6],"c":"force","parte":"x"},{"t":"circle","p":[220.8,93.3,4.6],"c":"force","parte":"x"},{"t":"circle","p":[232.9,105.4,4.6],"c":"force","parte":"x"},{"t":"circle","p":[241.3,113.8,4.6],"c":"force","parte":"x"},{"t":"circle","p":[247.2,119.7,4.6],"c":"force","parte":"x"},{"t":"circle","p":[251.4,123.9,4.6],"c":"force","parte":"x"},{"t":"text","p":[159.0,57.5],"s":"x₀","size":15,"i":true,"c":"force","parte":"x"},{"t":"text","p":[183.6,84.1],"s":"x₁","size":15,"i":true,"c":"force","parte":"x"},{"t":"text","p":[323.0,99.5],"s":"× 0.7","size":16,"c":"force4","parte":"l"},{"t":"text","p":[323.0,117.5],"s":"every year","size":13,"c":"force4","parte":"l"}]}
---
$$\parte{x}{\vect{x}_n}=\parte{e}{\vect{e}}+\parte{l}{0.7^{\,n}}\;\parte{d}{\vect{d}}$$

Here $\vect{e}=(1000,500)$ and $\vect{d}=(-400,400)$, in thousands of inhabitants.
[x] $\vect{x}_n$ : the state after $n$ years; in the figure the dots are the successive states
[e] $\vect{e}$ : the equilibrium, the piece with eigenvalue $1$, which stays the same
[d] $\vect{d}$ : the initial distance from equilibrium, along the other eigenvector
[l] $0.7^{\,n}$ : the factor that shortens the distance every year
:::

## The proof {#dimostrazione}

The matrix $T$ has a property that explains its equilibrium: the numbers in each column are greater than or equal to zero and add up to $1$, because every inhabitant ends up somewhere. Such a matrix is called **stochastic**.

::: legge Eigenvalues of a stochastic matrix
A stochastic matrix always has the eigenvalue $1$, and all its eigenvalues have modulus less than or equal to $1$.
:::

**The eigenvalue $1$ always exists.** Let $\vect{u}=(1,1,\dots,1)$. The product $S^{\mathsf T}\vect{u}$ contains the sums of the rows of $S^{\mathsf T}$, that is, of the columns of $S$, which are all equal to $1$. So $S^{\mathsf T}\vect{u}=\vect{u}$, and $1$ is an eigenvalue of the transpose. A matrix and its transpose have the same characteristic polynomial, because $\det(S^{\mathsf T}-\lambda I)=\det\big((S-\lambda I)^{\mathsf T}\big)=\det(S-\lambda I)$. Hence $1$ is an eigenvalue of $S$ too.

**No eigenvalue exceeds $1$ in modulus.** For a vector $\vect{v}$ let $\lVert\vect{v}\rVert=\sum_j\lvert v_j\rvert$. Then

$$\lVert S\vect{v}\rVert=\sum_i\Big|\sum_j S_{ij}v_j\Big|\le\sum_j\Big(\sum_i S_{ij}\Big)\lvert v_j\rvert=\sum_j\lvert v_j\rvert=\lVert\vect{v}\rVert.$$

If $S\vect{v}=\lambda\vect{v}$ with $\vect{v}\neq\vect{0}$, the left-hand side equals $\lvert\lambda\rvert\,\lVert\vect{v}\rVert$. It follows that $\lvert\lambda\rvert\,\lVert\vect{v}\rVert\le\lVert\vect{v}\rVert$, hence $\lvert\lambda\rvert\le 1$. $\square$

The theorem guarantees that no piece explodes and that at least one stays. For the equilibrium to be unique and reached from every start, one more hypothesis is needed: that from each state every other can be reached, and that there is a number of steps after which all passages are possible at once. In the matrix $T$ all the numbers are positive, and a single step is enough.

## Worked examples {#esempi}

::: esempio Evolution and equilibrium of a population
Find the population after $n$ years and at equilibrium.

**The equilibrium.** The eigenspace of $1$ is the line of $(2,1)$. The total population stays at $1500$, so the equilibrium is the multiple of $(2,1)$ with sum $1500$: $\vect{e}=(1000,500)$.

**The initial distance.** $\vect{d}=\vect{x}_0-\vect{e}=(600,900)-(1000,500)=(-400,400)$. It is a multiple of $(1,-1)$, the other eigenvector, as it must be: the sum of the two coordinates is zero because the total is the same.

**The formula.** $x_n=1000-400\cdot 0.7^n$ and $y_n=500+400\cdot 0.7^n$.

**The check.** For $n=1$: $x_1=1000-280=720$. The direct calculation gives $0.9\cdot 600+0.2\cdot 900=540+180=720$.

**How long it takes.** After $10$ years $0.7^{10}\approx 0.0282$, and the city has about $989$ thousand inhabitants: $11$ thousand away from equilibrium.
:::

::: esempio Importance of three web pages
Three web pages link to one another like this: A points to B and C, B points to C, C points to A. A visitor follows a random link each time. On which page do they spend most time?

**The matrix.** Each page divides its own importance in equal parts among those it links to. The columns are the starting pages, in the order A, B, C:

$$S=\begin{pmatrix}0&0&1\\\tfrac12&0&0\\\tfrac12&1&0\end{pmatrix}.$$

**The equilibrium.** Importance is a vector that the matrix leaves unchanged, that is, an eigenvector with eigenvalue $1$. The equations are $a=c$, $b=\tfrac12 a$, $c=\tfrac12 a+b$. With $a=2$ we have $b=1$ and $c=2$. Dividing by the sum, the weights are $\tfrac25$, $\tfrac15$, $\tfrac25$.

**The comment.** B is linked from an important page, which however splits its link in two. C receives two links and passes all its weight to A.

**The computer version.** The power method starts from equal weights and applies the matrix many times.

```python The weights of three pages
links = {"A": ["B", "C"], "B": ["C"], "C": ["A"]}
weight = {p: 1 / 3 for p in links}

for step in range(40):
    new = {p: 0 for p in links}
    for page, targets in links.items():
        for q in targets:
            new[q] += weight[page] / len(targets)
    weight = new

for p in weight:
    print(p, round(weight[p], 3))
>>> uscita
A 0.4
B 0.2
C 0.4
```

The PageRank algorithm, with which the Google search engine was born, applies this idea to billions of pages, with a correction that appears in the last exercise.
:::

::: esempio Vibration modes of two masses
Two equal masses $m$ stand in a row between two walls, joined by three springs of constant $k$. If $x_1$ and $x_2$ are the displacements from the rest position, the [laws of oscillations](unit:physics-16) give $m\ddot{x}_1=-2kx_1+kx_2$ and $m\ddot{x}_2=kx_1-2kx_2$. Which oscillations have a single frequency?

**In matrix form.** With $K=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ the system is $m\ddot{\vect{x}}=-kK\vect{x}$.

**Along an eigenvector.** If $\vect{x}(t)=q(t)\,\vect{v}$ and $K\vect{v}=\lambda\vect{v}$, a single equation is left, $m\ddot q=-k\lambda q$: it is a harmonic oscillator of angular frequency $\omega=\sqrt{\lambda k/m}$.

**The two modes.** $K$ has eigenvalues $1$ and $3$, with eigenvectors $(1,1)$ and $(1,-1)$. In the first mode the masses move together, the central spring keeps its length and $\omega=\sqrt{k/m}$. In the second they move in opposite directions, the central spring works harder and $\omega=\sqrt{3k/m}$.

**The general case.** Every motion is the sum of these two. The eigenvectors are the modes of vibration, the eigenvalues fix their frequencies: this holds for two masses, for a bridge and for a molecule.
:::

## Common mistakes {#errori}

::: errore Equilibrium dependent on the initial state
If at the beginning almost everyone lives in the countryside, it seems natural that the countryside should keep an advantage. The formula says otherwise: the effect of the start lies in the term with $0.7^n$, which dies out. All that remains of the starting point is the total number of inhabitants.
:::

::: errore Sign considered instead of the modulus
Between $0.9$ and $-1.1$ the larger number is the first, yet the piece that prevails is the second: $(-1.1)^n$ grows in absolute value and changes sign at every step, while $0.9^n$ dies out. For the long-run behaviour what counts is $\lvert\lambda\rvert$.
:::

::: errore Eigenvalues close to one
After one step the difference is negligible. After $100$ steps $0.99^{100}\approx 0.37$, after $1000$ steps less than one twenty-thousandth is left. In systems that repeat many times the distance from $1$ is the most important information, even when it is small.
:::

## Exercises {#esercizi}

::: esercizio Stationary distribution of two stations [base]
A service has two bicycle stations. Every day half of the bicycles in A go to B and a quarter of those in B go to A. How are $120$ bicycles divided in the long run?
>>> soluzione
**The matrix.** With A first, the columns are $(0.5;\;0.5)$ and $(0.25;\;0.75)$: $T=\begin{pmatrix}0.5&0.25\\0.5&0.75\end{pmatrix}$.
---
**The equation.** The equilibrium satisfies $T\vect{e}=\vect{e}$. The first row gives $0.5\,a+0.25\,b=a$, that is, $b=2a$.
---
**The total.** From $a+b=120$ we get $a=40$ and $b=80$. The check: $20$ bicycles leave A, $20$ arrive from B.
---
**The speed.** The trace is $1.25$, so the other eigenvalue is $0.25$. The distance from equilibrium shrinks to a quarter every day.
:::

::: esercizio Classification of asymptotic behaviours [base]
Describe the long-run behaviour of a $2\times 2$ system with eigenvalues: $0.5$ and $0.9$; $1$ and $-0.3$; $1.02$ and $0.4$; $0.6\pm 0.8i$.
>>> soluzione
**First.** Both moduli are less than $1$: the state tends to zero, and in the last stretch it follows the direction of $0.9$, which dies out more slowly.
---
**Second.** The piece with eigenvalue $1$ stays, the other dies out changing sign at every step. The system approaches equilibrium by jumping from one side to the other.
---
**Third.** The piece with $1.02$ grows by $2\%$ at every step and in the end it prevails.
---
**Fourth.** The modulus is $\sqrt{0.36+0.64}=1$. The state goes round without dying out and without growing.
:::

::: esercizio Closed formula for the Fibonacci numbers [medio]
The sequence $0,1,1,2,3,5,8,\dots$ satisfies $F_{n+1}=F_n+F_{n-1}$. Write it with a matrix and find a formula for $F_n$.
>>> soluzione
**The matrix.** The state is the pair $(F_{n+1},F_n)$. The next step is $(F_{n+1}+F_n,\;F_{n+1})$, so the matrix is $\begin{pmatrix}1&1\\1&0\end{pmatrix}$.
---
**The eigenvalues.** $\lambda^2-\lambda-1=0$ gives $\varphi=\frac{1+\sqrt5}{2}\approx 1.618$ and $\psi=\frac{1-\sqrt5}{2}\approx-0.618$. The eigenvectors are $(\varphi,1)$ and $(\psi,1)$.
---
**The decomposition.** The initial state is $(1,0)$. From $a(\varphi,1)+b(\psi,1)=(1,0)$ we get $b=-a$ and $a(\varphi-\psi)=1$. Since $\varphi-\psi=\sqrt5$, $a=\tfrac{1}{\sqrt5}$.
---
**The formula.** Reading the second coordinate, $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$. The term with $\psi$ dies out, so $F_n$ is the integer closest to $\varphi^n/\sqrt5$. For $n=12$ we get $144.001$, and indeed $F_{12}=144$.
:::

::: esercizio Age-structured population [medio]
Every year a young female produces on average one daughter and an adult produces four; half of the young become adults, and adults live for one year. The matrix is $L=\begin{pmatrix}1&4\\\tfrac12&0\end{pmatrix}$. How does the population grow, and with which ratio between the ages?
>>> soluzione
**The eigenvalues.** Trace $1$, determinant $-2$: $\lambda^2-\lambda-2=(\lambda-2)(\lambda+1)$, so $2$ and $-1$.
---
**The dominant piece.** The eigenvalue of largest modulus is $2$: in the long run the population doubles every year.
---
**The ratio between the ages.** $L-2I=\begin{pmatrix}-1&4\\\tfrac12&-2\end{pmatrix}$ gives $x=4y$: four young for each adult.
---
**The oscillating term.** The eigenvalue $-1$ adds a correction that flips every year without growing. Compared with $2^n$ it soon becomes negligible.
:::

::: esercizio Google matrix [avanzato]
Let $S$ be an $N\times N$ stochastic matrix and let $J$ be the matrix with all entries equal to $1$. PageRank uses $G=0.85\,S+\frac{0.15}{N}J$: every now and then the visitor jumps to a random page. Prove that every eigenvector of $S$ with eigenvalue $\lambda\neq 1$ is an eigenvector of $G$ with eigenvalue $0.85\,\lambda$. Why does this help the calculation?
>>> soluzione
**The sum of the coordinates.** Let $S\vect{v}=\lambda\vect{v}$ and let $s$ be the sum of the coordinates of $\vect{v}$. The columns of $S$ add up to $1$, so $S\vect{v}$ too has sum $s$. On the other hand $\lambda\vect{v}$ has sum $\lambda s$.
---
**The consequence.** From $s=\lambda s$ with $\lambda\neq 1$ it follows that $s=0$.
---
**The term with J.** Every coordinate of $J\vect{v}$ is the sum $s$, so $J\vect{v}=\vect{0}$. Hence $G\vect{v}=0.85\,S\vect{v}=0.85\,\lambda\,\vect{v}$.
---
**The advantage.** All the eigenvalues other than $1$ have modulus less than or equal to $0.85$. The distance from equilibrium shrinks by at least $15\%$ at every step, whatever the number of pages: after $50$ steps at most $0.03\%$ of it is left.
:::

## Did you get it? {#domande}

::: domanda Comparison of convergence speeds
Two systems have an equilibrium. The first has eigenvalues $1$ and $0.2$, the second $1$ and $0.95$. Which reaches it first?
(x) The first. | The distance from equilibrium shrinks to $20\%$ at every step in the first, to $95\%$ in the second.
( ) The second, because $0.95$ is closer to $1$. | An eigenvalue close to $1$ means that the piece lasts a long time, so equilibrium is delayed.
( ) Together, because they share the eigenvalue $1$. | The eigenvalue $1$ says that the equilibrium exists. The speed depends on the other one.
:::

::: domanda Negative dominant eigenvalue
A system has eigenvalues $0.9$ and $-0.95$, and the initial state has a piece along each eigenvector. What happens after many steps?
( ) The state grows, because $0.9$ and $0.95$ are close to $1$. | Close to $1$, and still smaller: both pieces die out.
( ) The state lines up with the first eigenvector, because $0.9$ is the only positive eigenvalue. | The modulus decides, and $0.95$ is greater than $0.9$.
(x) The state dies out, lining up with the second eigenvector and reversing at every step. | $(-0.95)^n$ dies out more slowly than $0.9^n$, and its sign alternates.
:::

::: domanda Interpretation of the stationary eigenvector
In the example of the web pages, what does the eigenvector with eigenvalue $1$ represent?
( ) The number of links each page receives. | B and A both receive a single link, and they have different weights. Where the link comes from matters too.
(x) The division of visitors that reproduces itself unchanged at every step. | The equality $S\vect{e}=\vect{e}$ says exactly this: after another step the division is the same.
( ) The page from which it is best to start. | The equilibrium is the same from every start; the initial point changes only the path.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a change that repeats, each piece along an eigenvector evolves on its own, being multiplied by its eigenvalue.
- The modulus of the eigenvalue decides whether the piece dies out, stays or grows. In the long run the largest modulus prevails.
- The equilibrium of a stochastic matrix is an eigenvector with eigenvalue $1$; the speed at which it is reached depends on the second eigenvalue.
- In systems that oscillate the eigenvectors are the modes of vibration, and the eigenvalues give the frequencies.
:::

**Before this lesson**: [The diagonalisation procedure](unit:autovalori-3).

**Elsewhere in the cluster**: the same idea returns in principal component analysis, where the eigenvectors of the covariance matrix point to the directions in which the data vary most; and in Quantumbra, where the eigenvalues of an observable are the possible outcomes of the measurement.

**In the galaxy of GAIA**: [harmonic oscillations](unit:physics-16) and the [oscillations of molecules](unit:math-p12) take up the modes of vibration.

**Further reading**: G. Strang, *Introduction to Linear Algebra*, the sections on Markov matrices and on difference equations; A. Langville and C. Meyer, *Google's PageRank and Beyond*.
