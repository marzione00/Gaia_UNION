---
unit: compilatori-1
titolo: Phases of compilation
sottotitolo: Who notices which mistake, and when
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Common intermediate representation
A company uses five programming languages and four kinds of machine. It wants to be able to run every program on every machine: $5\cdot4=20$ translators seem to be needed, each costing years. A new machine arrives, and five more are needed. An engineer proposes to write nine in all, and a single one for every novelty. How is it done?
:::

## The idea in words {#idea}

::: idea Interpreters around a table
At an international meeting many languages are spoken. If every pair needed an interpreter, the room would be full of them. So a middle language is chosen: each interpreter translates from their own language into that one, or from that one into their own. A **compiler** is organised in the same way. The front half understands the language and writes in a middle language, simple and unambiguous; the back half reads that and knows the machine.
:::

The analogy has two limits.

- An interpreter chooses words according to the tone, and a lost nuance is forgiven. A compiler must preserve the meaning to the letter, for every possible input.
- An interpreter, faced with a crooked sentence, guesses. A compiler stops and says where. This is why it is useful to know **who** stopped, and what it was looking at.

## The guided experiment {#esperimento}

::: previsione Undeclared name
The line `cost = itms * 3` should have said `items`. A compiler reads it in phases: it divides the characters into tokens, builds the tree, checks the names, translates. Which phase stops?
( ) The division into tokens, because the word is wrong.
( ) The construction of the tree.
(x) The check of the names.
( ) None: the mistake is seen when running.
>>> esito
For whoever divides into tokens, `itms` is a well-formed name like any other. For whoever builds the tree, "name times number" is a correct expression. Only the one who keeps the register of names knows that this is unknown. In Python that register is consulted during execution, and the mistake stays hidden until the line is reached.
:::

::: laboratorio compilatore
{"vista":"fasi","noti":["items","fees","s","a"],"scelte":[{"nome":"a correct line","codice":"cost = items * 3 + fees"},{"nome":"a foreign sign","codice":"cost = items $ 3"},{"nome":"an open bracket","codice":"cost = (items + 2 * fees"},{"nome":"a misspelled name","codice":"cost = itms * 3"},{"nome":"two lines","codice":"v = s + a * 60; w = v - s"}],"passo":0}
---
Follow the first line through all the phases. In the other examples predict in which phase it stops. Then write a line yourself that gets to the end and still does a wrong sum: who could notice?
:::

## The formalism {#formalismo}

The first two phases already have a lesson each. **Lexical analysis** divides the text into tokens, and [automata](unit:automi-4) are enough for it. **Syntactic analysis** builds the tree, and it needs a [grammar](unit:grammatiche-e-analizzatori-3). The third looks at what a context-free grammar cannot express: whether a name exists, and whether the pieces fit together.

::: definizione Table of names and scope
The **table of names** associates with every name what is known about it: where it was declared, the [type](unit:lambda-calcolo-tipi-e-correttezza-3), the place in memory. The **scope** of a declaration is the part of the text in which it holds. Scopes sit one inside the other, and the tables form a stack: a name is looked up in the innermost, then step by step in those that contain it.
:::

The fourth phase writes in the middle language. A common form is **three-address** code: every line performs a single operation, has at most two inputs and one output, and intermediate results receive a name. `v = s + a * 60` becomes

$$t_1=a\cdot60\qquad\qquad v=s+t_1$$

The precedences have vanished: the tree has used them up, and now the order of the lines tells them.

::: lettura The middle language
{"w":458,"h":216,"items":[{"t":"line","p":[30,30,192,46],"c":"muted","w":1.3},{"t":"line","p":[30,30,192,102],"c":"muted","w":1.3},{"t":"line","p":[30,30,192,158],"c":"muted","w":1.3},{"t":"circle","p":[24,30,7],"c":"force2","parte":"m"},{"t":"line","p":[30,78,192,46],"c":"muted","w":1.3},{"t":"line","p":[30,78,192,102],"c":"muted","w":1.3},{"t":"line","p":[30,78,192,158],"c":"muted","w":1.3},{"t":"circle","p":[24,78,7],"c":"force2","parte":"m"},{"t":"line","p":[30,126,192,46],"c":"muted","w":1.3},{"t":"line","p":[30,126,192,102],"c":"muted","w":1.3},{"t":"line","p":[30,126,192,158],"c":"muted","w":1.3},{"t":"circle","p":[24,126,7],"c":"force2","parte":"m"},{"t":"line","p":[30,174,192,46],"c":"muted","w":1.3},{"t":"line","p":[30,174,192,102],"c":"muted","w":1.3},{"t":"line","p":[30,174,192,158],"c":"muted","w":1.3},{"t":"circle","p":[24,174,7],"c":"force2","parte":"m"},{"t":"circle","p":[200,46,7],"c":"force3","parte":"n"},{"t":"circle","p":[200,102,7],"c":"force3","parte":"n"},{"t":"circle","p":[200,158,7],"c":"force3","parte":"n"},{"t":"line","p":[272,30,344,102],"c":"force2","w":1.8,"parte":"m"},{"t":"circle","p":[266,30,7],"c":"force2","parte":"m"},{"t":"line","p":[272,78,344,102],"c":"force2","w":1.8,"parte":"m"},{"t":"circle","p":[266,78,7],"c":"force2","parte":"m"},{"t":"line","p":[272,126,344,102],"c":"force2","w":1.8,"parte":"m"},{"t":"circle","p":[266,126,7],"c":"force2","parte":"m"},{"t":"line","p":[272,174,344,102],"c":"force2","w":1.8,"parte":"m"},{"t":"circle","p":[266,174,7],"c":"force2","parte":"m"},{"t":"line","p":[376,102,434,46],"c":"force3","w":1.8,"parte":"n"},{"t":"circle","p":[442,46,7],"c":"force3","parte":"n"},{"t":"line","p":[376,102,434,102],"c":"force3","w":1.8,"parte":"n"},{"t":"circle","p":[442,102,7],"c":"force3","parte":"n"},{"t":"line","p":[376,102,434,158],"c":"force3","w":1.8,"parte":"n"},{"t":"circle","p":[442,158,7],"c":"force3","parte":"n"},{"t":"poly","pts":[[342,80],[378,80],[378,124],[342,124]],"close":true,"c":"force","w":2.6},{"t":"text","p":[16,206],"s":"languages","c":"force2","size":15,"a":"start","parte":"m"},{"t":"text","p":[208,206],"s":"machines","c":"force3","size":15,"a":"end","parte":"n"}]}
---
$$\parte{m}{M}\cdot\parte{n}{N}\qquad\longrightarrow\qquad\parte{m}{M}+\parte{n}{N}$$

[m] $M$ : the **languages**, each with a front half
[n] $N$ : the **machines**, each with a back half
:::

::: legge Errors detected by each phase
| phase | looks at | notices |
|---|---|---|
| lexical | characters | foreign signs, texts left open |
| syntactic | tokens | brackets, words out of place |
| of names and types | tree | unknown names, shapes that do not fit |
| execution | values | divisions by zero, places outside a list |
:::

At the bottom remains the most common case: a program that passes all the phases and computes **something else**. For that we need [tests](unit:test-versioni-e-progettazione-1), or a proof.

::: approfondimento FORTRAN compiler
In the early nineteen-fifties almost all programmers wrote machine instructions, and few believed that a program could write good ones. Grace Hopper built in $1952$ a system, A-0, that put together ready-made pieces starting from a symbolic list, and for years she had to repeat that it worked. In $1957$ John Backus's group at IBM delivered the first FORTRAN compiler, which had cost about eighteen person-years of work: the code it produced stood comparison with that of the experts, and the debate ended. The middle language had its greatest success with LLVM, born as a university project around $2000$ by Chris Lattner and Vikram Adve: compilers for C, Swift, Rust and many other languages today share the same back halves.
:::

## The proofs {#dimostrazione}

**When the middle language pays.** The direct translators are $MN$, the halves are $M+N$. The difference is

$$MN-(M+N)=(M-1)(N-1)-1.$$

If $M=1$ or $N=1$ it equals $-1$: with a single language the middle language is one extra piece. If $M=N=2$ we break even. As soon as one of the two reaches $3$, with the other at least $2$, we gain, and the gain grows like the product. $\square$

**The stack of tables finds the right declaration.** While reading the text, we put an empty table on top when entering a block, and remove it when leaving. We show that at every point the stack contains, from bottom to top, the tables of the blocks that contain that point, from the outermost to the innermost. It is true at the start, with only the table of the program. Entering a block adds one, the innermost, on top. Leaving it removes exactly that one, because blocks close in the reverse order to that in which they open. Looking up a name from the top therefore finds the **closest** declaration among those that hold there. $\square$

## Worked examples {#esempi}

::: esempio Scope of variables
A program declares `x = 1`, then a function `f` in which `x = 2` is declared, and inside `f` a function `g` that declares `y = 5` and prints `x + y`. After the definition of `f`, the program prints `x`.

**Inside `g`** the stack has three tables: on top $\{y\}$, below $\{x,g\}$ of `f`, at the bottom $\{x,f\}$ of the program. `y` is found at once. `x` is missing on top and is found in the second: it is $2$, and `g` prints $7$.

**After `f`** the two inner tables have been removed. That of the program remains, and `x` is $1$. The two `x` have only the letter in common.
:::

Python makes its own first two phases available in the module `ast`. On that tree the program builds the third: it goes through the scopes with a stack of sets and reports unknown names before running.

```python A name checker
import ast
import builtins

def assigned(body):
    names = set()
    for stmt in body:
        if isinstance(stmt, ast.FunctionDef):
            names.add(stmt.name)
        else:
            names |= {n.id for n in ast.walk(stmt) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)}
    return names

def check(body, stack):
    for stmt in body:
        if isinstance(stmt, ast.FunctionDef):
            own = {a.arg for a in stmt.args.args} | assigned(stmt.body)
            yield from check(stmt.body, [*stack, own])
            continue
        for n in ast.walk(stmt):
            if isinstance(n, ast.Name) and not any(n.id in table for table in reversed(stack)):
                yield n.lineno, n.id

text = """
vat = 22
def price(base, items):
    discount = 5 if items > 10 else 0
    def gross():
        return base * items * (100 + vat) / 100
    return gross() - discuont
print(price(10, 3), discount)
"""
tree = ast.parse(text)
stack = [set(dir(builtins)), assigned(tree.body)]
for line, name in check(tree.body, stack):
    print(f"line {line}: unknown name, {name}")
try:
    ast.parse("x = (3 + 4")
except SyntaxError as fault:
    print("syntax:", fault.msg)
>>> uscita
line 7: unknown name, discuont
line 8: unknown name, discount
syntax: '(' was never closed
```

The first mistake is a typing slip. The second is subtler: `discount` exists, and holds only inside the function. Neither was found by running. The missing bracket, instead, stopped the previous phase, which did not even get to the tree.

## Common mistakes {#errori}

::: errore Reported position of an error
The compiler says where it **noticed** the fault. A bracket forgotten on line $10$ is discovered when line $11$ begins with something impossible. If the indicated line looks perfect, the culprit usually sits above.
:::

::: errore Order of reading the errors
After the first error the compiler tries to recover and gropes its way on. Twenty messages are often a single one, the first, followed by its consequences. Correct that one and try again.
:::

::: errore Compiled language and interpreted language
It is a property of the programs that run it. Python translates the text into instructions for a stack machine and then interprets them; there are interpreters for C and compilers for Python.
:::

## Exercises {#esercizi}

::: esercizio Phase that detects an error [base]
For each line of Python say which phase notices, supposing that `a` is $3$: (a) `x = a + * 2`; (b) `x = a ? 2`; (c) `x = a / (a - 3)`; (d) `x = (a + 2) / 2`, written in place of `a + 2 / 2`.
>>> soluzione
**(a)** The syntactic one: the tokens are all good, their row is not. **(b)** The lexical one: `?` is not a sign of Python.
---
**(c)** Execution: a division by zero, which depends on the value. **(d)** None. The program is correct and computes another formula.
:::

::: esercizio Number of components with an intermediate language [base]
A community maintains compilers for $7$ languages and $6$ machines. (a) How many pieces with and without a middle language? (b) How much does it cost to add a language in the two cases? (c) An improvement that shortens the code is written in the middle language: how many pairs benefit from it?
>>> soluzione
**(a)** $42$ without, $13$ with. **(b)** Six translators, or one front half.
---
**(c)** All $42$, writing it once. It is the greatest advantage, more than the number of pieces.
:::

::: esercizio Block-structured symbol table [medio]
A block declares `a` and `b`; inside, a second block declares `b` and `c`; inside the second, a third declares `a`. In every block `a + b` is read. For each say to which declaration the two names lead. In which block is reading `c` an error?
>>> soluzione
**First.** `a` and `b` of the first. **Second.** `a` of the first, `b` of the second.
---
**Third.** `a` of the third, `b` of the second: the search stops at the first table that contains it.
---
**`c`** is unknown in the first block, which does not have the second among its ancestors. In the third it is found by climbing.
:::

::: esercizio Three-address code [medio]
Translate into three-address code `y = (a + b) * (a - b) / 2`. How many intermediate names are needed? Then recognise the expression from which this comes: `t1 = c * c`, `t2 = a - t1`, `t3 = t2 / b`, `z = t3 + a`.
>>> soluzione
**The translation.** `t1 = a + b`, `t2 = a - b`, `t3 = t1 * t2`, `y = t3 / 2`. There are four operations and three intermediate names: the last writes directly into `y`.
---
**Backwards.** Substitute from the end: `z = (a - c * c) / b + a`.
:::

::: esercizio Implicit type conversions [avanzato]
In a language `i` and `j` are integers, and an operation between an integer and a number with a decimal point first converts the integer. (a) How many conversions are needed in `i + 2.5 * j`? (b) And in `i * 2.5 + j * 2.5`? And in `(i + j) * 2.5`? (c) Can a compiler replace the first form with the second?
>>> soluzione
**(a)** The product converts `j`, the sum converts `i`: two. The tree is travelled from the bottom, and every node has the richer type among its children.
---
**(b)** In the first two conversions, two products, one sum. In the second the sum is between integers, then one conversion and one product.
---
**(c)** In general no. The sum between integers may go beyond the [available bits](unit:rappresentazione-dellinformazione-2), and the products with a decimal point [round](unit:rappresentazione-dellinformazione-3) at different points. The two forms are equal for true numbers, and may give different results for those of the machine.
:::

## Did you get it? {#domande}

::: domanda Limits of syntax analysis
Why does syntactic analysis accept `cost = itms * 3`?
(x) Because what counts for it are the kinds of token: name, sign, number. | Which name it is, the next phase looks at.
( ) Because the name is only slightly wrong. | The severity is irrelevant.
( ) Because it corrects similar words by itself. | Some compilers suggest a nearby name, later and without correcting.
:::

::: domanda Addition of a target machine
With a middle language and $5$ languages, a new machine arrives. What must be written?
(x) One back half. | The five languages already reach the middle language.
( ) A new middle language. | Its merit is staying the same.
( ) Five compilers. | They would be needed without the middle language.
:::

::: domanda Compilation and correctness
A program passes all the phases. What do we know?
( ) That it gives the desired result. | The compiler does not know what was wanted.
( ) That it will never stop because of an error. | The faults that depend on the values remain.
(x) That it is written according to the rules and the names have a meaning. | It is a guarantee about the form.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A compiler works in phases: characters, tokens, tree, names and types, middle language, machine.
- Each phase discovers the mistakes visible from its point of view.
- Names are looked up in a stack of tables, from the innermost to the outermost.
- A middle language turns $M\cdot N$ translators into $M+N$ halves.
:::

**Before this lesson**: [Parsers for LL(1) grammars](unit:grammatiche-e-analizzatori-3), [Type systems](unit:lambda-calcolo-tipi-e-correttezza-3).

**After this lesson**: [Code generation](unit:compilatori-2).

**Further reading**: A. V. Aho, M. S. Lam, R. Sethi, J. D. Ullman, *Compilers: Principles, Techniques, and Tools*, 2007; C. Lattner, V. Adve, *LLVM*, 2004.
