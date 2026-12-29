---
unit: logica-digitale-2
titolo: Truth tables and circuit synthesis
sottotitolo: A method for going from what we want to a drawing of gates, and a circuit that can add
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Adding without knowing what numbers are
A logic gate knows two values and ignores what a number is. And yet a processor adds two integers of sixty-four digits in a fraction of a billionth of a second. How is addition taught to a heap of switches?
:::

In the same way we learned it ourselves: one column at a time. In every column the count is so small that it can be written in a table of eight rows. And a table, whatever it says, turns into a circuit by a procedure that requires no inventiveness.

## The idea in words {#idea}

::: idea A list of cases, then some cleaning
Write the table of what is wanted. For every row where the output is on, build a "recogniser", which lights up for that combination only. Then join the recognisers with an "or": the output is on if at least one of them fires. The circuit is already correct. It remains to make it smaller, looking for rows that can be recognised together.
:::

It is like the doorman of a club with the list of those admitted. At first the list has one name per row. If he notices that all the Smiths are there, those with a beard and those without, he writes "all the Smiths" and deletes two rows.

The analogy has two limits.

- The doorman goes down the list from the top. The recognisers all work at the same moment, and the time depends on how many gates are **in a row**.
- A list of people grows little. With $n$ inputs the rows are $2^n$: to add two numbers of thirty-two digits the whole table would have $2^{64}$ rows, and the problem must be split.

## The guided experiment {#esperimento}

::: previsione The slowest carry
A sixty-four-digit adder is made of sixty-four equal pieces, each of which waits for the carry from the one on its right. To add $111\dots1$ and $000\dots01$, how many gates does the signal cross one after the other before the last digit is right?
( ) Three, as in a single piece, because they work together.
( ) Six, the logarithm of sixty-four.
(x) Almost one hundred and thirty.
( ) It depends on the temperature.
>>> esito
The carry is born on the right and must cross the whole row, two gates per piece. The pieces work together, and yet those on the left produce provisional answers until the carry reaches them. In a circuit what counts is the longest path, because the clock must wait for the worst case.
:::

::: laboratorio porte
{"vista":"rete","ritardi":true,"scelte":[{"nome":"two digits","rete":"mezzo","valori":[1,1]},{"nome":"two digits and a carry","rete":"sommatore","valori":[1,0,1]}]}
---
In the first circuit try the four cases and read the two outputs as a number in base two. In the second $c$ is added, the carry that arrives from the right. Follow the carry wire: from $c$ to the output how many gates does it meet? And from $a$?
:::

The first circuit is a **half adder**: the sum is an $\oplus$, the carry an "and". The second is a **full adder**, and puts two half adders together. The carry meets two gates arriving from $c$ and three arriving from $a$: the longer route is travelled once only.

## The formalism {#formalismo}

::: legge From the table to the circuit
- **Table.** List all the combinations of the inputs with the desired output.
- **Recognisers.** For every row with output $1$ write the "and" of the inputs, negating those that are $0$ there.
- **Union.** Join them with an "or".
- **Cleaning.** Two recognisers that differ in a single input merge: $(x\land b)\lor(x\land\bar b)=x$.
:::

Let us apply it to one column of addition. The two digits $a$, $b$ and the carry $c$ come in. The digit of the sum, $s$, and the new carry, $r$, come out, with $a+b+c=2r+s$.

| $a\,b\,c$ | $000$ | $001$ | $010$ | $011$ | $100$ | $101$ | $110$ | $111$ |
|---|---|---|---|---|---|---|---|---|
| $s$ | $0$ | $1$ | $1$ | $0$ | $1$ | $0$ | $0$ | $1$ |
| $r$ | $0$ | $0$ | $0$ | $1$ | $0$ | $1$ | $1$ | $1$ |

The carry is on in four rows. The recogniser of $111$ can be used several times, and merges with each of the other three: $011$ and $111$ give $b\land c$, $101$ and $111$ give $a\land c$, $110$ and $111$ give $a\land b$. Hence $r=(a\land b)\lor(a\land c)\lor(b\land c)$: there is a carry when at least two inputs are on. The sum changes whenever one input changes, no merging is possible, and we recognise $s=a\oplus b\oplus c$.

::: lettura Eleven plus six, column by column
{"w":420,"h":186,"items":[{"t":"poly","pts":[[84,70],[138,70],[138,118],[84,118]],"close":true,"c":"ax","w":2},{"t":"text","p":[111,101],"s":"+","c":"ax","size":24},{"t":"text","p":[98,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[98,38,98,68],"c":"force","w":2,"parte":"a"},{"t":"text","p":[124,30],"s":"0","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[124,38,124,68],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[111,120,111,150],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[111,172],"s":"0","c":"force2","size":20,"parte":"s"},{"t":"arrow","p":[82,94,55,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[69,84],"s":"1","c":"force4","size":17,"parte":"c"},{"t":"poly","pts":[[168,70],[222,70],[222,118],[168,118]],"close":true,"c":"ax","w":2},{"t":"text","p":[195,101],"s":"+","c":"ax","size":24},{"t":"text","p":[182,30],"s":"0","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[182,38,182,68],"c":"force","w":2,"parte":"a"},{"t":"text","p":[208,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[208,38,208,68],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[195,120,195,150],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[195,172],"s":"0","c":"force2","size":20,"parte":"s"},{"t":"arrow","p":[166,94,139,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[153,84],"s":"1","c":"force4","size":17,"parte":"c"},{"t":"poly","pts":[[252,70],[306,70],[306,118],[252,118]],"close":true,"c":"ax","w":2},{"t":"text","p":[279,101],"s":"+","c":"ax","size":24},{"t":"text","p":[266,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[266,38,266,68],"c":"force","w":2,"parte":"a"},{"t":"text","p":[292,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[292,38,292,68],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[279,120,279,150],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[279,172],"s":"0","c":"force2","size":20,"parte":"s"},{"t":"arrow","p":[250,94,223,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[237,84],"s":"1","c":"force4","size":17,"parte":"c"},{"t":"poly","pts":[[336,70],[390,70],[390,118],[336,118]],"close":true,"c":"ax","w":2},{"t":"text","p":[363,101],"s":"+","c":"ax","size":24},{"t":"text","p":[350,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[350,38,350,68],"c":"force","w":2,"parte":"a"},{"t":"text","p":[376,30],"s":"0","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[376,38,376,68],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[363,120,363,150],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[363,172],"s":"1","c":"force2","size":20,"parte":"s"},{"t":"arrow","p":[334,94,307,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[321,84],"s":"0","c":"force4","size":17,"parte":"c"},{"t":"arrow","p":[417,94,392,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[404,84],"s":"0","c":"force4","size":17,"parte":"c"},{"t":"text","p":[40,101],"s":"1","c":"force2","size":20,"parte":"s"},{"t":"text","p":[26,30],"s":"11","c":"muted","size":15},{"t":"text","p":[26,50],"s":"+ 6","c":"muted","size":15},{"t":"text","p":[30,172],"s":"= 17","c":"muted","size":15}]}
---
$$\parte{a}{1011_2+0110_2}=\parte{s}{10001_2}\qquad\parte{c}{r_{i+1}=(a_i\land b_i)\lor\big(r_i\land(a_i\oplus b_i)\big)}$$

[a] $1011_2,\;0110_2$ : the digits of the two numbers enter from above, one pair per column
[c] $r_{i+1}$ : the carry passes from right to left: it is born if $a_i$ and $b_i$ are on, it is passed on if only one is
[s] $10001_2$ : the digits of the sum come out below, and the last carry makes the fifth: $17$
:::

Connecting $n$ full adders in a row we obtain the **ripple-carry adder**. The same circuit subtracts: a signal $m$ is enough, which enters an $\oplus$ with every $b_i$ and also acts as the first carry. With $m=1$ it calculates $a+\bar b+1$, that is $a-b$ in two's complement.

A circuit is judged by two numbers: its **size**, how many gates it has, and its **depth**, how many the signal meets on the longest path. The first is paid for in area and energy, the second in time.

::: approfondimento Almost all functions are hard
Tables with $n$ inputs have $2^n$ rows, and in every row the output can be $0$ or $1$: the possible functions are $2^{2^n}$. With six inputs they are already $2^{64}$, about eighteen billion billion. Circuits with few gates are far fewer, because to describe one it is enough to say for every gate its type and where its two inputs come from. Comparing the two numbers, Shannon proved in 1949 that **almost all** functions of $n$ inputs require about $2^n/n$ gates. The count says that hard functions abound, and leaves us without an example: of no interesting function can we prove that it requires an enormous number of gates. Closing this distance is one of the great open problems of theoretical computer science.
:::

## The proofs {#dimostrazione}

**The chain really adds.** Let $A_k$ be the number formed by the last $k$ digits of $a$, $B_k$ the same for $b$, and $S_k$ for the sum. We prove by induction that $A_k+B_k=2^k\,r_k+S_k$. For $k=0$ it is $0=0$, with $r_0=0$. Going to $k+1$ we add $2^ka_k$ and $2^kb_k$. On the left we find $2^k(a_k+b_k+r_k)+S_k$. The full adder guarantees $a_k+b_k+r_k=2r_{k+1}+s_k$, hence the total is $2^{k+1}r_{k+1}+2^ks_k+S_k$, and the last two terms are $S_{k+1}$. $\square$

**The carries in a short time.** A column **generates** a carry if $g_i=a_i\land b_i$, and **propagates** it if $p_i=a_i\oplus b_i$. For a group of columns two analogous signals hold. If the left group has $(g,p)$ and the right one $(g',p')$, the union has $\big(g\lor(p\land g'),\;p\land p'\big)$: it generates if the left part generates, or if the right one generates and the left propagates. The operation is associative, hence the groups can be joined in pairs, as in a tournament. For $n$ columns $\lceil\log_2n\rceil$ rounds of two gates are enough, plus one gate at the beginning for $g_i$ and $p_i$ and one at the end for the sum. $\square$

## Worked examples {#esempi}

::: esempio The segment of a display
In a digital clock the bottom horizontal segment is on for the digits $0,2,3,5,6,8$ and, depending on the design, for $9$. The digits arrive in four bits $a\,b\,c\,d$. Find a short formula.

**The free rows.** The combinations from $10$ to $15$ never arrive: the output there can be whatever suits us. We light the $9$ too.

**The mergings.** With $a=1$ there are $8$, $9$ and free rows: $a$ is enough. The others: $0$ and $2$ give $\bar b\land\bar d$ (with the help of $8$ and $10$); $2$ and $3$ give $\bar b\land c$; $2$ and $6$ give $c\land\bar d$; there remains $5$, $\;b\land\bar c\land d$.

**The formula.** $y=a\lor(\bar b\land\bar d)\lor(\bar b\land c)\lor(c\land\bar d)\lor(b\land\bar c\land d)$. The check on the digits that are off: $1=0001$, $4=0100$ and $7=0111$ give $0$.
:::

::: esempio Thirteen gates instead of one hundred and twenty-nine
How deep is a $64$-digit adder built as a chain, and how deep one built as a tournament?

**As a chain.** The first carry arrives after three gates, every further column adds two: $3+2\cdot63=129$.

**As a tournament.** The last carry arrives after $1+2\cdot\log_264=13$ gates, and the program below confirms that no digit of the sum arrives later. The price is more gates: speed is bought with area.
:::

The program builds the two adders, carries with every signal its depth, checks a thousand random additions and counts the gates.

```python Two adders compared
import random

gates = 0

def gate(f, x, y):
    global gates
    gates += 1
    return f(x[0], y[0]), 1 + max(x[1], y[1])

AND, OR, XOR = (lambda x, y: x & y), (lambda x, y: x | y), (lambda x, y: x ^ y)

def chain(a, b):
    total, r = [], (0, 0)
    for x, y in zip(a, b):
        p, g = gate(XOR, x, y), gate(AND, x, y)
        total.append(gate(XOR, p, r))
        r = gate(OR, g, gate(AND, p, r))
    return total + [r]

def tournament(a, b):
    p = [gate(XOR, x, y) for x, y in zip(a, b)]
    G, P, d = [gate(AND, x, y) for x, y in zip(a, b)], p[:], 1
    while d < len(a):
        G2, P2 = G[:], P[:]
        for i in range(d, len(a)):
            G2[i] = gate(OR, G[i], gate(AND, P[i], G[i - d]))
            P2[i] = gate(AND, P[i], P[i - d])
        G, P, d = G2, P2, 2 * d
    return [p[0]] + [gate(XOR, p[i], G[i - 1]) for i in range(1, len(a))] + [G[-1]]

wires = lambda x, n: [(x >> i & 1, 0) for i in range(n)]
read = lambda s: sum(v << i for i, (v, _) in enumerate(s))

for n in (4, 16, 64):
    for circuit in (chain, tournament):
        for _ in range(1000):
            x, y = random.getrandbits(n), random.getrandbits(n)
            assert read(circuit(wires(x, n), wires(y, n))) == x + y
        gates = 0
        s = circuit(wires(0, n), wires(0, n))
        print(n, circuit.__name__, "gates", gates, "depth", max(v[1] for v in s))
>>> uscita
4 chain gates 20 depth 9
4 tournament gates 26 depth 5
16 chain gates 80 depth 33
16 tournament gates 194 depth 9
64 chain gates 320 depth 129
64 tournament gates 1154 depth 13
```

The chain remains the cheapest and its depth grows along with the digits. The tournament uses more gates and becomes only slightly deeper every time the digits double. Processors mix the two ideas according to the available space.

## Common mistakes {#errori}

::: errore Forgetting the incoming carry
Two digits alone are added with a half adder. In the middle of a number the things to be added are **three**, and the carry is one of them. A circuit tested only on additions without carries looks right and goes wrong at the first that has one.
:::

::: errore Counting the gates to measure the time
A circuit with a thousand gates side by side answers as fast as one with a single gate. The time depends on the depth. Adding gates can make a circuit **faster**, as the tournament shows.
:::

::: errore Merging rows that differ in two inputs
$011$ and $101$ have in common the last input on. Merging them into "$c$" would also light $001$, where the output was meant to stay off. Merging is allowed when only one input changes.
:::

## Exercises {#esercizi}

::: esercizio Following the carries [base]
Add $0111$ and $0011$ column by column, writing the carries. Check in base ten.
>>> soluzione
**From the right.** $1+1=10$: $0$ and carry $1$. $\;1+1+1=11$: $1$ and carry $1$. $\;1+0+1=10$: $0$ and carry $1$. $\;0+0+1=1$.
---
**The result.** $1010=10$, and indeed $7+3=10$.
:::

::: esercizio One table, one circuit [base]
An output on three inputs $a\,b\,c$ is on for $010$, $011$ and $110$. Write the recognisers, then merge them.
>>> soluzione
**The recognisers.** $\bar a\land b\land\bar c$, $\;\bar a\land b\land c$, $\;a\land b\land\bar c$.
---
**The mergings.** $010$ and $011$ give $\bar a\land b$; $010$ and $110$ give $b\land\bar c$. In all $y=b\land(\bar a\lor\bar c)=b\land\overline{a\land c}$: two gates, a NAND and an "and".
:::

::: esercizio The larger of the two [medio]
Two numbers of two digits, $a_1a_0$ and $b_1b_0$. Find a formula that is on when the first is greater than the second.
>>> soluzione
**The reasoning.** The first digit where they differ decides. $a>b$ if $a_1=1$ and $b_1=0$, or if $a_1=b_1$ and $a_0=1$, $b_0=0$.
---
**The formula.** $y=(a_1\land\bar b_1)\lor\big(\overline{a_1\oplus b_1}\land a_0\land\bar b_0\big)$. It lights $6$ rows out of $16$: the pairs with $a>b$ are $1+2+3=6$.
:::

::: esercizio Multiplying by three [medio]
How is $3x$ calculated with a single adder? And $10x$ with two shifts and one adder? How many bits does the result need if $x$ has eight?
>>> soluzione
**By three.** $3x=2x+x$, and $2x$ is $x$ with the wires moved by one place: no gate.
---
**By ten.** $10x=8x+2x$: shifts of three places and of one, then an addition.
---
**The bits.** $3\cdot255=765<1024$: ten. $\;10\cdot255=2550<4096$: twelve.
:::

::: esercizio A free check on overflow [avanzato]
In a ripple-carry adder for signed numbers, let $r_{n-1}$ be the carry that **enters** the last column and $r_n$ the one that **leaves** it. Prove that there is overflow exactly when $r_{n-1}\oplus r_n=1$.
>>> soluzione
**The last column.** The sign digits are $a$, $b$, and the sign digit of the result is $s=a\oplus b\oplus r_{n-1}$. Overflow means $a=b$ and $s\neq a$.
---
**If $a=b$.** Then $s=r_{n-1}$. The outgoing carry is $r_n=a$, because with two equal digits the carry copies them. Hence $s\neq a$ is equivalent to $r_{n-1}\neq r_n$.
---
**If $a\neq b$.** The carry is propagated, $r_n=r_{n-1}$, and overflow is excluded. The two conditions coincide in every case. $\square$
:::

## Did you get it? {#domande}

::: domanda How many rows
A circuit has five inputs and one output. How many rows does its table have?
( ) $10$ | It would be two per input, counting every input on its own.
( ) $25$ | It is the square, which counts the pairs.
(x) $32$ | Every input doubles the combinations: $2^5$.
:::

::: domanda The critical path
A circuit has two parts side by side: one with ten gates in a row, one with three. How is it made faster?
(x) By shortening the row of ten. | The time of the circuit is that of the longest path.
( ) By removing gates from the part with three. | That part has already finished and waits for the other.
( ) By reducing the total number of gates. | It saves area, and the time depends on the longest row.
:::

::: domanda The same machine to subtract
To calculate $a-b$ with an adder the bits of $b$ are flipped and the first carry is set to $1$. Why?
( ) Because this way the carries go from left to right. | The direction of the carries stays the same.
(x) Because $\bar b+1=-b$ in two's complement. | The initial carry adds the missing one.
( ) Because the carry signals that the result is negative. | The sign is read in the first digit of the result.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Table, recognisers, union, mergings: a method that always works.
- Full adder: $s=a\oplus b\oplus c$, carry when at least two inputs are on.
- Size is paid for in area, depth in time.
- As a chain the depth grows like $n$, as a tournament like $\log n$.
:::

**Before this lesson**: [Logic gates](unit:logica-digitale-1), [Signed integers and two's complement](unit:rappresentazione-dellinformazione-2).

**After this lesson**: [Synchronous memories and the clock signal](unit:logica-digitale-3).

**Further reading**: D. Harris and S. Harris, *Digital Design and Computer Architecture*, chapters 2 and 5.
