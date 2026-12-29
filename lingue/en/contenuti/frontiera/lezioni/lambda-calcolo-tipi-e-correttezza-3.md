---
unit: lambda-calcolo-tipi-e-correttezza-3
titolo: Type systems
sottotitolo: A label on every piece of a program, deduced automatically, that stops the wrong plug from going in
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Stopped at three in the morning
A program has been checking a hotel's bookings for eleven months. One night it stops: in a branch never taken before, someone had added a guest's **name** to the number of nights. The mistake had been there since the first day, written in plain sight. To find it people had to wait for it to happen. Could it have been discovered **without running** the program?
:::

Knowing what a program **will do** is impossible in general, as [Rice's theorem](unit:indecidibilita-e-riduzioni-3) says. Knowing what **shape** its pieces have is much easier, and is enough to rule out a whole family of faults.

## The idea in words {#idea}

::: idea Plugs and sockets
Every function is a box with a socket for the input and a plug at the output, and every shape has a name: number, true or false, text. A box "number → true or false", such as "is it even?", accepts the output of "add one", which is "number → number". The other way round it will not fit. To notice this it is enough to look at the shapes, before switching on the current. The **type** is the name of the shape.
:::

The analogy has two limits.

- A socket has a shape decided in the factory. A function like $\lambda x.\,x$ adapts to **every** shape, provided input and output are the same: its type contains a letter, $a\to a$.
- A plug that fits can carry the wrong voltage. The type guarantees that the pieces fit together, and is silent on whether they do the right thing.

## The guided experiment {#esperimento}

::: previsione The shape of "twice"
$\lambda f\,x.\;f\,(f\,x)$ receives a function and applies it twice. What can be said of $f$, by looking only at the term?
( ) That it goes from numbers to numbers.
(x) That its output has the same shape as its input.
( ) Nothing, it depends on how it is used.
( ) That it is badly written: a function is applied only once.
>>> esito
What comes out of $f$ goes back into $f$: the two shapes are equal. The type is $(a\to a)\to a\to a$, where $a$ is any shape. The information was all in the term.
:::

::: laboratorio lambda
{"vista":"tipi","scelte":[{"nome":"twice","termine":"\\f x. f (f x)"},{"nome":"compose","termine":"\\f g x. f (g x)"},{"nome":"is the next one even?","termine":"\\x. even (succ x)"},{"nome":"applied to itself","termine":"\\x. x x"}],"passo":0}
---
Solve the equations one at a time. In the fourth case an impossible one appears: which? Then try writing a term with a mistake of shape.
:::

## The formalism {#formalismo}

**Types** are built from some base types, such as Num and Bool, and from the arrow: $A\to B$ is the type of the functions from $A$ to $B$. The arrow groups to the **right**: $A\to B\to C$ means $A\to(B\to C)$, the function that receives an $A$ and waits for a $B$.

::: definizione Typing rules
- **Variable.** $x$ has the type assigned to it.
- **Function.** If, assuming $x:A$, the body has type $B$, then $\lambda x.\,t:A\to B$.
- **Application.** If $t:A\to B$ and $u:A$, then $t\;u:B$.
:::

::: lettura Fitting two boxes together
{"w":432,"h":176,"items":[{"t":"poly","pts":[[56,20],[168,20],[168,66],[56,66]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[112,49],"s":"plus one","c":"ax","size":16},{"t":"poly","pts":[[258,20],[370,20],[370,66],[258,66]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[314,49],"s":"is it even?","c":"ax","size":16},{"t":"arrow","p":[6,43,54,43],"c":"muted","w":2.2},{"t":"text","p":[28,35],"s":"Num","c":"muted","size":13},{"t":"line","p":[170,43,208,43],"c":"force3","w":2.6,"parte":"a"},{"t":"arrow","p":[218,43,256,43],"c":"force3","w":2.6,"parte":"a"},{"t":"text","p":[188,35],"s":"Num","c":"force3","size":13,"parte":"a"},{"t":"text","p":[236,35],"s":"Num","c":"force3","size":13,"parte":"a"},{"t":"text","p":[213,72],"s":"=","c":"force3","size":20,"parte":"a"},{"t":"arrow","p":[372,43,424,43],"c":"force2","w":2.2,"parte":"b"},{"t":"text","p":[396,35],"s":"Bool","c":"force2","size":13,"parte":"b"},{"t":"poly","pts":[[56,108],[168,108],[168,154],[56,154]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[112,137],"s":"is it even?","c":"ax","size":16},{"t":"poly","pts":[[258,108],[370,108],[370,154],[258,154]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[314,137],"s":"plus one","c":"ax","size":16},{"t":"arrow","p":[6,131,54,131],"c":"muted","w":2.2},{"t":"text","p":[28,123],"s":"Num","c":"muted","size":13},{"t":"line","p":[170,131,208,131],"c":"force4","w":2.6},{"t":"arrow","p":[218,131,256,131],"c":"force4","w":2.6},{"t":"text","p":[188,123],"s":"Bool","c":"force4","size":13},{"t":"text","p":[236,123],"s":"Num","c":"force4","size":13},{"t":"text","p":[213,160],"s":"≠","c":"force4","size":20},{"t":"arrow","p":[372,131,424,131],"c":"muted","w":2.2},{"t":"text","p":[396,123],"s":"Num","c":"muted","size":13}]}
---
$$\frac{t:\parte{a}{A}\to\parte{b}{B}\qquad u:\parte{a}{A}}{t\;u:\parte{b}{B}}$$

[a] $A$ : the shape that $t$ accepts must be **the same** that $u$ offers
[b] $B$ : what comes out of the application
:::

To **deduce** a type we give an unknown to every piece, write an equation for every application, "what it accepts equals what it receives", and solve the system by substitution. If two different shapes must coincide, like Num and Bool, the term is rejected. The procedure is called **type inference**.

::: legge Properties of typed terms
- **It is preserved.** If $t:A$ and $t$ reduces to $t'$, then $t':A$.
- **It arrives.** A term with a type, reduced in any order, always reaches a normal form.
- **It is found.** An algorithm says whether a term has a type, and gives the most general one.
:::

The second promise has a price. If every term arrives, the [term $Y$](unit:lambda-calcolo-tipi-e-correttezza-2) has no type, and with it free recursion. Real languages add it as a separate ingredient, and give up the guarantee of arriving.

::: approfondimento A program is a proof
Read $A\to B$ as "if $A$ then $B$". The application rule becomes: from "if $A$ then $B$" and from $A$ we deduce $B$, the oldest reasoning in logic. The function rule is: to prove "if $A$ then $B$" assume $A$ and derive $B$. Haskell Curry noticed the likeness in the nineteen-thirties and William Howard completed it in $1969$. A type is a statement, and a program of that type is a proof of it. On this idea proof assistants are built, such as Coq (today Rocq) and Lean, in which verifying a theorem means checking a type. In $1978$ Robin Milner brought type deduction into languages in common use, with a slogan that has remained famous: well-typed programs "cannot go wrong".
:::

## The proofs {#dimostrazione}

**$\lambda x.\,x\;x$ has no type.** Let $A$ be the type of $x$. In the application $x\;x$ the first $x$ must have type $A\to B$. So $A=A\to B$. On the right there are more symbols than on the left, whatever $A$ is: equality is impossible. $\square$

**The type is preserved.** It is enough to look at one step, $(\lambda x.\,t)\;u\to t[x:=u]$. If the whole has type $B$, by the application rule $\lambda x.\,t:A\to B$ and $u:A$. By the function rule $t$ has type $B$ assuming $x:A$. In the deduction of that type, every time "$x$ has type $A$" is used we put in its place the deduction of "$u$ has type $A$". We obtain a correct deduction of $t[x:=u]:B$. $\square$

**Why it rules out faults.** A stuck term, such as $\text{succ}\;\text{true}$, has no type: it would need $\text{Bool}=\text{Num}$. If a program starts with a type, it keeps it at every step, so it never arrives at that point. $\square$

## Worked examples {#esempi}

::: esempio Deducing the type of S by hand
$S=\lambda x\,y\,z.\;x\;z\;(y\;z)$.

**The unknowns.** $z:a$. Then $y$ receives $z$: $y:a\to b$. Finally $x$ receives $z$ and then $y\;z:b$, so $x:a\to b\to c$.

**The type.** $S:(a\to b\to c)\to(a\to b)\to a\to c$.

**As a statement.** "If from $a$ it follows that $b$ implies $c$, and if from $a$ follows $b$, then from $a$ follows $c$". It is a law of logic, and $S$ is its proof.
:::

The program deduces types with the method of equations. The unknowns are numbers, the base types are texts, the arrows are pairs.

```python A small type deducer
from itertools import count

def look(t, known):
    while isinstance(t, int) and t in known:
        t = known[t]
    return t

def contains(t, v, known):
    t = look(t, known)
    return t == v or isinstance(t, tuple) and any(contains(s, v, known) for s in t)

def equate(s, t, known):
    s, t = look(s, known), look(t, known)
    if s == t:
        return
    if isinstance(s, int) or isinstance(t, int):
        v, other = (s, t) if isinstance(s, int) else (t, s)
        if contains(other, v, known):
            raise TypeError("a type inside itself")
        known[v] = other
    elif isinstance(s, tuple) and isinstance(t, tuple):
        equate(s[0], t[0], known)
        equate(s[1], t[1], known)
    else:
        raise TypeError("two different shapes")

def type_of(t, scope, fresh, known):
    """t is a name, ("λ", name, body) or (function, argument)."""
    if isinstance(t, str):
        return scope[t]
    if t[0] == "λ":
        a = next(fresh)
        return (a, type_of(t[2], scope | {t[1]: a}, fresh, known))
    f, b = type_of(t[0], scope, fresh, known), next(fresh)
    equate(f, (type_of(t[1], scope, fresh, known), b), known)
    return b

def write(t, known, letters):
    t = look(t, known)
    if isinstance(t, int):
        return letters.setdefault(t, "abcdefgh"[len(letters)])
    if isinstance(t, str):
        return t
    start, a = write(t[0], known, letters), write(t[1], known, letters)
    return f"({start}) -> {a}" if isinstance(look(t[0], known), tuple) else f"{start} -> {a}"

BUILT_IN = {"succ": ("Num", "Num"), "even": ("Num", "Bool"), "zero": "Num"}
tests = {
    "\\f x. f (f x)": ("λ", "f", ("λ", "x", ("f", ("f", "x")))),
    "\\x y z. x z (y z)": ("λ", "x", ("λ", "y", ("λ", "z", (("x", "z"), ("y", "z"))))),
    "\\x. even (succ x)": ("λ", "x", ("even", ("succ", "x"))),
    "succ (even zero)": ("succ", ("even", "zero")),
    "\\x. x x": ("λ", "x", ("x", "x")),
}
for name, t in tests.items():
    known = {}
    try:
        print(f"{name:20} : {write(type_of(t, BUILT_IN, count(), known), known, {})}")
    except TypeError as reason:
        print(f"{name:20} : rejected, {reason}")
>>> uscita
\f x. f (f x)        : (a -> a) -> a -> a
\x y z. x z (y z)    : (a -> b -> c) -> (a -> b) -> a -> c
\x. even (succ x)    : Num -> Bool
succ (even zero)     : rejected, two different shapes
\x. x x              : rejected, a type inside itself
```

The first three types are the most general possible: every concrete use is obtained by putting a shape in place of the letters. The last two terms are rejected for the two reasons that can occur, one shape different from another and a shape that should contain itself. In languages born without this check it is often added later: in Python people write annotations such as `def nights(arrival: int, departure: int) -> int`, and a separate program verifies them before running. The fault of three in the morning would have appeared on the screen on the first day.

## Common mistakes {#errori}

::: errore Believing that a well-typed program is correct
Addition and subtraction have the same type, $\text{Num}\to\text{Num}\to\text{Num}$. The type rules out impossible fits; to know that the result is the one wanted we need a [proof](unit:lambda-calcolo-tipi-e-correttezza-4), or at least some tests.
:::

::: errore Believing that a rejected program is always wrong
`(1 if True else "hello") + 2` would always give $3$, and is rejected all the same. The check looks at the shapes and ignores which branch is taken: by Rice's theorem, a check that accepts **all** the harmless programs is impossible.
:::

::: errore Grouping the arrows to the left
$A\to B\to C$ receives an $A$ and then a $B$. $(A\to B)\to C$ receives a **function**. The arrow groups to the right, application to the left, and so they agree.
:::

## Exercises {#esercizi}

::: esercizio Reading and assigning [base]
Find the most general type of: (a) $\lambda x\,y.\,x$; (b) $\lambda x\,y.\,y$; (c) $\lambda x.\,\text{succ}\,(\text{succ}\;x)$.
>>> soluzione
**(a)** $a\to b\to a$. **(b)** $a\to b\to b$.
---
**(c)** $\text{succ}$ accepts and returns numbers: $\text{Num}\to\text{Num}$.
:::

::: esercizio Accepting or rejecting [base]
Which have a type? (a) $\text{even}\,(\text{even}\;\text{zero})$; (b) $\lambda g.\,\text{succ}\,(g\;\text{true})$; (c) $\lambda x.\;x\;(x\;\text{zero})$.
>>> soluzione
**(a)** Rejected: the inner part is a Bool, and outside a Num is needed.
---
**(b)** Accepted. $g$ receives a Bool and must give a Num: $(\text{Bool}\to\text{Num})\to\text{Num}$.
---
**(c)** Accepted. $x:\text{Num}\to a$, and the result goes back into $x$, so $a=\text{Num}$: $(\text{Num}\to\text{Num})\to\text{Num}$.
:::

::: esercizio Composing [medio]
Deduce the type of $\lambda f\,g\,x.\,f\,(g\,x)$ by writing the equations. Which law of logic does it express?
>>> soluzione
**The equations.** With $x:a$: $g:a\to b$, because it receives $x$. $f$ receives $g\,x:b$, so $f:b\to c$.
---
**The type.** $(b\to c)\to(a\to b)\to a\to c$.
---
**The logic.** If $b$ implies $c$ and $a$ implies $b$, then $a$ implies $c$: the chain of implications.
:::

::: esercizio A statement without a program [medio]
Write a term of type $a\to(a\to b)\to b$. Then explain why no term has type $a\to b$ with arbitrary $a$ and $b$.
>>> soluzione
**The term.** $\lambda x\,f.\;f\;x$.
---
**The logical reading.** $a\to b$ would say "any statement implies any other", which is false. A term of that type would prove it.
---
**The practical reading.** We receive something of unknown shape and must produce an entirely different shape, with no ingredients: nothing in the term can have type $b$. Endless recursion, instead, would allow it: this is why it is forbidden in systems for proving theorems.
:::

::: esercizio Counting the programs of a type [avanzato]
Prove that the normal forms of type $a\to a\to a$, with $a$ arbitrary and no free variables, are exactly two. And those of type $(a\to a)\to a\to a$?
>>> soluzione
**The shape.** A normal form of type $a\to a\to a$ starts with two lambdas, $\lambda x\,y.\,t$, with $t:a$. (One that stops at one lambda is completed: $\lambda x.\,s=\lambda x\,y.\,s\,y$.)
---
**The body.** $t$ is in normal form, has type $a$ and can use only $x:a$ and $y:a$. A lambda would have an arrow in its type; an application would have at its head a variable with an arrow, and there are none. There remains $x$ or $y$: TRUE and FALSE.
---
**The second type.** Now there is $f:a\to a$. The body is $x$, or $f$ applied to another body: $x,\;f\,x,\;f(f\,x),\dots$ They are the Church numerals. The type, on its own, lists its inhabitants. $\square$
:::

## Did you get it? {#domande}

::: domanda What has been checked
A language with types accepts your program. What is guaranteed?
( ) That the result is the one you wanted. | An addition in place of a subtraction passes the check.
(x) That no function will ever receive an argument of the wrong shape. | It is the family of faults ruled out by types.
( ) That the program is fast. | The type is silent about the steps.
:::

::: domanda The impossible equation
Why is $\lambda x.\,x\;x$ rejected?
( ) Because it uses $x$ twice. | $\lambda x.\,\text{add}\;x\;x$ uses it twice and is fine.
(x) Because $x$ should have a type that contains itself. | $A=A\to B$ has no solution.
( ) Because when reduced it runs forever. | It is already in normal form; it runs when applied to itself.
:::

::: domanda Types and statements
In the logical reading of types, what corresponds to a program of type $A\to B$?
(x) A proof that from $A$ follows $B$. | It turns every proof of $A$ into a proof of $B$.
( ) The statement "$A$ is true". | The program waits for $A$ and does not provide it.
( ) A counterexample to $B$. | It produces $B$, so it supports it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A type describes the shape of what goes in and of what comes out, and is checked without running.
- The most general type is deduced automatically, by solving equations.
- A term with a type keeps it as it reduces, and always gets to the end.
- A type can be read as a statement, and a program as its proof.
:::

**Before this lesson**: [Substitution, reduction, normal form](unit:lambda-calcolo-tipi-e-correttezza-2), [Connectives and quantifiers](unit:logica-2).

**After this lesson**: [Weakest precondition and formal verification](unit:lambda-calcolo-tipi-e-correttezza-4).

**Further reading**: B. C. Pierce, *Types and Programming Languages*, 2002; P. Wadler, *Propositions as Types*, 2015.
