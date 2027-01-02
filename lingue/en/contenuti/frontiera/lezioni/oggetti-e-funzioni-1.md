---
unit: oggetti-e-funzioni-1
titolo: Encapsulation and invariants
sottotitolo: Closing the data behind a few methods, so that what is true at the start stays true forever
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Inconsistent state of an object
One morning a library's program announces that $-1$ copies of a novel are available. The number sits in a variable, and in the program there are forty-three places that modify it, written over six years by five people. One of them is wrong, and to find it all of them must be read. Could it have been arranged that the suspects were **three**?
:::

A number like that has a rule: it lies between zero and the total number of copies. The rule was in the head of whoever wrote the first line, and nowhere else. An **object** is a way of writing it into the program and of entrusting it to someone.

## The idea in words {#idea}

::: idea The glass of the vending machine
A drinks vending machine keeps two accounts together, the coins in the box and the cans on the shelves. From outside only the buttons can be seen. Each button does a complete job: it takes the money **and** delivers, or it gives everything back. If the glass were open, someone would take a can without paying, and in the evening the accounts would be false. This is what the glass is for: it makes the two accounts change only **together**, at the hand of those who know the rule.
:::

The analogy has two limits.

- Glass is solid. In some languages, such as Java, private fields are really protected; in Python a name starting with `_` is a sign saying "no entry", and whoever wants to walks past it.
- A vending machine serves one customer at a time. An object called by two parts of a program at the same moment can be caught with the job half done: this is discussed in [Race conditions](unit:concorrenza-1).

## The guided experiment {#esperimento}

::: previsione Minimal sequence violating an invariant
An Interval object has two fields, `low` and `high`, and promises `low <= high`. It has three methods: `up` moves both by one, `widen` raises `high`, `shrink` lowers it if `low < high`. We start from $2$ and $5$, and the fields are closed. How many calls are needed to have `low` greater than `high`?
( ) Four, one more than the starting width.
( ) It depends on the order of the calls.
(x) No number of calls is enough.
( ) At least eight, because the fields go up to eight.
>>> esito
Every method, starting from a state in which the promise is true, leaves one in which it is still true. After one call it is true, so after two, so after a thousand. To know this we looked at three methods, one at a time, without trying any sequence.
:::

::: laboratorio oggetti
{"vista":"promessa","scelte":[{"nome":"an interval","classe":"Interval","campi":{"low":2,"high":5},"promessa":"low <= high","metodi":{"up":["low = low + 1","high = high + 1"],"widen":["high = high + 1"],"shrink":["if low < high: high = high - 1"]}},{"nome":"a forgotten check","classe":"Interval","campi":{"low":2,"high":5},"promessa":"low <= high","metodi":{"up":["low = low + 1","high = high + 1"],"widen":["high = high + 1"],"shrink":["high = high - 1"]}},{"nome":"copies and loans","classe":"Shelf","campi":{"copies":3,"loans":1},"promessa":"0 <= loans <= copies","metodi":{"lend":["if loans < copies: loans = loans + 1"],"give_back":["if loans > 0: loans = loans - 1"],"buy":["copies = copies + 1"],"discard":["if copies > 0: copies = copies - 1"]}}]}
---
In the third example one of the four methods betrays the promise. Read them and say which, then ask the laboratory for the shortest path. Finally open the fields and tap a dark square: which methods now misbehave?
:::

## The formalism {#formalismo}

An **object** holds together a **state**, that is the values of its fields, and the **methods**, the functions that may read it and change it. A **class** is the design from which objects of the same type are built. The **interface** is the list of the methods with what they promise: it is all one needs to know in order to use it.

::: definizione Invariant of an object
A property $I(s)$ of the state $s$ is an **invariant** if it is true as soon as the object is built and every time a method has finished. To **encapsulate** means to arrange that only the methods write into the fields.
:::

::: lettura Three obligations and a pane of glass
{"w":486,"h":190,"items":[{"t":"line","p":[372,36,372,16],"c":"force2","w":3},{"t":"line","p":[372,16,128,16],"c":"force2","w":3},{"t":"line","p":[128,16,128,174],"c":"force2","w":3},{"t":"line","p":[128,174,372,174],"c":"force2","w":3},{"t":"line","p":[372,174,372,158],"c":"force2","w":3},{"t":"line","p":[372,68,372,126],"c":"force2","w":3},{"t":"poly","pts":[[192,66],[308,66],[308,124],[192,124]],"close":true,"c":"force","w":2.0,"parte":"c"},{"t":"text","p":[250.0,100.6],"s":"","c":"force","size":16,"parte":"c"},{"t":"text","p":[250,90],"s":"copies 3","c":"force","size":16,"parte":"c"},{"t":"text","p":[250,112],"s":"loans 1","c":"force","size":16,"parte":"c"},{"t":"arrow","p":[18,95,122,95],"c":"force3","w":3,"parte":"a"},{"t":"text","p":[66,84],"s":"build","c":"force3","size":15,"parte":"a"},{"t":"poly","pts":[[328,36],[416,36],[416,68],[328,68]],"close":true,"c":"force2","w":2.0,"parte":"b"},{"t":"text","p":[372.0,57.25],"s":"lend","c":"force2","size":15,"parte":"b"},{"t":"arrow","p":[476,52,422,52],"c":"force2","w":2.6,"parte":"b"},{"t":"arrow","p":[324,52,312,82],"c":"force2","w":2.4,"parte":"b"},{"t":"poly","pts":[[328,126],[416,126],[416,158],[328,158]],"close":true,"c":"force2","w":2.0,"parte":"b"},{"t":"text","p":[372.0,147.25],"s":"give back","c":"force2","size":15,"parte":"b"},{"t":"arrow","p":[476,142,422,142],"c":"force2","w":2.6,"parte":"b"},{"t":"arrow","p":[324,142,312,108],"c":"force2","w":2.4,"parte":"b"}]}
---
$$\parte{a}{I(s_0)}\qquad\quad\parte{b}{I(s)\;\Rightarrow\;I(m(s))}\qquad\quad\parte{c}{s}$$

[a] $s_0$ : the state just **built** respects the promise
[b] $m$ : every **method** finds it true and leaves it true
[c] $s$ : the **fields**, behind the glass, change only at the hand of the methods
:::

::: legge Preservation of the invariant
If the promise holds at construction, if every method preserves it and if nobody else writes into the fields, then it holds after any sequence of calls, however long.
:::

During a method the promise may be false for an instant: `up` raises `low`, then `high`, and with an interval of width zero, between the two lines `low` exceeds `high`. Only the moment when the method hands back control matters.

**The same object, or an equal one.** A name leads to an object, and two names can lead to the **same** one: what is changed through one is seen through the other. In Python `a is b` asks whether the object is the same, `a == b` whether the two have equal value. Two ten-euro notes are equal and they are two; your account and "account number $17$" may be a single one.

::: approfondimento Simula and the birth of objects
In the nineteen-sixties, in Oslo, Ole-Johan Dahl and Kristen Nygaard were writing programs that simulated harbours and factories. Every ship had its own data and its own behaviour, and it paid to keep them in the same place. The language that came out of it, Simula $67$, already had classes, objects and inheritance. In $1972$ David Parnas, in a journal for software engineers, gave the deeper reason: a program is divided into parts **according to the decisions that might change**, and each part hides its own. In the same decade, in California, Alan Kay's group built with Smalltalk an environment made only of objects, windows included. C++, Java, Python and JavaScript descend in different ways from these ancestors.
:::

## The proofs {#dimostrazione}

**Preservation of the invariant.** We proceed by induction on the number $n$ of calls. With $n=0$ the state is $s_0$, and $I(s_0)$ holds by the first obligation. Suppose that after $n$ calls the state $s_n$ respects the promise. Between one call and the next nobody writes into the fields, so call $n+1$ still finds $s_n$; the method $m$ produces $s_{n+1}=m(s_n)$, and by the second obligation $I(s_{n+1})$ is true. $\square$

**Where the glass is needed.** In the proof there is a short sentence, "between one call and the next nobody writes into the fields". If any line of the program can do so, the induction breaks there. With the glass, to check an object with $k$ methods $k+1$ verifications are enough. Without it, we must look at every line of the program that touches those fields, and look again every time one is added. $\square$

**A leaking glass.** A method returns the internal list, the very same one, without copying it. Whoever receives it has a second name for the inside of the object, and one `append` of theirs changes the state between one call and the next. No method is wrong, and yet the short sentence has become false. $\square$

## Worked examples {#esempi}

::: esempio Circular queue as an object
A waiting queue is kept in an array of $N=5$ places, arranged in a ring. The fields are `start`, the place of the first, and `count`. The promise is $0\le\text{count}\le N$ and $0\le\text{start}<N$.

**Entering.** If `count` is less than $5$, the newcomer goes to place $(\text{start}+\text{count})\bmod 5$ and `count` grows by one. With `start` $=3$ and `count` $=4$ the occupied places are $3,4,0,1$, and the newcomer goes to $(3+4)\bmod 5=2$.

**Leaving.** If `count` is greater than zero, the one at `start` leaves, and `start` becomes $(\text{start}+1)\bmod 5$; `count` decreases by one.

**The check.** Entering brings `count` to $5$ at most, leaving to $0$ at least, and the remainder of the division by $5$ always lies between $0$ and $4$. Three lines of verification hold for every possible queue. Whoever uses the queue knows nothing of the ring: tomorrow it may be replaced by a list, and nobody will notice.
:::

The library shelf, written as a class. The method `holds` checks the promise, and the program first tries the right way, then the one that goes through a leaking glass.

```python A shelf that keeps the promise
class Shelf:
    """Promise: the readers are all different and never more than the copies."""

    def __init__(self, copies):
        self._copies = copies
        self._readers = []

    def holds(self):
        readers = self._readers
        return len(set(readers)) == len(readers) <= self._copies

    def lend(self, who):
        if who in self._readers or len(self._readers) == self._copies:
            return False
        self._readers.append(who)
        return True

    def give_back(self, who):
        if who in self._readers:
            self._readers.remove(who)

    def available(self):
        return self._copies - len(self._readers)

    def inside(self):
        return self._readers

    def listing(self):
        return tuple(self._readers)

s = Shelf(2)
for who in ["Ada", "Alan", "Grace", "Ada"]:
    print(f"{who:6}", s.lend(who), s.available(), s.holds())
try:
    s.listing().append("Grace")
except AttributeError:
    print("a tuple stays as it is:", s.holds())
s.inside().append("Grace")
print("through the leaking glass:", s.available(), s.holds())
>>> uscita
Ada    True 1 True
Alan   True 0 True
Grace  False 0 True
Ada    False 0 True
a tuple stays as it is: True
through the leaking glass: -1 False
```

The first four lines show two successful loans and two refused, with the promise always true. Then `listing` hands over a tuple, that is a copy that stays as it is, and the shelf is safe. `inside` hands over the list itself: one line written elsewhere is enough, and the available copies become $-1$. It is the library's fault, and now we know where it can get in.

## Common mistakes {#errori}

::: errore Getters and setters for every field
If `set_low` and `set_high` accept any number, the glass is open and there is a sign on it as well. Useful methods bear the name of a complete action, `up`, `lend`, `transfer`, and lead from a good state to another good state.
:::

::: errore Identity confused with equality
`b = a` adds a name, and the object remains one. Whoever writes `b = a` to have a backup copy discovers that the copy changes together with the original. A copy is asked for explicitly, for example with `list(a)`.
:::

::: errore Invariant checked in some methods only
A method added last, like `discard` in the laboratory, is often the one that breaks it: whoever writes it thinks of the copies and forgets the loans. The invariant should be written at the top of the class, where anyone adding a method will read it.
:::

## Exercises {#esercizi}

::: esercizio Invariant of a clock [base]
A Clock promises `0 <= hours <= 23` and `0 <= minutes <= 59`. The method `tick` is: `minutes = minutes + 1`, then `if minutes == 60:` with `minutes = 0` and `hours = hours + 1`. Does it keep the promise? If not, correct it.
>>> soluzione
**The case that breaks it.** From $23$ hours and $59$ minutes we arrive at $24$ hours and $0$ minutes: the promise is false. From every other state it is fine.
---
**The correction.** `hours = (hours + 1) % 24`: the remainder of the division by $24$ always lies between $0$ and $23$.
:::

::: esercizio Number of objects created [base]
We run `a = [1, 2]`, then `b = a`, then `c = [1, 2]`, then `b.append(3)`. How many list objects exist? What are the values of `a`, `c`, `a is b`, `a == b`, `a == c`?
>>> soluzione
**Two lists.** Every pair of square brackets builds one; `b = a` reuses one.
---
**The values.** `a` is `[1, 2, 3]` and `c` is `[1, 2]`. `a is b` and `a == b` are true, `a == c` is false: before `append` it was true.
:::

::: esercizio Invariant of a triangle [medio]
A Triangle has sides $a\ge b\ge c>0$ and promises $a<b+c$. The method `lengthen(d)` adds $d>0$ to side $a$. For which $d$ does it keep the promise? Does the method `scale(k)`, which multiplies the three sides by $k>0$, need a check?
>>> soluzione
**Lengthening.** After the method we need $a+d<b+c$, that is $d<b+c-a$. The number on the right is positive precisely because the promise held before.
---
**Scaling.** From $a<b+c$, multiplying by $k>0$, it follows that $ka<kb+kc$, and the order of the sides stays too: it is enough to check $k>0$.
---
**The lesson.** The check of a method is obtained from the promise written **after** the method, going backwards.
:::

::: esercizio States of a circular queue [medio]
In the ring queue with $N$ places, how many pairs (`start`, `count`) respect the promise? How many represent the empty queue? Why can't someone comparing two queues simply compare the fields?
>>> soluzione
**All of them.** `start` has $N$ values and `count` has $N+1$, from $0$ to $N$: there are $N(N+1)$ pairs. With $N=5$ there are $30$.
---
**The empty ones.** Those with `count` $=0$, whatever `start` is: $N$.
---
**The comparison.** Two empty queues with different `start` have different fields and are the same queue for whoever uses them. Equality must be decided on the **meaning**: the people waiting, in order.
:::

::: esercizio Abstraction function [avanzato]
A Set of numbers is kept in a list. In version A the list is increasing and without repetitions; in version B there is no promise at all. (a) How many lists of length $3$ represent $\{1,2\}$ in each version? (b) Prove that in version A two sets are equal if and only if the lists are equal. (c) Which of the two makes adding fast and which makes searching fast?
>>> soluzione
**(a)** In A none: the only list is $[1,2]$, of length $2$. In B all those made of $1$ and $2$ in which both appear: $2^3-2=6$.
---
**(b)** If the lists are equal so are the sets. Conversely, the first element of an increasing list is the minimum of the set, the second is the minimum of what remains, and so on: the set determines the list one place at a time.
---
**(c)** In B we add at the end, one step, and search by looking at everything. In A we search by halving, about $\log_2 n$ comparisons, and to add we must shift those that come after. The promise costs the writer and repays the reader. $\square$
:::

## Did you get it? {#domande}

::: domanda Purpose of encapsulation
Why is it worth closing the fields of an object?
( ) To make the program faster. | One more method, if anything, costs something.
( ) To keep the data secret from other programmers. | Everyone can read the code: what is governed is who writes, more than who looks.
(x) So that the promise can be checked by looking only at the methods. | It is the hypothesis that holds up the whole proof.
:::

::: domanda Temporary violation of an invariant
Inside `up`, after the first line, `low` is greater than `high`. Is the object broken?
( ) Yes, an invariant must hold after every line. | That way it would be impossible to change two linked fields.
( ) It depends on the language. | The idea is the same in all of them.
(x) No, the promise must hold when the method ends. | Provided nobody looks at the object in the meantime.
:::

::: domanda Exposure of the internal representation
A method returns the internal list of the object. What is the risk?
(x) Whoever receives it can change the state without going through the methods. | They hold a second name for the same list.
( ) The list takes up twice the memory. | On the contrary: it is a single one, and that is the trouble.
( ) None, if the name starts with `_`. | The name of the field is beside the point: the list is already out.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An object holds together the data and the few functions that may change them.
- The promise is checked at construction and once per method, and holds for every sequence of calls.
- The glass is a hypothesis of the proof: if someone writes into the fields from outside, the proof falls.
- Two names can lead to the same object: whoever hands over the inside also hands over the right to change it.
:::

**Before this lesson**: [Specification and correctness of a program](unit:fondamenti-di-programmazione-2), [Weakest precondition and formal verification](unit:lambda-calcolo-tipi-e-correttezza-4).

**After this lesson**: [Polymorphism and the substitution principle](unit:oggetti-e-funzioni-2).

**Further reading**: D. L. Parnas, *On the Criteria To Be Used in Decomposing Systems into Modules*, 1972; B. Liskov, J. Guttag, *Program Development in Java*, 2000.
