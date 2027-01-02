---
unit: compilatori-3
titolo: Code optimisation
sottotitolo: How a compiler removes useless work, and why it must first prove that it is useless
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Elimination of a useless loop
To find out how fast her computer is, a student writes a loop that does a billion additions and measures the time. The stopwatch says $0.000$ seconds. She tries again with ten billion: $0.000$. The computer is good, and none is that good. She adds a line that prints the sum, and suddenly a reasonable time appears. What happened to her loop?
:::

## The idea in words {#idea}

::: idea The copy editor
A good editor shortens a text and leaves intact what it says. They remove a repetition, replace "six times nine" with "fifty-four", strike out the sentence announcing something that is never mentioned again. Every cut prepares another: once a sentence is gone, the one explaining it has become superfluous. A compiler rereads the code many times in the same way, and every rereading looks for **one thing only**.
:::

The analogy has two limits.

- The editor is satisfied that the sense stays. The compiler answers for **every** possible input, including those nobody will try, and if it has a doubt it leaves the line where it is.
- An author protects the sentences they care about. A compiler ignores intentions: if the result of a billion additions is read by nobody, to it those additions are noise.

## The guided experiment {#esperimento}

::: previsione Simplification of a code fragment
The stretch of code is: `hour = 60 * 60`, `a = x * hour`, `b = hour * x`, `t = b * 2`, `c = t + 0`, `trial = a - b`, `y = a + c`. Afterwards only `y` is needed. Applying all the possible improvements, how many operations are left?
( ) Six: only `trial` is removed.
( ) Five.
(x) Three.
( ) Zero, because everything is constant.
>>> esito
$60\cdot60$ is computed at once. `b` repeats `a`, and is reused. Nobody reads `trial`. `t + 0` is `t`. There remain `a = x * 3600`, `t = a + a`, `y = a + t`. Can the compiler do less than this? With $10\,800\,x$ **one** product would be enough: the five passes of the laboratory do not see it, a sixth might.
:::

::: laboratorio compilatore
{"vista":"passate","scelte":[{"nome":"seconds in an hour","codice":["hour = 60 * 60","a = x * hour","b = hour * x","c = b * 2 + 0","trial = a - b","y = a + c"],"valori":{"x":3},"escono":["y"]},{"nome":"all for nothing","codice":["k = 4 * 2","a = n * k","b = n * 8","d = a - b","y = d + n"],"valori":{"n":5},"escono":["y"]},{"nome":"a trap","codice":["a = x * y","b = x * y + 1","x = a","c = x * y","z = b + c"],"valori":{"x":2,"y":3},"escono":["z"]}]}
---
In the first example look for an order of the passes that gets to the end with fewer presses. In the third the compiler reuses $x\cdot y$ once and then refuses: why?
:::

## The formalism {#formalismo}

An **improvement** is lawful if for every input the new program shows the world what the old one showed: the same results, the same writes, in the same order. The time taken, and the values nobody looks at, are outside the account.

| pass | before | after |
|---|---|---|
| compute the numbers | `a = 60 * 60` | `a = 3600` |
| copy known values | `b = a`, `c = b + 1` | `b = a`, `c = a + 1` |
| reuse a computation | `a = x * y`, `b = x * y` | `a = x * y`, `b = a` |
| use algebra | `c = t + 0`, `d = t * 2` | `c = t`, `d = t + t` |
| remove dead code | `c = a - 3`, never read | |

::: definizione Live names
A name is **live** at a point if from there on someone may read its value before it is rewritten. A line that writes a dead name is **dead code**.
:::

Live names are computed **from the bottom**. If $V_{\text{after}}$ are the names live after the line $d=a\circ b$, before the line they are

$$V_{\text{before}}=\big(V_{\text{after}}\setminus\{d\}\big)\cup\{a,b\}.$$

::: lettura When a name is still needed
{"w":412,"h":196,"items":[{"t":"text","p":[18,52],"s":"a = x + 1","c":"ax","size":17,"a":"start"},{"t":"text","p":[18,88],"s":"b = a * x","c":"ax","size":17,"a":"start"},{"t":"text","p":[18,124],"s":"c = a − 3","c":"force4","size":17,"a":"start","parte":"m"},{"t":"text","p":[18,160],"s":"y = b + 2","c":"ax","size":17,"a":"start"},{"t":"text","p":[176,18],"s":"x","c":"force2","size":17,"parte":"v"},{"t":"line","p":[176,28,176,78],"c":"force2","w":9,"parte":"v"},{"t":"text","p":[228,18],"s":"a","c":"force2","size":17,"parte":"v"},{"t":"line","p":[228,52,228,114],"c":"force2","w":9,"parte":"v"},{"t":"text","p":[280,18],"s":"b","c":"force2","size":17,"parte":"v"},{"t":"line","p":[280,88,280,150],"c":"force2","w":9,"parte":"v"},{"t":"text","p":[332,18],"s":"y","c":"force2","size":17,"parte":"v"},{"t":"line","p":[332,160,332,186],"c":"force2","w":9,"parte":"v"},{"t":"text","p":[384,18],"s":"c","c":"force4","size":17,"parte":"m"},{"t":"line","p":[376,118,392,134],"c":"force4","w":2.4,"parte":"m"},{"t":"line","p":[392,118,376,134],"c":"force4","w":2.4,"parte":"m"}]}
---
$$\parte{v}{V_{\text{before}}}=\big(V_{\text{after}}\setminus\{d\}\big)\cup\{a,b\}\qquad\quad \parte{m}{d}\notin V_{\text{after}}\Rightarrow\parte{m}{\text{out}}$$

[v] ▮ : each **bar** goes from the line that writes a name to the last that reads it
[m] ✕ : a name **without a bar** was computed for nobody
:::

To **reuse** a computation two conditions are needed: since the first time none of its inputs has been rewritten, and the result is still in its place. This is the trap of the third example: after `x = a` the same text `x * y` denotes another number.

In **loops** improvements pay more. A computation that gives the same value at every turn is taken outside, and goes from a thousand times to one.

::: approfondimento Frances Allen and optimisation
The theory of these passes was born at IBM in the nineteen-sixties, largely thanks to Frances Allen, who together with John Cocke described a program as a graph of stretches without jumps, on which information flows forwards or backwards. In $2006$ she was the first woman to receive the Turing award. The dark side lies in the rules of the languages. In C adding $1$ to the largest integer is forbidden, and the compiler has the right to assume it does not happen: a check written as `if (x + 1 > x)` can become "always true" and vanish. With decimal-point numbers $(a+b)+c$ and $a+(b+c)$ may differ, and an honest compiler leaves them in the written order, unless someone asks it, with an option, to prefer speed.
:::

## The proofs {#dimostrazione}

**Removing dead code is lawful.** Compare the original stretch with the one without the line $r$: $d=a\circ b$, where $d$ is dead after $r$. We show that after every following line the **live** names have the same values in the two programs. Right after $r$ the two states differ at most in $d$, which is dead: true. Take a following line $e=f\circ g$, with the statement true before it. $f$ and $g$ are live before it, by definition, so they have the same values, and $e$ receives the same number. Every other name live after it was live before too, and stays as it was. At the bottom the results are live: they coincide. $\square$

**Where one more hypothesis is needed.** The removed line computed $a\circ b$, and we supposed that computing it was harmless. If $\circ$ is a division and $b$ may be zero, the original program would have stopped, the new one goes on. Many languages forbid the compiler from removing an error; others allow it. $\square$

**The perfect improvement is impossible.** A compiler that always produced the shortest equivalent program would turn every program that runs forever without showing anything into a single line, a jump to itself. Looking at the result we would know which programs halt, and [no program can know that](unit:indecidibilita-e-riduzioni-2). There will always be something left to improve. $\square$

## Worked examples {#esempi}

::: esempio Loop-invariant code motion
The loop, repeated $n=1000$ times, contains: `k = w * h`, `t = i * 4`, `s = s + k + t`. The names `w` and `h` never change inside the loop.

**Before.** Four operations per turn, two products and two sums: $4000$.

**Out with what stays equal.** `k` is computed once, before starting: $1+3\cdot1000=3001$.

**A product becomes a sum.** `i` grows by $1$ at every turn, so `t` grows by $4$: in place of `t = i * 4` it is enough to write `t = t + 4`. The operations are still three per turn, and now they are all sums.

**The care needed.** If the loop could turn zero times and `w * h` were a division, taking it out would make it run when before it was skipped.
:::

The program applies only two passes to a stretch of code, known values and dead code, and checks the result on a hundred inputs.

```python Two passes in thirty lines
import operator

DOES = {"+": operator.add, "-": operator.sub, "*": operator.mul}
block = [
    ("hour", 60, "*", 60),
    ("a", "x", "*", "hour"),
    ("t", 7, "-", 7),
    ("b", "a", "+", "t"),
    ("trial", "a", "*", "a"),
    ("y", "b", "+", "t"),
]

def known(lines):
    value, out = {}, []
    for d, a, s, b in lines:
        a, b = value.get(a, a), value.get(b, b)
        if isinstance(a, int) and isinstance(b, int):
            value[d] = DOES[s](a, b)
        elif s == "+" and b == 0:
            value[d] = a
        out.append((d, a, s, b))
    return out, value

def alive(lines, needed):
    live, kept = set(needed), []
    for d, a, s, b in reversed(lines):
        if d in live:
            live = live - {d} | {a, b}
            kept.append((d, a, s, b))
    return kept[::-1]

def run(lines, x):
    v = {"x": x}
    for d, a, s, b in lines:
        v[d] = DOES[s](v.get(a, a), v.get(b, b))
    return v

step, value = known(block)
exits = value.get("y", "y")
short = alive(step, {exits})
print(len(block), "->", len(short))
for d, a, s, b in short:
    print(f"{d} = {a} {s} {b}")
print("y =", exits)
print(all(run(block, x)["y"] == run(short, x)[exits] for x in range(-50, 50)))
>>> uscita
6 -> 1
a = x * 3600
y = a
True
```

Of six lines one remains. `t` was zero, and knowing it made two sums useless; `trial` was of no use to anyone; `hour` was a number dressed up as a name. The final print is a test on a hundred cases, and the proof above holds for all of them.

## Common mistakes {#errori}

::: errore Superfluous manual optimisation
Writing `x + x` in place of `x * 2` makes the code less clear and the program identical. The things a compiler cannot do are others: choosing a better [algorithm](unit:costo-degli-algoritmi-1), or knowing that some data are already sorted.
:::

::: errore Measurement of an unused result
It is the loop of a billion additions. An honest measurement uses the result, for example by printing it, and starts from data the compiler cannot know in advance.
:::

::: errore Reuse of a changed expression
Two equal texts have the same value only if between one and the other the names have stayed still. If in between there is a call to an unknown function, the compiler must suppose that it has touched everything it can reach.
:::

## Exercises {#esercizi}

::: esercizio Liveness analysis [base]
Lines: `a = x + 1`, `b = a * x`, `c = a - 3`, `y = b + 2`. At the bottom `y` is needed. Compute the names live before every line and say which line can be removed.
>>> soluzione
**From the bottom.** After the last: $\{y\}$. Before `y = b + 2`: $\{b\}$. The line of `c` writes a name that is dead there: it is removed, and the live names stay $\{b\}$.
---
**The others.** Before `b = a * x`: $\{a,x\}$. Before `a = x + 1`: $\{x\}$, the only input.
:::

::: esercizio Code after five passes [base]
Simplify with the five passes: `k = 4 * 2`, `a = n * k`, `b = n * 8`, `d = a - b`, `y = d + n`, if afterwards only `y` is needed.
>>> soluzione
**The numbers.** `k` is $8$, so `a = n * 8`, and `b` repeats the same computation: `b = a`.
---
**The algebra.** `d = a - a` is $0$, `y = 0 + n` is `n`. The other lines are dead: `y = n` remains, without any operation.
:::

::: esercizio Dependence on the order of the passes [medio]
Lines: `a = b + 0`, `c = a * 1`, `y = c + c`. (a) If dead code is removed first, how many lines vanish? (b) Find an order in which a single line is left at the end. (c) Why do compilers repeat the same passes several times?
>>> soluzione
**(a)** None: `a` is read by `c`, `c` by `y`. They are all live.
---
**(b)** Algebra: `a = b`, `c = a`. Known values: `c = b`, `y = b + b`. Dead code: `y = b + b` remains.
---
**(c)** Every pass creates opportunities for the others: algebra created copies, the propagated copies created dead code. An order good for all programs is not known, and one repeats as long as it pays.
:::

::: esercizio Admissible transformations [medio]
May the compiler replace: (a) `x / 5 * 5` with `x`, for integers; (b) `f(3) + f(3)` with `2 * f(3)`; (c) `(a + 0.1) - a` with `0.1`? Answer with a counterexample, or with the condition needed.
>>> soluzione
**(a)** No: integer division throws away the remainder, and with $x=7$ we get $5$.
---
**(b)** Only if `f` is [pure](unit:oggetti-e-funzioni-3). If it prints, one line would be seen instead of two.
---
**(c)** No. With $a=10^{17}$ the sum is rounded to $a$, and the result is $0$. For the machine's numbers the brackets matter.
:::

::: esercizio Liveness in the presence of a loop [avanzato]
The loop is: `while i < n:` with inside `t = s + i`, `s = t`, `i = i + 1`; afterwards `s` is needed. (a) Why is a single pass from the bottom insufficient? (b) Compute the live names at the start of the loop by repeating until nothing changes. (c) Prove that the repetition always ends.
>>> soluzione
**(a)** After the last line of the body we go back to the condition: to know what is live at the bottom we need to know what is live at the top, which is computed later.
---
**(b)** We start with empty sets. At the top: what the condition reads, $\{i,n\}$, what is needed at the exit, $\{s\}$, and what is live at the start of the body. First round: at the bottom of the body the set is still empty; `i = i + 1` gives $\{i\}$, `s = t` gives $\{i,t\}$, `t = s + i` gives $\{i,s\}$. At the top $\{i,n,s\}$. Second round: at the bottom of the body $\{i,n,s\}$; going up $\{i,n,s\}$, $\{i,n,t\}$, $\{i,n,s\}$. At the top still $\{i,n,s\}$: finished.
---
**(c)** The formula for live names is increasing: larger sets after give larger sets before. Starting from the empty set, at every round every set can only grow or stay equal, and it contains at most all the names of the program. With $p$ points and $m$ names there is growth at most $p\,m$ times. $\square$
:::

## Did you get it? {#domande}

::: domanda Direction of liveness analysis
Why are live names computed from the bottom?
( ) Because this way fewer lines are run. | Here the text is read, without running anything.
( ) Because the last lines are more important. | They all count the same.
(x) Because they depend on who will read them later. | The information comes from the future of the program.
:::

::: domanda Observable effect of a print
Why did adding a print make the computing time reappear?
(x) Because the result has become live. | The compiler can no longer remove those who compute it.
( ) Because printing switches the improvements off. | They all stay on, and find less to do.
( ) Because printing is very slow. | A single line costs a few microseconds.
:::

::: domanda Condition for reusing an expression
`a = x * y` appears twice, and in between there is `y = y + 1`. Can the first result be reused?
( ) Yes, the text is identical. | What counts is the value, and `y` has changed.
(x) No: an input has been rewritten. | The same text now denotes another number.
( ) Yes, if `x` is zero. | The compiler would have to know it for every input.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An improvement is lawful if it preserves what is observed, for every input.
- Each pass looks for one thing only, and prepares the ground for the others.
- A name is live if someone will read it: live names are computed from the bottom, and whoever writes a dead name is removed.
- The perfect compiler is impossible, the good one repeats as long as it pays.
:::

**Before this lesson**: [Code generation](unit:compilatori-2), [Analysis of compiled code](unit:istruzioni-e-assembly-4).

**After this lesson**: [Register assignment and just-in-time translation](unit:compilatori-4); for quantum circuits, [Circuit optimisation and routing](unit:universalita-e-compilazione-3).

**Further reading**: F. E. Allen, *Control Flow Analysis*, 1970; K. D. Cooper, L. Torczon, *Engineering a Compiler*, 2022.
