---
id: m14
titolo: Six limits at the Capa station
sottotitolo: Beside an automatic weather station, six points where the tools of discrete reasoning stop; the exhaustive check that explodes, induction that proves without discovering, the order of magnitude that hides constants, formal series that are silent about values, proofs of existence without examples and invariants that do not guarantee
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:stazione
concetti: exhaustive check on a finite domain; principle of induction; binary search and order of the cost; formal series; algebraic and transcendental numbers; invariant; necessary condition and sufficient condition
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Dalla logica a un circuito che somma”, “Trovare un numero con poche domande”, “Una serie formale conserva tutti i conteggi”, “Un’impossibilità che si legge attraverso un invariante” and “Quanti numeri possono essere radici di polinomi?”; the data of the station are invented
---
## The station and its program {#stazione}

The Statio tempestatum Capa works on its own: it records temperature, pressure and wind, and once a month the technicians of the colony {{colonia}} come to check it. Here the mean temperature at the surface is {{Tc|0}} °C, and the dense air, with a strong greenhouse effect, keeps it about fifty degrees above the one the planet would have without an atmosphere. Nazzareno Pagliarani has come to update the program that decides when the station transmits, when it protects itself from storms and when it reduces consumption. The program has to work in every situation, and Nazzareno would like to prove it. Cesira Bellincioni takes the class along: it is an opportunity to see where the tools of the path are no longer enough.

## First limit: too many cases {#esaustivo}

The behaviour of the program depends on forty signals, each on or off: wind above a threshold, battery charged, aerial free, and so on. The combinations are $2^{40}$, about $1.1\cdot10^{12}$. With one check per microsecond, a million a second, about thirteen days would be needed to try them all. With sixty-four signals the combinations would rise to $2^{64}$, and at the same rate almost six hundred thousand years would be needed.

The exhaustive check is still a proof when it can be done, and the truth table of a full adder is the example of it. But the number of cases doubles with every signal added, and beyond a few dozen signals the check becomes impossible in practice. For large programs arguments are needed that hold for many cases together, like the induction on the number of digits used for adders.

## Second limit: induction proves without discovering {#scoprire}

Nazzareno wants to know how many status messages the station accumulates in $n$ days without transmitting, and he has a recurrence. To prove an explicit formula by induction, however, the formula must already be known. Induction checks a conjecture and is silent about its origin. For the sum of the odd numbers the formula $n^2$ came from the pebbles; for the towers of Hanoi from a substitution that turned the recurrence into a simpler one. Without an idea of the answer, the principle of induction cannot be used.

Taoni notes a second constraint. Induction works on the natural numbers, where every number has a successor and every chain going backwards arrives at the first case. On the real numbers, where there is no “next number”, the principle does not apply in the same form. A property of the temperature that is true at $20$ °C and carried over “to the next degree” would leave out all the temperatures in between.

## Third limit: the hidden constants {#costanti}

The program looks for the measurements of one day in an ordered archive, and Nazzareno compares two procedures. The first examines the measurements one by one, at a cost proportional to $N$, the number of measurements. The second halves at each step, at a cost proportional to $\log_2N$, but each step is slow because it has to read from the station’s slow memory: about a thousand times slower than a step of the first.

The comparison “$\log N$ beats $N$” concerns large values of $N$. With the real costs, the second procedure costs $1000\,\log_2N$ and the first $N$, and the first is cheaper as long as $N$ stays below about 13,700. The station keeps a few thousand measurements: here the “worse” procedure wins. Cesira recalls that saying that a cost is of the order of $\log N$ means that, for large enough $N$, it lies below a constant times $\log N$; the notation neglects the constants, and the constant may decide.

## Fourth limit: formal series are silent about values {#serie}

In the count of the frames of the greenhouses of Rilo the formal series $C(z)=1+z+2z^2+5z^3+14z^4+\dots$ preserved all the Catalan numbers and satisfied $C(z)=1+z\,C(z)^2$. Taoni asks what the value of the series is for $z=1$. The formal series is silent about this, because in it $z$ is a symbol and every coefficient is calculated with finite sums. If a number is substituted, a new question arises, that of convergence, which belongs to calculus. For $z=1$ the terms $1+1+2+5+14+\dots$ grow without limit, and the sum does not exist.

Cesira shows an extreme case. The series $1+1!\,z+2!\,z^2+3!\,z^3+\dots$ is a perfectly well-defined formal series, with coefficients $n!$. For any number $z$ other than zero, even a very small one, the terms end up growing without limit: with $z=0.01$ they decrease up to the hundredth term and then start growing again. As an object for counting the series works; as a number it has no value.

## Fifth limit: existence without an example {#esistenza}

Cantor’s argument proves that the transcendental numbers are uncountable, and therefore exist, without pointing to a single one of them. The same happens with the argument about finite descriptions: almost all the real numbers are left without a name in a fixed language, and nobody can exhibit one, because exhibiting it would mean giving it a name. Taoni finds this dizzying. Cesira presents it as a precise limit: a counting argument establishes that something exists, and leaves open how to find it. To prove that $e$ or $\pi$ are transcendental much deeper arguments were needed, specific to those numbers.

## Sixth limit: the invariant does not guarantee {#invariante}

The station’s program passes from one state to another with fixed rules, and Nazzareno would like to know whether from an emergency state it is always possible to return to the normal state. He finds an invariant: the sum of some counters stays even at every transition. The normal state has an even sum, like the emergency one. The invariant leaves the return possible without guaranteeing it: a necessary condition that is respected says only that the obstacle, if there is one, is another. As with the strip of squares with balanced colours and two isolated squares, other obstacles may exist. To prove that the return is possible an explicit sequence of transitions is needed; to prove that it is impossible an invariant that rules it out is needed. Finding one or the other may require much inventiveness.

## What remains {#bilancio}

The exhaustive check is a proof, but the number of cases doubles with every signal. Induction proves a formula already guessed and works on the natural numbers. The order of magnitude of the cost holds for large problems and hides constants which, in small problems, decide. Formal series preserve counts and are silent about numerical values. Counting arguments prove existence without supplying examples. An invariant gives necessary conditions, and sufficiency requires a construction. Nazzareno leaves the one-by-one search in the station’s program, and writes the reason beside it.

## Check questions {#controllo}

::: esercizio Where the costs cross [avanzato]
One procedure costs $50\,\log_2N$, another $N$. For which values of $N$ is the second better? Try with $N=256$ and $N=512$.
>>> soluzione
For $N=256$: $50\cdot8=400$ against 256, the second is better. For $N=512$: $50\cdot9=450$ against 512, the first is better. The crossing point is a little below 440.
:::

::: esercizio Fifty signals [avanzato]
How long does it take to check all the combinations of fifty signals, at a billion checks per second?
>>> soluzione
$2^{50}\approx1.13\cdot10^{15}$ combinations, that is about $1.13\cdot10^6$ seconds: about thirteen days.
:::

::: esercizio A series that only just converges [avanzato]
The Catalan numbers grow almost like $4^n$. What does this suggest about the numerical sum of $C(z)$ for $z=0.2$ and for $z=0.3$?
>>> soluzione
The terms $C_nz^n$ behave almost like $(4z)^n$: for $z=0.2$ like $0.8^n$, which decreases fast enough for the sum to exist; for $z=0.3$ like $1.2^n$, which grows, and the sum does not exist. The formal series is the same in both cases.
:::
