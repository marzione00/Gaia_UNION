---
unit: stima-di-fase-2
titolo: The phase estimation algorithm
sottotitolo: Each control qubit listens to a power of the gate, and the inverse transform writes the number
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Binary digits of a phase
With the [Hadamard test](unit:stima-di-fase-1) one more decimal digit costs a hundred times more runs. For ten binary digits tens of thousands would be needed, each with an uncertain answer. Can the phase be read as a number is read, all the digits together and only once?
:::

Yes, if the phase has a finite number of binary digits, and almost always even if it does not. We need one control qubit for each digit, the powers $U,U^2,U^4,\dots$ and the inverse Fourier transform. The procedure is called **phase estimation**, is due to Alexei Kitaev, and sits inside almost all quantum algorithms with a large advantage.

## The idea in words {#idea}

::: idea A map at many scales
To find an address you first use the map of the country, then that of the city, then that of the district. The first says little, without ambiguity. The last is precise, and without the others you would not know which city it is about. Together they pick out a doorway.
:::

The powers of $U$ are the scales. $U$ alone gives the hand $\varphi$, with all the digits and little resolution. $U^8$ gives the hand $8\varphi$, from which the first three digits have vanished as whole turns, and the following ones are seen eight times larger.

The analogy has two limits.

- With maps one starts from the large scale. Here we start from the other side: the most magnified hand contains a single digit, the last, and is read with certainty.
- A more detailed map costs as much as the other. A higher power costs twice the previous one.

## The guided experiment {#esperimento}

In the laboratory the phase has four binary digits, read from the last to the first. The grey hand is the raw one, after the power of the gate; the coloured one is the same after removing the digits already known.

::: previsione Order of reading of the digits
Why do we start from the least important digit?
( ) Because it costs fewer gates than the others.
( ) Out of habit: the order is irrelevant.
(x) Because with the highest power the hand contains that digit only, and is at $0$ or at $\tfrac12$.
( ) Because the other digits are obtained from it by calculation.
>>> esito
With eight gates the phase $0.c_1c_2c_3c_4$ becomes $c_1c_2c_3.c_4$, and the whole turns vanish: $0.c_4$ is left, which is $0$ or $\tfrac12$. An $H$ and a reading give the answer without uncertainty. The next digit requires knowing this one.
:::

::: laboratorio fase
{"vista":"cifre","cifre":4,"fase":0.6875,"passo":0,"seme":1}
---
With $\varphi=0.6875$ repeat the readings several times: does anything change? Then choose $\varphi=0.7$, which in base two has infinitely many digits: are the readings still always the same? Which digit goes wrong most often, and with what consequence on the others?
:::

When the phase has exactly four digits, all the corrected hands are at $0$ or at $\tfrac12$ and every reading is certain. In all the gate has acted $8+4+2+1=15$ times.

## The formalism {#formalismo}

We take $t$ control qubits, all in $\ket+$, and the target in the eigenstate $\ket u$. Control $k$ commands the power $U^{2^k}$, and its hand goes to $2^k\varphi$:

$$\frac{\ket0+e^{2\pi i\,2^k\varphi}\ket1}{\sqrt2}.$$

Expanding the product, the register of the controls is

$$\frac1{\sqrt{2^t}}\sum_{j=0}^{2^t-1}e^{2\pi i\,j\varphi}\ket j.$$

If $\varphi=\tfrac x{2^t}$ with $x$ an integer, this is exactly $\mathrm{QFT}\ket x$: they are the hands of the [product form](unit:trasformata-di-fourier-quantistica-2). The inverse transform takes it back to $\ket x$, and the reading gives the digits of $\varphi$.

::: legge Phase estimation
With $t$ control qubits, the powers $U^{2^k}$ for $k=0,\dots,t-1$ and the inverse $\mathrm{QFT}$, an eigenstate of phase $\varphi=0.c_1c_2\dots c_t$ in base two gives the reading $c_1c_2\dots c_t$ with certainty. The gate acts $2^t-1$ times, and the target stays $\ket u$.
:::

**A single control, used many times.** Since the inverse transform comes right before the reading, its controlled gates can be replaced by [ordinary decisions](unit:trasformata-di-fourier-quantistica-3). The target never changes, so the controls can come on stage one at a time: a digit is read, the qubit is reset, we move on to the next power. This is the **iterative** form of phase estimation.

::: lettura Four rounds for eleven sixteenths
{"w":446,"h":210,"items":[{"t":"circle","p":[58,78,38],"c":"body"},{"t":"poly","pts":[[96.0,78.0],[95.5,83.9],[94.1,89.7],[91.9,95.3],[88.7,100.3],[84.9,104.9],[80.3,108.7],[75.3,111.9],[69.7,114.1],[63.9,115.5],[58.0,116.0],[52.1,115.5],[46.3,114.1],[40.7,111.9],[35.7,108.7],[31.1,104.9],[27.3,100.3],[24.1,95.3],[21.9,89.7],[20.5,83.9],[20.0,78.0],[20.5,72.1],[21.9,66.3],[24.1,60.7],[27.3,55.7],[31.1,51.1],[35.7,47.3],[40.7,44.1],[46.3,41.9],[52.1,40.5],[58.0,40.0],[63.9,40.5],[69.7,41.9],[75.3,44.1],[80.3,47.3],[84.9,51.1],[88.7,55.7],[91.9,60.7],[94.1,66.3],[95.5,72.1],[96.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[58,78,45.8,107.5],"c":"muted","w":2,"parte":"g"},{"t":"circle","p":[45.8,107.5,4.222222222222222],"c":"muted","parte":"g"},{"t":"line","p":[58,78,26.1,78.0],"c":"force","w":4,"parte":"c"},{"t":"circle","p":[26.1,78.0,4.8],"c":"force","parte":"c"},{"t":"text","p":[58,26],"s":"one gate","size":14,"c":"muted"},{"t":"text","p":[58,152],"s":"1","size":24,"c":"force","parte":"c"},{"t":"circle","p":[166,78,38],"c":"body"},{"t":"poly","pts":[[204.0,78.0],[203.5,83.9],[202.1,89.7],[199.9,95.3],[196.7,100.3],[192.9,104.9],[188.3,108.7],[183.3,111.9],[177.7,114.1],[171.9,115.5],[166.0,116.0],[160.1,115.5],[154.3,114.1],[148.7,111.9],[143.7,108.7],[139.1,104.9],[135.3,100.3],[132.1,95.3],[129.9,89.7],[128.5,83.9],[128.0,78.0],[128.5,72.1],[129.9,66.3],[132.1,60.7],[135.3,55.7],[139.1,51.1],[143.7,47.3],[148.7,44.1],[154.3,41.9],[160.1,40.5],[166.0,40.0],[171.9,40.5],[177.7,41.9],[183.3,44.1],[188.3,47.3],[192.9,51.1],[196.7,55.7],[199.9,60.7],[202.1,66.3],[203.5,72.1],[204.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[166,78,143.4,55.4],"c":"muted","w":2,"parte":"g"},{"t":"circle","p":[143.4,55.4,4.222222222222222],"c":"muted","parte":"g"},{"t":"line","p":[166,78,197.9,78.0],"c":"force2","w":4,"parte":"c"},{"t":"circle","p":[197.9,78.0,4.8],"c":"force2","parte":"c"},{"t":"text","p":[166,26],"s":"2 gates","size":14,"c":"muted"},{"t":"text","p":[166,152],"s":"0","size":24,"c":"force2","parte":"c"},{"t":"circle","p":[274,78,38],"c":"body"},{"t":"poly","pts":[[312.0,78.0],[311.5,83.9],[310.1,89.7],[307.9,95.3],[304.7,100.3],[300.9,104.9],[296.3,108.7],[291.3,111.9],[285.7,114.1],[279.9,115.5],[274.0,116.0],[268.1,115.5],[262.3,114.1],[256.7,111.9],[251.7,108.7],[247.1,104.9],[243.3,100.3],[240.1,95.3],[237.9,89.7],[236.5,83.9],[236.0,78.0],[236.5,72.1],[237.9,66.3],[240.1,60.7],[243.3,55.7],[247.1,51.1],[251.7,47.3],[256.7,44.1],[262.3,41.9],[268.1,40.5],[274.0,40.0],[279.9,40.5],[285.7,41.9],[291.3,44.1],[296.3,47.3],[300.9,51.1],[304.7,55.7],[307.9,60.7],[310.1,66.3],[311.5,72.1],[312.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[274,78,274.0,109.9],"c":"muted","w":2,"parte":"g"},{"t":"circle","p":[274.0,109.9,4.222222222222222],"c":"muted","parte":"g"},{"t":"line","p":[274,78,242.1,78.0],"c":"force","w":4,"parte":"c"},{"t":"circle","p":[242.1,78.0,4.8],"c":"force","parte":"c"},{"t":"text","p":[274,26],"s":"4 gates","size":14,"c":"muted"},{"t":"text","p":[274,152],"s":"1","size":24,"c":"force","parte":"c"},{"t":"circle","p":[382,78,38],"c":"body"},{"t":"poly","pts":[[420.0,78.0],[419.5,83.9],[418.1,89.7],[415.9,95.3],[412.7,100.3],[408.9,104.9],[404.3,108.7],[399.3,111.9],[393.7,114.1],[387.9,115.5],[382.0,116.0],[376.1,115.5],[370.3,114.1],[364.7,111.9],[359.7,108.7],[355.1,104.9],[351.3,100.3],[348.1,95.3],[345.9,89.7],[344.5,83.9],[344.0,78.0],[344.5,72.1],[345.9,66.3],[348.1,60.7],[351.3,55.7],[355.1,51.1],[359.7,47.3],[364.7,44.1],[370.3,41.9],[376.1,40.5],[382.0,40.0],[387.9,40.5],[393.7,41.9],[399.3,44.1],[404.3,47.3],[408.9,51.1],[412.7,55.7],[415.9,60.7],[418.1,66.3],[419.5,72.1],[420.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[382,78,350.1,78.0],"c":"muted","w":2,"parte":"g"},{"t":"circle","p":[350.1,78.0,4.222222222222222],"c":"muted","parte":"g"},{"t":"line","p":[382,78,350.1,78.0],"c":"force","w":4,"parte":"c"},{"t":"circle","p":[350.1,78.0,4.8],"c":"force","parte":"c"},{"t":"text","p":[382,26],"s":"8 gates","size":14,"c":"muted"},{"t":"text","p":[382,152],"s":"1","size":24,"c":"force","parte":"c"},{"t":"text","p":[16,151],"s":"0.","size":24,"c":"ax"},{"t":"arrow","p":[392,178,48,178],"c":"accent","w":2.2,"parte":"o"},{"t":"text","p":[220,198],"s":"read from the right","size":14.5,"c":"accent","parte":"o"}]}
---
$$2^{j-1}\varphi\;\to\;\parte{g}{0.c_jc_{j+1}\dots c_t}\;\xrightarrow{\ \text{known digits removed}\ }\;\parte{c}{0.c_j}\;\xrightarrow{\ H\ }\;\ket{c_j}$$

[g] $0.c_jc_{j+1}\dots$ : the raw hand after $2^{j-1}$ gates
[c] $0.c_j$ : the corrected one: at $0$ if the digit is $0$, at half a turn if it is $1$
[o] $c_t,\dots,c_1$ : the order: first the last digit, with the highest power
:::

**The cost of the powers.** In the law the gate acts $2^t-1$ times: each extra digit doubles the work. For an arbitrary gate this is unavoidable. In some cases, however, $U^{2^k}$ is obtained **without** repeating $U$. If $U$ multiplies by $a$ modulo $N$, then $U^{2^k}$ multiplies by $a^{2^k}$, a number that an ordinary computer finds with $k$ squarings. The cost of each power is the same, and the work grows as $t$ instead of $2^t$. This is why Shor's algorithm is fast.

::: approfondimento Heisenberg limit
With $M$ uses of the gate the phase is known with an error of about $\tfrac1M$. It is the best possible, because two gates whose phases differ by $\delta$, used $M$ times in any order, lead to states at most $2\pi M\delta$ apart. It is a case of the relation between time and energy: to tell two nearby energies apart a long time is needed. The repeated Hadamard test reaches $\tfrac1{\sqrt M}$; phase estimation reaches the limit.
:::

## The proofs {#dimostrazione}

**The register of the controls.** We write $j=\sum_kj_k2^k$. In the branch $\ket j$ the powers with $j_k=1$ act, and in all $U^{\sum j_k2^k}=U^j$. On $\ket u$ this gives the factor $e^{2\pi i\,j\varphi}$, which is collected in front of $\ket j\ket u$. With $\varphi=\tfrac x{2^t}$ the sum is the definition of $\mathrm{QFT}\ket x$, and the inverse gives $\ket x$. $\square$

**One digit at a time.** Let $\varphi=0.c_1\dots c_t$. Multiplying by $2^{j-1}$ moves the point by $j-1$ places, and the whole part is a number of turns: $0.c_jc_{j+1}\dots c_t$ is left. The digits $c_{j+1},\dots,c_t$ have already been read, and are worth $\tfrac{c_{j+1}}4+\tfrac{c_{j+2}}8+\cdots$: a single rotation removes them. $\tfrac{c_j}2$ is left, and $H$ takes the hand at $0$ to $\ket0$, the one at half a turn to $\ket1$. $\square$

## Worked examples {#esempi}

::: esempio Iterative reading of $\tfrac{11}{16}$
$\varphi=\tfrac{11}{16}=0.1011_2$. Follow the four readings.

**Eight gates.** $8\varphi=5+\tfrac12$: hand at $\tfrac12$, digit $1$.

**Four gates.** $4\varphi=2+\tfrac34$. We remove $\tfrac14$: $\tfrac12$ is left, digit $1$.

**Two gates.** $2\varphi=1+\tfrac38$. We remove $\tfrac14+\tfrac18=\tfrac38$: $0$ is left, digit $0$.

**One gate.** $\varphi=\tfrac{11}{16}$. We remove $\tfrac04+\tfrac18+\tfrac1{16}=\tfrac3{16}$: $\tfrac12$ is left, digit $1$. The number is $0.1011_2$.
:::

::: esempio Discrimination between $S$ and $T$
A box contains $S$ or $T$. How many control qubits are needed to tell which, with a single run?

**The phases.** On the eigenstate $\ket1$: $\tfrac14=0.010_2$ and $\tfrac18=0.001_2$.

**The qubits.** Three digits are enough, with $7$ uses of the gate: we read $010$ or $001$.

**With less.** The last digit already tells the two cases apart: with $U^4$ the $S$ gives a whole turn, the $T$ half a turn. A single control and four uses.
:::

::: esempio Number of gates for twelve digits
You want twelve binary digits of a phase. How many gates $U$ are needed? How many would the repeated Hadamard test need, for the same error?

**The estimation.** $2^{12}-1=4095$.

**The test.** Error $\tfrac1{2^{12}}\approx0.00024$: $n=\bigl(\tfrac{4096}{2\pi}\bigr)^2\approx425\,000$ runs.

**The reading.** A hundred times fewer gates. In exchange the target must stay intact for all the $4095$, without losing its phase.
:::

```qsharp A single control, one digit at a time
import Std.Math.*;
import Std.Convert.*;
import Std.Measurement.*;

/// The gate to be measured: it turns |1> by “phase” turns.
operation U(phase : Double, q : Qubit) : Unit is Ctl {
    R1(2.0 * PI() * phase, q);
}

operation ReadDigits(phase : Double, t : Int) : Result[] {
    use (control, target) = (Qubit(), Qubit());
    X(target);                                   // the eigenstate
    mutable digits = [Zero, size = t];
    mutable known = 0.0;
    for j in t - 1..-1..0 {
        H(control);
        for _ in 1..2^j { Controlled U([control], (phase, target)); }
        set known /= 2.0;                             // the digits already read shift by one place
        R1(-2.0 * PI() * known, control);
        H(control);
        let c = MResetZ(control);
        set digits w/= j <- c;
        if c == One { set known += 0.5; }
    }
    Reset(target);
    return digits;
}

operation Main() : Unit {
    for x in [11, 6, 1] {
        let phase = IntAsDouble(x) / 16.0;
        Message($"phase {phase} -> {ReadDigits(phase, 4)}");
    }
}
>>> uscita
phase 0.6875 -> [One, Zero, One, One]
phase 0.375 -> [Zero, One, One, Zero]
phase 0.0625 -> [Zero, Zero, Zero, One]
```

The variable `known` holds the value of the digits already read. At each round it is halved, because those digits shift by one place after the point.

## Common mistakes {#errori}

::: errore Powers assigned to the wrong qubits
The control of weight $2^k$ must command $U^{2^k}$. With the order reversed the inverse transform receives the hands swapped, and the reading is not even the number backwards.
:::

::: errore Direct transform in place of the inverse
The controlled powers have already produced $\mathrm{QFT}\ket x$. The inverse is needed; with the direct one we read $2^t-x$, which is the phase $1-\varphi$.
:::

::: errore Qubits counted without the gates
Twenty digits ask for twenty controls, or a single one reused, and a million applications of $U$. The register is the cheap part.
:::

## Exercises {#esercizi}

::: esercizio Phase from a five-bit reading [base]
With five controls we read $10100$. What is $\varphi$? How many times has the gate acted?
>>> soluzione
**The phase.** $\tfrac{20}{32}=\tfrac58=0.625$.
---
**The gates.** $2^5-1=31$. The last two digits are zero: three controls were enough.
:::

::: esercizio State of the controls before the transform [base]
For $\varphi=\tfrac38$ and $t=3$ write the three hands of the controls. Which state is it, before the inverse transform?
>>> soluzione
**The hands.** Control $0$: $\tfrac38$. Control $1$: $\tfrac34$. Control $2$: $\tfrac{12}8$, that is $\tfrac12$.
---
**The state.** $\mathrm{QFT}\ket3$ on three qubits: we shall read $011$.
:::

::: esercizio Propagation of a wrong digit [medio]
$\varphi=0.1011_2$, read one digit at a time. The first round errs, and gives $0$ instead of $1$. Which corrected hand does the second round see? With what probability does it read $1$?
>>> soluzione
**The hand.** The raw one is $\tfrac34$. Believing the digit to be null we leave it as it is, and $\tfrac34$ remains.
---
**The probability.** $P(0)=\tfrac12\bigl(1+\cos270°\bigr)=\tfrac12$. The second digit becomes a coin toss.
---
**The reading.** An initial error propagates. In practice the first round is repeated several times, and the majority is taken.
:::

::: esercizio Cost of the powers of a gate [medio]
For $20$ digits compare the number of gates in two cases: $U$ is a circuit of $1000$ gates with no shortcuts; $U$ is a multiplication modulo $N$, and every power $U^{2^k}$ costs $1000$ gates.
>>> soluzione
**Without shortcuts.** $(2^{20}-1)\cdot1000\approx1.05\cdot10^9$.
---
**With the powers ready.** $20\cdot1000=20\,000$: fifty thousand times fewer.
---
**The reading.** Shor's enormous advantage lies here: being able to square a number before switching on the quantum machine.
:::

::: esercizio Lower bound on the number of applications [avanzato]
Two gates $U$ and $V$ have on $\ket u$ phases $\varphi$ and $\varphi+\delta$, and coincide elsewhere. Prove that a circuit that uses them $M$ times leads to states at most $2\pi M\delta$ apart. What follows for someone who wants to tell them apart?
>>> soluzione
**One use.** $U\ket\psi$ and $V\ket\psi$ differ only in the part along $\ket u$, multiplied by $e^{2\pi i\varphi}(1-e^{2\pi i\delta})$, which has modulus at most $2\pi\delta$.
---
**Many uses.** We replace one gate at a time: each replacement moves the final state by at most $2\pi\delta$, because the gates that follow preserve distances. In all $2\pi M\delta$.
---
**The consequence.** To tell them apart with good probability the distance must be of the order of $1$, so $M$ at least of the order of $\tfrac1\delta$. $\square$
:::

## Did you get it? {#domande}

::: domanda Function of the inverse transform
Before the inverse transform the phase is already in the register of the controls. Why do we apply it?
( ) To separate the controls from the target. | They are already separate, because $\ket u$ is an eigenstate.
( ) To amplify the phase. | The phase has already been multiplied by the powers.
(x) So that the hands become readable digits. | It takes $\mathrm{QFT}\ket x$ to $\ket x$.
:::

::: domanda Cost of one more control qubit
You add a control qubit. What changes in the number of applications of $U$, without shortcuts?
( ) It increases by one. | The new control commands $2^t$ applications.
(x) It doubles, roughly. | From $2^t-1$ to $2^{t+1}-1$.
( ) It stays the same, and the runs double. | There is a single run, and it becomes longer.
:::

::: domanda Reuse of a single control qubit
When can a single control qubit be used in place of $t$?
(x) When the machine can read a qubit halfway through the circuit and decide the next rotation. | The digits read replace the controls of the transform.
( ) When $U$ can be raised to a power for free. | It is a different matter, about the cost of the gates.
( ) Only when the phase has one digit. | It works for any number of digits.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Control $k$ commands $U^{2^k}$, and its hand shows $2^k\varphi$.
- If $\varphi=\tfrac x{2^t}$ the register is $\mathrm{QFT}\ket x$: the inverse transform and a reading give $x$.
- It can be done with a single control, from the last digit to the first.
- Without shortcuts $2^t-1$ gates are needed; when the powers are computed beforehand, $t$ are enough.
:::

**Before this lesson**: [The Hadamard test](unit:stima-di-fase-1); [Circuit implementation](unit:trasformata-di-fourier-quantistica-3).

**After this lesson**: [Precision of the estimate](unit:stima-di-fase-3).

**Further reading**: A. Y. Kitaev, “Quantum measurements and the Abelian stabilizer problem”, 1995; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, “Quantum algorithms revisited”, 1998; M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, section 5.2.
