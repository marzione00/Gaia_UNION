---
unit: universalita-e-compilazione-1
titolo: Universal gate sets
sottotitolo: How to get close to every gate with H and T
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Approximation with a finite set of gates
A machine has two buttons for each qubit: $H$ and $T$. No slider, no angle to adjust. Your program asks for a turn of $20°$ about $z$. By pressing the two buttons in any order, as many times as you like, can you get it?
:::

Exactly, no. The rows of buttons can be listed one after the other, the angles fill an interval, and a list never fills an interval. Yet for every precision required, a millionth of a degree or less, there is a row that gets there. The useful question then becomes another one: **how long is it**?

## The idea in words {#idea}

::: idea The clock that never repeats
A hand always advances by the same jump. If the jump is a quarter of a turn, it visits four positions and starts again. If it is an angle that is no fraction of a turn, every jump leads to a new point, and in the long run the hand passes close to **every** point of the dial, as close as one likes. To stop it where needed it is enough to know how to count the jumps.
:::

$T$ alone is a hand with eight positions. $H$ has two. One after the other they make a turn of about $148.6°$, which is a jump of the second kind.

The analogy has two limits.

- The hand moves on a circle. The gates of a qubit form a set with three dimensions, and two hands with different axes are needed to visit all of it.
- Counting the jumps of a single hand is a very slow way. By mixing $H$ and $T$ without a fixed order one gets there much sooner.

## The guided experiment {#esperimento}

In the laboratory the small dots on the sphere are the places where the words available so far send $\ket+$. The empty circle is the wanted arrival. On the right one reads how much is missing, with the best word, as the number of $T$ letters grows.

::: previsione Growth of the number of obtainable gates
Without $T$ the different gates are $24$. With at most ten letters $T$ how many do they become?
( ) $240$.
( ) $1024$.
( ) About seven thousand.
(x) More than seventy thousand.
>>> esito
Every extra $T$ doubles the new words. With at most $t$ letters $T$ the gates are $24\,(3\cdot2^t-2)$, which for $t=10$ makes $73\,680$. The gates crowd together, and the distance between one and its neighbour shrinks.
:::

::: laboratorio officina
{"vista":"parole","angolo":30,"lettere":4}
---
Increase the $T$ letters one at a time: does the distance fall at every step or in jumps? Try $45°$ and $90°$: why are very few letters enough? Finally try $20°$, the turn of the problem: with twelve $T$ how close does one get?
:::

Some gates are lucky and are written exactly. For all the others the distance goes down in irregular steps. On average, three more $T$ letters halve it.

## The formalism {#formalismo}

We need a measure of how much two gates differ.

::: definizione Distance between gates
The distance $D(U,V)$ is the maximum, over all states, of the length of $U\ket\psi-e^{i\alpha}V\ket\psi$, with the phase $\alpha$ chosen in the best way. For a qubit, if the turn leading from $V$ to $U$ is by an angle $\delta$, it equals $D=2\sin\tfrac\delta4$.
:::

A small distance guarantees almost equal results: the probability of any reading changes by at most $2D$.

::: definizione Universal set
A set of gates is **universal** if, for every gate $U$ and every $\varepsilon>0$, a circuit made with those gates has distance from $U$ smaller than $\varepsilon$.
:::

::: legge Universality of $H$, $T$ and CNOT
$\{H,T\}$ is universal for one-qubit gates. $\{H,T,\mathrm{CNOT}\}$ is universal for gates on any number of qubits.
:::

The comparison with classical computing helps to get one's bearings.

| Computing | Gates that are enough | In what sense |
|---|---|---|
| classical | NAND | exact |
| classical reversible | Toffoli, with service bits | exact |
| quantum | $H$, $T$, CNOT | as close as one likes |

**How long the word is.** We count only the $T$: they are the expensive gates, for reasons that will be seen in the [fourth lesson](unit:universalita-e-compilazione-4).

::: lettura Filling a circle in jumps
{"w":490,"h":252,"items":[{"t":"circle","p":[116,118,82],"c":"body"},{"t":"poly","pts":[[198.0,118.0],[197.6,126.6],[196.2,135.0],[194.0,143.3],[190.9,151.4],[187.0,159.0],[182.3,166.2],[176.9,172.9],[170.9,178.9],[164.2,184.3],[157.0,189.0],[149.4,192.9],[141.3,196.0],[133.0,198.2],[124.6,199.6],[116.0,200.0],[107.4,199.6],[99.0,198.2],[90.7,196.0],[82.6,192.9],[75.0,189.0],[67.8,184.3],[61.1,178.9],[55.1,172.9],[49.7,166.2],[45.0,159.0],[41.1,151.4],[38.0,143.3],[35.8,135.0],[34.4,126.6],[34.0,118.0],[34.4,109.4],[35.8,101.0],[38.0,92.7],[41.1,84.6],[45.0,77.0],[49.7,69.8],[55.1,63.1],[61.1,57.1],[67.8,51.7],[75.0,47.0],[82.6,43.1],[90.7,40.0],[99.0,37.8],[107.4,36.4],[116.0,36.0],[124.6,36.4],[133.0,37.8],[141.3,40.0],[149.4,43.1],[157.0,47.0],[164.2,51.7],[170.9,57.1],[176.9,63.1],[182.3,69.8],[187.0,77.0],[190.9,84.6],[194.0,92.7],[196.2,101.0],[197.6,109.4],[198.0,118.0]],"c":"muted","w":1.4},{"t":"arrow","p":[198.0,118.0,55.12830454601777,77.84057757772837],"c":"muted","w":1.4},{"t":"arrow","p":[46.008834623423155,75.27721018907272,147.03363829508953,183.99284666463757],"c":"muted","w":1.4},{"t":"arrow","p":[153.4820300188129,190.9321426098864,123.89412203572671,45.50292865213197],"c":"muted","w":1.4},{"t":"arrow","p":[122.00553216446589,36.22021286759444,71.49029339014405,175.7670194335605],"c":"muted","w":1.4},{"t":"circle","p":[198.0,118.0,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[46.008834623423155,75.27721018907272,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[153.4820300188129,190.9321426098864,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[122.00553216446589,36.22021286759444,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[68.26591644710221,184.6742624058562,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[191.48139798310012,85.96004746387959,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[34.87966869703499,106.02119165788207,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[178.9992489346689,170.48899535776636,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[89.57421299109822,40.374760670512856,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[98.11225420548325,198.02517447897722,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[172.96198637763786,59.01413637223067,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[36.64784802047831,138.6696873759351,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[194.50019879762942,141.700607349447,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[61.34433743954482,56.870968026005364,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[130.80256991054588,198.65286060669763,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[145.38617186271478,41.44640502722952,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[51.032249244874194,168.03190343990372,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[197.5203790457299,109.14405283210652,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[41.80418169778662,83.08609809166356,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[161.13942068696957,186.45752478759937,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[113.13824127039511,36.04995218443415,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[75.74589220355817,189.43953251185536,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[187.57961033612463,77.99550795062432,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[34.06044085432909,114.85219965482278,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[184.2995417382278,163.3781070379548,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[81.34530253726287,43.68276146299459,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[106.85954755908152,199.48896937116893,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[166.25837839954448,53.2072889851937,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[39.3442945355268,147.1187709174672,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[196.6006986302633,133.0840107502438,4.4],"c":"accent","parte":"p"},{"t":"text","p":[214.39999999999998,123.0],"s":"0","size":14,"c":"ax","parte":"p"},{"t":"text","p":[32.0106015481078,71.73265222688727],"s":"1","size":14,"c":"ax","parte":"p"},{"t":"text","p":[160.97843602257547,210.5185711318637],"s":"2","size":14,"c":"ax","parte":"p"},{"t":"text","p":[123.20663859735906,24.864255441113343],"s":"3","size":14,"c":"ax","parte":"p"},{"t":"text","p":[58.71909973652266,203.00911488702747],"s":"4","size":14,"c":"ax","parte":"p"},{"t":"line","p":[286.0,196.0,470.4,196.0],"c":"muted","w":1.4},{"t":"line","p":[286.0,196.0,286.0,31.7],"c":"muted","w":1.4},{"t":"line","p":[286.0,196.0,460.0,41.5],"c":"force","w":3.2,"parte":"t"},{"t":"line","p":[390.4,196.0,390.4,103.3],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[286.0,103.3,390.4,103.3],"c":"muted","w":1.2,"dash":true},{"t":"circle","p":[390.4,103.3,5.5],"c":"force","parte":"t"},{"t":"text","p":[278,108.3],"s":"60","size":14.5,"c":"force","a":"end","parte":"t"},{"t":"text","p":[278,46.0],"s":"t","size":17,"c":"force","a":"end","i":true,"parte":"t"},{"t":"line","p":[320.8,192.0,320.8,200.0],"c":"muted","w":1.4},{"t":"text","p":[320.8,217.0],"s":"10⁻²","size":14,"c":"force2","parte":"e"},{"t":"line","p":[390.4,192.0,390.4,200.0],"c":"muted","w":1.4},{"t":"text","p":[390.4,217.0],"s":"10⁻⁶","size":14,"c":"force2","parte":"e"},{"t":"line","p":[460.0,192.0,460.0,200.0],"c":"muted","w":1.4},{"t":"text","p":[460.0,217.0],"s":"10⁻¹⁰","size":14,"c":"force2","parte":"e"},{"t":"text","p":[373.0,240],"s":"precision ε","size":14.5,"c":"force2","parte":"e"},{"t":"text","p":[116,240],"s":"the arrivals of HT","size":14.5,"c":"accent","parte":"p"}]}
---
$$\parte{t}{t}\approx3\log_2\frac1{\parte{e}{\varepsilon}}$$

[t] $t$ : the $T$ letters needed in a typical case
[e] $\varepsilon$ : the wanted precision, as a distance between gates
[p] points : the arrivals of the same pair of gates, repeated: every jump falls in a new place
:::

The factor $3$ is understood by counting. One-qubit gates form a space with three dimensions. To cover it with balls of radius $\varepsilon$ about $\tfrac1{\varepsilon^3}$ are needed, and with $t$ letters $T$ there are about $2^t$ gates. Equating, $2^t\approx\varepsilon^{-3}$. A turn with a precision of one millionth costs about $60$ letters $T$, one with a precision of one ten-billionth about $100$. The length grows with the logarithm, and this is why the bill stays affordable.

::: approfondimento Synthesis algorithms
Knowing that the word exists is different from finding it. Trying them all doubles the work at every letter. Robert Solovay and Alexei Kitaev showed in the nineties that it can be built quickly, by correcting a first word with another, at the price of a greater length. Since $2014$ the method of Neil Ross and Peter Selinger, which uses number theory, finds for turns about $z$ words that are almost as short as possible, with $3\log_2\tfrac1\varepsilon$ letters $T$ in the typical case, in a fraction of a second.
:::

## The proofs {#dimostrazione}

**The jump of $HT$ is no fraction of a turn.** Let $\theta$ be the angle of the turn $HT$. From the trace computed in the lesson on [axis and angle](unit:porte-a-un-qubit-2) it follows that $x=2\bigl|\cos\tfrac\theta2\bigr|=\sqrt{1-\tfrac1{\sqrt2}}$, that is

$$2x^4-4x^2+1=0.$$

If $\theta$ were a fraction of a turn, $e^{i\theta/2}$ would be a root of unity, and $2\cos\tfrac\theta2$ would be a sum of two roots of unity. Such a number always solves an equation with integer coefficients and **leading coefficient** $1$. The simplest equation of $x$ begins instead with $2$, and no factorization lowers it. So $\theta$ is no fraction of a turn. $\square$

**From jumps to all angles.** Divide the circle into $N$ equal arcs. Among the first $N+1$ jumps two fall in the same arc, and their difference is a turn shorter than $\tfrac{360°}N$, other than zero. By repeating that small turn one passes close to every angle, within $\tfrac{360°}N$. $\square$

**From two axes to all gates.** The powers of $HT$ therefore give all turns about its axis, as close as one likes. The row $H(HT)H=TH$ has the same angle and a different axis, moved by $H$. With arbitrary turns about two different axes every gate is reached: with perpendicular axes [three](unit:porte-a-un-qubit-3) are enough, with oblique axes a few more. $\square$

## Worked examples {#esempi}

::: esempio Clifford group on one qubit
With $H$ and $S=TT$ only, how many different gates are obtained? Why exactly $24$?

**What they preserve.** $H$ and $S$ send the three axes $x$, $y$, $z$ to the same three axes, possibly flipped.

**The count.** The axis $z$ can end up in six directions; for each the axis $x$ has four places. In all $6\cdot4=24$, which are the turns of a cube onto itself.

**The reading.** Without $T$ one moves among the positions of a cube, and the rest of the sphere is out of reach. A single extra letter breaks the cage.
:::

::: esempio Near returns to the identity
Repeating $HT$, when does one first come back within $1°$ of the start?

**The approaches.** After $5$ jumps one is at $23°$, after $12$ at $16.8°$, after $17$ at $6.2°$, after $46$ at $4.4°$, after $63$ at $1.8°$, after $172$ at $0.75°$.

**The comparison.** $172$ jumps use $172$ letters $T$. With well-mixed words, for the same precision about $16$ are enough.

**The reading.** The proof with the hand shows that the road exists. To travel it another map is used.
:::

::: esempio $T$ count of a program
A program contains $1000$ turns by different angles, and an overall error below $1\%$ is wanted. Roughly how many $T$ are needed?

**The precision of each.** Distances add up at most: $\varepsilon=\tfrac{0.01}{1000}=10^{-5}$ for every turn is enough.

**The letters.** $3\log_210^5\approx50$ per turn, and so about $50\,000$ in all.

**The reading.** If the turns were a thousand times more the precision would have to grow a thousandfold, and each turn would cost only $30$ letters more.
:::

```python Words ever closer
from math import cos, degrees, acos, pi, sin

def poi(a, b):      # first a, then b: turns written as four numbers
    w, x, y, z = b
    p, q, r, s = a
    return (w*p - x*q - y*r - z*s, w*q + x*p + y*s - z*r, w*r - x*s + y*p + z*q, w*s + x*r - y*q + z*p)

def key(g):          # a turn and its negative are the same gate
    k = tuple(round(v, 6) + 0.0 for v in g)
    return max(k, tuple(-v + 0.0 for v in k))

c = 0.5 ** 0.5
H, S, T = (0, c, 0, c), (c, 0, 0, c), (cos(pi / 8), 0, 0, sin(pi / 8))
no_t = {key((1, 0, 0, 0)): (1, 0, 0, 0)}
new = list(no_t.values())
while new:
    others = [poi(g, p) for g in new for p in (H, S)]
    new = []
    for g in others:
        if key(g) not in no_t:
            no_t[key(g)] = g
            new.append(g)

goal = (cos(pi / 12), 0, 0, sin(pi / 12))                         # 30 degrees about z
seen, layer, best = dict(no_t), list(no_t.values()), 180.0
print(" T   gates   missing")
for t in range(8):
    if t:
        old, layer = layer, []
        for g in old:
            for d in no_t.values():
                n = poi(poi(g, T), d)
                if key(n) not in seen:
                    seen[key(n)] = n
                    layer.append(n)
    for g in layer:
        w = min(1, abs(sum(u * v for u, v in zip(g, goal))))
        best = min(best, 2 * degrees(acos(w)))
    print(f"{t:2} {len(seen):7} {best:7.2f}°")
>>> uscita
 T   gates   missing
 0      24   30.00°
 1      96   15.00°
 2     240   15.00°
 3     528   15.00°
 4    1104   15.00°
 5    2256   15.00°
 6    4560   15.00°
 7    9168   10.18°
```

The column “gates” follows the formula $24\,(3\cdot2^t-2)$. The target is the turn of $30°$ of the laboratory. The first letter halves the distance, the next five leave everything as it was, the seventh improves again. With short words luck matters a lot.

## Common mistakes {#errori}

::: errore Exactness expected from a finite set
A finite set of gates builds only gates that can be listed. The turn of $20°$ always stays a little further on. No experiment can notice, if the distance is much smaller than the other errors of the machine.
:::

::: errore Universality attributed to $H$ and $S$
They are very convenient, and together they make $24$ gates in all. Adding CNOT gives many entangled states, and the resulting computer can be imitated quickly with an ordinary one.
:::

::: errore Universality confused with efficiency
Universal means that every gate can be approached. For an arbitrary gate on many qubits the circuit can be immensely long, as the [next lesson](unit:universalita-e-compilazione-2) shows.
:::

## Exercises {#esercizi}

::: esercizio Exactly representable rotations [base]
Which of these turns about $z$ can be written exactly with $H$ and $T$, and with how many $T$: $90°$, $135°$, $180°$, $225°$? You may use $S$ and $Z$ as if they were free.
>>> soluzione
**Multiples of ninety.** $90°$ is $S$, $180°$ is $Z$: no $T$.
---
**The other two.** $135°=90°+45°$: $S$ and one $T$. $225°=180°+45°$: $Z$ and one $T$. One $T$ each.
:::

::: esercizio Count of the gates with few $T$s [base]
How many gates are there with at most $5$ letters $T$? How many with **exactly** $5$?
>>> soluzione
**At most five.** $24\,(3\cdot32-2)=24\cdot94=2256$.
---
**Exactly five.** Remove those with at most four: $24\,(3\cdot16-2)=1104$. What remains is $1152$, more than half of the total.
:::

::: esercizio Cost of one digit of precision [medio]
A turn has been approximated with precision $10^{-4}$. How many more $T$ are needed, in the typical case, to add one decimal digit? And to go to $10^{-12}$?
>>> soluzione
**One digit.** $3\log_210\approx3\cdot3.32\approx10$.
---
**Eight digits.** About $80$ more, from $40$ to $120$. The precision has grown a hundred million times, the cost has tripled.
:::

::: esercizio Rotations of the cube [medio]
Which turn of the cube is the gate “$H$, then $S$”? How many times must it be repeated to return to the start?
>>> soluzione
**The axes.** $H$ takes $z$ to $x$, $x$ to $z$ and $y$ to $-y$. $S$ then takes $x$ to $y$ and $y$ to $-x$. In a row: $z\to x\to y$, $x\to z\to z$, $y\to-y\to x$.
---
**The turn.** $x\to z\to y\to x$: the three axes change places in a circle. It is a turn of $120°$ about the diagonal of the cube.
---
**The repetitions.** Three.
:::

::: esercizio Lower bound on the word length [avanzato]
Someone proposes an alphabet with $10$ gates and words of length at most $L$. Show that, whatever the alphabet, to reach every gate with precision $\varepsilon$ one needs $L$ at least proportional to $\log\tfrac1\varepsilon$. What happens with $n$ qubits?
>>> soluzione
**The words.** There are at most $10^{L+1}$.
---
**The space to cover.** Gates have three parameters: each word covers a region of volume proportional to $\varepsilon^3$, and at least $\tfrac c{\varepsilon^3}$ are needed, with $c$ constant.
---
**The comparison.** $10^{L+1}\ge\tfrac c{\varepsilon^3}$ gives $L\ge3\log_{10}\tfrac1\varepsilon+$ constant. A richer alphabet changes the factor, never the logarithm.
---
**With more qubits.** The parameters become $4^n-1$, and take the place of the $3$: the length grows exponentially with the number of qubits.
:::

## Did you get it? {#domande}

::: domanda Length and required precision
To approximate a turn a thousand times better, by how much does the word get longer in the typical case?
(x) By about thirty letters $T$. | $3\log_21000\approx30$.
( ) It stays the same, by choosing the right letters. | With a fixed number of letters the gates are finite in number.
( ) It becomes a thousand times longer. | This happens when counting the jumps of a single hand.
:::

::: domanda Role of the $T$ gate in universality
Why does adding $T$ to $\{H,S\}$ change everything, while adding $X$ changes nothing?
( ) Because $T$ acts on two qubits. | It acts on one, like $X$.
(x) Because $X$ is already a word of $H$ and $S$, and $T$ leads out of the turns of the cube. | $X=HSSH$; a turn of $45°$ leaves the axes halfway.
( ) Because $X$ is a classical gate. | So is the CNOT, and with several qubits it is indispensable.
:::

::: domanda Overall error of a replacement
A program replaces a turn of $20°$ with a word at distance $10^{-6}$. By how much can the probability of a reading change, at most?
( ) By a thousandth of a billionth. | That is the square of the distance, which concerns another comparison.
(x) By about two millionths. | At most twice the distance.
( ) By any amount, because the gate is a different one. | A small distance limits the change for every state.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $H$ and $T$ are enough to approach every one-qubit gate; with CNOT, every gate on several qubits.
- Almost no gate is obtained exactly, and a small distance makes the difference invisible.
- $H$ and $S$ alone make $24$ gates; every extra $T$ doubles those available.
- A precision $\varepsilon$ costs about $3\log_2\tfrac1\varepsilon$ letters $T$ per turn.
:::

**Before this lesson**: [Gates as rotations of the sphere](unit:porte-a-un-qubit-2); [Decomposition into Euler angles](unit:porte-a-un-qubit-3); [Logic gates](unit:logica-digitale-1), for the universality of NAND.

**After this lesson**: [Decomposition of controlled gates](unit:universalita-e-compilazione-2).

**Further reading**: M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 4.5; N. J. Ross and P. Selinger, “Optimal ancilla-free Clifford+T approximation of z-rotations”, 2016; K. Matsumoto and K. Amano, “Representation of Quantum Circuits with Clifford and π/8 Gates”, 2008.
