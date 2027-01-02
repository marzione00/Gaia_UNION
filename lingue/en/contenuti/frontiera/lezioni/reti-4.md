---
unit: reti-4
titolo: Congestion control
sottotitolo: Millions of programs slow down by themselves when the network is full, with no chief to order it, and a page reaches the screen
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Congestion collapse of 1986
In October 1986 the connection between the Lawrence Berkeley Laboratory and the University of Berkeley, less than four hundred metres apart, went from $32\,000$ bits per second to $40$. The lines worked, the computers were on, and everybody was sending. This was precisely the fault: each, seeing the acknowledgements delayed, resent faster. How can millions of machines, ignorant of one another's existence, be persuaded to share the lines in reasonable parts?
:::

A central traffic warden would be impossible: nobody knows the map of the conversations under way. The solution, found in two years and still in service, is a one-line rule of behaviour, which each applies on its own looking only at its own losses.

## The idea in words {#idea}

::: idea Raising the voice slowly, lowering it at once
In a room full of people talking each raises their voice a little to be heard better. When the noise becomes unbearable everybody realises they no longer understand anything, and everybody lowers their voice **a lot**. Then they start raising it slowly again. Whoever was speaking loudly has given up a lot, whoever was speaking softly a little. After a few rounds the voices are alike. In networks this balance is called **congestion control**.
:::

In the network the voice is the window: how many packets are kept in flight. The unbearable noise is a lost packet, a sign that somewhere a node is full. The rule is: add one at every round, halve at every loss.

The analogy has two limits.

- In a room everybody hears the noise at the same moment. In the network the loss is noticed only by the loser, and after a round trip.
- Polite people regulate themselves. A rude program can resend at full force, and the network mostly lets it: the balance rests on the fact that almost everybody uses the same code.

## The guided experiment {#esperimento}

::: previsione Convergence of two windows
Two transfers share a channel that holds $30$ packets in flight. The first starts with a window of $2$, the second of $20$. Both add one per round, and halve together when the sum exceeds $30$. What will the windows be like after many rounds?
( ) The second always stays ten times larger.
( ) The second keeps an advantage of $18$ packets.
(x) Almost equal.
( ) The first ends up at zero.
>>> esito
While they grow, the difference stays $18$. At the first halving it becomes $9$, at the second $4.5$, then $2.25$. Adding keeps the difference, halving halves it. Neither of the two knows about the other, and they end up sharing the channel in half.
:::

::: laboratorio rete
{"vista":"canale","giri":60,"scelte":[{"nome":"starts far apart","partenze":[2,20],"capienza":30},{"nome":"starts close together","partenze":[10,12],"capienza":30},{"nome":"narrow channel","partenze":[1,14],"capienza":16}]}
---
Watch the two sawtooth shapes draw closer. How many losses are needed for the difference to go below one, starting from $18$? Change the capacity: does the number of losses change, or only the time between one and the next? What share of the channel is used on average?
:::

Five halvings are needed, because $18/2^5\approx0.56$, whatever the capacity. The sum swings between half channel and full channel, hence on average three quarters of it are used. The queues in the nodes, missing here, fill the gaps.

## The formalism {#formalismo}

::: legge Additive increase, multiplicative decrease
Let $w$ be the sender's window, in packets. At every round trip without losses $w\leftarrow w+1$. At every loss $w\leftarrow\tfrac w2$. The rate is $\tfrac wR$ packets per second, where $R$ is the round-trip time.
:::

At the beginning the window starts from a few packets and **doubles** at every round, until something is lost. It is called slow start, and the name is explained because previously one began with the whole window. From $10$ to $640$ six rounds are enough.

::: lettura Towards equal shares
{"w":420,"h":294,"items":[{"t":"arrow","p":[48,262,306,262],"c":"muted","w":1.6},{"t":"arrow","p":[48,262,48,14],"c":"muted","w":1.6},{"t":"line","p":[48.0,40.0,270.0,262.0],"c":"force4","w":2.4,"parte":"c"},{"t":"line","p":[48.0,262.0,277.4,32.6],"c":"force3","w":1.8,"dash":true,"parte":"e"},{"t":"poly","pts":[[62.8,114.0],[70.2,106.6],[77.6,99.2],[85.0,91.8],[92.4,84.4],[99.8,77.0],[73.9,169.5],[81.3,162.1],[88.7,154.7],[96.1,147.3],[103.5,139.9],[110.9,132.5],[118.3,125.1],[125.7,117.7],[133.1,110.3],[90.6,186.1],[98.0,178.8],[105.3,171.3],[112.8,163.9],[120.2,156.6],[127.5,149.1],[134.9,141.8],[142.4,134.3],[149.8,126.9],[98.9,194.5],[106.3,187.1],[113.7,179.7],[121.1,172.3],[128.5,164.9],[135.9,157.5],[143.3,150.1],[150.7,142.7],[158.1,135.3],[103.0,198.6],[110.4,191.2],[117.8,183.8],[125.2,176.4],[132.6,169.0],[140.0,161.6],[147.4,154.2]],"c":"force","w":1.8,"parte":"t"},{"t":"circle","p":[62.8,114.0,5],"c":"force","parte":"t"},{"t":"circle","p":[159.0,151.0,6],"c":"force2","parte":"q"},{"t":"text","p":[176,284],"s":"window of the first","c":"muted","size":14},{"t":"text","p":[316,60],"s":"the window","c":"muted","size":14,"a":"start"},{"t":"text","p":[316,78],"s":"of the second","c":"muted","size":14,"a":"start"},{"t":"text","p":[316,96],"s":"is vertical","c":"muted","size":14,"a":"start"},{"t":"text","p":[278,238],"s":"channel full","c":"force4","size":14,"a":"start","parte":"c"},{"t":"text","p":[286,36],"s":"equal shares","c":"force3","size":14,"a":"start","parte":"e"}]}
---
$$\parte{t}{(x,y)\to(x{+}1,\,y{+}1)}\qquad\parte{c}{x+y=30}\;\Rightarrow\;\parte{t}{(x,y)\to\big(\tfrac x2,\tfrac y2\big)}\qquad\parte{e}{x=y}$$

[t] $(x,y)$ : the two windows as a point; growing it moves diagonally, halving it heads for the origin
[c] $x+y=30$ : the full channel: whoever touches it loses a packet and halves
[e] $x=y$ : the line of equal shares: every halving brings the point closer to it
[q] $(15,15)$ : where the two transfers end up meeting the limit
:::

::: legge Mean rate and losses
If a fraction $p$ of the packets is lost, with $p$ small, the mean steady rate is about $\dfrac1R\sqrt{\dfrac3{2p}}$ packets per second.
:::

Two facts can be read from the formula. To go ten times faster losses must be a **hundred** times rarer. And whoever has a long round-trip time gets less, with equal losses. Recent TCPs correct the rule: *Cubic*, used almost everywhere, grows according to a cubic in time; *BBR* measures the capacity instead of waiting for losses.

**What happens when you open a page.** You write `example.org` and press enter. Every row costs one round trip.

| Step | What is asked |
|---|---|
| **DNS** | what is the address of this name? A distributed list answers, by zones like the addresses |
| **TCP** | are you there? I am. Then I begin: the first sequence numbers |
| **TLS** | who are you really, and with which key do we speak in secret? |
| **HTTP** | give me the page: `GET /`; answer `200`, and the content |

Four round trips before seeing the first byte. With a server at $20$ ms they are $80$ ms, with one across the ocean almost half a second. This is why much visited sites keep copies of their pages in hundreds of cities, and recent protocols merge the second and third step into one.

::: approfondimento Van Jacobson and congestion control
Van Jacobson worked in Berkeley when the network collapsed, and with Michael Karels he looked for the cause for two years. The article of 1988 starts from a principle taken from physics: in a steady state a new packet must enter only when an old one leaves, as in a fluid in equilibrium. The collapse happened because the principle was violated in three places: at the start, in the estimate of the timeout, and when the capacity changed. The three corrections were a few lines of code each, distributed free of charge. Whoever installed them saw their own connection improve, and so the rest of the world adopted them without anybody having the power to impose them. The following year Dah-Ming Chiu and Raj Jain published the proof, with the drawing above, that "increasing by adding and decreasing by dividing" leads to equal shares.
:::

## The proofs {#dimostrazione}

**Towards equal shares.** Let $d=y-x$ be the difference between two windows that grow and halve together. In the growth $(y+1)-(x+1)=d$. In the halving $\tfrac y2-\tfrac x2=\tfrac d2$. After $k$ losses $d_k=\tfrac{d_0}{2^k}\to0$. The losses go on arriving, because the sum grows by two at every round until it exceeds the capacity. $\square$

**Why the other combinations fail.** Adding in order to grow and subtracting a fixed quantity in order to shrink, the difference stays $d$ for ever. Multiplying in both cases the **ratio** $\tfrac yx$ stays fixed: whoever started ten times ahead stays there. Only adding and then dividing brings the two shares closer. $\square$

**The formula for the rate.** In the steady state the window goes up from $\tfrac W2$ to $W$, one packet per round, hence in $\tfrac W2$ rounds. The mean window is $\tfrac34W$, and the packets sent between two losses are about $\tfrac W2\cdot\tfrac34W=\tfrac38W^2$. One of these is lost: $p=\tfrac8{3W^2}$, that is $W=\sqrt{\tfrac8{3p}}$. The rate is $\tfrac34\tfrac WR=\tfrac1R\sqrt{\tfrac9{16}\cdot\tfrac8{3p}}=\tfrac1R\sqrt{\tfrac3{2p}}$. $\square$

## Worked examples {#esempi}

::: esempio Download time of a page
The line carries $100$ Mbit/s, the round trip lasts $50$ ms, the window starts from $10$ packets of $1460$ bytes. How long do we wait for a $2$ MB page, counting the three initial rounds before the request?

**The data in flight.** $10^8\cdot0.05/8=625$ kB, that is $428$ packets.

**The doubling.** The packets to be sent are $1370$. In the first rounds $10,20,40,80,160,320$ leave: $630$ in all after six rounds. The seventh may contain $640$, and the line holds $428$ per round: the remaining $740$ ask for almost two more rounds.

**The time.** About $3+6+2=11$ rounds, a little more than half a second. At full rate the $2$ MB would pass in $0.16$ seconds: two thirds of the time go into warming up the engines.
:::

::: esempio Effect of losses on throughput
Packets of $1460$ bytes, $R=100$ ms, $p=0.001$. What rate does the formula give? And with $p=10^{-5}$?

**The first.** $\sqrt{1500}\approx38.7$ packets per round, $387$ per second: $4.5$ Mbit/s, whatever the line.

**The second.** A hundred times fewer losses, ten times faster: $45$ Mbit/s. A noisy radio slows a transfer more than a slow line.
:::

The program compares four rules of behaviour starting from windows far apart, then checks the formula for the rate with random losses.

```python Four characters, only one fair
import random
from math import sqrt

rules = {
    "+1, /2": (lambda w: w + 1, lambda w: w / 2),
    "+1, -5": (lambda w: w + 1, lambda w: max(w - 5, 1)),
    "*1.1, /2": (lambda w: w * 1.1, lambda w: w / 2),
    "*1.1, -5": (lambda w: w * 1.1, lambda w: max(w - 5, 1)),
}
for name, (up, down) in rules.items():
    x, y = 2, 20
    for _ in range(400):
        x, y = (down(x), down(y)) if x + y > 30 else (up(x), up(y))
    print(f"{name:9} {x / (x + y):.2f} {y / (x + y):.2f}")

random.seed(1)
for p in (0.01, 0.001, 0.0001):
    w, sent, rounds = 10.0, 0, 0
    while sent < 5000 / p:
        lost = random.random() < 1 - (1 - p) ** int(w)
        sent += int(w)
        rounds += 1
        w = max(w / 2, 1) if lost else w + 1
    print(p, round(sent / rounds, 1), round(sqrt(1.5 / p), 1))
>>> uscita
+1, /2    0.50 0.50
+1, -5    0.20 0.80
*1.1, /2  0.09 0.91
*1.1, -5  0.04 0.96
0.01 12.3 12.2
0.001 41.4 38.7
0.0001 131.8 122.5
```

Only the first rule leads to half each. In the second part the mean window observed is a little above that of the formula, which had been derived with regular losses: the link with $\tfrac1{\sqrt p}$ holds over two orders of magnitude.

## Common mistakes {#errori}

::: errore Loss interpreted as a fault
In this rule losses are the **signal**: one grows until something falls, to discover how much the road can hold. A network without any loss is usually a little used network.
:::

::: errore Parallel connections and fairness
If every transfer gets an equal share, whoever opens ten takes ten shares. It works, at the expense of others. The shares are equal per connection, and whoever speaks of fairness should say among whom: connections, people, homes.
:::

::: errore Bandwidth bought against latency
A small page spends its time in round trips. Doubling the megabits leaves it almost the same; halving the distance from the server halves the wait.
:::

## Exercises {#esercizi}

::: esercizio Period of the sawtooth [base]
A single transfer, a channel of $40$ packets. The window halves when it exceeds $40$. Between which values does it swing in the steady state? How many rounds pass between two losses? What share of the channel does it use on average?
>>> soluzione
**The values.** From about $20.5$ to $41$.
---
**The rounds.** About twenty, one for every unit to be regained.
---
**The share.** The mean is about $30$ out of $40$: three quarters.
:::

::: esercizio Round trips in loading a page [base]
A small page requires four round trips. How long do we wait with a server at $15$ ms of round trip and with one at $180$? And if the DNS answer is already in memory, and the TCP and TLS steps are merged?
>>> soluzione
**Four rounds.** $60$ ms and $720$ ms.
---
**Two rounds.** $30$ ms and $360$ ms: the double step of greeting and request remains.
:::

::: esercizio Evolution of three windows [medio]
Three transfers start with windows $3$, $9$, $27$, grow by one per round and halve together. What are the differences after four losses? If the channel holds $60$ packets, to which values do the windows tend when the channel is full?
>>> soluzione
**The differences.** From $6$ and $18$ to $\tfrac6{16}=0.375$ and $\tfrac{18}{16}=1.125$.
---
**The values.** Equal and with sum $60$: $20$ each.
:::

::: esercizio Sharing between different latencies [medio]
Two transfers meet the same losses, $p=0.0005$, with packets of $1460$ bytes. The first has $R=20$ ms, the second $R=200$ ms. What rates do the formulas give? How can they be made equal without touching the network?
>>> soluzione
**The mean window.** $\sqrt{1.5/0.0005}=\sqrt{3000}\approx54.8$ packets, the same for both.
---
**The rates.** $54.8\cdot11\,680/0.02\approx32$ Mbit/s and $3.2$ Mbit/s.
---
**The remedy.** A growth measured in seconds, in place of rounds: it is the idea of Cubic. Or a copy of the data closer by.
:::

::: esercizio Sharing between different increments [avanzato]
The first transfer adds $1$ at every round, the second $a$; they halve together when the sum exceeds $C$. Prove that the windows, counted right after every halving, converge, and find in what proportion they share the channel. What follows for two TCPs with round-trip times $R$ and $2R$?
>>> soluzione
**A quantity that halves.** Let $e=y-a\,x$. In the growth $(y+a)-a(x+1)=e$; in the halving $e\to\tfrac e2$. Hence $e\to0$, that is $y\to a\,x$.
---
**The shares.** With the channel full $x+y=C$: $x\to\tfrac C{1+a}$ and $y\to\tfrac{aC}{1+a}$. Right after, half. The shares are proportional to the growth.
---
**Different times.** In the same second whoever has $2R$ makes half the rounds, hence grows half as much: half the window. And the rate is window divided by time: **a quarter**. With simultaneous losses the distance counts squared. $\square$
:::

## Did you get it? {#domande}

::: domanda Information gained from a loss
A transfer well under way loses a packet. What does the classic rule deduce?
(x) That somewhere a node is full, and it pays to slow down. | It halves the window and starts climbing again.
( ) That the line is broken. | It would wait for the timeout several times before thinking so.
( ) That it must resend faster to catch up. | It is what made the network collapse in 1986.
:::

::: domanda Phase responsible for fairness
Which of the two phases brings the windows of two transfers closer?
( ) Neither: the network decides. | The network merely throws packets away.
(x) The halving. | Whoever has more loses more.
( ) The growth. | It adds one to both, and the difference stays.
:::

::: domanda Measures for a slow page
A light site, with a distant server, takes half a second to open. What helps most?
(x) A copy of the page in a nearby city. | It shortens every round trip.
( ) A more powerful computer. | It is waiting, and the other would wait too.
( ) A home line ten times faster. | The page is small, and the time is spent travelling.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Plus one at every round, half at every loss: a local rule that divides the channel into equal shares.
- Adding keeps the differences, halving halves them.
- The steady rate goes like $\tfrac1{R\sqrt p}$.
- A small page costs round trips: distance and number of steps count.
:::

**Before this lesson**: [Reliable transmission](unit:reti-3).

**After this lesson**: [Queries in SQL](unit:basi-di-dati-1).

**Further reading**: V. Jacobson and M. Karels, *Congestion Avoidance and Control*, 1988; D. Chiu and R. Jain, *Analysis of the Increase and Decrease Algorithms for Congestion Avoidance in Computer Networks*, 1989.
