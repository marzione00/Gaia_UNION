---
unit: sistemi-operativi-2
titolo: Virtual memory
sottotitolo: The addresses a program uses are fictitious, and a table turns them into the real ones: so nobody can enter somebody else's home
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Virtual and physical addresses
The same program is started twice. Each of the two copies writes a number at address $4\,210\,688$, its own, and then rereads it. The first finds $1$, the second finds $2$, for as long as we like. In a computer there is a single memory. How can two different values be at the same address?
:::

That address is an illusion, prepared with care. Every program believes it has the whole memory for itself, in order, starting from zero. The processor, at every read and at every write, translates the fictitious address into a real one, with a different table for each process.

## The idea in words {#idea}

::: idea The rooms of a hotel
In a tour group every guest has a personal sheet: "room 1, room 2, room 3". At the reception a register says that Ada's room $1$ is really $407$, and Bruno's room $1$ is $112$. Ada says "I am going to room $1$" and always ends up in her own. Number $112$ is missing from her sheet, so she cannot even name it.
:::

Translating every single address would require a register as large as the memory. We translate by pieces, usually of $4096$ bytes, called **pages**. Within a page the order is preserved, and it is enough to know where it begins.

The analogy has two limits.

- A guest asks at reception once. A program asks for a translation at every memory access, billions per second, and the register must be consulted in a fraction of a nanosecond.
- In a hotel every room belongs to one guest. Here the same real page can appear in the registers of many, for example the one with the code of a shared library, provided nobody modifies it.

## The guided experiment {#esperimento}

::: previsione Translation of an address
The pages are of $16$ bytes. The table of a program says: page $0$ in frame $5$, page $1$ in frame $2$. Where in the real memory is address $27$ of the program?
( ) At $27$
( ) At $59$
(x) At $43$
( ) At $32$
>>> esito
$27=1\cdot16+11$: it is place $11$ of page $1$. Page $1$ is in frame $2$, which begins at $32$. Hence $32+11=43$. The number of the page changes, the place within the page stays.
:::

::: laboratorio sistema
{"vista":"traduzione","tabella":[5,2,null,7,0,null,3,null],"scarto":4,"quadri":8,"scelte":[{"nome":"a page that is present","indirizzo":27},{"nome":"a page that is absent","indirizzo":37},{"nome":"the last page present","indirizzo":100}]}
---
Change the bits of the address one at a time. Which of them pass into the real address unchanged? What happens when the row of the table is empty? Find two addresses that are neighbours for the program and far apart in real memory.
:::

The last four bits pass intact, the first three are used as a row number. Addresses $15$ and $16$ are neighbours for the program, and in real memory they become $95$ and $32$. An empty row stops everything: the processor calls the operating system.

## The formalism {#formalismo}

::: definizione Virtual addresses, pages, frames
The **virtual address** is the one used by the program, the **physical address** the one of real memory. Virtual memory is divided into **pages** of $2^p$ bytes, physical memory into **frames** of the same size. The **page table** of a process associates to every page its frame, with a few permission bits.
:::

Address $x$ is in page $\lfloor x/2^p\rfloor$, at place $x\bmod2^p$. If the page is in frame $f$, the physical address is $f\cdot2^p+(x\bmod2^p)$. As for the cache, dividing by a power of two is cutting the row of bits.

Every row of the table also carries the **permissions**: it can be read, it can be written, it can be executed, it is reserved for the system. The processor checks them at every access. If the page is missing or the permission is denied it stops and calls the system, with what is called a **page fault**.

::: lettura Two homes, one memory
{"w":420,"h":226,"items":[{"t":"text","p":[74,22],"s":"program 1","c":"force","size":15,"parte":"u"},{"t":"poly","pts":[[44,34],[104,34],[104,64],[44,64]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[74,54],"s":"0","c":"force","size":15,"parte":"u"},{"t":"arrow","p":[106,49,176,169],"c":"force","w":1.8,"parte":"u"},{"t":"poly","pts":[[44,64],[104,64],[104,94],[44,94]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[74,84],"s":"1","c":"force","size":15,"parte":"u"},{"t":"arrow","p":[106,79,176,79],"c":"force","w":1.8,"parte":"u"},{"t":"poly","pts":[[44,94],[104,94],[104,124],[44,124]],"close":true,"c":"muted","w":1,"parte":"u"},{"t":"text","p":[74,114],"s":"·","c":"muted","size":15,"parte":"u"},{"t":"poly","pts":[[44,124],[104,124],[104,154],[44,154]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[74,144],"s":"3","c":"force","size":15,"parte":"u"},{"t":"arrow","p":[106,139,176,109],"c":"force3","w":1.8,"parte":"c"},{"t":"poly","pts":[[44,154],[104,154],[104,184],[44,184]],"close":true,"c":"muted","w":1,"parte":"u"},{"t":"text","p":[74,174],"s":"·","c":"muted","size":15,"parte":"u"},{"t":"text","p":[346,22],"s":"program 2","c":"force2","size":15,"parte":"d"},{"t":"poly","pts":[[316,34],[376,34],[376,64],[316,64]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[346,54],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"arrow","p":[314,49,244,49],"c":"force2","w":1.8,"parte":"d"},{"t":"poly","pts":[[316,64],[376,64],[376,94],[316,94]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[346,84],"s":"1","c":"force2","size":15,"parte":"d"},{"t":"arrow","p":[314,79,244,199],"c":"force2","w":1.8,"parte":"d"},{"t":"poly","pts":[[316,94],[376,94],[376,124],[316,124]],"close":true,"c":"muted","w":1,"parte":"d"},{"t":"text","p":[346,114],"s":"·","c":"muted","size":15,"parte":"d"},{"t":"poly","pts":[[316,124],[376,124],[376,154],[316,154]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[346,144],"s":"3","c":"force2","size":15,"parte":"d"},{"t":"arrow","p":[314,139,244,109],"c":"force3","w":1.8,"parte":"c"},{"t":"poly","pts":[[316,154],[376,154],[376,184],[316,184]],"close":true,"c":"muted","w":1,"parte":"d"},{"t":"text","p":[346,174],"s":"·","c":"muted","size":15,"parte":"d"},{"t":"text","p":[210,22],"s":"memory","c":"ax","size":15},{"t":"poly","pts":[[180,34],[240,34],[240,64],[180,64]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[210,54],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"poly","pts":[[180,64],[240,64],[240,94],[180,94]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[210,84],"s":"1","c":"force","size":15,"parte":"u"},{"t":"poly","pts":[[180,94],[240,94],[240,124],[180,124]],"close":true,"c":"force3","w":2,"parte":"c"},{"t":"text","p":[210,114],"s":"2","c":"force3","size":15,"parte":"c"},{"t":"poly","pts":[[180,124],[240,124],[240,154],[180,154]],"close":true,"c":"muted","w":1},{"t":"text","p":[210,144],"s":"3","c":"muted","size":15},{"t":"poly","pts":[[180,154],[240,154],[240,184],[180,184]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[210,174],"s":"4","c":"force","size":15,"parte":"u"},{"t":"poly","pts":[[180,184],[240,184],[240,214],[180,214]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[210,204],"s":"5","c":"force2","size":15,"parte":"d"}]}
---
$$\parte{u}{0\mapsto4,\;1\mapsto1}\qquad\parte{d}{0\mapsto0,\;1\mapsto5}\qquad\parte{c}{3\mapsto2,\;3\mapsto2}$$

[u] $0\mapsto4$ : the table of the first program: its page $0$ is frame $4$
[d] $0\mapsto0$ : that of the second: same page number, different frame
[c] $3\mapsto2$ : a shared page, for example a read-only library: a single copy for both
:::

**The table is too large.** On x86-64 virtual addresses have $48$ bits and pages $2^{12}$ bytes: the possible pages are $2^{36}$. With $8$ bytes per row the table would take $2^{39}$, that is $512$ GiB for every process. Almost all the rows would be empty, because a program uses few pieces of its space.

A table of tables is used. The $36$ bits are divided into four groups of $9$. The first chooses a row of the topmost table, which says where the table of the second level is, and so on. Tables of which no row is needed are not built at all. Every table has $512$ rows of $8$ bytes: exactly one page.

::: legge Cost of address translation
With four levels every access would require four more for the translation. The processor keeps the recent translations in a small dedicated cache, the **TLB**. If it covers a share $h$ of the accesses, the mean time is $t_m+(1-h)\cdot4\,t_m$, where $t_m$ is the time of one memory access.
:::

With $h=0.99$ the translation costs on average $4\%$ more. It works for the usual reason: a program stays for a long time on the same pages.

::: approfondimento Copy-on-write
To start a program Unix systems create a copy of the process that asks for it. Copying a gigabyte of memory at every start would be absurd, and indeed only the **table** is copied. Parent and child point to the same frames, all marked "read only". As long as they read, the single copy is enough for both. When one of the two writes, the processor denies the permission and calls the system. The system recognises the case, copies that page only, updates the table of the writer and lets it resume. The program notices nothing. The same mechanism allows an enormous file to be opened as if it were already in memory: its pages arrive from the disk one by one, when somebody touches them.
:::

## The proofs {#dimostrazione}

**The isolation.** Let $T_1$ and $T_2$ be the tables of two processes. All the physical addresses that the first can reach are in the frames written in $T_1$, because the processor always goes through the table. If no frame appears in both with write permission, what one writes stays invisible to the other. And neither of the two can change its own table, because the pages that contain it are reserved for the system. $\square$

**How much the tables of tables take.** A program uses $P$ consecutive pages. At the lowest level at most $\lceil P/512\rceil+1$ tables are needed, and at every higher level at most one five-hundred-and-twelfth of the previous one, plus two. With $P=2^{18}$, one gigabyte, they are about $512+2+2+1$ tables of $4$ KiB, two megabytes: a five-hundredth of the memory described. $\square$

## Worked examples {#esempi}

::: esempio Manual translation with $4096$-byte pages
With pages of $4096$ bytes, page `0x403` is in frame `0x1F2`. Translate address `0x403A2C`.

**The cut.** $4096=2^{12}$: twelve bits, that is the last three hexadecimal digits, are the place in the page. The page is `0x403`, the place `0xA2C`.

**The translation.** Change the left part: `0x1F2A2C`. In hexadecimal it is a replacement of digits, and this is why addresses are written this way.
:::

::: esempio Memory covered by the TLB
A TLB has $1536$ translations. How much memory does it cover with pages of $4$ KiB? And with pages of $2$ MiB?

**Small pages.** $1536\cdot4$ KiB $=6$ MiB. A program that jumps at random in ten gigabytes misses almost always here too, besides in the cache.

**Large pages.** $1536\cdot2$ MiB $=3$ GiB. Databases ask for them on purpose. In exchange more is wasted, because a page is occupied whole even if a tiny piece of it is needed.
:::

The program builds a two-level table for two processes, translates, checks the permissions and carries out the postponed copy.

```python Two processes, one memory
PAGE = 16
memory = bytearray(8 * PAGE)
free = [6, 5, 4]

class Process:
    def __init__(self, table):
        self.table = table

    def translate(self, x, write=False):
        high, low, place = x >> 6, x >> 4 & 3, x % PAGE
        row = self.table.get(high, {}).get(low)
        if row is None:
            return None
        if write and row["copy"]:
            old, new = row["frame"] * PAGE, free.pop()
            memory[new * PAGE : (new + 1) * PAGE] = memory[old : old + PAGE]
            self.table[high][low] = {"frame": new, "copy": False}
            return new * PAGE + place
        return row["frame"] * PAGE + place

fresh = lambda: {0: {1: {"frame": 2, "copy": True}}, 3: {0: {"frame": 7, "copy": True}}}
a, b = Process(fresh()), Process(fresh())
print(a.translate(27), b.translate(27), a.translate(37))

memory[a.translate(27, write=True)] = 1
memory[b.translate(27, write=True)] = 2
print(a.translate(27), memory[a.translate(27)])
print(b.translate(27), memory[b.translate(27)])
print("still shared:", a.translate(200) == b.translate(200))
>>> uscita
43 43 None
75 1
91 2
still shared: True
```

At the beginning the two processes share frame $2$. At the first write each receives its own copy: same address $27$, two different places, two values. The page that nobody has modified stays a single one.

## Common mistakes {#errori}

::: errore Virtual memory identified with the disk
The disk space used when memory is full is often called this. Virtual memory is the translation of addresses, and it is always there, even on a machine with abundant memory. Keeping some pages on disk is one of its uses.
:::

::: errore Pointer passed to another process
A pointer makes sense only within the process that created it. In another the same number indicates another page, or none. Between processes data are passed, or the system is asked for a shared area.
:::

::: errore Offset changed by the translation
The table changes only the page number. If a translation made by hand gives an address whose last digits differ from the initial ones, there is a mistake.
:::

## Exercises {#esercizi}

::: esercizio Translation with thousand-byte pages [base]
Pages of $1000$ bytes, to calculate mentally. The table says $0\to3$, $1\to7$, $2$ absent, $3\to0$. Translate $1234$, $3999$ and $2500$.
>>> soluzione
**The first.** Page $1$, place $234$: $7234$.
---
**The second.** Page $3$, place $999$: $999$.
---
**The third.** Page $2$, absent: page fault, the system steps in.
:::

::: esercizio Number of pages and offset bits [base]
A virtual address has $32$ bits and the pages are of $4$ KiB. How many pages are there? How much does a single-level table take, with $4$ bytes per row? And for a hundred processes?
>>> soluzione
**The pages.** $2^{32-12}=2^{20}$, over a million.
---
**The table.** $4$ MiB.
---
**A hundred processes.** $400$ MiB, almost all of empty rows. Here too a table of tables pays.
:::

::: esercizio Mean access time with the TLB [medio]
Memory answers in $100$ ns and the table has four levels. How long does an access last on average with the TLB covering $99.5\%$ of the requests? And with $90\%$? Which coverage keeps the slowdown below $10\%$?
>>> soluzione
**The means.** $100+0.005\cdot400=102$ ns. With $90\%$: $100+40=140$ ns.
---
**The threshold.** $4(1-h)\le0.1$ gives $h\ge0.975$.
:::

::: esercizio Actual cost of copying a process [medio]
A process uses $1$ GiB in pages of $4$ KiB and creates a copy of itself with postponed copying. The copy modifies $100$ pages and ends. How much memory has been copied, tables aside? And if both modified the same $100$ pages? And if the process had pages of $2$ MiB?
>>> soluzione
**Only one side writes.** $100$ pages: $400$ KiB, less than a two-thousandth of the total.
---
**Both.** One copy per page is still enough: whoever writes first receives a new one, the other remains the only owner of the old one and can write in it.
---
**Large pages.** With $100$ scattered writes up to $200$ MiB are copied. Postponed copying prefers small pages.
:::

::: esercizio Number of table levels [avanzato]
Pages of $2^p$ bytes, rows of $8$ bytes, addresses of $n$ bits. Every table must fit in a single page. How many levels are needed? Calculate for $n=48$ and $n=57$ with $p=12$, and for $n=48$ with $p=14$. What is gained and what is lost with larger pages?
>>> soluzione
**In general.** A page contains $2^{p-3}$ rows, that is $p-3$ bits per level. The bits to be translated are $n-p$: $\Big\lceil\dfrac{n-p}{p-3}\Big\rceil$ levels are needed.
---
**The cases.** $\tfrac{36}9=4$; $\tfrac{45}9=5$; $\big\lceil\tfrac{34}{11}\big\rceil=4$.
---
**The balance.** With larger pages the TLB covers more and the tables shrink, and on average half a page is wasted for every area of memory used. Pages of $16$ KiB are the choice of some ARM processors. $\square$
:::

## Did you get it? {#domande}

::: domanda Protection between processes
A faulty program writes at a random address. Why do the other programs stay intact?
( ) Because the compiler checks every address. | Many addresses are known only while the program runs.
(x) Because the frames of the others do not appear in its table. | Whatever number it writes, the translation leads to its own home or to a fault.
( ) Because every program has a separate memory card. | Physical memory is a single one.
:::

::: domanda Invariance of the last digits
With pages of $4096$ bytes, which pair can be a virtual address and its translation?
(x) `0x12345` and `0x98345` | The page changes, the last three digits stay.
( ) `0x12345` and `0x12000` | The place in the page has been lost.
( ) `0x12345` and `0x98346` | The place in the page has changed, from `345` to `346`.
:::

::: domanda Advantage of a multi-level table
Why is the page table divided into levels?
(x) To avoid building the parts that describe memory never used. | An empty row at the top saves whole tables at the bottom.
( ) To give every process one level. | Every process has a complete table, with all the levels.
( ) To translate faster. | Every level adds an access: it is the TLB that gives speed.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The program uses virtual addresses; a table per process translates them, page by page.
- The place within the page stays the same.
- Isolation comes from the fact that every access goes through the table, and the table belongs to the system.
- The levels save space, the TLB saves time.
:::

**Before this lesson**: [Processes and context switching](unit:sistemi-operativi-1), [Blocks, sets, tags](unit:memoria-e-cache-2).

**After this lesson**: [Page replacement policies](unit:sistemi-operativi-3).

**Further reading**: R. Arpaci-Dusseau and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, the chapters on virtual memory.
