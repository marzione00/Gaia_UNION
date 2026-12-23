---
id: m11
titolo: The last transmission of the Bolis Ridu
sottotitolo: A dialogue on the lost values and the altered ones in a packet protected with a polynomial; why a loss in a known position costs half as much as an error in an unknown one, how the message is reconstructed by counting agreements and when the guarantee stops holding
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: Reed–Solomon error-correcting codes; Lagrange interpolation; GCD of polynomials and finite fields; secret sharing
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “L’interpolazione sopravvive in un campo finito”, “La stessa ridondanza può correggere un errore” and “Perdite note, alterazioni e ipotesi della garanzia”; the packet of the probe is invented, and the dialogue is invented
---
## The scene {#scena}

The Bolis Ridu was launched from the colony {{colonia}} to study the soil and the wind of the star. Twenty-five years ago it lost contact and came down on its retrorockets alone, because the planet has no atmosphere capable of slowing it. From the ground it continued for some time to transmit measurements, among them a mean temperature of {{Tc|0}} degrees, before falling silent altogether. In the colony’s archive Remigio Castagnoli has found the last packet received, damaged. He discusses it in the common room with Ottavina Bartolozzi, Smeralda Ricciotti and Dalila Giacomazzi. The packet contains seven symbols, the values at $x=1,\dots,7$ of a polynomial of degree at most 2 with coefficients in $\mathbb F_{17}$; the three coefficients are the message.

## The dialogue {#dialogo}

**Remigio.** Here is what arrived: $8$, a missing symbol, $0$, $9$, $16$, another missing symbol, $5$. The receiver reports that positions 2 and 6 were lost. About the other five it says nothing.

**Dalila.** Then we have five values, and for a polynomial of degree 2 three are enough. Let’s take the first three available and interpolate.

**Smeralda.** Three correct values are enough. Do you know which ones are correct?

**Dalila.** No. If one of the three were altered, I would find a wrong polynomial, and I would take it as good.

**Remigio.** That is the difference between a loss and an alteration. A loss shows, and its position is known: we discard it. An alteration dresses up as a valid value.

**Ottavina.** Then let’s try all the triples and see which polynomial agrees with the most received values.

**Remigio.** Let’s try with positions 1, 3 and 5, which have values 8, 0 and 16. The interpolation gives $P(x)=4+x+3x^2$. Check: $P(1)=8$, $P(3)=34\equiv0$, $P(5)=84\equiv16$.

**Dalila.** And at the other two points received? $P(7)=4+7+147=158$, and $158-153=5$: it coincides. $P(4)=4+4+48=56$, and $56-51=5$. The value received is 9.

**Ottavina.** So the polynomial agrees with four of the five values received, and the symbol in position 4 was altered.

**Smeralda.** Are we sure that another polynomial doesn’t agree just as well? There might be one that explains four different values.

**Dalila.** Two groups of four positions chosen out of five have at least three positions in common. If a second polynomial agreed with four values, it would coincide with $P$ at three x-coordinates, and two polynomials of degree at most 2 that coincide at three x-coordinates are equal.

**Smeralda.** Exactly. And the general count confirms it. With $k=3$ coefficients and $n=7$ values, two valid words differ in at least $n-k+1=5$ positions. We have $s=2$ known losses and $t=1$ alteration. The guarantee asks for $2t+s<5$, and here $2+2=4$.

**Ottavina.** Why does the alteration count double?

**Smeralda.** If we take away the two lost positions, two valid words stay different in at least three of the five remaining positions. The word received, with one alteration, is at distance 1 from the true word. Another valid word would have to be at least $3-1=2$ away. To be sure of choosing the true one, the distance from the true word must be less than the distance from any other, and this asks for twice the number of errors to be below the residual distance.

**Remigio.** With two alterations and two losses we would have $4+2=6$, beyond 5. There might be a wrong polynomial that agrees with three of the five values received as well as the true one, and the choice would become impossible.

**Dalila.** But what if there were four losses and no altered value?

**Smeralda.** Then $0+4<5$, and three correct values would be left: interpolating would be enough. With seven values we can recover up to four losses, or correct up to two alterations, or one alteration together with two losses.

**Ottavina.** Wouldn’t it have been simpler to repeat every coefficient three times? The probe would have transmitted nine symbols.

**Remigio.** With repetition we correct one alteration for every coefficient, by a majority vote among the three copies. If, however, two alterations fall on the copies of the same coefficient, the vote gets it wrong. With seven symbols the polynomial code corrects any two alterations, wherever they fall, using two symbols fewer.

**Ottavina.** Why the classes modulo 17?

**Remigio.** We need at least seven distinct x-coordinates, and to interpolate we have to divide by their differences, so we need a field: a prime modulus greater than the number of symbols. Seventeen is convenient for calculations by hand.

**Smeralda.** Real systems usually use a field with 256 elements, built with the polynomials with coefficients modulo 2 like the field of four elements seen in class. In this way every symbol corresponds to a byte, and a packet can contain up to 255 symbols. The code used in 1977 for the Voyager probes transmitted 255 for 223 symbols of message, and corrected up to 16 errors.

**Dalila.** With $n=255$ and $k=223$ the distance is 33, and $2\cdot16=32$: it works out.

**Dalila.** And the message?

**Remigio.** The coefficients are 4, 1 and 3. In the probe’s format they give a status code and the last reading of the wind sensor. We shall compare it with the earlier transmissions.

**Smeralda.** One last warning. The correction guarantees that the reconstructed packet is the valid word nearest to what arrived. That the packet really comes from the probe, and that it was sent precisely like that, is another property, and it has to be verified with other tools.

**Ottavina.** As for the signature of the lighthouse.

**Smeralda.** Precisely.

## What remains {#bilancio}

A packet formed by the values of a polynomial of degree less than $k$ at $n$ distinct x-coordinates of a finite field protects the message with a minimum distance of $n-k+1$ between valid words. Losses in known positions are discarded and cost one unit of distance each; alterations in unknown positions cost two. The correction is guaranteed when $2t+s<n-k+1$, and it can be carried out by interpolating and counting agreements, a transparent method with few symbols, which with long packets gives way to more efficient algorithms. The correction gives back the nearest valid word and leaves the question of authenticity open.

## Check questions {#controllo}

::: esercizio The lost symbols [base]
With $P(x)=4+x+3x^2$ in $\mathbb F_{17}$, reconstruct the two symbols lost in positions 2 and 6.
>>> soluzione
$P(2)=4+2+12=18\equiv1$ and $P(6)=4+6+108=118=6\cdot17+16\equiv16$. The word sent was $(8,1,0,5,16,16,5)$.
:::

::: esercizio How many losses [medio]
A packet carries the values of a polynomial of degree at most 3 at ten x-coordinates. How many known losses can be recovered? How many alterations can be corrected, without losses?
>>> soluzione
With $k=4$ and $n=10$ the minimum distance is 7. Up to 6 losses are recovered, because 4 correct values are left; up to 3 alterations are corrected, because $2\cdot3=6<7$.
:::

::: esercizio The repetition that gets it wrong [medio]
With the triple repetition of the three coefficients 4, 1 and 3, write a reception with two alterations that the majority vote decodes wrongly.
>>> soluzione
$(4,4,4,1,1,1,3,3,3)$ is sent. If $(4,4,4,7,7,1,3,3,3)$ arrives, the vote on the second coefficient gives 7 instead of 1. The polynomial code with seven symbols would correct the same two alterations.
:::
