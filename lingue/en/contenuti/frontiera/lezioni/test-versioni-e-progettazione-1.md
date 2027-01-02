---
unit: test-versioni-e-progettazione-1
titolo: Test design and coverage
sottotitolo: Choosing a few cases that bring down many wrong programs, and measuring how closely the tests really look
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Three hundred tests, all green
A swimming pool computes the ticket price from the age: free under six, reduced from sixty-five up. The program has three hundred automatic tests, all passed. On the first day a child turning six gets in free. The tests are opened: age $30$, $31$, $32$, $33$… Three hundred people around forty. How many tests were really needed, and **which**?
:::

## The idea in words {#idea}

::: idea Sentries at the borders
Whoever has to watch over a country posts a few guards, and posts them at the **borders**: in the middle of a uniform region one guard sees what all the others would see. A program divides its inputs into regions, and in each it behaves in a single way. Errors live where one region ends and another begins: a `<` in place of a `<=`, a number shifted by one.
:::

The analogy has two limits.

- On a map the borders can be seen. In a program they must be found, by reading what was asked and what was written, and often the two drawings differ: that is where the error is.
- A guard who sees nobody assures that nobody is passing there. A passed test assures one thing only: that case, that time, is fine.

## The guided experiment {#esperimento}

::: previsione All the lines visited
The function `price` has two choices. Three tests, ages $30$, $4$ and $70$, visit every line and every exit of it. Ten small errors are planted in the code on purpose, one at a time: a sign swapped, a number shifted by one. How many do the three tests catch?
( ) All ten: every line has been run.
( ) Nine.
(x) Four.
( ) None.
>>> esito
The six that escape are all on the borders: `<= 6`, `< 7`, `> 65`, `>= 66`, and the two on the number of people. The ages $30$, $4$ and $70$ are too far away to notice. Five tests chosen on the borders, $5$, $6$, $64$ with nine people, $65$, and ten people, catch them all.
:::

::: laboratorio cantiere
{"vista":"copertura","scelte":[{"nome":"tickets","codice":["def price(age, group):","    if age < 6:","        return 0","    p = 10","    if age >= 65 or group > 9:","        p = 7","    return p"],"prove":["30, 2","4, 2","70, 2","6, 2"],"accese":3},{"nome":"leap years","codice":["def leap(a):","    return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)"],"prove":["2024","2023","1900","2000"],"accese":1},{"nome":"a discount","codice":["def discount(items, member):","    s = 0","    if items >= 10:","        s = 20","    if member and s < 15:","        s = s + 5","    return s"],"prove":["12, True","1, False","9, True","10, True"],"accese":1}]}
---
In the first example write the missing tests until all the errors are caught. The second has a single line, fully visited by one test: how many errors escape? In the third two errors resist any test. Tap them and try to understand why.
:::

## The formalism {#formalismo}

A **test** is an input together with the expected outcome. The expected outcome comes from what the program **must** do: copying it from what it does means promoting the error to a rule.

::: definizione Equivalence classes, boundaries, coverage
An **equivalence class** is a set of inputs that the program should treat in the same way. A **border** is a pair of neighbouring inputs in different classes. **Coverage** says what part of the lines, or of the exits of each choice, has been run by at least one test.
:::

::: lettura Where to put the tests
{"w":466,"h":152,"items":[{"t":"line","p":[24,84,452,84],"c":"muted","w":1.6},{"t":"poly","pts":[[31.0,58],[57.2,58],[57.2,84],[31.0,84]],"close":true,"c":"force3","w":2,"parte":"z"},{"t":"text","p":[58.1,46],"s":"free","c":"force3","size":15,"parte":"z"},{"t":"poly","pts":[[59.2,58],[334.5,58],[334.5,84],[59.2,84]],"close":true,"c":"ax","w":2,"parte":"z"},{"t":"text","p":[196.85,46],"s":"full, 10","c":"ax","size":15,"parte":"z"},{"t":"poly","pts":[[336.5,58],[447.3,58],[447.3,84],[336.5,84]],"close":true,"c":"force2","w":2,"parte":"z"},{"t":"text","p":[391.9,46],"s":"reduced, 7","c":"force2","size":15,"parte":"z"},{"t":"arrow","p":[50.7,122,50.7,90],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[44.4,140],"s":"5","c":"force","size":16,"parte":"c"},{"t":"arrow","p":[61.800000000000004,122,61.800000000000004,90],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[69.9,140],"s":"6","c":"force","size":16,"parte":"c"},{"t":"arrow","p":[328.0,122,328.0,90],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[321.7,140],"s":"64","c":"force","size":16,"parte":"c"},{"t":"arrow","p":[339.1,122,339.1,90],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[347.2,140],"s":"65","c":"force","size":16,"parte":"c"},{"t":"text","p":[446,104],"s":"age","c":"muted","size":14,"a":"end"}]}
---
$$\parte{z}{[0,5]\;\cup\;[6,64]\;\cup\;[65,\infty)}\qquad\quad\parte{c}{5\,|\,6\qquad64\,|\,65}$$

[z] $[6,64]$ : inside a **class** one case is as good as another
[c] $5\,|\,6$ : at every **border** two tests, one per side
:::

Coverage says which lines have stayed in the dark, and is precious for this. A lit line, however, has been **run**, and perhaps nobody looked at its result. To measure how closely the tests look, errors are introduced on purpose.

::: definizione Mutants
A **mutant** is the program with a single small change. A series of tests **catches** it if at least one gives an outcome different from the original program. The score is the share of mutants caught.
:::

An escaped mutant says one of two things. Either a test is missing, and the mutant suggests which; or the change is **harmless**, because the changed program always does the same thing. Deciding in general which of the two it is is [impossible](unit:indecidibilita-e-riduzioni-3), and usually a look is enough.

**Small and large.** The tests of a single function are quick and say where to look. Those of several parts together find the errors born **between** the parts, are slower, and when they fail they point to a wide area. Many of the former are needed and a few, chosen, of the latter.

::: approfondimento Thirty-seven seconds
On $4$ June $1996$ the first Ariane $5$ took off from French Guiana, and after about thirty-seven seconds it veered and destroyed itself. The system measuring its attitude was that of Ariane $4$, tested in years of flights. It converted the horizontal velocity from a $64$-bit number into a $16$-bit integer, and on the old rocket the value was always small enough. The new one accelerated more. The integer [overflowed](unit:rappresentazione-dellinformazione-2), the computer stopped, and the backup one, with the same program, had stopped an instant before. The inquiry board noted that no test had used the trajectory of the new rocket. The reused code was correct in the region where it was born, and the flight had crossed its border.
:::

## The proofs {#dimostrazione}

**Two tests are enough for a threshold.** The request is: `yes` if $x<c$, `no` otherwise, with $x$ an integer. Someone writes a threshold, perhaps wrong: `x < k` for some integer $k$, or `x <= k`, which is equivalent to `x < k + 1`. We test $c-1$, expecting `yes`, and $c$, expecting `no`. The first is passed if $c-1<k$, that is $k\ge c$. The second if $c\ge k$. Together they give $k=c$: whoever passes the two tests is correct for **every** $x$. $\square$

**The hypothesis that holds everything up.** We supposed that the error was a shifted threshold. A program that answers wrongly only at $x=1234567$ passes those two tests, and a billion others. No finite number of tests rules out every wrong program: for every series of tests we can write a program that passes them all and is wrong elsewhere. Tests find the errors one can imagine; for the absence of errors a [proof](unit:lambda-calcolo-tipi-e-correttezza-4) is needed. $\square$

## Worked examples {#esempi}

::: esempio Four tests instead of eight
A printer has three options: colour yes or no, double-sided yes or no, paper A$4$ or A$3$. The combinations are $2^3=8$. With twenty options they would be $2^{20}$, more than a million.

**An observation from the fault logs.** Most errors depend on a single option or on a **pair** of options. So we can ask for less: that for every pair of options all four possibilities appear.

**Four tests.** $(0,0,0)$, $(0,1,1)$, $(1,0,1)$, $(1,1,0)$. Look at any two columns: there are $00$, $01$, $10$, $11$, once each. Fewer than four is impossible, because a single pair already wants four.

**What escapes.** An error that appears only with all three options on: $(1,1,1)$ is missing. We chose what to risk, and we know it.
:::

The program builds the mutants of the leap year rule and counts how many are caught by longer and longer series of tests.

```python A mutant hunter
import re

rule = "a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)"
swaps = [("==", "!="), ("!=", "=="), (" and ", " or "), (" or ", " and ")]

def mutants(text):
    for old, new in swaps:
        for m in re.finditer(old, text):
            yield text[: m.start()] + new + text[m.end() :]
    for m in re.finditer(r"\b\d+\b", text):
        yield text[: m.start()] + str(int(m[0]) + 1) + text[m.end() :]

def outcome(text, a):
    return eval(text, {"a": a})

all_of = list(mutants(rule))
expected = {2024: True, 2023: False, 1900: False, 2000: True}
tests = []
for year, wanted in expected.items():
    assert outcome(rule, year) is wanted
    tests.append(year)
    alive = [m for m in all_of if all(outcome(m, a) == expected[a] for a in tests)]
    print(tests, f"caught {len(all_of) - len(alive)} of {len(all_of)}")
    for m in alive[:1]:
        print("   escapes:", m)
>>> uscita
[2024] caught 5 of 11
   escapes: a % 4 == 0 and (a % 100 != 0 or a % 400 != 0)
[2024, 2023] caught 6 of 11
   escapes: a % 4 == 0 and (a % 100 != 0 or a % 400 != 0)
[2024, 2023, 1900] caught 9 of 11
   escapes: a % 4 == 0 and (a % 100 != 0 or a % 401 == 0)
[2024, 2023, 1900, 2000] caught 11 of 11
```

The rule is a single line, and the first test visits all of it: complete coverage, five errors caught out of eleven. Every year added is a border of the rule, and the surviving mutants say each time which one is missing. With four well-chosen years none is left.

## Common mistakes {#errori}

::: errore Chasing one hundred per cent coverage
If the number becomes the goal, people write tests that run the lines without checking anything. Coverage is useful when it is low: it points to where nobody has looked.
:::

::: errore Writing the expected outcome by copying it from the program
A test born this way always passes, and defends the error from whoever wants to correct it. The outcome is computed by hand, or by a second method, before running.
:::

::: errore Testing only the cases that should go well
The empty list, the name with an apostrophe, the age of $-1$, the missing file: they are inputs too, and the program must answer something sensible. Every request has its classes of wrong inputs.
:::

## Exercises {#esercizi}

::: esercizio Finding the classes [base]
A password is accepted if it has from $8$ to $64$ characters. List the classes, choose the smallest number of tests that puts two sentries at every border and one in every class, and say the expected outcome.
>>> soluzione
**The classes.** Too short, from $0$ to $7$; right, from $8$ to $64$; too long, from $65$ up.
---
**The tests.** $7$ refused, $8$ accepted, $64$ accepted, $65$ refused: four, and every class contains at least one. It is worth adding the empty password, which often follows another path in the code.
:::

::: esercizio Which test is missing [base]
The function returns the larger of `a` and `b`: `if a > b: return a`, then `return b`. The tests are $(3,1)$ and $(1,3)$. (a) Are all the exits covered? (b) Is the mutant `if a >= b:` caught? (c) Which test would catch it?
>>> soluzione
**(a)** Yes: the first test takes the branch, the second skips it.
---
**(b)** No: it gives the same two outcomes.
---
**(c)** None. The only case in which the two programs follow different paths is $a=b$, and there they return the same number. The mutant is harmless.
:::

::: esercizio The mutant that resists [medio]
In the function `discount` of the laboratory `s` is $0$, or $20$ if the items are at least ten; then $5$ is added if `member and s < 15`. Prove that changing $15$ to $16$, or `<` to `<=`, is harmless. What message does this give the programmer?
>>> soluzione
**The possible values.** At that point `s` is $0$ or $20$. The three conditions $s<15$, $s<16$, $s\le15$ give true on $0$ and false on $20$: they are equal on everything that can arrive.
---
**The message.** The number $15$ is arbitrary: any threshold from $1$ to $20$ would do the same. Perhaps what was meant was "if the large discount is missing", and writing it that way would be clearer. A resistant mutant is often a piece of code to be simplified.
:::

::: esercizio Pairs of options [medio]
A program runs on $3$ systems, with $3$ browsers and in $3$ languages. (a) How many combinations are there? (b) Prove that to cover all the pairs at least $9$ tests are needed. (c) Build nine, taking the language $\ell=(s+b)\bmod 3$.
>>> soluzione
**(a)** $3^3=27$. **(b)** The pairs (system, browser) are $9$, and every test contains only one.
---
**(c)** The nine tests are $(s,b,(s+b)\bmod3)$. Every pair $(s,b)$ appears. Given a pair $(s,\ell)$, there is a single $b=(\ell-s)\bmod3$ that produces it, so it appears; the same for $(b,\ell)$. A third of the work, and no pair forgotten. $\square$
:::

::: esercizio How many paths? [avanzato]
A function has $n$ `if` choices one after the other, each without `else`. (a) How many tests are enough to visit all the lines? And all the exits? (b) How many different paths are there? (c) With $n=2$, build an error that two tests with all the exits covered let through. (d) If a choice sits inside a loop repeated ten times, how many paths does the loop have?
>>> soluzione
**(a)** If the conditions can all be made true together, one test visits all the lines. For the exits two are needed: all true, all false.
---
**(b)** Every choice doubles: $2^n$.
---
**(c)** `x = 0`; `if p: x = 1`; `if q: y = 10 / x`. With $p$ and $q$ true all is well, with $p$ and $q$ false the division is skipped. With $p$ false and $q$ true we divide by zero, and that path was left out.
---
**(d)** Two possibilities per turn: $2^{10}=1024$. Covering all the paths is out of reach already for small programs: weaker criteria are chosen knowing what they leave out. $\square$
:::

## Did you get it? {#domande}

::: domanda What a passed test says
A thousand different tests are all passed. What can be concluded?
( ) That the errors left are rare. | It depends on how the thousand were chosen: the three hundred of the pool were almost the same one.
(x) That on those thousand cases the outcome is the expected one. | How much it is worth depends on what those cases could have caught.
( ) That the program is correct. | It may be wrong on case one thousand and one.
:::

::: domanda Lines run and lines checked
A series of tests covers all the lines and catches ten per cent of the mutants. What is going on?
( ) The mutants are wrong. | They are wrong on purpose: the point is to notice.
(x) The tests go through the code, and look little at the outcomes. | Or they stay far from the borders.
( ) The code is perfect. | Mutants measure the tests, and say little about the code.
:::

::: domanda Where to put one more test
A fare changes at $100$ kilometres: "over $100$ one pays more". You have already tested $50$ and $300$. Which two tests do you add?
(x) $100$ and $101$. | "Over" excludes $100$: one test on each side of the border.
( ) $0$ and a million. | Useful for other reasons, and far from the border.
( ) $75$ and $200$. | They are in the same two classes as those already done.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Divide the inputs into classes, and put two tests at every border.
- Coverage shows the lines in the dark; a line that has been run may remain unchecked.
- Mutants measure the tests: one that escapes points to a missing test, or to code to be simplified.
- Tests find errors; their absence calls for a proof.
:::

**Before this lesson**: [Functions and problem decomposition](unit:fondamenti-di-programmazione-3), [Weakest precondition and formal verification](unit:lambda-calcolo-tipi-e-correttezza-4).

**After this lesson**: [Property-based testing](unit:test-versioni-e-progettazione-2).

**Further reading**: G. J. Myers, *The Art of Software Testing*, 1979; R. A. DeMillo, R. J. Lipton, F. G. Sayward, *Hints on Test Data Selection*, 1978.
