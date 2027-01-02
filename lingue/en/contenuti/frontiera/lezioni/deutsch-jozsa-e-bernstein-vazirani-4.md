---
unit: deutsch-jozsa-e-bernstein-vazirani-4
titolo: Simon's algorithm
sottotitolo: A few readings and a system of equations, where an ordinary machine gets lost
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Search for the period of a function
A function $f$ takes $n$ bits and assigns a label to each input. The labels come in pairs: each value appears twice, and the two inputs of a pair always differ by the same string $a$. Find $a$.
:::

Seeing **one** pair is enough: if $f(x)=f(z)$, then $a=x\oplus z$. The difficulty is meeting it. For $n=100$ the inputs are $2^{100}$, the labels are all different until the pair appears, and a single label does not help to guess where its twin is. An ordinary machine must ask about $2^{50}$ questions, a million billion. In 1994 Daniel Simon showed that a quantum machine needs little more than a hundred.

It is the first problem in which the distance is exponential even if the ordinary machine can toss coins. Peter Shor read that work, and a few months later drew from it the algorithm that factors numbers.

## The idea in words {#idea}

::: idea The weave of a fabric
A fabric has a pattern that repeats at a fixed distance. Looking at it through a thin tube you see one point at a time, and to find the distance you must meet the same design twice. Lit from behind, the weave casts a few bright spots on a screen. From no spot can you work out a point of the fabric; from their position you work out the distance.
:::

Each quantum reading is a spot: a string $y$ tied to $a$ by the condition $y\cdot a=0$. One alone says little. By collecting enough of them we get a system of equations, which is solved with pen and paper.

The analogy has two limits.

- The screen shows all the spots together. A measurement gives one at random, and for the next one we start again.
- In the fabric the distance is a length. Here it is a string of bits, and “moving by $a$” means flipping the bits that are on in $a$.

## The guided experiment {#esperimento}

In the laboratory $f$ has sixteen inputs, covered. Touching a cell asks for its value, and one can look for a pair. The button gives a quantum reading instead: the list on the right says which periods are still possible.

::: previsione Periods excluded by a reading
The possible periods, leaving out the null string, are $15$. A first reading $y$ arrives, different from zero. How many are left?
( ) $14$: one is ruled out.
(x) $7$: almost half.
( ) $1$: the reading is the period.
( ) $15$: a single reading says nothing.
>>> esito
Of the $16$ strings, exactly $8$ have $y\cdot a=0$; leaving out the null one $7$ are left. Each new reading halves the remaining strings, and with three independent readings only one is left besides zero.
:::

::: laboratorio oracolo
{"vista":"simon","qubit":4,"periodo":9,"seme":2}
---
First look for a pair by touching the cells, and count how many you need. Then start again with the quantum readings: how many are needed? What happens when a reading comes out that can be obtained by adding those already collected?
:::

With sixteen inputs the two methods are equivalent. The difference appears with growth: each extra bit multiplies the ordinary questions by about $1.4$, and adds one reading to the quantum ones.

## The formalism {#formalismo}

::: definizione Simon's problem
$f$ goes from $n$ bits to $m\ge n-1$ bits. There is a string $a\neq0$ such that $f(x)=f(z)$ if and only if $z=x$ or $z=x\oplus a$. We ask for $a$, using $f$ as a closed box.
:::

This time the value of $f$ has many bits, and the output starts from $\ket{0\cdots0}$. The circuit is $H$ on the $n$ inputs, the box, $H$ on the $n$ inputs, reading of the inputs.

**After the box.** The state is $\tfrac1{\sqrt{2^n}}\sum_x\ket x\ket{f(x)}$. Imagine reading the output, and that a certain value comes out. The compatible inputs are two, $x_0$ and $x_0\oplus a$, and the register is left in

$$\frac1{\sqrt2}\bigl(\ket{x_0}+\ket{x_0\oplus a}\bigr).$$

Here is $a$, written in the distance between the two terms. Reading at once would give one of the two at random, with a different $x_0$ each time: no information. The $H$ gates remove $x_0$.

::: lettura What survives
{"w":454,"h":168,"items":[{"t":"text","p":[38,26],"s":"000","size":15,"c":"ax"},{"t":"rect","p":[21,38,34,34],"c":"force","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[38,62],"s":"A","size":19,"c":"force","parte":"f"},{"t":"poly","pts":[[38,76],[38,84],[308,84],[308,76]],"c":"force","w":2,"parte":"a"},{"t":"text","p":[92,26],"s":"001","size":15,"c":"ax"},{"t":"rect","p":[75,38,34,34],"c":"accent","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[92,62],"s":"B","size":19,"c":"accent","parte":"f"},{"t":"poly","pts":[[92,76],[92,98],[254,98],[254,76]],"c":"accent","w":2,"parte":"a"},{"t":"text","p":[146,26],"s":"010","size":15,"c":"ax"},{"t":"rect","p":[129,38,34,34],"c":"force2","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[146,62],"s":"C","size":19,"c":"force2","parte":"f"},{"t":"poly","pts":[[146,76],[146,112],[416,112],[416,76]],"c":"force2","w":2,"parte":"a"},{"t":"text","p":[200,26],"s":"011","size":15,"c":"ax"},{"t":"rect","p":[183,38,34,34],"c":"force3","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[200,62],"s":"D","size":19,"c":"force3","parte":"f"},{"t":"poly","pts":[[200,76],[200,126],[362,126],[362,76]],"c":"force3","w":2,"parte":"a"},{"t":"text","p":[254,26],"s":"100","size":15,"c":"ax"},{"t":"rect","p":[237,38,34,34],"c":"accent","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[254,62],"s":"B","size":19,"c":"accent","parte":"f"},{"t":"text","p":[308,26],"s":"101","size":15,"c":"ax"},{"t":"rect","p":[291,38,34,34],"c":"force","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[308,62],"s":"A","size":19,"c":"force","parte":"f"},{"t":"text","p":[362,26],"s":"110","size":15,"c":"ax"},{"t":"rect","p":[345,38,34,34],"c":"force3","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[362,62],"s":"D","size":19,"c":"force3","parte":"f"},{"t":"text","p":[416,26],"s":"111","size":15,"c":"ax"},{"t":"rect","p":[399,38,34,34],"c":"force2","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[416,62],"s":"C","size":19,"c":"force2","parte":"f"},{"t":"text","p":[227,156],"s":"each pair is a = 101 apart","size":14.5,"c":"ax","parte":"a"}]}
---
$$H^{\otimes n}\,\frac{\ket{x_0}+\ket{x_0\oplus a}}{\sqrt2}=\frac1{\sqrt{2^{n+1}}}\sum_y\parte{f}{(-1)^{x_0\cdot y}}\,\parte{a}{\bigl(1+(-1)^{a\cdot y}\bigr)}\ket y$$

[f] $(-1)^{x_0\cdot y}$ : it depends on the pair that came out, and it is a sign: probabilities ignore it
[a] $1+(-1)^{a\cdot y}$ : it is $2$ if $a\cdot y=0$, and $0$ if $a\cdot y=1$: only the $y$ of the first type come out
:::

::: legge Simon's algorithm
Each run gives a string $y$ chosen at random, uniformly, among the $2^{n-1}$ with $a\cdot y=0$. With $n-1$ independent readings the system $y_1\cdot a=0,\dots,y_{n-1}\cdot a=0$ has only one nonzero solution, and it is the period. On average fewer than $n+1$ runs suffice.
:::

The work is divided between two machines. The quantum one produces equations, the ordinary one solves them by elimination, the same as for [linear systems](unit:sistemi-lineari-3), using addition without carry. In the end we check with two questions: if $f(0)=f(a)$ the period is right.

**The output can be left alone.** Reading the output served the argument. If nobody reads it, the probabilities on the inputs are the same, because what is done on one register leaves the statistics of the other intact.

::: approfondimento Cost of a classical algorithm
After $k$ questions with all different labels, the pairs checked are $\tfrac{k(k-1)}2$, and each rules out one value of $a$. The values are $2^n-1$: to get halfway about $k\approx2^{n/2}$ questions are needed. It is the same birthday calculation that says how many people are needed for two to celebrate on the same day. The quantum advantage comes from the promise, which is a rigid structure. If the pairs were matched at random, without a common $a$, the gain would shrink to a power: from $2^{n/2}$ to about $2^{n/3}$.
:::

## The proofs {#dimostrazione}

**The possible readings.** The amplitude of $\ket y$ is $\tfrac1{\sqrt{2^{n+1}}}\bigl((-1)^{x_0\cdot y}+(-1)^{(x_0\oplus a)\cdot y}\bigr)$. Since $(x_0\oplus a)\cdot y=x_0\cdot y\oplus a\cdot y$, we collect $(-1)^{x_0\cdot y}$ and $1+(-1)^{a\cdot y}$ is left. If $a\cdot y=0$ the probability is $\tfrac4{2^{n+1}}=\tfrac1{2^{n-1}}$, the same for all; otherwise it is zero. $\square$

**How many runs.** When we have $j$ independent readings, those obtained from them by addition are $2^j$. A new reading falls among these with probability $2^j/2^{n-1}$, and then it is useless. The wait to go from $j$ to $j+1$ is $\dfrac1{1-2^{j-n+1}}$. Adding for $j=0,\dots,n-2$ we find

$$\sum_{i=1}^{n-1}\frac1{1-2^{-i}}=(n-1)+\sum_{i=1}^{n-1}\frac1{2^i-1}<n-1+1.61.$$

The sum $1+\tfrac13+\tfrac17+\tfrac1{15}+\cdots$ is in fact about $1.607$. $\square$

**The ordinary limit.** Before meeting a pair, the labels are all different and chosen at random, so they only say which $a$ are ruled out. After $k$ questions these are at most $\tfrac{k(k-1)}2$. If $a$ is uniform among $2^n-1$ values, the probability of having met the pair is at most $\dfrac{k(k-1)}{2(2^n-1)}$: to bring it to $\tfrac12$ we need $k(k-1)\ge2^n-1$. $\square$

## Worked examples {#esempi}

::: esempio Period from two independent readings
With $n=3$ the readings $y=101$ and $y=111$ came out. What is the period?

**The equations.** $a_2\oplus a_0=0$ and $a_2\oplus a_1\oplus a_0=0$.

**The solution.** From the first $a_2=a_0$; substituting in the second $a_1=0$. The only nonzero string is $101$.

**The check.** It is the period of the figure: $f(000)=f(101)=A$.
:::

::: esempio Linearly dependent readings
With $n=4$ the readings come out in the order $0110$, $1001$, $1111$, $0000$, $0010$. Which are useful? What is $a$?

**The useful ones.** $0110$ and $1001$ are independent. $1111$ is their sum, $0000$ is always true: neither adds conditions. $0010$ is new.

**The system.** $a_1=0$, then $a_2\oplus a_1=0$ gives $a_2=0$, and $a_3\oplus a_0=0$ gives $a_3=a_0=1$. The period is $1001$.

**The reading.** Five runs for three useful equations: a little more than the average, which for $n=4$ is $4.48$.
:::

::: esempio Comparison for strings of $100$ bits
With $n=100$ an ordinary machine asks a billion questions per second, a quantum one a thousand. How long do they take?

**The ordinary one.** About $2^{50}\approx1.13\cdot10^{15}$ questions: $1.13\cdot10^6$ seconds, thirteen days.

**The quantum one.** About $101$ runs: a tenth of a second, plus the system to be solved.

**The reading.** Doubling $n$ the first goes to about forty thousand billion years, the second to two tenths of a second. It is a distance that no difference in speed can bridge.
:::

```python Readings and equations, against the search for a pair
from random import Random

r = Random(5)

def parity(x):
    return bin(x).count("1") % 2

def quantum(n, a):
    """Collects readings until n-1 are independent; then looks for the only compatible string."""
    rows, runs = [], 0
    while len(rows) < n - 1:
        runs += 1
        y = r.getrandbits(n)
        while parity(y & a):                 # interference cancels the y with a·y = 1
            y = r.getrandbits(n)
        for row in rows:
            y = min(y, y ^ row)
        if y:
            rows = sorted([*rows, y], reverse=True)
    found = next(s for s in range(1, 2**n) if not any(parity(s & y) for y in rows))
    return runs, found

def ordinary(n, a):
    """Random questions, all different, until two labels coincide."""
    seen = set()
    for k, x in enumerate(r.sample(range(2**n), 2**n), 1):
        if min(x, x ^ a) in seen:
            return k
        seen.add(min(x, x ^ a))

for n in (4, 8, 12):
    q, o, right = 0, 0, 0
    for _ in range(300):
        a = r.randrange(1, 2**n)
        k, s = quantum(n, a)
        q, o, right = q + k, o + ordinary(n, a), right + (s == a)
    expected = sum(1 / (1 - 2.0**-i) for i in range(1, n))
    print(f"n = {n:2}  readings {q / 300:5.2f} (expected {expected:5.2f})  ordinary questions {o / 300:6.1f}  right {right}/300")
>>> uscita
n =  4  readings  4.49 (expected  4.48)  ordinary questions    5.0  right 300/300
n =  8  readings  8.71 (expected  8.60)  ordinary questions   19.6  right 300/300
n = 12  readings 12.61 (expected 12.61)  ordinary questions   78.8  right 300/300
```

The quantum machine is simulated using the law of the readings. Going from $8$ to $12$ bits the readings grow by four, the ordinary questions are multiplied by about four.

## Common mistakes {#errori}

::: errore Reading mistaken for the period
A reading $y$ satisfies $a\cdot y=0$, and is usually different from $a$. It may even coincide with $a$, when $a$ has an even number of ones. The period comes out of the system.
:::

::: errore Confusion between readings and pairs
After the box the register contains a pair $x_0$, $x_0\oplus a$. In every run the pair is different: adding the inputs read in two runs gives an arbitrary string.
:::

::: errore Number of runs fixed in advance
The runs may give repeated or null readings. What counts is the number of **independent** equations, and the probability that the first $n-1$ all are is close to $29\%$.
:::

## Exercises {#esercizi}

::: esercizio Orthogonality between readings and period [base]
The period is $a=0110$. Which of these readings can come out: $1001$, $0100$, $1111$, $0111$?
>>> soluzione
**The products.** $1001$: no shared place, $0$. $0100$: one, $1$. $1111$: two, $0$. $0111$: two, $0$.
---
**The answer.** All except $0100$.
:::

::: esercizio Solution of the linear system [base]
With $n=4$ the readings $1100$, $0110$, $0011$ came out. What is $a$?
>>> soluzione
**The equations.** $a_3=a_2$, $a_2=a_1$, $a_1=a_0$.
---
**The solution.** All equal and nonzero: $a=1111$.
:::

::: esercizio Probability of three independent readings [medio]
With $n=4$ the possible readings are $8$. What is the probability that the first three are independent, and therefore enough?
>>> soluzione
**One at a time.** The first must be nonzero: $\tfrac78$. The second must lie outside $\{0,y_1\}$: $\tfrac68$. The third outside the four strings generated: $\tfrac48$.
---
**The product.** $\tfrac78\cdot\tfrac68\cdot\tfrac48=\tfrac{168}{512}\approx0.33$. As $n$ grows the product $\prod(1-2^{-i})$ falls towards $0.289$ and stops there.
:::

::: esercizio Test for the existence of a period [medio]
You are told that $f$ has a period $a\neq0$ or that all its labels are different. Which readings come out in the second case? How do you tell the two cases apart?
>>> soluzione
**All different labels.** After the box a single input is left, $\ket{x_0}$. The $H$ gates take it to all the $2^n$ strings with the same probability.
---
**The difference.** With a period the readings lie in half of the strings, and the independent ones are at most $n-1$. If $n$ independent ones are found, the period does not exist.
---
**The risk.** If after $n+10$ readings the independent ones are still $n-1$, we solve the system and check $f(0)=f(a)$. Two questions remove every doubt.
:::

::: esercizio Attack on the Even-Mansour cipher [avanzato]
A test cipher uses two secret keys $k_1,k_2$ of $n$ bits and a known permutation $P$: it encrypts $x$ as $E(x)=P(x\oplus k_1)\oplus k_2$. Show that $f(x)=E(x)\oplus P(x)$ satisfies $f(x)=f(x\oplus k_1)$. What follows, for someone who can question $E$ in superposition?
>>> soluzione
**The calculation.** $f(x\oplus k_1)=P(x\oplus k_1\oplus k_1)\oplus k_2\oplus P(x\oplus k_1)=P(x)\oplus k_2\oplus P(x\oplus k_1)$.
---
**The comparison.** $f(x)=P(x\oplus k_1)\oplus k_2\oplus P(x)$: they are the same three addends. The hidden period is $k_1$.
---
**The consequence.** With about $n$ readings we find $k_1$, and then $k_2=E(0)\oplus P(k_1)$. The attack requires the device to encrypt superpositions. Whoever only has messages already encrypted, written on a disk, cannot carry it out. $\square$
:::

## Did you get it? {#domande}

::: domanda Handling of a repeated reading
The same $y$ comes out twice. What do you do?
( ) You conclude that $y$ is the period. | $y$ is tied to $a$ by $a\cdot y=0$, and is usually different.
( ) You start over, because the machine has erred. | Repetitions are expected: the readings are drawn at random.
(x) You ignore it and do another run. | An equation already written does not narrow the possible periods.
:::

::: domanda Origin of the exponential advantage
What makes Simon's problem so much easier for a quantum machine?
(x) All the pairs have the same distance, and interference brings it out. | With pairs matched at random the gain would be much smaller.
( ) The machine reads all the labels together. | It can read one per run.
( ) Quantum gates are faster. | The count concerns the number of questions, whatever the speed.
:::

::: domanda Classical verification of the period
You have solved the system and found $a$. How do you verify the result?
(x) By asking $f(0)$ and $f(a)$, and checking that they are equal. | By the promise two equal labels are exactly $a$ apart.
( ) It cannot be done: the secret stays probable. | A pair with the same label is a proof.
( ) By repeating everything many times. | It works, and costs a hundred times as much.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- After the box the register contains two inputs at distance $a$; the $H$ gates remove the position and leave the distance.
- Each reading is an equation $a\cdot y=0$: with $n-1$ independent ones we find $a$.
- About $n$ runs against about $2^{n/2}$: the distance is exponential even for those who toss coins.
- The quantum machine gives clues, the ordinary one puts them together and checks.
:::

**Before this lesson**: [The Bernstein-Vazirani algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-3); [The Gaussian elimination algorithm](unit:sistemi-lineari-3).

**After this lesson**: [Unstructured search](unit:algoritmo-di-grover-1), for the case without structure; [Periodicity and the Fourier transform](unit:trasformata-di-fourier-quantistica-1), for periods among integers.

**Further reading**: N. D. Mermin, *Quantum Computer Science*, section 2.5; D. R. Simon, “On the power of quantum computation”, 1997; M. Kaplan, G. Leurent, A. Leverrier, M. Naya-Plasencia, “Breaking symmetric cryptosystems using quantum period finding”, 2016.
