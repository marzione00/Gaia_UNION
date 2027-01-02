---
unit: porte-a-un-qubit-3
titolo: Decomposition into Euler angles
sottotitolo: Composing two turns, and reaching any gate with two axes
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Generic rotations from two axes
A machine can turn the sphere about two axes only, $z$ and $y$, by angles of your choice. You are asked for the gate $H$, which turns about an oblique direction, and then for an arbitrary gate, never seen before. Can it be done? And how many moves are needed?
:::

This is the situation of anyone who programs. A program names gates of every kind, and the machine has two or three. Between them there is a translator, which must find the angles for every gate. The recipe fits in one line, and this lesson explains where it comes from.

## The idea in words {#idea}

::: idea First the pole, then all the rest
You want to place a globe on a table in a precise position. Two things need deciding: where the north pole ends up, and how far the globe is turned about that pole. The pole is set with a tilt and a rotation. The last detail is set **before** tilting, by turning the globe on itself, when the pole is still at the top and does not move.
:::

In all three turns: on itself, tilt, rotation. The axes are two, because the first and third turns are both about the vertical.

The analogy has two limits.

- A globe can be looked at while it turns, and corrected. The angles of a gate are computed beforehand, exactly.
- For the globe the order of the hands matters. In formulas the order is read from right to left: the matrix closest to the state acts first.

## The guided experiment {#esperimento}

In the laboratory the two empty circles say where the wanted gate sends $\ket0$ and $\ket+$. The filled dots say where the three knobs send them.

::: previsione Ineffective rotation on the pole
We want to bring $\ket0$ into its circle. Which knob is useless for this purpose?
(x) The first, about $z$.
( ) The second, about $y$.
( ) The third, about $z$.
( ) All three are needed.
>>> esito
When the first turn acts, $\ket0$ is still on the $z$ axis and stays put. The tilt decides the height of arrival, the third turn the longitude. The first knob serves the second dot, which starts from the equator.
:::

::: laboratorio giri
{"vista":"tregiri","meta":[[1,0,1],180],"angoli":[0,0,0]}
---
The wanted gate is $H$. First set the dot of $\ket0$ with the second and third knobs, then that of $\ket+$ with the first. Repeat with another gate: does the order of the reasoning still work? When you are satisfied, compare with the three angles shown by the button.
:::

Two points in their place fix the whole sphere, as two pins fix a sheet of paper. And two points can always be set with three knobs.

## The formalism {#formalismo}

**Composing two turns.** First we turn by $\alpha$ about $\hat a$, then by $\beta$ about $\hat b$. The result is a single turn, by an angle $\gamma$ found by multiplying the two formulas.

::: legge Composition of two rotations
$$\cos\tfrac\gamma2=\cos\tfrac\alpha2\cos\tfrac\beta2-\sin\tfrac\alpha2\sin\tfrac\beta2\;\hat a\cdot\hat b.$$

If the axes coincide, $\hat a\cdot\hat b=1$ and the angles add. If they are perpendicular, what remains is $\cos\tfrac\gamma2=\cos\tfrac\alpha2\cos\tfrac\beta2$.
:::

Swapping the order leaves the angle equal, and changes the axis. A quarter turn about $x$ and then one about $z$ give $120°$ about the diagonal $(1,1,1)$. In the opposite order we still have $120°$, about $(1,-1,1)$.

**Reaching a gate.** The recipe of the globe, written in formulas, is a factorization.

::: legge Decomposition into three rotations
Every one-qubit gate can be written, up to a common phase, as

$$U=R_z(\varphi)\,R_y(\theta)\,R_z(\lambda),$$

with $\theta$ between $0°$ and $180°$. The same holds for any other pair of perpendicular axes.
:::

The three angles are called **Euler angles**. Multiplying the three matrices and choosing the phase so that the first number is positive gives a form from which the angles are read at a glance.

::: lettura Which angle sits in which place
{"w":456,"h":212,"items":[{"t":"circle","p":[78,92,58],"c":"body"},{"t":"poly","pts":[[54.9,105.7],[62.0,106.3],[69.4,106.7],[77.0,106.9],[84.6,106.8],[92.0,106.5],[99.3,105.9],[106.1,105.0],[112.5,104.0],[118.3,102.7],[123.4,101.3],[127.7,99.7],[131.2,97.9],[133.8,96.1],[135.4,94.2],[136.0,92.3],[135.6,90.3],[134.3,88.4],[132.0,86.5],[128.7,84.8],[124.6,83.1],[119.7,81.6],[114.1,80.3],[107.9,79.2],[101.1,78.3],[94.0,77.7],[86.6,77.3],[79.0,77.1],[71.4,77.2],[64.0,77.5],[56.7,78.1],[49.9,79.0],[43.5,80.0],[37.7,81.3],[32.6,82.7],[28.3,84.3],[24.8,86.1],[22.2,87.9],[20.6,89.8],[20.0,91.7],[20.4,93.7],[21.7,95.6],[24.0,97.5],[27.3,99.2],[31.4,100.9],[36.3,102.4],[41.9,103.7],[48.1,104.8],[54.9,105.7]],"c":"muted","w":1.2},{"t":"poly","pts":[[78.0,35.9],[84.9,37.2],[91.8,39.4],[98.4,42.5],[104.6,46.4],[110.4,51.2],[115.6,56.6],[120.2,62.6],[124.1,69.1],[127.1,76.0],[129.4,83.2],[130.7,90.6],[131.2,97.9],[130.7,105.2],[129.4,112.2],[127.1,118.9],[124.1,125.2],[120.2,130.8],[115.6,135.8],[110.4,140.1],[104.6,143.5],[98.4,146.1],[91.8,147.7],[84.9,148.3],[78.0,148.1],[71.1,146.8],[64.2,144.6],[57.6,141.5],[51.4,137.6],[45.6,132.8],[40.4,127.4],[35.8,121.4],[31.9,114.9],[28.9,108.0],[26.6,100.8],[25.3,93.4],[24.8,86.1],[25.3,78.8],[26.6,71.8],[28.9,65.1],[31.9,58.8],[35.8,53.2],[40.4,48.2],[45.6,43.9],[51.4,40.5],[57.6,37.9],[64.2,36.3],[71.1,35.7],[78.0,35.9]],"c":"muted","w":1.2},{"t":"poly","pts":[[67.6,48.1],[69.2,48.3],[70.8,48.4],[72.5,48.5],[74.1,48.6],[75.8,48.6],[77.5,48.7],[79.3,48.6],[81.0,48.6],[82.6,48.5],[84.3,48.5],[86.0,48.3],[87.6,48.2],[89.1,48.0],[90.7,47.8],[92.1,47.6],[93.5,47.3],[94.9,47.1],[96.1,46.8],[97.3,46.5],[98.4,46.1],[99.4,45.8],[100.4,45.4],[101.2,45.0],[101.9,44.6]],"c":"force3","w":3,"parte":"l"},{"t":"arrow","p":[78,92,78.0,35.9],"c":"force","w":2.8},{"t":"text","p":[78,178],"s":"λ","size":20,"c":"force3","i":true,"parte":"l"},{"t":"text","p":[78,200],"s":"on itself","size":14,"c":"force3","parte":"l"},{"t":"arrow","p":[144,92,164,92],"c":"muted","w":2},{"t":"circle","p":[228,92,58],"c":"body"},{"t":"poly","pts":[[204.9,105.7],[212.0,106.3],[219.4,106.7],[227.0,106.9],[234.6,106.8],[242.0,106.5],[249.3,105.9],[256.1,105.0],[262.5,104.0],[268.3,102.7],[273.4,101.3],[277.7,99.7],[281.2,97.9],[283.8,96.1],[285.4,94.2],[286.0,92.3],[285.6,90.3],[284.3,88.4],[282.0,86.5],[278.7,84.8],[274.6,83.1],[269.7,81.6],[264.1,80.3],[257.9,79.2],[251.1,78.3],[244.0,77.7],[236.6,77.3],[229.0,77.1],[221.4,77.2],[214.0,77.5],[206.7,78.1],[199.9,79.0],[193.5,80.0],[187.7,81.3],[182.6,82.7],[178.3,84.3],[174.8,86.1],[172.2,87.9],[170.6,89.8],[170.0,91.7],[170.4,93.7],[171.7,95.6],[174.0,97.5],[177.3,99.2],[181.4,100.9],[186.3,102.4],[191.9,103.7],[198.1,104.8],[204.9,105.7]],"c":"muted","w":1.2},{"t":"poly","pts":[[228.0,35.9],[234.9,37.2],[241.8,39.4],[248.4,42.5],[254.6,46.4],[260.4,51.2],[265.6,56.6],[270.2,62.6],[274.1,69.1],[277.1,76.0],[279.4,83.2],[280.7,90.6],[281.2,97.9],[280.7,105.2],[279.4,112.2],[277.1,118.9],[274.1,125.2],[270.2,130.8],[265.6,135.8],[260.4,140.1],[254.6,143.5],[248.4,146.1],[241.8,147.7],[234.9,148.3],[228.0,148.1],[221.1,146.8],[214.2,144.6],[207.6,141.5],[201.4,137.6],[195.6,132.8],[190.4,127.4],[185.8,121.4],[181.9,114.9],[178.9,108.0],[176.6,100.8],[175.3,93.4],[174.8,86.1],[175.3,78.8],[176.6,71.8],[178.9,65.1],[181.9,58.8],[185.8,53.2],[190.4,48.2],[195.6,43.9],[201.4,40.5],[207.6,37.9],[214.2,36.3],[221.1,35.7],[228.0,35.9]],"c":"muted","w":1.2},{"t":"poly","pts":[[228.0,35.9],[227.1,36.5],[226.2,37.2],[225.2,38.0],[224.3,38.8],[223.4,39.8],[222.5,40.8],[221.6,41.9],[220.7,43.1],[219.9,44.4],[219.0,45.7],[218.2,47.1],[217.3,48.6],[216.5,50.2],[215.7,51.8],[214.9,53.5],[214.2,55.2],[213.5,57.0],[212.8,58.9],[212.1,60.8],[211.4,62.8],[210.8,64.8],[210.2,66.8],[209.6,68.9],[209.1,71.1]],"c":"force2","w":3.4,"parte":"t"},{"t":"arrow","p":[228,92,209.1,71.1],"c":"force","w":2.8},{"t":"text","p":[228,178],"s":"θ","size":20,"c":"force2","i":true,"parte":"t"},{"t":"text","p":[228,200],"s":"tilt","size":14,"c":"force2","parte":"t"},{"t":"arrow","p":[294,92,314,92],"c":"muted","w":2},{"t":"circle","p":[378,92,58],"c":"body"},{"t":"poly","pts":[[354.9,105.7],[362.0,106.3],[369.4,106.7],[377.0,106.9],[384.6,106.8],[392.0,106.5],[399.3,105.9],[406.1,105.0],[412.5,104.0],[418.3,102.7],[423.4,101.3],[427.7,99.7],[431.2,97.9],[433.8,96.1],[435.4,94.2],[436.0,92.3],[435.6,90.3],[434.3,88.4],[432.0,86.5],[428.7,84.8],[424.6,83.1],[419.7,81.6],[414.1,80.3],[407.9,79.2],[401.1,78.3],[394.0,77.7],[386.6,77.3],[379.0,77.1],[371.4,77.2],[364.0,77.5],[356.7,78.1],[349.9,79.0],[343.5,80.0],[337.7,81.3],[332.6,82.7],[328.3,84.3],[324.8,86.1],[322.2,87.9],[320.6,89.8],[320.0,91.7],[320.4,93.7],[321.7,95.6],[324.0,97.5],[327.3,99.2],[331.4,100.9],[336.3,102.4],[341.9,103.7],[348.1,104.8],[354.9,105.7]],"c":"muted","w":1.2},{"t":"poly","pts":[[378.0,35.9],[384.9,37.2],[391.8,39.4],[398.4,42.5],[404.6,46.4],[410.4,51.2],[415.6,56.6],[420.2,62.6],[424.1,69.1],[427.1,76.0],[429.4,83.2],[430.7,90.6],[431.2,97.9],[430.7,105.2],[429.4,112.2],[427.1,118.9],[424.1,125.2],[420.2,130.8],[415.6,135.8],[410.4,140.1],[404.6,143.5],[398.4,146.1],[391.8,147.7],[384.9,148.3],[378.0,148.1],[371.1,146.8],[364.2,144.6],[357.6,141.5],[351.4,137.6],[345.6,132.8],[340.4,127.4],[335.8,121.4],[331.9,114.9],[328.9,108.0],[326.6,100.8],[325.3,93.4],[324.8,86.1],[325.3,78.8],[326.6,71.8],[328.9,65.1],[331.9,58.8],[335.8,53.2],[340.4,48.2],[345.6,43.9],[351.4,40.5],[357.6,37.9],[364.2,36.3],[371.1,35.7],[378.0,35.9]],"c":"muted","w":1.2},{"t":"poly","pts":[[359.1,71.1],[361.3,71.3],[363.6,71.5],[365.9,71.7],[368.3,71.8],[370.6,71.9],[373.0,72.0],[375.5,72.0],[377.9,72.1],[380.3,72.1],[382.7,72.0],[385.1,71.9],[387.5,71.8],[389.8,71.7],[392.2,71.5],[394.5,71.3],[396.7,71.1],[398.9,70.8],[401.0,70.5],[403.1,70.2],[405.1,69.9],[407.1,69.5],[409.0,69.1],[410.8,68.7],[412.5,68.3]],"c":"accent","w":3.4,"parte":"f"},{"t":"arrow","p":[378,92,412.5,68.3],"c":"force","w":2.8},{"t":"text","p":[378,178],"s":"φ","size":20,"c":"accent","i":true,"parte":"f"},{"t":"text","p":[378,200],"s":"longitude","size":14,"c":"accent","parte":"f"},{"t":"text","p":[78,18],"s":"|0⟩","size":15,"c":"force"}]}
---
$$U(\parte{t}{\theta},\parte{f}{\varphi},\parte{l}{\lambda})=\begin{pmatrix}\cos\tfrac{\parte{t}{\theta}}2&-e^{i\parte{l}{\lambda}}\sin\tfrac{\parte{t}{\theta}}2\\e^{i\parte{f}{\varphi}}\sin\tfrac{\parte{t}{\theta}}2&e^{i(\parte{f}{\varphi}+\parte{l}{\lambda})}\cos\tfrac{\parte{t}{\theta}}2\end{pmatrix}$$

[l] $\lambda$ : first turn, on itself: $\ket0$ does not feel it
[t] $\theta$ : second turn, the tilt: it decides the moduli
[f] $\varphi$ : third turn, the longitude where $\ket0$ arrives
:::

The method for an arbitrary matrix has three steps.

1. Find $\theta$ from the modulus of the first number: $\cos\tfrac\theta2=|u_{00}|$.
2. Find $\varphi$ from the first column: phase of $u_{10}$ minus phase of $u_{00}$.
3. Find $\lambda$ from the first row: phase of $-u_{01}$ minus phase of $u_{00}$.

If $\theta=0$ the tilt is missing, and the two turns about $z$ merge: only $\varphi+\lambda$ matters.

**With the gates of a real machine.** In superconducting processors a turn about $z$ is made without touching the qubit: the phase of the following pulses is changed, as one who moves the origin of the angles instead of moving the object. It takes no time and is practically exact. The other available gate is $\sqrt X$. The two together are enough:

$$U(\theta,\varphi,\lambda)=R_z(\varphi+\pi)\;\sqrt X\;R_z(\theta+\pi)\;\sqrt X\;R_z(\lambda)\qquad\text{up to a phase}.$$

Every one-qubit gate thus costs two pulses at most. The angle $\theta$, which in the recipe was a tilt, has become a phase delay between two pulses that are always the same. A machine that has to calibrate one pulse only is easier to keep precise than one that has to calibrate infinitely many.

::: approfondimento Insufficiency of two rotations
Two knobs give two numbers, and a gate asks for three. With $R_y(\theta)R_z(\lambda)$, for example, the state $\ket0$ always ends on the circle through $\ket0$, $\ket+$, $\ket1$ and $\ket-$. The gates that send it elsewhere stay out. To prepare a **state** starting from $\ket0$, instead, two turns are enough: a state is a point, and asks for two numbers.
:::

## The proofs {#dimostrazione}

**The angle of the composition.** Write the two turns with $\Sigma_a=\hat a\cdot\vec\sigma$ and $\Sigma_b=\hat b\cdot\vec\sigma$. The product is

$$\cos\tfrac\alpha2\cos\tfrac\beta2\,I-\sin\tfrac\alpha2\sin\tfrac\beta2\,\Sigma_b\Sigma_a-i\bigl(\cdots\bigr),$$

where the dots contain $\Sigma_a$ and $\Sigma_b$, which have zero trace. The trace of $\Sigma_b\Sigma_a$ is $2\,\hat a\cdot\hat b$, because the products of two different Pauli matrices have zero trace and the squares equal $I$. Half the trace of a turn is the cosine of half the angle, and the formula follows. Swapping the two turns leaves the trace unchanged. $\square$

**Three turns are enough.** Let $U$ be the wanted gate, and let $P$ be the point where it sends $\ket0$. Choose $\theta$ and $\varphi$ so that $V=R_z(\varphi)R_y(\theta)$ takes $\ket0$ to $P$: the tilt gives the height, the turn about $z$ the longitude. The gate $V^\dagger U$ then takes $\ket0$ to $P$ and back to $\ket0$. A turn that leaves $\ket0$ still has $z$ as its axis, so $V^\dagger U=R_z(\lambda)$ for some $\lambda$, and $U=V\,R_z(\lambda)$. $\square$

## Worked examples {#esempi}

::: esempio Euler angles of $H$
Find $\theta$, $\varphi$ and $\lambda$ for $H=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.

**The first step.** $\cos\tfrac\theta2=\tfrac1{\sqrt2}$, so $\theta=90°$.

**The second.** $u_{10}$ and $u_{00}$ are both positive: $\varphi=0°$.

**The third.** $-u_{01}$ is negative: $\lambda=180°$.

**The check.** $H=R_y(90°)\,Z$: first $Z$, then a quarter turn about $y$. $\ket0$ stays put and then goes down to $\ket+$. $\ket+$ becomes $\ket-$ and then goes up to $\ket0$.
:::

::: esempio Euler angles of $\sqrt X$
Do the same with $\sqrt X=\tfrac12\begin{pmatrix}1+i&1-i\\1-i&1+i\end{pmatrix}$, which has a phase in the first number too.

**The modulus.** $|u_{00}|=\tfrac1{\sqrt2}$, so $\theta=90°$.

**The phases.** $u_{00}$ has phase $45°$, $u_{10}$ has phase $-45°$, $-u_{01}=\tfrac{-1+i}2$ has phase $135°$.

**The angles.** $\varphi=-45°-45°=-90°$ and $\lambda=135°-45°=90°$.

**The reading.** $\sqrt X=R_z(-90°)R_y(90°)R_z(90°)$: we turn the sphere so that $x$ takes the place of $y$, make the quarter turn about $y$, and put it back. It is the general way to change the axis of a turn.
:::

::: esempio Composition of two quarter turns
We make a quarter turn about $x$ and then one about $z$. By how much does the result turn?

**The formula.** The axes are perpendicular: $\cos\tfrac\gamma2=\cos45°\cos45°=\tfrac12$, so $\gamma=120°$.

**The check.** A turn of $120°$ repeated three times puts everything back in place. The pair “$\sqrt X$, then $S$”, repeated three times, thus leaves every state as it was.

**The reading.** Two turns of $90°$ never give $180°$ if the axes are perpendicular. Angles add only about the same axis.
:::

```python From the matrix to the angles, and back with the square root of X
from cmath import exp, phase, pi
from math import acos, cos, degrees, sin

RX = [[(1 + 1j) / 2, (1 - 1j) / 2], [(1 - 1j) / 2, (1 + 1j) / 2]]

def per(*matrices):
    r = [[1, 0], [0, 1]]
    for m in matrices:
        r = [[sum(r[i][k] * m[k][j] for k in (0, 1)) for j in (0, 1)] for i in (0, 1)]
    return r

def rz(a):
    return [[exp(-1j * a / 2), 0], [0, exp(1j * a / 2)]]

def ry(a):
    return [[cos(a / 2), -sin(a / 2)], [sin(a / 2), cos(a / 2)]]

def angles(u):
    t = 2 * acos(min(1, abs(u[0][0])))
    return t, phase(u[1][0]) - phase(u[0][0]), phase(-u[0][1]) - phase(u[0][0])

def same(a, b):
    # same gate up to a phase: the inner product has the largest modulus
    return abs(sum(a[i][j].conjugate() * b[i][j] for i in (0, 1) for j in (0, 1))) > 2 - 1e-9

h = [[0.5 ** 0.5, 0.5 ** 0.5], [0.5 ** 0.5, -(0.5 ** 0.5)]]
odd = per(rz(0.3), RX, rz(1.1), h, rz(2.0))
for name, u in (("H", h), ("root of X", RX), ("any gate", odd)):
    t, f, l = angles(u)
    three = per(rz(f), ry(t), rz(l))
    real = per(rz(f + pi), RX, rz(t + pi), RX, rz(l))
    print(f"{name:14}" + "".join(f"{degrees(v) % 360:7.1f}" for v in (t, f, l)), same(u, three), same(u, real))
>>> uscita
H                90.0    0.0  180.0 True True
root of X        90.0  270.0   90.0 True True
any gate         27.0   17.2   24.6 True True
```

The three columns are $\theta$, $\varphi$ and $\lambda$ in degrees, between $0$ and $360$. The two “True” say that the gate is rebuilt both with three turns about $z$ and $y$, and with two $\sqrt X$ and three turns about $z$.

## Common mistakes {#errori}

::: errore Matrix product read from the left
In $R_z(\varphi)R_y(\theta)R_z(\lambda)$ the first to act is $R_z(\lambda)$, which is written last. In the drawing of a circuit the opposite happens: the first gate is on the left. Whoever copies a formula into a circuit must reverse the order.
:::

::: errore Sum of angles about different axes
$R_x(30°)$ and then $R_y(30°)$ make a turn of about $42°$, about an oblique axis. The sum holds for turns about the same axis; with very small angles turns compose almost like vectors.
:::

::: errore Counting gates instead of pulses
A circuit with ten gates about $z$ and one $\sqrt X$ lasts as long as one $\sqrt X$. To estimate the time on a superconducting machine one counts the pulses.
:::

## Exercises {#esercizi}

::: esercizio Preparation of an equatorial state [base]
Starting from $\ket0$ you want to reach $\ket i$, which is on the equator at $90°$ from $\ket+$. Which turns about $y$ and $z$ do you use, and in which order?
>>> soluzione
**The tilt.** $R_y(90°)$ takes $\ket0$ to $\ket+$.
---
**The longitude.** $R_z(90°)$, that is $S$, takes $\ket+$ to $\ket i$. In the reverse order the turn about $z$ would be wasted, because $\ket0$ is on the axis.
:::

::: esercizio Euler angles of $X$ [base]
Find $\theta$, $\varphi$ and $\lambda$ for $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. The first number is zero: which phase do you give it?
>>> soluzione
**The tilt.** $\cos\tfrac\theta2=0$, so $\theta=180°$.
---
**The phases.** A zero can have whichever phase one prefers. With $0°$ we get $\varphi=0°$, because $u_{10}=1$, and $\lambda=180°$, because $-u_{01}=-1$. So $X=R_y(180°)R_z(180°)$, up to a phase.
---
**The remark.** When $\theta=180°$ only the difference $\varphi-\lambda$ matters: $\varphi=90°$, $\lambda=-90°$ works too.
:::

::: esercizio Rotation about $x$ with $H$ and $R_z$ [medio]
The machine turns only about $z$ and can do the gate $H$. Write a circuit for a turn of $40°$ about $x$, and one for the same turn about $y$ if you also have $S$ and $S^\dagger$.
>>> soluzione
**About x.** $H$ swaps $z$ and $x$: $R_x(40°)=H\,R_z(40°)\,H$.
---
**About y.** $S$ takes the $x$ axis to the $y$ axis: $R_y(40°)=S\,R_x(40°)\,S^\dagger=S\,H\,R_z(40°)\,H\,S^\dagger$. In the circuit we start from $S^\dagger$.
:::

::: esercizio Duration of a pulse sequence [medio]
On a machine $\sqrt X$ lasts $30$ nanoseconds and a turn about $z$ takes no time. How long does an arbitrary one-qubit gate take at most? And $T$? And $H$? Hint: with $\theta=90°$ one pulse is enough, because $R_y(90°)=R_z(90°)\sqrt X R_z(-90°)$.
>>> soluzione
**The maximum.** Two pulses: $60$ nanoseconds.
---
**T.** It is a turn about $z$: zero.
---
**H.** $H=R_y(90°)Z$, and $R_y(90°)$ needs a single pulse: $30$ nanoseconds. For the same reason every gate that sends $\ket0$ to the equator costs one pulse.
:::

::: esercizio Decomposition with oblique axes [avanzato]
A machine turns about two axes that form an angle of $30°$. With three turns can $\ket0$, which lies on the first axis, still be taken to any point? If not, what is the remedy?
>>> soluzione
**How far it tilts.** The first turn leaves $\ket0$ still. The second, about an axis at $30°$, makes it run on a circle that gets at most $60°$ away from the pole. The third changes the longitude.
---
**The answer.** Points up to $60°$ from the pole are reached, and the others stay out.
---
**The remedy.** Alternate further turns: every extra pair goes another $60°$ away. With three tilts one gets to $180°$, hence to any point, and seven turns are needed instead of three.
:::

## Did you get it? {#domande}

::: domanda Pairs of commuting gates
Which pair of gates gives the same transformation of the sphere in both orders?
(x) $S$ and $T$. | Both turn about $z$, and the angles add in either order.
( ) $\sqrt X$ and $S$. | Two quarter turns about perpendicular axes: the axis of the result changes.
( ) $H$ and $T$. | The axes are different, and one angle differs from half a turn.
:::

::: domanda Last rotation and reading probabilities
A circuit starts from $\ket0$, applies $R_z(\varphi)R_y(\theta)R_z(\lambda)$ and measures at once, in the basis $\ket0$, $\ket1$. Which angles affect the probabilities?
( ) All three. | Two act about the axis of the measurement or of the preparation.
(x) Only $\theta$. | $\lambda$ acts when the state is on the axis, $\varphi$ just before a measurement along $z$.
( ) $\theta$ and $\varphi$. | $\varphi$ changes the longitude, which this measurement ignores.
:::

::: domanda Role of the two equal pulses
In the recipe with $\sqrt X$ the angle $\theta$ can be anything, yet the pulses are always two and always equal. Where is $\theta$?
(x) In the phase difference between the two pulses. | The turn about $z$ placed in between decides how much the second pulse adds to or takes from the first.
( ) In the height of the pulses. | The height too is calibrated once and for all.
( ) In the duration of the second pulse. | The duration is fixed: this is the advantage of the recipe.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Two turns in a row are a single turn: the angle is found with $\cos\tfrac\gamma2$, the axis depends on the order.
- Every one-qubit gate is $R_z(\varphi)R_y(\theta)R_z(\lambda)$, up to a common phase.
- $\theta$ is read from the moduli of the matrix, $\varphi$ and $\lambda$ from the phases.
- Superconducting machines use two $\sqrt X$ pulses and three turns about $z$, which are free.
- To turn about another axis: bring the axis to the right place, turn, go back.
:::

**Before this lesson**: [Gates as rotations of the sphere](unit:porte-a-un-qubit-2).

**After this lesson**: [Composite pulses](unit:porte-a-un-qubit-4); [Decomposition of controlled gates](unit:universalita-e-compilazione-2), which uses these three angles for controlled gates.

**Further reading**: M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, theorem 4.1; D. McKay and others, “Efficient Z gates for quantum computing”, 2017.
