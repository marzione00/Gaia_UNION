---
unit: spiegabilita-e-limiti-3
titolo: Adversarial examples
sottotitolo: How little it takes to deceive a network, and how to make it sturdier
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Perturbation of a road sign
A stop sign has two strips of tape on it. You recognise it without thinking. A car's system reads a speed limit. And yet on the test photos its accuracy was very high. What did that accuracy measure, and what did it forget?
:::

A test on cases taken at random says how it goes **usually**. Someone who wants to make you err chooses the worst case instead. They are two distant questions, and a network may be excellent at the first and very fragile at the second. Cases built on purpose to deceive a network are called **adversarial examples**.

## The idea in words {#idea}

::: idea A thousand light pushes
A broken-down car weighs a tonne, and one person alone struggles to move it. Put a thousand around it, each with one finger: if everyone pushes in a random direction, the car stays where it is. If they all push the same way, it shoots off like a rocket. Nobody made a visible effort.
:::

An image has thousands of dots. Retouching them all very slightly, each in the direction that bothers the network most, adds up thousands of tiny pushes. The eye sees the same image.

The analogy has two limits.

- People have to agree. Here the right direction for each dot is given by the derivative, with a single calculation.
- A pushed car can be seen. The retouch stays invisible, and the network errs with great confidence.

## The guided experiment {#esperimento}

A network recognises $192$ digits out of $200$ never seen. Every digit has $64$ squares with a tone between $0$ and $1$.

::: previsione Random noise and adversarial perturbation
We change every square by $0.1$, up or down. How many of the $200$ digits are still recognised if the sign is chosen at random, and how many if it is chosen in the worst direction?
( ) About $190$ in both cases.
( ) About $100$ in both cases.
(x) $189$ at random, $101$ in the worst direction.
( ) $101$ at random, $0$ in the worst direction.
>>> esito
The size of the retouch is identical. With $0.2$ at random $181$ are left, in the worst direction $7$. What decides is the agreement among the sixty-four small changes.
:::

::: laboratorio lente
{"vista":"inganno"}
---
Raise the retouch slowly until the network reads another digit. Look at the drawing of the retouch alone: does it resemble anything? Change sample: are some sturdier?
:::

::: laboratorio lente
{"vista":"inganno","scelte":[{"nome":"in the worst direction","modo":"gradiente","forza":0.2},{"nome":"at random","modo":"caso","forza":0.2},{"nome":"in small steps","modo":"passi","forza":0.2}]}
---
Compare the three retouches with the same strength. For which of the three would your fingers, drawing, ever have produced something similar?
:::

## The formalism {#formalismo}

::: lettura The worst case in a box
{"w":424,"h":208,"items":[{"t":"line","p":[262,14,146,200],"c":"ax","w":2.6},{"t":"text","p":[70,34],"s":"it is a cat","size":15.5,"c":"force3"},{"t":"text","p":[348,34],"s":"it is a dog","size":15.5,"c":"force2"},{"t":"line","p":[92,64,196,64],"c":"muted","w":2,"parte":"e"},{"t":"line","p":[196,64,196,168],"c":"muted","w":2,"parte":"e"},{"t":"line","p":[196,168,92,168],"c":"muted","w":2,"parte":"e"},{"t":"line","p":[92,168,92,64],"c":"muted","w":2,"parte":"e"},{"t":"arrow","p":[144,116,108,80],"c":"force3","w":2.6,"parte":"c"},{"t":"arrow","p":[144,116,116,156],"c":"force3","w":2.6,"parte":"c"},{"t":"arrow","p":[144,116,195,167],"c":"accent","w":3.8,"parte":"g"},{"t":"circle","p":[144,116,6],"c":"force","fill":true},{"t":"text","p":[48,118],"s":"at random","size":15,"c":"force3","parte":"c"},{"t":"text","p":[206,178],"s":"in the worst direction","size":15,"c":"accent","a":"start","parte":"g"},{"t":"arrow","p":[120,182,144,182],"c":"muted","w":1.8,"parte":"e"},{"t":"arrow","p":[120,182,92,182],"c":"muted","w":1.8,"parte":"e"},{"t":"text","p":[118,200],"s":"ε","size":16,"c":"muted","i":true,"parte":"e"}]}
---
We allow every retouch that changes each input by at most $\varepsilon$, and look for the one that makes the loss $L$ grow most.

$$\max_{\parte{e}{|\delta_i|\le\varepsilon}}L(x+\delta),\qquad\parte{g}{\delta=\varepsilon\,\text{sign}\big(\nabla_xL\big)}$$

[e] the box : all the images an eye would call equal, at least for small $\varepsilon$
[g] in the worst direction : every input moves by $\varepsilon$ in the direction in which the loss rises; we arrive at a corner of the box
[c] at random : pushes in disagreement, which almost entirely cancel out
:::

The derivative is the same as in training, computed with respect to the **input** instead of the weights. Repeating in small steps, coming back into the box every time, finds even worse cases.

::: legge Effect of the dimension
For a linear answer $w\cdot x$ with $n$ inputs, a retouch of size $\varepsilon$ with random signs shifts it by about $\varepsilon\lVert w\rVert$, the worst one by $\varepsilon\sum_i|w_i|$. The ratio grows like $\sqrt n$: the more inputs there are, the further the worst case moves from the average case.
:::

**The deception passes from one network to another.** The retouches of $0.2$ built on the laboratory's network, tried on a filter network never seen, lower its recognised digits from $189$ to $103$. A random retouch of the same size leaves them at $178$. Keeping the weights secret protects little.

**How to defend ourselves.**

- **Training on the worst case.** At every step each example is replaced by its retouched version, and we learn to recognise that. It is the defence that has held up best, it is expensive, and it takes away a few points on normal cases.
- **Proving a radius.** For certain networks we compute how much the answer may change inside the box, and guarantee that it stays the same.
- **Distrusting a single reading.** More sensors, more frames, common sense rules: a limit of $80$ at a crossroads deserves a doubt.

**Other weak spots**, with the same logic.

- **The training data.** Whoever can insert doctored examples teaches the network what they want. It matters to know where every datum comes from.
- **Hidden instructions.** A writing model reads a page in which someone has hidden an order, and may mistake it for a request from the user. The text read must be treated as data, and important actions confirmed by a person.
- **Remembered secrets.** A network fitted too closely betrays who was among its examples, because it is more confident on those.

::: approfondimento Discovery of adversarial examples
The discovery dates from $2013$: those who made it were trying to understand what networks see, and found that invisible retouches were enough to reverse their answer. The year after, an article showed the photo of a panda, recognised with $58\%$ confidence. After adding a disturbance nobody could notice, the network said “gibbon”, $99\%$ confident. The explanation proposed was that of this lesson: almost linear networks, with thousands of inputs. Later came printed glasses that confuse face recognition, and solid objects mistaken for others from every angle.
:::

## The proofs {#dimostrazione}

**The worst retouch of a linear function.** With $|\delta_i|\le\varepsilon$ we have $w\cdot\delta=\sum_iw_i\delta_i\le\sum_i|w_i|\,\varepsilon$, and equality holds by choosing $\delta_i$ with the sign of $w_i$. For a network we use the approximation $L(x+\delta)\approx L(x)+\nabla_xL\cdot\delta$: that is why the sign of the gradient appears. $\square$

**The random retouch.** With independent signs $\sum_iw_i\delta_i$ has mean zero and variance $\varepsilon^2\sum_iw_i^2$. By the Cauchy and Schwarz inequality $\sum_i|w_i|\le\sqrt n\,\lVert w\rVert$, and if the weights have similar sizes we get close to it: the ratio between the two effects is of the order of $\sqrt n$. With $64$ inputs it may reach $8$, and on the laboratory's network it is $5.9$ on average. A photo of a million dots may reach a thousand. $\square$

**A safe radius.** If two scores differ by $m$ and their difference changes by at most $K$ for every unit of retouch, no $\varepsilon<\tfrac mK$ can reverse the answer. For a linear function $K=\sum_i|w_i|$, and the radius is exact. $\square$

## Worked examples {#esempi}

::: esempio Sum of many minimal perturbations
A linear classifier has $100$ weights, half $+0.5$ and half $-0.5$, and answers “yes” when $w\cdot x>0$. For one case $w\cdot x=1.2$. Which $\varepsilon$ is enough to reverse the answer? What effect does the same retouch have with random signs?

**The worst case.** $\varepsilon\cdot100\cdot0.5=1.2$, so $\varepsilon=0.024$.

**At random.** Deviation $0.024\cdot0.5\cdot\sqrt{100}=0.12$: a tenth of what is needed.

**The reading.** Every input changes by two and a half hundredths. None, on its own, would have made anyone suspicious.
:::

::: esempio Robustness checked with random tests
A company tests its classifier with a million random retouches and none deceives it. In $100$ dimensions the worst case is $10$ deviations away from the random ones. What has the test proved?

**The probability** of reaching $10$ deviations by chance is less than $e^{-50}\approx 2\cdot10^{-22}$.

**In a million trials** we expect $2\cdot10^{-16}$.

**The reading.** The test has ruled out random faults, and whoever looks for the weak spot finds it at the first attempt. Security is tested by putting oneself in the attacker's place.
:::

::: esempio Accuracy and robustness
A normal network guesses $96\%$ of the clean cases and $4\%$ of the retouched ones; one trained on the worst case $87\%$ and $55\%$. If a share $q$ of the cases is retouched, from which $q$ does the second pay?

**The equality.** $0.96-0.92q=0.87-0.32q$, so $q=\tfrac{0.09}{0.6}=15\%$.

**The reading.** The sum holds if all errors cost the same. For the sign at a crossroads a single deception counts more than many harmless errors, and the threshold falls.
:::

```python One sturdy signal and a hundred fragile ones
from math import exp
from random import Random

r = Random(4)

def example():
    y = r.choice((-1, 1))
    sturdy = y if r.random() < 0.9 else -y
    return [sturdy] + [0.3 * y + r.gauss(0, 1) for _ in range(100)], y

def sign(v):
    return (v > 0) - (v < 0)

def retouch(w, x, y, eps, mode):
    if mode == "clean":
        return x
    if mode == "random":
        return [v + r.choice((-eps, eps)) for v in x]
    return [v - eps * y * sign(p) for v, p in zip(x, w)]

def train(mode, eps):
    w = [0.0] * 101
    for k in range(6000):
        x, y = example()
        x = retouch(w, x, y, eps, mode)
        g = y / (1 + exp(y * sum(p * v for p, v in zip(w, x))))
        step = 0.03 / (1 + k / 200)
        w = [p + step * g * v for p, v in zip(w, x)]
    return w

test = [example() for _ in range(1000)]
modes = ("clean", "random", "worst")
for name, mode in (("normal", modes[0]), ("on the worst", modes[2])):
    w = train(mode, 0.6)
    right = [sum(sum(p * v for p, v in zip(w, retouch(w, x, y, 0.6, m))) * y > 0 for x, y in test)
              for m in modes]
    print(f"{name:13}", right, f"{abs(w[0]) / sum(map(abs, w)):.0%}")
>>> uscita
normal        [998, 997, 1] 3%
on the worst  [912, 912, 912] 93%
```

For every training: how many right out of a thousand clean cases, retouched at random, retouched in the worst direction, and the share of weight given to the sturdy signal. The sturdy signal tells the truth nine times in ten: the defence forces reliance on that one alone, holds up against every retouch, and is paid for with almost nine more errors in every hundred clean cases.

## Common mistakes {#errori}

::: errore Defence tested on known attacks
Many published defences fell within a few weeks, because they had been tested against attacks that ignored them. A defence is judged against someone who knows it in detail and tries to get round it.
:::

::: errore Declared confidence taken as proof
An answer at $99\%$ may be wrong, and the worst retouch often produces answers **more** confident than the true ones. The number measures the distance from a boundary, and the right direction for crossing it may be very close.
:::

::: errore Tests on other people's systems
Looking for the weak spot is a useful trade, and it is practised on one's own models or with written permission. Whoever finds a flaw in a system in use tells those who run it, and gives them time to repair it before talking about it.
:::

## Exercises {#esercizi}

::: esercizio Perturbation of a linear model [base]
$w=(2;-1;0.5)$ and $x=(0.3;0.2;0.4)$: the answer is “yes” if $w\cdot x>0$. Find $w\cdot x$, the worst retouch with $\varepsilon=0.2$ and the new answer. What is the smallest $\varepsilon$ that deceives?
>>> soluzione
**The score.** $0.6-0.2+0.2=0.6$: yes.
---
**The retouch.** $\delta=(-0.2;+0.2;-0.2)$ removes $0.2\cdot3.5=0.7$: the score becomes $-0.1$, that is no.
---
**The smallest.** $\tfrac{0.6}{3.5}\approx 0.171$.
:::

::: esercizio Adversarial effect and dimension [base]
All the weights are $\pm1$. What is the ratio between the worst effect and the typical random effect with $16$, $784$ and $150\,528$ inputs? The last is a $224\times224$ photo in three colours.
>>> soluzione
**In general.** $\tfrac{\varepsilon n}{\varepsilon\sqrt n}=\sqrt n$.
---
**The numbers.** $4$, $28$ and about $388$: the more details come in, the more dangerous directions the space offers.
:::

::: esercizio Perturbation bounded in Euclidean norm [medio]
Suppose the constraint concerns the total length, $\lVert\delta\rVert\le\rho$, instead of every input. What is the worst retouch for $w\cdot x$? And if at most $k$ inputs can be changed, each by any amount between $-1$ and $1$? Which of the three best describes a sticker?
>>> soluzione
**Total length.** By Cauchy and Schwarz the best is $\delta=\rho\,\tfrac w{\lVert w\rVert}$, with effect $\rho\lVert w\rVert$.
---
**At most $k$ inputs.** We choose the $k$ with the largest $|w_i|$ and move them by $1$ in their sign: the effect is the sum of those $|w_i|$.
---
**The sticker** changes few dots, near one another, by a lot: it resembles the third.
:::

::: esercizio Membership inference [medio]
A network gives confidence above $0.95$ to $90\%$ of the examples seen in training and to $30\%$ of the new ones. A snooper tries the file of a person, who with probability $0.5$ was among the examples, and gets $0.98$. What probability do they assign now? Why is it a problem, if the network concerns a disease? How is it reduced?
>>> soluzione
**Bayes.** $\tfrac{0.5\cdot0.9}{0.5\cdot0.9+0.5\cdot0.3}=75\%$.
---
**The problem.** Being among the examples of a study on a disease reveals something about that person's health.
---
**The remedies.** Reducing overfitting, adding calibrated noise during training, giving the answer without the exact confidence.
:::

::: esercizio Adversarial training of a linear model [avanzato]
For a linear classifier with loss $\ln(1+e^{-m})$, where $m=y\,(w\cdot x)$, show that training on the worst case within $\varepsilon$ is equivalent to using $m-\varepsilon\sum_i|w_i|$. Which brake on the weights does it resemble? How is it different? What happens to the small weights?
>>> soluzione
**The substitution.** The loss falls with $m$, so the worst is to make $m$ smallest: $\min_\delta y\,w\cdot(x+\delta)=m-\varepsilon\sum_i|w_i|$.
---
**The brake.** The sum of the absolute values appears, as in the lasso, inside the loss instead of next to it: when an example is already recognised with a wide margin the brake almost disappears.
---
**The small weights** on weak signals cost $\varepsilon|w_i|$ and yield less than that: they go to zero. What remains are the signals that exceed $\varepsilon$, those the retouch struggles to erase.
:::

## Did you get it? {#domande}

::: domanda Differentiation variable in the attack
In computing the worst retouch the loss is differentiated with respect to…
( ) the weights, as in training. | The weights stay fixed here.
(x) the input image, with the weights fixed. | We ask which dot it pays to lighten or darken.
( ) the right answer. | The label is given, the same throughout the calculation.
:::

::: domanda Limit of random tests
A system passes $10\,000$ tests with blurred, crooked and noisy images. What can be stated?
( ) It is safe against those who want to deceive it. | None of those images was looking for the weak spot.
(x) It copes well with those disturbances, if they happen by chance. | It is already useful, and is another question from an attack.
( ) Nothing: millions of tests are needed. | Even millions of random tests would miss the worst direction.
:::

::: domanda Secrecy of the weights and security
A company keeps the weights of its network secret, and feels protected. Why is it a weak protection?
( ) Because the weights are easily guessed. | They are millions of numbers, and guessing them is impossible.
( ) Because the network errs sometimes anyway. | It is true of every network, and the problem here is another.
(x) Because retouches prepared on another network often work on its own too. | Different networks, trained on similar data, lean on the same fragile signals.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Accuracy on random cases measures the average case, and whoever wants to deceive chooses the worst.
- Many tiny retouches in agreement shift the answer $\sqrt n$ times more than as many random ones.
- The deception often passes from one network to another.
- We defend ourselves by training on the worst case, checking the data, and leaving serious decisions to a person.
:::

**Before this lesson**: [The backpropagation algorithm](unit:gradiente-e-retropropagazione-2); [Shapley values](unit:spiegabilita-e-limiti-2).

**After this lesson**: [Fairness and reliability of models](unit:spiegabilita-e-limiti-4).

**Further reading**: I. Goodfellow, J. Shlens, C. Szegedy, “Explaining and Harnessing Adversarial Examples”, 2015; A. Madry and others, “Towards Deep Learning Models Resistant to Adversarial Attacks”, 2018; N. Carlini and others, “On Evaluating Adversarial Robustness”, 2019.
