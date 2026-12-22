---
id: m07
titolo: Three proofs at the Tenmar observatory
sottotitolo: [sottotitolo] On the floor of the first expedition’s observatory, three proofs of trigonometry: the addition formulas derived from a rotation, the sine rule with the diameter of the circumscribed circle, and the chain of inequalities between sine, arc and tangent obtained by comparing three areas
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: addition formulas; law of sines; unit circle; radians and arc length; sine and cosine; tangent
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Angoli orientati e radianti”, “La circonferenza goniometrica”, “Triangoli qualunque: area, seni e coseni” and “Le identità come conseguenze delle rotazioni”; Euclid, Elements, book III, propositions 20, 21 and 31
---
## [tit] The observatory {#osservatorio}

The Observatorium Tenmar was built by the first expedition, which arrived twenty-seven years ago to prepare the foundation of {{colonia}}. From here the astronomers measured the length of the year, about {{year|0}} Earth days, and the distance from the star, about {{a|2}} astronomical units. When the colony had an observatory of its own, the telescope was moved, and later the dome collapsed. On the floor there is still, engraved, the graduated circle on which the instrument rotated.

Ottavia Lanzoni takes the class inside the circle. The astronomers of the expedition, she explains, used every day formulas that at school are learned by heart: today the class will prove them, one by one, starting from the definitions.

## [tit] First proof: the addition formulas {#addizione}

**Statement.** For every pair of angles $\alpha$ and $\beta$,
$$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta,\qquad\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta.$$

**Proof.** Consider a rotation of size $\beta$ about the origin, and let us follow what it does to the two unit segments of the axes. The horizontal segment, from $(0;0)$ to $(1;0)$, becomes the segment that ends at the point $u=(\cos\beta;\sin\beta)$, by the definition of sine and cosine. The vertical segment, from $(0;0)$ to $(0;1)$, is perpendicular to the first and rotates in the same direction: it ends at the point $v=(-\sin\beta;\cos\beta)$, obtained from $u$ with a further quarter of a turn.

A point with coordinates $(X;Y)$ is reached by covering $X$ units along the horizontal axis and $Y$ along the vertical one. The rotation preserves lengths and angles, so the rotated point is reached by covering $X$ units along $u$ and $Y$ along $v$:
$$(X\cos\beta-Y\sin\beta;\ X\sin\beta+Y\cos\beta).$$
Let us apply the formula to the point of the unit circle at angle $\alpha$, that is $X=\cos\alpha$ and $Y=\sin\alpha$. Rotated by $\beta$, it becomes the point at angle $\alpha+\beta$, whose coordinates are by definition $\cos(\alpha+\beta)$ and $\sin(\alpha+\beta)$. Comparing the coordinates we obtain the two formulas.

Nicolò Fabbriani derives the formulas for the difference by substituting $\beta$ with $-\beta$: since $\cos(-\beta)=\cos\beta$ and $\sin(-\beta)=-\sin\beta$, we obtain $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$ and $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$. Ottavia points out that the proof holds for any angles, even obtuse or negative ones, because it uses only coordinates and never the figure of a triangle.

## [tit] Second proof: the sine rule and the circle {#seni}

**Statement.** In a triangle $ABC$ inscribed in a circle of radius $R$, we have
$$\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R.$$

**Proof.** It is enough to prove $a=2R\sin A$, where $a=BC$; the other ratios are obtained in the same way. Let us draw the diameter that starts from $B$, and call $D$ its other end. The triangle $BCD$ has the side $BD$ equal to the diameter, $2R$, and a right angle at $C$, because an angle inscribed in a semicircle is a right angle. If $A$ is acute, $A$ and $D$ lie on the same side of $BC$, and the inscribed angles at $A$ and at $D$ that stand on the same arc $BC$ are equal. In the right-angled triangle $BCD$, then,
$$BC=BD\sin D=2R\sin A.$$
If $A$ is obtuse, $A$ and $D$ lie on opposite sides of $BC$, and the angle at $D$ is the supplement of $A$; since $\sin(\pi-A)=\sin A$, the conclusion is the same. If $A$ is a right angle, $BC$ is a diameter and $\sin A=1$.

Corrado Pallavicini, who has come to listen, notes the practical meaning: from the ratio between a side and the sine of the opposite angle we obtain at once the radius of the circle that passes through the three vertices. For a triangle with $a=10$ and $A=30°$ the radius is $10/(2\cdot0.5)=10$.

## [tit] Third proof: sine, arc and tangent {#aree}

**Statement.** For every angle $x$ in radians with $0<x<\pi/2$,
$$\sin x<x<\tan x.$$

**Proof.** On the unit circle with centre $O$ consider the point $A=(1;0)$, the point $P=(\cos x;\sin x)$ and the point $T=(1;\tan x)$, where the extended radius meets the vertical line $x=1$. The three following figures are contained one in the other: the triangle $OAP$ lies inside the circular sector $OAP$, which lies inside the triangle $OAT$. Their areas therefore grow in the same order.

The triangle $OAP$ has base $OA=1$ and height equal to the ordinate of $P$, and has area $\tfrac12\sin x$. The sector is the fraction $x/(2\pi)$ of the disc of area $\pi$, and has area $\tfrac12x$; here the measure in radians is needed. The triangle $OAT$ has base 1 and height $\tan x$, and has area $\tfrac12\tan x$. The inequalities between the areas, multiplied by 2, give the statement. The inclusions are strict, because each figure contains points that are missing from the smaller one, and the inequalities are strict.

Ottavia derives a consequence. Dividing by $\sin x$, positive, and taking the reciprocals, we obtain $\cos x<\dfrac{\sin x}x<1$. When $x$ approaches zero the cosine approaches 1, and the ratio $\sin x/x$, squeezed between the two, approaches 1 as well: it is the justification of the small-angle approximation used at the Silsa spring, and one of the starting points of differential calculus.

## [tit] The proofs and the engraved circle {#cerchio}

Before leaving the observatory Ottavia proposes checking the addition formulas on the graduated circle engraved in the floor. The radius of the circle is 2 metres. Nicolò puts one mark in the direction of $30°$ and another in that of $75°$, and measures with the tape the coordinates of the two points with respect to the centre: about $(1.73;1.00)$ and $(0.52;1.93)$. Divided by the radius they give the cosines and the sines of the two angles. Corrado then measures the direction of $105°$, the sum, and finds about $(-0.52;1.93)$. The formula predicts $2\cos105°=2(\cos30°\cos75°-\sin30°\sin75°)\approx2(0.866\cdot0.259-0.5\cdot0.966)\approx-0.52$, and the measurement confirms it to within a centimetre. The numerical check leaves intact the need for the proof, and uncovers a wrong sign at once.

## [tit] Two consequences {#conseguenze}

From the proofs of the day the class derives two formulas. Setting $\alpha=\beta=x$ in the addition formulas we obtain at once the double-angle formulas, $\sin2x=2\sin x\cos x$ and $\cos2x=\cos^2x-\sin^2x$: no new proof is needed.

From the second proof, with $\sin C=c/(2R)$, the formula for the area $K=\tfrac12ab\sin C$ becomes
$$K=\frac{abc}{4R}.$$
The area of a triangle is the product of the three sides divided by four times the radius of the circumscribed circle. Nicolò checks it on a right-angled triangle with legs 3 and 4: the hypotenuse, 5, is a diameter, so $R=2.5$, and the formula gives $60/10=6$, the area of the triangle. Corrado adds that the two formulas were known to the ancient geometers under other names, and that trigonometry makes them direct consequences of the definitions.

## What remains {#bilancio}

The addition formulas come from the way in which a rotation transforms the two unit segments of the axes, and hold for any angles. The ratio between a side and the sine of the opposite angle is the diameter of the circumscribed circle, thanks to inscribed angles and to the right angle in the semicircle. The comparison between the areas of a triangle, of a sector and of another triangle proves that for acute angles the arc lies between the sine and the tangent, and that the ratio between sine and angle tends to 1. From the same proofs follow the double-angle formulas and the area $abc/(4R)$. Before stepping out of the circle, the class writes the three formulas on the floor, beside the graduation.

## Check questions {#controllo}

::: esercizio [blocco] The formula for the difference [avanzato]
Use the formula for the cosine of the difference to work out $\cos15°$ as $\cos(45°-30°)$, and compare with the value obtained with the half-angle formula.
>>> soluzione
$\cos15°=\cos45°\cos30°+\sin45°\sin30°=\tfrac{\sqrt2}2\cdot\tfrac{\sqrt3}2+\tfrac{\sqrt2}2\cdot\tfrac12=\tfrac{\sqrt6+\sqrt2}4\approx0.966$, as with the half-angle formula.
:::

::: esercizio [blocco] The radius of the circumscribed circle [avanzato]
A triangle has sides 7, 8 and 13, and the angle opposite the side 13 measures $120°$. Find the radius of the circumscribed circle.
>>> soluzione
$2R=13/\sin120°=13/(\sqrt3/2)=26/\sqrt3$, so $R=13/\sqrt3\approx7.51$.
:::

::: esercizio [blocco] A numerical chain [avanzato]
Check the chain $\sin x<x<\tan x$ for $x=\pi/6$ and work out the ratio $\sin x/x$.
>>> soluzione
$\sin\tfrac\pi6=0.5$, $\tfrac\pi6\approx0.524$, $\tan\tfrac\pi6\approx0.577$: the chain holds. The ratio is about $0.955$, between $\cos\tfrac\pi6\approx0.866$ and 1.
:::

::: esercizio [blocco] Area and radius [avanzato]
A triangle has sides 13, 14 and 15 and area 84. Find the radius of the circumscribed circle.
>>> soluzione
$R=abc/(4K)=13\cdot14\cdot15/336=2730/336=8.125$.
:::
