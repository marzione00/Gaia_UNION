---
unit: equazioni-differenziali-4
titolo: Oscillations, epidemics, circuits
sottotitolo: The same equations under a bridge, in a radio and in a city falling ill
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Resonance of a bridge
In 1831 a company of soldiers marched across the suspension bridge at Broughton, near Manchester. The bridge began to sway to the rhythm of the steps, the soldiers amused themselves by going along with it, and the bridge gave way. Since then troops cross bridges out of step. Every push was too weak to do damage. How can a small force, repeated, destroy what a large steady force does not scratch?
:::

The answer is an equation we have already solved, with a periodic force on the right. The same equation governs the circuit that tunes a radio and the suspension of a car. Beside it we shall put a system of three equations describing an epidemic, where no formula exists and calculation by steps shows what makes a contagion unstoppable and what puts it out.

## The idea in words {#idea}

::: idea Rhythm matters more than force
An oscillator has a frequency of its own. Pushes at the same rhythm always arrive at the right moment and the energy accumulates; at another rhythm one push out of two brakes. The amplitude stops growing when friction dissipates, at every cycle, as much energy as comes in.
:::

The swing shows it. A three-year-old child, pushing at the right moment, makes an adult swing up high. An adult pushing at random obtains little. It is the same sieve met with Fourier series: of any force the oscillator listens to the component close to its own frequency and ignores almost all the rest.

An epidemic too has a number that decides everything. If every sick person infects on average more than one other, the contagion grows by itself; if fewer than one, it dies out by itself. The change of behaviour is sharp, like that between oscillating and returning.

The analogy of the swing has two limits.

- A wide swing slows down: its period grows with the amplitude and the resonance falls out of step by itself. In the linear equation this brake is missing.
- Whoever pushes a swing watches it. A bridge and the soldiers can influence each other, and then the force depends on the motion: a richer model is needed.

## The guided experiment {#esperimento}

::: previsione Damping and resonance amplitude
We push an oscillator exactly at its frequency. If the damping becomes ten times smaller, the steady amplitude:
( ) stays the same, because the push is the same
( ) increases by $10\%$
(x) becomes ten times larger
>>> esito
In resonance the amplitude is $\tfrac F{2\gamma\omega}$: only friction limits it. With $\gamma=0.1$ the response is $5$ times that of a steady push, with $\gamma=0.01$ it is $50$ times. It takes longer to get there, though, about $\tfrac1\gamma$.
:::

::: laboratorio pendenze
{"vista":"oscillatore","omega":1,"gamma":0.1,"forza":1,"frequenza":0.5,"x0":0,"t":80,"scelte":[{"nome":"ω = 1","omega":1,"gamma":0.1,"forza":1,"frequenza":0.5,"x0":0,"t":80},{"nome":"ω = 1, γ = 0","omega":1,"gamma":0,"forza":1,"frequenza":0.9,"x0":0,"t":80}]}
---
Take the frequency of the push from $0.5$ to $2$ and note the steady amplitude: where is the peak? What remains beyond $2$? Then choose the undamped case and approach $1$ slowly: periodic swellings appear. What happens to their duration?
:::

Below resonance the oscillator follows the push, above it barely moves: it is the principle of suspensions, which isolate from rapid vibrations. Without friction, the two nearby frequencies add and cancel in turn; these are **beats**, which whoever tunes a guitar listens to in order to know when two strings coincide. At $\Omega=\omega$ the duration of the swelling becomes infinite, and the amplitude grows without end.

## The formalism {#formalismo}

::: legge Response of a forced oscillator
For $x''+2\gamma x'+\omega^2x=F\cos\Omega t$, once the transient that falls like $e^{-\gamma t}$ has passed, the motion is $A\cos(\Omega t-\varphi)$ with

$$A=\frac F{\sqrt{(\omega^2-\Omega^2)^2+4\gamma^2\Omega^2}}.$$
:::

The frequency of the response is always that of the push. The oscillator decides how much to respond and with what delay. In a circuit with inductance $L$, resistance $R$ and capacitance $C$ the charge obeys the same equation, with $\omega=\tfrac1{\sqrt{LC}}$ and $2\gamma=\tfrac RL$: turning the knob of the radio changes $C$ and brings the resonance onto the chosen station.

::: definizione SIR model
A population is divided into fractions: $S$ those who can fall ill, $I$ those who are contagious, $R$ those who have recovered and are immune. With contagion $\beta$ and recovery $g$:

$$S'=-\beta SI,\qquad I'=\beta SI-gI,\qquad R'=gI.$$

The **reproduction number** is $R_0=\tfrac\beta g$: how many people a sick person infects in a population that is all susceptible.
:::

::: lettura A threshold that stops the growth
{"w":412,"h":246,"items":[{"t":"line","p":[30.5,208,408.5,208],"c":"muted","w":1.4},{"t":"line","p":[34.0,213.3,34.0,8.6],"c":"muted","w":1.4},{"t":"line","p":[34.0,148.7,167.0,148.7],"c":"accent","w":1.8,"dash":true,"parte":"p"},{"t":"line","p":[167.0,208,167.0,148.7],"c":"accent","w":1.8,"dash":true,"parte":"p"},{"t":"poly","pts":[[34.0,30.2],[37.5,30.2],[41.0,30.3],[44.5,30.4],[48.0,30.5],[51.5,30.6],[55.0,30.8],[58.5,31.0],[62.0,31.2],[65.5,31.5],[69.0,31.9],[72.5,32.3],[76.0,32.8],[79.5,33.4],[83.0,34.2],[86.5,35.1],[90.0,36.2],[93.5,37.5],[97.0,39.1],[100.5,41.0],[104.0,43.2],[107.5,45.8],[111.0,48.9],[114.5,52.4],[118.0,56.5],[121.5,61.1],[125.0,66.2],[128.5,71.9],[132.0,78.2],[135.5,84.8],[139.0,91.9],[142.5,99.1],[146.0,106.5],[149.5,113.9],[153.0,121.1],[156.5,128.1],[160.0,134.7],[163.5,140.9],[167.0,146.7],[170.5,152.0],[174.0,156.8],[177.5,161.1],[181.0,165.0],[184.5,168.5],[188.0,171.6],[191.5,174.3],[195.0,176.8],[198.5,178.9],[202.0,180.8],[205.5,182.5],[209.0,184.0],[212.5,185.4],[216.0,186.6],[219.5,187.6],[223.0,188.6],[226.5,189.4],[230.0,190.2],[233.5,190.8],[237.0,191.4],[240.5,192.0],[244.0,192.5],[247.5,192.9],[251.0,193.3],[254.5,193.7],[258.0,194.0],[261.5,194.3],[265.0,194.6],[268.5,194.8],[272.0,195.0],[275.5,195.2],[279.0,195.4],[282.5,195.6],[286.0,195.7],[289.5,195.9],[293.0,196.0],[296.5,196.1],[300.0,196.2],[303.5,196.3],[307.0,196.4],[310.5,196.5],[314.0,196.6],[317.5,196.6],[321.0,196.7],[324.5,196.8],[328.0,196.8],[331.5,196.9],[335.0,196.9],[338.5,196.9],[342.0,197.0],[345.5,197.0],[349.0,197.1],[352.5,197.1],[356.0,197.1],[359.5,197.1],[363.0,197.2],[366.5,197.2],[370.0,197.2],[373.5,197.2],[377.0,197.2],[380.5,197.2],[384.0,197.3],[387.5,197.3],[391.0,197.3],[394.5,197.3],[398.0,197.3],[401.5,197.3]],"c":"force2","w":3,"parte":"s"},{"t":"poly","pts":[[34.0,208.0],[37.5,208.0],[41.0,208.0],[44.5,207.9],[48.0,207.9],[51.5,207.8],[55.0,207.8],[58.5,207.7],[62.0,207.6],[65.5,207.6],[69.0,207.4],[72.5,207.3],[76.0,207.1],[79.5,206.9],[83.0,206.6],[86.5,206.3],[90.0,206.0],[93.5,205.5],[97.0,205.0],[100.5,204.3],[104.0,203.5],[107.5,202.5],[111.0,201.4],[114.5,200.1],[118.0,198.5],[121.5,196.7],[125.0,194.6],[128.5,192.1],[132.0,189.3],[135.5,186.2],[139.0,182.7],[142.5,178.9],[146.0,174.7],[149.5,170.3],[153.0,165.5],[156.5,160.6],[160.0,155.4],[163.5,150.1],[167.0,144.8],[170.5,139.5],[174.0,134.1],[177.5,128.9],[181.0,123.7],[184.5,118.7],[188.0,113.9],[191.5,109.3],[195.0,104.8],[198.5,100.5],[202.0,96.5],[205.5,92.7],[209.0,89.1],[212.5,85.7],[216.0,82.4],[219.5,79.4],[223.0,76.6],[226.5,74.0],[230.0,71.5],[233.5,69.3],[237.0,67.1],[240.5,65.1],[244.0,63.3],[247.5,61.6],[251.0,60.0],[254.5,58.5],[258.0,57.1],[261.5,55.9],[265.0,54.7],[268.5,53.6],[272.0,52.6],[275.5,51.7],[279.0,50.8],[282.5,50.0],[286.0,49.3],[289.5,48.6],[293.0,48.0],[296.5,47.4],[300.0,46.9],[303.5,46.4],[307.0,45.9],[310.5,45.5],[314.0,45.1],[317.5,44.8],[321.0,44.5],[324.5,44.2],[328.0,43.9],[331.5,43.6],[335.0,43.4],[338.5,43.2],[342.0,43.0],[345.5,42.8],[349.0,42.6],[352.5,42.4],[356.0,42.3],[359.5,42.2],[363.0,42.0],[366.5,41.9],[370.0,41.8],[373.5,41.7],[377.0,41.6],[380.5,41.5],[384.0,41.5],[387.5,41.4],[391.0,41.3],[394.5,41.3],[398.0,41.2],[401.5,41.2]],"c":"force3","w":3,"parte":"r"},{"t":"poly","pts":[[34.0,207.8],[37.5,207.8],[41.0,207.7],[44.5,207.7],[48.0,207.6],[51.5,207.5],[55.0,207.4],[58.5,207.3],[62.0,207.1],[65.5,206.9],[69.0,206.7],[72.5,206.4],[76.0,206.1],[79.5,205.7],[83.0,205.2],[86.5,204.6],[90.0,203.8],[93.5,203.0],[97.0,202.0],[100.5,200.8],[104.0,199.3],[107.5,197.7],[111.0,195.7],[114.5,193.5],[118.0,191.0],[121.5,188.3],[125.0,185.2],[128.5,181.9],[132.0,178.5],[135.5,175.0],[139.0,171.4],[142.5,168.0],[146.0,164.8],[149.5,161.9],[153.0,159.4],[156.5,157.4],[160.0,155.9],[163.5,154.9],[167.0,154.5],[170.5,154.6],[174.0,155.1],[177.5,156.0],[181.0,157.2],[184.5,158.8],[188.0,160.5],[191.5,162.4],[195.0,164.4],[198.5,166.5],[202.0,168.7],[205.5,170.8],[209.0,172.9],[212.5,175.0],[216.0,177.0],[219.5,178.9],[223.0,180.8],[226.5,182.6],[230.0,184.3],[233.5,185.9],[237.0,187.4],[240.5,188.9],[244.0,190.2],[247.5,191.5],[251.0,192.7],[254.5,193.8],[258.0,194.8],[261.5,195.8],[265.0,196.7],[268.5,197.6],[272.0,198.3],[275.5,199.1],[279.0,199.7],[282.5,200.4],[286.0,201.0],[289.5,201.5],[293.0,202.0],[296.5,202.5],[300.0,202.9],[303.5,203.3],[307.0,203.6],[310.5,204.0],[314.0,204.3],[317.5,204.6],[321.0,204.8],[324.5,205.1],[328.0,205.3],[331.5,205.5],[335.0,205.7],[338.5,205.9],[342.0,206.1],[345.5,206.2],[349.0,206.4],[352.5,206.5],[356.0,206.6],[359.5,206.7],[363.0,206.8],[366.5,206.9],[370.0,207.0],[373.5,207.1],[377.0,207.1],[380.5,207.2],[384.0,207.3],[387.5,207.3],[391.0,207.4],[394.5,207.4],[398.0,207.5],[401.5,207.5]],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[167.0,154.5,5.5],"c":"accent","parte":"p"},{"t":"text","p":[85.0,55.8],"s":"S","size":18,"c":"force2","i":true,"parte":"s"},{"t":"text","p":[264.0,174.4],"s":"I","size":18,"c":"force","i":true,"parte":"i"},{"t":"text","p":[286.0,34.9],"s":"R","size":18,"c":"force3","i":true,"parte":"r"},{"t":"text","p":[60.0,140.7],"s":"1/R₀","size":15,"c":"accent","parte":"p"},{"t":"text","p":[373.5,230],"s":"days","size":14.5,"c":"muted"},{"t":"text","p":[167.0,230],"s":"peak","size":14.5,"c":"accent","parte":"p"}]}
---
$$I'=g\,I\,(R_0\,\parte{s}{S}-1)\qquad\parte{p}{S=\frac1{R_0}}\qquad\parte{i}{I}\qquad\parte{r}{R}$$

[s] $S$ : the susceptible fall throughout the epidemic
[i] $I$ : the contagious grow as long as $S$ is above the threshold
[p] $S=\tfrac1{R_0}$ : the threshold: at that instant $I$ reaches its maximum
[r] $R$ : those who have gone through the illness: it stops short of everyone
:::

Everything is read in the second equation. $I$ grows if $R_0S>1$. At the start $S\approx1$, so $R_0>1$ is needed for the epidemic to start. When $S$ falls below $\tfrac1{R_0}$ the contagion declines, even if nobody intervenes. If a fraction $1-\tfrac1{R_0}$ of the population is already immune, the epidemic dies at birth: it is **herd immunity**, which for $R_0=3$ asks for two thirds, for measles, with $R_0$ around $15$, more than $93\%$.

| $R_0$ | Peak of the contagious | Who falls ill in all |
|---|---|---|
| $1.5$ | $6\%$ | $58\%$ |
| $2$ | $15\%$ | $80\%$ |
| $3$ | $30\%$ | $94\%$ |

These numbers describe the model, which supposes a well-mixed population, without changes of behaviour. A real city has families, schools, caution: the model serves to understand the mechanism and to compare interventions, and to forecast we need data and richer versions.

::: approfondimento Collapse of the Tacoma bridge
On 7 November 1940 the Tacoma bridge, in the state of Washington, twisted for more than an hour under a steady wind of about $65$ kilometres per hour and collapsed. Many books cite it as an example of forced resonance, with the wind in the role of the soldiers. Later analyses tell a different story: the wind was steady, without a rhythm of its own, and it was the bridge itself, by twisting, that changed the air flow and drew energy from it. In the equation it is as if the damping $\gamma$ became negative beyond a certain wind speed: the solution contains $e^{|\gamma|t}$ and grows by itself. It is called aeroelastic instability, and since then bridges are tested in wind tunnels. Two similar equations can have different causes and remedies.
:::

## The proofs {#dimostrazione}

**The steady amplitude.** It pays to move to complex numbers: $F\cos\Omega t$ is the real part of $Fe^{i\Omega t}$. Try $x=ze^{i\Omega t}$: every derivative multiplies by $i\Omega$, and there remains $z(-\Omega^2+2i\gamma\Omega+\omega^2)=F$. The modulus of $z$ is the amplitude:

$$|z|=\frac F{|(\omega^2-\Omega^2)+2i\gamma\Omega|}=\frac F{\sqrt{(\omega^2-\Omega^2)^2+4\gamma^2\Omega^2}}.\qquad\square$$

**How many fall ill.** Dividing the first equation by the third we have $\tfrac{dS}{dR}=-R_0S$, hence $S=S(0)\,e^{-R_0R}$, starting from $R=0$. At the end $I=0$ and $S=1-R$: with $S(0)\approx1$ the total $r$ of the sick satisfies $1-r=e^{-R_0r}$. For $R_0>1$ the solution lies between $0$ and $1$, ends excluded: someone always stays out. $\square$

## Worked examples {#esempi}

::: esempio Suspension on a bumpy road
Each wheel of a car carries $400$ kg on a spring of $40\,000$ N/m. The road has a bump every $5$ metres. At which speed is the ride worst?

**The natural frequency.** $\omega=\sqrt{\tfrac km}=\sqrt{100}=10$ rad/s, that is $1.6$ oscillations per second.

**The resonance.** The bumps arrive $\tfrac v5$ times per second: $v=5\cdot1.59=8$ m/s, about $29$ km/h.

**The remedy.** The dampers raise $\gamma$ and lower the peak. Beyond the critical speed the wheels follow the bumps and the body almost ignores them. On desert tracks drivers know that it pays to go faster.
:::

::: esempio Vaccination coverage threshold
A disease has $R_0=3$, and the sick remain contagious for $10$ days on average. What changes if half the population is vaccinated?

**The parameters.** $g=0.1$ per day, $\beta=0.3$ per day.

**The new start.** $S(0)=0.5$: every sick person infects at the start $3\cdot0.5=1.5$ people. The epidemic still starts, more slowly.

**The numbers.** Calculation by steps gives a peak of $3\%$ instead of $30\%$, and in all $29\%$ sick instead of $94\%$: those without the vaccine have benefited too. Above two thirds vaccinated the contagion dies out at once.
:::

The program solves the model with Runge and Kutta and reproduces these comparisons.

```python Three versions of the same epidemic
g, h = 0.1, 0.1

def derivatives(S, I, R0):
    infections = R0 * g * S * I
    return -infections, infections - g * I

def epidemic(R0, vaccinated=0.0):
    I, day, peak, when = 0.001, 0.0, 0.0, 0.0
    S = start = 1 - I - vaccinated
    while I > 1e-6:
        a, b = derivatives(S, I, R0)
        c, d = derivatives(S + h / 2 * a, I + h / 2 * b, R0)
        e, f = derivatives(S + h / 2 * c, I + h / 2 * d, R0)
        p, q = derivatives(S + h * e, I + h * f, R0)
        S += h / 6 * (a + 2 * c + 2 * e + p)
        I += h / 6 * (b + 2 * d + 2 * f + q)
        day += h
        if I > peak:
            peak, when = I, day
    return peak, when, start - S

for R0, v in ((3, 0), (1.5, 0), (3, 0.5), (3, 0.7)):
    peak, when, total = epidemic(R0, v)
    print(f"R0 = {R0:3}, vaccinated {v:4.0%}: peak {peak:5.1%} "
          f"on day {when:3.0f}, in all {total:5.1%}")
>>> uscita
R0 =   3, vaccinated   0%: peak 30.1% on day  38, in all 94.0%
R0 = 1.5, vaccinated   0%: peak  6.4% on day 114, in all 58.3%
R0 =   3, vaccinated  50%: peak  3.2% on day 100, in all 29.2%
R0 =   3, vaccinated  70%: peak  0.1% on day   0, in all  0.8%
```

Halving the contacts and vaccinating half the people slow the contagion in the same way; the second protects in a lasting manner, and the people who fall ill are half as many.

## Common mistakes {#errori}

::: errore Forcing frequency and natural frequency
In the steady state the oscillator vibrates with the frequency of the push. Its natural frequency is heard only in the initial transient, which then dies out.
:::

::: errore Extrapolation of exponential growth
At the start of an epidemic $I$ grows like $e^{(\beta-g)t}$. Extrapolating we exceed within a few weeks the number of inhabitants. The growth slows as soon as $S$ begins to fall.
:::

::: errore Peak mistaken for the end of the epidemic
At the peak $S=\tfrac1{R_0}$ and the contagious are at their maximum: from there they decline, and meanwhile they keep infecting. With $R_0=3$ at the peak about $67\%$ have fallen ill, at the end $94\%$.
:::

## Exercises {#esercizi}

::: esercizio Tuning of an LC circuit [base]
A circuit has $L=0.1\ \mu$H. Which capacitance puts it in resonance at $100$ MHz?
>>> soluzione
**The formula.** $\omega=2\pi f=\tfrac1{\sqrt{LC}}$, hence $C=\tfrac1{(2\pi f)^2L}$.
---
**The number.** $\tfrac1{(6.28\cdot10^8)^2\cdot10^{-7}}=2.5\cdot10^{-11}$ F, that is $25$ picofarads.
:::

::: esercizio Amplitude near resonance [base]
With $\omega=1$, $\gamma=0.05$ and $F=1$ calculate the amplitude for $\Omega=0.5$, $1$ and $2$.
>>> soluzione
**Below resonance.** $\tfrac1{\sqrt{0.75^2+0.05^2}}=1.33$.
---
**In resonance.** $\tfrac1{2\cdot0.05}=10$.
---
**Above.** $\tfrac1{\sqrt{9+0.04}}=0.33$: the oscillator moves a third of what it would do with a steady push.
:::

::: esercizio Herd immunity with an imperfect vaccine [medio]
A disease spreads with $R_0=5$ and a vaccine is effective in $90\%$ of cases. What part of the population must be vaccinated for the contagion not to start?
>>> soluzione
**The immune needed.** $1-\tfrac15=80\%$.
---
**The vaccinated.** $0.9\,v=0.8$, hence $v=89\%$. With a vaccine effective at $75\%$ more than $100\%$ would be needed: alone it would be insufficient.
:::

::: esercizio Beats [medio]
Without friction, $x''+\omega^2x=F\cos\Omega t$ with $x(0)=x'(0)=0$ and $\Omega\neq\omega$. Find $x(t)$ and write it as a product of two sines.
>>> soluzione
**The solution.** Particular $\tfrac F{\omega^2-\Omega^2}\cos\Omega t$; with the conditions, $x=\tfrac F{\omega^2-\Omega^2}(\cos\Omega t-\cos\omega t)$.
---
**The product.** $x=\tfrac{2F}{\omega^2-\Omega^2}\sin\tfrac{(\omega-\Omega)t}2\,\sin\tfrac{(\omega+\Omega)t}2$.
---
**The reading.** The second sine is the rapid oscillation, the first a slow envelope, of duration $\tfrac{2\pi}{|\omega-\Omega|}$. For $\Omega\to\omega$ the product tends to $\tfrac{Ft}{2\omega}\sin\omega t$: the linear growth of resonance.
:::

::: esercizio Lotka-Volterra model [avanzato]
$x'=x-0.1xy$, $y'=0.075xy-1.5y$ describe hares and lynxes. Find the equilibrium and linearise near it. What motion do you predict?
>>> soluzione
**The equilibrium.** $1-0.1y=0$ and $0.075x-1.5=0$: $y=10$, $x=20$.
---
**The deviations.** With $x=20+u$, $y=10+w$ and neglecting the products: $u'=-2w$, $w'=0.75u$.
---
**The motion.** $u''=-1.5u$: an oscillation with period $\tfrac{2\pi}{\sqrt{1.5}}=5.1$. The lynxes follow the hares with a delay of a quarter of a period, and neither species settles.
:::

## Did you get it? {#domande}

::: domanda Reduction of vibrations
A machine vibrates a lot because it works at the natural frequency of the floor. Which intervention is useless?
( ) Changing the speed of rotation. | It moves the push away from resonance, and helps.
( ) Adding dampers. | It raises $\gamma$, which in resonance is the only limit on the amplitude.
(x) Waiting for the transient to end. | The transient passes, and what remains is precisely the wide oscillation.
:::

::: domanda Susceptibles at the epidemic peak
In a SIR model with $R_0=4$, what fraction is still susceptible on the day when the contagious are at their maximum?
(x) One quarter. | $I'=0$ when $R_0S=1$.
( ) Half. | That would hold for $R_0=2$.
( ) Almost zero. | $S$ gets that low, if ever, at the end.
:::

::: domanda Analogy between circuit and oscillator
In an RLC circuit which quantity plays the role of friction?
( ) The inductance. | It opposes changes in current, as a mass opposes changes in velocity.
( ) The capacitance. | It stores energy and gives it back, like a spring.
(x) The resistance. | It turns energy into heat, and $2\gamma=\tfrac RL$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An oscillator responds strongly to frequencies near its own; friction sets the height of the peak.
- Bridges, circuits and suspensions obey the same equation, with different names for the constants.
- An epidemic starts if $R_0S>1$ and stops before reaching everyone.
- A model explains and compares; to forecast we need data and an idea of its limits.
:::

**Before this lesson**: [Solution methods](unit:equazioni-differenziali-3).

**After this lesson**: [Partial derivatives and gradient](unit:funzioni-di-piu-variabili-1). For linear systems of equations: [Dynamical systems and stochastic matrices](unit:autovalori-4).

**Further reading**: S. H. Strogatz, *Nonlinear Dynamics and Chaos*, chapters 5 and 6; K. Y. Billah and R. H. Scanlan, *Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks*, 1991.
