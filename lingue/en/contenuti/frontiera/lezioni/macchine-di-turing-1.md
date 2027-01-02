---
unit: macchine-di-turing-1
titolo: Definition of a Turing machine
sottotitolo: Read one square, write one, move by one: enough for every computation we can imagine
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Definition of computation
In $1900$ David Hilbert asked mathematicians for a procedure to decide whether certain equations have solutions. Finding it would mean writing it down. And proving that there is **none**? We would have to speak of all possible procedures, including those that nobody has yet invented. To do so we need a definition of "procedure" so simple that we can reason about it and so broad that nothing is left out. What is the bare minimum needed to compute?
:::

A [finite automaton](unit:automi-1) only reads, and has little memory. A [stack](unit:grammatiche-e-analizzatori-4) uses up what it remembers. One thing is missing: being able to **rewrite** and go back.

## The idea in words {#idea}

::: idea A very orderly clerk
In $1936$ Alan Turing, aged twenty-three, tried to imagine what a person does while carrying out a calculation with paper and pencil. They look at few squares at a time. They have in mind a phase of the work: "I am carrying", "I am looking for the end". Based on these two things, and on nothing else, they write a symbol, move their gaze a little and pass to another phase. The phases are finite in number, paper can always be added. Take away the person: a **machine** is left.
:::

The analogy has two limits.

- A person gets tired, gets bored, guesses shortcuts. The machine has only its table, and goes on even when anyone would have understood that it is pointless.
- We write on sheets, in two dimensions. Turing laid the paper out in a **strip** of squares: it is awkward and takes nothing away, because every sheet can be copied in a row.

## The guided experiment {#esperimento}

::: previsione Increment of a binary number
The machine must add $1$ to a number written in binary. The head starts on the first digit on the left. How many states are needed, besides the one in which it stops?
( ) One for every digit of the number.
(x) Two: one to go to the end, one to carry.
( ) Ten.
( ) It is impossible with a fixed number of states.
>>> esito
First we scan up to the blank square after the last digit. Then we come back: every $1$ becomes $0$ and the carry goes on, the first $0$ becomes $1$ and it is all over. Two phases, for numbers of any length: the length is on the tape.
:::

::: laboratorio turing
{"macchina":"incremento","parola":"1011","scelte":["incremento","somma","uguali","palindromi"]}
---
Follow the tape and the lit row of the table. With `1111`, what happens beyond the left edge? Then choose the words with as many $a$ as $b$: how does the machine count without numbers?
:::

The machine for $a^nb^n$ marks one $a$ and one $b$ at a time, going to and fro. A finite automaton was incapable of it: the whole difference lies in being able to leave marks.

## The formalism {#formalismo}

::: definizione Turing machine
It is given by a finite set of **states** $Q$, a tape alphabet $\Gamma$ containing the blank square $\sqcup$, an initial state $q_0$, two halting states (yes and no), and a **table** $\delta(q,a)=(q',b,m)$ with $m\in\{\leftarrow,\rightarrow,\cdot\}$.
:::

The tape is infinite in both directions and, at every instant, almost entirely blank. At the start it contains the input word, with the head on the first symbol.

::: lettura One row of the table
{"w":340,"h":202,"items":[{"t":"poly","pts":[[110,58],[150,58],[150,98],[110,98]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[130.0,84.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[150,58],[190,58],[190,98],[150,98]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[170.0,84.65],"s":"0","c":"muted","size":19},{"t":"poly","pts":[[190,58],[230,58],[230,98],[190,98]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[210.0,84.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[230,58],[270,58],[270,98],[230,98]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[250.0,84.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[230,58],[270,58],[270,98],[230,98]],"close":true,"c":"force2","w":2.8,"parte":"a"},{"t":"text","p":[250,85],"s":"1","c":"force2","size":19,"parte":"a"},{"t":"arrow","p":[250,32,250,54],"c":"force","w":2.6,"parte":"q"},{"t":"text","p":[258,44],"s":"carry","c":"force","size":15,"a":"start","parte":"q"},{"t":"poly","pts":[[110,152],[150,152],[150,192],[110,192]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[130.0,178.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[150,152],[190,152],[190,192],[150,192]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[170.0,178.65],"s":"0","c":"muted","size":19},{"t":"poly","pts":[[190,152],[230,152],[230,192],[190,192]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[210.0,178.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[230,152],[270,152],[270,192],[230,192]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[250.0,178.65],"s":"0","c":"muted","size":19},{"t":"poly","pts":[[230,152],[270,152],[270,192],[230,192]],"close":true,"c":"force3","w":2.8,"parte":"b"},{"t":"text","p":[250,179],"s":"0","c":"force3","size":19,"parte":"b"},{"t":"arrow","p":[210,126,210,148],"c":"force","w":2.6,"parte":"q"},{"t":"text","p":[218,138],"s":"carry","c":"force","size":15,"a":"start","parte":"q"},{"t":"arrow","p":[250,114,214,114],"c":"force4","w":2.6,"parte":"m"},{"t":"text","p":[20,84],"s":"before","c":"muted","size":15,"a":"start"},{"t":"text","p":[20,178],"s":"after","c":"muted","size":15,"a":"start"}]}
---
$$\delta(\,\parte{q}{\text{carry}},\;\parte{a}{1}\,)=(\,\parte{q}{\text{carry}},\;\parte{b}{0},\;\parte{m}{\leftarrow}\,)$$

[q] $\text{carry}$ : the phase of the work, which here stays the same
[a] $1$ : the symbol under the head
[b] $0$ : the one that replaces it
[m] $\leftarrow$ : the head goes one square to the left
:::

::: definizione Configuration
It is the complete snapshot of an instant: what is written on the tape, where the head is, the state. We write $u\,q\,v$: to the left of the head there is $u$, from the head onwards $v$.
:::

A **computation** is a succession of configurations, each obtained from the previous one with the table. Three are possible: it halts in yes, it halts in no, or it **never halts**. The third possibility was missing in finite automata, and will be the protagonist of the next lessons.

::: metodo Design of a machine
1. Describe the phases in words: "scan to the end", "go back to the mark", "check". Every phase is a state.
2. What must be remembered in **few** variants goes in the state: "I have seen an $a$".
3. What grows with the input goes on the tape, even with extra symbols: an $X$ over the $a$ already counted.
4. For every state ask yourself what happens with **every** symbol, the blank square included.
:::

::: approfondimento Alan Turing and the notion of algorithm
Turing came to the problem by attending a course in Cambridge, in which the lecturer asked whether there was a "mechanical" procedure to decide every mathematical statement. He took the word literally and imagined a machine. The article came out at the end of $1936$. A few months earlier, in Princeton, Alonzo Church had answered the same question with a system made of functions alone, which we shall meet in the [lambda calculus](unit:lambda-calcolo-tipi-e-correttezza-1). The two methods were very far apart, and Turing proved that they compute exactly the same things. When the first electronic computer with its program in memory was switched on, twelve years later, its theory was already written.
:::

## The proofs {#dimostrazione}

Even such a small machine can be proved correct, with an invariant for every state.

::: legge Correctness of the successor machine
Starting from the binary writing of $n$, the two-state machine halts with the binary writing of $n+1$.
:::

**The state "scan".** It leaves the tape as it is and goes right; the word is finite, so it reaches the blank square, goes back by one and passes to "carry" on the last digit.

**The state "carry".** Invariant: to the right of the head, in $k$ squares, $0\dots0$ is written, where the initial number had $1\dots1$; and **one is still to be added** to the digit under the head. At the start $k=0$. If the head reads $1$, then $1+1$ makes $0$ with a carry: we write $0$ and move, and the invariant holds with $k+1$. If it reads $0$ or the blank square, we write $1$ and the sum is over: the $k$ digits were worth $2^k-1$, now they are worth $0$, and the new digit adds $2^k$. In all $+1$. The digits on the left are untouched.

**It halts.** Every step in "carry" goes left, and after the first digit it finds the blank square. $\square$

## Worked examples {#esempi}

::: esempio Configurations of a computation
Write the configurations on $101$, with $s$ for "scan" and $r$ for "carry".

**To the end.** $s101$, $1s01$, $10s1$, $101s\sqcup$.

**The way back.** $10r1$, $1r00$, and finally $1\,\text{done}\,10$: on the tape $110$.

**The count.** Six steps: four to reach the end and turn round, one for the carry, one to write. With $n$ digits, of which the last $k$ equal to $1$, they are $n+k+2$.
:::

A few lines are enough to run any machine: the tape is a dictionary, the table another.

```python One simulator, two machines
def run(table, word, state, limit=1000):
    tape = dict(enumerate(word))
    head = steps = 0
    while (state, tape.get(head, " ")) in table and steps < limit:
        state, tape[head], move = table[state, tape.get(head, " ")]
        head += move
        steps += 1
    return "".join(tape[k] for k in sorted(tape)).strip(), state, steps

add_one = {
    ("scan", "0"): ("scan", "0", 1), ("scan", "1"): ("scan", "1", 1), ("scan", " "): ("carry", " ", -1),
    ("carry", "1"): ("carry", "0", -1), ("carry", "0"): ("done", "1", 0), ("carry", " "): ("done", "1", 0),
}
pairs = {
    ("mark a", "a"): ("mark b", "X", 1), ("mark a", "Y"): ("check", "Y", 1), ("mark a", " "): ("yes", " ", 0),
    ("mark b", "a"): ("mark b", "a", 1), ("mark b", "Y"): ("mark b", "Y", 1), ("mark b", "b"): ("return", "Y", -1),
    ("return", "a"): ("return", "a", -1), ("return", "Y"): ("return", "Y", -1), ("return", "X"): ("mark a", "X", 1),
    ("check", "Y"): ("check", "Y", 1), ("check", " "): ("yes", " ", 0),
}
for n in (5, 7, 1023):
    written, _, steps = run(add_one, f"{n:b}", "scan")
    print(n, "->", int(written, 2), "in", steps)
for w in ("aabb", "aab", "abab", "a" * 10 + "b" * 10):
    _, state, steps = run(pairs, w, "mark a")
    print(f"{w:21}{state == 'yes'!s:6}", steps)
>>> uscita
5 -> 6 in 6
7 -> 8 in 8
1023 -> 1024 in 22
aabb                 True   13
aab                  False  7
abab                 False  4
aaaaaaaaaabbbbbbbbbb True   221
```

When the table is silent, the machine halts where it is: if the state is other than "yes" the word is rejected. On $20$ symbols going to and fro costs $221$ steps: the work grows like the square.

## Common mistakes {#errori}

::: errore Unbounded quantity encoded in the states
A state "I have seen $5$ letters $a$", one for $6$, one for $7$: infinitely many states would be needed. The table is finite, written before knowing the input. Unlimited counts go on the tape.
:::

::: errore Neglected blank symbol
The end of the word is recognised only like this. A missing row for $\sqcup$ stops the machine halfway through its work, or sends it to the right for ever.
:::

::: errore Unbounded tape understood as actual infinity
At every instant the written squares are finite in number. What counts is that one can always be added: a real computer stops for lack of memory, and the question "can it be computed?" concerns the method, before the warehouse.
:::

## Exercises {#esercizi}

::: esercizio Trace of the increment [base]
On the word $011$ write all the configurations of the machine that adds one. How many steps does it take?
>>> soluzione
**To the end.** $s011$, $0s11$, $01s1$, $011s\sqcup$.
---
**The way back.** $01r1$, $0r10$, $r000$, then $1$ is written: tape $100$.
---
**The steps.** $n+k+2=3+2+2=7$.
:::

::: esercizio Machine for parity [base]
Write the table of a machine that accepts the words of only $1$ of even length. Is writing needed?
>>> soluzione
**The states.** $P$, even so far, initial; $D$, odd.
---
**The table.** $\delta(P,1)=(D,1,\rightarrow)$, $\delta(D,1)=(P,1,\rightarrow)$, $\delta(P,\sqcup)=(\text{yes},\sqcup,\cdot)$, $\delta(D,\sqcup)=(\text{no},\sqcup,\cdot)$.
---
**Without writing.** The machine rewrites what it reads and always goes right: it is a finite automaton. Every finite automaton is a Turing machine of this kind.
:::

::: esercizio Decrement of a binary number [medio]
Modify the increment machine so that it subtracts $1$ from a positive number in binary. What is left written starting from $1000$?
>>> soluzione
**The new rows.** After "scan", the state "borrow": $\delta(p,0)=(p,1,\leftarrow)$, $\delta(p,1)=(\text{done},0,\cdot)$.
---
**The reason.** Subtracting one from $0$ gives $1$ and asks for a loan from the digit on the left.
---
**The result.** $0111$: it is worth $7$, with an extra zero in front. To remove it one more phase is needed.
:::

::: esercizio Doubling of a unary number [medio]
Describe in words, phase by phase, a machine that turns $n$ strokes into $2n$ strokes. Roughly how many states do you need, and how does the number of steps grow?
>>> soluzione
**The idea.** For every original stroke one is added at the end, with a different mark to tell them apart.
---
**The phases.** Look for the first $1$ and change it into $X$; scan to the first blank square and write $Y$; go back to the last $X$ and start again to its right. When there are no more $1$, turn $X$ and $Y$ into $1$.
---
**The cost.** Four or five states. Every round covers about $2n$ squares, and the rounds are $n$: steps of the order of $n^2$.
:::

::: esercizio Number of possible tables [avanzato]
Count the possible tables with $n$ states, plus a halting one, and two symbols ($\sqcup$ and $1$), when at every step the head must move right or left. How many are there for $n=1,2,3$? What follows about their set, as $n$ varies?
>>> soluzione
**The cells.** Every pair (state, symbol read) asks for an answer: $2n$ cells.
---
**The answers.** Symbol to write ($2$), move ($2$), new state ($n+1$): $4(n+1)$. In all $\bigl(4(n+1)\bigr)^{2n}$.
---
**The numbers.** $8^2=64$, $12^4=20\,736$, $16^6=16\,777\,216$.
---
**The set.** For every $n$ they are finite in number, so they can all be put in a single numbered list: first those with one state, then with two, and so on. The machines are [countable](unit:insiemi-e-relazioni-3), and this will be enough to prove that they do not reach everywhere.
:::

## Did you get it? {#domande}

::: domanda Data that determine a move
What does a Turing machine look at to decide its next move?
( ) The whole tape. | It sees a single square at a time.
(x) The state and the symbol under the head. | They are the two entries with which we look into the table.
( ) The state and everything it has read so far. | The past counts only for the marks it has left.
:::

::: domanda Difference from a finite automaton
What is the extra ability that makes it possible to recognise $a^nb^n$?
(x) Writing on the tape and going back to reread. | The marks act as unlimited memory.
( ) Having more states. | Their number stays fixed, as in automata.
( ) Reading faster. | Speed does not change what can be recognised.
:::

::: domanda Possible outcomes of a computation
A machine reads a word. What are the possible outcomes?
(x) Yes, no, or working for ever. | The third case is the one that will make so many questions hard.
( ) Yes, no, or an error for lack of memory. | The tape can always be extended.
( ) Yes or no, because the table is finite. | A finite table can make it go round in circles for ever.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A Turing machine reads a square, rewrites its symbol, moves by one and changes state, following a finite table.
- States remember the phases, the tape remembers everything that grows.
- A configuration is the snapshot of an instant: tape, head, state.
- There are three outcomes, and one is going on for ever.
:::

**Before this lesson**: [Deterministic finite automata](unit:automi-1), [Specification and correctness of a program](unit:fondamenti-di-programmazione-2).

**After this lesson**: [Decidability and recognisability](unit:macchine-di-turing-2).

**Further reading**: A. M. Turing, *On Computable Numbers, with an Application to the Entscheidungsproblem*, 1936; C. Petzold, *The Annotated Turing*, 2008.
