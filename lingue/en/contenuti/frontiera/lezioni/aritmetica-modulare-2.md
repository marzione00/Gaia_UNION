---
unit: aritmetica-modulare-2
titolo: Congruences and inverses
sottotitolo: Euclid's algorithm says when division is possible on a clock, and how to do it
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Water-jug problem and Bézout's identity
We have a $7$-litre container and a $5$-litre one, without marks, and a fountain. Can we obtain exactly $1$ litre? And with containers of $6$ and $4$?
:::

Filling and emptying gives sums and differences of $7$ and $5$. The question becomes: are there integers $x,y$ with $7x+5y=1$? Three times $5$ minus twice $7$ makes $1$, and the litre is there. With $6$ and $4$ every combination is even, hence never $1$. The same equation, read on a clock of $7$ hours, says that $5\cdot3\equiv1$: multiplying by $3$ undoes multiplication by $5$. Dividing, in modular arithmetic, means this.

## The idea in words {#idea}

::: idea Take away the smaller as long as possible
The common divisors of $a$ and $b$ are also the common divisors of $b$ and $a-b$: if a number divides both, it divides the difference. So large numbers can be replaced by small ones, without losing information. By repeating we arrive at a single number, the **greatest common divisor**. Retracing our steps, we write it as a combination of the two starting numbers.
:::

To tile a rectangular floor with equal square tiles, as large as possible, lay the largest square that fits, then repeat on the rectangle left over. The last square is the right tile for the whole floor.

The analogy has two limits.

- The floor shows the common divisor and hides the combination, which is obtained from the calculations made along the way.
- With arbitrary sides, for example $1$ and $\sqrt2$, the laying would go on forever. The algorithm terminates because it works with integers.

## The guided experiment {#esperimento}

::: previsione Number of steps of Euclid's algorithm
Two numbers of $20$ digits. How many divisions are needed, at most, to find the greatest common divisor by Euclid's method?
( ) About $10^{10}$.
( ) About a million.
( ) $20$
(x) Fewer than $100$.
>>> esito
Every two divisions the larger number shrinks to less than half. A theorem of Gabriel Lamé says that the divisions are at most five times the digits of the smaller number: here $100$. Factoring similar numbers is much slower, and for numbers of hundreds of digits it is out of reach.
:::

::: laboratorio orologio
{"vista":"euclide","a":30,"b":21,"scelte":[{"nome":"30 × 21","a":30,"b":21},{"nome":"7 × 5","a":7,"b":5},{"nome":"55 × 34","a":55,"b":34},{"nome":"60 × 12","a":60,"b":12}]}
---
Read the divisions beside the drawing and find them again in the squares: the quotient says how many equal squares, the remainder the side of the next ones. Why does $55\times34$ require so many steps, and $60\times12$ only one?
:::

$55$ and $34$ are neighbouring Fibonacci numbers: every quotient is $1$, and the remainders fall as slowly as possible. It is the worst case of the algorithm. When one side is a multiple of the other, on the contrary, the first square finishes the job.

The second laboratory shows what multiplication does to the hours of a clock.

::: laboratorio orologio
{"vista":"giri","n":7,"a":5,"operazione":"per","scelte":[{"nome":"5, modulo 7","n":7,"a":5,"operazione":"per"},{"nome":"3, modulo 7","n":7,"a":3,"operazione":"per"},{"nome":"4, modulo 10","n":10,"a":4,"operazione":"per"},{"nome":"3, modulo 10","n":10,"a":3,"operazione":"per"}]}
---
Compare the arrows for $5$ and for $3$ modulo $7$: what is the relation between the two drawings? Modulo $10$, which multipliers have an inverse? Make the list by trying them all.
:::

The arrows of $3$ are those of $5$ travelled backwards, because $5\cdot3\equiv1$. Modulo $10$ the invertible ones are $1,3,7,9$, the numbers without common divisors with $10$. For the others two different hours end up in the same place.

## The formalism {#formalismo}

::: legge Euclid's algorithm and Bézout's identity
If $a=qb+r$, then $\gcd(a,b)=\gcd(b,r)$. Repeating until remainder $0$, the last non-zero remainder is $d=\gcd(a,b)$. There are integers $x,y$ with $ax+by=d$.
:::

The symbol $\gcd$ stands for the greatest common divisor. Two numbers with $\gcd=1$ are called **coprime**. To find $x$ and $y$ add two columns to the table of divisions, which say how every remainder is written with $a$ and $b$.

::: lettura Euclid there and back, for 43 and 17
{"w":420,"h":228,"items":[{"t":"line","p":[40,44,392,44],"c":"muted","w":1.4},{"t":"text","p":[92,30],"s":"remainder","c":"force","size":16,"parte":"r"},{"t":"text","p":[92,72],"s":"43","c":"force","size":19,"parte":"r"},{"t":"text","p":[92,106],"s":"17","c":"force","size":19,"parte":"r"},{"t":"text","p":[92,140],"s":"9","c":"force","size":19,"parte":"r"},{"t":"text","p":[92,174],"s":"8","c":"force","size":19,"parte":"r"},{"t":"text","p":[92,208],"s":"1","c":"force","size":19,"parte":"r"},{"t":"text","p":[178,30],"s":"q","c":"muted","size":16},{"t":"text","p":[178,72],"s":"","c":"muted","size":19},{"t":"text","p":[178,106],"s":"2","c":"muted","size":19},{"t":"text","p":[178,140],"s":"1","c":"muted","size":19},{"t":"text","p":[178,174],"s":"1","c":"muted","size":19},{"t":"text","p":[178,208],"s":"8","c":"muted","size":19},{"t":"text","p":[258,30],"s":"x · 43","c":"force2","size":16,"parte":"x"},{"t":"text","p":[258,72],"s":"1","c":"force2","size":19,"parte":"x"},{"t":"text","p":[258,106],"s":"0","c":"force2","size":19,"parte":"x"},{"t":"text","p":[258,140],"s":"1","c":"force2","size":19,"parte":"x"},{"t":"text","p":[258,174],"s":"−1","c":"force2","size":19,"parte":"x"},{"t":"text","p":[258,208],"s":"2","c":"force2","size":19,"parte":"x"},{"t":"text","p":[344,30],"s":"y · 17","c":"force3","size":16,"parte":"y"},{"t":"text","p":[344,72],"s":"0","c":"force3","size":19,"parte":"y"},{"t":"text","p":[344,106],"s":"1","c":"force3","size":19,"parte":"y"},{"t":"text","p":[344,140],"s":"−2","c":"force3","size":19,"parte":"y"},{"t":"text","p":[344,174],"s":"3","c":"force3","size":19,"parte":"y"},{"t":"text","p":[344,208],"s":"−5","c":"force3","size":19,"parte":"y"},{"t":"poly","pts":[[44,184],[388,184],[388,218],[44,218]],"close":true,"c":"force4","w":2.2}]}
---
$$\parte{r}{1}=\parte{x}{2}\cdot43\;\parte{y}{-\,5}\cdot17\qquad\Longrightarrow\qquad 17\cdot\parte{y}{(-5)}\equiv1\pmod{43}$$

[r] $43,17,9,8,1$ : the remainders: each is the one two rows above minus $q$ times the one a row above
[x] $x$ : how many times $43$ enters: the same rule, applied to the column
[y] $y$ : how many times $17$ enters: the last row gives the inverse, $-5\equiv38$
:::

::: definizione Inverse modulo $n$
An **inverse** of $a$ modulo $n$ is a number $x$ with $ax\equiv1\pmod n$. It is written $a^{-1}$.
:::

::: legge Invertibility condition
$a$ has an inverse modulo $n$ if and only if $\gcd(a,n)=1$, and the inverse is unique modulo $n$. In that case from $ax\equiv ay$ follows $x\equiv y$, and $ax\equiv b$ has the single solution $x\equiv a^{-1}b$.
:::

When $\gcd(a,n)=d>1$ the equation $ax\equiv b\pmod n$ has two destinies. If $d$ does not divide $b$ there are zero solutions. If $d$ divides $b$, divide everything by $d$, modulus included, and find $d$ solutions modulo $n$. For example $6x\equiv4\pmod{10}$ becomes $3x\equiv2\pmod5$, with solution $x\equiv4$: modulo $10$ they are $4$ and $9$.

If $n=p$ is prime, all the numbers from $1$ to $p-1$ are invertible. In $\mathbb Z_p$ we can divide by any element other than zero, as among fractions. It is a **field**, and on it the methods of linear algebra hold. In $\mathbb Z_{12}$ we can divide only by $1,5,7,11$.

::: approfondimento Uniqueness of factorisation
That $60=2^2\cdot3\cdot5$ can be written in one way only seems evident, because we learnt it early. It is instead a theorem, and its proof passes through Bézout's identity. The point is this: if a prime $p$ divides a product $ab$, it divides $a$ or $b$. To understand that a reason is needed, a world where it is false is enough. Take only the even numbers, $2,4,6,8,\dots$, and call "prime" those out of reach of a product of two even numbers: $2,6,10,14,18,30,\dots$ Then $180=6\cdot30=10\cdot18$, two factorisations into different "primes". Among the even numbers $1$ is missing, Bézout is missing, and with them uniqueness. In the nineteenth century the discovery that uniqueness fails in certain number systems stopped some attempts to prove Fermat's last theorem, and led to the birth of modern algebra.
:::

## The proofs {#dimostrazione}

**The algorithm is correct.** If $a=qb+r$, whoever divides $b$ and $r$ divides $a$; whoever divides $a$ and $b$ divides $r=a-qb$. The two pairs have the same common divisors, hence the same maximum. The remainders are integers, decrease and are $\ge0$: we reach $0$, and $\gcd(d,0)=d$. $\square$

**Bézout.** By strong induction on the rows: the first two are $a=1a+0b$ and $b=0a+1b$. If two consecutive remainders are combinations of $a$ and $b$, so is the next, which is the first minus $q$ times the second. $\square$

**The inverse.** If $\gcd(a,n)=1$, from $ax+ny=1$ follows $ax\equiv1$. Conversely, if $ax\equiv1$ then $ax-kn=1$, and a common divisor of $a$ and $n$ divides $1$. $\square$

**A prime dividing a product.** Let $p\mid ab$ and suppose $p$ does not divide $a$. Then $\gcd(a,p)=1$, and $ax+py=1$. Multiplying by $b$: $abx+pby=b$, and $p$ divides both terms, hence $b$. $\square$

## Worked examples {#esempi}

::: esempio Extended Euclidean algorithm
Find $d=\gcd(240,46)$ and write it as a combination.

**The divisions.** $240=5\cdot46+10$; $46=4\cdot10+6$; $10=1\cdot6+4$; $6=1\cdot4+2$; $4=2\cdot2+0$. Hence $d=2$.

**The way back.** $2=6-4=6-(10-6)=2\cdot6-10=2(46-4\cdot10)-10=2\cdot46-9\cdot10$.

**The end.** $=2\cdot46-9(240-5\cdot46)=47\cdot46-9\cdot240$. Check: $2162-2160=2$.
:::

::: esempio Solution of a linear congruence
$17x\equiv10\pmod{43}$.

**The inverse.** From the reading, $17^{-1}\equiv38$. Check: $17\cdot38=646=15\cdot43+1$.

**The solution.** $x\equiv38\cdot10=380\equiv36$.

**The check.** $17\cdot36=612=14\cdot43+10$.
:::

::: esempio Amounts obtainable with two tokens
A machine accepts only tokens of $15$ and $21$, and gives change with the same tokens. Which amounts can be paid exactly?

**The divisor.** $\gcd(15,21)=3$: every amount is a multiple of $3$.

**All the multiples.** $3=3\cdot15-2\cdot21$: with three $15$ tokens and two $21$ tokens as change we pay $3$. By repeating, every multiple.

**Without change** the question is different, and is that of the stamps: small amounts may be missing.
:::

The program is the extended algorithm, with the table of the reading, and solves any linear congruence.

```python Extended Euclid
def euclid(a, b):
    r, x, y = (a, b), (1, 0), (0, 1)
    while r[1]:
        q = r[0] // r[1]
        r, x, y = ((s[1], s[0] - q * s[1]) for s in (r, x, y))
    return r[0], x[0], y[0]

def solve(a, b, n):
    """The solutions of a x = b (mod n)."""
    d, x, _ = euclid(a, n)
    if b % d:
        return []
    first = x * (b // d) % (n // d)
    return [first + k * (n // d) for k in range(d)]

print(euclid(240, 46), euclid(43, 17))
print(solve(17, 10, 43), solve(6, 4, 10), solve(6, 3, 10))
print([(a, pow(a, -1, 12)) for a in range(12) if euclid(a, 12)[0] == 1])
>>> uscita
(2, -9, 47) (1, 2, -5)
[36] [4, 9] []
[(1, 1), (5, 5), (7, 7), (11, 11)]
```

From Python $3.8$ on `pow(a, -1, n)` gives the inverse, and raises an error when it does not exist. Modulo $12$ every invertible element is its own inverse.

## Common mistakes {#errori}

::: errore Division without reducing the modulus
From $6x\equiv4\pmod{10}$ we pass to $3x\equiv2\pmod5$. Writing $3x\equiv2\pmod{10}$ loses the solution $x=9$.
:::

::: errore Inverse sought by factorisation
The greatest common divisor can also be found from the factorisations, and for large numbers it is a closed road: factoring is hard, Euclid is fast. Cryptography lives on this difference.
:::

::: errore Uniqueness attributed to the Bézout coefficients
$1=3\cdot5-2\cdot7$ and also $1=-4\cdot5+3\cdot7$. We can always add $7$ to the first coefficient and take $5$ from the second. What is unique is the inverse modulo $7$: $3\equiv-4$.
:::

## Exercises {#esercizi}

::: esercizio Greatest common divisor and coefficients [base]
With Euclid's algorithm find $\gcd(1071,462)$ and $\gcd(97,35)$.
>>> soluzione
**The first.** $1071=2\cdot462+147$; $462=3\cdot147+21$; $147=7\cdot21$: $21$.
---
**The second.** Remainders $27,8,3,2,1$: they are coprime.
:::

::: esercizio Inverses modulo seven and modulo eight [base]
Find the inverse of every non-zero element modulo $7$. Then solve $3x\equiv5\pmod7$.
>>> soluzione
**The table.** $1\to1$, $2\to4$, $3\to5$, $4\to2$, $5\to3$, $6\to6$.
---
**The equation.** $x\equiv5\cdot5=25\equiv4$. Check: $3\cdot4=12\equiv5$.
:::

::: esercizio Number of solutions of a congruence [medio]
How many solutions do these have, modulo the number indicated: $4x\equiv6\pmod{14}$; $4x\equiv5\pmod{14}$; $15x\equiv9\pmod{24}$?
>>> soluzione
**The first.** $d=2$ divides $6$: $2x\equiv3\pmod7$, $x\equiv5$. Two solutions, $5$ and $12$.
---
**The second.** The left-hand side is even and so is the modulus: none.
---
**The third.** $d=3$: $5x\equiv3\pmod8$, the inverse of $5$ is $5$, $x\equiv15\equiv7$. Three solutions: $7,15,23$.
:::

::: esercizio Diophantine equation with positive solutions [medio]
Oranges are sold in bags of $12$ and of $17$. A shop has ordered $200$ in all. How many bags of each type?
>>> soluzione
**The equation.** $12x+17y=200$. Modulo $12$: $5y\equiv200\equiv8$.
---
**The inverse.** $5\cdot5=25\equiv1$, hence $y\equiv40\equiv4\pmod{12}$.
---
**The bags.** $y=4$ gives $12x=132$, $x=11$. With $y=16$ the oranges would already be $272$: unique solution.
:::

::: esercizio Lamé's theorem [avanzato]
Prove that if Euclid, starting from $a>b$, makes $k$ divisions, then $b\ge F_{k+1}$, where $F_1=F_2=1$ are the Fibonacci numbers. What follows for the number of steps?
>>> soluzione
**Read the remainders from the bottom.** The last non-zero remainder is at least $1=F_2$. The one before it, which is a larger multiple of it, at least $2=F_3$.
---
**The step.** Every term is $q$ times the next one plus the one after that, with $q\ge1$: it is at least the sum of the two.
---
**The induction.** Climbing row by row we find $b\ge F_{k+1}$. $\square$
---
**The consequence.** $F_{k+1}\ge\varphi^{k-1}$, hence $k\le1+\log_\varphi b$: about $4.8$ times the digits of $b$. It is Lamé's theorem, from 1844.
:::

## Did you get it? {#domande}

::: domanda Invertible elements modulo $30$
Which of these numbers has an inverse modulo $30$?
( ) $9$ | It shares the factor $3$ with $30$.
(x) $7$ | $7\cdot13=91=3\cdot30+1$.
( ) $25$ | It shares the factor $5$.
:::

::: domanda Inverse from Bézout's identity
We know that $4\cdot25-9\cdot11=1$. What is the inverse of $11$ modulo $25$?
( ) $9$ | The sign matters: $11\cdot9=99\equiv-1$.
( ) $4$ | It is the coefficient of $25$, which vanishes modulo $25$.
(x) $16$ | $-9\equiv16$, and $11\cdot16=176=7\cdot25+1$.
:::

::: domanda Cancellation of a coprime factor
From $5x\equiv5y\pmod{12}$ can we conclude $x\equiv y\pmod{12}$?
(x) Yes, because $5$ and $12$ are coprime. | Multiply by the inverse of $5$, which is $5$.
( ) Yes, because $5$ is a prime number. | With $n=10$ the $5$ is still prime and cancelling fails.
( ) No, never with congruences. | It depends on the common divisor of $5$ and the modulus.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Euclid: divide, keep the remainder, repeat. The last non-zero remainder is the greatest common divisor.
- Going back: $ax+by=\gcd(a,b)$.
- $a$ can be inverted modulo $n$ if and only if $a$ and $n$ are coprime.
- $ax\equiv b\pmod n$ has $d$ solutions if $d=\gcd(a,n)$ divides $b$, otherwise none.
:::

**Before this lesson**: [Arithmetic of residue classes](unit:aritmetica-modulare-1); for the algorithm as a program, [Recursion and induction](unit:ricorsione-2).

**After this lesson**: [Modular powers and the Chinese remainder theorem](unit:aritmetica-modulare-3).

**Further reading**: H. Davenport, *The Higher Arithmetic*, chapters 1 and 2; D. Knuth, *The Art of Computer Programming*, volume 2.
