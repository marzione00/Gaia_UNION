---
unit: grammatiche-e-analizzatori-4
titolo: Pushdown automata and the pumping lemma
sottotitolo: The machine that recognises grammars, an algorithm that reads them all, and three things to count that are too many
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Garden-path sentence
Read the sentence in the title. Who does what? Time passes as fast as an arrow. Or else: certain insects, the time flies, are fond of an arrow. The words are the same, and no grammar of English can choose for us. A program that translates or answers questions must find **all** the readings, and quickly, even when the grammar is ambiguous and the parser of the [last lesson](unit:grammatiche-e-analizzatori-3) gives up. Is there a method that works for any grammar? And are there structures that no grammar of this kind describes?
:::

## The idea in words {#idea}

::: idea Plates to stack
A waiter counts the guests like this: for everyone who comes in he puts a plate on the stack, for everyone who goes out he removes one. If at the end the stack is empty, they have all left. With a single stack he can compare **two** quantities, entries and exits. Now he is asked to check also that the coats collected are as many as the guests. After the first comparison the stack is empty: the number to compare has been lost together with the plates.
:::

A **pushdown machine** is a finite automaton with in addition an unlimited stack, of which it sees only the top.

The analogy has two limits.

- One does not write on plates. On the stack of the machine different symbols are placed, and so parentheses of many kinds are checked.
- The waiter always decides what to do. A pushdown machine can be **non-deterministic**, and it really needs this freedom, because for palindromes it must guess where the middle is.

## The guided experiment {#esperimento}

::: previsione Language $a^nb^nc^n$
For $a^nb^n$ the rule $S\to aSb\mid\varepsilon$ is enough. For $a^nb^nc^n$, as many $a$ as $b$ as $c$, what do you expect?
( ) A similar rule, a little longer.
( ) Two rules, one for the $a$ and the $b$ and one for the $b$ and the $c$.
(x) No context-free grammar succeeds.
( ) A grammar succeeds, provided it is ambiguous.
>>> esito
A rule gives birth to two symbols together, to the right and to the left of a variable, and couples **two** quantities. The third would be left unattached. It is the same trouble as the waiter's, and in the proof it becomes a certainty.
:::

::: laboratorio grammatiche
{"vista":"triangolo","scelte":[{"nome":"balanced parentheses","regole":["S -> A B | A C | S S","C -> S B","A -> (","B -> )"],"parola":"(())()"},{"nome":"a sentence with two readings","regole":["S -> NP VP","NP -> N N | time","VP -> V NQ | V PP","PP -> P NQ","NQ -> D N","N -> time | flies | arrow","V -> flies | like","P -> like","D -> an"],"parola":"time flies like an arrow"},{"nome":"as many a as b","regole":["S -> A T | A B","T -> S B","A -> a","B -> b"],"parola":"aabb"}]}
---
Every cell concerns a stretch of the word, and says which symbols derive it. Tap the cell at the top and then those that light up: you are going down the tree. Shorten or change the word and see when the top becomes empty.
:::

A long stretch is made of two shorter stretches already solved. It is [dynamic programming](unit:progettazione-di-algoritmi-2) applied to grammars.

## The formalism {#formalismo}

::: definizione Pushdown automaton
An automaton with states $Q$ and a stack of symbols. A move depends on the state, on the symbol read (or on none, $\varepsilon$) and on the top of the stack; it changes state and replaces the top with a row of symbols, even an empty one. It accepts if a sequence of moves finishes the word in a final state.
:::

::: lettura A move of the machine
{"w":446,"h":136,"items":[{"t":"text","p":[20,24],"s":"word","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,34],[52,34],[52,66],[20,66]],"close":true,"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[36.0,55.95],"s":"a","c":"force2","size":17,"parte":"l"},{"t":"poly","pts":[[52,34],[84,34],[84,66],[52,66]],"close":true,"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[68.0,55.95],"s":"a","c":"force2","size":17,"parte":"l"},{"t":"poly","pts":[[84,34],[116,34],[116,66],[84,66]],"close":true,"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[100.0,55.95],"s":"b","c":"force2","size":17,"parte":"l"},{"t":"poly","pts":[[116,34],[148,34],[148,66],[116,66]],"close":true,"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[132.0,55.95],"s":"b","c":"force2","size":17,"parte":"l"},{"t":"arrow","p":[100,96,100,72],"c":"force2","w":2.4,"parte":"l"},{"t":"circle","p":[212,70,22],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[212,76.3],"s":"q","c":"ax","size":18},{"t":"circle","p":[300,70,22],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[300,76.3],"s":"r","c":"ax","size":18},{"t":"arrow","p":[236,70,274,70],"c":"force3","w":2.6,"parte":"r"},{"t":"text","p":[256,30],"s":"reads b,","c":"force3","size":14,"parte":"r"},{"t":"text","p":[256,47],"s":"pops A","c":"force3","size":14,"parte":"r"},{"t":"text","p":[400,24],"s":"stack","c":"muted","size":14},{"t":"poly","pts":[[374,34],[426,34],[426,62],[374,62]],"close":true,"c":"force","w":2.6,"parte":"c"},{"t":"text","p":[400,54],"s":"A","c":"force","size":17,"parte":"c"},{"t":"poly","pts":[[374,64],[426,64],[426,92],[374,92]],"close":true,"c":"muted","w":1.5},{"t":"text","p":[400,84],"s":"A","c":"muted","size":16},{"t":"poly","pts":[[374,94],[426,94],[426,122],[374,122]],"close":true,"c":"muted","w":1.5},{"t":"text","p":[400,114],"s":"$","c":"muted","size":16}]}
---
$$(\,q,\;\parte{l}{b},\;\parte{c}{A}\,)\;\to\;\parte{r}{(\,r,\;\varepsilon\,)}$$

[l] $b$ : the symbol of the word under the head
[c] $A$ : the top of the stack, the only visible part
[r] $(r,\varepsilon)$ : new state, and nothing in place of $A$: the stack gets shorter
:::

::: legge Equivalence of grammars and pushdown automata
A language has a context-free grammar if and only if a pushdown machine, possibly non-deterministic, recognises it.
:::

One direction you already know: the machine puts on the stack the expected symbols and expands them, as the parser did, **guessing** the rule instead of reading it in a table.

**Recognising with any grammar.** Every grammar can be rewritten in **Chomsky form**, where the rules are only $A\to BC$ and $A\to a$. Then this holds:

::: metodo Cocke-Younger-Kasami algorithm
1. For every symbol of the word, the variables $A$ with a rule $A\to a$.
2. For every longer stretch, from short to long, and for every way of cutting it in two: if $B$ derives the left piece, $C$ the right one, and there is $A\to BC$, then $A$ derives the stretch.
3. The word belongs to the language if $S$ is in the cell at the top.
:::

The stretches are about $\tfrac{n^2}2$ and each is cut in at most $n-1$ ways: time $O(n^3)$, with any fixed grammar. Keeping track of **how many** ways, the triangle also counts the trees.

| Level | Rules allowed | Machine | Example |
|---|---|---|---|
| regular | $A\to aB$, $A\to\varepsilon$ | finite automaton | ends with $01$ |
| context-free | $A\to\alpha$ | one stack | $a^nb^n$ |
| context-sensitive | $\alpha\to\beta$, $\lvert\beta\rvert\ge\lvert\alpha\rvert$ | tape as long as the word | $a^nb^nc^n$ |
| unrestricted | $\alpha\to\beta$ | [Turing machine](unit:macchine-di-turing-1) | any computation |

::: approfondimento Divergent interpretations of a request
A request to a website often passes through two programs: a guard that checks it and a server that carries it out. If the two have even slightly different grammars, the same text can mean "harmless" for the first and "delete everything" for the second. Many attacks of the last twenty years are born from this gap: messages that one program cuts at one point and its neighbour at another, data written so as to be read as commands. The defence is the same as in these lessons: a **single** grammar, written down, unambiguous, and a parser that rejects everything outside it, before anyone interprets it.
:::

## The proofs {#dimostrazione}

::: legge Pumping lemma for context-free languages
If $L$ is context-free there is a number $p$ such that every $w\in L$ at least $p$ long is divided into $w=uvxyz$ with: $vy\ne\varepsilon$, $\lvert vxy\rvert\le p$, and $uv^kxy^kz\in L$ for every $k\ge0$.
:::

**Proof.** Let us take the Chomsky form, with $m$ variables, and $p=2^m$. The tree of a word at least $2^m$ long has a path with more than $m$ variables, because every node has at most two below it. Among the last $m+1$ variables of the longest path one is repeated: an upper $A$ and a lower $A$. From the lower $A$ comes $x$, from the upper one $vxy$: so $A\Rightarrow^*vAy$ and $A\Rightarrow^*x$. The first piece of tree can be repeated $k$ times, or skipped. The upper $A$ uses a rule with two variables, and neither vanishes: $vy\ne\varepsilon$. It is low enough for $vxy$ to be at most $2^m$ long. $\square$

**The consequence.** If $\{a^nb^nc^n\}$ were context-free, take $w=a^pb^pc^p$. The stretch $vxy$, at most $p$ long, touches at most **two** kinds of letters: it does not reach from the $a$ to the $c$. Repeating $v$ and $y$ at most two quantities grow and the third stays still. The word obtained is outside the language, against the lemma. $\square$

## Worked examples {#esempi}

::: esempio Pushdown automaton for $a^nb^n$
**The states.** $q$, while reading the $a$; $r$, while reading the $b$; $f$, final. At the bottom of the stack a mark $\$$.

**The moves.** In $q$ with $a$: push $A$. In $q$ with $b$ and $A$ on top: pop it, go to $r$. In $r$ with $b$ and $A$ on top: pop it. In $q$ or in $r$ with $\$$ on top, without reading: go to $f$.

**The test.** On $aab$ after the $b$ an $A$ is left on top: no move leads to $f$, and the word is rejected. On $abb$ we reach $f$ before the second $b$, which is still to be read: rejected.
:::

The program fills the triangle counting the trees, on the sentence of the problem.

```python How many readings a sentence has
from collections import Counter

rules = [
    ("Sentence", "Subject", "Action"),
    ("Subject", "Noun", "Noun"),
    ("Action", "Verb", "Manner"),
    ("Action", "Verb", "Thing"),
    ("Manner", "Preposition", "Thing"),
    ("Thing", "Article", "Noun"),
]
dictionary = {
    "time": ["Noun", "Subject"],
    "flies": ["Noun", "Verb"],
    "like": ["Verb", "Preposition"],
    "an": ["Article"], "arrow": ["Noun"],
}

def readings(sentence):
    P = sentence.split()
    n = len(P)
    T = {(i, i + 1): Counter(dictionary[p]) for i, p in enumerate(P)}
    steps = 0
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length
            T[i, j] = Counter()
            for k in range(i + 1, j):
                for A, B, C in rules:
                    T[i, j][A] += T[i, k][B] * T[k, j][C]
                    steps += 1
    return T[0, n]["Sentence"], steps

for sentence in ["time flies like an arrow", "arrow flies like an arrow", "an time flies"]:
    print(f"{sentence:28}", *readings(sentence))
>>> uscita
time flies like an arrow     2 120
arrow flies like an arrow    1 120
an time flies                0 24
```

The sentence has two readings, found with the same work needed for a single one. A real grammar has thousands of rules, and a sentence of twenty words can have millions of trees: to choose among them every rule is given a probability.

## Common mistakes {#errori}

::: errore Lemma used as a sufficient condition
The lemma says what happens **if** the language is context-free. Some languages respect it and are outside all the same: to prove that a language is inside we write a grammar.
:::

::: errore Division chosen by the prover
To reach the contradiction we must exclude **every** allowed division $uvxyz$. Dealing with a convenient one leaves the others open.
:::

::: errore Power of two stacks underestimated
With one more stack the machine recognises $a^nb^nc^n$, and much more: two stacks, used as the two halves of a tape, do everything a Turing machine does.
:::

## Exercises {#esercizi}

::: esercizio Evolution of the stack [base]
With the machine of the example write the stack after every symbol of $aabb$, with the top on the left.
>>> soluzione
**Going up.** $\$$, then $A\$$, then $AA\$$.
---
**Going down.** After the first $b$: $A\$$, state $r$. After the second: $\$$. Without reading we go to $f$: accepted.
:::

::: esercizio CYK algorithm [base]
With $S\to AT\mid AB$, $T\to SB$, $A\to a$, $B\to b$, fill the triangle of $aabb$.
>>> soluzione
**Stretches of length one.** $A$, $A$, $B$, $B$.
---
**Length two.** $aa$: nothing. $ab$: $S$. $bb$: nothing.
---
**Length three and four.** $aab$: $A$ with $T$ on $ab$ would be needed, which is missing: nothing. $abb$: $S$ on $ab$ and $B$: $T$. At the top $a$ and $abb$: $A$ and $T$ give $S$. Accepted.
:::

::: esercizio Chomsky normal form [medio]
Rewrite $S\to aSa\mid bSb\mid c$ using only rules $A\to BC$ and $A\to a$.
>>> soluzione
**The terminals on their own.** $A\to a$, $B\to b$, and $S\to c$ is already fine.
---
**Three symbols into two.** $S\to ASA$ becomes $S\to AX$, $X\to SA$; in the same way $S\to BY$, $Y\to SB$.
---
**The check.** $aca$: $S\Rightarrow AX\Rightarrow aX\Rightarrow aSA\Rightarrow acA\Rightarrow aca$.
:::

::: esercizio Cost of the CYK algorithm [medio]
How many pairs (stretch, cut) does the algorithm look at on a word of $n$ symbols? Calculate them for $n=5$ and compare them with the steps of the program.
>>> soluzione
**The sum.** The stretches of length $l$ are $n-l+1$, with $l-1$ cuts: $\sum_{l=2}^{n}(n-l+1)(l-1)$.
---
**The formula.** It is the number of ways of choosing start, cut and end among $n+1$ places: $\binom{n+1}3=\tfrac{(n+1)n(n-1)}6$.
---
**For $n=5$.** $\binom63=20$, and with six rules $120$ steps: the number printed by the program.
:::

::: esercizio Language of repeated words [avanzato]
Prove that $L=\{ww: w\in\{a,b\}^*\}$ is outside the context-free languages. Hint: look at $a^pb^pa^pb^p$.
>>> soluzione
**The word.** If $L$ were context-free, $a^pb^pa^pb^p=uvxyz$ with $\lvert vxy\rvert\le p$. Let us take $k=0$: $uxz$ is left, shorter by at least $1$ and at most $p$ letters.
---
**Stretch inside the first half.** With only the first two blocks touched, $a^ib^ja^pb^p$ is left with $i+j<2p$ and $i+j\ge p$. If it were $w'w'$, the second half, less than $2p$ and more than $p$ long, would end with $b^p$ and start inside the third block: $w'=a^{s}b^p$ with $s<p$. The first half would have to contain the missing $a$ of the third block at its end, that is end with $a$. Contradiction.
---
**Stretch in the second half.** It is the same argument, read backwards.
---
**Stretch across the centre.** Only the second and the third block are shortened: $a^pb^ia^jb^p$ with $i<p$ or $j<p$. If it were $w'w'$, $w'$ would start with $p$ times $a$ and end with $p$ times $b$, so it would be at least $2p$ long, and the word at least $4p$. It is shorter: contradiction. $\square$
:::

## Did you get it? {#domande}

::: domanda Capability added by the stack
A finite automaton with a stack can recognise $a^nb^n$. What does the stack allow it to do?
( ) To use infinitely many states. | The states stay finite in number: only the stack grows.
( ) To go back and read the word from the beginning. | The word is read only once.
(x) To remember an arbitrarily large number and use it up once. | One $A$ for every $a$, removed by every $b$.
:::

::: domanda Generality and speed of parsing
The triangle algorithm works with every grammar. Why does a compiler usually use an LL(1) parser or the like?
( ) Because the triangle goes wrong with ambiguous grammars. | It treats them very well, and counts the trees.
( ) Because the triangle uses the Chomsky form, impossible for programming languages. | Every grammar can be rewritten like that.
(x) Because $n^3$ is too much for files of a hundred thousand symbols, and with LL(1) a time proportional to $n$ is enough. | $10^{15}$ steps against $10^5$.
:::

::: domanda Interpretation of the pumping lemma
In the pumping lemma the two pieces $v$ and $y$ are repeated together. Where does the pair come from?
(x) From a variable that, along a branch of the tree, reappears below itself. | $A\Rightarrow^*vAy$ can be repeated as many times as we like.
( ) From two equal states of the automaton. | It is the argument for regular languages, where a single piece is repeated.
( ) From the two halves of the word. | $v$ and $y$ can be anywhere, near each other.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Context-free grammars are equivalent to automata with one stack.
- The triangle recognises with any grammar in time $n^3$, and counts the readings.
- One stack couples two quantities: $a^nb^nc^n$ and exact copies stay outside.
- Beyond context-free grammars there is a ladder that ends in Turing machines.
:::

**Before this lesson**: [Parsers for LL(1) grammars](unit:grammatiche-e-analizzatori-3), [Dynamic programming](unit:progettazione-di-algoritmi-2).

**After this lesson**: [Definition of a Turing machine](unit:macchine-di-turing-1).

**Further reading**: J. E. Hopcroft, R. Motwani, J. D. Ullman, *Introduction to Automata Theory, Languages, and Computation*, chapters 6 and 7.
