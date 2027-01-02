---
unit: test-versioni-e-progettazione-2
titolo: Property-based testing
sottotitolo: Saying what must always hold, letting chance look for a counterexample, and shrinking it until the defect shows
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Automatic generation of test cases
A sorting function has twenty hand-written tests, all passed. A customer writes that it is wrong and attaches the file that throws it off: four thousand numbers. The result is almost sorted, and "almost" is all that can be seen. Two questions: why did the twenty tests not find it, and **which part** of those four thousand numbers is troublesome?
:::

## The idea in words {#idea}

::: idea The monkey and the watchmaker
Whoever built a watch tries it gently, the way they thought of it. A monkey presses everything at random, and in a minute finds the combination that jams it. But the monkey makes a thousand gestures, and the watchmaker wants to know **which** one matters: they repeat the sequence removing one piece at a time, and keep every cut after which the watch still jams. In the end two buttons are left. Automatic tests do both jobs: the monkey that searches and the watchmaker that cuts.
:::

The analogy has two limits.

- A jammed watch can be seen. A wrong result has to be recognised, and for a thousand random inputs nobody has written the expected outcome: we need a **property** that holds for all.
- A real monkey gets tired. A computer's chance repeats identically starting from the same number, the **seed**, and an error found at night is found again in the morning.

## The guided experiment {#esperimento}

::: previsione Probability of discovering a defect
A function sorts a list by swapping neighbours, and has a defect: it never compares the element in first place. Lists of $0$ to $9$ numbers are drawn at random. How many are usually needed to find the defect?
(x) One or two.
( ) About a hundred.
( ) Thousands.
( ) It is impossible to know: it depends on luck.
>>> esito
The defect shows every time the smallest starts in a place other than the first, and with six random numbers that happens five times out of six. An error nobody had imagined is found at once if the cases are **varied**. The twenty hand-written tests resembled their author too much.
:::

::: laboratorio cantiere
{"vista":"riduci","scelte":[{"nome":"a sorting","codice":["def sort(v):","    v = list(v)","    for i in range(1, len(v)):","        k = i","        while k > 1 and v[k - 1] > v[k]:","            v[k - 1], v[k] = v[k], v[k - 1]","            k = k - 1","    return v"],"proprieta":"result == sorted(v)","seme":1},{"nome":"the largest","codice":["def largest(v):","    m = 0","    for x in v:","        if x > m:","            m = x","    return m"],"proprieta":"len(v) == 0 or result == max(v)","seme":6},{"nome":"removing duplicates","codice":["def no_duplicates(v):","    out = []","    for k in range(len(v)):","        if k == 0 or v[k] != v[k - 1]:","            out.append(v[k])","    return out"],"proprieta":"[x for x in result if result.count(x) > 1] == []","seme":8}],"passo":0}
---
Follow the shrinking to the end and read the smallest case: is it enough to guess the wrong line? With "Draw other cases" we start from another case: is the smallest case always the same?
:::

## The formalism {#formalismo}

::: definizione Property
A **property** is a sentence that must be true for every allowed input, and that a program can check. A property test draws many inputs at random and looks for a **counterexample**.
:::

Finding the sentence is the creative work, and four forms come back often:

- **there and back**: compressing and then expanding gives back the starting text;
- **what stays the same**: sorting leaves the same elements, in another order;
- **two roads**: the fast method gives the result of the slow and safe one;
- **an input changed in a known way**: doubling all the prices doubles the total.

::: legge Probability of detecting an error
If a fraction $p$ of the inputs reveals the error, the probability of finding it in $n$ independent cases is $1-(1-p)^n$. If $n$ cases have all gone well, with a confidence of $95$ per cent

$$p<\frac3n.$$
:::

The counterexample found by chance is usually large and confused. **Shrinking** makes it smaller: remove a piece, or bring a number closer to zero; if the case still fails, start again from that, otherwise put everything back.

::: lettura From seven numbers to two
{"w":444,"h":210,"items":[{"t":"poly","pts":[[12,10],[53,10],[53,40],[12,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[32.5,30.25],"s":"−18","c":"force4","size":15},{"t":"poly","pts":[[56,10],[97,10],[97,40],[56,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[76.5,30.25],"s":"−5","c":"force4","size":15},{"t":"poly","pts":[[100,10],[141,10],[141,40],[100,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[120.5,30.25],"s":"11","c":"force4","size":15},{"t":"poly","pts":[[144,10],[185,10],[185,40],[144,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[164.5,30.25],"s":"2","c":"force4","size":15},{"t":"poly","pts":[[188,10],[229,10],[229,40],[188,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[208.5,30.25],"s":"−20","c":"force4","size":15},{"t":"poly","pts":[[232,10],[273,10],[273,40],[232,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[252.5,30.25],"s":"6","c":"force4","size":15},{"t":"poly","pts":[[276,10],[317,10],[317,40],[276,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[296.5,30.25],"s":"−10","c":"force4","size":15},{"t":"text","p":[330,31],"s":"fails","c":"force4","size":15,"a":"start"},{"t":"poly","pts":[[12,50],[53,50],[53,80],[12,80]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[32.5,70.25],"s":"−18","c":"force4","size":15,"parte":"t"},{"t":"poly","pts":[[56,50],[97,50],[97,80],[56,80]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[76.5,70.25],"s":"−5","c":"force4","size":15,"parte":"t"},{"t":"poly","pts":[[100,50],[141,50],[141,80],[100,80]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[120.5,70.25],"s":"11","c":"force4","size":15,"parte":"t"},{"t":"poly","pts":[[144,50],[185,50],[185,80],[144,80]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[164.5,70.25],"s":"2","c":"force4","size":15,"parte":"t"},{"t":"text","p":[330,71],"s":"fails","c":"force4","size":15,"a":"start","parte":"t"},{"t":"poly","pts":[[12,90],[53,90],[53,120],[12,120]],"close":true,"c":"force3","w":1.8,"parte":"p"},{"t":"text","p":[32.5,110.25],"s":"−18","c":"force3","size":15,"parte":"p"},{"t":"poly","pts":[[56,90],[97,90],[97,120],[56,120]],"close":true,"c":"force3","w":1.8,"parte":"p"},{"t":"text","p":[76.5,110.25],"s":"−5","c":"force3","size":15,"parte":"p"},{"t":"text","p":[330,111],"s":"is fine","c":"force3","size":15,"a":"start","parte":"p"},{"t":"poly","pts":[[12,130],[53,130],[53,160],[12,160]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[32.5,150.25],"s":"11","c":"force4","size":15,"parte":"t"},{"t":"poly","pts":[[56,130],[97,130],[97,160],[56,160]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[76.5,150.25],"s":"2","c":"force4","size":15,"parte":"t"},{"t":"text","p":[330,151],"s":"fails","c":"force4","size":15,"a":"start","parte":"t"},{"t":"poly","pts":[[12,170],[53,170],[53,200],[12,200]],"close":true,"c":"force4","w":2.6,"parte":"m"},{"t":"text","p":[32.5,190.25],"s":"1","c":"force4","size":15,"parte":"m"},{"t":"poly","pts":[[56,170],[97,170],[97,200],[56,200]],"close":true,"c":"force4","w":2.6,"parte":"m"},{"t":"text","p":[76.5,190.25],"s":"0","c":"force4","size":15,"parte":"m"},{"t":"text","p":[330,191],"s":"the smallest","c":"force4","size":15,"a":"start","parte":"m"}]}
---
$$\parte{t}{\text{fails: keep it}}\qquad\parte{p}{\text{is fine: go back}}\qquad\parte{m}{[1,0]}$$

[t] $v\to v'$ : a cut after which the case **still fails** is a step forward
[p] ✓ : a cut that **cures** it had removed something necessary
[m] $[1,0]$ : no single cut is possible any more, and the defect is **laid bare**
:::

**When it started.** The same idea of halving works in time. If the March version was fine and today's is not, we try the middle one, then half of the half. With $1000$ versions $10$ tests are enough to know which one introduced the error: a [search by halving](unit:fondamenti-di-programmazione-3) in the history of the project.

::: approfondimento Barton Miller and fuzz testing
On a stormy night in $1988$ Barton Miller was working from home, connected to the university of Wisconsin by telephone. Noise on the line slipped random characters into his commands, and he was surprised: the system programs **crashed**, instead of refusing with a message. He made it an exercise for his students, who tried dozens of Unix commands with random inputs and brought down more than one in four. The method is called **fuzzing**, and today whole machines use it day and night on the programs on which security depends, guided by coverage: an input that lights up new lines is kept and varied. Properties with automatic shrinking were born in $2000$ with QuickCheck, by Koen Claessen and John Hughes, for the language Haskell.
:::

## The proofs {#dimostrazione}

**The rule of three.** If the fraction of bad inputs were $p$, the probability of seeing $n$ successes in a row would be $(1-p)^n$. We ask for which $p$ this is less than $5$ per cent. Since $1-p\le e^{-p}$, we have $(1-p)^n\le e^{-pn}$, and $e^{-pn}\le0.05$ as soon as $pn\ge\ln20\approx2.996$. A $p$ of at least $3/n$ would make those successes a rare event: with a confidence of $95$ per cent, $p<3/n$. $\square$

**Shrinking ends, and ends well.** At every accepted step the list gets shorter, or keeps the same length while the sum of the absolute values decreases, counting a negative number slightly more than its opposite. A positive integer quantity cannot go down forever: we stop. We stop only when a complete round of attempts has come to nothing, that is when removing any element, or bringing any number closer to zero, cures the case. $\square$

**The smallest for a single step.** This is a **local** minimum. In the third example we get to $[-3,0,-3]$: changing only one $-3$ breaks the pair of duplicates and cures the case, and to get to $[1,0,1]$ they would have to be changed together. The case found is in any case short, and that is what we need. $\square$

## Worked examples {#esempi}

::: esempio Bisection of a project history
A site has become slow. A year ago it was fast, and since then there have been $1000$ versions. Trying one takes six minutes.

**One at a time.** On average half the versions are looked at: $500\cdot6$ minutes, fifty hours.

**By halving.** There remain $1000$ candidates, then $500$, $250$, $125$, $63$, $32$, $16$, $8$, $4$, $2$, $1$: ten tests, one hour.

**What was assumed.** That from a certain point on the error is always there. If it comes and goes, the middle answer can deceive. And every version must at least start: a good reason for keeping the project always healthy, and for making small versions, because in the end the one found will be read, all of it.
:::

The program puts to the test a pair of functions that compress and rebuild a text, with the property of there and back, and then shrinks the counterexample.

```python Searching, then cutting
import random
import re
from itertools import groupby

def squeeze(text):
    return "".join(f"{len(list(g))}{c}" for c, g in groupby(text))

def expand(tight):
    return "".join(c * int(n) for n, c in re.findall(r"(\d+)(\D)", tight))

def round_trip(text):
    return expand(squeeze(text)) == text

def search(holds, letters, cases=1000):
    for n in range(1, cases + 1):
        text = "".join(random.choices(letters, k=random.randrange(12)))
        if not holds(text):
            return n, text
    return cases, None

def shrink(holds, text):
    cuts = [text[:k] + text[k + 1 :] for k in range(len(text))]
    cuts += [text[:k] + "a" + text[k + 1 :] for k, c in enumerate(text) if c != "a"]
    for short in cuts:
        if not holds(short):
            return shrink(holds, short)
    return text

random.seed(4)
print("letters and spaces:", search(round_trip, "abc "))
n, found = search(round_trip, "abc 0123456789")
print("digits too:", n, repr(found), "->", repr(shrink(round_trip, found)))
print(squeeze("0"), "->", repr(expand(squeeze("0"))))
print("newline:", round_trip("\n"))
>>> uscita
letters and spaces: (1000, None)
digits too: 1 '3c18a51a' -> '1'
10 -> ''
newline: True
```

With letters alone a thousand cases pass: the generator was too kind. As soon as it can produce digits, the first counterexample arrives at once, and once shrunk it says everything: the digit of the text gets confused with that of the count. Neither program was wrong on its own; the agreement between them was.

## Common mistakes {#errori}

::: errore Property too weak
"The result has the same length" is true even of a function that sorts by returning all zeros. Before trusting it, it pays to invent two or three wrong programs and check that the property fails them, as with [mutants](unit:test-versioni-e-progettazione-1).
:::

::: errore Rarely satisfied precondition
Two random numbers among a billion are almost always different: an error on duplicates would stay hidden forever. The generator must often produce the awkward cases, that is empty lists, equal elements, zero, negatives.
:::

::: errore Random seed not recorded
A random test that fails one night and passes the next morning leaves only a suspicion. The seed must be printed, and the shrunk case becomes a fixed test, repeated from that day on forever.
:::

## Exercises {#esercizi}

::: esercizio Properties of three functions [base]
Write two properties, without knowing the expected outcome case by case, for: (a) a function that reverses a list; (b) one that computes the square root; (c) one that translates a number into words and another that does the opposite.
>>> soluzione
**(a)** Reversing twice gives back the list; the first element becomes the last.
---
**(b)** The square of the result is close to the input; if $x<y$ then $\sqrt x\le\sqrt y$.
---
**(c)** There and back: number, words, number. And two different numbers have different spellings.
:::

::: esercizio Number of random cases needed [base]
An error shows in one per cent of the inputs. (a) What is the probability of finding it with $100$ cases? (b) How many are needed to reach $95$ per cent? (c) You have tried $3000$ cases without errors: what can you say?
>>> soluzione
**(a)** $1-0.99^{100}\approx1-0.366=0.634$.
---
**(b)** By the rule of three $n\approx3/0.01=300$; the exact count gives $\ln0.05/\ln0.99\approx299$.
---
**(c)** With a confidence of $95$ per cent, fewer than one input in a thousand reveals an error. This holds for inputs **drawn in that way**: if the generator ignores a case, the count ignores it too.
:::

::: esercizio Properties that characterise sorting [medio]
Three properties of a sort: P, each element is at most the next; Q, the length stays the same; R, the elements are the same, with the same repetitions. Which are passed by: (a) one that returns the empty list; (b) one that returns $0,1,2,\dots,n-1$; (c) one that returns the input as it is; (d) one that sorts and removes duplicates? Which pair of properties is enough?
>>> soluzione
**(a)** Only P, with no pairs to compare. **(b)** P and Q.
---
**(c)** Q and R. **(d)** P; Q and R fail as soon as there is a duplicate.
---
**P and R are enough.** There is a single increasing list with the same elements and the same repetitions: the sorted one. Q follows from R.
:::

::: esercizio Number of bisection steps [medio]
Between a good version and a faulty one there are $1023$ in between. (a) How many tests are needed at most? (b) One test in ten gives a wrong verdict. With what probability are ten tests in a row all right? (c) If each test is repeated three times and the majority wins, what does it become?
>>> soluzione
**(a)** The candidates for being the first faulty one are $1024=2^{10}$: ten tests.
---
**(b)** $0.9^{10}\approx0.35$: almost two times out of three the search ends on the wrong version.
---
**(c)** The majority of three is wrong with probability $3\cdot0.1^2\cdot0.9+0.1^3=0.028$. Ten right in a row: $0.972^{10}\approx0.75$. It is the trick of [repeated trials](unit:spazio-casualita-e-bqp-2).
:::

::: esercizio Cost of shrinking a case [avanzato]
A list of $n=2^m$ elements fails because of a **single** one. (a) Removing one element at a time, how many attempts are needed at most in one round? (b) Trying first halves, then quarters and so on, how many attempts lead to a single element? (c) If the culprits are two, at opposite ends, what happens at the first halving, and how do we go on?
>>> soluzione
**(a)** $n$: each is removed once, and only one must be put back.
---
**(b)** We try removing the first half. If it still fails, the second remains; otherwise we remove the second. At most two attempts to halve: $2m=2\log_2n$. With $n=4096$ they are $24$ instead of $4096$.
---
**(c)** Removing either half cures the case: neither cut is kept. We move to pieces of a quarter: the two central ones are harmless and go, and half the list remains. Then smaller pieces still. With few culprits the cost stays proportional to $\log n$; in the worst case, in which all are needed, we end up removing one element at a time. $\square$
:::

## Did you get it? {#domande}

::: domanda Verification without an expected result
With inputs drawn at random, how do we know whether the result is right?
(x) A property that must hold for all is checked. | For example there and back.
( ) It is computed by hand for each. | A thousand cases per night are too many.
( ) We look only at whether the program crashes. | It is the weakest property, and already useful: fuzzing starts from there.
:::

::: domanda Local minimality of a shrunk case
Shrinking stopped at $[1,0]$. What is guaranteed?
( ) That it is the only failing case. | There are infinitely many others, $[2,1]$ too.
( ) That the error is in the number $1$. | The error is in the program: the case brings it to light.
(x) That every one-step simplification would make it succeed. | Everything that is left is needed for the failure.
:::

::: domanda Upper bound on the defect rate
A thousand random cases without errors. Which conclusion is correct?
( ) Random tests are useless for this program. | They have ruled out every frequent error.
( ) The program is correct. | Silence limits the frequency of errors, and leaves them possible.
(x) Probably fewer than three inputs in a thousand, drawn this way, reveal an error. | It is the rule of three.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A property holds for every input, and leaves to chance the task of looking for a counterexample.
- The counterexample is shrunk by removing pieces until every remaining piece is necessary.
- After $n$ cases without errors, the fraction of bad inputs is probably below $3/n$.
- By halving the history the guilty version is found among a thousand in ten tests.
:::

**Before this lesson**: [Test design and coverage](unit:test-versioni-e-progettazione-1), [Events, rules, independence](unit:probabilita-e-teorema-di-bayes-2).

**After this lesson**: [Version control](unit:test-versioni-e-progettazione-3).

**Further reading**: K. Claessen, J. Hughes, *QuickCheck*, 2000; A. Zeller, *Why Programs Fail*, 2009.
