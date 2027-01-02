---
unit: istruzioni-e-assembly-3
titolo: The stack and calling conventions
sottotitolo: The stack remembers where to return, and an agreement says to whom the registers belong
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Return address
A function that calculates the maximum of two numbers is called from a hundred different points of a program. Every time, once its work is done, it must return exactly to the point from which it was called. How does it know? And if the function calls another, which calls yet another, or if it calls itself?
:::

An ordinary jump forgets where it started. We need to leave a note with the way back, and there can be many notes waiting. Fortunately they are always read in the same order: the last one left is the first.

## The idea in words {#idea}

::: idea A stack of plates
Someone cooking two things at once pauses the first, starts the second, finishes it and resumes the first from where they had left it. If during the second a third arrives, the same is done. The pending jobs pile up: the last one paused is the first resumed. In a processor the pile is an area of memory called the **stack**, and a register, `rsp`, points to the plate on top.
:::

Two moves are enough for everything: `push` places a value on top, `pop` takes it back. Calling a function means placing the return address and jumping. Returning means taking that address back and jumping to it.

The analogy has two limits.

- A stack of plates grows upwards. This one grows towards the **low** addresses: at every `push` register `rsp` decreases by $8$.
- The plates in the middle are out of reach. Here the stack is memory like the rest, and a function reads and writes where it likes, for example at `[rsp + 16]`.

## The guided experiment {#esperimento}

::: previsione Stack depth in a recursion
A function calculates $n!$ by calling itself with $n-1$, down to $1$. Before every call it also places its own $n$. Starting from $n=4$, how many values are on the stack at the highest moment?
( ) $1$, because the function is only one.
( ) $4$
(x) $7$
( ) $24$, like the result.
>>> esito
The calls open together are four, for $n=4,3,2,1$, and each has its return address. The first three have also placed their $n$: $4+3=7$. Then the stack empties in reverse order, and the product is formed on the way back.
:::

::: laboratorio processore
{"scelte":[{"nome":"one call","codice":["mov rdi, 6","call square","mov rbx, rax","jmp done","square:","mov rax, rdi","imul rax, rdi","ret","done:","nop"],"registri":{}},{"nome":"the factorial of four","codice":["mov rdi, 4","call fact","jmp done","fact:","cmp rdi, 1","jg more","mov rax, 1","ret","more:","push rdi","dec rdi","call fact","pop rdi","imul rax, rdi","ret","done:","nop"],"registri":{}}]}
---
Watch the stack as you go on. In the first example, what appears there at the moment of `call`? And what happens at `ret`? In the second count the cells at the highest point, then follow `rax` during the descent. Remove `push rdi` and `pop rdi`: which result comes out, and why?
:::

Removing the saving the result is $1$. Every call uses the same register `rdi`, and when the functions return they find in it the $1$ left by the last one. The stack serves this purpose too: giving every call **its own** copy of the values.

## The formalism {#formalismo}

::: definizione Stack, call, return
- `push a`: `rsp` $\leftarrow$ `rsp` $-8$, then $a$ is written at `[rsp]`.
- `pop a`: $a$ receives `[rsp]`, then `rsp` $\leftarrow$ `rsp` $+8$.
- `call f`: places on the stack the address of the **following** instruction and jumps to $f$.
- `ret`: takes an address off the stack and jumps to it.
:::

The space that a call occupies on the stack is its **frame**: the return address, the saved registers, the local variables. To get more room `rsp` is lowered, with `sub rsp, 32`, and before returning it is raised by the same amount.

::: lettura A frame that is born and disappears
{"w":420,"h":232,"items":[{"t":"text","p":[57,24],"s":"before","c":"ax","size":15},{"t":"rect","p":[12,40,90,34],"c":"muted","o":0.18},{"t":"poly","pts":[[12,40],[102,40],[102,74],[12,74]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[57,62],"s":"the caller","c":"ax","size":13},{"t":"arrow","p":[57,104,57,77],"c":"force4","w":2,"parte":"p"},{"t":"text","p":[57,120],"s":"rsp","c":"force4","size":14,"parte":"p"},{"t":"text","p":[159,24],"s":"after call","c":"ax","size":15},{"t":"rect","p":[114,40,90,34],"c":"muted","o":0.18},{"t":"poly","pts":[[114,40],[204,40],[204,74],[114,74]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[159,62],"s":"the caller","c":"ax","size":13},{"t":"poly","pts":[[114,74],[204,74],[204,108],[114,108]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[159,96],"s":"return","c":"force","size":14,"parte":"r"},{"t":"arrow","p":[159,138,159,111],"c":"force4","w":2,"parte":"p"},{"t":"text","p":[159,154],"s":"rsp","c":"force4","size":14,"parte":"p"},{"t":"text","p":[261,24],"s":"working","c":"ax","size":15},{"t":"rect","p":[216,40,90,34],"c":"muted","o":0.18},{"t":"poly","pts":[[216,40],[306,40],[306,74],[216,74]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[261,62],"s":"the caller","c":"ax","size":13},{"t":"poly","pts":[[216,74],[306,74],[306,108],[216,108]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[261,96],"s":"return","c":"force","size":14,"parte":"r"},{"t":"poly","pts":[[216,108],[306,108],[306,142],[216,142]],"close":true,"c":"force3","w":2,"parte":"s"},{"t":"text","p":[261,130],"s":"saved rbx","c":"force3","size":14,"parte":"s"},{"t":"poly","pts":[[216,142],[306,142],[306,176],[216,176]],"close":true,"c":"force2","w":2,"parte":"l"},{"t":"text","p":[261,164],"s":"local","c":"force2","size":14,"parte":"l"},{"t":"arrow","p":[261,206,261,179],"c":"force4","w":2,"parte":"p"},{"t":"text","p":[261,222],"s":"rsp","c":"force4","size":14,"parte":"p"},{"t":"text","p":[363,24],"s":"after ret","c":"ax","size":15},{"t":"rect","p":[318,40,90,34],"c":"muted","o":0.18},{"t":"poly","pts":[[318,40],[408,40],[408,74],[318,74]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[363,62],"s":"the caller","c":"ax","size":13},{"t":"arrow","p":[363,104,363,77],"c":"force4","w":2,"parte":"p"},{"t":"text","p":[363,120],"s":"rsp","c":"force4","size":14,"parte":"p"}]}
---
$$\parte{p}{\texttt{rsp}}\qquad\parte{r}{\texttt{call}\leftrightarrow\texttt{ret}}\qquad\parte{s}{\texttt{push rbx}\leftrightarrow\texttt{pop rbx}}\qquad\parte{l}{\texttt{sub}\leftrightarrow\texttt{add}}$$

[p] $\texttt{rsp}$ : the top of the stack, drawn here at the bottom because addresses decrease going down
[r] $\texttt{call}\leftrightarrow\texttt{ret}$ : the return address: `call` places it, `ret` takes it back
[s] $\texttt{rbx}$ : the value that belonged to the caller, put in a safe place
[l] $\texttt{sub}\leftrightarrow\texttt{add}$ : room for the local variables, given back before leaving
:::

It remains to share out the registers. A function written in one language must be able to call one written in another, and hence the agreement is the same for everybody. On Linux and macOS, for x86-64, it says this.

| Role | Registers |
|---|---|
| the first six arguments | `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9` |
| the result | `rax` |
| to be returned as they were found | `rbx`, `rbp`, `r12`, `r13`, `r14`, `r15`, `rsp` |
| free: the called function may ruin them | all the others |

There is also an alignment rule: at the moment of every `call` the number in `rsp` must be a multiple of $16$. In our examples we neglect it, because none of the functions uses instructions that require it; in a real program it must be respected.

::: legge Structure of a function
- **Entry.** `push` the registers to be returned that you want to use, and make room for the local variables.
- **Body.** Before calling another function put in a safe place the values needed afterwards: in a register to be returned, or on the stack.
- **Exit.** The result goes into `rax`, the local room is removed, the registers are taken back in **reverse** order, then `ret`.
:::

::: approfondimento Overwriting of the return address
The return address is in the same memory as the local variables. If a function copies a text into a local space of $64$ bytes without checking its length, a longer text goes on past the end and **rewrites the note**: at the moment of `ret` the program jumps where the text says. In November 1988 the first program that spread by itself over thousands of networked computers exploited, among others, a mistake of this kind. Today's defences are several: a secret value placed next to the address and checked before returning; the stack marked as an area from which executing instructions is forbidden; a second stack, kept by the processor, with the ways back alone. The first defence remains checking the length, and the more recent languages do it by themselves.
:::

## The proofs {#dimostrazione}

**The return is the right one.** Let us say that a function is **polite** if at `ret` register `rsp` has the same value as at entry and the cell it points to is untouched. We prove that, if all are polite, every `ret` returns right after the corresponding `call`.

By induction on the depth of the nested calls. A function that calls nobody finds at `[rsp]` what its `call` placed, the address of the following instruction, and jumps there. If a function calls others, each of them, by hypothesis, returns to the right place and leaves `rsp` as it was before its `call`. The cells higher up, including the return address of the first, stay untouched, because every frame lies further down. At the end the first function is in the simple case. $\square$

**Recursion is nothing special.** The argument does not ask the functions to be different. A call to itself creates a new frame like any other, and it is enough that the depth be finite. $\square$

## Worked examples {#esempi}

::: esempio Function calling another function
Write a function that receives $a$ in `rdi` and $b$ in `rsi` and returns $a^2+b^2$, calling `square` twice.

**What must be put in a safe place.** After the first call $b$ and the first result are still needed. `square` may ruin `rsi` and `rax`. We use `rbx`, after saving it.

**The path.** $b$ into `rbx`; first call; the result is placed on the stack; $b$ goes back into `rdi`; second call; the first is taken back and added; `rbx` is returned.
:::

```asm A function that calls another
# rdi = 3, rsi = 4, rbx = 99
call sum
sub rbx, 99              # zero if rbx is back as it was
add rax, rbx
jmp done

sum:
push rbx                 # it belongs to the caller
mov rbx, rsi
call square
push rax                 # the first square
mov rdi, rbx
call square
pop rcx
add rax, rcx
pop rbx
ret

square:
mov rax, rdi
imul rax, rdi
ret

done:
nop
>>> uscita
rax = 25
```

The result is $25$, and the second line checks the politeness: if `rbx` had been ruined the sum would be another.

::: esempio Stack memory used
A recursive function occupies $48$ bytes per call, return included. The typical room for the stack of a program is $8$ MiB. How deep can it go?

**The count.** $8\cdot2^{20}/48\approx174\,000$ nested calls.

**What happens beyond.** `rsp` leaves the permitted area, the processor reports a forbidden access and the system closes the program: it is the famous stack overflow.

**The remedy.** If the recursive call is the last thing the function does, its frame is useless by now, and `call` followed by `ret` can be replaced by a `jmp`. The recursion becomes a loop and the stack stays still.
:::

## Common mistakes {#errori}

::: errore Registers restored in the wrong order
After `push rbx`, `push r12` we must write `pop r12`, `pop rbx`. With the same order the two values are exchanged, the function gives the right result, and it is the caller who goes wrong later.
:::

::: errore Unbalanced stack
A `push` without its `pop` makes `ret` find a datum in place of the address, and the program jumps to an arbitrary point. The mistake shows up far from its cause: counting the entries and the exits is the first check.
:::

::: errore Volatile register after a call
A counter kept in `rcx` survives `square`, which leaves it alone. Replacing `square` with another function the loop goes mad. The agreement counts more than what is observed: if the register is in the list of the free ones, after a call it is to be considered lost.
:::

## Exercises {#esercizi}

::: esercizio Execution of `push` and `pop` [base]
With `rax` $=1$ and `rbx` $=2$ we execute `push rax`, `push rbx`, `pop rax`, `pop rbx`. What do the registers contain? And by how much has `rsp` changed?
>>> soluzione
**The registers.** The first `pop` takes back the last one placed, $2$, and puts it into `rax`. The second puts $1$ into `rbx`: an exchange.
---
**The stack.** Two descents and two ascents of $8$: `rsp` is back as it was.
:::

::: esercizio Callee-saved registers [base]
A function uses `rax`, `rcx`, `r12` and `r13` and calls nobody. Which registers must it save? In which does it find its two arguments?
>>> soluzione
**To be saved.** `r12` and `r13`, which must be returned as they were found. `rax` and `rcx` are free.
---
**The arguments.** In `rdi` and `rsi`.
:::

::: esercizio Maximum of three numbers with two calls [medio]
The function `max` returns the larger of `rdi` and `rsi`. Write `max3`, which receives three numbers in `rdi`, `rsi`, `rdx` and calls it twice.
>>> soluzione
**What is needed afterwards.** The third number: `rdx` is a free register and must be put in a safe place.
---
**The code.** `push rdx`, `call max`, `mov rdi, rax`, `pop rsi`, `call max`, `ret`. The result is already in `rax`.
---
**A saving.** The last two lines reduce to `jmp max`: it will return to the caller itself.
:::

::: esercizio Number of Fibonacci calls [medio]
The function $F(n)$ returns $n$ if $n<2$, otherwise it calls $F(n-1)$ and $F(n-2)$ and adds. How many calls are needed in all for $F(5)$? How many frames are open together, at most? Why are the two numbers so different?
>>> soluzione
**The calls.** $C(0)=C(1)=1$ and $C(n)=1+C(n-1)+C(n-2)$: $3,5,9,15$. Hence $15$.
---
**The frames.** The longest branch is $5,4,3,2,1$: five.
---
**The reason.** The stack holds one path of the tree of calls, time travels them all. The first grows like $n$, the second like $1.618^n$.
:::

::: esercizio Tail-recursion elimination [avanzato]
The function $p(n,r)$ returns $r$ if $n=0$, otherwise $p(n-1,\,n\cdot r)$. Prove that $p(n,1)=n!$, explain why its recursive call can be turned into a jump, and write the loop with $n$ in `rdi` and $r$ in `rax`. Why does the version $n!=n\cdot(n-1)!$ not lend itself?
>>> soluzione
**The value.** We prove $p(n,r)=n!\cdot r$ by induction: $p(0,r)=r$, and $p(n,r)=p(n-1,nr)=(n-1)!\cdot nr=n!\,r$. With $r=1$ we have $n!$.
---
**The jump.** The result of the inner call is already the final one: on return only another return remains. The frame can be reused, changing $n$ and $r$ and going back to the beginning.
---
**The loop.** `again: test rdi, rdi`, `je done`, `imul rax, rdi`, `dec rdi`, `jmp again`, `done: ret`.
---
**The other version.** After the call it still has to multiply by $n$, and hence keep it: the frame is still needed. The extra argument $r$ carries forward the work that the other leaves for the way back. $\square$
:::

## Did you get it? {#domande}

::: domanda Value saved by `call`
Which address ends up on the stack when `call f` is executed?
(x) That of the instruction that follows `call`. | It is the point from which to resume.
( ) That of the function $f$. | That one is needed for jumping, and is in the instruction.
( ) That of `call` itself. | Returning there the function would be called for ever.
:::

::: domanda Rationale of the stack structure
Why are return addresses kept in a stack, while a queue would be unsuitable?
(x) Because the last function called is the first to finish. | The caller always waits for the called.
( ) Because the stack is faster to read. | They are the same memory, with the same speed.
( ) Because the functions are called in alphabetical order. | The order is decided by the program while it runs.
:::

::: domanda Violation of the calling convention
A function uses `rbx` without saving it, and its results are right. Who notices?
( ) The function itself, at the next call. | It starts from scratch, and it needs `rbx` only while working.
( ) The processor, which stops the program. | The processor ignores the agreement: it holds among those who write programs.
(x) The caller, if it was keeping something in `rbx`. | The agreement guaranteed it would find it intact.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- `call` places the way back, `ret` takes it back: a stack, because the last called finishes first.
- Every call has its own frame, and this is why recursion works.
- Arguments in `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9`; result in `rax`; `rbx`, `rbp`, `r12`–`r15` to be returned.
- A call at the bottom of the function can become a jump.
:::

**Before this lesson**: [Memory, comparisons, loops](unit:istruzioni-e-assembly-2), [Recursive definition of a function](unit:ricorsione-1).

**After this lesson**: [Analysis of compiled code](unit:istruzioni-e-assembly-4).

**Further reading**: R. Bryant and D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, chapter 3.
