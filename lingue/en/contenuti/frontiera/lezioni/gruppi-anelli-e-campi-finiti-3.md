---
unit: gruppi-anelli-e-campi-finiti-3
titolo: Construction of a finite field
sottotitolo: Polynomials in place of numbers, an irreducible polynomial in place of a prime: this is how any byte can be divided by another
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Arithmetic on bytes
A byte has $256$ values. To encrypt and to correct errors we would like to add, multiply and **divide** bytes, always obtaining a byte. With remainders modulo $256$ division fails: every even number has no inverse. And $256$ is far from being prime. Can it be done in another way?
:::

Yes, by changing the meaning of the product. Bytes are read as polynomials with coefficients $0$ and $1$, multiplied as polynomials, and we keep the remainder of the division by a well-chosen polynomial. A field with $256$ elements is born, in which every non-zero byte has an inverse. It is used by the encryption that protects communications and by the codes that allow a scratched disk to be read. The construction can be understood already with four or eight elements.

## The idea in words {#idea}

::: idea Adding a number that is missing
Among the real numbers $x^2=-1$ has no solutions. Invent a symbol $i$, decide that $i^2=-1$, and the complex numbers are born. With a field of only two elements we do the same: $x^2=x+1$ has no solutions in $\{0,1\}$, add a symbol that satisfies it, and calculate replacing $x^2$ by $x+1$ every time it appears.
:::

Whoever counts on fingers has ten symbols and the rule "ten units make a ten". Here the symbols are two, and the rule says what to do when the exponent becomes too large: carry back, adding what the chosen polynomial prescribes.

The analogy has two limits.

- In numeration the carry goes to the left. Here the reduction moves terms to the right, and the coefficients are added modulo $2$, without carries.
- The number $i$ can be drawn in the plane. For the new symbol there is no picture, and its rule of calculation remains, which is all that is needed.

## The guided experiment {#esperimento}

::: previsione Possible orders of a finite field
For which of these numbers is there a field with that number of elements: $4$, $6$, $8$, $9$, $10$?
( ) For none: they must be prime.
(x) For $4$, $8$ and $9$.
( ) For all of them.
( ) For $4$ and $8$ only.
>>> esito
There is a field with $q$ elements if and only if $q$ is a power of a prime number: $4=2^2$, $8=2^3$, $9=3^2$. With $6$ and with $10$ it is impossible, whatever table is invented. It is one of the sharpest results of algebra.
:::

::: laboratorio gruppi
{"vista":"tabella","struttura":"F4*","scelto":1,"scelte":[{"nome":"field of 4, product without zero","struttura":"F4*","scelto":1},{"nome":"field of 4, sum","struttura":"F4+","scelto":2},{"nome":"field of 8, sum","struttura":"F8+","scelto":5,"classi":true},{"nome":"field of 8, product without zero","struttura":"F8*","scelto":1},{"nome":"remainders by 8, product","struttura":"Z8.","scelto":2}]}
---
The words of digits are the coefficients: $101$ stands for $x^2+1$. Compare the product table in the field of $8$ with that of the remainders by $8$: in which does every row contain all the elements? In the sum, what is obtained by adding an element to itself?
:::

The sum is the operation $\oplus$ digit by digit: every element is its own opposite, and subtracting equals adding. The product, without zero, is a cyclic group: repeating $x$ we go through all seven elements, $x,x^2,x+1,x^2+x,x^2+x+1,x^2+1,1$. In the remainders by $8$, on the other hand, $2$ multiplied by all the numbers gives only four values.

## The formalism {#formalismo}

Let $p$ be prime. The polynomials with coefficients in $\mathbb Z_p$ are added, multiplied and divided with remainder, like the integers. The role of the prime numbers passes to the polynomials that resist factoring.

::: definizione Irreducible polynomial
A polynomial of degree $k\ge1$ is **irreducible** over $\mathbb Z_p$ if it is impossible to write it as a product of two polynomials of degree less than $k$, with coefficients in $\mathbb Z_p$.
:::

::: legge Field with $p^k$ elements
Let $f$ be irreducible of degree $k$ over $\mathbb Z_p$. The polynomials of degree less than $k$, with sum and product calculated modulo $f$, form a field with $p^k$ elements, denoted $\mathbb F_{p^k}$. For every prime power such a field exists, and there is only one up to names. Its multiplicative group is cyclic.
:::

For degrees $2$ and $3$ checking irreducibility is easy: it is enough that the polynomial have no roots, because a factorisation would have a first-degree factor. Over $\mathbb Z_2$ try $x=0$ and $x=1$. From the fourth degree the test is insufficient: $x^4+x^2+1=(x^2+x+1)^2$ has no roots, and it factors.

::: lettura A product in the field of eight elements
{"w":420,"h":256,"items":[{"t":"text","p":[268,32],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[234,32],"s":"0","c":"force","size":19,"parte":"a"},{"t":"text","p":[200,32],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[302,32],"s":"x² + 1","c":"force","size":15,"a":"start","parte":"a"},{"t":"text","p":[268,56],"s":"0","c":"force2","size":19,"parte":"b"},{"t":"text","p":[234,56],"s":"1","c":"force2","size":19,"parte":"b"},{"t":"text","p":[200,56],"s":"1","c":"force2","size":19,"parte":"b"},{"t":"text","p":[302,56],"s":"x² + x","c":"force2","size":15,"a":"start","parte":"b"},{"t":"line","p":[114,64,286,64],"c":"muted","w":1.4},{"t":"text","p":[234,94],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[200,94],"s":"0","c":"force","size":19,"parte":"a"},{"t":"text","p":[166,94],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[302,94],"s":"copy · x","c":"force","size":15,"a":"start","parte":"a"},{"t":"text","p":[200,118],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[166,118],"s":"0","c":"force","size":19,"parte":"a"},{"t":"text","p":[132,118],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[302,118],"s":"copy · x²","c":"force","size":15,"a":"start","parte":"a"},{"t":"line","p":[114,126,286,126],"c":"muted","w":1.4},{"t":"text","p":[268,156],"s":"0","c":"ax","size":19,"parte":"g"},{"t":"text","p":[234,156],"s":"1","c":"ax","size":19,"parte":"g"},{"t":"text","p":[200,156],"s":"1","c":"ax","size":19,"parte":"g"},{"t":"text","p":[166,156],"s":"1","c":"ax","size":19,"parte":"g"},{"t":"text","p":[132,156],"s":"1","c":"ax","size":19,"parte":"g"},{"t":"text","p":[302,156],"s":"sum","c":"ax","size":15,"a":"start","parte":"g"},{"t":"text","p":[234,180],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[200,180],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[166,180],"s":"0","c":"force4","size":19,"parte":"f"},{"t":"text","p":[132,180],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[302,180],"s":"reduce","c":"force4","size":15,"a":"start","parte":"f"},{"t":"text","p":[268,204],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[234,204],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[200,204],"s":"0","c":"force4","size":19,"parte":"f"},{"t":"text","p":[166,204],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[302,204],"s":"reduce","c":"force4","size":15,"a":"start","parte":"f"},{"t":"line","p":[114,212,286,212],"c":"muted","w":1.4},{"t":"text","p":[268,242],"s":"1","c":"force3","size":19,"parte":"r"},{"t":"text","p":[234,242],"s":"1","c":"force3","size":19,"parte":"r"},{"t":"text","p":[200,242],"s":"0","c":"force3","size":19,"parte":"r"},{"t":"text","p":[302,242],"s":"x + 1","c":"force3","size":15,"a":"start","parte":"r"}]}
---
$$\parte{a}{(x^2+1)}\cdot\parte{b}{(x^2+x)}=\parte{g}{x^4+x^3+x^2+x}\;\xrightarrow{\;\parte{f}{x^3=x+1}\;}\;\parte{r}{x+1}$$

[a] $101$ : the first factor, copied once for every $1$ of the second
[b] $110$ : the second factor: it says by how many places to shift the copies
[g] $11110$ : the sum of the copies, digit by digit without carries: it has degree $4$, too high
[f] $1011$ : the polynomial $x^3+x+1$: it is added, shifted, until the degree drops below $3$
[r] $011$ : the remainder, that is the product in the field
:::

| Operation | With polynomials | With words of bits |
|---|---|---|
| sum and difference | coefficients modulo $2$ | `a ^ b` |
| multiplying by $x$ | all degrees go up by one, then reduce | `a << 1`, then `^ f` if needed |
| product | sum of shifted copies | a loop over the bits of `b` |
| inverse | Euclid's algorithm among polynomials | or $a^{q-2}$ |

The last row uses Lagrange's theorem: the multiplicative group has $q-1$ elements, hence $a^{q-1}=1$ and $a\cdot a^{q-2}=1$.

When $x$ generates the whole group, the polynomial is called **primitive**, and the field can be written as a list of powers. Multiplying becomes adding exponents modulo $q-1$, and a table of logarithms replaces the loop over the bits. With $x^3+x+1$ this happens; with $x^4+x^3+x^2+x+1$, which is irreducible too, it does not: $x$ returns to $1$ after only $5$ steps, and a generator must be looked for elsewhere, for example $x+1$.

::: approfondimento Finite fields in the AES standard
The AES standard, adopted in 2001 after a public competition won by the Belgians Joan Daemen and Vincent Rijmen, protects a good part of the traffic on the Internet and of disks. It works on bytes, and treats them as elements of $\mathbb F_{256}$, built with the polynomial $x^8+x^4+x^3+x+1$. One of its steps replaces every byte with its inverse in the field, then shuffles it with a simple transformation. Inversion is the ingredient that makes life hard for the attacker: with respect to digit-by-digit sums it behaves in the most irregular way possible, and this can be proved. Another step multiplies groups of four bytes by a matrix with coefficients in the field. The matrix is chosen so that changing one byte in the input changes all four in the output. A theory born to understand equations has ended up inside every telephone.
:::

## The proofs {#dimostrazione}

**Every non-zero element has an inverse.** Let $a\neq0$ of degree less than $k$. A common divisor of $a$ and $f$ has degree less than $k$, and $f$ is irreducible: it is a constant. Euclid's algorithm, which holds for polynomials because the degree of the remainder falls at every division, gives $u,v$ with $ua+vf=1$. Modulo $f$ this reads $ua=1$. $\square$

**The number of elements is a prime power.** Let $F$ be a finite field. Adding $1$ to itself we return to $0$ after $p$ steps, and $p$ is prime, because from $p=ab$ would follow a zero product of non-zero elements. $F$ then contains $\mathbb Z_p$, and is a vector space over it. If its dimension is $k$, every element is written in exactly one way with $k$ coordinates in $\mathbb Z_p$: the elements are $p^k$. $\square$

## Worked examples {#esempi}

::: esempio Construction of $\mathbb F_4$
Build $\mathbb F_4$ and its product table.

**The polynomial.** $x^2+x+1$ at $0$ and at $1$ is $1$: no roots, hence irreducible. It is the only one of second degree.

**The elements.** $0,1,x,x+1$, with $x^2=x+1$.

**The products.** $x\cdot x=x+1$; $x(x+1)=x^2+x=1$; $(x+1)^2=x^2+1=x$. The two new elements are inverses of each other.
:::

::: esempio Inverse by Euclid's algorithm
Find the inverse of $x^2+x$ in $\mathbb F_8$, with $f=x^3+x+1$.

**The division.** $x^3+x+1=(x+1)(x^2+x)+1$. Check: $(x+1)(x^2+x)=x^3+2x^2+x=x^3+x$.

**The reading.** Modulo $f$ the left-hand side is $0$, hence $(x+1)(x^2+x)=1$, because $-1=1$.

**The result.** The inverse is $x+1$: in bits, $110\cdot011=001$.
:::

::: esempio Construction of a field of nine elements
Over $\mathbb Z_3$, is $x^2+1$ irreducible? What is $(x+1)(2x+1)$?

**The roots.** $0^2+1=1$, $1+1=2$, $4+1=5\equiv2$: none. It is irreducible, and in $\mathbb F_9$ we have $x^2=-1=2$.

**The product.** $2x^2+x+2x+1=2x^2+3x+1=2\cdot2+0+1=5\equiv2$.

**A parallel.** They are the complex numbers with real and imaginary parts in $\{0,1,2\}$.
:::

The program multiplies in any field of characteristic two, lists the powers of $x$, and reproduces an example from the AES standard.

```python Multiplying bytes
def times(a, b, f):
    """Product modulo the polynomial f, written in bits."""
    degree, r = f.bit_length() - 1, 0
    while b:
        if b & 1:
            r ^= a
        a, b = a << 1, b >> 1
        if a >> degree:
            a ^= f
    return r

def cycle(a, f):
    x, list_ = a, [a]
    while x != 1:
        x = times(x, a, f)
        list_.append(x)
    return list_

F8, F16, AES = 0b1011, 0b11111, 0b100011011
print(*(f"{v:03b}" for v in cycle(2, F8)))
print(f"{times(0b101, 0b110, F8):03b}", len(cycle(2, F16)), len(cycle(3, F16)))
print(hex(times(0x57, 0x83, AES)), len(cycle(3, AES)))
print(all(any(times(a, b, AES) == 1 for b in range(256)) for a in range(1, 256)))
>>> uscita
010 100 011 110 111 101 001
011 5 15
0xc1 255
True
```

The last line confirms that every non-zero byte has an inverse. The generator usually used for $\mathbb F_{256}$ is $3$, that is $x+1$: it goes through all $255$ elements.

## Common mistakes {#errori}

::: errore $\mathbb F_8$ identified with $\mathbb Z_8$
They have the same number of elements. In $\mathbb Z_8$ the sum $1+1$ is $2$ and $2\cdot4=0$; in $\mathbb F_8$ $1+1=0$ and no product of non-zero elements vanishes.
:::

::: errore Addition with carry
$011\oplus001=010$, and integer addition would give $100$. In fields of characteristic two every digit works alone.
:::

::: errore Reducible modulus
Modulo $x^2+1=(x+1)^2$ we have $(x+1)^2=0$: it is the analogue of a composite modulus, and $x+1$ has no inverse.
:::

## Exercises {#esercizi}

::: esercizio Operations in $\mathbb F_8$ [base]
In $\mathbb F_8$ with $x^3=x+1$ calculate $110+011$, $010\cdot100$ and $111\cdot010$.
>>> soluzione
**The sum.** Digit by digit: $101$.
---
**The first product.** $x\cdot x^2=x^3=x+1$: $011$.
---
**The second.** $x(x^2+x+1)=x^3+x^2+x=x^2+1$: $101$.
:::

::: esercizio Irreducibility test [base]
Over $\mathbb Z_2$: $x^2+1$, $x^3+x^2+1$, $x^3+1$. Over $\mathbb Z_3$: $x^2+x+2$.
>>> soluzione
**$x^2+1$.** At $1$ it is $0$: it factors, $(x+1)^2$.
---
**$x^3+x^2+1$.** It is $1$ at $0$ and at $1$: irreducible, of degree $3$.
---
**$x^3+1$.** At $1$ it is $0$: $(x+1)(x^2+x+1)$.
---
**Over $\mathbb Z_3$.** At $0,1,2$ it is $2,4\equiv1,8\equiv2$: irreducible.
:::

::: esercizio Logarithms in a finite field [medio]
In $\mathbb F_8$ write the powers of $x$ from $x^0$ to $x^6$, and use them to calculate $110\cdot111$ and the inverse of $111$.
>>> soluzione
**The powers.** $001,010,100,011,110,111,101$.
---
**The product.** $110=x^4$, $111=x^5$: $x^9=x^2$, because $x^7=1$. Result $100$.
---
**The inverse.** $x^{-5}=x^2=100$. Check: $x^5\cdot x^2=x^7=1$.
:::

::: esercizio Frobenius automorphism [medio]
Prove that in $\mathbb F_{2^k}$ we have $(a+b)^2=a^2+b^2$, and that every element has one and only one square root. Find that of $011$ in $\mathbb F_8$.
>>> soluzione
**The square.** The mixed term is $2ab=ab+ab=0$. $\square$
---
**Only one.** If $a^2=b^2$, then $(a+b)^2=0$, hence $a+b=0$ and $a=b$. Squaring is injective on a finite set, therefore bijective. $\square$
---
**The case.** $011=x^3=x^{10}=(x^5)^2$: the root is $111$.
:::

::: esercizio Number of irreducible polynomials [avanzato]
Count the irreducible polynomials of degree $2$ over $\mathbb Z_p$ with leading coefficient $1$. Check the formula for $p=2$ and $p=3$.
>>> soluzione
**All.** $x^2+bx+c$: $p^2$ polynomials.
---
**Those that factor.** They are the products $(x-r)(x-s)$, where the order is irrelevant and repetition allowed: $\binom{p+1}2=\tfrac{p(p+1)}2$.
---
**The difference.** $p^2-\tfrac{p(p+1)}2=\tfrac{p(p-1)}2$. $\square$
---
**The check.** For $p=2$ there is one, $x^2+x+1$. For $p=3$ three: $x^2+1$, $x^2+x+2$, $x^2+2x+2$. The number is always greater than zero, hence $\mathbb F_{p^2}$ exists for every prime.
:::

## Did you get it? {#domande}

::: domanda Existence of a field with $12$ elements
Is there a field with $12$ elements?
( ) Yes, $\mathbb Z_{12}$. | In $\mathbb Z_{12}$ $3\cdot4=0$: it is only a ring.
( ) Yes, by choosing a polynomial well. | The polynomials of degree less than $k$ over $\mathbb Z_p$ are $p^k$, and $12$ is of another form.
(x) No, $12$ is not a power of a prime. | A finite field is a vector space over $\mathbb Z_p$.
:::

::: domanda Characteristic two
In $\mathbb F_{256}$ what is $a+a$, for any byte $a$?
(x) $0$ | The coefficients are added modulo $2$.
( ) $2a$, which is another byte | In this field $2=0$.
( ) It depends on $a$ | The digit-by-digit sum of two equal words is always zero.
:::

::: domanda Need for irreducibility
Why must the polynomial $f$ be irreducible?
( ) To have the right number of elements. | The number depends only on the degree.
(x) To give an inverse to every non-zero element. | If $f=gh$, in the quotient $g\cdot h=0$.
( ) To make the product commutative. | It is so for any $f$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A field with $q$ elements exists if and only if $q=p^k$, with $p$ prime.
- It is built with the polynomials of degree less than $k$, reduced modulo an irreducible one.
- In $\mathbb F_{2^k}$ adding is $\oplus$, and multiplying by $x$ is shifting the bits and reducing.
- The multiplicative group is cyclic: a generator turns products into sums of exponents.
:::

**Before this lesson**: [Groups, rings, fields](unit:gruppi-anelli-e-campi-finiti-2).

**After this lesson**: [Reed-Solomon codes and key exchange](unit:gruppi-anelli-e-campi-finiti-4).

**Further reading**: R. Lidl and H. Niederreiter, *Introduction to Finite Fields and their Applications*; J. Daemen and V. Rijmen, *The Design of Rijndael*.
