---
unit: reti-1
titolo: Layered protocols and packet switching
sottotitolo: A message is broken up, wrapped four times and travels together with those of millions of strangers
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Packet switching
A thousand people want to talk, write and watch films through the same cable. The old telephone system gave each a wire of their own for the length of the call, even during the silences. With a thousand people and a single cable nine hundred and ninety-nine would be left out. How can one cable serve everybody, and how does every word reach the right person?
:::

The answer of the Sixties was to stop lending the cable and start lending **instants**. Every message is cut into small pieces, every piece carries written where it is going, and everybody's pieces line up one behind the other.

## The idea in words {#idea}

::: idea A letter in four envelopes
You write a letter to a friend who works in an office in another city. You put the sheet in an envelope marked "for the sales office, page 3 of 7". That envelope goes into a larger one, with the street and the city. The courier slips it into a sack with the label of tonight's stage. At every stage the sack changes, the envelope with the city stays the same, and nobody opens the letter.
:::

Every envelope is somebody's task, and each reads only their own. Whoever carries the sacks has no idea what sales are. Whoever writes the letter has no idea which cities it will pass through. This division of tasks is called **layering**, and it is the reason why the network has been able to change cables, radios and programs without ever starting from scratch.

The analogy has two limits.

- A letter is a whole sheet. Here the message is cut, and the pieces can take different roads, arrive in disorder or get lost.
- The post keeps paper envelopes. The envelopes of the network are extra bytes in front of the message, and occupy the line as much as the rest.

## The guided experiment {#esperimento}

::: previsione Cost of the headers
The envelopes add $58$ bytes in all. A program sends every letter as soon as you type it: one byte at a time, each in its envelopes. What share of the line really carries letters?
( ) About $98\%$
( ) Half
(x) Less than $2\%$
( ) $58\%$
>>> esito
$1/(1+58)\approx1.7\%$. With a full piece of $1460$ bytes the share goes up to $96\%$. The envelopes always cost the same, so it pays to fill them; and if we wait to fill them the letters arrive late. It is one of the many trade-offs of the network.
:::

::: laboratorio rete
{"vista":"buste","massimo":1500,"passo":0,"scelte":[{"nome":"a thousand bytes","byte":1000},{"nome":"one byte","byte":1},{"nome":"a long message","byte":5000}]}
---
Wrap the message one layer at a time. What does each add, and why precisely that? Then move the length: at which value does the second frame appear, and what happens at that point to the useful share?
:::

The jump is at $1461$ bytes: a single extra byte costs a whole frame, fifty-eight bytes of envelopes. A message of a million bytes leaves in $685$ frames, and the envelopes add almost forty thousand to it: $4\%$.

## The formalism {#formalismo}

::: definizione Packet, packet switching
A **packet** is a piece of message with a header that states its sender and recipient. In a **packet-switched** network the intermediate nodes receive every packet whole, read its header, and send it on towards its goal when the right line is free.
:::

The envelopes of the Internet are organised like this.

| Layer | What it guarantees | What it writes on the envelope |
|---|---|---|
| **application** | that the two programs understand each other | the message: a page, a letter |
| **transport**, TCP or UDP | delivery to the right **program**, in order | the **ports** and the sequence number |
| **network**, IP | the journey to the right **computer** | the addresses of the two ends |
| **link**, Ethernet or Wi-Fi | the handing over to the **neighbour** | the addresses of the two cards and a check |

Every layer uses the one below without knowing how it works, and offers a service to the one above. Adding a header at every step is called **encapsulation**. A web page travels in the same way on a fibre and on a radio, because only the last envelope changes.

::: lettura Four envelopes
{"w":420,"h":228,"items":[{"t":"poly","pts":[[10,26],[410,26],[410,176],[10,176]],"close":true,"c":"force4","w":2.2,"parte":"c"},{"t":"text","p":[36.0,106],"s":"14","c":"force4","size":17,"parte":"c"},{"t":"text","p":[388,106],"s":"4","c":"force4","size":17,"parte":"c"},{"t":"text","p":[36,196],"s":"frame","c":"force4","size":14,"parte":"c"},{"t":"poly","pts":[[62,42],[362,42],[362,160],[62,160]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[93.0,106],"s":"20","c":"force3","size":17,"parte":"r"},{"t":"text","p":[93,214],"s":"packet","c":"force3","size":14,"parte":"r"},{"t":"poly","pts":[[124,58],[354,58],[354,144],[124,144]],"close":true,"c":"force2","w":2.2,"parte":"t"},{"t":"text","p":[155.0,106],"s":"20","c":"force2","size":17,"parte":"t"},{"t":"text","p":[155,196],"s":"segment","c":"force2","size":14,"parte":"t"},{"t":"poly","pts":[[186,74],[346,74],[346,128],[186,128]],"close":true,"c":"force","w":2.2,"parte":"m"},{"t":"text","p":[266.0,106],"s":"1000","c":"force","size":17,"parte":"m"},{"t":"text","p":[266,214],"s":"message","c":"force","size":14,"parte":"m"}]}
---
$$\parte{c}{14}+\parte{r}{20}+\parte{t}{20}+\parte{m}{1000}+\parte{c}{4}=1058\;\text{byte}$$

[m] $1000$ : the message, which nobody along the way needs to read
[t] $20$ : transport: source and destination ports, sequence number, acknowledgement
[r] $20$ : network: addresses of sender and receiver, the same for the whole journey
[c] $14+4$ : link: addresses of the two neighbouring cards in front and a check at the tail, redone at every hop
:::

**How long a journey lasts.** On every hop a packet pays two different times. The **transmission** time, $L/R$, serves to push the $L$ bits onto the line that carries $R$ of them per second. The **propagation** time, $d/v$, serves the first bit to travel the distance $d$ at speed $v$, which in fibre is about $200\,000$ km per second. To these are added the queues in crowded nodes.

::: legge Delivery time over several hops
A message divided into $k$ packets of $L$ bits crosses $n$ equal hops, each with rate $R$, delay $p$ and no queue, in a time

$$T=(n+k-1)\,\frac LR+n\,p.$$
:::

::: approfondimento First message on ARPANET
On the evening of 29 October 1969, at the University of California in Los Angeles, a student named Charley Kline tried to connect to a computer in Stanford, five hundred kilometres away. He had to write "login". Over the telephone they confirmed the "l", then the "o", and at the "g" the distant computer crashed. The first message of what was to become the Internet was "lo". An hour later it worked. The idea of cutting messages had been found independently by Paul Baran, who was looking for a network able to survive the destruction of many nodes, and by Donald Davies, at the English physics laboratory, who was trying to let many people use the same computer. It was Davies who called the pieces "packets", a word chosen because it was easy to translate.
:::

## The proofs {#dimostrazione}

**The time over several hops.** The first packet must be received whole before leaving again, hence on every hop it pays $\tfrac LR+p$: it arrives at $n\big(\tfrac LR+p\big)$. The others follow it at a distance. All the lines have the same rate, and when a packet is ready to leave the previous one has just freed the line: at the arrival they come out one every $\tfrac LR$. The last arrives $(k-1)\tfrac LR$ after the first. $\square$

**Why cutting pays.** A message of $M$ bits in a single piece requires $n\tfrac MR+np$. Divided into $k$ pieces, with $L=\tfrac Mk$, it requires $\big(1+\tfrac{n-1}k\big)\tfrac MR+np$. As $k$ grows the first term goes down towards $\tfrac MR$, as if the intermediate nodes had disappeared: all the hops work together. $\square$

## Worked examples {#esempi}

::: esempio Transmission and propagation delay
A cable of $6500$ km joins the two cities, at $100$ Mbit/s for the user. How long does a packet of $1500$ bytes take? And a $10$ MB file? What changes with a line ten times faster?

**One packet.** Transmission: $12\,000/10^8=0.12$ ms. Propagation: $6500/200\,000=32.5$ ms. Almost all is distance.

**The file.** $8\cdot10^7/10^8=0.8$ s, plus $32.5$ ms. Almost all is transmission.

**Ten times faster.** The file goes down to $0.11$ s, the packet stays at $32.5$ ms. The speed of light is the only limit that no contract improves.
:::

::: esempio Statistical sharing of a line
On a $10$ Mbit/s line every user, when active, asks for $1$ Mbit/s, and is active $10\%$ of the time. With reserved wires ten are served. How many with packets?

**With $35$ users.** The line fills only if more than ten are active together. With independent activities it is a binomial distribution, and the probability is about $0.0004$: four times in ten thousand.

**The gain.** Three and a half times more users on the same line, in exchange for rare waits. When the line fills the packets queue, and nobody is turned away.
:::

The program really wraps and unwraps a message, checks that an error is discovered, then verifies the calculations of the two examples.

```python Wrapping, unwrapping, counting
import struct
import zlib
from math import comb

def wrap(message, ports, addresses, cards, n):
    segment = struct.pack(">HHI12x", *ports, n) + message
    packet = struct.pack(">12x4s4s", *addresses) + segment
    frame = struct.pack(">6s6s2x", *cards) + packet
    return frame + struct.pack(">I", zlib.crc32(frame))

def unwrap(frame):
    if zlib.crc32(frame[:-4]) != struct.unpack(">I", frame[-4:])[0]:
        return "damaged"
    packet = frame[14:-4]
    segment = packet[20:]
    port = struct.unpack(">H", segment[2:4])[0]
    return ".".join(map(str, packet[16:20])), port, segment[20:].decode()

t = wrap("hello".encode(), (50000, 80), (bytes([10, 0, 0, 7]), bytes([203, 0, 113, 34])), (b"\1" * 6, b"\2" * 6), 1)
print(len(t), unwrap(t))
print(unwrap(t[:40] + bytes([t[40] ^ 1]) + t[41:]))

T = lambda n, k, M, R, p: (n + k - 1) * M / k / R + n * p
print([round(T(4, k, 8e6, 1e8, 0.005), 3) for k in (1, 10, 100, 1000)])
print(round(sum(comb(35, i) * 0.1**i * 0.9 ** (35 - i) for i in range(11, 36)), 5))
>>> uscita
63 ('203.0.113.34', 80, 'hello')
damaged
[0.34, 0.124, 0.102, 0.1]
0.00042
```

The second line shows what the tail is for: one changed bit is enough and the frame is discarded. The third follows one megabyte across four hops: cutting it into a thousand pieces the time falls from a third of a second to a tenth.

## Common mistakes {#errori}

::: errore Bandwidth confused with latency
A "fast" line carries many bits per second. The delay says how long the first takes to arrive. A lorry full of disks has an enormous rate and a delay of days; a phone call needs few bits and a very small delay.
:::

::: errore Bits per second confused with bytes per second
Lines are sold in megabits, programs show megabytes. A hundred megabits per second are at most twelve and a half megabytes, envelopes included.
:::

::: errore Guaranteed delivery attributed to the network
The network layer does its best: if a node is full it throws the packet away, in silence. Whoever wants certainty builds it at the ends, with acknowledgements and repetitions: it is the theme of the third lesson.
:::

## Exercises {#esercizi}

::: esercizio Number of frames and efficiency [base]
With envelopes of $58$ bytes and at most $1460$ bytes of message per frame, how many frames are needed for $5000$ bytes? How many bytes pass on the wire? What share is useful?
>>> soluzione
**The frames.** $5000/1460\approx3.4$: four, the last with $5000-3\cdot1460=620$ bytes.
---
**The wire.** $5000+4\cdot58=5232$ bytes, and $5000/5232\approx95.6\%$.
:::

::: esercizio Delays of a geostationary satellite [base]
A geostationary satellite is at $36\,000$ km, and the signal travels at $300\,000$ km/s. How long does a packet take to go up and down? And a question with an answer? Would a faster line help in a phone call?
>>> soluzione
**Up and down.** $72\,000/300\,000=0.24$ s.
---
**Question and answer.** $0.48$ s.
---
**The line.** A voice takes a few tens of kilobits per second: the delay is all distance, and speed does not touch it. Satellites at $550$ km reduce it sixty-five times.
:::

::: esercizio Optimal packet size [medio]
A message of $10^6$ bits crosses $5$ hops of $10^7$ bit/s, without delays. How long does it take whole? And in $100$ pieces? With $k$ pieces, each with $400$ bits of envelopes, write the time and find the best $k$.
>>> soluzione
**Whole and in a hundred.** $5\cdot0.1=0.5$ s. $(5+99)\cdot0.001=0.104$ s.
---
**With the envelopes.** $T(k)=(k+4)\dfrac{10^6/k+400}{10^7}$. Expanding, the numerator is $10^6+1600+400k+\dfrac{4\cdot10^6}k$.
---
**The best.** The minimum is where $400=4\cdot10^6/k^2$, that is $k=100$. With pieces too small the envelopes win, with pieces too large the wait in the nodes.
:::

::: esercizio Headers read by routers [medio]
A message goes from your computer to a server through two routers. How many times is the link envelope redone? How many the network one and the transport one? What happens if a router wants to know for which program the message is meant?
>>> soluzione
**Link.** Three hops: three different envelopes.
---
**Network and transport.** Only one each, prepared by your computer and read to the end by the server. The routers touch up only a counter in the network envelope, which goes down by one at every hop.
---
**The curious one.** It can open an envelope meant for others: security filters and home routers do so. It works as long as the format of the inner envelope stays the expected one, and for this reason it makes the network more rigid.
:::

::: esercizio Bottleneck over several links [avanzato]
A message of $k$ packets crosses hops with different rates $R_1,\dots,R_n$, without propagation delays. Prove that the total time is $\sum_i\tfrac L{R_i}+(k-1)\tfrac L{R_{\min}}$. What should be improved for a long file?
>>> soluzione
**The first.** It never finds queues: it takes $\sum_i\tfrac L{R_i}$.
---
**The exit from the slowest hop.** Let $m$ be the first hop with the minimum rate. Before it the packets arrive closer together than it can dispose of, and hence it transmits them one after another, one every $\tfrac L{R_{\min}}$.
---
**After.** The following hops are at least as fast: every packet finds the line free, and the distance between packets stays $\tfrac L{R_{\min}}$ until the arrival. The last follows the first by $(k-1)\tfrac L{R_{\min}}$. $\square$
---
**What to improve.** With $k$ large only the slowest hop counts, the **bottleneck**. Speeding up the others is useless.
:::

## Did you get it? {#domande}

::: domanda Function of the port number
On the same computer a web server and a mail server are running. Who decides which of the two an incoming packet goes to?
( ) The network address. | It is the same for all the programs of that computer.
(x) The port number in the transport envelope. | The address finds the computer, the port the program.
( ) The address of the card. | It serves for handing over between two neighbours.
:::

::: domanda Effect of a higher bandwidth
The rate of a line between two distant cities is doubled. What stays the same?
( ) The number of packets per second. | It doubles.
( ) The time to send a film. | It is almost all transmission, and it is halved.
(x) The time taken by the first bit to arrive. | It depends on the distance and on the speed of the signal.
:::

::: domanda Independence between layers
A network replaces its cables with a radio. Which programs must be rewritten?
( ) All of them, because the data travel in a different way. | The journey is hidden by the lower layers.
(x) None: the link layer changes. | Those above go on asking it for the same service.
( ) Only those that use a lot of bandwidth. | They too see the same transport layer.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Messages are cut into packets, and everybody's packets share the same lines.
- Four layers, four envelopes: program, computer, neighbour, and in the middle the message.
- Transmission $L/R$ and propagation $d/v$ are two different times.
- For a long file the slowest hop counts.
:::

**Before this lesson**: [Binary notation](unit:rappresentazione-dellinformazione-1), [Process creation and safe file writing](unit:sistemi-operativi-4).

**After this lesson**: [Addressing and routing](unit:reti-2).

**Further reading**: J. Kurose and K. Ross, *Computer Networking: A Top-Down Approach*, chapter 1.
