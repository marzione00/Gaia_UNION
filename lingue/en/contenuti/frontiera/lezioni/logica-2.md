---
unit: logica-2
titolo: Connectives and quantifiers
sottotitolo: The words "and", "or", "if", "for all", "there exists", with a single meaning each
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Formalisation of a regulation
The rules say: "The gate opens if the badge is valid and it is not night or the porter is there". It is night, the porter is at his post, your badge has expired. Does the gate open?
:::

It depends on where the brackets go, and the rules do not say. With (badge **and** day) **or** porter the gate opens. With badge **and** (day **or** porter) it stays closed. A person resolves the ambiguity with common sense; a program opens or closes according to what is written. We need a language in which every sentence has a single meaning, and in which two sentences can be compared by a calculation.

## The idea in words {#idea}

::: idea Sentences as two-valued machines
A compound sentence is a machine: it receives the values of its parts, true or false, and returns its own. To know it completely it is enough to list what it does in every case, and the cases are few. When the sentence speaks of many objects together two other words are needed, "for all" and "there exists", and the order in which they appear changes the meaning.
:::

A block of flats has a hundred doors. "For every door there is a key that opens it" describes a bunch of a hundred keys. "There is a key that opens every door" describes the master key. The words are the same, the order is swapped, and the second situation is worth much more.

The analogy has two limits.

- In everyday language "there is a key for every door" can mean either thing, and the tone shows which. In logic only the written order counts.
- A block of flats has a finite number of doors, and the sentence is checked by trying them. On the integers the check is infinite, and the same sentence must be proved.

## The guided experiment {#esperimento}

::: previsione Negation of a universal statement
The professor says: "All the students passed the exam". Which sentence is true exactly when his is false?
( ) No student passed the exam.
(x) At least one student did not pass the exam.
( ) Almost all passed the exam.
( ) Some students passed the exam.
>>> esito
To refute "all" one exception is enough. "None" is too much: if half the class passes, both sentences are false. To negate means to describe all the worlds in which the sentence falls, including those halfway.
:::

::: laboratorio relazioni
{"vista":"quantificatori","scelte":[{"nome":"one key each","righe":["100","010","001"],"x":["door 1","door 2","door 3"],"y":["key a","key b","key c"]},{"nome":"the master key","righe":["110","011","010"],"x":["door 1","door 2","door 3"],"y":["key a","key b","key c"]},{"nome":"a locked door","righe":["110","000","011"],"x":["door 1","door 2","door 3"],"y":["key a","key b","key c"]}]}
---
A lit box means: that key opens that door. Start from the first example and switch boxes on or off. Can you make $\exists y\,\forall x$ true and $\forall x\,\exists y$ false? And the other way round?
:::

The other way round is found at once, with a different key for every door. The first request is impossible: a master key opens every door, so every door has at least one key. From $\exists y\,\forall x$ follows $\forall x\,\exists y$, and the way back is closed. In the table the difference is visible at a glance: in the first case there is a full **column**, in the second every **row** has at least one lit box.

## The formalism {#formalismo}

Connectives are defined by a table, one row for each combination of values.

| $p$ | $q$ | $\lnot p$ | $p\land q$ | $p\lor q$ | $p\oplus q$ | $p\to q$ | $p\leftrightarrow q$ |
|---|---|---|---|---|---|---|---|
| T | T | F | T | T | F | T | T |
| T | F | F | F | T | T | F | F |
| F | T | T | F | T | T | T | F |
| F | F | T | F | F | F | T | T |

They are read "not", "and", "or", "either one or the other", "if… then", "if and only if". In $p\lor q$ both parts may hold; $p\oplus q$ excludes it. The implication is true when $p$ is false, whatever $q$ is: a conditional promise is kept if the condition is missing. To save brackets we agree that $\lnot$ binds most tightly, then $\land$ and $\lor$, finally the arrows; between $\land$ and $\lor$ the brackets are always written.

::: definizione Tautology, contradiction, equivalence
A formula true in every row is a **tautology**, one false in every row is a **contradiction**. Two formulas with the same column are **equivalent**, written $\varphi\equiv\psi$: in any sentence one can take the place of the other.
:::

::: legge Standard equivalences
$\lnot(p\land q)\equiv\lnot p\lor\lnot q$ and $\lnot(p\lor q)\equiv\lnot p\land\lnot q$ (De Morgan's laws). $p\to q\equiv\lnot p\lor q$ and $\lnot(p\to q)\equiv p\land\lnot q$. $p\land(q\lor r)\equiv(p\land q)\lor(p\land r)$, and the same with $\land$ and $\lor$ swapped.
:::

A sentence like "$x$ is even" becomes true or false once we say who $x$ is. It is called a **predicate**, and written $P(x)$. The quantifier $\forall x\,P(x)$ asserts $P$ of every element, $\exists x\,P(x)$ of at least one.

::: legge Negation of quantifiers
$\lnot\,\forall x\,P(x)\equiv\exists x\,\lnot P(x)$ and $\lnot\,\exists x\,P(x)\equiv\forall x\,\lnot P(x)$. With several quantifiers the negation passes through them one at a time, swapping them.
:::

::: lettura Rows and columns
{"w":420,"h":208,"items":[{"t":"text","p":[122,20],"s":"∀x ∃y","c":"force","size":18,"parte":"r"},{"t":"text","p":[38,79],"s":"x₁","c":"muted","size":15},{"t":"text","p":[71,47],"s":"y₁","c":"muted","size":15},{"t":"poly","pts":[[54,56],[88,56],[88,90],[54,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[88,56],[122,56],[122,90],[88,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[122,56],[156,56],[156,90],[122,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[156,56],[190,56],[190,90],[156,90]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[38,113],"s":"x₂","c":"muted","size":15},{"t":"text","p":[105,47],"s":"y₂","c":"muted","size":15},{"t":"poly","pts":[[54,90],[88,90],[88,124],[54,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[88,90],[122,90],[122,124],[88,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[122,90],[156,90],[156,124],[122,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[156,90],[190,90],[190,124],[156,124]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[38,147],"s":"x₃","c":"muted","size":15},{"t":"text","p":[139,47],"s":"y₃","c":"muted","size":15},{"t":"poly","pts":[[54,124],[88,124],[88,158],[54,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[88,124],[122,124],[122,158],[88,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[122,124],[156,124],[156,158],[122,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[156,124],[190,124],[190,158],[156,158]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[38,181],"s":"x₄","c":"muted","size":15},{"t":"text","p":[173,47],"s":"y₄","c":"muted","size":15},{"t":"poly","pts":[[54,158],[88,158],[88,192],[54,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[88,158],[122,158],[122,192],[88,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[122,158],[156,158],[156,192],[122,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[156,158],[190,158],[190,192],[156,192]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[93,61,24,24],"c":"force","parte":"r"},{"t":"rect","p":[161,95,24,24],"c":"force","parte":"r"},{"t":"rect","p":[59,129,24,24],"c":"force","parte":"r"},{"t":"rect","p":[93,163,24,24],"c":"force","parte":"r"},{"t":"text","p":[326,20],"s":"∃y ∀x","c":"force2","size":18,"parte":"c"},{"t":"text","p":[242,79],"s":"x₁","c":"muted","size":15},{"t":"text","p":[275,47],"s":"y₁","c":"muted","size":15},{"t":"poly","pts":[[258,56],[292,56],[292,90],[258,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[292,56],[326,56],[326,90],[292,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[326,56],[360,56],[360,90],[326,90]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[360,56],[394,56],[394,90],[360,90]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[242,113],"s":"x₂","c":"muted","size":15},{"t":"text","p":[309,47],"s":"y₂","c":"muted","size":15},{"t":"poly","pts":[[258,90],[292,90],[292,124],[258,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[292,90],[326,90],[326,124],[292,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[326,90],[360,90],[360,124],[326,124]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[360,90],[394,90],[394,124],[360,124]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[242,147],"s":"x₃","c":"muted","size":15},{"t":"text","p":[343,47],"s":"y₃","c":"muted","size":15},{"t":"poly","pts":[[258,124],[292,124],[292,158],[258,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[292,124],[326,124],[326,158],[292,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[326,124],[360,124],[360,158],[326,158]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[360,124],[394,124],[394,158],[360,158]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[242,181],"s":"x₄","c":"muted","size":15},{"t":"text","p":[377,47],"s":"y₄","c":"muted","size":15},{"t":"poly","pts":[[258,158],[292,158],[292,192],[258,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[292,158],[326,158],[326,192],[292,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[326,158],[360,158],[360,192],[326,192]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[360,158],[394,158],[394,192],[360,192]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[331,61,24,24],"c":"force2","parte":"c"},{"t":"rect","p":[331,95,24,24],"c":"force2","parte":"c"},{"t":"rect","p":[331,129,24,24],"c":"force2","parte":"c"},{"t":"rect","p":[331,163,24,24],"c":"force2","parte":"c"},{"t":"poly","pts":[[323,53],[363,53],[363,195],[323,195]],"close":true,"c":"force2","w":2.6,"parte":"c"}]}
---
$$\parte{r}{\forall x\,\exists y}\;R(x,y)\qquad\qquad\parte{c}{\exists y\,\forall x}\;R(x,y)$$

[r] $\forall x\,\exists y$ : every row has a filled box, even in different columns
[c] $\exists y\,\forall x$ : one and the same column is filled from top to bottom
:::

Laboratory and tables have a cost worth knowing. With $n$ letters the rows are $2^n$: eight with three letters, more than a million with twenty. The possible columns are $2^{2^n}$, that is sixteen with two letters. All sixteen are built using only $\lnot$ and $\land$, because $p\lor q\equiv\lnot(\lnot p\land\lnot q)$. Even a single connective is enough, $\lnot(p\land q)$, and this is why an entire processor can be built with a single type of gate.

::: approfondimento Vacuous truth
"All my helicopters are red". Does someone who has no helicopters tell the truth? In logic, yes. The sentence $\forall x\,\big(H(x)\to R(x)\big)$ is refuted by showing a helicopter of another colour, and showing one is impossible. The same holds for its twin "all my helicopters are blue", and the two together are consistent: they only assert that there are zero helicopters. The convention looks like a quibble and instead saves exceptions everywhere. The program that checks whether all the elements of a list are positive answers yes when faced with the empty list, and so a list split into two parts, one of which is empty, gives the same result as the whole list. Python does exactly this: `all([])` is `True`, `any([])` is `False`.
:::

## The proofs {#dimostrazione}

**De Morgan, without a table.** $\lnot(p\land q)$ is true when it is false that both hold, that is when at least one is missing: $p$ is false or $q$ is false, $\lnot p\lor\lnot q$. Every step holds in both directions. $\square$

**The negation of quantifiers.** On a finite set $\forall x\,P(x)$ is $P(a_1)\land P(a_2)\land\dots$, and the rule is De Morgan repeated. In general, $\forall x\,P(x)$ is false when some element makes $P$ fail, and this is $\exists x\,\lnot P(x)$. $\square$

**From $\exists y\,\forall x$ to $\forall x\,\exists y$.** Let $y_0$ be the element that works for everyone. Given any $x$, choose $y_0$ for it: $R(x,y_0)$ holds. Hence for every $x$ there exists a $y$. The opposite direction fails on the relation $x=y$ between two distinct elements: each has its own, and none works for both. $\square$

## Worked examples {#esempi}

::: esempio Simplification of a condition
In a program we read: `if not (age < 18 or not enrolled)`. Rewrite it without the outer negation.

**The pieces.** $p$: age below $18$; $q$: enrolled. The condition is $\lnot(p\lor\lnot q)$.

**De Morgan.** $\lnot p\land\lnot\lnot q\equiv\lnot p\land q$.

**The result.** `if age >= 18 and enrolled`: of age and enrolled. The same machine, written legibly.
:::

::: esempio Negation of the definition of limit
$a_n\to L$ means $\forall\varepsilon>0\;\exists N\;\forall n>N\;\;|a_n-L|<\varepsilon$. What does it mean that $L$ is not the limit?

**The negation passes through.** $\exists\varepsilon>0\;\forall N\;\exists n>N\;\;|a_n-L|\ge\varepsilon$.

**In words.** There is a tolerance that the sequence violates again and again, however far we go.

**A case.** For $(-1)^n$ and $L=1$: with $\varepsilon=1$ every odd $n$ is at distance $2$, and there are odd numbers beyond every $N$.
:::

::: esempio Order of the quantifiers over the naturals
On the natural numbers, are $\forall x\,\exists y\;(y>x)$ and $\exists y\,\forall x\;(y>x)$ true or false?

**The first.** True: given $x$ take $y=x+1$. The witness changes with $x$.

**The second.** False: it asks for a number greater than all, including itself.

**The signal.** When $y$ is written with a formula in which $x$ appears, the right order is $\forall x\,\exists y$.
:::

The program compares pairs of formulas on all rows, then reads two tables with `all` and `any`, Python's quantifiers.

```python Equivalences and quantifiers
from itertools import product

pairs = [
    ("not (p and q)", "not p or not q"),
    ("not (p or q)", "not p or not q"),
    ("p and (q or r)", "(p and q) or (p and r)"),
]
for f, g in pairs:
    different = [v for v in product([True, False], repeat=3)
               if eval(f, {}, dict(zip("pqr", v))) != eval(g, {}, dict(zip("pqr", v)))]
    print(f"{f:16} {g:24} {'equivalent' if not different else f'different rows: {len(different)}'}")

for R in ([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[1, 1, 0], [0, 1, 1], [0, 1, 0]]):
    print("for all x exists y:", all(any(row) for row in R),
          "| exists y for all x:", any(all(row[y] for row in R) for y in range(3)))
>>> uscita
not (p and q)    not p or not q           equivalent
not (p or q)     not p or not q           different rows: 4
p and (q or r)   (p and q) or (p and r)   equivalent
for all x exists y: True | exists y for all x: False
for all x exists y: True | exists y for all x: True
```

The second pair is the most common mistake: when negating an "or" we forget to turn it into an "and". The rows counted are eight because the letter $r$ is there too.

## Common mistakes {#errori}

::: errore Negation limited to the quantifier
The negation of "every book has a mistake" is "there is a book without mistakes". "Every book is without mistakes" is another claim, much stronger.
:::

::: errore Disjunction read as exclusive
"Discount for those under $18$ or students" also applies to the sixteen-year-old student. The alternative that excludes has a symbol of its own, $\oplus$, and must be declared.
:::

::: errore Exchange of different quantifiers
"For every illness there is a cure" and "there is a cure for every illness" are hard to tell apart in speech. In the formula they are $\forall m\,\exists c$ and $\exists c\,\forall m$, and the second promises the universal medicine.
:::

## Exercises {#esercizi}

::: esercizio Two readings of an ambiguous sentence [base]
With $b$ valid badge, $n$ night, $c$ porter, write the two readings of the rules and find a row in which they differ, different from the one in the problem.
>>> soluzione
**The readings.** $(b\land\lnot n)\lor c$ and $b\land(\lnot n\lor c)$.
---
**When they differ.** If $c$ is true the first is true, the second equals $b$: they differ with $b$ false. If $c$ is false they coincide.
---
**The row.** By day, porter present, expired badge: $b$ false, $n$ false, $c$ true.
:::

::: esercizio Negation of compound propositions [base]
Negate: "it is raining and it is cold"; "if I study I pass the exam"; "there is a flight every day of the week"; "there is an even prime number".
>>> soluzione
**The first two.** "It is dry or it is not cold", that is $\lnot p\lor\lnot q$. "I study and I do not pass the exam", that is $p\land\lnot q$.
---
**The others.** "There is a day without flights". "All prime numbers are odd", which is false because of $2$.
:::

::: esercizio Recognition of tautologies [medio]
Which are tautologies? $p\lor\lnot p$; $(p\to q)\lor(q\to p)$; $(p\to q)\to(q\to p)$; $\big((p\to q)\land p\big)\to q$.
>>> soluzione
**The first and the fourth.** Tautologies: the excluded middle and *modus ponens* written in a single formula.
---
**The second.** A tautology, and a surprising one. $p\to q$ is false only with $p$ true and $q$ false, and in that row $q\to p$ is true. The arrow speaks of truth values, and the link between contents is foreign to it.
---
**The third.** False with $p$ false and $q$ true: it is the step from a sentence to its converse.
:::

::: esercizio Translation with two quantifiers [medio]
Let $A(x,y)$ be "$x$ admires $y$". Write: "someone is admired by everyone"; "everyone admires someone"; "someone admires no one". Then negate the first.
>>> soluzione
**The first two.** $\exists y\,\forall x\,A(x,y)$ and $\forall x\,\exists y\,A(x,y)$: a full column, rows never empty.
---
**The third.** $\exists x\,\forall y\,\lnot A(x,y)$: a completely empty row. It is the negation of the second.
---
**The negation of the first.** $\forall y\,\exists x\,\lnot A(x,y)$: every person has at least someone who does not admire them.
:::

::: esercizio Completeness of the Sheffer stroke [avanzato]
Set $p\mid q\equiv\lnot(p\land q)$. Write $\lnot p$, $p\land q$ and $p\lor q$ using only $\mid$.
>>> soluzione
**Negation.** $p\mid p\equiv\lnot(p\land p)\equiv\lnot p$.
---
**Conjunction.** Negate $p\mid q$: $(p\mid q)\mid(p\mid q)$.
---
**Disjunction.** By De Morgan $p\lor q\equiv\lnot(\lnot p\land\lnot q)\equiv\lnot p\mid\lnot q\equiv(p\mid p)\mid(q\mid q)$.
---
**The scope.** Every table is obtained from $\lnot$, $\land$, $\lor$, hence from $\mid$ alone.
:::

## Did you get it? {#domande}

::: domanda Negation of a quantified sentence
"Every user has a password at least twelve characters long." The negation is:
( ) Every user has a password shorter than twelve characters. | Too much: to refute "every" one case is enough.
(x) There is a user with a password shorter than twelve characters. | The quantifier is swapped and the property negated.
( ) There is a user with a password of at least twelve characters. | The quantifier has changed, the property has stayed as it was.
:::

::: domanda Truth values of implication
"If the train is late, the ticket is refunded." The train arrives on time and the ticket is not refunded. The sentence is:
( ) False. | It would be with a delay and no refund.
(x) True. | With the premise false the promise is kept.
( ) Neither true nor false. | Every proposition has one of the two values, and the table says which.
:::

::: domanda Quantifiers over the real numbers
On the real numbers, which sentence is true?
( ) $\exists y\,\forall x\;(x+y=0)$ | It would take a single opposite for all numbers.
(x) $\forall x\,\exists y\;(x+y=0)$ | Every number has its own opposite, $y=-x$.
( ) $\forall x\,\forall y\;(x+y=0)$ | With $x=y=1$ the sum is $2$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A connective is its table; two formulas with the same column are interchangeable.
- De Morgan: under negation, "and" becomes "or" and "or" becomes "and".
- $p\to q\equiv\lnot p\lor q$, and its negation is $p\land\lnot q$.
- Under negation, $\forall$ becomes $\exists$ and vice versa. The same $y$ for all is more than a $y$ for each.
:::

**Before this lesson**: [Conditional statements and logical consequence](unit:logica-1).

**After this lesson**: [Proof techniques](unit:logica-3); the definition of limit is in [Limit of a sequence](unit:successioni-e-serie-numeriche-2).

**Further reading**: D. Velleman, *How to Prove It*, chapters 1 and 2; H. Enderton, *A Mathematical Introduction to Logic*, chapter 1.
