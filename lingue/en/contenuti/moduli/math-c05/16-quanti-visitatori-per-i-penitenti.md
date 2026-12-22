---
id: m16
titolo: How many visitors for the penitentes
sottotitolo: [sottotitolo] The snow blades of the Paenitentes Veller are fragile and attract visitors and researchers; the colony writes the access rules as inequalities, discovers that every threshold has a cost for those who are left out and that the choice of the numbers is a shared decision
tipo: societa
livello: base
minuti: 25
luogo: raro:penitenti
concetti: systems of inequalities; discrete quantities and integer solutions; regions of the plane and linear constraints; linear inequalities; intervals, intersection and union
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Geometric constraints and discrete quantities” and “Review and connections”
---
## [tit] The blades of snow {#lame}

The Paenitentes Veller are blades of snow and ice up to 4.5 metres high, arranged in rows from east to west and tilted towards the midday star, 68 degrees above the horizon to the north. They form where the air is cold and dry, here {{Tc|0}} degrees on average: the ice passes directly into vapour, and in the hollows between the blades the reflected light is concentrated and digs faster than on the crests. On Earth penitentes grow in the Andes above 4000 metres; the images from the New Horizons probe suggest similar blades, hundreds of metres high, on Pluto.

At {{colonia}} the penitentes are the favourite destination for outings, and the place of study of the glaciologists. Every visit leaves traces, though: suits warm the air, footsteps break the thinnest blades, rovers raise dark dust that absorbs light and speeds up sublimation. The colony’s council has asked the school to help write a set of regulations, and Sveva Chiaramonti makes a lesson of it with Galeazzo Malaspina and the class.

## [tit] The first thresholds {#soglie}

Vanni Brancaleoni, the glaciologist, has estimated that the penitentes can stand at most 30 visitors a day without measurable damage, if each stays at least 2 metres away from the blades and if no group exceeds 6 people. Galeazzo translates the three conditions. With $v$ the number of visitors in a day, $d$ the distance from the blades in metres and $g$ the number of people in a group:
$$v\le30,\qquad d\ge2,\qquad g\le6.$$
They are simple inequalities, but a fourth immediately arises from them. If the groups are of 6 people and $n$ of them leave each day, we must have $6n\le30$, that is $n\le5$. The quantities are whole: there is no such thing as a sixth of a group, and the solution is $n\in\{0,1,2,3,4,5\}$.

## [tit] Who goes in {#chi}

The discussion heats up when it comes to dividing the 30 places. The glaciologists ask for at least 10 places a day for their measurements; the colonists ask for at least 12 places to remain open to everyone, because the penitentes are a common good. With $r$ the places for research and $p$ those for the public, the regulations must respect the system
$$r+p\le30,\qquad r\ge10,\qquad p\ge12.$$
Galeazzo draws the region in the plane, with $r$ on the horizontal axis and $p$ on the vertical one: a triangle with vertices at $(10,12)$, $(18,12)$ and $(10,20)$. Every point of the triangle with integer coordinates is a division that is allowed. The constraints leave 8 places to be assigned beyond the minimums, and the system by itself does not say to whom.

Sveva asks the class which criteria could be used. One proposal divides the 8 places in half: 14 for research and 16 for the public. Another assigns them all to the public on holidays and all to research on other days. A third lets the places not booked by the evening before pass to the other group. All of them respect the system; each expresses a different idea of balance.

Galeazzo also works out how many whole divisions the system for normal days allows. For $r=10$, $p$ goes from 12 to 20, nine possibilities; for $r=11$, eight; and so on up to $r=18$, where only $p=12$ is left. In all $9+8+\dots+1=45$ divisions. The council will choose only one of them, and the number shows how much room the constraints leave for discussion.

## [tit] The cost of a threshold {#costo}

Galeazzo notices an effect that strikes him. With the limit of 30, the thirtieth visitor goes in and the thirty-first stays out, even though the difference between 30 and 31 visits is, for the blades, imperceptible. Every sharp threshold creates a boundary between those inside and those outside, and those who are left just outside feel the exclusion as arbitrary. Vanni answers that the threshold claims something more modest: beyond a certain number of visits the damage grows, and somewhere the limit has to be fixed, even though between 30 and 31 the difference for the blades is minimal.

The class discusses alternatives to the sharp threshold. One is a lower limit on warm days, when sublimation is faster: a threshold that depends on a parameter, as in the inequalities discussed in class. Another is a draw among the requests in excess, which keeps the exclusion and makes it equal for everyone. A third is a contribution in hours of work for the maintenance of the tracks, which makes those who use the access most pay for it.

## [tit] Properties of good regulations {#proprieta}

Sveva asks the class to list the properties that access regulations should have, whatever the numbers. The first is consistency: the conditions must be able to hold together, at least on normal days, and the system must not be impossible. The second is monotonicity: if the total limit grows, no group must receive fewer places than before. The third is transparency: those who are left out must be able to check why, and thresholds written as inequalities make the check immediate. The fourth is revision: the numbers come from estimates, and the regulations must provide for when and how to change them, for example after a year of measurements on the penitentes. Galeazzo remarks that the first two properties can be verified with mathematics, the last two cannot: they concern the way in which a community takes and revises its decisions.

## The decision {#decisione}

The council approves regulations with a limit of 30 visitors on normal days and of 20 on the days when the weather station predicts fast sublimation; at least 10 places for research and at least 12 for the public on normal days, with the free places assigned the evening before to those who ask for them. On days with a reduced limit, the system $r+p\le20$, $r\ge10$, $p\ge12$ is impossible, because $10+12=22$ exceeds 20; the council then reduces the minimums to 8 and 10. Galeazzo notes that the impossible system has forced a new decision: the numbers showed that two reasonable requests could not be satisfied together.

Mirella, who took part in the discussion on behalf of the greenhouses, suggests publishing every month the number of actual visits beside the limit, so that anyone can check that the inequality has been respected. The council accepts the proposal.

## What remains {#bilancio}

A set of regulations is a system of inequalities, often with whole quantities. Mathematics shows which divisions are allowed, how many there are, and when the requests are incompatible. The choice within the region allowed, and the choice of the thresholds themselves, remain decisions of the community, which weighs the protection of the penitentes, the work of the researchers and everyone’s right to see the blades of snow.

## Check questions {#controllo}

::: esercizio [blocco] Smaller groups [base]
If the groups could not exceed 4 people, how many groups a day could be received with a limit of 30 visitors?
>>> soluzione
We need $4n\le30$, that is $n\le7.5$. With whole groups, at most 7 groups, for 28 visitors. Two places would remain free, unless a smaller group were formed.
:::

::: esercizio [blocco] Is this division allowed? [base]
Do the divisions $(r,p)=(12,15)$, $(9,20)$ and $(15,16)$ respect the system for normal days?
>>> soluzione
$(12,15)$: $27\le30$, $12\ge10$, $15\ge12$: allowed. $(9,20)$: it violates $r\ge10$. $(15,16)$: $31>30$, it violates the total limit. Only the first is allowed.
:::

::: esercizio [blocco] An impossible system [base]
Why is the system $r+p\le20$, $r\ge10$, $p\ge12$ impossible? Propose two changes to the minimums that make it possible.
>>> soluzione
From the last two conditions it follows that $r+p\ge22$, incompatible with $r+p\le20$. Minimums with a sum of at most 20 are enough, for example 8 and 12, or 10 and 10.
:::
