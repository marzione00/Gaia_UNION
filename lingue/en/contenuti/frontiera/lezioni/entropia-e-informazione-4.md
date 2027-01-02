---
unit: entropia-e-informazione-4
titolo: Passwords, models, transmission channels
sottotitolo: The same unit of measurement for those who defend a secret, train a network and speak through noise
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Strength of two passwords
The first is a common word with a capital letter, two letters replaced by digits, the year and an exclamation mark: thirteen characters of every kind. The second is made of five words drawn with dice from a list. Which one holds out longer against someone who knows all the tricks?
:::

Counting the characters leads astray. What counts is how many equally likely choices were made by whoever created it, that is the bits. The same measure judges a model that recognises images or predicts words: the bits say how surprised it is by the right answer. And the same measure is used to design a noisy line: the bits say how much can be transmitted without errors. This lesson goes through the three cases.

## The idea in words {#idea}

::: idea An attempt, a surprise, a disturbance
For whoever attacks a secret, every bit of entropy doubles the attempts. For a model, every bit of cross-entropy is a halving of the probability given to the right answer. For a channel, the entropy of the noise is the part of every bit lost on the way. A single number, three readings.
:::

Talking in a noisy room teaches the third case. We repeat, articulate, spell: we add words that carry no news, so that the other person can correct the lost ones. The more noise there is, the more redundancy is needed, and the talk proceeds more slowly.

The analogy has two limits.

- Repeating everything three times is the most naive way. Real codes mix the bits with one another, and obtain the same protection at a much lower cost.
- In the room we can ask “pardon?”. Many channels go in one direction only, for example a probe transmitting from the edge of the solar system.

## The guided experiment {#esperimento}

::: previsione Capacity of a channel with $11\%$ error
A line flips $11\%$ of the bits, at random. How many useful bits can be passed, with errors as rare as we like, for every hundred bits transmitted?
( ) Eighty-nine.
(x) Fifty.
( ) Eleven.
( ) None: some error will always remain.
>>> esito
Besides the lost bits we must pay for the information about which ones are wrong. The entropy of the noise is $h(0.11)\approx 0.5$, and the other half remains. Before Shannon it was believed that to reduce the errors towards zero the speed too had to be reduced towards zero.
:::

::: laboratorio entropia
{"p":[7,2,1],"q":[5,3,2]}
---
At the top the true frequencies of three categories, below those predicted by a model. Cross-entropy is the quantity reduced during training. Lower it as far as you can: at which value does it stop, and why?
:::

We start from $1.280$ bits and can go down to $1.157$, the true entropy: below that level lies the uncertainty of the phenomenon itself, and no model removes it. To lower it we need different data, that is new variables that say something about the category.

## The formalism {#formalismo}

::: definizione Secrecy, perplexity, capacity
- **Secret.** A uniform choice among $N$ possibilities, repeated $n$ times, has $n\log_2N$ bits, and is found on average after half of the $N^n$ attempts.
- **Model.** On $m$ examples, where the model assigns probability $q_k$ to the right answer, the loss is $\dfrac1m\sum_k\log_2\dfrac1{q_k}$.
- **Channel.** The **capacity** is the maximum of $I(X;Y)$ as the distribution of $X$ varies: how many useful bits each use carries at most.
:::

::: lettura How much gets through a line that flips bits
{"w":400,"h":240,"items":[{"t":"arrow","p":[92,56,306,56],"c":"force3","parte":"u"},{"t":"arrow","p":[92,176,306,176],"c":"force3","parte":"u"},{"t":"arrow","p":[90,66,308,164],"c":"force4","w":2.4,"parte":"r"},{"t":"arrow","p":[90,166,308,68],"c":"force4","w":2.4,"parte":"r"},{"t":"text","p":[200,44],"s":"1 − p","size":17,"c":"force3","parte":"u"},{"t":"text","p":[200,200],"s":"1 − p","size":17,"c":"force3","parte":"u"},{"t":"text","p":[160,86],"s":"p","size":18,"i":true,"c":"force4","parte":"r"},{"t":"text","p":[160,158],"s":"p","size":18,"i":true,"c":"force4","parte":"r"},{"t":"circle","p":[70,56,18],"c":"ax","vuoto":true},{"t":"text","p":[70,63],"s":"0","size":19,"c":"ax"},{"t":"circle","p":[70,176,18],"c":"ax","vuoto":true},{"t":"text","p":[70,183],"s":"1","size":19,"c":"ax"},{"t":"circle","p":[330,56,18],"c":"ax","vuoto":true},{"t":"text","p":[330,63],"s":"0","size":19,"c":"ax"},{"t":"circle","p":[330,176,18],"c":"ax","vuoto":true},{"t":"text","p":[330,183],"s":"1","size":19,"c":"ax"},{"t":"text","p":[70,226],"s":"sent","size":14.5,"c":"muted"},{"t":"text","p":[330,226],"s":"received","size":14.5,"c":"muted"}]}
---
$$\parte{c}{C}=\parte{u}{1}-\parte{r}{h(p)}$$

[c] $C$ : the useful bits for every bit transmitted
[u] $1$ : what the line would carry without disturbances
[r] $h(p)$ : the uncertainty about which bits have been flipped
:::

::: legge Shannon's second theorem
For every rate below $C$ there are codes with a probability of error as small as we like, provided the blocks are long enough. For rates above $C$ it is impossible.
:::

| Error $p$ | $0$ | $0.01$ | $0.05$ | $0.11$ | $0.5$ |
|---|---|---|---|---|---|
| Capacity | $1$ | $0.919$ | $0.714$ | $0.500$ | $0$ |

Neural networks usually use the natural logarithm: the loss is measured in **nats**, and one bit is worth $\ln 2\approx 0.693$ nats. The unit changes, the ranking of the models stays.

::: approfondimento Perfect secrecy
A message $M$ of $n$ bits is added, digit by digit and without carries, to a key $K$ of $n$ bits drawn at random. The ciphertext $Z$ is uniform whatever the message, hence $I(M;Z)=0$: whoever intercepts it learns exactly nothing, even with a computer of unlimited power. Shannon also proved the converse: perfect secrecy requires $H(K)\ge H(M)$, a key as long as everything to be protected, used only once. When it is reused, the sum of two ciphertexts makes the key vanish and leaves the sum of the two messages. Everyday ciphers accept keys of $128$ or $256$ bits and a different guarantee, founded on the labour of computation.
:::

## The proofs {#dimostrazione}

**The capacity of the line.** $I(X;Y)=H(Y)-H(Y\mid X)$. Once $X$ is fixed, the output is a coin with probability of error $p$, hence $H(Y\mid X)=h(p)$ for any distribution of $X$. The first term is at most $1$, and reaches it with $X$ uniform. The maximum is $1-h(p)$. $\square$

**Likelihood and cross-entropy.** The probability that a model gives to $m$ independent observations is $\prod_kq_k$. Its $\log_2$, with the sign changed and divided by $m$, is the loss. Grouping equal values, with $\hat p$ the observed frequencies, the loss is $H(\hat p,q)=H(\hat p)+D(\hat p\,\|\,q)$. The first addend is fixed: maximising the likelihood, reducing the loss and reducing the divergence from the data are the same operation. $\square$

**Why the second theorem is credible.** In $n$ uses the noise produces about $2^{nh(p)}$ typical configurations. Every word sent can therefore arrive in $2^{nh(p)}$ ways, and the receivable words are $2^n$. Without overlaps at most $2^{n-nh(p)}=2^{nC}$ words fit. Shannon showed that, choosing them at random, the overlaps become negligible as soon as we stay below that number.

## Worked examples {#esempi}

::: esempio Search time of three secrets
Compare three secrets against an adversary who makes ten billion attempts per second: $8$ random lower-case letters, $8$ random characters out of $94$, $5$ random words from a list of $7776$.

**The bits.** $37.6$; $52.4$; $64.6$.

**The mean time.** Ten seconds; three and a half days; forty-five years.

**The disguised word.** A word among the $10\,000$ most used, about twenty common substitutions, fifty possible years, ten final marks: $10^8$ combinations, less than $27$ bits. It falls in a hundredth of a second. The calculation concerns the way it was chosen, whatever it looks like.
:::

::: esempio Log loss of three predictions
A model gives the right answer probability $0.9$, $0.7$ and $0.05$ on three images. What is the loss?

**The surprises.** $0.152$, $0.515$, $4.322$ bits.

**The mean.** $1.663$ bits, that is $1.153$ nats. The mistake made with confidence weighs more than the two good answers together.

**A translation.** $2^{1.663}\approx 3.2$: on average the model hesitates like someone who must choose between just over three equal alternatives. This number is called **perplexity** and is used for language models.
:::

::: esempio Choice of a node in a decision tree
Out of $16$ messages, $8$ are spam. Seven contain a suspicious link, and $6$ of these are spam. Eight arrive at night, and $5$ of these are spam. Which clue should we look at first?

**Before looking.** $h\!\left(\tfrac12\right)=1$ bit.

**The link.** $1-\tfrac7{16}h\!\left(\tfrac67\right)-\tfrac9{16}h\!\left(\tfrac29\right)\approx 0.311$ bits.

**The time.** $1-h\!\left(\tfrac58\right)\approx 0.046$ bits. The first clue is worth almost seven times the second. **Decision trees** choose every fork in this way.
:::

The program measures how well repetition performs on a line that is wrong one time in ten.

```python Does repeating pay?
from math import comb, log2

p = 0.1
capacity = 1 - p * log2(1 / p) - (1 - p) * log2(1 / (1 - p))
print(f"capacity {capacity:.3f}")
for k in (1, 3, 5, 7, 9):
    error = sum(comb(k, j) * p ** j * (1 - p) ** (k - j)
                 for j in range(k // 2 + 1, k + 1))
    print(f"{k} copies  rate {1 / k:.3f}  error {error:.5f}")
>>> uscita
capacity 0.531
1 copies  rate 1.000  error 0.10000
3 copies  rate 0.333  error 0.02800
5 copies  rate 0.200  error 0.00856
7 copies  rate 0.143  error 0.00273
9 copies  rate 0.111  error 0.00089
```

With nine copies the error is about one in a thousand and the rate has fallen to $0.111$. The theorem promises even rarer errors at rate $0.5$. The codes that come close to it, discovered in the nineteen sixties and rediscovered in the nineties, work today in every telephone.

## Common mistakes {#errori}

::: errore Entropy estimated from appearance
The formula $n\log_2N$ holds for characters chosen at random. People choose dates, names and keyboard patterns, and adversaries try those first. A password manager or dice make the choice for us.
:::

::: errore Zero loss as a goal
On the training data it can be obtained, by learning them by heart. On new data the loss stays above the true entropy, and a lower value almost always indicates that the answers have leaked into the test data.
:::

::: errore Error of fifty per cent
It is the worst case. A line that is always wrong has capacity $1$: it is enough to flip everything that arrives.
:::

## Exercises {#esercizi}

::: esercizio Entropy of a numeric code [base]
How many bits are there in a random code of $4$ digits? And of $6$? Why are so few enough to unlock a phone?
>>> soluzione
**The bits.** $4\log_210\approx 13.3$ and $6\log_210\approx 19.9$.
---
**The reason.** The phone limits the attempts. With ten attempts the probability of guessing six digits is $10^{-5}$. If someone copied the memory and tried elsewhere, a million cases would be over in an instant.
:::

::: esercizio Capacity of three lines [base]
How many useful bits per second do three lines of one million bits per second carry at most, with error $0.01$, $0.5$ and $1$?
>>> soluzione
**The first.** $1-h(0.01)\approx 0.919$: about $919\,000$ bits per second.
---
**The others.** Zero the second, one million the third.
:::

::: esercizio Comparison of two classifiers [medio]
Model A gives $0.99$ to the right answer in $95\%$ of cases and $0.001$ in the others. Model B gives $0.9$ in $93\%$ of cases and $0.3$ in the others. Calculate the losses. Who has more correct answers? Which would you choose for a diagnosis?
>>> soluzione
**A.** $0.95\cdot 0.0145+0.05\cdot 9.97\approx 0.512$ bits.
---
**B.** $0.93\cdot 0.152+0.07\cdot 1.737\approx 0.263$ bits.
---
**The choice.** A is wrong less often, and when it is wrong it is extremely sure. B flags the doubtful cases, and a doctor can check them again. Accuracy and loss measure different qualities.
:::

::: esercizio Length of a passphrase [medio]
How many random words from a list of $7776$ are needed for at least $77$ bits? And if a person chooses four words “at random” among the hundred that come to mind?
>>> soluzione
**With dice.** Every word is worth $\log_27776\approx 12.92$ bits, five rolls of a die: $\tfrac{77}{12.92}\approx 5.96$, hence $6$ words.
---
**By heart.** At most $4\log_2100\approx 26.6$ bits: a little more than two words really drawn at random.
:::

::: esercizio Erasure channel [avanzato]
A network loses every packet with probability $e$, and the receiver knows which are missing. Calculate the capacity per bit. Compare $e=0.1$ with a line that secretly flips $10\%$ of the bits.
>>> soluzione
**The uncertainty after the arrival.** If the bit has arrived, zero. If it is missing, the whole $H(X)$. Hence $H(X\mid Y)=e\,H(X)$.
---
**The capacity.** $I(X;Y)=(1-e)\,H(X)$, greatest with fair bits: $C=1-e$.
---
**The comparison.** $0.9$ against $1-h(0.1)=0.531$. Knowing where the damage lies is worth $0.37$ bits for every bit transmitted. This is why protocols add checks that turn hidden errors into discarded packets.
:::

## Did you get it? {#domande}

::: domanda Length and alphabet of a password
A random password of $12$ lower-case letters is compared with a random one of $8$ characters out of $94$. Which has more bits?
(x) The one with $12$ letters. | $12\log_226\approx 56.4$ against $8\log_294\approx 52.4$: length multiplies, variety enters a logarithm.
( ) The one with $8$ characters, which uses symbols and digits. | The richer alphabet is worth about two more bits per character, and four characters are missing.
( ) They are equal. | The difference is four bits, that is a factor of sixteen.
:::

::: domanda Interpretation of a loss in bits
The loss of a model on new data drops from $2$ to $1$ bit. What has changed?
( ) It answers correctly twice as often. | The loss looks at the probability assigned; correct answers follow other rules.
( ) It has halved its parameters. | The size of the model has no part in the calculation.
(x) The probability given on average to the right answer has doubled. | This is a geometric mean: one bit less per example is a factor of two.
:::

::: domanda Transmission beyond the capacity
A line has capacity $0.5$. An engineer wants to transmit at rate $0.6$ with extremely rare errors, using enormous blocks. Is it possible?
( ) Yes, if the blocks are long enough. | Long blocks help below capacity; above it they make things worse.
(x) No: above capacity the errors remain. | It is the second half of the theorem, and holds for every code, even future ones.
( ) It depends on the power of the computer. | The limit concerns the information that has arrived, and no computation rebuilds it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The bits of a secret depend on the way it is chosen: $n\log_2N$ if the choice is random.
- The loss of a model is its mean surprise at the right answer.
- A line that flips bits with probability $p$ carries at most $1-h(p)$ useful bits.
- Below capacity the errors can be made as rare as we like.
:::

**Before this lesson**: [Lossless coding](unit:entropia-e-informazione-3).

**Further reading**: D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, chapters 1, 9 and 10; T. M. Cover and J. A. Thomas, *Elements of Information Theory*, chapter 7.
