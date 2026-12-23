---
id: m16
titolo: The accounts of the Dune greenhouses
sottotitolo: The council of the colony discusses whether to reopen abandoned greenhouses; the flows of hours of work over the years become the coefficients of a polynomial, Descartes’ rule of signs says how many rates of return can exist, a project with a final dismantling has two of them, and a single number risks hiding what the polynomial shows
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: zeros of a polynomial; Descartes' rule of signs; polynomial inequalities; sign table; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Rational roots and quadratic factors”, with the subsection “A criterion to be used within its limits”; chapter “Inequalities”, paragraph “Quadratics: factors, vertex and discriminant”; the flows of the projects are invented
---
## Two projects for a greenhouse {#progetti}

The Domus vitreae Dune were abandoned twenty-nine years ago, after a parasitic fungus had destroyed three harvests in a row. With a flux from the star equal to {{flux|2}} times that on the Earth, the crops had to be lit with lamps, and the energy cost more than the harvest. Today the lamps are more efficient, and the council of {{colonia}} is discussing whether to reopen them. The planning office has prepared two projects, with the flows expressed in thousands of hours of work: negative when the colony spends work, positive when the harvest gives it back.

Project A involves a simple repair: it costs 100 at once, and gives back 60 at the end of the first year and 60 at the end of the second. Project B involves a more profitable crop, and the fungus might return: it costs 100 at once, gives back 230 at the end of the first year, and at the end of the second requires 132 to dismantle and decontaminate the greenhouse. Graziella Ingrassia brings the two projects to the class, and Ilde Vaccari asks how to compare them.

## The value of an hour that arrives later {#valore}

Graziella explains an idea that the council has been using for years. An hour of work available today is worth more than an hour that will arrive in a year, because today it can be used to build something that produces. If the colony judges that an hour in a year’s time is worth a fraction $x$ of an hour of today, with $x$ between 0 and 1, then a flow that arrives in a year must be multiplied by $x$, one that arrives in two years by $x^2$. We often write $x=\tfrac1{1+r}$, where $r$ is the annual rate of return: with $r=5\%$, $x\approx0.952$.

The value of a project, brought back to today, is then a polynomial in $x$, with the flows as coefficients. For project A:
$$V_A(x)=-100+60x+60x^2.$$
For project B:
$$V_B(x)=-100+230x-132x^2.$$

## The rate of return of a project {#rendimento}

The internal rate of return of a project is the name given to the value of $r$ that makes its value zero, that is, a zero of the polynomial with $0<x<1$. The council loves this number, because it is easily compared with the reference 5%.

For project A, the equation $60x^2+60x-100=0$, that is, $3x^2+3x-5=0$, has one positive root, $x=\tfrac{-3+\sqrt{69}}{6}\approx0.885$, to which there corresponds $r=\tfrac1x-1\approx13\%$. Ilde notices that Descartes’ rule guaranteed a single positive root: the coefficients of $V_A$, in order, are $-100$, 60, 60, with a single change of sign. A project that first costs and then only yields has a single rate of return.

## Two rates of return for the same project {#due}

For project B the coefficients are $-100$, 230, $-132$: two changes of sign, so two positive roots or none. Ilde solves $132x^2-230x+100=0$:
$$x=\frac{230\pm\sqrt{230^2-4\cdot132\cdot100}}{264}=\frac{230\pm\sqrt{100}}{264}=\frac{230\pm10}{264}.$$
The roots are $x\approx0.909$ and $x\approx0.833$, that is, $r=10\%$ and $r=20\%$. Project B has two internal rates of return. Which of the two should be written in the report for the council?

Graziella answers that neither of the two, on its own, tells the truth. The sign table of $V_B$, which has a negative leading coefficient, shows that the value is positive between the two roots and negative outside: the project is worthwhile only if the colony values future hours with a rate of return between 10% and 20%; with a lower or a higher rate its value is negative. With the reference rate of 5% the value is $V_B(0.952)\approx-100+219.0-119.7\approx-0.7$: slightly negative. Project A, at the same 5%, is worth $V_A(0.952)\approx-100+57.1+54.4\approx11.6$.

## What to write to the council {#rapporto}

The class writes a one-page note. Project A has a single rate of return, about 13%, and a positive value at the reference 5%. Project B has two rates of return, 10% and 20%, because the flows change sign twice: the final cost of the dismantling turns the balance over again. At 5% its value is almost zero, slightly negative. Quoting for B only the rate of 20% would make it look better than A, while at the reference rate it is worse. The note recommends comparing the projects by their value at the agreed rate, and reporting the internal rates of return only together with the number of changes of sign of the flows.

Ilde adds a line on the risk: the dismantling cost of project B depends on the return of the fungus, and if it were 150 instead of 132 the polynomial $-100+230x-150x^2$ would have discriminant $52{,}900-60{,}000<0$, no rate of return, and a negative value for every $x$. A small change in a coefficient can make two roots disappear, like the double zero of the river flood that split into two.

## Three years of flows {#tre}

A councillor proposes a variant of project A, with a third year of harvest: it costs 100 and gives back 45 at the end of each of the three years. The polynomial of the value becomes of third degree, $V(x)=-100+45x+45x^2+45x^3$, with the coefficients $-100$, 45, 45, 45 and a single change of sign. The internal rate of return is again unique, although it must now be sought by approximation, because the third-degree equation has no convenient rational roots. Ilde tabulates: $V(0.9)\approx-100+40.5+36.5+32.8=9.8$ and $V(0.8)\approx-100+36+28.8+23.0=-12.2$. The rate corresponds to a value of $x$ between 0.8 and 0.9, that is, to a rate between 11% and 25%; one more step, $V(0.85)\approx-1.6$, narrows it to between 11% and 18%. At the reference 5% the variant is worth about $-100+42.9+40.8+38.9\approx22.5$.

Ilde points out one last thing. The reference rate of 5% is itself a choice of the council, and with 15% project B would become better than A. Mathematics does not decide which rate to use; it makes visible how much the choice counts.

## The polynomial behind the number {#numero}

Graziella concludes with an observation that goes beyond the greenhouses. Many public decisions sum up a project in a single number. When the number is a zero of a polynomial, Descartes’ rule says how many zeros there can be, and the graph shows where the polynomial is positive. A single number can be correct and misleading at once, if the roots are two or none. Reading the whole polynomial is the way to avoid it.

## What remains {#bilancio}

The value of a project, with flows at yearly intervals, is a polynomial in the factor that brings future hours back to today, with the flows as coefficients. The internal rate of return is a zero of that polynomial. Descartes’ rule says how many positive rates can exist: only one if the flows change sign once, two or none if they change sign twice. With several rates, the sign table indicates for which valuations the project is worthwhile, and the clearest comparison is the value at the agreed rate. The council chooses project A, and the greenhouse reopens the following season.

## Check questions {#controllo}

::: esercizio A single rate of return [base]
A project costs 100 and gives back 110 after a year. Write the polynomial of the value and find the rate of return.
>>> soluzione
$V(x)=-100+110x$; zero at $x=\tfrac{100}{110}\approx0.909$, that is, $r=10\%$.
:::

::: esercizio Counting the changes [base]
How many positive rates of return can a project with flows $-50$, 20, 20, $-5$, 40 have?
>>> soluzione
Signs $-$, $+$, $+$, $-$, $+$: three changes. The positive rates can be three or one.
:::

::: esercizio The value at the reference rate [base]
Calculate the value of project A with $x=0.9$, and say whether the project is worthwhile at that valuation.
>>> soluzione
$V_A(0.9)=-100+54+48.6=2.6$: positive, the project is worthwhile.
:::

::: esercizio Two different rates of return [base]
A project has flows $-100$, 250, $-150$. Find its internal rates of return.
>>> soluzione
$150x^2-250x+100=0$, that is, $3x^2-5x+2=0$, with roots $x=1$ and $x=\tfrac23$: rates of return of 0% and 50%.
:::
