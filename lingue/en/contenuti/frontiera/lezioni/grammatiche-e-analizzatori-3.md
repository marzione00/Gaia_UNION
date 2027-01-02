---
unit: grammatiche-e-analizzatori-3
titolo: Parsers for LL(1) grammars
sottotitolo: One function for every variable, one symbol looked at in advance, and the tree is built while reading
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Interpretation of a textual expression
A calculator receives `2*(3+4)-5`, a row of nine characters. To answer $9$ it must discover the tree hidden in the row, and to answer "a parenthesis is missing at place $6$" it must notice the mistake at once. Trying all the possible trees would be disastrous: their number grows like a power. A compiler reads millions of lines in a few seconds, from left to right, **without ever going back**. How does it choose the right rule every time?
:::

The work is divided in two. An [automaton](unit:automi-4) cuts the text into **tokens**: numbers, names, signs. Then a **parser** reads the tokens and builds the tree according to the [grammar](unit:grammatiche-e-analizzatori-2).

## The idea in words {#idea}

::: idea A crossroads with a signpost
You follow a path with a guide that says: "you can reach the hut through the wood or along the ridge". At every crossroads there is a signpost with a symbol. If the wood road always starts with a fir and the ridge road with a stone, you only have to look at **one** signpost and choose without hesitation. If they both start with a fir, you must go ahead and perhaps come back. A grammar convenient to parse is a guide in which every crossroads is decided by the first signpost.
:::

The analogy has two limits.

- A path can be zero steps long: a variable that becomes $\varepsilon$ is absent from the signpost. Then we look at what can come **after** it.
- A guide is only to be read. Here the guide can be **rewritten**, keeping the same huts, until the crossroads become easy.

## The guided experiment {#esperimento}

::: previsione Left recursion in a parser
We translate $E\to E-T\mid T$ into a program: the function `E` first of all calls `E`, then reads the minus sign, then calls `T`. What happens with `8-4`?
( ) It calculates $4$.
(x) It keeps calling itself without reading anything, until memory runs out.
( ) It reports a writing mistake.
( ) It reads the expression from the right.
>>> esito
Every call opens another identical one at the same point of the text: nothing has changed, and nothing will. It is **left recursion**. The grammar is right, and for this method it must be rewritten.
:::

::: laboratorio grammatiche
{"vista":"analizza","scelte":[{"nome":"an expression","parola":"n+n*n","regole":["E -> T R","R -> + T R | ε","T -> F S","S -> * F S | ε","F -> ( E ) | n"]},{"nome":"with parentheses","parola":"(n+n)*n","regole":["E -> T R","R -> + T R | ε","T -> F S","S -> * F S | ε","F -> ( E ) | n"]},{"nome":"a mistake","parola":"n+)n","regole":["E -> T R","R -> + T R | ε","T -> F S","S -> * F S | ε","F -> ( E ) | n"]},{"nome":"a list","regole":["L -> [ C ]","C -> V R | ε","R -> , V R | ε","V -> n | L"],"parola":"[n,[n],n]"}]}
---
At the top of the stack lies what the parser expects. Go forward and look at which cell of the table decides. In the third example, at what point does it notice the mistake? Then write words of your own.
:::

The mistake is discovered at the first symbol that no continuation can accept. It is a precious advantage: the message points to the right place.

## The formalism {#formalismo}

**Rewriting left recursion.** $E\to E-T\mid T$ generates a $T$ followed by as many copies as we like of "minus $T$". The same is said like this:

$$E\to T\,R,\qquad R\to-\,T\,R\mid\varepsilon.$$

::: definizione First and follow
$\text{First}(\alpha)$ is the set of the terminals with which what is born from $\alpha$ can start. $\text{Follow}(A)$ is the set of the terminals that can appear right after $A$, with $\$$ for the end of the text.
:::

::: lettura When a rule is chosen
{"w":476,"h":142,"items":[{"t":"text","p":[60,24],"s":"stack","c":"muted","size":14},{"t":"poly","pts":[[32,34],[88,34],[88,62],[32,62]],"close":true,"c":"ax","w":2.2},{"t":"poly","pts":[[32,64],[88,64],[88,92],[32,92]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[32,94],[88,94],[88,122],[32,122]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[60,54],"s":"A","c":"ax","size":17},{"t":"text","p":[60,84],"s":"B","c":"muted","size":16},{"t":"text","p":[60,114],"s":"$","c":"muted","size":16},{"t":"text","p":[118,24],"s":"arriving","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[118,34],[146,34],[146,62],[118,62]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[132.0,53.95],"s":"a","c":"ax","size":17},{"t":"poly","pts":[[146,34],[174,34],[174,62],[146,62]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[160.0,53.95],"s":"…","c":"ax","size":17},{"t":"arrow","p":[214,40,262,30],"c":"force2","w":2.4,"parte":"p"},{"t":"arrow","p":[214,72,262,104],"c":"force4","w":2.4,"parte":"e"},{"t":"poly","pts":[[268,8],[464,8],[464,58],[268,58]],"close":true,"c":"force2","w":2.2,"parte":"p"},{"t":"text","p":[366,30],"s":"α starts with a","c":"force2","size":15,"parte":"p"},{"t":"text","p":[366,49],"s":"A → α","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[268,80],[464,80],[464,132],[268,132]],"close":true,"c":"force4","w":2.2,"parte":"e"},{"t":"text","p":[366,102],"s":"α vanishes, and after","c":"force4","size":14,"parte":"e"},{"t":"text","p":[366,121],"s":"A there can be a","c":"force4","size":14,"parte":"e"}]}
---
$$\begin{gathered}A\to\alpha\;\text{ if the next symbol }a\in\parte{p}{\text{First}(\alpha)}\\\text{or }\;\parte{e}{\alpha\Rightarrow^*\varepsilon\text{ and }a\in\text{Follow}(A)}\end{gathered}$$

[p] $a\in\text{First}(\alpha)$ : the rule can produce exactly the symbol that arrives
[e] $\alpha\Rightarrow^*\varepsilon$ : the rule can vanish, and the symbol belongs to what comes next
:::

::: definizione LL(1) grammar
A grammar is **LL(1)** if for every variable and every arriving symbol the condition indicates at most **one** rule.
:::

The acronym says: we read from the left, we build the leftmost derivation, we look one symbol ahead. For $E\to TR$, $R\to+TR\mid\varepsilon$, $T\to FS$, $S\to*FS\mid\varepsilon$, $F\to(E)\mid n$:

| Variable | First | Follow |
|---|---|---|
| $E$ | $(\;\;n$ | $)\;\;\$$ |
| $R$ | $+\;\;\varepsilon$ | $)\;\;\$$ |
| $T$ | $(\;\;n$ | $+\;\;)\;\;\$$ |
| $S$ | $*\;\;\varepsilon$ | $+\;\;)\;\;\$$ |
| $F$ | $(\;\;n$ | $*\;\;+\;\;)\;\;\$$ |

::: metodo Recursive descent
1. One function for every variable, which reads the stretch generated by that variable and returns its value or its tree.
2. Inside, we look at the next token and choose the rule.
3. For every terminal of the rule we check that it arrives and go on; for every variable we call its function.
4. A variable such as $R$, which repeats itself at the end, becomes a loop: while a minus arrives, read a $T$ and update.
:::

In the loop the result accumulates from the left, and `8-4-2` is worth $2$ again: the rewritten grammar has lost the shape of the tree, and the program puts it back.

::: approfondimento Grace Hopper and the first compilers
In the early nineteen-fifties Grace Hopper, a mathematician and an officer of the American navy, proposed having programs translated by the machine itself. She was told that computers could only do sums. The first FORTRAN compiler, in $1957$, cost a group at IBM about eighteen years of one person's work, largely because nobody yet knew how to treat expressions in an orderly way. In the nineteen-sixties grammars and parsers became theory, and since the nineteen-seventies a program, `yacc`, takes a grammar and **writes** the parser. Today a small language is built in an afternoon.
:::

## The proofs {#dimostrazione}

::: legge Uniqueness of LL(1) parsing
An LL(1) grammar is unambiguous, and the parser accepts a word if and only if it belongs to the language.
:::

**The invariant.** At every moment the word already read $u$, followed by the contents of the stack $\gamma$ read from the top, forms a line $u\gamma$ of a leftmost derivation: $S\Rightarrow^*u\gamma$. At the start $u=\varepsilon$ and $\gamma=S$. If at the top there is a terminal equal to the arriving symbol, it passes from the stack to the word read, and the line stays the same. If there is a variable, applying a rule is one step of the leftmost derivation.

**What is accepted belongs.** At the end the stack is empty: $S\Rightarrow^*w$.

**What belongs is accepted.** Let $w=ua\dots$ be a word of the language, with a leftmost derivation passing through $uA\beta$. The rule $A\to\alpha$ that the derivation uses must either produce $a$, and then $a$ is in the first set of $\alpha$, or vanish, and then $a$ is in the follow set of $A$. The LL(1) condition says that there is only one such rule: it is the one chosen by the parser. So the leftmost derivation is unique, and by the [correspondence with trees](unit:grammatiche-e-analizzatori-2) the grammar is unambiguous. $\square$

**The cost.** Every rule used puts a node in the tree, and without left recursion between two consecutive readings a limited number of them is used: time grows like the length of the word.

## Worked examples {#esempi}

::: esempio Construction of a table cell
Which rule does $S$ use when $+$ arrives?

**First road.** $S\to*FS$ starts with $*$: excluded.

**Second road.** $S\to\varepsilon$ vanishes. Can $+$ come after $S$? $S$ is at the end of $T$, after $T$ comes $R$, and $R$ starts with $+$. Yes: we choose $\varepsilon$.

**In words.** The product is over, and the $+$ concerns someone higher up.
:::

The program is a complete calculator: it cuts the text, parses, calculates, and explains the mistakes with their position.

```python A calculator in three functions
import re

def tokens(text):
    return [(m.group(), m.start()) for m in re.finditer(r"\d+|\S", text)] + [("end", len(text))]

def calculate(text):
    P, i = tokens(text), 0

    def take(expected=None):
        nonlocal i
        x, where = P[i]
        if expected and x != expected:
            raise SyntaxError(f"at place {where} there is {x}, {expected} was needed")
        i += 1
        return x

    def E():
        value = T()
        while P[i][0] in "+-":
            if take() == "+":
                value += T()
            else:
                value -= T()
        return value

    def T():
        value = F()
        while P[i][0] == "*":
            take()
            value *= F()
        return value

    def F():
        x, where = P[i]
        if x == "(":
            take()
            value = E()
            take(")")
            return value
        if not x.isdigit():
            raise SyntaxError(f"at place {where} there is {x}, a number was needed")
        return int(take())

    value = E()
    take("end")
    return value

for text in ["2*(3+4)-5", "8-4-2", "10 + 20*3", "2*(3+4", "2+*3", "7 7"]:
    try:
        print(f"{text:10}", calculate(text))
    except SyntaxError as e:
        print(f"{text:10}", e)
>>> uscita
2*(3+4)-5  9
8-4-2      2
10 + 20*3  70
2*(3+4     at place 6 there is end, ) was needed
2+*3       at place 2 there is *, a number was needed
7 7        at place 2 there is 7, end was needed
```

Three functions, one per level of strength. The shape of the program **is** the shape of the grammar.

## Common mistakes {#errori}

::: errore Left recursion not eliminated
A rule $A\to A\alpha$, or a round $A\to B\dots$, $B\to A\dots$, makes the function start again at the same point. First we rewrite the grammar, then we program.
:::

::: errore End of input not checked
With `7 7` the function `E` reads the first number and returns satisfied. If nobody checks that the text is over, the second $7$ vanishes in silence.
:::

::: errore Common prefix of two alternatives
$V\to n\mid n(E)$, a name or a call: seeing $n$ the choice is impossible. We gather the common part: $V\to n\,X$, $X\to(E)\mid\varepsilon$, and the decision is taken one step later.
:::

## Exercises {#esercizi}

::: esercizio Trace of a parser stack [base]
With the grammar of expressions, write the stack of the parser on `n*n` at every move, with the top on the left.
>>> soluzione
**Up to the first n.** $E\$$, $TR\$$, $FSR\$$, $nSR\$$; we read $n$: $SR\$$.
---
**The product.** $*$ arrives: $*FSR\$$; we read it: $FSR\$$; then $nSR\$$; we read it: $SR\$$.
---
**The end.** $\$$ arrives: $S$ and $R$ vanish. Stack $\$$, text $\$$: accepted.
:::

::: esercizio FIRST and FOLLOW sets of a list [base]
For $L\to[C]$, $C\to VR\mid\varepsilon$, $R\to,VR\mid\varepsilon$, $V\to n\mid L$ calculate the first and follow sets of $C$ and of $R$.
>>> soluzione
**The first sets.** $C$ starts like $V$, with $n$ or $[$, or vanishes. $R$ starts with the comma, or vanishes.
---
**The follow sets.** After $C$ there is always $]$. $R$ is at the end of $C$: after $R$ too there is $]$.
---
**The check.** For $C$: $n$ or $[$ for the first rule, $]$ for the second. For $R$: the comma and $]$. No conflict.
:::

::: esercizio Addition of the power operator [medio]
Add to the calculator the operation `^`, which binds tighter than the product and groups from the right. Write the rule and the function. How much is `2^3^2`?
>>> soluzione
**The rule.** $T$ uses $P$ instead of $F$, and $P\to F\mid F\uparrow P$, that is $P\to F\,Q$ with $Q\to\uparrow P\mid\varepsilon$.
---
**The function.** It reads an $F$ and keeps it in `b`; if `^` arrives it takes it and returns $b$ raised to the result of `P()`; otherwise it returns `b`. The call to itself is at the end, after having read something: no idle round.
---
**The calculation.** $2^{(3^2)}=512$.
:::

::: esercizio Unary minus sign [medio]
We want to accept also `-3*2` and `4*-2`. Which rule is added, and at which level? Does the grammar stay LL(1)?
>>> soluzione
**The rule.** $F\to-F$, beside $F\to(E)\mid n$.
---
**The check.** The first sets of the three roads of $F$ are $-$, $($, $n$: different. The $-$ appears also in subtraction, and there $R$ decides, at another point of the stack: no conflict.
---
**The value.** `-3*2` is read $(-3)\cdot2=-6$, and `4*-2` is worth $-8$.
:::

::: esercizio Left recursion and the LL(1) property [avanzato]
Prove that a grammar with a rule $A\to A\alpha$, in which $A$ is reachable and generates at least one word, and $\alpha$ generates at least one non-empty word, is outside the LL(1) class.
>>> soluzione
**Another rule is needed.** For $A$ to generate a word, it must have a rule $A\to\beta$ with $\beta\Rightarrow^*w$ without passing through $A\to A\alpha$ at the top.
---
**If $w$ is non-empty.** Its first symbol $a$ is in the first set of $\beta$, and also in that of $A\alpha$, because $A\alpha\Rightarrow\beta\alpha\Rightarrow^*w\alpha$. Two rules for the same cell.
---
**If $w=\varepsilon$.** Let $c$ be the first symbol of a non-empty word generated by $\alpha$. From $A\alpha\Rightarrow^*\alpha$ we have $c$ in the first set of $A\alpha$. Moreover $c$ can follow $A$, precisely in the rule $A\to A\alpha$: $\beta$ too, which vanishes, goes in that cell. Two rules again. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of the top of the stack
During parsing, what does the symbol at the top of the stack say?
( ) The partial result of the calculation. | This stack holds symbols of the grammar.
( ) The last token read. | What has been read has already left the stack.
(x) What we expect to read now. | A terminal is compared, a variable is expanded.
:::

::: domanda Choice of the empty production
$R\to+TR\mid\varepsilon$. When does the parser choose $\varepsilon$?
( ) When no other rule has worked, after trying them. | The parser decides first, without trials.
(x) When a symbol arrives that can stand right after $R$. | They are the follow set of $R$, that is $)$ and the end.
( ) When the text is over, and in no other case. | A closed parenthesis too concludes a sum.
:::

::: domanda Position of the error report
On `2+*3` the calculator protests at the second sign. Why right there?
(x) Because up to `2+` the text could still become correct. | The parser stops at the first symbol without a future.
( ) Because the product must be calculated first. | The mistake concerns the form, and the calculation follows.
( ) Because it checks the signs two by two. | It looks at one token at a time.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Analysis has two stages: an automaton cuts the tokens, a parser builds the tree.
- In an LL(1) grammar a single symbol ahead decides the rule: we read once, without second thoughts.
- Left recursion and common beginnings are removed by rewriting the rules.
- Recursive descent gives every variable a function.
:::

**Before this lesson**: [Ambiguity of grammars](unit:grammatiche-e-analizzatori-2), [Arrays, lists, stacks and queues](unit:strutture-dati-1).

**After this lesson**: [Pushdown automata and the pumping lemma](unit:grammatiche-e-analizzatori-4).

**Further reading**: R. Nystrom, *Crafting Interpreters*, 2021, the first part; A. V. Aho and others, *Compilers: Principles, Techniques, and Tools*, chapter 4.
