---
unit: macchine-di-turing-2
titolo: Decidability and recognisability
sottotitolo: A machine that always answers and one that at times stays silent, two tapes instead of one, many roads together
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Absence of an answer and negative answer
You are looking for a friend in an infinite city, one street after another. If he is there, sooner or later you find him and come back to say so. If he is not, you go on looking, and they wait for you at home. After a year without news, what do they know? Nothing: perhaps he is not there, perhaps he lives in the next street. A [Turing machine](unit:macchine-di-turing-1) can find itself in this situation. How do we tell the problems that can be **solved** from those in which we can only hope?
:::

There is also a doubt about the definition. One tape, one symbol at a time: if we gave the machine more tapes, or the ability to try several roads together, would it solve new problems?

## The idea in words {#idea}

::: idea The judge and the sentry
A **judge** must give a verdict: guilty or innocent, within a time that may be long, though it ends. A **sentry** must shout if someone is seen coming; if the sentry is silent, it may be that nobody is coming or that someone will come in a minute. The judge gives two answers, the sentry only one. With **two** sentries, one who shouts when the thing is true and one when it is false, we obtain a judge: sooner or later one of the two will shout.
:::

The analogy has two limits.

- The two sentries must stay awake **together**. If you wait for the first one to the end before listening to the second, you may wait for ever: we listen to them in turn, one step each.
- A sentry can be replaced with a better one. For certain problems it is proved that **no** machine can act as a judge.

## The guided experiment {#esperimento}

::: previsione Machine that does not halt on some inputs
The machine in the laboratory goes right until it finds an $a$, and there it halts and accepts. What does it do with the word `bbb`?
( ) It rejects it after three steps.
( ) It stops at the first blank square.
(x) It goes right for ever.
( ) It goes back to check again.
>>> esito
For the blank square the table says "go on". After the three $b$ there are infinitely many. Whoever watches from outside sees only a machine at work, and waits. Changing **one** row is enough to have a judge.
:::

::: laboratorio turing
{"regole":["seek a : a = yes","seek b : b > seek","seek _ : _ > seek"],"parola":"bbab"}
---
Try `bbab`, then `bbb`. Correct the machine in the text box: write `no` in the right place in the third line and press "Build". Does it now answer every word?
:::

Here the remedy was easy, because the word has a recognisable end. The serious problem arises when the search concerns something that can be **anywhere** in an infinite set.

## The formalism {#formalismo}

::: definizione Decidable and recognisable
A language $L$ is **recognisable** if a machine accepts exactly its words; on the others it may reject or work for ever. It is **decidable** if a machine that **always** halts accepts its words and rejects the others.
:::

Every problem with a yes or no answer is a language: the set of the questions, written as words, to which the answer is yes.

::: legge Recognisability of the complement
$L$ is decidable if and only if $L$ and its complement $\overline L$ are both recognisable.
:::

::: lettura Two tapes inside one
{"w":430,"h":238,"items":[{"t":"text","p":[20,24],"s":"two tapes","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[120,34],[152,34],[152,66],[120,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[136.0,55.95],"s":"0","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[152,34],[184,34],[184,66],[152,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[168.0,55.95],"s":"1","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[184,34],[216,34],[216,66],[184,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[200.0,55.95],"s":"1","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[216,34],[248,34],[248,66],[216,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[232.0,55.95],"s":"0","c":"force2","size":17,"parte":"t"},{"t":"arrow","p":[168.0,86,168.0,68],"c":"force","w":2.4,"parte":"t"},{"t":"poly","pts":[[120,92],[152,92],[152,124],[120,124]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[136.0,113.95],"s":"b","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[152,92],[184,92],[184,124],[152,124]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[168.0,113.95],"s":"a","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[184,92],[216,92],[216,124],[184,124]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[200.0,113.95],"s":"b","c":"force2","size":17,"parte":"t"},{"t":"arrow","p":[200.0,144,200.0,126],"c":"force","w":2.4,"parte":"t"},{"t":"text","p":[20,172],"s":"just one","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[120,158],[152,158],[152,190],[120,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[136.0,179.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[152,158],[184,158],[184,190],[152,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[168.0,179.95],"s":"1","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[184,158],[216,158],[216,190],[184,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[200.0,179.95],"s":"1","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[216,158],[248,158],[248,190],[216,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[232.0,179.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[248,158],[280,158],[280,190],[248,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[264.0,179.95],"s":"#","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[280,158],[312,158],[312,190],[280,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[296.0,179.95],"s":"b","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[312,158],[344,158],[344,190],[312,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[328.0,179.95],"s":"a","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[344,158],[376,158],[376,190],[344,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[360.0,179.95],"s":"b","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[376,158],[408,158],[408,190],[376,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[392.0,179.95],"s":"#","c":"force3","size":17,"parte":"s"},{"t":"circle","p":[168.0,163,3],"c":"force","parte":"s"},{"t":"circle","p":[360.0,163,3],"c":"force","parte":"s"},{"t":"arrow","p":[124,206,404,206],"c":"force3","w":2.2,"parte":"s"},{"t":"text","p":[264,226],"s":"one pass for every step","c":"force3","size":14,"parte":"s"}]}
---
$$\parte{t}{t}\ \text{steps with two tapes}\;\longrightarrow\;\parte{s}{O(t)}\cdot\parte{t}{t}=O(t^2)\ \text{with one}$$

[t] $t$ : the steps of the two-tape machine: after $t$ steps it has used at most $t$ more squares per tape
[s] $O(t)$ : to imitate one, the single-tape machine travels over the whole written part looking for the two marked heads
:::

::: legge Simulation of several tapes
Every machine with $k$ tapes has a single-tape one that accepts the same words. If the first takes $t$ steps, the second takes at most of the order of $t^2$.
:::

A **non-deterministic** machine has, for every pair (state, symbol), a list of possible moves, and accepts if **at least one** succession of choices reaches yes. Its computations form a tree.

::: legge Simulation of nondeterminism
Every non-deterministic machine has a deterministic one that accepts the same words. If the first accepts within $t$ steps, with at most $b$ choices per step, about $b^t$ times as many are enough for the second.
:::

The two laws say the same thing about the **possible** and very different things about **time**: $t^2$ is a bearable price, $b^t$ is not. Whether that price is really unavoidable is the most famous question of computer science, and we shall meet it with [P and NP](unit:p-np-e-np-completezza-1).

| Variant | Problems solved | Price of imitating it |
|---|---|---|
| more tapes | the same | $t\to t^2$ |
| tape infinite on one side only | the same | a fixed factor |
| random access memory, as in computers | the same | a power of $t$ |
| non-deterministic | the same | $t\to b^t$, as far as we know |

::: approfondimento Wang's machine
In $1957$ Hao Wang, a logician at Oxford, rewrote the Turing machine as a program with instructions such as "if the symbol is marked, jump to line $7$". In $1965$ Juris Hartmanis and Richard Stearns, in an article of about twenty pages, proposed classifying problems by the steps that a Turing machine takes. It was the beginning of complexity theory, and of the ladder of classes that you will find further on. They chose machines with several tapes because on those the sums came out clean. The law of the square, proved in the same article, ensures that the choice changes little.
:::

## The proofs {#dimostrazione}

**Recognisability of the complement.** If $L$ is decidable, the machine that decides it recognises $L$; swapping yes and no it recognises $\overline L$. Conversely let $M_1$ and $M_2$ be the two machines that recognise $L$ and $\overline L$. Given a word $w$, we run one step of $M_1$, one of $M_2$, one of $M_1$, and so on, keeping the two configurations on two tapes. $w$ is in $L$ or in $\overline L$, so one of the two accepts after a finite number of steps. If it is $M_1$ we answer yes, if it is $M_2$ no. The new machine always halts. $\square$

**Two tapes inside one.** On the single tape the two contents are written one after the other, separated by a mark $\#$. The square under each head carries a marked version of the symbol, for example $\dot a$. To imitate one step the machine travels over the whole written part and gathers in its **state** the two marked symbols: they are finite in number, so they fit. Then it passes again, rewrites the two symbols and moves the marks. If a head needs a square beyond its $\#$, everything to the right is shifted by one. After $t$ steps every tape contains at most $n+t$ symbols: an imitated step costs $O(n+t)$, and all together $O(t\,(n+t))$, which for $t\ge n$ is $O(t^2)$. $\square$

**Simulation of nondeterminism.** The tree of the choices is visited **by levels**: all the successions of one choice, then of two, then of three. Going deep would be a mistake, because a branch can be infinite and hide for ever a yes that lies beside it. The branches at most $t$ long are at most $1+b+\dots+b^t$, and redoing them from the start costs at most $t$ steps each time. $\square$

## Worked examples {#esempi}

::: esempio Palindromes with one and two tapes
**One tape.** The machine in the laboratory erases the first symbol, runs to the end, compares the last, comes back. On a word of $n$ symbols the trips are about $\tfrac n2$, of length $n$, then $n-1$, and so on: in all about $\tfrac{n^2}2$ steps.

**Two tapes.** We copy the word onto the second tape ($n$ steps), bring the first head back to the start ($n$ steps), then read one tape forwards and the other backwards ($n$ steps): about $3n$.

**The comparison.** With $n=1000$, half a million steps against three thousand. The quadratic gap really shows, and it is the largest possible. Palindromes stay decidable both ways.
:::

The program puts two sentries to work in turn on a question easy to state, whether a number is **prime**: one looks for a divisor, the other for a proof that there are none.

```python Two alternating searches
def seek_divisor(n):
    d = 2
    while True:
        yield d < n and n % d == 0
        d += 1

def seek_generator(n):
    # n is prime if the powers of some g go through all the remainders from 1 to n-1
    g = 2
    while True:
        x, seen = 1, set()
        while x not in seen and x:
            seen.add(x)
            x = x * g % n
        yield len(seen) == n - 1
        g += 1

def judge(n):
    turns = 0
    for composite, prime in zip(seek_divisor(n), seek_generator(n)):
        turns += 1
        if composite or prime:
            return "composite" if composite else "prime", turns

for n in (9, 13, 91, 97, 221, 409, 899):
    print(n, *judge(n))
>>> uscita
9 composite 2
13 prime 1
91 composite 6
97 prime 4
221 composite 12
409 prime 20
899 composite 28
```

On its own the first search would run for ever on primes, and the second on composites. Alternating them, one of the two always arrives.

## Common mistakes {#errori}

::: errore Silence interpreted as rejection
Recognition gives certainty only on yes. Setting a time limit and declaring "no" when it expires produces mistakes, small or large, on words that needed more.
:::

::: errore Sequential execution of two recognisers
"First $M_1$ to the end, then $M_2$" gets stuck if $M_1$ does not halt. The alternation is the heart of the proof.
:::

::: errore Non-determinism confused with probability
A non-deterministic machine accepts if a good road **exists**, even one in a billion. A machine that draws lots chooses one road and can be wrong: it is another model, and we shall see it with the [probabilistic classes](unit:spazio-casualita-e-bqp-2).
:::

## Exercises {#esercizi}

::: esercizio Closure under union and intersection [base]
$L_1$ and $L_2$ are decidable. Are $L_1\cup L_2$ and $L_1\cap L_2$ decidable too? And if they are only recognisable, what remains true?
>>> soluzione
**Decidable.** We run the two machines one after the other, since they halt anyway, and combine the answers: yes for both.
---
**Recognisable, intersection.** One after the other: if one does not halt the word is outside, and it is fine not to answer.
---
**Recognisable, union.** They must be alternated: it is enough that one accepts, and the other might run for ever. Both languages stay recognisable.
:::

::: esercizio Cost of the simulation with one tape [base]
A two-tape machine solves a problem in $100\,n$ steps. What order of magnitude does the law guarantee for a single tape? And a non-deterministic one that accepts in $n$ steps with two choices per step, how many roads does it have?
>>> soluzione
**One tape.** $O(t^2)=O(n^2)$, with a larger constant.
---
**The roads.** $2^n$: for $n=60$ they are more than $10^{18}$.
:::

::: esercizio Enumeration of the words of a language [medio]
A machine **enumerates** $L$ if, working without input, it prints sooner or later every word of $L$ and no other. Prove that from a machine that enumerates $L$ we obtain one that recognises it.
>>> soluzione
**The construction.** Given $w$, we start the enumeration and compare every printed word with $w$. If it is equal, we accept.
---
**Why it works.** If $w\in L$ sooner or later it appears. If $w\notin L$ it never appears, and the machine goes on, or halts without accepting if the list ends.
:::

::: esercizio Ordered enumeration and decidability [medio]
If the machine prints the words of $L$ in order of length, and $L$ is infinite, prove that $L$ is decidable. Where is the order used?
>>> soluzione
**The decision.** Given $w$, we wait until $w$ appears, and then yes, or a word **longer** than $w$, and then no.
---
**It always halts.** $L$ is infinite, so it contains words as long as we like: one of the two things happens.
---
**The order.** After a word longer than $w$ no others of the length of $w$ can come out. Without order the absence of $w$ would never be certain.
:::

::: esercizio Enumerator from a recogniser [avanzato]
Let $M$ be a machine that recognises $L$. Build a machine that enumerates $L$, paying attention to the words on which $M$ does not halt.
>>> soluzione
**The naive attempt.** Running $M$ on the first word to the end, then on the second, gets stuck at the first word on which $M$ runs for ever.
---
**In longer and longer rounds.** We put all the words in a row: $w_1,w_2,w_3,\dots$. In round $k$ we run $k$ steps of $M$ on each of the first $k$ words, and print those accepted.
---
**Why it is enough.** Every round is finite. If $M$ accepts $w_i$ in $t$ steps, in round $\max(i,t)$ the word comes out. The words outside $L$ never come out. Some are printed several times, and this is avoided by keeping a list. $\square$
:::

## Did you get it? {#domande}

::: domanda Conclusions from a wait
A machine recognises $L$. You start it on $w$ and after an hour it is still working. What do you know?
( ) That the machine has entered an endless loop. | It may be just a long job.
( ) That $w$ is outside $L$. | It might accept in a minute.
(x) Nothing about $w$. | Recognition gives news only when the yes arrives.
:::

::: domanda Advantage of two tapes
What do we gain by passing from one to two tapes?
( ) Nothing, not even in speed. | For palindromes we pass from about $n^2$ to about $n$.
( ) The ability to solve new problems. | A single tape imitates both.
(x) Time, up to a quadratic factor. | The problems solved stay the same.
:::

::: domanda Breadth-first visit of the computation tree
To imitate a non-deterministic machine we visit the tree of the choices by levels. Why would going deep be wrong?
( ) Because infinitely many states would be needed. | The states are enough both ways.
(x) Because an infinite branch can prevent us from reaching one that accepts. | By levels every finite branch is reached.
( ) Because it is slower. | The number of branches is similar: the trouble is another.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Deciding means always halting with a yes or a no; recognising means halting at least on the yes.
- A language is decidable when it and its complement are recognisable: the two searches are alternated.
- More tapes, or more roads together, give the same problems solved; the time changes.
- Imitating non-determinism costs, as far as we know, an exponential time.
:::

**Before this lesson**: [Definition of a Turing machine](unit:macchine-di-turing-1), [Formal definition and nondeterminism](unit:automi-2).

**After this lesson**: [The universal machine and the Church-Turing thesis](unit:macchine-di-turing-3).

**Further reading**: M. Sipser, *Introduction to the Theory of Computation*, chapter 3; J. Hartmanis, R. E. Stearns, *On the Computational Complexity of Algorithms*, 1965.
