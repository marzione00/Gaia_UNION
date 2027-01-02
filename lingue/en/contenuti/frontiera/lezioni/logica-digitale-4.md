---
unit: logica-digitale-4
titolo: Finite-state machines
sottotitolo: Gates and registers together make a traffic light, a counter, a memory, and the heart of a processor
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Push-button pedestrian light
In front of a school the cars have the green light. When somebody presses the button yellow comes, then red with the go for pedestrians, then green again. With how many flip-flops and how many gates is it built? And what happens if an electrical disturbance takes the flip-flops into a combination that nobody had foreseen?
:::

A traffic light must know two things: where it is now and what comes next. The first is held by the registers, the second is calculated by the gates. Every circuit that acts in time, from the counter of a lift to the processor of a phone, has this same shape.

## The idea in words {#idea}

::: idea A square and a rule for the move
Think of a board game with few squares. The piece stands on a square, and a sheet says for every square where to go, depending on the die. The square is the **state**, the sheet is a truth table, the die is the input. At every clock tick the piece makes one move.
:::

To build it, number the squares, write the numbers in base two, and put every digit in a flip-flop. The sheet of rules becomes a network of gates with the method of the lesson [Truth tables and circuit synthesis](unit:logica-digitale-2). The game is ready.

The analogy has two limits.

- In a game the piece is always on a drawn square. With two flip-flops the combinations are four, and if the squares are three one is left over, and it must be provided for.
- A player can wait for their turn. The circuit moves at every tick, even when the move is "stay where you are".

## The guided experiment {#esperimento}

::: previsione Counter with enable
A counter with three flip-flops moves on by one at every tick when the input `on` is on, and stays still when it is off. It starts from $0$ and receives $1,1,0,1,1,1,1,1,1$. Which number does it show after these nine ticks?
( ) $9$, one per tick.
( ) $8$, one for every input that is on.
(x) $0$
( ) $7$, the maximum it can write.
>>> esito
The inputs that are on are eight. With three flip-flops the numbers from $0$ to $7$ are written, and after seven we return to zero: $8$ becomes $0$. Nobody programmed the return, which comes from the last carry falling into the void.
:::

::: laboratorio porte
{"vista":"onda","rete":"contatore","segnali":{"on":"1101111110"}}
---
Move forward one tick at a time and read the three rows as a number in base two. How often does the lowest row change? And the one above? Touch the first row to stop and restart the counter: what happens to the values when `on` is off?
:::

The units digit flips at every tick, the twos digit every two ticks, the fours digit every four. A digit changes when all those on its right are on, and this is exactly the rule that the gates of the counter calculate.

## The formalism {#formalismo}

::: definizione State machine
A **state machine** consists of a finite set of states, one of which is initial, of a function that to state and input associates the next state, and of a function that to every state associates the outputs. With $n$ flip-flops the possible states are at most $2^n$.
:::

It is the same object as the [automata](unit:automi-2), which there serve to recognise words. Here we are interested in building it.

::: lettura The present generates the future
{"w":420,"h":250,"items":[{"t":"poly","pts":[[120,26],[300,26],[300,98],[120,98]],"close":true,"c":"force","w":2.4,"parte":"l"},{"t":"text","p":[210,58],"s":"gates","c":"force","size":18,"parte":"l"},{"t":"text","p":[210,80],"s":"what comes next","c":"force","size":13,"parte":"l"},{"t":"poly","pts":[[150,146],[270,146],[270,192],[150,192]],"close":true,"c":"force2","w":2.4,"parte":"m"},{"t":"text","p":[210,175],"s":"memory","c":"force2","size":18,"parte":"m"},{"t":"arrow","p":[22,46,118,46],"c":"force3","w":2.4,"parte":"i"},{"t":"text","p":[66,36],"s":"inputs","c":"force3","size":15,"parte":"i"},{"t":"arrow","p":[302,46,400,46],"c":"force4","w":2.4,"parte":"u"},{"t":"text","p":[352,36],"s":"outputs","c":"force4","size":15,"parte":"u"},{"t":"poly","pts":[[300,80],[350,80],[350,169],[276,169]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[290,169,272,169],"c":"force2","w":2.4,"parte":"m"},{"t":"text","p":[384,130],"s":"next","c":"force2","size":15,"parte":"m"},{"t":"poly","pts":[[148,169],[70,169],[70,80],[112,80]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[104,80,118,80],"c":"force2","w":2.4,"parte":"m"},{"t":"text","p":[36,130],"s":"present","c":"force2","size":15,"parte":"m"},{"t":"poly","pts":[[196,192],[210,178],[224,192]],"c":"ax","w":0.1},{"t":"arrow","p":[210,222,210,194],"c":"ax","w":2,"parte":"k"},{"t":"text","p":[210,240],"s":"clock","c":"ax","size":15,"parte":"k"}]}
---
$$\parte{m}{q_{t+1}}=\parte{l}{\delta}\big(\parte{m}{q_t},\parte{i}{x_t}\big)\qquad\parte{u}{y_t}=\lambda(q_t)\qquad\parte{k}{t\to t+1}$$

[m] $q$ : the register: it keeps the present state until the clock ticks
[l] $\delta$ : the network of gates that calculates the next state
[i] $x$ : the inputs of the moment, for example the button
[u] $y$ : the outputs, for example the lamps
[k] $t\to t+1$ : the clock turns the calculated future into the new present
:::

::: legge Design procedure
- List the states, asking what the circuit must **remember**.
- Write the table: state, inputs, next state.
- Give the states numbers in base two, with at least $\lceil\log_2(\text{states})\rceil$ flip-flops.
- From every digit of the next state derive a formula, and likewise from the outputs.
- Check what the leftover combinations do, and decide how to enter the initial state.
:::

**Memory.** To keep many numbers the registers are put in a column. An **address** of $k$ bits enters a decoder, which lights one row out of $2^k$: that row is connected to the data wires, and can be read or written. It is the structure of main memory, with cells even simpler than a latch: a tiny capacitor and a transistor.

**The arithmetic unit.** A single block receives two numbers and a code $o$ of a few bits that says what to do with them.

| $o$ | $00$ | $01$ | $10$ | $11$ |
|---|---|---|---|---|
| result | $a+b$ | $a-b$ | $a\land b$ | $a\lor b$ |

Inside, the four results are all calculated together and a four-input selector, controlled by $o$, lets one through. It looks like a waste, and it saves time: nobody has to wait to know which will be needed.

Putting together a register, an arithmetic unit and a memory containing the codes $o$, we obtain a machine that carries out a list of operations. A counter says which row has been reached. That list is a **program**.

::: approfondimento Evolution of integrated processors
In 1971 Intel put on sale the 4004, a whole processor on a single piece of silicon, with about $2300$ transistors and four-bit numbers. Six years earlier Gordon Moore, who was to be among the founders of Intel, had observed that the number of components per circuit was doubling every year; in 1975 he corrected the forecast to every two. In half a century the doublings have been about twenty-five, and $2300\cdot2^{25}\approx7.7\cdot10^{10}$: the largest circuits of today exceed a hundred billion. Moore's "law" is an economic observation, which became a common goal of the industry. Since about 2005 clock frequency has almost stopped growing, because the heat was too much, and the extra transistors serve to put more processors on the same piece.
:::

## The proofs {#dimostrazione}

**The rule of the counter.** Adding one to $q_{n-1}\dots q_0$ is an addition with initial carry $1$ and zero second addend. The carry that enters column $i$ is $r_i=q_{i-1}\land\dots\land q_0$, because a column with $b=0$ passes the carry on only if its digit is on. The new digit is $q_i\oplus r_i$. With the input `on` in place of the first carry, when the counter is stopped every $r_i$ is $0$ and the digits stay. $\square$

**Without inputs we end in a loop.** A machine with $n$ flip-flops and without inputs goes through the states $q_0,q_1,q_2,\dots$ Among the first $2^n+1$ two are equal, by the pigeonhole principle. From there on history repeats identically, because the state decides everything that follows. Hence every closed circuit is sooner or later periodic, with period at most $2^n$. $\square$

## Worked examples {#esempi}

::: esempio Synthesis of a traffic-light controller
Build the circuit of the problem, with the button $p$ as input.

**The states.** Green $00$, yellow $01$, red $10$: three states, two flip-flops $q_1q_0$.

**The table.** From $00$ with $p=0$ we stay in $00$, with $p=1$ we go to $01$. From $01$ we go to $10$, from $10$ to $00$, whatever $p$ is.

**The formulas.** The first new digit is on only after yellow: $d_1=q_0$, where $q_1=0$ can be neglected. The second only from green with the button: $d_0=\overline{q_1\lor q_0}\land p$. Two gates in all.

**The leftover combination.** From $11$ the formulas give $d_1=1$, $d_0=0$: red, then green. A disturbance repairs itself in two ticks, going through red.
:::

::: esempio Organisation of a $1024$-byte memory
A memory holds $1024$ bytes. How many address wires does it have? How many outputs does the decoder have? How are they reduced?

**In a column.** $1024=2^{10}$: ten address wires, a decoder with $1024$ outputs, $8$ cells per row.

**In a square.** The $8192$ cells are arranged in $64$ rows of $128$. Six bits choose the row with a decoder of $64$ outputs. The other four choose, with eight sixteen-input selectors, the byte within the row. The long wires get shorter, and reading neighbouring bytes becomes quick, because the row is already open.
:::

The program simulates the traffic light with its two formulas, then a machine with a register, an arithmetic unit and a program in memory.

```python A traffic light and a machine that executes
colours = {0b00: "green", 0b01: "yellow", 0b10: "red", 0b11: "?"}

def following(q, p):
    q1, q0 = q >> 1, q & 1
    return q0 << 1 | (int(not (q1 or q0)) & p)

q = 0
for p in (0, 1, 0, 0, 0):
    q = following(q, p)
    print(colours[q], end=" ")
print("| from 11:", colours[following(0b11, 0)])

def compute(o, a, b):
    return [a + b, a - b, a & b, a | b][o] % 256

program = [(0b00, 7), (0b00, 5), (0b01, 3), (0b10, 0b1100), (0b11, 0b0001)]
a = 0
for line, (o, b) in enumerate(program):
    a = compute(o, a, b)
    print(line, format(o, "02b"), b, "->", a)
>>> uscita
green yellow red green green | from 11: red
0 00 7 -> 7
1 00 5 -> 12
2 01 3 -> 9
3 10 12 -> 8
4 11 1 -> 9
```

The first run starts from green, waits for the button and goes round. In the second part the meaning of every line is all in the two bits of the code: changing the list the same machine calculates something else. It is the idea from which the station [From the program to the instructions](unit:istruzioni-e-assembly-1) begins.

## Common mistakes {#errori}

::: errore State confused with output
Two states can light the same lamps and have different futures: the red that has "just come on" and the red that is "about to end". The state is what is needed to decide what follows, and an equal output can hide many of them.
:::

::: errore Unused state codes
With five states and three flip-flops three combinations are left over. If two of them send to each other, a disturbance can trap the circuit for ever. The check takes a few minutes, and must be made before building.
:::

::: errore Contact bounce
The contact of a button bounces for a few thousandths of a second, and a fast counter counts dozens of presses. Moreover the signal arrives without respect for the clock. It is passed through two flip-flops, then the value is accepted only if it stays the same for a few thousandths.
:::

## Exercises {#esercizi}

::: esercizio Number of memory elements for the states [base]
How many flip-flops are needed for a machine with $5$ states? And for a counter that reaches $59$? How many combinations are left over in each case?
>>> soluzione
**Five states.** $2^2<5\le2^3$: three flip-flops, three extra combinations.
---
**Up to $59$.** The values are $60$, and $2^5<60\le2^6$: six flip-flops, four extra.
:::

::: esercizio Execution of a state table [base]
The traffic light of the example starts from green and receives $p=1,1,1,1,1,1$. Which colours follow one another? How long does green last at least between two calls?
>>> soluzione
**The colours.** Yellow, red, green, yellow, red, green.
---
**The green.** One tick only: with the button stuck the cars would hardly pass. In a real traffic light green has a minimum duration, and more states are needed to count it.
:::

::: esercizio Sequence recogniser [medio]
A machine receives one bit per tick and lights its output when the last three were $1,1,0$. Find the states and the table.
>>> soluzione
**What to remember.** How much of the word has already arrived: $N$, nothing; $A$, one $1$; $B$, two or more $1$s in a row; $T$, found.
---
**The table.** With $1$: $N\to A$, $A\to B$, $B\to B$, $T\to A$. With $0$: $N\to N$, $A\to N$, $B\to T$, $T\to N$. The output is on in $T$.
---
**A test.** $1,1,1,0,1,1,0$: the states are $A,B,B,T,A,B,T$. Two findings, correct.
:::

::: esercizio Modulo-six counter [medio]
A three-digit counter $q_2q_1q_0$ must go $0,1,2,3,4,5$ and return to $0$. Find the formula that recognises the last value, and say how to use it to start again. What happens if at power-on the counter is in $6$ or in $7$?
>>> soluzione
**Recognising five.** $101$: $f=q_2\land q_0$, because $q_1$ is superfluous among the values used.
---
**Starting again.** Every input becomes $d_i\land\bar f$: when $f$ is on $000$ enters in place of the next value.
---
**The leftover combinations.** From $6=110$ we have $f=0$ and go to $7$. From $7=111$ we have $f=1$ and return to $0$. In two ticks at most the counter comes back into the loop.
:::

::: esercizio Limit of a finite-state machine [avanzato]
A machine with $n$ flip-flops reads open and closed brackets, one per tick, and at the end must light its output if they are balanced. Prove that it goes wrong on some input, however large $n$ is. Why then does a real computer check the brackets of a program without difficulty?
>>> soluzione
**Two confused beginnings.** Consider the inputs made of $0,1,\dots,2^n$ open brackets. They are $2^n+1$ and the states $2^n$: two different beginnings, with $i<j$ open ones, lead to the same state.
---
**The same continuation.** Add $i$ closed brackets to both. The final state is equal, hence so is the answer. The first input is balanced and the second is not: in one case the machine goes wrong. $\square$
---
**The real computer.** It too has a finite number of states, enormous: with a gigabyte of memory they are $2^{8\cdot10^9}$. The limit exists, and no program written by people has enough brackets to reach it.
:::

## Did you get it? {#domande}

::: domanda States of a vending machine
A vending machine sells drinks for one euro and accepts $20$ and $50$ cent coins. What must its state contain?
( ) The number of coins. | Two of $20$ and two of $50$ would be confused.
( ) The list of the coins in the order they entered. | It works, and remembers more than necessary.
(x) The amount inserted so far. | It is enough to decide what follows, however it was reached.
:::

::: domanda Operation selection
In an arithmetic unit the operation code goes to a selector. What does the selector do?
(x) It lets one of the results already calculated through. | The bits of the code are its controls.
( ) It puts the operations in order one after the other. | The order is decided by the program, line by line.
( ) It switches on the circuits of the wanted operation and off the others. | In the simple design they all calculate all the time.
:::

::: domanda Capacity and address lines
One address wire is added to a memory. What changes?
( ) One row is added. | Every previous address generates two.
( ) Every cell contains one more bit. | The width of a row depends on the data wires.
(x) The reachable cells double. | With $k+1$ bits the addresses are $2^{k+1}$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Register for the present, gates for the future: it is the shape of every state machine.
- States, table, encoding, formulas, leftover combinations: five steps for designing.
- A memory is a decoder in front of rows of cells.
- A code chooses the operation: the idea of program is born here.
:::

**Before this lesson**: [Synchronous memories and the clock signal](unit:logica-digitale-3), [Deterministic finite automata](unit:automi-1).

**After this lesson**: [From the program to the instructions](unit:istruzioni-e-assembly-1).

**Further reading**: N. Nisan and S. Schocken, *The Elements of Computing Systems*, chapters 2, 3 and 5.
