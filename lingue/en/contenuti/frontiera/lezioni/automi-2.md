---
unit: automi-2
titolo: Formal definition and nondeterminism
sottotitolo: Five ingredients, and the subset construction
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Condition on the third symbol from the end
We want to accept the words of $0$ and $1$ in which the **third symbol from the end** is $1$, such as $0100$ and $11101$. The automaton reads from left to right and finds out that the word has ended only when it has ended. How can it know, while reading a certain symbol, that it will be the third from the end?
:::

If we could read from the right, the problem would be trivial: skip the first symbol, skip the second and look at the third. From the left every $1$ is a candidate, and confirmation arrives only two symbols later.

This lesson tackles the problem in two ways. The first consists in granting the automaton the possibility of following several roads at the same time: the solution becomes very short, with four states. The second turns that solution into an ordinary, deterministic automaton, and measures its price. To do so safely we need the formal definition, which so far we have used informally.

## The idea in words {#idea}

::: idea Following all the roads together
A **non-deterministic** automaton can have, for the same state and the same symbol, several arrows or none. When there is more than one, it follows them all. At the end the word is accepted if **at least one** of the roads ends in a final state.
:::

For the third symbol from the end the strategy is this. We stay in the initial state reading anything. At each $1$ we also open a side road that bets: “this is the third from the end”. The side road reads two more symbols and arrives in a final state. If the word ends right there, the bet was right. If the word goes on, the road breaks off and others will have taken its place.

The useful picture is a group of explorers in a maze. At each fork the group splits and each part goes on along its own road. Whoever reaches a dead end stops. The expedition succeeds if at least one explorer is at the exit at the moment when time runs out.

The analogy has two limits.

- In a maze the explorers increase without limit. In an automaton two explorers in the same state will always make the same choices, so only one of them needs to be kept: what counts is the occupied states, and they are finite in number.
- The explorers could exchange information. The roads of an automaton proceed independently, and none knows what the others have read.

## The guided experiment {#esperimento}

The remark on the occupied states suggests how to do without non-determinism. We need an ordinary automaton whose state is the **set** of occupied states. With four states to start from the possible sets are $2^4=16$.

::: previsione Number of states after determinisation
The automaton in the lab has four states and accepts the words with $1$ in the third place from the end. How many states will the corresponding deterministic automaton have, counting only those that can be reached?
( ) Four, because the problem is the same.
( ) Five, with one state for the errors.
(x) Eight.
( ) Sixteen, one for each set.
>>> esito
The reachable states are eight. The initial state $q_0$ is always occupied, so the sets that exclude it are left out. There remain $2^3=8$ possibilities, according to whether $q_1$, $q_2$ and $q_3$ are occupied or free. The eight states correspond to the last three symbols read, which are precisely what a deterministic automaton has to remember.
:::

::: laboratorio automi
{"automa":{"alfabeto":"01","finali":["q3"],"delta":{"q0":{"0":"q0","1":["q0","q1"]},"q1":{"0":"q2","1":"q2"},"q2":{"0":"q3","1":"q3"},"q3":{}}},"parola":"11101"}
---
Read $11101$ and notice how many states are active at each step. Then open “Edit the automaton” and press “Make deterministic”: count the states and check that the accepted words are the same.
:::

## The formalism {#formalismo}

::: definizione Deterministic finite automaton
A deterministic finite automaton is a quintuple $M=(Q,\Sigma,\delta,q_0,F)$, where $Q$ is a finite set of states, $\Sigma$ is a finite alphabet, $\delta:Q\times\Sigma\to Q$ is the transition function, $q_0\in Q$ is the initial state and $F\subseteq Q$ is the set of final states.
:::

The notation $\delta:Q\times\Sigma\to Q$ reads like this: $\delta$ receives a pair made of a state and a symbol and returns one state, a single one. To speak of whole words we extend $\delta$ with a recursive definition. Let $\varepsilon$ denote the empty word and $wa$ the word $w$ followed by the symbol $a$.

::: lettura The transition on a word
{"w":440,"h":142,"items":[{"t":"poly","pts":[[112,70.0],[115,74.6],[118,76.9],[121,75.8],[124,71.8],[127,66.9],[130,63.5],[133,63.4],[136,66.5],[139,71.4],[142,75.6],[145,77.0],[148,74.9],[151,70.5],[154,65.7],[157,63.1],[160,63.9],[163,67.8],[166,72.7],[169,76.3],[172,76.8],[175,73.9],[178,69.1],[181,64.7],[184,63.0],[187,64.7],[190,69.1],[193,73.9],[196,76.8],[199,76.3],[202,72.7]],"c":"force","w":2.4,"parte":"w"},{"t":"arrow","p":[202,70,209,70],"c":"force","w":2.4,"head":10,"parte":"w"},{"t":"text","p":[158,48],"s":"w","size":20,"i":true,"c":"force","parte":"w"},{"t":"arrow","p":[272,70,357,70],"c":"accent","w":2.4,"head":10,"parte":"a"},{"t":"text","p":[314,56],"s":"a","size":20,"i":true,"c":"accent","parte":"a"},{"t":"arrow","p":[14,70,46,70],"c":"muted","w":2,"head":10},{"t":"circle","vuoto":true,"p":[80,70,30],"c":"body"},{"t":"text","p":[80,76],"s":"q₀","size":19,"i":true,"c":"ax"},{"t":"circle","vuoto":true,"p":[240,70,30],"c":"force","parte":"w"},{"t":"text","p":[240,76],"s":"p","size":19,"i":true,"c":"force","parte":"w"},{"t":"circle","vuoto":true,"p":[390,70,30],"c":"force2","parte":"r"},{"t":"text","p":[390,76],"s":"?","size":19,"i":false,"c":"force2","parte":"r"},{"t":"text","p":[160,124],"s":"the word already read","size":14,"c":"force","parte":"w"},{"t":"text","p":[338,124],"s":"one more symbol","size":14,"c":"accent","parte":"a"}]}
---
$$\parte{r}{\hat\delta(q_0,wa)}=\delta(\parte{w}{\hat\delta(q_0,w)},\,\parte{a}{a}),\qquad \hat\delta(q_0,\varepsilon)=q_0$$

To read $wa$ we first read $w$, then make one ordinary transition.
[r] $\hat\delta(q_0,wa)$ : the state reached after the whole word, the one to be found
[w] $\hat\delta(q_0,w)$ : the state $p$ reached after the part already read
[a] $a$ : the last symbol
:::

The word $w$ is accepted when $\hat\delta(q_0,w)\in F$. The language recognised is

$$L(M)=\{w\in\Sigma^*\;:\;\hat\delta(q_0,w)\in F\},$$

where $\Sigma^*$ is the set of all finite words over the alphabet, including $\varepsilon$.

::: definizione Non-deterministic finite automaton
In a **non-deterministic** automaton the transition function has the form $\delta:Q\times(\Sigma\cup\{\varepsilon\})\to\mathcal P(Q)$, where $\mathcal P(Q)$ is the set of all subsets of $Q$. An arrow labelled $\varepsilon$ is followed without reading any symbol. A word is accepted if there is at least one path, from $q_0$ to a final state, whose labels make up the word.
:::

The whole difference lies in the result of $\delta$: a state in the first case, a set of states in the second. The set can be empty, and then the path breaks off.

The **subset construction** turns a non-deterministic automaton $N$ into a deterministic one $D$ that recognises the same language.

::: metodo Subset construction
1. The initial state of $D$ is the set of the states reachable from $q_0$ with $\varepsilon$ arrows only, $q_0$ included.
2. From the set $S$, reading $a$, we go to the set of all the states reachable from some element of $S$ with an arrow $a$, followed by any $\varepsilon$ arrows.
3. We repeat for each new set, until no others appear. The empty set, if it appears, is a sink.
4. A set is final if it contains at least one final state of $N$.
:::

## The proof {#dimostrazione}

::: legge Equivalence of automata
Every non-deterministic finite automaton with $n$ states is equivalent to a deterministic automaton with at most $2^n$ states.
:::

**Proof.** Consider an automaton $N$ without $\varepsilon$ arrows; the general case is treated in the same way, adding at each step the states reached without reading. Let $D$ be the automaton built above, with transition function $\Delta(S,a)=\bigcup_{q\in S}\delta(q,a)$. We prove by induction on the length of $w$ that

$$\hat\Delta(\{q_0\},w)=\{\text{states that } N \text{ can reach by reading } w\}.$$

*Base.* For the empty word both sides are $\{q_0\}$.

*Step.* Suppose the equality holds for $w$ and call $S$ the common set. Reading $wa$, $N$ can reach a state $r$ exactly when it can reach a certain $q$ by reading $w$, that is, $q\in S$, and then $r\in\delta(q,a)$. The set of these $r$ is $\bigcup_{q\in S}\delta(q,a)=\Delta(S,a)=\hat\Delta(\{q_0\},wa)$.

*Conclusion.* $N$ accepts $w$ if the set of reachable states contains a final state, that is, if $D$ ends in one of its final states. The states of $D$ are subsets of a set with $n$ elements, hence at most $2^n$. $\square$

Non-determinism makes automata shorter and easier to design, and leaves unchanged the set of languages that can be recognised.

## Worked examples {#esempi}

::: esempio Application of the subset construction
The automaton $N$ accepts the words that end in $01$. It has the states $a$ (initial), $b$, $c$ (final) and the arrows: from $a$ with $0$ to $a$ and $b$; from $a$ with $1$ to $a$; from $b$ with $1$ to $c$. Make it deterministic.

**The initial state.** $\{a\}$.

**From $\{a\}$.** With $0$ we reach $a$ and $b$: $\{a,b\}$. With $1$ only $a$: $\{a\}$.

**From $\{a,b\}$.** With $0$: from $a$ we go to $a$ and $b$, from $b$ no arrow leaves; result $\{a,b\}$. With $1$: from $a$ we go to $a$, from $b$ to $c$; result $\{a,c\}$.

**From $\{a,c\}$.** With $0$: $\{a,b\}$. With $1$: $\{a\}$.

**The table.**

| State | reads $0$ | reads $1$ |
|---|---|---|
| $\{a\}$ (initial) | $\{a,b\}$ | $\{a\}$ |
| $\{a,b\}$ | $\{a,b\}$ | $\{a,c\}$ |
| $\{a,c\}$ (final) | $\{a,b\}$ | $\{a\}$ |

**The interpretation.** Three states out of eight possible. They say, in order: the last symbols have not yet begun the ending we are looking for; the last symbol is $0$; the last two are $01$.
:::

::: esempio Transition on the empty word
Build an automaton that accepts the words made of a certain number of $0$s followed by a certain number of $1$s, possibly none: $\varepsilon$, $0$, $011$, $111$.

**With $\varepsilon$.** Two states: $p$ reads as many $0$s as we like; an $\varepsilon$ arrow leads from $p$ to $q$; $q$, final, reads as many $1$s as we like.

**The initial state of $D$.** From $p$ we reach $q$ without reading: $\{p,q\}$, which is final.

**The transitions.** From $\{p,q\}$ with $0$ we return to $p$, and hence to $\{p,q\}$; with $1$ we go to $\{q\}$. From $\{q\}$ with $1$ we stay in $\{q\}$; with $0$ we go to $\varnothing$. From $\varnothing$ it is impossible to leave.

**The result.** Three states: “still $0$s”, “the $1$s have begun”, “a $0$ after a $1$, word beyond recovery”.
:::

::: esempio Simulation without determinisation
To use a non-deterministic automaton there is no need to build all the subsets: it is enough to update, symbol after symbol, the set of active states.

```python All the roads together
from itertools import product

third_last = {
    ("q0", "0"): {"q0"}, ("q0", "1"): {"q0", "q1"},
    ("q1", "0"): {"q2"}, ("q1", "1"): {"q2"},
    ("q2", "0"): {"q3"}, ("q2", "1"): {"q3"},
}

def accepts(delta, start, final, word):
    active = {start}
    for symbol in word:
        active = {r for q in active for r in delta.get((q, symbol), set())}
    return bool(active & final)

words = ["".join(t) for n in range(11) for t in product("01", repeat=n)]
right = all(
    accepts(third_last, "q0", {"q3"}, w) == (len(w) >= 3 and w[-3] == "1")
    for w in words
)
print(len(words), "words checked:", right)
>>> uscita
2047 words checked: True
```

**The cost.** At each symbol at most $n$ states are updated. In this way we avoid building an automaton with $2^n$ states, which would often be enormous and almost entirely unused.
:::

## Common mistakes {#errori}

::: errore Non-determinism confused with randomness
A non-deterministic automaton draws no lots. The roads all exist, and the word is accepted when there is one that succeeds. To say “it accepts with a certain probability” describes a different model, the probabilistic automaton.
:::

::: errore Rejection after a single failed path
To conclude that a word is rejected we have to check that **all** the roads fail. To conclude that it is accepted one is enough. The two conclusions require different checks, and a single failed path leaves the question open.
:::

::: errore Omitted closure under empty transitions
In the subset construction, after each reading the states reachable with $\varepsilon$ arrows must be added, and the same holds for the initial state. Those who forget it often obtain an automaton that rejects the empty word when it should accept it.
:::

## Exercises {#esercizi}

::: esercizio Quintuple of the parity automaton [base]
Write the quintuple of the parity automaton of the previous lesson, which accepts the words with an even number of $1$s, and compute $\hat\delta(p,0110)$ by applying the recursive definition. Call the states $p$ (even) and $d$ (odd).
>>> soluzione
**The quintuple.** $Q=\{p,d\}$, $\Sigma=\{0,1\}$, $q_0=p$, $F=\{p\}$, with $\delta(p,0)=p$, $\delta(p,1)=d$, $\delta(d,0)=d$, $\delta(d,1)=p$.
---
**The calculation.** $\hat\delta(p,0)=p$; $\hat\delta(p,01)=\delta(p,1)=d$; $\hat\delta(p,011)=\delta(d,1)=p$; $\hat\delta(p,0110)=\delta(p,0)=p$.
---
**The conclusion.** $p\in F$, so the word is accepted.
:::

::: esercizio Determinisation of a two-state automaton [base]
The non-deterministic automaton $N$ has the states $p$ (initial) and $q$ (final), with $\delta(p,0)=\{p\}$, $\delta(p,1)=\{p,q\}$ and no arrow from $q$. Which words does it accept? Make it deterministic.
>>> soluzione
**The language.** We arrive in $q$ by reading a $1$, and from $q$ it is impossible to go on. The accepted words are those that end in $1$.
---
**The construction.** From $\{p\}$: with $0$ to $\{p\}$, with $1$ to $\{p,q\}$. From $\{p,q\}$: with $0$ to $\{p\}$, with $1$ to $\{p,q\}$.
---
**The result.** Two states, with $\{p,q\}$ final. It is the automaton of the odd numbers in binary.
:::

::: esercizio Necessity of eight states [medio]
Prove that a **deterministic** automaton recognising the words with $1$ in the third place from the end has at least eight states.
>>> soluzione
**The idea.** There are eight words of length $3$. We show that they lead to eight different states.
---
**Two different words.** Let $u$ and $v$ be two distinct words of length $3$, differing in a certain position $i$, counted from the left. In that place one has $1$ and the other $0$.
---
**The continuation.** We add $i-1$ zeros to both. The symbol in position $i$ becomes the third from the end: with $i=1$ it already is, with $i=2$ one zero is needed, with $i=3$ two are needed.
---
**The contradiction.** One of the two lengthened words must be accepted and the other rejected. If $u$ and $v$ led to the same state, after the same zeros we would again arrive in the same state, and the answer would be the same. The states are therefore all different: at least eight.
:::

::: esercizio Automaton for the union of two languages [medio]
Let $N_1$ and $N_2$ be two automata recognising $L_1$ and $L_2$, with $m$ and $n$ states. Build a non-deterministic automaton for the words that lie in at least one of the two languages. How many states does it have? Compare with the product of automata of the previous lesson.
>>> soluzione
**The construction.** We add a new initial state, with two $\varepsilon$ arrows towards the two old initial states. The final states remain those of both.
---
**Why it works.** Each path chooses one of the two automata at the start and goes on in it. There is a path that succeeds if the word is accepted by the first or by the second.
---
**The count.** The states are $m+n+1$. The product requires up to $m\cdot n$. In exchange the product stays deterministic and also deals with the condition “both”.
:::

::: esercizio Complement and non-determinism [avanzato]
To recognise the words that a **deterministic** automaton rejects it is enough to swap final and non-final states. Explain why, and show with the automaton of exercise 2 that the same operation fails on a non-deterministic automaton.
>>> soluzione
**In the deterministic case.** Every word leads to a single state. If that state was final, after the swap it becomes non-final, and vice versa: every answer is reversed.
---
**The example.** The automaton $N$ with the states $p$ and $q$ accepts the words that end in $1$. After the swap $p$ becomes final.
---
**The check.** Reading $1$ both $p$ and $q$ can be reached. Since $p$ is now final, the word $1$ is accepted, just as it was before. The new automaton actually accepts every word, because $p$ is always reachable.
---
**The reason.** The opposite of “at least one road succeeds” is “all the roads fail”, whereas the swap produces “at least one road ends outside the old final states”. For the complement we must first make the automaton deterministic, then swap.
:::

## Did you get it? {#domande}

::: domanda Meaning of an empty transition set
In a non-deterministic automaton $\delta(q,a)=\varnothing$. What does it mean?
( ) The automaton goes back to the initial state. | No rule provides for this: the empty set says that there are no states to arrive in.
(x) The roads that are in $q$ and read $a$ break off. | The other roads, if there are any, continue. The word can still be accepted.
( ) The word is rejected. | It would be if this were the only road. Other roads can arrive in a final state.
:::

::: domanda Power and succinctness of non-determinism
What does non-determinism add to finite automata?
( ) The possibility of recognising more languages. | The subset construction proves that the languages recognised are the same.
(x) Shorter descriptions, sometimes exponentially so. | For the symbol in position $k$ from the end $k+1$ states are enough; every deterministic automaton requires at least $2^k$.
( ) A faster reading of the word. | The word is read one symbol at a time in any case, and the simulation updates several states at each step.
:::

::: domanda Upper bound on the states
A non-deterministic automaton has $10$ states. What can be said of the smallest deterministic automaton that recognises the same language?
( ) It has exactly $1024$ states. | $1024$ is the maximum. Often many subsets are unreachable or equivalent to one another.
( ) It has at least $10$ states. | It might have fewer: a non-deterministic automaton can contain superfluous states.
(x) It has at most $1024$ states. | The subsets of a set of $10$ elements are $2^{10}=1024$, and the construction uses only those.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A deterministic automaton is a quintuple $(Q,\Sigma,\delta,q_0,F)$; the function $\hat\delta$ extends $\delta$ to words with a recursive definition.
- In a non-deterministic automaton $\delta$ returns a set of states, and a word is accepted if at least one path succeeds.
- The subset construction makes any automaton deterministic, with at most $2^n$ states.
- The two models recognise the same languages. Non-determinism can be much shorter.
- In practice the non-deterministic automaton can be simulated by keeping the set of active states.
:::

**Before this lesson**: [Deterministic finite automata](unit:automi-1).

**After this lesson**: [Regular expressions and the limits of automata](unit:automi-3), with regular expressions and the languages that no finite automaton recognises.

**To try the code**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=python).

**Further reading**: J. Hopcroft, R. Motwani and J. Ullman, *Introduction to Automata Theory, Languages, and Computation*, the chapters on finite automata; M. Rabin and D. Scott, *Finite Automata and Their Decision Problems* (1959), the article that introduced non-determinism.
