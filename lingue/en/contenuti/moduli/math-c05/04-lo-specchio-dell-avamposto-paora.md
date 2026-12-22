---
id: m04
titolo: The mirror of the Excubitorium Paora
sottotitolo: [sottotitolo] A glaciologist who measures how much light the snow sends back uses a mirror to explain why multiplying by a negative number reverses the direction of an inequality, and where the picture of the mirror stops being of help
tipo: analogia
livello: base
minuti: 25
luogo: sito:avamposto
concetti: order and direction of the inequality; transformations that keep or reverse the direction; linear inequalities; intervals, intersection and union
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Order, transformations and domain” and “From the condition to the real line”
c-alb: albedo
---
## [tit] The light that comes back {#albedo}

The Excubitorium Paora, a kilometre and a half from {{colonia}}, houses six researchers who study the albedo of the snow and the energy balance, and the endemic species Hexapolulia nivalis. Albedo is the fraction of the light received that a surface sends back: for the planet as a whole it is about {{alb|2}}, for fresh snow far more, for dark rock far less. Vanni Brancaleoni, the glaciologist of the outpost, spends his days among radiometers pointed at the sky and at the ground, and compares the light that arrives with the light that leaves.

Sveva Chiaramonti takes the class to the outpost. Galeazzo Malaspina tells Vanni that in class he got lost over one rule: why, when we divide by a negative number, is the direction of an inequality reversed? Vanni takes a laboratory mirror and stands it upright on the table, at right angles to a graduated ruler.

## [tit] The mirror on the line {#specchio}

The ruler represents the number line, with zero exactly where the mirror touches the table. Vanni places one die on 2 and another on 5, to the right of the mirror. The die on 2 is closer to the mirror, the one on 5 further away: $2<5$. In the mirror the images of the two dice appear on the other side, at $-2$ and at $-5$. Now the image of the further die, the one at $-5$, lies further to the left: $-5<-2$, that is $-2>-5$.

The mirror has left the distances from zero unchanged and has changed the side, and by changing the side it has reversed the order, because on the left half of the line a number is smaller the further it is from zero. Multiplying by $-1$ does exactly this: it sends every number to its opposite, reflecting the line about zero. This is why from $a<b$ it follows that $-a>-b$.

Multiplying by any negative number, such as $-3$, is equivalent to multiplying by 3 and then by $-1$. Multiplying by 3 stretches the line without changing the order, like a magnifying lens; multiplying by $-1$ reflects it. The overall result reverses the order. Galeazzo tries with $-3x\ge9$: dividing by $-3$ is multiplying by $-\tfrac13$, that is shrinking and then reflecting, and the direction is reversed: $x\le-3$.

## [tit] The moves that do not reflect {#mosse}

Vanni moves both dice three notches to the right: now they are on 5 and on 8, and the first is still to the left of the second. Adding the same number is a rigid shift of the line, which preserves the order. Then he doubles their distances from zero, taking them to 10 and to 16: the order remains. Multiplying by a positive number is an enlargement, which also preserves the order. Among the elementary operations only multiplication by a negative number, and therefore division by a negative number, involves the mirror.

The picture also explains a case that seemed strange to Galeazzo. Multiplying by zero squashes the whole line into zero, as if the mirror became a point: two different numbers become equal, and the order is lost. From $2<5$ we obtain $0<0$, which is false. This is why multiplication by zero is forbidden in inequalities as in equations, and division even more so.

## [tit] Intervals in the mirror {#intervalli}

Vanni lays on the ruler a strip of coloured paper that covers the numbers between 1 and 3, with a solid edge at 1 and a dashed edge at 3: the interval $[1;3)$. In the mirror the strip appears between $-3$ and $-1$, with the solid edge at $-1$ and the dashed one at $-3$: the interval $(-3;-1]$. Each end point keeps its own type, included or excluded, but the two end points change places. Galeazzo recalls the chain of inequalities seen in class: $1\le x<3$ multiplied by $-1$ becomes $-3<-x\le-1$, exactly the image in the mirror.

Sveva ends the visit with a question: what happens if we put two mirrors one after the other? Galeazzo answers that the second reflection puts the order right again, just as multiplying twice by $-1$ is equivalent to multiplying by 1. Two reversals cancel, and the direction goes back to the starting one.

## [tit] Where the mirror does not reach {#limiti}

Sveva asks the class to look for the limits of the analogy. The first is that the mirror reflects about zero only if we place it on zero. Multiplying by $-1$ always reflects about zero, while a mirror moved to another point would represent another transformation, $x\mapsto2c-x$, which also reverses the order but moves the numbers in a different way.

The second limit concerns non-linear operations. Squaring escapes all three families, shift, enlargement and reflection, because it folds the line at zero, bringing the negative half over the positive one, and mixes up the order. Among positive numbers it preserves it, among negative ones it reverses it, and comparing a negative with a positive it may do either. This is why with inequalities involving radicals we must check the signs before squaring: the mirror is not enough to predict what happens.

The third limit is that the mirror shows only known numbers. In an inequality with a parameter, such as $ax>2$, the sign of $a$ is unknown, and it remains to be established whether the mirror is there. The picture then suggests the method: separate the case with the mirror, $a<0$, from the one without it, $a>0$, and from the one in which the line is squashed, $a=0$.

## [tit] An exercise with the mirror {#esercizio}

Before they leave, Vanni sets an exercise to be done with the mirror. On the ruler he places a strip of paper that covers the numbers greater than 2, with a solid edge at 2: the half-line $[2;+\infty)$. In the mirror a strip appears that covers the numbers less than $-2$, with a solid edge at $-2$: the half-line $(-\infty;-2]$. Galeazzo writes it as an inequality: from $x\ge2$, multiplying by $-1$, we obtain $-x\le-2$. The half-line to the right has become a half-line to the left, and the included end point has stayed included. The mirror, which sends right to left, also sends positive infinity to negative infinity.

## What remains {#bilancio}

The operations applied to the two sides of an inequality are transformations of the line. Shifts and enlargements preserve the order; reflection about zero, that is multiplication by $-1$, reverses it, and with it multiplication and division by any negative number. Squashing the line into zero destroys the order. Vanni’s mirror makes visible the rule of reversal and the exchange of the end points of an interval, and stops being of help when the operations fold the line or when the sign of a factor is unknown. Before setting off, Galeazzo asks Vanni how much light the mirror sends back: almost all of it, Vanni answers, far more than the whitest snow.

## Check questions {#controllo}

::: esercizio [blocco] The die in the mirror [base]
Two dice are on $-1$ and on 4. Where do their images appear in the mirror placed at zero, and which inequality between the images corresponds to $-1<4$?
>>> soluzione
The images appear at 1 and at $-4$. Since $-4<1$, the inequality between the images is $1>-4$, that is $-(-1)>-4$: the direction has been reversed, as multiplication by $-1$ predicts.
:::

::: esercizio [blocco] Reflecting an interval [base]
Which interval is the image of $(-2;5]$ in the mirror? Write the corresponding chain of inequalities.
>>> soluzione
The image is $[-5;2)$. From $-2<x\le5$, multiplying by $-1$, we obtain $2>-x\ge-5$, that is $-5\le-x<2$. The end points change places and each keeps its own type.
:::

::: esercizio [blocco] The mirror and the square [base]
Why can we conclude from $-3<2$ neither $9<4$ nor, in general, that squaring reverses the order?
>>> soluzione
Squaring takes $-3$ to 9 and 2 to 4, and $9>4$: here the order has been reversed. Between two positive numbers, however, squaring preserves it, as in $2<3$ and $4<9$. Squaring folds the line instead of reflecting it, and its effect depends on the signs of the numbers compared.
:::
