---
unit: trasformata-di-fourier-quantistica-4
titolo: Periods, shifts, addition
sottotitolo: What can be done with phases, and what stays unreadable
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Addition through phases
To add two numbers one starts from the units and carries forward. A quantum adder made this way needs extra qubits to hold the carries, and must undo everything at the end. Can we add $6$ to a register without writing any carry, and without a single service qubit?
:::

We can, by passing through frequencies. In the transform the number $x$ is written in the hands, and adding $6$ means turning each hand by an angle already known. The carries are still there: the angles make them, when they exceed a whole turn.

It is one of the three uses of the transform collected in this lesson. The other two are finding a shift and finding a period, even when the register has a length that does not suit the period.

## The idea in words {#idea}

::: idea The right language
Certain operations are laborious in one language and trivial in another. Multiplying with Roman numerals is an ordeal; with logarithms it becomes an addition. The Fourier transform is a translator: in positions a shift moves everything, in frequencies it only turns the hands, each on its own.
:::

We translate, do the easy operation, translate back. Many quantum algorithms have this form, and often the first translation cancels with the last of a previous step.

The analogy has two limits.

- A translated text can be read. In the language of frequencies the number is written in phases, which no direct measurement shows.
- The translator costs. For a single addition the transform asks for more gates than an ordinary adder; it pays when the additions are many, or when the qubits are few.

## The guided experiment {#esperimento}

In the laboratory the first row shows the hands of $x$, the second how much each is turned to add $b$, the third the result. The qubits go from $3$ to $0$, left to right.

::: previsione Arithmetic modulo the dimension
With four qubits $x=12$, and you add $b=7$. What number do the hands show at the end?
( ) $19$.
(x) $3$.
( ) $15$, the largest possible.
( ) None: the hands go off the scale.
>>> esito
$12+7=19$, and the register counts up to $15$ and starts again: $19-16=3$ is left. The hands do the same by themselves, because an extra whole turn leaves them where they are.
:::

::: laboratorio trasformata
{"vista":"somma","qubit":4,"x":5,"b":6}
---
Which hand moves when $b=8$? And when $b=1$? Find a $b$ that leaves qubit $3$ still. Then choose $b=16-x$: what do all the hands show, and why?
:::

Subtracting $b$ means turning the other way by the same angles. The four rotations run together: the addition lasts a single time step, whatever the length of the register.

## The formalism {#formalismo}

The [shift](unit:trasformata-di-fourier-quantistica-1) $S_b$ takes $\ket x$ to $\ket{x+b}$, with the numbers counted modulo $N$. The transform turns it into a row of phases:

$$\mathrm{QFT}\,S_b\,\mathrm{QFT}^{-1}\ket y=e^{2\pi i\,by/N}\ket y.$$

The phase $\tfrac{by}N$ is divided among the bits of $y$, as in the product form, and becomes one gate $P$ for each qubit.

::: lettura Adding six
{"w":448,"h":148,"items":[{"t":"circle","p":[62,70,40],"c":"body"},{"t":"poly","pts":[[102.0,70.0],[101.5,76.3],[100.0,82.4],[97.6,88.2],[94.4,93.5],[90.3,98.3],[85.5,102.4],[80.2,105.6],[74.4,108.0],[68.3,109.5],[62.0,110.0],[55.7,109.5],[49.6,108.0],[43.8,105.6],[38.5,102.4],[33.7,98.3],[29.6,93.5],[26.4,88.2],[24.0,82.4],[22.5,76.3],[22.0,70.0],[22.5,63.7],[24.0,57.6],[26.4,51.8],[29.6,46.5],[33.7,41.7],[38.5,37.6],[43.8,34.4],[49.6,32.0],[55.7,30.5],[62.0,30.0],[68.3,30.5],[74.4,32.0],[80.2,34.4],[85.5,37.6],[90.3,41.7],[94.4,46.5],[97.6,51.8],[100.0,57.6],[101.5,63.7],[102.0,70.0]],"c":"muted","w":1.3},{"t":"line","p":[62,70,28.4,70.0],"c":"force2","w":2.6,"parte":"x"},{"t":"circle","p":[28.4,70.0,4.444444444444445],"c":"force2","parte":"x"},{"t":"line","p":[62,70,28.4,70.0],"c":"force","w":3.4,"parte":"s"},{"t":"circle","p":[28.4,70.0,4.6],"c":"force","parte":"s"},{"t":"text","p":[62,20],"s":"qubit 3","size":14,"c":"muted"},{"t":"text","p":[62,134],"s":"+0","size":15.5,"c":"accent","parte":"b"},{"t":"circle","p":[170,70,40],"c":"body"},{"t":"poly","pts":[[210.0,70.0],[209.5,76.3],[208.0,82.4],[205.6,88.2],[202.4,93.5],[198.3,98.3],[193.5,102.4],[188.2,105.6],[182.4,108.0],[176.3,109.5],[170.0,110.0],[163.7,109.5],[157.6,108.0],[151.8,105.6],[146.5,102.4],[141.7,98.3],[137.6,93.5],[134.4,88.2],[132.0,82.4],[130.5,76.3],[130.0,70.0],[130.5,63.7],[132.0,57.6],[134.4,51.8],[137.6,46.5],[141.7,41.7],[146.5,37.6],[151.8,34.4],[157.6,32.0],[163.7,30.5],[170.0,30.0],[176.3,30.5],[182.4,32.0],[188.2,34.4],[193.5,37.6],[198.3,41.7],[202.4,46.5],[205.6,51.8],[208.0,57.6],[209.5,63.7],[210.0,70.0]],"c":"muted","w":1.3},{"t":"line","p":[170,70,170.0,36.4],"c":"force2","w":2.6,"parte":"x"},{"t":"circle","p":[170.0,36.4,4.444444444444445],"c":"force2","parte":"x"},{"t":"line","p":[170,70,170.0,103.6],"c":"force","w":3.4,"parte":"s"},{"t":"circle","p":[170.0,103.6,4.6],"c":"force","parte":"s"},{"t":"poly","pts":[[170.0,50.0],[166.9,50.2],[163.8,51.0],[160.9,52.2],[158.2,53.8],[155.9,55.9],[153.8,58.2],[152.2,60.9],[151.0,63.8],[150.2,66.9],[150.0,70.0],[150.2,73.1],[151.0,76.2],[152.2,79.1],[153.8,81.8],[155.9,84.1],[158.2,86.2],[160.9,87.8],[163.8,89.0],[166.9,89.8],[170.0,90.0]],"c":"accent","w":2,"parte":"b"},{"t":"text","p":[170,20],"s":"qubit 2","size":14,"c":"muted"},{"t":"text","p":[170,134],"s":"+1/2","size":15.5,"c":"accent","parte":"b"},{"t":"circle","p":[278,70,40],"c":"body"},{"t":"poly","pts":[[318.0,70.0],[317.5,76.3],[316.0,82.4],[313.6,88.2],[310.4,93.5],[306.3,98.3],[301.5,102.4],[296.2,105.6],[290.4,108.0],[284.3,109.5],[278.0,110.0],[271.7,109.5],[265.6,108.0],[259.8,105.6],[254.5,102.4],[249.7,98.3],[245.6,93.5],[242.4,88.2],[240.0,82.4],[238.5,76.3],[238.0,70.0],[238.5,63.7],[240.0,57.6],[242.4,51.8],[245.6,46.5],[249.7,41.7],[254.5,37.6],[259.8,34.4],[265.6,32.0],[271.7,30.5],[278.0,30.0],[284.3,30.5],[290.4,32.0],[296.2,34.4],[301.5,37.6],[306.3,41.7],[310.4,46.5],[313.6,51.8],[316.0,57.6],[317.5,63.7],[318.0,70.0]],"c":"muted","w":1.3},{"t":"line","p":[278,70,254.2,93.8],"c":"force2","w":2.6,"parte":"x"},{"t":"circle","p":[254.2,93.8,4.444444444444445],"c":"force2","parte":"x"},{"t":"line","p":[278,70,254.2,46.2],"c":"force","w":3.4,"parte":"s"},{"t":"circle","p":[254.2,46.2,4.6],"c":"force","parte":"s"},{"t":"poly","pts":[[263.9,84.1],[267.6,87.1],[271.8,89.0],[276.4,89.9],[281.1,89.8],[285.7,88.5],[289.8,86.2],[293.2,83.0],[295.8,79.1],[297.4,74.7],[298.0,70.0],[297.4,65.3],[295.8,60.9],[293.2,57.0],[289.8,53.8],[285.7,51.5],[281.1,50.2],[276.4,50.1],[271.8,51.0],[267.6,52.9],[263.9,55.9]],"c":"accent","w":2,"parte":"b"},{"t":"text","p":[278,20],"s":"qubit 1","size":14,"c":"muted"},{"t":"text","p":[278,134],"s":"+3/4","size":15.5,"c":"accent","parte":"b"},{"t":"circle","p":[386,70,40],"c":"body"},{"t":"poly","pts":[[426.0,70.0],[425.5,76.3],[424.0,82.4],[421.6,88.2],[418.4,93.5],[414.3,98.3],[409.5,102.4],[404.2,105.6],[398.4,108.0],[392.3,109.5],[386.0,110.0],[379.7,109.5],[373.6,108.0],[367.8,105.6],[362.5,102.4],[357.7,98.3],[353.6,93.5],[350.4,88.2],[348.0,82.4],[346.5,76.3],[346.0,70.0],[346.5,63.7],[348.0,57.6],[350.4,51.8],[353.6,46.5],[357.7,41.7],[362.5,37.6],[367.8,34.4],[373.6,32.0],[379.7,30.5],[386.0,30.0],[392.3,30.5],[398.4,32.0],[404.2,34.4],[409.5,37.6],[414.3,41.7],[418.4,46.5],[421.6,51.8],[424.0,57.6],[425.5,63.7],[426.0,70.0]],"c":"muted","w":1.3},{"t":"line","p":[386,70,373.1,39.0],"c":"force2","w":2.6,"parte":"x"},{"t":"circle","p":[373.1,39.0,4.444444444444445],"c":"force2","parte":"x"},{"t":"line","p":[386,70,373.1,101.0],"c":"force","w":3.4,"parte":"s"},{"t":"circle","p":[373.1,101.0,4.6],"c":"force","parte":"s"},{"t":"poly","pts":[[378.3,51.5],[376.2,52.6],[374.2,53.8],[372.4,55.3],[370.8,57.0],[369.4,58.9],[368.2,60.9],[367.2,63.1],[366.6,65.3],[366.1,67.6],[366.0,70.0],[366.1,72.4],[366.6,74.7],[367.2,76.9],[368.2,79.1],[369.4,81.1],[370.8,83.0],[372.4,84.7],[374.2,86.2],[376.2,87.4],[378.3,88.5]],"c":"accent","w":2,"parte":"b"},{"t":"text","p":[386,20],"s":"qubit 0","size":14,"c":"muted"},{"t":"text","p":[386,134],"s":"+3/8","size":15.5,"c":"accent","parte":"b"}]}
---
$$\parte{x}{\mathrm{QFT}\ket x}\;\xrightarrow{\ \parte{b}{P\bigl(2\pi\tfrac{b\,2^k}{2^n}\bigr)}\ \text{on qubit }k\ }\;\parte{s}{\mathrm{QFT}\ket{x+b}}$$

[x] $\mathrm{QFT}\ket x$ : the hands of $5$: $\tfrac{5\cdot2^k}{16}$ of a turn
[b] $P(2\pi\tfrac{b2^k}{2^n})$ : how much we turn: $0$, $\tfrac12$, $\tfrac34$, $\tfrac38$ for $b=6$
[s] $\mathrm{QFT}\ket{x+b}$ : the hands of $11$
:::

::: legge Draper's adder
To add a known number $b$ to a register of $n$ qubits the $\mathrm{QFT}$, $n$ gates $P$ and the inverse $\mathrm{QFT}$ are enough, with no service qubits. If $b$ is in a second register, the gates $P$ become controlled by its qubits.
:::

**Finding a period that does not divide.** A rhythm of step $r$ in a register of $N$ places gives peaks near $k\tfrac Nr$. If $\tfrac Nr$ is fractional, the nearest whole place comes out with probability at least $\tfrac4{\pi^2}\cdot\tfrac1r$, about $\tfrac{0.405}r$. Adding over the $r$ peaks, more than four readings in ten are the best possible. The reading $y$ gives a fraction $\tfrac yN$ at most $\tfrac1{2N}$ away from $\tfrac kr$. To recognise $\tfrac kr$ among all the nearby fractions we need a register twice as long as the digits of $r$: with $N\ge r^2$ the fraction is only one.

**Finding a shift.** Two boxes $f$ and $g$ have the same values shifted: $g(x)=f(x+s)$. For certain functions $f$, flat in frequency, the shift appears as a phase on all the frequencies together, and a single question to $g$ reveals it. It is the mechanism of Bernstein and Vazirani with integers in place of strings of bits.

::: legge Limits of the reading
A reading after the transform gives a frequency $y$ with probability $|\hat a_y|^2$. The amplitudes $\hat a_y$, their phases and the complete list of frequencies stay in the state. To estimate a single probability with error $\varepsilon$ about $\tfrac1{\varepsilon^2}$ preparations are needed.
:::

::: approfondimento Hidden subgroups
Simon looks for a period among strings of bits, Shor among integers, and in both cases the order in which two shifts are added is irrelevant. The same problem can be posed for permutations, where the order matters. A fast solution would say whether two networks are the same one drawn differently. Decades of attempts have not found it, and the Fourier transform alone, in that case, has been shown to be insufficient. The border between easy and hard periods is one of the open themes of the subject.
:::

## The proofs {#dimostrazione}

**Adding with phases.** By the product form $\mathrm{QFT}\ket x$ has on qubit $k$ the hand $\tfrac{x2^k}{2^n}$. The gate $P\bigl(2\pi\tfrac{b2^k}{2^n}\bigr)$ takes it to $\tfrac{(x+b)2^k}{2^n}$. Doing this for every $k$ we obtain, qubit by qubit, $\mathrm{QFT}\ket{x+b}$; the extra whole turns change nothing, and this is counting modulo $N$. $\square$

**The height of a peak that falls between two places.** The beats are $m\approx\tfrac Nr$. For the place $y$ nearest to $k\tfrac Nr$ the difference is $\delta$, with $|\delta|\le\tfrac12$, and the hands to be added advance by $\tfrac{r\delta}N$ of a turn each, that is by $\tfrac\delta m$: in all they open like a fan over $\delta$ turns, half a turn at most. A sum of $m$ hands fanned over $\delta$ turns has length $\dfrac{\sin\pi\delta}{\sin(\pi\delta/m)}\ge m\,\dfrac{\sin\pi\delta}{\pi\delta}\ge\dfrac{2m}\pi$. The probability is the square, divided by $mN$: at least $\tfrac{4m}{\pi^2N}\approx\tfrac4{\pi^2r}$. $\square$

**Only one fraction.** Two different fractions with denominators at most $R$ are at least $\tfrac1{R^2}$ apart, because $\bigl|\tfrac ab-\tfrac cd\bigr|=\tfrac{|ad-bc|}{bd}\ge\tfrac1{bd}$. If $N\ge R^2$, in the interval of length $\tfrac1N$ around $\tfrac yN$ there is at most one. $\square$

## Worked examples {#esempi}

::: esempio Sum of five and six
Four qubits, $x=5$, $b=6$. Check the hand of qubit $1$ and that of qubit $0$.

**Qubit 1.** It starts from $\tfrac{10}{16}=\tfrac58$, turns by $\tfrac{12}{16}=\tfrac34$: $\tfrac{11}8$, that is $\tfrac38$. For $x+b=11$ it must be $\tfrac{22}{16}=1+\tfrac38$: right.

**Qubit 0.** $\tfrac5{16}+\tfrac6{16}=\tfrac{11}{16}$.

**The reading.** The carry of the column addition has become the whole turn that is thrown away.
:::

::: esempio Period not dividing the length
A rhythm of step $6$ in a register of $64$ places gives the reading $53$. What is the step, knowing that it is at most $8$?

**The fraction.** $\tfrac{53}{64}=0.828125$.

**The candidates.** With denominator at most $8$ the nearby fractions are $\tfrac45=0.8$, $\tfrac56\approx0.8333$, $\tfrac67\approx0.857$. Only $\tfrac56$ is less than $\tfrac1{128}\approx0.0078$ away: the distance is $0.0052$.

**The reading.** The step is $6$. $64=8^2$ is exactly the length that guarantees a single candidate.
:::

::: esempio Advantage for repeated additions
You want to add twenty known numbers, one after the other, to a register of $32$ qubits. How many gates, translating only once?

**The translation.** $\tfrac{32\cdot33}2=528$ gates to go and $528$ to come back.

**The additions.** $32$ rotations each: $640$. The angles can be added beforehand, on paper, and $32$ in all are left.

**The reading.** The gates are few, and they are rotations by arbitrary angles, which an error-corrected machine [pays dearly for](unit:universalita-e-compilazione-3). An adder with carries uses Toffoli gates and a few more qubits, and there it often wins.
:::

```qsharp Adding by turning hands
import Std.Math.*;
import Std.Convert.*;
import Std.Measurement.*;

/// The transform without swaps: qubit k ends with the hand x/2^(k+1). q[0] is the least significant bit.
operation Fourier(q : Qubit[]) : Unit is Adj {
    for k in Length(q) - 1..-1..0 {
        H(q[k]);
        for d in 1..k { Controlled R1([q[k - d]], (PI() / IntAsDouble(1 <<< d), q[k])); }
    }
}

operation Add(b : Int, q : Qubit[]) : Unit {
    within { Fourier(q); }
    apply {
        for k in 0..Length(q) - 1 { R1(2.0 * PI() * IntAsDouble(b) / IntAsDouble(2 <<< k), q[k]); }
    }
}

operation Sum(x : Int, b : Int, n : Int) : Int {
    use q = Qubit[n];
    for k in 0..n - 1 { if (x >>> k) % 2 == 1 { X(q[k]); } }
    Add(b, q);
    mutable read = 0;
    for k in 0..n - 1 { if MResetZ(q[k]) == One { set read += 1 <<< k; } }
    return read;
}

operation Main() : Unit {
    for (x, b) in [(5, 6), (12, 7), (9, -4)] {
        Message($"{x} + {b} in four qubits: {Sum(x, b, 4)}");
    }
    mutable right = 0;
    for x in 0..31 { for b in 0..31 { if Sum(x, b, 5) == (x + b) % 32 { set right += 1; } } }
    Message($"right sums on five qubits: {right} out of 1024");
}
>>> uscita
5 + 6 in four qubits: 11
12 + 7 in four qubits: 3
9 + -4 in four qubits: 5
right sums on five qubits: 1024 out of 1024
```

The construct `within … apply` translates, turns the hands and translates back. A negative number turns the other way, and subtraction comes for free.

## Common mistakes {#errori}

::: errore Omitted inverse transform
After the rotations the result is in the phases. Measuring at once gives random bits, each $0$ or $1$ evenly. The inverse transform is needed.
:::

::: errore Register too short for the period
With $N\approx r$ the peaks are about one place apart and blur together. We need $N\ge r^2$, that is twice the bits: it is the reason why in Shor's algorithm the control register is twice as long as the number to be factored.
:::

::: errore Transform understood as compression
A register of $30$ qubits has a billion transformed amplitudes, and one reading delivers $30$ bits. For images and sounds the whole list is needed, and the ordinary fast transform remains the right tool.
:::

## Exercises {#esercizi}

::: esercizio Unit increment [base]
By how much do the four hands turn to add $1$ on four qubits? And to subtract $1$?
>>> soluzione
**Adding.** Qubit $k$ turns by $\tfrac{2^k}{16}$: $\tfrac1{16},\tfrac18,\tfrac14,\tfrac12$ from qubit $0$ to qubit $3$, that is $\sqrt T$, $T$, $S$, $Z$.
---
**Subtracting.** The same angles the other way. For qubit $3$ half a turn is the same in both directions.
:::

::: esercizio Doubling with a constant [base]
On four qubits, which $b$ must be added to $x=6$ to have $12$? And to $x=11$ to have $22$? What is read in the second case?
>>> soluzione
**The numbers.** $b=6$ and $b=11$.
---
**The reading.** $22-16=6$. A fifth qubit is needed in order not to lose the final carry.
:::

::: esercizio Period from a reading in $256$ places [medio]
A register of $256$ places contains a rhythm of step at most $16$. The readings $98$ and $118$ come out. Which step explains both?
>>> soluzione
**The first.** $\tfrac{98}{256}\approx0.3828$. Within $\tfrac1{512}\approx0.002$ there is $\tfrac5{13}\approx0.3846$.
---
**The second.** $\tfrac{118}{256}\approx0.4609$. Within the same margin there is $\tfrac6{13}\approx0.4615$.
---
**The step.** $13$. The register has $16^2$ places, so each reading close to a peak points to a single fraction.
:::

::: esercizio Controlled addition [medio]
You want to add $b$ only if a qubit $c$ is $1$. Which gates must be controlled, and which can stay free?
>>> soluzione
**The rotations.** The $n$ gates $P$ must be controlled: if $c=0$ no hand turns.
---
**The transforms.** They can stay free. With $c=0$ the $\mathrm{QFT}$ and its inverse cancel, and the register is back as it was.
---
**The saving.** $n$ controlled gates instead of about $n^2$. It is the move that makes arithmetic inside Shor's algorithm feasible.
:::

::: esercizio Search for a hidden translation [avanzato]
A box, with the output in a suitable state, applies $\ket x\to e^{2\pi i\,sx/N}\ket x$, where $s$ is a hidden integer. Find $s$ with a single question, and prove that the answer is certain.
>>> soluzione
**The preparation.** $H$ on all the qubits: $\tfrac1{\sqrt N}\sum_x\ket x$.
---
**The question.** The state becomes $\tfrac1{\sqrt N}\sum_xe^{2\pi i\,sx/N}\ket x$, which is exactly $\mathrm{QFT}\ket s$.
---
**The reading.** The inverse $\mathrm{QFT}$ gives $\ket s$, with certainty. With $N=2$ it is Deutsch's algorithm; with the $H$ in place of the $\mathrm{QFT}$ it is that of Bernstein and Vazirani. $\square$
:::

## Did you get it? {#domande}

::: domanda Implicit handling of the carries
In the adder with phases no qubit holds the carries. Where do they end up?
( ) In a service qubit hidden in the transform. | The transform acts only on the qubits of the register.
( ) They are lost: the sum is approximate. | It is exact, modulo $N$.
(x) In the whole turns of the hands and in the inverse transform, which recomposes the digits. | An angle beyond one turn starts again.
:::

::: domanda Register size and maximum period
You look for a period that can be as large as a thousand. How many qubits do you give to the register to be transformed?
( ) A thousand, one for each possible value. | A register of a thousand qubits has $2^{1000}$ places: far more than needed.
(x) Twenty, because about $1000^2$ places are needed. | In this way a reading identifies a single fraction.
( ) Ten, because $2^{10}=1024$. | The peaks would be about one place apart.
:::

::: domanda Spectrum of a given signal
A colleague wants to use the $\mathrm{QFT}$ to compute the spectrum of a recording faster. What is the main objection?
( ) The $\mathrm{QFT}$ is less precise. | The precision is the same; what is missing is a way to read the result.
(x) Loading the samples into the state and reading all the frequencies costs more than the ordinary transform. | The circuit in the middle is fast, input and output are not.
( ) The $\mathrm{QFT}$ works only with integers. | It works on amplitudes, which are any numbers.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In frequency a shift is a row of rotations, one per qubit.
- In this way a known number is added without carries and without service qubits.
- A period at most $R$ is read with a register of at least $R^2$ places, even if it does not divide it.
- The whole spectrum stays in the state: we receive one frequency per reading.
:::

**Before this lesson**: [Circuit implementation](unit:trasformata-di-fourier-quantistica-3); [The Bernstein-Vazirani algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-3).

**After this lesson**: [The Hadamard test](unit:stima-di-fase-1).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, section 3.7; T. G. Draper, “Addition on a quantum computer”, 2000; W. van Dam, S. Hallgren, L. Ip, “Quantum algorithms for some hidden shift problems”, 2006.
