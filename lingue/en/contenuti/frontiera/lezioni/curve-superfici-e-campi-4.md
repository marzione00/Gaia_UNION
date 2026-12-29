---
unit: curve-superfici-e-campi-4
titolo: Divergence, curl, Stokes' theorem
sottotitolo: Two numbers at every point of a field, and the laws of physics written with them
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema A paddle wheel laid in the water
A river flows straight, fast in the middle and slow near the banks. We lay on the water a small paddle wheel with four blades, free to turn. No whirlpool in sight. Will it turn? And if we poured in a dye, would the stain spread or shrink?
:::

The two questions ask the field two different things, at a single point. The **curl** says how much the field makes whatever is immersed in it turn. The **divergence** says how much the field moves away from that point, as from a source. With these two numbers, and with two theorems linking them to what is measured on a border, we write the motion of fluids, heat, gravity and the whole of electromagnetism.

## The idea in words {#idea}

::: idea Counting at the doors
To know whether the number of people inside a building is growing it is enough to count who enters and who leaves **at the doors**. If more people leave than enter, there is a source inside, or the building is emptying. Shrinking the building to a point, the count per unit of volume is the divergence.
:::

For the curl we walk along the border and keep count of how much the field pushes in the direction of the turn. Divided by the area, on an ever smaller circle, that count becomes a number attached to the point: twice the speed at which the paddle wheel would turn.

In both cases what happens **inside** is read **on the border**. It is the idea of the fundamental theorem of calculus, which adds up a derivative over an interval by looking only at its two ends.

The images of buildings and paddle wheels have two limits.

- Curl and curved lines are different things. A field with straight lines can have a curl, and a field with circular lines can have none: what counts is how the velocity changes from one line to the next.
- A person is indivisible, an ideal fluid is not. The divergence describes quantities spread continuously, and on the atomic scale it ceases to make sense.

## The guided experiment {#esperimento}

::: previsione The paddle wheel in the straight river
The field $\mathbf F=(y,0)$ flows horizontally, the faster the larger $y$ is. A paddle wheel laid at $(0,1)$:
( ) is carried along without turning
(x) is carried along and turns clockwise
( ) stays still and turns
>>> esito
The top blade is pushed to the right more than the bottom one: the wheel turns clockwise. The curl is $Q_x-P_y=-1$ at every point, and the minus sign says precisely this direction. The stream lines are all straight.
:::

::: laboratorio campi
{"vista":"vortici","scelte":[{"nome":"straight river","campo":["y","0"],"x":[-3,3],"cy":0,"x0":0,"y0":1,"r":0.8},{"nome":"merry-go-round","campo":["-y","x"],"x":[-3,3],"cy":0,"x0":1,"y0":0.5,"r":0.8},{"nome":"spread-out source","campo":["x","y"],"x":[-3,3],"cy":0,"x0":1,"y0":0.5,"r":0.8},{"nome":"whirlpool with a hole at the centre","campo":["-y/(x^2+y^2)","x/(x^2+y^2)"],"x":[-3,3],"cy":0,"x0":1.6,"y0":0,"r":0.8},{"nome":"crossed currents","campo":["sin(2*y)","cos(2*x)"],"x":[-3,3],"cy":0,"x0":0.8,"y0":0.8,"r":0.6}]}
---
For every field look at the two ratios and the two numbers at the centre. In the “whirlpool with a hole at the centre” the arrows go round, and yet the starting circle has zero circulation: move it until it encloses the hole. In the crossed currents shrink the radius: do the ratios approach the values at the centre?
:::

In the whirlpool with the hole the circulation is $0$ or $2\pi$, with no value in between: all that counts is whether the centre is inside. It is the model of a tornado: around it, the air runs in circles without spinning what it carries; all the rotation is concentrated in the eye.

## The formalism {#formalismo}

::: definizione Divergence and curl
For $\mathbf F=(P,Q,R)$ with continuous derivatives

$$\operatorname{div}\mathbf F=P_x+Q_y+R_z,\qquad\operatorname{curl}\mathbf F=(R_y-Q_z,\;P_z-R_x,\;Q_x-P_y).$$

In the plane the divergence is $P_x+Q_y$ and of the curl only the third component remains. In many European books the curl is written $\operatorname{rot}$.
:::

::: legge Divergence theorem and Stokes's theorem
For a body $V$ with surface $S$ oriented outwards, and for a surface $\Sigma$ with border $C$,

$$\iint_S\mathbf F\cdot d\mathbf S=\iiint_V\operatorname{div}\mathbf F\,dV,\qquad\oint_C\mathbf F\cdot d\mathbf r=\iint_\Sigma\operatorname{curl}\mathbf F\cdot d\mathbf S.$$
:::

::: lettura What is measured around a point
{"w":412,"h":230,"items":[{"t":"poly","pts":[[156.0,104.0],[155.8,99.6],[155.2,95.3],[154.3,91.1],[153.0,86.9],[151.3,82.9],[149.3,79.0],[147.0,75.3],[144.3,71.9],[141.4,68.6],[138.1,65.7],[134.7,63.0],[131.0,60.7],[127.1,58.7],[123.1,57.0],[118.9,55.7],[114.7,54.8],[110.4,54.2],[106.0,54.0],[101.6,54.2],[97.3,54.8],[93.1,55.7],[88.9,57.0],[84.9,58.7],[81.0,60.7],[77.3,63.0],[73.9,65.7],[70.6,68.6],[67.7,71.9],[65.0,75.3],[62.7,79.0],[60.7,82.9],[59.0,86.9],[57.7,91.1],[56.8,95.3],[56.2,99.6],[56.0,104.0],[56.2,108.4],[56.8,112.7],[57.7,116.9],[59.0,121.1],[60.7,125.1],[62.7,129.0],[65.0,132.7],[67.7,136.1],[70.6,139.4],[73.9,142.3],[77.3,145.0],[81.0,147.3],[84.9,149.3],[88.9,151.0],[93.1,152.3],[97.3,153.2],[101.6,153.8],[106.0,154.0],[110.4,153.8],[114.7,153.2],[118.9,152.3],[123.1,151.0],[127.1,149.3],[131.0,147.3],[134.7,145.0],[138.1,142.3],[141.4,139.4],[144.3,136.1],[147.0,132.7],[149.3,129.0],[151.3,125.1],[153.0,121.1],[154.3,116.9],[155.2,112.7],[155.8,108.4],[156.0,104.0]],"close":true,"c":"ax","w":2,"dash":true},{"t":"arrow","p":[152.2,84.9,183.6,71.9],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[125.1,57.8,138.1,26.4],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[86.9,57.8,73.9,26.4],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[59.8,84.9,28.4,71.9],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[59.8,123.1,28.4,136.1],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[86.9,150.2,73.9,181.6],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[125.1,150.2,138.1,181.6],"c":"force","w":3.4,"parte":"d"},{"t":"arrow","p":[152.2,123.1,183.6,136.1],"c":"force","w":3.4,"parte":"d"},{"t":"circle","p":[106,104,5],"c":"accent"},{"t":"poly","pts":[[356.0,104.0],[355.8,99.6],[355.2,95.3],[354.3,91.1],[353.0,86.9],[351.3,82.9],[349.3,79.0],[347.0,75.3],[344.3,71.9],[341.4,68.6],[338.1,65.7],[334.7,63.0],[331.0,60.7],[327.1,58.7],[323.1,57.0],[318.9,55.7],[314.7,54.8],[310.4,54.2],[306.0,54.0],[301.6,54.2],[297.3,54.8],[293.1,55.7],[288.9,57.0],[284.9,58.7],[281.0,60.7],[277.3,63.0],[273.9,65.7],[270.6,68.6],[267.7,71.9],[265.0,75.3],[262.7,79.0],[260.7,82.9],[259.0,86.9],[257.7,91.1],[256.8,95.3],[256.2,99.6],[256.0,104.0],[256.2,108.4],[256.8,112.7],[257.7,116.9],[259.0,121.1],[260.7,125.1],[262.7,129.0],[265.0,132.7],[267.7,136.1],[270.6,139.4],[273.9,142.3],[277.3,145.0],[281.0,147.3],[284.9,149.3],[288.9,151.0],[293.1,152.3],[297.3,153.2],[301.6,153.8],[306.0,154.0],[310.4,153.8],[314.7,153.2],[318.9,152.3],[323.1,151.0],[327.1,149.3],[331.0,147.3],[334.7,145.0],[338.1,142.3],[341.4,139.4],[344.3,136.1],[347.0,132.7],[349.3,129.0],[351.3,125.1],[353.0,121.1],[354.3,116.9],[355.2,112.7],[355.8,108.4],[356.0,104.0]],"close":true,"c":"ax","w":2,"dash":true},{"t":"arrow","p":[358.7,100.6,344.9,67.3],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[340.8,64.3,307.6,50.5],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[302.6,51.3,269.3,65.1],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[266.3,69.2,252.5,102.4],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[253.3,107.4,267.1,140.7],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[271.2,143.7,304.4,157.5],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[309.4,156.7,342.7,142.9],"c":"force2","w":3.4,"parte":"r"},{"t":"arrow","p":[345.7,138.8,359.5,105.6],"c":"force2","w":3.4,"parte":"r"},{"t":"circle","p":[306,104,5],"c":"accent"},{"t":"text","p":[106,214],"s":"div F > 0","c":"force","size":17,"parte":"d"},{"t":"text","p":[306,214],"s":"curl F > 0","c":"force2","size":17,"parte":"r"}]}
---
$$\parte{d}{\operatorname{div}\mathbf F}=\lim_{r\to0}\frac{\text{outward flux}}{\pi r^2}\qquad\parte{r}{\operatorname{curl}\mathbf F}=\lim_{r\to0}\frac{\text{circulation}}{\pi r^2}$$

[d] divergenza : how much leaves through the border: positive in a source, negative in a drain
[r] rotore : how much the field accompanies a turn: positive anticlockwise
:::

The thread running through the whole sector is seen by putting the theorems in a column.

| Inside | On the border |
|---|---|
| $\int_a^bf'\,dx$ | $f(b)-f(a)$ |
| $\int_C\nabla U\cdot d\mathbf r$ | $U(B)-U(A)$ |
| $\iint_\Sigma\operatorname{curl}\mathbf F\cdot d\mathbf S$ | $\oint_C\mathbf F\cdot d\mathbf r$ |
| $\iiint_V\operatorname{div}\mathbf F\,dV$ | $\iint_S\mathbf F\cdot d\mathbf S$ |

Two identities come from the equality of mixed derivatives: $\operatorname{curl}\nabla U=\mathbf0$, a gradient never turns, and $\operatorname{div}\operatorname{curl}\mathbf F=0$, a curl has no sources.

**Balance laws.** If a quantity of density $\rho$ moves with flow $\mathbf q$ and nobody creates it, what leaves a volume is what goes missing inside: $\rho_t+\operatorname{div}\mathbf q=0$. For heat, which flows from hot to cold with $\mathbf q=-k\nabla T$, the balance becomes the **heat equation**

$$T_t=\alpha\,(T_{xx}+T_{yy}+T_{zz}).$$

::: approfondimento Twenty equations that became four
In 1865 James Clerk Maxwell published the theory of electromagnetism in twenty equations with twenty unknowns, component by component. Twenty years later Oliver Heaviside, a former telegraph operator, almost deaf and without a degree, rewrote them with divergence and curl. They became four: charges are sources of the electric field; the magnetic field has no sources; a changing magnetic field makes the electric one turn; currents and changing electric fields make the magnetic one turn. In empty space, applying the curl twice, out comes a wave travelling at $\tfrac1{\sqrt{\mu_0\varepsilon_0}}=299\,792$ kilometres per second. The two numbers under the root are measured in the laboratory with coils and capacitors, and the result is the speed of light. Maxwell concluded that light is a wave of those fields. A good notation, in this case, showed everybody what was already written.
:::

## The proofs {#dimostrazione}

**The divergence theorem on a box.** For the third component, on the box $[a,b]\times[c,d]\times[e,f]$, the fundamental theorem in $z$ gives

$$\iiint R_z\,dV=\iint\big(R(x,y,f)-R(x,y,e)\big)\,dx\,dy,$$

that is the flux of $(0,0,R)$ through the upper face, with normal upwards, plus that through the lower one, with normal downwards. The other faces are parallel to the $z$ axis and give zero. The same for $P$ and $Q$, and we add up.

**Gluing the boxes.** Two boxes side by side have a face in common: what leaves one enters the other, and the two contributions cancel. The outer border remains. Any body is approximated by ever smaller boxes. $\square$

**From global to local.** Applying the theorem to a small ball of radius $r$ and dividing by the volume, on the right remains the average of the divergence, which by continuity tends to its value at the centre: it is the limit of the figure. $\square$

## Worked examples {#esempi}

::: esempio How much we weigh underground
For gravity $\operatorname{div}\mathbf g=-4\pi G\delta$, with $\delta$ the density. Find $g$ inside a uniform planet of radius $R$.

**The symmetry.** On a sphere of radius $\rho$ the field is radial and has the same strength everywhere: the flux is $-4\pi\rho^2g(\rho)$.

**The theorem.** Inside there is the mass $\tfrac43\pi\rho^3\delta$, hence $g(\rho)=\tfrac43\pi G\delta\,\rho=g(R)\,\tfrac\rho R$.

**The meaning.** Half way to the centre we weigh half as much, at the centre nothing. The outer shells do not count, whatever their thickness: their attractions cancel.
:::

::: esempio A hurricane and the Earth's rotation
In a hurricane at latitude $20°$ the wind blows at $50$ m/s along a circle of radius $30$ km. What is the average curl of the air inside?

**The circulation.** $2\pi r\,v$, divided by $\pi r^2$: $\tfrac{2v}r=\tfrac{100}{30\,000}=3.3\cdot10^{-3}$ per second.

**The comparison.** The spinning Earth gives still air a curl $2\Omega\sin20°=5\cdot10^{-5}$: the hurricane has multiplied it by almost seventy, drawing air towards the centre like a skater closing her arms.
:::

The program follows the heat in an insulated bar, half boiling and half icy, counting in every cell what enters and what leaves.

```python A cell by cell balance
n = 20
T = [100.0] * (n // 2) + [0.0] * (n // 2)
share = 0.25

for time in range(1, 1601):
    flow = [0.0] + [share * (T[i] - T[i + 1]) for i in range(n - 1)] + [0.0]
    T = [T[i] + flow[i] - flow[i + 1] for i in range(n)]
    if time in (1, 25, 100, 400, 1600):
        print(f"{time:5} steps: {T[0]:6.2f} ... {T[9]:5.2f} | {T[10]:5.2f} ... {T[-1]:5.2f}   mean {sum(T) / n:.2f}")
>>> uscita
    1 steps: 100.00 ... 75.00 | 25.00 ...  0.00   mean 50.00
   25 steps:  99.54 ... 55.61 | 44.39 ...  0.46   mean 50.00
  100 steps:  84.19 ... 52.71 | 47.29 ... 15.81   mean 50.00
  400 steps:  55.37 ... 50.42 | 49.58 ... 44.63   mean 50.00
 1600 steps:  50.00 ... 50.00 | 50.00 ... 50.00   mean 50.00
```

The mean stays at $50$: what leaves one cell enters the next, and it is the divergence theorem written in two lines of code. The differences die out, and no temperature ever leaves the starting interval.

## Common mistakes {#errori}

::: errore Looking for the curl in curved lines
The straight current $(y,0)$ has curl $-1$, the whirlpool with the hole has zero curl. The paddle wheel decides, because it feels the differences between one blade and another.
:::

::: errore Applying the theorem where the field blows up
$\tfrac{\mathbf r}{|\mathbf r|^3}$ has zero divergence at every point where it exists, and flux $4\pi$ through every sphere around the origin. The source is concentrated precisely at the excluded point.
:::

::: errore Treating the divergence as a vector
The divergence is a number, the curl in space is a vector. An expression such as “the curl of the divergence” is meaningless.
:::

## Exercises {#esercizi}

::: esercizio Two calculations in the plane [base]
For $\mathbf F=(x^2y,\;xy^2)$ find divergence and curl. Where is the field without rotation?
>>> soluzione
**The divergence.** $2xy+2xy=4xy$.
---
**The curl.** $y^2-x^2$, zero on the two lines $y=\pm x$.
:::

::: esercizio A flux without integrating [base]
Find the outward flux of $\mathbf F=(x,2y,3z)$ through the sphere of radius $2$.
>>> soluzione
**The divergence.** $1+2+3=6$, constant.
---
**The flux.** $6\cdot\tfrac43\pi\cdot8=64\pi=201$.
---
**A memory.** With $(0,0,z)$ the divergence is $1$, and the flux is the volume: it is the coincidence found while studying surfaces.
:::

::: esercizio A field without sources and without vortices [medio]
Show that $\mathbf F=\nabla(x^2-y^2)$ has zero divergence and zero curl. Which equation is satisfied by a potential whose gradient has zero divergence?
>>> soluzione
**The field.** $\mathbf F=(2x,-2y)$: divergence $2-2=0$, curl $0$.
---
**The equation.** $U_{xx}+U_{yy}=0$, Laplace's equation. It is satisfied by the temperature of a plate in the steady state, the electric potential in empty space, the potential of the velocity of a fluid flowing without vortices.
---
**The saddle.** $x^2-y^2$ is a saddle, and it has to be: the two curvatures add up to zero, so an interior maximum or minimum is ruled out.
:::

::: esercizio Weight in a real planet [medio]
With the density $\delta=13-10\tfrac\rho R$ of the exercise on the Earth in shells, find $g$ half way to the centre, knowing that at the surface it is $9.81$ m/s².
>>> soluzione
**The mass inside.** $4\pi R^3\left(\tfrac{13}3x^3-\tfrac{10}4x^4\right)$ with $x=\tfrac\rho R$: for $x=\tfrac12$ it is $4\pi R^3\cdot0.385$, for $x=1$ it is $4\pi R^3\cdot1.833$.
---
**The field.** $g\propto\tfrac M{x^2}$, that is mass divided by distance squared: $9.81\cdot\tfrac{0.385}{1.833}\cdot4=8.25$ m/s².
---
**The comparison.** A uniform planet would give $4.9$. The dense core keeps gravity high well below the surface.
:::

::: esercizio Heat spreading [avanzato]
Check that $T(x,t)=\dfrac1{\sqrt{4\pi\alpha t}}\,e^{-x^2/4\alpha t}$ solves $T_t=\alpha T_{xx}$ and that the total heat is $1$ at every instant. How long does it take for the stain to double its width?
>>> soluzione
**The derivatives.** $T_x=-\tfrac x{2\alpha t}T$ and $T_{xx}=\left(\tfrac{x^2}{4\alpha^2t^2}-\tfrac1{2\alpha t}\right)T$. In $t$: $T_t=\left(\tfrac{x^2}{4\alpha t^2}-\tfrac1{2t}\right)T=\alpha T_{xx}$.
---
**The total.** With $u=\tfrac x{\sqrt{4\alpha t}}$ it becomes $\tfrac1{\sqrt\pi}\int e^{-u^2}du=1$: it is the area under the bell, calculated with polar coordinates.
---
**The width.** The variance is $2\alpha t$, the width grows like $\sqrt t$: to double it we need **four times** as long. It is the same law with which a grain of pollen moves away from its starting point in Brownian motion.
:::

## Did you get it? {#domande}

::: domanda A box in the wind
A field has zero divergence throughout a closed box. The total flux through the six faces:
( ) Is zero face by face. | A uniform wind enters through one face and leaves through the opposite one.
(x) Is zero in total. | Everything that enters leaves.
( ) Depends on the shape of the box. | The theorem holds for every closed shape.
:::

::: domanda The sign of the curl
At a point of the sea the curl of the current is $-0.2$ per second. A buoy with blades, there:
( ) Is pushed backwards. | The curl speaks of rotation, the push comes from the field itself.
(x) Turns clockwise. | The minus sign indicates clockwise, at half that rate in radians.
( ) Sinks, because the water converges. | It is the divergence that says whether the water converges.
:::

::: domanda A gradient that turns
Somebody claims to have a field $\mathbf F=\nabla U$, with $U$ smooth, and circulation $3$ on a circle. What do we conclude?
( ) It is possible if the circle is large. | The size is irrelevant: on every closed curve we return to the same altitude.
( ) It is possible if $U$ has a saddle in the circle. | Around a saddle too the complete turn gives zero.
(x) There is a mistake. | The curl of a gradient is zero, and by Stokes the circulation is zero.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The divergence measures how much a field leaves a point, the curl how much it turns around it.
- Divergence theorem: the flux through a closed surface is the sum of the sources inside.
- Stokes's theorem: the circulation on the border is the flux of the curl through the surface.
- Balances of mass, heat and charge become equations at every point.
:::

**Before this lesson**: [Work and conservative fields](unit:curve-superfici-e-campi-3).

**After this lesson**: the sector on analysis is complete. A good next step is [Parseval's identity and sampling](unit:serie-di-potenze-e-di-fourier-4), where the heat equation puts out the harmonics one by one.

**Further reading**: H. M. Schey, *Div, Grad, Curl, and All That*; R. P. Feynman, R. B. Leighton and M. Sands, *The Feynman Lectures on Physics*, volume 2, chapters 2 and 3.
