---
unit: grammatiche-e-analizzatori-1
titolo: Context-free grammars
sottotitolo: A few lines are enough to describe infinitely many nested words, the ones a finite automaton lets slip
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Nested structures
A list can contain numbers, and it can contain other lists: `[1,[2,3],[[4]]]`. A web page has elements inside elements. A sentence can host another: "the book **that the friend who lives here lent me** is finished". How deep can we go? As deep as we like. A [finite automaton](unit:automi-3) already gets lost with $a^nb^n$, because it would have to count. And yet whoever designs a programming language must say precisely, in a few lines, which texts are well formed. How do we describe an infinite set of nested words?
:::

The answer is the same as that of [recursion](unit:ricorsione-1): a rule that calls itself.

## The idea in words {#idea}

::: idea A recipe with other recipes inside
In a recipe book grandmother's cake asks for "a portion of custard", and custard is another recipe, a few pages further on. Every line says what a name can be replaced with: custard with milk, eggs and sugar. We go on replacing until only ingredients to buy are left on the sheet. A **grammar** is a recipe book of this kind, in which a recipe can also ask for a portion of itself.
:::

The names to replace are the **variables**, the ingredients are the **terminal** symbols, those that stay written in the word.

The analogy has two limits.

- A recipe that asks for itself seems endless. Here it works because every name has at least one alternative that does not repeat it, and sooner or later we choose it.
- In the kitchen ingredients get mixed. In a word the **order** matters: what is born from a name takes exactly the place of that name.

## The guided experiment {#esperimento}

Let us take a single name, $S$, and two rules: $S\to(\,S\,)\,S$ or $S\to\varepsilon$, the empty word.

::: previsione Number of balanced parenthesis words
Starting from $S$ and applying the two rules as many times as you like, how many different words of **six** parentheses can you obtain?
( ) Only one, `((()))`.
( ) Three.
(x) Five.
( ) Sixty-four, all the rows of six parentheses.
>>> esito
They are `((()))`, `(()())`, `(())()`, `()(())`, `()()()`. Every time we use the first rule an open parenthesis and its companion, further to the right, are born together: a row such as `())(` is out of reach. Among the $2^6=64$ rows of six parentheses, only five are balanced.
:::

::: laboratorio grammatiche
{"vista":"deriva","scelte":[{"nome":"balanced parentheses","regole":["S -> ( S ) S | ε"],"meta":"(())()"},{"nome":"as many a as b","regole":["S -> a S b | ε"],"meta":"aaabbb"},{"nome":"words that also read backwards","regole":["S -> a S a | b S b | a | b | ε"],"meta":"abbba"},{"nome":"lists inside lists","regole":["L -> [ ] | [ E ]","E -> V | V , E","V -> n | L"],"meta":"[n,[n]]"}]}
---
Obtain the requested word by choosing one rule at a time. Then start again and expand the symbols in another order, tapping them: does the final tree change?
:::

The final tree stays the same. The order of the replacements is a choice of the writer, while the tree tells what was born from what.

## The formalism {#formalismo}

::: definizione Context-free grammar
It is a quadruple $G=(V,\Sigma,R,S)$: a finite set $V$ of **variables**, an alphabet $\Sigma$ of **terminals**, a finite set $R$ of **rules** $A\to\alpha$, with $A\in V$ and $\alpha$ any row of variables and terminals, and a starting variable $S$.
:::

"Context-free" means that to the left of the arrow there is a **single** variable: $A$ can be replaced wherever it appears, without looking at what surrounds it.

::: definizione Derivation and language
If $A\to\alpha$ is a rule, from $uAv$ we pass to $u\alpha v$, and we write $uAv\Rightarrow u\alpha v$. With $\Rightarrow^*$ we denote zero or more steps. The **language** of $G$ is the set of the words of terminals only that are derived from $S$: $L(G)=\{w\in\Sigma^*: S\Rightarrow^* w\}$.
:::

::: lettura One derivation step
{"w":470,"h":146,"items":[{"t":"line","p":[80.4,39.5,47.4,66.5],"c":"force","w":1.8,"parte":"u"},{"t":"circle","p":[35.8,76,14],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"u"},{"t":"text","p":[35.8,81.6],"s":"(","c":"force","size":16,"parte":"u"},{"t":"line","p":[86.3,43.9,78.9,62.1],"c":"force2","w":1.8,"parte":"a"},{"t":"circle","p":[73.2,76,14],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[73.2,81.6],"s":"S","c":"force2","size":16,"parte":"a"},{"t":"line","p":[97.7,43.9,105.1,62.1],"c":"force4","w":1.8,"parte":"v"},{"t":"circle","p":[110.8,76,14],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"v"},{"t":"text","p":[110.8,81.6],"s":")","c":"force4","size":16,"parte":"v"},{"t":"line","p":[103.6,39.5,136.6,66.5],"c":"force4","w":1.8,"parte":"v"},{"t":"circle","p":[148.2,76,14],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"v"},{"t":"text","p":[148.2,81.6],"s":"S","c":"force4","size":16,"parte":"v"},{"t":"circle","p":[92.0,30,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[92.0,35.6],"s":"S","c":"ax","size":16},{"t":"arrow","p":[180,60,222,60],"c":"muted","w":2.4},{"t":"line","p":[326.4,36.3,255.0,69.7],"c":"force","w":1.8,"parte":"u"},{"t":"circle","p":[241.4,76,14],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"u"},{"t":"text","p":[241.4,81.6],"s":"(","c":"force","size":16,"parte":"u"},{"t":"line","p":[335.0,44.1,328.6,61.9],"c":"force2","w":1.8,"parte":"a"},{"t":"line","p":[312.6,86.2,285.3,111.8],"c":"force3","w":1.8,"parte":"r"},{"t":"circle","p":[274.3,122,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"r"},{"t":"text","p":[274.3,127.6],"s":"(","c":"force3","size":16,"parte":"r"},{"t":"line","p":[318.5,90.1,312.2,107.9],"c":"force3","w":1.8,"parte":"r"},{"t":"circle","p":[307.1,122,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"r"},{"t":"text","p":[307.1,127.6],"s":"S","c":"force3","size":16,"parte":"r"},{"t":"line","p":[328.6,90.1,335.0,107.9],"c":"force3","w":1.8,"parte":"r"},{"t":"circle","p":[340.0,122,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"r"},{"t":"text","p":[340.0,127.6],"s":")","c":"force3","size":16,"parte":"r"},{"t":"line","p":[334.5,86.2,361.9,111.8],"c":"force3","w":1.8,"parte":"r"},{"t":"circle","p":[372.9,122,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"r"},{"t":"text","p":[372.9,127.6],"s":"S","c":"force3","size":16,"parte":"r"},{"t":"circle","p":[323.6,76,14],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[323.6,81.6],"s":"S","c":"force2","size":16,"parte":"a"},{"t":"line","p":[352.3,38.6,393.4,67.4],"c":"force4","w":1.8,"parte":"v"},{"t":"circle","p":[405.7,76,14],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"v"},{"t":"text","p":[405.7,81.6],"s":")","c":"force4","size":16,"parte":"v"},{"t":"line","p":[353.6,36.3,425.0,69.7],"c":"force4","w":1.8,"parte":"v"},{"t":"circle","p":[438.6,76,14],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"v"},{"t":"text","p":[438.6,81.6],"s":"S","c":"force4","size":16,"parte":"v"},{"t":"circle","p":[340.0,30,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[340.0,35.6],"s":"S","c":"ax","size":16}]}
---
$$\parte{u}{(}\;\parte{a}{S}\;\parte{v}{)\,S}\;\Rightarrow\;\parte{u}{(}\;\parte{r}{(\,S\,)\,S}\;\parte{v}{)\,S}$$

[u] $u=(\,$ : what comes before stays still
[a] $A=S$ : the chosen variable
[r] $\alpha=(S)S$ : the right side of the rule, which takes its place
[v] $v=\,)\,S$ : what comes after stays still
:::

The **parse tree** has the starting variable at the top; below every variable, in order, the symbols of the rule used. The leaves, read from the left, give the word.

| Language | Rules |
|---|---|
| $\{a^nb^n:n\ge0\}$ | $S\to aSb\mid\varepsilon$ |
| balanced parentheses | $S\to(S)S\mid\varepsilon$ |
| palindromes of $a$ and $b$ | $S\to aSa\mid bSb\mid a\mid b\mid\varepsilon$ |
| words ending with $01$ | $S\to0S\mid1S\mid01$ |

::: legge Relation to the regular languages
Every regular language has a context-free grammar. The converse is false: $\{a^nb^n\}$ has a grammar and no finite automaton.
:::

For the first direction we take a deterministic automaton: one variable per state, a rule $q\to a\,q'$ for every arrow, and $q\to\varepsilon$ for every final state. A derivation retraces the reading of the automaton.

::: approfondimento Pāṇini's grammar
Around the fourth century BC, in India, Pāṇini described Sanskrit with almost four thousand very short rules, to be learnt by heart. They use replacements, auxiliary symbols, rules that call other rules. In $1956$ Noam Chomsky, studying languages, gave grammars the mathematical form used here and ordered them by power. In $1959$ John Backus had to describe a new programming language and invented an almost identical notation, which Peter Naur made nimbler the following year in the report on ALGOL $60$. Since then almost every programming language is defined by a grammar. In $1967$ someone proposed calling it "Pāṇini Backus form".
:::

## The proofs {#dimostrazione}

A row of parentheses is **balanced** if there are as many open as closed ones, and in every initial part of the row there are at least as many open as closed ones.

::: legge Correctness of the bracket grammar
The words generated by $S\to(S)S\mid\varepsilon$ are exactly the balanced rows.
:::

**Every generated word is balanced.** Induction on the number of steps. $\varepsilon$ is balanced. Otherwise $w=(x)y$, with $x$ and $y$ derived in fewer steps, hence balanced. In $w$ the quantities even out; an initial part of $w$ contains the first open one, which covers a possible final closed one, plus an initial part of $x$ or $y$, where open ones never run short.

**Every balanced row is generated.** Induction on the length. The empty row comes from $\varepsilon$. If $w$ is balanced and non-empty, it starts with an open one. Let $w=(x)y$, where the closed one shown is the **first** that brings the count back to zero. Before that point the count stayed at least at one: removing the initial open one, $x$ is balanced. The count starts again from zero, and $y$ is balanced. They are shorter than $w$: they are derived from $S$, so $S\Rightarrow(S)S\Rightarrow^*(x)y$. $\square$

## Worked examples {#esempi}

::: esempio Grammar for JSON lists
Write a grammar for lists such as `[]`, `[n]`, `[n,[n,n]]`, where $n$ stands for a number.

**The pieces.** A list $L$, its contents $E$ (at least one value), a value $V$.

**The rules.** $L\to[\,]\mid[E]$, then $E\to V\mid V,E$, finally $V\to n\mid L$.

**The check.** $L\Rightarrow[E]\Rightarrow[V,E]\Rightarrow[n,E]\Rightarrow[n,V]\Rightarrow[n,L]\Rightarrow[n,[E]]\Rightarrow^*[n,[n]]$. The row `[n,]` is excluded: after the comma $E$ is needed, which contains at least one value.
:::

::: esempio Catalan numbers
Let $c_n$ be the number of balanced rows with $n$ pairs. The rule $S\to(S)S$ divides the other $n-1$ pairs between the first $S$ and the second:

$$c_0=1,\qquad c_n=\sum_{k=0}^{n-1}c_k\,c_{n-1-k}.$$

So $c_1=1$, $c_2=1\cdot1+1\cdot1=2$, $c_3=1\cdot2+1\cdot1+2\cdot1=5$, $c_4=14$. They are the **Catalan numbers**. The grammar has given the recurrence.
:::

The program really generates all the words of a grammar up to a certain length, replacing the first variable every time.

```python All the words of a grammar
rules = {
    "parentheses": {"S": ["(S)S", ""]},
    "palindromes": {"S": ["aSa", "bSb", "a", "b", ""]},
    "lists": {"L": ["[]", "[E]"], "E": ["V", "V,E"], "V": ["n", "L"]},
}

def words(R, longest):
    start = next(iter(R))
    seen, queue, found = {start}, [start], set()
    for row in queue:
        k = next((i for i, c in enumerate(row) if c in R), None)
        if k is None:
            found.add(row)
            continue
        for right in R[row[k]]:
            new = row[:k] + right + row[k + 1 :]
            fixed = sum(c not in R for c in new)
            if fixed <= longest and len(new) <= 2 * longest + 1 and new not in seen:
                seen.add(new)
                queue.append(new)
    return sorted(found, key=lambda w: (len(w), w))

for name, R in rules.items():
    W = words(R, 8)
    print(name, [sum(len(w) == n for w in W) for n in range(9)], W[1:5])
>>> uscita
parentheses [1, 0, 1, 0, 2, 0, 5, 0, 14] ['()', '(())', '()()', '((()))']
palindromes [1, 2, 2, 4, 4, 8, 8, 16, 16] ['a', 'b', 'aa', 'bb']
lists [0, 0, 1, 1, 1, 2, 3, 6, 10] ['[n]', '[[]]', '[[n]]', '[n,n]']
```

The rows of eight parentheses are $14$, and the palindromes of length $7$ and $8$ are $2^4=16$: half the word decides everything.

## Common mistakes {#errori}

::: errore Rule without a terminal case
With the single rule $S\to(S)$ no derivation ends, and the language is empty. Every variable needs a road that leads to terminals only.
:::

::: errore Grammar confused with the language
$S\to(S)S\mid\varepsilon$ and $S\to SS\mid(S)\mid\varepsilon$ generate the same words with different trees. The language is a set, the grammar is a way of building it, and there are infinitely many.
:::

::: errore Simultaneous substitution of equal variables
In $(S)S$ the two $S$ are independent: the first can become `()` and the second $\varepsilon$. The name says which rules can be used, and the choice is made anew each time.
:::

## Exercises {#esercizi}

::: esercizio Complete leftmost derivation [base]
Derive `(()())` from $S\to(S)S\mid\varepsilon$, always expanding the leftmost variable. How many steps are needed?
>>> soluzione
**The steps.** $S\Rightarrow(S)S\Rightarrow((S)S)S\Rightarrow(()S)S\Rightarrow(()(S)S)S\Rightarrow(()()S)S\Rightarrow(()())S\Rightarrow(()())$.
---
**The count.** Seven. In general $n$ uses of the first rule, one per pair, and $n+1$ of the second: every use of the first adds one more $S$. In all $2n+1$.
:::

::: esercizio Grammars for variants of $a^nb^n$ [base]
Write a grammar for $\{a^nb^n:n\ge1\}$, one for $\{a^nb^{2n}:n\ge0\}$ and one for $\{a^nb^m:n\ge m\}$.
>>> soluzione
**At least one.** $S\to aSb\mid ab$.
---
**The double.** $S\to aSbb\mid\varepsilon$.
---
**More a than b.** $S\to aS\mid T$, $T\to aTb\mid\varepsilon$: first the extra $a$, then the pairs.
:::

::: esercizio Two kinds of balanced parentheses [medio]
Extend the grammar to round and square brackets, so that `([])[]` is fine and `([)]` is not. How many words of four symbols does it generate?
>>> soluzione
**The rules.** $S\to(S)S\mid[S]S\mid\varepsilon$. Open and closed are born together, of the same kind, and what lies in between closes first.
---
**The count.** The shapes with two pairs are $c_2=2$, and every pair has two possible kinds: $2\cdot2^2=8$.
:::

::: esercizio Grammar from a finite automaton [medio]
An automaton on the digits $0$ and $1$ has the states $P$, initial and final, and $D$; reading $1$ it passes from one to the other, reading $0$ it stays. Write the grammar and derive $1001$.
>>> soluzione
**The rules.** $P\to0P\mid1D\mid\varepsilon$, $D\to0D\mid1P$.
---
**The derivation.** $P\Rightarrow1D\Rightarrow10D\Rightarrow100D\Rightarrow1001P\Rightarrow1001$. They are the words with an even number of $1$, and in every line there is a single variable, at the end: it is the state of the automaton.
:::

::: esercizio Words with equal numbers of $a$ and $b$ [avanzato]
Prove that $S\to aSbS\mid bSaS\mid\varepsilon$ generates all the words with as many $a$ as $b$.
>>> soluzione
**None too many.** Every rule adds one $a$ and one $b$, or nothing: the quantities stay equal.
---
**The walking count.** Let $w$ be non-empty, with as many $a$ as $b$, and let it start with $a$. Count $+1$ for every $a$ and $-1$ for every $b$: we start from $0$, pass to $1$, finish at $0$. The first return to zero happens when reading a $b$.
---
**The division.** So $w=a\,x\,b\,y$, with $x$ and $y$ of zero count and shorter. By induction they are derived from $S$, and $S\Rightarrow aSbS\Rightarrow^*axby$. If it starts with $b$ we use the other rule. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of context-freeness
Why are these grammars called context-free?
(x) Because a variable is replaced without looking at the neighbouring symbols. | To the left of the arrow there is a single variable.
( ) Because the generated words have no meaning. | Meaning is built precisely on the trees.
( ) Because the rules are applied in a fixed order. | The order is free, and the tree stays the same.
:::

::: domanda Language generated by a grammar
$S\to aS\mid Sb\mid\varepsilon$ generates which language?
(x) The words $a^nb^m$, with any $n$ and $m$. | The two rules are used as many times as we like, independently.
( ) The words $a^nb^n$. | A rule adding one $a$ and one $b$ together would be needed.
( ) All the words of $a$ and $b$. | A $b$ is added only to the right of everything: $ba$ is unreachable.
:::

::: domanda Checks that require a stack
Which of these checks requires a grammar, because a finite automaton fails?
(x) A text in which every open parenthesis is closed, at any depth. | The number of open parentheses can exceed any number of states.
( ) A number plate made of two letters, three digits, two letters. | The length is fixed: a few states are enough.
( ) A number with at most one decimal point. | It is enough to remember whether the point has already gone by.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A grammar replaces variables with rows of symbols, until only terminals are left.
- A rule that calls itself describes nesting of any depth.
- The tree says what was born from what; the order of the replacements makes no difference.
- Regular languages are a special case; $a^nb^n$ and parentheses lie outside those and inside these.
:::

**Before this lesson**: [Regular expressions and the limits of automata](unit:automi-3), [Recursion and induction](unit:ricorsione-2).

**After this lesson**: [Ambiguity of grammars](unit:grammatiche-e-analizzatori-2).

**Further reading**: M. Sipser, *Introduction to the Theory of Computation*, chapter 2; N. Chomsky, *Three Models for the Description of Language*, 1956.
