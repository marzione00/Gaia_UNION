---
unit: indecidibilita-e-riduzioni-3
titolo: Reductions and Rice's theorem
sottotitolo: If I could solve this, I could solve that too: the argument that links impossible problems together
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Undecidability of a simple property
Let us give up knowing whether a program halts. Let us settle for a more modest question: given a program, will it ever print the word `hello`? It looks like a check for children. Or: do two programs do the same thing? Or again, without programs: with these four domino tiles, repeated at will, can the same word be obtained above and below? For each we would have to redo from scratch the argument of the [contrarian](unit:indecidibilita-e-riduzioni-1). Is there a shortcut?
:::

## The idea in words {#idea}

::: idea The interpreter who cannot exist
You know for certain that nobody in the world reads a certain ancient language. An acquaintance claims to read Sumerian. You, however, own a perfect dictionary that translates every text of the ancient language into Sumerian, word for word. If the acquaintance were telling the truth, it would be enough to translate and have the result read: the ancient language would have a reader. It has none. So the acquaintance is mistaken, and you know it **without having asked a single question**.
:::

The translation is the **reduction**. It goes from the problem already known to be impossible towards the new one.

The analogy has two limits.

- A human translator loses some nuance. The reduction must preserve one thing only, with absolute precision: the answer, yes or no.
- The dictionary must **exist** and be usable: the translation must be carried out by a program that always halts, without understanding the text.

## The guided experiment {#esperimento}

Emil Post's tiles: each has a word above and one below. We line up as many as we like, even repeated, until the same word is read above and below.

::: previsione Post correspondence problem
Four tiles: $\tfrac{aab}{a}$, $\tfrac{ab}{abb}$, $\tfrac{ab}{bab}$, $\tfrac{ba}{aab}$. The shortest row that succeeds, how many tiles does it use?
( ) Four, one of each kind.
( ) Eight.
( ) No row succeeds.
(x) Sixty-six.
>>> esito
Sixty-six, and every shorter row fails. Whoever had stopped looking after fifty tiles would have concluded, wrongly, that the game is impossible. With other small tiles the shortest solution uses hundreds, and **no formula** says in advance when we may give up.
:::

::: laboratorio limiti
{"vista":"tessere","scelte":[{"nome":"easy","tessere":[["b","ca"],["a","ab"],["ca","a"],["abc","c"]]},{"nome":"a little less so","tessere":[["1","00"],["100","1"],["0","100"]]},{"nome":"three hopeless tiles","tessere":[["10","101"],["011","11"],["101","011"]]},{"nome":"the one with sixty-six","tessere":[["aab","a"],["ab","abb"],["ab","bab"],["ba","aab"]]}]}
---
Solve the first two by hand. Which tile can go first? Then let the machine search on all four and compare what it says: when is the answer "no" certain, and when is it only giving up?
:::

## The formalism {#formalismo}

::: definizione Reduction
$A$ **reduces** to $B$, written $A\le_mB$, if there is a function $f$, computed by a program that always halts, such that for every word $w$

$$w\in A\iff f(w)\in B.$$
:::

::: lettura A borrowed judge
{"w":500,"h":144,"items":[{"t":"poly","pts":[[58,14],[396,14],[396,132],[58,132]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[227,126],"s":"judge of A","c":"ax","size":15},{"t":"text","p":[16,72],"s":"w","c":"force2","size":20,"a":"start","parte":"w"},{"t":"arrow","p":[36,66,82,66],"c":"force2","w":2.4,"parte":"w"},{"t":"poly","pts":[[88,40],[172,40],[172,92],[88,92]],"close":true,"c":"force","w":2.4,"parte":"f"},{"t":"text","p":[130,73],"s":"f","c":"force","size":22,"parte":"f"},{"t":"arrow","p":[176,66,240,66],"c":"force","w":2.4,"parte":"f"},{"t":"text","p":[208,54],"s":"f(w)","c":"force","size":16,"parte":"f"},{"t":"poly","pts":[[246,40],[376,40],[376,92],[246,92]],"close":true,"c":"force3","w":2.4,"parte":"b"},{"t":"text","p":[311,73],"s":"judge of B","c":"force3","size":16,"parte":"b"},{"t":"arrow","p":[380,66,430,66],"c":"force3","w":2.4,"parte":"b"},{"t":"text","p":[438,72],"s":"yes/no","c":"force3","size":16,"a":"start","parte":"b"}]}
---
$$\parte{w}{w}\;\xrightarrow{\;\parte{f}{f}\;}\;f(w)\;\xrightarrow{\;\parte{b}{\text{judge of }B}\;}\;\text{yes/no}$$

[w] $w$ : a question about problem $A$
[f] $f$ : the translation into a question about $B$, which has the same answer
[b] $B$ : whoever can answer about $B$ also answers about $A$: the whole box is a judge of $A$
:::

::: legge Transfer of undecidability
If $A\le_mB$ and $B$ is decidable, so is $A$. Hence, if $A\le_mB$ and $A$ is **undecidable**, so is $B$. The same holds with "recognisable" in place of "decidable".
:::

The sign $\le$ is read "is at least as easy as": $A$ is at most as hard as $B$. To prove that a new problem $N$ is impossible we reduce $H$ **to** $N$, and the opposite direction says nothing useful.

A single reduction is worth infinitely many.

::: legge Rice's theorem (1953)
Let $\mathcal P$ be a property that concerns **what** a program **computes**, true for some program and false for some other. Deciding whether a program has the property $\mathcal P$ is impossible.
:::

| Question about a program | Concerns | Decidable? |
|---|---|---|
| Does it always return zero? | what it computes | no |
| Does it do the same as this other one? | what it computes | no |
| Does it accept at least one word? | what it computes | no |
| Is it longer than a hundred lines? | how it is written | yes |
| Does it halt within a thousand steps on `x`? | a finite piece of the run | yes |

::: approfondimento Undecidable problems in mathematics
Emil Post found the main ideas of this theory in the nineteen-twenties, before everyone, and for years kept them in a drawer, fearing they were incomplete. In $1946$ he proved that the game of the tiles is undecidable, and since then it has been the favourite starting point for reductions: it is a problem about words, with no machines in sight. In $1966$ Robert Berger did the same with coloured paving stones: no program says whether a set of shapes can cover the plane. In $1970$ Yuri Matiyasevich, aged twenty-two, completed the work of Martin Davis, Hilary Putnam and Julia Robinson, and closed the problem from which we had started: for equations with integers the procedure sought by Hilbert does not exist.
:::

## The proofs {#dimostrazione}

**Transfer of undecidability.** If $G$ decides $B$ and $f$ reduces $A$ to $B$, the program "compute $f(w)$, then answer like $G$" decides $A$: it halts, because both parts halt, and the answer is the right one by the definition of reduction. $\square$

**Rice's theorem.** Let $V$ be the program that runs for ever on every input. Suppose that $V$ is **without** the property $\mathcal P$ (otherwise we argue with the opposite property), and let $S$ be a program that has it. Let us reduce $H$ to $\mathcal P$. Given a pair $\langle P,x\rangle$ we write the program $Q$:

$$\begin{gathered}Q(y):\;\text{run }P\text{ on }x\text{, showing nothing;}\\\text{then answer like }S(y).\end{gathered}$$

- If $P$ halts on $x$, $Q$ gets past the first part and computes exactly what $S$ computes: it has the property.
- If $P$ runs for ever on $x$, $Q$ stays silent, like $V$, and is without the property.

So $\langle P,x\rangle\in H$ if and only if $Q$ has the property. The text of $Q$ is written at once, without running $P$: it is a reduction. $\square$

::: legge Undecidability of ambiguity
The problem of the tiles reduces to "is this [grammar ambiguous](unit:grammatiche-e-analizzatori-2)?".
:::

**Proof.** Given the tiles $\tfrac{s_1}{t_1},\dots,\tfrac{s_n}{t_n}$ we use $n$ new symbols $1,\dots,n$, and the grammar

$$S\to A\mid B,\qquad A\to s_i\,A\,i\mid s_i\,i,\qquad B\to t_i\,B\,i\mid t_i\,i.$$

From $A$ are born the words "what is read above, followed by the list of the tiles backwards"; from $B$ the same with what is read below. Inside $A$ the final list forces the derivation, and so inside $B$. A word has two trees only if it is born from both sides: same list of tiles, same word above and below. It is a solution of the game. $\square$

## Worked examples {#esempi}

::: esempio Reduction from halting to printing a word
**The right direction.** We reduce $H$ to the new question.

**The translation.** Given $P$ and $x$, we delete from $P$ all the printing instructions and add: run $P$ on $x$, then print `hello`.

**The check.** The new program prints `hello` if and only if $P$ halts on $x$. Why delete the prints? Otherwise $P$ could write `hello` by itself before finishing, and the equivalence would fall.

**The conclusion.** A judge for `hello` would give a judge for halting. It is impossible.
:::

The program looks for the solutions of the game of the tiles. It remembers only **what is left over** on one of the two sides: it is all that is needed to go on.

```python A sentry for the tiles
def search(tiles, limit=100_000):
    """Search by levels: the first solution found is the shortest."""
    seen, level, n = set(), [("", "")], 0
    while level and len(seen) < limit:
        n, following = n + 1, []
        for above, below in level:
            for a, b in tiles:
                s, t = above + a, below + b
                k = min(len(s), len(t))
                if s[:k] == t[:k]:
                    if len(s) == len(t):
                        return f"the shortest uses {n} tiles"
                    rest = (s[k:], t[k:])
                    if rest not in seen:
                        seen.add(rest)
                        following.append(rest)
        level = following
    return "none, and it is certain" if not level else f"none up to {n} tiles: I give up"

for tiles in (
    [("b", "ca"), ("a", "ab"), ("ca", "a"), ("abc", "c")],
    [("1", "00"), ("100", "1"), ("0", "100")],
    [("10", "101"), ("011", "11"), ("101", "011")],
    [("aab", "a"), ("ab", "abb"), ("ab", "bab"), ("ba", "aab")],
    [("110", "1"), ("1", "0"), ("0", "110")],
):
    print(search(tiles))
>>> uscita
the shortest uses 5 tiles
the shortest uses 7 tiles
none, and it is certain
the shortest uses 66 tiles
none up to 47 tiles: I give up
```

For the last group the search gives up: raising the limit it might find something, or not. It is a sentry, and the theorem says that not much more can be done.

## Common mistakes {#errori}

::: errore Reduction in the wrong direction
"My problem reduces to halting" only says that **with** a judge of halting I would solve it. Adding two numbers reduces to halting too, and adding is very easy.
:::

::: errore Execution of the program during the translation
The function $f$ must always halt. It may **write** "run $P$ on $x$" in the text it produces, and writing is not running.
:::

::: errore Rice's theorem on properties of the text
"It contains the word `while`" is checked in a moment. The theorem concerns the properties that are the same for two programs that always give the same answers, even if written differently.
:::

## Exercises {#esercizi}

::: esercizio Checking a reduction between sets [base]
Let $A$ be the set of the even numbers and $B$ that of the multiples of $10$. Does the function $f(n)=5n$ reduce $A$ to $B$? And $f(n)=10n$?
>>> soluzione
**The first.** $5n$ is a multiple of $10$ if and only if $n$ is even: yes.
---
**The second.** $10n$ is always a multiple of $10$, even for $n=3$, which is odd: the double arrow falls. No.
:::

::: esercizio Scope of Rice's theorem [base]
Which questions are undecidable by Rice's theorem? (a) $P$ gives the same result on $3$ and on $5$. (b) $P$ uses more than ten variables. (c) $P$ halts on infinitely many inputs. (d) $P$ computes a computable function.
>>> soluzione
**(a) and (c).** They concern what it computes, and hold for some programs only: undecidable.
---
**(b)** It concerns the text: we count the variables, decidable.
---
**(d)** It holds for every program: the answer is always yes, and is decided without looking.
:::

::: esercizio Equivalence of programs [medio]
Prove that deciding whether two programs give the same answers on every input is impossible, reducing to this the problem "does $P$ accept at least one word?".
>>> soluzione
**The starting point.** "$P$ accepts at least one word" is undecidable by Rice's theorem, and therefore so is "$P$ accepts none".
---
**The translation.** $f(P)=\langle P',N\rangle$, where $N$ immediately rejects every word and $P'$ is built like this: on $y$, for $k=1,2,3,\dots$ up to the length of $y$ it runs $k$ steps of $P$ on the first $k$ words; if one is accepted it accepts, otherwise it rejects.
---
**The check.** $P'$ always halts. If $P$ accepts nothing, $P'$ rejects everything like $N$. If $P$ accepts a word, $P'$ accepts the long enough $y$, and differs from $N$. A judge of equality would decide the initial question.
:::

::: esercizio Post problem with a single letter [medio]
If the words of the tiles use only the letter $a$, the game becomes decidable. Find the criterion and apply it to $\tfrac{aaa}{a}$, $\tfrac{a}{aaaaa}$.
>>> soluzione
**The translation into numbers.** Only the difference $d_i=\lvert s_i\rvert-\lvert t_i\rvert$ counts, and the order makes no difference: we look for quantities, not all zero, with sum of the differences zero.
---
**The criterion.** It is possible if some $d_i$ is zero, or if there is a positive one $p$ and a negative one $-q$: we take $q$ tiles of the first kind and $p$ of the second.
---
**The example.** $d_1=2$, $d_2=-4$: four of the first and two of the second, or more briefly two and one. Above $3+3+1=7$ letters, below $1+1+5=7$.
:::

::: esercizio Transitivity of reductions [avanzato]
Prove that if $A\le_mB$ and $B\le_mC$ then $A\le_mC$, and that $A\le_mB$ is equivalent to $\overline A\le_m\overline B$. Deduce that $H$ does not reduce to its own complement.
>>> soluzione
**Sticking.** If $f$ and $g$ are the two reductions, $g(f(w))$ is always computed, and $w\in A\iff f(w)\in B\iff g(f(w))\in C$.
---
**The complements.** $w\in A\iff f(w)\in B$ says the same as $w\notin A\iff f(w)\notin B$: the same $f$ works.
---
**Halting.** If $H\le_m\overline H$, passing to the complements $\overline H\le_mH$. $H$ is recognisable, so $\overline H$ would be too. But then $H$ would be [decidable](unit:indecidibilita-e-riduzioni-2). Contradiction. $\square$
:::

## Did you get it? {#domande}

::: domanda Construction of a reduction
You want to prove that problem $N$ is undecidable. What do you build?
( ) A translation from $N$ to halting. | It shows that $N$ is at most as hard as halting: it might be easy.
( ) A program that solves $N$ in many cases. | On the hard cases the doubt would remain.
(x) A translation from halting to $N$. | A judge for $N$ would give one for halting.
:::

::: domanda Semantic and syntactic properties
To which question does Rice's theorem apply?
( ) Does the program end with a blank line? | It is a property of the text, we look.
(x) Does the program return the maximum of every list it receives? | It concerns what it computes, and holds for some programs only.
( ) Does the program halt within a hundred steps on the input $0$? | We run it for a hundred steps and we know.
:::

::: domanda Bounded search without result
A program tries all the rows up to a hundred tiles and finds no solutions. What can be concluded?
( ) That the game has no solution. | We would need to know when to stop, and no general rule says so.
(x) That any solution uses more than a hundred tiles. | Beyond that point there is silence.
( ) That the program has a mistake. | The behaviour is the one expected of a sentry.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A reduction translates the questions of one problem into those of another, preserving the answer.
- Impossibility travels in the direction of the arrow: from $A$ to $B$ if $A\le_mB$.
- By Rice every interesting property of what a program computes is undecidable.
- Problems without programs too, such as the tiles or ambiguous grammars, fall with the same method.
:::

**Before this lesson**: [The diagonal argument and incompleteness](unit:indecidibilita-e-riduzioni-2), [Ambiguity of grammars](unit:grammatiche-e-analizzatori-2).

**After this lesson**: [Soundness and completeness of analysers](unit:indecidibilita-e-riduzioni-4), [The Cook-Levin theorem](unit:p-np-e-np-completezza-3).

**Further reading**: E. L. Post, *A Variant of a Recursively Unsolvable Problem*, 1946; M. Sipser, *Introduction to the Theory of Computation*, chapter 5.
