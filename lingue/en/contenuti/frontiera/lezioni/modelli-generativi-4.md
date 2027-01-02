---
unit: modelli-generativi-4
titolo: Guided generation and text fingerprints
sottotitolo: Following a request, recognising an invention, knowing where it comes from
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Image generated from a sentence
You write “a fox reading the newspaper, watercolour”, and a few seconds later the watercolour is there. Nobody had painted it. How does a sentence guide a generator that only knows how to remove noise? And when tomorrow you see a photo of the mayor shaking hands with a thief, how will you know whether it happened?
:::

The first question has an elegant technical answer. The second has partial answers, and concerns everyone: those who generate, those who publish, those who look.

## The idea in words {#idea}

::: idea The guide who points with their arm
You are walking in the fog towards some village or other, following the slope. A guide comes with you: at every step you say where you would go on your own, they say where you would go knowing that you want the village **with the bell tower**. The difference between the two directions is the information in the request. If you follow their direction you almost always get there. If you exaggerate the difference you get there for certain, and always by the same road.
:::

The analogy has two limits.

- The guide knows the territory. Here they are the two answers of the **same** network, questioned once with the request and once without.
- A village with a bell tower exists. A request may describe something impossible, and the generator produces something all the same.

## The guided experiment {#esperimento}

::: previsione Guidance strength and variety
We ask for points of the second class, and with insistence $1$ $96.9\%$ meet the request. Raising the insistence to $6$, what happens to the $160$ invented points?
( ) They become perfect: all right and as varied as the true examples.
(x) They all meet the request, and pile up in a narrow area.
( ) They scatter everywhere.
( ) They stay the same.
>>> esito
The request is met in $100\%$ of cases, and the spread falls from $0.75$ to $0.34$. Almost one point in ten falls far from every example, on the side opposite to the other classes: insistence rewards what is **typically** of the second class, to the point of caricature.
:::

::: laboratorio genera
{"vista":"guida","classe":1,"guida":1}
---
Bring the insistence to zero, then raise it slowly. Look for the lowest value that is enough to meet the request, and see how much variety is left.
:::

With insistence $0$ the generator ignores the request and one point in three ends up in the class requested, as expected with three equal classes.

## The formalism {#formalismo}

**From text to numbers.** The sentence goes through a transformer without a mask, which turns it into one row of numbers per token. During the cleaning, at every step, the places of the image ask the queries and the tokens of the sentence give keys and values: it is the attention between two different texts, used between an image and a text.

For words and pictures to speak the same language, two networks are trained on hundreds of millions of pairs of image and caption. For every image of a batch we ask that its row be close to that of **its own** caption and far from all the others.

::: lettura Exaggerating the difference
{"w":420,"h":190,"items":[{"t":"arrow","p":[40,156,150,70],"c":"force2","w":2.8,"parte":"u"},{"t":"arrow","p":[40,156,222,96],"c":"force","w":2.8,"parte":"c"},{"t":"arrow","p":[150,70,218,94.5],"c":"muted","w":1.8},{"t":"line","p":[222,96,322.79999999999995,132.4],"c":"accent","w":1.8,"dash":true,"parte":"g"},{"t":"arrow","p":[40,156,322.79999999999995,132.4],"c":"accent","w":3.2,"parte":"g"},{"t":"circle","p":[40,156,5],"c":"ax"},{"t":"text","p":[34,180],"s":"x","size":17,"c":"ax","i":true},{"t":"text","p":[120,50],"s":"without the request","size":15,"c":"force2","parte":"u"},{"t":"text","p":[236,90],"s":"with the request","size":15,"c":"force","a":"start","parte":"c"},{"t":"text","p":[240,172],"s":"insisting","size":15.5,"c":"accent","a":"start","parte":"g"}]}
---
From point $x$ the network estimates the noise twice, without the request and with request $c$. The step is taken with

$$\parte{g}{\hat\epsilon}=\parte{u}{\epsilon(x)}+w\,\big(\parte{c}{\epsilon(x,c)}-\parte{u}{\epsilon(x)}\big)$$

[u] without request : where we would go towards any image; the network learns it because now and then the sentence is hidden from it
[c] with request : where we would go towards an image described by $c$
[g] insisting : with $w=0$ the sentence is ignored, with $w=1$ followed, with $w>1$ exaggerated
:::

The most widespread programs use values of $w$ between $3$ and $10$. It costs two estimates at every step.

**Working small.** Cleaning $512\times512$ dots in three colours is heavy. An hourglass first compresses the image into a smaller sheet, for example $64\times64$ with four channels; we generate there, and at the end the decoder opens it up again.

**Leaving a fingerprint.** A generated text can carry an invisible mark. At every step a secret key divides the vocabulary into two halves, “green” and “red”, according to the previous word, and the model chooses a little more often from the green. Whoever has the key counts the greens: over $n$ words, $v$ greens give

$$z=\frac{v-n/2}{\sqrt{n/4}}.$$

In a human text $z$ almost always stays between $-2$ and $2$. The mark survives a few corrections and vanishes if the text is rewritten from scratch.

::: legge Recognition without a fingerprint
Without a fingerprint, saying “a machine wrote this” is a diagnosis, with false alarms and missed cases. How much a positive result is worth also depends on how frequent generated texts are among those examined.
:::

**The questions that remain.** A generator learns from people's works.

- **Copying.** An image repeated many times in the data may come out almost identical. Removing duplicates reduces the risk.
- **Rights.** Whether training on protected works requires permission, and who owns a generated work, depends on the country, and the rules are changing.
- **People.** Putting a real face into a scene that never happened can destroy a reputation in an hour. In many places it is forbidden, and everywhere it does harm.
- **Mirror.** “A doctor”, “a person cleaning”: without other indications the generator gives back what was most frequent in the data, stereotypes included, and with insistence exaggerates them.

::: approfondimento Certification of origin
Instead of looking for fakes we can certify what is true. A camera can sign every shot with a cryptographic key, and every program that modifies it can add a signed line: crop, brightness, generated element. Whoever looks reads the story of the image. An open standard for these stories was published in $2022$ by a group of companies and broadcasters. A photo without a story remains possible: it only means that nobody vouches for it.
:::

## The proofs {#dimostrazione}

**What insisting means.** The estimated noise is linked to the direction in which probability grows: $\epsilon(x)=-s\,\nabla\ln p(x)$, with the same $s$ for both estimates. By Bayes' rule $\ln p(x\mid c)=\ln p(x)+\ln p(c\mid x)-\ln p(c)$, so $\epsilon(x,c)-\epsilon(x)=-s\,\nabla\ln p(c\mid x)$. Substituting,

$$\hat\epsilon=-s\,\nabla\ln\big(p(x)\,p(c\mid x)^w\big).$$

At every step we climb towards the images for which $p(x)\,p(c\mid x)^w$ is large. With $w>1$ those that **anyone** would label with $c$ count more: the typical ones, at the expense of the rare. $\square$

**The fingerprint is a test.** Without a fingerprint every word is green with probability $\tfrac12$, whatever the text, because the division depends on a key that the author ignores. The number of greens has mean $\tfrac n2$ and variance $\tfrac n4$, and $z$ is almost normal. With probability $\tfrac12+\delta$ of choosing green, $z$ grows on average like $2\delta\sqrt n$: four times the words, twice the evidence. $\square$

**A detector without a key has a limit.** If the model imitates the human distribution better and better, the answer of the best judge tends to $\tfrac12$ everywhere. A detector lives on the defects of the generator, and every defect corrected takes something away from it. $\square$

## Worked examples {#esempi}

::: esempio Diffusion in a latent space
An image is $512\times512$ with three colours. The hourglass reduces it to $64\times64$ with four channels. How many times fewer numbers? If the cost of attention grows with the square of the places, how much is saved there, counting one place per square?

**The numbers.** $786\,432$ against $16\,384$: $48$ times fewer.

**Attention.** The places go from $262\,144$ to $4096$, $64$ times fewer; the comparisons $64^2=4096$ times fewer.

**The reading.** It is the reason why these programs work even on a home computer.
:::

::: esempio Statistical detection of a watermark
A text of $200$ words contains $130$ green ones. Is it chance? And $58$ out of $100$?

**The first.** $z=\tfrac{130-100}{\sqrt{50}}\approx 4.24$: by chance it happens about once in a hundred thousand times.

**The second.** $z=\tfrac{58-50}{5}=1.6$: by chance it happens more than five times in a hundred.

**The reading.** The share of greens is similar, $65\%$ and $58\%$. The length makes the difference: on a short message the fingerprint is silent.
:::

::: esempio False positives of a detector
A detector without a key recognises $90\%$ of the essays written by a machine and wrongly accuses $2\%$ of those written by students. In a school $5\%$ of the essays are generated. An essay is flagged: with what probability is it really generated?

**The flags.** $0.05\cdot0.9=0.045$ right and $0.95\cdot0.02=0.019$ wrong.

**The probability.** $\tfrac{0.045}{0.064}\approx 70\%$.

**The reading.** Three flagged students in ten are innocent. And those who write in a language they are learning, with simple sentences, are accused more often than the others. A flag opens a conversation, and on its own proves nothing.
:::

```python Writing with the fingerprint
from math import sqrt
from random import Random

vocabulary = [f"w{i}" for i in range(500)]

def greens(before, key):
    r = Random(f"{key}-{before}")
    return set(r.sample(vocabulary, 250))

def write(n, push, r, key="gaia"):
    text = ["w0"]
    while len(text) <= n:
        w = r.choice(vocabulary)
        if w in greens(text[-1], key) or r.random() > push:
            text.append(w)
    return text

def z(text, key="gaia"):
    v = sum(b in greens(a, key) for a, b in zip(text, text[1:]))
    n = len(text) - 1
    return (v - n / 2) / sqrt(n / 4)

r = Random(8)
human, marked = write(400, 0, r), write(400, 0.6, r)
edited = [r.choice(vocabulary) if r.random() < 0.3 else w for w in marked]
print(f"{z(human):.1f} {z(marked):.1f} {z(edited):.1f} {z(marked, 'other'):.1f}")
print([round(z(marked[:n + 1]), 1) for n in (25, 50, 100, 200)])
>>> uscita
-1.4 8.2 3.3 0.6
[0.6, 1.4, 3.0, 4.7]
```

In order: a text without a fingerprint, one with it, the same with $30\%$ of the words changed, and the fingerprint sought with a wrong key. The second line shows how the evidence grows with the length.

## Common mistakes {#errori}

::: errore Excessive guidance
Up to a point the images improve, because the off-topic ones vanish. Beyond it, colours saturate, subjects all become alike, and stereotypes are accentuated.
:::

::: errore Visual recognition of fakes
Hands with six fingers were a defect of a certain era. Today's signs will be corrected tomorrow. For an important photo we look for the source: who took it, where, who else was present, where it first appeared.
:::

::: errore Absence of a watermark taken as proof
The fingerprint is there if whoever generates puts it there. Its absence says little: the text may come from a person, from another model, or have been rewritten.
:::

## Exercises {#esercizi}

::: esercizio Guided diffusion step [base]
Without the request the network estimates $\epsilon=(0.2;-0.4)$, with the request $(0.5;-0.1)$. Calculate $\hat\epsilon$ with $w=0$, $w=1$ and $w=4$.
>>> soluzione
**The difference** is $(0.3;0.3)$.
---
**The three cases.** $(0.2;-0.4)$; $(0.5;-0.1)$; $(0.2+1.2;-0.4+1.2)=(1.4;0.8)$.
:::

::: esercizio Watermark detection threshold [base]
How many green words are needed, out of $400$, to reach $z=4$? And out of $100$? What percentages are they?
>>> soluzione
**Out of $400$.** $200+4\cdot10=240$, $60\%$.
---
**Out of $100$.** $50+4\cdot5=70$, $70\%$.
:::

::: esercizio Contrastive loss between texts and images [medio]
In a batch of four pairs, the similarities between the first image and the four captions are $5$, $2$, $1$, $1$. With a softmax, what probability does the right caption, the first, receive? What loss? Why do larger batches make the task more instructive?
>>> soluzione
**The exponentials.** $148.4$; $7.39$; $2.72$; $2.72$, sum $161.2$.
---
**The probability.** $\tfrac{148.4}{161.2}\approx 0.92$, loss $-\ln0.92\approx 0.083$.
---
**Large batches** contain almost right captions: to tell “fox sleeping” from “fox reading” the network must look at the details.
:::

::: esercizio Frequency needed for a reliable report [medio]
With the detector of the example, what must the share of generated essays be for a flag to be right in $95\%$ of cases? And, staying at $5\%$ generated, how low must the share of wrong accusations fall?
>>> soluzione
**The share.** We need $\tfrac{0.9q}{0.02(1-q)}=19$, that is $\tfrac q{1-q}=0.422$ and $q\approx 30\%$.
---
**The accusations.** $\tfrac{0.045}{0.95f}=19$ gives $f\approx 0.25\%$: eight times stricter.
:::

::: esercizio Composition of two conditions [avanzato]
You want images described **together** by $c_1$ and by $c_2$, and you have a network that estimates the noise with one request at a time. Assuming that, given the image, the two labels are independent, write the estimate to use. How does it change if you want $c_1$ and **never** $c_2$? What risk do you see?
>>> soluzione
**Together.** $p(x)\,p(c_1\mid x)\,p(c_2\mid x)$ gives $\hat\epsilon=\epsilon(x)+w_1\big(\epsilon(x,c_1)-\epsilon(x)\big)+w_2\big(\epsilon(x,c_2)-\epsilon(x)\big)$.
---
**Never $c_2$.** We take $w_2<0$: we move away from what $c_2$ describes.
---
**The risk.** Moving away leads to areas where $p(c_2\mid x)$ is small, even if they are improbable or strange images: the dose must be kept low. And if in the data $c_1$ and $c_2$ almost always appear together, removing one weakens the other too.
:::

## Did you get it? {#domande}

::: domanda Role of the condition in the network
In a generator from noise the user's sentence enters…
( ) at the end, to discard off-topic images. | That can be done too, and it is an extra check.
(x) at every step, and shifts the estimate of the noise. | The same network estimates with and without the sentence, and the difference guides the step.
( ) only once, to choose an image from an archive. | No archive is consulted: the image forms from the noise.
:::

::: domanda Verification of a suspicious image
You receive the photo of a politician in an embarrassing situation. What is the most solid check?
(x) Trace who published it first and look for independent confirmation. | Provenance remains a good criterion even when fakes become perfect.
( ) Pass it through an automatic detector. | It gives a probability, with false alarms in both directions.
( ) Enlarge it and look for wrong fingers or shadows. | Today it may help, tomorrow it will not, and a true photo may have defects.
:::

::: domanda Interpretation of a low score
You look for the fingerprint of a certain model in an article, and $z=0.3$. What do you conclude?
( ) A person wrote it. | It could come from another model, or have been rewritten.
( ) That model wrote it, with little insistence. | Such a value is typical of any text.
(x) There is no evidence that it comes, as it stands, from that model. | It is all the test can say.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The request guides every step: the difference between the estimate with and without the sentence can be followed or exaggerated.
- More insistence gives more adherence and less variety, with more marked stereotypes.
- A fingerprint put in by whoever generates is verified with a test; without a fingerprint we make uncertain diagnoses.
- For important things we look for the provenance.
:::

**Before this lesson**: [Diffusion models](unit:modelli-generativi-3); [Choice of the threshold and the ROC curve](unit:classificazione-3).

**After this lesson**: [Fairness and reliability of models](unit:spiegabilita-e-limiti-4).

**Further reading**: J. Ho, T. Salimans, “Classifier-Free Diffusion Guidance”, 2022; R. Rombach and others, “High-Resolution Image Synthesis with Latent Diffusion Models”, 2022; J. Kirchenbauer and others, “A Watermark for Large Language Models”, 2023.
