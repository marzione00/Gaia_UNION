---
id: m03
titolo: The catalogue of the Vato observatory
sottotitolo: An advanced chapter on infinite sets, starting from the star catalogue of the first expedition; lists that reach every element, fractions lined up along diagonals, the number that the diagonal argument builds outside any list, the algebraic numbers that can be listed and the transcendental ones that are left out
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:osservatorio
concetti: countable sets; one-to-one correspondence; diagonal argument; algebraic and transcendental numbers; finite descriptions
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Mettere in fila tutte le frazioni”, with the sub-paragraph “Un numero che sfugge a qualunque elenco”, and “Quanti numeri possono essere radici di polinomi?”, and problem AV-P01.05
---
## A catalogue with a number for every star {#catalogo}

At the Observatorium Vato the first expedition measured the planet’s year, {{year|0}} Earth days, and its distance from the star, then left the dome when the colony {{colonia}} built its own observatory. In the archive, which Nazzareno Pagliarani has digitised, the expedition’s star catalogue remains: every star observed was given a number, 1, 2, 3 and so on, in the order in which it had been measured. The catalogue stops at a few thousand entries, but the rule could go on without end: to every new star, the next number.

Taoni asks whether a catalogue of this kind could contain, in principle, every direction of the sky, that is every point at which an observer can aim the telescope. Cesira Bellincioni answers that the question is deeper than it seems, and that to answer it infinite sets have to be compared with one another.

## Lists that reach everyone {#numerabili}

An infinite set is called countable if its elements can be arranged in a list that reaches them all, without repetitions: a first element, a second, a third, and so on. The list is infinite, but every element must appear after a finite number of steps. Giving such a list means building a one-to-one correspondence between the set and the natural numbers.

The natural numbers themselves are countable, with the obvious list. The integers, which extend in two directions, are countable too: it is enough to alternate, $0,\ 1,\ -1,\ 2,\ -2,\ 3,\ -3,\dots$, and every integer appears after a finite number of steps. Taoni observes a fact that seems strange to her: the integers “are twice as many” as the natural numbers, and yet they can be put in correspondence with them. Cesira confirms that for infinite sets the part can correspond to the whole, and that precisely this property distinguishes them from finite ones.

## Fractions in a line {#frazioni}

With positive fractions the problem seems harder. Between any two fractions there is always another, for example their mean, and so between two fractions there are infinitely many: there is no “next fraction”. A list in order of size is impossible.

The idea is to give up the order of size. The fractions are arranged in an infinite table, with the numerator $p$ along the columns and the denominator $q$ along the rows. Reading the whole first row does not work, because we would never reach the second. Instead we follow the diagonals, those on which $p+q$ is 2, then 3, then 4, and so on. Each diagonal contains a finite number of squares, and is used up in a finite number of steps; the fraction $p/q$ is reached when we arrive at the diagonal $p+q$. Fractions that are not in lowest terms, such as $2/4$, are skipped, because they repeat a number already met. The list begins like this:
$$1,\ \tfrac12,\ 2,\ \tfrac13,\ 3,\ \tfrac14,\ \tfrac23,\ \tfrac32,\ 4,\ \dots$$
By interleaving each fraction with its opposite and putting zero at the beginning we list all the rational numbers.

Cesira stresses the lesson. The density of the rational numbers, that is the possibility of always finding one between two others, and their countability are different properties, and they coexist. The same diagonal procedure lists a union of infinitely many lists, provided that each list is given: the lists are placed one under the other, like the rows of a table, and read along the diagonals.

## The words of the archive {#parole}

Nazzareno brings an example from the archive. Every document has a code written with letters and digits, of any length. The codes form a countable set: first we list those of length 1, which are finite in number, then those of length 2, then those of length 3, each group in alphabetical order. Every code has a finite length, and is reached when we arrive at its group. The same holds for all the finite texts that can be written with a finite alphabet: sentences, proofs, programs.

## A number that escapes every list {#diagonale}

Taoni returns to her question: can the directions of the sky be listed too? To simplify, Cesira reduces it to the real numbers between 0 and 1, which correspond to the points of a segment. Suppose that someone proposes a list $r_1, r_2, r_3, \dots$ of all these numbers, each written with its infinitely many decimal digits. To prevent the same number from having two expansions, such as $0.5000\dots$ and $0.4999\dots$, we always choose the one that does not end with infinitely many 9s.

We build a new number $s=0{,}c_1c_2c_3\dots$ digit by digit, looking at the diagonal of the list: the digit $c_n$ is 2 if the digit in position $n$ of the number $r_n$ is 1, and it is 1 in all other cases. The number $s$ lies between 0 and 1, has only the digits 1 and 2 and therefore a unique decimal expansion. For every $n$, the digit in position $n$ of $s$ is different from that of $r_n$, so $s$ is different from $r_n$. The number $s$ is different from the first number of the list, from the second, from the thousandth, from all of them: it is missing from the list.

The argument, due to Georg Cantor, builds a number that is absent from any list proposed, without looking for where the list was badly made. It follows that the interval between 0 and 1 has no complete list, and therefore neither has the real line. The line contains an infinity larger than that of the natural numbers.

Taoni draws from it the answer for the sky: the directions in which the telescope can be aimed correspond to the points of a surface, which contains at least as many points as a segment, and no numbered catalogue can contain them all. A catalogue of stars is countable, indeed finite; the continuous sky in which the stars lie is an uncountable set.

## Rational and irrational {#irrazionali}

Cesira forestalls a misunderstanding. The diagonal argument does not say that there is a last rational number beyond which the irrational ones begin, nor that the line is divided into a countable zone and a separate one: rational and irrational numbers are mixed in every interval, however small. The argument compares the sizes of sets through correspondences. If the irrational numbers too were countable, joining their list to that of the rational numbers, with elements of the one and of the other alternating, we would obtain a list of the real numbers, which does not exist. The irrational numbers are therefore uncountable, and in this sense they are “many more” than the rational ones.

## The numbers that solve an equation {#algebrici}

A number is called algebraic if it is a root of a non-zero polynomial with integer coefficients. All rational numbers are algebraic, because $p/q$ is a root of $qx-p$. So are $\sqrt2$, a root of $x^2-2$, and the cube root of 2, a root of $x^3-2$. The numbers that are not a root of any polynomial of this type are called transcendental.

The algebraic numbers are countable. For every integer $H\ge1$ we consider the polynomials of degree at most $H$ with integer coefficients between $-H$ and $H$: they are finite in number, because we choose at most $H+1$ coefficients from a finite set. Visiting the layers $H=1$, $H=2$, $H=3$ and so on, we reach every polynomial with integer coefficients. Every non-zero polynomial of degree $d$ has at most $d$ roots. Listing the real roots of the polynomials, layer after layer, and skipping repetitions, we obtain a list of all the real algebraic numbers. To build the list it is enough to know that the roots of every polynomial are finite in number, without knowing a formula that gives them.

The consequence is surprising. The real numbers are uncountable, the algebraic ones are countable, so transcendental numbers exist, and indeed the transcendental numbers are uncountable. The argument proves that they exist without pointing to a single one of them. Two famous examples are $e$, the base of natural logarithms, and $\pi$; proving that they are transcendental requires much deeper arguments, which are assumed here.

## What a finite description can name {#descrizioni}

Nazzareno connects the two parts of the chapter. Finite descriptions, written with a finite alphabet in a fixed language, are countable, like the codes of the archive. Every description that identifies a real number without ambiguity names at most one of them. The real numbers that have a name in that language therefore form a countable set, and almost all the real numbers, in the sense of correspondences, are left without a name.

Cesira adds two warnings. The first: the argument does not give an actual list of the valid descriptions, nor a method for deciding which sentences really define a number. The second: having a short description and being algebraic are different things. The number $\pi$ has very short descriptions and is transcendental. The general boundary holds for the set, and for a single number a case-by-case study is needed.

## What remains {#bilancio}

A set is countable when there is a list that reaches every element in a finite number of steps, that is a one-to-one correspondence with the natural numbers. The integers, the rational numbers, finite words and algebraic numbers are countable, and visits along diagonals make it possible to list infinite tables. The diagonal argument builds, for any list of real numbers, a number that is missing from it: the real numbers, and the irrational ones, are uncountable. It follows that there are transcendental numbers and numbers that no finite description in a fixed language can name. The expedition’s catalogue can grow without end, and the directions of the sky will still be more numerous than its entries.

## Check questions {#controllo}

::: esercizio The fractions of the fifth diagonal [avanzato]
Write the fractions in lowest terms with $p+q=6$ and say in which position of the list the first of them appears, counting from 1.
>>> soluzione
With $p+q=6$: $\tfrac15$, $\tfrac24$, $\tfrac33$, $\tfrac42$, $\tfrac51$; those in lowest terms are $\tfrac15$ and $5$. The previous diagonals give 1, then $\tfrac12$ and 2, then $\tfrac13$ and 3, then $\tfrac14$, $\tfrac23$, $\tfrac32$, 4: nine fractions. The first of the diagonal $p+q=6$ is the tenth.
:::

::: esercizio Sequences of 0 and 1 [avanzato]
Prove that the infinite sequences of digits 0 and 1 are uncountable, while the finite words on the same alphabet are countable.
>>> soluzione
Given a list $s^{(1)}, s^{(2)},\dots$ of sequences, the sequence $t_n=1-s^{(n)}_n$ differs from sequence number $n$ in position $n$ and is missing from the list. The finite words are listed by length, because each group of fixed length is finite.
:::

::: esercizio A layer of polynomials [avanzato]
How many polynomials of degree at most 1 with integer coefficients between $-1$ and $1$ are there, excluding the zero one? Which real numbers are their roots?
>>> soluzione
The polynomials $ax+b$ with $a,b\in\{-1;0;1\}$ are 9, or 8 excluding the zero one. The roots exist when $a\neq0$: the polynomials $\pm x$, $\pm(x+1)$, $\pm(x-1)$ give the roots 0, $-1$ and 1.
:::
