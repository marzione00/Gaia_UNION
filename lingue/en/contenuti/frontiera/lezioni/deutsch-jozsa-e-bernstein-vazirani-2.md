---
unit: deutsch-jozsa-e-bernstein-vazirani-2
titolo: The Deutsch-Jozsa algorithm
sottotitolo: What many H gates do together, and certainty from a single question
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Certainty about the type of a function
A function $f$ takes $20$ bits and returns $0$ or $1$. You are guaranteed that it belongs to one of two types: it is the same for all inputs, or it is $0$ for exactly half and $1$ for the other half. You ask for the value at $500\,000$ inputs, and always find $0$. Can you conclude that it is constant?
:::

With certainty, no. The inputs are $2^{20}=1\,048\,576$, and half is $524\,288$: all the $0$ seen so far could lie in that half. One question more than half is needed, that is $524\,289$, to rule out every doubt. The algorithm of Deutsch and Jozsa, from 1992, uses one.

## The idea in words {#idea}

::: idea A thousand people on a platform
A thousand people stand on a platform resting on its centre. If all move one step to the same side the platform tilts violently. If half go right and half go left it stays in perfect balance. To know which of the two cases has occurred it is enough to look at the platform, without following anyone.
:::

The steps are the signs $(-1)^{f(x)}$, the platform is the amplitude of a single configuration, the one with all zeros. If the signs agree the amplitude is $\pm1$; if they balance it is exactly zero.

The analogy has two limits.

- A platform almost in balance tilts a little, and one sees it. A small amplitude shows only as a rare result.
- On the platform there are a thousand people. Here the signs are $2^n$, and $n$ qubits carry them.

## The guided experiment {#esperimento}

The laboratory has three input qubits and hence eight values of $f$. At the top the values are chosen by touching the cells, below we see what is read at the end, with its probability.

::: previsione Function with a single value of one
This $f$ is $1$ at only one of the eight inputs, so it does not keep the promise. With what probability do we read $000$?
( ) Zero, because $f$ differs from a constant.
( ) $\tfrac78$, that is the share of zeros.
(x) $\tfrac9{16}$.
( ) One, because $f$ is almost constant.
>>> esito
Seven signs are $+$ and one is $-$: the average is $\tfrac{7-1}8=\tfrac34$, and the probability is its square, $\tfrac9{16}$. A reading other than $000$ unmasks the function, and it may take a few attempts.
:::

::: laboratorio oracolo
{"vista":"jozsa","valori":[0,1,1,0,1,0,0,1]}
---
Start from the function given, which is split in half: do we always read the same triple? Find another function split in half that gives several possible readings. Then try with two, three and four values at $1$ and follow the probability of $000$.
:::

The cell $000$ only feels **how many** signs are negative. The other seven cells also feel **where** they are.

## The formalism {#formalismo}

An $H$ on a qubit takes $\ket x$ to $\tfrac1{\sqrt2}\bigl(\ket0+(-1)^x\ket1\bigr)$, that is it gives a minus sign only to the pair that starts from $1$ and arrives at $1$. With $n$ qubits the signs multiply, one per wire.

::: definizione Inner product modulo $2$
For two strings of $n$ bits, $x\cdot y=x_{n-1}y_{n-1}\oplus\dots\oplus x_0y_0$. It is $0$ if the places where both have a $1$ are even in number, $1$ if they are odd in number.
:::

For example $110\cdot011=1$, because only the middle place is on in both. With this notation one $H$ per wire is summed up in a formula:

$$H^{\otimes n}\ket x=\frac1{\sqrt{2^n}}\sum_y(-1)^{x\cdot y}\ket y.$$

The circuit of Deutsch and Jozsa is the one of the [previous lesson](unit:deutsch-jozsa-e-bernstein-vazirani-1), with $n$ input wires in place of one: $H$ on all, the box once, $H$ on all, reading.

::: lettura The sum of the signs
{"w":440,"h":164,"items":[{"t":"text","p":[16,18],"s":"constant","size":14.5,"c":"force","a":"start","parte":"c"},{"t":"arrow","p":[30,59,30,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[57,59,57,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[84,59,84,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[111,59,111,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[138,59,138,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[165,59,165,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[192,59,192,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[219,59,219,29],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[262,50],"s":"=","size":20,"c":"ax"},{"t":"arrow","p":[300,76,300,12],"c":"force2","w":5,"parte":"s"},{"t":"text","p":[376,50],"s":"1","size":20,"c":"force2","parte":"s"},{"t":"text","p":[16,98],"s":"split in half","size":14.5,"c":"accent","a":"start","parte":"b"},{"t":"arrow","p":[30,139,30,109],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[57,109,57,139],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[84,109,84,139],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[111,139,111,109],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[138,109,138,139],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[165,139,165,109],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[192,139,192,109],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[219,109,219,139],"c":"accent","w":2.4,"parte":"b"},{"t":"text","p":[262,130],"s":"=","size":20,"c":"ax"},{"t":"text","p":[300,131],"s":"0","size":22,"c":"force2","parte":"s"},{"t":"text","p":[376,130],"s":"0","size":20,"c":"force2","parte":"s"},{"t":"text","p":[376,14],"s":"000 comes with","size":13.5,"c":"muted"}]}
---
$$P(0\cdots0)=\parte{s}{\Bigl(\frac1{2^n}\sum_x(-1)^{f(x)}\Bigr)^2}=\begin{cases}\parte{c}{1}&\parte{c}{f\text{ constant}}\\\parte{b}{0}&\parte{b}{f\text{ split in half}}\end{cases}$$

[c] $f$ constant : all the signs agree, and we always read $0\cdots0$
[b] $f$ split in half : as many plus signs as minus signs, and $0\cdots0$ never comes out
[s] the sum : the only quantity that is read, the same for every order of the values
:::

::: legge Deutsch-Jozsa algorithm
It is known that $f$, on $n$ bits, is constant or split in half. One question to the box and $2n+2$ other gates decide with certainty. Without quantum gates, certainty requires in the worst case $2^{n-1}+1$ questions.
:::

**The rest of the readings.** The other configurations each have their own sum, with extra signs:

$$\widehat f(y)=\frac1{2^n}\sum_x(-1)^{f(x)\oplus x\cdot y},\qquad P(y)=\widehat f(y)^2.$$

The number $\widehat f(y)$ measures how much $f$ resembles the parity $x\cdot y$: it is $\pm1$ if they always or never coincide, $0$ if they coincide half of the time. The set of these $2^n$ numbers is the **Walsh transform** of $f$, used for decades in coding theory and in ciphers.

::: approfondimento Randomised algorithms and the real advantage
The comparison between $1$ and $2^{n-1}+1$ concerns those who demand certainty. Accepting a small risk, an ordinary machine chooses random inputs. If $f$ is split in half, after $k$ questions the answers are all equal with probability about $2^{1-k}$: with $k=21$ the risk is one in a million, whatever $n$ is. Twenty questions against one are a modest gain. The result of Deutsch and Jozsa separates quantum machines from those that never err; to separate them from those that can toss coins we need Simon's problem, [two lessons ahead](unit:deutsch-jozsa-e-bernstein-vazirani-4).
:::

## The proofs {#dimostrazione}

**Many H.** For one qubit $H\ket{x_k}=\tfrac1{\sqrt2}\sum_{y_k}(-1)^{x_ky_k}\ket{y_k}$, where $y_k$ is $0$ or $1$. The product of the $n$ states, expanded, contains each string $y$ once. Its coefficient is $\tfrac1{\sqrt{2^n}}$ times the product of the signs $(-1)^{x_ky_k}$, which is $(-1)^{x\cdot y}$ because it only matters whether the exponents that are on are even or odd in number. $\square$

**The algorithm.** After the box the input is $\tfrac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}\ket x$. Applying the formula to each $\ket x$ we find

$$\frac1{2^n}\sum_y\Bigl(\sum_x(-1)^{f(x)}(-1)^{x\cdot y}\Bigr)\ket y.$$

For $y=0\cdots0$ the product $x\cdot y$ is always $0$ and the sum of the signs is left: $\pm2^n$ if $f$ is constant, $0$ if it is split in half. $\square$

**The ordinary limit.** Suppose a certain method stops after $2^{n-1}$ questions. An adversary always answers $0$. The answers are compatible with $f=0$, and also with the function that is $0$ on the inputs asked and $1$ on all the others, which is split in half. The method gives the same conclusion in both cases, and in one it is wrong. $\square$

## Worked examples {#esempi}

::: esempio Two-bit function split in half
$f$ has two bits and values $f=(0,1,1,0)$ for $x=00,01,10,11$. Which pair is read?

**The signs.** $+,-,-,+$.

**The sums.** For $y=00$: $1-1-1+1=0$. For $y=01$ the sign changes at $x=01$ and $x=11$: $1+1-1-1=0$. For $y=10$ it changes at $x=10$ and $11$: $1-1+1-1=0$. For $y=11$ it changes at $x=01$ and $10$: $1+1+1+1=4$.

**The reading.** We always read $11$. The function is in fact $x_1\oplus x_0=x\cdot11$, and the reading names it.
:::

::: esempio Detection of a fault
A circuit should always give $0$ on $30$ bits. The fault we fear makes it wrong on exactly half of the inputs. With how many random tests, on an ordinary machine, does the risk of not noticing fall below one in a billion?

**One test.** A random input reveals the fault half of the time.

**Many tests.** After $k$ tests the fault has escaped with probability $2^{-k}$, and $2^{-30}\approx0.93\cdot10^{-9}$: $30$ are enough.

**The reading.** Thirty tests of an ordinary box are little work. In practice nobody would choose a quantum machine here.
:::

::: esempio Probabilities outside the promise
On $n$ bits, $f$ is $1$ at $m$ inputs. What probability does the reading $0\cdots0$ have? What do we know if we read it, with no promise?

**The sum.** $(2^n-m)-m=2^n-2m$, so $P=\Bigl(1-\dfrac{2m}{2^n}\Bigr)^2$.

**One value.** With a quarter of ones, $m=2^n/4$ and $P=\tfrac14$.

**The reading.** Reading $0\cdots0$ rules out only the case $m=2^{n-1}$. The promise is part of the problem, and without it the answer changes meaning.
:::

```python All the readings of a function, and the method with coins
from random import Random

def readings(f):
    """Probability of each reading: Walsh transform of the signs, squared."""
    a, d = [(-1) ** v / len(f) for v in f], 1
    while d < len(a):
        for i in range(len(a)):
            if not i & d:                      # an H on the qubit of weight d
                a[i], a[i | d] = a[i] + a[i | d], a[i] - a[i | d]
        d *= 2
    return [x * x for x in a]

cases = {"constant": [1] * 8, "parity": [0, 1, 1, 0, 1, 0, 0, 1],
        "random halves": [0, 0, 0, 1, 0, 1, 1, 1], "a single one": [0, 0, 0, 0, 0, 1, 0, 0]}
for name, f in cases.items():
    print(f"{name:15}", " ".join(f"{p:.4f}" for p in readings(f)))

r = Random(1)
f = [k % 2 for k in range(1024)]              # split in half, ten bits
for k in (2, 5, 10):
    misses = sum(len({f[r.randrange(1024)] for _ in range(k)}) == 1 for _ in range(100_000))
    print(f"{k:2} random questions: mistaken for constant {misses / 1e5:.4f}, expected {2 ** (1 - k):.4f}")
>>> uscita
constant        1.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000
parity          0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 1.0000
random halves   0.0000 0.2500 0.2500 0.0000 0.2500 0.0000 0.0000 0.2500
a single one    0.5625 0.0625 0.0625 0.0625 0.0625 0.0625 0.0625 0.0625
 2 random questions: mistaken for constant 0.5001, expected 0.5000
 5 random questions: mistaken for constant 0.0626, expected 0.0625
10 random questions: mistaken for constant 0.0018, expected 0.0020
```

The first column is the probability of reading $000$: one for the constant, zero for the two functions split in half. Each row adds up to $1$.

## Common mistakes {#errori}

::: errore Advantage extended to randomised algorithms
It is, compared with machines that are forbidden to err. An ordinary machine that chooses random inputs answers with twenty questions and a negligible risk.
:::

::: errore Reading a single qubit
The answer “constant” requires **all** the $n$ qubits to be at zero. A function split in half may leave many of them at zero, like $f(x)=x_0$, which always gives $0\cdots01$.
:::

::: errore Application without the promise
If $f$ can be anything, reading $0\cdots0$ says little: it often happens with almost constant functions. A different reading, on the other hand, always proves that $f$ varies.
:::

## Exercises {#esercizi}

::: esercizio Signs of a Hadamard transform [base]
Write $H^{\otimes3}\ket{101}$. Which configurations have the minus sign?
>>> soluzione
**The rule.** The sign is $(-1)^{101\cdot y}=(-1)^{y_2+y_0}$: it only matters whether the first and the last bit of $y$ differ.
---
**The list.** Minus for $001$, $011$, $100$, $110$; plus for $000$, $010$, $101$, $111$. Each term has modulus $\tfrac1{\sqrt8}$.
:::

::: esercizio Function with three values of one [base]
$f$ on three bits is $1$ at three inputs. With what probability do we read $000$? And if the ones are five?
>>> soluzione
**Three.** The average of the signs is $\tfrac{5-3}8=\tfrac14$: probability $\tfrac1{16}$.
---
**Five.** The average is $\tfrac{3-5}8=-\tfrac14$: the probability is the same. Swapping the $0$ with the $1$ changes a common sign.
:::

::: esercizio Spectrum of the product of two bits [medio]
Let $f(x_1,x_0)=x_1x_0$. Compute the probability of the four readings. Which parity does this function resemble most?
>>> soluzione
**The signs.** $+,+,+,-$.
---
**The sums.** $y=00$: $2$. $y=01$: $1-1+1+1=2$. $y=10$: $1+1-1+1=2$. $y=11$: $1-1-1-1=-2$.
---
**The answer.** Each reading has probability $\tfrac14$: $f$ is at the same distance from all the parities. Functions of this kind are precious in ciphers, because no linear rule approximates them well.
:::

::: esercizio Risk of a randomised algorithm [medio]
An ordinary machine asks $k$ random questions to a function split in half and declares “constant” if the answers are all equal. Prove that it errs with probability $2^{1-k}$, if inputs may repeat. With how many questions does the risk fall below $1\%$?
>>> soluzione
**The calculation.** The first answer is anything. Each of the other $k-1$ equals it with probability $\tfrac12$: in all $\left(\tfrac12\right)^{k-1}=2^{1-k}$.
---
**One per cent.** $2^{1-k}<0.01$ requires $2^{k-1}>100$, that is $k-1\ge7$: $8$ questions are enough, with risk $\tfrac1{128}\approx0.8\%$.
:::

::: esercizio Parseval's identity and certain readings [avanzato]
Prove that the sum of all the $\widehat f(y)^2$ is $1$. Then show that if a string $y$ comes out with certainty, then $f(x)=x\cdot y$ for all $x$, or $f(x)=x\cdot y\oplus1$ for all $x$.
>>> soluzione
**The sum.** $\widehat f(y)$ are the final amplitudes, and gates preserve the length of the state: the sum of the squares is $1$.
---
**Certainty.** $|\widehat f(y)|=1$ means that the average of $2^n$ numbers equal to $\pm1$ is $\pm1$. It happens only if they are all equal to each other.
---
**The conclusion.** $f(x)\oplus x\cdot y$ is therefore constant: it is always $0$, or always $1$. With $y=0\cdots0$ we recover the case of constant $f$. $\square$
:::

## Did you get it? {#domande}

::: domanda Conclusion from a non-zero reading
You know that $f$ is constant or split in half, and you read $0100$. What do you conclude?
(x) That $f$ is split in half, with certainty. | A constant always gives $0000$.
( ) That $f$ is $1$ at the input $0100$. | The string is born from the last $H$, and nobody chose it as an input.
( ) That $f$ is probably split in half. | A constant gives $0100$ with probability zero, and the conclusion is certain.
:::

::: domanda Correct formulation of the advantage
What is the correct way to describe the advantage?
(x) One question against $2^{n-1}+1$ for certainty, a few dozen if a small risk is accepted. | The two comparisons answer different demands.
( ) No advantage, because ordinary machines can toss coins. | Certainty with a single question remains.
( ) One question against $2^{n-1}+1$, for any ordinary machine. | With random choices a few dozen are enough.
:::

::: domanda Amplitude of the zero configuration
Two functions on three bits are $1$ at four inputs, but in different places. What do their readings have in common?
( ) Nothing, because each function has its own readings. | The cell $000$ depends only on how many ones there are.
(x) $000$ comes out for neither. | The sum of the signs is zero in both cases.
( ) The probabilities of all the triples. | The other sums depend on the places.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $H$ on every wire gives $\ket y$ the sign $(-1)^{x\cdot y}$, the parity of the shared bits.
- The amplitude of $0\cdots0$ is the average of the signs: $\pm1$ for a constant, $0$ for a function split in half.
- One question against $2^{n-1}+1$ for certainty; with coins the gap shrinks to a few dozen.
- Each reading $y$ measures the resemblance between $f$ and the parity $x\cdot y$.
:::

**Before this lesson**: [Deutsch's algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-1); [Quantum parallelism](unit:porte-a-piu-qubit-4).

**After this lesson**: [The Bernstein-Vazirani algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-3).

**Further reading**: D. Deutsch, R. Jozsa, “Rapid solution of problems by quantum computation”, 1992; M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, section 1.4.
