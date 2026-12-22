---
id: m02
titolo: Sharp shadows at the Neel mine
sottotitolo: [sottotitolo] A field chapter in the rare earth mine, where shadows without penumbra measure the height of the headframe, a ramp and a conveyor belt call for Pythagoras’ theorem and Euclid’s theorems, and a scale model shows how lengths and areas change, to learn similarity, its criteria and the scale ratio
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:miniera
concetti: similarity and scale ratio; congruence criteria; Pythagorean theorem; Euclid's theorems; scaling laws for areas and volumes
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Congruenza e similitudine”, with the example “Similitudine e rapporto fra aree”, and “Pitagora e teoremi di Euclide”
---
## [tit] The headframe and its shadow {#ombra}

In the Fodina Neel ten people extract ore and rare earths, and a rover carries the load to the colony {{colonia}}, 1.1 km away. Above the main shaft rises the headframe, the steel tower that holds the pulleys of the lift. Agostina Ferrante, the head of the mine, has to replace the cables and wants to know the height of the tower, but the original drawings have been lost. Ersilia Mancuso suggests that the class measure it with a shadow.

On a planet without air shadows are almost black, because the bright sky that lightens them on Earth is missing, and their edge is sharp: seen from here the star has an apparent diameter of about half that of the Sun seen from the Earth, and the penumbra is thin. Damiano Casadei plants a rod 1.50 m long vertically and measures its shadow: 2.10 m. At the same moment the shadow of the headframe measures 25.2 m.

## [tit] Similar triangles {#simili}

The rod, its shadow and the ray of light that grazes its tip form a right-angled triangle; the headframe, its shadow and the ray that grazes the top form another. The rays of the star arrive parallel, because the star is very far away, and form the same angle with the ground in both triangles; the rod and the headframe are vertical, and the right angle at the base is common. Two triangles with two pairs of equal angles are similar: they have the same shape, and all the sides of one are obtained from those of the other by multiplying them by one and the same number $k$, the similarity ratio.

Here $k=25.2/2.10=12$, and the height of the headframe is $12\cdot1.50=18.0$ m. The method is ancient: a tradition credits Thales with measuring the height of an Egyptian pyramid with the shadow of a stick.

## [tit] Congruence and similarity {#criteri}

Two congruent figures can be superimposed by a rigid motion: they have the same shape and the same measurements. Two similar figures have the same shape and proportional measurements; congruence is the special case $k=1$. To recognise two similar triangles there are three criteria, twins of those of congruence: two pairs of equal corresponding angles; three pairs of proportional sides; two pairs of proportional sides with the included angle equal. The first is the most convenient in the field, because angles are preserved even when lengths are difficult to measure, and it is the one used with the shadow.

Agostina asks for the result to be checked in another way. Damiano repeats the measurement an hour later, when the star is higher: the rod casts a shadow of 1.20 m, the headframe one of 14.4 m. The ratio is still 12, and the height still 18.0 m. Two independent measurements that agree make the result credible.

## [tit] The ramp and Pythagoras’ theorem {#rampa}

From the yard, a ramp goes down towards the working face: it covers 48 m horizontally and 14 m vertically. Agostina has to order the track, and she needs the length of the ramp. The profile of the ramp, with the horizontal stretch and the drop, forms a right-angled triangle, and Pythagoras’ theorem links the three sides: the square of the hypotenuse is equal to the sum of the squares of the other two sides,
$$c^2=a^2+b^2.$$
The ramp measures $\sqrt{48^2+14^2}=\sqrt{2304+196}=\sqrt{2500}=50$ m. The numbers 48, 14 and 50 are twice the triple 24, 7, 25, one of the Pythagorean triples, that is triples of integers that satisfy the relation.

The theorem also holds in reverse: if three sides satisfy $a^2+b^2=c^2$, the angle opposite the side $c$ is a right angle. The miners use it to check that the galleries are square: three marks at 3, 4 and 5 m guarantee a right angle without the need for a set square.

## [tit] The belt and Euclid’s theorems {#euclide}

The ore rises towards the yard on an inclined conveyor belt, 13 m long, which is the hypotenuse of a triangular frame with the right angle at the foot of the main support. A strut goes from the vertex of the right angle to the belt, perpendicular to it, and divides it into two stretches of 9 m and 4 m. Agostina wants to know how long the strut is and how long the two sides of the frame are.

Let $ABC$ be the frame, right-angled at $C$, with hypotenuse $AB=c=13$ m, and $H$ the foot of the altitude from $C$ to the hypotenuse, with $AH=p=9$ m and $HB=q=4$ m. The altitude divides the triangle into two right-angled triangles, $ACH$ and $CBH$, both similar to the whole triangle. The triangle $ACH$ has the angle at $A$ in common with $ABC$ and a right angle at $H$, as $ABC$ has at $C$: two equal angles are enough. By similarity, the ratio between the side $AH$ and the hypotenuse $AC$ of the small triangle is equal to that between the side $AC$ and the hypotenuse $AB$ of the large triangle, $p/a=a/c$, from which
$$a^2=c\,p,\qquad b^2=c\,q,\qquad h^2=p\,q.$$
The first two equalities are Euclid’s first theorem, the third is the second; the last comes from the similarity between $ACH$ and $CBH$.

With the numbers of the frame, $h=\sqrt{9\cdot4}=6$ m, $AC=\sqrt{13\cdot9}=\sqrt{117}\approx10.82$ m, $BC=\sqrt{13\cdot4}=\sqrt{52}\approx7.21$ m. The check with Pythagoras: $117+52=169=13^2$. Damiano observes that Euclid’s theorems require a right-angled triangle and the projections on the hypotenuse; used on any side or in a triangle without a right angle they give meaningless numbers.

::: figura calcolo-math-c11
{"w":560,"h":310,"items":[{"t":"poly","pts":[[50,246],[356,246],[356,42]],"c":"force2","close":1,"w":2.4},{"t":"poly","pts":[[356,246],[492,246],[356,42]],"c":"force","close":1,"w":2.4},{"t":"line","p":[356,42,356,246],"c":"force3","w":2.6},{"t":"poly","pts":[[343,246],[343,233],[356,233]],"c":"ax"},{"t":"poly","pts":[[345.18,49.21],[352.39,60.03],[363.21,52.82]],"c":"ax"},{"t":"text","p":[36,252],"s":"A","c":"ax","size":16,"a":"middle","i":true},{"t":"text","p":[506,252],"s":"B","c":"ax","size":16,"a":"middle","i":true},{"t":"text","p":[356,266],"s":"H","c":"ax","size":16,"a":"middle","i":true},{"t":"text","p":[356,33],"s":"C","c":"ax","size":16,"a":"middle","i":true},{"t":"text","p":[203,266],"s":"9 m","c":"force2","size":13,"a":"middle"},{"t":"text","p":[430,266],"s":"4 m","c":"force","size":13,"a":"middle"},{"t":"text","p":[346,158],"s":"6 m","c":"force3","size":13,"a":"end"},{"t":"text","p":[191,134],"s":"10.82 m","c":"force2","size":13,"a":"end"},{"t":"text","p":[436,140],"s":"7.21 m","c":"force","size":13,"a":"start"},{"t":"text","p":[271,290],"s":"13 m","c":"muted","size":13,"a":"middle"}]}
---
The frame, right-angled at $C$, to scale. The altitude $CH$ divides the 13-metre hypotenuse into two stretches of 9 and 4 metres and measures 6 metres; the three triangles $ABC$, $ACH$ and $CBH$ are similar.
:::

## [tit] Where the shadow does not reach {#pozzo}

The lift shaft is always in the dark, and its depth has to be measured in another way. The shaft has a square cross-section, 4.0 m wide. Damiano stands at the edge with his eye 1.60 m above the level of the edge and moves back until the line of sight that grazes the near edge reaches exactly the corner at the bottom of the opposite wall. In that position his eye is 0.25 m, horizontally, from the edge. The line of sight is the common hypotenuse of two similar right-angled triangles: a small one, with sides 1.60 m and 0.25 m above the edge, and a large one, with sides equal to the depth $D$ and to the width of the shaft, inside the shaft. The angles are equal because the line is the same and the sides are vertical and horizontal in both. Therefore
$$\frac{D}{4.0}=\frac{1.60}{0.25},\qquad D=25.6\ \text{m}.$$
Ersilia asks how much an error of one centimetre on the smallest distance weighs. With 0.24 m instead of 0.25 m the depth becomes 26.7 m, four per cent more: in a proportion the smallest measurement is the one to be taken with most care.

In the tool store, a room in the shape of a cuboid 6 m by 4 m by 3 m, Agostina has to fit a rigid pipe. The longest pipe that fits goes from a corner of the floor to the opposite corner of the ceiling. Pythagoras, applied twice, gives first the diagonal of the floor, $\sqrt{36+16}=\sqrt{52}$ m, then that of the room, $\sqrt{52+9}=\sqrt{61}\approx7.81$ m.

## [tit] The model of the mine {#plastico}

In Agostina’s office there is a model of the mine on a scale of 1 to 200: every length of the model is two hundred times smaller than the real one. The headframe of the model is $18/200=0.09$ m high, nine centimetres. The cross-section of a gallery, which in reality is a rectangle of 4 m by 3 m, in the model measures 2 cm by 1.5 cm.

Areas, however, shrink more. The cross-section of the gallery has an area of $12$ m² in reality and of $3$ cm² in the model, that is $0.0003$ m²: the ratio is $40{,}000=200^2$. For similar figures with linear ratio $k$, the perimeters are in the ratio $k$ and the areas in the ratio $k^2$, because every area is the product of two lengths and each is multiplied by $k$. For similar solids the volumes are in the ratio $k^3$: the ore store, which in reality contains $8000$ m³, in the model contains $8000/200^3=8000/8{,}000{,}000=0.001$ m³, that is one litre.

Damiano proposes using the model to estimate how much paint is needed for the real tower. The model requires 2 grams of paint; the real tower, with a surface $200^2$ times as large, requires $2\cdot40{,}000=80{,}000$ grams, eighty kilograms, if the thickness of the coat is the same.

## What remains {#bilancio}

Two triangles with two equal angles are similar, and their sides are in a fixed ratio; the shadow of a rod is thus used to measure a height that cannot be reached. Congruence is similarity with ratio one. Pythagoras’ theorem links the sides of a right-angled triangle, and its converse recognises a right angle from three lengths. The altitude to the hypotenuse divides a right-angled triangle into two triangles similar to the first, and from this come Euclid’s theorems: each side squared is the hypotenuse times its projection, and the altitude squared is the product of the two projections. Lengths scale with $k$, areas with $k^2$, volumes with $k^3$. Agostina orders cables for a tower of eighteen metres, with the margin that the regulations prescribe.

## Check questions {#controllo}

::: esercizio [blocco] Another shadow [medio]
A rod 2.0 m long casts a shadow of 3.5 m, and at the same moment the shadow of an aerial measures 21.0 m. How tall is the aerial?
>>> soluzione
Ratio $21.0/3.5=6$: the aerial is $6\cdot2.0=12$ m tall.
:::

::: esercizio [blocco] A frame with a known altitude [medio]
In a right-angled triangle the altitude to the hypotenuse measures 12 cm and divides the hypotenuse into two stretches, one of which measures 9 cm. Find the other stretch and the two shorter sides.
>>> soluzione
From the second theorem $q=h^2/p=144/9=16$ cm; the hypotenuse is 25 cm. Shorter sides: $\sqrt{25\cdot9}=15$ cm and $\sqrt{25\cdot16}=20$ cm. Check: $225+400=625=25^2$.
:::

::: esercizio [blocco] A model on a scale of 1 to 50 [medio]
A model on a scale of 1 to 50 reproduces a tank of 2 m³. What volume does the tank of the model have? And if the inner surface of the real tank is 9 m², how much does that of the model measure?
>>> soluzione
Volume: $2/50^3=2/125{,}000=1.6\cdot10^{-5}$ m³, that is 16 cm³. Surface: $9/50^2=0.0036$ m², that is 36 cm².
:::
