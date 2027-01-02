---
unit: spazi-basi-e-dimensione-4
titolo: Polynomials, signals and codes
sottotitolo: The same idea of basis for curves, sounds and messages that correct themselves
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Correction of transmission errors
A distant probe sends a photograph as a long row of $0$s and $1$s. Along the way some digits flip. The probe cannot repeat, and yet on the ground the image arrives perfect. The same happens to a disc with a scratch and to a square code with a torn corner. How can an error be corrected without knowing the original?
:::

The trick is to use only a small part of the possible words. The allowed words form a subspace, chosen so that they are far from each other. A damaged word falls outside the subspace, and usually near a single element: that is the original. The notion of basis decides how much information is transmitted and with how much redundancy.

## The idea in words {#idea}

::: idea Choosing the basis that simplifies the question
Coordinates change with the basis, and every basis makes a different question easy. For a polynomial, the coefficients respond well to derivatives, the values at some points respond well to measurements. For a sound, the list of samples says what the wave is like instant by instant, the list of frequencies says which notes it contains. The object stays the same.
:::

An address works in the same way: street and number serve the postman, latitude and longitude serve the pilot. Neither is truer than the other, and whoever can translate uses the more suitable one each time.

The analogy has two limits.

- Between an address and geographic coordinates a map must be consulted. Between two bases the translation is a matrix product, the same for all the vectors.
- Addresses cannot be added. Coordinates can: the sum of two sounds has the sum of the coordinates as its coordinates.

## The guided experiment {#esperimento}

::: previsione Capability of the check digits
A message of four binary digits is lengthened to seven, by adding three check digits. How many seven-digit words are allowed, out of $128$ possible ones?
( ) $7$, one per position.
(x) $16$, one for each message.
( ) $64$, half of them.
( ) $125$, because three digits are taken.
>>> esito
The four digits of the message are chosen freely, in $2^4=16$ ways, and the other three follow from them. The allowed words form a space of dimension $4$ inside one of dimension $7$. The remaining $112$ words are as many alarm signals.
:::

::: laboratorio gauss
{"matrice":[[1,0,0,2],[1,1,1,3],[1,2,4,8]],"termini":true}
---
A curve $y=a+bx+cx^2$ must take the values $2$, $3$, $8$ at $x=0,1,2$. Each row is a measurement. Reduce and read the three coefficients: you are going from the basis of the values to that of the powers.
:::

The result is $a=2$, $b=-1$, $c=2$, that is $y=2-x+2x^2$: indeed $2-1+2=3$ and $2-2+8=8$. Three values have identified the parabola as well as three coefficients. By adding a fourth measurement the parabola can be **checked**: if at $x=3$ we read $17$ everything agrees, because $2-3+18=17$; if we read $15$, one of the four measurements is wrong. The redundancy that reveals errors is born here: more values than the dimension requires.

## The formalism {#formalismo}

**Polynomials and values.** Given $n+1$ points $x_0,\dots,x_n$ different from each other, the **Lagrange polynomials** are

$$\ell_i(x)=\prod_{j\neq i}\frac{x-x_j}{x_i-x_j},\qquad \ell_i(x_i)=1,\quad \ell_i(x_j)=0\ \text{for}\ j\neq i.$$

::: legge Lagrange basis
The polynomials $\ell_0,\dots,\ell_n$ are a basis of $\mathcal P_n$, and the coordinates of a polynomial $p$ with respect to it are its values: $p(x)=p(x_0)\ell_0(x)+\dots+p(x_n)\ell_n(x)$.
:::

For every group of $n+1$ points with different x-coordinates there is thus only one polynomial of degree at most $n$ that passes through them.

**Words of bits.** With only the numbers $0$ and $1$ and the rule $1+1=0$, the words of $n$ bits form a vector space $\mathbb{F}_2^n$ of dimension $n$. Addition compares two words position by position, and gives $1$ where they differ.

::: definizione Linear code
A **linear code** is a subspace $C$ of $\mathbb{F}_2^n$. Its dimension $k$ is the number of information bits. The **distance** of the code is the minimum number of positions in which two different words of $C$ differ. A **check matrix** $H$ is a matrix with $C=\operatorname{Ker}H$.
:::

In the **Hamming code** $(7,4)$ column $j$ of $H$ is the number $j$ written in base two.

::: lettura The syndrome points to the culprit
{"w":440,"h":212,"items":[{"t":"text","p":[20,40],"s":"position","size":13,"c":"muted","a":"start"},{"t":"text","p":[20,79],"s":"received","size":14,"c":"force2","a":"start","parte":"r"},{"t":"text","p":[20,134],"s":"columns of H","size":13,"c":"muted","a":"start"},{"t":"text","p":[128,40],"s":"1","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[111,56,34,34],"r":8,"c":"muted","parte":"r"},{"t":"text","p":[128,80],"s":"0","size":20,"c":"muted","parte":"r"},{"t":"text","p":[128,118],"s":"0","size":17,"c":"muted"},{"t":"text","p":[128,140],"s":"0","size":17,"c":"muted"},{"t":"text","p":[128,162],"s":"1","size":17,"c":"muted"},{"t":"text","p":[174,40],"s":"2","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[157,56,34,34],"r":8,"c":"force2","parte":"r"},{"t":"text","p":[174,80],"s":"1","size":20,"c":"force2","parte":"r"},{"t":"text","p":[174,118],"s":"0","size":17,"c":"ax"},{"t":"text","p":[174,140],"s":"1","size":17,"c":"ax"},{"t":"text","p":[174,162],"s":"0","size":17,"c":"ax"},{"t":"line","p":[160,168,188,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[220,40],"s":"3","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[203,56,34,34],"r":8,"c":"force2","parte":"r"},{"t":"text","p":[220,80],"s":"1","size":20,"c":"force2","parte":"r"},{"t":"text","p":[220,118],"s":"0","size":17,"c":"ax"},{"t":"text","p":[220,140],"s":"1","size":17,"c":"ax"},{"t":"text","p":[220,162],"s":"1","size":17,"c":"ax"},{"t":"line","p":[206,168,234,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[266,40],"s":"4","size":14,"c":"force3","parte":"c"},{"t":"rect","vuoto":true,"p":[249,56,34,34],"r":8,"c":"muted","parte":"r"},{"t":"text","p":[266,80],"s":"0","size":20,"c":"muted","parte":"r"},{"t":"text","p":[266,118],"s":"1","size":17,"c":"force3","parte":"c"},{"t":"text","p":[266,140],"s":"0","size":17,"c":"force3","parte":"c"},{"t":"text","p":[266,162],"s":"0","size":17,"c":"force3","parte":"c"},{"t":"text","p":[312,40],"s":"5","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[295,56,34,34],"r":8,"c":"force","parte":"r"},{"t":"text","p":[312,80],"s":"1","size":20,"c":"force","parte":"r"},{"t":"text","p":[312,118],"s":"1","size":17,"c":"ax"},{"t":"text","p":[312,140],"s":"0","size":17,"c":"ax"},{"t":"text","p":[312,162],"s":"1","size":17,"c":"ax"},{"t":"line","p":[298,168,326,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[358,40],"s":"6","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[341,56,34,34],"r":8,"c":"force2","parte":"r"},{"t":"text","p":[358,80],"s":"1","size":20,"c":"force2","parte":"r"},{"t":"text","p":[358,118],"s":"1","size":17,"c":"ax"},{"t":"text","p":[358,140],"s":"1","size":17,"c":"ax"},{"t":"text","p":[358,162],"s":"0","size":17,"c":"ax"},{"t":"line","p":[344,168,372,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[404,40],"s":"7","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[387,56,34,34],"r":8,"c":"force2","parte":"r"},{"t":"text","p":[404,80],"s":"1","size":20,"c":"force2","parte":"r"},{"t":"text","p":[404,118],"s":"1","size":17,"c":"ax"},{"t":"text","p":[404,140],"s":"1","size":17,"c":"ax"},{"t":"text","p":[404,162],"s":"1","size":17,"c":"ax"},{"t":"line","p":[390,168,418,168],"c":"accent","w":2.4,"parte":"s"},{"t":"text","p":[232,196],"s":"sum of the underlined columns:  1 0 1  = 5","size":16,"c":"accent","parte":"s"}]}
---
$$H=\begin{pmatrix}0&0&0&\parte{c}{1}&1&1&1\\0&1&1&\parte{c}{0}&0&1&1\\1&0&1&\parte{c}{0}&1&0&1\end{pmatrix},\qquad \parte{s}{\vect{s}}=H\,\parte{r}{\vect{r}}$$

[r] $\vect{r}$ : the received word: seven bits, perhaps one of them wrong
[s] $\vect{s}$ : the **syndrome**: three bits, all zero if the word is allowed
[c] $4=100_2$ : the fourth column: if the fourth bit flips, the syndrome is $100$, that is $4$
:::

::: legge Distance and correction capability
A code with distance $d$ recognises up to $d-1$ errors and corrects up to $\lfloor (d-1)/2\rfloor$. The Hamming code $(7,4)$ has distance $3$: it corrects any single error.
:::

| Space | Basis convenient for… | Another basis convenient for… |
|---|---|---|
| $\mathcal P_n$ | differentiating: $1,x,\dots,x^n$ | measuring: $\ell_0,\dots,\ell_n$ |
| signals of $n$ samples | seeing the wave: one sample at a time | hearing the notes: waves of different frequency |
| $\mathbb{F}_2^n$ | reading the bits: $\vect{e}_1,\dots,\vect{e}_n$ | encoding: a basis of $C$, completed |

::: approfondimento Secret sharing
The basis of the values allows a useful game. A numerical secret $s$ becomes the constant term of a polynomial of degree $2$ whose other coefficients are chosen at random, and five people each receive a value: $p(1),p(2),\dots,p(5)$. Any three people have enough coordinates to reconstruct $p$, and hence $s=p(0)$. Two alone remain in complete uncertainty: for every guess about $s$ there is a parabola passing through their two points. It is Shamir's scheme, of 1979, and in practice it is used with the remainders of a division, so that every value is truly equally likely.
:::

## The proofs {#dimostrazione}

**The Lagrange polynomials are a basis.** There are $n+1$ of them, as many as the dimension of $\mathcal P_n$: independence is enough. If $c_0\ell_0(x)+\dots+c_n\ell_n(x)=0$ for every $x$, we substitute $x=x_i$: all the terms vanish except the $i$-th, and what remains is $c_i=0$. If now $p=c_0\ell_0+\dots+c_n\ell_n$, the same substitution gives $p(x_i)=c_i$. $\square$

**The distance of the Hamming code is $3$.** The sum of two words of $C$ lies in $C$, and has a $1$ where the two differ. The distance is therefore the minimum number of $1$s in a non-zero word of $C$. A word with a single $1$ in position $j$ would have $H\vect{r}$ equal to column $j$, which is not zero. One with two $1$s, in positions $i$ and $j$, would give the sum of columns $i$ and $j$, different from zero because the columns are all different. With three $1$s it is possible: columns $1$, $2$, $3$ are $001$, $010$, $011$, and their sum is zero. $\square$

**The correction of an error.** If $\vect{c}\in C$ is transmitted and bit $j$ flips, we receive $\vect{r}=\vect{c}+\vect{e}_j$. Then $H\vect{r}=H\vect{c}+H\vect{e}_j=H\vect{e}_j$, column $j$: read in base two, it is precisely the number $j$. $\square$

## Worked examples {#esempi}

::: esempio Lagrange interpolation
Write the polynomial that takes the values $2$, $3$, $8$ at $x=0,1,2$ without solving systems.

**The basis.** $\ell_0=\tfrac{(x-1)(x-2)}{2}$, $\ell_1=-x(x-2)$, $\ell_2=\tfrac{x(x-1)}{2}$.

**The combination.** $2\ell_0+3\ell_1+8\ell_2=(x^2-3x+2)-(3x^2-6x)+(4x^2-4x)=2x^2-x+2$.

**The reading.** It is the same parabola found in the laboratory. There we solved a system, here the values are already the coordinates, and the work lies in building the basis.
:::

::: esempio Syndrome decoding
We receive $\vect{r}=0110111$. Is there an error? Where?

**The syndrome.** The $1$s are in positions $2,3,5,6,7$. We add the corresponding columns: $010+011+101+110+111$. For the first digit $0+0+1+1+1=1$; for the second $1+1+0+1+1=0$; for the third $0+1+1+0+1=1$.

**The culprit.** $\vect{s}=101$, that is $5$. We flip the fifth bit: $0110011$.

**The check.** Now the $1$s are in $2,3,6,7$: $010+011+110+111=000$. The word is allowed.
:::

::: esempio Decomposition of a four-sample signal
Four samples of a signal: $(5,1,5,1)$. The waves $\vect{w}_0=(1,1,1,1)$ and $\vect{w}_2=(1,-1,1,-1)$ are the constant note and the fastest possible one. How is the signal written?

**The coordinates.** $a+b=5$ and $a-b=1$: $a=3$, $b=2$. Hence $(5,1,5,1)=3\vect{w}_0+2\vect{w}_2$.

**The gain.** Four numbers have become two, and their meaning is clear: a mean level of $3$ and an oscillation of amplitude $2$. The formats that compress music and images look for bases in which most of the coordinates are almost zero.
:::

```python A code that corrects itself
from itertools import product

def syndrome(r):
    s = 0
    for position, bit in enumerate(r, 1):
        if bit:
            s ^= position          # bitwise sum of the columns of H
    return s

code = [w for w in product((0, 1), repeat=7) if syndrome(w) == 0]
distance = min(sum(a != b for a, b in zip(u, v)) for u in code for v in code if u != v)
print(len(code), distance)

corrected = 0
for w in code:
    for j in range(7):                      # flip one bit at a time
        r = list(w)
        r[j] ^= 1
        r[syndrome(r) - 1] ^= 1
        corrected += tuple(r) == w
print(corrected, "out of", 7 * len(code))
>>> uscita
16 3
112 out of 112
```

## Common mistakes {#errori}

::: errore Extrapolation of an interpolating polynomial
A polynomial always passes through $n+1$ points, and between one point and the next it may oscillate a great deal, especially when the degree is high. Passing through the data is a different matter from describing the phenomenon that produced them.
:::

::: errore Errors beyond the capability of the code
With two flipped bits the syndrome of the Hamming code points to a third, innocent bit, and the correction makes the word worse. This is why a parity bit is often added, which distinguishes one error from two.
:::

::: errore Ordinary arithmetic applied to bits
In $\mathbb{F}_2$ we have $1+1=0$, so every word is its own opposite, and subtracting is the same as adding. Two different non-zero vectors are always independent, because the only multiples of $\vect{v}$ are $\vect{0}$ and $\vect{v}$.
:::

## Exercises {#esercizi}

::: esercizio Line by Lagrange polynomials [base]
Write the line through $(1,4)$ and $(3,10)$ with the Lagrange polynomials.
>>> soluzione
**The basis.** $\ell_0=\tfrac{x-3}{1-3}=\tfrac{3-x}{2}$ and $\ell_1=\tfrac{x-1}{2}$.
---
**The combination.** $4\ell_0+10\ell_1=6-2x+5x-5=3x+1$.
:::

::: esercizio Correction of a received word [base]
With the Hamming code $(7,4)$ we receive $1010101$. Is it allowed? And $1010100$?
>>> soluzione
**The first.** The $1$s are in $1,3,5,7$: $001+011+101+111=000$. It is allowed.
---
**The second.** Positions $1,3,5$: $001+011+101=111$, that is $7$. The error is in the last bit, and correcting it we return to the first word.
:::

::: esercizio Decomposition of a three-sample signal [medio]
Write $(4,1,1)$ in the basis $(1,1,1)$, $(1,-1,0)$, $(1,1,-2)$.
>>> soluzione
**The system.** $a+b+c=4$, $a-b+c=1$, $a-2c=1$.
---
**The unknowns.** From the first two $2b=3$, so $b=\tfrac32$ and $a+c=\tfrac52$. With the third $3c=\tfrac32$, that is $c=\tfrac12$ and $a=2$.
---
**The reading.** $a=2$ is the mean of the three samples; the other two coefficients describe the differences.
:::

::: esercizio Encoding in the Hamming code [medio]
In the Hamming code positions $3,5,6,7$ carry the message and positions $1,2,4$ the check. Encode $1011$.
>>> soluzione
**The bits of the message.** Position $3$: $1$; position $5$: $0$; position $6$: $1$; position $7$: $1$.
---
**The sum of the columns.** $011+110+111=010$.
---
**The check bits.** We need columns that bring it back to zero: $010$ is column $2$. So bit $2$ equals $1$, bits $1$ and $4$ equal $0$.
---
**The word.** $0110011$, the same as in the example.
:::

::: esercizio Perfection of the Hamming code [avanzato]
Show that every seven-bit word is allowed or lies at distance exactly one from a single allowed word.
>>> soluzione
**The spheres.** To each allowed word we associate itself and the seven words that differ from it in one bit: eight in all.
---
**They are separate.** If a word were in two spheres, the two centres would be at distance at most $2$, against distance $3$.
---
**They fill everything.** $16\cdot 8=128=2^7$: the spheres cover every word, without overlapping. Such a code is called **perfect**.
:::

## Did you get it? {#domande}

::: domanda Coordinates and check of a linear model
A quantity that should be described by a line is measured at four points. How many of the measurements are superfluous, if all are exact?
( ) None, because every measurement adds information. | Two values already identify the line; the others can be predicted.
( ) Three. | With a single value the slope remains unknown.
(x) Two, and they serve as a check. | $\mathcal P_1$ has dimension $2$. The extra measurements reveal an error.
:::

::: domanda Interpretation of a zero syndrome
The syndrome of a received word is $000$. What can we conclude?
( ) That no bit has changed during the journey. | Three errors in positions $1,2,3$ have zero syndrome and go unnoticed.
(x) That the word belongs to the code. | The syndrome checks membership of the subspace, and with few errors the conclusion “it is the right one” is very likely.
( ) That the word is $0000000$. | All $16$ allowed words have zero syndrome.
:::

::: domanda Choice of the basis for a signal
A signal is the sum of two pure notes. In which basis does it have the fewest non-zero coordinates?
( ) In the basis of the samples. | A wave is non-zero at almost all instants, so almost all the coordinates are.
(x) In the basis of waves of different frequency. | The coordinates of the two notes are enough.
( ) In all of them equally, because the dimension is the same. | The dimension is the same for all bases, the number of zero coordinates is not.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Through $n+1$ points with different x-coordinates passes a single polynomial of degree at most $n$, and the values are its coordinates.
- Changing basis means changing question: powers or values, samples or frequencies.
- A linear code is a subspace; the extra dimensions are the redundancy.
- The syndrome $H\vect{r}$ is zero on the allowed words, and in the Hamming code it points to the wrong bit.
- More values than necessary make it possible to discover errors.
:::

**Before this lesson**: [Construction and change of basis](unit:spazi-basi-e-dimensione-3).

**After this lesson**: [Linear maps and matrices](unit:applicazioni-lineari-1); [The Steane code and stabilizers](unit:correzione-degli-errori-3), where the same code protects a qubit.

**Further reading**: R. W. Hamming, “Error Detecting and Error Correcting Codes”, *Bell System Technical Journal*, 1950; D. MacKay, *Information Theory, Inference, and Learning Algorithms*, the first chapter.
