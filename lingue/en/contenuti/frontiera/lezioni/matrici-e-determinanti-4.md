---
unit: matrici-e-determinanti-4
titolo: Areas, orientation and the Hill cipher
sottotitolo: The determinant at work in geometry, graphics and cryptography
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Area of a polygon from the coordinates
A field has the shape of an irregular polygon. A satellite receiver records the coordinates of the vertices while someone walks along its edge. How do we get the area from the vertices alone, without dividing the field into triangles on the spot?
:::

The answer is a sum of small determinants, one for each side. The same idea tells a graphics engine which face of an object looks towards the observer, and a robot whether it must turn right or left. In a version with remainders of division, the determinant also decides whether an encrypted message can be deciphered.

## The idea in words {#idea}

::: idea Areas that add and subtract
Each side of the polygon forms a triangle with the origin. Walking along the edge anticlockwise, triangles swept in one sense count with a plus sign, those swept in the opposite sense with a minus sign. The outer parts are added once and removed once, and in the end only the inside remains.
:::

This is how a planimeter works, the instrument with which engineers used to measure areas on maps: a tip follows the outline, a small wheel moves forwards and backwards, and the net displacement gives the area.

The analogy has two limits.

- The planimeter follows any curve. The sum of determinants holds for polygons, and a curve must first be replaced by many short segments.
- If the edge crosses itself, as in a figure of eight, the two parts have opposite signs and cancel out: the result is no longer the area we see.

## The guided experiment {#esperimento}

::: previsione Orientation of a triangle
A triangle has vertices $A(0,0)$, $B(4,1)$, $C(1,3)$. The determinant with columns $B-A$ and $C-A$ equals $11$. What is the one with columns $C-A$ and $B-A$, and what does it say about the triangle?
( ) $11$: the triangle is the same.
(x) $-11$: the triangle is the same, walked in the opposite sense.
( ) $\tfrac{1}{11}$: swapping the columns gives the inverse.
( ) $0$: the two contributions cancel.
>>> esito
Swapping two columns changes the sign of the determinant. The absolute value measures the area of the parallelogram, twice that of the triangle, which is therefore $\tfrac{11}{2}$. The sign says which way we turn: positive anticlockwise, negative clockwise.
:::

::: laboratorio trasformazioni
{"vista":"griglia","matrice":[[4,1],[1,3]],"esempi":false}
---
The columns are the sides $B-A$ and $C-A$. Read the determinant, then swap the two columns with the buttons and look at the F: it is mirrored, and the sign is reversed.
:::

Try also to slide the tip of the second column along a direction parallel to the first, for example going from $(1,3)$ to $(5,4)$. The area stays $11$: the base is the same and so is the height. It is the property used to calculate determinants with moves, seen here in a figure. When instead the second column crosses the line of the first, the sign passes through zero, and three aligned points give zero area. A check on the alignment of three points is thus a determinant to compare with zero.

## The formalism {#formalismo}

::: legge Area of a triangle and of a polygon
The triangle with vertices $P_1,P_2,P_3$ has signed area $\tfrac12\det(P_2-P_1,\;P_3-P_1)$. The simple polygon with vertices $P_1,\dots,P_n$, with $P_{n+1}=P_1$, has signed area

$$S=\frac12\sum_{i=1}^{n}\left(x_iy_{i+1}-x_{i+1}y_i\right),$$

positive if the edge is walked anticlockwise.
:::

**Simple** means that the edge closes without crossing itself. The formula is known as the **shoelace formula**, because of the crossed way in which the coordinates written in a column are multiplied.

::: lettura The laces on the coordinates
{"w":360,"h":200,"items":[{"t":"line","p":[130,40,230,74],"w":2.4,"c":"accent","parte":"p"},{"t":"line","p":[230,40,130,74],"w":2.4,"c":"force3","parte":"m","dash":true},{"t":"line","p":[130,86,230,120],"w":2.4,"c":"accent","parte":"p"},{"t":"line","p":[230,86,130,120],"w":2.4,"c":"force3","parte":"m","dash":true},{"t":"line","p":[130,132,230,166],"w":2.4,"c":"accent","parte":"p"},{"t":"line","p":[230,132,130,166],"w":2.4,"c":"force3","parte":"m","dash":true},{"t":"text","p":[110,40],"s":"x₁","size":20,"i":true,"c":"ax"},{"t":"text","p":[250,40],"s":"y₁","size":20,"i":true,"c":"ax"},{"t":"text","p":[110,86],"s":"x₂","size":20,"i":true,"c":"ax"},{"t":"text","p":[250,86],"s":"y₂","size":20,"i":true,"c":"ax"},{"t":"text","p":[110,132],"s":"x₃","size":20,"i":true,"c":"ax"},{"t":"text","p":[250,132],"s":"y₃","size":20,"i":true,"c":"ax"},{"t":"text","p":[110,178],"s":"x₁","size":20,"i":true,"c":"muted"},{"t":"text","p":[250,178],"s":"y₁","size":20,"i":true,"c":"muted"},{"t":"text","p":[34,58],"s":"+","size":22,"c":"accent","parte":"p"},{"t":"text","p":[326,58],"s":"−","size":22,"c":"force3","parte":"m"}]}
---
$$S=\tfrac12\bigl(\parte{p}{x_1y_2+x_2y_3+x_3y_1}-\parte{m}{(x_2y_1+x_3y_2+x_1y_3)}\bigr)$$

[p] $x_iy_{i+1}$ : the products going down to the right, to be added
[m] $x_{i+1}y_i$ : the products going down to the left, to be subtracted
:::

In three dimensions the role of area passes to volume. Three vectors $\vect{u},\vect{v},\vect{w}$ form a parallelepiped of volume $|\det(\vect{u},\vect{v},\vect{w})|$, and the tetrahedron with the same three edges has one sixth of that volume. The sign distinguishes triples oriented like the first three fingers of the right hand from those oriented like the left.

| Question | Determinant | Answer |
|---|---|---|
| Does the walk $P\to Q\to R$ turn left? | $\det(Q-P,\;R-P)$ | yes if positive, right if negative |
| Are three points aligned? | the same one | yes if it is $0$ |
| Are four points coplanar? | $\det(Q-P,\;R-P,\;S-P)$ | yes if it is $0$ |
| Does a transformation flip figures? | $\det A$ | yes if negative |

Messages too are transformed with matrices. In the **Hill cipher**, proposed in 1929, letters become numbers from $0$ to $25$, the text is divided into pairs, and each pair is multiplied by a secret matrix $K$. The results are brought back between $0$ and $25$ by taking the remainder of division by $26$.

::: legge Invertibility modulo $26$
The matrix $K$ with whole elements has an inverse modulo $26$ exactly when $\det K$ and $26$ are coprime, that is when $\det K$ is odd and is not a multiple of $13$. In that case $K^{-1}\equiv d\begin{pmatrix}k_{22}&-k_{12}\\-k_{21}&k_{11}\end{pmatrix}$, where $d$ is the inverse of $\det K$ modulo $26$.
:::

The formula is the same as for the $2\times 2$ inverse; what changes is the meaning of “dividing by the determinant”, which here means multiplying by the number $d$ with $d\cdot\det K\equiv 1$.

::: approfondimento Orientation predicate in computational geometry
The question “do we turn left or right?” is the building block of computational geometry. With it we decide whether two segments cross, whether a point lies inside a polygon, which points of a cloud form the outer outline. Each answer costs two multiplications and a few subtractions, without angles or roots. The delicate point is zero: with rounded numbers, three almost aligned points can give the wrong sign, and a program that trusts it blindly ends up building an impossible outline. Serious libraries recalculate with exact numbers when the determinant is too small to be believed.
:::

## The proofs {#dimostrazione}

**The shoelace formula for the triangle.** With $P_1=(x_1,y_1)$ and so on, the determinant with columns $P_2-P_1$ and $P_3-P_1$ is $(x_2-x_1)(y_3-y_1)-(x_3-x_1)(y_2-y_1)$. Expanding, the two terms $x_1y_1$ cancel, and what remains is $x_1y_2-x_2y_1+x_2y_3-x_3y_2+x_3y_1-x_1y_3$, which is the sum of the three laces. Half of it is the signed area. $\square$

**From the triangle to the polygon.** Let $\ell(P,Q)=x_Py_Q-x_Qy_P$ be the lace of a side; we have $\ell(Q,P)=-\ell(P,Q)$. Every simple polygon can be divided, by an internal diagonal, into two polygons with fewer vertices. If the formula holds for the two pieces, both walked anticlockwise, we obtain it for the whole by adding: the diagonal appears twice, walked in the two senses, and its contributions $\ell(P,Q)$ and $\ell(Q,P)$ cancel. We start from triangles, and induction on the number of vertices concludes. $\square$

**The condition for deciphering.** If there is a whole matrix $L$ with $LK\equiv I$ modulo $26$, passing to determinants $\det L\det K\equiv 1$: so $\det K$ has an inverse modulo $26$, and a number has one only when it is coprime with $26$. Conversely, if $d\det K\equiv 1$, multiplying the matrix $d\begin{pmatrix}k_{22}&-k_{12}\\-k_{21}&k_{11}\end{pmatrix}$ by $K$ we find $d\det K\,I\equiv I$. $\square$

## Worked examples {#esempi}

::: esempio Shoelace formula
A field has vertices, in decametres and anticlockwise, $(1,1)$, $(7,2)$, $(8,6)$, $(4,8)$, $(2,5)$. How large is it?

**The laces.** $1\cdot 2-7\cdot 1=-5$; $7\cdot 6-8\cdot 2=26$; $8\cdot 8-4\cdot 6=40$; $4\cdot 5-2\cdot 8=4$; $2\cdot 1-1\cdot 5=-3$.

**The sum.** $-5+26+40+4-3=62$, so $S=31$ square decametres, that is $3100$ square metres.

**The reading.** Two laces are negative: they correspond to the sides that, seen from the origin, are walked clockwise. They remove the region between the origin and the field, which the other three had counted in excess.
:::

::: esempio Encryption and decryption of a pair
With the key $K=\begin{pmatrix}3&3\\2&5\end{pmatrix}$ we encrypt “NO”, that is $(13,14)$ with $\text{A}=0$.

**Encrypting.** $K(13,14)=(39+42,\;26+70)=(81,96)$. The remainders modulo $26$ are $(3,18)$: we transmit “DS”.

**The inverse key.** $\det K=9$, coprime with $26$. Its inverse is $d=3$, because $27=26+1$. Hence $K^{-1}\equiv 3\begin{pmatrix}5&-3\\-2&3\end{pmatrix}=\begin{pmatrix}15&-9\\-6&9\end{pmatrix}\equiv\begin{pmatrix}15&17\\20&9\end{pmatrix}$.

**Decrypting.** $K^{-1}(3,18)=(45+306,\;60+162)=(351,222)$, with remainders $(13,14)$: “NO” again.
:::

::: esempio Back-face culling
A graphics engine records the vertices of every triangle anticlockwise, as seen from outside. On the screen a triangle appears with vertices $(2,1)$, $(3,5)$, $(6,2)$ in this order. Should it be drawn?

**The determinant.** The sides are $(1,4)$ and $(4,1)$: $1\cdot 1-4\cdot 4=-15$.

**The decision.** The sign is negative: on the screen the walk is clockwise, so we are looking at the triangle from behind. It belongs to the hidden side of the object and can be skipped. In a closed solid this check saves about half of the work.
:::

```python Area of a polygon and Hill cipher
def area(P):
    laces = (a[0] * b[1] - b[0] * a[1] for a, b in zip(P, P[1:] + P[:1]))
    return sum(laces) / 2

field = [(1, 1), (7, 2), (8, 6), (4, 8), (2, 5)]
print(area(field), area(field[::-1]))

def hill(text, K):
    v = [ord(c) - 65 for c in text]
    output = []
    for x, y in zip(v[::2], v[1::2]):
        output += [(r[0] * x + r[1] * y) % 26 for r in K]
    return "".join(chr(n + 65) for n in output)

def inverse(K):
    (a, b), (c, d) = K
    e = pow(a * d - b * c, -1, 26)          # error if the determinant is not coprime with 26
    return [[e * d % 26, -e * b % 26], [-e * c % 26, e * a % 26]]

K = [[3, 3], [2, 5]]
c = hill("QUIETNIGHTSX", K)
print(c, hill(c, inverse(K)))
>>> uscita
31.0 -31.0
ECKKSZQUAFTV QUIETNIGHTSX
```

## Common mistakes {#errori}

::: errore Wrong order of the vertices
The shoelace formula follows the edge. Swapping two consecutive vertices of the field gives a walk that crosses itself, and the number that comes out is not the area of any recognisable figure.
:::

::: errore Omission of the numerical factor
The determinant measures parallelograms and parallelepipeds. A triangle is half of its parallelogram, a tetrahedron one sixth of its parallelepiped.
:::

::: errore Security attributed to the Hill cipher
Whoever knows a few pairs of plain text together with their encrypted version recovers $K$ by solving a linear system. Linearity, which makes the calculation convenient, is here the weak point: modern ciphers deliberately insert steps that are not linear.
:::

## Exercises {#esercizi}

::: esercizio Area and orientation of a triangle [base]
Find the area of the triangle with vertices $(1,2)$, $(5,3)$, $(3,7)$ and the sense in which it is walked.
>>> soluzione
**The sides.** From the first vertex: $(4,1)$ and $(2,5)$.
---
**The determinant.** $4\cdot 5-2\cdot 1=18$.
---
**The result.** Area $9$, anticlockwise walk.
:::

::: esercizio Collinearity condition [base]
For which $k$ are the points $(1,1)$, $(4,3)$, $(10,k)$ aligned?
>>> soluzione
**The determinant.** With columns $(3,2)$ and $(9,k-1)$: $3(k-1)-18$.
---
**The condition.** It vanishes when $k-1=6$, that is $k=7$. Indeed from one point to the next we rise by $2$ every $3$.
:::

::: esercizio Volume of a tetrahedron from the determinant [medio]
Calculate the volume of the tetrahedron with vertices $(0,0,0)$, $(2,1,0)$, $(0,3,1)$, $(1,0,4)$.
>>> soluzione
**The matrix.** The edges from the origin, as rows: $(2,1,0)$, $(0,3,1)$, $(1,0,4)$.
---
**The determinant.** Along the first row: $2(12-0)-1(0-1)+0=25$.
---
**The volume.** One sixth: $\tfrac{25}{6}\approx 4.17$.
:::

::: esercizio Invertibility of the key modulo $26$ [medio]
Which of these matrices can serve as a key for the Hill cipher with $26$ letters: $\begin{pmatrix}2&1\\3&4\end{pmatrix}$, $\begin{pmatrix}1&2\\3&1\end{pmatrix}$, $\begin{pmatrix}5&2\\1&3\end{pmatrix}$, $\begin{pmatrix}4&2\\3&5\end{pmatrix}$?
>>> soluzione
**The determinants.** $5$, $-5$, $13$, $14$.
---
**The check.** $5$ and $-5$ are coprime with $26$. $13$ divides $26$, and $14$ is even.
---
**The conclusion.** The first two are fine. With the other two, different texts would give the same encryption, although as matrices of real numbers both are invertible.
:::

::: esercizio Known-plaintext attack [avanzato]
A message encrypted with Hill sends $(1,0)$ to $(7,2)$ and $(3,1)$ to $(0,11)$, modulo $26$. Find the key and check that it can be deciphered.
>>> soluzione
**The first column.** $K(1,0)$ is the first column: $(7,2)$.
---
**The second.** $K(0,1)=K(3,1)-3K(1,0)=(0,11)-(21,6)=(-21,5)\equiv(5,5)$.
---
**The key.** $K=\begin{pmatrix}7&5\\2&5\end{pmatrix}$, with determinant $35-10=25\equiv-1$.
---
**The check.** $-1$ is coprime with $26$ and is its own inverse: the key is valid. Two known pairs were enough to discover all of it.
:::

## Did you get it? {#domande}

::: domanda Meaning of a negative area
The shoelace formula applied to a simple polygon gives $-12$. What does it mean?
( ) One of the vertices was misread. | The sign depends on the sense in which the vertices are listed, and a polygon read correctly can give a negative one.
(x) The area is $12$ and the vertices are clockwise. | Reading them backwards every lace changes sign and we get $+12$.
( ) The origin is outside the polygon. | The position of the origin is irrelevant: the outer contributions cancel anyway.
:::

::: domanda Transformation of areas
A figure of area $6$ is transformed with a matrix of determinant $-\tfrac12$. What do we get?
( ) A figure of area $5.5$. | The determinant multiplies areas, so subtraction has nothing to do with it.
( ) A figure of area $12$, flipped. | Halving and doubling are opposite actions: here the factor is $\tfrac12$.
(x) A figure of area $3$, flipped. | The area is multiplied by $\left|-\tfrac12\right|$, and the minus sign indicates the mirror.
:::

::: domanda Invertibility over the reals and modulo $26$
A whole matrix has determinant $2$. Which statement is correct?
(x) It has an inverse with real numbers and none modulo $26$. | $2$ is different from zero, yet it shares a divisor with $26$.
( ) It has an inverse in both cases. | Modulo $26$ the multiples of $2$ are all even, and none is congruent to $1$.
( ) It has no inverse in either case. | With real numbers a non-zero determinant is enough.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The absolute value of the determinant measures areas and volumes, the sign measures orientation.
- The area of a polygon is obtained by adding the laces along the edge and dividing by two.
- A zero determinant recognises aligned points and coplanar points.
- With remainders modulo $26$ the inverse exists when the determinant is coprime with $26$.
- A linear cipher is broken by solving a linear system.
:::

**Before this lesson**: [Calculation of determinants and inverses](unit:matrici-e-determinanti-3).

**After this lesson**: [Linear combinations and independence](unit:spazi-basi-e-dimensione-1), on the directions that are enough to reach every point.

**Further reading**: L. S. Hill, “Cryptography in an Algebraic Alphabet”, *The American Mathematical Monthly*, 1929; J. O'Rourke, *Computational Geometry in C*, the first chapter.
