---
id: m11
titolo: An infinite hotel at the Maris outpost
sottotitolo: A dialogue among the lava samples of an outpost, about a hotel with infinitely many rooms; guests who arrive one at a time, infinitely many, in infinitely many parties, then a party that no arrangement manages to accommodate, with the most common objections to the diagonal argument and the question of how many numbers can be named
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: countable sets; one-to-one correspondence; diagonal argument; finite descriptions; algebraic and transcendental numbers
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Mettere in fila tutte le frazioni”, with the sub-paragraph “Un numero che sfugge a qualunque elenco”, and “Quanti numeri possono essere radici di polinomi?”; the dialogue is invented
---
## The scene {#scena}

At the Excubitorium Maris, less than two kilometres from the colony {{colonia}}, eleven researchers study the age of the lavas of the plateau. Every rock sample is given a label with a code of letters and digits, and ends up in a drawer of a large metal filing cabinet. Nazzareno Pagliarani has come to update the program that manages the archive; Cesira Bellincioni and Taoni have come with him, and Elvira Montanaro has called in to collect a sample for the mine. While they wait for the program to update, Taoni looks at the rows of drawers and asks what would happen if they were infinite.

## The dialogue {#dialogo}

**Taoni.** If the archive had infinitely many drawers, all full, and a new sample arrived, it would be left out.

**Cesira.** It would fit. Imagine that the drawers are numbered 1, 2, 3 and so on, without end, like the rooms of an infinite hotel that is fully occupied. A new guest arrives. The manager asks every guest to move from room $n$ to room $n+1$.

**Elvira.** Then the guest in room 1 goes to 2, the one in 2 to 3... and nobody is left without a room, because every number has a successor.

**Taoni.** And room 1 is left free for the newcomer. With a finite hotel it would be impossible: the last guest would have nowhere to go.

**Cesira.** Precisely. An infinite set can be put in correspondence with a part of itself: the natural numbers from 2 onwards with all the natural numbers. For a finite set it is impossible.

**Nazzareno.** And if infinitely many new guests arrived, one for each natural number?

**Taoni.** I move every guest from room $n$ to room $2n$. The old guests occupy the even rooms, and the odd ones are left free: there are infinitely many, one for each newcomer.

**Elvira.** Then the hotel has room for everything. Let infinitely many parties arrive, each with infinitely many guests.

**Cesira.** They too can be accommodated, provided that every party has its own list. Guest $q$ of party $p$ is put in the square $(p,q)$ of an infinite table, and the rooms are assigned by going through the table along the diagonals, as is done with fractions. Every diagonal has a finite number of squares, and every guest receives a room after a finite number of steps.

**Taoni.** So any party gets in, sooner or later.

**Cesira.** Here comes the difficult party. A coach arrives with one guest for each real number between 0 and 1. Each wears their own number on their shirt, written with infinitely many decimal digits. The manager tries to give every guest a room.

**Nazzareno.** An arrangement is a list: the guest in room 1, the one in room 2, and so on.

**Cesira.** And whatever list the manager prepares, a guest can be built who is missing from it. We look at the first digit of the number of the guest in room 1, at the second digit of the one in room 2, at the third of room 3, always along the diagonal. We build a new number, which has 2 where the digit of the diagonal is 1, and 1 in all other cases.

**Taoni.** The new number is different from the one in room 1 at the first digit, from the one in room 2 at the second, and so on. That guest has been left on the coach.

**Elvira.** Then the manager puts them in room 1 and moves all the others by one room, as before.

**Cesira.** It is the most natural objection. Once this is done, the manager has a new list, and the diagonal of the new list builds another guest who is missing from it. The argument leaves the single lists alone and shows that every list forgets someone. This is why no arrangement works.

**Nazzareno.** Why precisely the digits 1 and 2? I would have taken the digit of the diagonal plus one.

**Cesira.** Because some numbers have two decimal expansions: $0.5000\dots$ and $0.4999\dots$ are the same number. If the number built ended with infinitely many 9s, or with infinitely many 0s, it could coincide with a number of the list written in the other way, even though it has different digits. With only the digits 1 and 2 the expansion is unique, and different digits mean different numbers.

**Taoni.** So there are more real numbers than rooms. But between two fractions there are always infinitely many others, and the fractions all fitted in. What do the real numbers have that they lack?

**Cesira.** Density is irrelevant, because fractions are dense too. What counts is the possibility of a list. Fractions are written with two integers, that is with a finite quantity of information, and finite writings can be put in a line. A real number in general requires infinitely many digits, and the infinite sequences of digits are too many for any list.

**Nazzareno.** The labels of the samples are finite writings. So the archive, even an infinite one, is countable.

**Elvira.** And the numbers we really use? $\sqrt2$, $\pi$, the age of this lava in years? They all have a name.

**Cesira.** Every name is a finite writing, in a fixed language, and finite writings are countable. The numbers that have a name therefore form a countable set. All the others, the great majority, are left without an individual name in that language, for ever. The same holds for the algebraic numbers, roots of polynomials with integer coefficients: they can be listed, so there are numbers that are not roots of any polynomial of this type.

**Taoni.** And the true age of this lava? It is a real number, but we write it with a few digits and an error.

**Nazzareno.** The sample will go into the drawer with an age written in finitely many digits, and it is right that way: a measurement always gives an interval, and the infinitely many digits stay out of the drawer.

**Cesira.** And an interval, however small, already contains more numbers than the hotel has rooms.

## What remains {#bilancio}

An infinite set may correspond to a part of itself: a full infinite hotel takes in one newcomer, infinitely many newcomers, countably many infinite parties, by moving the guests with precise rules and reading tables along diagonals. The diagonal argument builds, for every list of real numbers, a number that is missing from it, and adding it to the list produces a new list with a new missing number. The choice of the digits avoids the ambiguity of double expansions. What is written with a finite quantity of symbols is countable; the real numbers are not, and most of them are left without a name.

## Check questions {#controllo}

::: esercizio Three new guests [avanzato]
The infinite hotel is full and three new guests arrive. Write a rule that moves the guests and frees three rooms.
>>> soluzione
The guest in room $n$ goes to room $n+3$. Rooms 1, 2 and 3 are left free, and every guest still has a room.
:::

::: esercizio The diagonal of a list [avanzato]
A list begins with $0.1234\dots$, $0.1111\dots$, $0.5151\dots$, $0.9991\dots$. Write the first four digits of the number built with Cesira’s rule.
>>> soluzione
The digits of the diagonal are 1, 1, 5, 1. The rule gives 2, 2, 1, 2: the number begins with $0.2212$.
:::

::: esercizio The parties of fractions [avanzato]
Explain why the set of the pairs $(p,q)$ of positive natural numbers is countable, and in which position of the list by diagonals the pair $(2,3)$ appears, counting the pairs with $p+q=2,3,4,\dots$ in order of increasing $p$.
>>> soluzione
Each diagonal $p+q=s$ contains $s-1$ pairs, a finite number. Before diagonal 5 there are $1+2+3=6$ pairs; on diagonal 5 the pairs are $(1,4)$, $(2,3)$, $(3,2)$, $(4,1)$. The pair $(2,3)$ is the eighth.
:::
