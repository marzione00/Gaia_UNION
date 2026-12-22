---
id: m04
titolo: The path among the Osda chimneys
sottotitolo: A path that winds among pinnacles of rock and meets the same stream several times becomes the image of the sign of a polynomial: a simple zero is a ford that leads to the other bank, a double zero a stretch that touches the water and turns back, a triple zero a long ford, and crossing twice at the same point brings you back to the bank you started from
tipo: analogia
livello: base
minuti: 30
luogo: raro:camini
concetti: sign change and parity of the multiplicity; multiplicity of a zero; zeros of a polynomial; sign table; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Multiplicity and change of sign”, and worked exercises A.01 and A.02
---
## The chimneys and the stream {#camini}

The Obelisci Osda are twelve pinnacles of soft rock, up to 21 m high, each protected by a cap of harder rock. Where the cap holds, the column stays standing; where it has fallen, the column has worn away and become a cone of debris. With the average temperature of this planet, the water that freezes in the cracks widens them every winter. Among the chimneys flows a winding stream, and a path marked by the researchers of the outpost meets it several times.

Graziella Ingrassia brings the class of {{colonia}} here for a precise reason. Ilde Vaccari, at the lesson on the harbour floor, understood the rule of multiplicity and finds it hard to remember: when does the graph cross the axis and when does it only touch it? Graziella proposes linking it to something that can be walked.

## The two banks {#sponde}

Along the path, which is walked in one direction only, the class notes at every step on which side of the stream it is: on the left bank, looking downstream, or on the right. Graziella asks them to give a sign to the two banks, plus to the left and minus to the right, and to imagine a number that measures the distance from the stream with that sign. Where the path touches the water the number is zero.

The analogy translates every part of the problem. The position along the path corresponds to the variable $x$; the number with its sign corresponds to the value of the polynomial $P(x)$; the bank corresponds to the sign of $P$; the points at which the path touches the water correspond to the zeros. Studying the sign of a polynomial means knowing, stretch by stretch, on which bank we are walking.

## The ford, the turn and the long ford {#zeri}

The path meets the stream in three ways. In the first, a ford of stones leads from one bank to the other: before it the path was on the left, after it is on the right. It is the simple zero, where the polynomial changes sign. In the second, the path goes down to the water, touches it, and climbs back on the same bank: the number reaches zero and becomes positive again. It is the double zero, where the polynomial vanishes without changing sign. In the third, the path enters the stream and goes up it for some metres, walking on the stones of the bed, before coming out on the opposite bank: there is a change of bank, as in the ford, while the path stays close to the water for a long time. It is the triple zero, where the polynomial changes sign and the graph, near the zero, flattens onto the axis.

## Crossing twice {#parita}

Ilde asks why the double one does not change bank. Graziella answers with the path: crossing the stream once leads to the other bank, crossing it twice brings you back to the one you started from. A double zero is like two fords at the same point: the factor $(x-a)$ appears twice, and each time its sign changes; two changes cancel each other out. A triple zero is like three fords: two cancel each other out and the third remains, and in the end the bank has changed.

The rule that Ilde was looking for is therefore a rule of parity. With odd multiplicity we change bank, with even multiplicity we return to the same one. To know from which bank we start, it is enough to look at any stretch: at the end of the path, very far away, the bank is decided by the leading term.

## A map to read {#mappa}

Graziella draws in her notebook a map for the polynomial $P(x)=(x+3)(x-1)^2(x-4)^3$. The path meets the stream at $-3$ with a simple ford, at 1 with a double touch, at 4 with a triple ford. The leading term is $x^6$, positive for large $|x|$: at the beginning of the path, far to the left, and at the end, far to the right, we walk on the plus bank. Ilde rebuilds the sequence from the right: beyond 4 the positive bank; the triple ford at 4 leads to the negative one; the double touch at 1 leaves us on the negative one; the simple ford at $-3$ brings us back to the positive one. The check with a value, $P(0)=3\cdot1\cdot(-64)=-192$, confirms the negative bank between $-3$ and 4.

The solution of $P(x)\le0$ is read on the map: all the stretches on the negative bank, plus the points at which the path touches the water: $[-3;4]$. The touch at 1 falls inside a stretch that is already negative and adds nothing.

## A second map {#seconda}

Before setting off again Graziella proposes a trickier path: $P(x)=-(x+2)^2(x-1)(x-5)$. The leading term is $-x^4$, negative, and so at the ends of the path we walk on the minus bank. Ilde proceeds from the right: beyond 5 the negative bank; the simple ford at 5 leads to the positive one; the simple ford at 1 brings back to the negative one; the double touch at $-2$ leaves us on the negative one. The polynomial is positive only between 1 and 5, and a value confirms: $P(3)=-25\cdot2\cdot(-2)=100$. Ilde notices that the sign of the leading coefficient turns the whole map upside down, and that the touch at $-2$ leaves us, once again, on the same bank.

## Where the analogy gives way {#limiti}

Ilde finds a first limit at once. A real path is unable to cross the stream twice at exactly the same point: the double zero is an idealisation, because a real path that goes down to the water and climbs back has a single lowest point, in place of two overlapping fords. The analogy explains the rule of the sign, and describes the shape badly: near a double zero the graph of a polynomial is tangent to the axis, like a parabola at its vertex, and near a triple zero it flattens in a precise way that the path only suggests.

The second limit concerns the values. The path says on which bank we are walking and is silent about the distance from the water; the sign table has the same limit, and for the height of the hump between two zeros other calculations are needed. Finally the path has a beginning and an end, while a polynomial is defined on the whole line: the banks at the beginning and at the end of the analogy correspond to the behaviour far away, which the leading term decides.

## What remains {#bilancio}

The sign of a polynomial along the line can be imagined as the bank on which someone walks who follows a path that meets a stream. A zero of odd multiplicity leads to the other bank, a zero of even multiplicity touches the water and leaves us on the same one: crossing twice brings us back to the starting point. The first and the last bank are decided by the leading term. The analogy explains the sign, and leaves to other tools the exact shape of the graph and the values. Before setting off again Ilde walks the path once more counting the fords aloud.

## Check questions {#controllo}

::: esercizio The map of a polynomial [base]
For $P(x)=(x+1)^2(x-2)$, indicate on which bank we walk in the stretches $x<-1$, $-1<x<2$ and $x>2$.
>>> soluzione
The leading term is $x^3$: to the right of 2 the positive bank. The simple ford at 2 leads to the negative one; the double touch at $-1$ leaves us on the negative one. Signs: negative for $x<-1$, negative between $-1$ and 2, positive for $x>2$.
:::

::: esercizio Three fords [base]
A polynomial has zeros $-2$, with multiplicity 3, and 5, with multiplicity 1, and a positive leading coefficient. On which bank is it for $x$ between $-2$ and 5?
>>> soluzione
Degree 4, positive at the ends. To the right of 5 positive; the ford at 5 leads to the negative: between $-2$ and 5 the polynomial is negative. The triple ford at $-2$ brings it back to the positive on the left.
:::

::: esercizio The touch that counts [base]
Solve $(x-3)^2(x+1)\le0$ and indicate the role of the double zero.
>>> soluzione
For $x\neq3$ the sign is that of $x+1$, negative or zero for $x\le-1$. At $x=3$ the polynomial is zero and satisfies the inequality: solution $(-\infty;-1]\cup\{3\}$. Here the double touch adds an isolated point.
:::

::: esercizio The negative coefficient [base]
For $P(x)=-(x-3)(x+1)^2$, indicate the sign in the stretches $x<-1$, $-1<x<3$ and $x>3$.
>>> soluzione
Degree 3, negative leading coefficient: to the right of 3 the sign is negative. The ford at 3 leads to the positive; the double touch at $-1$ leaves us on the positive. Signs: positive for $x<-1$, positive between $-1$ and 3, negative for $x>3$.
:::
