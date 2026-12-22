---
id: m11
titolo: The counter of the Rane probe
sottotitolo: A dialogue in front of the data of a probe that came down by parachute, whose counter shows 65535; the computer’s registers as remainders modulo a power of two, minus one written with all its digits equal to one, division by three carried out with a multiplication and the same formula of Newton’s that diverges in the real numbers and converges in the 2-adic distance
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: p-adic valuation and distance; p-adic integers and completeness; Newton's method in two distances; Hensel lifting
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Conservare tutte le congruenze compatibili”, “Una somma crescente che si avvicina a meno uno” and “La correzione di Newton attraverso due distanze”, and problem AV-P05.07; the probe, its computer and the dialogue are invented
---
## The scene {#scena}

The Rane probe was launched from the colony {{colonia}} to study the atmosphere. Six years ago it lost contact and came down by parachute, measuring pressure and temperature along the descent as far as the ground, where it recorded 0.71 bar and 7 degrees. The technicians found it a short time ago and extracted its memory. Alcide Mirabelli, the programmer who reconstructs the data of the probes, is examining a column of numbers in the colony’s technical room when Kesiro comes in; he helps him on the afternoons when he is free from school. On the screen the column of the sample counter, which should grow by one with every measurement, ends with a strange number.

## The dialogue {#dialogo}

**Kesiro.** The counter climbs up to 1203 and then, in the last row, it shows 65535. Did the probe make sixty thousand measurements in the last second?

**Alcide.** No. The counter’s register has sixteen binary digits, and 65535 in binary is a row of sixteen ones. The probe’s program, when a sensor breaks down, writes the value $-1$ in the counter as an error signal. In memory that $-1$ appears as 65535.

**Kesiro.** How can such a large positive number be minus one?

**Alcide.** Try adding 1 to it. In binary, sixteen ones plus one give a 1 followed by sixteen zeros, that is $2^{16}=65536$. The register keeps only the last sixteen digits, and so it contains zero. A number that added to 1 gives zero behaves like $-1$. The register keeps only the remainder modulo $2^{16}$ of an integer.

**Kesiro.** And if the register had thirty-two digits?

**Alcide.** Then it would keep the remainder modulo $2^{32}$, and $-1$ would be a row of thirty-two ones. Every time the register is widened, the digits already written stay the same and others are added on the left. For a positive number such as 1203 the digits added are zeros. For $-1$ they are ones, always.

**Kesiro.** It is the same construction that Ermelinda showed us at the outpost. A 2-adic integer is a sequence of remainders modulo 2, 4, 8, 16 and so on, each compatible with the previous one. The register is a truncated 2-adic integer.

**Alcide.** Exactly. And the equality that seems a joke at school, $1+2+4+\dots=-1$, is literally written in the register. The sum $1+2+\dots+2^{15}$ is $2^{16}-1=65535$, which the register treats as $-1$; adding more powers of two means widening the register, and the result is still $-1$. In the 2-adic distance the partial sums really do approach $-1$, because they differ from it by a higher and higher power of two.

**Kesiro.** Then two numbers are close when their last binary digits are equal.

**Alcide.** Yes, and the more final digits they have in common, the closer they are. Two packet sequence numbers that coincide in the last ten digits are at most $2^{-10}$ apart. For someone who reconstructs truncated data it is the closeness that counts: if only the last digits of a number reach me, I know in which 2-adic ball it lies.

**Kesiro.** There is another thing I don’t understand. In the probe’s program there is a line that, to divide the number of samples by three, multiplies it by 43691.

**Alcide.** The probe’s processor had no division instruction, and multiplying is faster. Work out $3\cdot43691$.

**Kesiro.** It makes 131073, that is $2\cdot65536+1$. Modulo $2^{16}$ it is 1. So 43691 is the inverse of 3 in the register.

**Alcide.** Just so. If the number of samples is a multiple of three, for example 999, the product $999\cdot43691$ reduced modulo 65536 gives exactly 333. If instead the number leaves a remainder when divided by three, the result is the remainder of a 2-adic integer different from every ordinary integer. For 1000 the register gives 44024, which has nothing to do with 333.3. The probe’s program used the trick only when it knew that the division was exact.

**Kesiro.** And who found 43691? Is it looked for with Euclid’s algorithm?

**Alcide.** It can be. But there is a more elegant method, which doubles the correct digits at every step. We start from an approximation $x$ of the inverse of 3 and work out $x(2-3x)$. Begin with $x=1$.

**Kesiro.** That gives $1\cdot(2-3)=-1$. Then $-1\cdot(2+3)=-5$. Then $-5\cdot(2+15)=-85$. Then $-85\cdot(2+255)=-21845$. And $-21845+65536=43691$. There is the number in the program.

**Alcide.** Check what $1-3x$ is at every step.

**Kesiro.** For $x=1$ it is $-2$; for $x=-1$ it is 4; for $x=-5$ it is 16; for $x=-85$ it is 256; for $x=-21845$ it is 65536. Every value is the square of the previous one.

**Alcide.** It is an identity: $1-3\,x(2-3x)=(1-3x)^2$. If $1-3x$ is divisible by $2^k$, at the next step it is divisible by $2^{2k}$. The correct binary digits go from one to two, to four, to eight, to sixteen. It is the Newton step for the function $1/x-3$, read in the 2-adic distance, and it is a close relative of the Hensel lifting you did digit by digit.

**Kesiro.** But in the real numbers those numbers, 1, $-1$, $-5$, $-85$, move further and further away from a third.

**Alcide.** And it is precisely the same identity that explains it. In the real numbers the error $1-3x$ goes from $-2$ to 4, to 16, to 256: squaring a number greater than 1 in absolute value makes it grow. In the 2-adic distance, instead, $|4|_2=1/4$, $|16|_2=1/16$, $|256|_2=1/256$: squaring a number of absolute value less than 1 makes it shrink. The formula is the same, and the distance decides.

**Kesiro.** Then to make Newton converge in the real numbers I would have to start from a point where $|1-3x|<1$.

**Alcide.** Exactly: for example from $x=0.3$, with error 0.1. We obtain 0.33, then 0.3333, then 0.33333333, with the correct digits doubling. In the real numbers we need a starting point close to a third in the usual sense; among the 2-adic integers an odd number is enough, because then $1-3x$ is even. The two distances ask different conditions of the same formula.

**Kesiro.** And the probe’s breakdown?

**Alcide.** The counter says that after 1203 measurements a sensor stopped responding. The last pressures recorded are valid; after that row, the $-1$ warns us not to trust the values. A minus one written in the right way has saved us from an error of interpretation.

## What remains {#bilancio}

A computer’s register keeps the remainder of an integer modulo a power of two, and widening it adds digits without changing those already written: it is a truncated 2-adic integer. In this reading $-1$ has all its digits equal to one, the equality $1+2+4+\dots=-1$ becomes a property of registers, and exact division by an odd number is carried out by multiplying by its 2-adic inverse. The Newton step $x\mapsto x(2-3x)$ squares the error $1-3x$, and this is why it improves an approximation when the error is small in the distance chosen: in the real numbers we need $|1-3x|<1$, among the 2-adic integers it is enough for $x$ to be odd.

## Check questions {#controllo}

::: esercizio Minus two in the register [base]
How does $-2$ appear in a register of sixteen binary digits? Check by adding 2.
>>> soluzione
It appears as $65536-2=65534$, that is fifteen ones followed by a zero. Adding 2 we obtain $65536\equiv0\pmod{2^{16}}$.
:::

::: esercizio The inverse of 3 modulo 256 [medio]
Check that the remainder modulo 256 of 43691 is 171, that $3\cdot171\equiv1\pmod{256}$ and that 171 is written in binary as $1+2+8+32+128$.
>>> soluzione
$43691=170\cdot256+171$. We have $3\cdot171=513=2\cdot256+1$. Finally $1+2+8+32+128=171$, and the expansion $1/3=1+2+2^3+2^5+2^7+\dots$ truncated at $2^7$ gives precisely this remainder.
:::

::: esercizio Newton for the inverse of 5 [avanzato]
Apply the formula $x\mapsto x(2-5x)$ starting from $x=1$ for three steps, check the value of $1-5x$ and find the inverse of 5 modulo 256.
>>> soluzione
We obtain $-3$, $-3\cdot17=-51$, $-51\cdot257=-13107$. The errors $1-5x$ are $-4$, 16, 256 and 65536. Modulo 256, $-51\equiv205$, and indeed $5\cdot205=1025=4\cdot256+1$.
:::
