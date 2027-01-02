---
unit: istruzioni-e-assembly-2
titolo: Memory, comparisons, loops
sottotitolo: How the third element of a list is reached, and how a jump backwards becomes a repetition
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Scan of an array
A sensor has filled the memory with a million measurements, one after the other. They must be added up. A program with a million `add` lines would work, and would take more room than the data. The registers are sixteen. How is a very long list visited with a short program?
:::

Two new abilities are needed. The first is reading memory at a **calculated** address, which changes while the program runs. The second is going back and doing the same lines again, until a condition says stop.

## The idea in words {#idea}

::: idea A street with house numbers
Memory is a very long street in which every house contains one byte, and the house number is its **address**. A $64$-bit number occupies eight houses in a row, and its address is that of the first. In a list the elements live next to one another: if the first is at $4096$, the second is at $4104$, the third at $4112$. To find the one in place $i$ one calculation is enough, $4096+8i$.
:::

To repeat, the postman uses a sign: "if you still have letters, go back to box three". The processor's bookmark can be moved, and moving it backwards creates a loop.

The analogy has two limits.

- A house has an owner and a locked door. In memory anyone with the address can write, within the space of their program, and the neighbour notices late.
- The postman sees when the street ends. The processor gladly reads past the end of the list and finds other data, which look like numbers like the rest.

## The guided experiment {#esperimento}

::: previsione Number of iterations of a loop
A loop starts with `rcx` $=0$. At every round it does its work, then `inc rcx`, then `cmp rcx, 4`, then `jl` to the beginning, which jumps if $rcx<4$. How many times is the work done?
( ) $3$
(x) $4$
( ) $5$
( ) For ever.
>>> esito
The work is done with `rcx` equal to $0,1,2,3$. After the fourth round `rcx` becomes $4$, the comparison fails and we go on. Note one detail: the check is **at the bottom**, hence the work is done at least once even if the list is empty.
:::

::: laboratorio processore
{"scelte":[{"nome":"adding up a list","codice":[".data","marks: .quad 7, 4, 9, 6",".text","lea rdi, marks","xor eax, eax  # the sum","xor ecx, ecx  # the place","again:","add rax, [rdi + 8*rcx]","inc rcx","cmp rcx, 4","jl again"],"registri":{}},{"nome":"finding the largest","codice":[".data","marks: .quad 7, 4, 9, 6",".text","lea rdi, marks","mov rax, [rdi]","mov rcx, 1","again:","mov rdx, [rdi + 8*rcx]","cmp rdx, rax","jle next","mov rax, rdx","next:","inc rcx","cmp rcx, 4","jl again"],"registri":{}}]}
---
Follow `rcx` and say each time which element will be read. In the first program change the $4$ into a $5$: what is read after the end of the list? In the second, how many times is `mov rax, rdx` executed? Change the data so that it happens at every round.
:::

Ten lines are enough for four numbers as for four million: only the limit of the comparison changes. The laboratory finds zeros past the end; on a real machine there would be anything whatever.

## The formalism {#formalismo}

::: definizione Memory operand
Square brackets indicate the contents of memory at an address. The general form is `[base + scale*index + displacement]`, where base and index are registers, the scale is $1$, $2$, $4$ or $8$ and the displacement is a fixed number. The address is $\text{base}+\text{scale}\cdot\text{index}+\text{displacement}$.
:::

::: lettura The third element
{"w":420,"h":196,"items":[{"t":"poly","pts":[[62,74],[134,74],[134,116],[62,116]],"close":true,"c":"muted","w":1.8,"parte":"v"},{"t":"text","p":[98.0,102.0],"s":"7","c":"muted","size":20,"parte":"v"},{"t":"text","p":[98.0,136],"s":"4096","c":"muted","size":14},{"t":"poly","pts":[[134,74],[206,74],[206,116],[134,116]],"close":true,"c":"muted","w":1.8,"parte":"v"},{"t":"text","p":[170.0,102.0],"s":"4","c":"muted","size":20,"parte":"v"},{"t":"text","p":[170.0,136],"s":"4104","c":"muted","size":14},{"t":"poly","pts":[[278,74],[350,74],[350,116],[278,116]],"close":true,"c":"muted","w":1.8,"parte":"v"},{"t":"text","p":[314.0,102.0],"s":"6","c":"muted","size":20,"parte":"v"},{"t":"text","p":[314.0,136],"s":"4120","c":"muted","size":14},{"t":"poly","pts":[[206,74],[278,74],[278,116],[206,116]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[242.0,102.0],"s":"9","c":"force2","size":20,"parte":"e"},{"t":"text","p":[242.0,136],"s":"4112","c":"muted","size":14},{"t":"arrow","p":[62,34,62,70],"c":"force","w":2.4,"parte":"b"},{"t":"text","p":[62,26],"s":"rdi = 4096","c":"force","size":16,"parte":"b"},{"t":"arrow","p":[66,160,202,160],"c":"force3","w":2.4,"parte":"i"},{"t":"text","p":[134,182],"s":"rcx = 2,  2 · 8 = 16","c":"force3","size":15,"parte":"i"},{"t":"arrow","p":[242.0,34,242.0,70],"c":"force2","w":2.4,"parte":"e"},{"t":"text","p":[248.0,26],"s":"[rdi + 8*rcx] = 9","c":"force2","size":16,"parte":"e"}]}
---
$$\parte{e}{\texttt{[rdi + 8*rcx]}}\;:\;\parte{b}{4096}+\parte{i}{8\cdot2}=4112$$

[b] $4096$ : the base: the address of the first element
[i] $8\cdot2$ : the index times the size of an element, in bytes
[e] $4112$ : the address of the element in place $2$, that is the third; reading it we find $9$
[v] $7,4,9,6$ : the data, next to one another, each eight bytes long
:::

How many bytes are read is told by the register: `rax` asks for $8$, `eax` $4$, `ax` $2$, `al` $1$. To bring a byte into a large register `movzx` is used, which fills with zeros, or `movsx`, which copies the sign. If the size stays ambiguous, as in `[rdi]` $\leftarrow0$, it is written: `mov qword ptr [rdi], 0`.

**The flags.** Arithmetic operations leave a trace in four bits: `ZF`, zero result; `SF`, first bit on; `CF`, unsigned carry; `OF`, signed overflow. The instruction `cmp a, b` calculates $a-b$, **discards the result** and keeps the flags. A conditional jump reads them.

| After `cmp a, b` | Signed | Unsigned |
|---|---|---|
| jump if $a=b$, if $a\neq b$ | `je`, `jne` | `je`, `jne` |
| jump if $a<b$, if $a\le b$ | `jl`, `jle` | `jb`, `jbe` |
| jump if $a>b$, if $a\ge b$ | `jg`, `jge` | `ja`, `jae` |

The `l` stands for *less*, the `b` for *below*. How $a<b$ is derived from the flags is proved by the last exercise of [Signed integers and two's complement](unit:rappresentazione-dellinformazione-2): signed $SF\neq OF$, unsigned $CF=1$.

::: legge Translation of choices and loops
- A **choice** jumps over the lines to be avoided: comparison, jump with the **opposite** condition, lines of the true case, exit label.
- A **loop** is a label, a body, a comparison and a jump backwards. To respect the case of zero repetitions we jump at once to the comparison, placed at the bottom.
:::

::: approfondimento Vector instructions
Many processors have wide registers, of $256$ or $512$ bits, which contain four or eight numbers side by side. A single instruction adds them all, each with its partner. The loop that adds a million measurements can thus go on by eight at a time: the rounds become one hundred and twenty-five thousand, and at the end the eight partial sums are added. Compilers do it by themselves when they can prove that the result is the same. With integers the order of the additions is indifferent and the proof is easy. With floating-point numbers changing the order changes the last digits, and the compiler asks for permission.
:::

## The proofs {#dimostrazione}

**The loop really adds everything.** Let $v_0,\dots,v_{n-1}$ be the elements, $n\ge1$. We prove a statement true **every time** we pass the label `again`: "`rax` $=v_0+\dots+v_{k-1}$, where $k$ is the value of `rcx`". Such a statement is called an **invariant**.

**At the start** $k=0$ and the empty sum is $0$: true. **One round** adds $v_k$ to `rax` and takes `rcx` to $k+1$: the statement holds with $k+1$ in place of $k$. **At the exit** `rcx` $=n$, and the invariant says that `rax` $=v_0+\dots+v_{n-1}$. $\square$

**The loop ends.** The quantity $n-k$ is a positive integer at the start of every round and decreases by one. Sooner or later it is $0$. The two proofs together, invariant and decreasing quantity, are the general way of trusting a loop. It is induction, dressed as a program. $\square$

## Worked examples {#esempi}

::: esempio Counting a character in a string
A text is a row of bytes that ends with a zero, as is customary in C. The address is in `rdi`. How many times does the letter "a" appear?

**Reading a byte.** `movzx ecx, byte ptr [rdi]`: one byte, lengthened with zeros.

**Ending.** `test ecx, ecx` sets `ZF` if the byte is zero, and `je` leads to the exit.

**Counting.** `cmp ecx, 'a'`, then `jne` jumps over the increment. Finally `inc rdi`: here it is the address itself that walks, and an index is superfluous.
:::

```asm Counting a letter
.data
phrase: .asciz "banana e arancia"
.text
lea rdi, phrase
xor eax, eax              # how many so far
again:
movzx ecx, byte ptr [rdi]
test ecx, ecx
je done                   # zero: the text is over
cmp ecx, 'a'
jne next
inc rax
next:
inc rdi
jmp again
done:
nop
>>> uscita
rax = 6
```

::: esempio Signed and unsigned comparison
In `rdi` there is $-1$ and in `rsi` there is $1$. After `cmp rdi, rsi`, do `jl` and `jb` jump?

**Signed.** $-1<1$: `jl` jumps.

**Unsigned.** The same row of bits is worth $2^{64}-1$, the largest number there is, and `jb` stays put. The comparison is one; it is the jump that chooses the reading.

**A trick that follows.** To check $0\le i<n$ a single `cmp rdi, rsi` followed by `jae` is enough: a negative index, read unsigned, is gigantic and is rejected together with those that are too large.
:::

## Common mistakes {#errori}

::: errore Omitted element size
`[rdi + rcx]` moves on by one byte at a time. On eight-byte numbers it reads pieces of two neighbouring numbers, and the result looks random. The scale must be the size of the element.
:::

::: errore Off-by-one error in a loop bound
A list of $n$ elements has the places from $0$ to $n-1$. With `jle` in place of `jl` place $n$ is read too, which belongs to somebody else. In reading a wrong number is obtained; in writing the neighbour's data are ruined, and it is the door through which many cyberattacks have come in.
:::

::: errore Flags altered before the jump
Between `cmp` and the jump that uses it care is needed. Almost all arithmetic operations rewrite the flags: an `add` in between makes the jump decide on the sum. `mov` and `lea` leave them as they are.
:::

## Exercises {#esercizi}

::: esercizio Address of an element [base]
A list of $4$-byte integers begins at address $2000$. At which address is the element in place $15$? Which operand reaches it, with the base in `rbx` and the index in `rsi`?
>>> soluzione
**The address.** $2000+4\cdot15=2060$.
---
**The operand.** `[rbx + 4*rsi]`, read into a four-byte register, for example `eax`.
:::

::: esercizio Trace of a loop [base]
With `rax` $=1$ and `rcx` $=5$ we repeat: `add rax, rax`, `dec rcx`, `jne` to the beginning. What is `rax` worth at the end? Which flag does `jne` look at, and who wrote it?
>>> soluzione
**The value.** Five doublings: $2^5=32$.
---
**The flag.** `ZF`, written by `dec rcx`: counting backwards a `cmp` is superfluous.
:::

::: esercizio Absolute value in assembly [medio]
Write the instructions that put into `rax` the absolute value of `rdi`, with a jump. Then write them without jumps, using `cmovl`, which copies only if the condition "less" is true.
>>> soluzione
**With a jump.** `mov rax, rdi`, `cmp rax, 0`, `jge done`, `neg rax`, `done:`.
---
**Without.** `mov rax, rdi`, `mov rdx, rdi`, `neg rdx`, `cmp rdi, 0`, `cmovl rax, rdx`.
---
**A difference.** The second version always calculates the opposite, and in exchange the processor does not have to guess the way: how much a wrong guess costs is told by the fourth lesson.
:::

::: esercizio Address in a two-dimensional table [medio]
A table has $R$ rows and $10$ columns of $8$-byte integers, written row after row from `rdi`. At which address is the element of row $i$, in `rsi`, and column $j$, in `rdx`? Reach it with three instructions.
>>> soluzione
**The address.** First there are $i$ rows of $10$ elements and then $j$ elements: $\text{base}+8(10i+j)$.
---
**The instructions.** `imul rsi, 10`, `add rsi, rdx`, `mov rax, [rdi + 8*rsi]`.
---
**A remark.** The number of rows $R$ has disappeared: to find an element we need to know how wide a row is.
:::

::: esercizio Invariant of Euclid's algorithm [avanzato]
The program starts with $a$ in `rax` and $b$ in `rbx`, $a,b>0$. It repeats: `cqo`, `idiv rbx`, `mov rax, rbx`, `mov rbx, rdx`, `cmp rbx, 0`, `jne` to the beginning. Find an invariant, prove that the loop ends, and say what `rax` contains at the end.
>>> soluzione
**One round.** If $a=qb+r$, the pair $(a,b)$ becomes $(b,r)$.
---
**The invariant.** $\gcd(\texttt{rax},\texttt{rbx})$ is always the initial one: a number divides $a$ and $b$ if and only if it divides $b$ and $r=a-qb$.
---
**The end.** `rbx` is an integer never negative and decreases, because $r<b$. When it reaches $0$ we exit, and $\gcd(\texttt{rax},0)=\texttt{rax}$. $\square$
:::

## Did you get it? {#domande}

::: domanda Effects of the `cmp` instruction
After `cmp rax, rbx`, where is the difference between the two registers?
( ) In `rax`. | That is the effect of `sub`.
(x) Nowhere: only the flags of it remain. | They are enough for every comparison.
( ) In memory, on top of the stack. | `cmp` writes only the flags.
:::

::: domanda Register and memory content
`rbx` contains $5000$. What is the difference between `mov rax, rbx` and `mov rax, [rbx]`?
( ) None, the brackets are for the reader. | They change the instruction and its bytes.
(x) The first puts the number $5000$ into `rax`, the second what is in memory at address $5000$. | The brackets open the house at that number.
( ) The second writes the value of `rax` into memory. | To write, memory goes on the left: `mov [rbx], rax`.
:::

::: domanda Unsigned jump on a negative value
A program checks `cmp rdi, 18` and then `jb` to reject minors. Somebody passes $-5$. What happens?
( ) They are rejected, because $-5<18$. | `jl` would do that, which reads with the sign.
( ) The processor reports an error. | To it, it is a row of bits like any other.
(x) They get through, because unsigned $-5$ is an enormous number. | It is worth $2^{64}-5$, well above $18$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Address of an element: base plus index times size in bytes.
- `cmp` writes the flags, the jump reads them; `l` and `g` signed, `b` and `a` unsigned.
- A loop is a jump backwards with a condition.
- An invariant and a decreasing quantity prove that a loop is correct.
:::

**Before this lesson**: [From the program to the instructions](unit:istruzioni-e-assembly-1), [Strong induction and the least element principle](unit:induzione-e-ricorrenze-2).

**After this lesson**: [The stack and calling conventions](unit:istruzioni-e-assembly-3).

**Further reading**: R. Bryant and D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, chapter 3; J. Bentley, *Programming Pearls*, the chapter on the correctness of programs.
