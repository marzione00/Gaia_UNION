---
id: m13
titolo: The road around the sinkhole
sottotitolo: [sottotitolo] A chasm has opened on the track between the mine and the colony; the new route has to stay outside a safety circle, and the condition of tangency, distance from the centre equal to the radius, finds the shortest detour made of two straight stretches
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera
concetti: tangent lines; distance of a point from a line; position of a line relative to a circle; circle, centre and radius; line through two points
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Circonferenze: distanza costante”, with the sub-paragraph “Una famiglia di rette e il caso verticale”, and “La retta e la scelta della forma”; the case is invented, with the data of the site
c-p10: 10*gRel
---
## [tit] The interrupted track {#pista}

In the Fodina Pamo five people extract copper and iron ore, and a rover carries it to {{colonia}}, 0.7 kilometres away. With a gravity {{gRel|2}} times the Earth’s, ten tonnes of ore weigh as much as {{p10|1}} tonnes on Earth. The track was a straight stretch, until one rainy night: halfway along the ground collapsed, and a sinkhole opened, a circular chasm 240 metres wide. The geologists fear that the edges may give way again, and they ask that any new road should stay at least 30 metres from the present edge.

The council entrusts the new route to Ercole Canossa. Ludmilla Ghislieri and the class follow the work, and Fulvio Gherardesca keeps the accounts.

## The model {#modello}

Ercole puts the origin at the centre of the sinkhole, the $x$ axis along the old track, with the mine at $M(-350,0)$ and the colony at $C(350,0)$, in metres. The sinkhole has a radius of 120 metres; with the safety margin, the road must stay outside the circle of radius 150, that is each of its points must satisfy
$$x^2+y^2\ge22{,}500.$$
The old track, the $x$ axis, passes through the centre: its distance from the centre is zero, much less than 150. A detour is needed.

## [tit] A detour with one turning point {#svolta}

The simplest solution to build is a road of two straight stretches, from the mine to a turning point $W$ and from $W$ to the colony. By symmetry, Ercole chooses $W$ on the $y$ axis, at $(0,h)$, to the north of the sinkhole. The route is the shortest possible when the two straight stretches just touch the safety circle: a larger $h$ would lengthen the road, a smaller one would take it into the circle.

The first stretch passes through $M(-350,0)$ and through $W(0,h)$. With the form through two points, its equation is $hx-350y+350h=0$. The condition of tangency says that the distance of the centre from the line must be equal to the radius:
$$\frac{|350h|}{\sqrt{h^2+350^2}}=150.$$
Both sides are positive, for $h>0$, and can be squared: $350^2h^2=150^2(h^2+350^2)$, that is $100{,}000\,h^2=150^2\cdot350^2$, from which $h^2=27{,}562.5$ and $h\approx166$ metres. The turning point is $W(0,166)$.

Fulvio checks: the point $W$ is 166 metres from the centre, outside the safety circle; and the distance of the centre from the line $MW$, worked out again, is exactly 150. Each stretch is $\sqrt{350^2+166^2}\approx387.4$ metres long, and the whole detour measures about 775 metres, 75 more than the old track.

## [tit] The point of contact {#contatto}

Ercole also wants to know where the stretch touches the circle, to put a parapet there. The point of contact is the foot of the perpendicular from the centre to the line. The line $MW$ has gradient $166/350\approx0.474$, and the perpendicular through the origin has gradient $-350/166\approx-2.11$, that is equation $y=-2.11x$. Intersecting it with the line $MW$, $y=0.474\,(x+350)$, we obtain $0.474x+165.9=-2.11x$, that is $x\approx-64.2$ and $y\approx135.5$. The point $(-64.2;135.5)$ is $\sqrt{4122+18360}\approx150$ metres from the centre, on the safety circle, as it must be. By symmetry, the second stretch touches the circle at $(64.2;135.5)$.

## [tit] The alternatives {#alternative}

Ercole presents three possibilities to the council.

**Two straight stretches to the north.** It is the route calculated: 775 metres, easy to build, with two parapets at the points of contact.

**A curved road.** A road that follows the two tangent segments as far as the circle and then the arc of the circle between the two points of contact would be shorter, about 765 metres: this is calculated with angles, as will be seen with trigonometry. The saving, ten metres or so, is less than the cost of a curved carriageway, harder to drain.

**Two straight stretches to the south.** By symmetry they have the same length as the stretches to the north. Saverio Lambertini, called in to give an opinion, points out that to the south the ground is wetter and that steppe plants studied by the outpost grow there. The southern route is ruled out.

There is also a fourth possibility, which Ercole only mentions: filling in the sinkhole. It would require thousands of cubic metres of material, and the geologists do not guarantee that the ground will not collapse again.

## The decision {#decisione}

The council chooses the two straight stretches to the north. Ercole adds a check that had escaped the class, because rovers turning at the turning point $W$ must stay outside the circle too. With a turning radius of 15 metres, the real trajectory cuts the corner at $W$ and comes a little closer to the centre; Fulvio works out that the minimum distance stays above 150 metres, because $W$ lies 16 metres beyond the safety circle. The margin is there, even if it is small.

## [tit] If the sinkhole widens {#allargamento}

Before approving, the council asks what would happen if the edges gave way again. Fulvio repeats the calculation with any safety radius $r$. The condition of tangency becomes $350^2h^2=r^2(h^2+350^2)$, from which
$$h=\frac{350\,r}{\sqrt{350^2-r^2}},$$
and the length of each stretch, $\sqrt{350^2+h^2}$, simplifies to $350^2/\sqrt{350^2-r^2}$. With $r=150$ we find again $h\approx166$ metres and a detour of about 775 metres.

If the sinkhole widened by 20 metres, the safety radius would go to 170 metres: the turning point would rise to about 194 metres and the detour would reach about 801 metres. With a safety radius of 250 metres the detour would exceed one kilometre. The formula also shows a limit: when $r$ approaches 350 metres, the denominator tends to zero and the length grows without limit, because the safety circle would reach the mine and the colony. The council decides to measure the edge of the sinkhole every month, and to review the route if the radius grows by more than ten metres.

## What remains {#bilancio}

A road that has to stay outside a circle is a problem of tangents. The condition of tangency, distance from the centre equal to the radius, is written with the formula for the distance of a point from a line, and becomes an equation in the unknown that describes the route. The point of contact is the foot of the perpendicular from the centre. Geometry gives the lengths; the choice between the alternatives takes account of the cost of construction, the ground and the plants of the steppe. The general formula for the turning point shows how much longer the road would become if the sinkhole grew. The new route, marked with white posts, goes round the sinkhole to the north, with two parapets at the points where it touches the safety margin.

## Check questions {#controllo}

::: esercizio [blocco] A wider margin [avanzato]
If the safety margin were 60 metres, that is a circle of radius 180, which turning point $W(0,h)$ would give two tangent straight stretches?
>>> soluzione
The condition is $350h/\sqrt{h^2+350^2}=180$, that is $350^2h^2=180^2(h^2+350^2)$. We obtain $h^2(122{,}500-32{,}400)=32{,}400\cdot122{,}500$, so $h^2\approx44{,}051$ and $h\approx210$ metres.
:::

::: esercizio [blocco] The tangent from a point [avanzato]
Find the tangents from the point $(5,0)$ to the circle $x^2+y^2=9$, checking the vertical line too.
>>> soluzione
The lines $y=m(x-5)$ are at distance $5|m|/\sqrt{m^2+1}$ from the origin; requiring this to be 3 we obtain $16m^2=9$, that is $m=\pm\tfrac34$. The vertical line $x=5$ is at distance 5 from the origin, so it is external. The tangents are $y=\pm\tfrac34(x-5)$.
:::

::: esercizio [blocco] The length of the tangent [avanzato]
How long is the tangent segment from the mine $M(-350,0)$ to the point of contact with the circle of radius 150? Use Pythagoras’ theorem in the triangle formed with the centre.
>>> soluzione
The radius at the point of contact is perpendicular to the tangent, so the triangle with the centre is right-angled: the tangent segment measures $\sqrt{350^2-150^2}=\sqrt{100{,}000}\approx316$ metres.
:::
