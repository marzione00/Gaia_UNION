---
unit: sistemi-operativi-4
titolo: Process creation and safe file writing
sottotitolo: What happens between the enter key and the first result, and how a file survives a power cut
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Execution of a command
You write `count report.txt` in a terminal and press enter. After a moment a number appears. In between a program asked for another to be started, somebody found a file by name among a million, checked that you could read it, and the result reached the screen. Who did what? And if halfway through saving that file the power had failed, what would you have found on switching on again?
:::

None of these jobs can be done by a program alone. They all go through a small group of requests to the operating system, a few hundred in all, almost unchanged since the Seventies. With about ten of them the whole scene is explained.

## The idea in words {#idea}

::: idea A counter with a glass
In a bank the money is behind a glass. The customer fills in a form, passes it underneath, and waits. The clerk checks signature and entitlement, carries out the operation, returns a receipt. The customer never enters the vault. A program is the customer, the **kernel** of the operating system is the clerk, the form is a **system call**.
:::

The glass is a bit inside the processor. When it is on all the instructions can be executed and the devices can be touched. When it is off the dangerous instructions are forbidden. Programs run with the bit off, and the only way of switching it on is the instruction `syscall`, which at the same time **jumps** to a point chosen by the kernel. One can enter only through the door with the clerk.

The analogy has two limits.

- The clerk is a different person from the customer. The kernel works on the same processor, in place of the program, with a memory that the program does not see.
- One goes to the counter rarely. A program makes thousands of requests per second, and each costs as much as a few hundred additions: it pays to gather them.

## The guided experiment {#esperimento}

::: previsione Return value of `fork`
The call `fork` creates a copy of the process that executes it. The copy has its own memory and resumes from the same point. A program has `x` equal to $1$, calls `fork`, and the copy adds $41$ to `x`. What is `x` worth in the original process?
(x) $1$
( ) $42$
( ) It depends on who gets there first.
( ) `x` disappears, because it belongs to the copy.
>>> esito
After `fork` there are two processes, each with its own home: same address for `x`, two different frames as soon as one of the two writes. The copy's change stays its own. To communicate the two must ask the system for a channel.
:::

::: laboratorio processore
{"codice":[".data","greeting: .ascii \"Hey!\\n\"",".text","mov rax, 1  # service 1: write","mov rdi, 1  # on which channel","lea rsi, greeting","mov rdx, 5  # how many bytes","syscall","mov rax, 60  # service 60: end","mov rdi, 0  # code: all well","syscall"],"registri":{}}
---
It is the smallest program that says something. Move forward to the first `syscall`: before that line the registers fill and nothing happens outside. What does `rax` contain right after? Reduce the number of bytes: what is seen? Remove the last three lines: how does the program end?
:::

The system's answer arrives in `rax`: how many bytes were really written. A careful program always checks it, because the disk may be full and the channel closed.

## The formalism {#formalismo}

::: definizione System calls for processes
- `fork` creates a copy of the process. To the parent it returns the child's number, to the child it returns $0$: this is how each knows who it is.
- `exec` replaces the program inside the process: same home, new furniture. If it succeeds, the previous program is over.
- `exit` ends the process and leaves a number, $0$ if all went well.
- `wait` stops the parent until a child ends, and hands it that number.
:::

::: lettura How a program is born
{"w":420,"h":186,"items":[{"t":"text","p":[14,22],"s":"the terminal","c":"force","size":15,"a":"start","parte":"p"},{"t":"line","p":[14,60,150,60],"c":"force","w":3,"parte":"p"},{"t":"line","p":[150,60,330,60],"c":"force","w":1.6,"dash":true,"parte":"w"},{"t":"line","p":[330,60,408,60],"c":"force","w":3,"parte":"p"},{"t":"circle","p":[96,60,5],"c":"force3","parte":"f"},{"t":"text","p":[96,46],"s":"fork","c":"force3","size":15,"parte":"f"},{"t":"circle","p":[150,60,5],"c":"force3","parte":"w"},{"t":"text","p":[150,46],"s":"wait","c":"force3","size":15,"parte":"w"},{"t":"arrow","p":[96,66,120,138],"c":"force3","w":2,"parte":"f"},{"t":"line","p":[120,146,190,146],"c":"force","w":3,"parte":"f"},{"t":"text","p":[130,170],"s":"a copy","c":"force","size":14,"parte":"f"},{"t":"circle","p":[190,146,5],"c":"force4","parte":"e"},{"t":"text","p":[190,132],"s":"exec","c":"force4","size":15,"parte":"e"},{"t":"line","p":[195,146,300,146],"c":"force2","w":3,"parte":"e"},{"t":"text","p":[265,170],"s":"the new program","c":"force2","size":14,"parte":"e"},{"t":"circle","p":[300,146,5],"c":"force4","parte":"x"},{"t":"text","p":[322,134],"s":"exit","c":"force4","size":15,"a":"start","parte":"x"},{"t":"arrow","p":[304,140,328,68],"c":"force4","w":2,"parte":"x"}]}
---
$$\parte{f}{\texttt{fork}}\;\to\;\parte{e}{\texttt{exec}}\;\to\;\parte{x}{\texttt{exit}}\;\to\;\parte{w}{\texttt{wait}}$$

[p] the terminal : a program like the others, which reads commands and starts new ones
[f] $\texttt{fork}$ : from one process we get two; for a moment they are identical
[e] $\texttt{exec}$ : the copy loads the requested program and forgets the old one
[w] $\texttt{wait}$ : the parent sleeps; an `&` at the end of the command tells it to go on without waiting
[x] $\texttt{exit}$ : the exit code wakes the parent, which shows the cursor again
:::

Between `fork` and `exec` the copy can prepare the environment: for example open a file in place of the screen. This is how `count report.txt > result.txt` works, and the program `count` is unaware of it.

**Files.** For the system a file is a row of bytes with a **card**, called an *inode*: owner, permissions, length, dates, and the list of the disk blocks that contain it. The name is missing from the card. The names are in the **directories**, which are special files with rows "name, card number". To find `/home/ada/report.txt` the main directory is read, `home` is looked for in it, that one is read, and so on.

The card contains few block addresses, enough for small files. For large ones it contains the address of a block full of addresses, and then of a block of blocks of addresses. It is the same idea as page tables: a tree that grows only where needed.

::: legge Atomic replacement of a file
To save a new version of a file: write the content into a temporary file in the same directory; ask the system to take it really to disk, with `fsync`; **rename** the temporary one with the final name. The system guarantees that the renaming happens completely or not at all. An operation of this kind is called **atomic**.
:::

::: approfondimento Containers and isolation
A process sees the world through system calls: the list of files, of processes, of network cards. If the kernel answers that process with **different** lists, the process believes it is on another machine. On Linux these separate lists are called namespaces, and together with limits on memory and processor they form a container. Inside, the first process has number $1$, the main directory is an ordinary directory of the real disk, and the network has an address of its own. A container starts in a fraction of a second, because it is a process like the others. A **virtual machine** goes deeper: it pretends to be a whole computer, on which its own kernel starts. It isolates more and weighs more. Most network services today run in containers, often inside virtual machines.
:::

## The proofs {#dimostrazione}

**Saving safely.** Look at what is found by whoever opens the file after an interruption at any moment. **Before** the renaming the final name still leads to the old card, intact: the old version is read, and a temporary file is left over to be deleted. **After** the renaming the name leads to the new card, and its content was already on disk thanks to `fsync`: the new version is read. **During** the renaming, by the guarantee, we are in one of the two cases. A half-finished version is impossible. $\square$

**How the system guarantees "all or nothing".** Before touching the directories it writes in a dedicated area, the **journal**, the complete list of the changes, and at the end a closing mark. Then it carries them out. On switching on again it rereads the journal. If the mark is missing, it discards the list: the directories had not been touched yet. If it is there, it carries out all the changes again, even those already done: writing twice the same value in the same place leaves the same result. $\square$

## Worked examples {#esempi}

::: esempio Links and the name counter
In the directory there are the rows "`a`, card $77$" and "`b`, card $77$". `a` is deleted. What happens to the content?

**The deletion.** The row of the directory is removed, and the counter of names in the card goes from $2$ to $1$.

**The content.** It stays, reachable as `b`. The blocks are freed when the counter reaches zero and no process keeps the file open. This is why a deleted log can go on occupying the disk until the program that writes it is restarted.
:::

::: esempio Maximum size of a file
A card has twelve direct addresses, one to a block of addresses, one with two levels, one with three levels. Blocks are of $4$ KiB and an address takes $4$ bytes.

**How many per block.** $4096/4=1024$ addresses.

**The contributions.** Direct: $48$ KiB. One level: $1024\cdot4$ KiB $=4$ MiB. Two levels: $4$ GiB. Three levels: $4$ TiB.

**The lesson.** The ceiling is a little above $4$ TiB, and a one-page file is reached without intermediaries. Most files are small, and the design favours them.
:::

The program really creates a child, talks to it through a channel, then shows two names for the same card and a safe save.

```python Parents, children, cards
import os
import tempfile

reading, writing = os.pipe()
x = 1
child = os.fork()
if child == 0:
    x += 41
    os.write(writing, f"in the child x = {x}".encode())
    os._exit(7)
os.close(writing)
print(os.read(reading, 100).decode())
_, status = os.waitpid(child, 0)
print("in the parent x =", x, "| exit code", os.waitstatus_to_exitcode(status))

with tempfile.TemporaryDirectory() as directory:
    os.chdir(directory)
    with open("a", "w", encoding="utf-8") as f:
        f.write("old")
    os.link("a", "b")
    print(os.stat("a").st_ino == os.stat("b").st_ino, os.stat("a").st_nlink)

    with open("a.tmp", "w", encoding="utf-8") as f:
        f.write("new")
        f.flush()
        os.fsync(f.fileno())
    os.replace("a.tmp", "a")
    print(open("a").read(), open("b").read(), os.stat("b").st_nlink)
    os.chdir("/")
>>> uscita
in the child x = 42
in the parent x = 1 | exit code 7
True 2
new old 1
```

The child has changed its own `x` and left the parent's intact. In the second part the renaming has tied the name `a` to a new card: whoever reads `b` still finds the old version, left with a single name.

## Common mistakes {#errori}

::: errore Write left in kernel memory
When `write` returns, the bytes are in the memory of the kernel, which will take them to disk at leisure, even after half a minute. If the power fails before, they are lost. For important data `fsync` is asked for and its answer awaited.
:::

::: errore Direct rewriting of a file
Opening a file for writing **empties** it at once. Between that moment and the end of the save, an error leaves an empty or half-finished file, and the old version is already gone. Going through the temporary file costs one more line.
:::

::: errore Ignored exit code
A program that fails says so with a number different from zero, and often in silence. A sequence of commands that goes on regardless can delete the originals after a copy that never succeeded.
:::

## Exercises {#esercizi}

::: esercizio Number of processes created by `fork` [base]
A program executes `fork` three times in a row, without checking the result. How many processes are there at the end? And if each then writes one line, how many lines appear, and in what order?
>>> soluzione
**The processes.** Every call is executed by all those present and doubles them: $2^3=8$.
---
**The lines.** Eight. The order is decided by whoever hands out the processor, and can change at every run.
:::

::: esercizio Path resolution [base]
How many cards and how many directories are read, starting from the card of the main directory, to arrive at the card of `/home/ada/report.txt`? Why is the second time almost instantaneous?
>>> soluzione
**The path.** Card and content of `/`, of `home`, of `ada`, then the card of the file: four cards and three directories.
---
**The second time.** Cards and directories read recently have stayed in memory. It is a cache again.
:::

::: esercizio Batching of writes [medio]
A system call costs about $200$ ns, and copying a byte $0.1$ ns. How long does it take to write a file of a million bytes with one call per byte? And in pieces of $4096$? At which size does the call cost as much as the copy?
>>> soluzione
**One byte at a time.** $10^6\cdot200.1$ ns $\approx0.2$ seconds.
---
**In pieces.** $245$ calls: $49\,000+100\,000$ ns, about $0.15$ ms. Over a thousand times less.
---
**Breaking even.** $0.1\,n=200$: two thousand bytes. Libraries gather a few thousand bytes by themselves before calling.
:::

::: esercizio Communication through a pipe [medio]
In the command `generate | filter` the system creates a channel with a memory of $64$ KiB. What happens if `generate` is much faster? And if `filter` ends at once? What is the advantage over writing a temporary file and reading it afterwards?
>>> soluzione
**The writer is fast.** When the channel is full `write` stops it, and wakes it as soon as room is freed: the two go at the pace of the slower.
---
**The reader ends.** At the next write the first receives a notice that nobody is listening, and usually ends.
---
**The advantage.** They work together, the first result comes out at once, and $64$ KiB are enough even for infinite data.
:::

::: esercizio Idempotence of a journal [avanzato]
The journal contains the row "add $10$ to the length of the file". The machine switches off halfway and on switching on again everything is carried out again. Why is this row dangerous? How should it be written? Prove that with the right form the recovery works even if the power fails **during** the recovery, as many times as we like.
>>> soluzione
**The danger.** If the change had already been carried out, doing it again adds $10$ twice.
---
**The right form.** "The length **is** $310$": the final value in place of the difference.
---
**The proof.** Every row $r_i$ writes fixed values in fixed places. Carrying out $r_1,\dots,r_m$ and then starting again from $r_1$ gives in the end, in every place, the value of the last row that concerns it, whatever it contained before. An interrupted recovery leaves the places in any state whatever, and the journal intact; the next recovery takes them all to the final state. It holds for any number of interruptions, provided sooner or later one recovery reaches the end. $\square$
:::

## Did you get it? {#domande}

::: domanda Effect of `exec` on the process
A process calls `exec` successfully. What is left of the program that made the call?
(x) Nothing: the process executes the new program from the beginning. | The process number and the open files remain.
( ) It resumes from the next line when the new one ends. | For this `fork` is used first, and the parent waits.
( ) It continues in parallel with the new one. | Two programs together require two processes.
:::

::: domanda Permission check in the kernel
A badly written program tries to read a confidential file. Where is it stopped?
( ) In the library of the language. | A library can be bypassed: it runs with the same powers as the program.
( ) In the disk, which recognises the user. | The disk obeys the kernel and ignores users.
(x) In the kernel, which compares the request with the permissions on the card. | It is the only road to the disk.
:::

::: domanda Interruption during an atomic save
With saving by renaming the power fails while the temporary file is being written. What does the user find?
(x) The previous version, whole. | The final name still leads to the old card.
( ) No file with that name. | The name moves only at the end, in one stroke.
( ) A mixed file, half old and half new. | The two contents are in different blocks.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A program asks, the kernel checks and executes: `syscall` is the only door.
- `fork` copies, `exec` replaces, `exit` ends, `wait` waits.
- Names are in the directories, data and permissions in the cards.
- Temporary file, `fsync`, rename: a save that withstands any interruption.
:::

**Before this lesson**: [Page replacement policies](unit:sistemi-operativi-3), [Analysis of compiled code](unit:istruzioni-e-assembly-4).

**After this lesson**: [Layered protocols and packet switching](unit:reti-1). The journal comes back in [Transactions](unit:basi-di-dati-4).

**Further reading**: W. Stevens and S. Rago, *Advanced Programming in the UNIX Environment*; R. Arpaci-Dusseau and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, the part on persistence.
