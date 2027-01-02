---
unit: apprendimento-automatico-quantistico-3
titolo: Data re-uploading and Fourier series
sottotitolo: Which functions a circuit with parameters can represent: the frequencies come from the encoding, the weights from training
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Functions representable by a circuit
A circuit receives a number $x$, contains some angles to be tuned and returns the mean of $Z$. One wants it to reproduce a given curve, as a neural network would do. Angles are added, training is lengthened, and the error always stops at the same value. What is the circuit missing, if there are plenty of parameters?
:::

It is missing the frequencies. A circuit into which the datum enters **once** produces a single wave, whatever the rest. If the datum enters $L$ times, the response is a [Fourier series](unit:serie-di-potenze-e-di-fourier-3) truncated at frequency $L$. The result, from $2021$, turned a vague question about the "power" of these models into a precise question about waves.

## The idea in words {#idea}

::: idea An organ with few pipes
An organ has three pipes, and each plays a single note. The organist can decide the volume of every pipe, and in years of study learns to do so very well. If the piece asks for a note higher than that of the third pipe, no amount of study will bring it out: a pipe must be added. The builder decides **which notes** exist, the organist **how loud** they are.
:::

The pipes are the frequencies, fixed by the gates that load the datum. The volumes are the coefficients, tuned by the angles through training.

The analogy has two limits.

- The organist sets each pipe independently. In a circuit the same angles act on all the coefficients together, and some combinations stay out of reach.
- Sound is heard directly. The value of the circuit is a mean, and a precise curve costs many runs per point.

## The guided experiment {#esperimento}

In the laboratory a qubit receives the datum $x$ one or more times, with two adjustable turns between one time and the next, and is trained to imitate a curve. Below, the columns compare the weight of every frequency in the wanted curve and in that of the circuit.

::: previsione Prolonged training
The wanted curve contains the frequencies $1$ and $2$. The circuit receives the datum only once, and after $300$ rounds of training the typical error is $0.283$. What is it after $3000$?
( ) About $0.03$, ten times less.
( ) About $0.09$.
(x) $0.283$.
( ) It increases: the circuit is overtrained.
>>> esito
It stays $0.283$. Frequency $2$ has amplitude $0.4$, the circuit cannot produce it, and an ignored wave of amplitude $0.4$ leaves a root mean square error of $\tfrac{0.4}{\sqrt2}\approx0.283$. With one more upload the error falls to zero.
:::

::: laboratorio codifiche
{"vista":"serie","bersaglio":"doppia","strati":1,"giri":300,"scelte":[{"nome":"frequencies 1 and 2","bersaglio":"doppia"},{"nome":"step","bersaglio":"gradino"},{"nome":"frequencies 1 and 3","bersaglio":"tripla"}]}
---
Add an upload and look at the columns. Then choose the step: how many uploads would it need for an error below $0.05$? Go back in the training rounds and observe which frequencies form first.
:::

The step contains all the odd frequencies, weaker and weaker: every odd upload adds one, and the gain slows down. It is the behaviour already seen with the [Fourier series of functions with jumps](unit:serie-di-potenze-e-di-fourier-3).

## The formalism {#formalismo}

::: definizione Circuit with data re-uploading
A **circuit with data re-uploading** alternates $L$ times a gate $S(x)=e^{-ixG}$, which loads the datum, and a gate $W(\theta_l)$, which contains the parameters. The model is the mean of a quantity $M$:

$$f_\theta(x)=\bra{0}U^\dagger(x)\,M\,U(x)\ket{0},\qquad U(x)=W(\theta_L)\,S(x)\cdots W(\theta_1)\,S(x)\,W(\theta_0).$$
:::

::: legge Spectrum of a circuit with re-uploading
If $S(x)=R_x(x)$ on one qubit and the datum enters $L$ times, for any choice of the parameters

$$f_\theta(x)=a_0+\sum_{k=1}^{L}\bigl(a_k\cos kx+b_k\sin kx\bigr).$$

The frequencies depend only on the gates that load the datum, the coefficients on everything else.
:::

::: lettura Uploads alternating with adjustable turns
{"w":436,"h":232,"items":[{"t":"line","p":[20,48,424,48],"c":"muted","w":1.8},{"t":"rect","p":[32.0,32,36,32],"c":"accent","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[50,54],"s":"W","size":17,"c":"ax","i":true,"parte":"w"},{"t":"rect","p":[77.0,32,46,32],"c":"force","r":6,"vuoto":true,"parte":"s"},{"t":"text","p":[100,54],"s":"S(x)","size":15,"c":"ax","i":true,"parte":"s"},{"t":"rect","p":[132.0,32,36,32],"c":"accent","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[150,54],"s":"W","size":17,"c":"ax","i":true,"parte":"w"},{"t":"rect","p":[177.0,32,46,32],"c":"force","r":6,"vuoto":true,"parte":"s"},{"t":"text","p":[200,54],"s":"S(x)","size":15,"c":"ax","i":true,"parte":"s"},{"t":"rect","p":[232.0,32,36,32],"c":"accent","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[250,54],"s":"W","size":17,"c":"ax","i":true,"parte":"w"},{"t":"rect","p":[277.0,32,46,32],"c":"force","r":6,"vuoto":true,"parte":"s"},{"t":"text","p":[300,54],"s":"S(x)","size":15,"c":"ax","i":true,"parte":"s"},{"t":"rect","p":[332.0,32,36,32],"c":"accent","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[350,54],"s":"W","size":17,"c":"ax","i":true,"parte":"w"},{"t":"line","p":[140,112,412,112],"c":"muted","w":1.2},{"t":"text","p":[24,117],"s":"one loading","size":14,"c":"muted","a":"start"},{"t":"circle","p":[160,112,6],"c":"force","parte":"s"},{"t":"circle","p":[234,112,6],"c":"force","parte":"s"},{"t":"line","p":[140,144,412,144],"c":"muted","w":1.2},{"t":"text","p":[24,149],"s":"two loadings","size":14,"c":"muted","a":"start"},{"t":"circle","p":[160,144,6],"c":"force","parte":"s"},{"t":"circle","p":[234,144,6],"c":"force","parte":"s"},{"t":"circle","p":[308,144,6],"c":"force","parte":"s"},{"t":"line","p":[140,176,412,176],"c":"muted","w":1.2},{"t":"text","p":[24,181],"s":"three loadings","size":14,"c":"muted","a":"start"},{"t":"circle","p":[160,176,6],"c":"force","parte":"s"},{"t":"circle","p":[234,176,6],"c":"force","parte":"s"},{"t":"circle","p":[308,176,6],"c":"force","parte":"s"},{"t":"circle","p":[382,176,6],"c":"force","parte":"s"},{"t":"text","p":[160,202],"s":"0","size":14.5,"c":"muted"},{"t":"text","p":[234,202],"s":"1","size":14.5,"c":"muted"},{"t":"text","p":[308,202],"s":"2","size":14.5,"c":"muted"},{"t":"text","p":[382,202],"s":"3","size":14.5,"c":"muted"},{"t":"text","p":[412,222],"s":"frequencies","size":14,"c":"muted","a":"end"}]}
---
$$f_\theta(x)=a_0+\sum_{\parte{s}{k=1}}^{\parte{s}{L}}\bigl(\parte{w}{a_k}\cos\parte{s}{k}x+\parte{w}{b_k}\sin\parte{s}{k}x\bigr)$$

[s] $k=1,\dots,L$ : a new frequency for every upload: it decides which waves exist
[w] $a_k,\ b_k$ : the coefficients, which training changes through the turns $W$
:::

**How complete the family is.** With arbitrary turns between one upload and the next, a single qubit realises **every** real series of degree $L$ that stays between $-1$ and $1$. It is a theorem of quantum signal processing, and it closes the question for one variable: the circuit is equivalent to choosing $2L+1$ coefficients.

::: legge Minimum error due to missing frequencies
Let $g(x)=a_0+\sum_kA_k\cos(kx+\delta_k)$ be the wanted function. A circuit with $L$ uploads has a root mean square error of at least

$$\sqrt{\tfrac12\sum_{k>L}A_k^2}.$$
:::

**Increasing the frequencies without adding layers.** If the uploads use different scales, $S_l(x)=R_x(w_lx)$, the possible frequencies are the sums $\sum_ls_lw_l$ with $s_l\in\{-1,0,1\}$. With $w_l=1,3,9,\dots$ one reaches $\tfrac{3^L-1}2$: four uploads give forty frequencies. The parameters stay few, however, and most combinations of coefficients become unreachable.

**How many uploads.** It is the same choice as the degree in a [polynomial regression](unit:impostazione-e-validazione-2). Few frequencies leave a systematic error. Too many allow oscillations between one datum and the next. With $m$ equally spaced points only the frequencies below $\tfrac m2$ can be told apart, by the [sampling theorem](unit:serie-di-potenze-e-di-fourier-4).

::: approfondimento Ordinary surrogates of a quantum model
Once trained, a circuit with $L$ uploads is a series with $2L+1$ coefficients. $2L+1$ measurements are enough to derive them, and from that moment every prediction is computed with sines and cosines, without a quantum machine. In $2023$ Franz Schreiber, Jens Eisert and Johannes Jakob Meyer called this copy a **surrogate**, and showed that it is obtained efficiently for many models in use. With many variables the frequencies become $(2L+1)^d$ and the calculation gets harder: there, drawing some frequencies at random is often enough. The message is one of method: before speaking of advantage it is worth asking whether the learned function has a simple form.
:::

## The proofs {#dimostrazione}

**The spectrum.** $R_x(x)=H\,R_z(x)\,H$, and the two $H$s are absorbed in the turns $W$. $R_z(x)$ is diagonal, with elements $e^{-ix/2}$ and $e^{ix/2}$. An element of $U(x)$ is a sum over paths, that is over the choices of a row for every layer: every path carries the product of $L$ of those factors, that is $e^{ixq/2}$ with $q\in\{-L,-L+2,\dots,L\}$, times a number that depends only on $W$. In the mean the products of an element of $U$ and the conjugate of another appear, hence exponentials $e^{ix(q-q')/2}$. The difference $\tfrac{q-q'}2$ is an integer between $-L$ and $L$. The result is real, and the exponentials are collected into sines and cosines. $\square$

**The minimum error.** The difference $g-f_\theta$ has, for $k>L$, the same terms as $g$, because $f_\theta$ has none. By [Parseval's identity](unit:serie-di-potenze-e-di-fourier-4) the mean of the square is the sum of the contributions of every frequency, all non-negative, and that of a wave of amplitude $A_k$ is $\tfrac{A_k^2}2$. Those with $k>L$ are enough. $\square$

**The scales $1,3,9$.** With scales $w_l$ the factors become $e^{\pm ixw_l/2}$, and the difference between two paths is $\sum_ls_lw_l$ with $s_l\in\{-1,0,1\}$. With the powers of $3$ every integer between $0$ and $\tfrac{3^L-1}2$ is written this way in a single manner: it is writing in base three with the digits $-1,0,1$. $\square$

## Worked examples {#esempi}

::: esempio Model with one upload
Compute $\langle Z\rangle$ for $R_y(b)\,R_x(x)\,R_y(a)\ket0$.

**The arrow.** It starts from $(0,0,1)$. After $R_y(a)$ it is $(\sin a,0,\cos a)$. The turn around $x$ takes it to $(\sin a,-\cos a\sin x,\cos a\cos x)$.

**The last turn.** The third component becomes $\cos a\cos b\cos x-\sin a\sin b$: a constant and a wave of frequency $1$, with coefficients that depend on $a$ and $b$.
:::

::: esempio Uploads needed for a curve
A curve has amplitudes $0.3$ at frequency $1$ and $0.5$ at frequency $3$. What is the minimum error with one, two and three uploads?

**One and two.** Frequency $3$ is missing: $\tfrac{0.5}{\sqrt2}\approx0.354$ in both cases.

**Three.** All the frequencies are available: the error can fall to zero. If training stops earlier, the cause is the search for the parameters, and it pays to start again from another point.
:::

::: esempio Frequencies with different scales
Two uploads use the scales $1$ and $3$. Which frequencies appear? How many do two uploads with scale $1$ give?

**Different scales.** $s_1+3s_2$ with $s_l\in\{-1,0,1\}$ gives $0,1,2,3,4$ and their opposites.

**Equal scales.** $0,1,2$. The comparison is between nine coefficients and five, with the same number of gates and angles.
:::

```qiskit Spectrum of circuits with random parameters
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import SparsePauliOp, Statevector

rng = np.random.default_rng(1)
points = 2 * np.pi * np.arange(16) / 16

def model(angles, x, scales):
    qc = QuantumCircuit(1)
    qc.ry(angles[0], 0)
    qc.rz(angles[1], 0)
    for l, w in enumerate(scales, 1):
        qc.rx(w * x, 0)
        qc.ry(angles[2 * l], 0)
        qc.rz(angles[2 * l + 1], 0)
    return Statevector(qc).expectation_value(SparsePauliOp("Z")).real

print("scales       largest amplitude at frequency  " + "  ".join(f"{k:5}" for k in range(1, 7)))
for scales in ((1,), (1, 1), (1, 1, 1), (1, 3)):
    strength = np.zeros(9)
    for _ in range(50):
        a = rng.uniform(-np.pi, np.pi, 2 * len(scales) + 2)
        y = [model(a, x, scales) for x in points]
        strength = np.maximum(strength, 2 * abs(np.fft.rfft(y)) / 16)
    print(f"{str(scales):44}" + "  ".join(f"{v:5.2f}" for v in strength[1:7]))
>>> uscita
scales       largest amplitude at frequency      1      2      3      4      5      6
(1,)                                         1.00   0.00   0.00   0.00   0.00   0.00
(1, 1)                                       0.99   0.86   0.00   0.00   0.00   0.00
(1, 1, 1)                                    0.86   0.85   0.53   0.00   0.00   0.00
(1, 3)                                       0.98   0.80   0.89   0.73   0.00   0.00
```

Fifty choices of parameters per row, and the frequencies beyond the limit stay exactly at zero. With scales $1$ and $3$ the fourth already appears with two uploads.

## Common mistakes {#errori}

::: errore Extra angles in place of uploads
Multiplying the turns between two uploads gives more parameters and the same frequencies: on the same qubit many turns in a row are equivalent to a single one.
:::

::: errore Data outside the period
A Fourier series is periodic. With data between $0$ and $10$ and scale $1$ the learned curve repeats after $6.28$, whether one likes it or not. The data must be brought into an interval shorter than the period.
:::

::: errore Excess of frequencies
With ten data and scales $1,3,9,27$ the circuit passes through all the points and oscillates between them. [Validation](unit:impostazione-e-validazione-3) chooses the number of uploads.
:::

## Exercises {#esercizi}

::: esercizio Frequencies and coefficients [base]
A circuit on one qubit receives $x$ three times with scale $1$. Which frequencies can it produce? How many real coefficients does its series have?
>>> soluzione
**The frequencies.** $0,1,2,3$.
---
**The coefficients.** One for the constant and two for every frequency: seven.
:::

::: esercizio Design of the encoding [base]
One wants to learn $g(x)=0.3+0.5\cos4x$. How many uploads are needed with scale $1$? And with scale $4$?
>>> soluzione
**Scale one.** Four, to reach frequency $4$.
---
**Scale four.** One: $\cos a\cos b\cos4x-\sin a\sin b$ with $\cos a\cos b=0.5$ and $\sin a\sin b=-0.3$. Adding and subtracting, $\cos(a-b)=0.2$ and $\cos(a+b)=0.8$: the angles exist.
:::

::: esercizio Bound for a square wave [medio]
A square wave between $-1$ and $1$ has amplitudes $\tfrac4{\pi k}$ on the odd frequencies. What is the minimum error with $L=1$ and with $L=3$? The mean of its square is $1$.
>>> soluzione
**One upload.** Frequency $1$ carries $\tfrac12\bigl(\tfrac4\pi\bigr)^2=0.811$. What remains is $1-0.811=0.189$, with root $0.435$.
---
**Three uploads.** $\tfrac{0.811}9=0.090$ is added. What remains is $0.099$, with root $0.315$. The constraint $|f|\le1$ makes the real error slightly larger.
:::

::: esercizio Points needed for training [medio]
A circuit has $L=5$ uploads. How many equally spaced points on the period are needed at least to fix the function? With eight points, which frequency is confused with $5$?
>>> soluzione
**The points.** The coefficients are eleven: at least eleven points are needed.
---
**The confusion.** At the points $x_j=\tfrac{2\pi j}8$ we have $\cos5x_j=\cos(2\pi j-3x_j)=\cos3x_j$: $5$ appears identical to $3$.
:::

::: esercizio Parallel upload [avanzato]
The datum enters only once, on $n$ qubits together: $S(x)=\bigotimes_qR_x(x)$, between two arbitrary circuits $W_0$ and $W_1$. Show that the frequencies reach $n$. What happens if $W_0$ and $W_1$ have no two-qubit gates and $Z$ is measured on one qubit?
>>> soluzione
**The spectrum.** Up to $H$s absorbed in the circuits, $S(x)$ is diagonal with elements $e^{-ix(n-2w)/2}$, where $w$ counts the ones of the configuration. The differences between two exponents are $x(w-w')$, with $w-w'$ between $-n$ and $n$.
---
**Without entanglement.** The state is a product and the mean of $Z$ on one qubit depends on that qubit alone: one upload, frequency $1$. The higher frequencies arise from entanglement, or from a quantity that looks at several qubits together. $\square$
:::

## Did you get it? {#domande}

::: domanda Residual error after training
A circuit with two uploads stops at an error of $0.21$, whatever the starting point and the duration of the training. Which change makes sense to try?
( ) Reducing the training step. | It helps if the descent oscillates; here the minimum has already been reached.
( ) Adding ten adjustable turns after the last upload. | They are equivalent to one: the frequencies stay two.
(x) Adding an upload, or changing the scale of one. | This way new frequencies enter.
:::

::: domanda Ordinary opponent of a one-variable model
A circuit with six uploads, trained on a thousand data with a single measurement $x$, predicts well. Which ordinary method is the natural opponent?
( ) None: the functions of a quantum circuit are of another nature. | They are truncated Fourier series.
(x) Least squares with sines and cosines up to frequency six. | It is the same family of functions, with an immediate solution.
( ) The choice of the most frequent answer. | It is too weak a term of comparison.
:::

::: domanda Role of the parameters
In a circuit with re-uploading, what changes when only the angles $\theta$ are modified?
( ) The list of available frequencies. | It is fixed by the gates that load the datum.
( ) The period of the function. | It depends on the scale of the encoding.
(x) The weight of every frequency. | They are the coefficients $a_k$ and $b_k$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A circuit that receives the datum $L$ times computes a Fourier series of degree $L$.
- The frequencies come from the encoding, the coefficients from training.
- Missing frequencies leave an error that no training removes.
- With few variables the model has an ordinary copy, made of sines and cosines.
:::

**Before this lesson**: [Data encoding](unit:apprendimento-automatico-quantistico-1); [Ansatz and parameter-shift rule](unit:metodi-variazionali-vqe-e-qaoa-2); [Fourier series](unit:serie-di-potenze-e-di-fourier-3).

**After this lesson**: [Concentration and quantum advantage](unit:apprendimento-automatico-quantistico-4).

**Further reading**: A. Pérez-Salinas and others, “Data re-uploading for a universal quantum classifier”, *Quantum*, 2020; M. Schuld, R. Sweke, J. J. Meyer, “Effect of data encoding on the expressive power of variational quantum-machine-learning models”, *Physical Review A*, 2021; F. J. Schreiber, J. Eisert, J. J. Meyer, “Classical surrogates for quantum learning models”, *Physical Review Letters*, 2023; D. Motlagh, N. Wiebe, “Generalized quantum signal processing”, *PRX Quantum*, 2024.
