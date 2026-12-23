---
id: m17
titolo: A road near the camp
sottotitolo: The village asks the colony to slow down the rovers near a seasonal camp; stopping distances become the basis of an agreement between two communities
tipo: societa
livello: approfondisci
minuti: 40
luogo: sito:campo
concetti: reaction time and stopping distance; relation between velocity and displacement; deceleration and sign of the acceleration; piecewise motions; accelerations the body can bear
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraph “Reaction times, braking and road safety”; World Health Organization, Global status report on road safety (2023), on the relation between speed and the severity of pedestrians’ injuries; the agreement is invented
c-aa: 0.5*g
c-ab: 0.3*g
c-v1: (-2*aa*1.5+sqrt((2*aa*1.5)^2+4*2*aa*40))/2
c-k1: v1*3.6
c-v2: (-2*ab*1.5+sqrt((2*ab*1.5)^2+4*2*ab*40))/2
c-k2: v2*3.6
c-r5: (50/3.6)*1.5
c-b5: (50/3.6)^2/(2*ab)
c-s5: r5+b5
c-vi: sqrt((50/3.6)^2-2*ab*(40-r5))
c-ki: vi*3.6
---
## The request {#richiesta}

Every year, in the gathering season, some families of the {{villaggio}} move to a seasonal camp a few kilometres from the village, near the fern woods where they gather the young leaves. For two years the colony’s new rover track has passed a few hundred metres from the camp, and the children of the camp cross it to fetch water from the stream. In spring a rover braked sharply to avoid running down a boy who was running on the track. Nobody was hurt, but the council of elders of the village asked for a meeting with the council of the colony.

The request of the elders is simple and precise: that the rovers, near the camp, should go slowly enough to be able to stop if a child appears suddenly. Nari acts as interpreter, and Bruno Ferraz brings the data of the colony’s braking tests.

## What stopping in time means {#in-tempo}

Bruno starts from a concrete question: at what distance does a driver see a child who comes out onto the track from the ferns? On the stretch near the camp the vegetation reaches the edge of the track, and a child becomes visible, in the worst case, about forty metres from the rover. To stop in time, the stopping distance must be less than 40 metres.

The stopping distance is the sum of the reaction distance and the braking distance. For an unexpected obstacle the reaction time is longer than in a test on a track, where the driver is waiting for the signal: Bruno uses a second and a half, a value both prudent and realistic. On dry dirt the maximum deceleration of the rovers is about {{aa|2}} m/s²; after rain it falls to about {{ab|2}} m/s².

The maximum speed that makes it possible to stop in 40 metres is found by solving

$$ v\,t_r + \frac{v^2}{2a} = 40\ \mathrm{m} , $$

a quadratic equation in the speed. On the dry track the solution is about {{v1|1}} m/s, that is about {{k1|0}} km/h. On the wet track it is about {{v2|1}} m/s, that is about {{k2|0}} km/h. On that stretch the rovers had until then been travelling at up to 50 km/h.

## What happens at 50 km/h {#cinquanta}

At 50 km/h, that is at about 13.9 m/s, on the wet track, the stopping distance is about {{s5|0}} metres: {{r5|0}} during the reaction and {{b5|0}} during the braking. A rover that sees a child at 40 metres reaches the child before it has stopped. The relation between velocity and displacement also says at what speed the impact would take place: after the {{r5|0}} metres of the reaction, the rover has only the remaining metres in which to brake, and arrives at the child at about {{vi|1}} m/s, that is at about {{ki|0}} km/h.

The data collected on Earth by the World Health Organization and by many studies of road accidents say that the risk of serious or fatal injuries for a pedestrian grows very rapidly with the speed of the impact: a pedestrian struck at 30 km/h almost always survives, one struck at 50 km/h runs a much greater risk. For a child, smaller and lighter than an adult, the risk is higher. Bruno warns that the Earth’s statistics have to be applied with caution: rovers are different from cars, and the planet’s gravity is weaker. The general trend, however, is certain.

## The discussion {#discussione}

The elders listen to the numbers, translated by Nari, and ask questions that the settlers had not asked themselves. What happens at night, when the headlights light up only the track? In which seasons is the camp inhabited? Can the track be moved? The settlers, in turn, ask at which points the children cross most often and whether these can be marked.

The discussion brings out that the problem concerns physics, habits and responsibility together. Physics says what speed makes it possible to stop within a given distance, with given reaction times and given grips. It does not say what risk a community is willing to accept, or who should decide how to use a territory that both communities frequent. The elders recall that the camp existed many generations before the track; the settlers recall that the track connects the colony with a spring of water that the village needs too. Both observations are true, and neither of them settles the question by itself.

## The agreement {#accordo}

After three meetings, the two councils sign an agreement, written in the two languages. On the stretch of track that passes within a kilometre of the camp, during the gathering season, the maximum speed of the rovers is 30 km/h, a value that makes it possible to stop within 40 metres even on the wet track, with a margin. Two crossings, at the points indicated by the elders, are marked with coloured poles visible from far away and cleared of vegetation for thirty metres on each side, so as to increase the distance at which a driver sees people crossing. At night the rovers do not pass near the camp, except in emergencies. The colony undertakes to measure every year, with the inhabitants of the camp, whether the rules are respected, and to review the agreement if something changes.

Bruno notes in the safety register the numbers used, the hypotheses made and the sources, so that anyone, in the village or in the colony, can repeat the calculation. Nari translates those pages too.

## A year later {#anno-dopo}

At the end of the next gathering season, the two councils meet again to check the agreement. The colony brings the data of a small radar installed beside one of the crossings, which measured the speed of every rover in transit. Most of the rovers passed at between 25 and 30 km/h; one rover in ten exceeded the limit, almost always by a few kilometres per hour, and almost always at the beginning of the season. The inhabitants of the camp say that the children have learned to use the marked crossings, and that nobody has been in danger again.

The discussion a year later leads to two changes. The elders ask for the limit to be extended to the rainy season too, when some families return to the camp for a few days to repair the shelters, and the colony accepts. The colony proposes replacing the coloured poles with solar-powered lamps, visible even at dusk, and the village accepts in its turn. The braking numbers, in the meantime, have remained the same: the physics stays as it is, while the rules that two communities build on it can improve with experience.

## What the case teaches {#insegna}

The case shows how a simple law, the relation between speed and braking distance, can enter into a decision that concerns two communities with different histories. Physics offers a common language, which both sides can check, and turns a generic fear into numbers that can be discussed: forty metres of visibility, a second and a half of reaction, about two and a half metres per second squared of deceleration on the wet. The final choice remains a choice about living together, made by those who live in the territory and those who cross it, with the numbers on the table.

## Check questions {#controllo}

::: esercizio The limit of 30 km/h [medio]
At 30 km/h, on the wet track, with a reaction time of 1.5 s and a deceleration of {{ab|2}} m/s², what is the stopping distance? How much margin is left compared with 40 m?
>>> soluzione
30 km/h is about 8.33 m/s. Reaction: about 12.5 m. Braking: $8.33^2/(2 \times {{ab|2}}) \approx 14.4$ m. Stopping: about 26.9 m, with a margin of about 13 m.
:::

::: esercizio Seeing further [avanzato]
When the edges of the track are cleared of vegetation, the distance of visibility rises from 40 m to 70 m. What maximum speed would make it possible to stop in time on the wet track? Why does the agreement still keep the limit of 30 km/h at the crossings?
>>> soluzione
Solving $1.5\,v + v^2/(2 \times {{ab|2}}) = 70$ we obtain about 15.1 m/s, that is about 54 km/h. The agreement keeps the lower limit because it takes account of night, of fog, of distracted drivers and of children who may also come out away from the crossings: a large safety margin is a shared choice, more than a result of the calculation.
:::
