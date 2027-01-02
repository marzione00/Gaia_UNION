---
unit: rappresentazione-dellinformazione-3
titolo: Floating-point numbers
sottotitolo: How to write a number with a fractional part in a few boxes, and which numbers are left out
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Wide range in eight bits
A light sensor must send every measurement in a single byte. The measurements go from $0.01$, almost dark, to $200$, full sun. With steps of $1$ the small values all become zero. With steps of $0.01$ a byte reaches $2.55$, and the sun is off the scale. Can everything be written in eight boxes with a reasonable error **for every** measurement?
:::

The right question is what "reasonable" means. An error of $1$ on $200$ is a trifle, an error of $1$ on $0.01$ is a disaster. What counts is the error in proportion. Those who measure have known it for centuries, and write $6.02\cdot10^{23}$ and $9.11\cdot10^{-31}$ with the same three digits.

## The idea in words {#idea}

::: idea A few digits and an address
The boxes are divided into two groups. One says **where** the point is, that is in which band the number falls: between $1$ and $2$, between $2$ and $4$, between $4$ and $8$. The other says **which point** of the band, dividing it into equal parts. The bands double, the parts are always the same in number, and so the error in proportion stays constant.
:::

On a piano keyboard something similar happens. Every octave doubles the frequency and contains the same number of keys. A low key and a high one differ from their neighbour by different amounts, in hertz, and by the same amount in proportion.

The analogy has two limits.

- The piano keys divide the octave into equal ratios. Here the band is divided into equal steps, and the ratio between a number and the next decreases a little along the band.
- A keyboard ends on the left with an ordinary key. The row of bits must reach down to zero, and to do so the last band follows a different rule.

## The guided experiment {#esperimento}

::: previsione Density of numbers in two bands
In an eight-bit format, with three boxes to say the point of the band, how many numbers are there between $1$ and $2$ and how many between $64$ and $128$, right end excluded?
( ) $8$ and $512$, because the second band is wider.
(x) $8$ and $8$
( ) $1$ and $64$
( ) $128$ and $2$, because large numbers are rarer.
>>> esito
Three boxes give $2^3=8$ points in every band. Between $1$ and $2$ they are $\tfrac18$ apart, between $64$ and $128$ they are $8$ apart. Going from one band to the next the step doubles, and the ratio between step and number stays between $\tfrac1{16}$ and $\tfrac18$.
:::

::: laboratorio bit
{"vista":"virgola","scelte":[{"nome":"eight bits","formato":"mini","numero":6.5,"fino":16},{"nome":"sixteen bits","formato":"mezza","numero":0.1,"fino":4},{"nome":"thirty-two bits","formato":"singola","numero":0.1,"fino":4}]}
---
In the eight-bit format switch on the last box and see how far the point moves on the line. Then change the exponent and repeat the test. Switch the whole exponent off: what happens to the numbers near zero? Switch it all on: what does the laboratory say?
:::

The same box is worth more or less depending on the band. At the two ends the rule changes: with the exponent all off the numbers go down towards zero in equal steps, with the exponent all on we find infinity and a signal for impossible results.

## The formalism {#formalismo}

A **floating-point** number has three groups of boxes: a sign bit $s$, an exponent of $k$ bits, which read without a sign is worth $e$, and a fraction of $m$ bits, which read without a sign is worth $f$. The **bias** is $c=2^{k-1}-1$, and serves to have negative exponents without another sign.

::: definizione Value of a floating-point number
- Mixed exponent, $0<e<2^k-1$: the number is $(-1)^s\,\Big(1+\dfrac f{2^m}\Big)\,2^{e-c}$. The one before the point is implied.
- Exponent all off, $e=0$: the number is $(-1)^s\,\dfrac f{2^m}\,2^{1-c}$. They are the **subnormals**, and zero is among them.
- Exponent all on, $e=2^k-1$: with $f=0$ it is $\pm\infty$; with $f\neq0$ it is **NaN**, "not a number", the result of operations such as $0/0$.
:::

In base two the first digit different from zero can only be $1$. Writing it would be a waste, and the format implies it: one box gained.

::: lettura Six and a half in eight bits
{"w":420,"h":172,"items":[{"t":"poly","pts":[[34,44],[78,44],[78,88],[34,88]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[56.0,73.0],"s":"0","c":"force4","size":20,"parte":"s"},{"t":"poly","pts":[[78,44],[122,44],[122,88],[78,88]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[100.0,73.0],"s":"1","c":"force2","size":20,"parte":"e"},{"t":"poly","pts":[[122,44],[166,44],[166,88],[122,88]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[144.0,73.0],"s":"0","c":"force2","size":20,"parte":"e"},{"t":"poly","pts":[[166,44],[210,44],[210,88],[166,88]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[188.0,73.0],"s":"0","c":"force2","size":20,"parte":"e"},{"t":"poly","pts":[[210,44],[254,44],[254,88],[210,88]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[232.0,73.0],"s":"1","c":"force2","size":20,"parte":"e"},{"t":"poly","pts":[[254,44],[298,44],[298,88],[254,88]],"close":true,"c":"force","w":1.8,"parte":"f"},{"t":"text","p":[276.0,73.0],"s":"1","c":"force","size":20,"parte":"f"},{"t":"poly","pts":[[298,44],[342,44],[342,88],[298,88]],"close":true,"c":"force","w":1.8,"parte":"f"},{"t":"text","p":[320.0,73.0],"s":"0","c":"force","size":20,"parte":"f"},{"t":"poly","pts":[[342,44],[386,44],[386,88],[342,88]],"close":true,"c":"force","w":1.8,"parte":"f"},{"t":"text","p":[364.0,73.0],"s":"1","c":"force","size":20,"parte":"f"},{"t":"text","p":[56.0,32],"s":"sign","c":"force4","size":14,"parte":"s"},{"t":"text","p":[166,32],"s":"exponent","c":"force2","size":14,"parte":"e"},{"t":"text","p":[320.0,32],"s":"fraction","c":"force","size":14,"parte":"f"},{"t":"poly","pts":[[81,96],[81,102],[251,102],[251,96]],"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[166.0,120],"s":"9 − 7 = 2","c":"force2","size":16,"parte":"e"},{"t":"poly","pts":[[257,96],[257,102],[383,102],[383,96]],"c":"force","w":1.8,"parte":"f"},{"t":"text","p":[320.0,120],"s":"1.101","c":"force","size":16,"parte":"f"},{"t":"text","p":[210,158],"s":"1.101 → 110.1 = 6.5","c":"ax","size":18}]}
---
$$\parte{s}{+}\;\parte{f}{1.101_2}\cdot2^{\parte{e}{9-7}}=110.1_2=6.5$$

[s] $+$ : sign: box off, positive number
[e] $9-7$ : the exponent read without a sign is worth $9$; removing the bias, $7$, leaves $2$
[f] $1.101_2$ : the fraction after the implied one: $1+\tfrac12+\tfrac18=1.625$, and $1.625\cdot4=6.5$
:::

The formats in common use follow the IEEE 754 standard, of 1985.

| Format | Sign, exponent, fraction | Bias | The largest | Decimal digits |
|---|---|---|---|---|
| eight bits of this lesson | $1,4,3$ | $7$ | $240$ | about $1$ |
| half precision | $1,5,10$ | $15$ | $65\,504$ | about $3$ |
| single precision | $1,8,23$ | $127$ | $3.4\cdot10^{38}$ | about $7$ |
| double precision | $1,11,52$ | $1023$ | $1.8\cdot10^{308}$ | about $16$ |

::: legge Conversion procedure
- **Sign.** Note it down and work with $|x|$.
- **Band.** Divide or multiply by two until the number is between $1$ and $2$, counting the steps: it is the true exponent $E$, and $e=E+c$ is written.
- **Point.** Remove the one, multiply by $2^m$ and round to the nearest integer; in case of a tie, to the even integer. It is $f$.
- **Touch-up.** If $f$ has reached $2^m$, set $f=0$ and the exponent goes up by one.
:::

Rounding moves by at most half a step. What consequences it has in long calculations, and how to avoid them, is told by [Floating-point arithmetic and phasors](unit:numeri-reali-e-complessi-4). Here what matters is the writing: two neighbouring numbers have neighbouring rows, and among the positives the larger has the larger row even when read as an integer.

::: approfondimento Reduced formats for neural networks
Neural networks do billions of multiplications and tolerate small errors. With half precision the memory is halved with respect to thirty-two bits, and the values above $65\,504$ become infinite: during training it happens. An alternative format, called bfloat16, simply cuts single precision in half: it keeps the sign, all eight exponent bits and seven of fraction. It has the same range as single precision, up to $10^{38}$, and fewer than three decimal digits. The choice is between width and fineness, and whoever designs a format moves the border between the two groups of boxes. Today eight-bit formats are used as well, very similar to the one of this lesson.
:::

## The proofs {#dimostrazione}

**Who is written exactly.** A floating-point number is an integer times a power of two. A fraction in lowest terms, $\tfrac ab$, has this form only if $b$ is a power of two: from $\tfrac ab=\tfrac j{2^r}$ it follows that $a\,2^r=j\,b$, hence $b$ divides $a\,2^r$, and being coprime with $a$ it divides $2^r$. This is why $\tfrac38$ enters without error and $\tfrac1{10}$ always stays out, however many the boxes. $\square$

**The order is preserved.** Among positives with the same $e$, the value grows with $f$. If $e<e'$, the first number is less than $2^{e+1-c}$, and the second is at least $2^{e'-c}\ge2^{e+1-c}$. Reading exponent and fraction one after the other as an integer, $e\,2^m+f$, the same order is obtained, because $f<2^m$. For the subnormals the passage is seamless: the largest is $(1-2^{-m})2^{1-c}$, one step below the first normal number. $\square$

## Worked examples {#esempi}

::: esempio Writing one tenth in eight bits
Write $0.1$ in the eight-bit format, with $k=4$, $m=3$, $c=7$.

**The band.** Doubling: $0.2$, $0.4$, $0.8$, $1.6$. Four steps, hence $E=-4$ and $e=-4+7=3$, that is $0011$.

**The point.** $0.6\cdot8=4.8$, rounded to $5$, that is $101$.

**The row.** $0\;0011\;101$, which is worth $1.625\cdot2^{-4}=0.1015625$. The error is $1.6\%$, and with only eight boxes it is a good result.
:::

::: esempio Decoding of a $32$-bit number
A board sends the measurement `0xC2C80000` in single precision. Which number is it?

**The groups.** $1100\;0010\;1100\;1000\dots$: sign $1$, exponent $10000101$, fraction $1001000\dots$

**The exponent.** $128+4+1=133$, and $133-127=6$.

**The value.** $1+\tfrac12+\tfrac1{16}=1.5625$, and $-1.5625\cdot64=-100$.
:::

The program takes apart a number in single precision, shows its exact value and its neighbour, and answers the problem of the sensor with the eight-bit format.

```python Taking a number apart, building a format
import struct
from decimal import Decimal
from math import floor, log2

def take_apart(x):
    n = int.from_bytes(struct.pack(">f", x), "big")
    return n >> 31, (n >> 23 & 255) - 127, format(n & (2**23 - 1), "023b")

print(take_apart(0.1), take_apart(-100.0))
print(Decimal(struct.unpack(">f", struct.pack(">f", 0.1))[0]))
print(Decimal(0.1))

def eight_bits(x):
    E = max(floor(log2(x)), -6)
    step = 2.0 ** (E - 3)
    return round(x / step) * step

for light in (0.01, 0.1, 3.7, 55, 200):
    v = eight_bits(light)
    print(light, v, f"{abs(v - light) / light:.1%}")
>>> uscita
(0, -4, '10011001100110011001101') (1, 6, '10010000000000000000000')
0.100000001490116119384765625
0.1000000000000000055511151231257827021181583404541015625
0.01 0.009765625 2.3%
0.1 0.1015625 1.6%
3.7 3.75 1.4%
55 56.0 1.8%
200 192.0 4.0%
```

Neither format contains one tenth: the second and third lines write out in full the numbers that take its place. In the last lines the promise is kept: from one hundredth to two hundred the error stays below $5\%$, with a single byte.

## Common mistakes {#errori}

::: errore Exact equality between results
Two calculations that on paper give the same number may end up on two neighbouring rows. In double precision $0.1+0.2$ and $0.3$ are different. We compare the distance with a tolerance suited to the size of the numbers.
:::

::: errore Integers in single precision
With $23$ fraction boxes all the integers up to $2^{24}=16\,777\,216$ can be written. The next one, $16\,777\,217$, falls in a band where the step is $2$, and is moved. A counter kept in single precision stops there: adding $1$ leaves it as it is.
:::

::: errore Exponent enlarged for precision
The boxes of the exponent add bands, that is larger and smaller numbers. The good digits come only from the fraction. With the same number of bits, more range means less fineness.
:::

## Exercises {#esercizi}

::: esercizio Reading two eight-bit numbers [base]
In the eight-bit format what are $0\;1000\;010$ and $1\;0111\;000$ worth?
>>> soluzione
**The first.** $e=8$, $E=1$, fraction $\tfrac28$: $1.25\cdot2=2.5$.
---
**The second.** Minus sign, $e=7$, $E=0$, zero fraction: $-1$.
:::

::: esercizio Writing an exact fraction [base]
Write $-0.375$ in the eight-bit format. Is the error zero?
>>> soluzione
**The band.** $0.375\cdot4=1.5$: $E=-2$, $e=5$, that is $0101$.
---
**The row.** $0.5\cdot8=4$, that is $100$: $1\;0101\;100$. The error is zero, because $0.375=\tfrac38$ and eight is a power of two.
:::

::: esercizio Adjacent numbers [medio]
In the eight-bit format, which numbers precede and follow $13$? And where do $14.4$ and $16.9$ end up?
>>> soluzione
**The band from $8$ to $16$.** The step is $8/8=1$: the neighbours are $12$ and $14$, and $14.4$ goes to $14$.
---
**The band from $16$ to $32$.** The step is $2$: $16.9$ is $0.9$ away from $16$ and $1.1$ from $18$, hence it goes to $16$.
:::

::: esercizio Extreme values of a format [medio]
In the eight-bit format find the largest finite number, the smallest positive one, and how many different numbers can be written in all, leaving infinities and NaN aside.
>>> soluzione
**The largest.** $e=14$, $f=7$: $\tfrac{15}8\cdot2^7=240$.
---
**The smallest.** $e=0$, $f=1$: $\tfrac18\cdot2^{-6}=2^{-9}\approx0.00195$.
---
**How many.** The finite exponents are $15$, the fractions $8$, the signs $2$: $240$ rows. Zero takes two of them, $+0$ and $-0$, hence the different numbers are $239$.
:::

::: esercizio First non-representable integer [avanzato]
Prove that with $m$ fraction boxes, and a wide enough exponent, all the integers from $0$ to $2^{m+1}$ can be written exactly, and that $2^{m+1}+1$ is the first left out. Which number is it in double precision?
>>> soluzione
**Those that fit.** An integer $x$ with $2^E\le x<2^{E+1}$ is in a band of step $2^{E-m}$. If $E\le m$ the step divides $1$, and $x$ is a multiple of the step. So we reach $2^{m+1}-1$; and $2^{m+1}$ is a power of two, written with zero fraction.
---
**The first left out.** For $2^{m+1}+1$ we have $E=m+1$, step $2$. The band contains only even numbers, and this one is odd. $\square$
---
**In double precision.** $2^{53}+1=9\,007\,199\,254\,740\,993$. In languages that use mostly floating-point numbers, such as JavaScript, longer identifiers are treated as text for this very reason.
:::

## Did you get it? {#domande}

::: domanda Allocation of bits between exponent and fraction
One box can be added to a format. If we want to halve the error in proportion, where should it go?
( ) Anywhere will do. | The two groups of boxes do two different jobs.
( ) In the exponent. | It would add larger and smaller bands, with the same fineness.
(x) In the fraction. | It doubles the points of every band, and the step is halved.
:::

::: domanda Exactly representable numbers
Which of these numbers can be written exactly in floating point, with enough boxes?
(x) $\tfrac{13}{64}$ | $64=2^6$: six digits after the point are enough.
( ) $\tfrac15$ | The denominator $5$ is not a power of two.
( ) $0.3$ | It is $\tfrac3{10}$, and ten contains the factor $5$.
:::

::: domanda Distance between consecutive numbers
In single precision, near $10$ million two consecutive numbers are $1$ apart. How far apart are they near $40$ million?
(x) $4$ | Two bands higher the step has doubled twice.
( ) $0.25$ | The step grows together with the numbers.
( ) $1$ | It would hold if the steps were equal everywhere, as among the integers.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Sign, exponent, fraction: $(-1)^s(1+f/2^m)\,2^{e-c}$, with the implied one.
- Every band between two powers of two has $2^m$ numbers: the step doubles, the error in proportion stays.
- Only the fractions with a power of two in the denominator are exact.
- Exponent all off: subnormals and zero. All on: infinity and NaN.
:::

**Before this lesson**: [Signed integers and two's complement](unit:rappresentazione-dellinformazione-2).

**After this lesson**: [Encoding of texts, images, sounds](unit:rappresentazione-dellinformazione-4), [Floating-point arithmetic and phasors](unit:numeri-reali-e-complessi-4).

**Further reading**: D. Goldberg, *What Every Computer Scientist Should Know About Floating-Point Arithmetic*, ACM Computing Surveys, 1991.
