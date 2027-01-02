---
unit: fondamenti-di-programmazione-4
titolo: Parsing and validation of data
sottotitolo: Texts to interpret, customs posts to man, faults to announce: code that meets real data
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
---
## The problem {#problema}

::: problema Loss of the Mars Climate Orbiter
On $23$ September $1999$ the probe Mars Climate Orbiter reached Mars after a journey of nine months, passed behind the planet and never came back. The instructions were correct, and so were the calculations. A program on the ground wrote the thrust of the small engines in a file in pound-force seconds; another read it believing it to be in newton seconds, $4.45$ times smaller. That number passed from one program to the other for months. What would have been needed to stop it?
:::

Up to now we have chosen the data ourselves. In the world they arrive from keyboards, files, sensors, other programs, and they arrive as **text**: incomplete, written in other ways, at times wrong. Half the work of a real program is at the door.

## The idea in words {#idea}

::: idea The customs post
A quiet country has a customs post at the border: suitcases are opened once only, there, and whoever has passed goes around without further checks. A well-made program is the same. At the edges there is the code that receives text and turns it into safe data, or refuses it saying why. Inside, every function can trust: quantities are positive integers, dates exist, units are the declared ones.
:::

Without a customs post the checks are scattered everywhere, some are forgotten, and the bad datum travels to a distant point, where the error that appears speaks of something else altogether.

The analogy has two limits.

- A customs officer relies on suspicion. A customs post made of code applies written rules: what the rules keep silent about passes.
- A refused suitcase goes back. A refused datum must be told to somebody, otherwise it disappears, and a line that has disappeared is worse than a wrong line.

## The guided experiment {#esperimento}

::: previsione Decimal amounts in floating point
A program starts from `s = 0.0` and ten times runs `s = s + 0.1`. What does `s == 1.0` answer?
( ) True.
(x) False, because of a tiny difference.
( ) False, because `s` is worth about $0.9$.
( ) An error: decimal numbers and integers are incompatible.
>>> esito
In base two $0.1$ is recurring, and the machine keeps an approximation of it. Ten approximations added give $0.9999999999999999$. With **cents**, which are integers, the sum is $100$ exactly: money is counted this way.
:::

::: laboratorio programma
{"scelte":[{"nome":"euros or cents","codice":["s = 0.0","c = 0","for k in range(10):","    s = s + 0.1","    c = c + 10","print(s, s == 1.0)","print(c, c == 100)"]},{"nome":"a customs post","codice":["lines = [\"12\", \"\", \"-3\", \"40\", \"400\"]","good = []","refused = []","for r in lines:","    if r.isdigit() and int(r) <= 120:","        good.append(int(r))","    else:","        refused.append(r)","print(good, refused)"]},{"nome":"counting words","codice":["text = \"the sea and the sky and the wind\"","count = {}","for p in text.split():","    count[p] = count.get(p, 0) + 1","print(count)"]}]}
---
In the second example say in advance where each line will end up. Why does the condition check `isdigit` **before** calling `int`? In the third watch the dictionary: what does `get` answer when the word is new?
:::

`and` looks at the second half only if the first is true: with the empty string `int` would fail, and we stop before. The dictionary associates a value with every **key**. Here it counts: `get(p, 0)` gives the count, or zero for a word never seen.

## The formalism {#formalismo}

::: definizione Parsing and validation
**Parsing** a text means turning it into a datum with a structure, or declaring that the structure is missing. **Validating** a datum means checking that it belongs to the set of admitted values. Let $T$ be the set of texts and $D$ that of the admitted data: the customs post is a function

$$d:T\to D\cup E$$

where $E$ is the set of explanations: every text ends up in a good datum or in a reason.
:::

::: lettura The edges and the core
{"w":476,"h":200,"items":[{"t":"poly","pts":[[108,62],[172,62],[172,134],[108,134]],"close":true,"c":"force2","w":2.4,"parte":"d"},{"t":"text","p":[140,92],"s":"reads","c":"force2","size":14,"parte":"d"},{"t":"text","p":[140,112],"s":"and filters","c":"force2","size":12,"parte":"d"},{"t":"poly","pts":[[214,48],[298,48],[298,148],[214,148]],"close":true,"c":"force","w":2.4,"parte":"n"},{"t":"text","p":[256,92],"s":"core","c":"force","size":17,"parte":"n"},{"t":"text","p":[256,114],"s":"calculates","c":"force","size":13,"parte":"n"},{"t":"poly","pts":[[340,62],[404,62],[404,134],[340,134]],"close":true,"c":"force3","w":2.4,"parte":"u"},{"t":"text","p":[372,103],"s":"writes","c":"force3","size":14,"parte":"u"},{"t":"text","p":[18,84],"s":"text","c":"muted","size":15,"a":"start"},{"t":"arrow","p":[18,98,104,98],"c":"muted","w":2.4,"parte":"d"},{"t":"arrow","p":[176,98,210,98],"c":"force2","w":2.4,"parte":"d"},{"t":"arrow","p":[302,98,336,98],"c":"force","w":2.4,"parte":"n"},{"t":"arrow","p":[408,98,462,98],"c":"force3","w":2.4,"parte":"u"},{"t":"arrow","p":[140,138,140,184],"c":"force4","w":2.4,"parte":"e"},{"t":"text","p":[152,180],"s":"line 4: unreadable amount","c":"force4","size":14,"a":"start","parte":"e"},{"t":"text","p":[256,36],"s":"safe data","c":"force","size":14,"parte":"n"}]}
---
$$T\;\parte{d}{\xrightarrow{\;d\;}}\;\parte{n}{D\xrightarrow{\;f\;}R}\;\parte{u}{\xrightarrow{\;s\;}}\;T\qquad\parte{e}{T\xrightarrow{\;d\;}E}$$

[d] $d$ : the entry customs: from text to safe data, once only
[n] $f$ : the core: pure functions, which trust the data received
[u] $s$ : the exit: from results to text, with units and format declared
[e] $E$ : the refusals, with line number and reason, ready to be read by a person
:::

**When something goes wrong.** A function that cannot keep its promise has three roads. It can return a special value, such as `None`, and the caller must remember to look at it. It can **raise an exception**: the execution leaves the function, and the one that called it, and so on, until somebody catches it. It can keep silent and return a random number, and this is the road to avoid.

An exception is caught where one knows **what to do**: an unreadable line is noted and we go on; a missing file is reported to the user of the program. At every other point it is better to let it pass.

::: legge Early reporting of errors
If a datum is wrong, the closer to its entrance the error appears, the fewer lines must be reread to explain it. An error at the customs post indicates the line of the file; the same error a thousand instructions later indicates only where the program stumbled.
:::

**Units and formats.** A bare number is half a piece of information. The name of the column must say the unit, `thrust_N_s`, `price_cent`; dates are written `2027-03-04`, which has a single reading and sorts as text; the encoding of the characters is declared.

::: approfondimento Contracts between components
The inquiry on the lost probe tells of more than a wrong unit. The specification of the file existed and asked for newton seconds. For the first months the file was unusable because of other defects, and the values arrived by mail. When the data began to flow, the navigators noticed that the trajectory was shifting more than expected, and said so aloud, without opening a formal report. The last correction led the probe to pass at about $57$ kilometres from the ground instead of over $200$: too low for the atmosphere. The board wrote that the causes were the lack of end-to-end tests and the trust in a program already used. A customs post on the unit of measurement would have cost one line: a column with the right name and a comparison with an expected value.
:::

## Worked examples {#esempi}

::: esempio Reading and validation of a price
A shop receives prices as text: "12,50", "12.5", " 7 ", "1.250,00", "free". Write the rules of the customs post and the value in cents.

**The rule.** Spaces at the edges are removed. One or more digits are accepted, then optionally a separator, comma or point, and **one or two** digits. Everything else is refused.

**The cases.** "12,50" and "12.5" give $1250$; " 7 " gives $700$. "free" is refused. "1.250,00" has two separators: refused, with the explanation "write without the thousands separator".

**The insidious case.** "1.250": for an Italian it is one thousand two hundred and fifty, for an English speaker one and a quarter. Three digits after the separator are refused. A customs post prefers asking to guessing.
:::

::: esempio Plausibility check of a measurement
A small engine gives a thrust between $3$ and $5$ newton seconds at every firing. The file contains $0.81$, $0.95$, $1.02$. What can the program do?

**The interval.** The values are outside $[3,5]$: the customs post refuses them. This alone is enough to stop everything.

**The diagnosis.** The ratio between expected and read value is about $4.4$, close to $4.448$, the newtons in a pound-force. A good message suggests it.

**What to avoid.** Silently multiplying by $4.448$. Tomorrow somebody corrects the file, and the automatic correction becomes the new error.
:::

The program reads a list of expenses written by hand, with every kind of mistake in it. It keeps the good lines, reports the others, and only then calculates.

```python The customs post of expenses
import re
from collections import defaultdict

text = """bread;3,20
books;24.90
train;12,5
bread;two euros
;7,00
gifts;1.250
train;8,40"""

def cents(s):
    m = re.fullmatch(r"(\d+)(?:[.,](\d{1,2}))?", s.strip())
    if not m:
        raise ValueError(f"unreadable amount: {s!r}")
    return int(m[1]) * 100 + int((m[2] or "0").ljust(2, "0"))

def read(text):
    good, refused = [], []
    for n, line in enumerate(text.splitlines(), 1):
        try:
            item, amount = line.split(";")
            if not item.strip():
                raise ValueError("missing item")
            good.append((item.strip(), cents(amount)))
        except ValueError as e:
            refused.append((n, str(e)))
    return good, refused

good, refused = read(text)
totals = defaultdict(int)
for item, c in good:
    totals[item] += c
for item, c in sorted(totals.items(), key=lambda t: -t[1]):
    print(f"{item:6} {c // 100:3},{c % 100:02}")
for n, reason in refused:
    print("line", n, reason)
>>> uscita
books   24,90
train   20,90
bread    3,20
line 4 unreadable amount: 'two euros'
line 5 missing item
line 6 unreadable amount: '1.250'
```

The core, the loop that adds, is two lines long and ignores commas, spaces and words. All the effort is at the door, and it is the only place to touch if tomorrow files written in another way arrive.

## Common mistakes {#errori}

::: errore Indiscriminate exception catching
A block that catches **any** error and goes on also hides the programmer's own mistakes: a misspelt name becomes a skipped line. We catch the expected kind of error, and note it.
:::

::: errore Missing value replaced by zero
A missing temperature recorded as $0$ lowers the average and looks like a freezing day. "Missing" is a value of its own, to be kept distinct to the end.
:::

::: errore Manual parsing of a standard format
Splitting a line at the comma works until the day a name contains a comma between quotation marks. For CSV, JSON, dates there are readers already tested by millions of people.
:::

## Exercises {#esercizi}

::: esercizio Texts accepted by a validation [base]
A customs post accepts a mark if the text, with the spaces removed, is made of digits only and the number lies between $1$ and $10$. What happens to "8", " 10 ", "7,5", "011", "zero", ""?
>>> soluzione
**Accepted.** "8" and " 10 ".
---
**Refused.** "7,5" for the comma, "zero" for the letters, the empty text because it has no digits. "011" has digits only and is worth $11$: refused by the interval. "07" would have passed, and one must decide whether that is fine.
:::

::: esercizio Computation of the change in cents [base]
A coffee costs $1.10$ euros and is paid for with $2$. In floating point `2 - 1.10` prints `0.8999999999999999`. Rewrite the calculation and explain why the result is exact.
>>> soluzione
**In cents.** $200-110=90$. To print: quotient and remainder by one hundred, `0,90`.
---
**Why.** Integers are represented without approximations and subtraction between integers is exact. The only division takes place at the end, to show the number.
:::

::: esercizio Validation of a date [medio]
Write in words the customs post for a date `yyyy-mm-dd`. What does it answer to `2027-02-29`, `2028-02-29`, `2027-13-01`, `27-1-5`? Which function of the previous lesson is needed?
>>> soluzione
**The form.** Four digits, hyphen, two digits, hyphen, two digits. `27-1-5` falls here.
---
**The content.** Month between $1$ and $12$, day between $1$ and `days_in_month(m, y)`. `2027-13-01` falls on the month; `2027-02-29` on the day, because $2027$ is a common year; `2028-02-29` passes.
---
**The order.** The month is checked before the day: asking how many days the thirteenth month has would break the contract of the function.
:::

::: esercizio Inversion of a dictionary [medio]
A dictionary associates every student with his or her class. We want the list of the students of every class. Describe the loop. What happens if we use a dictionary that associates with every class **one** student?
>>> soluzione
**The loop.** We start from an empty dictionary. For every pair student, class: if the class is missing we create an empty list, then add the student to the list.
---
**The invariant.** After $k$ pairs, every list contains exactly the students of that class among the first $k$.
---
**With a single value.** Every new student erases the previous one, and the last of each class remains. If a function gives the same value to several people, its inverse stops being a function: we need the sets of the preimages.
:::

::: esercizio Errors detected by a check digit [avanzato]
The code of an article has twelve digits $c_1,\dots,c_{12}$ and a thirteenth chosen so that $c_1+3c_2+c_3+3c_4+\dots+3c_{12}+c_{13}$ is a multiple of $10$. Prove that a mistake in a single digit is always discovered. Which swaps of two adjacent digits escape?
>>> soluzione
**One digit.** The sum changes by $\delta$ or by $3\delta$, with $\delta$ between $-9$ and $9$, different from zero. $\delta$ alone is less than $10$ in absolute value: it cannot be a multiple. $3\delta$ is a multiple of $10$ only if $\delta$ is, because $3$ and $10$ are coprime.
---
**A swap.** The digits $a,b$ gave $a+3b$, swapped they give $b+3a$. The difference is $2(a-b)$, one way or the other.
---
**When it escapes.** If $2(a-b)$ is a multiple of $10$: $a-b=\pm5$. They are the pairs $05,16,27,38,49$ and their reverses: ten out of ninety pairs of different digits, one swap in nine.
:::

## Did you get it? {#domande}

::: domanda Position of the checks in a program
A program with twenty functions uses quantities read from a file. Where is it best to check that they are positive?
( ) Nowhere: the file is reliable. | So was that of the probe, until somebody changed it.
( ) At the start of each of the twenty functions. | Twenty copies of the same rule, and the twenty-first forgotten.
(x) Where the text becomes a number, once only. | From there on every function can count on it.
:::

::: domanda Handling of unreadable rows
Out of ten thousand lines three are unreadable. What is the best behaviour?
( ) Reading them as zero. | An invented zero cannot be told from a true one.
(x) Listing them with number and reason, and declaring that the total is partial. | The reader can correct the file and repeat.
( ) Skipping them without saying anything. | The total would be wrong, and nobody would know.
:::

::: domanda Function of an exception
Why does a function that receives an unreadable amount raise an exception?
(x) So that the caller cannot mistake a fault for a result. | Any value would be used without suspicion.
( ) To make the program faster. | Speed makes no difference here.
( ) To make the program end in any case. | The caller can catch it and go on.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Data arrive as text: they are parsed and checked at the edges, once only.
- A fault is announced close to where it is born, with an explanation.
- Money is counted in whole cents; every number carries its unit.
- A dictionary associates a value with every key, and serves to count and to group.
:::

**Before this lesson**: [Functions and problem decomposition](unit:fondamenti-di-programmazione-3). Why $0.1$ is approximated is explained by [Floating-point numbers](unit:rappresentazione-dellinformazione-3).

**After this lesson**: [Arrays, lists, stacks and queues](unit:strutture-dati-1), [Hash tables](unit:strutture-dati-2).

**Further reading**: Mars Climate Orbiter Mishap Investigation Board, *Phase I Report*, 1999; A. Hunt and D. Thomas, *The Pragmatic Programmer*, the chapters on contracts and on errors.
