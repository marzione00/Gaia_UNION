---
unit: distribuzione-di-chiavi-bb84-4
titolo: Weak pulses, losses and decoy states
sottotitolo: Key distribution with the lasers and fibres that exist, and the limits that follow
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Pulses with more than one photon
The [BB84 protocol](unit:distribuzione-di-chiavi-bb84-1) requires one photon at a time. Commercial sources use a laser attenuated down to half a photon per pulse, on average. On average, precisely: many pulses are empty, some carry one photon, a few carry two, **equal**. Eve can keep one and let the other pass. She waits for the phone call, measures hers in the right basis, without leaving a single error. Has the security proved in the previous lessons vanished?
:::

Between $2000$ and $2003$ the damage was thought almost beyond repair: the safe distances shrank to a few tens of kilometres. The remedy came within two years, and cost one line of program.

## The idea in words {#idea}

::: idea The jewel courier
A jeweller sends sealed parcels. Many contain one gem, some contain two. The courier weighs the parcels, steals a gem from the double ones, throws away the single ones and blames the roads. The jeweller sees a plausible share of parcels arrive, all with a gem inside.
:::

So the jeweller mixes with the normal shipments some **decoy** shipments, in which double parcels are very rare. The courier tells a double parcel from a single one, and does not know which shipment it comes from. If the roads were to blame, normal parcels and decoys would be lost in the same measure. If he steals, the decoys arrive much less often.

The analogy has two limits.

- The jeweller knows how many gems go into each parcel. Ada adjusts only the mean intensity of the laser, and the number of photons of each pulse stays unknown to her.
- A stolen gem can be photographed. A photon kept back must be stored intact until the phone call, in a quantum memory: a difficulty for Eve, which prudence supposes solved.

## The guided experiment {#esperimento}

The laboratory computes the yield of a realistic line: fibre at $0.2$ decibels per kilometre, detectors that catch one photon in five and now and then click in the dark. The blue curve uses decoy states, the yellow one does not. The grey one is the maximum allowed to any direct link.

::: previsione Double pulses
An attenuated laser emits on average half a photon per pulse. Among the **non-empty** pulses, how many contain more than one photon?
( ) None: the mean is less than one.
( ) About one in fifty.
(x) About one in four.
( ) About half.
>>> esito
$23\%$. The photons of a laser come out independently, and their number follows the [Poisson law](unit:variabili-discrete-2): $61\%$ of the pulses are empty, $30\%$ have one photon, $9\%$ have two or more.
:::

::: laboratorio chiavi
{"vista":"fibra","km":50,"scelte":[{"nome":"diode, at room temperature","buio":0.000001},{"nome":"superconducting","buio":0.0000000001}]}
---
At $50$ kilometres read by how many times decoy states improve the yield. Then move away: at which distance does the yellow curve die, and at which the blue one? Change the detectors: which of the two curves gains more? How long does a key of $256$ digits take at $300$ kilometres?
:::

With common detectors the yellow one stops near $88$ kilometres, the blue one at $207$. Superconducting detectors, almost silent in the dark, take the second beyond $400$.

## The formalism {#formalismo}

::: definizione Weak pulse
An attenuated laser pulse of **intensity** $\mu$ contains $n$ photons with probability

$$P_n=e^{-\mu}\frac{\mu^n}{n!}.$$

The **yield** $Y_n$ is the probability that Bruno detects something when the pulse contains $n$ photons.
:::

On an honest line with transmission $\eta$, detectors included, $Y_n=1-(1-\eta)^n$. If Eve is in the middle the $Y_n$ are decided by her, because she can count the photons without touching their polarisation.

::: legge Photon-number-splitting attack
From every pulse with two or more photons Eve keeps one copy, and after the phone call reads its digit without errors. Every position born from a multiple pulse is entirely known to Eve.
:::

Only the single-photon pulses produce secrecy. Ada and Bruno must know **how many** of the detected signals come from them. Without other information they suppose the worst: all the multiple pulses have arrived, and the losses have hit only the single ones. To stay safe they must lower $\mu$ almost down to $\eta$, and the yield falls like $\eta^2$.

::: metodo Decoy states
1. For every pulse Ada chooses the intensity by lot: signal $\mu$, weaker decoy $\nu$, or no light.
2. When the transmission is over she announces which pulses were decoys.
3. Bruno tells which share $Q_\mu$, $Q_\nu$, $Y_0$ he detected in each group.
4. From the three shares one obtains a lower limit for $Y_1$, the yield of single photons.
:::

Eve sees a pulse with two photons and does not know whether it belongs to the signal or to a decoy: she must treat them in the same way. So the $Y_n$ are common to the groups, and only the weights $P_n$ change.

::: legge Yield of single photons
With intensities $\mu>\nu$ and negligible empty yield $Y_0$,

$$Y_1\ge\frac{\mu}{\mu\nu-\nu^2}\Bigl(Q_\nu e^\nu-Q_\mu e^\mu\,\frac{\nu^2}{\mu^2}\Bigr).$$

The yield in secret digits per pulse is

$$r=\tfrac12\Bigl\{P_1Y_1\bigl[1-h(e_1)\bigr]-f\,Q_\mu\,h(E_\mu)\Bigr\},$$

with $E_\mu$ the observed error rate, $e_1$ that of the single photons, $f$ the cost of the [correction](unit:distribuzione-di-chiavi-bb84-3) relative to the minimum.
:::

Now $\mu$ can stay near $0.5$ at every distance, and the yield falls like $\eta$ instead of like $\eta^2$.

::: lettura Three yields compared
{"w":432,"h":222,"items":[{"t":"line","p":[58,20,58,191],"c":"muted","w":1.4},{"t":"line","p":[58,191,400,191],"c":"muted","w":1.4},{"t":"poly","pts":[[80.7,22.6],[92.0,27.2],[103.3,31.5],[114.7,35.5],[126.0,39.5],[137.3,43.4],[148.7,47.3],[160.0,51.1],[171.3,54.9],[182.7,58.7],[194.0,62.6],[205.3,66.4],[216.7,70.2],[228.0,74.0],[239.3,77.8],[250.7,81.6],[262.0,85.4],[273.3,89.2],[284.7,93.0],[296.0,96.8],[307.3,100.6],[318.7,104.4],[330.0,108.2],[341.3,112.0],[352.7,115.8],[364.0,119.6],[375.3,123.4],[386.7,127.2],[398.0,131.0]],"c":"muted","w":2.2,"parte":"m"},{"t":"poly","pts":[[58.0,50.1],[114.7,69.2],[171.3,88.3],[228.0,108.0],[262.0,122.0],[284.7,137.4],[292.6,156.8]],"c":"force","w":3,"parte":"e"},{"t":"poly","pts":[[58.0,60.3],[80.7,75.7],[103.3,91.4],[126.0,108.0],[143.0,122.6],[153.2,139.7],[156.6,156.8]],"c":"accent","w":3,"parte":"s"},{"t":"text","p":[58.0,210],"s":"0","size":14,"c":"muted"},{"t":"text","p":[171.3,210],"s":"100 km","size":14,"c":"muted"},{"t":"text","p":[284.7,210],"s":"200 km","size":14,"c":"muted"},{"t":"text","p":[398.0,210],"s":"300 km","size":14,"c":"muted"},{"t":"text","p":[50,25],"s":"1","size":14,"c":"muted","a":"end"},{"t":"text","p":[50,82],"s":"10⁻³","size":14,"c":"muted","a":"end"},{"t":"text","p":[50,139],"s":"10⁻⁶","size":14,"c":"muted","a":"end"},{"t":"text","p":[50,196],"s":"10⁻⁹","size":14,"c":"muted","a":"end"},{"t":"text","p":[330,84],"s":"limit of the fibre","size":14,"c":"muted","parte":"m"},{"t":"text","p":[300,156],"s":"decoy states","size":15,"c":"force","a":"start","parte":"e"},{"t":"text","p":[138,172],"s":"without","size":15,"c":"accent","a":"end","parte":"s"}]}
---
$$\parte{s}{r\sim\eta^2},\qquad\parte{e}{r\sim\eta},\qquad\parte{m}{r\le-\log_2(1-\eta)\approx1.44\,\eta}$$

[s] without decoys : suspicion costs as much as the lost light, squared
[e] with decoys : same slope as the limit, as long as the detectors stay silent
[m] limit : the maximum of a direct link, whatever protocol is used
:::

::: legge Limit of a link without repeaters
On a line with transmission $\eta$, no protocol between two ends alone exceeds $-\log_2(1-\eta)$ secret digits per pulse.
:::

Stefano Pirandola and colleagues proved it in $2017$. At five hundred kilometres, with a billion pulses per second, the ceiling is one digit every seven seconds.

**Beyond the limit.** Something halfway is needed. [Repeaters](unit:teletrasporto-e-codifica-superdensa-4) will do it, one day. Since $2018$ there has been a simpler scheme, with **twin fields**: Ada and Bruno both send light to a central station, which makes it interfere and announces the outcome without knowing the digits. Every photon travels half of the way, and the yield falls like $\sqrt\eta$. In this way $800$ kilometres of fibre were exceeded in $2022$ and $1000$ in $2023$, with detectors almost at absolute zero and laboratory yields.

::: approfondimento Device-independent security
A proof concerns a model. In $2010$ Vadim Makarov's group dazzled with bright light the detectors of two systems on the market, and made them click on command: the whole key passed into their hands, without errors. The flaw was closed, and a question remained: how can one trust a box? There is an extreme answer, in which security is read from the violation of the [CHSH inequality](unit:sistemi-composti-ed-entanglement-4) and the devices may have been built by Eve. At the beginning of $2026$ a Chinese group realised it with single atoms linked by fibres, up to a hundred kilometres in ideal counting conditions. For everyday use, the French, German, Dutch and Swedish security agencies recommended in $2024$ giving precedence to [post-quantum cryptography](unit:crittografia-su-reticoli-1), which runs on existing networks: quantum distribution requires dedicated lines, trusted intermediate stations, and a way of authenticating the phone call.
:::

## The proofs {#dimostrazione}

**The lower limit for $Y_1$.** The detected shares are $Q_\mu e^\mu=\sum_nY_n\tfrac{\mu^n}{n!}$, and the same with $\nu$. Neglect $Y_0$. Multiply the first by $\tfrac{\nu^2}{\mu^2}$ and subtract it from the second:

$$Q_\nu e^\nu-\tfrac{\nu^2}{\mu^2}Q_\mu e^\mu=Y_1\Bigl(\nu-\tfrac{\nu^2}\mu\Bigr)+\sum_{n\ge2}\frac{Y_n}{n!}\Bigl(\nu^n-\nu^2\mu^{n-2}\Bigr).$$

For $n=2$ the bracket is zero, for $n>2$ it is negative because $\nu<\mu$. So the first term on the right is greater than or equal to the whole left side, and dividing by $\nu-\tfrac{\nu^2}\mu=\tfrac{\mu\nu-\nu^2}\mu$ one gets the formula. $\square$

**Why without decoys the yield goes like $\eta^2$.** Bruno detects a share $Q_\mu\approx\eta\mu$. The multiple pulses emitted are about $\tfrac{\mu^2}2$, and in the worst case they are all among the detected ones. What surely comes from a single photon is $\eta\mu-\tfrac{\mu^2}2$. The maximum is reached for $\mu=\eta$ and is $\tfrac{\eta^2}2$. $\square$

## Worked examples {#esempi}

::: esempio Decoys on an honest line
Fifty kilometres and detectors at $20\%$: $\eta=0.1\cdot0.2=0.02$. With $\mu=0.5$ and $\nu=0.1$, which shares does Bruno detect? Which limit is obtained for $Y_1$?

**The shares.** $Q_\mu=1-e^{-0.01}=0.00995$ and $Q_\nu=1-e^{-0.002}=0.00200$.

**The limit.** $12.5\,(0.002208-0.000656)=0.0194$. The true value is $0.0200$: the limit loses $3\%$ of it.
:::

::: esempio Decoys on a line with Eve
Eve blocks all the single-photon pulses and lets the others pass, in the measure that keeps $Q_\mu=0.00995$. What happens to the decoys?

**The yield of the multiples.** With $\mu=0.5$ they are $0.0902$: she lets $\tfrac{0.00995}{0.0902}=11\%$ of them pass.

**The decoys.** With $\nu=0.1$ the multiple pulses are $0.00468$, and $0.00052$ of them arrive instead of $0.00200$: almost four times fewer. The limit for $Y_1$ becomes negative, that is no secret.
:::

::: esempio Digits per second at a hundred kilometres
With decoys the yield at a hundred kilometres is $2.5\cdot10^{-4}$ digits per pulse. How long does the production of a megabyte of key take, with a billion pulses per second?

**The rate.** $2.5\cdot10^5$ digits per second.

**The duration.** $\tfrac{8\cdot10^6}{2.5\cdot10^5}=32$ seconds. A terabyte disk would take a year.
:::

```python The decoys unmask the courier
from math import exp, factorial

def share(mu, Y):
    """Share of detected pulses, if those with n photons are detected with probability Y(n)."""
    return sum(exp(-mu) * mu**n / factorial(n) * Y(n) for n in range(30))

def limit_y1(mu, nu, Qm, Qn):
    return mu / (mu * nu - nu**2) * (Qn * exp(nu) - Qm * exp(mu) * nu**2 / mu**2)

mu, nu = 0.5, 0.1
print("   km    line      signal      decoys    Y1 at least   from single photons")
for km in (25, 50, 100):
    eta = 10 ** (-0.02 * km) * 0.2
    honest = lambda n: 1 - (1 - eta) ** n
    Q = share(mu, honest)
    multiples = share(mu, lambda n: n >= 2)
    for name, Y in (("honest", honest), ("Eva", lambda n: (n >= 2) * Q / multiples)):
        Qm, Qn = share(mu, Y), share(nu, Y)
        y1 = max(0, limit_y1(mu, nu, Qm, Qn))
        print(f"  {km:3}    {name:6}   {Qm:.6f}   {Qn:.6f}    {y1:.5f}       {mu * exp(-mu) * y1 / Qm:6.1%}")
>>> uscita
   km    line      signal      decoys    Y1 at least   from single photons
   25    honest   0.031128   0.006305    0.06144        59.9%
   25    Eva      0.031128   0.001615    0.00000         0.0%
   50    honest   0.009950   0.001998    0.01940        59.1%
   50    Eva      0.009950   0.000516    0.00000         0.0%
  100    honest   0.001000   0.000200    0.00194        58.8%
  100    Eva      0.001000   0.000052    0.00000         0.0%
```

The signal columns are identical, by construction: looking only at those the attack is invisible. The decoys give it away.

## Common mistakes {#errori}

::: errore Zero errors mistaken for security
The previous lessons tie knowing to disturbing. That tie holds for a single photon: if two copies travel, reading one leaves the other intact. The error rate must be accompanied by the count of single photons.
:::

::: errore Lost photons considered suspicious
A photon that does not arrive does not enter the key, whoever took it. Losses slow things down, and become dangerous only when they can hide a **choice**: that of which pulses to let pass.
:::

::: errore Intermediate stations considered harmless
The quantum networks laid so far, thousands of kilometres long, are chains of short stretches. At every node the key is decrypted and encrypted again: whoever controls a node reads it. End-to-end security is waiting for true repeaters.
:::

## Exercises {#esercizi}

::: esercizio Strongly attenuated laser [base]
With $\mu=0.1$, what are the probabilities of zero, one and more photons? Among the non-empty pulses, how many are multiple?
>>> soluzione
**The probabilities.** $e^{-0.1}=0.9048$, $0.1\,e^{-0.1}=0.0905$, and the remainder $0.0047$.
---
**The share.** $\tfrac{0.0047}{0.0952}=4.9\%$: about $\tfrac\mu2$. Attenuating further reduces it in proportion, and empties almost all the pulses.
:::

::: esercizio Detections per second [base]
Eighty kilometres of fibre, detectors at $20\%$, $\mu=0.5$, a billion pulses per second. How many detections per second does Bruno record? How many sifted positions?
>>> soluzione
**The fibre.** $10^{-1.6}=0.0251$.
---
**The detections.** $10^9\cdot0.5\cdot0.0251\cdot0.2=2.5\cdot10^6$ per second, and half are left after the comparison of the bases: $1.26\cdot10^6$.
:::

::: esercizio Maximum distance and dark counts [medio]
A detector clicks in the dark once in a million pulses, and that click is right half of the time. With $\mu=0.5$ and detectors at $20\%$, at which distance does the dark alone take the errors to $11\%$?
>>> soluzione
**The condition.** With signal $s$ and dark $d=10^{-6}$ the error is $\tfrac{d/2}{d+s}$. It is $0.11$ when $s=3.55\,d$.
---
**The distance.** $s=0.1\cdot10^{-0.02L}=3.55\cdot10^{-6}$ gives $L=\tfrac{4.45}{0.02}\approx222$ kilometres. The other defects shorten it to $207$.
---
**The remedy.** Ten thousand times rarer dark clicks add $\tfrac4{0.02}=200$ kilometres.
:::

::: esercizio Advantage of the decoys [medio]
With $\eta=0.02$ compare the part of the signal that surely comes from single photons in the two cases: without decoys, choosing $\mu$ in the best way, and with ideal decoys. Neglect errors and dark clicks.
>>> soluzione
**Without.** $\mu=\eta$, and $\tfrac{\eta^2}2=2\cdot10^{-4}$ is left.
---
**With.** $P_1Y_1=\mu e^{-\mu}\eta$, maximum for $\mu=1$: $0.368\cdot0.02=7.4\cdot10^{-3}$.
---
**The ratio.** $37$, and it grows with the distance like $\tfrac1\eta$.
:::

::: esercizio Limit at five hundred kilometres [avanzato]
At $500$ kilometres, with a billion pulses per second and perfect detectors, how long does the production of $256$ secret digits take at least on a direct link? And with twin fields, if the yield is $0.01\sqrt\eta$? Why is the limit not violated?
>>> soluzione
**Direct.** $\eta=10^{-10}$, at most $1.44\cdot10^{-10}$ digits per pulse: $0.144$ per second, and $256$ digits in $1775$ seconds, half an hour.
---
**Twin fields.** $0.01\cdot10^{-5}=10^{-7}$ per pulse: a hundred digits per second, less than three seconds.
---
**The reason.** The limit concerns two ends only. Here there is a station halfway, and each branch has transmission $\sqrt\eta$: the limit of each branch is respected. $\square$
:::

## Did you get it? {#domande}

::: domanda Invisibility of the attack
Why does the attack on double pulses leave no errors?
( ) Eve measures in the right basis before sending on. | At the moment of sending the basis is secret.
(x) The photon that reaches Bruno has never been touched. | Eve has kept the other copy.
( ) There are errors, too small to be seen. | They are exactly zero.
:::

::: domanda Effectiveness of the decoys
What prevents Eve from treating the decoys differently from the signals?
( ) The decoys are always empty. | They would be useless for counting single photons.
(x) A pulse with two photons is identical in the two groups, and the announcement comes later. | Only the frequencies change.
( ) The decoys have a special polarisation. | They have the same four polarisations.
:::

::: domanda Doubling the distance
A line with decoy states goes from $100$ to $200$ kilometres, with silent detectors. How does the yield change?
(x) It becomes a hundred times smaller. | A hundred kilometres more are twenty decibels more.
( ) It becomes four times smaller. | That would hold for light spreading out in vacuum.
( ) It halves. | Fibre loses exponentially.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An attenuated laser sometimes emits two equal photons, and one is enough for Eve to read the digit without errors.
- Decoy states vary the intensity by lot, and measure how many signals come from single photons.
- With decoys the yield falls like the light, without them like its square.
- A direct link does not exceed $1.44\,\eta$ digits per pulse; beyond that, stations halfway are needed.
- Real devices, intermediate stations and the authenticity of the phone call stay outside the proof.
:::

**Before this lesson**: [Reconciliation and privacy amplification](unit:distribuzione-di-chiavi-bb84-3); [Entanglement swapping and repeaters](unit:teletrasporto-e-codifica-superdensa-4).

**After this lesson**: [Lattices and bases](unit:crittografia-su-reticoli-1).

**Further reading**: H.-K. Lo, X. Ma, K. Chen, “Decoy state quantum key distribution”, *Physical Review Letters*, 2005; S. Pirandola and others, “Fundamental limits of repeaterless quantum communications”, *Nature Communications*, 2017; M. Lucamarini and others, “Overcoming the rate–distance limit of quantum key distribution without quantum repeaters”, *Nature*, 2018; L. Lydersen and others, “Hacking commercial quantum cryptography systems by tailored bright illumination”, *Nature Photonics*, 2010.
