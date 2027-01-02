---
unit: istruzioni-e-assembly-1
titolo: From the program to the instructions
sottotitolo: A processor knows a few hundred simple moves and carries them out one after the other, billions of times per second
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Translation of a formula into instructions
In a program we read $y=3x+z$. The processor that executes it ignores the letters, the equals sign and even the multiplication written in this way. It receives eight bytes: `48 8D 04 7F 48 01 F0 C3`. What do they say? And who wrote them?
:::

Another program wrote them, the compiler, and they say three things: "calculate three times this", "add that", "return to whoever called you". Between the formula and the bytes is a language that a person can read, one line per move. It is called **assembly**, and it is the lowest point at which a program still has a human look.

## The idea in words {#idea}

::: idea A cook with sixteen bowls
A cook works at a small bench, with sixteen numbered bowls. The pantry is huge and far away. He can do few things, all simple: bring an ingredient from the pantry to a bowl, pour one bowl into another, weigh, put away. The recipe is a list of these moves, and a bookmark says which line he has reached.
:::

The bowls are the **registers**, the pantry is the **memory**, the moves are the **instructions**, the bookmark is a special register containing the address of the next instruction. A complicated dish requires more lines, never a complicated move.

The analogy has two limits.

- Pouring one bowl into another empties the first. An instruction that "moves" a value **copies** it: the original stays where it was.
- A cook notices if he is adding salt twice. The processor executes the line it finds, even when it is absurd.

## The guided experiment {#esperimento}

::: previsione Execution of three instructions
Register `rax` contains $10$ and `rbx` contains $3$. In order we execute: `mov rax, rbx`, then `add rbx, rax`, then `sub rax, 1`. What do they contain at the end? In the notation of this lesson the destination is written first.
( ) `rax` $=9$, `rbx` $=13$
(x) `rax` $=2$, `rbx` $=6$
( ) `rax` $=9$, `rbx` $=0$
( ) `rax` $=2$, `rbx` $=3$
>>> esito
The first line copies $3$ into `rax`, and the $10$ is lost. The second adds `rax` to `rbx`: $3+3=6$. The third takes $1$ from `rax`: $2$. Every line sees the registers as the previous one left them.
:::

::: laboratorio processore
{"scelte":[{"nome":"3x + z","codice":["lea rax, [rdi + 2*rdi]  # three times x","add rax, rsi  # plus z"],"registri":{"rdi":4,"rsi":5}},{"nome":"exchanging two values","codice":["mov rax, rdi","mov rdi, rsi","mov rsi, rax"],"registri":{"rdi":7,"rsi":12}},{"nome":"from Celsius to Fahrenheit","codice":["lea rax, [rdi + 8*rdi]  # 9 c","cqo","mov rcx, 5","idiv rcx  # 9 c / 5","add rax, 32"],"registri":{"rdi":25}}]}
---
Before every step say which register will change and what it will be worth. In the second example remove the first line and adjust the others: is it still possible to exchange the values? Then write a program that calculates $5x-z$.
:::

Every instruction changes one or two registers, and leaves all the others as they were. To exchange two values a place to rest is needed, as for exchanging the contents of two glasses; in the proof we see that with a trick we can do without it.

## The formalism {#formalismo}

We use the processors of the **x86-64** family, those of almost all laptops and servers, and the notation called Intel. Phones use the ARM family: other names, same ideas.

::: definizione State of the machine
The state consists of sixteen **registers** of $64$ bits, called `rax`, `rbx`, `rcx`, `rdx`, `rsi`, `rdi`, `rbp`, `rsp` and from `r8` to `r15`; of the register `rip`, which contains the address of the next instruction; of a few bits called **flags**; and of the **memory**, a row of numbered bytes. An **instruction** is a function that turns one state into another.
:::

The processor repeats the same cycle for ever. It **reads** the bytes at address `rip`. It **deciphers** them: which operation, on which registers. It **executes**. It takes `rip` to the next instruction. The cycle is a state machine, like those of [Finite-state machines](unit:logica-digitale-4).

| Instruction | Effect |
|---|---|
| `mov a, b` | copies $b$ into $a$ |
| `add a, b` and `sub a, b` | $a\leftarrow a+b$, $\;a\leftarrow a-b$ |
| `imul a, b` | $a\leftarrow a\cdot b$, the low $64$ bits |
| `inc a`, `dec a`, `neg a` | $a+1$, $\;a-1$, $\;-a$ |
| `and`, `or`, `xor`, `not` | the logical operations, bit by bit |
| `shl a, k`, `sar a, k` | shifts by $k$ places: times $2^k$, divided by $2^k$ |
| `lea a, [b + 2*c + 5]` | calculates $b+2c+5$ and puts it in $a$; the number before $c$ is $1,2,4$ or $8$ |

Division is a case apart: `idiv c` divides by $c$ the $128$-bit number formed by `rdx` and `rax`, and leaves the quotient in `rax` and the remainder in `rdx`. First `cqo` is written, which fills `rdx` with the sign of `rax`.

::: lettura From the line to the bytes
{"w":420,"h":230,"items":[{"t":"text","p":[120,40],"s":"add","c":"force","size":26,"parte":"o"},{"t":"text","p":[192,40],"s":"rax","c":"force2","size":26,"parte":"d"},{"t":"text","p":[220,40],"s":",","c":"muted","size":26},{"t":"text","p":[258,40],"s":"rsi","c":"force3","size":26,"parte":"s"},{"t":"text","p":[120,64],"s":"what","c":"force","size":13,"parte":"o"},{"t":"text","p":[192,64],"s":"where","c":"force2","size":13,"parte":"d"},{"t":"text","p":[258,64],"s":"with what","c":"force3","size":13,"parte":"s"},{"t":"arrow","p":[192,72,330,134],"c":"force2","w":1.8,"parte":"d"},{"t":"arrow","p":[258,72,282,134],"c":"force3","w":1.8,"parte":"s"},{"t":"arrow","p":[120,72,150,134],"c":"force","w":1.8,"parte":"o"},{"t":"poly","pts":[[40,138],[66,138],[66,172],[40,172]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[53.0,160.95],"s":"4","c":"muted","size":17},{"t":"poly","pts":[[66,138],[92,138],[92,172],[66,172]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[79.0,160.95],"s":"8","c":"muted","size":17},{"t":"poly","pts":[[122,138],[148,138],[148,172],[122,172]],"close":true,"c":"force","w":1.8,"parte":"o"},{"t":"text","p":[135.0,160.95],"s":"0","c":"force","size":17,"parte":"o"},{"t":"poly","pts":[[148,138],[174,138],[174,172],[148,172]],"close":true,"c":"force","w":1.8,"parte":"o"},{"t":"text","p":[161.0,160.95],"s":"1","c":"force","size":17,"parte":"o"},{"t":"poly","pts":[[212,138],[234,138],[234,172],[212,172]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[223.0,160.25],"s":"1","c":"muted","size":15},{"t":"poly","pts":[[234,138],[256,138],[256,172],[234,172]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[245.0,160.25],"s":"1","c":"muted","size":15},{"t":"poly","pts":[[256,138],[278,138],[278,172],[256,172]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[267.0,160.25],"s":"1","c":"force3","size":15,"parte":"s"},{"t":"poly","pts":[[278,138],[300,138],[300,172],[278,172]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[289.0,160.25],"s":"1","c":"force3","size":15,"parte":"s"},{"t":"poly","pts":[[300,138],[322,138],[322,172],[300,172]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[311.0,160.25],"s":"0","c":"force3","size":15,"parte":"s"},{"t":"poly","pts":[[322,138],[344,138],[344,172],[322,172]],"close":true,"c":"force2","w":1.8,"parte":"d"},{"t":"text","p":[333.0,160.25],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"poly","pts":[[344,138],[366,138],[366,172],[344,172]],"close":true,"c":"force2","w":1.8,"parte":"d"},{"t":"text","p":[355.0,160.25],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"poly","pts":[[366,138],[388,138],[388,172],[366,172]],"close":true,"c":"force2","w":1.8,"parte":"d"},{"t":"text","p":[377.0,160.25],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"text","p":[66,194],"s":"64 bits","c":"muted","size":13},{"t":"text","p":[148,194],"s":"add","c":"force","size":13,"parte":"o"},{"t":"text","p":[289,194],"s":"rsi = 6","c":"force3","size":13,"parte":"s"},{"t":"text","p":[355,194],"s":"rax = 0","c":"force2","size":13,"parte":"d"},{"t":"text","p":[300,218],"s":"1111 0000 = F0","c":"muted","size":14}]}
---
$$\parte{o}{\texttt{add}}\;\;\parte{d}{\texttt{rax}},\;\parte{s}{\texttt{rsi}}\quad\longrightarrow\quad\texttt{48}\;\;\parte{o}{\texttt{01}}\;\;\texttt{F0}$$

[o] $\texttt{01}$ : the operation code: adds a register to a register
[s] $\texttt{rsi}$ : registers have a number: `rsi` is $6$, $110$ in base two
[d] $\texttt{rax}$ : `rax` is $0$; with the first two bits $11$, "they are two registers", the third byte is obtained
:::

The first byte, `48`, says that we work on $64$ bits. The program that translates every line into its bytes is called an **assembler**. x86-64 instructions take from one to fifteen bytes, and the most common cases cost less: `mov eax, 1` takes five, `xor eax, eax`, which clears the register, two.

::: approfondimento Architecture and compatibility
In the early Sixties every new computer had new instructions, and programs were rewritten at every purchase. On 7 April 1964 IBM announced System/360: small and large machines, built in very different ways, with the **same** list of instructions. A program written for one ran on the others. The list had become a contract between those who make processors and those who write programs, and it is called an **architecture**. That of our laptops descends from a chip of 1978, the 8086, and still keeps its instructions. Inside the processor everything has changed many times; the contract has stayed. Today there is also an open architecture, RISC-V, born at the University of Berkeley in 2010: anyone can build a processor that respects it without asking permission.
:::

## The proofs {#dimostrazione}

**Exchanging without a resting place.** Let $x$ and $y$ be the values of `rdi` and `rsi`. We execute `xor rdi, rsi`, then `xor rsi, rdi`, then `xor rdi, rsi`. After the first line `rdi` $=x\oplus y$. After the second `rsi` $=y\oplus(x\oplus y)=x$, because $y\oplus y=0$. After the third `rdi` $=(x\oplus y)\oplus x=y$. The values are exchanged. $\square$

**Reasoning about a program.** The method just used always holds. Beside every line we write what the registers contain in terms of the initial values, and every instruction turns one description into the next. At the end we read the result, valid for **all** inputs. A test on the computer checks one at a time. $\square$

## Worked examples {#esempi}

::: esempio Decoding of machine code
Decipher `48 8D 04 7F`, `48 01 F0`, `C3`, knowing that $x$ is in `rdi`, $z$ in `rsi` and the result goes into `rax`.

**The first.** `8D` is `lea`. The other two bytes say: destination `rax`, base `rdi`, plus twice `rdi`. In assembly `lea rax, [rdi + 2*rdi]`: $3x$.

**The second.** It is the one in the figure: `add rax, rsi`, hence $3x+z$.

**The third.** `C3` is `ret`, the return. The compiler has avoided the multiplication, which is slower than an addition.
:::

::: esempio Mean of two integers in assembly
Calculate the average of two integers in `rdi` and `rsi`, rounded down.

**The sum.** `lea rax, [rdi + rsi]` calculates and copies in a single move, without touching the inputs.

**The half.** `sar rax, 1` shifts one place to the right keeping the sign. With $27$ and $30$: $57$, then $28$.

**A caution.** For $-7$ the shift gives $-4$, while `idiv` would give $-3$: the first rounds down, the second towards zero.
:::

Here is the third example of the laboratory as a whole program. The first line says what the registers contain at the start; the output is the final value of `rax`.

```asm From Celsius to Fahrenheit
# rdi = 25
lea rax, [rdi + 8*rdi]   # 9 c
cqo                      # the sign of rax fills rdx
mov rcx, 5
idiv rcx                 # quotient in rax
add rax, 32
>>> uscita
rax = 77
```

With $c=25$ we have $225$, then $45$, then $77$. Five instructions, less than ten billionths of a second, almost all spent in the division.

## Common mistakes {#errori}

::: errore Swapped destination and source
`mov rax, rbx` writes into `rax`. In Intel notation the destination comes first, as in $a=b$. There is also the AT&T notation, used by many Unix tools, which puts it last and writes `%` before the registers. Before reading a listing we look at which of the two is in use.
:::

::: errore Register overwritten before use
To calculate $x-z$ and $x+z$ with `sub rdi, rsi` and `add rdi, rsi`, the second line works on $x-z$ and returns $x$. The original value must be copied first, or `lea` is used, which writes elsewhere.
:::

::: errore Division with `rdx` uninitialised
`idiv` also uses `rdx`. If it contains something left from before, the number to be divided is another, enormous, and the program stops with an error or gives an absurd result. Before the division `cqo` always goes.
:::

## Exercises {#esercizi}

::: esercizio Manual execution of a sequence [base]
At the start `rax` $=5$ and `rbx` $=2$. What do they contain after `add rax, rbx`, `imul rbx, rax`, `sub rbx, 4`, `mov rax, rbx`?
>>> soluzione
**Line by line.** `rax` $=7$. `rbx` $=2\cdot7=14$. `rbx` $=10$. `rax` $=10$.
---
**At the end.** Both are worth $10$.
:::

::: esercizio Instructions for $a-b+c$ [base]
Write the instructions for $y=a-b+c$, with $a$, $b$, $c$ in `rdi`, `rsi`, `rdx` and the result in `rax`, leaving the inputs intact.
>>> soluzione
**The lines.** `mov rax, rdi`, `sub rax, rsi`, `add rax, rdx`.
---
**Why the first.** Without the copy the result would destroy $a$.
:::

::: esercizio Multiplication by ten with `lea` [medio]
With two instructions only, and without `imul`, calculate $10x$ in `rax` from $x$ in `rdi`. Then do $7x$.
>>> soluzione
**Ten.** `lea rax, [rdi + 4*rdi]` gives $5x$, then `add rax, rax` doubles.
---
**Seven.** `lea rax, [8*rdi]` gives $8x$, then `sub rax, rdi`.
:::

::: esercizio Encoding of the registers [medio]
Registers `rax`, `rcx`, `rdx`, `rbx`, `rsp`, `rbp`, `rsi`, `rdi` have the numbers from $0$ to $7$. Operation `01` is addition, `29` subtraction. Which instructions are `48 01 D8` and `48 29 F7`? Which bytes does `add rsi, rax` have?
>>> soluzione
**The first.** `D8` $=11\,011\,000$: source $3$, `rbx`, destination $0$, `rax`. It is `add rax, rbx`.
---
**The second.** `F7` $=11\,110\,111$: source $6$, `rsi`, destination $7$, `rdi`. It is `sub rdi, rsi`.
---
**The last.** Source `rax` $=000$, destination `rsi` $=110$: $11\,000\,110=$ `C6`. The bytes are `48 01 C6`.
:::

::: esercizio Registers needed for an expression [avanzato]
A formula is a tree: the leaves are values to be loaded into a register, the nodes operations between the two branches, which leave the result in one of the two registers. Let $r(t)$ be the minimum number of registers to calculate the tree $t$. Prove that if the two branches require $p$ and $q$ with $p\neq q$, then $r=\max(p,q)$, and if $p=q$ one more is needed. How many does $(a+b)\cdot(c+d)$ want?
>>> soluzione
**Different branches.** Let $p>q$. First calculate the branch of $p$; one register stays occupied by the result, and $p-1\ge q$ are free for the other branch. $p$ are enough, and fewer is impossible.
---
**Equal branches.** While the second is calculated, the result of the first occupies a register: $q+1$ are needed. With those it can be done. Mixing the two calculations keeps even more registers occupied.
---
**The example.** A leaf wants $1$, $a+b$ wants $2$, and so does $c+d$: $3$ in all. With sixteen registers formulas with tens of thousands of leaves can be calculated, and compilers use this rule. $\square$
:::

## Did you get it? {#domande}

::: domanda Effect of `mov` on the source
After `mov rcx, rdx`, what does `rdx` contain?
( ) Zero. | Moving a value, here, means copying it.
( ) The old value of `rcx`. | It would be an exchange, which requires other instructions.
(x) What it contained before. | Only the destination, `rcx`, changes.
:::

::: domanda Stability of the instruction set
A program compiled ten years ago for x86-64 runs on a processor of the same family released today. Why?
( ) Because the internal circuits have stayed the same. | They have changed many times.
(x) Because the list of instructions and their effect have remained valid. | It is what is called an architecture.
( ) Because the operating system translates it again. | Its bytes are executed as they are.
:::

::: domanda Function of the `lea` instruction
What does `lea rax, [rbx + 4*rcx]` do?
( ) It copies into `rax` what is in memory at address $b+4c$. | `mov` with the same brackets would do that.
(x) It puts the number $b+4c$ into `rax`. | It calculates the address and stops there, without opening memory.
( ) It adds `rbx` to `rax` four times. | The old value of `rax` is ignored.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Read, decipher, execute, move on: the cycle of the processor.
- An instruction transforms the state: registers, flags, memory, `rip`.
- In Intel notation the destination is the first, and `mov` copies.
- The architecture is the contract between the bytes of a program and whoever executes them.
:::

**Before this lesson**: [Finite-state machines](unit:logica-digitale-4), [Signed integers and two's complement](unit:rappresentazione-dellinformazione-2).

**After this lesson**: [Memory, comparisons, loops](unit:istruzioni-e-assembly-2). To write longer programs there is the assembly laboratory of [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=assembly).

**Further reading**: R. Bryant and D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, chapter 3.
