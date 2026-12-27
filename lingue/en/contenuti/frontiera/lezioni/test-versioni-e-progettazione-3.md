---
unit: test-versioni-e-progettazione-3
titolo: The history of a project
sottotitolo: Snapshots tied to one another, two roads that come back together, and a name that changes if a single character changes
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema final_report_v3_LAST_really
Two people are writing the same report. On Monday they start from the same file. On Thursday one has corrected the second paragraph, the other the fifth, and each has **their own** final version. Comparing them line by line two differences appear, and for each the same question: which of the two changed it, and which stayed behind? With the two final files alone it is impossible to answer. What is missing?
:::

## The idea in words {#idea}

::: idea The album with dates on the back
A family album keeps a photograph for every important moment, and on the back of each is written **which one came before**. Two cousins start from the same photo and continue two separate albums. When they meet again, they turn the pages back until they reach the photo they have in common: from there one sees what happened to each. The common photo is what the two versions of the report were missing.
:::

The analogy has two limits.

- A photo always takes the same space. Two versions of a project are almost equal, and what they have in common is stored only once, as in [immutable trees](unit:oggetti-e-funzioni-4).
- The back of a photo can be secretly rewritten. Here the name of every version depends on everything it contains, past included: touching up an old page changes the name of all the following ones.

## The guided experiment {#esperimento}

::: previsione Three files, one line
In the common version the line says `oven 220`. In Ada's it says `oven 220`, in Alan's `oven 240`. A program must merge the two. What does it write?
( ) `oven 220`, which appears two times out of three.
(x) `oven 240`, because Alan changed it and Ada left it as it was.
( ) It asks someone to choose.
( ) `oven 230`, the average.
>>> esito
Staying equal to the ancestor means **having said nothing**. Alan made a change, and there is nobody contradicting it. If Ada too had changed the line, in another way, the program would have stopped to ask.
:::

::: laboratorio cantiere
{"vista":"unione","scelte":[{"nome":"a recipe","base":["flour 300","water 200","salt 5","yeast 3","oven 220"],"a":["flour 300","water 210","salt 5","yeast 3","oven 220"],"b":["flour 300","water 200","salt 5","yeast 3","oven 240","rest 30"]},{"nome":"the same line","base":["flour 300","water 200","yeast 3","salt 5"],"a":["flour 300","water 210","yeast 3","salt 5"],"b":["flour 300","water 190","yeast 3","salt 6"]},{"nome":"no conflicts, and broken","base":["def area(r):","    return 3.14 * r * r","","print(area(2))","print(\"ok\")"],"a":["def circle_area(r):","    return 3.14 * r * r","","print(circle_area(2))","print(\"ok\")"],"b":["def area(r):","    return 3.14 * r * r","","print(area(2))","print(\"ok\")","print(area(5))"]}]}
---
The three boxes can be rewritten. In the second example choose which line to keep. The third merges without a question: read the result and say what happens when it is run.
:::

## The formalism {#formalismo}

::: definizione Versions and history
A **version** contains the complete state of the project, the names of the versions it comes from, called **parents**, the author and a sentence saying why. The **history** is the [graph](unit:grafi-e-alberi-1) of the versions with an arrow from each to its parents. A **branch** is a movable name that points to the latest version of a road.
:::

The arrows go towards the past, and a version can point only to versions that already exist: the graph has no loops. With one parent the history goes on, with two it comes back together.

::: lettura Bringing two roads together
{"w":430,"h":176,"items":[{"t":"arrow","p":[99.0,92.0,61.0,92.0],"c":"muted","w":2.2},{"t":"arrow","p":[186.1,51.1,137.9,80.9],"c":"force2","w":2.2,"parte":"a"},{"t":"arrow","p":[267.0,40.0,225.0,40.0],"c":"force2","w":2.2,"parte":"a"},{"t":"arrow","p":[226.6,136.0,139.4,100.0],"c":"force4","w":2.2,"parte":"b"},{"t":"arrow","p":[365.5,82.0,306.5,50.0],"c":"force3","w":2.2,"parte":"u"},{"t":"arrow","p":[364.3,99.4,265.7,136.6],"c":"force3","w":2.2,"parte":"u"},{"t":"circle","p":[40,92,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[40,97.95],"s":"A","c":"ax","size":17},{"t":"circle","p":[120,92,18],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"o"},{"t":"text","p":[120,97.95],"s":"B","c":"force","size":17,"parte":"o"},{"t":"circle","p":[204,40,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[204,45.95],"s":"C","c":"force2","size":17,"parte":"a"},{"t":"circle","p":[288,40,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[288,45.95],"s":"D","c":"force2","size":17,"parte":"a"},{"t":"circle","p":[246,144,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"b"},{"t":"text","p":[246,149.95],"s":"E","c":"force4","size":17,"parte":"b"},{"t":"circle","p":[384,92,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"u"},{"t":"text","p":[384,97.95],"s":"U","c":"force3","size":17,"parte":"u"},{"t":"text","p":[120,132],"s":"base","c":"force","size":15,"parte":"o"},{"t":"text","p":[384,132],"s":"merge","c":"force3","size":15,"parte":"u"}]}
---
$$\parte{u}{U}=\text{merge}\big(\parte{o}{B};\;\parte{a}{D},\,\parte{b}{E}\big)$$

[o] $B$ : the most recent **common ancestor**, from which both started
[a] $D$ : the first road, seen as a change **from $B$ to $D$**
[b] $E$ : the second, from $B$ to $E$
[u] $U$ : the **merged** version, with two parents
:::

::: legge Three-way merge
For every stretch of text, with $o$ in the ancestor, $a$ and $b$ in the two versions:

- if $a=o$ take $b$; if $b=o$ take $a$;
- if $a=b$ take that one;
- otherwise there is a **conflict**, and a person decides.
:::

To know which stretches correspond we look for the longest row of common lines, in order: it is the problem of the [two words to align](unit:progettazione-di-algoritmi-2).

**A name made of content.** The name of a version is a [fingerprint](unit:strutture-dati-2) of everything it contains: files, author, sentence, **and the names of the parents**. That of the parents depends on the grandparents, and so on. A name of forty characters sums up the whole history up to that point.

::: approfondimento Two weeks in April
In April $2005$ the developers of the Linux kernel lost the permission to use for free the program with which they kept the history. Linus Torvalds wrote one in a few days, and within a couple of months that program, Git, was governing a new version of Linux. The idea of names made of fingerprints came from further back: Ralph Merkle had described it in $1979$ for signing many messages with a single signature. In $2017$ a group from Amsterdam and Google built two different documents with the same SHA-$1$ fingerprint, the one used by Git, at the cost of an enormous computation. By mistake, a coincidence remains incredibly unlikely; by malice it had become possible, and the move to a longer fingerprint is under way.
:::

## The proofs {#dimostrazione}

**Same name, same history.** Suppose that two copies of the project have a version with the same name $h$, and that nobody has found two different contents with the same fingerprint. Then the two versions have the same content, including the names of the parents. But then the parents too have the same names, therefore the same content, and we go on backwards. The history is finite and without loops, so we reach the first version: the two histories coincide entirely. To know whether a friend has exactly your past it is enough to compare forty characters. $\square$

**The order is irrelevant.** The merge rule is written symmetrically in $a$ and $b$: swapping them swaps the first two lines and leaves the others. Merging Ada into Alan or Alan into Ada gives the same text and the same conflicts. $\square$

**What it does not promise.** A merge without conflicts says that the changes are in different **places**. In the third example of the laboratory one changed the name of a function and the other added a line calling it by the old name: the text merges, the program breaks. This is why after every merge the tests are repeated. $\square$

## Worked examples {#esempi}

::: esempio Finding the ancestor
The history is: $B$ comes from $A$; $C$ from $B$; $D$ from $C$; $E$ from $B$; $F$ from $E$. We want to merge $D$ and $F$.

**The ancestors.** Of $D$: $D,C,B,A$. Of $F$: $F,E,B,A$. In common: $B$ and $A$.

**The most recent.** $A$ is an ancestor of $B$, so $B$ contains everything $A$ knew: we take $B$. With $A$ as base, everything that changed between $A$ and $B$ would seem to have changed twice in the same way, and a correction made in $C$ on those stretches would become a fake conflict.

**After the merge** $U$ has parents $D$ and $F$. If we then continue from $F$ with $G$ and want to merge again, the common ancestor of $U$ and $G$ is $F$: what has already been merged is outside the account.
:::

The program keeps a history in a dictionary, with names made of fingerprints, finds the common ancestor and shows what happens to someone who touches up the past.

```python A history in forty lines
from hashlib import sha1

store = {}

def save(text, why, *parents):
    content = (text, why, parents)
    name = sha1(repr(content).encode()).hexdigest()
    store[name] = content
    return name

def ancestors(name):
    seen, queue = set(), [name]
    while queue:
        v = queue.pop()
        if v not in seen:
            seen.add(v)
            queue += store[v][2]
    return seen

def bases(a, b):
    common = ancestors(a) & ancestors(b)
    return [v for v in common if not any(v != w and v in ancestors(w) for w in common)]

def is_intact(name):
    return all(sha1(repr(store[v]).encode()).hexdigest() == v for v in ancestors(name))

a = save("flour 300", "start")
b = save("flour 300, water 200", "adds water", a)
c = save("flour 300, water 210", "softer", b)
e = save("flour 320, water 200", "bigger", b)
u = save("flour 320, water 210", "merge", c, e)
print([store[v][1] for v in bases(c, e)], len(ancestors(u)))
print("intact:", is_intact(u))
store[a] = ("flour 900", "start", ())
print("after a touch-up:", is_intact(u))
a2 = save("flour 900", "start")
b2 = save(store[b][0], store[b][1], a2)
print("same text, same name?", b2 == b)
>>> uscita
['adds water'] 5
intact: True
after a touch-up: False
same text, same name? False
```

Touching up the first version leaves its old name on a content that no longer matches, and the check notices. Whoever wanted to do it properly would have to remake the names of all the following versions, and every other copy of the project would show the difference.

## Common mistakes {#errori}

::: errore Enormous versions, with the sentence "various changes"
A version is a unit that is read, [tested](unit:test-versioni-e-progettazione-2) and undone on its own. If it contains three different jobs, undoing one takes the others away. The sentence says **why**: what has changed can already be seen.
:::

::: errore Deleting a password in the next version
The past stays, and that is its job: the password can be read in all the earlier versions, and in every copy. It must be considered public and changed at once.
:::

::: errore Resolving a conflict by always choosing one's own version
A conflict says that two people have thought about the same line. Often the right answer is a third line, which takes both reasons into account, and is found by talking.
:::

## Exercises {#esercizi}

::: esercizio Applying the rule [base]
For five lines the ancestor, first and second version are given. Say the result: (a) $x,x,y$; (b) $x,y,x$; (c) $x,y,y$; (d) $x,y,z$; (e) $x$, removed, $x$.
>>> soluzione
**(a)** $y$. **(b)** $y$. **(c)** $y$: they made the same change.
---
**(d)** Conflict. **(e)** Removed: removing is a change too, and the second version left the line as it was.
:::

::: esercizio Ancestors in a graph [base]
$B$ and $C$ come from $A$; $D$ from $B$ and $C$ together; $E$ from $C$; $F$ from $D$. Find the most recent common ancestor of (a) $B$ and $E$; (b) $F$ and $E$; (c) $D$ and $B$. What does the last case mean?
>>> soluzione
**(a)** $A$. **(b)** Ancestors of $F$: $F,D,B,C,A$; of $E$: $E,C,A$. In common $C$ and $A$, the most recent is $C$.
---
**(c)** $B$ itself: $D$ already contains everything in $B$. Merging means moving the name of the branch from $B$ to $D$, without creating anything.
:::

::: esercizio Aligning two texts [medio]
The ancestor is `a b c d e`; the first version `a c d x e`, the second `a b c y e`. (a) Which lines stay in all three? (b) What did each change? (c) What is the merge?
>>> soluzione
**(a)** `a`, `c`, `e`. Between these holds are the stretches to compare.
---
**(b)** The first removed `b` and added `x` after `d`. The second replaced `d` with `y`.
---
**(c)** Between `a` and `c`: ancestor `b`, first nothing, second `b`: it is removed. Between `c` and `e`: ancestor `d`, first `d x`, second `y`: both changed it in different ways, conflict. The result is `a c`, conflict, `e`.
:::

::: esercizio How much room the past takes [medio]
A project has $1000$ files of $10$ kilobytes, and every version changes one of them. $1000$ versions are made. How much room is needed (a) copying everything each time; (b) storing every content only once and, for every version, a list of $1000$ fingerprints of $20$ bytes? (c) How is the list reduced too, if the files sit in $32$ folders?
>>> soluzione
**(a)** $1000\cdot1000\cdot10$ kB $=10$ gigabytes.
---
**(b)** The different contents are $1000$ initial ones plus $999$: about $20$ megabytes. The lists: $1000\cdot20\,000$ bytes, another $20$ megabytes. In all $40$, two hundred and fifty times less.
---
**(c)** Every folder is a list with its own fingerprint. A version remakes only the folder touched, about $31$ fingerprints, and the list of the $32$ folders: some sixty instead of a thousand. It is the immutable tree, with wide branches.
:::

::: esercizio Two equal fingerprints by chance [avanzato]
A fingerprint has $160$ bits. (a) With $n$ different contents, prove that the probability that two coincide by chance is at most $n^2/2^{161}$. (b) How much is it for a million contents? And for $10^{18}$? (c) Many programs show only the first $7$ hexadecimal characters. With how many contents does a coincidence between abbreviated names become likely?
>>> soluzione
**(a)** Two given contents coincide with probability $2^{-160}$. The pairs are $\binom n2\le n^2/2$, and the probability that at least one occurs is at most the sum: $\dfrac{n^2}2\cdot2^{-160}=\dfrac{n^2}{2^{161}}$. $\square$
---
**(b)** $2^{161}\approx2.9\cdot10^{48}$. With $n=10^6$ we have $10^{12}/2.9\cdot10^{48}\approx3.4\cdot10^{-37}$. With $10^{18}$ about $3\cdot10^{-13}$: still negligible.
---
**(c)** Seven characters are $28$ bits, $2^{28}\approx2.7\cdot10^8$ names. Coincidences begin around the square root, $2^{14}=16\,384$ contents: for large projects the abbreviated names get longer. It is the [birthday paradox](unit:variabili-discrete-4).
:::

## Did you get it? {#domande}

::: domanda Why the ancestor is needed
Two versions differ in one line. Why look at the common ancestor too?
( ) Because the ancestor is always right. | On the contrary: whoever resembles it left the line as it was.
(x) To know which of the two changed the line. | It is the information the two final files have lost.
( ) To average the three versions. | The merge chooses, without mixing.
:::

::: domanda A merge without conflicts
The program merges two versions without asking questions. What is guaranteed?
( ) That the merged program works. | Two distant changes may contradict each other in meaning.
(x) That no stretch was changed in two different ways. | It is a guarantee about places: the meaning must be tested.
( ) That the two people worked on different files. | Different stretches of the same file are enough.
:::

::: domanda Touching up the past
Someone changes a comma in the first of a hundred versions. How many names change?
( ) One. | It would be so if the name depended only on its own content.
(x) A hundred. | Every name contains that of the parent, therefore everything that comes before.
( ) None, a comma is too little. | The fingerprint changes completely even for one bit.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The history is a graph of versions, each with the complete state and the names of its parents.
- To merge two roads we start from the common ancestor: whoever changed wins, and two different changes call for a choice.
- A merge without conflicts is about places, and the meaning must be tested again.
- The name of a version is a fingerprint of its whole past.
:::

**Before this lesson**: [Tests that write themselves](unit:test-versioni-e-progettazione-2), [Remembering the subproblems](unit:progettazione-di-algoritmi-2).

**After this lesson**: [Parts that can be changed](unit:test-versioni-e-progettazione-4).

**Further reading**: S. Chacon, B. Straub, *Pro Git*, 2014; S. Khanna, K. Kunal, B. C. Pierce, *A Formal Investigation of Diff3*, 2007.
