---
unit: rappresentazione-dellinformazione-1
titolo: Binary notation
sottotitolo: Four boxes on or off can be a number, a word, a colour: everything depends on how they are read
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Interpretation of a bit sequence
From an old disk thirty-two digits are recovered, `01000111 01000001 01001001 01000001`. Nobody remembers what they were. One program says they are the number $1\,195\,460\,929$. Another that they are a shade of grey. A third reads the word "GAIA". Who is right?
:::

All three are right, and this is the starting point of computer science. A computer keeps only rows of zeros and ones. What they mean is an agreement between who writes and who reads, and the agreement lies outside the digits. To understand it we must begin with the simplest reading, that of whole numbers.

## The idea in words {#idea}

::: idea An odometer with two digits
A **bit** is a box that can be in two states, off or on, $0$ or $1$. An odometer that knows only these two digits works like the one in a car: when a wheel runs out of digits it goes back to zero and makes the one on its left click. With ten digits every wheel is worth ten times the previous one. With two digits it is worth **twice** as much.
:::

So the row $1011$ says: one eight, no four, one two, one one. Eleven in all. The same row could list which windows of a house are open, or on which days of the week one works. The row is one, and the readings are as many as the conventions.

The analogy has two limits.

- An odometer always counts something. A row of bits can describe a letter, a note, an instruction, with nothing to be counted.
- On an odometer wheels can be added when needed. In a machine the number of boxes is fixed in advance: eight, sixteen, thirty-two, sixty-four.

## The guided experiment {#esperimento}

::: previsione Number of bits for a thousand cases
With $8$ switches $256$ different combinations can be formed. How many are needed to give a different combination to each of $1000$ objects?
( ) $32$, four times as many.
( ) $1000$, one per object.
(x) $10$
( ) $500$, one for every two objects.
>>> esito
Every extra switch doubles the combinations: with $9$ they are $512$, with $10$ they are $1024$. Two more switches are enough to quadruple the objects that can be told apart. It is exponential growth seen from the convenient side: with a few more boxes a much larger world can be described.
:::

::: laboratorio bit
{"vista":"interi","scelte":[{"nome":"eight boxes","bit":"10110110","segno":false},{"nome":"sixteen boxes","bit":"0000011111101010","segno":false}]}
---
Touch the boxes and read the sum of the weights. First try to form $100$ without using the buttons: it pays to start from the largest weight that fits. Then start from $01111111$ and press "+ 1". How many boxes change? Finally move the whole row one place to the left: what happens to the number?
:::

From $01111111$ to $10000000$ all eight change: the sum of seven weights, $64+32+\dots+1=127$, is always one less than the next weight. Moving the row one place to the left doubles the number, as adding a zero multiplies it by ten when we write in base ten.

## The formalism {#formalismo}

::: definizione Writing in base two
The row $b_{n-1}\dots b_1b_0$, with every $b_i$ equal to $0$ or $1$, represents the number $\sum_{i=0}^{n-1}b_i\,2^i$. The bit $b_{n-1}$, the leftmost, is the **most significant**; $b_0$ is the **least significant**. Eight bits form a **byte**.
:::

Writing thirty-two digits by hand is tiring, and counting them more so. For this reason bits are gathered four by four and every group takes a single digit, from $0$ to $9$ and then $A,B,C,D,E,F$ for the values from $10$ to $15$. It is **base sixteen**, or hexadecimal, and a number written this way is announced by `0x` in front. A byte always takes two digits.

::: lettura One row, three ways of writing
{"w":420,"h":172,"items":[{"t":"text","p":[56.0,34],"s":"128","c":"force","size":16,"parte":"p"},{"t":"text","p":[100.0,34],"s":"64","c":"force","size":16,"parte":"p"},{"t":"text","p":[144.0,34],"s":"32","c":"force","size":16,"parte":"p"},{"t":"text","p":[188.0,34],"s":"16","c":"force","size":16,"parte":"p"},{"t":"text","p":[232.0,34],"s":"8","c":"force","size":16,"parte":"p"},{"t":"text","p":[276.0,34],"s":"4","c":"force","size":16,"parte":"p"},{"t":"text","p":[320.0,34],"s":"2","c":"force","size":16,"parte":"p"},{"t":"text","p":[364.0,34],"s":"1","c":"force","size":16,"parte":"p"},{"t":"poly","pts":[[34,48],[78,48],[78,92],[34,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[56.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[78,48],[122,48],[122,92],[78,92]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[100.0,77.0],"s":"0","c":"muted","size":20,"parte":"b"},{"t":"poly","pts":[[122,48],[166,48],[166,92],[122,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[144.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[166,48],[210,48],[210,92],[166,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[188.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[210,48],[254,48],[254,92],[210,92]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[232.0,77.0],"s":"0","c":"muted","size":20,"parte":"b"},{"t":"poly","pts":[[254,48],[298,48],[298,92],[254,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[276.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[298,48],[342,48],[342,92],[298,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[320.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[342,48],[386,48],[386,92],[342,92]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[364.0,77.0],"s":"0","c":"muted","size":20,"parte":"b"},{"t":"poly","pts":[[37,100],[37,106],[207,106],[207,100]],"c":"force3","w":1.8,"parte":"h"},{"t":"text","p":[122.0,124],"s":"B  (11)","c":"force3","size":16,"parte":"h"},{"t":"poly","pts":[[213,100],[213,106],[383,106],[383,100]],"c":"force3","w":1.8,"parte":"h"},{"t":"text","p":[298.0,124],"s":"6  (6)","c":"force3","size":16,"parte":"h"},{"t":"text","p":[210,158],"s":"128 + 32 + 16 + 4 + 2 = 182","c":"force2","size":17,"parte":"v"}]}
---
$$\parte{b}{10110110_2}=\parte{v}{182}=\parte{h}{\text{B6}_{16}}\qquad\parte{p}{2^7,\dots,2^0}$$

[p] $2^7,\dots,2^0$ : the weights, each twice the one on its right
[b] $10110110_2$ : the boxes that are on choose which weights to add
[v] $182$ : the sum of the chosen weights
[h] $\text{B6}_{16}$ : four bits per digit: the first group is worth $11$, the second $6$, and $11\cdot16+6=182$
:::

::: legge Values representable with $n$ bits
With $n$ bits $2^n$ different rows can be formed. Read as whole numbers, they give all the values from $0$ to $2^n-1$, each exactly once. To tell $N$ objects apart at least $\lceil\log_2N\rceil$ bits are needed.
:::

To go from base ten to base two divide by two repeatedly and keep the remainders: the last remainder found is the leftmost digit. In the opposite direction start from the left, and at every digit double what you have and add the new digit. With $1011$: $1$, then $2$, then $5$, then $11$.

| Name | How many bytes | Nearby power |
|---|---|---|
| kilobyte, kB | $10^3$ | $1\,\text{KiB}=2^{10}=1024$ |
| megabyte, MB | $10^6$ | $1\,\text{MiB}=2^{20}\approx1.05\cdot10^6$ |
| gigabyte, GB | $10^9$ | $1\,\text{GiB}=2^{30}\approx1.07\cdot10^9$ |
| terabyte, TB | $10^{12}$ | $1\,\text{TiB}=2^{40}\approx1.10\cdot10^{12}$ |

::: approfondimento Gray code
Going from $7$ to $8$ four bits change, $0111$ and $1000$. If a sensor reads the boxes an instant too early it may find some already changed and others not yet, and believe it is at $15$ or at $0$. Frank Gray, at Bell Laboratories, patented another order in which two neighbouring rows differ in **a single** box: $000$, $001$, $011$, $010$, $110$, $111$, $101$, $100$. It is obtained from $n$ with a single operation, the exclusive "or" between $n$ and $n$ moved one place to the right. The disks that measure the angle of a motor shaft carry this code engraved in sectors, and a reading taken on the border is wrong by at most one step.
:::

## The proofs {#dimostrazione}

**The sum of the weights.** Let $S=1+2+4+\dots+2^{n-1}$. Doubling, $2S=2+4+\dots+2^n$. Subtracting side by side only two terms remain: $S=2^n-1$. So the row with all boxes on is worth $2^n-1$, and it is the largest number. $\square$

**Two different rows give different numbers.** Look at the first box, from the left, where they differ, of weight $2^k$. The row that has $1$ there gains $2^k$. The other, from that point on, can gain at most $2^{k-1}+\dots+1=2^k-1$. The gap remains at least $1$. $\square$

**Every number has its row.** The rows are $2^n$, they give numbers all different, and the numbers from $0$ to $2^n-1$ are also $2^n$. Hence none is left out. $\square$

**Why the divisions work.** The number $x=\sum b_i2^i$ is $b_0+2(b_1+2b_2+\dots)$. The remainder of the division by two is $b_0$, and the quotient is the number written with the remaining digits. Repeating, the digits come out from right to left, and we stop because the quotient decreases at every step. $\square$

## Worked examples {#esempi}

::: esempio Conversion to base two and sixteen
Write $2026$ in base two and in base sixteen.

**The weights that fit.** $2026=1024+1002$, then $1002=512+490$, $490=256+234$, $234=128+106$, $106=64+42$, $42=32+8+2$.

**The row.** The weights from $1024$ to $1$ are eleven: $11111101010$.

**In base sixteen.** Gather in fours starting from the right: $0111\;1110\;1010$, that is `0x7EA`. The check: $7\cdot256+14\cdot16+10=1792+224+10=2026$.
:::

::: esempio Decimal prefixes and binary prefixes
A disk is sold as $1$ TB. Connected to the computer, it shows $931$ GB. Where have the others gone?

**Two units with the same name.** The manufacturer counts $10^{12}$ bytes. Some operating systems divide by $2^{30}$ and write "GB", where GiB should be written.

**The count.** $10^{12}/2^{30}\approx931.3$. The bytes are all there: the measure has changed. The gap grows with size, from $2.4\%$ between kB and KiB to $10\%$ between TB and TiB.
:::

The program takes the four bytes of the problem and reads them in four ways, then counts how many bits change on average when a counter moves on.

```python Four readings of the same bytes
import struct

data = bytes([0b01000111, 0b01000001, 0b01001001, 0b01000001])
print("hexadecimal:", data.hex(" "))
print("integer:", int.from_bytes(data, "big"))
print("text:", data.decode("ascii"))
print("colour:", list(data[:3]))
print("floating point:", struct.unpack(">f", data)[0])

for n in (3, 8, 16):
    changes = sum((k ^ (k - 1)).bit_count() for k in range(1, 2**n))
    print(n, changes, round(changes / (2**n - 1), 4))
>>> uscita
hexadecimal: 47 41 49 41
integer: 1195460929
text: GAIA
colour: [71, 65, 73]
floating point: 49481.25390625
3 11 1.5714
8 502 1.9686
16 131054 1.9998
```

The last lines hold a surprise. A sixteen-bit counter sometimes makes sixteen boxes click together, and yet on average fewer than two change per step: the first always changes, the second one time in two, the third one in four, and $1+\tfrac12+\tfrac14+\dots$ stays below two.

## Common mistakes {#errori}

::: errore Meaning attributed to the bits alone
The row $01000001$ is $65$, is the letter "A", is a dark grey. Looking at it alone the question "what does it mean?" has no answer. The type of a variable, the extension of a file, the first bytes of an image serve to pass on the convention together with the data.
:::

::: errore Number confused with its notation
$10$ in base two is worth two, in base ten it is worth ten, in base sixteen it is worth sixteen. The number is one and the writings are many: $182$, $10110110_2$ and $\text{B6}_{16}$ are the same quantity of pebbles. A number in base two is even or odd, prime or composite, exactly as before.
:::

::: errore Exchange of bits and bytes
Transmission lines are measured in bits per second, files in bytes. A connection of $100$ Mbit/s carries at most $12.5$ MB per second, eight times less than the number suggests. The small letter "b" stands for bits, the capital "B" for bytes.
:::

## Exercises {#esercizi}

::: esercizio Conversions between three bases [base]
Write $01011001$ in base ten and in base sixteen. Then write $200$ in base two and in base sixteen.
>>> soluzione
**The first row.** $64+16+8+1=89$. In groups, $0101$ and $1001$: `0x59`.
---
**The second number.** $200=128+64+8$, hence $11001000$, `0xC8`.
:::

::: esercizio Minimum number of bits [base]
How many bits are needed to tell apart the $21$ letters of the Italian alphabet? And the $366$ days of a leap year? And the $8$ billion inhabitants of the Earth?
>>> soluzione
**The letters.** $2^4=16<21\le32=2^5$: five bits.
---
**The days.** $2^8=256<366\le512=2^9$: nine bits.
---
**The inhabitants.** $2^{32}\approx4.29$ billion is too few, $2^{33}\approx8.59$ billion is enough: thirty-three bits.
:::

::: esercizio File permissions in octal notation [medio]
In Unix systems every file carries nine bits: read, write, execute, for the owner, for the group and for everybody else. The three groups of three bits are written with one digit each, from $0$ to $7$. What does permission $754$ allow? Which number lets everyone read and only the owner write?
>>> soluzione
**The digits.** $7=111$, $5=101$, $4=100$.
---
**The reading.** The owner can do everything, the group reads and executes, the others read.
---
**The second.** Owner $110=6$, group $100=4$, others $100=4$: $644$.
:::

::: esercizio Weighing with base-two weights [medio]
A two-pan balance has five weights, all to be placed on the same pan. Which should be chosen to weigh every whole number of kilos from $1$ up to the largest possible? Why would four weights not be enough to reach $31$?
>>> soluzione
**The choice.** $1,2,4,8,16$: every weight is put on or left out, like a bit on or off. We reach $31$, and every value has its row.
---
**With four.** The ways of choosing are $2^4=16$, including the empty one: at most $15$ values different from zero, whatever the weights.
:::

::: esercizio Amortised cost of a counter [avanzato]
An $n$-bit counter starts from zero and moves on up to $2^n-1$. Prove that the box changes are $2^{n+1}-n-2$ in all, and deduce that the average per step is less than $2$.
>>> soluzione
**One box at a time.** Box $i$ changes when a multiple of $2^i$ is reached. Between $1$ and $2^n-1$ the multiples of $2^i$ are $2^{n-i}-1$.
---
**The sum.** $\sum_{i=0}^{n-1}(2^{n-i}-1)=(2+4+\dots+2^n)-n=2^{n+1}-2-n$. With $n=3$ it makes $11$, as in the program.
---
**The average.** The steps are $2^n-1$, and $2(2^n-1)=2^{n+1}-2$. The total is less than this for $n\ge1$, hence the average is below $2$. $\square$
:::

## Did you get it? {#domande}

::: domanda Effect of an additional bit
One bit is added to a row of bits. What happens to the number of values it can take?
(x) It doubles. | Every previous row appears in two versions, with the new bit off or on.
( ) It increases by one. | It is the number of boxes that increases by one.
( ) It increases by two. | It would be true only starting from one bit, where $2$ becomes $4$.
:::

::: domanda Alignment read from the last digit
A memory address ends with the hexadecimal digit $0$. What is known about the number?
( ) It is even, and nothing else. | Being even requires only that the last of the four bits be zero.
( ) It is a multiple of $10$. | Ten is the base of the other way of writing.
(x) It is a multiple of $16$. | The last four bits are off, and all the other weights are multiples of $16$.
:::

::: domanda Different reading conventions
Two programs read the same bytes and show different results, neither reporting an error. What can be concluded?
( ) One of the two has damaged the disk. | Reading leaves the bytes as they are.
( ) The bytes contain two overlapping pieces of information. | They contain a single row, which is given two meanings.
(x) They use two different conventions. | The bytes are the same: the way of reading them has changed.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In base two every place weighs twice the one on its right: $\sum b_i2^i$.
- $n$ bits tell $2^n$ things apart, and the numbers go from $0$ to $2^n-1$.
- Four bits make one hexadecimal digit, eight bits a byte.
- The meaning of a row of bits lies in the convention by which it is read.
:::

**Before this lesson**: powers of two, logarithms, and the way of adding them with [The principle of induction](unit:induzione-e-ricorrenze-1).

**After this lesson**: [Signed integers and two's complement](unit:rappresentazione-dellinformazione-2). How much a message can be shortened is explained by [Surprise and entropy](unit:entropia-e-informazione-1).

**Further reading**: R. Bryant and D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, chapter 2.
