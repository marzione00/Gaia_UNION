---
id: m01
titolo: The codes of the radio room
sottotitolo: [sottotitolo] A field chapter in the colony’s radio room, where access codes, shifts and guard teams are assigned, to learn the product principle and tree diagrams, arrangements and permutations, with repetition too, combinations, with repetition too, and Pascal’s triangle found again by counting
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: product rule for counting; permutations of k objects; permutations; permutations with repetition; combinations; combinations with repetition; binomials and Pascal's triangle
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Conteggio di esiti e configurazioni”, with the sub-paragraph “Contare attraverso le scelte”, and “Ordine e ripetizione”, with the sub-paragraph “Il binomio ritrovato attraverso il conteggio”; unit “Combinatorics, probability and statistics” of the guided path
---
## [tit] The radio room {#sala}

At the centre of {{colonia}}, under the main hall, is the radio room: from here the messages leave for the mines on the sea floor, the outposts and the {{villaggio}}, and here arrive the alarms of the weather stations when a storm approaches from the sea. Leopoldo Cicognani, who runs the room and keeps the colony’s statistics, has to renew the access codes, organise the guard shifts and form the teams for stormy nights. Annunziata Varchi takes the class to follow the work, because each of his questions begins with the same words: in how many ways?

Ippolito Gualandi proposes listing all the possibilities. Annunziata answers that a list works for small cases and becomes impossible for large ones, and that combinatorics serves to count without listing. Before any formula, however, three questions have to be answered: what distinguishes two outcomes, whether the order matters and whether an object can be used again.

## [tit] Counting through choices {#prodotto}

The simplest code of the radio room is formed by a letter, A or B, followed by a digit between 1 and 3. Ippolito draws a tree: two branches start from the root, one for each letter, and from each letter three branches start, one for each digit. The leaves are six, A1, A2, A3, B1, B2, B3, and each code appears only once.

The tree shows the product principle. If a procedure requires a first choice among $m$ possibilities and, for each of them, a second choice among $n$ possibilities, the pairs of choices are $m\cdot n$. The principle extends to several successive choices: for three choices with $m$, $n$ and $p$ possibilities the outcomes are $m\cdot n\cdot p$. The decisive condition is that the number of possibilities at each step should stay the same, whatever the previous choices. If the digit 3 could be used only after the letter B, the branches would be $3+2=5$, and the product would stop holding.

When, instead, we choose between two groups of possibilities without common elements, the counts are added: if a message can leave from one of the 4 main aerials or from one of the 3 reserve ones, the available aerials are $4+3=7$. If the two groups have common elements, the sum counts the common elements twice, and they have to be subtracted once.

The access codes of the room are longer: three digits from 0 to 9. If the digits can be repeated, each position has 10 possibilities, and the codes are $10\cdot10\cdot10=10^3=1000$. If the digits must all be different, the second position has 9 possibilities and the third 8, and the codes become $10\cdot9\cdot8=720$: each choice reduces the following ones. Leopoldo adds a rule of the old system, which forbade zero as the first digit: with different digits the possibilities become $9\cdot9\cdot8=648$, because the first position excludes zero and the second lets it back in.

Sometimes it is best to count the opposite. Ippolito wants to know how many of the 1000 codes with repetition contain at least one zero. Counting them directly would require distinguishing the codes with one, two or three zeros; it is simpler to count those without zeros, $9\cdot9\cdot9=729$, and subtract them from the total: $1000-729=271$ codes contain at least one zero. Passing to the complement turns an “at least one” condition, which breaks up into many cases, into a “none” condition, which is counted with a single product.

## [tit] Arrangements and permutations {#disposizioni}

Annunziata gives a name to the cases met. A simple arrangement of $k$ elements chosen from $n$ distinct elements is an ordered sequence of $k$ different elements; their number is
$$D_{n,k}=n(n-1)(n-2)\cdots(n-k+1)=\frac{n!}{(n-k)!},$$
where the factorial $n!$ is the product of the integers from 1 to $n$, with the convention $0!=1$. The codes with three different digits are the arrangements $D_{10,3}=720$. If repetitions are allowed we speak of arrangements with repetition, and the number is $n^k$.

Ordering all the $n$ elements gives the permutations, $n!$ in number. The five guard teams of the room take over from one another during a stormy night, and the possible orders are $5!=120$. The factorial grows quickly: with ten teams the orders would be 3,628,800.

If some elements are indistinguishable, swapping them does not produce new outcomes. Ippolito counts the anagrams of the word ALLARME, the Italian for alarm: seven letters, with A and L repeated twice each. The permutations of the seven letters, treated as different, are $7!=5040$; but each anagram has been counted $2!$ times because of the swap of the two As and $2!$ times because of the swap of the two Ls. The distinct anagrams are therefore
$$\frac{7!}{2!\,2!}=\frac{5040}4=1260.$$
In general, with $n$ elements divided into groups of equal elements of multiplicities $n_1,\dots,n_r$, the count is $n!/(n_1!\cdots n_r!)$.

## [tit] Combinations {#combinazioni}

For stormy nights Leopoldo has to form a team of three people from the ten operators of the room. The team is a group, and the order in which the people are chosen does not matter. Arrangements count each group of three people $3!=6$ times, once for each possible order, and so the groups are
$$\binom{10}{3}=\frac{D_{10,3}}{3!}=\frac{720}6=120.$$
The symbol $\binom nk$, read “$n$ choose $k$”, indicates the number of simple combinations of $k$ elements chosen from $n$:
$$\binom nk=\frac{n!}{k!\,(n-k)!}.$$

Annunziata compares the two problems. If the three people had different tasks, one on the radio, one on the sensors and one on the generator, the outcomes would be 720, because two teams with the same people and the tasks swapped would be different. The purpose of the problem decides whether the order matters, and the same triple of people may be one outcome or six.

Ippolito notes a symmetry: choosing the three operators of the team is equivalent to choosing the seven who stay at rest, and indeed $\binom{10}3=\binom{10}7$. In general $\binom nk=\binom n{n-k}$.

## [tit] A check with the list {#elenco}

Annunziata asks the class to check the formulas on a case small enough to be listed. From four operators, Aldo, Benno, Carla and Delia, two people are chosen. The pairs without order are AB, AC, AD, BC, BD, CD: six, as $\binom42=4\cdot3/2=6$ predicts. The ordered pairs, with a first and a second shift, are twice as many, twelve, because each pair appears as AB and as BA, and indeed $D_{4,2}=4\cdot3=12$. The list confirms the formula and shows the reason for dividing by $2!$: each group of two people corresponds to two sequences. A check of this type, on a reduced case, almost always uncovers a badly chosen formula.

## [tit] With repetition and without order {#ripetizione}

The last problem of the morning concerns batteries. Leopoldo has to send three spare batteries, all the same, to the four stations of the coast, and a station may receive more than one or none. In how many ways can he distribute them? The order does not matter, because the batteries are the same, and repetitions are allowed, because a station may receive more than one.

Annunziata shows a trick. Each distribution is written with three stars, one per battery, and three bars that separate the four stations: the string ★★||★| means two batteries to the first station, none to the second, one to the third and none to the fourth. To each distribution there corresponds a single sequence of six symbols, and to each sequence a single distribution. It is therefore enough to choose which of the six places the stars occupy:
$$\binom63=20\ \text{distributions}.$$
In general, to choose $k$ objects from $n$ types with repetition and without order, we need $k$ stars and $n-1$ bars, and the possibilities are $\binom{n+k-1}k$.

## [tit] The triangle found again by counting {#tartaglia}

Before leaving, Annunziata connects counting with algebra. In the expansion of $(a+b)^n$ we choose from each of the $n$ factors either $a$ or $b$. The term $a^{n-k}b^k$ is obtained by choosing the $k$ factors from which to take $b$, and the ways are $\binom nk$:
$$(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k.$$
For $n=4$ the coefficients are 1, 4, 6, 4, 1, the fourth row of Pascal’s triangle, counting from zero. The rule that builds the triangle, each number equal to the sum of the two above it, has an explanation by counting: a group of $k$ elements chosen from $n$ either contains the last element, and then the other $k-1$ are chosen from the first $n-1$, or does not contain it, and then all the $k$ are chosen from the first $n-1$. So $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$.

Leopoldo finds an application in the radio room. The automatic messages of the stations are sequences of eight binary digits, and the possible messages are $2^8=256$. Those that contain exactly three digits equal to 1 are as many as the ways of choosing the three positions of the 1s, $\binom83=56$. Adding over all the possible numbers of 1s we find the total again: $1+8+28+56+70+56+28+8+1=256$, the sum of the eighth row of the triangle.

## What remains {#bilancio}

Counting without listing requires deciding what distinguishes two outcomes, whether the order matters and whether repetitions are allowed. The product principle multiplies the possibilities of successive choices, provided that their number does not depend on the previous choices; disjoint groups are added. Arrangements count ordered sequences, $n^k$ with repetition and $n!/(n-k)!$ without; permutations order all the elements, divided by the factorials of the multiplicities when there are equal elements; combinations count groups, $\binom nk$ without repetition and $\binom{n+k-1}k$ with repetition. Pascal’s triangle comes from counting the choices in the expansion of the binomial. Leopoldo hands out the new codes, each of three different digits, chosen from the 720 possible.

## Check questions {#controllo}

::: esercizio [blocco] Codes with one letter and two digits [base]
How many codes are formed with one letter out of five, followed by two digits from 0 to 9 that may be repeated? And if the two digits must be different?
>>> soluzione
With repetition: $5\cdot10\cdot10=500$. With different digits: $5\cdot10\cdot9=450$.
:::

::: esercizio [blocco] A team or three tasks [base]
From eight operators two people are chosen. How many pairs can be formed? And in how many ways can a day shift and a night shift be assigned to two different people?
>>> soluzione
Pairs without order: $\binom82=28$. Distinct shifts: $8\cdot7=56$, twice as many, because each pair gives two assignments.
:::

::: esercizio [blocco] Anagrams [base]
How many distinct anagrams does the word RADAR have?
>>> soluzione
Five letters, with R and A repeated twice: $5!/(2!\,2!)=120/4=30$.
:::
