---
unit: crittografia-su-reticoli-1
titolo: Lattices and bases
sottotitolo: The same points described by short arrows or by long ones, and a problem that becomes intractable with the dimensions
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Search for a problem without a period
Today's locks rest on two problems, factoring large numbers and finding discrete logarithms. Both hide a [period](unit:algoritmo-di-shor-1), and a quantum computer finds periods. To replace them one needs a hard problem **without** hidden periods, in which there is nevertheless a secret shortcut for whoever must decrypt. Where should one look for it?
:::

In a place that looks harmless: an orderly expanse of points, like the trees of an orchard. Given any point of the ground, which is the nearest tree? In two dimensions it is enough to look. In five hundred nobody can do it in useful time, unless they own the right description of the orchard.

## The idea in words {#idea}

::: idea Two ways of getting around the same city
A city has its crossings arranged regularly. A taxi driver knows two short streets, one towards the east and one towards the north, and reaches every crossing by repeating them. A tourist knows only two bus lines, very long and almost parallel: by combining those too one gets everywhere, with much going back and forth. Now both are asked to get as close as possible to a certain front door. The taxi driver rounds the number of his streets and stops right in front. The tourist rounds the number of bus rides, and finds himself on the other side of the city.
:::

The crossings are the same. What changes is the description: the taxi driver's is the secret key, the tourist's can be published.

The analogy has two limits.

- On a map the tourist would look at the drawing and find the short streets by himself. In two dimensions this is true, and there is a method for doing it. With hundreds of dimensions there is no map, and the method jams.
- A city has a centre and borders. A lattice goes on for ever, the same at every point.

## The guided experiment {#esperimento}

The dots are the lattice. The two arrows are the basis in use, and the green area its cell. The cross is the target: touching the plane moves it. The full dot is the point found by rounding the coordinates in the basis, the circle the one that is really nearest.

::: previsione Area of the cell
A lattice is described by two arrows $67$ and $79$ units long: $(31,59)$ and $(37,70)$. Another basis of the same lattice is $(3,-1)$ and $(1,4)$. How large is the cell, that is the parallelogram, of the first basis?
( ) About $5300$, the product of the lengths.
( ) About $2600$, half of it.
(x) $13$, like that of the second.
( ) It depends on the starting point.
>>> esito
$13$: $|31\cdot70-59\cdot37|=|2170-2183|$. The area of the cell is the space that belongs to each point, and the points are the same. Two arrows so long enclose so little because they are almost aligned.
:::

::: laboratorio reticoli
{"vista":"base","bersaglio":[6.4,3.2],"scelte":[{"nome":"long","u":[9,5],"v":[5,4]},{"nome":"short","u":[4,1],"v":[1,3]},{"nome":"very long","u":[13,8],"v":[9,7],"bersaglio":[2.5,2.4]}]}
---
With the long basis touch the plane at ten different points: how often does the full dot fall in the circle? Then use the controls at the bottom to reduce the basis, and repeat. How do the two vectors change at each step?
:::

The long basis guesses right a minority of the time. After the reduction the two vectors are short and almost perpendicular, and the rounding errs only near the edges of the cells.

## The formalism {#formalismo}

::: definizione Lattice and basis
Given $n$ independent vectors $\vect b_1,\dots,\vect b_n$, the **lattice** they generate is the set of all their combinations with **integer** coefficients:

$$\mathcal L=\{x_1\vect b_1+\dots+x_n\vect b_n:\ x_i\in\mathbb Z\}.$$

The vectors are called a **basis** of the lattice.
:::

In a [vector space](unit:spazi-basi-e-dimensione-2) the coefficients are any numbers and the points fill everything. Requiring them to be integers leaves gaps, and with the gaps comes the question of which is the nearest.

::: legge Bases of the same lattice
Two bases generate the same lattice when one passes from one to the other with a matrix of integers and determinant $\pm1$. The volume of the cell, $|\det(\vect b_1,\dots,\vect b_n)|$, is the same for all.
:::

::: lettura Two descriptions of the same points
{"w":436,"h":204,"items":[{"t":"circle","p":[21,76,3],"c":"muted"},{"t":"circle","p":[46,151,3],"c":"muted"},{"t":"circle","p":[71,101,3],"c":"muted"},{"t":"circle","p":[96,51,3],"c":"muted"},{"t":"circle","p":[96,176,3],"c":"muted"},{"t":"circle","p":[121,126,3],"c":"muted"},{"t":"circle","p":[146,76,3],"c":"muted"},{"t":"circle","p":[171,151,3],"c":"muted"},{"t":"circle","p":[196,101,3],"c":"muted"},{"t":"circle","p":[221,51,3],"c":"muted"},{"t":"circle","p":[221,176,3],"c":"muted"},{"t":"circle","p":[246,126,3],"c":"muted"},{"t":"circle","p":[271,76,3],"c":"muted"},{"t":"circle","p":[296,151,3],"c":"muted"},{"t":"circle","p":[321,101,3],"c":"muted"},{"t":"circle","p":[346,51,3],"c":"muted"},{"t":"circle","p":[346,176,3],"c":"muted"},{"t":"circle","p":[371,126,3],"c":"muted"},{"t":"circle","p":[396,76,3],"c":"muted"},{"t":"circle","p":[421,151,3],"c":"muted"},{"t":"poly","pts":[[171,151],[196,101],[121,126]],"c":"force","w":1.5,"dash":"4 4","parte":"b"},{"t":"arrow","p":[96,176,171,151],"c":"force","w":3,"parte":"b"},{"t":"arrow","p":[96,176,121,126],"c":"force","w":3,"parte":"b"},{"t":"arrow","p":[96,176,346,51],"c":"accent","w":3,"parte":"l"},{"t":"arrow","p":[96,176,271,76],"c":"accent","w":3,"parte":"l"},{"t":"circle","p":[96,176,5],"c":"ax"},{"t":"text","p":[179,171],"s":"short basis","size":15,"c":"force","a":"start","parte":"b"},{"t":"text","p":[208.5,54.8],"s":"long basis","size":15,"c":"accent","a":"end","parte":"l"}]}
---
$$\parte{l}{\begin{pmatrix}10&5\\7&4\end{pmatrix}}=\begin{pmatrix}3&1\\2&1\end{pmatrix}\parte{b}{\begin{pmatrix}3&1\\1&2\end{pmatrix}}$$

[b] short basis : short, well separated vectors, cell of area $5$
[l] long basis : integer combinations of the first, with the same area
:::

Every row is a vector. The change matrix has determinant $3\cdot1-1\cdot2=1$.

::: definizione Shortest and closest vector problems
Given a lattice through any one of its bases:

- **shortest vector**: find the lattice point nearest to the origin, different from the origin;
- **closest vector**: given a point $\vect t$ of space, find the lattice point at minimum distance.
:::

::: metodo Babai's rounding
1. Write the target in the basis: $\vect t=c_1\vect b_1+\dots+c_n\vect b_n$, with real $c_i$.
2. Round every $c_i$ to the nearest integer, $x_i$.
3. The answer is $x_1\vect b_1+\dots+x_n\vect b_n$.
:::

The error is a combination of the basis vectors with coefficients between $-\tfrac12$ and $\tfrac12$: at most half the sum of their lengths. With short vectors it is small, with long ones it is enormous. The coordinates are computed in an instant either way: the difference lies entirely in the **quality** of the basis.

::: metodo Lagrange and Gauss reduction
1. Order the two vectors so that $\vect u$ is the shorter.
2. Compute $m$, the integer nearest to $\tfrac{\vect u\cdot\vect v}{\vect u\cdot\vect u}$. If it is $0$ one has finished.
3. Replace $\vect v$ with $\vect v-m\vect u$, and start again.
:::

It is [Euclid's algorithm](unit:aritmetica-modulare-2) with arrows instead of numbers. In two dimensions it always finds the shortest vector, and in few steps.

**What changes higher up.** In $1982$ Arjen Lenstra, Hendrik Lenstra and László Lovász found a fast method for every dimension $n$, which bears their initials: LLL. The price is quality. The vector it returns is guaranteed within a factor that grows **exponentially** with $n$. To get down towards the truly shortest one the best known methods take a time proportional to about $2^{0.292\,n}$, and to $2^{0.257\,n}$ with a quantum machine.

::: legge Known hardness of lattices
For generic lattices no known algorithm, ordinary or quantum, finds very short vectors in time polynomial in the dimension. The known quantum advantage shortens the exponent by about one eighth.
:::

The verb is "to know": as with the [factoring of numbers](unit:algoritmo-di-shor-1), the hardness is a fact observed over forty years of attempts, and a proof is missing.

::: approfondimento The average case and the worst case
A cipher chooses its keys by lot, and the lot might yield easy specimens: certain large numbers are factored in a moment. In $1996$ Miklós Ajtai proved for lattices a theorem without equal in cryptography. Whoever could solve a certain family of specimens **taken at random** could solve the **worst** lattices, all of them. Choosing by lot is therefore as safe as choosing the hardest case, provided the worst ones are really hard.
:::

## The proofs {#dimostrazione}

**The volume is common.** Let $B$ and $B'$ be two bases of the same lattice, with the vectors as rows. Every row of $B'$ is an integer combination of the rows of $B$: $B'=UB$ with $U$ integer. For the same reason $B=VB'$ with $V$ integer. So $VU=I$ and $\det V\det U=1$: two integers with product $1$ are both $1$ or both $-1$. Then $|\det B'|=|\det B|$. $\square$

**The reduction finds the shortest.** At the end $|\vect u|\le|\vect v|$ and $|\vect u\cdot\vect v|\le\tfrac12|\vect u|^2$. Any point of the lattice is $a\vect u+b\vect v$, with $a$ and $b$ integers, and

$$|a\vect u+b\vect v|^2\ge a^2|\vect u|^2-|ab|\,|\vect u|^2+b^2|\vect v|^2\ge(a^2-|ab|+b^2)\,|\vect u|^2.$$

The integer $a^2-|ab|+b^2$ is zero only for $a=b=0$, otherwise it is at least $1$. No point other than the origin is nearer than $\vect u$. $\square$

## Worked examples {#esempi}

::: esempio Reduction of a very skewed basis
Reduce $(31,59)$ and $(37,70)$.

**First step.** $\tfrac{31\cdot37+59\cdot70}{31^2+59^2}=\tfrac{5277}{4442}\approx1.19$, so $m=1$: $(37,70)-(31,59)=(6,11)$.

**Then.** $(31,59)-5\,(6,11)=(1,4)$, and $(6,11)-3\,(1,4)=(3,-1)$.

**The end.** $(3,-1)\cdot(1,4)=-1$, and $m=0$. The lengths are $3.16$ and $4.12$, down from $66.6$ and $79.2$.
:::

::: esempio Rounding with two bases
The target is $(6.4,\,3.2)$. Find the lattice point with the basis $(4,1),(1,3)$ and with the basis $(9,5),(5,4)$.

**With the short one.** The coordinates are $1.45$ and $0.58$: rounded to $1$ and $1$ they give $(5,4)$, at distance $1.61$.

**With the long one.** The coordinates are $0.87$ and $-0.29$: rounded to $1$ and $0$ they give $(9,5)$, at distance $3.16$.

**The reading.** The roundings are similar. A third of a long vector weighs much more than half a short one.
:::

::: esempio Lock made with two bases
Bruno owns a short basis and publishes a long basis of the same lattice. Ada chooses a lattice point, which is the message, adds a small shift to it and sends the result. Who can read it?

**Bruno.** He rounds with the short basis, removes the shift and recovers the point.

**An intruder.** He rounds with the long basis and ends up elsewhere. He would first have to reduce it.

**The history.** It is the scheme proposed in $1997$ by Goldreich, Goldwasser and Halevi. It was broken two years later, because the chosen shift let news about the message leak out. The idea has remained; [equations with errors](unit:crittografia-su-reticoli-2) realise it better.
:::

```python The secret basis against the public one
import numpy as np

rng = np.random.default_rng(3)

def mix(R, steps):
    """Adds integer multiples of one vector to another: the lattice stays the same."""
    B = R.copy()
    for _ in range(steps):
        i, j = rng.choice(len(B), 2, replace=False)
        B[i] += rng.integers(-2, 3) * B[j]
    return B

def recovers(B, t, point):
    coordinates = np.linalg.solve(B.T.astype(float), t)
    return np.array_equal(np.rint(coordinates).astype(int) @ B, point)

print("dimension    short vectors   long    recovered: short   long")
for n in (2, 5, 10, 20, 40):
    short = 10 * np.eye(n, dtype=int) + rng.integers(-1, 2, (n, n))
    long_ = mix(short, 4 * n)
    count = np.zeros(2)
    for _ in range(300):
        point = rng.integers(-50, 51, n) @ short
        t = point + rng.uniform(-2.5, 2.5, n)                # a small shift
        count += recovers(short, t, point), recovers(long_, t, point)
    length = [np.linalg.norm(B, axis=1).mean() for B in (short, long_)]
    print(f"{n:6} {length[0]:15.1f} {length[1]:9.1f} {count[0] / 3:15.0f}% {count[1] / 3:7.0f}%")
>>> uscita
dimension    short vectors   long    recovered: short   long
     2            10.1     145.3             100%      14%
     5            10.6      68.1             100%       6%
    10            10.4     295.5             100%       0%
    20            10.8     240.3             100%       0%
    40            11.3     454.4              98%       0%
```

Already in ten dimensions the long basis never recovers the point. In forty the short one still almost always does.

## Common mistakes {#errori}

::: errore Intuition taken from the plane
On paper the nearest point can be seen, and the problem seems childish. In $n$ dimensions every point has a number of plausible neighbours that grows exponentially with $n$: with coefficients between $-2$ and $2$ they are $5^n$, and for $n=500$ the number has $350$ digits.
:::

::: errore Skewed basis as a different lattice
Two bases that look unrelated can generate the same points. To check it, write the vectors of one in the other: the coefficients must be integers, and the volumes equal.
:::

::: errore Hardness mistaken for impossibility
Nobody has proved that lattices resist. In April $2024$ a quantum algorithm that would have attacked them circulated for eight days, until two readers found a mistake at the ninth step. The episode ended well and reminded everyone to keep an alternative ready.
:::

## Exercises {#esercizi}

::: esercizio Comparison between two bases [base]
Do the bases $(4,1),(1,3)$ and $(9,5),(5,4)$ generate the same lattice? And $(4,1),(2,6)$?
>>> soluzione
**The second.** $(9,5)=2(4,1)+(1,3)$ and $(5,4)=(4,1)+(1,3)$: integer coefficients, and determinants $36-25=11$ and $12-1=11$. Same lattice.
---
**The third.** The area is $24-2=22$: twice as much. It is a sparser lattice, containing half of the points.
:::

::: esercizio Reduction by hand [base]
Reduce $(12,5)$ and $(7,4)$. What shape does the lattice have?
>>> soluzione
**The steps.** $\tfrac{84+20}{65}=1.6$, $m=2$: $(12,5)-2(7,4)=(-2,-3)$. Then $\tfrac{-14-12}{13}=-2$: $(7,4)+2(-2,-3)=(3,-2)$.
---
**The shape.** $(-2,-3)\cdot(3,-2)=0$, with equal lengths, $\sqrt{13}$: a square lattice, turned. The starting basis hid it well.
:::

::: esercizio Tolerated shift [medio]
A lattice point is shifted by a vector of length $r$, in any direction. Up to which $r$ does the rounding surely recover it, with the basis $(4,1),(1,3)$? And with the basis $(9,5),(5,4)$?
>>> soluzione
**The criterion.** Both coordinates of the shift must stay below $\tfrac12$ in absolute value.
---
**The short one.** The coordinates of $(a,b)$ are $\tfrac{3a-b}{11}$ and $\tfrac{-a+4b}{11}$, at most $\tfrac{\sqrt{10}\,r}{11}$ and $\tfrac{\sqrt{17}\,r}{11}$: the second decides, $r<\tfrac{11}{2\sqrt{17}}=1.33$.
---
**The long one.** $\tfrac{4a-5b}{11}$ and $\tfrac{-5a+9b}{11}$, at most $\tfrac{\sqrt{106}\,r}{11}$: $r<\tfrac{11}{2\sqrt{106}}=0.53$. A shift of length $1$ separates whoever has the good basis from whoever has the bad one.
:::

::: esercizio Growth of the work [medio]
The best known method requires a time proportional to $2^{0.292\,n}$. By how much does it grow going from $n=400$ to $n=500$? And with the quantum exponent $0.257$? Which dimension compensates for the quantum advantage at $n=400$?
>>> soluzione
**The growth.** $2^{29.2}\approx6\cdot10^8$ times, and $2^{25.7}\approx5\cdot10^7$ with the quantum machine.
---
**The compensation.** $0.257\,n=0.292\cdot400=116.8$ gives $n=454$. It is enough to lengthen the key by a seventh. Against [Shor's algorithm](unit:algoritmo-di-shor-4) no reasonable lengthening compensated.
:::

::: esercizio Number of short vectors [avanzato]
In the plane, how many lattice vectors can share the same minimum length? Find the maximum and a lattice that reaches it.
>>> soluzione
**The angle.** Let $\vect a$ and $\vect b$ be two different minimal vectors, of length $\lambda$. Also $\vect a-\vect b$ lies in the lattice, so it is at least $\lambda$ long: $2\lambda^2-2\vect a\cdot\vect b\ge\lambda^2$, that is the cosine of the angle is at most $\tfrac12$.
---
**The maximum.** The angles are at least $60°$: six of them fit.
---
**The example.** The hexagonal lattice, with basis $(1,0)$ and $(\tfrac12,\tfrac{\sqrt3}2)$. In $24$ dimensions the corresponding number is $196\,560$: the wealth of neighbours grows quickly, and with it the effort of choosing. $\square$
:::

## Did you get it? {#domande}

::: domanda Role of the two bases
Why can a long basis be published without revealing the short one?
(x) Deriving the short one from the long one, in many dimensions, takes an enormous time. | In the opposite direction a few additions are enough.
( ) The long basis generates another lattice. | The points are the same, otherwise the lock would not work.
( ) The long basis is encrypted. | It is written in the clear.
:::

::: domanda Area and length
A basis in the plane has vectors $100$ and $120$ long, and a cell of area $30$. What follows?
( ) The lattice has points at least $100$ apart. | The basis vectors can be much longer than the distance between the points.
( ) There is a mistake: the area should be about $12\,000$. | It would be with perpendicular vectors.
(x) The two vectors are almost parallel, and much shorter ones exist. | Every point occupies only $30$ units of area.
:::

::: domanda Effect of a quantum machine
What does a quantum computer gain today on generic lattices?
( ) A polynomial time, as for large numbers. | There is no period to find.
( ) Nothing at all. | There is an advantage, and it is modest.
(x) A slightly smaller exponent, compensated by slightly larger dimensions. | From $0.292$ to about $0.257$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A lattice is the set of integer combinations of some vectors.
- It has infinitely many bases, all with the same volume; the short and almost perpendicular ones are the good ones.
- With a good basis the near point is found by rounding, with a bad one the rounding fails.
- In two dimensions reduction is fast; in hundreds the known methods are exponential, quantum ones too.
- The short basis is a secret key, the long one a public key.
:::

**Before this lesson**: [Vector spaces, bases, dimension](unit:spazi-basi-e-dimensione-2); [Congruences and inverses](unit:aritmetica-modulare-2); [Resource estimates for RSA](unit:algoritmo-di-shor-4).

**After this lesson**: [Learning with errors](unit:crittografia-su-reticoli-2).

**Further reading**: J. Hoffstein, J. Pipher, J. H. Silverman, *An Introduction to Mathematical Cryptography*, Springer, 2014, chapter 7; D. Micciancio, O. Regev, “Lattice-based cryptography”, in *Post-Quantum Cryptography*, Springer, 2009; A. K. Lenstra, H. W. Lenstra, L. Lovász, “Factoring polynomials with rational coefficients”, *Mathematische Annalen*, 1982.
