---
id: m16
titolo: The shadow in the school courtyard
sottotitolo: [sottotitolo] On the ground of the abandoned greenhouses the colony wants to build a tower, which in winter would cast a shadow on the school courtyard; the length of the shadow is the height divided by the tangent of the height of the star, and the assembly has to choose between a lower height, a greater distance or a few months of shadow at noon
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: right-angled triangle; tangent; inverse trigonometric functions; trigonometric inequalities; sinusoids, amplitude, period and phase
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Dai triangoli ai valori notevoli”, with the sub-paragraph “Ricavare un angolo da un rapporto”, and “Disequazioni goniometriche”; the measurements of the height of the star have been rounded to the degree
c-dom: (3.14159265-1.414)*year/(2*3.14159265)
---
## [tit] The greenhouses of Solse {#solse}

The Domus vitreae Solse were abandoned fifteen years ago, after a parasitic fungus had destroyed three harvests in a row. The light of the star, {{flux|2}} times that which the Earth receives from the Sun, was enough for the crops; the water, however, came from the colony, and carrying it cost a great deal. Among the broken frames some cultivated plants still grow, gone wild.

Now {{colonia}} wants to use the ground for a bioreactor tower 24 metres high, which would produce energy for the whole colony. Thirty metres from the chosen point, towards the pole, lies the school courtyard, where the children play in the middle of the day. Some parents fear that the tower will take the sun away from the courtyard, and the assembly asks Corrado Pallavicini to do the calculations. Ottavia Lanzoni and the class take part, because the courtyard is theirs.

## [tit] The length of the shadow {#ombra}

At noon the star stands in the direction of the equator, and the shadow of the tower points towards the pole, that is towards the courtyard. The tower, the shadow on the ground and the ray that grazes the top form a right-angled triangle, with the angle $e$ between the ray and the ground equal to the height of the star above the horizon. The length of the shadow is the leg adjacent to that angle:
$$L=\frac h{\tan e}.$$
Corrado has measured with the clinometer the height of the star at noon on the two extreme days of the year: about $32°$ on the shortest day and about $70°$ on the longest. The year lasts {{year|0}} days, and the planet’s axis, tilted by about 19 degrees, explains the difference of about 38 degrees between the two values.

On the longest day the shadow of the tower measures $24/\tan70°\approx8.7$ metres, and stays far from the courtyard. On the shortest day it measures $24/\tan32°\approx38.4$ metres, and covers the first eight metres of the courtyard.

## [tit] On which days {#giorni}

The noon shadow reaches the courtyard when it exceeds 30 metres, that is when $24/\tan e>30$, or $\tan e<0.8$. The critical height of the star is $\arctan0.8\approx38.7°$.

Nicolò Fabbriani describes the height of the star at noon in the course of the year with a sinusoid, between the two extreme values: mean level $(32+70)/2=51°$ and amplitude $19°$, with the day $d$ counted from the spring equinox:
$$e(d)\approx51°+19°\sin\Big(\frac{2\pi d}{{{year|0}}}\Big).$$
The condition $e<38.7°$ becomes $\sin(2\pi d/{{year|0}})<(38.7-51)/19\approx-0.65$. On the unit circle they are the points with ordinate less than $-0.65$, an arc at the bottom around $3\pi/2$, between $\pi+0.707$ and $2\pi-0.707$ radians. The arc is about $1.73$ radians, that is a little more than a quarter of the turn, and corresponds to about {{dom|0}} days out of {{year|0}}: for more than a quarter of the year, around the shortest day, the courtyard would be in shadow at noon.

## [tit] And at other times? {#ore}

A parent asks what happens in the morning, when the children go into school. Corrado explains that away from noon the star is lower and shifted towards east, and the shadow is longer but rotated. On the shortest day, three hours before noon, the star is about $25°$ above the horizon, and the shadow of the tower is $24/\tan25°\approx51.5$ metres long, pointing about $33°$ to the west of the direction of the pole.

The courtyard, 20 metres wide, extends for 10 metres to the right and to the left of the direction of the pole. The shadow, a strip that starts from the tower, crosses the line of the edge of the courtyard, 30 metres from the tower, at a point shifted sideways by $30\tan33°\approx19.5$ metres: outside the courtyard. At that time, in spite of its length, the shadow misses the courtyard. The complete calculation requires the directions of the star at every hour, and Corrado entrusts it to the class as a project for the following month.

## [tit] Three proposals {#proposte}

**A lower tower.** For the shadow never to reach the courtyard, even on the shortest day, the height must respect $h/\tan32°\le30$, that is $h\le30\tan32°\approx18.7$ metres. A tower of 18 metres, with one bioreactor fewer, would leave the courtyard in the sun all year round; the person in charge of the systems calculates that it would produce about a quarter less energy.

**A tower further away.** Keeping the 24 metres, the tower would have to stand at least 38.4 metres from the courtyard, that is 8.4 metres further south. The ground of the greenhouses allows it, but the tower would end up close to the boundary with the harbour road, and a permit would be needed from the colony’s fishers, who use that strip for their nets.

**Accepting the shadow.** The tower of 24 metres at the point planned would take the noon sun away from part of the courtyard for about {{dom|0}} days a year. At the other hours of the day, with the star lower and shifted towards east or towards west, the shadow would fall in different directions, and the calculation would have to be repeated hour by hour.

## [tit] The discussion {#discussione}

Ottavia points out to the class that mathematics has given precise answers to three questions: how long the shadow is on each day, on which days it reaches the courtyard, what height or what distance would avoid it. It has not answered the most important question, how much the sun in the courtyard is worth compared with the energy of the tower. On this question the parents, the people in charge of the systems and the children themselves have different opinions, and the decision belongs to the assembly.

The assembly votes for the second proposal: the tower stays 24 metres high and moves 9 metres south, with an agreement with the fishers for a new strip of ground for the nets. Nicolò works out that with the new distance, 39 metres, the shadow on the shortest day stops 60 centimetres from the courtyard.

## [tit] A rule for the future {#regola}

After the vote, Ottavia proposes to the assembly a general rule for future buildings, drawn from the case of the tower. For a building of height $h$ never to cast a shadow at noon on a common space at distance $d$ towards the pole, $h\le d\tan32°\approx0.62\,d$ must hold. A shed 10 metres from one of the colony’s vegetable gardens can be at most 6.2 metres high, a tower at 50 metres at most 31. The rule expresses with a single constant, the tangent of the minimum height of the star, a principle that the assembly discussed for a whole evening. Nicolò remarks that the constant depends on the latitude: in a colony closer to the pole the star would stay lower in winter, and the rule would be much stricter.

## What remains {#bilancio}

The length of the shadow of a vertical object is its height divided by the tangent of the height of the star, and the critical height is found with the arctangent. Describing the height of the star at noon with a sinusoid over the year, an inequality says for how many days the shadow exceeds a certain distance. Away from noon the shadow lengthens and rotates, and has to be followed with its components. Trigonometry measures the consequences of each proposal, the maximum height and the minimum distance; the weight to be given to light and to energy remains a choice for people.

## Check questions {#controllo}

::: esercizio [blocco] The shadow at mid-year [base]
At the equinox the star climbs at noon to about $51°$. How long is the shadow of the 24-metre tower?
>>> soluzione
$24/\tan51°\approx24/1.235\approx19.4$ metres: far from the courtyard.
:::

::: esercizio [blocco] The height of the star from a shadow [base]
A pole 3 metres high casts a shadow of 4 metres at noon. How high is the star above the horizon?
>>> soluzione
$\tan e=3/4=0.75$, so $e=\arctan0.75\approx36.9°$.
:::

::: esercizio [blocco] A minimum distance [base]
What minimum distance from the courtyard should a tower of 30 metres have, so as never to cast a shadow on it at noon?
>>> soluzione
On the shortest day the shadow is $30/\tan32°\approx48.0$ metres: the tower must stand at least 48 metres from the courtyard.
:::

::: esercizio [blocco] The rule of the angle [base]
With the rule $h\le d\tan32°$, what maximum height can a building 25 metres from a courtyard have?
>>> soluzione
$25\tan32°\approx25\cdot0.625\approx15.6$ metres.
:::
