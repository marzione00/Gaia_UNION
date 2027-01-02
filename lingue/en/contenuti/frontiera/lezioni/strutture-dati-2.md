---
unit: strutture-dati-2
titolo: Hash tables
sottotitolo: Finding a name among ten million without looking for it, and the exact price of collisions
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Search for a name among ten million
A site with ten million members receives a user name and must say whether it already exists. Going through the list takes five million comparisons on average. Keeping it sorted and halving takes twenty-four. The dictionary of Python makes little more than **one**, and the number stays the same with a thousand members or a billion. How can it find something without looking for it?
:::

An array gives element number $37$ at once. If the number of its box could be calculated from the name, we would be done. It is what is done, and the price lies in a detail: two names can receive the same box.

## The idea in words {#idea}

::: idea The cloakroom without a list
At the theatre the attendant receives a coat and, instead of noting where he puts it, applies a rule: he adds the letters of the surname and looks at the last two digits. On the way back he redoes the sum and goes straight to the hook. No ledger, no search. If two surnames give the same number, the coats hang on the same hook and two are looked at instead of one.
:::

The rule is called a **hash function**, from chopping up: it reduces a key to a number that looks random. The table works as long as there are enough hooks and the rule scatters well.

The analogy has two limits.

- Adding the letters scatters badly: "Rosa" and "Raso" give the same number. A good function mixes the order too.
- A cloakroom has a fixed number of hooks. A table **widens** when it fills up, and everybody changes place.

## The guided experiment {#esperimento}

::: previsione First collision in a table
Random keys are put in a table of a **million** boxes. After about how many keys is it more likely than not that two have ended up in the same box?
( ) Half a million.
( ) A hundred thousand.
( ) Ten thousand.
(x) Twelve hundred.
>>> esito
With $n$ keys the pairs are about $\tfrac{n^2}2$, and each coincides with probability $\tfrac1m$. One in two is reached with $n\approx1.18\sqrt m$: for a million, $1178$. It is the same calculation as for birthdays. Collisions arrive very early, and a table must be designed to live with them.
:::

::: laboratorio strutture
{"vista":"hash","posti":8,"scelte":[{"nome":"those who clash go in a list","chiavi":["rosa","mare","luna","vento","sale","neve"],"modo":"liste"},{"nome":"those who clash go next door","chiavi":["rosa","mare","luna","vento","sale","neve"],"modo":"vicini"}]}
---
Insert the keys one at a time and watch the calculation of the box. Which pairs clash? Move to the second way: where does the second of each pair end up, and how many boxes must be looked at to find it again?
:::

In the second way whoever finds a box occupied takes the first free box to the right. **Clusters** of full boxes form, and a long cluster grows faster than the others, because whoever falls inside it ends up at its end.

## The formalism {#formalismo}

::: definizione Hash table
A **hash table** is an array of $m$ boxes with a function $h$ that sends every key to an integer. Key $k$ belongs to box $h(k)\bmod m$. Two different keys with the same box make a **collision**. The **load** is $\alpha=\tfrac nm$, with $n$ keys present.
:::

**With lists.** Every box holds a list of keys. To look for $k$ we calculate the box and compare the keys of its list.

**With neighbours.** Every box holds a single key. If it is occupied by another we try the next one, and so on in a circle. The search stops on finding $k$ or an empty box.

::: lettura How long one searches
{"w":400,"h":204,"items":[{"t":"line","p":[46,176,346,176],"c":"muted","w":1.6},{"t":"line","p":[46,176,46,32],"c":"muted","w":1.6},{"t":"text","p":[38,181.0],"s":"1","c":"muted","size":13,"a":"end"},{"t":"text","p":[38,133.0],"s":"3","c":"muted","size":13,"a":"end"},{"t":"text","p":[38,85.0],"s":"5","c":"muted","size":13,"a":"end"},{"t":"text","p":[38,37.0],"s":"7","c":"muted","size":13,"a":"end"},{"t":"line","p":[196.0,176,196.0,181],"c":"muted","w":1.6},{"t":"text","p":[196.0,196],"s":"0.5","c":"muted","size":13,"parte":"a"},{"t":"line","p":[346,176,346,181],"c":"muted","w":1.6},{"t":"text","p":[346,196],"s":"1","c":"muted","size":13,"parte":"a"},{"t":"text","p":[271.0,196],"s":"load","c":"force","size":14,"parte":"a"},{"t":"poly","pts":[[46.0,176.0],[61.0,175.4],[76.0,174.8],[91.0,174.2],[106.0,173.6],[121.0,173.0],[136.0,172.4],[151.0,171.8],[166.0,171.2],[181.0,170.6],[196.0,170.0],[211.0,169.4],[226.0,168.8],[241.0,168.2],[256.0,167.6],[271.0,167.0],[286.0,166.4],[301.0,165.8],[316.0,165.2],[331.0,164.6],[346.0,164.0]],"c":"force3","w":2.8,"parte":"l"},{"t":"poly","pts":[[46.0,176.0],[49.0,175.9],[52.0,175.8],[55.0,175.6],[58.0,175.5],[61.0,175.4],[64.0,175.2],[67.0,175.1],[70.0,175.0],[73.0,174.8],[76.0,174.7],[79.0,174.5],[82.0,174.4],[85.0,174.2],[88.0,174.0],[91.0,173.9],[94.0,173.7],[97.0,173.5],[100.0,173.4],[103.0,173.2],[106.0,173.0],[109.0,172.8],[112.0,172.6],[115.0,172.4],[118.0,172.2],[121.0,172.0],[124.0,171.8],[127.0,171.6],[130.0,171.3],[133.0,171.1],[136.0,170.9],[139.0,170.6],[142.0,170.4],[145.0,170.1],[148.0,169.8],[151.0,169.5],[154.0,169.2],[157.0,169.0],[160.0,168.6],[163.0,168.3],[166.0,168.0],[169.0,167.7],[172.0,167.3],[175.0,166.9],[178.0,166.6],[181.0,166.2],[184.0,165.8],[187.0,165.4],[190.0,164.9],[193.0,164.5],[196.0,164.0],[199.0,163.5],[202.0,163.0],[205.0,162.5],[208.0,161.9],[211.0,161.3],[214.0,160.7],[217.0,160.1],[220.0,159.4],[223.0,158.7],[226.0,158.0],[229.0,157.2],[232.0,156.4],[235.0,155.6],[238.0,154.7],[241.0,153.7],[244.0,152.7],[247.0,151.6],[250.0,150.5],[253.0,149.3],[256.0,148.0],[259.0,146.6],[262.0,145.1],[265.0,143.6],[268.0,141.8],[271.0,140.0],[274.0,138.0],[277.0,135.8],[280.0,133.5],[283.0,130.9],[286.0,128.0],[289.0,124.8],[292.0,121.3],[295.0,117.4],[298.0,113.0],[301.0,108.0],[304.0,102.3],[307.0,95.7],[310.0,88.0],[313.0,78.9],[316.0,68.0],[319.0,54.7],[322.0,38.0]],"c":"force4","w":2.8,"parte":"v"},{"t":"text","p":[352,168.0],"s":"lists","c":"force3","size":14,"a":"start","parte":"l"},{"t":"text","p":[304.0,62],"s":"neighbours","c":"force4","size":14,"a":"end","parte":"v"},{"t":"text","p":[54,26],"s":"comparisons","c":"muted","size":13,"a":"start"}]}
---
$$\parte{l}{C_{\text{lists}}\approx1+\frac{\alpha}{2}}\qquad\parte{v}{C_{\text{neighbours}}\approx\frac12\Bigl(1+\frac1{1-\alpha}\Bigr)}\qquad\parte{a}{\alpha=\frac nm}$$

[a] $\alpha$ : the load, the only thing that matters: the size of the table alone makes no difference
[l] $C$ : with lists, the average comparisons to find a key that is present grow slowly
[v] $\tfrac1{1-\alpha}$ : with neighbours, close to full the cost explodes: at $\alpha=0.9$ it is worth $5.5$
:::

::: legge Average cost of the operations
If $h$ scatters the keys as if they were drawn at random and $\alpha$ is kept under a fixed threshold, finding, inserting and removing cost on average a number of comparisons that **does not depend on $n$**.
:::

**Widening.** When $\alpha$ passes the threshold we take a double array and put all the keys back, recalculating $h(k)\bmod 2m$. It costs $n$, and happens so seldom that, divided among all the insertions, it weighs a few operations each.

**A good $h$.** It must use the whole key, be fast, and change a lot when the key changes a little. For a text a polynomial is often used: $h=(c_0b^{\ell-1}+c_1b^{\ell-2}+\dots+c_{\ell-1})\bmod p$, which depends on the order of the letters.

The worst case remains: if **all** the keys end up in the same box, we are back to going through a list. With keys chosen by an adversary it can happen, and this is why many languages mix a secret number into the function, different at every start.

::: approfondimento Hans Peter Luhn and the origin of the idea
Hans Peter Luhn had joined a computer company after inventing, among other things, an instrument for counting the threads of fabrics. In January $1953$ he wrote an internal note proposing to put information in "buckets" chosen with a calculation on the key, and to link in a chain those that ended up in the same bucket. It is the hash table with lists. The version with neighbours was born the following year, in a group that was writing a translator for the same machine and had little memory. How much it really cost stayed obscure for years, because the clusters of full boxes influence one another. Donald Knuth found the formula in $1963$, and has told that this calculation changed his profession: since then the exact analysis of algorithms has become a subject of study.
:::

## The proofs {#dimostrazione}

**With lists, missing key.** All the keys of the box are compared. Every key present lies in that box with probability $\tfrac1m$: on average they are $n\cdot\tfrac1m=\alpha$. $\square$

**With lists, key present.** Suppose that every key is added at the end. Looking for the key inserted $i$-th we look at it and at those, among the $i-1$ previous ones, that ended up in the same box: on average $1+\tfrac{i-1}m$. Taking the average over $i$,

$$\frac1n\sum_{i=1}^n\Bigl(1+\frac{i-1}m\Bigr)=1+\frac{n-1}{2m}\approx1+\frac\alpha2.\qquad\square$$

**The worst case is unavoidable.** If the possible keys are more than $m(n-1)$, whatever $h$ is, one box receives at least $n$ possible keys: with fewer, the total would be at most $m(n-1)$. Whoever inserts exactly those obtains a table with a single list. This is why the theorem speaks of an average. $\square$

## Worked examples {#esempi}

::: esempio Insertion with chaining and with probing
Keys $27,14,35,6,20$, with $h(k)=k$ and $m=7$. Fill the table with lists, then with neighbours. How many comparisons are needed on average to find a key again?

**The boxes.** Remainders: $27\to6$, $14\to0$, $35\to0$, $6\to6$, $20\to6$.

**With lists.** Box $0$: $14,35$; box $6$: $27,6,20$. Comparisons: $1,1,2,2,3$. Average $\tfrac95=1.8$.

**With neighbours.** $27$ in $6$, $14$ in $0$, $35$ in $1$. $6$ finds $6,0,1$ full and goes to $2$: four boxes. $20$ tries $6,0,1,2$ and goes to $3$: five. Average $\tfrac{1+1+2+4+5}5=2.6$. The two clusters have merged.
:::

::: esempio Choice of the load factor
A table with neighbours holds ten million keys. How many boxes are needed for a key to be found on average with at most $1.5$ comparisons? And with $3$?

**The formula.** $\tfrac12(1+\tfrac1{1-\alpha})=1.5$ gives $\tfrac1{1-\alpha}=2$, $\alpha=\tfrac12$: twenty million boxes.

**With $3$.** $\tfrac1{1-\alpha}=5$, $\alpha=0.8$: twelve and a half million.

**The choice.** It is an exchange between memory and time, and the designer decides it. Many implementations widen when $\alpha$ passes $\tfrac23$ or $\tfrac34$.
:::

The program fills a table with random keys, counts the comparisons and puts them next to the two formulas. Then it tries a very bad function.

```python The price of a collision
import random

def comparisons(keys, m, h, lists):
    """Average comparisons to find every key again."""
    table, total = [[] for _ in range(m)], 0
    for k in keys:
        p, seen = h(k) % m, 1
        if lists:
            seen += len(table[p])
        else:
            while table[p]:
                p, seen = (p + 1) % m, seen + 1
        table[p].append(k)
        total += seen
    return total / len(keys)

random.seed(1953)
m = 100_003
print("load    lists  formula   next    formula")
for a in (0.25, 0.5, 0.75, 0.9):
    keys = random.sample(range(10**12), int(a * m))
    measures = [comparisons(keys, m, lambda k: k, t) for t in (True, False)]
    print(f"{a:5}  {measures[0]:6.2f} {1 + a / 2:8.2f} {measures[1]:8.2f} {(1 + 1 / (1 - a)) / 2:8.2f}")

names = ["".join(p) for p in {tuple(random.sample("aeilmnorst", 6)) for _ in range(3000)}]
letter_sum = lambda t: sum(map(ord, t))
polynomial = lambda t: int.from_bytes(t.encode(), "big") * 31 % (2**61 - 1)
print([round(comparisons(names, 6007, h, True), 2) for h in (letter_sum, polynomial)])
>>> uscita
load    lists  formula   next    formula
 0.25    1.12     1.12     1.16     1.17
  0.5    1.25     1.25     1.51     1.50
 0.75    1.37     1.38     2.51     2.50
  0.9    1.45     1.45     5.44     5.50
[44.68, 1.24]
```

Measurements and formulas agree. With three thousand words the sum of the letters uses so few boxes that every search costs dozens of comparisons; the polynomial makes little more than one.

## Common mistakes {#errori}

::: errore Absence of collisions as an expectation
The possible keys are infinite and the boxes a finite number: two keys certainly coincide. A table that mistakes "same box" for "same key" returns somebody else's data. The final comparison between the keys is compulsory.
:::

::: errore Deletion with open addressing
With neighbours, emptying a box breaks the path: whoever ended up further on can no longer be found. We leave a mark "it was occupied", which the search steps over and an insertion can reuse.
:::

::: errore Mutable key
If a key changes after being inserted, its calculated box is another one and the datum seems to have disappeared. This is why Python refuses lists as keys and accepts tuples.
:::

## Exercises {#esercizi}

::: esercizio Table with collision lists [base]
With $h(k)=k$, $m=5$ and lists, insert $12,7,22,3,18,5$. What is the load? How many comparisons are needed to find $22$? And to say that $17$ is missing?
>>> soluzione
**The boxes.** Box $2$: $12,7,22$. Box $3$: $3,18$. Box $0$: $5$. Load $\tfrac65$: with lists it can exceed $1$.
---
**The searches.** $22$ is third: three comparisons. $17$ falls in box $2$: three comparisons, all failed.
:::

::: esercizio Poorly uniform hash function [base]
A table has $m=100$ boxes and uses as keys prices in cents with $h(k)=k$. Almost all the prices end in $99$. What happens? What would improve with $m=101$?
>>> soluzione
**With $100$.** $k\bmod100$ is the last two digits: almost all in box $99$. The table is a list.
---
**With $101$.** $99,199,299,\dots$ give $99,98,97,\dots$: every price in a different box, because $100\equiv-1$. A prime number of boxes hides the regularities of the keys.
:::

::: esercizio Expected fraction of empty slots [medio]
$n$ keys fall at random in $m$ boxes. What is the probability that a given box stays empty? How many are empty on average with $n=m$, for $m$ large? What does it say about the idea "as many boxes as keys"?
>>> soluzione
**The probability.** Every key avoids it with probability $1-\tfrac1m$: $(1-\tfrac1m)^n\approx e^{-\alpha}$ in all.
---
**With $n=m$.** $e^{-1}\approx0.368$: $37\%$ of the boxes are empty.
---
**What it says.** There would be room for all and more than a third stays unused, while other boxes hold two or three. It is the price of chance: a table lives with free space.
:::

::: esercizio Pairs with a given sum [medio]
In a list of $n$ integers we look for a pair with sum $100$. How many pairs does the direct method try? Describe a method that reads the list only once, and do it on $30,85,12,70$.
>>> soluzione
**Direct.** $\tfrac{n(n-1)}2$ pairs.
---
**With a table.** For every $x$ we ask whether $100-x$ has already been seen, then insert $x$. Every question costs on average a fixed number of comparisons.
---
**On the list.** $30$: $70$ is missing. $85$: $15$ is missing. $12$: $88$ is missing. $70$: $30$ is there. Found in four questions.
:::

::: esercizio Error probability of a Bloom filter [avanzato]
A **Bloom filter** keeps $m$ bits, all at zero. To insert a key we switch on the $k$ bits indicated by $k$ hash functions; a key is "perhaps present" if its $k$ bits are all on. Can it be wrong in saying "missing"? With $n$ keys what is the probability of a false "perhaps"? Calculate it with $m=10n$ and $k=7$.
>>> soluzione
**"Missing" is certain.** If the key had been inserted, its bits would be on, and nobody ever switches them off.
---
**A bit that is off.** After $kn$ random switchings, a bit is still off with probability $(1-\tfrac1m)^{kn}\approx e^{-kn/m}$.
---
**A false "perhaps".** $k$ bits must be on by chance: about $(1-e^{-kn/m})^k$. With $kn/m=0.7$: $1-e^{-0.7}\approx0.5034$, and $0.5034^7\approx0.0082$. With ten bits per key, however long it is, we are wrong less than once in a hundred. A browser can thus exclude almost all addresses without asking the network anything.
:::

## Did you get it? {#domande}

::: domanda Dependence on the load factor
A table with a thousand keys and one with a billion have the same load and the same good function. How do the average comparisons compare?
( ) The second makes about twenty more. | It would hold when halving a sorted list.
( ) The second makes a million times as many. | It would hold when going through a list.
(x) They are equal. | The formulas contain $\alpha$ and nothing else.
:::

::: domanda Performance of a nearly full table
A table with neighbours goes from a load of $0.5$ to $0.95$. What happens to the searches?
( ) Almost nothing: there is still room. | There is room, and to get there one crosses long clusters.
( ) They double, because the load has doubled. | The growth is much faster than the load.
(x) From about $1.5$ to over $10$ comparisons. | $\tfrac12(1+\tfrac1{0.05})=10.5$.
:::

::: domanda Operations penalised by a hash table
Compared with a sorted list, what does a hash table do **worse**?
(x) Listing the keys between two values. | Neighbouring keys have been scattered on purpose.
( ) Saying whether a key is present. | It is what it does best.
( ) Inserting a new key. | A sorted list must move all the following ones.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A hash function turns the key into the number of the box: we calculate instead of searching.
- Collisions arrive early; they are handled with lists or with neighbouring boxes.
- The average cost depends on the load $\tfrac nm$, kept low by widening the table.
- Order is lost: for intervals another structure is needed.
:::

**Before this lesson**: [Arrays, lists, stacks and queues](unit:strutture-dati-1), [Arithmetic of residue classes](unit:aritmetica-modulare-1). The birthday calculation is in [Occupancy, attempts, collisions](unit:variabili-discrete-4).

**After this lesson**: [Balanced search trees](unit:strutture-dati-3).

**Further reading**: D. E. Knuth, *The Art of Computer Programming*, volume 3, the chapter on hashing; T. H. Cormen and others, *Introduction to Algorithms*, the chapter on hash tables.
