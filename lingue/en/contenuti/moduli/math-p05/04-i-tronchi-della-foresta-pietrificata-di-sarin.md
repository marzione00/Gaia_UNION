---
id: m04
titolo: The trunks of the petrified forest of Sarin
sottotitolo: A basic analogy between the petrification of wood, which replaces matter cell by cell while keeping the shape of the rings, and the automorphisms of a field, which replace one root with another while keeping every rational relation; the norm as the trace that remains, the forbidden substitutions and the points where the image stops working
tipo: analogia
livello: base
minuti: 35
luogo: raro:fossili
concetti: automorphisms of a field; quadratic fields and norm; Galois group and solvability by radicals
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Abitare un campo quadratico”, “Un campo che ammette una riflessione algebrica” and “Quattro radici e soltanto quattro simmetrie”; the analogy with petrification is proposed for this planet
---
## Eight trunks of stone {#tronchi}

A few hours’ walk from the colony {{colonia}}, in a hollow of hardened mud, lie eight petrified trunks. The longest measures 17 metres, and the fractures of the stone have broken it into sections, like a sawn trunk. Wanda Ricchiuti accompanies Ermelinda Saporiti’s class and shows a polished section: the growth rings can be seen, the rays that cross them, even the outline of the cells. And yet the section is as hard and cold as a stone, and it scratches glass.

Wanda explains what happened. The wood was buried rapidly by mud, sheltered from the air. The water that filtered through the ground carried dissolved silica, and while the organic matter decomposed, the silica was deposited in its place, one cell at a time. The result is quartz with the shape of wood: the matter has changed, the arrangement has remained. The colours come from traces of other elements, red and yellow from iron oxides, violet and black from manganese oxides. Perhaps those trees were ancestors of a herbaceous plant that still grows on the planet.

Kesiro observes that from a section of stone one can count the years of the tree’s life, measure which summers were good, recognise a branch: all the information that depends on the shape has remained. Ermelinda proposes using that sentence as a guide to an idea of algebra.

## A substitution that keeps the shape {#sostituzione}

In the field $\mathbb Q(\sqrt2)$ every number is written in only one way as $a+b\sqrt2$, with $a$ and $b$ rational. Ermelinda proposes a substitution: wherever $\sqrt2$ appears, write $-\sqrt2$. The number $3+2\sqrt2$ becomes $3-2\sqrt2$, the number $\sqrt2-1$ becomes $-\sqrt2-1$. The rational numbers, which do not contain $\sqrt2$, stay as they are.

The decisive question is whether the substitution respects calculations. Kesiro tries with a square: $(1+\sqrt2)^2=3+2\sqrt2$. Substituting first and calculating afterwards, we obtain $(1-\sqrt2)^2=1-2\sqrt2+2=3-2\sqrt2$, which is precisely the image of the result. He tries with a product, $(3+\sqrt2)(1+2\sqrt2)=3+6\sqrt2+\sqrt2+4=7+7\sqrt2$; on the other side, $(3-\sqrt2)(1-2\sqrt2)=3-6\sqrt2-\sqrt2+4=7-7\sqrt2$. Ermelinda explains why it always happens. In the product of two elements the coefficient of $\sqrt2$ is $ad+bc$ and the rational one is $ac+2bd$; changing the sign of $b$ and $d$ the first changes sign and the second stays the same. The substitution therefore respects sums and products, and it is an automorphism of the field.

Here the analogy begins to work. A true equality between numbers of the field is like a ring of the trunk: a relation between the parts. The substitution changes the “material”, that is which of the two roots of $x^2=2$ is being used, and leaves all the relations intact. Anyone who knew only the equalities and had no decimal values would be unable to distinguish $\sqrt2$ from $-\sqrt2$: both have square 2, both satisfy the same rational equations.

## What is kept {#norma}

From the section of stone Wanda measures the thickness of every ring, a quantity that the change of matter has not touched. In the field too there is a quantity that the substitution leaves unchanged. The product of an element and its image,
$$N(a+b\sqrt2)=(a+b\sqrt2)(a-b\sqrt2)=a^2-2b^2,$$
is the norm. It is a rational number, and the substitution sends it to itself, because it simply exchanges the two factors. The norm is multiplicative: the norm of a product is the product of the norms. Wanda compares the norm to the number of rings: two different trunks may have the same number of rings, and two different numbers may have the same norm, like $3+\sqrt2$ and $3-\sqrt2$, both of norm 7. The norm records something that the two materials have in common.

This common trace has concrete uses. To write the inverse of $a+b\sqrt2$ it is enough to divide its image by the norm, and in this way denominators are rationalised. The elements of norm 1 with integer coefficients give the solutions of the equation $x^2-2y^2=1$. In each case a property of the large field is read through a rational number, as the story of a tree is read through the quartz.

## Substitutions that break the rings {#vietate}

Kesiro proposes bolder substitutions. In the field $\mathbb Q(\sqrt2,\sqrt3)$, which contains the two roots, why not exchange $\sqrt2$ with $\sqrt3$? Ermelinda asks him to apply the substitution to the equality $\sqrt2\cdot\sqrt2=2$. We would obtain $\sqrt3\cdot\sqrt3=2$, that is $3=2$. A true relation becomes false, as if the silica, instead of filling the cells, had fused them into a shapeless mass. The exchange is forbidden.

Another proposal of Kesiro’s is to replace $\sqrt2$ with the decimal $1.4142$, which seems to him almost equal. This substitution too breaks a ring: $1.4142^2=1.99996\ldots$, and the exact equality $(\sqrt2)^2=2$ becomes false. An automorphism has to send a root of $x^2-2$ to a root of the same polynomial, and there are only two roots.

In the field $\mathbb Q(\sqrt2,\sqrt3)$ the substitutions allowed are obtained by choosing independently the sign of $\sqrt2$ and the sign of $\sqrt3$: there are four of them. They can be applied one after another, and the result is again a substitution that is allowed; each undoes itself when applied twice. They form a group, the Galois group of the field, and its structure tells how the roots can be exchanged without breaking any relation.

## Where the image gives way {#limiti}

Wanda warns that the analogy should be used with caution, and the class finds four points where it gives way. The first concerns direction. Petrification is irreversible: no process turns quartz back into wood. An automorphism, instead, can always be inverted, and in the case of $\mathbb Q(\sqrt2)$ it is its own inverse. The second concerns information. The fossil has lost the chemistry of the wood, the sugars, the resins, the water; from the quartz we cannot go back to the density of the living wood. An automorphism keeps everything, because it is a one-to-one correspondence, and every property that can be expressed with the operations of the field passes intact to the other side.

The third point concerns what stays still. In petrification matter changes everywhere. In an automorphism a part of the field stays motionless, the rational numbers, and the choice of what must stay still is part of the definition. The substitutions that fix the rational numbers are four in $\mathbb Q(\sqrt2,\sqrt3)$; those that also fix $\sqrt3$ are two. The more we ask to be kept, the fewer substitutions remain possible. The fourth point concerns number: petrification happens once only, to one trunk, while substitutions are composed with one another and form a group, a mathematical object with a life of its own.

## What remains {#bilancio}

The forest of Sarin suggests a way of looking at numbers: two roots of the same rational equation are like two materials that fill the same shape. The relations with rational coefficients are the shape, and an automorphism changes the material without touching it. The norm is a trace that the two materials share, and the substitutions allowed form a group that says how many choices of material are compatible with the shape. The differences, that is reversibility, the absence of losses, the part that stays fixed and the possibility of composing substitutions, show where algebra is more rigid and richer than the geological image.

## Check questions {#controllo}

::: esercizio An image to be checked [base]
Apply the substitution $\sqrt2\mapsto-\sqrt2$ to both sides of $(2+\sqrt2)(2-\sqrt2)=2$ and check that the equality stays true.
>>> soluzione
We obtain $(2-\sqrt2)(2+\sqrt2)=2$: the two factors have been exchanged, and the product is the same. The right-hand side, which is rational, is still 2.
:::

::: esercizio Two numbers with the same norm [base]
Work out the norm of $5+3\sqrt2$ and of $5-3\sqrt2$, and find a third element with the same norm.
>>> soluzione
Both are $25-18=7$. $3+\sqrt2$ too has norm $9-2=7$.
:::

::: esercizio A substitution that breaks a relation [medio]
Show that the substitution that sends $\sqrt3$ to $2\sqrt3$ and leaves the rational numbers fixed respects sums and breaks a multiplicative relation.
>>> soluzione
Sums remain sums, because the substitution is linear. The equality $\sqrt3\cdot\sqrt3=3$, instead, would become $2\sqrt3\cdot2\sqrt3=3$, that is $12=3$, which is false: the substitution is not an automorphism.
:::
