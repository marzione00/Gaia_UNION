---
id: m11
titolo: The energy of the Dulo station
sottotitolo: A dialogue on the energy plan of an automatic station, when the consumption of the heater is known only within an interval; the nominal plan with its certificate, the optimistic plan that may drain the battery, the plan protected for every admissible consumption and the price, surprisingly small, of safety
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:stazione
concetti: interval arithmetic and robust choices; linear programming and certificates; feasible regions and convexity; quantities, units and scales
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Una regione costruita con semipiani”, “Misure incerte e calcoli con intervalli” and “Una scelta che resiste all’incertezza”, and problem AV-P02.07; the dialogue is invented
---
## The scene {#scena}

The Statio tempestatum Dulo lives on a battery that can supply at most 10 kWh every day. The energy serves mainly for two things: the heater that keeps the instruments at temperature and the transmission of the data to the colony {{colonia}}. Lamberto Lucchesini has to program the station for the next winter and has brought the numbers to the school hall, where Romilda Ferracuti, Fosca Benvenuti and Agenore Mancinelli are waiting for him; from the mine Agenore uses the station’s data to plan the shifts in the open.

## The dialogue {#dialogo}

**Lamberto.** There are two variables: $x$, the hours of heater a day, and $y$, the hours of transmission. Every hour of transmission consumes 1 kWh. The useful hours for the two activities together are at most 7, because in the others the station has to stay on standby. To every hour of heater I give a value of 4, because it protects the instruments, and to every hour of transmission a value of 3.

**Fosca.** And how much does the heater consume?

**Lamberto.** That is the problem. It depends on the temperature of the air, and in winter it varies between 1.5 and 2.5 kWh an hour. The mean value is 2.

**Romilda.** Then let us begin with the nominal plan, with 2 kWh. The constraints are $x\ge0$, $y\ge0$, $x+y\le7$ and $2x+y\le10$. The admissible region has the vertices $(0;0)$, $(5;0)$, $(3;4)$ and $(0;7)$.

**Agenore.** The value $4x+3y$ at the vertices is 0, 20, 24 and 21. The best is $(3;4)$: three hours of heater and four of transmission, value 24.

**Romilda.** And the certificate. I take twice the constraint on the hours and once the one on the energy: $2\,(x+y)+(2x+y)=4x+3y\le2\cdot7+10=24$. No admissible plan exceeds 24.

**Fosca.** But the plan is admissible only if the heater really consumes 2. With 2.5 kWh an hour, three hours of heater and four of transmission consume $7.5+4=11.5$ kWh, more than the 10 available.

**Lamberto.** And the battery runs out before dawn. The instruments stay in the cold for a few hours.

**Agenore.** Then let us take the lowest consumption, 1.5. The constraint becomes $1.5x+y\le10$, the region widens, and the best vertex is $(6;1)$, with value 27. We gain three points.

**Romilda.** This plan asks for the constraint to hold for at least one admissible consumption, the most favourable one. Fosca, what happens if the consumption is 2.5?

**Fosca.** Six hours of heater consume 15 kWh, plus the hour of transmission: 16 out of 10. It is the worst plan of all, if the winter is cold.

**Romilda.** The difference lies in two words. Asking for the constraint to hold for some admissible consumption gives the largest region and the finest promises. Asking for it to hold for every admissible consumption gives a smaller region, but any plan inside it works whatever happens.

**Lamberto.** And how do we write “for every”? The admissible values are infinite.

**Romilda.** Since $x$ is positive or zero, the consumption $ax$ grows with $a$. The constraint $ax+y\le10$ holds for every $a$ between 1.5 and 2.5 exactly when it holds for the most unfavourable value, $a=2.5$. Infinitely many constraints are reduced to a single one: $2.5x+y\le10$.

**Fosca.** And if $x$ could be negative?

**Romilda.** Here it cannot, they are hours. But in a problem where a variable may have either sign, the worst case depends on the sign: with $a$ between $2-\delta$ and $2+\delta$, the constraint for every $a$ becomes $2x+\delta|x|+y\le10$. The absolute value picks out the unfavourable end by itself.

**Agenore.** Let us go back to the station. With $2.5x+y\le10$ and $x+y\le7$ the vertices are $(0;0)$, $(4;0)$, $(2;5)$ and $(0;7)$. The values are 0, 16, 23 and 21.

**Lamberto.** The protected plan is $(2;5)$: two hours of heater and five of transmission, value 23. With the maximum consumption it uses $5+5=10$ kWh, exactly the battery. With lower consumptions some energy is left over.

**Romilda.** This one too has its certificate. I look for multipliers $u$ for the hours and $v$ for the energy with $u+2.5v=4$ and $u+v=3$: we get $v=\tfrac23$ and $u=\tfrac73$. The bound is $\tfrac73\cdot7+\tfrac23\cdot10=\tfrac{69}{3}=23$. No protected plan does better.

**Fosca.** So safety costs one point out of 24. I expected much more.

**Agenore.** It depends on the numbers. Here the constraint on the hours already limits a great deal, and the protected plan only moves one hour from the heater to the transmission.

**Romilda.** And it is a lucky case. If the consumption varied much more, or if the heater had a much higher value than the transmission, the price would grow. The point is that the price can be calculated: we solve the nominal problem, we solve the protected one, and we compare the two certificates.

**Lamberto.** One doubt remains. If the winter is mild, the protected plan wastes energy.

**Romilda.** It wastes the difference between the worst case and the real case, and the station can use what is left over the next day. A plan that risks leaving the instruments in the cold, instead, loses data that nobody will be able to recover. The choice between the two criteria depends on how much a mistake costs in each direction, and it should be stated.

**Fosca.** And the interval from 1.5 to 2.5, who decided it?

**Lamberto.** The measurements of the last three winters, with a margin. If the interval were wrong, the protected plan would be wrong too. Robustness holds within the uncertainty that we have stated.

**Agenore.** One last thing. If the next winter were exceptional and the consumption exceeded 2.5?

**Romilda.** Then the protected plan might not be enough, and the station would have to reduce the hours of heater. It is best to provide for it in the program: if the battery falls below a threshold, the transmission is reduced first.

**Lamberto.** I shall write it as a rule, beside the stated interval.

## What remains {#bilancio}

When a coefficient is known only within an interval, the admissible region depends on how the constraint is read: for some admissible value or for every admissible value. The first reading promises more and may fail; the second is more cautious and works in every case foreseen. With non-negative variables the constraint for every value is reduced to the most unfavourable value; with variables of any sign an absolute value appears. The nominal plan and the protected one are solved with the same tools, and their certificates measure the price of safety, which should be compared with the cost of a mistake. Lamberto programs the station with the protected plan.

## Check questions {#controllo}

::: esercizio A wider interval [avanzato]
If the consumption of the heater varied between 1.5 and 3 kWh an hour, what would the protected plan and its value be?
>>> soluzione
With $3x+y\le10$ and $x+y\le7$: the intersection is $x=1.5$, $y=5.5$, value $6+16.5=22.5$. The other vertices, $(\tfrac{10}3;0)$ and $(0;7)$, give about 13.3 and 21. The protected plan is $(1.5;5.5)$.
:::

::: esercizio The case of any sign [avanzato]
With $a$ between $2-\delta$ and $2+\delta$, check that $ax+y\le10$ for every admissible $a$ is equivalent to $2x+\delta|x|+y\le10$, distinguishing the cases $x\ge0$ and $x<0$.
>>> soluzione
For $x\ge0$ the maximum of $ax$ is obtained with $a=2+\delta$: $2x+\delta x=2x+\delta|x|$. For $x<0$ it is obtained with $a=2-\delta$: $2x-\delta x=2x+\delta|x|$. In both cases the most severe constraint is $2x+\delta|x|+y\le10$.
:::

::: esercizio The nominal certificate [avanzato]
In the nominal plan, check that the multipliers 2 and 1 satisfy the conditions of the certificate and that the corresponding constraints are active at the optimal vertex.
>>> soluzione
Coefficients: $2\cdot1+1\cdot2=4$ for $x$ and $2\cdot1+1\cdot1=3$ for $y$, equal to those of the value. At the vertex $(3;4)$: $3+4=7$ and $6+4=10$, both active.
:::
