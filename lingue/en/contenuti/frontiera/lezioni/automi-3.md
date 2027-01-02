---
unit: automi-3
titolo: Regular expressions and the limits of automata
sottotitolo: Minimal automata and languages out of reach
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Two conditions on the number of occurrences
Consider the words made of $a$ and $b$. A first client asks for an automaton that accepts those in which the pair $ab$ appears as many times as the pair $ba$. A second client asks for an automaton that accepts those in which the letter $a$ appears as many times as the letter $b$. Which of the two can be satisfied?
:::

The two requests seem to call for the same kind of work: counting two things and comparing them. Since the counts grow without limit and an automaton has a fixed memory, we are tempted to answer “neither”.

One of the two requests is instead possible, and five states are enough. The other is impossible, and it can be proved that no automaton, however large, satisfies it. This lesson teaches the method for reaching both conclusions: how an automaton is designed, how a language is described with a formula, how we recognise that a problem lies beyond the reach of these machines.

## The idea in words {#idea}

::: idea Two pasts are equal if they have the same future
To design an automaton we ask: of everything I have read, what is needed to answer, whatever comes next? Two beginnings of a word can be confused if every continuation gives both the same answer. They must be kept distinct if there is even a single continuation that separates them. The states of the automaton are the groups obtained in this way.
:::

Let us apply the idea to the first request. A word is a succession of blocks: first a block of $a$, then one of $b$, then one of $a$, and so on. Each time we pass from a block of $a$ to one of $b$ an $ab$ appears; each time we pass from $b$ to $a$ a $ba$ appears. The passages alternate, so the two counts differ by at most one. They are equal exactly when the word begins and ends with the same letter. The counting was an illusion: it is enough to remember the first letter and the last.

Someone who finishes a shift at a counter leaves a note for the colleague who takes over. On the note they write only what will be needed to deal with the cases still open. Two very different mornings can produce the same note.

The analogy has two limits.

- The note can contain a text as long as we like. The state of an automaton must be chosen from a finite list, drawn up before knowing how long the day will last.
- The clerk decides by common sense what to write. For an automaton the criterion is exact, and it lets us compute the minimum number of states.

## The guided experiment {#esperimento}

Let us recognise the multiples of $4$ in binary. The rule of remainders, seen in the first lesson, suggests four states: $r'=(2r+b)\bmod 4$.

::: previsione Minimal automaton for the multiples of four
The automaton in the lab has one state for each remainder on division by $4$, and accepts when the remainder is $0$. What is the minimum number of states with which the same language can be recognised?
( ) Four, because there are four remainders.
(x) Three.
( ) Two.
( ) One.
>>> esito
Three are enough. The remainders $1$ and $3$ behave in the same way: reading $0$ they both lead to remainder $2$, reading $1$ they both lead to remainder $3$, and neither of the two is accepted. No continuation tells them apart. Indeed a binary number is a multiple of $4$ when it ends in two zeros, and to know this it is enough to count the final zeros: none, one, at least two.
:::

::: laboratorio automi
{"automa":{"alfabeto":"01","finali":["r0"],"delta":{"r0":{"0":"r0","1":"r1"},"r1":{"0":"r2","1":"r3"},"r2":{"0":"r0","1":"r1"},"r3":{"0":"r2","1":"r3"}}},"parola":"1100"}
---
Compare the rows of $r_1$ and $r_3$ in the table inside “Edit the automaton”. Then press “Minimise” and check that the accepted words stay the same.
:::

## The formalism {#formalismo}

An automaton is drawn. To write it on one line we use a language of formulas, which programmers employ every day.

::: definizione Regular expressions
Over the alphabet $\Sigma$ the following are **regular expressions**: every symbol of $\Sigma$, the empty word $\varepsilon$, the empty language $\varnothing$; moreover, if $r$ and $s$ are regular expressions, so are
- $r\mid s$, the **union**: the words described by $r$ or by $s$;
- $rs$, the **concatenation**: a word of $r$ followed by one of $s$;
- $r^*$, the **star**: zero or more words of $r$ one after the other.
:::

The definition is recursive, like that of arithmetic expressions. Here too there is an order of precedence: the star acts first, then concatenation, finally union.

::: lettura The words that end in 01
{"w":440,"h":160,"items":[{"t":"poly","pts":[[83.0,77.0],[78.9,69.7],[77.1,63.4],[77.2,58.0],[78.8,53.7],[81.6,50.3],[85.4,47.9],[89.9,46.4],[94.7,45.9],[99.6,46.4],[104.2,47.9],[108.2,50.3],[111.3,53.7],[113.3,58.0],[113.8,63.4],[112.5,69.7]],"c":"force","w":2.4,"parte":"q"},{"t":"arrow","p":[113.8,63.4,109.0,77.0],"c":"force","w":2.4,"head":10,"parte":"q"},{"t":"text","p":[96.0,35.0],"s":"0, 1","size":17,"c":"force","parte":"q"},{"t":"poly","pts":[[126.0,104.0],[131.0,104.0],[136.0,104.0],[140.9,104.0],[145.9,104.0],[150.8,104.0],[155.7,104.0],[160.6,104.0],[165.5,104.0],[170.4,104.0],[175.2,104.0],[180.1,104.0],[184.9,104.0],[189.7,104.0],[194.5,104.0],[199.2,104.0]],"c":"accent","w":2.4,"parte":"a"},{"t":"arrow","p":[194.5,104.0,204.0,104.0],"c":"accent","w":2.4,"head":10,"parte":"a"},{"t":"text","p":[165.5,94.0],"s":"0","size":17,"c":"accent","parte":"a"},{"t":"poly","pts":[[266.0,104.0],[271.0,104.0],[276.0,104.0],[280.9,104.0],[285.9,104.0],[290.8,104.0],[295.7,104.0],[300.6,104.0],[305.5,104.0],[310.4,104.0],[315.2,104.0],[320.1,104.0],[324.9,104.0],[329.7,104.0],[334.5,104.0],[339.2,104.0]],"c":"force2","w":2.4,"parte":"r"},{"t":"arrow","p":[334.5,104.0,344.0,104.0],"c":"force2","w":2.4,"head":10,"parte":"r"},{"t":"text","p":[305.5,94.0],"s":"1","size":17,"c":"force2","parte":"r"},{"t":"arrow","p":[32,104,64,104],"c":"muted","w":2,"head":10},{"t":"circle","vuoto":true,"p":[96,104,30],"c":"body"},{"t":"text","p":[96,109],"s":"A","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[236,104,30],"c":"body"},{"t":"text","p":[236,109],"s":"B","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[376,104,30],"c":"body"},{"t":"circle","vuoto":true,"p":[376,104,25],"c":"body"},{"t":"text","p":[376,109],"s":"C","size":17,"c":"ax"}]}
---
$$\parte{q}{(0\mid 1)^*}\;\parte{a}{0}\;\parte{r}{1}$$

To each part of the formula there corresponds a part of the drawing.
[q] $(0\mid 1)^*$ : any word, even empty; in the drawing it is the loop
[a] $0$ : the last symbol but one
[r] $1$ : the last symbol, which leads to the final state
:::

Programs use a notation with some abbreviations.

| Notation | Meaning | Equivalent to |
|---|---|---|
| `r+` | one or more times | $rr^*$ |
| `r?` | zero times or once | the union of $r$ and $\varepsilon$ |
| `[0-9]` | any digit | the union of the ten digits |
| `.` | any symbol | the union of all the symbols |

::: legge Kleene's theorem
A language is recognised by a finite automaton if and only if it is described by a regular expression. These languages are called **regular**.
:::

One direction is easy to see: for each operation we know how to build the automaton. Union is obtained with a new initial state and two $\varepsilon$ arrows; concatenation by connecting the final states of the first automaton to the initial state of the second; the star by leading the final states back to the start. The opposite direction is obtained by eliminating the states one at a time and writing richer and richer expressions on the arrows.

::: metodo Minimisation of a deterministic automaton
1. The unreachable states are removed.
2. The others are divided into two groups: final and non-final.
3. We look at each group: if two states, reading the same symbol, end up in different groups, they are separated.
4. We repeat until no group splits any more. Each group becomes a state.
:::

## The proof {#dimostrazione}

The second request of the problem concerns the words with as many $a$s as $b$s. We begin with a simpler case: the $a$s all come at the beginning.

::: legge Example of an irregular language
The language $L=\{a^nb^n : n\ge 0\}$, that is, $\varepsilon$, $ab$, $aabb$, $aaabbb$ and so on, is not regular.
:::

**Proof.** Suppose there is a deterministic automaton with $k$ states that recognises $L$. Consider the $k+1$ words

$$\varepsilon,\;a,\;aa,\;\dots,\;a^k.$$

There are more words than states, so at least two of them, $a^i$ and $a^j$ with $i\neq j$, lead to the same state. Let us add $b^i$ to both. Starting from the same state and reading the same symbols, the automaton ends in the same state, and gives the two words the same answer. But $a^ib^i$ belongs to $L$ and $a^jb^i$ lies outside it. The contradiction shows that an automaton of this kind is impossible, whatever $k$ is. $\square$

The argument uses the **pigeonhole principle**: if $k+1$ objects are placed in $k$ drawers, some drawer contains at least two. The machine has lost count of the $a$s, and nothing it reads afterwards can give the count back.

::: approfondimento Pumping lemma
The same idea can be stated as a property of all regular languages. If $L$ is recognised by an automaton with $p$ states, every word $w\in L$ of length at least $p$ passes through the same state twice within the first $p$ symbols. The stretch between the two passages is a cycle, and it can be followed as many times as we like. Hence $w=xyz$, with $y$ different from the empty word and $xy$ of length at most $p$, and all the words $xy^mz$ with $m\ge 0$ belong to $L$.

The lemma serves to prove that a language **lies outside** the regular ones: we find a word for which every possible division leads to a contradiction.
:::

## Worked examples {#esempi}

::: esempio Equality of occurrences of $ab$ and $ba$
Build the automaton for the words in which $ab$ and $ba$ appear the same number of times.

**What to remember.** The first letter and the last. Before reading, both are missing.

**The states.** $I$, initial; then four states, denoted by the first and the last letter: $aa$, $ab$, $ba$, $bb$. The final ones are $I$, $aa$ and $bb$.

| State | reads $a$ | reads $b$ |
|---|---|---|
| $I$ | $aa$ | $bb$ |
| $aa$ | $aa$ | $ab$ |
| $ab$ | $aa$ | $ab$ |
| $bb$ | $ba$ | $bb$ |
| $ba$ | $ba$ | $bb$ |

**The check.** On $abbab$ the states are $I,aa,ab,ab,aa,ab$: rejected. The word contains $ab$ twice and $ba$ once.

**The expression.** $\varepsilon\mid a\mid b\mid a(a\mid b)^*a\mid b(a\mid b)^*b$.
:::

::: esempio Minimisation of an automaton
Apply the method to the automaton of the multiples of $4$.

**The first two groups.** Final $\{r_0\}$; non-final $\{r_1,r_2,r_3\}$.

**The check.** Reading $0$: $r_1\to r_2$, $r_2\to r_0$, $r_3\to r_2$. The state $r_2$ ends up in the group of the final ones, the other two do not. We separate: $\{r_0\}$, $\{r_2\}$, $\{r_1,r_3\}$.

**The second check.** Reading $0$, $r_1$ and $r_3$ both go to $r_2$; reading $1$ they both go to $r_3$. They stay together.

**The result.** Three states. Each pair is separated by a continuation: $r_0$ and $r_2$ by the empty word, $r_2$ and $r_1$ by the word $0$, $r_0$ and $r_1$ again by the empty word.
:::

::: esempio Words without two consecutive ones
How many binary words of length $n$ are free of two consecutive $1$s?

**The expression.** Each $1$ must be followed by $0$, except possibly the last: $(0\mid 10)^*(1\mid\varepsilon)$.

**The check.** Let us compare the expression with the definition, on all the words up to length $12$, and count.

```python Expression and definition compared
import re
from itertools import product

expression = re.compile(r"(0|10)*1?")

def words(n):
    return ("".join(t) for t in product("01", repeat=n))

same = all(
    (expression.fullmatch(w) is not None) == ("11" not in w)
    for n in range(13) for w in words(n)
)
print(same)
print([sum("11" not in w for w in words(n)) for n in range(9)])
>>> uscita
True
[1, 2, 3, 5, 8, 13, 21, 34, 55]
```

**The surprise.** The Fibonacci numbers appear. An acceptable word of length $n$ ends in $0$, preceded by an acceptable word of length $n-1$, or in $01$, preceded by one of length $n-2$. For $n\ge 2$ the number is therefore the sum of the previous two.
:::

## Common mistakes {#errori}

::: errore Precedence of the star operator
$ab^*$ describes $a$, $ab$, $abb$, $abbb$: the star concerns only $b$. To repeat the pair brackets are needed: $(ab)^*$ describes $\varepsilon$, $ab$, $abab$.
:::

::: errore Infinite language believed non-regular
Almost all interesting automata accept infinitely many words. A language leaves the regular ones when it requires infinitely many past situations to be told apart, while the number of words matters little. On the other hand, every finite language is regular: it is enough to list its words with the union.
:::

::: errore Pumping lemma used as a sufficient condition
The lemma says that regular languages have a certain property. There are irregular languages that have it all the same. Having verified it therefore leaves the question open. To prove that a language is regular we build an automaton or an expression.
:::

## Exercises {#esercizi}

::: esercizio Writing and reading regular expressions [base]
Write a regular expression for the words over $\{a,b\}$ that begin with $a$ and end with $b$. Then list the words of length $3$ described by $(ab\mid b)^*$.
>>> soluzione
**The expression.** $a(a\mid b)^*b$. The shortest word is $ab$.
---
**The pieces.** To reach length $3$ we combine pieces of length $2$ and $1$: $ab$ then $b$; $b$ then $ab$; $b$, $b$, $b$.
---
**The list.** $abb$, $bab$, $bbb$. They are the words in which every $a$ is followed by $b$.
:::

::: esercizio Automaton from a regular expression [base]
Build a deterministic automaton for the language $(0\mid 10)^*$, that is, the words in which every $1$ is immediately followed by $0$.
>>> soluzione
**What to remember.** Whether there is a $1$ waiting for its $0$, and whether a rule has already been broken.
---
**The states.** $A$, initial and final: no $1$ pending. $B$: the last symbol is $1$. $P$, sink: two $1$s in a row have appeared.
---
**The transitions.** $A$: with $0$ to $A$, with $1$ to $B$. $B$: with $0$ to $A$, with $1$ to $P$. $P$: with both to $P$.
---
**The comparison.** By making $B$ final as well we obtain the language of the worked example, in which the last $1$ may be left without a follower.
:::

::: esercizio Automaton of a conjunction and its reduction [medio]
Build an automaton for the words over $\{a,b\}$ that contain an even number of $a$s and end with $b$. Start from the product of two automata, then reduce. How many states are left?
>>> soluzione
**The product.** The states are pairs: parity of the $a$s (even or odd) and last symbol equal to $b$ (yes or no). Four in all, with (even, yes) final and (even, no) initial.
---
**The transitions.** Reading $a$ the parity changes and the second entry becomes no. Reading $b$ the parity stays and the second entry becomes yes.
---
**The reduction.** The two states with odd parity are both non-final. With $a$ they both go to (even, no); with $b$ they both go to (odd, yes), which belongs to their own group. They merge.
---
**The result.** Three states: odd; even without a final $b$; even with a final $b$. As long as the number of $a$s is odd, the last letter is irrelevant.
:::

::: esercizio Non-regularity of the palindromes [medio]
Prove that the language of the palindromes over $\{a,b\}$, that is, of the words that read the same in both directions, lies outside the regular ones.
>>> soluzione
**The test words.** Suppose an automaton with $k$ states recognises the palindromes. Consider $b$, $ab$, $aab$, up to $a^kb$: they are $k+1$ words.
---
**The drawers.** Two of them, $a^ib$ and $a^jb$ with $i\neq j$, lead to the same state.
---
**The continuation.** Let us add $a^i$. The word $a^iba^i$ is a palindrome, whereas $a^jba^i$ is not. The automaton answers both in the same way: contradiction.
---
**The reason.** To check a palindrome we have to remember the whole first half, which can be as long as we like.
:::

::: esercizio Non-regularity of equal counts [avanzato]
Prove that the words with as many $a$s as $b$s, in any order, form an irregular language. Use the result on $a^nb^n$ and the product of automata.
>>> soluzione
**The hypothesis.** Suppose an automaton $M$ recognises the words with as many $a$s as $b$s.
---
**A second automaton.** The expression $a^*b^*$ describes the words in which all the $a$s come before the $b$s. It is regular, so there is an automaton $M'$ that recognises it.
---
**The product.** By making $M$ and $M'$ work together and requiring both to accept, we obtain a finite automaton for the words that satisfy the two conditions.
---
**The contradiction.** Those words are exactly $a^nb^n$, which no finite automaton recognises. Hence $M$ is impossible.
---
**The remedy.** With a counter, which is an unlimited memory however simple, the problem is solved at once. The station on Turing machines studies the machines endowed with unlimited memory.
:::

## Did you get it? {#domande}

::: domanda Words described by an expression
Which of these words is described by $a(b\mid c)^*$?
( ) $bca$ | Every word described begins with $a$, which appears only once, at the beginning.
( ) $aab$ | After the first letter only $b$ and $c$ are allowed.
(x) $acbbc$ | After $a$ there follow $c$, $b$, $b$, $c$: four choices between $b$ and $c$.
:::

::: domanda Recognition of a non-regular language
Which of these languages is recognised by no finite automaton?
( ) The words with at least a thousand $a$s. | It takes $1001$ states, one for each count up to a thousand. They are many, and finite in number.
( ) The words whose length is a multiple of $7$. | Seven states are enough, one for each remainder.
(x) The words with more $a$s than $b$s. | We have to remember the difference between the two counts, which can take infinitely many values.
:::

::: domanda Equivalence of states
Two non-final states of a deterministic automaton have the same transitions for every symbol. What can we conclude?
(x) They can be merged: every continuation produces the same answer from both. | After the first symbol they are in the same state, and before anything else is read both are rejected.
( ) One of the two is unreachable. | They can both be reachable, like the remainders $1$ and $3$ in the automaton of the multiples of $4$.
( ) The automaton contains an error. | The automaton is correct. It simply has more states than necessary.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- To design an automaton we ask what of the past can influence the future answer. Two pasts with the same future form a single state.
- Regular expressions describe the same languages as finite automata: union, concatenation and star.
- A deterministic automaton is reduced to the minimum by separating the states that some word tells apart.
- If a language forces us to distinguish infinitely many pasts, no finite automaton recognises it: $a^nb^n$ is the typical example.
- The pigeonhole principle turns this observation into a proof.
:::

**Before this lesson**: [Formal definition and nondeterminism](unit:automi-2).

**After this lesson**: [Automata for text search](unit:automi-4).

**To try the code**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=python).

**Further reading**: M. Sipser, *Introduction to the Theory of Computation*, sections 1.3 and 1.4; S. Kleene, *Representation of Events in Nerve Nets and Finite Automata* (1956), which arose from the study of a model of neurons.
