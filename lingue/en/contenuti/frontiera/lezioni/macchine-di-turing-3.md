---
unit: macchine-di-turing-3
titolo: The universal machine and the Church-Turing thesis
sottotitolo: A table is a text, a text fits on a tape, and a single machine can read those of the others
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Existence of a universal machine
A blender blends, an iron irons. A [Turing machine](unit:macchine-di-turing-1) that adds can only add: to multiply we build another, with another table. The telephone in your pocket is a calculator, a map, a piano, and the circuits stay the same. How can a machine, built only once, do the work of all of them, including those that nobody has yet thought of?
:::

## The idea in words {#idea}

::: idea The pianist and the score
A musical box plays one melody: it is in the teeth of the cylinder, and to change it we change the cylinder. A pianist plays any melody, provided someone gives them a **score**. The score is paper: it is copied, sent, corrected, a new one is written. The pianist has learnt a single thing, difficult and fixed: **reading scores**. The machine of this lesson is the pianist. The score is the table of another machine, written on the tape beside the data.
:::

The analogy has two limits.

- A pianist interprets. The universal machine repeats step by step what the other would do, mistakes included: if that one does not halt, neither does it.
- A score speaks of notes, never of pianists. A table written on the tape is a datum like the others: the universal machine can receive **itself**.

## The guided experiment {#esperimento}

::: previsione Program as modifiable data
The machine below is written as text and adds two numbers made of strokes. In the second line we change only the symbol written in place of the $+$: from `1` to `_`. What does it leave on the tape with `111+11`?
( ) Five strokes again.
(x) Four strokes, with a gap in the middle.
( ) Nothing: the text is no longer a machine.
( ) Six strokes.
>>> esito
The $+$ becomes a blank square, the head reaches the end and erases the last stroke: $3$ and $1$ are left. A different character has produced another machine, just as precise. Every text written in the right form **is** a machine.
:::

::: laboratorio turing
{"regole":["seek 1 : 1 > seek","seek + : 1 > end","end 1 : 1 > end","end _ : _ < remove","remove 1 : _ = done"],"parola":"111+11"}
---
Make the correction of the question and press "Build". Then write a machine of your own, for example one that swaps every $1$ with $0$ and every $0$ with $1$: three lines are enough.
:::

You have just used a universal machine: the laboratory is a single program, and it has run machines that it did not know until you wrote them.

## The formalism {#formalismo}

**Encoding.** A machine is a finite table. We number states and symbols, and every row $\delta(q_i,a_j)=(q_k,a_l,m)$ becomes a word on an alphabet fixed once and for all. Putting the rows in line we obtain the **encoding** $\langle M\rangle$. With $\langle M,w\rangle$ we denote the pair formed by the encoding of $M$ and an input $w$.

::: legge Universal machine
There is a machine $U$ that, given $\langle M,w\rangle$, behaves like $M$ on $w$: it accepts if $M$ accepts, rejects if $M$ rejects, works for ever if $M$ works for ever.
:::

::: lettura The workbench of the universal machine
{"w":478,"h":186,"items":[{"t":"poly","pts":[[16,34],[124,34],[124,130],[16,130]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[70,88],"s":"U","c":"ax","size":26},{"t":"poly","pts":[[196,20],[344,20],[344,54],[196,54]],"close":true,"c":"force2","w":2,"parte":"m"},{"t":"text","p":[270,43],"s":"A 1 : 1 > A","c":"force2","size":16,"parte":"m"},{"t":"arrow","p":[128,82,190,37],"c":"force2","w":2,"parte":"m"},{"t":"text","p":[352,43],"s":"the table of M","c":"force2","size":14,"a":"start","parte":"m"},{"t":"poly","pts":[[196,78],[344,78],[344,112],[196,112]],"close":true,"c":"force3","w":2,"parte":"w"},{"t":"text","p":[270,101],"s":"1 1 1 + 1 1","c":"force3","size":16,"parte":"w"},{"t":"arrow","p":[128,82,190,95],"c":"force3","w":2,"parte":"w"},{"t":"text","p":[352,101],"s":"the tape of M","c":"force3","size":14,"a":"start","parte":"w"},{"t":"poly","pts":[[196,136],[344,136],[344,170],[196,170]],"close":true,"c":"force","w":2,"parte":"q"},{"t":"text","p":[270,159],"s":"A","c":"force","size":16,"parte":"q"},{"t":"arrow","p":[128,82,190,153],"c":"force","w":2,"parte":"q"},{"t":"text","p":[352,159],"s":"the state of M","c":"force","size":14,"a":"start","parte":"q"}]}
---
$$U\bigl(\langle\parte{m}{M},\parte{w}{w}\rangle\bigr)=\parte{m}{M}(\parte{w}{w})$$

[m] $M$ : the table, written as text: $U$ reads it and leaves it as it is
[w] $w$ : the data: $U$ transforms them as $M$ would
[q] $q$ : the bookmark: in which state $M$ is now
:::

The language $A=\{\langle M,w\rangle: M\text{ accepts }w\}$ is therefore [recognisable](unit:macchine-di-turing-2): $U$ recognises it. Whether it is decidable is another story, which begins in the [next station](unit:indecidibilita-e-riduzioni-1).

::: definizione Church-Turing thesis
Everything that can be computed by following a precise procedure, step by step, can be computed with a Turing machine.
:::

It is a **thesis**, and stays one: it relates an intuitive idea, "procedure", to a definition. Proving it is impossible, refuting it would be possible, by finding a clear procedure that no machine can follow. In ninety years every serious proposal, recursive functions, lambda calculus, register machines, programming languages, quantum computers, has computed the same things.

| In the theory | In a computer |
|---|---|
| $\langle M\rangle$ on the tape | program in memory |
| $w$ | data |
| $U$ | processor, or interpreter |
| changing $\langle M\rangle$ | installing a program |

::: approfondimento First stored program
To make the first electronic computers change job, cables and switches were moved, for days. In $1945$ John von Neumann, who knew Turing's article, described a machine in which instructions and data lie in the same memory; Turing designed one of his own a few months later. On $21$ June $1948$, in Manchester, a prototype with a memory of $32$ words ran the first program ever kept in an electronic memory: it looked for the largest divisor of $2^{18}$ by trying all the numbers from the top down. It answered $131\,072$ after $52$ minutes and three and a half million operations. The program, written by Tom Kilburn, was seventeen instructions long.
:::

## The proofs {#dimostrazione}

We build $U$ with three tapes, which can then be [reduced to one](unit:macchine-di-turing-2).

**The tapes.** On the first the encoding $\langle M\rangle$, which never changes. On the second the tape of $M$, with every symbol $a_j$ written as its number. On the third the number of the current state of $M$.

**One step.** $U$ scans the first tape looking for the row that starts with the state written on the third and with the symbol under the head of the second. Having found it, it copies the new symbol onto the second, moves that head as the row says, copies the new state onto the third. If no row matches, $M$ has halted: $U$ looks at the state and answers.

**Why a finite table is enough.** The states of $M$ can be millions, and $U$ has a fixed number of them: it does not remember them, it **compares** them digit by digit. They are operations such as "compare two numbers" and "copy up to the mark".

**The invariant.** After every round the second and the third tape contain the configuration of $M$ after one more step. At the start it is true, every round keeps it, so $U$ halts when $M$ halts, with the same answer. $\square$

**The cost.** One step of $M$ costs $U$ one reading of the encoding: $O(\lvert\langle M\rangle\rvert)$. For a fixed $M$ it is a constant: interpreting slows down by a factor, and no more.

## Worked examples {#esempi}

::: esempio Numerical encoding of a machine
**The digits.** We use $1$ to give numbers in strokes and $0$ as a separator. States $q_1,q_2,\dots$; symbols $a_1=\sqcup$, $a_2=1$; moves $m_1=\leftarrow$, $m_2=\rightarrow$, $m_3=\cdot$.

**One row.** $\delta(q_1,a_2)=(q_2,a_1,m_2)$ becomes $1\,0\,11\,0\,11\,0\,1\,0\,11$.

**The machine.** The rows are separated with $00$, and a $1$ is put in front so as not to lose initial digits. The result is read as a number in binary: **every machine is a natural number**, and every number can be interpreted as a machine, possibly without rows.
:::

The program has a single function, which receives **one text**: the machine, a mark `#`, the data. Then it receives a number as well.

```python An interpreter in fifteen lines
def universal(text, limit=10_000):
    machine, data = text.split("#")
    tape, head, steps = dict(enumerate(data)), 0, 0
    state = machine.split()[0][0]
    while steps < limit:
        for row in machine.split():
            q, read, written, move, new = row
            if (q, read) == (state, tape.get(head, "_")):
                tape[head], state = written, new
                head += {"<": -1, ">": 1, "=": 0}[move]
                steps += 1
                break
        else:
            return "".join(tape[k] for k in sorted(tape)).strip("_"), steps
    return "still working", steps

add = "A11>A A+1>B B11>B B__<C C1_=H"
double = "A1X>B B11>B BYY>B B_Y<C C11<C CYY<C CXX>A AYY>A A__=H"
swap = "A01>A A10>A"
print(universal(add + "#111+11"))
print(universal(double + "#1111"))
print(universal(swap + "#10110"))
print(universal("A__>A#"))

number = int.from_bytes(add.encode(), "big")
print("addition is the number", number)
reread = number.to_bytes((number.bit_length() + 7) // 8, "big").decode()
print(universal(reread + "#1+1111"))
>>> uscita
('11111', 8)
('XXXXYYYY', 41)
('01001', 5)
('still working', 10000)
addition is the number 1757577093126339310073338834460089686176975505409217492774411619482952
('11111', 8)
```

The function is written once, and the jobs arrive as data; the second machine doubles the strokes, writing them as $X$ and $Y$. The very long number is the machine that adds: a program, seen from the tape, is a number like any other.

## Common mistakes {#errori}

::: errore Church-Turing thesis understood as a theorem
The theorem is the existence of $U$, and it is proved. The thesis connects a definition to our idea of procedure, and is supported by experience.
:::

::: errore Prediction attributed to the universal machine
$U$ runs, one step after another. If $M$ works for ever, $U$ stays at work with it, without finding out.
:::

::: errore Computational power confused with speed
A telephone and a supercomputer, with enough memory, solve the same problems. The time changes, sometimes by a factor of billions, and in practice it counts a great deal.
:::

## Exercises {#esercizi}

::: esercizio Decoding of a table row [base]
With the conventions of the example, which row of a table is $11\,0\,1\,0\,1\,0\,11\,0\,1$?
>>> soluzione
**The five numbers.** $2,1,1,2,1$.
---
**The row.** $\delta(q_2,a_1)=(q_1,a_2,m_1)$: in state $q_2$, on a blank square, it writes $1$, goes left and passes to $q_1$.
:::

::: esercizio Analysis of a given machine [base]
In the format of the program: `A11>B B11>A A__=H`. On which inputs of only $1$ does it halt in state `H`? And on the others?
>>> soluzione
**Even length.** It passes from `A` to `B` at every stroke; if it finds an even number of them it reaches the end in state `A`, and goes to `H`.
---
**Odd length.** It reaches the end in `B`, where a row for the blank square is missing: it halts there. Read this way, `H` means yes and `B` means no.
:::

::: esercizio Number of programs of bounded length [medio]
How many texts of at most $1000$ characters can be written with $100$ symbols? How many different machines, at most, have such a short encoding? Why does it follow that certain words of $10\,000$ binary digits are not produced by any machine so short, starting from the blank tape?
>>> soluzione
**The texts.** Fewer than $101^{1000}$, counting the "empty" character for shorter lengths: about $10^{2004}$.
---
**The words.** Those of $10\,000$ binary digits are $2^{10000}\approx10^{3010}$.
---
**The count.** Every machine produces at most one word: they are not enough. Almost all long words are **incompressible**, and no short program generates them.
:::

::: esercizio Composition of interpreters [medio]
$U$ runs $M$ slowing it down by a factor of $20$. What happens when $U$ is given the encoding of $U$ with the encoding of $M$ and an input? How much does it cost? Where have you already seen something similar?
>>> soluzione
**The result.** $U(\langle U,\langle M,w\rangle\rangle)=U(\langle M,w\rangle)=M(w)$: the answer is the same.
---
**The cost.** Every layer multiplies by a factor that depends on the encoding being run: with $20$ for each, $400$ times slower than $M$.
---
**In everyday life.** A Python program is run by the interpreter, which is a program run by the processor, sometimes inside a virtual machine: layers of universal machines.
:::

::: esercizio Self-printing program [avanzato]
Write a program that prints exactly its own text, without reading files. Hint: divide the work between a "data" part and a part that uses the data **twice**. What does it say about Turing machines?
>>> soluzione
**The obstacle.** A `print("...")` would have to contain itself between the quotation marks, and would never end.
---
**The solution.** In Python: `s = 's = %r; print(s %% s)'; print(s % s)`. The text `s` is used once as a recipe and once as an ingredient: `%r` writes it between quotation marks.
---
**The machines.** The same scheme gives a machine that writes on the tape its own encoding. So a program can **know its own text** and reason about it: it is what we shall need to put the judges of programs in trouble. $\square$
:::

## Did you get it? {#domande}

::: domanda Input of the universal machine
To run the machine $M$ on the input $w$, what is on the tape of $U$?
(x) The table of $M$ written as a word, and $w$. | The machine to imitate arrives as a datum.
( ) The answer of $M$, to be checked. | It is what $U$ has yet to discover.
( ) Only $w$: $U$ already knows all the machines. | $U$ has a finite table, and the machines are infinite in number.
:::

::: domanda Simulation of machines with many states
$M$ has a million states, $U$ has a few hundred. How does $U$ follow it?
( ) It groups the states of $M$ into a few classes. | It would lose information, and the answer might change.
( ) It is impossible: so a different $U$ is needed for every size. | One is enough, and it is the point of the theorem.
(x) It keeps the number of the state on the tape, and compares it digit by digit. | What grows lies on the tape.
:::

::: domanda Possible refutation of the thesis
Which discovery would put the Church-Turing thesis in trouble?
( ) A problem that nobody can solve. | The absence of a method is compatible with the thesis.
(x) A clear and repeatable procedure that solves a problem impossible for every Turing machine. | It would be a computation outside the definition.
( ) A computer a thousand times faster. | The thesis speaks of what is computed, time stays out of it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A machine is a finite table, hence a text, hence a number.
- A universal machine receives that text and the data, and behaves like the machine described.
- Program and data in the same memory: it is the architecture of computers.
- The Church-Turing thesis says that this definition captures every procedure; a program can also receive itself.
:::

**Before this lesson**: [Decidability and recognisability](unit:macchine-di-turing-2), [Finite-state machines](unit:logica-digitale-4).

**After this lesson**: [Cellular automata and the busy beaver](unit:macchine-di-turing-4), [The halting problem](unit:indecidibilita-e-riduzioni-1).

**Further reading**: M. Davis, *The Universal Computer: The Road from Leibniz to Turing*, 2000; A. M. Turing, *On Computable Numbers*, 1936, sections 6 and 7.
