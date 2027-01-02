---
unit: serie-di-potenze-e-di-fourier-4
titolo: Parseval's identity and sampling
sottotitolo: Energy, samples, compression: the recipe of a wave put to work
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Aliasing in film footage
In films the wheels of a stagecoach sometimes look still, sometimes turn backwards, while the horses run forward. A music recorder, if the sound contains frequencies that are too high, invents low ones that nobody played. They are the same error. What is lost when we look at a continuous phenomenon only at separate instants, and when is nothing lost instead?
:::

Fourier's recipe, born for heat, today supports almost everything that travels on a cable or is saved in an archive. It says how much energy lies in each frequency, and hence what can be thrown away. It says how dense the samples of a sound must be. It turns difficult equations into multiplications. In this lesson we see these uses one by one, with their limits.

## The idea in words {#idea}

::: idea Two descriptions of the same object
A signal can be described instant by instant, or frequency by frequency. The two descriptions contain the same information. Some questions are easy in the first and hard in the second, others the opposite: the craft is to pass from one to the other.
:::

It is the difference between a recording and a score. The recording says what the air pressure was at each instant; the score says which notes are playing. To lower the bass of a recording long calculations are needed, on the score an eraser is enough. An equaliser passes to the score, corrects, and returns to the recording.

The passage preserves energy. The mean of the square of a wave, which for a sound is the power, is the sum of the contributions of the single harmonics. If almost all the energy lies in a few of them, we can keep those and forget the others.

The analogy has two limits.

- A score also says when each note plays. The Fourier series describes the whole period in one block; to follow a melody the sound is cut into short windows, each with its own recipe.
- A score is a summary. The complete recipe is reversible, without any loss.

## The guided experiment {#esperimento}

::: previsione Gibbs phenomenon
With many harmonics the sum copies the square wave almost everywhere, whose maximum is $1$. Next to the jump the sum exceeds $1$ by a little. With a hundred harmonics that overshoot:
( ) is a hundred times smaller than with one
( ) disappears altogether
(x) is equally high, about $0.18$, and narrower
( ) grows
>>> esito
The peak moves closer to the jump, gets thinner and stays $1.179$ high. It is called the Gibbs phenomenon. The energy of the error goes to zero, because the curl becomes extremely thin; the largest error does not. It is the same contrast between convergence in the mean and uniform convergence.
:::

::: laboratorio fourier
{"onda":"quadra","n":9,"singole":false,"scelte":["quadra","triangolo","impulso","dente"]}
---
Follow three numbers while adding harmonics: the energy gathered, the mean squared error, the highest value of the sum. Which always improve and which one stops? For each wave, how many harmonics are enough for $95\%$ of the energy?
:::

For the triangular wave the first harmonic is enough, the square one needs nine, four of them zero; the sawtooth and the pulse ask for about a dozen. Whoever transmits a digital signal, that is a row of square waves, chooses the bandwidth of the channel in just this way: enough for zeros and ones to remain distinguishable.

## The formalism {#formalismo}

::: legge Parseval's identity
If $f$ has period $2\pi$ and integrable square,

$$\frac1{2\pi}\int_{-\pi}^\pi f(x)^2\,dx=\frac{a_0^2}4+\frac12\sum_{n=1}^\infty\big(a_n^2+b_n^2\big).$$
:::

It is Pythagoras' theorem in the space of functions: the square of the length is the sum of the squares of the perpendicular components. Stopping at $N$ harmonics, the missing energy is exactly that of the terms left out.

::: legge Sampling theorem
A signal whose frequencies all lie below $B$ is determined by its samples, if these are taken at a rate $f_s>2B$. With sparser samples, a frequency $f$ becomes indistinguishable from $|f-f_s|$.
:::

::: lettura Two waves, the same samples
{"w":412,"h":196,"items":[{"t":"line","p":[18.8,96,400.4,96],"c":"muted","w":1.4},{"t":"poly","pts":[[26.0,38.0],[26.7,38.4],[27.4,39.5],[28.2,41.3],[28.9,43.8],[29.6,47.0],[30.3,50.8],[31.0,55.2],[31.8,60.2],[32.5,65.5],[33.2,71.3],[33.9,77.4],[34.6,83.7],[35.4,90.2],[36.1,96.7],[36.8,103.3],[37.5,109.7],[38.2,116.0],[39.0,122.0],[39.7,127.7],[40.4,133.0],[41.1,137.8],[41.8,142.1],[42.6,145.7],[43.3,148.8],[44.0,151.2],[44.7,152.8],[45.4,153.8],[46.2,154.0],[46.9,153.4],[47.6,152.2],[48.3,150.2],[49.0,147.5],[49.8,144.2],[50.5,140.2],[51.2,135.7],[51.9,130.7],[52.6,125.2],[53.4,119.4],[54.1,113.2],[54.8,106.9],[55.5,100.4],[56.2,93.8],[57.0,87.3],[57.7,80.9],[58.4,74.6],[59.1,68.7],[59.8,63.1],[60.6,57.9],[61.3,53.2],[62.0,49.1],[62.7,45.5],[63.4,42.6],[64.2,40.4],[64.9,38.9],[65.6,38.1],[66.3,38.1],[67.0,38.8],[67.8,40.2],[68.5,42.3],[69.2,45.2],[69.9,48.7],[70.6,52.7],[71.4,57.4],[72.1,62.5],[72.8,68.1],[73.5,74.0],[74.2,80.2],[75.0,86.6],[75.7,93.1],[76.4,99.6],[77.1,106.2],[77.8,112.5],[78.6,118.7],[79.3,124.6],[80.0,130.1],[80.7,135.2],[81.4,139.7],[82.2,143.8],[82.9,147.2],[83.6,149.9],[84.3,152.0],[85.0,153.3],[85.8,154.0],[86.5,153.8],[87.2,153.0],[87.9,151.4],[88.6,149.1],[89.4,146.1],[90.1,142.5],[90.8,138.3],[91.5,133.5],[92.2,128.3],[93.0,122.7],[93.7,116.7],[94.4,110.4],[95.1,104.0],[95.8,97.5],[96.6,90.9],[97.3,84.4],[98.0,78.1],[98.7,72.0],[99.4,66.2],[100.2,60.7],[100.9,55.8],[101.6,51.3],[102.3,47.4],[103.0,44.2],[103.8,41.6],[104.5,39.6],[105.2,38.5],[105.9,38.0],[106.6,38.3],[107.4,39.3],[108.1,41.1],[108.8,43.5],[109.5,46.6],[110.2,50.4],[111.0,54.7],[111.7,59.6],[112.4,64.9],[113.1,70.6],[113.8,76.7],[114.6,83.0],[115.3,89.5],[116.0,96.0],[116.7,102.5],[117.4,109.0],[118.2,115.3],[118.9,121.4],[119.6,127.1],[120.3,132.4],[121.0,137.3],[121.8,141.6],[122.5,145.4],[123.2,148.5],[123.9,150.9],[124.6,152.7],[125.4,153.7],[126.1,154.0],[126.8,153.5],[127.5,152.4],[128.2,150.4],[129.0,147.8],[129.7,144.6],[130.4,140.7],[131.1,136.2],[131.8,131.3],[132.6,125.8],[133.3,120.0],[134.0,113.9],[134.7,107.6],[135.4,101.1],[136.2,94.5],[136.9,88.0],[137.6,81.6],[138.3,75.3],[139.0,69.3],[139.8,63.7],[140.5,58.5],[141.2,53.7],[141.9,49.5],[142.6,45.9],[143.4,42.9],[144.1,40.6],[144.8,39.0],[145.5,38.2],[146.2,38.0],[147.0,38.7],[147.7,40.0],[148.4,42.1],[149.1,44.8],[149.8,48.2],[150.6,52.3],[151.3,56.8],[152.0,61.9],[152.7,67.4],[153.4,73.3],[154.2,79.5],[154.9,85.8],[155.6,92.4],[156.3,98.9],[157.0,105.4],[157.8,111.8],[158.5,118.0],[159.2,123.9],[159.9,129.5],[160.6,134.6],[161.4,139.3],[162.1,143.3],[162.8,146.8],[163.5,149.7],[164.2,151.8],[165.0,153.2],[165.7,153.9],[166.4,153.9],[167.1,153.1],[167.8,151.6],[168.6,149.4],[169.3,146.5],[170.0,142.9],[170.7,138.8],[171.4,134.1],[172.2,128.9],[172.9,123.3],[173.6,117.4],[174.3,111.1],[175.0,104.7],[175.8,98.2],[176.5,91.6],[177.2,85.1],[177.9,78.8],[178.6,72.6],[179.4,66.8],[180.1,61.3],[180.8,56.3],[181.5,51.8],[182.2,47.8],[183.0,44.5],[183.7,41.8],[184.4,39.8],[185.1,38.6],[185.8,38.0],[186.6,38.2],[187.3,39.2],[188.0,40.8],[188.7,43.2],[189.4,46.3],[190.2,49.9],[190.9,54.2],[191.6,59.0],[192.3,64.3],[193.0,70.0],[193.8,76.0],[194.5,82.3],[195.2,88.7],[195.9,95.3],[196.6,101.8],[197.4,108.3],[198.1,114.6],[198.8,120.7],[199.5,126.5],[200.2,131.8],[201.0,136.8],[201.7,141.2],[202.4,145.0],[203.1,148.2],[203.8,150.7],[204.6,152.5],[205.3,153.6],[206.0,154.0],[206.7,153.6],[207.4,152.5],[208.2,150.7],[208.9,148.2],[209.6,145.0],[210.3,141.2],[211.0,136.8],[211.8,131.8],[212.5,126.5],[213.2,120.7],[213.9,114.6],[214.6,108.3],[215.4,101.8],[216.1,95.3],[216.8,88.7],[217.5,82.3],[218.2,76.0],[219.0,70.0],[219.7,64.3],[220.4,59.0],[221.1,54.2],[221.8,49.9],[222.6,46.3],[223.3,43.2],[224.0,40.8],[224.7,39.2],[225.4,38.2],[226.2,38.0],[226.9,38.6],[227.6,39.8],[228.3,41.8],[229.0,44.5],[229.8,47.8],[230.5,51.8],[231.2,56.3],[231.9,61.3],[232.6,66.8],[233.4,72.6],[234.1,78.8],[234.8,85.1],[235.5,91.6],[236.2,98.2],[237.0,104.7],[237.7,111.1],[238.4,117.4],[239.1,123.3],[239.8,128.9],[240.6,134.1],[241.3,138.8],[242.0,142.9],[242.7,146.5],[243.4,149.4],[244.2,151.6],[244.9,153.1],[245.6,153.9],[246.3,153.9],[247.0,153.2],[247.8,151.8],[248.5,149.7],[249.2,146.8],[249.9,143.3],[250.6,139.3],[251.4,134.6],[252.1,129.5],[252.8,123.9],[253.5,118.0],[254.2,111.8],[255.0,105.4],[255.7,98.9],[256.4,92.4],[257.1,85.8],[257.8,79.5],[258.6,73.3],[259.3,67.4],[260.0,61.9],[260.7,56.8],[261.4,52.3],[262.2,48.2],[262.9,44.8],[263.6,42.1],[264.3,40.0],[265.0,38.7],[265.8,38.0],[266.5,38.2],[267.2,39.0],[267.9,40.6],[268.6,42.9],[269.4,45.9],[270.1,49.5],[270.8,53.7],[271.5,58.5],[272.2,63.7],[273.0,69.3],[273.7,75.3],[274.4,81.6],[275.1,88.0],[275.8,94.5],[276.6,101.1],[277.3,107.6],[278.0,113.9],[278.7,120.0],[279.4,125.8],[280.2,131.3],[280.9,136.2],[281.6,140.7],[282.3,144.6],[283.0,147.8],[283.8,150.4],[284.5,152.4],[285.2,153.5],[285.9,154.0],[286.6,153.7],[287.4,152.7],[288.1,150.9],[288.8,148.5],[289.5,145.4],[290.2,141.6],[291.0,137.3],[291.7,132.4],[292.4,127.1],[293.1,121.4],[293.8,115.3],[294.6,109.0],[295.3,102.5],[296.0,96.0],[296.7,89.5],[297.4,83.0],[298.2,76.7],[298.9,70.6],[299.6,64.9],[300.3,59.6],[301.0,54.7],[301.8,50.4],[302.5,46.6],[303.2,43.5],[303.9,41.1],[304.6,39.3],[305.4,38.3],[306.1,38.0],[306.8,38.5],[307.5,39.6],[308.2,41.6],[309.0,44.2],[309.7,47.4],[310.4,51.3],[311.1,55.8],[311.8,60.7],[312.6,66.2],[313.3,72.0],[314.0,78.1],[314.7,84.4],[315.4,90.9],[316.2,97.5],[316.9,104.0],[317.6,110.4],[318.3,116.7],[319.0,122.7],[319.8,128.3],[320.5,133.5],[321.2,138.3],[321.9,142.5],[322.6,146.1],[323.4,149.1],[324.1,151.4],[324.8,153.0],[325.5,153.8],[326.2,154.0],[327.0,153.3],[327.7,152.0],[328.4,149.9],[329.1,147.2],[329.8,143.8],[330.6,139.7],[331.3,135.2],[332.0,130.1],[332.7,124.6],[333.4,118.7],[334.2,112.5],[334.9,106.2],[335.6,99.6],[336.3,93.1],[337.0,86.6],[337.8,80.2],[338.5,74.0],[339.2,68.1],[339.9,62.5],[340.6,57.4],[341.4,52.7],[342.1,48.7],[342.8,45.2],[343.5,42.3],[344.2,40.2],[345.0,38.8],[345.7,38.1],[346.4,38.1],[347.1,38.9],[347.8,40.4],[348.6,42.6],[349.3,45.5],[350.0,49.1],[350.7,53.2],[351.4,57.9],[352.2,63.1],[352.9,68.7],[353.6,74.6],[354.3,80.9],[355.0,87.3],[355.8,93.8],[356.5,100.4],[357.2,106.9],[357.9,113.2],[358.6,119.4],[359.4,125.2],[360.1,130.7],[360.8,135.7],[361.5,140.2],[362.2,144.2],[363.0,147.5],[363.7,150.2],[364.4,152.2],[365.1,153.4],[365.8,154.0],[366.6,153.8],[367.3,152.8],[368.0,151.2],[368.7,148.8],[369.4,145.7],[370.2,142.1],[370.9,137.8],[371.6,133.0],[372.3,127.7],[373.0,122.0],[373.8,116.0],[374.5,109.7],[375.2,103.3],[375.9,96.7],[376.6,90.2],[377.4,83.7],[378.1,77.4],[378.8,71.3],[379.5,65.5],[380.2,60.2],[381.0,55.2],[381.7,50.8],[382.4,47.0],[383.1,43.8],[383.8,41.3],[384.6,39.5],[385.3,38.4],[386.0,38.0]],"c":"muted","w":1.8,"parte":"a"},{"t":"poly","pts":[[26.0,38.0],[29.6,38.1],[33.2,38.5],[36.8,39.0],[40.4,39.8],[44.0,40.8],[47.6,42.1],[51.2,43.5],[54.8,45.2],[58.4,47.0],[62.0,49.1],[65.6,51.3],[69.2,53.7],[72.8,56.3],[76.4,59.0],[80.0,61.9],[83.6,64.9],[87.2,68.1],[90.8,71.3],[94.4,74.6],[98.0,78.1],[101.6,81.6],[105.2,85.1],[108.8,88.7],[112.4,92.4],[116.0,96.0],[119.6,99.6],[123.2,103.3],[126.8,106.9],[130.4,110.4],[134.0,113.9],[137.6,117.4],[141.2,120.7],[144.8,123.9],[148.4,127.1],[152.0,130.1],[155.6,133.0],[159.2,135.7],[162.8,138.3],[166.4,140.7],[170.0,142.9],[173.6,145.0],[177.2,146.8],[180.8,148.5],[184.4,149.9],[188.0,151.2],[191.6,152.2],[195.2,153.0],[198.8,153.5],[202.4,153.9],[206.0,154.0],[209.6,153.9],[213.2,153.5],[216.8,153.0],[220.4,152.2],[224.0,151.2],[227.6,149.9],[231.2,148.5],[234.8,146.8],[238.4,145.0],[242.0,142.9],[245.6,140.7],[249.2,138.3],[252.8,135.7],[256.4,133.0],[260.0,130.1],[263.6,127.1],[267.2,123.9],[270.8,120.7],[274.4,117.4],[278.0,113.9],[281.6,110.4],[285.2,106.9],[288.8,103.3],[292.4,99.6],[296.0,96.0],[299.6,92.4],[303.2,88.7],[306.8,85.1],[310.4,81.6],[314.0,78.1],[317.6,74.6],[321.2,71.3],[324.8,68.1],[328.4,64.9],[332.0,61.9],[335.6,59.0],[339.2,56.3],[342.8,53.7],[346.4,51.3],[350.0,49.1],[353.6,47.0],[357.2,45.2],[360.8,43.5],[364.4,42.1],[368.0,40.8],[371.6,39.8],[375.2,39.0],[378.8,38.5],[382.4,38.1],[386.0,38.0]],"c":"force2","w":3.2,"parte":"b"},{"t":"circle","p":[26.0,38.0,5.5],"c":"force","parte":"c"},{"t":"circle","p":[62.0,49.1,5.5],"c":"force","parte":"c"},{"t":"circle","p":[98.0,78.1,5.5],"c":"force","parte":"c"},{"t":"circle","p":[134.0,113.9,5.5],"c":"force","parte":"c"},{"t":"circle","p":[170.0,142.9,5.5],"c":"force","parte":"c"},{"t":"circle","p":[206.0,154.0,5.5],"c":"force","parte":"c"},{"t":"circle","p":[242.0,142.9,5.5],"c":"force","parte":"c"},{"t":"circle","p":[278.0,113.9,5.5],"c":"force","parte":"c"},{"t":"circle","p":[314.0,78.1,5.5],"c":"force","parte":"c"},{"t":"circle","p":[350.0,49.1,5.5],"c":"force","parte":"c"},{"t":"circle","p":[386.0,38.0,5.5],"c":"force","parte":"c"},{"t":"text","p":[78,184],"s":"true wave","c":"muted","size":15,"parte":"a"},{"t":"text","p":[196,184],"s":"samples","c":"force","size":15,"parte":"c"},{"t":"text","p":[322,184],"s":"apparent wave","c":"force2","size":15,"parte":"b"}]}
---
$$\parte{a}{f=9}\qquad\parte{c}{f_s=10}\qquad\parte{b}{|f-f_s|=1}$$

[a] $f=9$ : the true wave: nine oscillations per second
[c] $f_s=10$ : ten snapshots per second, too few to follow it
[b] $|f-f_s|=1$ : the slow wave through the same points, and it is the one we see
:::

The wheels of the film are this. With twenty-four frames per second, a wheel whose spokes return to position a little less than twenty-four times per second appears to turn slowly backwards. In digital audio we sample at $44.1$ kHz because the ear reaches about $20$, and before sampling a filter removes everything higher: afterwards, the deception would be beyond repair.

With $N$ samples the recipe has $N$ ingredients, and is called the **discrete Fourier transform**: $X_k=\sum_{j=0}^{N-1}s_j\,e^{-2\pi ijk/N}$. It is a product of a matrix and a vector, and costs $N^2$ multiplications. The **fast transform** reaches the same result with about $N\log_2N$: for a million samples, twenty million operations instead of a million million.

| Use | What is done to the harmonics |
|---|---|
| filter | each is multiplied by a factor |
| compression | the largest are kept and rounded |
| derivative | harmonic $n$ is multiplied by $n$ |
| heat in a ring | harmonic $n$ fades like $e^{-n^2kt}$ |

::: approfondimento Fast Fourier transform
In 1965 James Cooley and John Tukey published the fast transform. One of the motives came from the cold war: to ban underground nuclear tests it was necessary to recognise them from seismograms, and fast frequency analyses on many instruments were needed. Within a few years the method spread to every laboratory. Later it was discovered that Gauss had used it around 1805 to interpolate the orbit of an asteroid, two years before Fourier's memoir, in a manuscript in Latin published after his death and long overlooked. The idea is to divide the samples into even and odd, transform the two halves and put them back together: the same strategy as merge sort. The quantum version of this transform is at the heart of Shor's algorithm.
:::

## The proofs {#dimostrazione}

**Parseval, for a finite sum.** Let $f=\tfrac{a_0}2+\sum_{n\le N}(a_n\cos nx+b_n\sin nx)$. In the square the products of different harmonics have zero integral over a period. The squares remain, with mean $\tfrac12$ each, and the constant $\tfrac{a_0^2}4$. For infinite series we pass to the limit. $\square$

**The deception of the samples.** At the instants $t_j=\tfrac j{f_s}$ we have $\cos(2\pi ft_j)=\cos\left(2\pi\tfrac{f}{f_s}j\right)$. Removing $2\pi j$ from the angle, which is a whole number of turns, leaves the value unchanged: $\cos\left(2\pi\tfrac{f-f_s}{f_s}j\right)$. Hence $f$ and $|f-f_s|$ give the same numbers, and no later calculation can separate them. $\square$

## Worked examples {#esempi}

::: esempio Energy of the first harmonics
What part of the energy of the square wave lies in the first three non-zero harmonics?

**The total.** The mean of $f^2$ is $1$.

**The contributions.** $\tfrac12b_n^2=\tfrac8{\pi^2n^2}$: for $n=1,3,5$ they are $0.8106$, $0.0901$, $0.0324$.

**The result.** $93.3\%$ of the energy in three numbers. The remaining $6.7\%$ is spread over infinitely many frequencies, and keeps the corners straight.
:::

::: esempio Heat equation on a ring
In a metal ring the temperature $u(x,t)$ obeys $u_t=k\,u_{xx}$. At the start $u=10\sin x+4\sin5x$. How does it evolve?

**One harmonic at a time.** Try $u=c(t)\sin nx$: the equation becomes $c'=-n^2k\,c$, with solution $c(t)=c(0)e^{-n^2kt}$.

**The sum.** $u=10e^{-kt}\sin x+4e^{-25kt}\sin5x$. A partial differential equation has become a list of independent equations.

**The reading.** When the first harmonic has halved, the fifth is reduced $2^{25}$ times. Fine roughness disappears almost at once, and this is why it is impossible to go back from the cold present to the original detail.
:::

The program hides two notes in a noisy signal, calculates the discrete transform and finds them again.

```python Two notes in the noise
import cmath
import random
from math import pi, sin

random.seed(3)
N = 64
signal = [
    sin(2 * pi * 5 * j / N) + 0.5 * sin(2 * pi * 12 * j / N) + random.gauss(0, 0.4) for j in range(N)
]

amplitude = {}
for k in range(1, N // 2):
    X = sum(s * cmath.exp(-2j * pi * j * k / N) for j, s in enumerate(signal))
    amplitude[k] = 2 * abs(X) / N

top = sorted(amplitude, key=amplitude.get, reverse=True)[:4]
for k in top:
    print(f"frequency {k:2}: {amplitude[k]:.2f}", "#" * round(20 * amplitude[k]))
>>> uscita
frequency  5: 0.93 ###################
frequency 12: 0.44 #########
frequency 28: 0.19 ####
frequency  4: 0.19 ####
```

The two notes emerge with amplitudes close to $1$ and to $0.5$. The noise, which in time submerged the second one, spreads over all the frequencies and in each stays low.

## Common mistakes {#errori}

::: errore Sampling at the limiting frequency
With $f_s=2f$ we may always fall on the zeros of the wave and record silence. The condition is strict, $f_s>2B$, and in practice a margin is left.
:::

::: errore Filter applied after sampling
A folded frequency falls among the good ones, looking just like them. The filter must be placed before the sampler.
:::

::: errore Harmonics added against the Gibbs peak
The Gibbs peak stays $0.18$ high with any number of harmonics. It is softened by lowering the last ones gradually instead of cutting them off at once, and accepting a less steep jump.
:::

## Exercises {#esercizi}

::: esercizio Apparent frequency of an ultrasound [base]
An ultrasound of $30$ kHz reaches a converter sampling at $44.1$ kHz without a filter. Which note is recorded?
>>> soluzione
**The check.** $44.1<2\cdot30$: the samples are too sparse.
---
**The apparent frequency.** $|30-44.1|=14.1$ kHz, clearly audible. This is what the input filter is for.
:::

::: esercizio Sum of the reciprocals of the odd squares [base]
Apply Parseval to the square wave and find $1+\tfrac1{3^2}+\tfrac1{5^2}+\dots$
>>> soluzione
**The identity.** $1=\tfrac12\cdot\tfrac{16}{\pi^2}\left(1+\tfrac19+\tfrac1{25}+\dots\right)$.
---
**The sum.** $\tfrac{\pi^2}8\approx1.2337$.
:::

::: esercizio Effect of a filter on regularity [medio]
A circuit attenuates frequency $n$ by the factor $\tfrac1{\sqrt{1+n^2}}$. It receives the square wave $\tfrac4\pi\sum\tfrac{\sin nx}n$ with $n$ odd. Compare the third harmonic with the first, before and after.
>>> soluzione
**Before.** The ratio is $\tfrac13=33\%$.
---
**The factors.** $\tfrac1{\sqrt2}=0.707$ and $\tfrac1{\sqrt{10}}=0.316$.
---
**After.** $\tfrac13\cdot\tfrac{0.316}{0.707}=15\%$. The amplitudes now fall roughly like $\tfrac1{n^2}$, and the jumps have become ramps: the output resembles a triangular wave.
:::

::: esercizio Selective decay of the harmonics [medio]
In the ring of the example the start is $u=\sin x+\sin3x$. After how long is the third harmonic $1\%$ of the first?
>>> soluzione
**The ratio.** $\tfrac{e^{-9kt}}{e^{-kt}}=e^{-8kt}$.
---
**The time.** $8kt=\ln100$, hence $kt=0.576$. At that moment the first is still $e^{-0.576}=0.56$: every distribution of temperature, before dying out, becomes a sine wave.
:::

::: esercizio Complexity of the fast transform [avanzato]
Show that the transform of $N$ samples is obtained from two transforms of $\tfrac N2$ samples, and that the cost satisfies $T(N)=2T\left(\tfrac N2\right)+cN$. What is $T(N)$ for $N=2^m$?
>>> soluzione
**Even and odd.** $X_k=\sum_js_{2j}\,w^{2jk}+w^k\sum_js_{2j+1}\,w^{2jk}$, with $w=e^{-2\pi i/N}$.
---
**The two halves.** $w^2=e^{-2\pi i/(N/2)}$: the two sums are transforms of $\tfrac N2$ samples, $P_k$ and $D_k$. Since $w^{k+N/2}=-w^k$, we have $X_k=P_k+w^kD_k$ and $X_{k+N/2}=P_k-w^kD_k$.
---
**The cost.** Recombining costs a multiple of $N$, on each of the $m=\log_2N$ levels: $T(N)=cN\log_2N+N\,T(1)$.
:::

## Did you get it? {#domande}

::: domanda Quadratic error and number of harmonics
We keep $N$ harmonics of a wave. Passing to $N+1$, the mean squared error:
( ) May grow, if the new harmonic is wrong. | The Fourier coefficient is the best possible, at worst zero.
(x) Falls or stays the same. | The quantity $\tfrac12(a_{N+1}^2+b_{N+1}^2)$, positive or zero, is removed.
( ) Halves. | It depends on how much energy lies in the new harmonic.
:::

::: domanda Apparently stationary wheel
A film has $24$ frames per second. A wheel with $8$ identical spokes appears still. Which speed is compatible?
( ) Only zero. | A rotation that takes one spoke onto the next is invisible.
(x) $3$ turns per second. | Between two frames the wheel makes $\tfrac3{24}=\tfrac18$ of a turn, and every spoke takes the place of the next.
( ) $4$ turns per second. | In one frame it would make a sixth of a turn, which with $8$ spokes can be seen.
:::

::: domanda Regularity and compression
A photograph of a hazy sky compresses much better than a page of printed text, with the same frequency method. Why?
( ) The sky has fewer pixels. | For the same dimensions the number of pixels is the same.
( ) The text has more colours. | It usually has two.
(x) Text is made of jumps, and its energy is spread over many frequencies. | Gradations lie in a few low frequencies; sharp edges ask for many high ones.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The energy of a wave is the sum of the energies of its harmonics.
- For fidelity we sample at more than twice the highest frequency, after filtering.
- Truncating a series leaves a curl next to the jumps, equally high for ever.
- In the frequency description differentiating is multiplying: many equations separate.
:::

**Before this lesson**: [Fourier series](unit:serie-di-potenze-e-di-fourier-3).

**After this lesson**: [Differential equations and the initial value problem](unit:equazioni-differenziali-1). For the same ideas used on data: [Compression, recommendation, conditioning](unit:decomposizione-ai-valori-singolari-4). For the same transform run on the amplitudes of a state: [Periodicity and the Fourier transform](unit:trasformata-di-fourier-quantistica-1); [Data re-uploading and Fourier series](unit:apprendimento-automatico-quantistico-3).

**Further reading**: C. E. Shannon, *Communication in the Presence of Noise*, 1949; T. W. Körner, *Fourier Analysis*, the first twenty chapters.
