---
id: m16
titolo: Who pays for the antenna
sottotitolo: [sottotitolo] The aerial of the Excubitorium Lidu has to be replaced and serves three different users; four criteria for dividing the costs become four equations, all correct and all different, and the choice between them is a question of justice that mathematics clarifies without deciding
tipo: societa
livello: base
minuti: 25
luogo: sito:avamposto
concetti: proportions; linear equations; from the text to the equation; linear systems and position of the lines
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Proportions and systems” and “Building the equation from the text”; Babylonian Talmud, tractate Ketubot, 93a; Robert Aumann and Michael Maschler, Journal of Economic Theory 36, 1985
---
## [tit] One aerial for three {#antenna}

The Excubitorium Lidu, 2.3 kilometres from {{colonia}}, houses twelve researchers who study the cooling of lava flows and the endemic species Crustiveina lavicola. The data reach the colony by radio link, through the outpost’s aerial. The same aerial, however, also serves the Fodina Tenli, where ten people work, and the Statio tempestatum Camo, which has no staff and transmits its measurements by itself.

After a storm the aerial has to be replaced, and the work costs 600 hours. The colony’s council has to decide how to divide the hours among the three users. Arrigo Sacchetti, who represents the outpost, takes the matter to the school, and Ortensia Balestrieri makes a lesson of it: Livia Righini and her classmates have to translate into equations the proposals that have reached the council.

## [tit] Four criteria {#criteri}

**Equal parts.** Every user pays the same share $x$. The equation is $3x=600$, and each pays 200 hours. The criterion is simple and treats everyone in the same way, but an automatic station pays as much as an outpost of twelve people.

**In proportion to the people.** The shares are proportional to the staff, 12, 10 and 0. Writing $k$ for the hours per person, $12k+10k+0k=600$, so $k=600/22\approx27.3$, and the shares are about 327 hours for the outpost, 273 for the mine and 0 for the station. The criterion looks at who benefits from the service, but the station, which uses the aerial every day, is exempt.

**In proportion to the traffic.** Every month the aerial transmits about 50 gigabytes of data for the outpost, 20 for the mine and 10 for the station. With $k$ hours per gigabyte, $50k+20k+10k=600$, that is $k=7.5$, and the shares are 375, 150 and 75 hours. The criterion charges for use, and those who transmit more pay more.

**Dividing the saving.** If each user built an aerial of its own, it would cost the outpost 450 hours, the mine 300 and the station, which needs little, 150: in all 900 hours. The shared aerial costs 600 of them, with a saving of 300. One proposal is to divide the saving into equal parts: each user pays the cost of its own aerial minus 100. The shares are 350, 200 and 50 hours, and they add up to 600.

## [tit] All correct, all different {#confronto}

Livia puts the four proposals in a table. The outpost pays from 200 to 375 hours, the mine from 150 to 273, the station from 0 to 200. Every proposal satisfies the fundamental equation, the sum of the shares equal to 600, and every calculation is correct. The differences come from the criteria, that is from what each one considers fair: equality among the users, the number of people served, actual use, the advantage that each obtains from sharing.

Ortensia asks the class whether one of the proposals is wrong. The answer is no, in the mathematical sense: the equations are solved well. Mathematics guarantees that the shares are consistent, that they add up to the cost, that they respect the proportions declared. It does not say which criterion to adopt. That choice belongs to the council, that is to the people who will have to accept the division.

Mathematics, however, helps in another way: it makes the criteria explicit and comparable. A proposal written as an equation shows at once whom it favours. A council member from the mine, seeing the table, notices that the criterion of the people is unfavourable and that of the traffic favourable; a representative of the station, if it had one, would prefer the criterion of the people. Discussing the criteria instead of the numbers makes the discussion more honest.

## [tit] Properties we can ask for {#proprieta}

Ortensia suggests that the class should evaluate the criteria by means of some properties, instead of the numbers. The first is consistency: the shares must add up to the cost, and all four criteria respect it. The second is monotonicity: if the cost of the aerial increases, nobody must pay less than before. This too holds for all four, because in each of them the shares grow with the cost. The third is that those who use the service should pay something: the criterion of the people violates it, because the station uses the aerial and is exempt. The fourth is that nobody should pay more than it would cost them to do it alone: the criterion of the saving respects it by construction, and those of the traffic and of the people respect it too, as can be checked share by share; the criterion of equal parts violates it, because the station would pay 200 hours instead of the 150 for an aerial of its own.

The properties transform the discussion: instead of asking which number is right, the class asks which general rules the division should respect, and discards the criteria that violate one of them.

## [tit] An ancient problem {#talmud}

Divisions of this kind are as old as communities. The Babylonian Talmud, in the tractate Ketubot, discusses the case of a man who dies leaving three wives, to whom he had promised 100, 200 and 300 coins, with an estate too small to pay them all. For an estate of 100 coins the text divides it into equal parts; for 300 coins it divides in proportion to the promises, 50, 100 and 150; for 200 coins it proposes 50, 75 and 75, a division that for centuries seemed inconsistent. In 1985 the mathematicians Robert Aumann and Michael Maschler showed that the three divisions follow a single principle, linked to game theory: the three solutions, different in appearance, apply the same rule to different estates. Aumann received the Nobel prize for economics in 2005, for his studies on conflict and cooperation.

## The decision {#decisione}

The council adopts a combination: half of the hours divided in proportion to the traffic, half into equal parts. The shares are $\tfrac12(375+200)=287.5$ for the outpost, $\tfrac12(150+200)=175$ for the mine and $\tfrac12(75+200)=137.5$ for the station, which add up to 600. Livia remarks that a mean of two correct divisions is again a correct division, because the sums are preserved. Arrigo comments that the station, for the first time, has paid like a real user.

## What remains {#bilancio}

Dividing a common cost means choosing a criterion and then solving a linear equation, almost always a proportion with a single unknown, the cost per unit. The equations guarantee that the shares are consistent and make the criteria explicit; general properties, such as monotonicity or the comparison with the cost of doing it alone, make it possible to discard the criteria that violate a shared principle. The final choice remains a political act of the community, in the simplest sense of the word: a decision on how to live together, taken in full knowledge of the numbers that follow from it.

## Check questions {#controllo}

::: esercizio [blocco] A new proportion [base]
If the monthly traffic were 40 gigabytes for the outpost, 40 for the mine and 20 for the station, how would the 600 hours be divided in proportion to the traffic?
>>> soluzione
With $k$ hours per gigabyte: $40k+40k+20k=600$, so $k=6$. The shares are 240, 240 and 120 hours, and they add up to 600.
:::

::: esercizio [blocco] The mean of two criteria [base]
Work out the shares obtained by taking the mean of the criterion of equal parts and of that of the people, and check that they add up to 600.
>>> soluzione
Outpost: $(200+327)/2\approx263$; mine: $(200+273)/2\approx237$; station: $(200+0)/2=100$. The sum is about 600, with the small differences due to the rounding of 327.3 and 272.7.
:::

::: esercizio [blocco] The criterion and the value [base]
Which of the four criteria would you prefer if you represented the mine? And if you represented the station? What does the answer show?
>>> soluzione
The mine pays least with the criterion of the traffic, 150 hours; the station pays least with the criterion of the people, 0 hours. Every user tends to prefer the criterion that favours it, and this is why the choice has to be discussed on the basis of what is considered fair, before looking at the numbers.
:::
