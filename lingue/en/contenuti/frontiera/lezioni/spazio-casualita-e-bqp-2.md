---
unit: spazio-casualita-e-bqp-2
titolo: Probabilistic algorithms and the class BPP
sottotitolo: An algorithm that is sometimes wrong, and is worth it all the same: it is enough to ask it the same thing twice
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison of remote copies
An archive of a thousand billion bytes has one copy in Milan and one in Sydney. Are they still identical, or has a bit gone bad? Sending an entire copy takes hours. On the phone, with **thirty-two** bytes, the answer can be had with a probability of error smaller than one in a thousand billion. How can a thousand billion things be compared by looking at thirty-two?
:::

If the thirty-two bytes were always derived in the same way, some pair of different archives would give the same summary, and on that pair we would **always** be wrong. The way out is to choose the summary **at random**.

## The idea in words {#idea}

::: idea The surprise question
A teacher has an hour and a syllabus of five hundred pages. If the questions are announced, whoever studies only those passes. If they are drawn at random, whoever has skipped half the book is found out at the first question one time in two, and after ten questions almost certainly. The student can choose **what** to skip, and chooses it before knowing the questions. The strength of chance is here: nobody can prepare against a choice not yet made.
:::

The analogy has two limits.

- Whoever has skipped a single page almost always gets away with it. For the archives we need a question that notices even **one** changed byte, and we shall see that it exists.
- The student may be having a bad day. For an algorithm the probability of error concerns only the coins tossed, and is guaranteed for **every** input.

## The guided experiment {#esperimento}

A [test for prime numbers](unit:aritmetica-modulare-3), due to Miller and Rabin, takes a base $a$ at random and does a few calculations: either it proves that $n$ is composite, without finding its divisors, or it keeps silent. The bases that prove it are called **witnesses**.

::: previsione Witness bases of a composite number
$91=7\cdot13$ looks prime. The possible bases go from $1$ to $90$. How many unmask its nature?
( ) $2$, the two divisors.
( ) $18$, the multiples of $7$ and of $13$.
(x) $72$.
( ) All $90$.
>>> esito
Seventy-two out of ninety: eighty per cent. Fifty-four of them have no factors in common with $91$, and yet they accuse it. A random base fails one time in five; three bases drawn at random all keep silent less than one time in a hundred.
:::

::: laboratorio classi
{"vista":"testimoni","scelte":[{"nome":"91 = 7 · 13","n":91},{"nome":"341 = 11 · 31","n":341},{"nome":"97, prime","n":97},{"nome":"9, the most deceptive","n":9}]}
---
Draw a few bases. With $97$ none will ever speak: it is prime. With $9$ the witnesses are six out of eight, exactly three quarters. Move the number: can you find a composite with even fewer?
:::

## The formalism {#formalismo}

::: definizione Class BPP
The class of the problems for which there is an algorithm that works in polynomial time, can toss coins, and on **every** input gives the right answer with probability at least $\tfrac23$.
:::

The number $\tfrac23$ is convenient, and any other above $\tfrac12$ would give the same class, thanks to the following law.

::: legge Amplification by majority
If one trial is wrong with probability $p<\tfrac12$, the majority of $k$ independent trials ($k$ odd) is wrong with probability at most $\bigl(4p(1-p)\bigr)^{k/2}$, which falls exponentially with $k$.
:::

::: lettura Twenty-one trials, one decision
{"w":460,"h":196,"items":[{"t":"line","p":[20,150,444,150],"c":"ax","w":1.8},{"t":"poly","pts":[[26,150],[26,149.4],[40,149.4],[40,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"text","p":[33,168],"s":"0","c":"muted","size":12},{"t":"poly","pts":[[45,150],[45,148.7],[59,148.7],[59,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[64,150],[64,143.3],[78,143.3],[78,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[83,150],[83,128.7],[97,128.7],[97,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"text","p":[90,168],"s":"3","c":"muted","size":12},{"t":"poly","pts":[[102,150],[102,102.0],[116,102.0],[116,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[121,150],[121,68.4],[135,68.4],[135,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[140,150],[140,41.2],[154,41.2],[154,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"text","p":[147,168],"s":"6","c":"muted","size":12},{"t":"poly","pts":[[159,150],[159,33.4],[173,33.4],[173,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[178,150],[178,48.0],[192,48.0],[192,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[197,150],[197,76.3],[211,76.3],[211,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"text","p":[204,168],"s":"9","c":"muted","size":12},{"t":"poly","pts":[[216,150],[216,105.8],[230,105.8],[230,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[235,150],[235,127.9],[249,127.9],[249,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[254,150],[254,140.8],[268,140.8],[268,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"text","p":[261,168],"s":"12","c":"muted","size":12},{"t":"poly","pts":[[273,150],[273,146.8],[287,146.8],[287,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[292,150],[292,149.1],[306,149.1],[306,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[311,150],[311,149.4],[325,149.4],[325,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"text","p":[318,168],"s":"15","c":"muted","size":12},{"t":"poly","pts":[[330,150],[330,149.4],[344,149.4],[344,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[349,150],[349,149.4],[363,149.4],[363,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[368,150],[368,149.4],[382,149.4],[382,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"text","p":[375,168],"s":"18","c":"muted","size":12},{"t":"poly","pts":[[387,150],[387,149.4],[401,149.4],[401,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[406,150],[406,149.4],[420,149.4],[420,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[425,150],[425,149.4],[439,149.4],[439,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"text","p":[432,168],"s":"21","c":"muted","size":12},{"t":"line","p":[232,30,232,154],"c":"force","w":2.2,"dash":[5,4],"parte":"k"},{"t":"text","p":[241,42],"s":"from 11 errors up","c":"force4","size":14,"a":"start","parte":"e"},{"t":"text","p":[241,62],"s":"the majority is wrong","c":"force4","size":14,"a":"start","parte":"e"},{"t":"text","p":[238,188],"s":"errors out of 21 trials","c":"muted","size":13}]}
---
$$P(\text{error})=\parte{e}{\sum_{j>k/2}}\binom kj\parte{p}{p}^{j}(1-p)^{k-j}\le\bigl(4p(1-p)\bigr)^{\parte{k}{k}/2}$$

[p] $p$ : the probability that one trial is wrong: here $\tfrac13$
[k] $k$ : how many trials: here $21$
[e] $j>k/2$ : the cases in which the errors are the majority: here $5.6$ per cent in all
:::

If the error is **on one side only**, as with the witnesses, the majority is superfluous: it is enough that **one** speaks, and $k$ deceptive silences in a row have probability at most $p^k$.

::: legge Polynomial fingerprint of an archive
Let $a_0,\dots,a_{n-1}$ and $b_0,\dots,b_{n-1}$ be two different archives, with symbols less than the prime number $p$. If $r$ is drawn at random between $0$ and $p-1$,

$$P\Bigl(\sum_i a_i r^i\equiv\sum_i b_i r^i\pmod p\Bigr)\le\frac{n-1}{p}.$$
:::

A bad bit anywhere changes the polynomial, and a polynomial different from zero has few zeros. It is the "question that notices a single byte".

::: approfondimento Relation between P and BPP
It is certain that $P\subseteq BPP\subseteq PSPACE$. Whether $BPP$ is inside $NP$ is unknown. Most scholars think, however, that $P=BPP$: the coins would be convenient, and could always be done without. For prime numbers it has happened: since $2002$ they are recognised without drawing lots. There is also a deep reason. Noam Nisan, Avi Wigderson and Russell Impagliazzo showed that difficulty can be **turned** into chance: if certain problems require enormous circuits, then there are sequences built at the desk which no fast algorithm tells apart from those drawn by lot, and those are enough. Wigderson received the Abel prize in $2021$ and the Turing award for $2023$.
:::

## The proofs {#dimostrazione}

**The fingerprint.** The difference $D(x)=\sum(a_i-b_i)x^i$ is a polynomial different from zero, of degree at most $n-1$, over the [field](unit:gruppi-anelli-e-campi-finiti-2) $\mathbb Z_p$. In a field it has at most $n-1$ roots. The two fingerprints coincide only if $r$ is one of them: at most $n-1$ cases out of $p$. $\square$

**The majority.** A precise sequence of $k$ outcomes with $j$ errors has probability $p^j(1-p)^{k-j}$. If $j\ge\tfrac k2$, moving a factor from $p$ to $1-p$ can only increase it, because $p<1-p$: hence it is at most $p^{k/2}(1-p)^{k/2}$. The sequences in all are $2^k$, and adding up

$$P(\text{error})\le2^k\,p^{k/2}(1-p)^{k/2}=\bigl(4p(1-p)\bigr)^{k/2}.$$

With $p<\tfrac12$ the base is less than $1$. $\square$

**$BPP\subseteq PSPACE$.** An algorithm that takes $t(n)$ steps tosses at most $t(n)$ coins. We try one after another all the $2^{t(n)}$ sequences, reusing the memory, and count the yes: a counter of $t(n)$ digits is enough. Then we see whether they exceed half. $\square$

## Worked examples {#esempi}

::: esempio Comparison of two archives
**The numbers.** $n=2^{40}\approx1.1\cdot10^{12}$ bytes, $p=2^{61}-1$, which is prime.

**The call.** Milan draws $r$, computes its fingerprint and dictates the two numbers: $8+8$ bytes. Sydney computes its own with the same $r$ and compares.

**The error.** At most $\tfrac{2^{40}}{2^{61}}=2^{-21}$, about one in two million. With a second independent $r$, $2^{-42}$: one in more than four thousand billion, and the bytes dictated are $32$.

**On which side.** If the archives are equal the fingerprints always coincide. A disagreement is therefore certain proof; only agreement can deceive.
:::

The program spoils one byte in a million and asks for five fingerprints. Then, with a small prime, it tries to deceive the method by building the difference on purpose.

```python A surprise question
import random

def fingerprint(symbols, r, p):
    v = 0
    for s in reversed(symbols):
        v = (v * r + s) % p
    return v

random.seed(2002)
P = 2**61 - 1
milan = bytes(random.randrange(256) for _ in range(10**6))
sydney = bytearray(milan)
sydney[618033] ^= 1
for _ in range(5):
    r = random.randrange(P)
    print(fingerprint(milan, r, P) == fingerprint(sydney, r, P), end=" ")
print()

def deceived(d, p):
    """How many r give a zero fingerprint to the difference d."""
    return sum(fingerprint(d, r, p) == 0 for r in range(p))

p, n = 257, 50
at_random = [deceived([random.randrange(p) for _ in range(n)], p) for _ in range(200)]
on_purpose = [1]
for root in range(1, n):
    on_purpose = [(a - root * b) % p for a, b in zip([0] + on_purpose, on_purpose + [0])]
print("random differences, on average:", sum(at_random) / 200, "out of", p)
print("difference built on purpose:", deceived(on_purpose, p), "out of", p)
>>> uscita
False False False False False 
random differences, on average: 1.055 out of 257
difference built on purpose: 49 out of 257
```

Against the worst possible difference the limit $\tfrac{n-1}{p}$ is reached, and not exceeded. Whoever wants to deceive must choose the archive **before** knowing $r$, and with an enormous $p$ its roots are a drop in the ocean.

## Common mistakes {#errori}

::: errore Randomness attributed to the inputs
"It is wrong on ten per cent of files" and "on every file it is wrong one time in ten" are different statements. The second is that of BPP: repeating cures it. With the first, on the unlucky files it is always wrong.
:::

::: errore Repetition with the same randomness
Redoing the trial with the same $r$ gives the same answer and no new information. The powers $p^k$ hold for **independent** draws.
:::

::: errore Distrust of negligible errors
A probability of $2^{-100}$ is much smaller than that of a cosmic ray changing a bit of memory during the computation. The "exact" algorithm too runs on a machine that can fail.
:::

## Exercises {#esercizi}

::: esercizio Number of bases for Miller-Rabin [base]
For every odd composite number at least $\tfrac34$ of the bases are witnesses. How many independent bases are needed for a composite to pass as prime with probability less than one in a million?
>>> soluzione
**The condition.** $k$ silences: at most $4^{-k}<10^{-6}$.
---
**The calculation.** $4^{10}=1\,048\,576>10^6$: $10$ bases are enough.
:::

::: esercizio Error of a fingerprint modulo a prime [base]
Two different lists of $1000$ numbers less than $10\,007$, which is prime, are compared with a fingerprint modulo $10\,007$. What is at most the probability of believing them equal? And with three independent values of $r$?
>>> soluzione
**One trial.** $\tfrac{999}{10\,007}\approx0.0998$.
---
**Three trials.** The error is on one side only, so we multiply: $0.0998^3\approx0.000995$, less than one in a thousand.
:::

::: esercizio Majority of three trials [medio]
One trial is wrong, on both sides, with probability $p$. Compute the probability that the majority of three is wrong and prove that it is less than $p$ when $0<p<\tfrac12$. What is it for $p=\tfrac14$?
>>> soluzione
**The calculation.** Two errors or three: $3p^2(1-p)+p^3=3p^2-2p^3$.
---
**The comparison.** $p-3p^2+2p^3=p(1-p)(1-2p)$, positive for $0<p<\tfrac12$.
---
**With $\tfrac14$.** $\tfrac3{16}-\tfrac2{64}=\tfrac5{32}=0.15625$.
:::

::: esercizio Freivalds' algorithm [medio]
Someone claims that $AB=C$, with $n\times n$ matrices. Draw a random vector $r$ of zeros and ones and compare $A(Br)$ with $Cr$. How many multiplications are needed? Prove that, if $AB\ne C$, the error has probability at most $\tfrac12$.
>>> soluzione
**The cost.** Three products of a matrix by a vector: $3n^2$, against the $n^3$ needed to redo the product in the usual way.
---
**The error.** Let $D=AB-C\ne0$, with $D_{ij}\ne0$. The element $i$ of $Dr$ is $D_{ij}r_j$ plus terms without $r_j$. With the other values fixed, of the two cases $r_j=0$ and $r_j=1$ at most one makes it zero.
---
**The conclusion.** $Dr=0$ with probability at most $\tfrac12$. Twenty trials: less than one in a million. $\square$
:::

::: esercizio Schwartz-Zippel lemma [avanzato]
Let $f(x_1,\dots,x_m)$ be a polynomial different from zero over the field $\mathbb Z_p$, of total degree $d$. With $r_1,\dots,r_m$ drawn at random, prove by induction on $m$ that $P(f(r)=0)\le\tfrac dp$.
>>> soluzione
**Base.** With one variable, at most $d$ roots out of $p$ values.
---
**Step.** Collect the highest power of $x_1$: $f=x_1^k\,g(x_2,\dots,x_m)+\dots$, with $g\ne0$ of degree at most $d-k$. By hypothesis $g(r_2,\dots,r_m)=0$ with probability at most $\tfrac{d-k}p$.
---
**If $g$ does not vanish.** What remains is a polynomial of degree $k$ in $x_1$ alone, which vanishes with probability at most $\tfrac kp$. In all $\tfrac{d-k}p+\tfrac kp=\tfrac dp$.
---
**What it is for.** To know whether two enormous expressions are the same polynomial it is enough to evaluate them at a random point. A fast method that does without chance is unknown. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of the probability in BPP
An algorithm of BPP answers correctly with probability at least $\tfrac23$. Probability with respect to what?
( ) To whoever runs the program. | The program gives the same guarantees to everybody.
(x) To the coins tossed, for any fixed input. | The guarantee holds even for the input chosen by an adversary.
( ) To the inputs, drawn at random. | Then some input could always go wrong.
:::

::: domanda Conclusion from different fingerprints
The fingerprints of Milan and Sydney turn out different. What can be said of the archives?
( ) That they are probably different. | It is more than probable: it is certain.
(x) That they are certainly different. | Equal archives always give equal fingerprints.
( ) Nothing, as long as there is a single trial. | A single disagreement is enough.
:::

::: domanda Arbitrariness of the constant two thirds
In the definition we replace $\tfrac23$ with $0.51$. What happens to the class?
( ) It becomes smaller. | The requirement is weaker, so at most it would grow.
( ) It also includes all of NP. | Nothing of the kind is proved.
(x) It stays the same. | A fixed number of repetitions brings it back above two thirds.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- BPP gathers the problems solved in polynomial time by tossing coins, with a bounded error on every input.
- Repeating and taking the majority makes the error fall exponentially.
- Two enormous archives are compared by evaluating a polynomial at a random point.
- It is believed that $P=BPP$, and nobody has proved it.
:::

**Before this lesson**: [Space complexity](unit:spazio-casualita-e-bqp-1), [Variance and the main discrete distributions](unit:variabili-discrete-2).

**After this lesson**: [The hierarchy of complexity classes](unit:spazio-casualita-e-bqp-3).

**Further reading**: M. Mitzenmacher, E. Upfal, *Probability and Computing*, 2017; M. O. Rabin, *Probabilistic Algorithm for Testing Primality*, 1980.
