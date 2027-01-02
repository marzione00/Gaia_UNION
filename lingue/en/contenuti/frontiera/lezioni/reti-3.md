---
unit: reti-3
titolo: Reliable transmission
sottotitolo: Building a reliable channel on top of one that loses, with acknowledgements, numbers and a little patience
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Reliability over an unreliable network
The network throws a packet away when a node is full, and warns nobody. At times it delivers two in the wrong order, at times the same one twice. And yet a one-gigabyte file, seven hundred thousand packets, arrives whole, in order, without an extra byte. Who puts the pieces back together, and how do they notice what is **missing**?
:::

The two ends do it, by themselves, with three office tools: numbering the sheets, asking for a receipt, and resending if the receipt is late. The hard part is doing it **quickly**, without spending the day waiting for receipts.

## The idea in words {#idea}

::: idea Dictating over a bad telephone line
You dictate a long number to a friend, and the line crackles. The safest way is one digit at a time: "seven", "seven", "four", "four". Very slow. So you dictate three digits in a row, he repeats them, and meanwhile you go on with the next three. If one is lost you go back to it. How many to dictate before stopping depends on how long his voice takes to come back.
:::

The quantity of digits "in flight", said and not yet repeated, is called the **window**. With a window of one digit you always wait. With a wide enough window the voice comes back while you are still talking, and you never stop.

The analogy has two limits.

- A friend who repeats wrongly is heard. In the network the receipt too can be lost, and the sender cannot tell "the packet is lost" from "the receipt is lost".
- A conversation has a stable rhythm. In the network the response time changes from one moment to the next, and deciding when to stop waiting is part of the problem.

## The guided experiment {#esperimento}

::: previsione Sending time with acknowledgements
A packet takes $3$ instants to arrive, the acknowledgement another $3$. One can be sent per instant. Waiting every time for the acknowledgement before sending the next, what share of the channel is used?
( ) Half.
( ) A third.
(x) A seventh.
( ) All of it: the channel is always occupied by something.
>>> esito
A cycle comprises the sending, the way out and the way back: $1+3+3=7$ instants for a single packet. Sending seven in a row, the acknowledgement of the first arrives just in time for the eighth, and the channel is always full. The right window measures how long the journey is.
:::

::: laboratorio rete
{"vista":"finestra","pacchetti":8,"ritardo":3,"scelte":[{"nome":"one at a time","finestra":1,"perde":[],"modo":"indietro"},{"nome":"four in flight","finestra":4,"perde":[],"modo":"indietro"},{"nome":"one loss, resend everything","finestra":4,"perde":[2],"modo":"indietro"},{"nome":"one loss, resend the missing one","finestra":4,"perde":[2],"modo":"singolo"}]}
---
Widen the window until the channel stays always full: which value is enough? Then have a packet lost by touching its departure, and count the transmissions with the two rules. How many packets arrive well and are thrown away all the same?
:::

With "resend everything from there" the receiver accepts only the packet it is expecting: it is very simple, and a loss costs a whole window, here four extra transmissions. With "resend the missing one" it costs one, and the receiver must keep those that arrived out of place.

## The formalism {#formalismo}

**Discovering errors.** Before losses come faults: a disturbance changes some bits. The sender adds a summary of the data, the receiver recalculates it. The Internet uses a **checksum**: the $16$-bit words are added, the carries are added at the end, and the result is flipped. A packet with the wrong summary is thrown away, and from then on it is as if it had been lost.

::: definizione Acknowledgement, timeout, sequence number
Every packet carries a **sequence number**. The receiver answers with an **acknowledgement** that contains a number. The sender, if the acknowledgement does not arrive within a **timeout**, resends.
:::

The number serves the receiver above all. If an **acknowledgement** is lost, the sender resends a packet that has already arrived: without a number, the recipient would take it for a new one. With the number it recognises the duplicate, throws it away and acknowledges again.

::: lettura The window slides
{"w":420,"h":160,"items":[{"t":"poly","pts":[[12,70],[48,70],[48,110],[12,110]],"close":true,"c":"muted","w":1.8,"parte":"c"},{"t":"text","p":[30.0,95.95],"s":"0","c":"muted","size":17,"parte":"c"},{"t":"poly","pts":[[48,70],[84,70],[84,110],[48,110]],"close":true,"c":"muted","w":1.8,"parte":"c"},{"t":"text","p":[66.0,95.95],"s":"1","c":"muted","size":17,"parte":"c"},{"t":"poly","pts":[[84,70],[120,70],[120,110],[84,110]],"close":true,"c":"muted","w":1.8,"parte":"c"},{"t":"text","p":[102.0,95.95],"s":"2","c":"muted","size":17,"parte":"c"},{"t":"poly","pts":[[120,70],[156,70],[156,110],[120,110]],"close":true,"c":"force2","w":1.8,"parte":"v"},{"t":"text","p":[138.0,95.95],"s":"3","c":"force2","size":17,"parte":"v"},{"t":"poly","pts":[[156,70],[192,70],[192,110],[156,110]],"close":true,"c":"force2","w":1.8,"parte":"v"},{"t":"text","p":[174.0,95.95],"s":"4","c":"force2","size":17,"parte":"v"},{"t":"poly","pts":[[192,70],[228,70],[228,110],[192,110]],"close":true,"c":"force2","w":1.8,"parte":"v"},{"t":"text","p":[210.0,95.95],"s":"5","c":"force2","size":17,"parte":"v"},{"t":"poly","pts":[[228,70],[264,70],[264,110],[228,110]],"close":true,"c":"force3","w":1.8,"parte":"p"},{"t":"text","p":[246.0,95.95],"s":"6","c":"force3","size":17,"parte":"p"},{"t":"poly","pts":[[264,70],[300,70],[300,110],[264,110]],"close":true,"c":"force3","w":1.8,"parte":"p"},{"t":"text","p":[282.0,95.95],"s":"7","c":"force3","size":17,"parte":"p"},{"t":"poly","pts":[[300,70],[336,70],[336,110],[300,110]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[318.0,95.95],"s":"8","c":"muted","size":17,"parte":"b"},{"t":"poly","pts":[[336,70],[372,70],[372,110],[336,110]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[354.0,95.95],"s":"9","c":"muted","size":17,"parte":"b"},{"t":"poly","pts":[[372,70],[408,70],[408,110],[372,110]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[390.0,95.95],"s":"10","c":"muted","size":17,"parte":"b"},{"t":"poly","pts":[[116,60],[304,60],[304,120],[116,120]],"close":true,"c":"force","w":3,"parte":"f"},{"t":"arrow","p":[310,48,360,48],"c":"force","w":2.4,"parte":"f"},{"t":"text","p":[210.0,48],"s":"window W = 5","c":"force","size":16,"parte":"f"},{"t":"text","p":[66.0,144],"s":"confirmed","c":"muted","size":14,"parte":"c"},{"t":"text","p":[174.0,144],"s":"in flight","c":"force2","size":14,"parte":"v"},{"t":"text","p":[264,144],"s":"ready","c":"force3","size":14,"parte":"p"},{"t":"text","p":[354.0,144],"s":"held","c":"muted","size":14,"parte":"b"}]}
---
$$\parte{c}{0,1,2}\quad\parte{f}{[\;}\parte{v}{3,4,5}\;\;\parte{p}{6,7}\parte{f}{\;]}\quad\parte{b}{8,9,10}$$

[f] $W=5$ : the window: at most five packets without acknowledgement
[c] $0,1,2$ : acknowledged: they can be forgotten
[v] $3,4,5$ : sent, waiting for acknowledgement: they must be kept in order to be resent
[p] $6,7$ : they can be sent at once
[b] $8,9,10$ : held until the acknowledgement of $3$ arrives and the window moves on
:::

::: legge Channel utilisation
If transmitting a packet lasts $1$ and the round trip $R$, with window $W$ and without losses the share of the channel used is $\min\!\Big(1,\;\dfrac W{1+R}\Big)$. The window that fills the channel contains the data in flight: rate of the line times round-trip time.
:::

**After a loss** there are two rules, those of the laboratory. They are called *go-back-N* and *selective repeat*. Today's TCP mixes them. Its acknowledgements say "I have everything up to byte $n$", and moreover list the pieces that arrived beyond a gap. Three equal acknowledgements in a row are a clue that a packet is lost, and it is resent at once, without waiting for the timeout.

**The timeout.** Too short it resends healthy packets, too long it wastes time. TCP measures every round trip $r$, keeps a moving average $m\leftarrow\tfrac78m+\tfrac18r$ and one of the deviation $s\leftarrow\tfrac34s+\tfrac14|r-m|$, and waits $m+4s$. If it expires, it doubles the wait.

::: approfondimento Two generals' problem
Two allied armies are on two hills, with the enemy in between. They win only if they attack together. They communicate by messengers who can be captured. The first general sends "tomorrow at dawn". Will he attack? Only if he knows that the message arrived. The second answers "received". But the second will attack only if he knows that **his** answer arrived, and an acknowledgement of the acknowledgement is needed, and so on. It can be proved that no protocol, however long, gives both the certainty. It is the reason why a perfect closing of a connection is impossible, and why an online purchase carries an order number: if the answer is lost one can ask again, and the shop recognises that it is the same purchase.
:::

## The proofs {#dimostrazione}

**The share of the channel.** The first packet of the window leaves at $0$, ends at $1$, and its acknowledgement returns at $1+R$. If $W\ge1+R$, at that instant the window is still being sent, and it moves on without stopping. Otherwise $W$ packets are sent and we wait until $1+R$: $W$ useful instants out of $1+R$, and then we start again. $\square$

**The two generals.** Suppose there is a protocol that leads both to attack, and take one with the smallest possible number of delivered messages, $k\ge1$. The last message can be captured. Whoever sent it does not notice, hence behaves as before and attacks. The protocol must be correct, hence the other attacks too. Then $k-1$ delivered messages are enough, against the choice of $k$ as minimum. And with zero messages the second general does not know the plan. $\square$

## Worked examples {#esempi}

::: esempio Window for an intercontinental link
Between Europe and the United States the round trip lasts $90$ ms, on a $1$ Gbit/s line. How many data are in flight? What rate is obtained with a $64$ KiB window, the limit of the original TCP?

**In flight.** $10^9\cdot0.09=9\cdot10^7$ bits, a little more than $11$ MB.

**With $64$ KiB.** One window for every round trip: $65\,536\cdot8/0.09\approx5.8$ Mbit/s. $0.6\%$ of the line. This is why TCP added a scale factor, and today windows reach a gigabyte.
:::

::: esempio Ambiguity of sequence numbers
The sequence numbers have $2$ bits: $0,1,2,3,0,1,\dots$ With "resend the missing one" a window of $3$ is used. $0,1,2$ are sent; all three arrive; all three acknowledgements are lost. What happens?

**The receiver.** It has had $0,1,2$ and expects $3,0,1$, where $0$ and $1$ are the **new** packets.

**The sender.** When time runs out it resends the old $0$. The recipient takes it for the new one, and the file is ruined without anybody noticing.

**The rule.** With $N$ different numbers the window must be at most $N/2$: old and new remain distinguishable.
:::

The program calculates the checksum, compares the two rules on a channel that loses at random, and verifies that everything always arrives in order.

```python A channel that loses
import random

def checksum(data):
    s = sum(data[i] * 256 + data[i + 1] for i in range(0, len(data), 2))
    while s >> 16:
        s = (s & 0xFFFF) + (s >> 16)
    return 0xFFFF - s

print(hex(checksum(b"GAIA")), checksum(b"GAIA" + checksum(b"GAIA").to_bytes(2, "big")))

def send(n, W, R, p, everything):
    arrived, delivered, base, t, departures = set(), [], 0, 0, 0
    while base < n:
        group = [k for k in range(base, min(base + W, n)) if everything or k not in arrived]
        for k in group:
            departures += 1
            if random.random() >= p and (not everything or k == len(delivered)):
                arrived.add(k)
                while len(delivered) in arrived:
                    delivered.append(len(delivered))
        base = len(delivered)
        t += max(len(group), 1 + R)
    assert delivered == list(range(n))
    return departures, t

for p in (0, 0.01, 0.1):
    random.seed(1)
    print(p, "everything", send(10000, 20, 19, p, True), "the missing one", send(10000, 20, 19, p, False))
>>> uscita
0x6f7d 0
0 everything (10000, 10000) the missing one (10000, 10000)
0.01 everything (11223, 11240) the missing one (10113, 11040)
0.1 everything (26231, 26300) the missing one (11112, 16940)
```

The second number of the first line is zero: adding the data and their summary always gives zero, and this is how the receiver makes the check. In the other lines, with equal losses, resending everything costs many more transmissions; the difference widens when the line gets worse.

## Common mistakes {#errori}

::: errore Timeout interpreted as certain loss
It may be late, the acknowledgement may have been lost. The sender resends anyway, and the receiver must be able to recognise duplicates. An operation such as "charge ten euros" must be made repeatable with a number that identifies it.
:::

::: errore Bandwidth increased with an unchanged window
If the window is the limit, a line ten times faster transfers the file in the same time. First compare the window with the data in flight.
:::

::: errore Reliability demanded of a voice call
In a phone call a word that arrives half a second late is worse than a missing word. Voice, games and live video often use UDP, which sends and no more, and cover the gaps in another way.
:::

## Exercises {#esercizi}

::: esercizio Window size and link utilisation [base]
A packet of $1500$ bytes on a $100$ Mbit/s line, with a round trip of $24$ ms. What share of the channel is used with one packet at a time? Which window fills it?
>>> soluzione
**The time of a packet.** $12\,000/10^8=0.12$ ms. In these units $R=24/0.12=200$.
---
**One at a time.** $1/201\approx0.5\%$.
---
**The window.** $201$ packets, about $300$ kB.
:::

::: esercizio Interpretation of cumulative acknowledgements [base]
The receiver acknowledges "I have everything up to". $0,1,3,4,2,5$ arrive in this order. Which acknowledgements does it send if it keeps those out of place? And if it throws them away?
>>> soluzione
**If it keeps them.** $0,1,1,1,4,5$: with the arrival of $2$ the gap closes and the acknowledgement jumps to $4$.
---
**If it throws them away.** $0,1,1,1,2,2$: $3$, $4$ and $5$ will have to be resent.
:::

::: esercizio Mean number of transmissions with losses [medio]
With one packet at a time every attempt succeeds with probability $q$, counting the way out and the way back, and lasts $1+R$ if the timeout is well chosen. How many attempts are needed on average? What share of the channel is used? Calculate for $R=6$ and a loss of $10\%$ in each direction.
>>> soluzione
**The attempts.** It is a geometric distribution: on average $\tfrac1q$.
---
**The share.** One useful packet every $\tfrac{1+R}q$: the share is $\tfrac q{1+R}$.
---
**The numbers.** $q=0.9\cdot0.9=0.81$, and $0.81/7\approx11.6\%$.
:::

::: esercizio Limits of the checksum [medio]
The checksum adds $16$-bit words. Find two faults that it lets through. Why is the check of the link envelope, calculated with a division between polynomials, stricter? Why are both kept?
>>> soluzione
**The invisible faults.** Exchanging two words: the sum does not depend on the order. Or increasing one word by one and decreasing another by one.
---
**The division.** The remainder depends on the position of every bit, and discovers all bursts of errors shorter than the check.
---
**Both.** The link one protects one hop at a time. A datum ruined **inside** a router, between one hop and the next, is discovered only by the end-to-end check.
:::

::: esercizio Maximum window in selective repeat [avanzato]
With "resend the missing one" and sequence numbers from $0$ to $N-1$, prove that the window $W\le N/2$ is enough to avoid any confusion, and that $W=\lfloor N/2\rfloor+1$ can fail.
>>> soluzione
**Who can be in flight.** Let $b$ be the first packet the recipient still expects. It has acknowledged all the previous ones, and the sender may not know it: the sender's window begins between $b-W$ and $b$. The packets in flight are therefore between $b-W$ and $b+W-1$.
---
**It is enough.** They are $2W$ consecutive numbers. If $2W\le N$ they have all different remainders modulo $N$, and the recipient always knows whether a packet is old or new.
---
**It fails.** If $2W>N$, packets $b-W$ and $b-W+N$ have the same number, and the second is at most $b+W-1$, hence expected. Losing all the acknowledgements of a window, the old one is resent and taken for the new one, as in the example. $\square$
:::

## Did you get it? {#domande}

::: domanda Recognition of duplicates
A packet arrives, its acknowledgement is lost, the timeout passes. What happens right after?
( ) Nothing: the sender knows that the packet arrived. | From its point of view the two losses are identical.
( ) The receiver resends the acknowledgement on its own. | It answers only when something arrives.
(x) The packet is resent, and the receiver recognises from the number that it already has it. | It throws it away and acknowledges again.
:::

::: domanda Limit imposed by the window
A line has $10$ MB of data in flight and the window is of $1$ MB. What limits the rate?
( ) The line, which is full. | It is one tenth occupied.
( ) The losses. | Even without losses we would wait nine tenths of the time.
(x) The wait for the acknowledgements. | We send a window and stand still until the first answer.
:::

::: domanda Choice of the retransmission strategy
On a line almost free of losses does "resend everything from there" or "resend the missing one" pay?
(x) They are almost equivalent, and the first is simpler. | The receiver can do without keeping the pieces out of place.
( ) The first, because it uses larger windows. | The size of the window is chosen separately.
( ) The second, much faster. | Without losses the two rules send the same packets.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Numbers, acknowledgements and timeouts build a reliable channel on top of one that loses.
- The share used is $\min(1,\tfrac W{1+R})$: the right window contains the data in flight.
- After a loss everything is resent from there, or only the missing one, with a window of at most $N/2$.
- Mutual certainty is impossible: we design operations that can be repeated.
:::

**Before this lesson**: [Addressing and routing](unit:reti-2).

**After this lesson**: [Congestion control](unit:reti-4). The division between polynomials, on which the stricter checks rest, is in [Construction of a finite field](unit:gruppi-anelli-e-campi-finiti-3).

**Further reading**: J. Kurose and K. Ross, *Computer Networking: A Top-Down Approach*, the chapter on the transport layer.
