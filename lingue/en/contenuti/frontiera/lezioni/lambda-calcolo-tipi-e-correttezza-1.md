---
unit: lambda-calcolo-tipi-e-correttezza-1
titolo: Terms and Church numerals
sottotitolo: A language without numbers, without loops and without "if", where numbers, loops and "if" can be built all the same
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Minimal language of functions alone
Take a programming language and start removing things. Away with loops, which are made with [recursive functions](unit:ricorsione-1). Away with lists, away with true and false values, away even with numbers. A single thing remains: **functions** that receive a function and return another. With this alone, can we still compute $2+1$? And everything else?
:::

The answer is yes. The language is called the **lambda calculus**, it dates from $1936$ like the [Turing machine](unit:macchine-di-turing-1), and it computes exactly the same things.

## The idea in words {#idea}

::: idea Three is a habit
What is three? Three steps, three knocks on the door, three spoons of sugar. What they have in common is a way of doing: "take an action and repeat it three times". If the world contains only actions, three can **be** that way of doing: a machine that receives an action and returns the action repeated three times. So four is "do it once more after doing it three times", and two plus one is "repeat twice, then once".
:::

In the same way **true** and **false** become two ways of choosing: faced with two possibilities, true takes the first, false the second.

The analogy has two limits.

- A knock on the door is a fact in the world. Here "repeating" only means applying a function to the previous result, with nothing else happening.
- Counting this way is very slow: a thousand is a chain of a thousand applications. The lambda calculus is for **understanding** what a computation is, and real languages take its ideas with numbers made of bits.

## The guided experiment {#esperimento}

We write $\lambda x.\,t$ for the function that receives $x$ and returns $t$, and $f\;a$ for the function $f$ applied to $a$. $\text{TRUE}=\lambda a.\lambda b.\,a$ chooses the first, $\text{FALSE}=\lambda a.\lambda b.\,b$ the second.

::: previsione Negation as a term
$\text{NOT}=\lambda p.\;p\;\text{FALSE}\;\text{TRUE}$. What does $\text{NOT}\;\text{TRUE}$ become?
(x) FALSE.
( ) TRUE.
( ) An error, because TRUE is a function and NOT wants a value.
( ) It stays as it is.
>>> esito
TRUE takes the place of $p$ and is faced with two possibilities, FALSE and TRUE: it chooses the first. Negation is an "if" in which the two answers are swapped. Values and functions are the same thing here, so an error from telling them apart is impossible.
:::

::: laboratorio lambda
{"vista":"riduci","scelte":[{"nome":"two plus one","termine":"PLUS 2 1"},{"nome":"two times three","termine":"TIMES 2 3"},{"nome":"true and false","termine":"AND TRUE FALSE"},{"nome":"two, at work","termine":"2 s z"}],"strategia":"fuori","passo":0}
---
At every step a function swallows its argument. Try writing a term yourself, for example $\text{PLUS}\;1\;(\text{TIMES}\;2\;2)$ with the words of the laboratory: which number comes out?
:::

In the fourth case two receives $s$ and $z$ and produces $s\,(s\,z)$. If $s$ were "climb a step" and $z$ "the ground floor", the result would be the second step. Two knows nothing about steps: it has only the habit of doing a thing twice, and lends it to anyone.

## The formalism {#formalismo}

::: definizione Terms
A **term** is a variable $x$; or a **function** $\lambda x.\,t$, with $t$ a term; or an **application** $t\;u$ of one term to another.
:::

Application groups to the left, $f\;a\;b=(f\;a)\;b$, and a function extends to the right as far as it can. A function of two arguments is a function which, having received the first, returns another that waits for the second: $\lambda x.\lambda y.\,t$, also written $\lambda x\,y.\,t$.

::: definizione Reduction
A function applied to an argument is **reduced** by substituting the argument for the name, wherever the name appears in the body:

$$(\lambda x.\,t)\;u\;\longrightarrow\;t[x:=u].$$
:::

::: lettura A substitution, seen as a tree
{"w":430,"h":192,"items":[{"t":"line","p":[107.2,39.4,93.1,60.6],"c":"force","w":1.8,"parte":"x"},{"t":"line","p":[84.3,90.0,84.3,106.0],"c":"muted","w":1.8},{"t":"line","p":[75.5,135.4,61.5,156.6],"c":"force","w":1.8,"parte":"x"},{"t":"circle","p":[52.7,170,15],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[52.7,175.6],"s":"x","c":"force","size":16,"parte":"x"},{"t":"line","p":[93.1,135.4,107.2,156.6],"c":"force","w":1.8,"parte":"x"},{"t":"circle","p":[116.0,170,15],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[116.0,175.6],"s":"x","c":"force","size":16,"parte":"x"},{"t":"circle","p":[84.3,122,15],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[84.3,127.6],"s":"·","c":"ax","size":16},{"t":"circle","p":[84.3,74,15],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[84.3,79.6],"s":"λx","c":"force","size":16,"parte":"x"},{"t":"line","p":[128.8,35.7,166.6,64.3],"c":"force2","w":1.8,"parte":"a"},{"t":"circle","p":[179.3,74,15],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[179.3,79.6],"s":"A","c":"force2","size":16,"parte":"a"},{"t":"circle","p":[116.0,26,15],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[116.0,31.6],"s":"·","c":"ax","size":16},{"t":"arrow","p":[222,74,276,74],"c":"muted","w":2.6},{"t":"line","p":[348.5,64.1,336.0,87.9],"c":"force2","w":1.8,"parte":"a"},{"t":"circle","p":[328.5,102,15],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[328.5,107.6],"s":"A","c":"force2","size":16,"parte":"a"},{"t":"line","p":[363.5,64.1,376.0,87.9],"c":"force2","w":1.8,"parte":"a"},{"t":"circle","p":[383.5,102,15],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[383.5,107.6],"s":"A","c":"force2","size":16,"parte":"a"},{"t":"circle","p":[356.0,50,15],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[356.0,55.6],"s":"·","c":"ax","size":16}]}
---
$$(\lambda \parte{x}{x}.\;\parte{x}{x}\;\parte{x}{x})\;\parte{a}{A}\;\longrightarrow\;\parte{a}{A}\;\parte{a}{A}$$

[x] $x$ : the placeholder, which appears twice in the body
[a] $A$ : the argument, which is copied into every place left by $x$
:::

It is the **only** rule of computation. Everything else is names for useful terms.

::: definizione Church numerals
The number $n$ is the function that applies $n$ times:

$$0=\lambda f\,x.\,x,\qquad1=\lambda f\,x.\,f\,x,\qquad2=\lambda f\,x.\,f\,(f\,x),\qquad n=\lambda f\,x.\,f^{\,n}(x).$$
:::

The first argument, $f$, is the action; the second, $x$, is the starting point. Zero ignores the action and returns the starting point untouched. The successor of $n$ does what $n$ does, and then acts once more. To add, we start from the point the other number has reached.

::: legge Arithmetic operations
$$\text{SUCC}=\lambda n\,f\,x.\,f\,(n\,f\,x),\qquad\text{PLUS}=\lambda m\,n\,f\,x.\,m\,f\,(n\,f\,x),\qquad\text{TIMES}=\lambda m\,n\,f.\,m\,(n\,f).$$
:::

**Why it computes everything.** To imitate a Turing machine four ingredients are needed. The state and the symbols are choices among a few possibilities, like TRUE and FALSE. The tape is a pair: the part to the left of the head and the part to the right, each made of pairs inside pairs. The table is a cascade of "if". The fourth ingredient is repeating as long as needed, without knowing how many times, and it is given by a surprising term that we shall meet in the [next lesson](unit:lambda-calcolo-tipi-e-correttezza-2).

::: approfondimento Alonzo Church and functional programming
Alonzo Church invented the lambda calculus in Princeton in the nineteen-thirties, to give logic a foundation, and in $1936$ he used it to show that some questions have no algorithm, a few months before Turing. Turing then proved that the two definitions of "computable" coincide. At the end of the nineteen-fifties John McCarthy took its notation for the language Lisp. Today nameless functions are almost everywhere: in Python they are written `lambda x: x + 1`, and since the end of $2020$ the most widespread spreadsheet too has a `LAMBDA` function, with which a cell can define a new function and even call itself.
:::

## The proofs {#dimostrazione}

Let $\bar n$ be the term of the number $n$. By definition $\bar n\;f\;y$ reduces to $f^{\,n}(y)$, for any $f$ and $y$: in two steps the names $f$ and $x$ receive their values.

**The successor.** $\text{SUCC}\;\bar n\longrightarrow\lambda f\,x.\,f\,(\bar n\,f\,x)\longrightarrow\lambda f\,x.\,f\,(f^{\,n}(x))=\lambda f\,x.\,f^{\,n+1}(x)$. $\square$

**The sum.** $\text{PLUS}\;\bar m\;\bar n\longrightarrow\lambda f\,x.\,\bar m\,f\,(\bar n\,f\,x)$ $\longrightarrow\lambda f\,x.\,f^{\,m}(f^{\,n}(x))=\lambda f\,x.\,f^{\,m+n}(x)$. $\square$

**The product.** $\bar n\,f$ is the function "repeat $f$ for $n$ times": $\bar n\,f\,y\longrightarrow f^{\,n}(y)$. Repeating it $m$ times takes $y$ to $f^{\,n}(f^{\,n}(\cdots f^{\,n}(y)))$, with $m$ groups, that is $f^{\,mn}(y)$. $\square$

## Worked examples {#esempi}

::: esempio Product of Church numerals
**The start.** $\text{TIMES}\;2\;3\longrightarrow\lambda f.\,2\,(3\,f)$ in two steps.

**Two at work.** $2\,g\longrightarrow\lambda x.\,g\,(g\,x)$, with $g=3\,f$, "repeat $f$ three times".

**The end.** Three times and then another three: $\lambda f\,x.\,f(f(f(f(f(f\,x)))))$, six. The laboratory gets there in seven reductions.
:::

::: esempio Conditional and zero test
**The definition.** "If $p$ then $a$ else $b$" is simply $p\;a\;b$: the condition itself does the choosing.

**"And".** $\text{AND}=\lambda p\,q.\;p\;q\;\text{FALSE}$: if $p$ is true the answer is $q$, otherwise false.

**Is it zero?** $\text{ISZERO}=\lambda n.\;n\;(\lambda z.\,\text{FALSE})\;\text{TRUE}$. Zero repetitions leave TRUE; one or more turn it into FALSE.

**A check step by step.** Let $k=\lambda z.\,\text{FALSE}$. Then $\text{ISZERO}\;2\longrightarrow2\;k\;\text{TRUE}$, which in two steps becomes $k\,(k\;\text{TRUE})$. The outermost $k$ throws its argument away, whatever it is, and answers FALSE. With zero in place of two we have $0\;k\;\text{TRUE}\longrightarrow\text{TRUE}$, because zero ignores the action and returns the starting point.
:::

::: esempio Lists encoded as functions
**The idea.** As a number repeats an action, a list $[a,b,c]$ can be the function that combines its elements, from the last to the first:

$$[a,b,c]=\lambda k\,v.\;k\;a\;(k\;b\;(k\;c\;v)).$$

**The sum.** With $k=\text{PLUS}$ and $v=0$ we obtain $a+(b+(c+0))$. A list of numbers adds itself up, as soon as it is told **how** to combine and where to start.

**The length.** With $k=\lambda e\,n.\,\text{SUCC}\;n$ every element is ignored and adds one: $3$ comes out.

**In real languages.** It is the operation that many languages call `fold` or `reduce`, and calculations on thousands of machines together are often organised this way.
:::

Python has nameless functions, so it can run the lambda calculus as it is. The only concession is the line that translates a Church numeral into a number to print.

```python Arithmetic with functions alone
TRUE = lambda a: lambda b: a
FALSE = lambda a: lambda b: b
ZERO = lambda f: lambda x: x
SUCC = lambda n: lambda f: lambda x: f(n(f)(x))
PLUS = lambda m: lambda n: lambda f: lambda x: m(f)(n(f)(x))
TIMES = lambda m: lambda n: lambda f: m(n(f))
POWER = lambda m: lambda n: n(m)
PAIR = lambda a: lambda b: lambda s: s(a)(b)
ISZERO = lambda n: n(lambda z: FALSE)(TRUE)
# From (a, b) to (b, b+1), n times starting from (0, 0): the first stays one behind.
STEP = lambda c: PAIR(c(FALSE))(SUCC(c(FALSE)))
PRED = lambda n: n(STEP)(PAIR(ZERO)(ZERO))(TRUE)

number = lambda n: n(lambda k: k + 1)(0)
one = SUCC(ZERO)
two = SUCC(one)
three = PLUS(two)(one)
print("2 + 3 =", number(PLUS(two)(three)))
print("2 * 3 =", number(TIMES(two)(three)))
print("2 ^ 3 =", number(POWER(two)(three)), "  3 ^ 2 =", number(POWER(three)(two)))
print("3 - 1 =", number(PRED(three)), "  0 - 1 =", number(PRED(ZERO)))
print("zero is zero:", ISZERO(ZERO)("yes")("no"), "  three is zero:", ISZERO(three)("yes")("no"))
>>> uscita
2 + 3 = 5
2 * 3 = 6
2 ^ 3 = 8   3 ^ 2 = 9
3 - 1 = 2   0 - 1 = 0
zero is zero: yes   three is zero: no
```

Taking one away is much harder than adding it, because a repetition already made cannot be undone. The trick of the pairs came to Stephen Kleene, a student of Church's, while he was at the dentist's, as he himself told.

## Common mistakes {#errori}

::: errore Application associated to the right
$f\;x\;y$ means $(f\;x)\;y$: first $f$ receives $x$, then the result receives $y$. The term $f\;(x\;y)$ is another one, and there $x$ is applied to $y$.
:::

::: errore Omitted parentheses around an abstraction
$\lambda x.\,x\;y$ is a function whose body is $x\;y$. $(\lambda x.\,x)\;y$ is an application, and reduces to $y$.
:::

::: errore Coincidence of zero and false
$\lambda f\,x.\,x$ and $\lambda a\,b.\,b$ are the same term with other names. In the pure lambda calculus the meaning lies in the use made of it. To prevent a number and a truth value from being added we need [types](unit:lambda-calcolo-tipi-e-correttezza-3).
:::

## Exercises {#esercizi}

::: esercizio Manual reductions [base]
Reduce to the end: (a) $(\lambda x.\,x\;x)\;(\lambda y.\,y)$; (b) $(\lambda x\,y.\,y\;x)\;a\;b$; (c) $\text{FALSE}\;a\;b$.
>>> soluzione
**(a)** $(\lambda y.\,y)\;(\lambda y.\,y)\longrightarrow\lambda y.\,y$.
---
**(b)** $(\lambda y.\,y\;a)\;b\longrightarrow b\;a$.
---
**(c)** $(\lambda a\,b.\,b)\;a\;b\longrightarrow b$.
:::

::: esercizio Disjunction as a term [base]
Write $\text{OR}$ using only $p$, $q$ and TRUE, and check the four cases.
>>> soluzione
**The term.** $\text{OR}=\lambda p\,q.\;p\;\text{TRUE}\;q$: if $p$ is true the answer is true, otherwise it is $q$.
---
**The cases.** With $p$ true we get TRUE, whatever $q$ is. With $p$ false we get $q$, that is TRUE or FALSE. It is the table of "or".
:::

::: esercizio Application of one numeral to another [medio]
What number is $2\;3$, two applied to three? And in general $\bar n\;\bar m$?
>>> soluzione
**The calculation.** $2\;3\longrightarrow\lambda x.\,3\,(3\,x)$. Applied to $f$: $3\,(3\,f)$, that is "repeat three times the action of repeating $f$ three times": nine.
---
**In general.** $\bar n\;\bar m$ applies $n$ times "multiply by $m$": it is $m^n$. This is why $\text{POWER}=\lambda m\,n.\,n\;m$.
:::

::: esercizio Projections of a pair [medio]
$\text{PAIR}=\lambda a\,b\,s.\;s\;a\;b$. Find two terms FIRST and SECOND such that $\text{FIRST}\;(\text{PAIR}\;a\;b)\longrightarrow a$ and the same for the second.
>>> soluzione
**The idea.** $\text{PAIR}\;a\;b\longrightarrow\lambda s.\;s\;a\;b$ waits for someone to choose. Those who can choose are TRUE and FALSE.
---
**The terms.** $\text{FIRST}=\lambda p.\;p\;\text{TRUE}$ and $\text{SECOND}=\lambda p.\;p\;\text{FALSE}$.
---
**The check.** $(\lambda s.\,s\;a\;b)\;\text{TRUE}\longrightarrow\text{TRUE}\;a\;b\longrightarrow a$.
:::

::: esercizio Predecessor function [avanzato]
Let $\Phi$ be the function that takes the pair $(a,b)$ to $(b,b+1)$. Prove that $\Phi^{\,n}(0,0)=(n-1,n)$ for $n\ge1$, and derive the predecessor from it. What happens for $n=0$? How is $m$ subtracted?
>>> soluzione
**By induction.** $\Phi(0,0)=(0,1)$. If $\Phi^{\,n}(0,0)=(n-1,n)$, then $\Phi^{\,n+1}(0,0)=\Phi(n-1,n)=(n,n+1)$.
---
**The predecessor.** The number $\bar n$ knows how to repeat: $\text{PRED}=\lambda n.\;\text{FIRST}\,(n\;\Phi\;(\text{PAIR}\;0\;0))$.
---
**The edges.** With $n=0$ there remains $(0,0)$ and the predecessor is $0$. Subtraction is repetition: $\lambda n\,m.\;m\;\text{PRED}\;n$, which stops at zero when $m>n$. $\square$
:::

## Did you get it? {#domande}

::: domanda Church numeral as iteration
In the lambda calculus the term $3$ is
( ) a special symbol of the language. | The language has only variables, functions and applications.
( ) a list of three elements. | Lists have to be built, and here they are absent.
(x) a function that applies three times what it receives. | $\lambda f\,x.\,f(f(f\,x))$.
:::

::: domanda Reduction step
What does $(\lambda x.\,x\;(x\;b))\;a$ reduce to in one step?
(x) $a\;(a\;b)$ | The argument takes the place of every $x$.
( ) $a\;a\;b$ | Without brackets it means $(a\;a)\;b$, a different term.
( ) $a\;(x\;b)$ | Every $x$ of the body must be replaced, in one go.
:::

::: domanda Partial application
$\text{PLUS}\;2$, with only one argument, is
(x) the function that adds two. | It waits for the second number and then adds.
( ) the number two. | It still waits for a number: it is a function from numbers to numbers.
( ) an error, because one is missing. | Every function receives one argument at a time.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The lambda calculus has variables, functions and applications, and a single rule: substitute the argument for the name.
- A number is the action of repeating; true and false are two ways of choosing.
- A function of several arguments receives them one at a time.
- It computes everything that a Turing machine computes.
:::

**Before this lesson**: [Decidability and recognisability](unit:macchine-di-turing-2), [Recursive definition of a function](unit:ricorsione-1).

**After this lesson**: [Substitution, reduction, normal form](unit:lambda-calcolo-tipi-e-correttezza-2).

**Further reading**: A. Church, *An Unsolvable Problem of Elementary Number Theory*, 1936; H. Barendregt, *The Lambda Calculus: Its Syntax and Semantics*, 1984.
