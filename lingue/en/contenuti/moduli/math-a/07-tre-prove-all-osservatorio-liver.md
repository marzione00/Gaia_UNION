---
id: m07
titolo: Three trials at the Liver observatory
sottotitolo: Among the ruins of the observatory of the first expedition, three proofs about zeros: the remainder theorem and the link between zeros and factors, the limit of n zeros for a polynomial of degree n with the identity principle that follows from it, and the change of sign governed by the parity of the multiplicity
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: remainder theorem; zeros of a polynomial; factorisation and zeros; reconstructing a polynomial from its zeros; sign change and parity of the multiplicity; multiplicity of a zero
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Multiplicity and change of sign”, and worked exercise A.12; chapter “Algebra”, paragraphs on division of polynomials and on the remainder theorem
---
## The observatory and its tables {#osservatorio}

The Observatorium Liver was built by the first expedition and left when the colony {{colonia}} had its own. Under this dome the astronomers of the expedition measured the length of the year, {{year|0}} Earth days, and the distance of the planet from the star. The dome has collapsed and the telescope has been taken to the colony, and in the archive left in a metal cupboard there are still the tables of the observations, with columns of numbers and, at the foot of every page, a polynomial that sums them up. Graziella Ingrassia brings the class here because those tables use three properties of polynomials that the class has applied without proving them. Ilde Vaccari, who always wants to know whether a result is the only possible one, has a question ready: is a polynomial that passes through certain points unique?

## First proof: the remainder theorem {#resto}

**Statement.** Let $P(x)$ be a polynomial and $r$ a number. There exists a polynomial $Q(x)$, of degree one lower than that of $P$, such that $P(x)=(x-r)\,Q(x)+P(r)$. In particular $r$ is a zero of $P$ if and only if $x-r$ divides $P(x)$.

**Proof.** For every integer $k\ge1$ the following identity holds
$$x^k-r^k=(x-r)\left(x^{k-1}+x^{k-2}r+\dots+x\,r^{k-2}+r^{k-1}\right),$$
which is checked by expanding the product on the right: the intermediate terms cancel in pairs and $x^k$ and $-r^k$ remain. Let $P(x)=a_nx^n+\dots+a_1x+a_0$. Then
$$P(x)-P(r)=a_n\,(x^n-r^n)+\dots+a_1\,(x-r),$$
because the constant terms cancel. Every addend contains the factor $x-r$, and taking it out we obtain $P(x)-P(r)=(x-r)\,Q(x)$, with $Q$ of degree $n-1$ and leading coefficient $a_n$. If $P(r)=0$, then $P(x)=(x-r)Q(x)$ and $x-r$ divides $P$. Conversely, if $P(x)=(x-r)\,S(x)$ for some polynomial $S$, substituting $x=r$ we obtain $P(r)=0$.

Ilde notices that the proof builds the quotient, and that Ruffini’s rule is its abbreviated calculation.

## Second proof: at most n zeros {#nzeri}

**Statement.** A polynomial of degree $n\ge1$ has at most $n$ distinct zeros. More precisely, the sum of the multiplicities of its zeros does not exceed $n$.

**Proof.** We reason by induction on the degree. A first-degree polynomial, $a_1x+a_0$ with $a_1\neq0$, has a single zero, $-a_0/a_1$. Suppose the statement true for the polynomials of degree $n-1$, and let $P$ be of degree $n$. If $P$ has no zeros, the statement holds. If it has a zero $r$, by the first proof $P(x)=(x-r)\,Q(x)$ with $Q$ of degree $n-1$. A number $s\neq r$ is a zero of $P$ if and only if $(s-r)\,Q(s)=0$, that is, if and only if $Q(s)=0$, because $s-r\neq0$. The zeros of $P$ are therefore $r$ and the zeros of $Q$, which by the inductive hypothesis are at most $n-1$, counted with multiplicity. In all, at most $n$.

**Consequence: the identity principle.** If two polynomials $P$ and $S$ of degree at most $n$ take the same value at $n+1$ distinct points, they are the same polynomial. Indeed the difference $P-S$ has degree at most $n$ and vanishes at $n+1$ points: by the second proof it cannot be a polynomial of degree between 1 and $n$, nor a constant different from zero, and so it is the zero polynomial.

The answer to Ilde’s question is therefore yes, with a condition: through $n+1$ points with distinct abscissas there passes at most one polynomial of degree not higher than $n$. The astronomers of the expedition, who summed up five observations with a fourth-degree polynomial, could be certain that it was the only one. A polynomial of higher degree, instead, can pass through the same points in infinitely many different ways: adding to $P$ a multiple of the product $(x-x_0)(x-x_1)\cdots(x-x_n)$, which vanishes at all the given points, the values at the points stay the same.

## Third proof: parity decides the sign {#parita}

**Statement.** Let $P(x)=(x-a)^m\,Q(x)$, with $m\ge1$ and $Q(a)\neq0$. If $m$ is odd, $P$ changes sign when crossing $a$; if $m$ is even, $P$ has the same sign to the left and to the right of $a$, in a neighbourhood of $a$.

**Proof.** We use a fact about polynomials, which is assumed: if a polynomial is different from zero at a point, it keeps the same sign at all sufficiently close points. It is a consequence of continuity. Since $Q(a)\neq0$, there exists an interval around $a$ in which $Q$ always has the sign of $Q(a)$. In that interval the sign of $P$ is the product of the sign of $Q(a)$ and the sign of $(x-a)^m$. For $x>a$ the base $x-a$ is positive, and $(x-a)^m$ is positive for every $m$. For $x<a$ the base is negative, and a power of a negative number is positive if the exponent is even, negative if it is odd. So, if $m$ is even, $(x-a)^m$ is positive on both sides and $P$ keeps the sign of $Q(a)$; if $m$ is odd, $(x-a)^m$ changes sign when passing $a$, and so does $P$.

Graziella stresses the hypothesis $Q(a)\neq0$: it is what guarantees that $m$ is the exact multiplicity. If $Q(a)=0$ were true, the factor $x-a$ would appear more times than declared, and the parity would have to be counted on the true number.

## An application: building from the zeros {#lagrange}

Ilde asks how the astronomers of the expedition found the polynomial for their measurements. Graziella shows the method for three points, which uses precisely the zeros. For the points $(0;1)$, $(1;4)$ and $(2;9)$ we look for three second-degree polynomials, each equal to 1 at one of the three points and to 0 at the other two. The first must vanish at 1 and at 2, so it is a multiple of $(x-1)(x-2)$; the constant is chosen so that it equals 1 at 0: $L_0(x)=\tfrac{(x-1)(x-2)}{2}$. In the same way $L_1(x)=-x(x-2)$ and $L_2(x)=\tfrac{x(x-1)}{2}$. The polynomial sought is $1\cdot L_0+4\cdot L_1+9\cdot L_2$, which when expanded gives $x^2+2x+1=(x+1)^2$. By the identity principle it is the only one of degree at most two for those three points. The method bears the name of Joseph-Louis Lagrange, and works for any number of points: every polynomial of the basis is built from its zeros.

## The tables reread {#tabelle}

Back at the cupboard, the class rereads a page of the archive: five measurements of the height of the star above the horizon, at midday, on five days a month apart, summed up by a fourth-degree polynomial. By the identity principle, that polynomial is the only one of degree not higher than four that passes through the five measurements. Ilde observes, however, that uniqueness concerns the five dates and nothing else: far from the measurements the polynomial can move a long way from the real motion of the star, which is periodic, while a polynomial never is.

## What remains {#bilancio}

The remainder theorem comes from an identity, $x^k-r^k=(x-r)(\dots)$, applied to every term of the polynomial, and links zeros to first-degree factors. A polynomial of degree $n\ge1$ has at most $n$ zeros counted with multiplicity, by induction on the degree; it follows that through $n+1$ points with distinct abscissas there passes at most one polynomial of degree not higher than $n$. The sign near a zero depends on the parity of the multiplicity, provided that the remaining factor does not vanish at the zero. Before leaving Graziella puts the tables back in the cupboard, and Ilde takes away a copy of the page with the five points.

## Check questions {#controllo}

::: esercizio The identity for k equal to three [avanzato]
Check by expanding that $x^3-r^3=(x-r)(x^2+xr+r^2)$, and use it to write $x^3-8$ as a product.
>>> soluzione
$(x-r)(x^2+xr+r^2)=x^3+x^2r+xr^2-rx^2-xr^2-r^3=x^3-r^3$. With $r=2$: $x^3-8=(x-2)(x^2+2x+4)$.
:::

::: esercizio Two polynomials equal at three points [avanzato]
Two second-degree polynomials are equal to 1 at $x=0$, 4 at $x=1$ and 9 at $x=2$. What can be concluded? Does a third-degree polynomial with the same three values exist?
>>> soluzione
By the identity principle they are the same polynomial, $(x+1)^2$. Of third degree yes, for example $(x+1)^2+x(x-1)(x-2)$, which has the same values at the three points.
:::

::: esercizio The exact multiplicity [avanzato]
For $P(x)=(x-1)^2(x^2-1)$, what is the multiplicity of 1? Does the graph cross the axis at 1?
>>> soluzione
$x^2-1=(x-1)(x+1)$, so $P=(x-1)^3(x+1)$: the multiplicity of 1 is 3, odd, and the graph crosses the axis. With only the factor $(x-1)^2$ in view we would have concluded the opposite.
:::

::: esercizio A polynomial for three points [avanzato]
Find the polynomial of degree at most two that equals 2 at $x=0$, 0 at $x=1$ and 0 at $x=3$.
>>> soluzione
The zeros 1 and 3 give $P(x)=c\,(x-1)(x-3)$; $P(0)=3c=2$, $c=\tfrac23$. $P(x)=\tfrac23(x-1)(x-3)$.
:::
