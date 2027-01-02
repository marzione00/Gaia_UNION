---
unit: basi-di-dati-4
titolo: Transactions
sottotitolo: A thousand interleaved operations must be worth the same as those operations one after the other, even if the power fails halfway
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Fifty euros that vanish
There are $100$ euros in the account. At the same instant a deposit of $50$ arrives and a payment of $30$ leaves. Every operation reads the balance, does the sum, writes the new balance. At the end there are $70$ euros in the account instead of $120$. Neither operation made a mistake in its calculation. Where have the other fifty gone?
:::

Both read $100$. The deposit wrote $150$, and the payment wrote $70$ over it, calculated on a balance by then old. Each, on its own, is perfect. What breaks is their **interleaving**, and a bank has thousands of them per second.

## The idea in words {#idea}

::: idea A room with a key
To sign a register one enters a room, locks the door, reads, writes, leaves. If somebody is inside one waits. Nobody sees a half-written register, and the result is the same as if the people had passed one at a time, in **some** order. Which order matters to nobody.
:::

A **transaction** is a group of operations that counts as one: all or nothing, and as if it were alone. The system can mix as many as it likes to go faster, provided the result is indistinguishable from an execution in a row.

The analogy has two limits.

- A single room would make a queue for the whole country. Keys are given for each single account, and then two people can wait for each other, each with the key the other needs.
- Whoever leaves the room has finished. A computer can switch off with the pen in its hand, and the register must be able to return to a sensible state.

## The guided experiment {#esperimento}

::: previsione Which interleavings are harmless
The first transaction moves $50$ from account $x$ to account $y$. The second adds $10$ to $x$. The events are: the first reads and writes $x$, the second reads $x$, the first reads and writes $y$, the second writes $x$. Is the result worth an execution in a row?
( ) No, because they are mixed.
(x) Yes, as if the first had gone entirely before the second.
( ) Yes, as if the second had gone before.
( ) It depends on the figures in the accounts.
>>> esito
On $x$ the first has already finished when the second begins. On $y$ only the first works. No action of the second should come **before** one of the first. The actions on $y$ can be moved further back without anybody noticing, and the two become one after the other.
:::

::: laboratorio tabelle
{"vista":"storia","scelte":[{"nome":"a lost update","storia":"r1(x) r2(x) w1(x) w2(x)","dati":{"x":100},"quote":{"1":{"x":50},"2":{"x":-30}}},{"nome":"a harmless interleaving","storia":"r1(x) w1(x) r2(x) r1(y) w1(y) w2(x)","dati":{"x":100,"y":100},"quote":{"1":{"x":-50,"y":50},"2":{"x":10}}},{"nome":"two opposite orders","storia":"r1(x) w1(x) r2(x) w2(x) r2(y) w2(y) r1(y) w1(y)","dati":{"x":100,"y":100},"quote":{"1":{"x":-50,"y":50},"2":{"x":10,"y":10}}}]}
---
`r1(x)` means "transaction $1$ reads $x$", `w` is a write. Follow the values, then look at the lines: they join two actions that cannot change places. In the third example which of the two transactions should come first according to $x$? And according to $y$?
:::

In the third example $x$ says "$1$ first", $y$ says "$2$ first". No order satisfies both. Here the final result works out by chance, because they were additions; if the second had added an interest of ten per cent the accounts would be wrong.

## The formalism {#formalismo}

::: definizione Transaction
A **transaction** is a sequence of reads and writes that ends with a **commit**, `COMMIT`, or with a **rollback**, `ROLLBACK`. The system guarantees four properties.

- **Atomicity**: all its changes, or none.
- **Consistency**: if the declared rules held before, they hold after.
- **Isolation**: the result is as if the transactions had gone one at a time.
- **Durability**: after the commit the changes survive any failure.
:::

Two actions are in **conflict** if they belong to different transactions, concern the same datum and at least one is a write. Exchanging them can change the result. Two reads, or two actions on different data, can be exchanged freely.

::: lettura A lost update
{"w":420,"h":212,"items":[{"t":"text","p":[14,49],"s":"T₁","c":"force","size":17,"a":"start","parte":"a"},{"t":"text","p":[14,109],"s":"T₂","c":"force2","size":17,"a":"start","parte":"b"},{"t":"text","p":[14,169],"s":"x","c":"ax","size":17,"a":"start","parte":"x"},{"t":"line","p":[40,44,410,44],"c":"muted","w":1.2},{"t":"line","p":[40,104,410,104],"c":"muted","w":1.2},{"t":"circle","p":[84,44,6],"c":"force","parte":"a"},{"t":"text","p":[84,30],"s":"reads 100","c":"force","size":14,"parte":"a"},{"t":"line","p":[84,50,84,146],"c":"force","w":1.2,"dash":true,"parte":"a"},{"t":"circle","p":[176,104,6],"c":"force2","parte":"b"},{"t":"text","p":[176,90],"s":"reads 100","c":"force2","size":14,"parte":"b"},{"t":"line","p":[176,110,176,146],"c":"force2","w":1.2,"dash":true,"parte":"b"},{"t":"circle","p":[268,44,6],"c":"force","parte":"a"},{"t":"text","p":[268,30],"s":"writes 150","c":"force","size":14,"parte":"a"},{"t":"line","p":[268,50,268,146],"c":"force","w":1.2,"dash":true,"parte":"a"},{"t":"circle","p":[360,104,6],"c":"force2","parte":"b"},{"t":"text","p":[360,90],"s":"writes 70","c":"force2","size":14,"parte":"b"},{"t":"line","p":[360,110,360,146],"c":"force2","w":1.2,"dash":true,"parte":"b"},{"t":"text","p":[84,169],"s":"100","c":"ax","size":18,"parte":"x"},{"t":"text","p":[176,169],"s":"100","c":"ax","size":18,"parte":"x"},{"t":"text","p":[268,169],"s":"150","c":"ax","size":18,"parte":"x"},{"t":"text","p":[360,169],"s":"70","c":"force4","size":18,"parte":"x"},{"t":"text","p":[210,200],"s":"the plus fifty has disappeared","c":"force4","size":14,"parte":"x"}]}
---
$$\parte{a}{r_1(x)}\;\;\parte{b}{r_2(x)}\;\;\parte{a}{w_1(x)}\;\;\parte{b}{w_2(x)}\qquad\Rightarrow\qquad\parte{x}{T_1\to T_2\to T_1}$$

[a] $T_1$ : the deposit: reads $100$, writes $150$
[b] $T_2$ : the payment: it read $100$ before the write of $T_1$, and writes $70$
[x] $T_1\to T_2\to T_1$ : $r_2$ comes before $w_1$, hence $T_2$ before $T_1$; $r_1$ before $w_2$, hence $T_1$ before $T_2$: a closed loop
:::

::: legge Conflict serialisability
Draw a node per transaction and an arrow $T_i\to T_j$ when an action of $T_i$ precedes an action of $T_j$ with which it is in conflict. The interleaving is equivalent to an execution in a row, exchanging actions without conflict, **if and only if** the graph has no cycles. The order in a row is an ordering of the graph. An interleaving with this property is called **conflict serialisable**.
:::

**How it is obtained.** A classic method uses locks. To read a datum a shared lock is asked for, to write it an exclusive one. The **two-phase** rule says: after giving back a lock no others are asked for. This is enough to exclude cycles. It can happen however that two transactions wait for each other: the system notices and rolls one back, which tries again. Another method, very widespread, keeps several **versions** of every row: whoever reads sees a photograph taken at the beginning, and whoever writes can go on.

::: approfondimento A prize for operations nobody sees
In the Seventies Jim Gray, at IBM, asked himself what it meant **exactly** that a database works even when everything around goes wrong. With his colleagues he defined the transaction, the two-phase rule, the isolation levels, and showed with real programs that the price was bearable. Whoever withdraws money from a cash machine relies on those ideas. He received the Turing award in 1998. The debate has continued: when the data are in different cities, guaranteeing isolation costs at least a round trip, and for years many systems preferred to give it up in exchange for speed. Some have come back, after discovering how difficult it is to write a correct program without it.
:::

## The proofs {#dimostrazione}

**Without cycles they can be put in a row.** If the graph has no cycles there is a transaction $T$ without incoming arrows: no action of others in conflict with its own precedes it. The actions of $T$ can then be moved one by one to the beginning, passing only over actions that are not in conflict with them. The other transactions remain, with a graph still without cycles, and we repeat. $\square$

**With a cycle it is impossible.** Exchanging actions without conflict leaves all the arrows intact. In an execution in a row the arrows go from earlier transactions to later ones, hence there is no cycle. An interleaving with a cycle cannot become an execution in a row. $\square$

**The two phases are enough.** Let $T_i\to T_j$ be an arrow, on a datum $x$. $T_j$ obtained the lock on $x$ after $T_i$ gave it back. Call $\ell_i$ the instant in which $T_i$ obtains its last lock: by the rule it comes before any giving back, hence $\ell_i<\ell_j$. Along a cycle we would have $\ell_1<\ell_2<\dots<\ell_1$, impossible. $\square$

## Worked examples {#esempi}

::: esempio A transfer all or nothing
$80$ euros are moved from Ada, who has $100$, to Bruno. Then we try to move another $80$. The account cannot go below zero.

**The first time.** The two changes are in one transaction, which is committed.

**The second.** Bruno receives the $80$, then the withdrawal violates the rule on the balance. Rolling back, the credit already made disappears **too**. Without a transaction Bruno would have kept it.
:::

```sql Committing and rolling back
CREATE TABLE accounts (who TEXT PRIMARY KEY, balance INTEGER CHECK (balance >= 0));
INSERT INTO accounts VALUES ('Ada', 100), ('Bruno', 100);

BEGIN;
UPDATE accounts SET balance = balance + 80 WHERE who = 'Bruno';
UPDATE accounts SET balance = balance - 80 WHERE who = 'Ada';
COMMIT;
SELECT * FROM accounts;

BEGIN;
UPDATE accounts SET balance = balance + 80 WHERE who = 'Bruno';
UPDATE accounts SET balance = balance - 80 WHERE who = 'Ada';
SELECT * FROM accounts;
ROLLBACK;
SELECT * FROM accounts;
>>> uscita
who | balance
Ada | 20
Bruno | 180
Error: CHECK constraint failed: balance >= 0
who | balance
Ada | 20
Bruno | 260
who | balance
Ada | 20
Bruno | 180
```

The second answer, read inside the transaction, shows the half-way state: Bruno already has the money and so does Ada. Nobody else would see it. After the rollback the balances are those of before.

::: esempio Three transactions in court
$r_1(x)\;r_2(y)\;w_2(x)\;r_3(x)\;w_1(z)\;w_3(y)$. Is the interleaving lawful? In what order?

**The conflicts on $x$.** $r_1$ before $w_2$: $1\to2$. $w_2$ before $r_3$: $2\to3$. $r_1$ and $r_3$ are two reads.

**On $y$.** $r_2$ before $w_3$: $2\to3$. **On $z$** there is one action only.

**The verdict.** No cycle: it is equivalent to $1$, $2$, $3$ in a row.
:::

The program judges the interleavings with the graph, then counts how many of the possible mixtures of two transactions are lawful.

```python Judging the interleavings
from itertools import combinations, permutations

def read(history):
    return [(a[0], int(a[1]), a[3]) for a in history.split()]

def order(actions):
    arrows = {(a[1], b[1]) for a, b in combinations(actions, 2)
              if a[1] != b[1] and a[2] == b[2] and "w" in a[0] + b[0]}
    everyone = sorted({a[1] for a in actions})
    for p in permutations(everyone):
        if all(p.index(i) < p.index(j) for i, j in arrows):
            return p
    return None

for h in ("r1(x) r2(x) w1(x) w2(x)", "r1(x) w1(x) r2(x) r1(y) w1(y) w2(x)",
          "r1(x) r2(y) w2(x) r3(x) w1(z) w3(y)"):
    print(h, "->", order(read(h)))

T1 = read("r1(x) w1(x) r1(y) w1(y)")
T2 = read("r2(x) w2(x) r2(y) w2(y)")
total, lawful = 0, 0
for places in combinations(range(8), 4):
    a, b = iter(T1), iter(T2)
    history = [next(a) if i in places else next(b) for i in range(8)]
    total += 1
    lawful += order(history) is not None
print("mixtures:", total, "lawful:", lawful)
>>> uscita
r1(x) r2(x) w1(x) w2(x) -> None
r1(x) w1(x) r2(x) r1(y) w1(y) w2(x) -> (1, 2)
r1(x) r2(y) w2(x) r3(x) w1(z) w3(y) -> (1, 2, 3)
mixtures: 70 lawful: 12
```

Of the seventy ways of mixing two transactions that touch the same two accounts, only twelve are lawful. Relying on chance, when traffic grows, means going wrong more than four times in five.

## Common mistakes {#errori}

::: errore Reading, thinking, writing outside a transaction
The program reads the balance, shows it to a person, and a minute later writes the corrected value. In between anything may have happened. We write `SET balance = balance - 30`, which reads and writes together, or we check at the moment of writing that the value read is still the same.
:::

::: errore Keeping a transaction open while waiting
A transaction that waits for an answer from the network or from a user holds its locks, and behind it the queue forms. Prepare everything first, open, write, close.
:::

::: errore Believing that isolation is always complete
To go faster many systems use, if nobody says otherwise, a more permissive level: for example they guarantee only that committed data are read. An update can still be lost. The level is chosen, and it must be chosen knowing what is at risk.
:::

## Exercises {#esercizi}

::: esercizio Finding the conflicts [base]
In $r_1(x)\;w_2(x)\;r_1(y)\;w_2(y)$ list the conflicts and say whether the interleaving is lawful. And in $r_1(x)\;w_2(x)\;w_2(y)\;r_1(y)$?
>>> soluzione
**The first.** On $x$: $1\to2$. On $y$: $1\to2$. No cycle: it is worth $1$ then $2$.
---
**The second.** On $x$: $1\to2$. On $y$: $2\to1$. A cycle: transaction $1$ has seen half of the world before and half after.
:::

::: esercizio Which property is missing [base]
For each trouble say which of the four properties is violated: after a blackout a confirmed order has disappeared; a total was calculated while a transfer was halfway; a booking took the seat without recording the payment; a grade off the scale got in.
>>> soluzione
**The first two.** The vanished order violates durability, the half-way total isolation.
---
**The others.** The incomplete booking violates atomicity, the grade off the scale consistency.
:::

::: esercizio Two locks [medio]
The first transaction moves money from $x$ to $y$, the second from $y$ to $x$, both with two-phase locks. Describe an interleaving in which they block. Propose a rule that makes it impossible, and explain why it works.
>>> soluzione
**The deadlock.** The first takes $x$, the second takes $y$. The first asks for $y$ and waits; the second asks for $x$ and waits. For ever, if nobody steps in.
---
**The rule.** Number the accounts, and always ask for the locks in increasing order.
---
**Why.** In a circle of waits each waits for a lock with a number larger than those it has. Along the circle the numbers would always grow and return to the starting point, impossible.
:::

::: esercizio The journal before the data [medio]
A database writes every change on a journal **before** touching the tables, and on commit writes "committed" and forces the journal to disk. On switching on again what is done with the committed transactions, and with the half-finished ones? Why is it enough to force the journal, without waiting for the tables?
>>> soluzione
**Committed.** All their changes are redone: some may still have been in memory.
---
**Half-finished.** They are undone, using the old values kept in the journal.
---
**Why it is enough.** The journal contains everything needed to rebuild the tables. And it is written **in order**, much faster than many scattered pages. One forced write can serve a hundred transactions together.
:::

::: esercizio Two doctors on call [avanzato]
A hospital always wants at least one doctor on call. Ada and Bruno are, and ask at the same time to go off duty. Every transaction looks at an initial **photograph**, sees two doctors, concludes that it can be done, and removes its own name. They write different rows, hence the system with versions accepts both. Draw the graph of the conflicts, explain why the result is wrong, and propose a remedy.
>>> soluzione
**The actions.** Let $a$ and $b$ be the two rows. $T_1$ reads $a$ and $b$, writes $a$. $T_2$ reads $a$ and $b$, writes $b$. The reads see the initial values.
---
**The graph.** $T_1$ read $b$ before $T_2$ wrote it: $T_1\to T_2$. $T_2$ read $a$ before $T_1$ wrote it: $T_2\to T_1$. A cycle. In a row, the second would have seen one doctor only and would have given up.
---
**The remedy.** Ask for full isolation, which recognises the loop and rolls one of the two back. Or force the two transactions to write a **common** row, for example a counter of the doctors on call: the second write comes into conflict and is rejected. $\square$
:::

## Did you get it? {#domande}

::: domanda What isolation promises
Two transactions start together, with full isolation. Which result is guaranteed?
(x) That of one of the two orders in a row, without knowing which. | If the order matters, the program must decide it.
( ) The average of the two possible results. | One of the two happens in full.
( ) That of the first followed by the second. | It could also be the opposite order.
:::

::: domanda Two reads
Why can two reads of the same datum be exchanged?
(x) Because neither changes it, and each finds the same value. | A conflict requires at least one write.
( ) Because they happen in different transactions. | Two writes can be in different transactions too.
( ) Because reads are faster. | The effect counts, whatever the duration.
:::

::: domanda A rollback
A transaction has modified three rows and at the fourth meets an error. What does whoever reads after `ROLLBACK` see?
(x) The rows as they were before it began. | All or nothing.
( ) The modified rows, marked as provisional. | The undone changes disappear.
( ) The first three changes. | Atomicity does not admit half results.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A transaction is all or nothing, isolated from the others, and after the commit withstands failures.
- Conflict: same datum, different transactions, at least one write.
- An interleaving is lawful if the graph of conflicts has no cycles.
- Two-phase locks or versions for isolation, a journal for durability.
:::

**Before this lesson**: [Indexes and query plans](unit:basi-di-dati-3), [Process creation and safe file writing](unit:sistemi-operativi-4).

**After this lesson**: [Degrees, paths, trees](unit:grafi-e-alberi-2) for graphs without cycles, [Databases, orders, paradoxes](unit:insiemi-e-relazioni-4) for putting them in order.

**Further reading**: J. Gray and A. Reuter, *Transaction Processing: Concepts and Techniques*; M. Kleppmann, *Designing Data-Intensive Applications*, the chapter on transactions.
