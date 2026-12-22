---
id: m15
titolo: The molecules of the Tonsa spring
sottotitolo: At the edges of a hot spring, the RNA molecules of the micro-organisms fold by forming base pairs that do not cross; the foldings counted as strings of parentheses, the Catalan numbers and those of Motzkin, the chemical constraints that reduce the count and the more stable pairs that prevail where the water is hotter
tipo: ponte
livello: applica
minuti: 35
luogo: raro:sorgente
concetti: Catalan numbers; one-to-one correspondence; recursive definition; Dyck paths and the reflection principle; formal series
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraph “Parentesi, cammini e alberi: i numeri di Catalan”; for the combinatorics of the secondary structures of RNA, the works of Michael Waterman from 1978 onwards; for the relation between G–C pairs and growth temperature, the studies on the ribosomal RNA of prokaryotes, among them Galtier and Lobry (1997)
---
## Rings of colour {#anelli}

The Scaturigo Tonsa is a pool of hot water about thirty metres wide, in a basin of mineral deposits. The planet’s dense air raises the boiling point of water well above a hundred degrees, and at the centre of the pool the water is close to boiling; towards the edge it cools, down to the temperature of the air. Along this path of temperatures, different mats of micro-organisms form rings of colour, each inhabited by organisms suited to one range of temperature. The centre, too hot for any organism that uses light, stays blue.

Adelmo Sabbatini takes samples from the rings for the outpost of the colony {{colonia}}. He wants to understand how the molecules of these organisms resist heat. Among the molecules he studies are the RNAs, chains of bases that fold back on themselves, and Taoni asks him in how many ways a chain can fold.

## A chain that folds {#catena}

An RNA is a chain of bases of four types, indicated by A, U, G and C. The chain is flexible, and some bases far apart along the chain may pair up, joined by weak bonds: A with U, G with C and, less stably, G with U. The set of the pairs that form is called the secondary structure of the molecule, and on it depends to a great extent the shape that the molecule takes.

Adelmo draws the chain as a row of points numbered from left to right, and each pair as an arc joining two points. In the most common structures the arcs stay separate or one inside the other, without crossings. If base 2 is paired with base 9, no base between 2 and 9 pairs with a base outside that stretch. Structures with crossed arcs exist, and biologists call them pseudoknots, but they are rarer and are treated separately.

## Arcs and parentheses {#parentesi}

Cesira Bellincioni recognises the structure at once. To every base paired with a base further to the right we associate an open parenthesis, to every base paired with one further to the left a closed one. Since the arcs do not cross, the string obtained is a correct string of parentheses, and conversely every correct string describes a structure with arcs that do not cross. It is a one-to-one correspondence, the same that linked parentheses to Dyck paths.

In a first simplified model every base is paired, and any pair is allowed. A chain of $2n$ bases then has as many structures as there are correct strings of $n$ pairs, that is the Catalan number $C_n$: with six bases the structures are $C_3=5$, with twenty bases $C_{10}=16{,}796$.

In real molecules many bases stay free. Taoni proposes indicating them with a dot: a structure becomes a string of parentheses and dots, with the parentheses correct. To count them we look at the first base. If it is free, the rest of the chain is any structure with one base fewer. If it is paired with base $k+2$, the chain divides into two stretches, the one inside the arc, of $k$ bases, and the one that follows, and each is a structure on its own. Indicating with $M_n$ the number of structures of a chain of $n$ bases, with $M_0=M_1=1$, we obtain
$$M_{n+1}=M_n+\sum_{k=0}^{n-1}M_k\,M_{n-1-k}.$$
The values are 1, 1, 2, 4, 9, 21, 51, 127, 323: they are the Motzkin numbers. With six bases the structures rise from 5 to 51.

## The same decomposition as the frames {#scomposizione}

Cesira points out that the recurrence has the same form as that of the frames of the greenhouses of Rilo, with one more term for the free base. The decomposition into an inner stretch and a stretch that follows is that of the string $(A)\,B$. Nazzareno Pagliarani adds that precisely this decomposition makes it possible to predict, with a computer, which structure a molecule will take. Among all the structures the one with the lowest energy is sought, and the calculation is organised like the recurrence: the best structure of a stretch is built from the best structures of the smaller stretches. Without crossed arcs the calculation requires a time that grows like a power of the number of bases; with pseudoknots the problem becomes much harder. The combinatorial study of these structures was begun at the end of the 1970s by Michael Waterman and his collaborators.

## What the count leaves out {#chimica}

The count of the Motzkin numbers admits structures that are impossible for chemistry. A base is incapable of pairing with its immediate neighbour, because the chain does not bend so tightly, and each arc must enclose a loop of at least three free bases. With this constraint a chain of six bases has only four structures, including the one without pairs: the first base with the fifth, the first with the sixth, the second with the sixth. For ten bases the structures fall from 2188 to 65. The pairing rules, A with U and G with C, reduce the number further, and depend on the sequence of the molecule.

Taoni notes that the combinatorial model gives an upper bound, valid for every sequence: no molecule of six bases can have more than 51 structures. The chemical rules select, among those, the structures possible for a particular sequence.

## Heat and the stronger pairs {#caldo}

Adelmo returns to his question. A G–C pair is held together by three hydrogen bonds, an A–U pair by two, and the regions where many G–C pairs follow one another are more stable. In the ribosomal RNAs of prokaryotes, comparative studies have found that the proportion of G and C in the paired regions grows with the organism’s optimal growth temperature. The composition of the whole genome, instead, lacks this relation: it is in the parts that fold that heat selects stronger pairs. Adelmo wants to check whether the micro-organisms of the inner rings of the spring follow the same rule.

## What remains {#bilancio}

The secondary structures of RNA without crossed arcs correspond to strings of parentheses and dots. With every base paired they are counted by the Catalan numbers, with free bases by the Motzkin numbers, and the recurrence comes from the same decomposition into an inner stretch and a following one. The same decomposition makes it possible to look for the most stable structure with an efficient calculation. The chemical constraints reduce the count, which remains an upper bound valid for every sequence. Adelmo labels the samples with the temperature of the ring they come from.

## Check questions {#controllo}

::: esercizio Eight paired bases [medio]
How many structures with all the bases paired and arcs that do not cross does a chain of eight bases have? Write two of them with parentheses.
>>> soluzione
$C_4=14$. For example $(((())))$ and $()()()()$.
:::

::: esercizio The Motzkin number for seven bases [medio]
Work out $M_7$ with the recurrence, knowing that $M_0,\dots,M_6$ are 1, 1, 2, 4, 9, 21, 51.
>>> soluzione
$M_7=M_6+(M_0M_5+M_1M_4+M_2M_3+M_3M_2+M_4M_1+M_5M_0)=51+(21+9+8+8+9+21)=51+76=127$.
:::

::: esercizio Crossed arcs [medio]
In a chain of four bases, the pairs 1–3 and 2–4 form arcs that cross. Why does this structure not correspond to a correct string of parentheses?
>>> soluzione
The string “open, open, close, close”, that is $(())$, pairs the closing in 3 with the last parenthesis still open, the one in 2, and describes the pairs 2–3 and 1–4. In a string of parentheses every closing is paired with the last free opening, and two crossed arcs violate precisely this rule.
:::
