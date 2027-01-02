---
unit: deutsch-jozsa-e-bernstein-vazirani-3
titolo: The Bernstein-Vazirani algorithm
sottotitolo: A secret read with one question, and why seen from another basis it is almost obvious
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Secret string and parity answers
A safe contains a secret number $a$ of $n$ bits. You can show it a number $x$, and it answers with a single bit: how many of the places that are on in $x$ are on in $a$ too, even or odd? How many questions are needed to know $a$?
:::

With an ordinary machine $n$ are needed. We switch on one place at a time, and each answer gives one bit of the secret. Fewer is impossible: each answer is a bit, and with $n-1$ bits of answers at most $2^{n-1}$ secrets can be told apart, half of the possible ones. And yet a quantum machine reads the whole of $a$ after a single question, with certainty.

The usual explanation speaks of all the $x$ questioned together. There is a second one, much simpler, that N. David Mermin has highlighted: seen from the right basis, the circuit copies the secret onto the input wires.

## The idea in words {#idea}

::: idea Switches wired backwards
In a corridor there are $n$ switches and a lamp. Some switches control it, others are fake. To find out which are the real ones you try them one at a time. Now imagine being able to reverse the direction of the wiring: the lamp controls the switches. You turn it on, and all the real ones click at the same instant.
:::

The box that computes the parity is made of CNOT gates, one for each bit of the secret that is on, all with the same target. Four $H$ gates [swap control and target](unit:porte-a-piu-qubit-2) of a CNOT: it is the $H$ that turn the wiring around.

The analogy has two limits.

- The wiring of a corridor has one direction only. A CNOT works both ways, depending on the basis from which we look.
- Opening the wall and seeing the wires would solve everything. Here the box stays closed: the reasoning about CNOT gates serves to understand, and the method works even if there is something else inside.

## The guided experiment {#esperimento}

The laboratory keeps a secret of four bits. On the left the ordinary questions are asked, choosing $x$ and looking at the answer: the list of secrets still possible gets shorter. Then we ask once with the quantum machine.

::: previsione Information in a binary answer
The possible secrets are $16$. With well-chosen ordinary questions, how many are left after three answers?
( ) None, with a little luck.
( ) One, if the $x$ are chosen well.
(x) Two, whatever the choice.
( ) It depends on the secret.
>>> esito
Each useful question divides the candidates into two equal groups: $16\to8\to4\to2$. A question already covered by the previous ones discards none. To get down to one, four questions are needed, whatever the secret.
:::

::: laboratorio oracolo
{"vista":"segreto","segreto":11,"domanda":1,"aperta":false,"rovescia":false}
---
Find the secret with the ordinary questions, choosing $x$ with several bits on: does it work just as well? Then open the box and turn the CNOTs around: on which wires does the target end up? Compare those wires with the secret.
:::

With the CNOT gates turned around the box stops “computing”. It starts from the output, which is $1$, and switches on one input for each bit of the secret. The copy happens in one pass.

## The formalism {#formalismo}

The function is $f(x)=a\cdot x$, the parity of the bits that $a$ and $x$ share, [defined in the previous lesson](unit:deutsch-jozsa-e-bernstein-vazirani-2).

**First explanation: the amplitudes.** After the $H$ gates and the box the signs are $(-1)^{a\cdot x}$. They are exactly those that $H^{\otimes n}$ produces starting from $\ket a$. Since every $H$ undoes itself, the last $H$ gates lead back to $\ket a$:

$$\ket{0\cdots0}\;\xrightarrow{H^{\otimes n}}\;\frac1{\sqrt{2^n}}\sum_x\ket x\;\xrightarrow{\;U_f\;}\;\frac1{\sqrt{2^n}}\sum_x(-1)^{a\cdot x}\ket x\;\xrightarrow{H^{\otimes n}}\;\ket a.$$

**Second explanation: the CNOT gates.** The box can be built with one CNOT from qubit $k$ to the output for every place $k$ where $a_k=1$. The whole circuit puts an $H$ on every wire before and after.

::: lettura The wiring turns around
{"w":446,"h":200,"items":[{"t":"line","p":[34,34,224,34],"c":"muted","w":1.8},{"t":"text","p":[20,39],"s":"4","size":14.5,"c":"muted"},{"t":"line","p":[292,34,408,34],"c":"muted","w":1.8},{"t":"line","p":[34,70,224,70],"c":"muted","w":1.8},{"t":"text","p":[20,75],"s":"3","size":14.5,"c":"muted"},{"t":"line","p":[292,70,408,70],"c":"muted","w":1.8},{"t":"line","p":[34,106,224,106],"c":"muted","w":1.8},{"t":"text","p":[20,111],"s":"2","size":14.5,"c":"muted"},{"t":"line","p":[292,106,408,106],"c":"muted","w":1.8},{"t":"line","p":[34,142,224,142],"c":"muted","w":1.8},{"t":"text","p":[20,147],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[292,142,408,142],"c":"muted","w":1.8},{"t":"line","p":[34,178,224,178],"c":"muted","w":1.8},{"t":"text","p":[20,183],"s":"0","size":14.5,"c":"muted"},{"t":"line","p":[292,178,408,178],"c":"muted","w":1.8},{"t":"rect","p":[41.0,18,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,18,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[58,40],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[41.0,54,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,54,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[58,76],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[41.0,90,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,90,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[58,112],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[41.0,126,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,126,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[58,148],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[183.0,18,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,18,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,40],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[183.0,54,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,54,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,76],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[183.0,90,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,90,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,112],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[183.0,126,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,126,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,148],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[41.0,162,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,162,34,32],"c":"muted","r":5,"vuoto":true},{"t":"text","p":[58,184],"s":"−","size":16,"c":"ax","i":false},{"t":"line","p":[98,34,98,189],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[98,34,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[109.0,178.0],[108.8,180.1],[108.2,182.2],[107.1,184.1],[105.8,185.8],[104.1,187.1],[102.2,188.2],[100.1,188.8],[98.0,189.0],[95.9,188.8],[93.8,188.2],[91.9,187.1],[90.2,185.8],[88.9,184.1],[87.8,182.2],[87.2,180.1],[87.0,178.0],[87.2,175.9],[87.8,173.8],[88.9,171.9],[90.2,170.2],[91.9,168.9],[93.8,167.8],[95.9,167.2],[98.0,167.0],[100.1,167.2],[102.2,167.8],[104.1,168.9],[105.8,170.2],[107.1,171.9],[108.2,173.8],[108.8,175.9],[109.0,178.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[87,178,109,178],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[316,178,316,23],"c":"force","w":2.2,"parte":"r"},{"t":"circle","p":[316,178,5],"c":"force","parte":"r"},{"t":"poly","pts":[[327.0,34.0],[326.8,36.1],[326.2,38.2],[325.1,40.1],[323.8,41.8],[322.1,43.1],[320.2,44.2],[318.1,44.8],[316.0,45.0],[313.9,44.8],[311.8,44.2],[309.9,43.1],[308.2,41.8],[306.9,40.1],[305.8,38.2],[305.2,36.1],[305.0,34.0],[305.2,31.9],[305.8,29.8],[306.9,27.9],[308.2,26.2],[309.9,24.9],[311.8,23.8],[313.9,23.2],[316.0,23.0],[318.1,23.2],[320.2,23.8],[322.1,24.9],[323.8,26.2],[325.1,27.9],[326.2,29.8],[326.8,31.9],[327.0,34.0]],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[305,34,327,34],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[130,106,130,189],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[130,106,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[141.0,178.0],[140.8,180.1],[140.2,182.2],[139.1,184.1],[137.8,185.8],[136.1,187.1],[134.2,188.2],[132.1,188.8],[130.0,189.0],[127.9,188.8],[125.8,188.2],[123.9,187.1],[122.2,185.8],[120.9,184.1],[119.8,182.2],[119.2,180.1],[119.0,178.0],[119.2,175.9],[119.8,173.8],[120.9,171.9],[122.2,170.2],[123.9,168.9],[125.8,167.8],[127.9,167.2],[130.0,167.0],[132.1,167.2],[134.2,167.8],[136.1,168.9],[137.8,170.2],[139.1,171.9],[140.2,173.8],[140.8,175.9],[141.0,178.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[119,178,141,178],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[346,178,346,95],"c":"force","w":2.2,"parte":"r"},{"t":"circle","p":[346,178,5],"c":"force","parte":"r"},{"t":"poly","pts":[[357.0,106.0],[356.8,108.1],[356.2,110.2],[355.1,112.1],[353.8,113.8],[352.1,115.1],[350.2,116.2],[348.1,116.8],[346.0,117.0],[343.9,116.8],[341.8,116.2],[339.9,115.1],[338.2,113.8],[336.9,112.1],[335.8,110.2],[335.2,108.1],[335.0,106.0],[335.2,103.9],[335.8,101.8],[336.9,99.9],[338.2,98.2],[339.9,96.9],[341.8,95.8],[343.9,95.2],[346.0,95.0],[348.1,95.2],[350.2,95.8],[352.1,96.9],[353.8,98.2],[355.1,99.9],[356.2,101.8],[356.8,103.9],[357.0,106.0]],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[335,106,357,106],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[162,142,162,189],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[162,142,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[173.0,178.0],[172.8,180.1],[172.2,182.2],[171.1,184.1],[169.8,185.8],[168.1,187.1],[166.2,188.2],[164.1,188.8],[162.0,189.0],[159.9,188.8],[157.8,188.2],[155.9,187.1],[154.2,185.8],[152.9,184.1],[151.8,182.2],[151.2,180.1],[151.0,178.0],[151.2,175.9],[151.8,173.8],[152.9,171.9],[154.2,170.2],[155.9,168.9],[157.8,167.8],[159.9,167.2],[162.0,167.0],[164.1,167.2],[166.2,167.8],[168.1,168.9],[169.8,170.2],[171.1,171.9],[172.2,173.8],[172.8,175.9],[173.0,178.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[151,178,173,178],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[376,178,376,131],"c":"force","w":2.2,"parte":"r"},{"t":"circle","p":[376,178,5],"c":"force","parte":"r"},{"t":"poly","pts":[[387.0,142.0],[386.8,144.1],[386.2,146.2],[385.1,148.1],[383.8,149.8],[382.1,151.1],[380.2,152.2],[378.1,152.8],[376.0,153.0],[373.9,152.8],[371.8,152.2],[369.9,151.1],[368.2,149.8],[366.9,148.1],[365.8,146.2],[365.2,144.1],[365.0,142.0],[365.2,139.9],[365.8,137.8],[366.9,135.9],[368.2,134.2],[369.9,132.9],[371.8,131.8],[373.9,131.2],[376.0,131.0],[378.1,131.2],[380.2,131.8],[382.1,132.9],[383.8,134.2],[385.1,135.9],[386.2,137.8],[386.8,139.9],[387.0,142.0]],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[365,142,387,142],"c":"force","w":2.2,"parte":"r"},{"t":"text","p":[256,114],"s":"=","size":24,"c":"ax"},{"t":"text","p":[426,40],"s":"1","size":19,"c":"force","parte":"r"},{"t":"text","p":[426,76],"s":"0","size":19,"c":"force","parte":"r"},{"t":"text","p":[426,112],"s":"1","size":19,"c":"force","parte":"r"},{"t":"text","p":[426,148],"s":"1","size":19,"c":"force","parte":"r"},{"t":"text","p":[426,183],"s":"a","size":17,"c":"force","i":true,"parte":"r"}]}
---
$$\parte{h}{H^{\otimes(n+1)}}\;\parte{c}{\Bigl(\prod_{k:\,a_k=1}\mathrm{CNOT}_{k,\,u}\Bigr)}\;\parte{h}{H^{\otimes(n+1)}}=\parte{r}{\prod_{k:\,a_k=1}\mathrm{CNOT}_{u,\,k}}$$

[h] $H^{\otimes(n+1)}$ : one $H$ for every wire, output included
[c] $\mathrm{CNOT}_{k,\,u}$ : qubit $k$ controls, the output $u$ receives
[r] $\mathrm{CNOT}_{u,\,k}$ : the output controls: if it is $1$, the wires $k$ with $a_k=1$ switch on
:::

::: legge Bernstein-Vazirani algorithm
If $f(x)=a\cdot x$, the circuit $H^{\otimes n}$, $U_f$ with the output in $\ket-$, $H^{\otimes n}$ gives $a$ with certainty, with a single question. An ordinary machine must ask $n$.
:::

The two explanations speak of the same circuit. The first suggests $2^n$ simultaneous computations, the second $n$ switches that click. Neither is truer; the second has the merit of recalling that the gate was linear and simple from the start.

**An extra constant.** If $f(x)=a\cdot x\oplus b$, the bit $b$ adds a common sign. The reading is still $a$, and $b$ stays unknown. With one ordinary question at $x=0$ we find that too.

::: approfondimento Parity with noisy answers
If the safe errs now and then, the ordinary problem becomes very hard: rebuilding $a$ from parities of random questions, some of them false, is the basis of ciphers designed to resist quantum machines too. Whoever can question the box in superposition, on the other hand, still manages with few questions, because the errors leave a large amplitude on $\ket a$ anyway. The difference lies in the **mode of access**: a collection of answers already written on paper cannot be questioned in superposition.
:::

## The proofs {#dimostrazione}

**The secret from the amplitudes.** The final amplitude of $\ket y$ is $2^{-n}\sum_x(-1)^{a\cdot x}(-1)^{x\cdot y}=2^{-n}\sum_x(-1)^{x\cdot(a\oplus y)}$. If $y=a$ the exponent is always $0$ and the average is $1$. If $y\neq a$ there is a place $k$ where $a\oplus y$ has a $1$. The $x$ divide into pairs that differ only in that place, and each pair has opposite signs: the sum is $0$. $\square$

**The secret from the CNOT gates.** Between two consecutive CNOT gates we can insert two $H$ on every wire, which cancel. Each CNOT is thus enclosed by four $H$ and is reversed. The wires a CNOT does not touch have pairs of $H$ that vanish. In the end $\mathrm{CNOT}_{u,k}$ is left for the places of $a$ that are on. The output had started from $\ket1$, and so each of them clicks: the inputs go from $\ket{0\cdots0}$ to $\ket a$. $\square$

**The ordinary limit.** A method that asks $k$ questions and then answers depends only on the $k$ answers. The sequences of $k$ bits are $2^k$, so the secrets the method can declare are at most $2^k$. To have $2^n$ of them we need $k\ge n$. With random choices and a secret chosen at random, $k$ questions guess with probability at most $2^{k-n}$. $\square$

## Worked examples {#esempi}

::: esempio Execution on three bits
The secret is $a=110$. Write the signs after the box and check the amplitudes of $\ket{110}$ and $\ket{100}$.

**The signs.** $a\cdot x=x_2\oplus x_1$: minus for $010,011,100,101$, plus for $000,001,110,111$.

**Towards $110$.** The signs added by the last $H$ are the same: every product is $+1$, and the average is $1$.

**Towards $100$.** The last $H$ change the sign of the $x$ with $x_2=1$. The products are $+,+,-,-,+,+,-,-$: average $0$.
:::

::: esempio Classical reconstruction of the string
For a secret of three bits you have the answers $f(110)=1$, $f(011)=1$, $f(111)=0$. What is $a$?

**The equations.** $a_2\oplus a_1=1$, $a_1\oplus a_0=1$, $a_2\oplus a_1\oplus a_0=0$.

**The solution.** From the first and the third $a_0=1$; from the second $a_1=0$; from the first $a_2=1$. The secret is $101$.

**The reading.** What matters is that the questions are independent, that is that none is the sum without carry of the others. It is the usual [linear system](unit:sistemi-lineari-3), with only two digits.
:::

::: esempio Circuit size for $100$ bits
A secret of $100$ bits has $50$ places on. How many gates does the quantum circuit have? And how many are needed, in all, by someone asking ordinary questions with the same box?

**Quantum.** $101$ gates $H$ before, $100$ after, one $X$, $50$ CNOT: $252$ gates.

**Ordinary.** A hundred runs of the box: $5000$ CNOT, plus the $X$ that prepare the inputs.

**The reading.** The gain is a factor $n$ in the number of questions. It is real and stays modest: an ordinary computer does five thousand operations in a few millionths of a second.
:::

```qsharp The secret, read once
import Std.Measurement.*;

operation Box(secret : Result[], inputs : Qubit[], output : Qubit) : Unit {
    for k in 0..Length(secret) - 1 {
        if secret[k] == One { CNOT(inputs[k], output); }
    }
}

operation Read(secret : Result[]) : Result[] {
    use inputs = Qubit[Length(secret)];
    use output = Qubit();
    X(output);
    H(output);
    for q in inputs { H(q); }
    Box(secret, inputs, output);     // a single question
    for q in inputs { H(q); }
    Reset(output);
    return MResetEachZ(inputs);
}

operation Main() : Unit {
    let secrets = [[One, Zero, One, One], [Zero, Zero, Zero, One], [One, One, One, One, Zero, One, Zero, One]];
    for s in secrets {
        let read = Read(s);
        Message($"read {read}  right: {read == s}");
    }
}
>>> uscita
read [One, Zero, One, One]  right: true
read [Zero, Zero, Zero, One]  right: true
read [One, One, One, One, Zero, One, Zero, One]  right: true
```

The box receives the secret and the other steps do not: the program `Read` finds it again with one call, for four bits and for eight.

## Common mistakes {#errori}

::: errore Hadamard gates omitted on the output
With the output in $\ket1$ the box entangles inputs and output. After the last $H$ we read $a$ half of the time, and $0\cdots0$ the other half. The program seems to fail intermittently, and the cause is a missing gate.
:::

::: errore Application to non-linear functions
The reading is a secret only if $f$ is a parity. For a different function various strings come out, with the probabilities of the Walsh transform, and none is “the” answer.
:::

::: errore Order of the bits in the reading
Qubit $0$ carries the least significant bit. Qiskit's counts write it on the right, Q# lists put it first. With a palindromic secret such as $1001$ the error goes unnoticed: it is wise to try with an asymmetric one.
:::

## Exercises {#esercizi}

::: esercizio Computation of parities [base]
The secret is $a=1011$. What is $f$ for $x=1111$, $x=0110$, $x=1010$?
>>> soluzione
**The shared places.** $1111$: three, so $1$. $0110$: only one, so $1$. $1010$: two, so $0$.
---
**A check.** $1111\oplus0110=1001$, and $f(1001)=1\oplus1=0$: the shared places are in fact two.
:::

::: esercizio Circuit of the parity oracle [base]
Which CNOT gates make up the box of $a=10010$, with the output on qubit $u$? And the box of $f(x)=a\cdot x\oplus1$?
>>> soluzione
**The parity.** The bits that are on are in positions $4$ and $1$: $\mathrm{CNOT}_{4,u}$ and $\mathrm{CNOT}_{1,u}$, in any order.
---
**With the constant.** We add an $X$ on the output. On $\ket-$ it only produces a common sign, and the reading is still $10010$.
:::

::: esercizio Discrimination between two strings [medio]
You know that the six-bit secret is either $a=110100$ or $b=011100$. How many ordinary questions suffice? Which $x$ are suitable?
>>> soluzione
**The difference.** $a\oplus b=101000$. The two answers differ if $x\cdot(a\oplus b)=1$.
---
**The suitable $x$.** They must have exactly one of the places $5$ and $3$ on: for example $x=100000$. They are half of all the $x$, that is $32$.
---
**The count.** One question is enough. The limit of $n$ questions holds when all the $2^n$ secrets are possible.
:::

::: esercizio Oracle inactive with a given probability [medio]
With probability $q=0.3$ the box does not act at all. What do we read in that case? How many runs are needed, for a nonzero secret, for the probability of never having read it to fall below $1\%$?
>>> soluzione
**If it sleeps.** The $H$ cancel and we read $0\cdots0$.
---
**How many.** The secret is missing in all with probability $0.3^k$. $0.3^3=0.027$ and $0.3^4=0.0081$: four are enough.
---
**The rule.** As soon as a nonzero string comes out, that is the secret. If only zeros come out, either the secret is zero or the box has slept every time.
:::

::: esercizio Reconstruction from random queries [avanzato]
An ordinary method asks $k$ questions about a secret of $n$ bits chosen at random and then declares a string. Prove that it guesses with probability at most $2^{k-n}$. What is it for $n=8$ and $k=7$?
>>> soluzione
**A fixed strategy.** Each sequence of answers leads to one declaration. The sequences are at most $2^k$, and so at most $2^k$ secrets are declared correctly.
---
**The probability.** The secrets are $2^n$ and equally likely: we guess with probability at most $2^k/2^n$. A strategy that tosses coins is an average of fixed strategies, and an average does not exceed the maximum.
---
**The case.** $2^{-1}=\tfrac12$: one bit is missing, and it is drawn by lot. $\square$
:::

## Did you get it? {#domande}

::: domanda Role of the Hadamard gates
In the explanation with the CNOT gates, what do the $H$ gates do?
(x) They swap the roles of control and target in every CNOT. | The output, which is $1$, switches on the right wires.
( ) They correct the errors of the box. | A box that errs gives wrong readings.
( ) They try all the possible secrets. | The secrets are in the box, and the inputs are other numbers.
:::

::: domanda Effect of an additive constant
For $f(x)=a\cdot x\oplus1$ the algorithm gives the reading $a$. Where does the $1$ end up?
( ) In an error, which shows up half of the time. | The reading is $a$ every time.
( ) On the output qubit, which can be read. | The output is in $\ket-$ in any case.
(x) In a minus sign in front of the whole state. | A common phase is invisible.
:::

::: domanda Comparison of received bits and queries
An ordinary answer carries one bit. How can a single run of the box reveal $n$?
( ) The machine secretly runs the box $n$ times. | It runs it only once.
(x) The box acts on $n+1$ qubits, and the sign that comes back to the inputs involves many together. | The $n$ inputs are read, instead of the single output bit.
( ) It reads the $2^n$ answers and then solves the system. | The single answers stay unreadable.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The box answers $a\cdot x$; one question in superposition returns the whole of $a$.
- The signs $(-1)^{a\cdot x}$ are those of $H^{\otimes n}\ket a$, and more $H$ lead back to $\ket a$.
- With the $H$ around them the CNOT gates are reversed: the output copies the secret onto the inputs.
- The gain is from $n$ questions to one, and it is exact.
:::

**Before this lesson**: [The Deutsch-Jozsa algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-2); [Phase kickback](unit:porte-a-piu-qubit-2).

**After this lesson**: [Simon's algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-4).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, section 2.4; E. Bernstein, U. Vazirani, “Quantum complexity theory”, 1997; A. W. Cross, G. Smith, J. A. Smolin, “Quantum learning robust against noise”, 2015.
