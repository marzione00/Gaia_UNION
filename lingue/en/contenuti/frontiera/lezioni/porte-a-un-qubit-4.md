---
unit: porte-a-un-qubit-4
titolo: Composite pulses
sottotitolo: Faulty pushes, composite pulses and echoes
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Systematic calibration error
Your machine makes the gate $X$ with a pulse that should turn by $180°$. The height of the pulse is $5\%$ too large, and nobody has told you. A single gate errs six times in a thousand: it is hardly noticeable. Your program contains twenty of them in a row, which should cancel in pairs. What do you read at the end?
:::

You read $1$, always, when you should read $0$. A tiny error, repeated stubbornly, has become complete. The same mechanism has a good side: what adds up can also be made to subtract. With three faulty pulses in place of one we get an almost perfect gate, without knowing how large the error is.

## The idea in words {#idea}

::: idea The step that is too long
A traveller takes steps that are $5\%$ too long and does not know it. Always walking north, the error grows by the day. Walking north and then south, the traveller returns exactly to the start, whatever the length of the steps. The error is still there, and the route has cancelled it.
:::

An error that repeats itself identically is called **coherent**: it has a direction, and a well-chosen route turns it against itself. An error that changes at random each time has no direction to exploit.

The analogy has two limits.

- The traveller goes back and has travelled for nothing. With turns one can reach the destination **and** correct, because on the sphere there are two perpendicular directions to move in.
- On the ground steps add up. On the sphere turns compose, and a correction works well only for small errors.

## The guided experiment {#esperimento}

In the laboratory a slider changes the error of the push. The blue path is the half turn in one pulse, the orange one the same half turn in three pulses: a quarter turn about $x$, half a turn about $y$, another quarter about $x$. The error is the same for all pulses.

::: previsione Accumulation of errors in a composite pulse
Every pulse turns $10\%$ too far. A half turn in one pulse fails $2.4\%$ of the time. And the one in three pulses?
( ) About three times as much: three pulses, three errors.
( ) About twice as much, because the total angle is double.
( ) The same.
(x) Forty times less.
>>> esito
The first quarter turn goes a little beyond the equator. The half turn about $y$ flips the sphere, and the excess becomes a deficit: the point is a little above the equator. The last quarter, which is again too long, makes up the difference. It fails $0.06\%$ of the time.
:::

::: laboratorio giri
{"vista":"impulsi","errore":10}
---
Take the error to $5\%$, then to $20\%$, and write down the two probabilities. What is the relation between the first and the second? What changes with a negative error, that is with pushes that are too weak?
:::

The second probability is the **square** of the first. One failure in a hundred becomes one in ten thousand. The outward paths differ for every error, and almost all end at the same point.

## The formalism {#formalismo}

Let $\epsilon$ be the excess fraction of a turn: $0.05$ for the initial problem. A half turn becomes a turn of $180°(1+\epsilon)$.

::: legge Accumulation of errors
Let $\delta$ be the small excess angle of each gate. After $N$ gates the probability of error is about

- $\Bigl(\dfrac{N\delta}2\Bigr)^2$ if the excess is always the same, about the same axis;
- $N\Bigl(\dfrac\delta2\Bigr)^2$ if the sign of the excess changes at random each time.
:::

In the first case the **angles** add, in the second the **probabilities**. A hundred coherent errors weigh as much as ten thousand random ones. It is the same comparison between amplitudes and probabilities met with the [paths of an electron](unit:doppia-fenditura-e-ampiezze-2).

**The composite pulse.** The row “quarter turn about $x$, half turn about $y$, quarter turn about $x$” was proposed by Malcolm Levitt and Ray Freeman in $1979$ for magnetic resonance. There the problem is unavoidable: in a large sample the field is stronger on one side than on the other, and no calibration can suit all the atoms.

::: lettura The error that gets squared
{"w":444,"h":240,"items":[{"t":"line","p":[68.4,186,375.6,186],"c":"muted","w":1.4},{"t":"line","p":[222,186,222,28.5],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[94.0,42.8],[98.3,51.9],[102.5,60.7],[106.8,69.2],[111.1,77.5],[115.3,85.5],[119.6,93.2],[123.9,100.7],[128.1,107.8],[132.4,114.6],[136.7,121.2],[140.9,127.4],[145.2,133.3],[149.5,139.0],[153.7,144.3],[158.0,149.3],[162.3,154.0],[166.5,158.4],[170.8,162.4],[175.1,166.2],[179.3,169.6],[183.6,172.7],[187.9,175.5],[192.1,178.0],[196.4,180.1],[200.7,181.9],[204.9,183.4],[209.2,184.5],[213.5,185.3],[217.7,185.8],[222.0,186.0],[226.3,185.8],[230.5,185.3],[234.8,184.5],[239.1,183.4],[243.3,181.9],[247.6,180.1],[251.9,178.0],[256.1,175.5],[260.4,172.7],[264.7,169.6],[268.9,166.2],[273.2,162.4],[277.5,158.4],[281.7,154.0],[286.0,149.3],[290.3,144.3],[294.5,139.0],[298.8,133.3],[303.1,127.4],[307.3,121.2],[311.6,114.6],[315.9,107.8],[320.1,100.7],[324.4,93.2],[328.7,85.5],[332.9,77.5],[337.2,69.2],[341.5,60.7],[345.7,51.9],[350.0,42.8]],"c":"force","w":3.2,"parte":"u"},{"t":"poly","pts":[[68.4,158.5],[73.5,161.8],[78.6,164.8],[83.8,167.6],[88.9,170.1],[94.0,172.3],[99.1,174.3],[104.2,176.1],[109.4,177.7],[114.5,179.1],[119.6,180.3],[124.7,181.3],[129.8,182.2],[135.0,183.0],[140.1,183.6],[145.2,184.2],[150.3,184.6],[155.4,185.0],[160.6,185.2],[165.7,185.5],[170.8,185.6],[175.9,185.8],[181.0,185.8],[186.2,185.9],[191.3,186.0],[196.4,186.0],[201.5,186.0],[206.6,186.0],[211.8,186.0],[216.9,186.0],[222.0,186.0],[227.1,186.0],[232.2,186.0],[237.4,186.0],[242.5,186.0],[247.6,186.0],[252.7,186.0],[257.8,185.9],[263.0,185.8],[268.1,185.8],[273.2,185.6],[278.3,185.5],[283.4,185.2],[288.6,185.0],[293.7,184.6],[298.8,184.2],[303.9,183.6],[309.0,183.0],[314.2,182.2],[319.3,181.3],[324.4,180.3],[329.5,179.1],[334.6,177.7],[339.8,176.1],[344.9,174.3],[350.0,172.3],[355.1,170.1],[360.2,167.6],[365.4,164.8],[370.5,161.8],[375.6,158.5]],"c":"accent","w":3.2,"parte":"t"},{"t":"line","p":[94.0,111.0,350.0,111.0],"c":"muted","w":1},{"t":"text","p":[86.0,116.0],"s":"5%","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[320.4,46.5],"s":"one pulse","size":15,"c":"force","a":"end","parte":"u"},{"t":"text","p":[392.2,151.5],"s":"three pulses","size":15,"c":"accent","a":"end","parte":"t"},{"t":"text","p":[222,228],"s":"error ε of the push","size":14.5,"c":"force2","parte":"e"},{"t":"text","p":[28,30],"s":"probability of failing","size":14,"c":"muted","a":"start"},{"t":"line","p":[94.0,182,94.0,190],"c":"muted","w":1.4},{"t":"text","p":[94.0,206],"s":"−20%","size":13.5,"c":"muted"},{"t":"line","p":[158.0,182,158.0,190],"c":"muted","w":1.4},{"t":"text","p":[158.0,206],"s":"−10%","size":13.5,"c":"muted"},{"t":"line","p":[222,182,222,190],"c":"muted","w":1.4},{"t":"text","p":[222,206],"s":"0%","size":13.5,"c":"muted"},{"t":"line","p":[286.0,182,286.0,190],"c":"muted","w":1.4},{"t":"text","p":[286.0,206],"s":"10%","size":13.5,"c":"muted"},{"t":"line","p":[350.0,182,350.0,190],"c":"muted","w":1.4},{"t":"text","p":[350.0,206],"s":"20%","size":13.5,"c":"muted"}]}
---
$$P_{\parte{u}{1}}=\sin^2\frac{\pi\,\parte{e}{\epsilon}}2\qquad P_{\parte{t}{3}}=\sin^4\frac{\pi\,\parte{e}{\epsilon}}2=P_{\parte{u}{1}}^{\,2}$$

[e] $\epsilon$ : the excess or missing fraction of a turn, equal for all pulses
[u] one pulse : the probability of not reaching $\ket1$ grows at once
[t] three pulses : the curve stays flat around zero
:::

There is a price. The three pulses last twice as long, and they work well for whoever starts from $\ket0$. Starting from a state of the equator the row leaves a small phase error. Longer rows exist that correct every start.

**The echo.** Another coherent error is **drift**: while it waits, the qubit turns by itself about $z$, because the frequency of the machine differs a little from its own. If one waits a time $t$, applies $X$, and waits another time $t$, the second drift cancels the first, because $X$ has flipped the sphere:

$$R_z(\varphi)\,X\,R_z(\varphi)=X.$$

The angle $\varphi$ is gone, whatever it was. Erwin Hahn discovered the effect in $1950$, again with magnetic resonance: after the initial signal, by then extinguished, a second one appeared out of nowhere. For this reason he called it an echo.

::: approfondimento Amplification and measurement of a coherent error
An excess of $0.1\%$ on a single gate changes the probabilities by about two millionths, and hundreds of thousands of trials would be needed to notice it. So long rows are made: after a hundred $X$ the excess is $18°$, and the probability changes by $2.4\%$. The same accumulation that ruins programs makes calibration precise.

To have a single number that sums up all the errors one runs rows of gates drawn at random, which in theory lead back to $\ket0$, and looks at how often they succeed as the length grows. The random directions mix the coherent errors, and the decline becomes regular.
:::

## The proofs {#dimostrazione}

**One pulse.** From $\ket0$ a turn of $180°+2\eta$ about $x$, with $\eta=90°\cdot\epsilon$, takes the point to the height $\cos(180°+2\eta)=-\cos2\eta$. The probability of reading $0$ is $\tfrac12(1-\cos2\eta)=\sin^2\eta$.

**Three pulses.** Let us follow the point $(x,y,z)$.

The first pulse turns by $90°+\eta$ about $x$, and takes $(0,0,1)$ to $(0,-\cos\eta,-\sin\eta)$: just below the equator.

The second turns by $180°+2\eta$ about $y$. The $y$ stays as it was, and $z$ becomes $-\sin\eta\cdot\cos(180°+2\eta)=\sin\eta\cos2\eta$: just above.

The third turns again by $90°+\eta$ about $x$. The final height is

$$z=-\cos\eta\cos\eta-\sin\eta\cos2\eta\,\sin\eta=-\cos^2\eta-\sin^2\eta\,(1-2\sin^2\eta)=-1+2\sin^4\eta.$$

The probability of reading $0$ is $\tfrac12(1+z)=\sin^4\eta$, the square of the previous one. $\square$

**The echo.** $X$ is half a turn about $x$ and flips the axis $z$, so $X\,R_z(\varphi)\,X=R_z(-\varphi)$. Multiplying on the right by $X$ gives $X\,R_z(\varphi)=R_z(-\varphi)\,X$, and

$$R_z(\varphi)\,X\,R_z(\varphi)=R_z(\varphi)\,R_z(-\varphi)\,X=X.\quad\square$$

## Worked examples {#esempi}

::: esempio Coherent error after twenty gates
Every $X$ turns by $189°$ instead of $180°$. After twenty gates on $\ket0$, what is read? And if the excesses had random signs?

**The excess.** $20\cdot9°=180°$: a whole half turn too many. Twenty correct half turns would lead back to $\ket0$, the excess leads to $\ket1$.

**With random signs.** Each gate adds $\sin^24.5°\approx0.62\%$: in all about $12\%$.

**The reading.** The same gate, with the same error, can give $12\%$ or $100\%$ of mistakes. Besides how much a single gate errs, one must say whether the errors agree with each other.
:::

::: esempio Cancellation with alternating directions
The programmer can choose whether to make $X$ by turning forwards or backwards, that is $R_x(180°)$ or $R_x(-180°)$. What happens when they alternate?

**A pair.** $+189°$ and then $-189°$: zero, whatever the excess.

**Twenty gates.** Ten pairs, ten zeros: $0$ is read with certainty.

**The reading.** On the sphere the two half turns are the same gate. The choice between them is free, and it is worth the difference between $100\%$ and $0\%$ error.
:::

::: esempio Spin echo on five atoms
Five atoms start from $\ket+$ and drift by $-70°$, $-30°$, $10°$, $40°$ and $80°$ in a certain time. What is the mean of $x$, that is the signal, after two such times? And with an echo halfway?

**Without an echo.** The angles double, and the mean of the cosines is $\tfrac15(-0.766+0.5+0.940+0.174-0.940)\approx-0.02$: the signal has vanished.

**With the echo.** Every atom returns to $\ket+$: the signal is $1$.

**The reading.** In the first case the information was still all there, scattered among the atoms. The echo works because every atom always drifts at the same speed. If the speed changes in the meantime, part of the signal is truly lost.
:::

```python How much three pulses gain
from math import cos, pi, sin

def turn(point, axis, a):
    x, y, z = point
    if axis == "x":
        return x, y * cos(a) - z * sin(a), y * sin(a) + z * cos(a)
    return z * sin(a) + x * cos(a), y, z * cos(a) - x * sin(a)

def fails(row, error):
    p = (0.0, 0.0, 1.0)
    for axis, amount in row:
        p = turn(p, axis, amount * (1 + error))
    return (1 + p[2]) / 2

one = [("x", pi)]
three = [("x", pi / 2), ("y", pi), ("x", pi / 2)]
print("error    one pulse   3 pulses    20 equal gates")
for e in (0.01, 0.02, 0.05, 0.10, 0.20):
    twenty = abs(round(1 - fails(one * 20, e), 9))
    print(f"{e:6.0%} {fails(one, e):11.4%} {fails(three, e):11.6%} {twenty:14.1%}")
>>> uscita
error    one pulse   3 pulses    20 equal gates
    1%     0.0247%   0.000006%           9.5%
    2%     0.0987%   0.000097%          34.5%
    5%     0.6156%   0.003789%         100.0%
   10%     2.4472%   0.059887%           0.0%
   20%     9.5492%   0.911863%           0.0%
```

The third column is the square of the second. The last says how often twenty $X$ in a row, which should cancel, end in $\ket1$: with a $5\%$ error always, with $10\%$ never, because the excess has made a complete turn.

## Common mistakes {#errori}

::: errore Linear growth attributed to coherent errors
The estimate “$0.6\%$ times twenty makes $12\%$” holds for random errors. With coherent errors the initial growth is quadratic, and the estimate is far off. A cautious budget adds the angles, then squares.
:::

::: errore Number of pulses and overall error
It holds for random errors, which every pulse adds to the previous ones. For coherent errors the route matters. Machines have both kinds, and the best row is a compromise: long enough to correct, short enough to finish in time.
:::

::: errore Echo applied to random disturbances
The echo cancels a constant drift. A random jump that happened after the central pulse stays, and so does the energy that the qubit has given to the environment. For these errors another idea is needed, [correction](unit:misura-e-regola-di-born-4) with several qubits, which has to reckon with the ban on copying.
:::

## Exercises {#esercizi}

::: esercizio Error of a short pulse [base]
A half turn is $4\%$ too short. With what probability does the qubit stay in $\ket0$, in a single pulse? And with the three pulses?
>>> soluzione
**One pulse.** $\eta=90°\cdot0.04=3.6°$, and $\sin^23.6°\approx0.0039=0.39\%$. The sign of the error does not matter.
---
**Three pulses.** The square: $0.0016\%$, about once in sixty-four thousand.
:::

::: esercizio Estimate of the error from a gate sequence [base]
After $50$ equal $X$ gates on $\ket0$ one reads $1$ in $25\%$ of cases. By how much does each gate turn too far, if the excess is small?
>>> soluzione
**The total excess.** $\sin^2\tfrac\Delta2=\tfrac14$ gives $\Delta=60°$.
---
**Per gate.** $\tfrac{60°}{50}=1.2°$, that is $0.67\%$ of $180°$. It could also be a deficit: from this measurement alone the sign stays unknown.
:::

::: esercizio Determination of the sign of the error [medio]
How do we change the row of the previous exercise to know whether the angle is in excess or in deficit?
>>> soluzione
**The idea.** The curve $\sin^2\tfrac\Delta2$ is symmetric about zero. One must move to a point where it rises on one side and falls on the other.
---
**The way.** Add a quarter turn about $x$. The probability becomes $\sin^2\bigl(45°+\tfrac\Delta2\bigr)$, larger than $\tfrac12$ if there is an excess and smaller if there is a deficit.
---
**With numbers.** For $\Delta=60°$ one reads $1$ in $93.3\%$ of cases, for $\Delta=-60°$ in $6.7\%$.
:::

::: esercizio Trade-off between coherent and random errors [medio]
Every pulse, besides the coherent error $\epsilon$, carries a probability of random error proportional to its duration: $0.02\%$ for every half turn. For which $\epsilon$ are three pulses better than one?
>>> soluzione
**The calculation.** One pulse: $P+0.02\%$, with $P=\sin^2\tfrac{\pi\epsilon}2$. Three pulses last two half turns: $P^2+0.04\%$.
---
**The comparison.** Neglecting $P^2$, three pulses win when $P>0.02\%$.
---
**The threshold.** $\sin\tfrac{\pi\epsilon}2>0.0141$, that is $\epsilon>0.9\%$. With a calibration better than one per cent the single pulse is preferable.
:::

::: esercizio Phase gate protected by an echo [avanzato]
We want a turn of $\theta$ about $z$ and meanwhile we want to cancel a parasitic drift $\varphi$, unknown and constant, about the same axis. The simple echo cancels both. How is the wanted turn saved, if the direction of the wanted push can be chosen?
>>> soluzione
**The idea.** $X$ reverses the effect of what follows. If after $X$ the wanted push is inverted too, the two inversions compensate.
---
**The row.** Half the turn with drift, $R_z(\tfrac\theta2+\varphi)$; then $X$; then half the turn in the opposite direction with the same drift, $R_z(-\tfrac\theta2+\varphi)$; then $X$.
---
**The result.** $X\,R_z(-\tfrac\theta2+\varphi)\,X=R_z(\tfrac\theta2-\varphi)$, and the product with the first piece gives $R_z(\theta)$. The drift is gone. The two-qubit gates of some machines are made with this scheme.
:::

## Did you get it? {#domande}

::: domanda Quadratic growth of a coherent error
A coherent error, small and always equal, gives $0.01\%$ of mistakes on one gate. How many does it give on ten equal gates in a row?
( ) About $0.1\%$. | This is the answer for random errors.
( ) About $10\%$. | That would be a growth with the cube of the number of gates.
(x) About $1\%$. | The angle is ten times larger, and the probability grows with its square.
:::

::: domanda Information required by a composite pulse
To use the three pulses, what must be known about the error?
(x) Only that it is the same for the three pulses. | The row works for every small value, of either sign.
( ) Its sign. | The probability $\sin^4\tfrac{\pi\epsilon}2$ is equal for $\epsilon$ and $-\epsilon$.
( ) Its exact value. | With the exact value it would be enough to correct the pulse.
:::

::: domanda Echo with varying drift
A qubit drifts at a constant speed for the first half of the wait; during the central pulse the speed doubles and stays doubled. What does the echo find?
( ) The initial state: the echo cancels every drift. | It cancels only drifts that are equal in the two halves.
(x) The initial state turned by an angle equal to the first drift. | The second half counts double: once the first is removed, one is left.
( ) A completely random state. | The remaining angle is definite, and knowing it one could correct.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Coherent errors in a row add their angles: the probability of error grows with the square of the number of gates.
- Random errors add their probabilities, and grow in proportion.
- Three pulses, $90°_x\,180°_y\,90°_x$, square the probability of failure, without knowing the error.
- An echo cancels a constant drift: $R_z(\varphi)XR_z(\varphi)=X$.
- Long rows of equal gates measure errors that a single gate hides.
:::

**Before this lesson**: [Decomposition into Euler angles](unit:porte-a-un-qubit-3); [Time evolution and Rabi oscillations](unit:osservabili-e-autovalori-4), for what a pulse does.

**After this lesson**: [The CNOT gate](unit:porte-a-piu-qubit-1).

**Further reading**: M. H. Levitt and R. Freeman, “NMR population inversion using a composite pulse”, 1979; E. L. Hahn, “Spin Echoes”, 1950; L. M. K. Vandersypen and I. L. Chuang, “NMR techniques for quantum control and computation”, 2004.
