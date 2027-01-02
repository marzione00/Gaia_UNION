---
unit: p-np-e-np-completezza-1
titolo: The classes P and NP
sottotitolo: Certain problems have solutions that are verified in a moment and that nobody can find quickly
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Subset sum
You have eight receipts in your pocket: $14$, $23$, $31$, $45$, $52$, $68$, $77$, $90$ euros. You must choose some that make **exactly** $150$. Try: it takes a while. Now someone tells you "$14+23+45+68$". You do the sum: $150$. Two seconds. With eight receipts the search too ends soon. With sixty, checking an answer still takes a few seconds. And finding it?
:::

The previous lessons separated what can be [decided](unit:macchine-di-turing-2) from what is impossible. Here everything is decidable: it is enough to try every choice. The problem of the receipts is called **subset sum**. The question becomes **how much time** it takes.

## The idea in words {#idea}

::: idea The lock and the key
In front of a lock and a bunch of a billion keys, finding the good one means trying them one after another. If a friend hands you one, in a second you know whether they are right: you put it in and turn. Finding and checking are two different jobs. For some problems, such as sorting a list, both are easy. For others we know a quick check, and for finding the solution nothing much better than the whole bunch.
:::

What makes the quick check possible is called a **certificate**: the key, the receipts chosen, the route already traced.

The analogy has two limits.

- The keys of the bunch have no relation to one another. In a real problem solutions have a structure, and perhaps the structure hides a shortcut that nobody has yet seen.
- If the door is walled up, no key proves it to you. A certificate convinces when the answer is **yes**; for no there may be no short proof at all.

## The guided experiment {#esperimento}

::: previsione Growth of the number of choices
With $8$ numbers the possible choices are $256$. A computer tries a billion per second. How long does it take to try them all with $60$ numbers?
( ) A minute.
( ) A day.
(x) More than thirty years.
( ) More than the age of the universe.
>>> esito
$2^{60}\approx1.15\cdot10^{18}$ choices, divided by a billion: $1.15$ billion seconds, about $37$ years. Every extra number **doubles** the time: with $90$ we really do exceed the age of the universe. Checking one choice costs at most sixty additions.
:::

::: laboratorio certificati
{"vista":"somma","scelte":[{"nome":"eight receipts, make 150","numeri":[14,23,31,45,52,68,77,90],"totale":150},{"nome":"ten numbers, make 200","numeri":[17,28,39,41,56,63,74,85,92,98],"totale":200},{"nome":"no choice succeeds","numeri":[12,18,30,42,54,66,72,84],"totale":100}]}
---
Search by hand first, then let all the choices be tried. In the third case no sum makes $100$: can you find a short reason, which the machine ignores?
:::

In the third case all the numbers are multiples of $6$, unlike $100$. It is a one-line proof. It is a stroke of luck. In general, whoever wants to convince someone that **no** choice succeeds has the complete list to offer, or little that is shorter.

## The formalism {#formalismo}

A problem is a question with a yes or no answer, on inputs of any length $n$. "Quickly" means in **polynomial** time: at most $c\,n^k$ steps, with $c$ and $k$ fixed.

::: definizione Class P
The class of the problems that an algorithm **decides** in polynomial time.
:::

::: definizione Class NP
The class of the problems for which there is a **verifier** $V$, working in polynomial time, such that

- if the answer on $x$ is yes, there is a certificate $c$, at most a polynomial in $\lvert x\rvert$ long, with $V(x,c)=\text{yes}$;
- if the answer is no, $V(x,c)=\text{no}$ for **every** $c$.
:::

::: lettura A verifier at work
{"w":474,"h":156,"items":[{"t":"poly","pts":[[14,18],[170,18],[170,62],[14,62]],"close":true,"c":"force2","w":2.2,"parte":"x"},{"t":"text","p":[92,37],"s":"14 23 31 45","c":"force2","size":14,"parte":"x"},{"t":"text","p":[92,54],"s":"52 68 77 90 → 150","c":"force2","size":14,"parte":"x"},{"t":"poly","pts":[[14,98],[170,98],[170,142],[14,142]],"close":true,"c":"force","w":2.2,"parte":"c"},{"t":"text","p":[92,126],"s":"14, 23, 45, 68","c":"force","size":16,"parte":"c"},{"t":"text","p":[92,86],"s":"certificate","c":"force","size":13,"parte":"c"},{"t":"arrow","p":[174,44,232,68],"c":"force2","w":2.4,"parte":"x"},{"t":"arrow","p":[174,116,232,92],"c":"force","w":2.4,"parte":"c"},{"t":"poly","pts":[[238,48],[370,48],[370,112],[238,112]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[304,76],"s":"V","c":"ax","size":20},{"t":"text","p":[304,98],"s":"adds and compares","c":"muted","size":12},{"t":"arrow","p":[374,80,420,80],"c":"force3","w":2.6,"parte":"s"},{"t":"text","p":[430,87],"s":"yes","c":"force3","size":20,"a":"start","parte":"s"}]}
---
$$V(\parte{x}{x},\parte{c}{c})=\parte{s}{\text{yes}}\quad\text{for some }\parte{c}{c}\qquad\Longleftrightarrow\qquad\text{the answer on }\parte{x}{x}\text{ is yes}$$

[x] $x$ : the question: the receipts and the total
[c] $c$ : the certificate: which receipts. Who found it, and how, makes no difference
[s] $\text{yes}$ : the verdict, after a few steps: here, a sum and a comparison
:::

The abbreviation NP stands for "non-deterministic polynomial time". A [machine able to guess](unit:macchine-di-turing-2) proposes the certificate and then checks it. It means "checked quickly", and is silent about the difficulty of the problem.

| Problem | Certificate | In P? |
|---|---|---|
| Is there a road from $A$ to $B$ at most $k$ long? | the road | yes |
| Is $n$ composite? | a divisor | yes, since $2002$ |
| Do some numbers make a certain total? | which numbers | nobody knows |
| Can a map be coloured with three colours? | the colouring | nobody knows |
| Is a [tour](unit:progettazione-di-algoritmi-4) among $n$ cities at most $k$ long? | the tour | nobody knows |
| Can a formula be true? | the values | nobody knows |

::: legge Known inclusions
$$P\subseteq NP\subseteq EXP,$$

where $EXP$ gathers the problems decided in time $2^{p(n)}$, with $p$ a polynomial. Whether the first inclusion is an equality is unknown.
:::

::: approfondimento Gödel's letter to von Neumann
On $20$ March $1956$ Kurt Gödel wrote to John von Neumann, gravely ill, a letter of good wishes with a question. Suppose that a machine looks for a proof at most $n$ lines long: how much can blind search be improved? If $n$, or $n^2$ steps were enough, he wrote, the mental work of a mathematician faced with a yes or no question could be completely replaced by a machine. It is the P and NP problem, fifteen years early. The letter stayed among the papers and was rediscovered at the end of the nineteen-eighties. In the meantime Stephen Cook, in $1971$, and Leonid Levin, in Moscow, had asked the same question. Since $2000$ the Clay foundation has offered a million dollars to whoever answers, one way or the other.
:::

## The proofs {#dimostrazione}

**$P\subseteq NP$.** If a problem is decided in polynomial time, the verifier ignores the certificate and solves the problem by itself. $\square$

**$NP\subseteq EXP$.** Let $V$ be a verifier with certificates at most $q(n)$ bits long, and time $r(n)$. The possible certificates are fewer than $2^{q(n)+1}$. We try them all: if for one $V$ says yes, the answer is yes, otherwise no. The time is at most $2^{q(n)+1}r(n)$. $\square$

**Why polynomials.** If a polynomial algorithm calls another a polynomial number of times, the result is still polynomial: $n^a$ steps on data $n^b$ long are $n^{ab}$. And [passing](unit:macchine-di-turing-2) from one kind of computer to another the time changes at most by a power. The class P stays the same whatever machine we choose: it is a property of the problem.

## Worked examples {#esempi}

::: esempio Verifier for graph colouring
**The problem.** Given a graph, can the nodes be coloured with three colours so that neighbours differ?

**The certificate.** One colour per node: $n$ symbols.

**The check.** The colours used are at most three; for every edge we compare the two ends. With $m$ edges, $n+m$ operations.

**The no.** If there is no colouring, every list of colours fails on some edge, and $V$ answers no to all of them. The problem is in NP.
:::

The program counts the operations of the two jobs as the number of receipts grows. The search stops as soon as it finds.

```python Finding and checking
import random
from itertools import combinations

def check(numbers, total, choice):
    return sum(numbers[k] for k in choice) == total, len(choice)

def find(numbers, total):
    work = 0
    for size in range(1, len(numbers) + 1):
        for choice in combinations(range(len(numbers)), size):
            right, cost = check(numbers, total, choice)
            work += cost
            if right:
                return choice, work
    return None, work

random.seed(1956)
print("  n  checking     finding")
for n in range(6, 21, 2):
    numbers = [random.randrange(10**8, 10**9) for _ in range(n)]
    secret = sorted(random.sample(range(n), n // 2))
    total = sum(numbers[k] for k in secret)
    _, short = check(numbers, total, secret)
    choice, long = find(numbers, total)
    assert choice == tuple(secret)
    print(f"{n:3}{short:12}{long:12}")
>>> uscita
  n  checking     finding
  6           3          63
  8           4         256
 10           5        1920
 12           6       10542
 14           7       53501
 16           8      176400
 18           9      794322
 20          10     3728790
```

At every row there are two more receipts: checking costs one more addition, finding costs, on average, almost **five times** as much.

## Common mistakes {#errori}

::: errore Wrong meaning of the acronym NP
It means non-deterministic polynomial. All the problems of P are in NP. Whether there are problems in NP outside P is precisely the open question.
:::

::: errore Certificate for a negative answer
"These numbers do **not** make $100$" has the same form as the question, and no example is enough to prove it. The problems with a short certificate for no form another class, **coNP**. Whether the two coincide is unknown.
:::

::: errore Value of a number and input length
The length of a number $N$ is the number of its digits, about $\log_2N$ bits. An algorithm that takes $N$ steps is **exponential** in the length of the input.
:::

## Exercises {#esercizi}

::: esercizio Certificates for four problems [base]
For each problem propose a certificate and the check: (a) $n$ is the product of two numbers greater than $1$; (b) in a class there are five people who all know one another; (c) a text contains the word `gaia`.
>>> soluzione
**(a)** A divisor $d$ with $1<d<n$: one division.
---
**(b)** The five names: we check the $\binom52=10$ pairs.
---
**(c)** The position. Here the certificate is superfluous: looking for the word is already fast, and the problem is in P.
:::

::: esercizio Effect of a faster machine [base]
With an algorithm of $2^n$ steps, in an hour we solve problems with $n=50$. With a computer $1000$ times faster, which $n$ do we reach? And with an algorithm of $n^2$ steps, starting from $n=50\,000$?
>>> soluzione
**Exponential.** $2^{n}=1000\cdot2^{50}$: $n=50+\log_2 1000\approx60$. Ten more.
---
**Quadratic.** $n^2=1000\cdot50\,000^2$: $n=50\,000\sqrt{1000}\approx1.58$ million. Thirty-two times as much.
:::

::: esercizio Search reduced to decision [medio]
A magic function $S(\text{numbers},T)$ answers only yes or no: is there a choice that makes $T$? Use it to **find** the choice with at most $n+1$ questions.
>>> soluzione
**First question.** On all the numbers: if it is no, we finish.
---
**One at a time.** We remove the first number $a$ and ask whether those left still make $T$. If yes, $a$ is discarded. If no, $a$ is indispensable: we take it and go on with $T-a$.
---
**The moral.** Deciding and finding have, here, the same difficulty up to a factor $n$. This is why we can study only the yes or no question.
:::

::: esercizio Bounded divisors in NP and coNP [medio]
Show that "the number $N$ has a divisor $d$ with $1<d\le k$" is both in NP and in coNP. Hint: for no we need the factorisation into primes, and since $2002$ we can check in polynomial time that a number is prime.
>>> soluzione
**The yes.** The divisor $d$: we check it with a division and a comparison.
---
**The no.** The factorisation $N=p_1p_2\cdots p_r$. We check that every factor is prime, that the product is $N$, and that the smallest exceeds $k$. The factorisation is unique, so no divisor greater than $1$ is smaller.
---
**What follows.** Factoring is hard as far as we know, and has short certificates for both answers: it is a clue that it lies in an intermediate zone, outside the hardest problems of NP.
:::

::: esercizio Consequences of $P=NP$ [avanzato]
Suppose $P=NP$. Prove that then this problem too would be in P: "are there values of $x_1,\dots,x_n$ such that **for every** value of $y_1,\dots,y_n$ the formula $\varphi(x,y)$ is true?".
>>> soluzione
**The inner part.** With the values of $x$ fixed, "there is $y$ that makes $\varphi$ false" is in NP, with certificate $y$. If $P=NP$ it is decided in polynomial time, and swapping yes and no we decide "it is true for every $y$".
---
**The outer part.** Then the complete question has a polynomial verifier: the certificate is $x$, and the check is the algorithm just found. So it is in NP, that is in P.
---
**The consequence.** The same holds for any fixed number of alternating "there is" and "for every": an infinite ladder of classes would collapse onto P. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of membership in NP
A problem is in NP. What do we know for certain?
( ) That every no has a short proof. | This concerns coNP.
(x) That every yes has a short proof, checkable quickly. | It is the definition, with the verifier.
( ) That no fast algorithm solves it. | The problems of P are in NP too.
:::

::: domanda Invalid certificate
The verifier receives the receipts, the total and a choice that does **not** make the total. It answers no. What do we conclude?
( ) That no choice works. | That one does not; others might.
( ) That the problem is outside NP. | Membership depends on the verifier, which has done its duty.
(x) Only that that certificate is wrong. | For yes one good one is enough, for no all of them would have to be excluded.
:::

::: domanda Rationale of polynomial time
Why is polynomial time chosen as the boundary of "tractable"?
(x) Because it holds up when algorithms are combined and when the machine is changed. | Polynomials composed with polynomials give polynomials.
( ) Because exponentials are uncomputable. | They are computed, and the time soon becomes enormous.
( ) Because every polynomial algorithm is fast in practice. | $n^{50}$ would be unusable: the boundary is a good approximation.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- P gathers the problems solved in polynomial time, NP those in which a yes is checked in polynomial time.
- The certificate is the solution itself, or something that testifies to it.
- Trying all the certificates costs exponential time, and for many problems nothing much better is known.
- Whether finding is always as easy as checking is the open question $P=NP$.
:::

**Before this lesson**: [O, Omega, Theta](unit:costo-degli-algoritmi-2), [Decidability and recognisability](unit:macchine-di-turing-2).

**After this lesson**: [Polynomial reductions](unit:p-np-e-np-completezza-2).

**Further reading**: L. Fortnow, *The Golden Ticket: P, NP, and the Search for the Impossible*, 2013; M. Sipser, *The History and Status of the P versus NP Question*, 1992.
