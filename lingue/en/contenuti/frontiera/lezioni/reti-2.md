---
unit: reti-2
titolo: Addressing and routing
sottotitolo: Nobody knows the whole route: every node chooses only the next step, with a table of a few rows
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Four billion addresses, a small table
A router receives a packet meant for `10.1.37.5` and has a few nanoseconds to decide on which of its lines to send it. The possible addresses are more than four billion. A table with one row for each would be enormous, and would have to be updated every time somebody switches on a phone. How does it manage with a few rows? And what happens when two of them contradict each other?
:::

The answer lies in the way addresses are handed out: by zones, like telephone prefixes. A distant router needs to know only the zone. The contradictions are resolved with a simple rule, which in 2008 made YouTube disappear from half the world for two hours.

## The idea in words {#idea}

::: idea Road signs
To go to a mountain village we follow the signs. On the motorway it says "North". Further on appears the name of the valley, then that of the village, finally the street. No sign describes the whole journey, and each is enough to choose the next exit. When two signs both fit, "North" and "Long Valley", we follow the **more precise** one.
:::

A network address is a row of thirty-two bits, and the first ones tell the zone. A row of the table fixes a certain number of initial bits and leaves the others free: the more bits it fixes, the more precise it is.

The analogy has two limits.

- Signs are put up by a single authority. The tables of the Internet are born from announcements that thousands of networks exchange, trusting one another.
- A driver going round in circles notices. A packet does not, and this is why it carries a counter that goes down at every stage: at zero, it is thrown away.

## The guided experiment {#esperimento}

::: previsione Which row wins
A table has four rows. `0.0.0.0/0` leads to the Internet, `10.0.0.0/8` to the head office, `10.1.0.0/16` to the laboratories, `10.1.32.0/20` to the classrooms. The number after the slash says how many initial bits are fixed. Where does `10.1.200.9` go?
( ) To the Internet, which is the first row.
( ) To the head office.
(x) To the laboratories.
( ) To the classrooms.
>>> esito
Three rows out of four contain it: `/0`, `/8` and `/16`. The fourth fixes twenty bits, that is `10.1` and the first four of the third number, $0010$. The third number here is $200=11001000$, which begins differently. Among the three suitable ones `/16` wins, which fixes the most. The order in which the rows are written is irrelevant.
:::

::: laboratorio rete
{"vista":"strada","tabella":[["0.0.0.0/0","to the Internet"],["10.0.0.0/8","head office"],["10.1.0.0/16","laboratories"],["10.1.32.0/20","classrooms"],["192.168.0.0/16","guests"]],"scelte":[{"nome":"a classroom","ip":"10.1.37.5"},{"nome":"a laboratory","ip":"10.1.200.9"},{"nome":"a distant site","ip":"203.0.113.7"}]}
---
Write an address and see how many bits match each row. Find the last address of the classrooms and the first one outside. Which address ends up at the head office? What would happen without the first row?
:::

The classrooms go from `10.1.32.0` to `10.1.47.255`, and `10.1.48.0` already belongs to the laboratories. The head office receives everything that begins with $10$ and goes on with a number different from $1$. The first row fixes zero bits, hence it fits everybody: it is the **default route**, and in the table of a home computer it is almost the only one.

## The formalism {#formalismo}

::: definizione IPv4 address and prefix
An **IPv4** address is a $32$-bit number, written as four numbers from $0$ to $255$. A **prefix** `a.b.c.d/L` indicates all the addresses that have the same first $L$ bits: they are $2^{32-L}$, consecutive, starting from the one with the other bits off.
:::

Two prefixes are nested or disjoint: a partial overlap is impossible. The rows that contain a certain address therefore form a chain, from the widest to the narrowest.

::: legge The longest prefix wins
Among the rows of the table that contain the destination address the one with the largest $L$ is chosen.
:::

::: lettura Zones within zones
{"w":420,"h":216,"items":[{"t":"line","p":[14,30,406,30],"c":"muted","w":4,"parte":"z"},{"t":"line","p":[14,23,14,37],"c":"muted","w":2,"parte":"z"},{"t":"line","p":[406,23,406,37],"c":"muted","w":2,"parte":"z"},{"t":"text","p":[60,20],"s":"0.0.0.0/0","c":"muted","size":14,"a":"middle","parte":"z"},{"t":"line","p":[70,70,370,70],"c":"force3","w":4,"parte":"o"},{"t":"line","p":[70,63,70,77],"c":"force3","w":2,"parte":"o"},{"t":"line","p":[370,63,370,77],"c":"force3","w":2,"parte":"o"},{"t":"text","p":[370,60],"s":"10.0.0.0/8","c":"force3","size":14,"a":"end","parte":"o"},{"t":"line","p":[130,110,310,110],"c":"force2","w":4,"parte":"s"},{"t":"line","p":[130,103,130,117],"c":"force2","w":2,"parte":"s"},{"t":"line","p":[310,103,310,117],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[310,100],"s":"10.1.0.0/16","c":"force2","size":14,"a":"end","parte":"s"},{"t":"line","p":[180,150,250,150],"c":"force","w":4,"parte":"v"},{"t":"line","p":[180,143,180,157],"c":"force","w":2,"parte":"v"},{"t":"line","p":[250,143,250,157],"c":"force","w":2,"parte":"v"},{"t":"text","p":[258,155],"s":"10.1.32.0/20","c":"force","size":14,"a":"start","parte":"v"},{"t":"line","p":[216,14,216,176],"c":"force4","w":1.6,"dash":true,"parte":"x"},{"t":"circle","p":[216,178,5],"c":"force4","parte":"x"},{"t":"text","p":[216,204],"s":"10.1.37.5","c":"force4","size":16,"parte":"x"}]}
---
$$\parte{z}{/0}\supset\parte{o}{/8}\supset\parte{s}{/16}\supset\parte{v}{/20}\ni\parte{x}{10.1.37.5}$$

[z] $/0$ : no bit fixed: all the addresses
[o] $/8$ : eight bits: $2^{24}$ addresses, almost seventeen million
[s] $/16$ : sixteen bits: $65\,536$ addresses
[v] $/20$ : twenty bits: $4096$ addresses; it is the narrowest zone that contains the destination, and it decides
[x] $37=0010\,0101$ : the first four bits, $0010$, are those of $32$: this is why the address is in the zone
:::

The rule makes the tables **short**: a hundred networks that lie on the same side are announced with a single prefix. And it allows exceptions: a branch that has moved elsewhere gets a more precise row, which wins over the general rule.

**Who fills the tables.** Within an organisation the routers exchange information and derive the shortest paths from it. In one method every router tells everybody the state of **its own** lines; each rebuilds the whole map and applies Dijkstra's algorithm, seen in [Shortest paths, networks, PageRank](unit:grafi-e-alberi-4). In another each tells its **neighbours** how far it is from every destination, and nobody owns the map.

::: legge The distance told by the neighbours
Let $c(x,v)$ be the cost of the line between $x$ and its neighbour $v$, and $D_v(y)$ the distance from $v$ to $y$ that $v$ declares. Router $x$ updates $D_x(y)=\min_v\big(c(x,v)+D_v(y)\big)$ and notes the neighbour that gives the minimum. With stable lines the distances become correct in a finite number of exchanges.
:::

**Addresses have run out.** $2^{32}\approx4.3$ billion are fewer than the connected devices. Homes and offices use private addresses, the same all over the world, such as `192.168.1.7`. The home router replaces them on the way out with its own public address, and remembers in a table to whom the answers must be returned. The real solution is **IPv6**, with $128$ bits.

::: approfondimento Two hours without YouTube
Different organisations announce themselves to one another: "whoever is looking for these addresses, come through me". On 24 February 2008 a Pakistani operator was ordered to black out YouTube in the country. It announced to its own routers that it owned `208.65.153.0/24`, a piece of YouTube's addresses, so as to make them end up nowhere. The announcement escaped to its provider, and from there to the rest of the world. YouTube was announcing `208.65.152.0/22`, ten free bits. The new row fixed two more, and the longest-prefix rule did the rest: within minutes a large part of the Internet sent to Pakistan whoever was looking for the videos. The technicians answered with even more precise announcements, `/25`, which won in their turn. Today many announcements are signed, and whoever receives them can check whether the speaker is entitled to make them.
:::

## The proofs {#dimostrazione}

**Nested or disjoint.** Let $P$ and $Q$ be prefixes of lengths $L\le M$. If an address $x$ is in both, the first $L$ bits of $x$ are those of $P$ and the first $M$ those of $Q$. Hence $Q$ begins with $P$, and every address of $Q$ is in $P$. In particular, two **different** rows of the same length cannot contain the same address, and the winner is a single one. $\square$

**The distances told arrive at the true ones.** Start with $D_x(y)=\infty$ for every $y\neq x$. After $k$ exchanges $D_x(y)$ is the cost of the best path from $x$ to $y$ with at most $k$ lines: for $k=0$ it is true, and the best path with at most $k+1$ lines begins with a line to a neighbour $v$ and goes on with the best from $v$ with at most $k$, which is what the minimum calculates. With positive costs a shortest path has at most $n-1$ lines, where $n$ is the number of routers: after $n-1$ exchanges the distances are right. $\square$

## Worked examples {#esempi}

::: esempio Dividing a network
A school receives `192.168.4.0/22`. It wants four equal zones: offices, classrooms, laboratories, guests. Which prefixes does it use? How many addresses does each have?

**How many more bits.** Four zones are told apart with two bits: $22+2=24$.

**The prefixes.** `192.168.4.0/24`, `192.168.5.0/24`, `192.168.6.0/24`, `192.168.7.0/24`.

**How many.** $2^8=256$ each. The first indicates the network and the last serves to speak to everybody at once: $254$ are left for the devices. Outside the school goes on appearing with the single row `/22`.
:::

::: esempio Three routers talking
$A$ and $B$ are joined by a line of cost $1$, $B$ and $C$ by one of cost $2$, $A$ and $C$ by one of cost $7$. Follow the exchanges and find the table of $A$.

**At the beginning.** $A$ knows its neighbours: $D_A(B)=1$, $D_A(C)=7$.

**After one exchange.** $B$ tells it "$C$ is $2$ away from me". $D_A(C)=\min(7,\;1+2)=3$, through $B$.

**The table.** For $B$ and for $C$ the next step is $B$. The rest of the road $A$ does not know, and that is fine.
:::

The program routes with the longest-prefix rule, repeats the incident of 2008, then lets the routers talk until the distances settle.

```python Prefixes and router gossip
from ipaddress import ip_address, ip_network

def route(ip, table):
    matching = [r for r in table if ip_address(ip) in ip_network(r[0])]
    return max(matching, key=lambda r: ip_network(r[0]).prefixlen)[1] if matching else "dropped"

school = [("0.0.0.0/0", "Internet"), ("10.0.0.0/8", "head office"),
          ("10.1.0.0/16", "laboratories"), ("10.1.32.0/20", "classrooms")]
print([route(ip, school) for ip in ("10.1.37.5", "10.1.48.0", "10.7.0.1", "203.0.113.7")])

world = [("208.65.152.0/22", "YouTube")]
for new in (None, ("208.65.153.0/24", "Pakistan"), ("208.65.153.128/25", "YouTube")):
    world += [new] if new else []
    print(route("208.65.153.238", world), end=" ")
print()

lines = {("A", "B"): 1, ("B", "C"): 2, ("A", "C"): 7, ("C", "D"): 1, ("B", "D"): 5}
cost = {**lines, **{(b, a): c for (a, b), c in lines.items()}}
R = "ABCD"
D = {x: {y: (0 if x == y else 99) for y in R} for x in R}
for round in range(1, 10):
    new = {x: {y: min([D[x][y]] + [cost[x, v] + D[v][y] for v in R if (x, v) in cost]) for y in R} for x in R}
    if new == D:
        break
    D = new
    print(round, D["A"])
>>> uscita
['classrooms', 'laboratories', 'head office', 'Internet']
YouTube Pakistan YouTube 
1 {'A': 0, 'B': 1, 'C': 7, 'D': 99}
2 {'A': 0, 'B': 1, 'C': 3, 'D': 6}
3 {'A': 0, 'B': 1, 'C': 3, 'D': 4}
```

In the second line we see the story again: first YouTube, then Pakistan with a `/24`, then YouTube again with a `/25`. In the last ones, $A$ discovers the best routes one hop at a time: after three exchanges $D$ is at distance $4$, through $B$ and $C$.

## Common mistakes {#errori}

::: errore Giving precedence to the first row
In many lists of rules the first that applies wins. In routing tables the most precise wins, wherever it is. Moving the rows changes nothing.
:::

::: errore Reading the borders in base ten
`10.1.32.0/20` ends at `10.1.47.255`, and round numbers mislead. It pays to write in base two the number in which the border falls: $32=0010\,0000$, four bits fixed and four free, from $32$ to $47$.
:::

::: errore Thinking that the way out and the way back are the same
Every router chooses on its own, on the basis of the destination. The answer leaves for another destination, and can cross different countries.
:::

## Exercises {#esercizi}

::: esercizio Counting the addresses [base]
How many addresses does `172.16.0.0/12` contain? Which is the last? And to which `/26` network does `192.168.1.77` belong?
>>> soluzione
**The first.** $2^{20}=1\,048\,576$. The free bits are the last four of the second number and all the following: we reach `172.31.255.255`.
---
**The second.** A `/26` has $64$ addresses. $77=64+13$: the network is `192.168.1.64/26`.
:::

::: esercizio Following a table [base]
Rows: `0.0.0.0/0` → exit $1$; `130.192.0.0/16` → $2$; `130.192.16.0/20` → $3$; `130.192.17.0/24` → $4$. Where do `130.192.17.200`, `130.192.30.1`, `130.192.32.1`, `131.0.0.1` go?
>>> soluzione
**The `/20` zone.** It goes from `130.192.16.0` to `130.192.31.255`.
---
**The exits.** $4$; $3$; $2$, because $32$ is outside the zone; $1$.
:::

::: esercizio Summarising four networks [medio]
A router reaches from the same exit `10.4.8.0/24`, `10.4.9.0/24`, `10.4.10.0/24`, `10.4.11.0/24`. With which single row does it announce them? And if the networks were $9$, $10$, $11$ and $12$?
>>> soluzione
**In base two.** $8,9,10,11=000010xx$: the last two bits take all the values. The row is `10.4.8.0/22`.
---
**The other case.** $9=00001001$, $10$ and $11=0000101x$, $12=00001100$. A prefix containing them all is `10.4.8.0/21`, from $8$ to $15$, and it would also promise other people's networks. Precisely, three rows are needed: `10.4.9.0/24`, `10.4.10.0/23`, `10.4.12.0/24`.
:::

::: esercizio One home for many [medio]
The home router has a single public address. Two computers, `192.168.1.5` and `192.168.1.6`, open the same page, both from port $50\,000$. How does the router tell the answers apart? How many connections can it hold towards the same server? Why is it difficult to reach a home computer from outside?
>>> soluzione
**The table.** It assigns to every connection a different port of its own address, and notes the correspondence. The answer arrives at that port, and the router translates it back.
---
**How many.** The ports are $2^{16}=65\,536$, and as many, at most, are the connections towards the same program of the same server.
---
**From outside.** A packet that arrives without being an answer has no corresponding row, and the router discards it.
:::

::: esercizio Bad news travels slowly [avanzato]
$A$, $B$, $C$ are in a line, with lines of cost $1$. $D_B(A)=1$ and $D_C(A)=2$. The line between $A$ and $B$ breaks. Follow the exchanges: what does $B$ calculate? Why do the distances grow by one at a time? Propose a remedy.
>>> soluzione
**The first step.** $B$ loses $A$ and listens to $C$, which declares $2$: it calculates $D_B(A)=1+2=3$. It does not know that $C$'s route went through $B$ itself.
---
**The climb.** $C$ hears $3$ and calculates $4$; $B$ calculates $5$; and so on. Each trusts the other, and the packets for $A$ bounce between the two until their counter reaches zero.
---
**The remedies.** A ceiling, for example $16$, beyond which the destination is unreachable. Or keeping silent, or saying "infinite", to the neighbour one goes through: $C$ would tell $B$ that $A$ is infinitely far, and $B$ would understand at once. With loops of three routers this last remedy alone is insufficient. Whoever owns the whole map is free from the problem.
:::

## Did you get it? {#domande}

::: domanda What a router knows
What does the row of the table contain that a router uses to send a packet?
(x) A prefix and the line on which to leave. | The rest will be decided by the next router.
( ) The list of the routers up to the destination. | Nobody writes that route: each decides one step.
( ) The exact address of every reachable computer. | They would be billions; the zones are enough.
:::

::: domanda Two suitable rows
An address is contained in a `/8` and in a `/24`. Which row is used?
(x) The `/24`. | It fixes more bits, hence describes a smaller zone.
( ) The one added last. | The order is irrelevant.
( ) The `/8`, which covers more addresses. | It is the general rule, valid when an exception is missing.
:::

::: domanda What the counter is for
Every router takes one from a counter in the envelope, and at zero throws the packet away. What is to be avoided?
( ) That packets take routes that are too expensive. | Costs are managed in the tables.
(x) That a packet goes round a loop for ever. | During a fault two tables can send it back and forth.
( ) That somebody reads them along the way. | Encryption is needed for that.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A prefix `/L` contains $2^{32-L}$ consecutive addresses; two prefixes are nested or disjoint.
- Among the suitable rows the longest wins.
- Every router decides one step only; the tables are born from shared maps or from distances told.
- A counter in the envelope prevents infinite loops.
:::

**Before this lesson**: [Layered protocols and packet switching](unit:reti-1), [Shortest paths, networks, PageRank](unit:grafi-e-alberi-4).

**After this lesson**: [Reliable transmission](unit:reti-3).

**Further reading**: J. Kurose and K. Ross, *Computer Networking: A Top-Down Approach*, the chapters on the network layer.
