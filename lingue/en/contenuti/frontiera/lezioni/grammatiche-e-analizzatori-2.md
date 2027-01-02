---
unit: grammatiche-e-analizzatori-2
titolo: Ambiguity of grammars
sottotitolo: When the same word has two readings, and how to write rules that leave only one
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Ambiguity of an arithmetic expression
"I saw a man with a telescope": who was holding it, he or I? The sentence is one, the readings are two. The same happens to a computer with `8-4-2`: it can be worth $2$, or $6$, depending on which subtraction is grouped first. Among people the doubt is settled by common sense. A program needs a rule written **inside** the grammar. How do we recognise a grammar that allows two readings, and how do we correct it?
:::

In the [previous lesson](unit:grammatiche-e-analizzatori-1) a grammar decided **which** words are well formed. Now we are interested in **how** they are made: meaning is calculated on the tree.

## The idea in words {#idea}

::: idea A piece of furniture to assemble
Two boxes contain the same pieces in the same order: two boards, four screws, a door. If the sheet gives only the list, two people can assemble different pieces of furniture. The drawing is needed, showing which pieces go together and which are added later. The word is the list of the pieces, the **tree** is the drawing. An **ambiguous** grammar delivers two drawings for the same box.
:::

The analogy has two limits.

- A badly assembled piece of furniture is visible. A different tree can give the **same** result, as in $1+2+3$: the grammar remains ambiguous, and the defect hides.
- For the furniture it is enough to draw better. For certain languages **every** possible grammar is ambiguous: the double drawing is in the nature of the words.

## The guided experiment {#esperimento}

::: previsione Number of trees of a sum
With the rules $E\to E+E\mid E-E\mid n$, how many different trees does an expression with **four** operations have, such as `8-4-2+1-3`?
( ) Two.
( ) Four, one per operation.
(x) Fourteen.
( ) Twenty-four, all the orders of the operations.
>>> esito
At the top of the tree lies one of the four operations, the last to be carried out. The others are divided to the left and to the right, and we start again: $1\cdot5+1\cdot2+2\cdot1+5\cdot1=14$. The orders are $24$, and many give the same tree: doing first the operation on the left or the one on the right makes no difference when the two pieces are separate.
:::

::: laboratorio grammatiche
{"vista":"alberi","scelte":[{"nome":"sum and product","regole":["E -> E + E | E · E | 1 | 2 | 3"],"parola":"1+2·3","valori":true},{"nome":"two subtractions","regole":["E -> E - E | 8 | 4 | 2"],"parola":"8-4-2","valori":true},{"nome":"rules in layers","regole":["E -> E + T | E - T | T","T -> T · F | F","F -> ( E ) | 1 | 2 | 3"],"parola":"1+2·3-2","valori":true},{"nome":"balanced parentheses","regole":["S -> S S | ( S ) | ( )"],"parola":"()()()","valori":false}]}
---
In the first two examples go through the trees and look at the value. Then choose the rules in layers and try words of your own, parentheses included: how many trees do you find?
:::

With the rules in layers there is always a single tree, and the value is the expected one. The grammar is longer, and generates **the same words**.

## The formalism {#formalismo}

::: definizione Ambiguity
A grammar is **ambiguous** if at least one word of its language has two different parse trees.
:::

Counting trees is more practical if we fix an order. A derivation is **leftmost** if at every step it expands the leftmost variable.

::: legge Trees and leftmost derivations
The parse trees of a word and its leftmost derivations correspond one to one. So a grammar is ambiguous if and only if a word has two leftmost derivations.
:::

::: lettura The same pieces, assembled in two ways
{"w":456,"h":218,"items":[{"t":"line","p":[98.4,37.6,79.6,60.4],"c":"force2","w":1.8,"parte":"s"},{"t":"line","p":[60.4,83.6,41.6,106.4],"c":"muted","w":1.8},{"t":"line","p":[32.0,133.0,32.0,149.0],"c":"muted","w":1.8},{"t":"circle","p":[32.0,164,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[32.0,169.6],"s":"8","c":"ax","size":16},{"t":"circle","p":[32.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[32.0,123.6],"s":"E","c":"ax","size":16},{"t":"line","p":[70.0,87.0,70.0,103.0],"c":"muted","w":1.8},{"t":"circle","p":[70.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[70.0,123.6],"s":"−","c":"ax","size":16},{"t":"line","p":[79.6,83.6,98.4,106.4],"c":"muted","w":1.8},{"t":"line","p":[108.0,133.0,108.0,149.0],"c":"muted","w":1.8},{"t":"circle","p":[108.0,164,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[108.0,169.6],"s":"4","c":"ax","size":16},{"t":"circle","p":[108.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[108.0,123.6],"s":"E","c":"ax","size":16},{"t":"circle","p":[70.0,72,14],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"s"},{"t":"text","p":[70.0,77.6],"s":"E","c":"force2","size":16,"parte":"s"},{"t":"line","p":[117.6,37.6,136.4,60.4],"c":"muted","w":1.8},{"t":"circle","p":[146.0,72,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[146.0,77.6],"s":"−","c":"ax","size":16},{"t":"line","p":[120.8,33.8,171.2,64.2],"c":"muted","w":1.8},{"t":"line","p":[184.0,87.0,184.0,103.0],"c":"muted","w":1.8},{"t":"circle","p":[184.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[184.0,123.6],"s":"2","c":"ax","size":16},{"t":"circle","p":[184.0,72,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[184.0,77.6],"s":"E","c":"ax","size":16},{"t":"circle","p":[108.0,26,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[108.0,31.6],"s":"E","c":"ax","size":16},{"t":"line","p":[335.2,33.8,284.8,64.2],"c":"muted","w":1.8},{"t":"line","p":[272.0,87.0,272.0,103.0],"c":"muted","w":1.8},{"t":"circle","p":[272.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[272.0,123.6],"s":"8","c":"ax","size":16},{"t":"circle","p":[272.0,72,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[272.0,77.6],"s":"E","c":"ax","size":16},{"t":"line","p":[338.4,37.6,319.6,60.4],"c":"muted","w":1.8},{"t":"circle","p":[310.0,72,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[310.0,77.6],"s":"−","c":"ax","size":16},{"t":"line","p":[357.6,37.6,376.4,60.4],"c":"force3","w":1.8,"parte":"d"},{"t":"line","p":[376.4,83.6,357.6,106.4],"c":"muted","w":1.8},{"t":"line","p":[348.0,133.0,348.0,149.0],"c":"muted","w":1.8},{"t":"circle","p":[348.0,164,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[348.0,169.6],"s":"4","c":"ax","size":16},{"t":"circle","p":[348.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[348.0,123.6],"s":"E","c":"ax","size":16},{"t":"line","p":[386.0,87.0,386.0,103.0],"c":"muted","w":1.8},{"t":"circle","p":[386.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[386.0,123.6],"s":"−","c":"ax","size":16},{"t":"line","p":[395.6,83.6,414.4,106.4],"c":"muted","w":1.8},{"t":"line","p":[424.0,133.0,424.0,149.0],"c":"muted","w":1.8},{"t":"circle","p":[424.0,164,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[424.0,169.6],"s":"2","c":"ax","size":16},{"t":"circle","p":[424.0,118,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[424.0,123.6],"s":"E","c":"ax","size":16},{"t":"circle","p":[386.0,72,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"d"},{"t":"text","p":[386.0,77.6],"s":"E","c":"force3","size":16,"parte":"d"},{"t":"circle","p":[348.0,26,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[348.0,31.6],"s":"E","c":"ax","size":16},{"t":"text","p":[60,206],"s":"(8 − 4) − 2","c":"force2","size":17,"parte":"s"},{"t":"text","p":[396,206],"s":"8 − (4 − 2)","c":"force3","size":17,"parte":"d"}]}
---
$$\parte{s}{(8-4)-2=2}\qquad\text{or}\qquad\parte{d}{8-(4-2)=6}$$

[s] $(8-4)-2$ : the operation at the bottom is done first: here it is the one on the left
[d] $8-(4-2)$ : here the one on the right is at the bottom, and the result changes
:::

To remove the ambiguity of expressions we first decide what we want. Two reading rules, known since primary school:

- **precedence**: the product binds tighter than the sum, so it lies lower in the tree;
- **associativity**: among operations of the same strength we group from the left.

::: metodo Layering of the rules
1. One variable for every level of strength: $E$ for sums, $T$ for products, $F$ for indivisible pieces.
2. Every level is built with pieces of the stronger level: $E\to E+T\mid E-T\mid T$, $T\to T\cdot F\mid F$.
3. The variable that calls itself lies **to the left** of the operation, and so we group from the left. It would go on the right for powers.
4. Parentheses bring us back to the weakest level: $F\to(E)\mid n$.
:::

It can get worse. The language $\{a^ib^jc^k: i=j\text{ or }j=k\}$ is **inherently ambiguous**: every grammar that generates it gives two trees to certain words $a^nb^nc^n$. And no program can say, given an arbitrary grammar, whether it is ambiguous: we shall prove it with [reductions](unit:indecidibilita-e-riduzioni-3).

::: approfondimento Dangling else
In $1960$ the report on ALGOL allowed one to write: if it rains, if it is cold, take your coat, else go out in a T-shirt. To which "if" does the "else" belong? With the first, whoever goes out in rain and warmth gets no instructions; with the second they do. The grammar gave two trees, and it was noticed after publication. C chose a spoken rule: the "else" goes with the nearest "if". Python made it visible with indentation, other languages with a closing word. It is the same defect as `8-4-2`, and it still costs mistakes: the reader trusts the layout, the compiler trusts the tree.
:::

## The proofs {#dimostrazione}

**Trees and leftmost derivations.** Given a tree, the leftmost derivation is forced: the variable to expand is fixed, and the rule to use is read below it. Conversely a leftmost derivation builds a tree, adding at every step the children to the expanded variable. Two different trees differ for the first time, in reading order, below a certain variable: there the two derivations use different rules, so they are different. $\square$

::: legge Uniqueness of the derivation tree
The grammar $E\to E+T\mid T$, $T\to T\cdot F\mid F$, $F\to(E)\mid n$ gives every word at most one tree.
:::

**Proof.** By induction on the length. Let $w$ be derived from $E$, and look at the $+$ **outside every parenthesis**. A $T$ produces none: in its rules a $+$ can only be born inside $(E)$. If $w$ has some, the first rule is $E+T$, and the $+$ shown is the **last** of the outer ones, because to its right there is a $T$: the division is forced, and the two pieces, being shorter, have a single tree. If there is none, the first rule is $E\to T$. The same argument holds for $T$ and products. Finally $F$ is decided by the first symbol: a parenthesis or a number. $\square$

## Worked examples {#esempi}

::: esempio Parsing with a stratified grammar
**The first choice.** Outside the parentheses there is a $+$: we start from $E\Rightarrow E+T$.

**On the left.** $E\Rightarrow T\Rightarrow T\cdot F\Rightarrow F\cdot F\Rightarrow2\cdot3$, worth $6$.

**On the right.** $T\Rightarrow T\cdot F\Rightarrow^*4\cdot5$, worth $20$.

**At the top.** $6+20=26$. Reading $2\cdot(3+4)\cdot5=70$ would require a $T$ with an uncovered $+$ inside: impossible without parentheses.
:::

::: esempio Right associativity of exponentiation
By convention $2^{3^2}=2^9=512$, while $(2^3)^2=64$. How do we write the rule?

**One more layer.** The power binds tighter than the product: $T\to T\cdot P\mid P$ and $P\to F\uparrow P\mid F$.

**The direction.** The $P$ that calls itself lies **on the right**: in $2\uparrow3\uparrow2$ the first $F$ is $2$, and all the rest, $3\uparrow2$, ends up in the $P$ below. We calculate $3^2$ first.
:::

The program counts the trees of an expression without building them, and collects all the possible values of `8-4-2+1-3`.

```python How many values it can have
from functools import cache

pieces = [8, "-", 4, "-", 2, "+", 1, "-", 3]
operations = {"+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b}

@cache
def readings(i, j):
    """How many trees and which values the stretch from i to j has."""
    if i == j:
        return 1, frozenset([pieces[i]])
    count, values = 0, set()
    for k in range(i + 1, j, 2):
        (n, A), (m, B) = readings(i, k - 1), readings(k + 1, j)
        count += n * m
        values |= {operations[pieces[k]](a, b) for a in A for b in B}
    return count, frozenset(values)

count, values = readings(0, len(pieces) - 1)
print(count, "trees, values", sorted(values))
print("from the left:", 8 - 4 - 2 + 1 - 3)
for n in range(1, 11):
    pieces = [1, "+"] * n + [1]
    readings.cache_clear()
    print(readings(0, 2 * n)[0], end=" ")
>>> uscita
14 trees, values [-2, 0, 2, 4, 8, 10]
from the left: 0
1 2 5 14 42 132 429 1430 4862 16796
```

Fourteen trees, and six different values for the same writing. The last line counts the trees as the operations grow: they are again the Catalan numbers, which grow almost like $4^n$.

## Common mistakes {#errori}

::: errore Different derivations with the same tree
$E\Rightarrow E+E\Rightarrow1+E\Rightarrow1+2$ and $E\Rightarrow E+E\Rightarrow E+2\Rightarrow1+2$ are two derivations of the **same** tree. Two trees are needed, or two derivations that are both leftmost.
:::

::: errore Absence of ambiguity inferred from an example
The word `1+2` has one tree even in the ambiguous grammar. To say that a grammar is ambiguous one word is enough; to say that it is not, an argument about all of them is needed.
:::

::: errore Parentheses imposed on the writer
Asking the writer always to add parentheses changes the **language**: `1+2+3` would become an error. The rules in layers leave the words as they are and remove the extra trees.
:::

## Exercises {#esercizi}

::: esercizio Ambiguous grammar for a simple language [base]
Prove that $S\to aS\mid Sa\mid a$ is ambiguous, and write an unambiguous grammar for the same language.
>>> soluzione
**Two trees.** The word $aa$ is born from $S\Rightarrow aS\Rightarrow aa$ and from $S\Rightarrow Sa\Rightarrow aa$: different rules at the top, different trees.
---
**The correction.** The language is $a^n$ with $n\ge1$: $S\to aS\mid a$ is enough.
:::

::: esercizio Number of trees with five addends [base]
In the grammar $E\to E+E\mid n$ how many trees does a sum of four numbers have? List the groupings.
>>> soluzione
**The first $+$ at the top.** Three numbers are left on the right, with $2$ trees.
---
**The other cases.** With the second at the top: $1\cdot1$. With the third: $2$. In all $5$.
---
**The list.** $a+(b+(c+d))$, $a+((b+c)+d)$, $(a+b)+(c+d)$, $(a+(b+c))+d$, $((a+b)+c)+d$.
:::

::: esercizio Unambiguous grammar for logical formulas [medio]
Write an unambiguous grammar for formulas with letter $p$, negation $\lnot$, conjunction $\land$, disjunction $\lor$ and parentheses, where $\lnot$ binds tighter than $\land$ and $\land$ tighter than $\lor$. How is $\lnot p\lor p\land p$ read?
>>> soluzione
**The layers.** $D\to D\lor C\mid C$, $C\to C\land N\mid N$, $N\to\lnot N\mid(D)\mid p$.
---
**The reading.** Outside the parentheses there is a $\lor$: it is the operation at the top. On the left $\lnot p$, on the right $p\land p$: $(\lnot p)\lor(p\land p)$.
:::

::: esercizio Effect of right recursion [medio]
With $E\to T-E\mid T$ and $T\to n$, how much is `9-4-3-1` worth? And with $E\to E-T\mid T$?
>>> soluzione
**From the right.** $9-(4-(3-1))=9-(4-2)=7$.
---
**From the left.** $((9-4)-3)-1=1$. The two grammars have the same words and neither is ambiguous: they give though a **different** single tree. Removing ambiguity also means choosing which reading to keep.
:::

::: esercizio Infinitely many trees for the same word [avanzato]
Prove that $S\to SS\mid(S)\mid\varepsilon$ gives **infinitely many** trees to the word `()`, and that $S\to(S)S\mid\varepsilon$ gives a single one to every word.
>>> soluzione
**Infinitely many.** From $S\Rightarrow SS$ one of the two $S$ can vanish with $\varepsilon$. We do it as many times as we like, and the tree grows while the word stays `()`.
---
**A single one.** If the word is empty, the only possible rule is $\varepsilon$, because the other produces parentheses. If it is not, the rule is $(S)S$, and the closed one shown must be the one that brings the count back to zero for the **first** time: inside $(x)$ the $x$ is balanced, so the count in there stays at least at one.
---
**The conclusion.** The division $w=(x)y$ is forced, and $x$ and $y$ are shorter: by induction they have a single tree. $\square$
:::

## Did you get it? {#domande}

::: domanda Ambiguity criterion
What is it enough to show in order to say that a grammar is ambiguous?
( ) That one word has two derivations. | They may change only the order of the replacements, with the same tree.
( ) That two different words have the same tree. | It is impossible: the leaves of the tree are the word.
(x) One word with two different trees. | It is the definition: one is enough.
:::

::: domanda Precedence and depth in the tree
In the tree of $1+2\cdot3$ read in the usual way, where is the product?
( ) At the top, because it is the strongest operation. | Stronger means that it binds its pieces first, so it lies low.
( ) On the same level as the sum. | Then another rule would be needed to decide which comes first.
(x) Below the sum, because it is calculated first. | Values rise from the leaves: what is lower is ready first.
:::

::: domanda Left recursion and subtraction
For subtraction we use $E\to E-T\mid T$. What would change with $E\to T-E\mid T$?
( ) Nothing, because both have a single tree. | The tree is one, and has another shape.
( ) The language: some expressions would vanish. | The generated words are the same.
(x) The meaning: `8-4-2` would be worth $6$. | We would group from the right, $8-(4-2)$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Meaning is calculated on the tree: two trees may mean two meanings.
- A grammar is ambiguous if a word has two trees, that is two leftmost derivations.
- With one level for every strength and the recursion on the right side, precedence and associativity enter the rules.
- Certain languages are ambiguous by nature, and no program recognises ambiguity in general.
:::

**Before this lesson**: [Context-free grammars](unit:grammatiche-e-analizzatori-1), [Recursive structures and languages](unit:ricorsione-4).

**After this lesson**: [Parsers for LL(1) grammars](unit:grammatiche-e-analizzatori-3).

**Further reading**: A. V. Aho, M. S. Lam, R. Sethi, J. D. Ullman, *Compilers: Principles, Techniques, and Tools*, chapter 4.
