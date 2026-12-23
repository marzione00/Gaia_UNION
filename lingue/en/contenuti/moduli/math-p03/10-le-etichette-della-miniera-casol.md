---
id: m10
titolo: The labels of the Fodina Casol
sottotitolo: A tool built with remainders; the modulo 11 check digit that accompanies the code of the samples, why it reveals every wrong digit and every swap of two digits, the comparison with checks modulo 10 and the errors that no check digit can reveal
tipo: strumento
livello: applica
minuti: 40
luogo: sito:miniera
concetti: operations modulo n; modular inverses and zero divisors; congruences and residue classes; Reed–Solomon error-correcting codes
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Calcolare senza conservare tutti gli interi”, “Gli elementi che si possono invertire” and “Divisori dello zero e perdita della cancellazione”; modulo 11 check scheme with weights from 10 to 1, the same as in the old ten-digit ISBN code of books; the codes of the samples are invented
---
## A code that is copied by hand {#codici}

In the Fodina Casol five people extract ore and rare earths, and a rover takes the load to the colony {{colonia}}, two and a half kilometres away. Every bag of samples bears a nine-digit code, which gives the sampling point, the depth and the day, and the miners copy it by hand into the register with their suit gloves on. Gaudenzio Spadavecchia tells Smeralda Ricciotti’s class that copying errors are frequent, and that a wrong code attributes a sample to the wrong point of the mine. This is why every code is followed by a tenth digit, the check digit.

The tool is simple. The nine digits $d_1,\dots,d_9$ are multiplied by the weights 10, 9, 8 and so on down to 2, they are added, and the check digit $d_{10}$ is chosen so that the weighted sum of all ten, with weight 1 for the last, is divisible by 11:
$$10d_1+9d_2+8d_3+\dots+2d_9+d_{10}\equiv0 \pmod{11}.$$
Since the remainder can be anything from 0 to 10, the check digit too may be 10, which is written with the symbol X. It is the same scheme used for decades in the ten-digit ISBN codes of books.

## Calculating the check digit {#calcolo}

Dalila Giacomazzi tries with the code of the first bag of the day, 307142586. The weighted sum of the nine digits is
$$10\cdot3+9\cdot0+8\cdot7+7\cdot1+6\cdot4+5\cdot2+4\cdot5+3\cdot8+2\cdot6=183.$$
Divided by 11, 183 leaves remainder 7, because $183=16\cdot11+7$. To reach a multiple of 11 we need to add 4, and the complete code is 3071425864, with a weighted sum of $187=17\cdot11$. Dalila checks by another road: she reduces every product modulo 11 before adding, obtaining $8+0+1+7+2+10+9+2+1=40\equiv7$, and finds the same remainder.

The second bag has the code 410273905. The weighted sum is 166, which leaves remainder 1, and the check digit has to be 10. The code is written 410273905X. Gaudenzio confirms that the miners, at the beginning, took the X for a printing error.

## A wrong digit always shows {#singolo}

Suppose that a miner copies the first code with a 9 in place of the 4 in the fifth position, which has weight 6. The weighted sum grows by $6\cdot(9-4)=30$ and becomes 217, which leaves remainder 8: the check signals the error. Smeralda asks whether a wrong digit can ever go unnoticed. The sum changes by $w\cdot\Delta$, where $w$ is the weight of the position and $\Delta$ the difference between the digit written and the right one, between $-9$ and 9 and different from zero. The error would go unnoticed only if $w\cdot\Delta\equiv0 \pmod{11}$. But 11 is prime, and neither $w$ nor $\Delta$ is a multiple of 11; their product, therefore, always leaves a remainder different from zero. In the field of the classes modulo 11 the product of two non-zero elements is non-zero.

## Swaps show too {#scambi}

The other frequent error is the swap of two neighbouring digits. If the miner writes 3071428564, inverting the 5 and the 8 in the positions with weights 4 and 3, the weighted sum changes by $4\cdot8+3\cdot5-(4\cdot5+3\cdot8)=3$ and leaves remainder 3. In general the swap of two digits $a$ and $b$ in positions with weights $w$ and $w'$ changes the sum by $(a-b)(w'-w)$. For two neighbouring positions the weights differ by 1, and the change is $\pm(a-b)$, different from zero modulo 11 every time the two digits are different. The swap of two distant digits shows too, because the difference between two different weights, between 1 and 9, is still invertible modulo 11.

## The comparison with modulo 10 {#dieci}

Dalila proposes working modulo 10, to avoid the X. Smeralda asks her to try with alternating weights 1 and 2. A digit 0 written as 5 in a position of weight 2 changes the sum by 10, and the modulo 10 check says nothing: 2 is a zero divisor modulo 10, because $2\cdot5\equiv0$. The bar codes of products use modulo 10 with alternating weights 1 and 3, which are coprime with 10: every wrong digit shows. A swap of two neighbouring digits, however, changes the sum by $2(a-b)$, which is a multiple of 10 when the two digits differ by 5, and the swap of 2 and 7 goes unnoticed. The prime modulus costs one more symbol, the X, and in return it reveals all wrong digits and all swaps.

## What a digit cannot do {#limiti}

The check digit reveals an error and leaves its place unknown. A code with remainder 8 may arise from a wrong digit in many different positions, and the miner has to go back and read the tag. Two errors together may cancel out: if two digits are changed so that the variations of the sum balance modulo 11, the wrong code passes the check, and with ten digits there are many ways of doing it. Gaudenzio estimates that among the codes copied with two wrong digits about one in eleven passes the check, because the remainder of a sum altered at random falls on zero with a probability of about one eleventh.

To correct errors, as well as reveal them, more redundancy is needed: more check symbols, built so that valid words differ in many positions. It is the road of Reed–Solomon codes, which use the values of a polynomial in a finite field. The modulo 11 digit is the simplest case of the same idea: a single extra symbol, which makes two valid codes differ in at least two positions.

## What remains {#bilancio}

A modulo 11 check digit with weights from 10 to 1 reveals every error in a single digit and every swap of two digits, because 11 is prime and the products of non-zero classes stay non-zero. Modulo 10 some weights become zero divisors, and certain errors go unnoticed. A single check digit reveals errors without locating them and lets a part of the double errors through; correcting requires more redundancy.

## Check questions {#controllo}

::: esercizio A code to be completed [base]
Work out the check digit of the code 120345678.
>>> soluzione
$10\cdot1+9\cdot2+8\cdot0+7\cdot3+6\cdot4+5\cdot5+4\cdot6+3\cdot7+2\cdot8=10+18+0+21+24+25+24+21+16=159$. Since $159=14\cdot11+5$, 6 units are needed to reach 165: the digit is 6, and the code is 1203456786.
:::

::: esercizio A suspicious code [base]
The register reports 3071452864. Is it a valid code?
>>> soluzione
It is the code 3071425864 with the 2 and the 5 swapped in the positions of weights 5 and 4. The sum changes by $(2-5)(4-5)=3$ and becomes 190, which leaves remainder 3: the code is wrong.
:::

::: esercizio Two errors that cancel out [medio]
In the code 3071425864, by how much must the digit of weight 2 be increased, if the one of weight 9 is increased by 1, for the check to stay satisfied? Write the wrong code that passes the check.
>>> soluzione
The first change adds 9 to the sum; we need a change $2\Delta\equiv-9\equiv2 \pmod{11}$, that is $\Delta=1$. The digit of weight 2, which is 6, becomes 7, and the one of weight 9, which is 0, becomes 1: the code 3171425874 has sum $187+9+2=198=18\cdot11$ and passes the check.
:::
