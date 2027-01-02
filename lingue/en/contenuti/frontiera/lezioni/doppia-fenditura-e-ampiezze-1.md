---
unit: doppia-fenditura-e-ampiezze-1
titolo: Interference of single electrons
sottotitolo: Every arrival is a dot, the pattern belongs to them all
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Interference with one electron at a time
In Bologna, in $1974$, three physicists send electrons towards a screen through a device that offers two paths. The beam is so weak that there is one electron at a time in the microscope. Each leaves a dot. The first dots look scattered at random. After a few thousand, regular stripes appear, full and empty. With whom has each electron come to an agreement?
:::

The stripes are the signature of waves: two waves leaving two nearby openings reinforce each other in some places and cancel out in others. The dots are the signature of particles: a single hit, in a single place. This lesson holds the two things together, with a rule that supports the whole galaxy.

## The idea in words {#idea}

::: idea A theatre that fills in rows
In a theatre the spectators come in one at a time and sit down in the dark, without seeing one another. Of nobody can it be said beforehand where they will sit. When the lights go up some rows turn out full and others empty, always the same ones, every evening. No spectator knows the pattern, and yet each respects the same table of probabilities.
:::

The table already exists for the first to arrive. It is written into the experiment: which openings there are, how far apart, at what speed one travels. The arrivals make it visible one dot at a time, as the throws of a die make it visible that it is loaded.

The analogy has two limits.

- Closing one door of the theatre changes little about how the rows fill. Closing one slit fills stripes that were empty.
- A spectator came in through a definite door, even if nobody was looking. For an electron this sentence, as we shall see, leads to wrong predictions.

## The guided experiment {#esperimento}

The measurements in the laboratory are those of an experiment of $2013$: two slits $62$ nanometres wide, $272$ nanometres apart, and electrons with a wavelength of $50$ picometres. The screen is $24$ centimetres away.

::: previsione Effect of a second slit
At a point $22$ micrometres from the centre, with only the left slit open, $96$ electrons a minute arrive. With only the right one, another $96$. Both are opened. How many arrive?
( ) $192$
( ) $96$
(x) Hardly any.
( ) $384$
>>> esito
At that point the two paths cancel out. Adding a way to get there has taken the arrivals away. At the centre the opposite happens: with one slit $100$ arrive, with two $400$, twice the sum. Averaged over the screen the total is right, because what is missing from the empty stripes is found in the full ones.
:::

::: laboratorio fenditure
{"vista":"schermo","momento":1}
---
Go forward one step at a time: at how many arrivals do you begin to recognize the stripes? Then close one slit. Open it again and bring the two slits closer: do the stripes shrink or widen?
:::

With ten arrivals only disorder is seen. With five thousand the pattern is sharp, and in the six micrometres around the first dark point, on either side of the centre, $12$ electrons fall in all. With a single slit, in the same two zones, $314$ fall.

## The formalism {#formalismo}

Let us compare three experiments with the same apparatus, enlarged as much as needed.

| | sand | waves on water | electrons |
|---|---|---|---|
| how they arrive | one grain at a time | everywhere at once | one at a time, at a point |
| with two openings | the sum of the two patterns | fringes | fringes, made of dots |
| what is added | the probabilities | the heights of the wave | the amplitudes |

::: definizione Amplitude of arrival
With every point $x$ of the screen and with every path we associate a complex number, the **amplitude** for arriving at $x$ along that path: $\psi_1(x)$ from the first slit, $\psi_2(x)$ from the second. If nothing records the path taken, the probability of arriving near $x$ is proportional to

$$P(x)=|\psi_1(x)+\psi_2(x)|^2.$$
:::

With sand it would be $P=P_1+P_2$, where $P_1=|\psi_1|^2$ and $P_2=|\psi_2|^2$. The difference between the two rules is all in the order: first we add, then we square.

The two amplitudes have almost the same size and differ in their direction in the complex plane, that is in their **phase**. The phase makes a full turn every time the path gets longer by one **wavelength** $\lambda$. In $1924$ Louis de Broglie proposed its value for any particle of mass $m$ and speed $v$:

$$\lambda=\frac h{m\,v},\qquad h\approx6.63\cdot10^{-34}\ \text{J s}.$$

::: lettura Where the stripes fall
{"w":440,"h":230,"items":[{"t":"circle","p":[28,110,9],"c":"force"},{"t":"text","p":[12,142],"s":"source","size":14,"c":"muted","a":"start"},{"t":"line","p":[150,24,150,83],"c":"ax","w":5},{"t":"line","p":[150,95,150,125],"c":"ax","w":5},{"t":"line","p":[150,137,150,196],"c":"ax","w":5},{"t":"arrow","p":[38,107,146,90],"c":"accent","w":2,"parte":"u"},{"t":"arrow","p":[38,113,146,130],"c":"accent","w":2,"parte":"u"},{"t":"arrow","p":[155,89,312,66],"c":"accent","w":2,"parte":"u"},{"t":"arrow","p":[155,131,312,68],"c":"accent","w":2,"parte":"u"},{"t":"line","p":[130,89,130,131],"c":"force2","w":2,"parte":"d"},{"t":"text","p":[118,116],"s":"d","size":17,"c":"force2","i":true,"parte":"d"},{"t":"line","p":[316,24,316,196],"c":"ax","w":3},{"t":"line","p":[155,206,311,206],"c":"muted","w":1.4},{"t":"text","p":[233,222],"s":"L","size":16,"c":"muted","i":true},{"t":"poly","pts":[[323.3,24],[325.1,26],[327.6,28],[330.7,30],[334.0,32],[337.3,34],[340.2,36],[342.2,38],[343.1,40],[342.7,42],[340.8,44],[337.8,46],[333.9,48],[329.6,50],[325.8,52],[323.0,54],[322.0,56],[323.2,58],[326.8,60],[332.7,62],[340.6,64],[349.7,66],[359.0,68],[367.4,70],[374.0,72],[377.7,74],[378.0,76],[374.8,78],[368.3,80],[359.3,82],[349.0,84],[338.8,86],[330.0,88],[324.1,90],[322.0,92],[324.2,94],[330.7,96],[340.8,98],[353.4,100],[367.0,102],[380.0,104],[390.6,106],[397.6,108],[400.0,110],[397.6,112],[390.6,114],[380.0,116],[367.0,118],[353.4,120],[340.8,122],[330.7,124],[324.2,126],[322.0,128],[324.1,130],[330.0,132],[338.8,134],[349.0,136],[359.3,138],[368.3,140],[374.8,142],[378.0,144],[377.7,146],[374.0,148],[367.4,150],[359.0,152],[349.7,154],[340.6,156],[332.7,158],[326.8,160],[323.2,162],[322.0,164],[323.0,166],[325.8,168],[329.6,170],[333.9,172],[337.8,174],[340.8,176],[342.7,178],[343.1,180],[342.2,182],[340.2,184],[337.3,186],[334.0,188],[330.7,190],[327.6,192],[325.1,194],[323.3,196]],"c":"force","w":2.8,"parte":"p"},{"t":"line","p":[408,74,408,110],"c":"force3","w":2.2,"parte":"s"},{"t":"text","p":[422,97],"s":"s","size":17,"c":"force3","i":true,"parte":"s"},{"t":"line","p":[396,74,412,74],"c":"force3","w":1.4,"parte":"s"},{"t":"line","p":[402,110,412,110],"c":"force3","w":1.4,"parte":"s"}]}
---
$$\parte{s}{s}=\frac{\lambda\,L}{\parte{d}{d}}$$

The screen is much further away than the figure can show: $L$ is almost a million times $d$.
[u] the two paths : to reach that point one is longer than the other
[d] $d$ : the distance between the slits, from centre to centre
[p] $P(x)$ : how probable it is to arrive at each height
[s] $s$ : the distance between two neighbouring full stripes
:::

With the laboratory's numbers $s=\tfrac{50\ \text{pm}\cdot0.24\ \text{m}}{272\ \text{nm}}\approx 44\ \mu\text{m}$, less than the thickness of a hair. A longer wave or two closer slits widen the pattern.

::: legge Path information and interference
If anything, inside or outside the apparatus, keeps a complete trace of which slit was crossed, the stripes disappear and the probability goes back to being $P_1(x)+P_2(x)$. An incomplete trace makes them fade in proportion.
:::

What counts is that the trace **exists**, even if nobody reads it. The slider “how much is known about the path” in the laboratory moves continuously from one pattern to the other; the precise rule comes two lessons from now.

::: approfondimento Experimental realisations
For decades this was a thought experiment. Claus Jönsson, in Tübingen, saw the fringes of electrons with real slits in $1961$. Pier Giorgio Merli, Gian Franco Missiroli and Giulio Pozzi, in Bologna, observed in $1974$, and put into a film, the pattern that forms with one electron at a time; Akira Tonomura and colleagues recorded in $1989$ a sequence that became famous. Both used, in place of the slits, a very thin charged wire that splits the beam in two. The complete experiment, with two slits to open and close and the arrivals counted one by one, dates from $2013$.
:::

## The proofs {#dimostrazione}

**The distance between the stripes.** The screen is at distance $L$, much larger than $d$ and $x$. The two paths to $x$ have lengths $\sqrt{L^2+(x-\tfrac d2)^2}$ and $\sqrt{L^2+(x+\tfrac d2)^2}$. For $u$ small compared with $L$ we have $\sqrt{L^2+u^2}\approx L+\tfrac{u^2}{2L}$, so the difference is

$$\frac{(x+\frac d2)^2-(x-\frac d2)^2}{2L}=\frac{d\,x}L.$$

The two paths reinforce each other when the difference is a whole number of wavelengths: $x=k\,\tfrac{\lambda L}d$. Two neighbouring places are $\tfrac{\lambda L}d$ apart. $\square$

**The extra term.** Let us write $\psi_1=\sqrt{P_1}\,e^{i\alpha}$ and $\psi_2=\sqrt{P_2}\,e^{i\beta}$, with $\varphi=\beta-\alpha$. Then

$$|\psi_1+\psi_2|^2=P_1+P_2+2\sqrt{P_1P_2}\,\cos\varphi.$$

With $P_1=P_2$ the total goes from $0$ to $4P_1$. The last term is the **interference**. Averaged over a full turn of $\varphi$ it vanishes: this is why the total number of arrivals is the one predicted with sand. $\square$

**Why “it went through one of the two” does not work.** If every electron went through a definite slit, and behaved as when the other is closed, the arrivals at $x$ would be the sum of two groups, and so at least as many as arrive with one slit alone. At the first dark point far fewer arrive. One of the two assumptions must be dropped. $\square$

## Worked examples {#esempi}

::: esempio Wavelength from the accelerating voltage
An electron, of mass $9.11\cdot10^{-31}\ \text{kg}$, is accelerated with $600$ volts. How fast does it go and what wavelength does it have?

**The speed.** The energy is $600\cdot1.6\cdot10^{-19}=9.6\cdot10^{-17}\ \text{J}$, and from $\tfrac12mv^2$ we get $v\approx1.45\cdot10^7\ \text{m/s}$, one twentieth of the speed of light.

**The wavelength.** $\lambda=\tfrac{6.63\cdot10^{-34}}{9.11\cdot10^{-31}\cdot1.45\cdot10^7}\approx 5.0\cdot10^{-11}\ \text{m}$, that is $50$ picometres.

**The reading.** It is half the diameter of a hydrogen atom. This is why slits made by nanotechnology are needed.
:::

::: esempio Time of flight and isolation of the electron
At that speed, how long does it take from the slits to the screen? If one leaves every second, how far apart are two consecutive electrons?

**The flight.** $\tfrac{0.24}{1.45\cdot10^7}\approx 1.7\cdot10^{-8}$ seconds, seventeen billionths.

**The distance.** In one second the first would travel $14\,500$ kilometres. When the second one leaves, the first has long been a mark on the screen.

**The reading.** The fringes cannot come from collisions between electrons. Every electron interferes with its own paths.
:::

::: esempio Wavelength of a macroscopic body
A tennis ball of $58$ grams goes at $30$ metres a second towards two wide doors, one metre apart. The wall is a hundred metres away. How far apart are the stripes?

**The wavelength.** $\lambda=\tfrac{6.63\cdot10^{-34}}{0.058\cdot30}\approx 3.8\cdot10^{-34}\ \text{m}$.

**The stripes.** $s=\tfrac{3.8\cdot10^{-34}\cdot100}1=3.8\cdot10^{-32}\ \text{m}$: billions of billions of times narrower than an atom.

**The reading.** The rule is the same for everyone. For the ball the pattern is too fine for any detector, and the average between full and empty reproduces the sum of the sand. Moreover air and light carry the trace of its path away everywhere.
:::

```python A pattern born of numbers
from math import cos, pi, sin
from random import Random

wave, d, width, L = 50e-12, 272e-9, 62e-9, 0.24

def p(x):
    u = pi * width * x / (wave * L)
    one = (sin(u) / u) ** 2 if u else 1
    return one * cos(pi * d * x / (wave * L)) ** 2

def arrivals(how_many, r):
    columns = [0] * 21
    while how_many:
        x = r.uniform(-105e-6, 105e-6)
        if r.random() < p(x):
            columns[int((x + 105e-6) / 10e-6)] += 1
            how_many -= 1
    return columns

for n in (20, 200, 20000):
    c = arrivals(n, Random(4))
    print(f"{n:6}", "".join(" .:-=+*#%@"[min(9, 10 * v // max(c))] for v in c))
>>> uscita
    20 :+  +:@  #++    : +  
   200 .=: :=@. +@+ .#:. +=:
 20000 .=- .*%: +@+ :#*. ==.
```

Every character collects the arrivals of a band ten micrometres wide. With twenty electrons it is noise, with twenty thousand the stripes can be counted. Between the two lines the rule stayed the same: only the number changed.

## Common mistakes {#errori}

::: errore Division of the electron into two parts
Nobody has ever found half an electron. Every detector, on the screen or near a slit, records a whole one or none. What divides between the two paths is the amplitudes, which serve to calculate the probabilities.
:::

::: errore Fringes attributed to collisions between electrons
If they came from electrons disturbing one another, they would vanish on sending them one at a time. They stay identical, and only more patience is needed.
:::

::: errore Observation mistaken for the presence of an observer
The stripes fade when the path leaves a trace in something: a gas molecule that was hit, a deflected photon, a detector switched on. The awareness of the observer enters no formula.
:::

## Exercises {#esercizi}

::: esercizio Slit separation for wider fringes [base]
With $\lambda=50\ \text{pm}$ and $L=0.24\ \text{m}$, how far apart must the slits be to have stripes every $100\ \mu\text{m}$? And how wide do the stripes become if, with $d=272\ \text{nm}$, the wavelength doubles?
>>> soluzione
**The distance.** From $s=\tfrac{\lambda L}d$ we have $d=\tfrac{\lambda L}s=\tfrac{50\cdot10^{-12}\cdot0.24}{100\cdot10^{-6}}=1.2\cdot10^{-7}\ \text{m}$, that is $120$ nanometres.
---
**The doubled wave.** $s$ is proportional to $\lambda$: from $44$ to $88$ micrometres.
:::

::: esercizio Sum of amplitudes and sum of probabilities [base]
At one point the two paths have amplitudes $0.6$ and $-0.4$, in a convenient unit. What is the probability, on the same scale, if the path is unknown? And if it is recorded? At another point the amplitudes are $0.6$ and $0.4$: answer again.
>>> soluzione
**Unknown path.** $(0.6-0.4)^2=0.04$ at the first point, $(0.6+0.4)^2=1$ at the second.
---
**Recorded path.** $0.36+0.16=0.52$ at both.
---
**The average** of $0.04$ and $1$ is again $0.52$: interference moves the arrivals from one point to another.
:::

::: esercizio Number of electrons needed to resolve the fringes [medio]
In a full stripe $3\%$ of the electrons fall, in an empty one of the same width $0.3\%$. How many electrons in all are needed for the expected difference to exceed five times the random error of the larger count?
>>> soluzione
**The counts.** With $n$ electrons we expect $0.03n$ and $0.003n$: the difference is $0.027n$.
---
**The error.** A count of rare events fluctuates by about its square root: $\sqrt{0.03n}$.
---
**The condition.** $0.027n>5\sqrt{0.03n}$, that is $\sqrt n>\tfrac{5\sqrt{0.03}}{0.027}\approx32$, and $n$ a little over a thousand.
:::

::: esercizio Resolution of the electron microscope [medio]
A microscope accelerates the electrons with a much larger voltage $V$. Neglecting relativity, show that $\lambda$ is proportional to $\tfrac1{\sqrt V}$. What is it at $60\,000$ volts, starting from the $50$ picometres at $600$ volts? Why is a small wavelength useful?
>>> soluzione
**The dependence.** The energy $eV=\tfrac12mv^2$ gives $v$ proportional to $\sqrt V$, and $\lambda=\tfrac h{mv}$ goes as $\tfrac1{\sqrt V}$.
---
**The value.** The voltage is a hundred times larger, the wavelength ten times smaller: $5$ picometres. Relativity corrects it by a few per cent.
---
**The use.** A wave blurs every detail smaller than itself. With visible light, at $500$ nanometres, atoms stay invisible.
:::

::: esercizio Contrast with unequal slits [avanzato]
One slit lets fewer electrons through, and at the central point $P_1=1$ and $P_2=\tfrac14$. What are the maximum and the minimum of the pattern? The ratio $V=\tfrac{P_{\max}-P_{\min}}{P_{\max}+P_{\min}}$ is called **sharpness**: compute it, and write it in general with $P_1$ and $P_2$.
>>> soluzione
**Maximum and minimum.** The amplitudes are $1$ and $\tfrac12$: $(1+\tfrac12)^2=\tfrac94$ and $(1-\tfrac12)^2=\tfrac14$.
---
**The sharpness.** $V=\tfrac{9/4-1/4}{9/4+1/4}=\tfrac2{5/2}=0.8$.
---
**In general.** $V=\tfrac{2\sqrt{P_1P_2}}{P_1+P_2}$, which is $1$ only if $P_1=P_2$. A path four times less travelled takes away barely a fifth of the sharpness.
:::

## Did you get it? {#domande}

::: domanda Independence of successive arrivals
Nine hundred and ninety-nine electrons have already drawn the stripes. What changes for the thousandth?
( ) It must fall where dots are missing. | That would be the mistake of someone waiting for an overdue number in a lottery.
(x) Nothing: it has the same table of probabilities as the first. | The pattern was already written in the apparatus, before the first arrival.
( ) It is drawn to the fullest stripes. | The previous arrivals exert no force on it.
:::

::: domanda Closing one slit at a minimum
At a point where with two slits nobody arrives, the right slit is closed. What happens there?
(x) Electrons begin to arrive. | The amplitude that cancelled the other is missing.
( ) Half the electrons of the former centre arrive. | The right comparison is with the pattern of a single slit.
( ) It stays dark, because fewer electrons get through. | Fewer electrons get through in all, and more of them arrive there.
:::

::: domanda Unobserved record of the path
Near one slit a gas is hit only by the electrons passing there. Nobody checks the gas. What pattern forms?
( ) Stripes shifted by half a step. | A shift would come from a phase equal for all, whereas here a trace remains.
( ) The stripes, because nobody looked. | The formulas do not ask whether anyone is looking.
(x) Two overlapping patches, without stripes. | The trace of the path exists in the gas, and that is enough.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every electron arrives whole, at a point that nobody can predict; the stripes belong to the probability.
- With every path goes an amplitude. If the path stays unknown we add the amplitudes, then square.
- Opening one more path can take arrivals away: this is interference.
- The stripes are $\tfrac{\lambda L}d$ apart, with $\lambda=\tfrac h{mv}$ for any particle.
- A trace of the path, even if never read, wipes out the stripes.
:::

**Before this lesson**: [Interference and interferometers](unit:physics-28); [Complex numbers, arithmetic and polynomials](unit:math-p03).

**After this lesson**: [Sum of amplitudes](unit:doppia-fenditura-e-ampiezze-2); [Amplitudes and interference](unit:qubit-1).

**Further reading**: R. Feynman, *The Feynman Lectures on Physics*, volume III, chapter 1; P. G. Merli, G. F. Missiroli, G. Pozzi, “On the statistical aspect of electron interference phenomena”, 1976; R. Bach and others, “Controlled double-slit electron diffraction”, 2013.
