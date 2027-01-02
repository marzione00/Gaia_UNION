---
unit: matrici-densita-e-canali-3
titolo: Quantum channels
sottotitolo: Every fault deforms the ball of states, and the shape says what is lost
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Transmission with random errors
A cable carries qubits. One time in ten, without warning, it applies an $X$ and swaps $\ket0$ with $\ket1$. Whoever sends zeros and ones finds one error in ten. A friend sends $\ket+$ and $\ket-$, and swears the cable is perfect. Is she right?
:::

She is right: $X\ket+=\ket+$ and $X\ket-=-\ket-$, and a sign in front of everything cannot be seen. The same fault is serious for one state and harmless for another.

To describe a noise one number is therefore not enough. We need to know what it does to every state, that is to infinitely many points. The good news is that for a single qubit the infinity is summed up in one figure.

## The idea in words {#idea}

::: idea A ball between the fingers
Take a ball of clay and squeeze it between two fingers: it becomes a lentil. Squeeze it from every side: it gets smaller. Looking at the shape one understands where the fingers pressed. A noise does this to the ball of states: every point goes to another point, and the image of the whole ball is an ellipsoid, which lies inside the original ball.
:::

Where the ball stays wide the states survive. Where it is flattened the differences between states are lost, and with them the information.

The analogy has two limits.

- Clay can be remodelled. A ball flattened by noise stays that way: to bring the points apart again one would need to know what happened.
- With fingers any shape can be obtained. Real noises allow only some: a pancake as wide as the ball, for example, is impossible.

## The guided experiment {#esperimento}

In the laboratory a noise is chosen, with the probability of the fault and how many times in a row it acts. The green outline is the image of the sphere, the yellow arrow the image of the chosen state.

::: previsione Composition of ten channels
The sign between $\ket0$ and $\ket1$ is reversed with probability $10\%$, ten times in a row. How much is left of the arrow of $\ket+$?
( ) Zero: ten times ten per cent makes a hundred.
(x) About a tenth.
( ) About a third, that is $0.9^{10}$.
( ) Almost all of it, because the reversals cancel in pairs.
>>> esito
Each pass multiplies the arrow by $1-2\cdot0.1=0.8$, and $0.8^{10}\approx0.107$. The factor is smaller than $0.9$ because whatever is reversed goes to the opposite side: it removes a tenth and adds a contrary tenth.
:::

::: laboratorio miscele
{"vista":"palla","rumore":"scambio","p":0.1,"volte":1,"stato":60,"scelte":[{"nome":"flip, X","rumore":"scambio","p":0.1,"stato":60},{"nome":"sign, Z","rumore":"segno","p":0.1,"stato":60},{"nome":"loss of the state","rumore":"perdita","p":0.2,"stato":60},{"nome":"decay to 0","rumore":"caduta","p":0.2,"stato":150}]}
---
For each noise look for the state that comes out best. Then choose the flip and take the probability to $50\%$: what is left of the ball? And at $100\%$? Finally choose the decay, let it act twenty times and see where every state ends up.
:::

At $50\%$ the flip reduces the ball to a segment, the one between $\ket+$ and $\ket-$. At $100\%$ the ball is whole again: a certain flip is a gate, and can be undone. The damage comes from not knowing.

## The formalism {#formalismo}

The cable applies $I$ with probability $1-p$ and $X$ with probability $p$. The density matrix becomes the mixture of the two cases: $\rho\mapsto(1-p)\,\rho+p\,X\rho X$. Every noise has this form, with arbitrary operations in place of $I$ and $X$.

::: definizione Channel
A **channel** transforms density matrices with a sum

$$\mathcal E(\rho)=\sum_kK_k\,\rho\,K_k^\dagger,\qquad\sum_kK_k^\dagger K_k=I.$$

The $K_k$ are called Kraus operators. The condition on the right ensures that the probabilities still add up to $1$.
:::

Each term is a possible story. If someone knew which one took place, a definite state would remain; the sum says that nobody knows.

::: lettura Three noises, three shapes
{"w":440,"h":184,"items":[{"t":"poly","pts":[[124.0,78.0],[123.7,83.2],[122.9,88.4],[121.6,93.5],[119.7,98.3],[117.3,103.0],[114.5,107.4],[111.2,111.5],[107.5,115.2],[103.4,118.5],[99.0,121.3],[94.3,123.7],[89.5,125.6],[84.4,126.9],[79.2,127.7],[74.0,128.0],[68.8,127.7],[63.6,126.9],[58.5,125.6],[53.7,123.7],[49.0,121.3],[44.6,118.5],[40.5,115.2],[36.8,111.5],[33.5,107.4],[30.7,103.0],[28.3,98.3],[26.4,93.5],[25.1,88.4],[24.3,83.2],[24.0,78.0],[24.3,72.8],[25.1,67.6],[26.4,62.5],[28.3,57.7],[30.7,53.0],[33.5,48.6],[36.8,44.5],[40.5,40.8],[44.6,37.5],[49.0,34.7],[53.7,32.3],[58.5,30.4],[63.6,29.1],[68.8,28.3],[74.0,28.0],[79.2,28.3],[84.4,29.1],[89.5,30.4],[94.3,32.3],[99.0,34.7],[103.4,37.5],[107.5,40.8],[111.2,44.5],[114.5,48.6],[117.3,53.0],[119.7,57.7],[121.6,62.5],[122.9,67.6],[123.7,72.8],[124.0,78.0]],"c":"muted","w":1.8},{"t":"line","p":[24,78,124,78],"c":"muted","w":1},{"t":"line","p":[74,28,74,128],"c":"muted","w":1},{"t":"poly","pts":[[124.0,78.0],[123.6,80.9],[122.3,83.8],[120.2,86.6],[117.3,89.2],[113.7,91.7],[109.4,93.9],[104.4,95.9],[99.0,97.5],[93.1,98.8],[86.9,99.7],[80.5,100.3],[74.0,100.5],[67.5,100.3],[61.1,99.7],[54.9,98.8],[49.0,97.5],[43.6,95.9],[38.6,93.9],[34.3,91.7],[30.7,89.2],[27.8,86.6],[25.7,83.8],[24.4,80.9],[24.0,78.0],[24.4,75.1],[25.7,72.2],[27.8,69.4],[30.7,66.8],[34.3,64.3],[38.6,62.1],[43.6,60.1],[49.0,58.5],[54.9,57.2],[61.1,56.3],[67.5,55.7],[74.0,55.5],[80.5,55.7],[86.9,56.3],[93.1,57.2],[99.0,58.5],[104.4,60.1],[109.4,62.1],[113.7,64.3],[117.3,66.7],[120.2,69.4],[122.3,72.2],[123.6,75.1],[124.0,78.0]],"c":"force","w":3,"parte":"x"},{"t":"text","p":[74,20],"s":"|0⟩","size":13.5,"c":"muted"},{"t":"text","p":[74,146],"s":"|1⟩","size":13.5,"c":"muted"},{"t":"text","p":[74,172],"s":"flip","size":15.5,"c":"force","parte":"x"},{"t":"poly","pts":[[270.0,78.0],[269.7,83.2],[268.9,88.4],[267.6,93.5],[265.7,98.3],[263.3,103.0],[260.5,107.4],[257.2,111.5],[253.5,115.2],[249.4,118.5],[245.0,121.3],[240.3,123.7],[235.5,125.6],[230.4,126.9],[225.2,127.7],[220.0,128.0],[214.8,127.7],[209.6,126.9],[204.5,125.6],[199.7,123.7],[195.0,121.3],[190.6,118.5],[186.5,115.2],[182.8,111.5],[179.5,107.4],[176.7,103.0],[174.3,98.3],[172.4,93.5],[171.1,88.4],[170.3,83.2],[170.0,78.0],[170.3,72.8],[171.1,67.6],[172.4,62.5],[174.3,57.7],[176.7,53.0],[179.5,48.6],[182.8,44.5],[186.5,40.8],[190.6,37.5],[195.0,34.7],[199.7,32.3],[204.5,30.4],[209.6,29.1],[214.8,28.3],[220.0,28.0],[225.2,28.3],[230.4,29.1],[235.5,30.4],[240.3,32.3],[245.0,34.7],[249.4,37.5],[253.5,40.8],[257.2,44.5],[260.5,48.6],[263.3,53.0],[265.7,57.7],[267.6,62.5],[268.9,67.6],[269.7,72.8],[270.0,78.0]],"c":"muted","w":1.8},{"t":"line","p":[170,78,270,78],"c":"muted","w":1},{"t":"line","p":[220,28,220,128],"c":"muted","w":1},{"t":"poly","pts":[[242.5,78.0],[242.3,84.5],[241.7,90.9],[240.8,97.1],[239.5,103.0],[237.9,108.4],[235.9,113.4],[233.7,117.7],[231.2,121.3],[228.6,124.2],[225.8,126.3],[222.9,127.6],[220.0,128.0],[217.1,127.6],[214.2,126.3],[211.4,124.2],[208.8,121.3],[206.3,117.7],[204.1,113.4],[202.1,108.4],[200.5,103.0],[199.2,97.1],[198.3,90.9],[197.7,84.5],[197.5,78.0],[197.7,71.5],[198.3,65.1],[199.2,58.9],[200.5,53.0],[202.1,47.6],[204.1,42.6],[206.3,38.3],[208.8,34.7],[211.4,31.8],[214.2,29.7],[217.1,28.4],[220.0,28.0],[222.9,28.4],[225.8,29.7],[228.6,31.8],[231.2,34.7],[233.7,38.3],[235.9,42.6],[237.9,47.6],[239.5,53.0],[240.8,58.9],[241.7,65.1],[242.3,71.5],[242.5,78.0]],"c":"accent","w":3,"parte":"z"},{"t":"text","p":[220,20],"s":"|0⟩","size":13.5,"c":"muted"},{"t":"text","p":[220,146],"s":"|1⟩","size":13.5,"c":"muted"},{"t":"text","p":[220,172],"s":"sign","size":15.5,"c":"accent","parte":"z"},{"t":"poly","pts":[[416.0,78.0],[415.7,83.2],[414.9,88.4],[413.6,93.5],[411.7,98.3],[409.3,103.0],[406.5,107.4],[403.2,111.5],[399.5,115.2],[395.4,118.5],[391.0,121.3],[386.3,123.7],[381.5,125.6],[376.4,126.9],[371.2,127.7],[366.0,128.0],[360.8,127.7],[355.6,126.9],[350.5,125.6],[345.7,123.7],[341.0,121.3],[336.6,118.5],[332.5,115.2],[328.8,111.5],[325.5,107.4],[322.7,103.0],[320.3,98.3],[318.4,93.5],[317.1,88.4],[316.3,83.2],[316.0,78.0],[316.3,72.8],[317.1,67.6],[318.4,62.5],[320.3,57.7],[322.7,53.0],[325.5,48.6],[328.8,44.5],[332.5,40.8],[336.6,37.5],[341.0,34.7],[345.7,32.3],[350.5,30.4],[355.6,29.1],[360.8,28.3],[366.0,28.0],[371.2,28.3],[376.4,29.1],[381.5,30.4],[386.3,32.3],[391.0,34.7],[395.4,37.5],[399.5,40.8],[403.2,44.5],[406.5,48.6],[409.3,53.0],[411.7,57.7],[413.6,62.5],[414.9,67.6],[415.7,72.8],[416.0,78.0]],"c":"muted","w":1.8},{"t":"line","p":[316,78,416,78],"c":"muted","w":1},{"t":"line","p":[366,28,366,128],"c":"muted","w":1},{"t":"poly","pts":[[402.0,54.0],[401.7,57.4],[400.8,60.7],[399.3,63.9],[397.2,67.0],[394.6,69.8],[391.5,72.4],[387.9,74.6],[384.0,76.5],[379.8,78.0],[375.3,79.1],[370.7,79.8],[366.0,80.0],[361.3,79.8],[356.7,79.1],[352.2,78.0],[348.0,76.5],[344.1,74.6],[340.5,72.4],[337.4,69.8],[334.8,67.0],[332.7,63.9],[331.2,60.7],[330.3,57.4],[330.0,54.0],[330.3,50.6],[331.2,47.3],[332.7,44.1],[334.8,41.0],[337.4,38.2],[340.5,35.6],[344.1,33.4],[348.0,31.5],[352.2,30.0],[356.7,28.9],[361.3,28.2],[366.0,28.0],[370.7,28.2],[375.3,28.9],[379.8,30.0],[384.0,31.5],[387.9,33.4],[391.5,35.6],[394.6,38.2],[397.2,41.0],[399.3,44.1],[400.8,47.3],[401.7,50.6],[402.0,54.0]],"c":"force2","w":3,"parte":"c"},{"t":"text","p":[366,20],"s":"|0⟩","size":13.5,"c":"muted"},{"t":"text","p":[366,146],"s":"|1⟩","size":13.5,"c":"muted"},{"t":"text","p":[366,172],"s":"decay","size":15.5,"c":"force2","parte":"c"}]}
---
$$\parte{x}{(x,\ qy,\ qz)},\qquad\parte{z}{(qx,\ qy,\ z)},\qquad\parte{c}{(\sqrt{1-\gamma}\,x,\ \sqrt{1-\gamma}\,y,\ (1-\gamma)z+\gamma)}$$

[x] flip : $K=\sqrt{1-p}\,I,\ \sqrt p\,X$, with $q=1-2p$. The $x$ axis stays intact
[z] sign : $K=\sqrt{1-p}\,I,\ \sqrt p\,Z$. $0$ and $1$ remain, the agreement vanishes
[c] decay : with probability $\gamma$ whatever is in $\ket1$ ends up in $\ket0$, and the ball moves
:::

The fourth noise in the laboratory, the **loss of the state**, replaces the qubit with a random one with probability $p$: every direction shrinks by $1-p$. In books it is called *depolarization*, and it is used when little is known about a fault.

::: legge Realisation of a channel with an external system
Every channel is obtained this way: the qubit meets an outside system, a gate binds them, and then the outside system leaves the stage. The Kraus operators are what the gate does to the qubit for each final state of the outside.
:::

It is the [partial trace](unit:matrici-densita-e-canali-2) applied to an evolution. “Noise” is thus a matter of borders: for whoever could follow the outside as well, everything would be a reversible gate.

**A single number, when needed.** To summarize one uses the **average fidelity**: send a random state, check with what probability it comes out the same, take the average. If the three directions shrink by $k_x,k_y,k_z$,

$$F=\frac12+\frac{k_x+k_y+k_z}6.$$

The flip at $10\%$ has $F\approx93.3\%$. A loss at $13.3\%$ has the same fidelity too, and an entirely different effect on $\ket+$.

::: metodo Geometric representation of a channel
1. Apply the channel to the centre, $\tfrac12I$: the image is the centre of the ellipsoid.
2. Apply it to $\ket0$, $\ket+$ and the state along $y$: they give the length of the three semiaxes.
3. If the noise acts $n$ times, the factors are raised to the power $n$.
4. Look for the direction that shrinks least: that is where it pays to write the information.
:::

**The forbidden shapes.** For noises that leave the centre fixed the three lengths must satisfy $|k_x\pm k_y|\le|1\pm k_z|$. The pancake $(1,1,0)$ is excluded: $2\le1$ is false. Also excluded is $(-1,-1,-1)$, the machine that would turn **every** state into its opposite.

::: approfondimento Process tomography
Faced with a real gate one does not know which noise accompanies it. It can be reconstructed: prepare four states, such as $\ket0$, $\ket1$, $\ket+$ and the one along $y$, send them through, and for each measure the three means. Twelve numbers fix everything, three for the shift and nine for the deformation. With two qubits the numbers are $240$, with three $4032$: the method, called process tomography, soon becomes impractical. That is why machines are assessed with cleverer tests, which give a single number and which we shall see in the [station on platforms](unit:piattaforme-fisiche-4).
:::

## The proofs {#dimostrazione}

**From the outside to the sum.** The outside starts from $\ket{e_0}$. A gate $W$ gives $W\ket\psi\ket{e_0}=\sum_kK_k\ket\psi\ket{e_k}$, where $K_k$ is the part of $W$ that takes the outside from $e_0$ to $e_k$. The length is preserved for every $\ket\psi$: $\sum_k\bra\psi K_k^\dagger K_k\ket\psi=1$, that is $\sum K_k^\dagger K_k=I$. Forgetting the outside we add the cases: $\sum_kK_k\ket\psi\bra\psi K_k^\dagger$. $\square$

**The image is an ellipsoid.** $\mathcal E$ is linear in $\rho$, so the point $\vect r$ goes to $T\vect r+\vect t$, with $T$ a $3\times3$ matrix of real numbers. A transformation of this kind takes a sphere to an ellipsoid, possibly flattened. $\square$

**The factors of the flip.** $XXX=X$, $XYX=-Y$, $XZX=-Z$. Then $(1-p)\rho+pX\rho X$ leaves $x$ as it is and multiplies $y$ and $z$ by $(1-p)-p=1-2p$. $\square$

**The average fidelity.** A pure state $\vect r$ comes out equal to itself with probability $\tfrac{1+\vect r\cdot(T\vect r+\vect t)}2$. Over the sphere the average of $\vect r\cdot\vect t$ is zero, that of $x^2$, $y^2$, $z^2$ is $\tfrac13$: what remains is $\tfrac12+\tfrac{k_x+k_y+k_z}6$. $\square$

## Worked examples {#esempi}

::: esempio $10\%$ bit-flip channel
Flip at $10\%$. Find what comes out for $\ket0$, for $\ket+$ and for the state $60°$ from the vertical.

**The factors.** $(1,0.8,0.8)$.

**The states.** $\ket0$ goes to $z=0.8$: we read $0$ in $90\%$ of cases. $\ket+$ stays $\ket+$. The state at $60°$, $(0.866,0,0.5)$, goes to $(0.866,0,0.4)$, of length $0.954$.

**The reading.** The friend in the problem found the protected direction. A correcting code, as we shall see, builds a protected direction even when nature offers none.
:::

::: esempio Unrecorded measurement as a channel
Someone measures the qubit in the basis $0,1$ and throws away the result. What noise is it?

**The operators.** $K_0=\ket0\bra0$ and $K_1=\ket1\bra1$: $\rho$ loses the elements off the diagonal.

**The factors.** $(0,0,1)$. It is the same noise as the sign reversed with $p=\tfrac12$.

**The reading.** Two different stories, a spy who looks and a sign that changes at random, produce the same channel. Noises too, like mixtures, have many recipes.
:::

::: esempio Comparison of three channels
Compare the average fidelity of flip, loss and decay, all with probability $10\%$.

**The flip.** $\tfrac12+\tfrac{1+0.8+0.8}6\approx0.933$.

**The loss.** $\tfrac12+\tfrac{2.7}6=0.95$.

**The decay.** $\tfrac12+\tfrac{0.949+0.949+0.9}6\approx0.966$.

**The reading.** “A ten per cent fault” makes sense only after saying which one. That is why the fidelity is stated, specifying that it is an average.
:::

```python Four channels and their shapes
from math import sqrt

I, X = ((1, 0), (0, 1)), ((0, 1), (1, 0))
Y, Z = ((0, -1j), (1j, 0)), ((1, 0), (0, -1))

def times(A, B):
    return tuple(tuple(sum(A[i][k] * B[k][j] for k in (0, 1)) for j in (0, 1)) for i in (0, 1))

def scale(c, A):
    return tuple(tuple(c * v for v in row) for row in A)

def channel(K, A):
    end = [[0, 0], [0, 0]]
    for k in K:
        dagger = tuple(tuple(complex(k[j][i]).conjugate() for j in (0, 1)) for i in (0, 1))
        P = times(times(k, A), dagger)
        for i in (0, 1):
            for j in (0, 1):
                end[i][j] += P[i][j]
    return end

def coordinate(A, P):
    M = times(A, P)
    return (M[0][0] + M[1][1]).real

p, a, b = 0.1, sqrt(0.9), sqrt(0.1)
noises = {
    "flip": [scale(a, I), scale(b, X)],
    "sign": [scale(a, I), scale(b, Z)],
    "loss": [scale(sqrt(1 - 3 * p / 4), I)] + [scale(sqrt(p / 4), P) for P in (X, Y, Z)],
    "decay": [((1, 0), (0, a)), ((0, b), (0, 0))],
}
print("noise      kx     ky     kz  centre  fidelity")
for name, K in noises.items():
    centre = channel(K, scale(0.5, I))
    k = [coordinate(channel(K, scale(0.5, P)), P) for P in (X, Y, Z)]
    up = coordinate(centre, Z)
    print(f"{name:8} {k[0]:.3f}  {k[1]:.3f}  {k[2]:.3f}   {up:.3f}   {0.5 + sum(k) / 6:.4f}")
print("ten times the sign:", round(0.8**10, 3))
>>> uscita
noise      kx     ky     kz  centre  fidelity
flip     1.000  0.800  0.800   0.000   0.9333
sign     0.800  0.800  1.000   0.000   0.9333
loss     0.900  0.900  0.900   0.000   0.9500
decay    0.949  0.949  0.900   0.100   0.9662
ten times the sign: 0.107
```

Only the decay moves the centre: towards $\ket0$, because it is the only one of these noises that prefers one state.

## Common mistakes {#errori}

::: errore Sum of the error probabilities
Ten faults at $10\%$ do not lead to $100\%$. The factors multiply, and the result approaches chance without reaching it.
:::

::: errore Testing with basis states only
The sign noise lets $\ket0$ and $\ket1$ through without a scratch, and destroys every superposition. A test in the basis $0,1$ alone declares it absent.
:::

::: errore Increase of entropy attributed to every channel
A state at the centre of the ball, after many decays, is $\ket0$, pure. Losing energy creates order: it is the simplest way of preparing a qubit, one just has to wait. The price is that $\ket1$ and every other state end up at the same point.
:::

## Exercises {#esercizi}

::: esercizio Phase-flip channel [base]
The sign is reversed with probability $15\%$. Where does the state $(0.6,0,0.8)$ end up? With what probability is $0$ read?
>>> soluzione
**The factors.** $(0.7,0.7,1)$: the point goes to $(0.42,0,0.8)$.
---
**The reading.** $\tfrac{1.8}2=0.9$, as before the noise.
:::

::: esercizio Number of gates before depolarisation [base]
A gate loses the state with probability $1\%$. After how many gates is the arrow half as long?
>>> soluzione
**The equation.** $0.99^n=\tfrac12$.
---
**The number.** $n=\tfrac{\ln0.5}{\ln0.99}\approx69$.
:::

::: esercizio Composition of different channels [medio]
A flip at $10\%$ and a decay with $\gamma=0.2$ act one after the other on $\ket1$. Compute the final $z$ in the two orders.
>>> soluzione
**Flip first.** $z=-1\to-0.8\to0.8\cdot(-0.8)+0.2=-0.44$.
---
**Decay first.** $z=-1\to-0.8+0.2=-0.6\to-0.48$.
---
**Why.** The shift $+0.2$ is shortened by the flip only if it has already happened. Among noises that leave the centre fixed, with the same axes, the order is indifferent.
:::

::: esercizio Channel from an interaction with the environment [medio]
An outside qubit is in $\sqrt{1-p}\,\ket0+\sqrt p\,\ket1$ and controls a CNOT on your qubit. Then it is lost. Prove that you undergo a flip with probability $p$.
>>> soluzione
**The state.** $\sqrt{1-p}\,\ket0_e\ket\psi+\sqrt p\,\ket1_eX\ket\psi$.
---
**The sum.** Forgetting the outside: $(1-p)\ket\psi\bra\psi+p\,X\ket\psi\bra\psi X$. The operators are $\sqrt{1-p}\,I$ and $\sqrt p\,X$. $\square$
:::

::: esercizio Universal inversion and complete positivity [avanzato]
A machine that takes every state to its opposite would have factors $(-1,-1,-1)$. Mixing $X$, $Y$ and $Z$ with equal probability, what factors are obtained? With what probability is the outgoing state the opposite of the incoming one?
>>> soluzione
**The factors.** $X$ gives $(1,-1,-1)$, $Y$ gives $(-1,1,-1)$, $Z$ gives $(-1,-1,1)$. The average is $\bigl(-\tfrac13,-\tfrac13,-\tfrac13\bigr)$.
---
**The probability.** The point goes to $-\tfrac13\vect r$, and the opposite is found with probability $\tfrac{1+1/3}2=\tfrac23$.
---
**The limit.** With three factors equal to $-k$ the condition $|k_x+k_y|\le|1+k_z|$ gives $2k\le1-k$, that is $k\le\tfrac13$. Nature grants no better than this. $\square$
:::

## Did you get it? {#domande}

::: domanda Channel with probability one half
The sign between $\ket0$ and $\ket1$ is reversed with probability $\tfrac12$. What remains of $\ket+$?
( ) $\ket+$ half the time, hence half the arrow. | The other times it is $\ket-$, which points the opposite way and cancels.
(x) The centre of the ball, a coin. | The factor is $1-2\cdot\tfrac12=0$.
( ) A zero, because the sign has disappeared. | $z$ stays zero: the state is at the centre.
:::

::: domanda Optimal encoding basis
A cable has factors $(0.3,0.3,0.95)$. You must send an ordinary bit. Which states do you use?
( ) It is the same: what counts is the average fidelity. | The average fidelity says nothing about the direction, and it is the direction that decides.
(x) $\ket0$ and $\ket1$. | They stay at distance $1.9$, and one errs $2.5\%$ of the time.
( ) $\ket+$ and $\ket-$. | Along $x$ the distance falls to $0.6$.
:::

::: domanda Certain error and reversible channel
The cable applies $X$ with probability $100\%$. How noisy is it?
( ) It is the worst possible. | The worst is at $50\%$, where two directions vanish.
( ) About as much as one at $90\%$. | At $90\%$ a factor of modulus $0.8$ remains, a real damage.
(x) Not at all: it is a gate, and is undone with another $X$. | The factors have modulus one, and the ball stays whole.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A noise is a channel: $\rho\mapsto\sum K_k\rho K_k^\dagger$, a sum of stories nobody has seen.
- For a qubit it deforms the ball into an ellipsoid: flip, sign, loss, decay each have their own shape.
- Repeating the noise the factors multiply.
- The average fidelity, $\tfrac12+\tfrac{k_x+k_y+k_z}6$, summarizes and hides the direction.
:::

**Before this lesson**: [Partial trace and reduced states](unit:matrici-densita-e-canali-2); [Gates as rotations of the sphere](unit:porte-a-un-qubit-2).

**After this lesson**: [Relaxation and decoherence](unit:matrici-densita-e-canali-4); [Fidelity and distillation](unit:teletrasporto-e-codifica-superdensa-3), to measure what a damaged pair is worth.

**Further reading**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sections 8.2 and 8.3; K. Kraus, *States, Effects, and Operations*, 1983; V. Bužek, M. Hillery, R. F. Werner, “Optimal manipulations with qubits: universal-NOT gate”, 1999.
