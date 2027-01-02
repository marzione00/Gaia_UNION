---
unit: automi-1
titolo: Deterministic finite automata
sottotitolo: States, transitions and accepted words, starting from a turnstile
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Bounded memory on a stream of symbols
A probe transmits billions of symbols, each either $0$ or $1$, one after the other. On board there is a tiny device which, at the end, has to say whether the number of $1$s received was even. How much memory does it need?
:::

The first idea is to count the $1$s and check at the end whether the total is even. The counter, however, grows: to reach a billion about thirty binary digits are needed, and for a longer transmission even more. The longer the sequence, the larger the memory must be.

There is a more economical way. At every moment it is enough to know whether the number of $1$s so far is even or odd. When a $0$ arrives the situation stays as it is; when a $1$ arrives it is reversed. A single switch with two positions solves the problem for any sequence, even for one that lasts as long as the universe.

The general question is this: **which problems can be solved with an amount of memory fixed at the start**, the same for short inputs and for extremely long ones? The machines that work under these conditions are called **finite automata**. They are found in lifts, in vending machines, in the programs that read source code, in network protocols.

## The idea in words {#idea}

::: idea The state sums up the past
A finite automaton is always in one of a few **states**. It reads one symbol at a time and, according to the state it is in and the symbol it has read, moves to a new state. Of the past it keeps one thing only: the state it is in now.
:::

An underground turnstile is an automaton with two states, locked and unlocked. If a coin is inserted, it unlocks. If it is pushed when unlocked, it lets one person through and locks again. If it is pushed when locked, it stays locked. To behave well the turnstile can ignore how many people have gone through today or how many coins it has taken: all it needs to know is whether it is unlocked.

The work of anyone who designs an automaton consists in deciding which aspects of the past matter. All the histories that lead to the same behaviour in the future end up in the same state.

An analogy: a person reads a very long book and carries a small slate on which there can be a single word, chosen from a list drawn up before starting. At each page they can replace the word with another from the same list. At the end they must answer a question by looking only at the slate.

The analogy has two limits.

- The person also remembers what the slate leaves out. The automaton is entirely in its state: it really forgets everything else.
- The person can go back a few pages. The automaton reads only once, from left to right.

## The guided experiment {#esperimento}

In the lab the turnstile reads a sequence of events: $1$ is a coin, $0$ is a push. The double circle marks the state in which we want to find the turnstile at the end of the day, that is, locked.

::: previsione Evolution of a turnstile
The turnstile starts locked. In this order there arrive coin, coin, push, push: the word $1100$. In what state is the turnstile at the end, and how many people have gone through?
( ) Locked, and two people have gone through.
(x) Locked, and one person has gone through.
( ) Unlocked, and one person has gone through.
( ) Locked, and nobody has gone through.
>>> esito
The first coin unlocks. The second finds the turnstile already unlocked and leaves everything as it is: the turnstile has only two states and so cannot remember having received two. The first push lets one person through and locks; the second finds it locked. To give credit for the second coin other states would be needed, for example “unlocked for two people”.
:::

::: laboratorio automi
{"esempio":"tornello","parola":"1100"}
---
Read the word one step at a time, then try $1010$ and $0001$. In which cases is the turnstile left unlocked at the end of the day?
:::

The second lab contains the automaton of the probe. It accepts the sequences with an even number of $1$s.

::: laboratorio automi
{"esempio":"parita","parola":"10110"}
---
First predict whether the word will be accepted. Then try a sequence of $0$s only and the empty word, deleting all the text: how many $1$s do they contain?
:::

The empty word is accepted. It contains the symbol $1$ zero times, and zero is an even number. The automaton answers correctly without any special case, because the starting state describes precisely the situation in which nothing has been read yet.

## The formalism {#formalismo}

::: definizione Deterministic finite automaton
A **deterministic finite automaton** is given by:
- a finite set of **states**;
- an **alphabet**, that is, the set of symbols it can read;
- a **transition function** $\delta$, which associates a state to a state and a symbol;
- an **initial state**;
- some **final states**.

A word is **accepted** if, reading it from the initial state, we end in a final state.
:::

The transition function contains the whole behaviour. It can be written as a table or drawn: a circle for each state, an arrow for each transition, a double circle for the final states.

::: lettura One transition
{"w":440,"h":180,"items":[{"t":"poly","pts":[[149.3,99.1],[158.1,95.5],[166.9,92.3],[175.7,89.6],[184.5,87.4],[193.3,85.7],[202.1,84.4],[210.8,83.6],[219.5,83.4],[228.3,83.5],[237.0,84.2],[245.7,85.4],[254.3,87.0],[263.0,89.1],[271.6,91.7],[280.3,94.8]],"c":"accent","w":2.4,"parte":"a"},{"t":"arrow","p":[271.6,91.7,288.9,98.3],"c":"accent","w":2.4,"head":10,"parte":"a"},{"t":"text","p":[219.5,73.4],"s":"1","size":17,"c":"accent","parte":"a"},{"t":"poly","pts":[[290.7,124.9],[281.9,128.5],[273.1,131.7],[264.3,134.4],[255.5,136.6],[246.7,138.3],[237.9,139.6],[229.2,140.4],[220.5,140.6],[211.7,140.5],[203.0,139.8],[194.3,138.6],[185.7,137.0],[177.0,134.9],[168.4,132.3],[159.7,129.2]],"c":"muted","w":2},{"t":"arrow","p":[168.4,132.3,151.1,125.7],"c":"muted","w":2,"head":10},{"t":"text","p":[220.5,160.6],"s":"1","size":17,"c":"ax"},{"t":"poly","pts":[[106.1,83.2],[102.1,75.9],[100.3,69.6],[100.4,64.3],[102.1,59.9],[105.1,56.5],[109.1,54.1],[113.7,52.6],[118.7,52.1],[123.7,52.6],[128.5,54.1],[132.7,56.5],[136.0,59.9],[138.0,64.3],[138.6,69.6],[137.3,75.9]],"c":"muted","w":2},{"t":"arrow","p":[138.6,69.6,133.9,83.2],"c":"muted","w":2,"head":10},{"t":"text","p":[120.0,41.0],"s":"0","size":17,"c":"ax"},{"t":"poly","pts":[[306.1,83.2],[302.1,75.9],[300.3,69.6],[300.4,64.3],[302.1,59.9],[305.1,56.5],[309.1,54.1],[313.7,52.6],[318.7,52.1],[323.7,52.6],[328.5,54.1],[332.7,56.5],[336.0,59.9],[338.0,64.3],[338.6,69.6],[337.3,75.9]],"c":"muted","w":2},{"t":"arrow","p":[338.6,69.6,333.9,83.2],"c":"muted","w":2,"head":10},{"t":"text","p":[320.0,41.0],"s":"0","size":17,"c":"ax"},{"t":"arrow","p":[54,112,86,112],"c":"muted","w":2,"head":10},{"t":"circle","vuoto":true,"p":[120,112,32],"c":"force","parte":"q"},{"t":"circle","vuoto":true,"p":[120,112,27],"c":"force","parte":"q"},{"t":"text","p":[120,117],"s":"even","size":14,"c":"force","parte":"q"},{"t":"circle","vuoto":true,"p":[320,112,32],"c":"force2","parte":"r"},{"t":"text","p":[320,117],"s":"odd","size":17,"c":"force2","parte":"r"}]}
---
$$\delta(\parte{q}{\text{even}},\,\parte{a}{1})=\parte{r}{\text{odd}}$$

The whole drawing contains four arrows, and the corresponding table has four cells.
[q] $\text{even}$ : the state the automaton is in, with a double circle because it is final
[a] $1$ : the symbol it reads
[r] $\text{odd}$ : the state it moves to
:::

| State | reads $0$ | reads $1$ |
|---|---|---|
| even (initial, final) | even | odd |
| odd | odd | even |

The set of accepted words is the **language recognised** by the automaton. “Language” here has a technical meaning: a set of words, finite or infinite, built with the symbols of the alphabet. Solving a problem whose answer is yes or no amounts to recognising the language of the words for which the answer is yes.

A second example shows that two symbols are enough for less obvious questions: deciding whether a number written in binary is a multiple of $3$. If so far we have read a number $n$ and the digit $b$ arrives, the number becomes $2n+b$. The remainder on division by $3$ changes accordingly:

$$r'=(2r+b)\bmod 3.$$

To update the remainder it is enough to know the previous remainder. The states are therefore three, one for each remainder, and the only final one is zero.

::: laboratorio automi
{"esempio":"tre","parola":"10010"}
---
The word $10010$ is $18$ in base ten. Follow the remainders at each step, then try $1101$, that is, $13$.
:::

## The proof {#dimostrazione}

::: legge Correctness of the remainder automaton
After reading a binary word, the three-state automaton is in state $r$ if and only if the number read has remainder $r$ on division by $3$.
:::

**Proof.** By induction on the length of the word. The number zero is associated with the empty word.

*Base.* Before reading, the number is $0$, the remainder is $0$ and the automaton is in the initial state, which corresponds to the remainder $0$.

*Step.* Suppose that after a word worth $n$ the state is $r=n\bmod 3$. A digit $b$ is read. The new number is $2n+b$. Since $n=3k+r$ for some integer $k$,

$$2n+b=3(2k)+(2r+b),$$

and the remainder of $2n+b$ is the same as that of $2r+b$. The transition leads precisely to the state $(2r+b)\bmod 3$. $\square$

The argument holds with any divisor $m$ in place of $3$: at most $m$ states are needed. It also shows why the automaton works on numbers of arbitrary length, which no memory of fixed size could contain. The statement we have proved is called an **invariant**: it is true at the start and every step preserves it.

## Worked examples {#esempi}

::: esempio Divisibility by three of a binary number
Establish with the three-state automaton whether $13$ is a multiple of $3$.

**The word.** $13$ in binary is $1101$.

**The reading.** From state $0$:
- it reads $1$: $(0+1)\bmod 3=1$;
- it reads $1$: $(2+1)\bmod 3=0$;
- it reads $0$: $(0+0)\bmod 3=0$;
- it reads $1$: $(0+1)\bmod 3=1$.

**The conclusion.** The state at the end of the reading is $1$: the word is rejected, and indeed $13=3\cdot 4+1$. The intermediate states also say that $1$, $3$ and $6$, that is, the initial parts $1$, $11$ and $110$, have remainders $1$, $0$ and $0$.
:::

::: esempio Recognition of two consecutive errors
A plant signals $1$ when a check fails and $0$ when it succeeds. Build an automaton that accepts the sequences in which at least two consecutive failures have occurred.

**What to remember.** There are three situations: the last check succeeded, or we are at the start; the last check failed, the one before did not; the two consecutive failures have already occurred.

**The transitions.** Let us call the states $A$, $B$ and $C$.

| State | reads $0$ | reads $1$ |
|---|---|---|
| $A$ (initial) | $A$ | $B$ |
| $B$ | $A$ | $C$ |
| $C$ (final) | $C$ | $C$ |

**The special feature.** From state $C$ we stay in $C$ whatever happens: once the alarm has gone off, it remains.

**The check.** On $01011$ the states are $A,A,B,A,B,C$: accepted. On $10101$ they are $A,B,A,B,A,B$: rejected.
:::

::: esempio Automaton implemented as a program
An automaton translates into a very short program: the table becomes a dictionary, the reading a loop.

```python An automaton as a table
def accepts(delta, start, final, word):
    state = start
    for symbol in word:
        state = delta[state, symbol]
    return state in final

multiples = {(r, str(b)): (2 * r + b) % 3 for r in range(3) for b in (0, 1)}

for n in (13, 18, 255):
    print(n, format(n, "b"), accepts(multiples, 0, {0}, format(n, "b")))

test = all(accepts(multiples, 0, {0}, format(n, "b")) == (n % 3 == 0) for n in range(10000))
print(test)
>>> uscita
13 1101 False
18 10010 True
255 11111111 True
True
```

**An observation.** The function `accepts` is the same for all automata: only the table changes. The time is proportional to the length of the word, and the memory used for the state stays constant.
:::

## Common mistakes {#errori}

::: errore Acceptance judged before the end
During the reading the automaton may pass through a final state and leave it. Only the state it is in when the word has ended counts. Reading $11$ with the parity automaton we start from a final state, leave it and return to it.
:::

::: errore States tied to positions
Beginners tend to create a state for each symbol of the word: “first symbol”, “second symbol”. An automaton of this kind works only on short words, because the states run out. A state describes a situation that can come up many times, for example “the number of $1$s read so far is odd”.
:::

::: errore Missing transitions
In a deterministic automaton an arrow must leave every state for every symbol. If a situation is beyond remedy, a dedicated state is added, often called a **sink**, from which it is impossible to leave. Forgetting it leaves the behaviour unspecified precisely in the wrong cases, which are the ones to be rejected.
:::

## Exercises {#esercizi}

::: esercizio Trace of the parity automaton [base]
Write the sequence of states of the parity automaton on the word $0110$ and establish whether it is accepted. What changes if a $1$ is added at the end?
>>> soluzione
**The reading.** We start from even. With $0$ we stay in even, with $1$ we move to odd, with $1$ we return to even, with $0$ we stay in even.
---
**The answer.** The last state is even, which is final: the word is accepted. Indeed it contains $1$ twice.
---
**The longer word.** With another $1$ we move to odd, and $01101$ is rejected. Adding a $1$ always reverses the answer.
:::

::: esercizio Sequence of events at the turnstile [base]
The turnstile, initially locked, records the events $10110100$, where $1$ is a coin and $0$ a push. How many people go through? How many coins are wasted?
>>> soluzione
**The states.** Starting from locked: unlocked, locked, unlocked, unlocked, locked, unlocked, locked, locked.
---
**The passages.** A person goes through when the turnstile is pushed while unlocked, that is, at each change from unlocked to locked. It happens three times.
---
**The coins.** Four were inserted. Three unlocked the turnstile, one found it already unlocked and was wasted.
:::

::: esercizio Automaton for the even numbers [medio]
Build an automaton that accepts the binary words representing an even number, taking the empty word as zero. How many states are needed?
>>> soluzione
**What to remember.** A binary number is even when its last digit is $0$. It is enough to remember the last digit read.
---
**The states.** $P$, initial and final: the last digit is $0$ or missing. $D$: the last digit is $1$.
---
**The transitions.** From both states, reading $0$ we go to $P$, reading $1$ we go to $D$.
---
**The comparison with remainders.** The rule $r'=(2r+b)\bmod 2$ gives $r'=b$: the new remainder depends only on the digit read, and we find the same two states again.
:::

::: esercizio Automaton for the multiples of five [medio]
Write the table of the automaton that recognises the multiples of $5$ in binary and check it on the word $11001$.
>>> soluzione
**The rule.** $r'=(2r+b)\bmod 5$, with five states.
---
**The table.** Reading $0$: $0\to 0$, $1\to 2$, $2\to 4$, $3\to 1$, $4\to 3$. Reading $1$: $0\to 1$, $1\to 3$, $2\to 0$, $3\to 2$, $4\to 4$.
---
**The check.** On $11001$ the states are $0,1,3,1,2,0$. The word is accepted, and $11001$ is $16+8+1=25$.
:::

::: esercizio Product automaton [avanzato]
Build an automaton that accepts the binary words satisfying both conditions: the number of $1$s is even and the number represented is a multiple of $3$. How many states are needed? Try $110$, $1001$ and $10101$.
>>> soluzione
**The idea.** We make the two automata work in parallel. The state of the new automaton is a pair: the parity of the $1$s and the remainder.
---
**The states.** The possible pairs are $2\cdot 3=6$. The initial state is (even, $0$), which is also the only final one.
---
**The transitions.** Reading $b$, the parity is reversed if $b=1$, and the remainder becomes $(2r+b)\bmod 3$. For example from (even, $1$) reading $1$ we go to (odd, $0$).
---
**The tests.** $110$ is $6$ and has two $1$s: accepted. $1001$ is $9$ and has two $1$s: accepted. $10101$ is $21$, a multiple of $3$, and has three $1$s: rejected.
---
**In general.** Two automata with $m$ and $n$ states can always be combined into one with at most $m\cdot n$ states. By choosing the final states we obtain “both conditions” or “at least one”.
:::

## Did you get it? {#domande}

::: domanda Words leading to the same state
An automaton has read two different words, $u$ and $v$, and is in the same state. What can we conclude?
( ) That $u$ and $v$ have the same length. | Words of any length can lead to the same state: $1$ and $111$, for example, with the parity automaton.
(x) That from that moment on it will behave in the same way in both cases. | The future depends only on the state and on the symbols still to be read. The automaton has lost every difference between $u$ and $v$.
( ) That $u$ and $v$ are both accepted. | They are if the state is final; if it is another state, they are both rejected.
:::

::: domanda Limit of counting with finite states
Can an automaton with four states say, at the end, how many $1$s the word contained, for words of any length?
( ) Yes, by using the states to count in binary. | With four states at most four situations can be told apart, however their names are interpreted.
( ) Yes, if the word is read twice. | The automaton reads only once, and a second reading would still leave four states.
(x) No: it can tell four situations apart, while the possible counts are infinitely many. | It can, however, remember the remainder on division by $4$, which takes only four values.
:::

::: domanda Word of zeros only
The parity automaton reads $0000$. What is the answer?
(x) Accepted, because there are zero $1$s and zero is even. | The automaton stays in the initial state, which is final.
( ) Rejected, because there are no $1$s. | The condition concerns the number of $1$s. Zero satisfies the condition of being even.
( ) It depends on the number of $0$s. | The $0$s leave the state as it is, so their number is irrelevant.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A finite automaton has a memory fixed at the start: the state it is in.
- The state sums up everything of the past that is needed to decide the future.
- A word is accepted if the reading ends in a final state; the set of accepted words is the language recognised.
- The multiples of $m$ in binary are recognised with $m$ states, one for each remainder.
- An invariant, proved by induction, explains why an automaton always answers correctly.
:::

**Before this lesson**: [Recursion and induction](unit:ricorsione-2), for the scheme of the proof.

**After this lesson**: [Formal definition and nondeterminism](unit:automi-2), with the complete definition and the automata that explore several roads at once.

**To try the code**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=python).

**Further reading**: M. Sipser, *Introduction to the Theory of Computation*, the first chapter.
