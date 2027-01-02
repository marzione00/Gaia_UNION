---
unit: automi-4
titolo: Automata for text search
sottotitolo: Searching, splitting into pieces, validating, checking a protocol
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Search for a sequence in a genome
The human genome is a word of about three billion letters, chosen from $A$, $C$, $G$, $T$. We want to find every point at which a certain sequence of ten letters appears. Is it possible to do so by reading each letter **only once**, without ever going back?
:::

The most immediate method tries every starting position and compares the ten letters. When the comparison fails at the seventh, we go back by six and start again from the next position. It works, but it rereads the same letters many times, and it becomes awkward if the text arrives from a network or from an instrument that produces data continuously.

Going back serves to recover information that has already been before our eyes. If that information enters the state of an automaton, the second reading becomes unnecessary. The same remark underlies the programs that read source code, the checks on the forms we fill in, the devices that react to a sequence of events.

## The idea in words {#idea}

::: idea Remembering how much we already have
While we search for a sequence in a text, the state says **how long is the initial piece of the sequence that coincides with the last letters read**. With a right letter the piece grows longer. With a wrong one it is shortened as much as is needed, keeping what is still valid.
:::

The delicate point is the shortening. Suppose we are searching for $abab$ and have just read $abab$: found. If an $a$ arrives, the last three letters are $aba$, which is again an initial piece of the sequence. The right state is three. Starting again from zero would make us lose the next occurrence.

An electronic lock without a confirmation key works like this. The code is $1213$. Someone who types $1,2,1,2,1,3$ has entered the code in the last four digits, and the door must open, even though the fourth key was wrong with respect to the first attempt.

The analogy has two limits.

- A real lock usually resets after a pause. The automaton ignores time: only the order of the symbols counts.
- The lock stops when the door opens. The search automaton carries on, because it wants to find all the occurrences.

## The guided experiment {#esperimento}

The automaton in the lab searches for $aba$. Its states $q_0$, $q_1$, $q_2$, $q_3$ indicate how many letters of the sequence coincide with the last ones read. At each passage through $q_3$ an occurrence has been found.

::: previsione Overlapping occurrences
The text is $ababa$. How many times will the automaton be in $q_3$ during the reading?
( ) Never.
( ) Once.
(x) Twice.
( ) Three times.
>>> esito
Twice: after the third letter and after the fifth. The two occurrences share the central $a$. From $q_3$, reading $b$, we move to $q_2$, because the last two letters are $ab$ and the beginning of the sequence is already in place.
:::

::: laboratorio automi
{"automa":{"alfabeto":"ab","finali":["q3"],"delta":{"q0":{"a":"q1","b":"q0"},"q1":{"a":"q1","b":"q2"},"q2":{"a":"q3","b":"q0"},"q3":{"a":"q1","b":"q2"}}},"parola":"ababa"}
---
Follow the state letter by letter. Then try $aabaaba$ and find the two occurrences. Look at the arrow from $q_1$ with $a$: why does it stay in $q_1$?
:::

The second lab validates a decimal number. The symbol $9$ stands for any digit. The missing arrows indicate errors: the reading breaks off and the word is rejected.

::: laboratorio automi
{"automa":{"alfabeto":"9.-","finali":["n","d"],"delta":{"i":{"-":"s","9":"n"},"s":{"9":"n"},"n":{"9":"n",".":"p"},"p":{"9":"d"},"d":{"9":"d"}}},"parola":"-99.9"}
---
The states are: start ($i$), sign ($s$), whole number ($n$), point ($p$), decimals ($d$). Try $99$, then $9.$ and $-$, and explain which states are final.
:::

## The formalism {#formalismo}

Let $p=p_1p_2\cdots p_m$ be the sequence we are looking for. An initial piece of $p$ is called a **prefix**, a final piece of a text is called a **suffix**. For a text $t$ let $\sigma(t)$ denote the length of the longest prefix of $p$ that is also a suffix of $t$.

::: lettura The transition of the search automaton
{"w":440,"h":170,"items":[{"t":"text","p":[82,42],"s":"text","size":14,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[98,20,36,32],"r":6,"c":"body"},{"t":"text","p":[116.0,42],"s":"b","size":18,"c":"ax"},{"t":"rect","vuoto":true,"p":[138,20,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[156.0,42],"s":"a","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[178,20,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[196.0,42],"s":"b","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[218,20,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[236.0,42],"s":"a","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[258,20,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[276.0,42],"s":"b","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[298,20,36,32],"r":6,"c":"accent","parte":"n"},{"t":"text","p":[316.0,42],"s":"a","size":18,"c":"accent","parte":"n"},{"t":"text","p":[82,92],"s":"before","size":14,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[138,70,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[156.0,92],"s":"a","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[178,70,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[196.0,92],"s":"b","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[218,70,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[236.0,92],"s":"a","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[258,70,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[276.0,92],"s":"b","size":18,"c":"force","parte":"v"},{"t":"text","p":[82,142],"s":"after","size":14,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[218,120,36,32],"r":6,"c":"force2","parte":"b"},{"t":"text","p":[236.0,142],"s":"a","size":18,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[258,120,36,32],"r":6,"c":"force2","parte":"b"},{"t":"text","p":[276.0,142],"s":"b","size":18,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[298,120,36,32],"r":6,"c":"force2","parte":"b"},{"t":"text","p":[316.0,142],"s":"a","size":18,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[338,120,36,32],"r":6,"c":"body"},{"t":"text","p":[356.0,142],"s":"b","size":18,"c":"ax"}]}
---
$$\parte{b}{\delta(k,c)}=\sigma(\parte{v}{p_1\cdots p_k}\;\parte{n}{c})$$

In the figure we are searching for $abab$. The state was $4$, an $a$ arrives, the new state is $3$.
[v] $p_1\cdots p_k$ : the letters of the sequence already recognised
[n] $c$ : the new letter of the text
[b] $\delta(k,c)$ : how many letters of the sequence now coincide with the end of the text
:::

The automaton has $m+1$ states, from $0$ to $m$, and state $m$ signals an occurrence. The table is computed once, before starting. Then each letter of the text costs a single look-up.

The second important use is **lexical analysis**, the first step of every compiler. The text `x1=3.14+27` must be split into pieces: a name, a symbol, a number, a symbol, a number. Each category is described by a regular expression.

| Category | Expression | Examples |
|---|---|---|
| name | `[a-z][a-z0-9]*` | `x`, `x1`, `total` |
| number | `[0-9]+(\.[0-9]+)?` | `27`, `3.14` |
| symbol | `[=+*()-]` | `=`, `+` |

::: metodo Longest match rule
1. From the current position we read as long as the automaton can go on.
2. We remember the last position at which the state was final.
3. The piece ends there, even if the reading had gone further.
4. We start again from the next position, from the initial state.
:::

Thanks to this rule `27` is a single number, and `x1` is a single name.

## The proof {#dimostrazione}

::: legge Correctness of the search automaton
After reading a text $t$, the automaton is in state $\sigma(t)$. In particular it is in state $m$ if and only if $t$ ends with the sequence we are looking for.
:::

**Proof.** By induction on the length of the text. For the empty text the state is $0$ and $\sigma(\varepsilon)=0$.

Suppose that after $t$ the state is $k=\sigma(t)$ and that the letter $c$ arrives. The automaton moves to $\sigma(p_1\cdots p_kc)$. We have to show that this number is equal to $\sigma(tc)$.

*One direction.* The letters $p_1\cdots p_k$ are a suffix of $t$, so $p_1\cdots p_kc$ is a suffix of $tc$. Every prefix of $p$ that closes the first word also closes the second: $\sigma(p_1\cdots p_kc)\le\sigma(tc)$.

*The other direction.* Let $j=\sigma(tc)$. If $j=0$ the inequality is immediate. If $j\ge 1$, removing the last letter we see that $p_1\cdots p_{j-1}$ is a suffix of $t$, so $j-1\le k$. The prefix $p_1\cdots p_j$ then has at most $k+1$ letters, and lies entirely within the last $k+1$ letters of $tc$, which are $p_1\cdots p_kc$. Therefore $\sigma(tc)\le\sigma(p_1\cdots p_kc)$. $\square$

The proof makes clear why going back is unnecessary. Everything that the past text can give to the future search is contained in the number $k$.

## Worked examples {#esempi}

::: esempio Search automaton for $abab$
Build the search automaton for $abab$ over the alphabet $\{a,b\}$.

**The right letters.** $0\to 1$ with $a$; $1\to 2$ with $b$; $2\to 3$ with $a$; $3\to 4$ with $b$.

**The wrong letters.**
- From $0$ with $b$: no prefix, we stay in $0$.
- From $1$ with $a$: the last letters are $aa$, and the second is still good: $1$.
- From $2$ with $b$: $abb$, no prefix: $0$.
- From $3$ with $a$: $abaa$, the last letter is still good: $1$.

**After an occurrence.** From $4$ with $a$: $ababa$ ends with $aba$: $3$. From $4$ with $b$: $ababb$, no prefix: $0$.

**The reading.** On $abababab$ the states are $0,1,2,3,4,3,4,3,4$: three occurrences.
:::

::: esempio Construction of the automaton in Python
The definition of $\sigma$ is translated literally.

```python Building the automaton and searching
def table(p, alphabet):
    rows = []
    for k in range(len(p) + 1):
        row = {}
        for c in alphabet:
            read = p[:k] + c
            row[c] = max(m for m in range(len(p) + 1) if read.endswith(p[:m]))
        rows.append(row)
    return rows

def search(p, text):
    rows, state, found = table(p, set(text)), 0, []
    for i, c in enumerate(text):
        state = rows[state][c]
        if state == len(p):
            found.append(i - len(p) + 1)
    return found

print(search("abab", "abababab"))
print(search("GATTACA", "CAGATTAGATTACAGATTACAT"))
>>> uscita
[0, 2, 4]
[7, 14]
```

**A detail.** In the second text the first $GATTA$ is followed by $G$: the search fails at the sixth character, and the automaton starts again from state $1$, because that $G$ may be the beginning of the sequence.
:::

::: esempio Lexical analyser in C++
A lexical analyser in C++, with the automaton written as a function and the longest piece rule.

```cpp A lexical analyser
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

enum State { START, NAME, WHOLE, POINT, DECIMAL, STOP };

State step(State s, unsigned char c) {
    bool digit = isdigit(c), letter = isalpha(c);
    switch (s) {
        case START: return letter ? NAME : digit ? WHOLE : STOP;
        case NAME: return letter || digit ? NAME : STOP;
        case WHOLE: return digit ? WHOLE : c == '.' ? POINT : STOP;
        case POINT:
        case DECIMAL: return digit ? DECIMAL : STOP;
        default: return STOP;
    }
}

int main() {
    string text = "x1=3.14+27";
    for (size_t i = 0; i < text.size();) {
        State s = START, good = START;
        size_t j = i, end = i + 1;
        while (j < text.size() && (s = step(s, text[j])) != STOP) {
            ++j;
            if (s != POINT) { good = s; end = j; }
        }
        cout << (good == NAME ? "name" : good == START ? "symbol" : "number")
             << " " << text.substr(i, end - i) << endl;
        i = end;
    }
}
>>> uscita
name x1
symbol =
number 3.14
symbol +
number 27
```

**The state POINT.** It is an intermediate passage: `3.` on its own is incomplete, so the state is excluded from the final ones. If the digits are missing after the point, the piece ends before the point.
:::

## Common mistakes {#errori}

::: errore Balanced parentheses with regular expressions
Checking that brackets are closed in the right order, at any depth, lies beyond the reach of finite automata: it is the language $a^nb^n$ in another guise. The same holds for web pages, in which the elements stand one inside another. For nested structures a stack is needed, like that of recursive calls.
:::

::: errore Meaning of the dot in an expression
In the expressions of programs the dot indicates any character. The expression `3.14` also accepts `3514`. To indicate the real dot we write `3\.14`.
:::

::: errore Expressions with exponential time
Many languages, among them Python, Java and JavaScript, try the roads one at a time instead of all together. With `(a+)+b` and a text of thirty $a$s without $b$, the ways of dividing the $a$s into groups are $2^{29}$, more than half a billion, and the program tries them before giving up. A text prepared on purpose can block a service. The expression `a+b` describes the same words, and the corresponding automaton reads each letter only once.
:::

## Exercises {#esercizi}

::: esercizio Recognition of decimal numbers [base]
With the automaton of decimal numbers in the second lab establish which words are accepted: `-9.9`, `9.`, `.9`, `--9`. Indicate where the reading stops.
>>> soluzione
**`-9.9`.** Start, sign, whole number, point, decimals: accepted.
---
**`9.`** Start, whole number, point. The point is a state of passage, excluded from the final ones. The word is rejected.
---
**`.9`** From the start there is no arrow for the point: the reading stops at the first symbol, word rejected.
---
**`--9`.** From the state of the sign there is no arrow for a second sign: rejected at the second symbol.
:::

::: esercizio Search automaton for $aab$ [base]
Write the table of the search automaton for $aab$ and the sequence of states on the text $aaab$.
>>> soluzione
**From $0$.** With $a$ we go to $1$, with $b$ to $0$.
---
**From $1$.** With $a$ we go to $2$, with $b$ to $0$.
---
**From $2$.** With $b$ we go to $3$. With $a$ the last letters are $aaa$: the last two still form $aa$, and we stay in $2$.
---
**From $3$.** With $a$ we go to $1$, with $b$ to $0$.
---
**The reading.** $0,1,2,2,3$: the sequence is found at the end. Anyone starting again from zero at the third $a$ would lose it.
:::

::: esercizio Automaton of a push-button traffic light [medio]
A traffic light stays green for cars until a pedestrian presses the button. Then it turns yellow, after an interval red, after another interval green again. The events are $t$, end of an interval, and $p$, button. Write the table. What happens to someone who presses during the red? How can this be remedied?
>>> soluzione
**The table.** Green: with $t$ it stays green, with $p$ it turns yellow. Yellow: with $t$ it turns red, with $p$ it stays yellow. Red: with $t$ it turns green, with $p$ it stays red.
---
**A test.** From green, with $ttppt$: green, green, yellow, yellow, red.
---
**The defect.** Someone who presses during the red leaves the state as it is: the request is forgotten, and once the green is back the button must be pressed again.
---
**The remedy.** We add two states that remember the request. “Red with request” is reached from red with $p$; with $t$ it moves to “green with request”, which at the next $t$ turns yellow. Five states in all. Remembering more costs states.
:::

::: esercizio Regular expression for times of day [medio]
Write a regular expression for the times from `00:00` to `23:59`. Check the result by counting the words it describes.
>>> soluzione
**The hours.** From $00$ to $19$: the first digit is $0$ or $1$, the second is any digit. From $20$ to $23$: the first is $2$, the second between $0$ and $3$.
---
**The expression.** `([01][0-9]|2[0-3]):[0-5][0-9]`
---
**The count.** The hours are $2\cdot 10+4=24$, the minutes $6\cdot 10=60$. The words are $24\cdot 60=1440$, as many as the minutes of a day.
---
**A frequent mistake.** `[0-2][0-9]` for the hours also accepts $24$ and $29$: the words would be $1800$.
:::

::: esercizio Expected occurrences in a random text [avanzato]
In a text of $3\cdot 10^9$ letters chosen at random from four, equally likely and independent, how many times do we expect to find a sequence of ten letters? How long must a sequence be for the expected number to be less than one?
>>> soluzione
**One position.** The probability that all ten letters coincide is $(1/4)^{10}=1/1\,048\,576$.
---
**The expected number.** The starting positions are about $3\cdot 10^9$. The expected value is $3\cdot 10^9/1\,048\,576\approx 2861$.
---
**The condition.** We need $4^m>3\cdot 10^9$. Since $4^{15}\approx 1.07\cdot 10^9$ and $4^{16}\approx 4.29\cdot 10^9$, the minimum length is $16$.
---
**The caution.** A real genome contains long repetitions and letters with different frequencies. The random model gives an order of magnitude and helps to understand why the sequences used to locate a precise point usually have about twenty letters.
:::

## Did you get it? {#domande}

::: domanda Overlapping occurrences of $aaa$
The automaton that searches for $aaa$ reads $aaaaa$. How many times does it signal an occurrence?
( ) Once. | After the first occurrence the last three letters are still $aaa$ at every step.
(x) Three times. | After the third, the fourth and the fifth letter. From the final state, with $a$, we stay in the final state.
( ) Five times. | The first two letters are too few to complete the sequence.
:::

::: domanda Checks suited to a finite automaton
Which check can a finite automaton carry out?
( ) Verifying that the brackets of a formula are balanced, at any depth. | The depth is unlimited, and it has to be remembered in full.
(x) Verifying that a number plate is made of two letters, three digits and two letters. | The form is fixed and short: eight states and a sink are enough.
( ) Verifying that the same word is written twice in a row. | We have to remember the whole first word, which can be as long as we like.
:::

::: domanda Use of the longest match
The analyser of the example reads `12.5.3`. How does it split it?
( ) `12`, `.`, `5`, `.`, `3` | The rule chooses the longest piece: after `12` the reading can go on with the point and a digit.
(x) `12.5`, `.`, `3` | A number contains at most one point. At the second the reading stops, and the piece recognised is `12.5`.
( ) `12.5.3` | From the decimals there is no arrow for the point, so the number ends before.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An automaton finds all the occurrences of a sequence by reading each letter of the text only once.
- The state is the length of the longest prefix of the sequence that closes the text read; a wrong letter shortens it as much as is needed.
- Compilers split the text into pieces with automata and with the longest piece rule.
- Validating dates, number plates and numbers is a job for automata. Nested structures require a stack.
- The same language can be described by expressions of very different cost: it pays to avoid repetitions inside repetitions.
:::

**Before this lesson**: [Regular expressions and the limits of automata](unit:automi-3).

**Elsewhere in the cluster**: the trees of expressions, which begin where lexical analysis ends, are in [Recursive structures and languages](unit:ricorsione-4).

**To try the code**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/en/lab.html?language=python).

**Further reading**: D. Knuth, J. Morris and V. Pratt, *Fast Pattern Matching in Strings* (1977); A. Aho, M. Lam, R. Sethi and J. Ullman, *Compilers: Principles, Techniques, and Tools*, the chapter on lexical analysis.
