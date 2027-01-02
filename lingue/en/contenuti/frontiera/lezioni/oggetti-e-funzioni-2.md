---
unit: oggetti-e-funzioni-2
titolo: Polymorphism and the substitution principle
sottotitolo: The same message, many answers: how a program chooses the right method while it is running
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Unhandled case in a chain of conditionals
A drawing program knows five shapes. Twelve functions start in the same way: "if it is a circle do this, if it is a square do that…". The hexagon is added, and all twelve must be touched up. Eleven are fine. In the twelfth, the one that computes the cost of the paint, nobody remembered: for months hexagons leave the calculation with an area of $0$. Could the area have been asked **of the shape**?
:::

## The idea in words {#idea}

::: idea One gesture, forty instruments
The conductor lowers the baton and everyone plays. The conductor does not need to know how to hold a bow or where to put the fingers on a flute: a signal has been given, and each has answered with their own instrument. If a harp arrives tomorrow, the gesture stays the same. In a program the signal is the name of a method, `area()`, and every object answers with the version of its class.
:::

The analogy has two limits.

- A musician knows how to play their instrument. An object often **searches**: if its class lacks the method, it looks in the one it descends from, and so on upwards.
- Someone who sits among the violins and plays the drum has answered the gesture, and has ruined the concert. Having a method with the right name is too little: it must keep what the others expect.

## The guided experiment {#esperimento}

::: previsione Dynamic dispatch within a class
The class Shape has two methods: `area`, which returns $0$, and `describe`, which prints "area" followed by what `self.area()` returns. Square descends from Shape and writes its own `area`, the side squared; `describe` it inherits. A square of side $3$ receives `describe()`. What does it print?
( ) "area 0", because `describe` is written inside Shape.
(x) "area 9", because the object is a square.
( ) Both, one after the other.
( ) An error: Square has no `describe`.
>>> esito
`describe` is found in Shape, and the call inside it starts again **from the bottom**, from the class of the object. This way the code written years ago in Shape also works with shapes invented later.
:::

::: laboratorio oggetti
{"vista":"risposta","scelte":[{"nome":"shapes","classi":[{"nome":"Shape","padre":null,"metodi":{"describe":["area"],"area":[]}},{"nome":"Circle","padre":"Shape","metodi":{"area":[]}},{"nome":"Square","padre":"Shape","metodi":{"area":[]}}],"oggetto":"Square","metodo":"describe"},{"nome":"adding with super","classi":[{"nome":"Account","padre":null,"metodi":{"deposit":["log"],"log":[]}},{"nome":"HomeAccount","padre":"Account","metodi":{"log":["super.log"]}},{"nome":"AbroadAccount","padre":"HomeAccount","metodi":{"deposit":["convert","super.deposit"],"convert":[]}}],"oggetto":"AbroadAccount","metodo":"deposit"},{"nome":"a missing method","classi":[{"nome":"Instrument","padre":null,"metodi":{"play":["note"]}},{"nome":"Flute","padre":"Instrument","metodi":{"note":[]}},{"nome":"Drum","padre":"Instrument","metodi":{"beat":[]}}],"oggetto":"Drum","metodo":"play"}]}
---
Predict who answers before each step. Then tick "Choice made before running" and repeat with the square: what area would you get?
:::

## The formalism {#formalismo}

Several classes can offer the same **interface**, that is the same method names with the same promises. Whoever uses them writes `f.area()` and accepts any object that keeps it: the code is said to be **polymorphic**, capable of many forms. A class can **descend** from another: it inherits its methods, adds some, and can **override** those it wants different. This link is called **inheritance**.

::: definizione Method lookup
When an object of class $C$ receives the call $m$, the first class that has $m$, climbing from $C$, answers:

$$\text{who}(C,m)=\begin{cases}C&\text{if }C\text{ has }m\\[2pt]\text{who}(\text{parent of }C,\;m)&\text{otherwise}\end{cases}$$

The choice takes place **during execution**, because it depends on the object, and the text of the program often does not know which one it is.
:::

::: lettura Climbing until someone answers
{"w":386,"h":208,"items":[{"t":"circle","p":[56,172,20],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"o"},{"t":"text","p":[56,178.3],"s":"q","c":"force","size":18,"parte":"o"},{"t":"poly","pts":[[140,150],[366,150],[366,196],[140,196]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[152,179],"s":"Square","c":"ax","size":17,"a":"start"},{"t":"text","p":[354,179],"s":"no area","c":"muted","size":16,"a":"end"},{"t":"poly","pts":[[140,84],[366,84],[366,130],[140,130]],"close":true,"c":"force3","w":2.8,"parte":"t"},{"t":"text","p":[152,113],"s":"Rectangle","c":"force3","size":17,"a":"start","parte":"t"},{"t":"text","p":[354,113],"s":"area","c":"force3","size":16,"a":"end","parte":"t"},{"t":"poly","pts":[[140,18],[366,18],[366,64],[140,64]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[152,47],"s":"Shape","c":"ax","size":17,"a":"start"},{"t":"text","p":[354,47],"s":"area","c":"muted","size":16,"a":"end"},{"t":"arrow","p":[80,172,134,172],"c":"force","w":2.6,"parte":"o"},{"t":"arrow","p":[253,148,253,134],"c":"force3","w":2.6,"parte":"t"},{"t":"arrow","p":[253,82,253,68],"c":"muted","w":1.6}]}
---
$$\text{who}(\parte{o}{\text{Square}},\;\text{area})=\parte{t}{\text{Rectangle}}$$

[o] $q$ : the search starts from the class of the **object**
[t] $\text{area}$ : it **stops** at the first class that has the method, and those above are ignored
:::

Inside a method, `self.area()` starts again from the bottom, while `super().area()` goes on from the class above the one in which it is written: it is for those who want to **add** something to the inherited version instead of replacing it.

::: legge Substitution principle
A class $S$ can replace $T$ when every program that relies on the promises of $T$ stays correct with an object of $S$. For every method:

$$\text{asks}_T\Rightarrow\text{asks}_S\qquad\qquad\text{guarantees}_S\Rightarrow\text{guarantees}_T$$

$S$ asks at most what $T$ asks, and guarantees at least what $T$ guarantees.
:::

**Is, or has.** A square **is** a shape: descending makes sense. A car **has** an engine: the engine sits in a field, and the car passes requests on to it. This second way is called **composition**. It is freer, because the engine can be changed even while the program is running, and for reusing a piece of code it is almost always the right choice.

::: approfondimento Cost of a virtual call
In C++ and in Java the compiler prepares for every class a **table** of addresses, one per method, always in the same order: `area` sits, for example, in place $1$ for all shapes. Every object carries the address of its class's table. Calling `f.area()` means reading that address, reading place $1$ and [jumping there](unit:istruzioni-e-assembly-3): two memory reads and one jump. The climb has already been done, once and for all, during compilation. In Python classes can be changed while the program runs, and the search goes through dictionaries; the interpreter remembers the last answer found at each point of the program and reuses it if the class is the same.
:::

## The proofs {#dimostrazione}

**Why the two implications are enough.** A program uses an object believed to be of class $T$. Before calling $m$ it made sure that $\text{asks}_T$ holds. The object is of class $S$: from $\text{asks}_T\Rightarrow\text{asks}_S$ the method of $S$ has what it needs, and when it ends $\text{guarantees}_S$ holds. From $\text{guarantees}_S\Rightarrow\text{guarantees}_T$ the program finds what it expected, and goes on as if nothing had happened. The same reasoning is repeated at every call. $\square$

**A square in a tight fit.** A Rectangle has `set_base(b)`, which guarantees: the base becomes $b$ **and the height stays as it was**. A program writes: base $5$, height $4$, area $20$, and this is proved. Square descends from Rectangle, and to stay square its `set_base` also moves the height. After the same two lines the base is $4$ and the area $16$: the proof of the program was correct, and it is the second implication that has failed. In geometry every square is a rectangle; among objects that **change**, a square keeps fewer promises. If the methods that change the sides are missing, the problem vanishes. $\square$

## Worked examples {#esempi}

::: esempio Common interface for three channels
A shop notifies its customers by e-mail, by text message or on the phone, on four occasions: order, shipping, delivery, return.

**With questions.** In each of the four occasions there is an "if it is e-mail, if it is a text, if it is the phone": $4\cdot3=12$ branches. A new channel adds four, scattered in four places.

**With an interface.** Every channel has a method `send(text)` that returns true if the sending succeeded. The four occasions call `channel.send(text)`: three methods and four calls. A new channel is a new class, and the occasions stay as they are.

**Composing.** The class Retry contains any channel and also offers `send`: it calls the channel up to three times. If one sending fails with probability $0.1$, and the attempts are independent, all three fail with probability $0.1^3=0.001$. Retry sits around e-mail, a text, or another Retry, without knowing what it contains.
:::

The program searches for methods by hand, in six lines, and compares its choice with Python's.

```python The search, redone by hand
class Shape:
    def area(self):
        return 0

    def describe(self):
        return f"{type(self).__name__}: area {self.area()}"

class Rectangle(Shape):
    def __init__(self, base, height):
        self.base, self.height = base, height

    def area(self):
        return self.base * self.height

class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

    def describe(self):
        return super().describe() + ", all sides equal"

def who_answers(cls, method):
    while cls is not None:
        if method in vars(cls):
            return cls
        cls = cls.__base__
    return None

for f in (Shape(), Rectangle(5, 4), Square(3)):
    print(f.describe())

for method in ("area", "describe", "rotate"):
    choice = who_answers(Square, method)
    name = choice.__name__ if choice else "nobody"
    same = choice is None or vars(choice)[method] is getattr(Square, method)
    print(f"{method:9} {name:11} {same}")
>>> uscita
Shape: area 0
Rectangle: area 20
Square: area 9, all sides equal
area      Rectangle   True
describe  Square      True
rotate    nobody      True
```

The square inherits `area` from the rectangle, and its `describe` extends that of Shape through `super`: three classes have collaborated on one line. The hand-written function chooses every time the same class that Python chooses, and for `rotate` it reaches the top without finding anyone.

## Common mistakes {#errori}

::: errore Explicit type check
A chain of `if type(f) == Circle` repeated in several places says that a method is missing. The day a new type arrives, every chain must be found by hand, and the forgotten one stays silent. With a missing method, instead, the program stops and says its name.
:::

::: errore Inheritance for code reuse
A Stack that descends from `list` gets `append` and `pop` for free, and with them `insert`, which slips an element into the middle: the [promise of the stack](unit:strutture-dati-1) is already broken. A Stack that **contains** a list offers only the methods it wants.
:::

::: errore Static dispatch presumed in the parent class
Whoever writes `self.area()` in Shape calls the version of the object, which may be written ten years from now by someone else. It is the strength of the mechanism and its fragility: overriding one method can change the behaviour of others that call it.
:::

## Exercises {#esercizi}

::: esercizio Resolution over three generations [base]
A has the methods `f` and `g`; B descends from A and overrides `g`; C descends from B and overrides `f`. The method `f` of A calls `self.g()`. Who answers to: (a) `f` on an object B; (b) `g` on an object C; (c) the `g` called by `f` on an object B?
>>> soluzione
**(a)** B has no `f`: we climb, A answers.
---
**(b)** C has no `g`: we climb to B, which has it. B answers.
---
**(c)** We start again from the class of the object, B: B answers, even though the call is written in A.
:::

::: esercizio Inheritance and composition [base]
Descend or contain? (a) Cat and Animal; (b) Playlist and list of tracks; (c) Lift and Door; (d) CompressedFile and File, if everything one does with a file can be done with a compressed one.
>>> soluzione
**(a)** A cat is an animal: descend.
---
**(b)** A playlist **has** tracks. If it descended from the list, anyone could sort it or empty it with the methods of the list: contain.
---
**(c)** Contain: indeed, it has one per floor. **(d)** Descending is fine, because the condition is exactly that of substitution.
:::

::: esercizio Contracts compatible with substitution [medio]
The method `root(x)` of T asks $x\ge0$ and guarantees $|r^2-x|\le0.01$. Which classes can stand in for T? $S_1$ asks $x\ge0$ and guarantees $|r^2-x|\le0.001$. $S_2$ asks $x\ge1$ and guarantees $|r^2-x|\le0.01$. $S_3$ accepts every $x$, guarantees $|r^2-x|\le0.01$ if $x\ge0$ and returns $0$ otherwise.
>>> soluzione
**$S_1$ yes.** It asks the same and guarantees more.
---
**$S_2$ no.** A program that relies on T may call with $x=0.5$, and $S_2$ expected at least $1$: $x\ge0$ does not imply $x\ge1$.
---
**$S_3$ yes.** It asks less, and for every $x$ that T would have accepted it guarantees the same. The behaviour on negative numbers is extra, and whoever knows only T does not see it.
:::

::: esercizio Multiple inheritance and linearisation [medio]
In Python a class can descend from two. A is at the top; B and C descend from A; D is declared `class D(B, C)`. Python searches in the order D, B, C, A. If `m` is written in A and in C, who answers for an object D? What would happen with the order D, B, A, C, and why would it be inconvenient?
>>> soluzione
**With Python's order.** D and B have no `m`; C has it: C answers.
---
**With the other order.** A would answer, before reaching C. C had overridden `m` precisely to correct A, and the correction would vanish.
---
**The rule.** A class always comes after all those that descend from it: A waits for both B and C. It is an [order compatible with the arrows](unit:insiemi-e-relazioni-4) of the drawing.
:::

::: esercizio Fragile base class [avanzato]
A Set has `add(x)` and `add_all(v)`; the second calls `self.add` for each element. A subclass wants to count how many additions have been requested: it overrides `add` (counts one and calls `super`) and `add_all` (counts the length of `v` and calls `super`). Three elements are added with `add_all`. What is the value of the counter? Why can't whoever writes the subclass notice it by reading the interface? Propose a solution that stays right however the parent class is written.
>>> soluzione
**The count.** `add_all` counts $3$, then the parent version calls `self.add` three times, which is the new one and counts another $3$. The counter is $6$.
---
**Why it is invisible.** The interface says what `add_all` achieves, and is silent on **how**. If the parent inserted the elements without going through `add`, the counter would be $3$. The subclass depends on an internal choice, which may change with the next update.
---
**The solution.** Compose: a class CountedSet **contains** a Set and offers the same two methods. Its `add_all` counts $3$ and passes the request to the inner set, which calls its **own** `add`. The counter is $3$ in every case.
:::

## Did you get it? {#domande}

::: domanda Starting point of method lookup
A method written in the parent class calls `self.colour()`. Which version answers?
( ) That of the parent class, because the call is written there. | It would happen if the choice were made before running.
(x) The first found by climbing from the class of the object. | The place where the call is written is irrelevant.
( ) The one written last in the file. | The order in the file is irrelevant.
:::

::: domanda Weakened guarantee in a subclass
A method of T guarantees a sorted list. The method of S, which descends from T, returns the same elements in disorder and takes half the time. Can S replace T?
(x) No: whoever relies on the order would find wrong results. | It guarantees less than T.
( ) Yes, because the name and the parameters are the same. | That is what the language checks, and it is too little.
( ) Yes, because it is faster. | A wrong answer given quickly is still wrong.
:::

::: domanda Extension with a new type
Twelve functions call `f.area()` on arbitrary shapes. The class Hexagon is added, with its own `area`. How many of the twelve must be changed?
( ) Twelve. | That happens when every function asks the type.
(x) None. | They send the signal, and the new class answers.
( ) One, the one that builds the shapes. | Someone will have to build the hexagon, and in the text that function is outside the twelve.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A call looks for the method by climbing from the class of the object, while the program is running.
- This way old code works with classes written later.
- To replace a class one must ask at most what it asks and guarantee at least what it guarantees.
- "Is a" suggests descending, "has a" suggests containing; to reuse code it pays to contain.
:::

**Before this lesson**: [Encapsulation and invariants](unit:oggetti-e-funzioni-1).

**After this lesson**: [Closures and pure functions](unit:oggetti-e-funzioni-3).

**Further reading**: B. Liskov, J. Wing, *A Behavioral Notion of Subtyping*, 1994; J. Bloch, *Effective Java*, 2018.
