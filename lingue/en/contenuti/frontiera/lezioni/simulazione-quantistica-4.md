---
unit: simulazione-quantistica-4
titolo: Analogue and digital simulators
sottotitolo: Imitating nature with another nature, or rebuilding it gate by gate, and who checks the result
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Verification of a quantum simulation
A quantum machine announces the magnetisation of a hundred spins after a certain time. The exact calculation is beyond the reach of any computer: that is precisely why that machine was used. How does one know whether the number is right? And who guarantees that an ordinary computer with a better idea would fail?
:::

These two questions have accompanied quantum simulation ever since it began to work. The history of recent years shows that the second is the more treacherous.

## The idea in words {#idea}

::: idea Physical model and numerical model
To study how a harbour withstands waves one can build a scale model in a tank and stir the water: real water does the calculation by itself, at once, but it can only do waves. Or one can write a program that divides the sea into many little cubes and updates each in small steps: much power is needed, and the same program will simulate a fire tomorrow.
:::

The tank is the **analogue** simulator: atoms arranged so that their energy resembles that of the system to be studied. The program is the **digital** simulator: a gate machine that carries out the [Trotter formula](unit:simulazione-quantistica-2).

The analogy has two limits.

- The scale model is compared with the real harbour. A quantum simulator often studies systems in which that measurement is impossible, and must be checked in other ways.
- An ordinary program gives the same number every time. Both quantum machines give random readings, and the answer is a [mean with its uncertainty](unit:programmazione-in-qiskit-e-q-3).

## The guided experiment {#esperimento}

In the laboratory two costs are compared for a chain of spins: the memory of whoever writes all the amplitudes, and the two-qubit gates of whoever uses the second-order formula. The dashed line marks ten petabytes, about what the largest computers have.

::: previsione Growth of memory and gates
From forty to fifty spins the memory grows $1024$ times. And the gates?
( ) They too, $1024$ times.
( ) Ten times.
(x) About $1.4$ times.
( ) They stay the same.
>>> esito
The bonds increase by a quarter, and slightly more steps are needed to keep the error fixed. The gates grow like $n^{3/2}$: $(50/40)^{3/2}\approx1.4$. This difference, between a doubling per spin and a power, is the reason for the whole field.
:::

::: laboratorio catene
{"vista":"costi","qubit":40,"tempo":10,"errore":0.01,"guasto":0.001,"scelte":[{"nome":"a machine of today","qubit":40,"tempo":10,"errore":0.01,"guasto":0.001},{"nome":"corrected qubits","qubit":60,"tempo":10,"errore":0.01,"guasto":1e-08},{"nome":"short time","qubit":50,"tempo":1,"errore":0.1,"guasto":0.001}]}
---
Find the number of spins at which the memory crosses the line. With an error of one in a thousand per gate, how many runs end without faults? Lower the error until they become more than half: what value have you reached? Which machines can do it?
:::

The memory becomes insufficient around fifty spins. There the circuit has about three hundred thousand gates, and an error of a few millionths is needed. Today's machines err once in a thousand: the gap between the two numbers is filled with [error correction](unit:correzione-degli-errori-4), or by settling for short times and larger errors.

## The formalism {#formalismo}

::: definizione Analogue simulator and digital simulator
An **analogue simulator** is a quantum system whose Hamiltonian is tuned until it resembles the wanted one: then it is left to evolve. A **digital simulator** is a quantum computer that approximates $e^{-iHt}$ with a sequence of gates.
:::

::: lettura Analogue simulation and digital simulation
{"w":436,"h":194,"items":[{"t":"text","p":[104,24],"s":"analogue","size":16,"c":"force","parte":"a"},{"t":"text","p":[328,24],"s":"digital","size":16,"c":"accent","parte":"d"},{"t":"line","p":[214,34,214,186],"c":"muted","w":1.2,"dash":"4 5"},{"t":"line","p":[47,58,73,58],"c":"force","w":2,"parte":"a"},{"t":"line","p":[38,67,38,89],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[38,58,8],"c":"force","parte":"a"},{"t":"line","p":[91,58,117,58],"c":"force","w":2,"parte":"a"},{"t":"line","p":[82,67,82,89],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[82,58,8],"c":"force","parte":"a"},{"t":"line","p":[135,58,161,58],"c":"force","w":2,"parte":"a"},{"t":"line","p":[126,67,126,89],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[126,58,8],"c":"force","parte":"a"},{"t":"line","p":[170,67,170,89],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[170,58,8],"c":"force","parte":"a"},{"t":"line","p":[47,98,73,98],"c":"force","w":2,"parte":"a"},{"t":"line","p":[38,107,38,129],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[38,98,8],"c":"force","parte":"a"},{"t":"line","p":[91,98,117,98],"c":"force","w":2,"parte":"a"},{"t":"line","p":[82,107,82,129],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[82,98,8],"c":"force","parte":"a"},{"t":"line","p":[135,98,161,98],"c":"force","w":2,"parte":"a"},{"t":"line","p":[126,107,126,129],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[126,98,8],"c":"force","parte":"a"},{"t":"line","p":[170,107,170,129],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[170,98,8],"c":"force","parte":"a"},{"t":"line","p":[47,138,73,138],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[38,138,8],"c":"force","parte":"a"},{"t":"line","p":[91,138,117,138],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[82,138,8],"c":"force","parte":"a"},{"t":"line","p":[135,138,161,138],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[126,138,8],"c":"force","parte":"a"},{"t":"circle","p":[170,138,8],"c":"force","parte":"a"},{"t":"line","p":[240,58,420,58],"c":"muted","w":1.8},{"t":"line","p":[240,98,420,98],"c":"muted","w":1.8},{"t":"line","p":[240,138,420,138],"c":"muted","w":1.8},{"t":"line","p":[264,58,264,109],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[264,58,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[275.0,98.0],[274.8,100.1],[274.2,102.2],[273.1,104.1],[271.8,105.8],[270.1,107.1],[268.2,108.2],[266.1,108.8],[264.0,109.0],[261.9,108.8],[259.8,108.2],[257.9,107.1],[256.2,105.8],[254.9,104.1],[253.8,102.2],[253.2,100.1],[253.0,98.0],[253.2,95.9],[253.8,93.8],[254.9,91.9],[256.2,90.2],[257.9,88.9],[259.8,87.8],[261.9,87.2],[264.0,87.0],[266.1,87.2],[268.2,87.8],[270.1,88.9],[271.8,90.2],[273.1,91.9],[274.2,93.8],[274.8,95.9],[275.0,98.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[253,98,275,98],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[298,98,298,149],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[298,98,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[309.0,138.0],[308.8,140.1],[308.2,142.2],[307.1,144.1],[305.8,145.8],[304.1,147.1],[302.2,148.2],[300.1,148.8],[298.0,149.0],[295.9,148.8],[293.8,148.2],[291.9,147.1],[290.2,145.8],[288.9,144.1],[287.8,142.2],[287.2,140.1],[287.0,138.0],[287.2,135.9],[287.8,133.8],[288.9,131.9],[290.2,130.2],[291.9,128.9],[293.8,127.8],[295.9,127.2],[298.0,127.0],[300.1,127.2],[302.2,127.8],[304.1,128.9],[305.8,130.2],[307.1,131.9],[308.2,133.8],[308.8,135.9],[309.0,138.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[287,138,309,138],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[346,58,346,109],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[346,58,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[357.0,98.0],[356.8,100.1],[356.2,102.2],[355.1,104.1],[353.8,105.8],[352.1,107.1],[350.2,108.2],[348.1,108.8],[346.0,109.0],[343.9,108.8],[341.8,108.2],[339.9,107.1],[338.2,105.8],[336.9,104.1],[335.8,102.2],[335.2,100.1],[335.0,98.0],[335.2,95.9],[335.8,93.8],[336.9,91.9],[338.2,90.2],[339.9,88.9],[341.8,87.8],[343.9,87.2],[346.0,87.0],[348.1,87.2],[350.2,87.8],[352.1,88.9],[353.8,90.2],[355.1,91.9],[356.2,93.8],[356.8,95.9],[357.0,98.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[335,98,357,98],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[380,98,380,149],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[380,98,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[391.0,138.0],[390.8,140.1],[390.2,142.2],[389.1,144.1],[387.8,145.8],[386.1,147.1],[384.2,148.2],[382.1,148.8],[380.0,149.0],[377.9,148.8],[375.8,148.2],[373.9,147.1],[372.2,145.8],[370.9,144.1],[369.8,142.2],[369.2,140.1],[369.0,138.0],[369.2,135.9],[369.8,133.8],[370.9,131.9],[372.2,130.2],[373.9,128.9],[375.8,127.8],[377.9,127.2],[380.0,127.0],[382.1,127.2],[384.2,127.8],[386.1,128.9],[387.8,130.2],[389.1,131.9],[390.2,133.8],[390.8,135.9],[391.0,138.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[369,138,391,138],"c":"accent","w":2.2,"parte":"d"},{"t":"rect","p":[315,51,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[315,91,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[315,131,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[399,51,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[399,91,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[399,131,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"text","p":[104,180],"s":"the system imitates","size":14,"c":"muted"},{"t":"text","p":[328,180],"s":"the gates rebuild","size":14,"c":"muted"}]}
---
$$\parte{a}{H_{\text{atoms}}\approx H}\qquad\qquad\parte{d}{\textstyle\prod_j e^{-iH_j\delta}\approx e^{-iH\delta}}$$

[a] $H_{\text{atoms}}\approx H$ : the energy of a real system is tuned until it resembles $H$, and time flows by itself
[d] $\textstyle\prod_j e^{-iH_j\delta}\approx e^{-iH\delta}$ : a stretch of time is approximated with a product of gates, and repeated
:::

| | analogue | digital |
|---|---|---|
| what is tuned | distances, lasers, fields | a list of gates |
| which systems | those that resemble it | any |
| formula error | none | falls with the steps |
| error correction | no general method | possible |
| sizes reached | hundreds or thousands of atoms | about a hundred qubits |

**An example of analogue.** Neutral atoms excited to Rydberg states repel each other with an energy $\tfrac{C_6}{R^6}$, as in the lesson on [platforms](unit:piattaforme-fisiche-3). Arranged on a square and lit by a laser they obey a formula almost identical to Ising's: the repulsion acts as the bond, the laser as the transverse field. In $2021$ a group at Harvard studied $256$ atoms in this way and mapped their phases.

::: legge Costs of a simulation compared
For an Ising chain with $n$ spins, $J=h=1$, time $t$ and error $\varepsilon$: writing the state requires $16\cdot2^n$ bytes. The second-order Trotter formula requires at most about $2\sqrt2\,\dfrac{(nt)^{3/2}}{\sqrt\varepsilon}$ CNOTs, if $n$ is large.
:::

**The other half of the comparison.** Writing all the amplitudes is the most naive way. If the spins are little entangled far fewer numbers are enough: **tensor networks** keep only the [entanglement](unit:matrici-densita-e-canali-2) that is there. In a chain entanglement grows with time, and their cost becomes exponential in the **time** instead of in the number of spins. The systems in which a quantum machine can win are therefore those that entangle quickly, for long, and preferably in two dimensions.

**A frontier that moves.** Every announcement is compared with the best ordinary method **known on that day**, and sometimes a new idea overturns the comparison within weeks.

| year | machine | what it simulated | the answer of ordinary computers |
|---|---|---|---|
| $2023$ | IBM, $127$ qubit | an Ising network | redone within two weeks, on a laptop |
| $2025$ | Google, $103$ qubit | echoes in a chaotic system | declared $13\,000$ times faster than the best known method |
| $2026$ | IBM and Q-CTRL, $120$ qubit | electrons in a row, thirty steps | redone and surpassed within a month, with tensor networks |

**How trust is built.** One starts from small or solved cases, such as Pfeuty's chain, and checks that the machine gets them right. One verifies the quantities that must stay constant, for example the energy. One compares two machines of different kinds. And one can go back: carrying out $e^{-iHt}$ and then $e^{iHt}$ must lead back to the starting state.

::: approfondimento FeMoco cofactor and nitrogen fixation
Some bacteria turn the nitrogen of the air into ammonia at room temperature. Industry manages it only at hundreds of degrees, using between one and two per cent of the world's energy. The secret lies in a small group of iron and molybdenum atoms, **FeMoco**, whose electrons are too entangled for ordinary methods. It has become the test bench of the field, and the estimates for computing its energy have fallen quickly: in $2021$ four million physical qubits and four days; in $2026$ a group at Google speaks of $89\,000$ superconducting qubits and less than a month. Other estimates, with qubits of a new kind that nobody has yet built in that number, go below ten thousand.
:::

## The proofs {#dimostrazione}

**The number of gates.** In the second order the error is at most $\tfrac{t^3}{r^2}\bigl(\tfrac{16(n-1)}{12}+\tfrac{16(n-2)+8}{24}\bigr)$ with $J=h=1$. For large $n$ the bracket is worth about $\tfrac{16n}{12}+\tfrac{16n}{24}=2n$. Imposing $\tfrac{2nt^3}{r^2}=\varepsilon$ we have $r=\sqrt{2n}\,\tfrac{t^{3/2}}{\sqrt\varepsilon}$. The CNOTs are $2(n-1)r\approx2n\sqrt{2n}\,\tfrac{t^{3/2}}{\sqrt\varepsilon}=2\sqrt2\,\tfrac{(nt)^{3/2}}{\sqrt\varepsilon}$. $\square$

**Energy is conserved.** In the exact evolution $\ket{\psi(t)}=e^{-iHt}\ket{\psi(0)}$, and $H$ commutes with $e^{-iHt}$, which is a series of its powers. So $\bra{\psi(t)}H\ket{\psi(t)}=\bra{\psi(0)}e^{iHt}He^{-iHt}\ket{\psi(0)}=\bra{\psi(0)}H\ket{\psi(0)}$. If a machine shows a mean energy that changes, it is erring: because of noise, or of steps that are too long. $\square$

**Little entanglement, few numbers.** Cut the chain into two halves. By the [Schmidt decomposition](unit:spazi-complessi-e-prodotto-tensoriale-3) the state is a sum of $\chi$ products. If $\chi$ stays small at every cut, about $2n\chi^2$ numbers are enough in place of $2^n$: each spin carries a table with $\chi$ rows, $\chi$ columns and two layers. With $n=100$ and $\chi=100$ they are two million. For a highly entangled state, however, $\chi$ reaches $2^{n/2}$, and the advantage disappears. $\square$

## Worked examples {#esempi}

::: esempio Rydberg interaction and distance
For two rubidium atoms $C_6\approx862\,690$ MHz·µm⁶. What is the bond worth at $8$ and at $10$ micrometres? At what distance is it halved with respect to $8$?

**The values.** $\tfrac{862\,690}{8^6}\approx3.29$ MHz and $\tfrac{862\,690}{10^6}\approx0.86$ MHz.

**The half.** $R^6$ must double: $R=8\cdot2^{1/6}\approx8.98$ µm. Moving an atom by one micrometre changes the physics being simulated.
:::

::: esempio Required error per gate
Fifty spins, $t=10$, $\varepsilon=0.01$: the circuit has about $306\,000$ CNOTs. Which error per gate leaves half of the runs intact?

**The calculation.** $(1-p)^{306\,000}=\tfrac12$ gives $p\approx\tfrac{\ln2}{306\,000}\approx2.3\cdot10^{-6}$.

**The reading.** Four hundred times better than a one-in-a-thousand machine. With $p=10^{-3}$ the probability of an intact run has more than a hundred zeros after the point.
:::

::: esempio Cone of influence of a local measurement
Only $\langle Z_{25}\rangle$ after three first-order steps is wanted, in a chain of fifty spins. How many CNOTs can spoil it?

**The cone.** Going back from the measurement, every step widens the zone that matters by at most two spins per side: the bonds of the second turn add one, those of the first another. After three steps the zone reaches six spins per side.

**The count.** Thirteen spins, at most twelve bonds per step: $3\cdot12\cdot2=72$ CNOTs, against the $294$ of the whole circuit. Distant errors do not arrive in time.
:::

```python Comparison of memory and number of gates
from math import ceil, exp, log1p, sqrt

def gates(n, t, eps):
    steps = ceil(sqrt(t**3 * (16 * (n - 1) / 12 + (16 * (n - 2) + 8) / 24) / eps))
    return 2 * (n - 1) * steps

def readable(b):
    for u in ("B", "kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"):
        if b < 1000:
            return f"{b:5.1f} {u}"
        b /= 1000
    return f"{b:.0e} YB"

t, eps = 10, 0.01
print("spins  memory       CNOT   without faults with error per gate")
print("                              1e-3     1e-6     1e-10")
for n in (20, 30, 40, 50, 60, 100):
    g = gates(n, t, eps)
    shares = " ".join(f"{100 * exp(g * log1p(-p)):7.2f}%" for p in (1e-3, 1e-6, 1e-10))
    print(f"{n:4}  {readable(16 * 2**n):>9}  {g:7}  {shares}")
>>> uscita
spins  memory       CNOT   without faults with error per gate
                              1e-3     1e-6     1e-10
  20    16.8 MB    73758     0.00%   92.89%  100.00%
  30    17.2 GB   139316     0.00%   87.00%  100.00%
  40    17.6 TB   217386     0.00%   80.46%  100.00%
  50    18.0 PB   306348     0.00%   73.61%  100.00%
  60    18.4 EB   404858     0.00%   66.71%  100.00%
 100   2e+04 YB   880308     0.00%   41.47%   99.99%
```

Beyond fifty spins the amplitudes exceed any memory. With an error of one millionth the circuit ends intact two times out of three, with one in ten billion almost always.

## Common mistakes {#errori}

::: errore Brute force and the best ordinary methods
That a state has $2^{127}$ amplitudes says only that writing them all is impossible. A method that exploits the structure of the problem can reach the same number, and more than once it has happened.
:::

::: errore Errors of an analogue simulator
It is free of formula error and has others: imperfect distances, extra terms in the energy, lost atoms. No code corrects them.
:::

::: errore Cost of state preparation
Making a simple state evolve is easy. Preparing the ground state of a molecule can be hard even for a quantum machine: in the worst case it is a problem [harder than NP](unit:spazio-casualita-e-bqp-4).
:::

## Exercises {#esercizi}

::: esercizio Maximum number of storable spins [base]
A computer has $5$ petabytes of memory. What is the largest number of spins whose state it can write, with $16$ bytes per amplitude?
>>> soluzione
**The amplitudes.** $\tfrac{5\cdot10^{15}}{16}\approx3.1\cdot10^{14}$.
---
**The spins.** $\log_2(3.1\cdot10^{14})\approx48.2$: forty-eight. With eight bytes per amplitude, less precise, only one is gained.
:::

::: esercizio Choice of the simulator [base]
Which simulator would you choose for: (a) the phases of a grid of $200$ magnets with equal bonds; (b) the energy of a molecule to chemical precision; (c) a system with different bonds for every pair, chosen by you?
>>> soluzione
**(a)** Analogue: Rydberg atoms have that form, and hundreds are within their reach.
---
**(b)** Digital: a precision is needed that only error correction can guarantee.
---
**(c)** Digital: every bond is an angle to be chosen. In an analogue system the distances tie the values together.
:::

::: esercizio Scaling law of the cost [medio]
By how much do the CNOTs of the second-order formula grow if both the spins and the time double? And if one also wants an error four times smaller?
>>> soluzione
**Spins and time.** $(2\cdot2)^{3/2}=8$ times.
---
**The error.** $\tfrac1{\sqrt{1/4}}=2$: sixteen times in all. The memory of whoever writes the state, from thirty to sixty spins, grows by a billion.
:::

::: esercizio Parameters of a tensor network [medio]
A state of $n=60$ spins has $\chi\le64$ at every cut. How many numbers are enough, with the estimate $2n\chi^2$? How many would be needed by writing everything? And if time doubled $\chi$ at every unit, after ten units?
>>> soluzione
**Now.** $2\cdot60\cdot4096=491\,520$, against $2^{60}\approx1.15\cdot10^{18}$.
---
**After ten units.** $\chi=64\cdot1024=65\,536$, and the numbers become $2\cdot60\cdot2^{32}\approx5.2\cdot10^{11}$: a million times more. The wall has moved from the number of spins to the duration.
:::

::: esercizio Limits of the inversion test [avanzato]
A machine carries out $V\approx e^{-iHt}$ and then $V^\dagger$, and reads $\ket{0\dots0}$ with probability $q$. Show that $q=1$ does not guarantee that $V$ is the right evolution. Which test would you add?
>>> soluzione
**The flaw.** $V^\dagger V=I$ for any unitary $V$: even with wrong angles, or with steps that are too long, the round trip succeeds. The test measures the noise, which does not go back, and ignores systematic errors.
---
**The remedy.** Comparing with a solved case: the same circuits with $h=0$, or with few spins, or Pfeuty's chain. Or checking that the mean energy stays constant: a wrong $V$ usually changes it. $\square$
:::

## Did you get it? {#domande}

::: domanda Scope of a claim of advantage
A group simulates $120$ qubits and declares itself three thousand times faster than the best ordinary calculation. What do we know for certain?
(x) That it has surpassed the methods tried up to that day. | A new method can change the comparison.
( ) That no ordinary computer will ever be able to do it. | A proof would be needed, and nobody has one.
( ) That the result is correct. | It must be checked separately, for example on solved cases.
:::

::: domanda Conditions unfavourable to tensor networks
In which case does a tensor network have more difficulty?
( ) A thousand spins in a row, all separate. | Without entanglement two numbers per spin are enough.
( ) The ground state of a chain with a large gap. | Entanglement stays small: it is their best ground.
(x) A grid that evolves for long after a sudden change. | Entanglement grows with time, and every cut crosses many bonds.
:::

::: domanda Properties of digital simulation
Which property does a digital simulator have that the analogue one lacks?
( ) It works with more qubits. | Today it is the opposite: analogue ones reach hundreds or thousands of atoms.
(x) Its errors can be corrected and any Hamiltonian can be chosen. | Gates and codes work together; a system that evolves by itself cannot be stopped to be checked.
( ) It has no formula error. | It is the analogue one that has none.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The analogue one imitates a system with another; the digital one rebuilds it with gates, and can be corrected.
- Writing the amplitudes costs $2^n$; the Trotter formula costs a power of $n$ and of $t$.
- The best ordinary methods exploit little entanglement: the true comparison is with them.
- A result is checked with solved cases, conserved quantities and different machines.
:::

**Before this lesson**: [Circuits for time evolution](unit:simulazione-quantistica-3); [Trapped ions and neutral atoms](unit:piattaforme-fisiche-3); [Performance metrics](unit:piattaforme-fisiche-4).

**After this lesson**: [Variational principle and VQE](unit:metodi-variazionali-vqe-e-qaoa-1).

**Further reading**: S. Ebadi and others, “Quantum phases of matter on a 256-atom programmable quantum simulator”, *Nature*, 2021; Y. Kim and others, “Evidence for the utility of quantum computing before fault tolerance”, *Nature*, 2023; T. Begušić, J. Gray, G. K.-L. Chan, “Fast and converged classical simulations of evidence for the utility of quantum computing before fault tolerance”, *Science Advances*, 2024; Google Quantum AI, “Observation of constructive interference at the edge of quantum ergodicity”, *Nature*, 2025; J. Lee and others, “Even more efficient quantum computations of chemistry through tensor hypercontraction”, *PRX Quantum*, 2021.
