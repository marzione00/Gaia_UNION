---
unit: rappresentazione-dellinformazione-2
titolo: Signed integers and two's complement
sottotitolo: One addition that suits everybody, and the moment when the counter jumps
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema The second that leads back to 1901
Many systems keep time by counting the seconds elapsed since the first of January 1970. Some older ones keep the count in thirty-two bits with a sign. At $03{:}14{:}07$ on 19 January 2038, Greenwich time, the count will be $2\,147\,483\,647$. One second later those clocks will show 13 December 1901. Why that very date, and why a jump backwards?
:::

No box breaks and no circuit makes a mistake. The addition does exactly what it was built for. What changes is the meaning of the row that comes out, and to understand it we need to know how a machine writes negative numbers.

## The idea in words {#idea}

::: idea Turning the crank backwards
A three-digit odometer reads $000$. We go back one kilometre and it reads $999$. One more, $998$. If everybody agrees, $999$ can mean "minus one" and $998$ "minus two". The nice thing is that the sums work out: $999+3=1002$, the fourth digit has no room, and $002$ remains, exactly $-1+3$.
:::

With the boxes of bits the same happens. Four bits off, minus one, give $1111$. Going down from there we find the other negatives. Half of the rows stay with the numbers from zero up, the other half goes to the negatives, and to tell them apart it is enough to look at the first box.

The analogy has two limits.

- On the odometer the border between positives and negatives must be chosen by us. With bits the choice is made so that the leftmost box tells it.
- A car goes past $1000$ kilometres without consequences. A program that goes round in the same way carries on with a wrong number, and usually nobody is warned.

## The guided experiment {#esperimento}

::: previsione One hundred plus fifty
A machine adds $100$ and $50$ in eight bits and reads the result with the sign. What does it find?
( ) $150$
(x) $-106$
( ) $22$, what remains after removing $128$.
( ) An error message.
>>> esito
The row that comes out is $10010110$, which read without a sign is worth $150$. With the sign the first box weighs $-128$, and $-128+16+4+2=-106$. The right result, $150$, lies beyond $127$, the maximum that eight signed bits can express. The difference between the two readings is $256$, one whole turn.
:::

::: laboratorio bit
{"vista":"somma","scelte":[{"nome":"100 + 50","a":"01100100","b":"00110010"},{"nome":"−37 + 50","a":"11011011","b":"00110010"},{"nome":"−100 − 50","a":"10011100","b":"11001110"}]}
---
For every example decide first whether the result will be right read without the sign, with the sign, in both ways or in neither. Then change the boxes. Find an addition where a carry leaves on the left and the signed result is right, and one where the carry is missing and the signed result is wrong.
:::

The outgoing carry and the wrong result are two distinct facts. The first says that room has run out for the **unsigned** reading. The second, called overflow, concerns the **signed** reading, and is recognised by looking at the three first boxes: two addends of the same sign and a sum of the opposite sign.

## The formalism {#formalismo}

::: definizione Two's complement
With $n$ bits, the row $b_{n-1}\dots b_0$ read **with the sign** is worth $-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2}b_i2^i$. The values go from $-2^{n-1}$ to $2^{n-1}-1$. The same row read without the sign is worth $2^n$ more when the first bit is on, and the same number when it is off.
:::

The negatives are one more than the positives, because zero takes a place among the rows that begin with $0$. With eight bits we go from $-128$ to $127$, with thirty-two from $-2\,147\,483\,648$ to $2\,147\,483\,647$.

::: lettura Sixteen rows in a circle
{"w":420,"h":334,"items":[{"t":"poly","pts":[[322.0,172.0],[321.6,162.2],[320.3,152.6],[318.2,143.0],[315.2,133.7],[311.5,124.7],[307.0,116.0],[301.7,107.8],[295.8,100.0],[289.2,92.8],[282.0,86.2],[274.2,80.3],[266.0,75.0],[257.3,70.5],[248.3,66.8],[239.0,63.8],[229.4,61.7],[219.8,60.4],[210.0,60.0],[200.2,60.4],[190.6,61.7],[181.0,63.8],[171.7,66.8],[162.7,70.5],[154.0,75.0],[145.8,80.3],[138.0,86.2],[130.8,92.8],[124.2,100.0],[118.3,107.8],[113.0,116.0],[108.5,124.7],[104.8,133.7],[101.8,143.0],[99.7,152.6],[98.4,162.2],[98.0,172.0],[98.4,181.8],[99.7,191.4],[101.8,201.0],[104.8,210.3],[108.5,219.3],[113.0,228.0],[118.3,236.2],[124.2,244.0],[130.8,251.2],[138.0,257.8],[145.8,263.7],[154.0,269.0],[162.7,273.5],[171.7,277.2],[181.0,280.2],[190.6,282.3],[200.2,283.6],[210.0,284.0],[219.8,283.6],[229.4,282.3],[239.0,280.2],[248.3,277.2],[257.3,273.5],[266.0,269.0],[274.2,263.7],[282.0,257.8],[289.2,251.2],[295.8,244.0],[301.7,236.2],[307.0,228.0],[311.5,219.3],[315.2,210.3],[318.2,201.0],[320.3,191.4],[321.6,181.8],[322.0,172.0]],"close":true,"c":"muted","w":1.4},{"t":"circle","p":[210.0,60.0,4.5],"c":"force","parte":"p"},{"t":"text","p":[210.0,41.0],"s":"0","c":"force","size":17,"parte":"p"},{"t":"text","p":[210.0,92.0],"s":"0000","c":"muted","size":13},{"t":"circle","p":[252.9,68.5,4.5],"c":"force","parte":"p"},{"t":"text","p":[262.0,51.4],"s":"1","c":"force","size":17,"parte":"p"},{"t":"text","p":[242.5,98.5],"s":"0001","c":"muted","size":13},{"t":"circle","p":[289.2,92.8,4.5],"c":"force","parte":"p"},{"t":"text","p":[306.2,80.8],"s":"2","c":"force","size":17,"parte":"p"},{"t":"text","p":[270.1,116.9],"s":"0010","c":"muted","size":13},{"t":"circle","p":[313.5,129.1,4.5],"c":"force","parte":"p"},{"t":"text","p":[335.6,125.0],"s":"3","c":"force","size":17,"parte":"p"},{"t":"text","p":[288.5,144.5],"s":"0011","c":"muted","size":13},{"t":"circle","p":[322.0,172.0,4.5],"c":"force","parte":"p"},{"t":"text","p":[346.0,177.0],"s":"4","c":"force","size":17,"parte":"p"},{"t":"text","p":[295.0,177.0],"s":"0100","c":"muted","size":13},{"t":"circle","p":[313.5,214.9,4.5],"c":"force","parte":"p"},{"t":"text","p":[335.6,229.0],"s":"5","c":"force","size":17,"parte":"p"},{"t":"text","p":[288.5,209.5],"s":"0101","c":"muted","size":13},{"t":"circle","p":[289.2,251.2,4.5],"c":"force","parte":"p"},{"t":"text","p":[306.2,273.2],"s":"6","c":"force","size":17,"parte":"p"},{"t":"text","p":[270.1,237.1],"s":"0110","c":"muted","size":13},{"t":"circle","p":[252.9,275.5,4.5],"c":"force","parte":"p"},{"t":"text","p":[262.0,302.6],"s":"7","c":"force","size":17,"parte":"p"},{"t":"text","p":[242.5,255.5],"s":"0111","c":"muted","size":13},{"t":"circle","p":[210.0,284.0,4.5],"c":"force4","parte":"n"},{"t":"text","p":[210.0,313.0],"s":"−8","c":"force4","size":17,"parte":"n"},{"t":"text","p":[210.0,262.0],"s":"1000","c":"muted","size":13},{"t":"circle","p":[167.1,275.5,4.5],"c":"force4","parte":"n"},{"t":"text","p":[158.0,302.6],"s":"−7","c":"force4","size":17,"parte":"n"},{"t":"text","p":[177.5,255.5],"s":"1001","c":"muted","size":13},{"t":"circle","p":[130.8,251.2,4.5],"c":"force4","parte":"n"},{"t":"text","p":[113.8,273.2],"s":"−6","c":"force4","size":17,"parte":"n"},{"t":"text","p":[149.9,237.1],"s":"1010","c":"muted","size":13},{"t":"circle","p":[106.5,214.9,4.5],"c":"force4","parte":"n"},{"t":"text","p":[84.4,229.0],"s":"−5","c":"force4","size":17,"parte":"n"},{"t":"text","p":[131.5,209.5],"s":"1011","c":"muted","size":13},{"t":"circle","p":[98.0,172.0,4.5],"c":"force4","parte":"n"},{"t":"text","p":[74.0,177.0],"s":"−4","c":"force4","size":17,"parte":"n"},{"t":"text","p":[125.0,177.0],"s":"1100","c":"muted","size":13},{"t":"circle","p":[106.5,129.1,4.5],"c":"force4","parte":"n"},{"t":"text","p":[84.4,125.0],"s":"−3","c":"force4","size":17,"parte":"n"},{"t":"text","p":[131.5,144.5],"s":"1101","c":"muted","size":13},{"t":"circle","p":[130.8,92.8,4.5],"c":"force4","parte":"n"},{"t":"text","p":[113.8,80.8],"s":"−2","c":"force4","size":17,"parte":"n"},{"t":"text","p":[149.9,116.9],"s":"1110","c":"muted","size":13},{"t":"circle","p":[167.1,68.5,4.5],"c":"force4","parte":"n"},{"t":"text","p":[158.0,51.4],"s":"−1","c":"force4","size":17,"parte":"n"},{"t":"text","p":[177.5,98.5],"s":"1111","c":"muted","size":13},{"t":"text","p":[210,168],"s":"+1","c":"force2","size":18,"parte":"u"},{"t":"poly","pts":[[182.5,152.0],[184.1,149.9],[186.0,148.0],[187.9,146.1],[190.0,144.5],[192.2,143.0],[194.6,141.7],[197.0,140.6],[199.5,139.7],[202.1,138.9],[204.7,138.4],[207.3,138.1],[210.0,138.0],[212.7,138.1],[215.3,138.4],[217.9,138.9],[220.5,139.7],[223.0,140.6],[225.4,141.7],[227.8,143.0],[230.0,144.5],[232.1,146.1],[234.0,148.0],[235.9,149.9],[237.5,152.0]],"c":"force2","w":2.4,"parte":"u"},{"t":"arrow","p":[234.0,148.0,237.5,152.0],"c":"force2","w":2.4,"parte":"u"},{"t":"line","p":[232,270,232,294],"c":"force3","w":3,"parte":"s"},{"t":"text","p":[210,216],"s":"the jump","c":"force3","size":14,"parte":"s"}]}
---
$$\parte{p}{0,\dots,7}\qquad\parte{n}{-8,\dots,-1}\qquad\parte{u}{x\mapsto x+1}\qquad\parte{s}{7+1\to-8}$$

[p] $0,\dots,7$ : first bit off: the two readings agree
[n] $-8,\dots,-1$ : first bit on: the value is the unsigned one minus $16$
[u] $x\mapsto x+1$ : adding one is a step clockwise, the same at every point
[s] $7+1\to-8$ : the border between the two worlds: whoever crosses it overflows
:::

::: legge Negation in two's complement
The opposite of $x$ is obtained by flipping all the boxes and adding one: $-x=\bar x+1$, where $\bar x$ is the row with zeros and ones exchanged.
:::

::: legge Addition modulo $2^n$
Adding two rows of $n$ bits and discarding the outgoing carry, the result is right up to multiples of $2^n$, both without the sign and with it. The signed reading is wrong exactly when the two addends have the same first bit and the sum has the other: this is **overflow**.
:::

Here is the reason for the success of this way of writing. A single circuit adds numbers with and without a sign, and subtracting $b$ means adding $\bar b+1$. The processor performs the operation once and sets two flags, one for the carry and one for the overflow. It is up to the program to know which to look at.

To go to a longer row copy the first bit into the new boxes. $1011$ with the sign is worth $-5$, and so is $11111011$. Filling with zeros would give $11$: fine for those who read without a sign, and for the others a mistake. The same holds for the right shift, which halves: with the sign, a copy of the first bit enters on the left.

::: approfondimento The rocket and the sixteen bits
On 4 June 1996 the first Ariane 5 veered off and was destroyed about forty seconds after ignition. The report of the inquiry board tells the chain. The program of the navigation system came from Ariane 4. A quantity related to horizontal velocity, calculated in sixty-four-bit floating point, was converted into a sixteen-bit signed integer. On Ariane 4 that value had always stayed below $32\,767$. The new rocket gained speed more quickly, the value overflowed, and the computer stopped, together with its backup which was running the same program. The conversion had been left unprotected on purpose, because it was thought impossible that protection would be needed.
:::

## The proofs {#dimostrazione}

**Flipping and adding one.** A row and its flipped version, added, give all the boxes on, which with the sign is worth $-1$: indeed $-2^{n-1}+(2^{n-1}-1)=-1$. Hence $x+\bar x=-1$, that is $\bar x+1=-x$. The only case to be looked at separately is $x=-2^{n-1}$, whose opposite is outside the range: the rule returns $x$ itself. $\square$

**One addition only.** The two readings of a row differ by $0$ or by $2^n$, hence they are congruent modulo $2^n$. The circuit calculates the unsigned sum and discards a possible $2^n$: the result is congruent to the true sum, however the addends are read. In a range of $2^n$ consecutive integers every class has a single representative. If the true sum lies in the range, the row obtained represents it. $\square$

**When it overflows.** With different signs the true sum lies between the two addends, or on one of them, and hence in the range. With two positives the true sum is at most $2^n-2$. If it exceeds $2^{n-1}-1$ it is read as itself minus $2^n$, a negative number. With two negatives the argument is mirrored: the sum that is too small gains $2^n$ and becomes positive or zero. In both cases the first bit betrays the error. $\square$

## Worked examples {#esempi}

::: esempio Minus thirty-seven in eight bits
Write $-37$ in eight bits, then calculate $-37+50$.

**The positive.** $37=32+4+1$: $00100101$.

**Flip and add one.** $11011010$, then $11011011$. The check: $-128+64+16+8+2+1=-37$.

**The sum.** $11011011+00110010=1\,00001101$. The carry is discarded and $00001101=13$ remains. The signs were different, hence overflow was excluded from the start.
:::

::: esempio The midpoint of a very long list
A search on a sorted list calculates at every step the central position between $a$ and $b$ with $(a+b)/2$. With thirty-two-bit integers what happens if $a=1\,500\,000\,000$ and $b=1\,600\,000\,000$?

**The sum overflows.** $3\,100\,000\,000$ exceeds $2^{31}-1$ and becomes $3\,100\,000\,000-2^{32}=-1\,194\,967\,296$. Half of it is $-597\,483\,648$, a position that does not exist.

**The remedy.** $a+(b-a)/2$ goes only through numbers between zero and $b$. It gives $1\,550\,000\,000$. The bug stayed for years in widely used libraries, because lists that long were rare.
:::

The program imitates an $n$-bit machine, compares carry and overflow, and takes the counter of seconds past the limit.

```python Carry, overflow, clocks
from datetime import datetime, timedelta

def signed(x, n):
    x %= 2**n
    return x - 2**n if x >= 2 ** (n - 1) else x

def add(a, b, n=8):
    full = a % 2**n + b % 2**n
    r = signed(full, n)
    carry = full >= 2**n
    overflow = r != signed(a, n) + signed(b, n)
    return format(r % 2**n, "08b"), r, carry, overflow

for a, b in ((100, 50), (-37, 50), (-100, -50), (-1, 1)):
    print(a, b, *add(a, b))

start = datetime(1970, 1, 1)
for seconds in (2**31 - 1, signed(2**31, 32)):
    print(seconds, start + timedelta(seconds=seconds))
>>> uscita
100 50 10010110 -106 False True
-37 50 00001101 13 True False
-100 -50 01101010 106 True True
-1 1 00000000 0 True False
2147483647 2038-01-19 03:14:07
-2147483648 1901-12-13 20:45:52
```

The second and fourth lines have the carry and a right result. The first is wrong without a carry, the third is wrong with it: the two flags are independent. At the bottom is the answer to the problem: $-2^{31}$ seconds from 1970 lead to 1901. The remedy is to count in sixty-four bits, and the most widespread systems already do.

## Common mistakes {#errori}

::: errore Reading the first bit as a simple "minus"
$10000101$ looks like "minus five", and is worth $-128+5=-123$. A way of writing with separate sign and value is possible, and floating-point numbers use it. For integers it would have two zeros and would require a different circuit for every combination of signs.
:::

::: errore Lengthening a row with zeros
The byte $11111110$ with the sign is worth $-2$. Taken to sixteen bits with eight zeros in front it becomes $254$. When going from a short type to a long one we must say whether the number has a sign. Languages do it by looking at the type of the variable, and assembly has two different instructions.
:::

::: errore Relying on a warning
In many languages overflow goes by in silence. In C and C++ the signed one is even outside the rules of the language: the compiler may suppose it never happens and remove the check written by the programmer. The check must be made **before** the addition, for example by asking whether $a>2^{31}-1-b$.
:::

## Exercises {#esercizi}

::: esercizio Reading a row in two ways [base]
What is $11110000$ worth without the sign and with it? How is $-1$ written in eight, sixteen and thirty-two bits, in hexadecimal?
>>> soluzione
**The two readings.** $128+64+32+16=240$, and with the sign $240-256=-16$.
---
**Minus one.** All the boxes on: `0xFF`, `0xFFFF`, `0xFFFFFFFF`.
:::

::: esercizio Writing a negative [base]
Write $-100$ in eight bits. What range do twelve signed bits cover, like those of many converters that measure a voltage?
>>> soluzione
**Minus one hundred.** $100=01100100$, flipped $10011011$, plus one $10011100$. Check: $-128+16+8+4=-100$.
---
**Twelve bits.** From $-2^{11}=-2048$ to $2^{11}-1=2047$.
:::

::: esercizio Two flags [medio]
In eight bits calculate $01111111+00000001$, $\;11111111+00000001$, $\;10000000+10000000$. For each say whether a carry leaves and whether there is overflow.
>>> soluzione
**The first.** $10000000$: no carry, overflow, because $127+1$ is read as $-128$.
---
**The second.** $00000000$ with a carry, without overflow: $-1+1=0$.
---
**The third.** $00000000$ with carry and overflow: $-128-128=-256$ is read as $0$.
:::

::: esercizio The absolute value that stays negative [medio]
A function returns $x$ if $x\ge0$ and $-x$ otherwise, in thirty-two bits with the sign. For which input is the result negative? Why is there only one?
>>> soluzione
**The input.** $x=-2^{31}$. Flipping $1000\dots0$ gives $0111\dots1$, and adding one brings us back to $1000\dots0$.
---
**Why it is alone.** The result is negative if the opposite is outside the range. For $-2^{31}<x<0$ the opposite is at most $2^{31}-1$, which fits. Room is lacking only for $2^{31}$. $\square$
:::

::: esercizio Comparing with a subtraction [avanzato]
To know whether $a<b$ with the sign, a processor calculates $a-b$ and looks at two flags: $S$, the first bit of the result, and $O$, the overflow. Prove that $a<b$ exactly when $S\neq O$.
>>> soluzione
**Without overflow.** $O=0$ and the result read is the true difference. It is negative exactly when $S=1$, and then $S\neq O$ is equivalent to $a<b$.
---
**With overflow.** $O=1$ and the result has the opposite sign to the true one. If $a<b$ the true difference is negative, it is read as positive or zero, and $S=0\neq O$. If $a>b$ it is read as negative, and $S=1=O$.
---
**The equal case.** $a=b$ gives zero: $S=0$, $O=0$, equal, and indeed $a<b$ is false. $\square$
:::

## Did you get it? {#domande}

::: domanda One circuit for two readings
Why does the processor have a single addition instruction for signed and unsigned integers?
( ) Because it first checks whether the numbers are negative. | The circuit sees only bits, and treats them all in the same way.
(x) Because the two readings differ by a multiple of $2^n$, which the addition discards. | The bits of the result are the same in both cases.
( ) Because unsigned numbers are first converted into signed numbers. | A conversion would leave the bits as they are anyway.
:::

::: domanda Recognising the error
Adding two signed integers, one positive and one negative, a carry is seen leaving on the left. Is the result right?
( ) It depends on which of the two is larger. | The comparison decides the sign of the result, and correctness is assured in any case.
(x) Yes, always. | With different signs the true sum lies between the two addends, hence in the range.
( ) No, the carry signals that room was lacking. | It signals so for the unsigned reading.
:::

::: domanda From eight to sixteen bits
A signed byte is worth $-3$. With which eight boxes must it be lengthened, on the left, so that in sixteen bits it is still worth $-3$?
( ) Eight boxes off. | It would become $253$.
(x) Eight boxes on. | The first bit is copied, and here it is $1$.
( ) One on and seven off. | It would give $-2^{15}+253$, a very negative number.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In two's complement the first bit weighs $-2^{n-1}$, and the range goes from $-2^{n-1}$ to $2^{n-1}-1$.
- $-x$ is obtained by flipping and adding one.
- The addition is one; carry and overflow warn two different readers.
- Overflow happens when two addends of the same sign give the opposite sign.
:::

**Before this lesson**: [Binary notation](unit:rappresentazione-dellinformazione-1), [Arithmetic of residue classes](unit:aritmetica-modulare-1).

**After this lesson**: [Floating-point numbers](unit:rappresentazione-dellinformazione-3); the circuit that adds is in [Truth tables and circuit synthesis](unit:logica-digitale-2).

**Further reading**: R. Bryant and D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, chapter 2; the report of the inquiry board on flight Ariane 501, 1996.
