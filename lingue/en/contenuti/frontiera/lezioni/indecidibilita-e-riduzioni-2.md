---
unit: indecidibilita-e-riduzioni-2
titolo: The diagonal argument and incompleteness
sottotitolo: How many problems are left without a program, which have at least a sentry, and what mathematical truth has to do with it
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Prevalence of undecidable problems
The [halting problem](unit:indecidibilita-e-riduzioni-1) has no judge. Perhaps it is an oddity, built on purpose with a program that contradicts itself, and all the other problems can be solved. Or perhaps the solvable problems are a few islands in a sea. How can we count how many there are of each, if both are infinite?
:::

There is then a second question. The halting problem has at least a [sentry](unit:macchine-di-turing-2), which gives the signal when the answer is yes. Are there problems without even that?

## The idea in words {#idea}

::: idea A catalogue that always forgets someone
A librarian wants a catalogue of **all** the possible catalogues of the library, one per row. For every row $n$ a visitor checks whether book $n$ appears in catalogue $n$. Then writes a catalogue of their own: it includes book $n$ exactly when it is missing from catalogue $n$. The new catalogue differs from the first in book $1$, from the second in book $2$, from each in at least one book. It was absent. Adding it at the bottom is of no use: the visitor starts again.
:::

A program that decides a problem is a catalogue: for every input it says yes or no. Programs can be put in a row, possible catalogues cannot.

The analogy has two limits.

- A real library has a finite number of books, and then the catalogues are $2^n$, many but listable. The argument bites when the books, that is the inputs, are infinite.
- The visitor can consult every row. A **program** that wanted to do so would have to know what every other program answers, and there the halting problem reappears.

## The guided experiment {#esperimento}

::: previsione Cardinality of problems and programs
A problem is a set of natural numbers: those for which the answer is yes. Let us choose one "at random", flipping a coin for every number. What is the probability that some program decides it?
( ) About half.
( ) Almost certain: programs are infinite in number.
(x) Zero.
( ) It depends on the programming language.
>>> esito
A fixed program guesses the first $k$ flips with probability $2^{-k}$, so all of them with probability zero. Programs are a [countable](unit:insiemi-e-relazioni-3) quantity, and a countable quantity of null probabilities is still zero. The solvable problems are infinite in number, and are a negligible part.
:::

::: laboratorio limiti
{"vista":"diagonale","righe":["10101010","11111111","00000000","11110000","01010101","10010010","11001100","01101001"],"accesa":"accepts","spenta":"rejects or runs","nome":"M"}
---
Every row is a machine, every column the text of a machine. The green row is the language of the machines that do **not accept** their own text. Light up the whole diagonal: what does $D$ become? And turning it all off?
:::

Whatever is in the table, $D$ stays out. The language drawn by the green row therefore has no machine that **recognises** it: a more serious loss than that of halting.

## The formalism {#formalismo}

Let us fix a list of all the machines, $M_1,M_2,\dots$, and call $\langle M_i\rangle$ the text of number $i$.

::: definizione Diagonal language
It is $L_d=\{\langle M_i\rangle: M_i\text{ does not accept }\langle M_i\rangle\}$. It contains the machines that do not accept their own text.
:::

::: lettura The diagonal and the missing row
{"w":440,"h":250,"items":[{"t":"text","p":[150,24],"s":"⟨P₁⟩","c":"muted","size":16},{"t":"text","p":[202,24],"s":"⟨P₂⟩","c":"muted","size":16},{"t":"text","p":[254,24],"s":"⟨P₃⟩","c":"muted","size":16},{"t":"text","p":[306,24],"s":"⟨P₄⟩","c":"muted","size":16},{"t":"text","p":[84,62],"s":"P₁","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[126,38],[174,38],[174,72],[126,72]],"close":true,"c":"force","w":2.6,"parte":"g"},{"t":"text","p":[150,61],"s":"1","c":"force","size":17,"parte":"g"},{"t":"poly","pts":[[178,38],[226,38],[226,72],[178,72]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[202,61],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[230,38],[278,38],[278,72],[230,72]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[254,61],"s":"1","c":"ax","size":17},{"t":"poly","pts":[[282,38],[330,38],[330,72],[282,72]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[306,61],"s":"1","c":"ax","size":17},{"t":"text","p":[84,100],"s":"P₂","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[126,76],[174,76],[174,110],[126,110]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[150,99],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[178,76],[226,76],[226,110],[178,110]],"close":true,"c":"force","w":2.6,"parte":"g"},{"t":"text","p":[202,99],"s":"1","c":"force","size":17,"parte":"g"},{"t":"poly","pts":[[230,76],[278,76],[278,110],[230,110]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[254,99],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[282,76],[330,76],[330,110],[282,110]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[306,99],"s":"1","c":"ax","size":17},{"t":"text","p":[84,138],"s":"P₃","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[126,114],[174,114],[174,148],[126,148]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[150,137],"s":"1","c":"ax","size":17},{"t":"poly","pts":[[178,114],[226,114],[226,148],[178,148]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[202,137],"s":"1","c":"ax","size":17},{"t":"poly","pts":[[230,114],[278,114],[278,148],[230,148]],"close":true,"c":"force","w":2.6,"parte":"g"},{"t":"text","p":[254,137],"s":"1","c":"force","size":17,"parte":"g"},{"t":"poly","pts":[[282,114],[330,114],[330,148],[282,148]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[306,137],"s":"0","c":"ax","size":17},{"t":"text","p":[84,176],"s":"P₄","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[126,152],[174,152],[174,186],[126,186]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[150,175],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[178,152],[226,152],[226,186],[178,186]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[202,175],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[230,152],[278,152],[278,186],[230,186]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[254,175],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[282,152],[330,152],[330,186],[282,186]],"close":true,"c":"force","w":2.6,"parte":"g"},{"t":"text","p":[306,175],"s":"1","c":"force","size":17,"parte":"g"},{"t":"text","p":[84,226],"s":"D","c":"force3","size":20,"parte":"c"},{"t":"poly","pts":[[126,202],[174,202],[174,236],[126,236]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[150,225],"s":"0","c":"force3","size":17,"parte":"c"},{"t":"poly","pts":[[178,202],[226,202],[226,236],[178,236]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[202,225],"s":"0","c":"force3","size":17,"parte":"c"},{"t":"poly","pts":[[230,202],[278,202],[278,236],[230,236]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[254,225],"s":"0","c":"force3","size":17,"parte":"c"},{"t":"poly","pts":[[282,202],[330,202],[330,236],[282,236]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[306,225],"s":"0","c":"force3","size":17,"parte":"c"},{"t":"text","p":[352,62],"s":"1: halts","c":"muted","size":14,"a":"start"},{"t":"text","p":[352,84],"s":"0: runs","c":"muted","size":14,"a":"start"}]}
---
$$\parte{c}{D(j)}=1-\parte{r}{T}(\parte{g}{j,j})\quad\Rightarrow\quad\parte{c}{D}\neq\parte{r}{T(i,\cdot)}\ \text{ for every row }i$$

[r] $T(i,\cdot)$ : row $i$: the answers of machine $i$ to all the texts
[g] $T(j,j)$ : the diagonal: what each machine does on its own text
[c] $D$ : the opposite of the diagonal: it disagrees with row $i$ at place $i$
:::

::: legge Classification of languages
- $L_d$ is **unrecognisable**: no machine accepts exactly its words.
- $H$, the halting problem, is **recognisable** and undecidable.
- $\overline H$, "$P$ runs for ever on $x$", is unrecognisable.
:::

The last line follows from the theorem of the [two sentries](unit:macchine-di-turing-2): if $H$ and $\overline H$ had one each, there would be a judge.

| Problem | Signal for yes | Signal for no |
|---|---|---|
| a number is prime | there is one | there is one |
| $P$ halts on $x$ | there is one: we wait | missing |
| $P$ runs for ever on $x$ | missing | there is one: we wait |
| $P$ halts on **every** input | missing | missing |

**A bridge with mathematics.** A formal theory is a list of axioms with rules of deduction that a program can check. Proofs are texts: they can be generated one after another, from the shortest. A famous result follows.

::: legge Incompleteness (Gödel, 1931)
A formal theory that speaks of programs, or of integers, and proves only true things leaves **unproved** some true statement.
:::

::: approfondimento Hilbert's programme and Gödel's answer
On $8$ September $1930$, in Königsberg, David Hilbert concluded a speech with the sentence that would be engraved on his tomb: we must know, we shall know. The day before, in the same city, at a round table, a twenty-four-year-old named Kurt Gödel had announced in a low voice that he had found true and unprovable statements. Almost nobody noticed, except John von Neumann, who took him aside and within a few weeks derived on his own a further consequence, only to discover that Gödel already had it. Six years later Turing showed that the limit lies in computing itself, whatever the theory.
:::

## The proofs {#dimostrazione}

**$L_d$ is unrecognisable.** Suppose that a machine recognises $L_d$. It is in the list: it is $M_k$ for some $k$. Does it accept its own text?

- If $M_k$ accepts $\langle M_k\rangle$, then $\langle M_k\rangle\in L_d$, because $M_k$ recognises $L_d$. But $L_d$ contains only texts of machines that do **not** accept their own.
- If it does not accept it, then $\langle M_k\rangle\in L_d$ by definition, and $M_k$ should accept it.

In both cases a contradiction. $\square$

**Halting, a second time.** If $H$ were decidable, $L_d$ too would be decided: given $\langle M\rangle$, we ask the judge whether $M$ halts on its own text. If it runs for ever the answer is yes, since a text on which it runs stays out of the accepted ones. If it halts, we run it without fear and see what it answers. But $L_d$ is even unrecognisable. $\square$

**Incompleteness.** Suppose that a theory proves only true things, and that for every pair $(P,x)$ it proves "$P$ halts on $x$" or "$P$ runs for ever on $x$". Then we build a judge: we generate all the proofs in order of length until one of the two comes out. Sooner or later it arrives, and it is true. But the judge is impossible. So for some pair **neither** sentence is provable, and yet one of the two is true. $\square$

Which of the two? If $P$ halted, writing its steps one by one would be enough to have a proof. So the true and unprovable sentence says that $P$ **runs for ever**.

## Worked examples {#esempi}

::: esempio Function uncomputable by growth
Let us define $f(n)=1+$ the largest number printed by a program at most $n$ characters long, without input, that halts.

**It is well defined.** The programs at most $n$ long are finite in number.

**It is uncomputable.** If a program $F$ computed it, we would write one that contains $F$ and prints $f(10^6)$. It is as long as $F$ plus a few dozen characters: much less than a million, if $F$ is of reasonable size, and otherwise we take a larger number. But it prints more than any program at most a million long, itself included.

**The relative.** It is the [busy beaver](unit:macchine-di-turing-4), measured in characters.
:::

The program applies the diagonal to a real list: all the functions of one variable that are written with few symbols.

```python A function outside the list
from itertools import product

def listing(longest):
    """All the correct expressions in x, from the shortest, without duplicates on the first twenty numbers."""
    seen = set()
    for length in range(1, longest + 1):
        for s in product("x12+*-", repeat=length):
            e = "".join(s)
            try:
                f = eval("lambda x: " + e)
                v = tuple(f(k) for k in range(20))
            except (SyntaxError, NameError, ZeroDivisionError):
                continue
            if v not in seen:
                seen.add(v)
                yield e, f

F = list(listing(5))
print(len(F), "functions, for example", [e for e, _ in F[:8]])

def D(n):
    return F[n][1](n) + 1

print("D:", [D(n) for n in range(10)])
print("disagrees with all:", all(D(n) != F[n][1](n) for n in range(len(F))))
print("appears among them:", any(all(f(n) == D(n) for n in range(len(F))) for _, f in F))
>>> uscita
277 functions, for example ['x', '1', '2', '11', '12', '21', '22', '-x']
D: [1, 2, 3, 12, 13, 22, 23, -6, 0, -1]
disagrees with all: True
appears among them: False
```

$D$ is computable, because all the functions of the list always give a result. If the list contained all the programs, some would run for ever, and $D$ would get stuck in asking.

## Common mistakes {#errori}

::: errore Diagonal attributed to an incomplete list
It holds for **every** list. Adding the missing row produces a new one, with a new missing row.
:::

::: errore Unprovability understood as mystery
Unprovable **in that theory**. A theory with more axioms may prove it, and will leave out other sentences. The limit concerns every system, one at a time.
:::

::: errore Improper extension of Gödel's theorems
The theorem speaks of formal theories that contain a little arithmetic or programs. On consciousness, politics, love it is silent.
:::

## Exercises {#esercizi}

::: esercizio Diagonal of a finite table [base]
The rows are $0110$, $1101$, $0011$, $1010$. Write the row opposite to the diagonal. How many rows different from all four are there?
>>> soluzione
**The diagonal.** $0,1,1,0$. The opposite is $1001$.
---
**The others.** The possible rows are $2^4=16$, so $12$ are missing. The diagonal points to one without searching, and works even when the rows are infinite.
:::

::: esercizio Recognisable and co-recognisable problems [base]
For each problem say whether "yes" and "no" have a signal: (a) $P$ prints sooner or later the word `hello`; (b) $P$ never reaches its third line; (c) a number $n$ has more than ten divisors.
>>> soluzione
**(a)** The yes arrives: we run it and watch. The no is missing.
---
**(b)** It is a "never": the no arrives, when the line is reached; the yes is missing.
---
**(c)** Both arrive: we count the divisors and finish.
:::

::: esercizio Countability of the decidable languages [medio]
Prove that the decidable languages are infinite and countable, and that the recognisable ones are countable too. What do you conclude about the unrecognisable languages?
>>> soluzione
**Infinite.** For every $n$ the language $\{a^n\}$ is decidable, and they are all different.
---
**Countable.** Every recognisable language has a machine, and different languages have different machines. Machines are finite texts: they are put in a row. The decidable ones are a part of the recognisable ones.
---
**The others.** The languages in all are as many as the subsets of a countable set, that is uncountably many. Removing a countable quantity leaves uncountably many: almost all are unrecognisable.
:::

::: esercizio Grelling's paradox [medio]
An adjective is **autological** if it describes itself ("short" is short) and **heterological** if it does not ("long" is brief). Is the word "heterological" heterological? Recognise the table, the diagonal and the opposite row. Why is no theorem proved here?
>>> soluzione
**The table.** Rows: adjectives. Columns: words. A cell says whether the adjective describes the word.
---
**The opposite.** "Heterological" is the row opposite to the diagonal. If it were a row, on its own column it would have to say the opposite of itself: if it is heterological it is not, and vice versa.
---
**The difference.** In everyday language nobody has promised that every adjective applies to every word with a yes or a no. For programs the table is precisely defined, and the contradiction necessarily falls on the hypothesis that the judge exists.
:::

::: esercizio Halting on every input [avanzato]
Let $T=\{\langle P\rangle: P\text{ halts on every input}\}$. Prove that $T$ is unrecognisable, using a diagonal on the programs that always halt. Hint: if $T$ were recognisable all its elements could be [listed](unit:macchine-di-turing-2).
>>> soluzione
**The list.** From a machine that recognises $T$ we obtain one that prints one after another all the programs of $T$: $P_1,P_2,\dots$
---
**The diagonal.** Let $D(n)$ be: obtain $P_n$ from the list, run it on the input $n$, and return its result plus $1$. The run ends, because $P_n\in T$.
---
**The contradiction.** $D$ is a program that always halts, so $\langle D\rangle\in T$ and $D=P_k$ for some $k$. Then $D(k)=P_k(k)+1=D(k)+1$. Impossible. $\square$
---
**The comparison.** For the halting problem one signal is missing; here it is proved that both are, because "$P$ runs for ever on some input" is unrecognisable too.
:::

## Did you get it? {#domande}

::: domanda Difference of the diagonal row
How do we prove that the row opposite to the diagonal is different from row number $1000$?
( ) By observing that it is written at the bottom. | Its position in the drawing makes no difference.
( ) By comparing them in all the columns. | They would be infinite, and one is sufficient.
(x) By looking at column $1000$, where the two rows are opposite by construction. | One place is enough, chosen in advance for every row.
:::

::: domanda Missing signal in the halting problem
What is missing from the halting problem, which is recognisable and undecidable?
( ) A signal when the answer is yes. | There is one: the program halts, and we see it.
( ) A precise definition. | The definition is there, and it is what makes the proof possible.
(x) A signal when the answer is no. | "Runs for ever" is never seen to happen.
:::

::: domanda Incompleteness from the halting problem
How is incompleteness obtained from the halting problem?
( ) Some statements are neither true nor false. | A program halts or it does not: one of the two sentences is true.
( ) Proofs are too long to be written. | Their length is finite, and in theory this is enough.
(x) If every case had a proof, searching through all of them would give a judge. | And the judge is impossible.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Programs are countable, problems are not: almost all problems are left without a program.
- The row opposite to the diagonal differs from every row of a list.
- There are three floors: decidable, recognisable, unrecognisable. Halting lies on the second, its opposite on the third.
- From the impossibility of the judge it follows that every rich enough formal theory leaves out some truth.
:::

**Before this lesson**: [The halting problem](unit:indecidibilita-e-riduzioni-1), [Cardinality of infinite sets](unit:insiemi-e-relazioni-3).

**After this lesson**: [Reductions and Rice's theorem](unit:indecidibilita-e-riduzioni-3).

**Further reading**: D. R. Hofstadter, *Gödel, Escher, Bach*, 1979; T. Franzén, *Gödel's Theorem: An Incomplete Guide to Its Use and Abuse*, 2005.
