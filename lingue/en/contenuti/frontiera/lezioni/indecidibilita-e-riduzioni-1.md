---
unit: indecidibilita-e-riduzioni-1
titolo: The halting problem
sottotitolo: Saying whether a program will halt: the most useful question that no program can always settle
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Indefinite waiting for a program
A program has been working for ten minutes and a little wheel spins on the screen. Is it slow, or is it stuck in an endless loop? Another program would be handy, a **judge**, which reads the text of the first and its data and answers in a finite time: "it will halt" or "it will run for ever". Nobody has ever written it. Are the ideas missing, or is the possibility missing?
:::

Running the program and waiting is not enough: if it halts we find out, if it runs for ever we wait for ever. It is the work of a [sentry](unit:macchine-di-turing-2), and here a judge is needed.

## The idea in words {#idea}

::: idea The seer and the contrarian
A seer claims always to know what you will do. You ask: "in a minute will I raise my hand?". The seer writes the answer and shows it to you. If it says yes, you keep it down; if it says no, you raise it. The seer was wrong, and would have been wrong writing the opposite too. You need no superior intelligence: it is enough to be able to **hear the prediction** and do the opposite.
:::

A program can do the same with a judge, because a judge is a program, and a program can call another.

The analogy has two limits.

- A person might change their mind, or get distracted. The contrarian program follows three lines of text, and its behaviour is fixed in advance.
- The seer may refuse to show the answer. The judge is a function: whoever has its text can call it, even in secret.

## The guided experiment {#esperimento}

::: previsione Decider with a step limit
A programmer proposes this judge: run the program for a billion steps; if it has halted answer "it halts", otherwise "it runs for ever". What is wrong?
( ) Nothing: a billion steps are always enough.
( ) It can be wrong when it answers "it halts".
(x) It can be wrong when it answers "it runs for ever".
( ) It is too slow to be useful.
>>> esito
A very long calculation, for example a billion and one steps, would be declared infinite. Raising the threshold moves the problem: [busy beavers](unit:macchine-di-turing-4) show that very short programs can work longer than any fixed limit. When it answers "it halts", on the other hand, it is right, because it has seen it.
:::

Let us put the programs in a row: $P_1,P_2,P_3,\dots$. At row $i$, column $j$, we mark whether $P_i$ halts when it receives as datum the **text** of $P_j$. Then we build a program $D$ that on column $j$ does the opposite of $P_j$.

::: laboratorio limiti
{"vista":"diagonale","righe":["10110010","01011100","11101010","00010111","10010110","01110001","11001101","00101011"],"accesa":"it halts","spenta":"it runs for ever","nome":"P"}
---
Change the cells as you like and try to make $D$ equal to a row of the table. In which column do you fail every time? Where should $D$ be, if the table contains all the programs?
:::

$D$ differs from every row, and yet the list contained **all** the programs. The only way out is that $D$ is missing from the list because it is not a program. Something, in its construction, is impossible, and that something is the judge.

## The formalism {#formalismo}

::: definizione Halting problem
Given a program $P$ and an input $x$, say whether $P$ halts on $x$. As a language: $H=\{\langle P,x\rangle: P\text{ halts on }x\}$.
:::

"Program" means [Turing machine](unit:macchine-di-turing-1), or a text in a programming language with unlimited memory: it is the same.

::: legge Undecidability of halting (Turing, 1936)
No program decides $H$: every alleged judge, on at least one case, is wrong or does not answer.
:::

::: lettura The contrarian program
{"w":452,"h":160,"items":[{"t":"text","p":[14,86],"s":"x","c":"ax","size":20,"a":"start"},{"t":"arrow","p":[32,80,66,80],"c":"muted","w":2.4},{"t":"poly","pts":[[56,14],[438,14],[438,148],[56,148]],"close":true,"c":"ax","w":2.2,"parte":"d"},{"t":"text","p":[74,38],"s":"D","c":"ax","size":20,"parte":"d"},{"t":"poly","pts":[[72,54],[172,54],[172,106],[72,106]],"close":true,"c":"force","w":2.4,"parte":"g"},{"t":"text","p":[122,86],"s":"G(x, x)","c":"force","size":17,"parte":"g"},{"t":"arrow","p":[176,80,282,46],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[222,50],"s":"halts","c":"force4","size":15,"parte":"c"},{"t":"poly","pts":[[288,28],[426,28],[426,64],[288,64]],"close":true,"c":"force4","w":2.2,"parte":"c"},{"t":"text","p":[357,52],"s":"run for ever","c":"force4","size":15,"parte":"c"},{"t":"arrow","p":[176,80,282,114],"c":"force3","w":2.4,"parte":"f"},{"t":"text","p":[222,122],"s":"runs","c":"force3","size":15,"parte":"f"},{"t":"poly","pts":[[288,96],[426,96],[426,132],[288,132]],"close":true,"c":"force3","w":2.2,"parte":"f"},{"t":"text","p":[357,120],"s":"halt","c":"force3","size":15,"parte":"f"}]}
---
$$\parte{d}{D(x)}:\quad \text{if }\parte{g}{G(x,x)}=\text{halts}\;\Rightarrow\;\parte{c}{\text{run for ever}};\qquad\text{otherwise}\;\Rightarrow\;\parte{f}{\text{halt}}$$

[d] $D$ : receives the text $x$ of a program
[g] $G(x,x)$ : asks the judge: does the program $x$ halt, if I give it its own text?
[c] $\text{run}$ : the judge said it halts: $D$ does the opposite
[f] $\text{halt}$ : the judge said it runs: $D$ halts
:::

There is nothing strange about giving a program its own text. A compiler can compile itself, a program that counts lines can count its own.

**What the theorem leaves possible.** For very many programs we can prove that they halt, or that they run. The theorem excludes a **single and automatic** method that succeeds with all of them. $H$ too has a sentry: the [universal machine](unit:macchine-di-turing-3), which runs and waits.

::: approfondimento Christopher Strachey and halting
In $1965$ Christopher Strachey, a pioneer of programming languages, sent a journal a letter half a page long. He told how, in $1953$, Turing had explained to him in person, in a railway carriage, why the judge is impossible, more or less with the three lines of the program $D$. Strachey, who was already writing programs to play draughts, had reconstructed them from memory. The expression "halting problem" is instead absent from Turing's writings, which in $1936$ spoke of machines that print for ever: it came into use in the nineteen-fifties.
:::

## The proofs {#dimostrazione}

**The judge is impossible.** Suppose that a judge $G$ exists: it receives two texts, a program $p$ and an input $x$, always halts, and answers "halts" if and only if $p$ halts on $x$. Let us then write $D$, which receives a text $x$:

1. call $G(x,x)$ and wait for the answer, which certainly arrives;
2. if the answer is "halts", enter an endless loop;
3. if it is "runs", halt.

$D$ is a real program: it uses $G$, which exists by hypothesis, and a loop. It has a text $d$. What does $D$ do on its own text $d$?

- If it halts, it went through line $3$: $G(d,d)$ said "runs". But $D$ on $d$ halted, and $G$ was wrong.
- If it runs for ever, it went through line $2$: $G(d,d)$ said "halts". Again $G$ was wrong.

In both cases $G$ is wrong on $(d,d)$, against the hypothesis. $\square$

The proof is **constructive**: whoever brings you a judge also gives you, in three lines, the case on which it is wrong.

## Worked examples {#esempi}

::: esempio Halting and Goldbach's conjecture
The program looks, among the even numbers $4,6,8,\dots$, for one that is **not** the sum of two primes, and halts when it finds it.

**What it means if it halts.** It has found a counterexample to the Goldbach conjecture, proposed in $1742$.

**And if it runs for ever.** The conjecture is true. So far it has passed four billion billion without halting, and which of the two cases it is stays open.

**The moral.** A judge would settle at a stroke a large part of the open questions of arithmetic. That it is impossible is a little less surprising.
:::

The program takes three alleged judges and for each builds its contrarian, then checks what really happens. The endless loop is replaced by a notice, so that we can watch.

```python Every judge has its contrarian
def optimist(p, x):
    return True                                      # according to it everyone halts

def pessimist(p, x):
    return False

def inspector(p, x):
    return "while" not in p                          # without loops one halts

def contrarian(judge):
    text = f"if {judge}(x, x) says that x halts, run for ever"
    def D(x):
        return "runs for ever" if judge(x, x) else "halts"
    return D, text

for judge in (optimist, pessimist, inspector):
    D, d = contrarian(judge)
    predicted = "halts" if judge(d, d) else "runs for ever"
    print(f"{judge.__name__:11}predicts: {predicted:16}happens: {D(d)}")
>>> uscita
optimist   predicts: halts           happens: runs for ever
pessimist  predicts: runs for ever   happens: halts
inspector  predicts: halts           happens: runs for ever
```

The scheme works with any judge, even with one a million lines long written tomorrow: `contrarian` receives it as an argument and survives it.

## Common mistakes {#errori}

::: errore Undecidability extended to the single program
For `print(1)` we all know. The theorem speaks of **one** method for **all** programs. For a given program there may be a proof, and often there is.
:::

::: errore Undecidability attributed to finite memory
A real computer has a finite quantity of states, and in principle one could see whether it repeats one. With $8$ billion bytes the states are $2^{64\,000\,000\,000}$: a method that waits for their repetition is as useless as an impossible one.
:::

::: errore Correction of the decider on a single case
We can add to the judge "if they give you $d$, answer the opposite". Now it is **another** judge, with another contrarian, built with the same scheme.
:::

## Exercises {#esercizi}

::: esercizio Halting of three programs [base]
For which integers $n\ge0$ do these halt: (a) `while n != 0: n = n - 2`; (b) `while n > 0: n = n - 2`; (c) `while n > 0: n = n + 1`? And for negative $n$?
>>> soluzione
**(a)** With even $n$ it reaches zero and halts. With odd $n$ it passes from $1$ to $-1$ and goes down for ever. With negative $n$ it always runs.
---
**(b)** It always halts: $n$ decreases, and as soon as it is $\le0$ the loop ends.
---
**(c)** It halts only if at the start $n\le0$.
:::

::: esercizio Counterexample to a threshold decider [base]
For the judge that runs a thousand steps and then gives up, write a program of a few lines on which it is wrong. Which of the two answers is reliable?
>>> soluzione
**The program.** It counts up to two thousand and halts: `i = 0`, then `while i < 2000: i = i + 1`.
---
**The reliable answer.** "It halts", because it has seen it happen. The other only means "not yet".
:::

::: esercizio Halting on empty input [medio]
Perhaps the trouble comes from being able to choose the input. Prove that even deciding whether a program **without data** halts is impossible, by showing that a judge for this case would give a judge for $H$.
>>> soluzione
**The transformation.** Given $P$ and $x$, we write the program $P_x$: "put $x$ in a variable, then do what $P$ would do on that variable". It is a text that is built at once, without running anything.
---
**The equivalence.** $P_x$, without data, halts if and only if $P$ halts on $x$.
---
**The conclusion.** A judge for programs without data, applied to $P_x$, would decide $H$. Impossible. The transport of an impossibility from one problem to another is called [reduction](unit:indecidibilita-e-riduzioni-3).
:::

::: esercizio Languages with guaranteed termination [medio]
In a language L the loops have the form "repeat $n$ times", with $n$ calculated before entering and untouchable inside, and recursion is forbidden. Prove that every program halts. What is lost?
>>> soluzione
**They halt.** Induction on how many loops lie one inside another. Without loops a program is a finite row of instructions. A loop repeats a finite number of times a body that, by induction, halts.
---
**The judge.** For L the judge is trivial: it always answers "it halts".
---
**The price.** Some computable functions stay out. For example "run program number $n$ of L on the input $n$ and add $1$": if it were a program of L, number $k$, on its own number it would give $L_k(k)+1=L_k(k)$. A language in which everything halts cannot contain its own interpreter.
:::

::: esercizio Partial deciders [avanzato]
A cautious judge $G'$ always halts and answers "halts", "runs" or "I don't know", and when it says "halts" or "runs" it is right. Prove that a program on which it answers "I don't know" can be **built**, and that this program in reality runs or halts, as you choose.
>>> soluzione
**The contrarian.** $D(x)$: if $G'(x,x)$ says "halts" run for ever; if it says "runs" halt; if it says "I don't know" do what we want, for example halt.
---
**On its own text.** If $G'(d,d)$ said "halts" or "runs" it would be wrong, against the hypothesis. "I don't know" is left.
---
**The moral.** $D$ on $d$ then halts, and **we** know it with certainty, while $G'$ is forced to stay silent. Every correct method is incomplete, and whoever watches it from outside sees a case that escapes it. $\square$
:::

## Did you get it? {#domande}

::: domanda Correct statement of the theorem
Which sentence sums up Turing's theorem on halting?
( ) For every program it is impossible to know whether it halts. | For very many it is easily proved.
(x) No program answers always, and always correctly, the question "does P halt on x?". | On some case every program is wrong or silent.
( ) Today's computers are too slow to answer. | Speed has nothing to do with the proof.
:::

::: domanda Self-reference in the proof
Why does $D$ receive its own text in the proof?
( ) Because a program can read only itself. | It can receive any datum.
( ) Because otherwise $D$ would not halt. | $D$ can be run on any text.
(x) Because in this way the judge's prediction concerns precisely the program that contradicts it. | $G(d,d)$ speaks of $D$ on $d$, and $D$ on $d$ does the opposite.
:::

::: domanda Limit of simulation
A judge runs $P$ and answers "it halts" as soon as $P$ halts. Why is it only a sentry?
(x) Because when $P$ runs for ever it waits for ever too. | The "no" never arrives.
( ) Because it may answer "it halts" by mistake. | When it answers it has seen the halt.
( ) Because it is too slow. | What counts is that one of the two answers is missing.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The halting problem asks whether a program will halt on an input.
- An always correct judge is impossible: a program can question it about itself and do the opposite.
- Running and waiting recognises the "yes"; the "no" stays without a signal.
- For individual programs a proof can be sought, and often found.
:::

**Before this lesson**: [The universal machine and the Church-Turing thesis](unit:macchine-di-turing-3), [Cardinality of infinite sets](unit:insiemi-e-relazioni-3).

**After this lesson**: [The diagonal argument and incompleteness](unit:indecidibilita-e-riduzioni-2).

**Further reading**: C. Strachey, *An Impossible Program*, 1965; D. Harel, *Computers Ltd.: What They Really Can't Do*, 2000.
