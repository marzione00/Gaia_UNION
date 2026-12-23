---
id: m01
titolo: The clocks of the colony
sottotitolo: A basic chapter on the arithmetic of remainders, starting from the shifts and cycles of a sealed colony; congruences and classes, calculations that preserve only the remainder, Euclid’s algorithm, Bézout’s identity, inverses and zero divisors, powers that return to unity and a number reconstructed from two remainders
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: congruences and residue classes; operations modulo n; Euclid's algorithm; Bézout's identity and linear Diophantine equations; modular inverses and zero divisors; Euler's theorem and Fermat's little theorem; Chinese remainder theorem
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Numeri diversi che lasciano lo stesso resto”, “Calcolare senza conservare tutti gli interi”, “Il MCD attraverso una catena di resti”, “Risalire ai coefficienti di Bézout”, “Gli elementi che si possono invertire”, “Divisori dello zero e perdita della cancellazione”, “Potenze che ritornano all’unità” and “Ricostruire un numero da due resti”; the shifts and the cycles of the colony are invented
---
## A clock that starts again {#orologio}

In the colony {{colonia}} nobody sees the sky from the workrooms. The modules are sealed, lit by lamps, and follow a 24-hour clock chosen out of habit by the first settlers, independent of the planet’s day, which lasts {{dayH|1}} hours. Smeralda Ricciotti, the teacher of the school, opens the lesson with the shift sheet pinned up in the common room. The night shift of the greenhouses begins at 23 and lasts 5 hours. At what time does it end?

Dalila Giacomazzi answers at once: at 4. Smeralda asks her to write the calculation. The sum $23+5$ gives 28, but the dial of the clock starts again from zero after 23, and 28 hours correspond to a whole day plus 4 hours. Dalila observes that the quotient, that is the number of days gone by, has disappeared from the answer: of the integer 28 only the remainder of the division by 24 is left.

Smeralda introduces the notation that is needed. Given an integer $n\ge2$, two integers $a$ and $b$ are called congruent modulo $n$, and we write $a\equiv b \pmod n$, when $n$ divides the difference $a-b$. So $28\equiv4 \pmod{24}$, because $28-4=24$. In the same way $38\equiv3 \pmod 7$, because $38-3=35$, and also $-4\equiv3 \pmod 7$, because $-4-3=-7$. Two congruent numbers leave the same remainder, between 0 and $n-1$, when divided by $n$, and two numbers with the same remainder have a difference that is a multiple of $n$: the two descriptions say the same thing.

The congruence states that 38 and 3 belong to the same class. The class of 3 modulo 7, indicated by $[3]$, contains all the numbers of the form $3+7k$ with $k$ an integer: 3, 10, 17, 38, and also $-4$ and $-11$. Modulo 7 there are seven classes, from $[0]$ to $[6]$, and each contains infinitely many integers. Dalila draws the sequence of the integers wound round a circle of seven positions, which repeats without end.

## Calculating with remainders alone {#operazioni}

The colony’s calendar divides time into weeks of seven days, numbered from 0 to 6. The rover of the Fodina Oraver delivered a load of rare earths on day 3, and Gaudenzio Spadavecchia, the head of the mine, asks on which day of the week the delivery fixed for a hundred days later will fall. Dalila calculates $3+100=103$ and divides by 7: $103=14\cdot7+5$, so day 5. Smeralda proposes a shorter road: $100=98+2\equiv2 \pmod 7$, and $3+2=5$. Each addend can be reduced before adding.

The reason is simple. If $a\equiv b$ and $c\equiv d$ modulo $n$, we write $a=b+kn$ and $c=d+hn$. Then $a+c=b+d+(k+h)n$, and the product too differs from $bd$ by a multiple of $n$:
$$ac=bd+n\,(bh+dk+khn).$$
Sum, difference and product therefore respect the congruence, and powers follow by applying the product several times. For the remainder of $38\cdot51$ modulo 7 it is enough to replace 38 with 3 and 51 with 2: the product $3\cdot2=6$ gives the remainder 6, the same that is obtained by dividing $1938$ by 7. Dalila checks by two roads, as she always does, and finds the same number.

Smeralda insists on one point: reducing a number to its remainder is an exact operation for the information we want to preserve. With the classes and these operations we obtain a structure, indicated by $\mathbb Z/n\mathbb Z$, in which the sum and the product have the same properties as they have among the integers: associative, commutative, with zero, opposites and the unity $[1]$, and the product distributive over the sum. A structure of this type is called a commutative ring with unity.

## The largest tiles {#euclide}

Remigio Castagnoli, the communications technician, is fitting out a new module for the radio equipment, with a rectangular floor of 260 cm by 100 cm. He wants to cover it with square tiles all the same, as large as possible, without cutting them. The side sought is the greatest common divisor of 260 and 100.

Smeralda shows how to find it without breaking the numbers up into prime factors. From the rectangle we remove the largest squares that fit in it: two squares of side 100, and a strip of 60 by 100 is left. From the strip we remove a square of side 60 and a rectangle of 60 by 40 is left; then a square of side 40, and 40 by 20 is left; finally two squares of side 20 fill everything. In figures:
$$260=2\cdot100+60,\quad 100=1\cdot60+40,\quad 60=1\cdot40+20,\quad 40=2\cdot20.$$
The last remainder different from zero is 20, and Remigio will use 20 cm tiles.

The procedure works for a general reason. If $a=bq+r$, every common divisor of $a$ and $b$ also divides $r=a-bq$, and every common divisor of $b$ and $r$ divides $a=bq+r$: the two pairs have the same common divisors, and therefore the same greatest common divisor. Repeating the substitution the remainders decrease, and sooner or later one of them becomes zero. It is Euclid’s algorithm, and it is fast even with long numbers, because in two successive divisions the remainder falls below half of the number we started from.

## One hour of difference every cycle {#bezout}

In Remigio’s module two devices with different cycles are running: the water recycler completes a cycle every 7 hours, the air filter requires maintenance every 160 hours. Remigio asks whether the start of a cycle of the recycler can fall exactly one hour after the start of a maintenance of the filter.

Smeralda applies the algorithm to 160 and 7: $160=22\cdot7+6$, then $7=1\cdot6+1$, then $6=6\cdot1$. The greatest common divisor is 1. Then she climbs back up the chain. From the second division $1=7-6$; from the first $6=160-22\cdot7$; substituting,
$$1=7-(160-22\cdot7)=23\cdot7-160.$$
Twenty-three cycles of the recycler last 161 hours, one hour more than a maintenance interval of the filter. The number 1 has been written as an integer combination of 7 and 160, with one negative coefficient. In general Euclid’s algorithm, run backwards, writes the greatest common divisor $g$ of $a$ and $b$ in the form $ua+vb$ with $u$ and $v$ integers: it is Bézout’s identity.

The same idea says when an equation $ax+by=c$ has integer solutions. Every combination $ax+by$ is divisible by $g$, so $g$ has to divide $c$; if it does, it is enough to multiply Bézout’s identity by $c/g$. Gaudenzio brings an example from the mine: the ore crates weigh 6 kg or 9 kg, and a load must weigh exactly 21 kg. The equation $6x+9y=21$ is simplified to $2x+3y=7$; one solution is $(2;1)$, and all the others are
$$x=2+3t,\qquad y=1-2t,\qquad t\ \text{integer}.$$
To prove that there are no others, we subtract the equation of the solution $(2;1)$ from that of any solution: $2(x-2)=-3(y-1)$. Since 2 and 3 are coprime, 3 divides $x-2$, and setting $x-2=3t$ it follows that $y-1=-2t$. The number of crates, however, must be positive or zero, so $2+3t\ge0$ and $1-2t\ge0$ are needed, and the only integer that satisfies both is $t=0$. The load is two 6 kg crates and one 9 kg crate.

## Dividing among classes {#inversi}

Among the real numbers we divide by multiplying by the inverse. Modulo $n$, an inverse of $[a]$ is a class $[u]$ with $au\equiv1 \pmod n$, that is with $au+nv=1$ for some integer $v$. By Bézout an inverse exists exactly when $a$ and $n$ are coprime. Modulo 7 the inverse of 3 is 5, because $3\cdot5=15\equiv1$, and the congruence $3x\equiv4 \pmod 7$ is solved by multiplying by 5: $x\equiv20\equiv6$. Dalila checks: $3\cdot6=18$, which leaves remainder 4. From the relation $23\cdot7-160=1$ we can also read that the inverse of 7 modulo 160 is 23.

Modulo 6, instead, something new happens: $[2]\cdot[3]=[0]$, although neither of the two factors is zero. An element with this property is called a zero divisor. The zero product rule, used among the real numbers, fails here, and with it cancellation: $2\cdot1\equiv2\cdot4 \pmod 6$, while 1 and 4 are different classes. Multiplying by 2 gathers the six classes into only three results, and the equation $2x\equiv4 \pmod 6$ has the two solutions $[2]$ and $[5]$, while $2x\equiv3 \pmod 6$ has none, because $2x-3$ is always odd. If the modulus is a prime number $p$, every class different from zero has an inverse, and $\mathbb Z/p\mathbb Z$ is a field: we can divide by every non-zero element.

## Powers that return {#potenze}

Gaudenzio asks what the last digit of $3^{100}$, a number with forty-eight digits, is. The last digit is the remainder modulo 10. The powers of 3 modulo 10 are 3, 9, 7, 1, and then the cycle starts again, because $3^4=81\equiv1$. Since 100 is a multiple of 4, $3^{100}\equiv1$, and the last digit is 1.

The return to unity has a general cause. The invertible classes modulo 10 are four, 1, 3, 7 and 9, and their number is indicated by $\varphi(10)=4$. If $a$ is coprime with $n$, multiplying all the invertible classes by $a$ shuffles them without repeating them; comparing the product of all of them before and after we obtain Euler’s theorem, $a^{\varphi(n)}\equiv1 \pmod n$. For a prime $p$ we have $\varphi(p)=p-1$, and the theorem becomes Fermat’s little theorem: $a^{p-1}\equiv1 \pmod p$ if $p$ does not divide $a$. For example $2^6=64=9\cdot7+1$. The return may arrive before the guaranteed exponent: $9^2=81\equiv1 \pmod{10}$, already at the second step.

## Two remainders for one number {#cinese}

At the end of the lesson Smeralda sets a riddle. A box contains fewer than fifteen sample tubes. Arranged in rows of three, 2 are left over; in rows of five, 3 are left over. How many are there? Dalila lists the numbers that leave remainder 3 when divided by 5, that is 3, 8 and 13, and checks the remainder modulo 3: only 8 leaves remainder 2. There are 8 tubes.

Smeralda explains why the answer is unique. The remainder modulo 3 distinguishes three cases, the one modulo 5 five cases, and the pair distinguishes fifteen of them, as many as the classes modulo 15. If two numbers have the same two remainders, their difference is divisible by 3 and by 5, and therefore by 15, because the two moduli are coprime. To build the solution we use Bézout again: with $2\cdot3-1\cdot5=1$, the number $-5$ is 1 modulo 3 and 0 modulo 5, and the number 6 is 0 modulo 3 and 1 modulo 5. The solution is $2\cdot(-5)+3\cdot6=8$. It is the Chinese remainder theorem: when the moduli are coprime, a pair of remainders identifies exactly one class modulo their product.

## Check questions {#controllo}

::: esercizio A longer shift [base]
A maintenance shift begins at 19 and lasts 30 hours. At what time of the colony’s clock does it end?
>>> soluzione
$19+30=49=2\cdot24+1$, so $49\equiv1 \pmod{24}$: the shift ends at one, two days later.
:::

::: esercizio Tiles for a corridor [base]
A corridor measures 280 cm by 120 cm. Find with Euclid’s algorithm the side of the largest square tiles that cover it without cuts.
>>> soluzione
$280=2\cdot120+40$ and $120=3\cdot40$. The last remainder different from zero is 40, and 40 cm tiles are needed, seven by three.
:::

::: esercizio An inverse modulo 11 [medio]
Find the inverse of 4 modulo 11 and solve $4x\equiv7 \pmod{11}$.
>>> soluzione
$4\cdot3=12\equiv1$, so the inverse is 3. Multiplying by 3: $x\equiv21\equiv10$. Check: $4\cdot10=40=3\cdot11+7$.
:::
