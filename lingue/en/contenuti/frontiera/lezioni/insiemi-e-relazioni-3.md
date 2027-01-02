---
unit: insiemi-e-relazioni-3
titolo: Cardinality of infinite sets
sottotitolo: Comparing infinite sets with arrows, and discovering that they have different sizes
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Hilbert's hotel
A hotel has one room for every natural number, $0,1,2,3,\dots$, and they are all occupied. A new guest arrives. Can they be accommodated without sending anyone away? And what if an infinite party arrives?
:::

With finitely many rooms the answer is no. Here it is enough to ask everyone to move to the next room: room $0$ becomes free. For the party, ask whoever is in room $n$ to move to room $2n$, and all the odd ones become free. The example is David Hilbert's, and shows that intuition formed on finite sets must be left at the door. We need a definition of "having the same number of elements" that works even when counting is impossible.

## The idea in words {#idea}

::: idea Comparing without counting
In a ballroom, to know whether there are as many gentlemen as ladies, it is enough to see whether the couples form without leaving anyone alone. Two sets have the same size when there is a one-to-one correspondence between them. The definition ignores numbers, and therefore it holds for infinite sets too.
:::

With this rule the even numbers are as many as the naturals: $n\leftrightarrow 2n$ pairs them all. A part can be as large as the whole. Galileo noticed it in the *Two New Sciences* with the perfect squares, and concluded that "greater" and "equal" are words out of place for the infinite. Two and a half centuries later Georg Cantor put them back in place, and found infinities that refuse to be paired up.

The analogy has two limits.

- In a ballroom a single attempt is enough. With infinite sets one pairing may leave someone alone and another succeed: what counts is that a good one **exists**.
- To say that two sets have different sizes we must exclude **all** possible pairings. An argument is needed, and Cantor found a memorable one.

## The guided experiment {#esperimento}

::: previsione Countability of the rationals
Between two neighbouring natural numbers there are infinitely many fractions. The positive fractions are:
( ) Many more than the naturals.
(x) As many as the naturals.
( ) Impossible to compare with the naturals.
( ) Infinitely many times the naturals.
>>> esito
They can be put in a line: first those with numerator plus denominator equal to $2$, then $3$, then $4$, and so on. Every group is finite, so every fraction has its place. "Infinitely many times the naturals" is true and leaves the size as it is: infinitely many infinite parties fit in the hotel.
:::

::: laboratorio relazioni
{"vista":"funzione","scelte":[{"nome":"n goes to 2n","righe":["1000","0100","0010","0001"],"x":["0","1","2","3"],"y":["0","2","4","6"]},{"nome":"two elements, four subsets","righe":["0100","1000"],"x":["a","b"],"y":["∅","{a}","{b}","{a,b}"]},{"nome":"three elements, eight subsets","righe":["01000000","00001000","00000010"],"x":["a","b","c"],"y":["∅","{a}","{b}","{c}","{a,b}","{a,c}","{b,c}","{a,b,c}"]}]}
---
The first example is the beginning of a pairing that goes on forever. In the other two, on the right there are the subsets of the set on the left. For every element ask: is it inside the subset it is matched with? Gather those that are outside. Is the subset you obtain reached by an arrow?
:::

In the second example $a\mapsto\{a\}$ and $b\mapsto\varnothing$: only $b$ is outside its own subset, and indeed $\{b\}$ is left out. In the third $a\mapsto\{a\}$, $b\mapsto\{a,b\}$, $c\mapsto\{b,c\}$: each is inside its own, and what is left out is $\varnothing$. If the arrows change the subset changes, and the rule goes on finding one that is missed. The same argument works for infinite sets.

## The formalism {#formalismo}

::: definizione Same cardinality
Two sets have the **same cardinality**, $|A|=|B|$, if there is a bijective function between them. We write $|A|\le|B|$ if there is an injective function from $A$ to $B$.
:::

For finite sets we recover the number of elements. A set is infinite, in this language, when it has the same cardinality as a proper part of itself: the full hotel that finds room is the very definition of infinite. A reassuring theorem, by Cantor, Bernstein and Schröder, says that from $|A|\le|B|$ and $|B|\le|A|$ follows $|A|=|B|$; finding two injective functions is often easier than finding a bijective one.

::: definizione Countable set
A set is **countable** if it is finite or has the cardinality of $\mathbb N$, denoted $\aleph_0$ ("aleph zero"). In practice: if its elements can be put in a line $a_0,a_1,a_2,\dots$ in which each one appears, sooner or later.
:::

| Set | How it is lined up |
|---|---|
| $\mathbb Z$ | $0,1,-1,2,-2,3,\dots$ |
| $\mathbb N\times\mathbb N$ | by diagonals, according to the sum of the two coordinates |
| $\mathbb Q$ | as above, skipping the repeated fractions |
| the texts written in a finite alphabet | by length, and for equal length in alphabetical order |

The last row has a remarkable consequence. Novels, proofs, computer programs are texts, and all the possible ones form a countable set.

::: legge Cantor's theorem
No function $f:A\to\mathcal P(A)$ is surjective. Hence $|A|<|\mathcal P(A)|$ for every set $A$, finite or infinite.
:::

::: lettura The diagonal that escapes every list
{"w":420,"h":240,"items":[{"t":"text","p":[50,34],"s":"s₀","c":"force2","size":18,"i":true,"parte":"r"},{"t":"poly","pts":[[117.0,28.0],[116.9,26.8],[116.8,25.6],[116.5,24.4],[116.2,23.2],[115.7,22.1],[115.1,21.0],[114.5,20.0],[113.7,19.0],[112.9,18.1],[112.0,17.3],[111.0,16.5],[110.0,15.9],[108.9,15.3],[107.8,14.8],[106.6,14.5],[105.4,14.2],[104.2,14.1],[103.0,14.0],[101.8,14.1],[100.6,14.2],[99.4,14.5],[98.2,14.8],[97.1,15.3],[96.0,15.9],[95.0,16.5],[94.0,17.3],[93.1,18.1],[92.3,19.0],[91.5,20.0],[90.9,21.0],[90.3,22.1],[89.8,23.2],[89.5,24.4],[89.2,25.6],[89.1,26.8],[89.0,28.0],[89.1,29.2],[89.2,30.4],[89.5,31.6],[89.8,32.8],[90.3,33.9],[90.9,35.0],[91.5,36.0],[92.3,37.0],[93.1,37.9],[94.0,38.7],[95.0,39.5],[96.0,40.1],[97.1,40.7],[98.2,41.2],[99.4,41.5],[100.6,41.8],[101.8,41.9],[103.0,42.0],[104.2,41.9],[105.4,41.8],[106.6,41.5],[107.8,41.2],[108.9,40.7],[110.0,40.1],[111.0,39.5],[112.0,38.7],[112.9,37.9],[113.7,37.0],[114.5,36.0],[115.1,35.0],[115.7,33.9],[116.2,32.8],[116.5,31.6],[116.8,30.4],[116.9,29.2],[117.0,28.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[103,34],"s":"0","c":"force","size":18,"parte":"d"},{"t":"text","p":[141,34],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[179,34],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[217,34],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[255,34],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[293,34],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,34],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,32],"s":"…","c":"muted","size":18},{"t":"text","p":[50,64],"s":"s₁","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,64],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[155.0,58.0],[154.9,56.8],[154.8,55.6],[154.5,54.4],[154.2,53.2],[153.7,52.1],[153.1,51.0],[152.5,50.0],[151.7,49.0],[150.9,48.1],[150.0,47.3],[149.0,46.5],[148.0,45.9],[146.9,45.3],[145.8,44.8],[144.6,44.5],[143.4,44.2],[142.2,44.1],[141.0,44.0],[139.8,44.1],[138.6,44.2],[137.4,44.5],[136.2,44.8],[135.1,45.3],[134.0,45.9],[133.0,46.5],[132.0,47.3],[131.1,48.1],[130.3,49.0],[129.5,50.0],[128.9,51.0],[128.3,52.1],[127.8,53.2],[127.5,54.4],[127.2,55.6],[127.1,56.8],[127.0,58.0],[127.1,59.2],[127.2,60.4],[127.5,61.6],[127.8,62.8],[128.3,63.9],[128.9,65.0],[129.5,66.0],[130.3,67.0],[131.1,67.9],[132.0,68.7],[133.0,69.5],[134.0,70.1],[135.1,70.7],[136.2,71.2],[137.4,71.5],[138.6,71.8],[139.8,71.9],[141.0,72.0],[142.2,71.9],[143.4,71.8],[144.6,71.5],[145.8,71.2],[146.9,70.7],[148.0,70.1],[149.0,69.5],[150.0,68.7],[150.9,67.9],[151.7,67.0],[152.5,66.0],[153.1,65.0],[153.7,63.9],[154.2,62.8],[154.5,61.6],[154.8,60.4],[154.9,59.2],[155.0,58.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[141,64],"s":"1","c":"force","size":18,"parte":"d"},{"t":"text","p":[179,64],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[217,64],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[255,64],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[293,64],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,64],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,62],"s":"…","c":"muted","size":18},{"t":"text","p":[50,94],"s":"s₂","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,94],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[141,94],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[193.0,88.0],[192.9,86.8],[192.8,85.6],[192.5,84.4],[192.2,83.2],[191.7,82.1],[191.1,81.0],[190.5,80.0],[189.7,79.0],[188.9,78.1],[188.0,77.3],[187.0,76.5],[186.0,75.9],[184.9,75.3],[183.8,74.8],[182.6,74.5],[181.4,74.2],[180.2,74.1],[179.0,74.0],[177.8,74.1],[176.6,74.2],[175.4,74.5],[174.2,74.8],[173.1,75.3],[172.0,75.9],[171.0,76.5],[170.0,77.3],[169.1,78.1],[168.3,79.0],[167.5,80.0],[166.9,81.0],[166.3,82.1],[165.8,83.2],[165.5,84.4],[165.2,85.6],[165.1,86.8],[165.0,88.0],[165.1,89.2],[165.2,90.4],[165.5,91.6],[165.8,92.8],[166.3,93.9],[166.9,95.0],[167.5,96.0],[168.3,97.0],[169.1,97.9],[170.0,98.7],[171.0,99.5],[172.0,100.1],[173.1,100.7],[174.2,101.2],[175.4,101.5],[176.6,101.8],[177.8,101.9],[179.0,102.0],[180.2,101.9],[181.4,101.8],[182.6,101.5],[183.8,101.2],[184.9,100.7],[186.0,100.1],[187.0,99.5],[188.0,98.7],[188.9,97.9],[189.7,97.0],[190.5,96.0],[191.1,95.0],[191.7,93.9],[192.2,92.8],[192.5,91.6],[192.8,90.4],[192.9,89.2],[193.0,88.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[179,94],"s":"0","c":"force","size":18,"parte":"d"},{"t":"text","p":[217,94],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[255,94],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[293,94],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,94],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,92],"s":"…","c":"muted","size":18},{"t":"text","p":[50,124],"s":"s₃","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,124],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[141,124],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[179,124],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[231.0,118.0],[230.9,116.8],[230.8,115.6],[230.5,114.4],[230.2,113.2],[229.7,112.1],[229.1,111.0],[228.5,110.0],[227.7,109.0],[226.9,108.1],[226.0,107.3],[225.0,106.5],[224.0,105.9],[222.9,105.3],[221.8,104.8],[220.6,104.5],[219.4,104.2],[218.2,104.1],[217.0,104.0],[215.8,104.1],[214.6,104.2],[213.4,104.5],[212.2,104.8],[211.1,105.3],[210.0,105.9],[209.0,106.5],[208.0,107.3],[207.1,108.1],[206.3,109.0],[205.5,110.0],[204.9,111.0],[204.3,112.1],[203.8,113.2],[203.5,114.4],[203.2,115.6],[203.1,116.8],[203.0,118.0],[203.1,119.2],[203.2,120.4],[203.5,121.6],[203.8,122.8],[204.3,123.9],[204.9,125.0],[205.5,126.0],[206.3,127.0],[207.1,127.9],[208.0,128.7],[209.0,129.5],[210.0,130.1],[211.1,130.7],[212.2,131.2],[213.4,131.5],[214.6,131.8],[215.8,131.9],[217.0,132.0],[218.2,131.9],[219.4,131.8],[220.6,131.5],[221.8,131.2],[222.9,130.7],[224.0,130.1],[225.0,129.5],[226.0,128.7],[226.9,127.9],[227.7,127.0],[228.5,126.0],[229.1,125.0],[229.7,123.9],[230.2,122.8],[230.5,121.6],[230.8,120.4],[230.9,119.2],[231.0,118.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[217,124],"s":"1","c":"force","size":18,"parte":"d"},{"t":"text","p":[255,124],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[293,124],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,124],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,122],"s":"…","c":"muted","size":18},{"t":"text","p":[50,154],"s":"s₄","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,154],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[141,154],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[179,154],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[217,154],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[269.0,148.0],[268.9,146.8],[268.8,145.6],[268.5,144.4],[268.2,143.2],[267.7,142.1],[267.1,141.0],[266.5,140.0],[265.7,139.0],[264.9,138.1],[264.0,137.3],[263.0,136.5],[262.0,135.9],[260.9,135.3],[259.8,134.8],[258.6,134.5],[257.4,134.2],[256.2,134.1],[255.0,134.0],[253.8,134.1],[252.6,134.2],[251.4,134.5],[250.2,134.8],[249.1,135.3],[248.0,135.9],[247.0,136.5],[246.0,137.3],[245.1,138.1],[244.3,139.0],[243.5,140.0],[242.9,141.0],[242.3,142.1],[241.8,143.2],[241.5,144.4],[241.2,145.6],[241.1,146.8],[241.0,148.0],[241.1,149.2],[241.2,150.4],[241.5,151.6],[241.8,152.8],[242.3,153.9],[242.9,155.0],[243.5,156.0],[244.3,157.0],[245.1,157.9],[246.0,158.7],[247.0,159.5],[248.0,160.1],[249.1,160.7],[250.2,161.2],[251.4,161.5],[252.6,161.8],[253.8,161.9],[255.0,162.0],[256.2,161.9],[257.4,161.8],[258.6,161.5],[259.8,161.2],[260.9,160.7],[262.0,160.1],[263.0,159.5],[264.0,158.7],[264.9,157.9],[265.7,157.0],[266.5,156.0],[267.1,155.0],[267.7,153.9],[268.2,152.8],[268.5,151.6],[268.8,150.4],[268.9,149.2],[269.0,148.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[255,154],"s":"1","c":"force","size":18,"parte":"d"},{"t":"text","p":[293,154],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,154],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,152],"s":"…","c":"muted","size":18},{"t":"text","p":[50,184],"s":"s₅","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,184],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[141,184],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[179,184],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[217,184],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[255,184],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[307.0,178.0],[306.9,176.8],[306.8,175.6],[306.5,174.4],[306.2,173.2],[305.7,172.1],[305.1,171.0],[304.5,170.0],[303.7,169.0],[302.9,168.1],[302.0,167.3],[301.0,166.5],[300.0,165.9],[298.9,165.3],[297.8,164.8],[296.6,164.5],[295.4,164.2],[294.2,164.1],[293.0,164.0],[291.8,164.1],[290.6,164.2],[289.4,164.5],[288.2,164.8],[287.1,165.3],[286.0,165.9],[285.0,166.5],[284.0,167.3],[283.1,168.1],[282.3,169.0],[281.5,170.0],[280.9,171.0],[280.3,172.1],[279.8,173.2],[279.5,174.4],[279.2,175.6],[279.1,176.8],[279.0,178.0],[279.1,179.2],[279.2,180.4],[279.5,181.6],[279.8,182.8],[280.3,183.9],[280.9,185.0],[281.5,186.0],[282.3,187.0],[283.1,187.9],[284.0,188.7],[285.0,189.5],[286.0,190.1],[287.1,190.7],[288.2,191.2],[289.4,191.5],[290.6,191.8],[291.8,191.9],[293.0,192.0],[294.2,191.9],[295.4,191.8],[296.6,191.5],[297.8,191.2],[298.9,190.7],[300.0,190.1],[301.0,189.5],[302.0,188.7],[302.9,187.9],[303.7,187.0],[304.5,186.0],[305.1,185.0],[305.7,183.9],[306.2,182.8],[306.5,181.6],[306.8,180.4],[306.9,179.2],[307.0,178.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[293,184],"s":"1","c":"force","size":18,"parte":"d"},{"t":"text","p":[331,184],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,182],"s":"…","c":"muted","size":18},{"t":"line","p":[36,202,384,202],"c":"muted","w":1.4},{"t":"text","p":[50,228],"s":"t","c":"force3","size":20,"i":true,"parte":"t"},{"t":"text","p":[103,228],"s":"1","c":"force3","size":20,"parte":"t"},{"t":"text","p":[141,228],"s":"0","c":"force3","size":20,"parte":"t"},{"t":"text","p":[179,228],"s":"1","c":"force3","size":20,"parte":"t"},{"t":"text","p":[217,228],"s":"0","c":"force3","size":20,"parte":"t"},{"t":"text","p":[255,228],"s":"0","c":"force3","size":20,"parte":"t"},{"t":"text","p":[293,228],"s":"0","c":"force3","size":20,"parte":"t"},{"t":"text","p":[331,226],"s":"…","c":"force3","size":18,"parte":"t"}]}
---
$$\parte{r}{s_n}=s_{n0}\,s_{n1}\,s_{n2}\dots\qquad \parte{d}{s_{nn}}\qquad \parte{t}{t_n}=1-\parte{d}{s_{nn}}$$

[r] $s_n$ : the rows of the list: each is an infinite sequence of $0$ and $1$
[d] $s_{nn}$ : the diagonal: digit $n$ of row $n$
[t] $t_n$ : the sequence with every digit of the diagonal changed: it differs from row $n$ at place $n$, hence it is missing from the list
:::

The sequences of $0$ and $1$ are therefore **more** than the natural numbers, and the same holds for the real numbers, which are written with infinitely many digits. The cardinality of $\mathbb R$ is called that **of the continuum**, and it equals that of $\mathcal P(\mathbb N)$. Applying the theorem again we find $\mathcal P(\mathbb R)$, larger still, then $\mathcal P(\mathcal P(\mathbb R))$. The infinities are themselves infinitely many, and the ladder has no last rung.

The comparison carries a message for computer science. The functions from $\mathbb N$ to $\{0,1\}$ are as many as the sequences of $0$ and $1$, that is more than countable. Programs are countable. Almost all functions therefore have no program that computes them, and the argument proves it without exhibiting a single one.

::: approfondimento Continuum hypothesis
Between $\mathbb N$ and $\mathbb R$ is there a set of intermediate size? Cantor was convinced there is not, and tried in vain to prove it for years: it is the **continuum hypothesis**, the first on the list of problems that Hilbert presented in 1900. The answer came in two stages and surprised everyone. Kurt Gödel showed around 1940 that from the usual axioms of set theory it is impossible to refute it. Paul Cohen showed in 1963 that it is also impossible to prove it. The hypothesis or its negation can be added as an axiom, and in both cases the theory remains consistent, if it was so before. The situation recalls the parallel postulate: accepting or denying it gives different geometries, all legitimate. Whether there is a reason to prefer one of the two roads is a discussion still open.
:::

## The proofs {#dimostrazione}

**Cantor's theorem.** Let $f:A\to\mathcal P(A)$ be arbitrary, and let $D=\{a\in A : a\notin f(a)\}$, the set of those outside their own subset. Suppose $D=f(d)$ for some $d$. If $d\in D$, by definition of $D$ we have $d\notin f(d)=D$. If $d\notin D$, then $d$ satisfies the condition, and $d\in D$. In both cases a contradiction. Hence $D$ is outside the image of $f$. Finally $a\mapsto\{a\}$ is injective, whence $|A|\le|\mathcal P(A)|$. $\square$

**The diagonal is the same argument.** A subset of $\mathbb N$ is a sequence of $0$ and $1$, with $1$ in place $n$ if $n$ belongs to it. $D$ has $1$ in place $n$ when $n\notin f(n)$, that is when row $n$ has $0$ in place $n$: it is the changed diagonal. $\square$

## Worked examples {#esempi}

::: esempio Enumeration of the pairs
Find the place of the pair $(3,2)$ in the line $(0,0)$; $(0,1),(1,0)$; $(0,2),(1,1),(2,0)$; $\dots$

**The diagonal.** Sum $3+2=5$. Before it are the diagonals of sum $0,1,2,3,4$, with $1+2+3+4+5=15$ pairs.

**Inside the diagonal.** $(0,5),(1,4),(2,3),(3,2)$: it is the fourth.

**The place.** Counting from zero, $15+3=18$. In general $\dfrac{(a+b)(a+b+1)}2+a$, a bijective formula between $\mathbb N\times\mathbb N$ and $\mathbb N$.
:::

::: esempio Equinumerosity of segment and line
Does the interval $(0,1)$ have as many points as the whole real line?

**A function.** $f(x)=\tan\!\big(\pi(x-\tfrac12)\big)$ grows from $-\infty$ to $+\infty$ as $x$ goes from $0$ to $1$.

**It is bijective.** Increasing, hence injective; continuous and unbounded both ways, hence surjective.

**The conclusion.** $|(0,1)|=|\mathbb R|$. Length and cardinality measure different things.
:::

::: esempio Definable numbers
How many real numbers can be described by a sentence or by a program?

**The descriptions.** They are texts, hence countable.

**The reals.** They are more than countable.

**What is left.** Once a countable infinity is removed, a set still more than countable remains. The numbers we meet, from $\tfrac13$ to $\pi$, are an exception among the reals.
:::

The program goes through all the positive fractions without ever repeating one, with a formula that passes from each to the next. Then it applies the diagonal to a list of words.

```python A line of fractions, a missing word
from fractions import Fraction

q, place = Fraction(1), {}
for n in range(1000):
    place[q] = n
    q = 1 / (2 * (q.numerator // q.denominator) - q + 1)
print(*list(place)[:9], "...", len(place), "all different")
print("place of 3/5:", place[Fraction(3, 5)], " 22/7:", place[Fraction(22, 7)])

listing = ["01101", "11010", "00011", "10110", "01011"]
new = "".join("1" if row[n] == "0" else "0" for n, row in enumerate(listing))
print(new, new in listing)
>>> uscita
1 1/2 2 1/3 3/2 2/3 3 1/4 4/3 ... 1000 all different
place of 3/5: 9  22/7: 518
10100 False
```

The formula is by Neil Calkin and Herbert Wilf, from 2000, in Moshe Newman's version: it proves again that the fractions are countable, and this time without skips.

## Common mistakes {#errori}

::: errore Conclusion from a failed correspondence
The function $n\mapsto 2n$, seen from $\mathbb N$ to $\mathbb N$, leaves out the odd numbers, and this says something only about that function. $|A|<|B|$ requires that **every** function from $A$ to $B$ miss someone.
:::

::: errore Addition of the diagonal element to the list
"Once the missing sequence is found, put it at the head of the list." The new list has its own diagonal and its own missing sequence. The argument strikes any list, including the corrected one.
:::

::: errore Diagonal argument applied to the rationals
From the list of fractions in decimal form the diagonal produces a number outside the list, and nothing strange: that number is irrational. The argument proves something when the new sequence belongs to the set believed to be listed.
:::

## Exercises {#esercizi}

::: esercizio Bijections with the naturals [base]
Find a one-to-one correspondence between $\mathbb N$ and: the odd numbers; the multiples of $5$; the integers $\mathbb Z$.
>>> soluzione
**Odd numbers and multiples.** $n\mapsto 2n+1$ and $n\mapsto 5n$.
---
**The integers.** $0,1,-1,2,-2,\dots$: $n\mapsto\tfrac{n+1}2$ if $n$ is odd, $n\mapsto-\tfrac n2$ if it is even.
:::

::: esercizio Union of two countable sets [base]
Two infinite parties, $a_0,a_1,\dots$ and $b_0,b_1,\dots$, arrive at the full hotel. Assign the rooms.
>>> soluzione
**The guests already there.** From room $n$ to room $3n$.
---
**The new ones.** $a_n$ in $3n+1$, $b_n$ in $3n+2$. Every room has a single guest, because every number has a single remainder on division by $3$.
:::

::: esercizio Classification of infinite sets [medio]
Say whether these are countable: the passwords of any length; the **finite** sets of natural numbers; all the sets of natural numbers; the points of the plane with rational coordinates.
>>> soluzione
**The passwords.** Yes: finite texts over a finite alphabet.
---
**The finite sets.** Yes. To $\{2,5\}$ associate $2^2+2^5=36$: every finite set becomes a number, through its binary notation.
---
**All the sets.** No: it is $\mathcal P(\mathbb N)$.
---
**The rational points.** Yes: $\mathbb Q\times\mathbb Q$ is made of pairs of elements of a countable set, and it is traversed by diagonals.
:::

::: esercizio Families of disjoint discs [medio]
In the plane some disks are drawn, no two of which share a point. Can they be more than countable?
>>> soluzione
**A representative.** Every disk contains a point with rational coordinates, because the rationals are dense.
---
**An injective function.** Disjoint disks have different representatives: disk $\mapsto$ point is injective into $\mathbb Q\times\mathbb Q$, which is countable. The disks are countable.
---
**The contrast.** With circumferences, without their interior, the answer changes: those with the same centre and any radius are as many as the reals.
:::

::: esercizio Uncountability of the increasing functions [avanzato]
Prove that the functions $f:\mathbb N\to\mathbb N$ are more than countable, using the diagonal. Then show that so are even just the increasing ones.
>>> soluzione
**The list and the new function.** Given a list $f_0,f_1,f_2,\dots$, let $g(n)=f_n(n)+1$. $g$ differs from $f_n$ at $n$, for every $n$.
---
**The increasing ones.** Given a list of increasing functions, let $h(n)=f_0(0)+f_1(1)+\dots+f_n(n)+n+1$.
---
**The check.** $h(n)-h(n-1)=f_n(n)+1\ge1$: $h$ is increasing. And $h(n)\ge f_n(n)+1>f_n(n)$: it is missing from the list. $\square$
:::

## Did you get it? {#domande}

::: domanda Requirements of an enumeration
To prove that a set is countable we must:
( ) Show that it is infinite. | So are the reals.
(x) Describe a line in which every element has a place. | It is a surjective function from $\mathbb N$.
( ) Calculate how many elements it has. | With infinite sets we compare, without counting.
:::

::: domanda Incomplete enumeration of the integers
Someone lists the integers like this: first all the positives, $1,2,3,\dots$, then zero, then the negatives. What is wrong?
(x) Zero and the negatives are left without a place. | The positives take all the places: the ordinal number of zero is missing.
( ) Nothing, we get there sooner or later. | Before zero there are infinitely many numbers.
( ) The integers are more than countable. | By alternating the signs the line works.
:::

::: domanda Absence of a greatest cardinality
Is there a set larger than all others?
( ) Yes, $\mathbb R$. | $\mathcal P(\mathbb R)$ has greater cardinality.
( ) Yes, the set of all sets. | It should contain its own subsets, which are more: the next lesson derives a paradox from it.
(x) No, the subsets of a set are always more. | $|A|<|\mathcal P(A)|$ for every $A$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Same cardinality means that a one-to-one correspondence exists.
- $\mathbb N$, $\mathbb Z$, $\mathbb Q$ and all possible texts are countable.
- The diagonal builds, from every list, an element that is missing: $\mathbb R$ is more than countable.
- $|A|<|\mathcal P(A)|$ always: the infinities have no maximum.
:::

**Before this lesson**: [Relations, functions, classes](unit:insiemi-e-relazioni-2), [Proof techniques](unit:logica-3).

**After this lesson**: [Databases, orders, paradoxes](unit:insiemi-e-relazioni-4).

**Further reading**: E. Nagel and J. R. Newman, *Gödel's Proof*; M. Aigner and G. Ziegler, *Proofs from THE BOOK*, the chapter on sets and the continuum hypothesis.
