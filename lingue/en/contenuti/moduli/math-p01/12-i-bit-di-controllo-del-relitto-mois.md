---
id: m12
titolo: The check bits of the Mois wreck
sottotitolo: In the memory of a crashed shuttle, eight status rows from the sensors of the braking engines, each with a parity bit, and a check row for the columns; parity as an invariant, the single error found and corrected, the double error that row parity does not see and the physical consistency that unmasks it
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: Boolean algebra; invariant; necessary condition and sufficient condition; exhaustive check on a finite domain
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Dalla logica a un circuito che somma” and “Un’impossibilità che si legge attraverso un invariante”; the register and its values are invented
---
## The shuttle’s memory {#memoria}

The Naufragium Mois is a shuttle that crashed six years ago while it was descending towards the colony {{colonia}}, because of a failure of the braking engines. The planet’s dense air slowed its fall, and the hull reached the ground broken in two but with its parts whole. Taking it back into orbit would cost too much: to do so the planet’s escape velocity would have to be exceeded, about fourteen and a half kilometres per second. The flight memory, however, has been recovered. Nazzareno Pagliarani has extracted from it a block of data from the last seconds of the descent, and brings it to class because six years of salt air have damaged some bits.

Each row of the block describes the state of seven sensors of the braking engines at one instant: 1 if the sensor reports a working engine, 0 if it reports a failure. In the eighth place there is a parity bit, chosen so that every row contains an even number of 1s. At the end of the block there is a check row: its bit in each column is chosen so that every column too contains an even number of 1s.

## The data {#dati}

The rows read from the memory are these:

| row | sensors 1–7 | parity | number of 1s |
|---|---|---|---|
| 1 | 1111111 | 1 | 8 |
| 2 | 1111111 | 1 | 8 |
| 3 | 1111110 | 0 | 6 |
| 4 | 1110010 | 1 | 5 |
| 5 | 1101010 | 0 | 4 |
| 6 | 0101001 | 1 | 4 |
| 7 | 0101000 | 0 | 2 |
| 8 | 0100000 | 1 | 2 |
| check | 0001110 | 1 | 4 |

## Parity as an invariant {#parita}

Cesira Bellincioni recalls that the parity of a row is the exclusive disjunction of all its bits: $b_1\oplus b_2\oplus\dots\oplus b_8$ is 0 when the bits equal to 1 are even in number, and 1 when they are odd in number. When it was written each row was completed so that the total parity was 0. As long as no bit changes, the parity stays 0: it is an invariant of the transmission. A bit that changes, from 0 to 1 or from 1 to 0, changes the parity, because it adds or removes a 1.

Taoni counts the 1s of each row. Rows 1, 2, 3, 5, 6, 7 and 8 have an even number of them; row 4 has five, an odd number. Row 4 certainly contains an error. Of the others we can say only that, if they contain errors, they contain an even number of them: correct parity is a necessary condition for a row to be intact, and on its own it is not sufficient.

## Finding the wrong bit {#correggere}

Row parity signals a changed bit in row 4 and is silent about which one it is. To find it the check row is needed. Taoni adds up, column by column, the bits of the eight rows and of the check row, and looks at whether each column has an even number of 1s. Columns 1, 4 and 7 turn out odd; the others are even.

Column 4 crosses row 4 at a single bit, which in the memory is 0. That is the changed bit: inverting it, row 4 becomes $1111010$ with parity 1, six 1s in all, and column 4 becomes even again. A single error, with one check by rows and one by columns, is found and corrected. Nazzareno explains that the same idea, refined, lies in the codes that correct errors in computer memories and in transmissions from probes.

## Two columns without a row {#doppio}

Columns 1 and 7 are left, odd, without an odd row that crosses them. Cesira asks what may have produced them. A single changed bit would make its row odd too. Two bits changed in the same row, one in column 1 and one in column 7, instead leave the row even and make the two columns odd. Parity reveals that something went wrong and leaves open the question of the row.

Taoni looks for another clue, in the data themselves. In a descent of a few seconds a broken engine stays broken, because nobody repairs it, and its sensor goes on reporting 0. Along each column, therefore, once a 0 has appeared a 1 should not appear again. Taoni goes through the columns. In column 7 a 0 appears at row 3, and row 6 has a 1 again. In column 1 all the rows have 1 up to the fifth, row 6 has 0, then rows 7 and 8 have 0: the transition is consistent. But row 6 is the only one in which a broken sensor starts working again.

Inverting the bits of columns 1 and 7 in row 6 we obtain $1101000$ with parity 1: the row stays even, columns 1 and 7 become even again, and sensor 7 stays broken from row 3 onwards. In column 1 the 0 then appears at row 7, and sensor 1 stays broken until the end. Taoni notes that the correction rests on a physical hypothesis, the monotonicity of the failures, and on that alone: parity on its own would not have allowed it to be chosen.

## The descent reconstructed {#discesa}

With the two corrections the block tells a consistent story. At the beginning the seven sensors report working engines. Sensor 7 reports a failure from the third row, 5 from the fourth, 3 from the fifth, 6 from the sixth, 1 from the seventh and 4 from the eighth: in the last row, $0100000$, only sensor 2 works. The braking engines went off one after the other, as the inquiry had established, and the dense air slowed the fall enough to leave the hull recognisable.

## What remains {#bilancio}

A parity bit makes the number of 1s of each row even, and the parity, that is the exclusive disjunction of all the bits, is an invariant as long as no bit changes. A row with odd parity certainly contains an error; a row with even parity may contain an even number of them, because correct parity is necessary and not sufficient. One check by rows and one by columns locate and correct a single error. A double error in the same row reveals itself only in the columns, and to correct it extra information about the data is needed, such as the monotonicity of the failures.

## Check questions {#controllo}

::: esercizio The parity bit [medio]
Which parity bit must be added to the seven bits $1011001$? And to $0000000$?
>>> soluzione
$1011001$ has four 1s: parity 0. $0000000$ has zero of them: parity 0.
:::

::: esercizio Three changed bits [medio]
If three bits change in a row, does the row parity notice it? And with four?
>>> soluzione
Each changed bit inverts the parity: with three changes the parity turns out odd and the error is discovered; with four it becomes even again and the error passes unnoticed.
:::

::: esercizio The check row [medio]
Derive the check row for the two rows with parity $1100110$ and $1010101$, including its parity bit, and check that it too has an even number of 1s.
>>> soluzione
The complete rows are $11001100$ and $10101010$. Column by column the parity gives $01100110$, which has four 1s.
:::
