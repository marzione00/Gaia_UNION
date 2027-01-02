---
unit: istruzioni-e-assembly-4
titolo: Analysis of compiled code
sottotitolo: Divisions that disappear, loops that become formulas, choices without jumps: what happens between the program and the processor
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Division replaced by a multiplication
A function in C contains a single line: `return x / 10;`. It is compiled with optimisations and the result is examined. There is a multiplication, a shift and the number $14\,757\,395\,258\,967\,641\,293$. The division has disappeared. The result is right for every $x$. How can a multiplication divide by ten?
:::

A modern compiler knows many tricks of this kind. Being able to read what it writes helps to understand why a program is fast or slow, to discover what a program does when its source is missing, to trust a machine only after seeing its evidence.

## The idea in words {#idea}

::: idea A translator who understands the meaning
A scrupulous translator renders a sentence word by word. A good one reads the paragraph, understands what it means, and rewrites it as a local would say it. The compiler without optimisations is of the first kind: every variable has its box in memory, every line becomes its instructions. With optimisations it is of the second: it keeps the **meaning** and changes everything else.
:::

The meaning of a program is what can be observed from outside: the values returned, what is written to disk or to the screen. How many instructions are executed, and in what order, is the translator's business.

The analogy has two limits.

- A human translator guesses intentions. The compiler follows the rules of the language to the letter, and if the program violates them it can draw surprising conclusions from it.
- A shorter translation is usually quicker to read. Code with fewer instructions can be slower, if one of them makes all the others wait.

## The guided experiment {#esperimento}

::: previsione Branch prediction and sorted data
A program adds up, among $65\,536$ random numbers from $0$ to $255$, those from $128$ up. Then the numbers are sorted and the addition is repeated: same code, same instructions, same result. How does the time change?
( ) It stays the same: the instructions are the same.
( ) It falls by a few per cent.
(x) It becomes many times smaller.
( ) It increases, because sorting costs.
>>> esito
On a test machine it goes from $3.8$ to $0.26$ billionths of a second per number: about fifteen times. The processor starts the next instruction before finishing the current one, and at a jump it **bets** on the way. With sorted numbers the bet is almost always won: first all no, then all yes. With random ones it is lost one time in two, and each time the work done in advance is thrown away.
:::

::: laboratorio processore
{"scelte":[{"nome":"dividing by ten by multiplying","codice":["mov rax, 0xCCCCCCCCCCCCCCCD","mul rdi  # 128 bits in rdx and rax","mov rax, rdx","shr rax, 3"],"registri":{"rdi":2026}},{"nome":"the maximum without jumps","codice":["mov rax, rdi","cmp rdi, rsi","cmovl rax, rsi"],"registri":{"rdi":7,"rsi":12}},{"nome":"the sum from 1 to n, without a loop","codice":["lea rax, [rdi - 1]","lea rcx, [rdi - 2]","imul rax, rcx","shr rax, 1","lea rax, [rax + 2*rdi - 1]"],"registri":{"rdi":100}}]}
---
In the first program look at `rdx` after `mul`: how far is it from the result? Try other values of `rdi` by adding a line `mov rdi, …` at the top. In the third recognise the formula: what does it calculate with $n=100$?
:::

The third is what a compiler writes in place of a loop that adds $1+2+\dots+n$. It has recognised the structure of the loop and has replaced it with its closed formula, $\tfrac{(n-1)(n-2)}2+2n-1=\tfrac{n(n+1)}2$.

## The formalism {#formalismo}

::: legge Compiler transformations
- **Variables in registers.** The values used often stay in registers, and memory is touched when needed.
- **Cheaper operations.** $31x$ becomes $32x-x$, a shift and a subtraction; the remainder by $8$ becomes `and` with $7$; division by a constant becomes a multiplication.
- **Work out of the loop.** What gives the same value at every round is calculated once, before.
- **Dissolved functions.** The body of a short function is copied in place of the call, and is often simplified together with what surrounds it.
- **Choices without jumps.** `cmovl`, `sete` and the like calculate both possibilities and keep one.
:::

**The assembly line.** Executing an instruction requires several stages: fetching it, decoding it, executing it, writing its result. With four teams at work on four different instructions one finishes at every clock tick, even though each takes four. It is the same principle as the path split into stretches of [Synchronous memories and the clock signal](unit:logica-digitale-3).

::: lettura A lost bet
{"w":420,"h":248,"items":[{"t":"text","p":[134.5,28],"s":"1","c":"muted","size":14},{"t":"text","p":[167.5,28],"s":"2","c":"muted","size":14},{"t":"text","p":[200.5,28],"s":"3","c":"muted","size":14},{"t":"text","p":[233.5,28],"s":"4","c":"muted","size":14},{"t":"text","p":[266.5,28],"s":"5","c":"muted","size":14},{"t":"text","p":[299.5,28],"s":"6","c":"muted","size":14},{"t":"text","p":[332.5,28],"s":"7","c":"muted","size":14},{"t":"text","p":[365.5,28],"s":"8","c":"muted","size":14},{"t":"text","p":[398.5,28],"s":"9","c":"muted","size":14},{"t":"text","p":[14,61],"s":"cmp","c":"force","size":15,"a":"start","parte":"c"},{"t":"poly","pts":[[119,43],[150,43],[150,67],[119,67]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[134.5,60],"s":"F","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[152,43],[183,43],[183,67],[152,67]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[167.5,60],"s":"D","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[185,43],[216,43],[216,67],[185,67]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[200.5,60],"s":"E","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[218,43],[249,43],[249,67],[218,67]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[233.5,60],"s":"W","c":"force","size":14,"parte":"c"},{"t":"text","p":[14,91],"s":"jl","c":"force","size":15,"a":"start","parte":"c"},{"t":"poly","pts":[[152,73],[183,73],[183,97],[152,97]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[167.5,90],"s":"F","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[185,73],[216,73],[216,97],[185,97]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[200.5,90],"s":"D","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[218,73],[249,73],[249,97],[218,97]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[233.5,90],"s":"E","c":"force","size":14,"parte":"c"},{"t":"poly","pts":[[251,73],[282,73],[282,97],[251,97]],"close":true,"c":"force","w":2,"parte":"c"},{"t":"text","p":[266.5,90],"s":"W","c":"force","size":14,"parte":"c"},{"t":"text","p":[14,121],"s":"guessed","c":"force4","size":15,"a":"start","parte":"x"},{"t":"poly","pts":[[185,103],[216,103],[216,127],[185,127]],"close":true,"c":"force4","w":2,"parte":"x"},{"t":"text","p":[200.5,120],"s":"F","c":"force4","size":14,"parte":"x"},{"t":"poly","pts":[[218,103],[249,103],[249,127],[218,127]],"close":true,"c":"force4","w":2,"parte":"x"},{"t":"text","p":[233.5,120],"s":"D","c":"force4","size":14,"parte":"x"},{"t":"text","p":[14,151],"s":"guessed","c":"force4","size":15,"a":"start","parte":"x"},{"t":"poly","pts":[[218,133],[249,133],[249,157],[218,157]],"close":true,"c":"force4","w":2,"parte":"x"},{"t":"text","p":[233.5,150],"s":"F","c":"force4","size":14,"parte":"x"},{"t":"text","p":[14,181],"s":"right","c":"force","size":15,"a":"start","parte":"g"},{"t":"poly","pts":[[251,163],[282,163],[282,187],[251,187]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[266.5,180],"s":"F","c":"force","size":14,"parte":"g"},{"t":"poly","pts":[[284,163],[315,163],[315,187],[284,187]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[299.5,180],"s":"D","c":"force","size":14,"parte":"g"},{"t":"poly","pts":[[317,163],[348,163],[348,187],[317,187]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[332.5,180],"s":"E","c":"force","size":14,"parte":"g"},{"t":"poly","pts":[[350,163],[381,163],[381,187],[350,187]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[365.5,180],"s":"W","c":"force","size":14,"parte":"g"},{"t":"line","p":[250,34,250,196],"c":"force3","w":2,"dash":true,"parte":"s"},{"t":"text","p":[256,208],"s":"here the way is known","c":"force3","size":14,"parte":"s"},{"t":"text","p":[210,236],"s":"F = fetch  D = decode  E = execute  W = write","c":"muted","size":14}]}
---
$$\parte{c}{\texttt{jl}:\;2\to4}\qquad\parte{s}{t=4}\qquad\parte{g}{5}-3=\parte{x}{2}\;\text{ticks lost}$$

[c] $\texttt{jl}$ : the jump enters at tick $2$ and its condition is known when it is executed, at tick $4$
[s] $t=4$ : the end of tick $4$: only now is it known which way was right
[x] $2$ : the instructions started on a bet, to be thrown away
[g] $5$ : the first right instruction starts at tick $5$, and without the mistake it would have started at $3$
:::

Real pipelines have from fifteen to twenty stages, and a lost bet costs as many ticks. For this reason processors keep the history of recent jumps and usually guess right more than nine times out of ten.

**Asking the system.** A program by itself can only calculate and move data in its own memory. To write on the screen, open a file or finish it must ask the operating system: it puts the number of the service into `rax`, the arguments into the other registers, and executes `syscall`. On Linux service $1$ writes and $60$ ends.

::: approfondimento Speculative execution and side channels
When a bet is lost, the processor erases the early results from the registers. In the fast memory, the cache, a trace nevertheless remains: the data read by mistake are there by now. In January 2018 several research groups made public that by measuring reading times one can discover which data had been touched, and hence reconstruct information that the program had no right to read. They called the attacks Spectre and Meltdown. The contract between programs and processors was respected to the letter, because it says nothing about **time**. It was a lesson on what "the same result" means, and it changed the way of designing processors, compilers and operating systems.
:::

## The proofs {#dimostrazione}

**Dividing by ten by multiplying.** Let $m=\dfrac{2^{67}+2}{10}=14\,757\,395\,258\,967\,641\,293$, an integer. For $0\le x<2^{64}$ we prove that $\Big\lfloor\dfrac{m\,x}{2^{67}}\Big\rfloor=\Big\lfloor\dfrac x{10}\Big\rfloor$.

Substitute $m$: $\dfrac{mx}{2^{67}}=\dfrac x{10}+\dfrac{2x}{10\cdot2^{67}}$. The second term is an error, never negative, and less than $\dfrac{2\cdot2^{64}}{10\cdot2^{67}}=\dfrac1{40}$. The fractional part of $\tfrac x{10}$ is at most $\tfrac9{10}$. Adding less than $\tfrac1{40}$ we stay below the next integer, and the integer part is the same. $\square$

**Why $67$.** `mul` leaves in `rdx` the high $64$ bits of the product, that is $\lfloor mx/2^{64}\rfloor$, and the shift by $3$ divides by a further $2^3$. The number $67=64+3$ is chosen so that $m$ fits in a register and the error stays small enough for every $x$. $\square$

## Worked examples {#esempi}

::: esempio Reconstruction of a compiled function
What does this function, produced by a compiler, do? `test rsi, rsi`; `jle empty`; `xor ecx, ecx`; `xor eax, eax`; `round:` `add rax, [rdi + 8*rcx]`; `inc rcx`; `cmp rsi, rcx`; `jne round`; `ret`; `empty:` `xor eax, eax`; `ret`.

**The arguments.** It uses `rdi` as base and `rsi` as limit: an address and a number, $v$ and $n$.

**The jump backwards.** There is a loop, with `rcx` going from $0$ to $n-1$, and the scale $8$ says $64$-bit integers.

**The result.** `rax` accumulates: it is the sum of the elements, and is $0$ when $n\le0$. In C: `for (i = 0; i < n; i++) s += v[i];`.
:::

::: esempio Effect of compiler optimisations
The same loop compiled without optimisations keeps $i$, $s$, $v$ and $n$ on the stack. At every round the compiler used for this lesson writes ten instructions, and seven touch memory. With optimisations they are four, and only one touches it.

**When the first version is useful.** To look for a mistake line by line: every variable has a fixed address and its value can be read at any moment.

**When the second is useful.** When the program is finished and has to run.
:::

The following program puts almost the whole station together: it divides repeatedly by ten with the multiplication, writes the digits from the last to the first in memory, and asks the system to show them.

```asm Writing a number on the screen
.data
digits: .ascii "....\n"
.text
mov rdi, 2026
lea rsi, digits
add rsi, 4
mov r8, 0xCCCCCCCCCCCCCCCD
again:
mov rax, rdi
mul r8
shr rdx, 3               # q, the quotient by ten
lea rax, [rdx + 4*rdx]
add rax, rax             # 10 q
sub rdi, rax             # the remainder: one digit
add rdi, '0'             # its character
dec rsi
mov byte ptr [rsi], dil
mov rdi, rdx
test rdi, rdi
jne again
mov rax, 1               # service: write
mov rdi, 1               # where: the screen
lea rsi, digits
mov rdx, 5               # how many bytes
syscall
>>> uscita
2026
rax = 5
```

The first line of the output is the number written by the program. The second is `rax` after the system call: the bytes written, five with the newline.

## Common mistakes {#errori}

::: errore Premature manual optimisation
Writing `x << 3` in place of `x * 8` makes the program more obscure and leaves the code produced identical: the compiler knows the trick. The effort pays elsewhere, in the choice of the algorithm and in the order in which the data are visited. Before changing anything we measure.
:::

::: errore Measurement of an eliminated computation
If the result of a calculation is lost, the compiler has the right to remove the calculation. Many speed tests end up timing an empty program. The result must be used, for example by printing it.
:::

::: errore Time estimated from the number of instructions
A division may cost as much as twenty additions, a read from far memory as much as two hundred, a wrong jump as much as fifteen. And four independent instructions may finish in the same tick. The number of lines is weak evidence.
:::

## Exercises {#esercizi}

::: esercizio From assembly to the formula [base]
A function is `mov rax, rdi`, `shl rax, 5`, `sub rax, rdi`, `ret`. Which formula does it calculate? And `mov rax, rdi`, `and eax, 7`, `ret`?
>>> soluzione
**The first.** $32x-x=31x$.
---
**The second.** It keeps the last three bits: the remainder of $x$ divided by $8$, for $x\ge0$.
:::

::: esercizio Cost of mispredictions [base]
A loop has one jump per round. Without mistakes every round lasts $2$ ticks; a lost bet adds $16$. How long does a round last on average if the guess is wrong one time in two? And one time in a hundred?
>>> soluzione
**One in two.** $2+0.5\cdot16=10$ ticks.
---
**One in a hundred.** $2+0.01\cdot16=2.16$. The ratio is about $4.6$: the same calculations, on more predictable data.
:::

::: esercizio Division by three with a reciprocal [medio]
For unsigned $32$-bit $x$ compilers calculate $\lfloor x/3\rfloor$ as $\lfloor mx/2^{33}\rfloor$ with $m=\tfrac{2^{33}+1}3$. Prove that it is correct.
>>> soluzione
**$m$ is an integer.** $2\equiv-1$ modulo $3$, hence $2^{33}\equiv-1$ and $2^{33}+1$ is a multiple of $3$.
---
**The error.** $\tfrac{mx}{2^{33}}=\tfrac x3+\tfrac x{3\cdot2^{33}}$, and the second term is less than $\tfrac{2^{32}}{3\cdot2^{33}}=\tfrac16$.
---
**The conclusion.** The fractional part of $\tfrac x3$ is at most $\tfrac23$, and $\tfrac23+\tfrac16<1$: the integer part stays the same. $\square$
:::

::: esercizio Loop-invariant computation [medio]
The loop `for (i = 0; i < strlen(s); i++)` examines a text of $n$ characters, and `strlen` goes through it all to measure it. How many characters are read in all? How is it rewritten? Why can the compiler sometimes not do it by itself?
>>> soluzione
**The count.** The length is measured at every check, $n+1$ times: about $n^2$ reads plus the $n$ of the body. With $n=10^5$ they are ten billion.
---
**The rewriting.** First calculate `n = strlen(s)` and compare with `n`: about $2n$ reads.
---
**The compiler.** If the body modifies the text, the length could change. To move the calculation one must prove that it stays the same, and in that case the proof is missing.
:::

::: esercizio Replacement of a loop by a formula [avanzato]
A compiler replaces the loop that adds $1^2+2^2+\dots+n^2$ with a formula. Explain how one can recognise that the sum is a polynomial of degree $3$ in $n$ and find it from the values for $n=0,1,2,3$. Why are four values enough?
>>> soluzione
**The recognition.** At every round a polynomial of degree $2$ in the counter is added. A sequence whose differences are a polynomial of degree $d$ is a polynomial of degree $d+1$.
---
**The values.** $0,1,5,14$. The differences are $1,4,9$, then $3,5$, then $2$.
---
**The formula.** $S(n)=0+1\binom n1+3\binom n2+2\binom n3$. With $n=4$: $4+18+8=30=1+4+9+16$. Expanding we find $\tfrac{n(n+1)(2n+1)}6$.
---
**Four are enough.** Two polynomials of degree at most $3$ that agree at four points have a difference with four roots, hence zero. $\square$
:::

## Did you get it? {#domande}

::: domanda Observable behaviour
Can a compiler change the order of the instructions of a program?
(x) Yes, if whoever looks at the results cannot notice. | It is the freedom on which optimisations rest.
( ) No, the order written by the programmer is binding. | What is observed from outside is binding.
( ) Yes, provided the instructions stay the same in number. | Usually the number falls a lot.
:::

::: domanda Predictable branches
Which jump costs almost nothing to a modern processor?
(x) The one at the bottom of a loop of a thousand rounds. | It always goes the same way, except the last time.
( ) The one that depends on a number drawn at random. | It is the worst case: the guess is wrong half of the time.
( ) The one that leads far away in the program. | The distance matters little compared with predictability.
:::

::: domanda Function of system calls
Why does a program not write on the screen by itself, with a series of `mov`?
( ) Because too many instructions would be needed. | The number of instructions would be acceptable: the permission is missing.
(x) Because devices are managed by the system, which accepts requests and checks permissions. | The program sees only its own memory.
( ) Because `mov` works only between registers. | `mov` also writes to memory, that of the program.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A compiler keeps what is observed and freely changes the rest.
- Dividing by a constant is multiplying by a well-chosen number and discarding the low bits.
- Unpredictable jumps cost; sometimes it pays to calculate both ways.
- Everything that leaves the memory of the program goes through a request to the system.
:::

**Before this lesson**: [The stack and calling conventions](unit:istruzioni-e-assembly-3).

**After this lesson**: [The principle of locality](unit:memoria-e-cache-1). To try other programs: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=assembly).

**Further reading**: R. Bryant and D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, chapters 4 and 5; H. Warren, *Hacker's Delight*.
