---
unit: lambda-calcolo-tipi-e-correttezza-2
titolo: Substitution, reduction, normal form
sottotitolo: Names that clash, orders that finish and orders that run forever, and a term that calls itself
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Variable capture
The term is $(\lambda x.\lambda y.\,x)\;y$: a function that remembers the first argument and ignores the second. The first student replaces $x$ with $y$ and writes $\lambda y.\,y$. The second first renames the inner variable, and obtains $\lambda z.\,y$. Applied to $a$, the first term gives $a$ and the second gives $y$. There was only one rule. Who made the mistake?
:::

The first did. The $y$ of the argument was one person, and the inner $y$ another with the same name. By putting them in the same room he mixed them up.

## The idea in words {#idea}

::: idea Two Marcos in the same class
In a class there is already a Marco, and everybody says "Marco brings the ball" meaning him. Another Marco arrives. If nobody intervenes, the sentence changes meaning, without a word having changed. The solution is trivial: one of the two becomes "Marco B.", and all the sentences that spoke of him are updated. The name of someone who belongs **to the room** can be changed freely, provided it is done everywhere.
:::

The analogy has two limits.

- A person exists outside the class too. A bound variable is only a placeholder: when it is renamed the term stays the same.
- In a class attention is enough. A program must do it always, on its own, at every substitution.

## The guided experiment {#esperimento}

::: previsione Reduction order and termination
$\Omega=(\lambda x.\,x\;x)\,(\lambda x.\,x\;x)$ reduces to itself, forever. What happens to $(\lambda x\,y.\,x)\;a\;\Omega$?
( ) It runs forever, whatever we do.
( ) It gives $a$, whatever we do.
(x) It gives $a$ if we start from outside, it runs forever if we start from the arguments.
( ) It gives $\Omega$.
>>> esito
The function throws away its second argument. By reducing **it** first, $\Omega$ disappears without ever being touched. By reducing the argument first, we wait for the end of something that never ends.
:::

::: laboratorio lambda
{"vista":"riduci","scelte":[{"nome":"an argument that spins","termine":"K a OMEGA","strategia":"dentro"},{"nome":"an argument used twice","termine":"(\\x. x x) (I b)","strategia":"fuori"},{"nome":"two equal names","termine":"(\\x y. x y) y a","strategia":"fuori"},{"nome":"a term that calls itself","termine":"Y F","strategia":"fuori"}],"passo":0}
---
Change "what is reduced" in the first two cases and count the steps. In the second, which order works less, and why? In the third look for the prime mark: who put it there?
:::

## The formalism {#formalismo}

In $\lambda x.\,t$ the $x$ is **bound**: it belongs to that function. A variable that belongs to no $\lambda$ containing it is **free**.

::: definizione Equivalence under renaming
Changing the name of a bound variable, in all its occurrences and with a new name, gives the **same** term: $\lambda x.\,x=\lambda y.\,y$.
:::

It happens elsewhere too. $\int_0^1x\,dx$ and $\int_0^1t\,dt$ are the same number, and in $\sum_{k=1}^nk^2$ the $k$ can be called whatever we like.

::: definizione Correct substitution
$t[x:=u]$ puts $u$ in place of the **free** $x$ of $t$. If a $\lambda y$ of $t$ risks capturing a free $y$ of $u$, that $y$ is renamed first.
:::

::: lettura Every variable points to its lambda
{"w":384,"h":168,"items":[{"t":"text","p":[52,96],"s":"λx.","c":"force","size":26,"parte":"x"},{"t":"text","p":[122,96],"s":"λy.","c":"force2","size":26,"parte":"y"},{"t":"text","p":[212,96],"s":"y","c":"force2","size":26,"parte":"y"},{"t":"text","p":[272,96],"s":"x","c":"force","size":26,"parte":"x"},{"t":"text","p":[332,96],"s":"z","c":"force4","size":26,"parte":"l"},{"t":"poly","pts":[[212.0,72.0],[211.6,67.6],[210.5,63.2],[208.6,59.0],[206.0,55.0],[202.7,51.3],[198.8,48.0],[194.4,45.0],[189.5,42.6],[184.2,40.6],[178.6,39.2],[172.9,38.3],[167.0,38.0],[161.1,38.3],[155.4,39.2],[149.8,40.6],[144.5,42.6],[139.6,45.0],[135.2,48.0],[131.3,51.3],[128.0,55.0],[125.4,59.0],[123.5,63.2]],"c":"force2","w":2.4,"parte":"y"},{"t":"arrow","p":[123.5,63.2,122,76],"c":"force2","w":2.4,"parte":"y"},{"t":"poly","pts":[[272.0,72.0],[271.1,63.6],[268.3,55.4],[263.6,47.5],[257.3,40.0],[249.3,33.0],[239.8,26.7],[229.0,21.2],[217.0,16.6],[204.1,12.9],[190.5,10.2],[176.4,8.5],[162.0,8.0],[147.6,8.5],[133.5,10.2],[119.9,12.9],[107.0,16.6],[95.0,21.2],[84.2,26.7],[74.7,33.0],[66.7,40.0],[60.4,47.5],[55.7,55.4]],"c":"force","w":2.4,"parte":"x"},{"t":"arrow","p":[55.7,55.4,52,76],"c":"force","w":2.4,"parte":"x"},{"t":"text","p":[332,52],"s":"free","c":"force4","size":14,"parte":"l"},{"t":"text","p":[52,150],"s":"λ","c":"force","size":26,"parte":"x"},{"t":"text","p":[122,150],"s":"λ","c":"force2","size":26,"parte":"y"},{"t":"text","p":[212,150],"s":"1","c":"force2","size":26,"parte":"y"},{"t":"text","p":[272,150],"s":"2","c":"force","size":26,"parte":"x"},{"t":"text","p":[332,150],"s":"z","c":"force4","size":26,"parte":"l"},{"t":"line","p":[20,116,364,116],"c":"muted","w":1.2}]}
---
$$\lambda \parte{x}{x}.\;\lambda \parte{y}{y}.\;\parte{y}{y}\;\parte{x}{x}\;\parte{l}{z}\qquad\longleftrightarrow\qquad\lambda\;\lambda\;\parte{y}{1}\;\parte{x}{2}\;\parte{l}{z}$$

[x] $x$ : bound to the first lambda; from where it stands it must climb two
[y] $y$ : bound to the second, the nearest
[l] $z$ : free: its meaning comes from outside
:::

On the right is the same term written **without names**: every variable says how many lambdas to climb. Many compilers work this way, and two terms equal up to names become identical.

::: definizione Normal form
A term is in **normal form** if no reduction is possible. It is the "result" of the computation.
:::

::: legge Uniqueness of the normal form and strategy
- If from a term we reach two normal forms, they are the same term.
- If a normal form exists, it is found by always reducing the **outermost and leftmost** function.
:::

The order therefore changes the **time**, and sometimes decides whether we arrive. The result, when there is one, is unique.

::: legge Fixed-point combinator
Let $Y=\lambda f.\,(\lambda x.\,f\,(x\;x))\,(\lambda x.\,f\,(x\;x))$. For every $F$, the terms $Y\,F$ and $F\,(Y\,F)$ reduce to a common term. A term such as $Y$ is called a **fixed-point combinator**.
:::

It is recursion, without giving the function a name. $F$ is a "step" that receives itself already finished, for example $F=\lambda g\,n.\;\text{if }n=0\text{ then }1\text{ else }n\cdot g(n-1)$, and $Y\,F$ is the factorial.

::: approfondimento Lazy and strict evaluation
Most languages compute the arguments **before** calling the function: every argument is computed only once, even if it is used ten times. The language Haskell does the opposite, with a clever trick. It postpones every computation until it is needed, and if it has already been done reuses it. So it can contain infinite lists: `take 5 [1..]` takes five numbers from an endless list. The same happens on a small scale almost everywhere. In `if x != 0 and 10 / x > 1` the division is left waiting, and with $x=0$ nobody ever computes it.
:::

## The proofs {#dimostrazione}

**$Y\,F$ calls itself.** Let $W=\lambda x.\,F\,(x\;x)$. Then

$$Y\,F\longrightarrow W\,W=(\lambda x.\,F\,(x\;x))\,W\longrightarrow F\,(W\,W).$$

On the other hand $F\,(Y\,F)\longrightarrow F\,(W\,W)$, reducing inside. The two terms meet. $\square$

**Only one normal form, the idea.** Church and Rosser proved in $1936$ the **diamond** property: if from $t$ we reach $u$ by one road and $v$ by another, there is a $w$ reachable both from $u$ and from $v$. If $u$ and $v$ are in normal form, from there we no longer move: $w$ is equal to both, hence $u=v$. For the diamond we consider **parallel** reductions, which contract in one go all the marked functions: two choices of marks always complete each other. $\square$

**Knowing whether we arrive is impossible.** The lambda calculus imitates every Turing machine: a term can be built that reaches a normal form exactly when the machine halts. An algorithm recognising the terms with a normal form would decide [halting](unit:indecidibilita-e-riduzioni-2). $\square$

## Worked examples {#esempi}

::: esempio Reduction steps in two orders
**The term.** $(\lambda x.\,x\;x)\,(I\;b)$, with $I=\lambda x.\,x$.

**From outside.** $(I\;b)\,(I\;b)\to b\,(I\;b)\to b\;b$: three steps. The argument was copied before being computed, and the work is double.

**From the arguments.** $(\lambda x.\,x\;x)\;b\to b\;b$: two steps.

**The moral.** From outside we always arrive, if it is possible to arrive. From the arguments we often go faster, with the risk of not arriving.
:::

::: esempio Macros and capture in C
**The macro.** In C a rewriting rule can be defined to swap two variables: `#define SWAP(a, b) { int t = a; a = b; b = t; }`. The compiler copies the text in place of the call, substituting $a$ and $b$.

**The fault.** With the variables `x` and `y` it works. With `t` and `y` it becomes `{ int t = t; t = y; y = t; }`: the caller's `t` has been captured by that of the macro, and the swap fails in silence.

**The remedy.** A **function** in place of the macro, because functions substitute values and keep names apart. Some languages have "hygienic" macros, which rename on their own.
:::

The program reduces terms written without names, where capture is impossible. Variables are numbers, functions are pairs, applications are triples.

```python Reducing without names
def shift(t, d, k=1):
    """Adds d to the variables that go out of k lambdas."""
    if isinstance(t, int):
        return t + d if t >= k else t
    if len(t) == 2:
        return ("λ", shift(t[1], d, k + 1))
    return ("@", shift(t[1], d, k), shift(t[2], d, k))

def put(t, u, k=1):
    """Puts u in place of variable k."""
    if isinstance(t, int):
        return shift(u, k - 1) if t == k else t - (t > k)
    if len(t) == 2:
        return ("λ", put(t[1], u, k + 1))
    return ("@", put(t[1], u, k), put(t[2], u, k))

def step(t, from_outside):
    """The term after one reduction, or None if it is in normal form."""
    if isinstance(t, int):
        return None
    if len(t) == 2:
        body = step(t[1], from_outside)
        return body and ("λ", body)
    _, f, a = t
    ready = isinstance(f, tuple) and len(f) == 2
    if ready and from_outside:
        return put(f[1], a)
    if (g := step(f, from_outside)) is not None:
        return ("@", g, a)
    if (b := step(a, from_outside)) is not None:
        return ("@", f, b)
    return put(f[1], a) if ready else None

def count(t, from_outside, limit=1000):
    for n in range(limit):
        after = step(t, from_outside)
        if after is None:
            return n
        t = after
    return "over 1000"

def number(n):
    body = 1
    for _ in range(n):
        body = ("@", 2, body)
    return ("λ", ("λ", body))

I, K, A, B = ("λ", 1), ("λ", ("λ", 2)), 8, 9  # A and B are free variables
TWICE = ("λ", ("@", 1, 1))
OMEGA = ("@", TWICE, TWICE)
terms = {
    "K a OMEGA": ("@", ("@", K, A), OMEGA),
    "(\\x. x x) (I b)": ("@", TWICE, ("@", I, B)),
    "K a (I (I b))": ("@", ("@", K, A), ("@", I, ("@", I, B))),
    "2 2 2": ("@", ("@", number(2), number(2)), number(2)),
}
print(f"{'term':18}{'from outside':>14}{'from the arguments':>20}")
for name, t in terms.items():
    print(f"{name:18}{count(t, True):>14}{count(t, False):>20}")
>>> uscita
term                from outside  from the arguments
K a OMEGA                      2           over 1000
(\x. x x) (I b)                3                   2
K a (I (I b))                  2                   4
2 2 2                         42                  16
```

In the first row only one order gets to the end. In the third the one that starts from outside wins, because it throws away an argument before computing it. In the last, which equals $16$, starting from outside copies several times the same work still to be done, and the steps almost triple. Neither of the two orders is best in every case.

## Common mistakes {#errori}

::: errore Substitution without renaming
If a $\lambda y$ stands above the place where a term with a free $y$ is put, that $y$ changes owner. Renaming the bound variable first is always allowed, and is enough.
:::

::: errore Substitution of bound variables
In $(\lambda x.\,x\;(\lambda x.\,x))\;a$ the inner $x$ belongs to the second lambda. The result is $a\;(\lambda x.\,x)$, with the inner function untouched.
:::

::: errore Reduction believed always shortening
If the name appears many times, the term **grows**. $(\lambda x.\,x\;x\;x)\,(\lambda x.\,x\;x\;x)$ gets longer at every step, forever.
:::

## Exercises {#esercizi}

::: esercizio Free and bound variables [base]
In $\lambda x.\;x\;y\;(\lambda y.\;y\;x\;z)$ which variables are free? Write the term without names, leaving the name to the free ones.
>>> soluzione
**Free.** The first $y$, which is outside the $\lambda y$, and $z$.
---
**Without names.** $\lambda.\;1\;y\;(\lambda.\;1\;2\;z)$: inside the second lambda $x$ is two levels up.
:::

::: esercizio Renaming of bound variables [base]
Reduce correctly $(\lambda x\,y.\;x\;y)\;y$ and then $(\lambda x\,y.\;x\;y)\;y\;a$.
>>> soluzione
**The new name.** $\lambda x\,y.\;x\;y=\lambda x\,w.\;x\;w$. Then the first gives $\lambda w.\;y\;w$.
---
**With $a$.** $(\lambda w.\;y\;w)\;a\longrightarrow y\;a$. Without renaming, $a\;a$ would have come out.
:::

::: esercizio Normal form of a fixed point [medio]
Can $Y\,F$ have a normal form? Compute $Y\,(\lambda g.\,a)$ reducing from outside. What happens starting from the arguments?
>>> soluzione
**From outside.** With $F=\lambda g.\,a$: $Y\,F\to W\,W\to F\,(W\,W)\to a$. In three steps.
---
**From the arguments.** Before applying $F$ we would want to compute $W\,W$, which produces another $F\,(W\,W)$, and so on forever. This is why languages that compute arguments first need a version of $Y$ that postpones.
:::

::: esercizio Factorial by the $Y$ combinator [medio]
With $F=\lambda g\,n.\;\text{if }n=0\text{ then }1\text{ else }n\cdot g(n-1)$ compute $Y\,F\;2$, using $Y\,F=F\,(Y\,F)$ and doing the sums with ordinary numbers.
>>> soluzione
**First round.** $Y\,F\;2=F\,(Y\,F)\;2=2\cdot(Y\,F\;1)$.
---
**Second and third.** $Y\,F\;1=1\cdot(Y\,F\;0)$ and $Y\,F\;0=1$, because the condition chooses the first branch and the second stays put.
---
**The result.** $2\cdot1\cdot1=2$. Every call has taken a fresh copy of $F$.
:::

::: esercizio Fixed-point theorem [avanzato]
Prove that for every $F$ there is a term $X$ such that $F\,X$ and $X$ reduce to a common term. Apply it to SUCC: which number would be equal to its own successor? How is this explained?
>>> soluzione
**The existence.** $X=Y\,F$, by the law.
---
**With SUCC.** $X=Y\,\text{SUCC}$ reduces to $\text{SUCC}\,(W\,W)$, then to $\text{SUCC}\,(\text{SUCC}\,(W\,W))$, without stopping.
---
**The explanation.** $X$ is a term that no reduction takes to a Church numeral. Numerals are some terms among many, and a computation that runs forever is no numeral. The contradiction vanishes, and leaves the mark of a system in which everything can be applied to everything. $\square$
:::

## Did you get it? {#domande}

::: domanda Confluence
Reducing the same term in two different orders, one student arrives at $a$ and another at $b$, two different variables, both in normal form. What do we conclude?
(x) That at least one of the two has got a substitution wrong. | The theorem of Church and Rosser rules out two different results.
( ) That the term runs forever. | Both have stopped.
( ) That the term has two results. | The normal form, if it exists, is unique.
:::

::: domanda Normalising strategy
You want to be certain of finding the normal form, if it exists. What do you reduce at each step?
( ) Any one, since the result is the same. | It is the same when we get there, and some orders fail.
( ) The arguments, before passing them. | An argument that spins forever would block everything.
(x) The outermost function, the leftmost one. | It is the order guaranteed by the theorem.
:::

::: domanda Function of the $Y$ combinator
What does the term $Y$ make it possible to do?
(x) To define recursive functions in a language in which no function has a name. | $Y\,F$ supplies $F$ with a copy of itself.
( ) To avoid clashes between names. | For that we rename bound variables.
( ) To reduce faster. | It adds steps, and sometimes adds them without end.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A bound variable is a placeholder: it can always be renamed, and sometimes must be.
- The normal form, if it exists, is unique, and reducing from outside we find it.
- Some terms run forever, and recognising them all is impossible.
- $Y$ builds recursion out of nothing.
:::

**Before this lesson**: [Terms and Church numerals](unit:lambda-calcolo-tipi-e-correttezza-1).

**After this lesson**: [Type systems](unit:lambda-calcolo-tipi-e-correttezza-3).

**Further reading**: A. Church, J. B. Rosser, *Some Properties of Conversion*, 1936; B. C. Pierce, *Types and Programming Languages*, 2002.
