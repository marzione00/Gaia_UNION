---
unit: transformer-4
titolo: Generative language models
sottotitolo: Predicting the next token, choosing it, and starting again
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Text generation by successive sampling
A model can say, for every beginning of a sentence, how probable each next word is. To make it write a text it seems obvious to take the most probable each time. Try it: with a model born from twenty-four statistics lessons we get “the reading. the reading. the reading.”, for ever. What went wrong?
:::

The model gives **probabilities**. Turning them into a text is another operation, with rules to be chosen. And there is a more serious question: is a probable text a true text?

## The idea in words {#idea}

::: idea The prompter and the actor
An actor improvises a story. After every word a prompter whispers the possible continuations, each with its share: “sea, forty; wood, twenty-five; drawer, one”. The actor takes one and goes on, and the prompter listens to the story as it has formed so far. If the actor always says the first, the story spirals. If they pick at random among all of them, sooner or later they say “drawer”, and from there on the prompter has to make do.
:::

The model is the prompter. The rule of choice is the actor, and it can be changed without touching a single weight.

The analogy has two limits.

- The prompter knows the plot. A model sees only what is already written: if the third word is wrong, it will go on consistently from a mistake.
- The actor knows when they are inventing. From the shares alone nothing tells a memory from a well-built invention.

## The guided experiment {#esperimento}

::: previsione Context length in a count-based model
The laboratory's model counts which words follow the last ones it has written. If it goes from looking one word back to looking three back, what happens on a **new** text?
( ) It predicts much better: it has more information.
(x) It predicts slightly worse: almost all the triples are new.
( ) It stays the same.
( ) It stops working.
>>> esito
On four lessons kept aside the perplexity rises from 263 to 283. With one word of context the beginning is new in 12% of cases, with three in 84%. On the text already seen the opposite happens: with three words the model copies whole sentences.
:::

::: laboratorio attenzione
{"vista":"scrivi","scelte":[{"nome":"one word back","contesto":1},{"nome":"two words","contesto":2},{"nome":"three words","contesto":3}]}
---
With two words lower the temperature to the minimum, then raise it to the maximum. In which range does the text seem written by somebody?
:::

This model can only count. A transformer receives the same task, predicting the next token, and instead of a table of counts uses a function: two beginnings never seen but similar in meaning receive similar predictions.

## The formalism {#formalismo}

**The probability of a text.** For any sequence the chain rule holds:

$$P(w_1,\dots,w_n)=\prod_{i=1}^nP(w_i\mid w_1,\dots,w_{i-1}).$$

The model gives every factor. **Training** it means making smallest the mean surprise $-\tfrac1n\sum_i\ln P(w_i\mid\dots)$ on real texts; its exponential is the **perplexity**, that is among how many equally probable words it is hesitating.

**Writing** means choosing a word according to the shares, adding it to the text, and repeating.

::: lettura Three ways of choosing
{"w":432,"h":190,"items":[{"t":"text","p":[112,20],"s":"as they are","size":15,"c":"force","parte":"o"},{"t":"rect","p":[66,34,40.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[112.0,49],"s":"40%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"rect","p":[66,64,25.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[97.0,79],"s":"25%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"rect","p":[66,94,18.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[90.0,109],"s":"18%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"rect","p":[66,124,12.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[84.0,139],"s":"12%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"rect","p":[66,154,5.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[77.0,169],"s":"5%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"text","p":[234,20],"s":"temperature ½","size":15,"c":"force2","parte":"t"},{"t":"rect","p":[188,34,58.9,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[252.86681383370126,49],"s":"59%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"rect","p":[188,64,23.0,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[216.99484915378954,79],"s":"23%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"rect","p":[188,94,11.9,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[205.9205298013245,109],"s":"12%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"rect","p":[188,124,5.3,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[199.2980132450331,139],"s":"5%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"rect","p":[188,154,0.9,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[194.9197939661516,169],"s":"1%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"text","p":[356,20],"s":"top three","size":15,"c":"accent","parte":"k"},{"t":"rect","p":[310,34,48.2,20],"c":"accent","r":2,"parte":"k"},{"t":"text","p":[364.1927710843373,49],"s":"48%","size":13.5,"c":"accent","a":"start","parte":"k"},{"t":"rect","p":[310,64,30.1,20],"c":"accent","r":2,"parte":"k"},{"t":"text","p":[346.12048192771084,79],"s":"30%","size":13.5,"c":"accent","a":"start","parte":"k"},{"t":"rect","p":[310,94,21.7,20],"c":"accent","r":2,"parte":"k"},{"t":"text","p":[337.6867469879518,109],"s":"22%","size":13.5,"c":"accent","a":"start","parte":"k"},{"t":"text","p":[314,139],"s":"×","size":15,"c":"muted","a":"start","parte":"k"},{"t":"text","p":[314,169],"s":"×","size":15,"c":"muted","a":"start","parte":"k"},{"t":"text","p":[56,49],"s":"mean","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[56,79],"s":"line","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[56,109],"s":"curve","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[56,139],"s":"road","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[56,169],"s":"cat","size":14.5,"c":"ax","a":"end"}]}
---
The shares $p$ can be used as they are, cooled, or cut. With temperature $T$

$$\parte{t}{q_i}=\frac{\parte{o}{p_i}^{1/T}}{\sum_j\parte{o}{p_j}^{1/T}}$$

[o] shares of the model : drawing from these respects what the model has learned, surprises included
[t] cooled : with $T<1$ the first leaves the others behind; with $T\to0$ it always wins; with $T>1$ everything levels out
[k] cut : we keep the first $k$ and redistribute the shares; the improbable tails vanish
:::

The cut at the first $k$ is rigid: it keeps five words even when one is enough, and when fifty would be needed. The cut by **mass** keeps the smallest group that gathers a given share, for example $90\%$, and adapts on its own.

**Counting and generalising.** With a vocabulary of $V$ words the contexts of length $c$ are $V^c$. In the laboratory:

| words of context | beginnings never seen, in a new text | perplexity on the new | on the text seen |
|---|---|---|---|
| one | 12% | 263 | 29 |
| two | 54% | 275 | 6.1 |
| three | 84% | 283 | 2.6 |

It is the usual scissors between remembering and predicting. Counting a context a thousand words long is impossible: we would need to have already seen it identical.

**How an assistant is born.** The first training, on the next token of enormous texts, gives a model that **continues**: in front of a question it may answer with more questions, as in a questionnaire. Then it is trained on examples of dialogues written by people. Finally pairs of answers are compared, and it is pushed towards the preferred ones: the third phase uses reinforcement learning.

::: legge Plausibility and truth
A model trained to predict the next token learns what **sounds** plausible. Where the texts agree, plausible and true often coincide. On a rare detail, a date or a quotation, the model may compose a well-formed and false answer, in the same tone as a true one.
:::

Partial remedies: give the model sources to consult and ask it to cite them, let it use a calculator for sums, reward it when it declares that it does not know. Whoever reads still checks what matters.

::: approfondimento Scaling laws of language models
In $1948$ Claude Shannon showed English texts composed by chance: first letters with the right frequencies, then words chosen by looking at the previous one. He had done the work by hand, opening books at random. In $2020$ a group led by Jared Kaplan observed that the mean surprise falls regularly when weights, texts and calculations grow together. In $2022$ Jordan Hoffmann and colleagues found that many models were too large for what they had read: with the same computation, seventy billion weights and $1400$ billion tokens did better than models four times larger. About twenty tokens read for every weight.
:::

## The proofs {#dimostrazione}

**The temperature is that of softmax.** If $p_i=\tfrac{e^{z_i}}Z$, then $p_i^{1/T}=\tfrac{e^{z_i/T}}{Z^{1/T}}$, and normalising the factor $Z$ vanishes: $q=\text{softmax}(z/T)$. For $T\to0$ the ratio $\tfrac{q_j}{q_1}=\big(\tfrac{p_j}{p_1}\big)^{1/T}$ tends to zero for every $p_j<p_1$. For $T\to\infty$ it tends to $1$. $\square$

**The most probable at every step may miss the most probable sentence.** First step: A with $0.6$, B with $0.4$. After A there are three equal continuations, $\tfrac13$ each; after B only one, certain. Always choosing the most probable we get a sentence with probability $0.6\cdot\tfrac13=0.2$. The sentence that begins with B has $0.4$. $\square$

**Why the fixed choice spirals.** If the next word depends only on the last $c$ and we always choose the same one, writing is a function $f$ on the finite set of contexts. A sequence $x,f(x),f(f(x)),\dots$ in a finite set sooner or later repeats a value, and from there on repeats everything. $\square$

**The perplexity of the indifferent.** If every word receives $\tfrac1V$, the mean surprise is $\ln V$ and the perplexity $V$. A model that learns goes below $V$; below that of the author of the text, on average, nobody can go. $\square$

## Worked examples {#esempi}

::: esempio Probability and perplexity of a sentence
A model gives $P(\text{the})=0.1$, $P(\text{sea}\mid\text{the})=0.02$, $P(\text{shines}\mid\text{the sea})=0.05$. What is the probability of the sentence, and what is the perplexity?

**The probability.** $0.1\cdot0.02\cdot0.05=0.0001$.

**The perplexity.** $0.0001^{-1/3}\approx 21.5$.

**The reading.** Every precise text is extremely improbable. We compare perplexities, which remove the effect of length.
:::

::: esempio Temperature and truncation of the distribution
The shares are $0.4$, $0.25$, $0.18$, $0.12$, $0.05$. Calculate those with $T=\tfrac12$, with the cut at the first three, and with the mass cut at $80\%$.

**With $T=\tfrac12$** we take squares: $0.16$; $0.0625$; $0.0324$; $0.0144$; $0.0025$, sum $0.2718$. Shares $59\%$, $23\%$, $12\%$, $5\%$, $1\%$.

**First three.** We divide by $0.83$: $48\%$, $30\%$, $22\%$.

**Mass $80\%$.** $0.4+0.25=0.65$ is too little, with the third we reach $0.83$: three words again. If the first had had $0.85$ one would have been enough.
:::

::: esempio Cost of a training run
A model has $70$ billion weights and reads $1400$ billion tokens. For every token about $6$ operations per weight are needed, forwards and backwards. How many operations in all? How long with a thousand cards of $10^{15}$ operations per second, used at half?

**The operations.** $6\cdot7\cdot10^{10}\cdot1.4\cdot10^{12}=5.88\cdot10^{23}$.

**The time.** $\tfrac{5.88\cdot10^{23}}{1000\cdot0.5\cdot10^{15}}\approx 1.18\cdot10^6$ seconds, almost two weeks.

**The reading.** That is why a complete training run is done once, and the later phases start from the ready-made model.
:::

```python Three actors for the same prompter
from collections import Counter, defaultdict
from random import Random

text = ("the wind moves the leaves and the wind moves the sea . "
         "the sea moves the boat and the boat follows the wind . "
         "the leaves follow the wind and the night follows the day .").split()
after = defaultdict(Counter)
for a, b in zip(text, text[1:]):
    after[a][b] += 1

def write(T, top, seed=6, n=16):
    r, out = Random(seed), ["the"]
    while len(out) < n:
        items = sorted(after[out[-1]].items(), key=lambda x: (-x[1], x[0]))[:top]
        if not items:
            break
        weights = [q ** (1 / T) for _, q in items]
        out.append(r.choices([w for w, _ in items], weights)[0])
    return " ".join(out)

print(write(1, 1))
print(write(1, 99))
print(write(5, 99))
>>> uscita
the wind moves the wind moves the wind moves the wind moves the wind moves the
the sea moves the wind moves the boat follows the sea . the sea . the
the day . the boat and the leaves follow the day . the day . the
```

The first actor always takes the most frequent word and goes round in circles. The second follows the shares. The third flattens them, and chooses almost evenly among the possible words.

## Common mistakes {#errori}

::: errore High probability mistaken for truth
A share of $95\%$ on the next word says that in the texts, after that beginning, that word almost always follows. If the texts repeat a mistake, the model repeats it with confidence.
:::

::: errore Perplexity with different vocabularies
Perplexity counts tokens. Two models with different vocabularies cut the same text into a different number of tokens, and their values cannot be compared directly. We switch to bits per character.
:::

::: errore Memory attributed to the model
At every step the model rereads all the text it is given, and nothing else. If a conversation exceeds the maximum length, the beginning falls out of the window and for it is as if it were missing, unless a program around it brings it back.
:::

## Exercises {#esercizi}

::: esercizio Effect of temperature on three words [base]
Three words have shares $0.5$, $0.3$, $0.2$. Find the shares with $T=0.5$ and with only the first pair.
>>> soluzione
**With $T=0.5$.** Squares $0.25$; $0.09$; $0.04$, sum $0.38$: $65.8\%$, $23.7\%$, $10.5\%$.
---
**First two.** $\tfrac{0.5}{0.8}=62.5\%$ and $37.5\%$.
:::

::: esercizio Number of pairs and triples [base]
A vocabulary has $20\,000$ words. How many different pairs and triples are possible? If a library contains a billion words, what share of the triples can it contain at most?
>>> soluzione
**Pairs.** $4\cdot10^8$. **Triples.** $8\cdot10^{12}$.
---
**The share.** $\tfrac{10^9}{8\cdot10^{12}}\approx 0.01\%$. Many of the missing triples are sensible phrases all the same.
:::

::: esercizio Beam search and greedy choice [medio]
After the beginning, a model gives: “red” $0.5$, “green” $0.3$, “blue” $0.2$. After “red”: two continuations of $0.5$. After “green”: one of $0.9$ and one of $0.1$. After “blue”: one of $1$. Which pair is the most probable? Which do we get by always choosing the most probable? And by keeping the **two** best paths open at every step?
>>> soluzione
**All of them.** Red: $0.25$ and $0.25$. Green: $0.27$ and $0.03$. Blue: $0.2$. The best begins with “green”.
---
**Always the first** leads to “red”, with $0.25$.
---
**Two paths open.** We keep “red” and “green”, and at the next step we find $0.27$. It is a beam search: useful for translating, less for storytelling, because the most probable sentences are also the most predictable.
:::

::: esercizio Recognition of a copied text [medio]
In the laboratory, with three words of context, 93% of the beginnings seen have a single continuation (95% in Italian). What follows for the texts the model writes? How would you check whether a much larger model is copying?
>>> soluzione
**The consequence.** At almost every step the choice is forced: the model reproduces whole sentences until it meets a beginning with two continuations, where it can change track.
---
**The check.** We search the training text for long sequences written by the model, for example twelve identical words in a row. Or we give it the beginning of a known text and see whether it continues it to the letter.
:::

::: esercizio Entropy as the limit of the loss [avanzato]
An author writes drawing every word from a distribution $p$. A model believes it is $q$. Show that the model's mean surprise exceeds the author's by a quantity that is never negative, and say which. What does it mean for a model with perplexity $12$ on a text whose true perplexity is $10$?
>>> soluzione
**The difference.** $-\sum p\ln q+\sum p\ln p=\sum p\ln\tfrac pq=D(p\Vert q)$.
---
**Never negative.** Since $\ln x\le x-1$: $-D=\sum p\ln\tfrac qp\le\sum(q-p)=0$, with equality only if $q=p$.
---
**The numbers.** $\ln12-\ln10=\ln1.2\approx 0.18$ nats per word: it is what remains to be learned. The rest of the surprise is the author's freedom.
:::

## Did you get it? {#domande}

::: domanda Check of a generated citation
A model gives you a quotation with author, title, year and page. What do you know about it?
( ) That it exists: nobody would invent a page number. | A page number is very easy to compose, it has the right form.
( ) That it is false. | It may be true, especially if the work is often cited.
(x) That it has the form of a quotation; whether it exists must be checked. | The model produces plausible sequences, and the form of quotations is regular.
:::

::: domanda Reliability at zero temperature
With almost zero temperature does a model become more reliable?
( ) No, because it chooses at random. | At almost zero temperature chance vanishes.
( ) Yes, because it stops inventing. | If the most probable continuation is false, it repeats it every time.
(x) It becomes repeatable: it always gives the answer it considers most probable, right or wrong. | The temperature changes the choice, the shares stay the same.
:::

::: domanda Generalisation to unseen contexts
Why does a transformer predict well after a beginning of a hundred words never seen, while a counting model already fails with three?
( ) Because it looks only at the last word. | It looks at all of them, with weights that depend on the content.
(x) Because it compares meanings: similar beginnings receive similar predictions. | The learned rows and attention carry over what it has seen elsewhere.
( ) Because it has read all possible sentences. | The sequences of a hundred words outnumber the atoms of the universe.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A model that writes predicts the next token; a separate rule chooses it, and then we start again.
- Temperature and cuts adjust how much to risk, without changing what the model knows.
- Counting long contexts is impossible: we need a function that generalises.
- Plausible and true are two different things: what matters gets checked.
:::

**Before this lesson**: [Block architecture](unit:transformer-3); [Passwords, models, transmission channels](unit:entropia-e-informazione-4).

**After this lesson**: [Generative models and classifiers](unit:modelli-generativi-1); [Policy gradient and learned rewards](unit:apprendimento-per-rinforzo-4).

**Further reading**: A. Holtzman and others, “The Curious Case of Neural Text Degeneration”, 2019; J. Hoffmann and others, “Training Compute-Optimal Large Language Models”, 2022; L. Ouyang and others, “Training language models to follow instructions with human feedback”, 2022.
