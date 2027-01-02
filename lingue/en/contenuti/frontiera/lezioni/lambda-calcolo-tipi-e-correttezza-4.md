---
unit: lambda-calcolo-tipi-e-correttezza-4
titolo: Weakest precondition and formal verification
sottotitolo: Starting from the result and climbing back line by line, until only a little algebra is left to check
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Limits of exhaustive testing
A function receives two $64$-bit integers. The possible pairs are $2^{128}$, more than three hundred billion billion billion billion. Trying a billion per second since the beginning of the universe, a negligible part would have been seen. Tests can **show** a mistake. To know that there is none we need a reasoning valid for all the pairs together. Can that reasoning be done by a machine?
:::

In the lesson [Specification and correctness of a program](unit:fondamenti-di-programmazione-2) we wrote contracts and found invariants by hand. Here the reasoning becomes a **calculation**, mechanical enough to be handed to a program.

## The idea in words {#idea}

::: idea Being at the station at nine
You want to be on the platform at $9{:}00$. From the front door to the station takes twenty minutes: you must leave at $8{:}40$. Getting dressed takes fifteen: you must get up at $8{:}25$. You started from the **result** and, one step at a time, computed what had to be true before. In the end a single, easy question remains: will you be awake at $8{:}25$? A program is checked in the same way, climbing from the last line to the first.
:::

The analogy has two limits.

- The journey may take twenty-five minutes. A line of a program always does the same thing, and the backward calculation is exact.
- The morning has a fixed number of steps. A loop has an unknown number, and there something more is needed: a property that every round preserves.

## The guided experiment {#esperimento}

::: previsione Backward computation of a condition
The program is `x = x + 1` and then `y = 2 * x`. At the end we want $y>6$, with integers. What is the weakest condition on $x$ at the start that guarantees it?
( ) $x>3$
(x) $x>2$
( ) $x>6$
( ) None: it depends on $y$.
>>> esito
Before the second line we need $2x>6$, that is $x>3$. Before the first line we need the same statement with $x+1$ in place of $x$: $x+1>3$, that is $x>2$. The initial value of $y$ makes no difference, because it is overwritten.
:::

::: laboratorio lambda
{"vista":"prove","scelte":[{"nome":"two lines","codice":["x = x + 1","y = 2 * x"],"fine":"y > 6","inizio":"x > 2","proprieta":null},{"nome":"swapping without an extra place","codice":["a = a + b","b = a - b","a = a - b"],"fine":"a == y and b == x","inizio":"a == x and b == y","proprieta":null},{"nome":"a division","codice":["q = 0","r = x","while r >= y:","    r = r - y","    q = q + 1"],"fine":"x == q * y + r and r < y","inizio":"x >= 0 and y > 0","proprieta":"x == q * y + r"},{"nome":"a proof that breaks","codice":["s = 0","i = 0","while i < n:","    i = i + 1","    s = s + i"],"fine":"2 * s == n * (n + 1)","inizio":"n >= 0","proprieta":"2 * s == i * (i + 1)"}],"passo":0}
---
Climb to the top and read the obligations. In the fourth case the program is right and the proof breaks: add to the property preserved by the loop the part that is missing.
:::

## The formalism {#formalismo}

::: definizione Weakest precondition
$\text{wp}(S,Q)$ is the **weakest** condition on the initial state such that, after running $S$, $Q$ holds at the end. Every other sufficient condition implies it. So the contract $\{P\}\;S\;\{Q\}$ is equivalent to a single implication:

$$P\;\Rightarrow\;\text{wp}(S,Q).$$
:::

::: legge Backward calculation of the condition
$$\begin{aligned}\text{wp}(x=e,\;Q)&=Q[x:=e]\\\text{wp}(S;T,\;Q)&=\text{wp}(S,\;\text{wp}(T,Q))\end{aligned}$$

$$\begin{gathered}\text{wp}(\texttt{if}\;c:S\;\texttt{else}:T,\;Q)=\\(c\land\text{wp}(S,Q))\lor(\lnot c\land\text{wp}(T,Q))\end{gathered}$$
:::

::: lettura From the bottom to the top
{"w":510,"h":192,"items":[{"t":"poly","pts":[[214,12],[364,12],[364,46],[214,46]],"close":true,"c":"force3","w":2.2,"parte":"i"},{"t":"text","p":[289,35],"s":"2(x + 1) > 6","c":"force3","size":18,"parte":"i"},{"t":"poly","pts":[[214,80],[364,80],[364,114],[214,114]],"close":true,"c":"force2","w":2.2,"parte":"m"},{"t":"text","p":[289,103],"s":"2x > 6","c":"force2","size":18,"parte":"m"},{"t":"poly","pts":[[214,148],[364,148],[364,182],[214,182]],"close":true,"c":"force","w":2.2,"parte":"f"},{"t":"text","p":[289,171],"s":"y > 6","c":"force","size":18,"parte":"f"},{"t":"poly","pts":[[20,47],[160,47],[160,81],[20,81]],"close":true,"c":"ax","w":2},{"t":"text","p":[90,70],"s":"x = x + 1","c":"ax","size":17},{"t":"arrow","p":[382,92,382,38],"c":"muted","w":2.6},{"t":"poly","pts":[[20,115],[160,115],[160,149],[20,149]],"close":true,"c":"ax","w":2},{"t":"text","p":[90,138],"s":"y = 2 * x","c":"ax","size":17},{"t":"arrow","p":[382,160,382,106],"c":"muted","w":2.6},{"t":"text","p":[402,136],"s":"y becomes 2x","c":"force2","size":13,"a":"start","parte":"m"},{"t":"text","p":[402,68],"s":"x becomes x + 1","c":"force3","size":13,"a":"start","parte":"i"}]}
---
$$\parte{f}{y>6}\;\;\longrightarrow\;\;\parte{m}{2x>6}\;\;\longrightarrow\;\;\parte{i}{2(x+1)>6}$$

[f] $y>6$ : what we want at the end
[m] $2x>6$ : the same statement, with $2x$ in place of $y$
[i] $2(x+1)>6$ : the same statement, with $x+1$ in place of $x$: what must hold before
:::

It is the [substitution](unit:lambda-calcolo-tipi-e-correttezza-2) of the lambda calculus, applied to formulas. For loops no closed formula works in general, and the programmer supplies the **invariant** $I$. The calculation then leaves three **obligations**, with no more programs inside.

| Obligation | Formula |
|---|---|
| at the start | $P\Rightarrow\text{wp}(\text{the lines before},\,I)$ |
| one round | $I\land c\;\Rightarrow\;\text{wp}(S,\,I)$ |
| on exit | $I\land\lnot c\;\Rightarrow\;Q$ |

A modern verifier passes them to a program for [SAT](unit:p-np-e-np-completezza-4) that also knows arithmetic: it looks for a counterexample, and if it proves there is none, the obligation is met.

::: approfondimento CompCert
Xavier Leroy and his colleagues wrote CompCert, a compiler for the C language accompanied by a machine-checked proof that the translated program behaves like the original. In $2011$ a group at the University of Utah built a generator of random C programs, Csmith, and with it tested the most widely used compilers for three years. It found over $325$ previously unknown bugs. In CompCert too it found some, and they were all in the parts **without a proof**: in the proved parts, none. It is perhaps the most convincing experimental evidence in favour of proofs.
:::

## The proofs {#dimostrazione}

**Assignment.** After `x = e` the state is the previous one, with the value of $e$ in place of that of $x$. Saying that $Q$ is true in the new state is the same as saying that the statement in which every $x$ is replaced by $e$ is true in the old one. The two statements have the same truth value in every state, so $Q[x:=e]$ is sufficient, and is necessary: it is the weakest. $\square$

**Sequence and choice.** For $Q$ to hold after $T$, $\text{wp}(T,Q)$ must hold before $T$; and this is what $S$ must obtain. In a choice only one branch is run, the one indicated by $c$: the condition of that branch is needed. $\square$

**Why the three obligations are enough.** The first says that $I$ holds when we arrive at the loop. The second that every round preserves it, so by induction it holds at every return to the condition. The third that, on leaving, $I$ and the false condition give $Q$. If the loop terminates, the contract is respected. That it terminates is proved separately, with an integer quantity that decreases. $\square$

## Worked examples {#esempi}

::: esempio Swap without an auxiliary variable
**The program.** `a = a + b`, `b = a - b`, `a = a - b`. At the end we want $a=y$ and $b=x$.

**Third line.** $a-b=y$ and $b=x$.

**Second line.** With $a-b$ in place of $b$: $a-(a-b)=y$, that is $b=y$, and $a-b=x$.

**First line.** With $a+b$ in place of $a$: $b=y$ and $a+b-b=x$, that is $a=x$. It is precisely the starting state: the swap is proved for **all** integers, in three substitutions.
:::

::: esempio Strengthened invariant
**The program.** `s = 0`, `i = 0`, and while `i < n`: `i = i + 1`, `s = s + i`. We want $2s=n(n+1)$, starting from $n\ge0$.

**The first attempt.** With $I$: $2s=i(i+1)$ a round preserves it. On exit, however, we know only $i\ge n$, and we need $i=n$. A counterexample: $n=0$, $i=1$, $s=1$.

**The remedy.** $I$: $2s=i(i+1)$ and $i\le n$. The round preserves it, because we enter with $i<n$. On exit $i\le n$ and $i\ge n$ give $i=n$.

**The lesson.** That state is unreachable, and the program was right. The proof asked for this to be **said**.
:::

The program is a miniature verifier. A condition is a function from the state to true or false, and the weakest condition is another function. The obligations are checked on all the small states.

```python A miniature verifier
from itertools import product

def put(name, value):
    """Assignment: before, Q must hold in the state already changed."""
    return lambda Q: lambda s: Q(s | {name: value(s)})

def in_a_row(*lines):
    def wp(Q):
        for line in reversed(lines):
            Q = line(Q)
        return Q
    return wp

def choice(c, yes, no):
    return lambda Q: lambda s: yes(Q)(s) if c(s) else no(Q)(s)

def counterexample(names, before, after, radius=5):
    for values in product(range(-radius, radius + 1), repeat=len(names)):
        s = dict(zip(names, values))
        if before(s) and not after(s):
            return s
    return "no counterexample"

maximum = choice(lambda s: s["a"] < s["b"], put("m", lambda s: s["b"]), put("m", lambda s: s["a"]))
wanted = lambda s: s["m"] >= s["a"] and s["m"] >= s["b"] and s["m"] in (s["a"], s["b"])
print("maximum:", counterexample("abm", lambda s: True, maximum(wanted)))

start = in_a_row(put("s", lambda s: 0), put("i", lambda s: 0))
round_ = in_a_row(put("i", lambda s: s["i"] + 1), put("s", lambda s: s["s"] + s["i"]))
again = lambda s: s["i"] < s["n"]
end = lambda s: 2 * s["s"] == s["n"] * (s["n"] + 1)
weak = lambda s: 2 * s["s"] == s["i"] * (s["i"] + 1)
strong = lambda s: weak(s) and s["i"] <= s["n"]
for name, I in (("2s = i(i+1)", weak), ("2s = i(i+1), i <= n", strong)):
    print(name)
    print("  start:", counterexample("sin", lambda s: s["n"] >= 0, start(I)))
    print("  round:  ", counterexample("sin", lambda s: I(s) and again(s), round_(I)))
    print("  exit:", counterexample("sin", lambda s: I(s) and not again(s), end))
>>> uscita
maximum: no counterexample
2s = i(i+1)
  start: no counterexample
  round:   no counterexample
  exit: {'s': 0, 'i': -1, 'n': -5}
2s = i(i+1), i <= n
  start: no counterexample
  round:   no counterexample
  exit: no counterexample
```

"No counterexample among the small states" is still a partial test. The final step, proving the implication for every value, is algebra: here $i(i+1)+2(i+1)=(i+1)(i+2)$.

## Common mistakes {#errori}

::: errore Substitution in the wrong direction
For `x = x + 1` and end $x>3$ the initial condition is $x+1>3$. Those who reason forwards often write $x>4$, which is too much, or leave $x>3$. Backwards the rule is a substitution, with no special cases.
:::

::: errore Incomplete specification
"The result is a sorted list" is satisfied by a program that always returns the empty list. A proof guarantees that the program respects the **contract**; that the contract says what was wanted must still be read with care.
:::

::: errore Failed obligation read as a program error
A failed obligation says that the chosen property is too weak, or too strong. The counterexample indicates what to add, and sometimes shows a state in which the program can never find itself.
:::

## Exercises {#esercizi}

::: esercizio Weakest precondition of an assignment [base]
Compute the weakest condition: (a) `x = x - 4`, end $x\ge0$; (b) `y = x * x`, end $y=9$, with integers; (c) `t = a`, `a = b`, `b = t`, end $a=3$ and $b=7$.
>>> soluzione
**(a)** $x-4\ge0$, that is $x\ge4$.
---
**(b)** $x^2=9$, that is $x=3$ or $x=-3$.
---
**(c)** Third line: $a=3$, $t=7$. Second: $b=3$, $t=7$. First: $b=3$, $a=7$.
:::

::: esercizio Weakest precondition of a conditional [base]
`if x < 0: y = -x` else `y = x`. Compute the weakest condition for $y\ge0$ and for $y=5$.
>>> soluzione
**For $y\ge0$.** $(x<0\land-x\ge0)\lor(x\ge0\land x\ge0)$: $x<0$ or $x\ge0$, always true. The program guarantees $y\ge0$ without conditions.
---
**For $y=5$.** $(x<0\land-x=5)\lor(x\ge0\land x=5)$: $x=-5$ or $x=5$.
:::

::: esercizio Proof obligations of integer division [medio]
For `q = 0`, `r = x`, `while r >= y: r = r - y; q = q + 1` take $I$: $x=qy+r$ and $r\ge0$. Write and check the three obligations, with $x\ge0$ and $y>0$ at the start and end $x=qy+r$, $0\le r<y$.
>>> soluzione
**At the start.** $x=0\cdot y+x$ and $x\ge0$: true by hypothesis.
---
**One round.** Climbing back: $x=(q+1)y+(r-y)$, which is $x=qy+r$, and $r-y\ge0$, which is the condition of the loop.
---
**On exit.** $I$ and $r<y$ are together the required end. Where is $y>0$ needed? For termination: it is what makes $r$ decrease.
:::

::: esercizio Invariant of the computation of a power [medio]
`p = 1`, `k = 0`, `while k < n: p = 2 * p; k = k + 1`. We want $p=2^n$, with $n\ge0$. Which invariant is needed? What happens if one part of it is forgotten?
>>> soluzione
**The invariant.** $p=2^k$ and $k\le n$.
---
**The round.** Climbing back: $2p=2^{k+1}$, that is $p=2^k$, and $k+1\le n$, which follows from $k<n$.
---
**Without $k\le n$.** The exit fails, for example with $k=1$, $p=2$, $n=0$. **Without $p=2^k$** only $k=n$ remains, which is silent about $p$.
:::

::: esercizio Undecidability of the condition for loops [avanzato]
Suppose that an algorithm computes, for every program $S$ with loops, whether $\{\text{true}\}\;S\;\{\text{false}\}$ is a respected contract. Prove that it would decide halting. What follows for invariants?
>>> soluzione
**What the contract says.** "If $S$ terminates, false holds at the end". False never holds, so the contract is respected exactly when $S$ **does not terminate**, from whatever state it starts.
---
**The reduction.** Given $M$ and $w$, we build $S$ which writes $w$ and simulates $M$. The contract is respected when $M$ runs forever on $w$: the algorithm would decide [halting](unit:indecidibilita-e-riduzioni-2).
---
**The consequence.** No method always finds the right invariant. Verifiers guess many of them and for the others ask the programmer: it is the point at which the proof needs someone who has **understood** the program. $\square$
:::

## Did you get it? {#domande}

::: domanda Condition before a statement
After `x = 3 * x` we want $x+y=10$. What must hold before?
( ) $x+3y=10$ | Only the assigned variable, which is $x$, is replaced.
(x) $3x+y=10$ | In place of $x$ we put what is assigned to it.
( ) $x+y=30$ | The substitution concerns the $x$, and the rest of the statement stays.
:::

::: domanda Final implication of the verification
After climbing back through the whole program, what still has to be done?
(x) Prove a few implications between formulas, with no more programs. | It is the task of a solver, or of a little algebra.
( ) Rewrite the program in the lambda calculus. | The calculation works on the formulas, and the program stays as it is.
( ) Run the program on many cases. | Tests help to find mistakes, and the proof does without them.
:::

::: domanda Limits of a formal verification
A program has been proved correct. What can still go wrong?
( ) Nothing: a proof is final. | It is final with respect to the written contract.
(x) The contract may describe something different from what was needed. | Reading the contract remains human work.
( ) With very large numbers the result may change. | If the proof takes into account how the numbers are made, it holds for all.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The weakest condition is computed from the bottom: for an assignment it is a substitution.
- For a loop we need an invariant and three obligations: at the start, after one round, on exit.
- An obligation that fails brings with it a counterexample, which says what is missing.
- A proof is worth as much as the contract it proves.
:::

**Before this lesson**: [Type systems](unit:lambda-calcolo-tipi-e-correttezza-3), [Specification and correctness of a program](unit:fondamenti-di-programmazione-2).

**After this lesson**: [Amplitudes and interference](unit:qubit-1).

**Further reading**: E. W. Dijkstra, *A Discipline of Programming*, 1976; X. Leroy, *Formal Verification of a Realistic Compiler*, 2009; X. Yang, Y. Chen, E. Eide, J. Regehr, *Finding and Understanding Bugs in C Compilers*, 2011.
