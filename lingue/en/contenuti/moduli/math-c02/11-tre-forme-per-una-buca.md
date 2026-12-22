---
id: m11
titolo: Three forms for one hole
sottotitolo: [sottotitolo] Dialogue beside the wreck of a crashed science ship, about the pit dug by the impact and about three different ways of writing the same polynomial that describes its profile, to understand which form answers which question and why passing from one form to another is the heart of algebra
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:relitto
concetti: quadratic trinomial; notable products; zeros and multiplicity; identity and checking by expansion; algebraic fractions and domain
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Factorising: reading distributivity backwards” and “Algebraic fractions and domain”; the dialogue is invented
---
## The scene {#scena}

The Naufragium Dumar is what remains of a science ship that crashed thirteen years ago during the descent towards {{colonia}}, because of a failure of its braking engines. With {{pBar|2}} bar of air the atmosphere slowed the fall a great deal, and the hull reached the ground broken in two but recognisable; to recover it would mean bringing it back above the planet’s escape velocity, {{vesc|1}} km/s. Beside the two sections the impact dug an elongated pit. Ermanno Castelvetro has measured its profile along the axis with a rod and a level, and has found that, taking the origin at one end and measuring in metres, the height of the bottom relative to the surrounding ground is well described by
$$h(x)=x^2-6x+5$$
over the stretch where the pit exists. Ludovica Braghieri and Lucilla Arcangeli join him with their notebook.

## The dialogue {#dialogo}

**Lucilla.** The polynomial is simple. Yet from this way of writing it I cannot even see where the pit begins.

**Ermanno.** The pit begins and ends where the height goes back to zero, that is where $h(x)=0$. Can you factorise it?

**Lucilla.** I look for two numbers with sum $-6$ and product 5: they are $-1$ and $-5$. So $h(x)=(x-1)(x-5)$.

**Ludovica.** Before going on, check.

**Lucilla.** I expand: $x^2-5x-x+5=x^2-6x+5$. It works.

**Ermanno.** Then the pit goes from $x=1$ to $x=5$: it is four metres long. In the expanded form those two numbers were hidden; in the factorised one they can be read without doing anything.

**Lucilla.** And between 1 and 5 the height is negative, because one factor is positive and the other negative. Before 1 and after 5 both factors have the same sign, and the height would be positive.

**Ermanno.** It would be positive according to the formula, but there the pit has ended and the ground is flat. The model holds only between 1 and 5. Outside that interval the formula would draw two hills that do not exist.

**Ludovica.** It is the same lesson as the domain of algebraic fractions: a formula carries with it a set of values in which it makes sense, and that set is part of the model.

**Lucilla.** Now for the question that really interests the technicians: how deep is the pit at its lowest point?

**Ermanno.** Try writing the polynomial in a third form. The term $x^2-6x$ recalls the square of a binomial.

**Lucilla.** $(x-3)^2=x^2-6x+9$. Then $x^2-6x=(x-3)^2-9$, and so
$$h(x)=(x-3)^2-9+5=(x-3)^2-4.$$

**Ludovica.** This is the completed form. What do you see?

**Lucilla.** The term $(x-3)^2$ is never negative. It is zero only for $x=3$, and there $h$ equals $-4$. Elsewhere $h$ is greater than $-4$. So the lowest point is three metres from the end, and the pit is four metres deep.

**Ermanno.** Exactly. My measurements gave 3.9 metres, and the model 4. The third form has answered in one line the question that the other two left open.

**Lucilla.** So which is the right form?

**Ludovica.** It depends on the question. The expanded form, $x^2-6x+5$, shows at once the value at $x=0$, that is 5, and the coefficient of $x^2$, which tells whether the curve opens upwards or downwards. The factorised form, $(x-1)(x-5)$, shows the zeros and the sign. The completed form, $(x-3)^2-4$, shows the minimum and the symmetry: the pit is symmetric about $x=3$, because $(x-3)^2$ is the same at equal distances from 3 on either side.

**Lucilla.** And are they really the same polynomial? They look like three different things.

**Ludovica.** They are three ways of writing the same polynomial, and we can check it by expanding all three. They are identical for every value of $x$. Indeed, they are polynomials of the second degree, and so it would be enough to check that they coincide at three different points.

**Lucilla.** Does every polynomial of the second degree have these three forms?

**Ermanno.** The expanded form and the completed one yes, always. The factorised form with real numbers exists only when the polynomial has real zeros. If the polynomial were, for example, $(x-3)^2+1$, it would always be at least 1 and never zero, and it would have no real factorisation at all.

**Lucilla.** But a pit that never reaches zero is not a pit.

**Ermanno.** Precisely. It would be a hill.

**Ludovica.** There is something else to notice. The zeros 1 and 5 are simple: the height changes sign as it crosses them. If the bottom of the pit were exactly at ground level, you would have a double zero, as in $(x-3)^2$, and the curve would touch zero without crossing it.

**Lucilla.** So the multiplicity tells whether the profile crosses the ground or grazes it.

**Ermanno.** And for an engineer who has to fill the pit with material from the mine the difference matters: in the first case there is a volume to be filled, in the second only the hint of a hollow.

**Lucilla.** One last thing. What if I wanted to know at what distance from the end the pit is two metres deep?

**Ludovica.** Then use the completed form: $(x-3)^2-4=-2$, that is $(x-3)^2=2$. You obtain $x=3\pm\sqrt2$, about 1.59 and 4.41 metres. With the expanded form you would have had to solve a full quadratic equation; with the completed one a single root was enough.

**Lucilla.** So the lesson is that a single form is never enough.

**Ermanno.** The lesson is that we choose the form after reading the question. A good algebraist changes form the way a technician changes tool.

## [tit] How much material is needed {#materiale}

After the dialogue Ermanno has to estimate how much earth is needed to fill the pit. He needs the area of the cross-section along the axis, that is the area between the profile and ground level, from $x=1$ to $x=5$. Without the tools of calculus, Ermanno uses an ancient result: Archimedes proved, in his treatise on the quadrature of the parabola, that the area of a parabolic segment is four thirds of the inscribed triangle with the same base and its vertex at the point farthest from the base. Equivalently, it is two thirds of the rectangle that contains it.

Here the rectangle has a base of 4 metres, the distance between the zeros read from the factorised form, and a height of 4 metres, the greatest depth read from the completed form. The area of the cross-section is therefore about $\tfrac23\cdot4\cdot4\approx10.7$ square metres. Multiplied by the mean width of the pit, which Ermanno measured as about 3 metres, it gives a volume of about 32 cubic metres. Lucilla notices that the calculation has used two different forms of the same polynomial for two different numbers, and a theorem two thousand two hundred years old to combine them.

## What remains {#bilancio}

The dialogue compares three ways of writing the same polynomial of the second degree. The expanded form shows the coefficients and the value at zero; the factorised form shows the zeros, their multiplicity and the sign; the completed form shows the minimum and the axis of symmetry. The three forms are identical, as expanding them confirms, and the passage from one to another uses the factorisation of the trinomial and the special product of the square. The model holds only over the stretch where the pit exists, and its domain is part of the description. Ermanno sends the colony the volume to be filled, worked out from the profile and the width of the pit.

## Check questions {#controllo}

::: esercizio [blocco] The three forms [avanzato]
Write $x^2-8x+12$ in factorised form and in completed form. What can be read from each?
>>> soluzione
Two numbers with sum $-8$ and product 12 are $-2$ and $-6$: $(x-2)(x-6)$, which shows the zeros 2 and 6, both simple. Moreover $x^2-8x=(x-4)^2-16$, so $x^2-8x+12=(x-4)^2-4$, which shows the minimum $-4$ at $x=4$ and the symmetry about $x=4$, which is exactly halfway between the zeros 2 and 6.
:::

::: esercizio [blocco] A hill [avanzato]
Does the polynomial $x^2-6x+11$ have real zeros? Use the completed form to answer.
>>> soluzione
$x^2-6x+11=(x-3)^2+2$. The square is never negative, so the polynomial is at least 2 and always stays away from zero; there are no real zeros, and no factorisation with real numbers. No pair of real numbers has sum $-6$ and product 11, and it is the same conclusion seen from another side.
:::

::: esercizio [blocco] The point halfway [avanzato]
In the model $h(x)=x^2-6x+5$, why does the lowest point of the pit fall exactly halfway between the two zeros? Use the factorised form and the completed one.
>>> soluzione
The completed form $(x-3)^2-4$ shows that the polynomial takes the same value at $3+t$ and at $3-t$, for every $t$: the profile is symmetric about $x=3$. The zeros 1 and 5, read from the factorised form, must therefore lie at equal distances from 3, and indeed $3-1=5-3=2$. The minimum, which lies on the axis of symmetry, falls halfway between the zeros.
:::
