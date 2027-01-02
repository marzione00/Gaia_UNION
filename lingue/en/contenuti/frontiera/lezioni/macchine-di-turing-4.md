---
unit: macchine-di-turing-4
titolo: Cellular automata and the busy beaver
sottotitolo: Five states that work for forty-seven million steps, and eight rules that can compute everything
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Maximum behaviour of small tables
A table with two states has four rows. Starting from a blank tape, either the machine halts soon, or it runs for ever: what else could it do? In $1962$ Tibor Radó proposed a contest: among all the machines with $n$ states that **halt**, which one works longest? With two states the answer is $6$ steps. With three, $21$. With four, $107$. With five it took sixty-two years to know it. What makes a question about tables of ten rows so difficult?
:::

This lesson looks for computation in unexpected places: tiny machines, rows of cells, games. And it discovers that complexity costs very little.

## The idea in words {#idea}

::: idea The busy beaver
A beaver builds its dam with a few repeated gestures: it brings a branch, goes back, moves another. Whoever watches the gestures, one by one, finds them trivial. The dam that comes out can be enormous and intricate. A machine with few states is a beaver: every step is elementary, and the whole of the steps can be so long and twisted that the only way to know how it ends is to **watch it to the end**.
:::

The analogy has two limits.

- A beaver stops when the dam holds. For the machine "stopping" is a row of the table, and no further effort makes it arrive earlier.
- Dams resemble one another. Of two tables that differ by one symbol, one can halt at once and the other work longer than the age of the universe.

## The guided experiment {#esperimento}

::: previsione Growth of the busy beaver values
The records are $6$, $21$, $107$ steps for two, three and four states. How many will the **five**-state champion take?
( ) About $500$.
( ) About $5000$.
( ) About a million.
(x) More than forty million.
>>> esito
They are $47\,176\,870$. The machine was found in $1989$ by Heiner Marxen and Jürgen Buntrock. To prove that it is the best, all the others had to be examined, and for each it had to be shown that it halts earlier or that it never halts. In $2024$ a group of enthusiasts scattered around the world succeeded, with a proof checked by a program.
:::

::: laboratorio turing
{"macchina":"castoro3","storia":true,"scelte":["castoro2","castoro3","castoro4"]}
---
Every row of the drawing is the tape at a certain step, from top to bottom; in orange the head. Compare the histories of the three champions: which pattern do you recognise in the third? Then change a single rule in the text: does the new machine still halt?
:::

A second unexpected place: a row of cells, on or off, that change **all together** looking only at their neighbours.

::: laboratorio limiti
{"vista":"cellule","scelte":[{"nome":"rule 110","regola":110,"partenza":"una"},{"nome":"rule 90","regola":90,"partenza":"una"},{"nome":"rule 30","regola":30,"partenza":"una"},{"nome":"rule 184, at random","regola":184,"partenza":"caso"}]}
---
Eight answers are enough to write the rule: one for every triplet. Which of the four rules produces a drawing that repeats itself enlarged? Which looks like pure disorder? What do the lit cells do in $184$?
:::

Rule $90$ draws [Pascal's triangle](unit:combinatoria-1) with the odd numbers only. Rule $30$ is so disorderly that it has been used to generate random numbers. In rule $184$ the lit cells advance like cars in a queue.

## The formalism {#formalismo}

::: definizione Busy beaver
$BB(n)$ is the largest number of steps made, starting from the blank tape, by a machine with $n$ states (plus the halting one) and two symbols **that halts**.
:::

The maximum exists: the machines with $n$ states are [finite](unit:macchine-di-turing-1) in number. For $n=5$ they are $24^{10}\approx6\cdot10^{13}$.

| $n$ | $BB(n)$ | proved in |
|---|---|---|
| $1$ | $1$ | $1962$ |
| $2$ | $6$ | $1962$ |
| $3$ | $21$ | $1965$ |
| $4$ | $107$ | $1983$ |
| $5$ | $47\,176\,870$ | $2024$ |

For $n=6$ a machine is known that exceeds a tower of fifteen $10$, each the exponent of the one before. The exact value might remain unknown for ever.

::: definizione Elementary cellular automaton
An infinite row of cells with values $0$ and $1$. At every step they all change together: the new value depends on the cell and on its two neighbours, according to eight answers $r_{111},r_{110},\dots,r_{000}$. Read as a binary number they give the **number of the rule**, from $0$ to $255$.
:::

::: lettura Reading a rule
{"w":470,"h":110,"items":[{"t":"poly","pts":[[14,20],[29,20],[29,35],[14,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[21.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[30,20],[45,20],[45,35],[30,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[37.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[46,20],[61,20],[61,35],[46,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[53.5,27.5,4],"c":"force2"},{"t":"arrow","p":[37.5,40,37.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[30,60],[45,60],[45,75],[30,75]],"close":true,"c":"force4","w":2,"parte":"a"},{"t":"text","p":[37.5,98],"s":"0","c":"force4","size":17,"parte":"a"},{"t":"poly","pts":[[71,20],[86,20],[86,35],[71,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[78.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[87,20],[102,20],[102,35],[87,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[94.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[103,20],[118,20],[118,35],[103,35]],"close":true,"c":"muted","w":1.6},{"t":"arrow","p":[94.5,40,94.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[87,60],[102,60],[102,75],[87,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[94.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[94.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[128,20],[143,20],[143,35],[128,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[135.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[144,20],[159,20],[159,35],[144,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[160,20],[175,20],[175,35],[160,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[167.5,27.5,4],"c":"force2"},{"t":"arrow","p":[151.5,40,151.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[144,60],[159,60],[159,75],[144,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[151.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[151.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[185,20],[200,20],[200,35],[185,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[192.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[201,20],[216,20],[216,35],[201,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[217,20],[232,20],[232,35],[217,35]],"close":true,"c":"muted","w":1.6},{"t":"arrow","p":[208.5,40,208.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[201,60],[216,60],[216,75],[201,75]],"close":true,"c":"force4","w":2,"parte":"a"},{"t":"text","p":[208.5,98],"s":"0","c":"force4","size":17,"parte":"a"},{"t":"poly","pts":[[242,20],[257,20],[257,35],[242,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[258,20],[273,20],[273,35],[258,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[265.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[274,20],[289,20],[289,35],[274,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[281.5,27.5,4],"c":"force2"},{"t":"arrow","p":[265.5,40,265.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[258,60],[273,60],[273,75],[258,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[265.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[265.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[299,20],[314,20],[314,35],[299,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[315,20],[330,20],[330,35],[315,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[322.5,27.5,4],"c":"force2"},{"t":"poly","pts":[[331,20],[346,20],[346,35],[331,35]],"close":true,"c":"muted","w":1.6},{"t":"arrow","p":[322.5,40,322.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[315,60],[330,60],[330,75],[315,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[322.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[322.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[356,20],[371,20],[371,35],[356,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[372,20],[387,20],[387,35],[372,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[388,20],[403,20],[403,35],[388,35]],"close":true,"c":"force2","w":1.6},{"t":"circle","p":[395.5,27.5,4],"c":"force2"},{"t":"arrow","p":[379.5,40,379.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[372,60],[387,60],[387,75],[372,75]],"close":true,"c":"force3","w":2,"parte":"b"},{"t":"circle","p":[379.5,67.5,4],"c":"force3","parte":"b"},{"t":"text","p":[379.5,98],"s":"1","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[413,20],[428,20],[428,35],[413,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[429,20],[444,20],[444,35],[429,35]],"close":true,"c":"muted","w":1.6},{"t":"poly","pts":[[445,20],[460,20],[460,35],[445,35]],"close":true,"c":"muted","w":1.6},{"t":"arrow","p":[436.5,40,436.5,56],"c":"muted","w":1.6},{"t":"poly","pts":[[429,60],[444,60],[444,75],[429,75]],"close":true,"c":"force4","w":2,"parte":"a"},{"t":"text","p":[436.5,98],"s":"0","c":"force4","size":17,"parte":"a"}]}
---
$$110=\parte{a}{0}\,\parte{b}{1}\,\parte{b}{1}\,\parte{a}{0}\,\parte{b}{1}\,\parte{b}{1}\,\parte{b}{1}\,\parte{a}{0}\;_{\text{in base two}}$$

[a] $0$ : three cases in which the cell goes off: $111$, $100$, $000$
[b] $1$ : five cases in which it is on at the next step: $110$, $101$, $011$, $010$, $001$
:::

::: legge Universality of rule $110$
Rule $110$ is **universal**: with a well-chosen starting row it can imitate any Turing machine.
:::

Matthew Cook proved it at the end of the nineteen-nineties. A universal system is called **Turing-complete**. So are programming languages, the formulas of a spreadsheet, Conway's game of life, certain decks of a famous card game, and even the `mov` instruction of a [processor](unit:istruzioni-e-assembly-1), on its own.

::: approfondimento Collaborative proof of BB(5)
The problem of the five states was closed by a community born on the Internet in $2022$, the Busy Beaver Challenge. It included students, programmers, people known only by a nickname, scattered over several continents. They divided the machines into families, wrote programs able to prove that a machine never halts, and checked one another's work. A single machine resisted for months: they called it Skelet $1$, and before repeating itself it makes a number of steps with dozens of digits. In the spring of $2024$ a member who signed as mxdys translated everything into a language in which every passage is verified by the computer. It is an example of research done in a new way.
:::

## The proofs {#dimostrazione}

::: legge Growth of the busy beaver
No machine computes $BB(n)$. What is more: for every computable function $f$ we have $BB(n)>f(n)$ from a certain $n$ onwards.
:::

**Proof.** Let $f$ be computable; we may suppose it increasing, replacing it with $f(0)+f(1)+\dots+f(n)+n$. A machine $F$ with $k$ states turns $n$ strokes into $f(n)$ strokes. A machine $D$ with $d$ states doubles the strokes. With $m$ states we write $m$ strokes on the blank tape.

Let us assemble them in a row: write $m$ strokes, double, apply $F$. It is a machine with $m+d+k$ states that halts and leaves $f(2m)$ strokes: to write them it needs at least $f(2m)$ steps. So $BB(m+d+k)\ge f(2m)$. When $m>d+k$ we have $2m>m+d+k$, and $f$ increases: with $n=m+d+k$ we obtain

$$BB(n)\ge f(2m)>f(m+d+k)=f(n).$$

If $BB$ were computable, we would take $f=BB$ and obtain $BB(n)>BB(n)$ for large $n$: impossible. $\square$

The reason always lies in the third outcome. To know $BB(n)$ we should know, for every machine still at work, whether sooner or later it will halt. It is the [halting problem](unit:indecidibilita-e-riduzioni-1).

## Worked examples {#esempi}

::: esempio Step of rule $110$
Starting row $\dots0\,0\,1\,0\,1\,1\,0\dots$, with zeros at the sides. Calculate the next row for the seven cells shown.

**The triplets.** $000,001,010,101,011,110,100$.

**The answers.** $0,1,1,1,1,1,0$: the new row is $0\,1\,1\,1\,1\,1\,0$.

**Careful.** All the cells look at the **old** row. Updating them one at a time on the same sheet gives another system.
:::

Forty-seven million steps are few for a C++ program. The tape is a long enough array, and the head starts from the centre.

```cpp The five-state champion
#include <iostream>
#include <string>
#include <vector>

// a rule: symbol written, move, new state (5 means halted)
struct Rule { int writes, move, state; };

void run(const std::string& name, const std::vector<Rule>& T, int halted) {
    std::vector<char> tape(100000, 0);
    int head = 50000, q = 0;
    long long steps = 0;
    while (q != halted) {
        const Rule& r = T[2 * q + tape[head]];
        tape[head] = r.writes;
        head += r.move;
        q = r.state;
        ++steps;
    }
    int ones = 0;
    for (char c : tape) ones += c;
    std::cout << name << ": " << steps << " steps, " << ones << " strokes\n";
}

int main() {
    run("four states", {{1, 1, 1}, {1, -1, 1}, {1, -1, 0}, {0, -1, 2}, {1, 1, 4}, {1, -1, 3}, {1, 1, 3}, {0, 1, 0}}, 4);
    run("five states", {{1, 1, 1}, {1, -1, 2}, {1, 1, 2}, {1, 1, 1}, {1, 1, 3}, {0, -1, 4}, {1, -1, 0}, {1, -1, 3}, {1, 1, 5}, {0, -1, 0}}, 5);
}
>>> uscita
four states: 107 steps, 13 strokes
five states: 47176870 steps, 4098 strokes
```

Ten rows of table, and a final tape more than twelve thousand squares long. With six states no computer would ever reach the end.

## Common mistakes {#errori}

::: errore Simplicity of rules and of behaviours
Rule $110$ fits in eight answers and can compute everything. By looking at the rules it is hard to tell how it will end, and often they must be run.
:::

::: errore Universality confused with convenience
A Turing-complete system can, in theory, carry out any computation. Programming with rule $110$ would be torment, and extremely slow. Completeness speaks of possibility.
:::

::: errore Existence confused with computability
It exists and is a precise number: the maximum of a finite set. What is missing is a **method** that gives $BB(n)$ for every $n$. For a fixed $n$ the answer is a number, and there may or may not be a proof.
:::

## Exercises {#esercizi}

::: esercizio Two-state busy beaver [base]
Run by hand: $A\sqcup:1\rightarrow B$, $A1:1\leftarrow B$, $B\sqcup:1\leftarrow A$, $B1:1\rightarrow H$, from the blank tape. How many strokes does it leave?
>>> soluzione
**The steps.** Call $0$ the starting square. $1$) it writes in $0$, goes to $1$, $B$. $2$) it writes in $1$, goes to $0$, $A$. $3$) it reads $1$, goes to $-1$, $B$. $4$) it writes in $-1$, goes to $-2$, $A$. $5$) it writes in $-2$, goes to $-1$, $B$. $6$) it reads $1$, halts.
---
**The result.** Four strokes, from $-2$ to $1$, in six steps.
:::

::: esercizio Table of rule $90$ [base]
Write the eight answers of rule $90$, and check that the new value is $1$ when the two neighbours differ. Does the cell itself count?
>>> soluzione
**In binary.** $90=64+16+8+2=01011010$.
---
**The answers.** $111\to0$, $110\to1$, $101\to0$, $100\to1$, $011\to1$, $010\to0$, $001\to1$, $000\to0$.
---
**The reading.** The answers $1$ are the triplets with first and third symbol different, whatever the middle one is: the sum of the neighbours modulo $2$.
:::

::: esercizio Traffic model with rule $184$ [medio]
In rule $184$ a $1$ moves right if there is a $0$ in front, otherwise it stays put. Derive the eight answers and check that they give $184$. Does the number of $1$ change over time?
>>> soluzione
**Cell on.** It stays on if the one in front is occupied: $111\to1$, $011\to1$. It goes off if the one in front is free: $110\to0$, $010\to0$.
---
**Cell off.** It goes on if there is a car behind: $101\to1$, $100\to1$. Otherwise $001\to0$, $000\to0$.
---
**The number.** In the order from $111$ to $000$: $10111000=128+32+16+8=184$. The cars only move: their number stays the same, provided none leaves the edges.
:::

::: esercizio Busy beaver and the halting problem [medio]
Suppose you know the value of $BB(n)$. Describe a procedure that decides whether a machine with $n$ states, starting from the blank tape, halts. What could be discovered by knowing $BB(27)$, given that a machine with $27$ states looks for a counterexample to the Goldbach conjecture?
>>> soluzione
**The procedure.** We run the machine for $BB(n)$ steps. If it has halted, fine. If it is still working, it has exceeded the maximum of those that halt: it will never halt.
---
**Goldbach.** The machine halts if and only if there is an even number greater than $2$ that is not the sum of two primes. A finite calculation, $BB(27)$ steps long, would decide a conjecture of $1742$. The number is so large, though, that the calculation stays an idea.
:::

::: esercizio Rule $90$ and the Sierpiński triangle [avanzato]
Starting from a single lit cell with rule $90$, prove that after $t=2^k$ steps exactly two are lit, at distance $2^k$ from the centre. Hint: represent the row with a polynomial in $x$ and $x^{-1}$, with coefficients modulo $2$.
>>> soluzione
**The row as a polynomial.** The lit cell $i$ corresponds to the term $x^i$. The new value is the sum of the neighbours: one step is the multiplication by $x+x^{-1}$, modulo $2$.
---
**After t steps.** The row is $(x+x^{-1})^t$.
---
**Squares modulo two.** $(p+q)^2=p^2+2pq+q^2\equiv p^2+q^2$. Repeating $k$ times: $(x+x^{-1})^{2^k}\equiv x^{2^k}+x^{-2^k}$. Two terms, two lit cells. $\square$
:::

## Did you get it? {#domande}

::: domanda Well-definedness of the busy beaver
How do we know that $BB(100)$ is a well-defined number?
( ) Because all machines halt sooner or later. | Many work for ever, and stay out of the contest.
( ) Because someone has calculated it. | Beyond $n=5$ no value is known.
(x) Because the machines with a hundred states are finite in number, and some halt. | A finite, non-empty set of numbers has a maximum.
:::

::: domanda Meaning of universality
Rule $110$ is universal. What does it mean?
( ) That it produces all possible drawings from a single cell. | From one cell a single drawing is born.
(x) That with a suitable starting row it can imitate any Turing machine. | Program and data are written in the initial row.
( ) That it appears in many natural phenomena. | The adjective concerns computation.
:::

::: domanda Uncomputable growth
Why does $BB$ exceed, from a certain point on, every computable function?
(x) Because a machine that computes the function, with a few more states, enters the contest and makes at least that many steps. | It is the assembly used in the proof.
( ) Because machines with many states are faster. | We count steps, speed has nothing to do with it.
( ) Because it grows exponentially. | $2^n$ is computable, and the beaver exceeds it by far.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $BB(n)$ is the maximum number of steps among the $n$-state machines that halt: $1,6,21,107,47\,176\,870$.
- No program computes it, because it grows faster than every computable function.
- A very simple system, such as rule $110$, can be universal.
- Small rules can hide behaviours that are known only by running them.
:::

**Before this lesson**: [The universal machine and the Church-Turing thesis](unit:macchine-di-turing-3), [Order of growth](unit:costo-degli-algoritmi-1).

**After this lesson**: [The halting problem](unit:indecidibilita-e-riduzioni-1).

**Further reading**: S. Aaronson, *The Busy Beaver Frontier*, 2020; S. Wolfram, *A New Kind of Science*, 2002; M. Cook, *Universality in Elementary Cellular Automata*, 2004.
