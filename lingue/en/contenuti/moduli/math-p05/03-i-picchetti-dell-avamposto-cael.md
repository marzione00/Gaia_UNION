---
id: m03
titolo: The pegs of the Cael outpost
sottotitolo: An advanced chapter on two ways of reading a prime number, starting from the surveys on the top of a mesa and from the packets of a radio link; unique factorisation in the Gaussian integers and Wilson’s theorem, the criterion that says which integers are sums of two squares, then the p-adic valuation with the ultrametric distance, the p-adic integers and their completeness, Hensel lifting and the Newton step read with two distances
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: unique factorisation and Wilson's theorem; sums of two squares; p-adic valuation and distance; p-adic integers and completeness; Hensel lifting; Newton's method in two distances
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Dalla divisione alla fattorizzazione”, “Quali interi sono somme di due quadrati”, “Una disuguaglianza più forte di quella triangolare”, “Conservare tutte le congruenze compatibili”, “Una somma crescente che si avvicina a meno uno”, “Sollevare una radice da una cifra alla successiva” and “La correzione di Newton attraverso due distanze”, and problems AV-P05.03 and AV-P05.04; the surveys and the radio link of the outpost are invented
---
## Pegs on the top of a mesa {#picchetti}

The Cael outpost stands a kilometre from the colony {{colonia}}, at the foot of a mesa. Three researchers work there, studying the age of the rock layers and a species that grows only on this planet, and their data reach the colony through a radio link. Wanda Ricchiuti, who directs the surveys, has planted on the flat top of the mesa a grid of pegs one metre apart, to map the outcrops. The distance between two pegs that differ by $a$ steps in one direction and by $b$ in the other is $\sqrt{a^2+b^2}$ metres.

Ermelinda Saporiti asks the class which squares of distances really appear between two pegs. Kesiro lists the first: 1, 2, 4, 5, 8, 9, 10, 13, and notes that 3, 6, 7, 11 and 12 are missing. For numbers such as 3, 7 and 11 the reason is simple: a square leaves remainder 0 or 1 when divided by 4, so a sum of two squares leaves remainder 0, 1 or 2, never 3. For primes of the form $4k+1$, such as 5, 13, 17 and 29, Kesiro always finds a pair: $5=1+4$, $13=4+9$, $17=1+16$, $29=4+25$. Ermelinda announces that to prove that the pair always exists the arithmetic of the lattice of Gaussian integers is needed.

## Irreducible factors {#fattorizzazione}

A Gaussian integer different from zero and from the units is called irreducible if in every factorisation of it one of the factors is a unit. The lattice’s division with remainder makes it possible to prove the property that makes irreducibles useful: if an irreducible $\pi$ divides a product $ab$, it divides at least one of the two factors. Indeed, if $\pi$ does not divide $a$, the greatest common divisor of $\pi$ and $a$ is a unit, and Bézout’s relation gives $u\pi+va=1$. Multiplying by $b$ we obtain $u\pi b+vab=b$, and the left-hand side is divisible by $\pi$.

Every element different from zero and from the units is written as a product of irreducibles: if it is not already one, it breaks up into two factors of norm at least 2 and less than the initial norm, and we argue by induction on the norm. The property just proved makes the decomposition unique apart from order and units: an irreducible of the first decomposition divides a factor of the second, so it is an associate of it, and it can be cancelled. The lattice has unique factorisation, supported by the geometry of rounding.

## A root of minus one {#wilson}

For a prime $p$, among the non-zero remainders modulo $p$ each pairs up with its own inverse, except 1 and $p-1$, which coincide with their own inverse. The product of all the remainders different from zero is therefore $-1$, and this is Wilson’s theorem, $(p-1)!\equiv-1\pmod p$. If $p=4k+1$, we group the factors $j$ and $p-j\equiv-j$; the $2k$ changes of sign compensate one another, and there remains
$$\big((2k)!\big)^2\equiv-1\pmod p.$$
So there is an integer $t$ with $t^2+1$ divisible by $p$.

Now we calculate in the lattice a greatest common divisor $\delta$ of $p$ and $t+i$. It is not a unit, otherwise from a relation $Ap+B(t+i)=1$, multiplied by $t-i$, it would follow that $p$ divides $t-i$, which is impossible because the imaginary part of $t-i$ is $-1$. Nor is it an associate of $p$, because $p$ does not divide $t+i$. The norm of $\delta$ divides $N(p)=p^2$, is greater than 1 and less than $p^2$: it is $p$. Writing $\delta=a+bi$ we obtain $p=a^2+b^2$.

Wanda tries with $p=13$, for which $k=3$ and $(2k)!=720\equiv5\pmod{13}$; indeed $5^2+1=26$. Euclid’s algorithm gives
$$13=(2-i)(5+i)+(2+3i),\qquad 5+i=(1-i)(2+3i),$$
and the greatest common divisor $2+3i$ has norm $4+9=13$. The pair of squares has come out of a root of $-1$ modulo 13 and of two divisions in the lattice, without any trial and error.

## The criterion of two squares {#criterio}

A positive integer $n$ is the sum of two squares exactly when every prime of the form $4k+3$ appears in its factorisation with an even exponent. For necessity, if a prime $\ell\equiv3\pmod4$ divides $a^2+b^2$ without dividing $b$, the quotient $a/b$ among the remainders modulo $\ell$ would be an element $t$ with $t^2=-1$. Fermat’s little theorem would give $1=t^{\ell-1}=(-1)^{(\ell-1)/2}=-1$, because $(\ell-1)/2$ is odd. So $\ell$ divides $b$, then $a$ too, and $\ell^2$ can be extracted from the sum; repeating, the exponent of $\ell$ turns out to be even. For sufficiency norms are enough: $2=N(1+i)$, every prime $4k+1$ is a norm, and $\ell^{2r}=N(\ell^r)$. The product of the corresponding Gaussian integers has norm $n$, and in coordinates multiplicativity is the identity
$$(a^2+b^2)(c^2+d^2)=(ac-bd)^2+(ad+bc)^2.$$

On the mesa the squared distance 65 appears twice in different ways, because $65=5\cdot13$ and different conjugate factors can be chosen: $(2+i)(3+2i)=4+7i$ and $(2+i)(3-2i)=8-i$ give $65=4^2+7^2=8^2+1^2$. The squared distance 75, instead, is missing, because $75=3\cdot5^2$ contains the prime 3 with an odd exponent. Wanda concludes that the grid does not contain two pegs $\sqrt{75}$ metres apart, however far it is extended.

## Layers of precision {#padici}

Vittorino Sgarbossa, who looks after the radio link, brings another problem. The data packets bear a sequence number written in binary, and sometimes only the last digits arrive. Two sequence numbers that coincide in the last ten binary digits differ by a multiple of $2^{10}$, and for the radio link they are easier to confuse than two numbers that differ by 1. Ermelinda proposes measuring closeness by divisibility. Given a prime $p$, every non-zero rational is written $x=p^k\,a/b$ with $a$ and $b$ not divisible by $p$; the exponent $k$ is the valuation $v_p(x)$, and we set
$$|x|_p=p^{-v_p(x)},\qquad |0|_p=0,\qquad d_p(x,y)=|x-y|_p.$$
For example $72/25=2^3\cdot9/25$ has 2-adic absolute value $1/8$ and 5-adic absolute value 25.

Since exponents add up in products, $|xy|_p=|x|_p|y|_p$. For the sum, if $x=p^ru$ and $y=p^sv$ with $r\le s$, we have $x+y=p^r(u+p^{s-r}v)$, and the bracket does not introduce negative powers of $p$. The ultrametric inequality follows
$$|x+y|_p\le\max\big(|x|_p,|y|_p\big),$$
which is stronger than the triangle inequality. Every triangle has two equal longest sides: with $p=3$, $d_3(1,10)=1/9$, while $d_3(10,4)=d_3(1,4)=1/3$. Among integers, $d_p(x,y)\le p^{-n}$ means $x\equiv y\pmod{p^n}$: a ball gathers a class of remainders, and every extra digit divides it into $p$ smaller classes. Wanda recognises a familiar structure: as a layer contains thinner and thinner sublayers, every class contains finer classes, and two balls of the same radius coincide or are disjoint.

A $p$-adic integer keeps a remainder $r_n$ modulo $p^n$ for every $n$, with the compatibility $r_{n+1}\equiv r_n\pmod{p^n}$. The set of these sequences is indicated by $\mathbb Z_p$. Compatibility is equivalent to choosing one digit at a time, starting from the lowest powers: $x=a_0+a_1p+a_2p^2+\dots$, and sums and products are calculated at every level by reducing modulo $p^n$. A Cauchy sequence in this distance has, for every $n$, remainders modulo $p^n$ that are eventually equal, and those remainders define the limit: the space is complete. Admitting a finite number of negative powers we obtain the field $\mathbb Q_p$, a completion of the rational numbers different from the real numbers.

The difference is seen at once. The sums $1+2+\dots+2^N=2^{N+1}-1$ grow without limit in the real numbers, and yet $|(2^{N+1}-1)-(-1)|_2=2^{-(N+1)}$ tends to zero, and in $\mathbb Q_2$ we have $1+2+4+8+\dots=-1$. The finite sums are the same; what has changed is the notion of closeness by which they approach a limit. Even an ordinary fraction may require infinitely many digits. In $\mathbb Z_2$ the number 3 is a unit, and its inverses modulo 2, 4, 8, 16, 32 and 64 are 1, 3, 3, 11, 11 and 43. When the representative repeats, the new digit is zero, and the complete expansion is $1/3=1+2+2^3+2^5+\dots$, which is justified by the geometric sum of ratio 4, whose power $4^{N}$ tends to zero in the 2-adic distance.

## A root digit after digit {#hensel}

Ermelinda builds in $\mathbb Z_5$ a root of $x^2=6$ with initial remainder 1. If $r_n^2\equiv6\pmod{5^n}$, we look for $r_{n+1}=r_n+c\,5^n$. Expanding the square modulo $5^{n+1}$ the term $c^2\,5^{2n}$ disappears, and the linear congruence is left
$$2r_n\,c\equiv\frac{6-r_n^2}{5^n}\pmod5,$$
which has only one solution $c$, because $2r_n\equiv2$ is invertible modulo 5. From $r_1=1$ we obtain $r_2=16$, $r_3=16$, $r_4=516$ and $r_5=1766$: the root begins with the digits $1,3,0,4,2$. It is Hensel lifting, which holds for every polynomial $f$ with integer coefficients when $f(r_1)\equiv0$ and the derivative $f'(r_1)$ is not divisible by $p$. Without this last hypothesis the conclusion may fail in two opposite ways. For $x^2-2$ the remainder 0 is a root modulo 2, and yet neither 0 nor 2 has a square congruent to 2 modulo 4. For $x^2-1$ the remainder 1 admits instead two continuations modulo 4, that is 1 and 3. There may be no continuations or more than one.

The same correction can be made in a single stroke with the formula $x_{\text{new}}=x-f(x)/f'(x)$, the Newton step. If $f(x)$ is divisible by $p^n$ and $f'(x)$ is a $p$-adic unit, the new residual is divisible by $p^{2n}$: the correct digits double at every step. For $f(x)=x^2-6$ starting from $x_0=1$ we obtain $x_1=7/2$ and $x_2=73/28$, with residuals $-5$, $25/4$ and $625/784$, of 5-adic valuation 1, 2 and 4. Vittorino notes that, measured with the usual absolute value, the residuals go from 5 to 6.25 before falling below 1, while their 5-adic absolute value goes down at every step, from $1/5$ to $1/25$ and then to $1/625$. In the real numbers the sequence still approaches $\sqrt6\approx2.449$, with a first step that takes it beyond the root. The formula is common; it is the two distances that decide in which sense it improves an approximation.

Changing distance does not make every equation solvable. The equation $x^2=-1$ has no solutions in $\mathbb Q_2$. A solution would be a 2-adic unit, and the square of an odd number is 1 modulo 4, while $-1\equiv3$. In $\mathbb Z_5$, instead, the same equation has a root that begins with 2, because $2^2+1=5$.

## Check questions {#controllo}

::: esercizio Three is irreducible [base]
Prove that 3 is irreducible in $\mathbb Z[i]$, while 2 is not.
>>> soluzione
If $3=uv$ with two factors that are not units, the norms would be integers greater than 1 with product 9, so both equal to 3, which is impossible because $a^2+b^2$ is never 3. Instead $2=(1+i)(1-i)=-i(1+i)^2$, and $1+i$ has norm 2.
:::

::: esercizio Sum of two squares or not [medio]
Establish which of 45, 75 and 221 are sums of two squares, and for the possible ones build a representation with Gaussian products.
>>> soluzione
$45=3^2\cdot5$ is fine: $3(2+i)=6+3i$ gives $45=36+9$. $75=3\cdot5^2$ is excluded, because 3 has an odd exponent. $221=13\cdot17$, and $(3+2i)(4+i)=10+11i$ gives $221=100+121$.
:::

::: esercizio A 3-adic triangle [medio]
Work out the 3-adic distances between 2, 11 and 29 and check that the triangle has two equal longest sides.
>>> soluzione
The differences are 9, 27 and 18: $d_3(2,11)=1/9$, $d_3(2,29)=1/27$ and $d_3(11,29)=1/9$. The two longest sides are both $1/9$.
:::

::: esercizio A root of minus one among the 5-adic numbers [avanzato]
Build the first three remainders of the 5-adic root of $x^2=-1$ that begins with 2, and check the last.
>>> soluzione
From $r_1=2$, the congruence $4c\equiv(-1-4)/5=-1\equiv4$ gives $c=1$ and $r_2=7$. Then $14c\equiv(-1-49)/25=-2\equiv3$, that is $4c\equiv3$ and $c=2$: $r_3=57$. Indeed $57^2+1=3250=26\cdot125$.
:::
