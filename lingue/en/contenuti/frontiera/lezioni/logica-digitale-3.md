---
unit: logica-digitale-3
titolo: Synchronous memories and the clock signal
sottotitolo: A wire that goes back holds a bit, and a clock decides when it may change
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Need for a memory element
You press the lift button and let go. The light stays on until the cabin arrives. The button is back as before, and yet the circuit behaves differently from a minute ago. How can a set of switches remember that somebody has been there?
:::

The networks seen so far are not capable of it: with equal inputs they give equal outputs, whatever happened before. A new shape is needed. The shape is a loop: an output that goes back to act as an input.

## The idea in words {#idea}

::: idea Two who agree with each other
Two gates look at each other. The first says "I am on because you are off". The second says "I am off because you are on". As long as nobody disturbs them they go on like this, for hours. The exchanged situation stands by itself as well. Two stable situations are one bit, and a brief push is enough to change it.
:::

A rocker switch, the kind that clicks, works in the same way. It has two rest positions, stays where it is left, and halfway falls to one side.

The analogy has two limits.

- The switch keeps its position even in an empty house. The two gates need current: once the computer is off, the bit is lost.
- A hand moves one switch at a time. In a processor millions of bits change at the same instant, each looking at the values of the others, and somebody is needed to beat time.

## The guided experiment {#esperimento}

::: previsione Shift register
Four memories are in a line. At every clock tick each takes the value that the one on its left had; the first takes the input. They all start from $0$ and the input is $1$ for a single tick. What is seen after three ticks?
( ) $1111$
( ) $1000$
(x) $0010$
( ) $1110$
>>> esito
After the first tick $1000$, after the second $0100$, after the third $0010$. The one walks one place at a time. It is important that each copies the **previous** value: if they hurriedly copied the one just arrived, the one would run through the whole line in a single tick.
:::

::: laboratorio porte
{"vista":"onda","rete":"scorrimento","segnali":{"d":"1011000000"}}
---
Press "forward" and follow the shape of signal $d$: where do you find it again? Touch the first row to draw an input of your own. How many ticks are needed for a value to come out of the last memory? How many past values does the line remember at every moment?
:::

The same shape reappears in every row, one tick later. Four memories keep the last four values: it is a **shift register**, and serves to turn eight parallel wires into a single wire that sends one bit at a time.

## The formalism {#formalismo}

**The first loop.** Two NOR gates pass each other their outputs: $q=\overline{r\lor q'}$ and $q'=\overline{s\lor q}$. With $s=1$, $r=0$ we get $q=1$. With $s=0$, $r=1$ we get $q=0$. With $s=r=0$ the equations become $q=\bar q'$ and $q'=\bar q$, and have **two** solutions: the one that was there remains. With $s=r=1$ both outputs go off, and releasing the commands together it is unknown which will win: it is a combination to be avoided.

::: laboratorio porte
{"vista":"rete","scelte":[{"nome":"switch on and off","rete":"ricorda","valori":[0,0]},{"nome":"with a gate","rete":"chiavistello","valori":[1,0]}]}
---
In the first circuit switch $s$ on and off again: what is left? Do the same with $r$. In the second $d$ is the value to be remembered and $k$ the gate: change $d$ with $k$ off, then with $k$ on.
:::

The second circuit is the **latch**: with $k=1$ the output follows $d$, with $k=0$ it holds it still. It has a flaw: as long as the gate is open the value goes through, and in a chain of latches it would pass through them all.

::: definizione Flip-flop
A **flip-flop** looks at its input $d$ only at the instant when the clock goes from $0$ to $1$. The output $q$ takes that value and keeps it until the next edge. An $n$-bit **register** is a group of $n$ flip-flops with the same clock. A network that contains flip-flops is called **sequential**: its output depends on the past too.
:::

It is built with two latches in a row and opposite gates, like a canal lock: when the second opens the first is already closed, and the value moves on by one step only.

::: lettura One instant for looking
{"w":420,"h":236,"items":[{"t":"poly","pts":[[40,64],[90,64],[90,34],[130,34],[130,64],[170,64],[170,34],[210,34],[210,64],[250,64],[250,34],[290,34],[290,64],[330,64],[330,34],[370,34],[370,64],[410,64]],"c":"force3","w":2.4,"parte":"k"},{"t":"text","p":[20,56],"s":"k","c":"force3","size":17,"parte":"k"},{"t":"line","p":[90,20,90,204],"c":"muted","w":1,"dash":true},{"t":"line","p":[170,20,170,204],"c":"muted","w":1,"dash":true},{"t":"line","p":[250,20,250,204],"c":"muted","w":1,"dash":true},{"t":"line","p":[330,20,330,204],"c":"muted","w":1,"dash":true},{"t":"poly","pts":[[40,124],[70,124],[70,94],[120,94],[120,124],[142,124],[142,94],[200,94],[200,124],[410,124]],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[20,116],"s":"d","c":"force","size":17,"parte":"d"},{"t":"poly","pts":[[40,184],[96,184],[96,154],[256,154],[256,184],[410,184]],"c":"force2","w":2.8,"parte":"q"},{"t":"text","p":[20,176],"s":"q","c":"force2","size":17,"parte":"q"},{"t":"poly","pts":[[76,84],[94,84],[94,132],[76,132]],"close":true,"c":"force4","w":2,"parte":"t"},{"t":"poly","pts":[[156,84],[174,84],[174,132],[156,132]],"close":true,"c":"force4","w":2,"parte":"t"},{"t":"poly","pts":[[236,84],[254,84],[254,132],[236,132]],"close":true,"c":"force4","w":2,"parte":"t"},{"t":"poly","pts":[[316,84],[334,84],[334,132],[316,132]],"close":true,"c":"force4","w":2,"parte":"t"},{"t":"text","p":[225,224],"s":"d is looked at only here","c":"force4","size":14,"parte":"t"}]}
---
$$\parte{q}{q_{\text{after}}}=\parte{d}{d_{\text{at the edge}}}\qquad\parte{t}{t_{\text{before}}+t_{\text{after}}}\qquad\parte{k}{T=\tfrac1f}$$

[k] $T=\tfrac1f$ : the clock: a square wave, with the rising edges at the dashed lines
[d] $d$ : the input can change as much as it likes between one edge and the next
[t] $t$ : the window around the edge in which $d$ must stay still
[q] $q$ : the output copies what $d$ was at the edge, and ignores the gap between the first and the second
:::

::: legge Maximum clock frequency
Between two edges the signal must leave a register, cross the gates and arrive at the next register in time. If $t_q$ is the delay of the register, $t_p$ that of the longest path through the gates and $t_s$ the required advance, the period must satisfy $T\ge t_q+t_p+t_s$.
:::

A $4$ GHz processor ticks every $0.25$ nanoseconds. In that time light travels seven and a half centimetres, and a signal in a thin wire much less. To go faster the paths are shortened, also by splitting a long one with a register halfway.

::: approfondimento Metastability
What happens if $d$ changes right at the edge? The loop may stop for a few instants in a middle position, neither on nor off, like a pencil standing on its tip. Sooner or later it falls to one side, and when it will do so is uncertain: the probability of finding it still in the balance after a time $t$ falls like $e^{-t/\tau}$, with $\tau$ of a few picoseconds. Inside a circuit with a single clock the problem is avoided by respecting the window. When a signal arrives from outside, a key or another chip, the unlucky encounter is inevitable. The remedy is to pass the signal through two flip-flops in a row: the first has a whole period to make up its mind, and the second almost always sees a value already still. "Almost always" can be made as long as the age of the universe, and it remains an almost.
:::

## The proofs {#dimostrazione}

**Without loops there is no memory.** In a network without loops the gates can be numbered so that each receives only from inputs and from earlier gates. By induction on this order, the value of every gate is determined by the present inputs. Equal inputs correspond to equal outputs, and past history is irrelevant. To remember a loop is necessary. $\square$

**A loop with a single negation spins idly.** An output connected to its own input through a negation should satisfy $q=\bar q$, impossible. In practice the value oscillates, with a period twice the delay of the gate. With two negations the equation is $q=\bar{\bar q}$, true for $0$ and for $1$: two points of rest. In general parity counts: an even number of negations remembers, an odd number acts as a clock. $\square$

**The line moves by one place.** At the edge all the flip-flops read the values present **before** the edge, because the outputs change after a delay $t_q$ longer than the time during which the input must be held still. Hence the new $q_i$ equals the old $q_{i-1}$. After $k$ ticks $q_i$ contains what $d$ was $i+1$ ticks ago. $\square$

## Worked examples {#esempi}

::: esempio SR latch for an indicator
How is a loop of two NORs connected to the light of the problem?

**The commands.** The button acts as $s$: a brief press takes $q$ to $1$. The floor sensor acts as $r$: when the cabin arrives $q$ returns to $0$. The light is $q$.

**The awkward case.** If somebody presses while the cabin is at the floor, $s=r=1$. It pays to decide who wins, for example using $s\land\bar r$ in place of $s$: with the cabin present the button is ignored.
:::

::: esempio Maximum frequency of a circuit
A register answers in $30$ ps and wants the input ready $20$ ps before the edge. Between two registers is a $32$-bit ripple adder, with $10$ ps gates. At what frequency can it work? And with a tournament adder?

**As a chain.** The depth is $2\cdot32+1=65$ gates, that is $650$ ps. $T\ge30+650+20=700$ ps, and $f\le1.43$ GHz.

**As a tournament.** With $1+2\cdot5=11$ gates $110$ ps are enough: $T\ge160$ ps, $f\le6.25$ GHz. The longest path of the **whole** circuit decides for everybody.
:::

The program simulates the loop of NORs gate by gate, then a line of flip-flops with and without the rule of the "previous value".

```python A bit that stays, a line that moves
def loop(s, r, q, nq):
    for _ in range(10):
        new = (int(not (r or nq)), int(not (s or q)))
        if new == (q, nq):
            return q, nq
        q, nq = new
    return "oscillates"

q, nq = 0, 1
for s, r in ((1, 0), (0, 0), (0, 1), (0, 0), (1, 1)):
    q, nq = loop(s, r, q, nq)
    print("s", s, "r", r, "->", q, nq)
print("released together:", loop(0, 0, 0, 0))

right, wrong = [0, 0, 0, 0], [0, 0, 0, 0]
for d in (1, 0, 0):
    right = [d] + right[:3]
    wrong[0] = d
    for i in range(1, 4):
        wrong[i] = wrong[i - 1]
    print(right, wrong)
>>> uscita
s 1 r 0 -> 1 0
s 0 r 0 -> 1 0
s 0 r 1 -> 0 1
s 0 r 0 -> 0 1
s 1 r 1 -> 0 0
released together: oscillates
[1, 0, 0, 0] [1, 1, 1, 1]
[0, 1, 0, 0] [0, 0, 0, 0]
[0, 0, 1, 0] [0, 0, 0, 0]
```

With $s=r=0$ the output depends on what happened before: $1$ after switching on, $0$ after switching off. Releasing the two commands together, two perfectly equal gates oscillate; in a real circuit one is slightly quicker, and wins. In the last lines the column on the right shows a line of latches left open: the one passes through them all in one tick and disappears at the next.

## Common mistakes {#errori}

::: errore Immediate change of the output
In a flip-flop the input can do anything between two edges, and the output stays still. Whoever reads a program for circuits as a list of instructions executed in order almost always goes wrong on this point: the updates happen all together.
:::

::: errore Frequency beyond the delay limit
If the period goes below $t_q+t_p+t_s$ some registers read provisional values, and the results become wrong in an unpredictable way. With heat the gates slow down, and a circuit at the limit works in the morning and goes wrong in the afternoon.
:::

::: errore Undefined initial state
When power comes on every loop falls to a random side. A circuit with memory needs a signal that takes it to a known state, and without that signal a successful test says little.
:::

## Exercises {#esercizi}

::: esercizio Evolution of an SR latch [base]
A loop of NORs starts with $q=0$. The commands $(s,r)$ are in order $(0,0)$, $(1,0)$, $(0,0)$, $(0,1)$, $(1,0)$, $(0,0)$. Write $q$ after each.
>>> soluzione
**The rule.** $(1,0)$ switches on, $(0,1)$ switches off, $(0,0)$ keeps.
---
**The values.** $0,1,1,0,1,1$.
:::

::: esercizio Serial transmission of a byte [base]
A shift register of $8$ flip-flops sends a byte on a single wire. The clock runs at $1$ MHz. How long does sending take? How many bytes per second pass?
>>> soluzione
**The duration.** One bit per tick, one tick every microsecond: $8$ microseconds.
---
**The rate.** $10^6/8=125\,000$ bytes per second.
:::

::: esercizio Frequency divider [medio]
A flip-flop has its input connected to its own negated output, $d=\bar q$. What does $q$ do over time? What do we get by putting three in cascade, each with its clock taken from the output of the previous one?
>>> soluzione
**One.** At every edge $q$ flips: $0,1,0,1,\dots$ The period of $q$ is twice that of the clock, hence the frequency is half.
---
**Three.** Each halves again: $f/2$, $f/4$, $f/8$. A $32\,768$ Hz quartz followed by fifteen of these flip-flops gives one tick per second, because $2^{15}=32\,768$: it is the heart of a wristwatch.
:::

::: esercizio Division of a path into stages [medio]
Between two registers there are $800$ ps of gates. The register costs $50$ ps in all between delay and advance. What is the maximum frequency? And inserting registers so as to divide the gates into four stretches of $200$ ps? How long does a datum take to reach the end in the two cases?
>>> soluzione
**One stretch.** $T=850$ ps, $f\approx1.18$ GHz.
---
**Four.** $T=250$ ps, $f=4$ GHz: a result comes out every $250$ ps, $3.4$ times more often.
---
**The single datum.** It takes $850$ ps in the first case and $4\cdot250=1000$ ps in the second. The results per second increase, and each travels a little longer.
:::

::: esercizio Linear-feedback shift register [avanzato]
Three flip-flops in a line $q_2,q_1,q_0$ move on at every tick: $q_0$ takes $q_1$, $q_1$ takes $q_2$, and $q_2$ takes $q_1\oplus q_0$. Start from $001$ and write the following states. How many ticks pass before returning to the beginning? Which state is excluded, and why?
>>> soluzione
**The steps.** $001\to100\to010\to101\to110\to111\to011\to001$.
---
**How many.** Seven, all the states except $000$.
---
**The excluded one.** From $000$ we stay in $000$, because $0\oplus0=0$. Moreover the step is invertible: $q_1$, $q_2$ are read from the new state, and $q_0$ is derived from the third. Hence $000$ is reached only from $000$. With more flip-flops these circuits generate rows that look random, used to check transmitted data. $\square$
:::

## Did you get it? {#domande}

::: domanda Recognition of a sequential circuit
With the same inputs a circuit gives sometimes $0$ and sometimes $1$, always in a predictable way. What can be said?
(x) It contains a loop, and keeps something of the past. | Without loops the output depends on the present inputs alone.
( ) A gate is broken. | A fault would be less predictable, and memory explains everything.
( ) It has more than one output. | The number of outputs leaves the question open.
:::

::: domanda Function of the clock signal
Why do almost all the memories in a processor change on the same edge?
(x) Because in this way everybody reads values already still, produced by the previous step. | The provisional values die out between one edge and the next.
( ) To use less energy. | The clock is among the largest items of consumption.
( ) Because transistors can change only on schedule. | They change as soon as their control changes.
:::

::: domanda Optimisation off the critical path
The speed of an adder that is **not** on the longest path is doubled. By how much can the clock frequency rise?
( ) By half the gain. | Improvements off the critical path leave the period as it is.
( ) By a factor of two. | It would happen if the whole circuit were that adder.
(x) By nothing. | The period is fixed by the longest path, which has stayed the same.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- To remember a loop is needed; with two negations it has two stable states.
- The flip-flop looks at its input only at the clock edge.
- The period must cover the longest path: $T\ge t_q+t_p+t_s$.
- A register is a group of flip-flops with the same clock.
:::

**Before this lesson**: [Truth tables and circuit synthesis](unit:logica-digitale-2).

**After this lesson**: [Finite-state machines](unit:logica-digitale-4).

**Further reading**: D. Harris and S. Harris, *Digital Design and Computer Architecture*, chapter 3.
