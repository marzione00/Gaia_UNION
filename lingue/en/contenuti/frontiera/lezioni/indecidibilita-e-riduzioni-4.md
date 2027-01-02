---
unit: indecidibilita-e-riduzioni-4
titolo: Soundness and completeness of analysers
sottotitolo: How real tools work: staying silent when in doubt, being wrong on one side only, setting a deadline
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Verification of flight software
The program that controls the surfaces of an aeroplane has hundreds of thousands of lines. Before letting it fly someone must guarantee that it will never divide by zero and never use a square outside a table. By [Rice's theorem](unit:indecidibilita-e-riduzioni-3) no program can always answer such questions correctly. And yet that check is made, automatically, and the planes fly. What has been given up?
:::

## The idea in words {#idea}

::: idea The metal detector
At the entrance of an airport a device rings if it finds metal. It rings for a knife, and also for a buckle. It is set like that on purpose: a useless alarm costs a minute, a knife that gets through costs much more. The device is wrong, and is wrong **on one side only**: when it is silent you can trust it. In other cases the opposite is preferred. A mail filter must block only what is certainly rubbish, and lets the rest through.
:::

The analogy has two limits.

- A metal detector is wrong because of how it is built, and a better one can be built. For programs the mistake, or the silence, is **unavoidable**: we can only choose on which side to put it.
- The traveller can take off their belt. The programmer can do something similar: rewrite the program so that the check succeeds.

## The guided experiment {#esperimento}

A rule on a number: if it is even halve it, if it is odd triple it and add $1$. We go on until $1$. Nobody knows whether we get there **from every** start: it is the Collatz conjecture.

::: previsione Choice of a step limit
We try all the starts from $1$ to $100$, each with a maximum of $50$ steps. How many will not yet have finished?
( ) None.
( ) One or two.
(x) About one in six.
( ) Almost all.
>>> esito
Sixteen, and fifteen of these need more than a hundred. Among them $27$, which takes $111$ steps and climbs to $9232$ before coming down, while $32$ takes five. Time goes by without giving warnings, and two neighbouring starts can have very distant fates.
:::

::: laboratorio limiti
{"vista":"attesa","quante":100,"tempo":20}
---
Increase the steps allowed: when does the last start finish? Tap the red cells and look at where they are. With the time at $100$, what would you say of those left, if you could not increase it?
:::

A deadline turns a [sentry](unit:macchine-di-turing-2) into something that always answers. The price is a third answer, "time is up".

## The formalism {#formalismo}

A question such as "can the program do something bad?" allows four outcomes.

| | the alarm rings | the alarm is silent |
|---|---|---|
| **the defect is there** | right | missed alarm |
| **there is no defect** | false alarm | right |

::: definizione Sound analysis and complete analysis
An analysis is **sound** if it has no missed alarms: silence guarantees. It is **complete** if it has no false alarms: every report is a real defect.
:::

::: legge Incompatibility of soundness and completeness
For a property of what the program does, true for some program and false for some other, no analysis that always halts is both sound and complete.
:::

**How a sound analysis is obtained.** We run the program on **descriptions** instead of values. Instead of $x=7$ we remember $x\in[0,10]$. Every operation acts on intervals, always erring on the large side:

::: lettura Computing with intervals
{"w":460,"h":204,"items":[{"t":"arrow","p":[40,176,448,176],"c":"muted","w":1.6},{"t":"text","p":[60,194],"s":"0","c":"muted","size":13},{"t":"text","p":[120,194],"s":"2","c":"muted","size":13},{"t":"text","p":[180,194],"s":"4","c":"muted","size":13},{"t":"text","p":[240,194],"s":"6","c":"muted","size":13},{"t":"text","p":[300,194],"s":"8","c":"muted","size":13},{"t":"text","p":[360,194],"s":"10","c":"muted","size":13},{"t":"text","p":[420,194],"s":"12","c":"muted","size":13},{"t":"line","p":[90,34,180,34],"c":"force2","w":7,"parte":"x"},{"t":"line","p":[90,25,90,43],"c":"force2","w":2.4,"parte":"x"},{"t":"line","p":[180,25,180,43],"c":"force2","w":2.4,"parte":"x"},{"t":"text","p":[8,39],"s":"x","c":"force2","size":15,"a":"start","parte":"x"},{"t":"line","p":[240,70,300,70],"c":"force","w":7,"parte":"y"},{"t":"line","p":[240,61,240,79],"c":"force","w":2.4,"parte":"y"},{"t":"line","p":[300,61,300,79],"c":"force","w":2.4,"parte":"y"},{"t":"text","p":[8,75],"s":"y","c":"force","size":15,"a":"start","parte":"y"},{"t":"line","p":[270,106,420,106],"c":"force3","w":7,"parte":"s"},{"t":"line","p":[270,97,270,115],"c":"force3","w":2.4,"parte":"s"},{"t":"line","p":[420,97,420,115],"c":"force3","w":2.4,"parte":"s"},{"t":"text","p":[8,111],"s":"x + y","c":"force3","size":15,"a":"start","parte":"s"},{"t":"line","p":[90,142,300,142],"c":"force4","w":7,"parte":"u"},{"t":"line","p":[90,133,90,151],"c":"force4","w":2.4,"parte":"u"},{"t":"line","p":[300,133,300,151],"c":"force4","w":2.4,"parte":"u"},{"t":"text","p":[8,147],"s":"x ∪ y","c":"force4","size":15,"a":"start","parte":"u"},{"t":"line","p":[180,142,240,142],"c":"body","w":3},{"t":"text","p":[210,132],"s":"?","c":"force4","size":15,"parte":"u"}]}
---
$$\parte{x}{[a,b]}+\parte{y}{[c,d]}=\parte{s}{[a+c,\;b+d]}\qquad\parte{x}{[a,b]}\cup\parte{y}{[c,d]}\subseteq\parte{u}{[\min(a,c),\max(b,d)]}$$

[x] $x\in[a,b]$ : all that is known of $x$ at that point of the program
[y] $y\in[c,d]$ : the same for $y$
[s] $[a+c,b+d]$ : the sum certainly lies in here
[u] $\min,\max$ : when two roads rejoin we take an interval that contains both, even with impossible values
:::

If at the line `100 / x` the interval of $x$ excludes zero, the division is safe. If it contains it, perhaps there is a defect and perhaps the interval is too wide: we report it. It is **abstract interpretation**.

**Four strategies.**

- **Being wrong on one side only.** Type checkers reject even some harmless programs, and whoever is accepted is safe from a whole class of errors.
- **Setting a deadline.** A browser interrupts the pages that work too long, an automatic marker stops slow solutions.
- **Limiting the language.** [Regular expressions](unit:automi-3) and many configuration languages always halt, by construction.
- **Asking for help.** The programmer writes an [invariant](unit:fondamenti-di-programmazione-2), and the machine checks it: verifying a proof is decidable, finding it is not.

::: approfondimento Fred Cohen and virus detection
In $1984$ Fred Cohen, a student at the University of Southern California, studied the programs that copy themselves inside other programs, and his professor Leonard Adleman suggested calling them viruses. Cohen proved that a perfect detector is impossible, with the usual contrarian: a program that questions the detector about itself, and spreads only if it is declared harmless. Real antivirus programs look for known fingerprints, observe suspicious behaviour, run programs inside a fence on a time limit. They are wrong on both sides, and for this reason they are updated every day.
:::

## The proofs {#dimostrazione}

**Incompatibility of soundness and completeness.** An analysis that always halts, sound and complete, would ring if and only if the defect is there: it would be a judge for that property. By Rice's theorem it is impossible. $\square$

::: legge Soundness of interval analysis
If before an instruction every variable lies in its interval, after the instruction every variable lies in the calculated interval.
:::

**Proof.** Assignment $z=x+y$: from $a\le x\le b$ and $c\le y\le d$ it follows that $a+c\le x+y\le b+d$. Product: $xy$, for fixed $y$, is a linear function of $x$, so it has its maximum and minimum at the ends; the same for $y$; the value lies between the minimum and the maximum of the four products $ac,ad,bc,bd$. Branch: both roads are travelled, and the true value lies in one of the two intervals, hence in the one that contains both. $\square$

**Loops.** Repeating the body the interval can widen without end: $[0,1]$, $[0,2]$, $[0,3]$. After a few rounds we widen it at once, $[0,+\infty)$, and check that another round does not widen it further. The analysis always halts, and pays with precision.

## Worked examples {#esempi}

::: esempio False alarm of an interval analysis
With integer $x$ in $[-5,5]$ we run `y = x * x`, then `z = 100 / (y + 1)`. Is the division safe? What does the analysis say?

**The truth.** $x^2+1\ge1$: always safe.

**The analysis.** It treats $x\cdot x$ as the product of any two values in $[-5,5]$: $[-25,25]$. Adding $1$: $[-24,26]$, which contains zero. The alarm rings for nothing.

**The remedy.** We teach the analysis a rule for squares, which gives $[0,25]$ and then $[1,26]$. Every extra rule removes some false alarms. Removing them all is impossible.
:::

The program is a small sound analyser: it reads instructions, computes intervals, says which divisions are safe. Then it compares the verdict with all the possible runs.

```python An analyser that lets nothing through
def add(A, B):
    return A[0] + B[0], A[1] + B[1]

def sub(A, B):
    return A[0] - B[1], A[1] - B[0]

def mul(A, B):
    p = [a * b for a in A for b in B]
    return min(p), max(p)

operations = {"+": (add, lambda a, b: a + b), "-": (sub, lambda a, b: a - b), "*": (mul, lambda a, b: a * b)}

def analyse(lines, start):
    """Every line: name, operand, sign, operand. The last name is a divisor."""
    V = {"x": start}
    value = lambda s, V, k: V[s] if s in V else k(int(s))
    for z, a, sign, b in lines:
        V[z] = operations[sign][0](value(a, V, lambda n: (n, n)), value(b, V, lambda n: (n, n)))
    low, high = V[lines[-1][0]]
    actual = set()
    for x in range(start[0], start[1] + 1):
        W = {"x": x}
        for z, a, sign, b in lines:
            W[z] = operations[sign][1](value(a, W, int), value(b, W, int))
        actual.add(W[lines[-1][0]])
    assert all(low <= v <= high for v in actual)
    alarm = "alarm" if low <= 0 <= high else "safe"
    return alarm, (low, high), "real defect" if 0 in actual else "no defect"

print(analyse([("y", "x", "*", "2"), ("d", "y", "+", "7")], (-2, 9)))
print(analyse([("y", "x", "-", "4")], (0, 9)))
print(analyse([("y", "x", "*", "x"), ("d", "y", "+", "1")], (-5, 5)))
print(analyse([("y", "x", "-", "x"), ("d", "y", "+", "3")], (0, 2)))
print(analyse([("y", "x", "-", "x"), ("d", "y", "+", "3")], (0, 3)))
>>> uscita
('safe', (3, 25), 'no defect')
('alarm', (-4, 5), 'real defect')
('alarm', (-24, 26), 'no defect')
('safe', (1, 5), 'no defect')
('alarm', (0, 6), 'no defect')
```

The second report is a real defect. The third and the last are false alarms: in the latter case the analysis forgot that $x-x$ uses the **same** value twice. When it says "safe" it is always right.

## Common mistakes {#errori}

::: errore Silence of an unsound tool
It holds only for a sound analysis. Many widespread tools prefer few false alarms and let something through: their silence says "I have not found any".
:::

::: errore Undecidability as a reason to give up
The theorem excludes perfection on **all** programs. On those that are really written, with a disciplined style, sound analyses reach very few false alarms, sometimes zero.
:::

::: errore Safety inferred from tests
Tests show the presence of defects, never their absence, unless every input is tried. With two $64$-bit numbers the inputs are $2^{128}$.
:::

## Exercises {#esercizi}

::: esercizio Classification of analysis tools [base]
Say whether each is sound, complete, both or neither, for the property "the program divides by zero on some input": (a) it always reports; (b) it is always silent; (c) it tries a thousand random inputs and reports if it finds a bad one; (d) it reports if the symbol `/` appears.
>>> soluzione
**(a)** No missed alarms: sound, with many false ones. **(b)** No false alarms: complete, and useless.
---
**(c)** When it reports it has seen the defect: complete. It can miss some: unsound.
---
**(d)** Without `/` no division: sound. `x / 2` is a false alarm: incomplete.
:::

::: esercizio Interval arithmetic [base]
With $x\in[1,4]$ and $y\in[-2,3]$ calculate the intervals of $x+y$, $x-y$, $x\cdot y$ and $2x+y$. Which contain zero? For which would the alarm be justified, with integer $x$ and $y$?
>>> soluzione
**The intervals.** $[-1,7]$; $[-2,6]$; the products are $-2,3,-8,12$: $[-8,12]$; $[2,8]+[-2,3]=[0,11]$.
---
**Zero.** They all contain it. It is really reached: $1+(-1)$, $1-1$, $1\cdot0$, $2\cdot1+(-2)$. Four right alarms.
:::

::: esercizio Time limit for third-party programs [medio]
A site runs the students' programs for at most $2$ seconds. Describe a case in which the deadline gives a wrong verdict, and one in which the same program is accepted one day and rejected another. How can work be measured in a repeatable way?
>>> soluzione
**The wrong verdict.** A right solution that takes $2.1$ seconds on a large input is taken for an endless loop.
---
**The unlucky day.** The seconds depend on how loaded the computer is. A program of $1.9$ seconds can exceed the threshold.
---
**A stable measure.** Counting the instructions executed, which for the same program and input are always the same. It is what some systems that charge for computation do.
:::

::: esercizio Join of two abstract states [medio]
Analyse: `if c: a = 1; b = -1` `else: a = -1; b = 1`, then `s = a + b`. Which interval does the analysis find for $s$? What is the true value? What should be remembered to be precise?
>>> soluzione
**The intervals.** After the rejoining $a\in[-1,1]$ and $b\in[-1,1]$: $s\in[-2,2]$.
---
**The truth.** $s=0$ in both cases.
---
**What is missing.** A link **between** the variables, $a+b=0$. Richer analyses remember inequalities between pairs of variables, and cost more time.
:::

::: esercizio Impossibility of a perfect antivirus [avanzato]
Let $V$ be a program that always halts and answers "virus" or "harmless". Let us call virus a program that, when run, copies itself into other files. Build a program on which $V$ is wrong. Then show that a **sound** detector (one that reports all the viruses) exists, and why it is not enough.
>>> soluzione
**The contrarian.** $D$: obtain its [own text](unit:macchine-di-turing-3) $d$; ask $V(d)$; if the answer is "virus" halt without doing anything; if it is "harmless" copy itself into other files.
---
**The mistake.** If $V(d)$ says "virus", $D$ is harmless. If it says "harmless", $D$ is a virus. $V$ is wrong in every case. $\square$
---
**A sound detector.** "Report everything": no virus escapes, and no program can be used any longer. Between this extreme and silence lies the real work, which consists in reducing the mistakes on the programs that really exist.
:::

## Did you get it? {#domande}

::: domanda Guarantee of a sound analysis
A sound analysis examines a program and reports no divisions by zero. What can be concluded?
( ) That the program has no mistakes of any kind. | The guarantee concerns the property examined.
( ) That the program is probably fine. | It is more than a probability, if the analysis is sound.
(x) That no run will divide by zero. | It is the definition of sound: no missed alarms.
:::

::: domanda Origin of false alarms
Why does an interval analyser report harmless programs?
( ) Because it tries few values. | It computes with sets of values, without trying any.
( ) Because it is badly written. | Improving it they decrease, and by Rice some always remain.
(x) Because it describes the possible values on the large side, including unreachable ones. | If zero is among them, the alarm rings.
:::

::: domanda Languages with guaranteed termination
Why are languages in which every program halts used for certain tasks?
( ) Because they are faster than all the others. | A program that halts can take a very long time.
(x) Because guarantees are gained in exchange for a little expressiveness. | Some computations stay out, and for those tasks that is fine.
( ) Because any program can be written in them. | Their interpreter, for example, stays out.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Faced with an undecidable problem we choose: false alarms, missed alarms, a deadline, a poorer language.
- A sound analysis describes the values on the large side, and its silence is a guarantee.
- Tests find defects; their absence is proved with an argument.
- Checking a proof is decidable: whoever writes the program can help the machine.
:::

**Before this lesson**: [Reductions and Rice's theorem](unit:indecidibilita-e-riduzioni-3), [Specification and correctness of a program](unit:fondamenti-di-programmazione-2).

**After this lesson**: [The classes P and NP](unit:p-np-e-np-completezza-1), [Weakest precondition and formal verification](unit:lambda-calcolo-tipi-e-correttezza-4).

**Further reading**: F. Nielson, H. R. Nielson, C. Hankin, *Principles of Program Analysis*, 1999; F. Cohen, *Computer Viruses: Theory and Experiments*, 1984.
