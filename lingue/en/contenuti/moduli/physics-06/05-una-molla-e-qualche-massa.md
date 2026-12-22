---
id: m05
titolo: One spring and a few masses
sottotitolo: A quick laboratory beside the cairn on the track, to check Hooke’s law and calibrate a dynamometer with the planet’s gravity
tipo: laboratorio
livello: base
minuti: 30
luogo: minore:cippo
concetti: elastic force and Hooke's law; weight and mass; force as interaction; free-body diagram; second law of dynamics
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraph “The forces you will meet most often”; R. Hooke, Lectures de Potentia Restitutiva, or of Spring (1678); the measurements are invented
c-p1: 0.1*g
c-k1: 24.95
c-xe: 0.5*9.81/k1*100
c-xp: 0.5*g/k1*100
c-mm: k1*0.123/g
---
## The question {#domanda}

Along the track that leads to the mine, a cairn of stones marks the point where the teams stop to check their sledges. Léo Marchand takes there a box with a steel spring, a stand, a ruler and five masses of a hundred grams, and an idea: to build a dynamometer calibrated with the planet’s gravity, because the one in the workshop, bought on Earth, shows forces in Earth kilograms-force. To do so he must first check that the spring follows Hooke’s law, that is that its extension is proportional to the force.

## Hooke’s law {#hooke}

In 1678 the Englishman Robert Hooke published a law that he had announced two years earlier in the form of a Latin anagram, to make sure of its priority without revealing it: ut tensio, sic vis, that is, as the extension, so the force. A spring stretched by a length $x$ with respect to its rest length exerts a restoring force proportional to the extension:

$$ F = k\,x , $$

where $k$, the spring constant, is measured in newtons per metre and characterises the individual spring. A stiff spring has a large constant, a soft spring a small one. The law holds for extensions that are not too large; beyond a certain limit the spring is permanently deformed, and stays longer even after the load has been removed.

## The procedure {#procedura}

1. The spring is hung from the stand and the position of its lower end is read on the ruler, without masses.
2. A 100-gram mass is hung on, and we wait for it to stop oscillating. The position is read again.
3. The masses are added one at a time, up to five, reading the position each time.
4. The masses are removed one at a time, checking that the spring returns to the same positions.

When the hanging mass is at rest, its free-body diagram contains two forces: the weight, downwards, and the force of the spring, upwards. The mass is at rest, and the two forces balance: the force of the spring is equal to the weight, $kx = mg$. With the planet’s gravity, every 100-gram mass weighs about {{p1|3}} N.

## The results {#risultati}

| Mass (kg) | Weight on the planet (N) | Extension (cm) |
|---|---|---|
| 0.10 | 0.916 | 3.7 |
| 0.20 | 1.832 | 7.3 |
| 0.30 | 2.748 | 11.0 |
| 0.40 | 3.664 | 14.6 |
| 0.50 | 4.580 | 18.4 |

When the force is plotted as a function of the extension, the five points lie on a straight line that passes, within the uncertainties, through the origin. The slope, that is the spring constant, is about {{k1|1}} N/m. The readings made while removing the masses coincide with those made while adding them, to within a millimetre: the spring is working in its elastic range, and Hooke’s law describes it well.

::: figura libro-molla
{"w":720,"h":310,"items":[{"t":"line","p":[60,30,180,30],"c":"ax","w":3},{"t":"spring","p":[120,30,120,160],"n":9,"amp":11,"c":"force2"},{"t":"rect","p":[90,160,60,50],"c":"body","s":"m"},{"t":"line","p":[70,110,175,110],"c":"muted","dash":true,"w":1.2},{"t":"text","p":[182,114],"s":"natural length","c":"muted","size":12,"a":"start"},{"t":"arrow","p":[200,110,200,160],"c":"force3","w":2,"head":9},{"t":"text","p":[210,142],"s":"x","c":"force3","a":"start","size":15},{"t":"arrow","p":[60,185,60,125],"c":"force","s":"F","sub":"e","off":[-16,10]},{"t":"axes","o":[350,270],"x":[340,"x (cm)"],"y":[230,"F (N)"],"sx":30,"sy":10,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"]],"yt":[[5,"5"],[10,"10"],[15,"15"]]},{"t":"plot","o":[350,270],"sx":30,"sy":10,"pts":[[0,0],[8,16]],"c":"force"},{"t":"plot","o":[350,270],"sx":30,"sy":10,"pts":[[8,16],[9,17.2],[10,17.9],[10.6,18.2]],"c":"force4","dash":true,"s":"beyond the elastic limit","dx":-20,"dy":-14,"a":"end"},{"t":"text","p":[470,150],"s":"slope k","c":"force","size":13}]}
---
On the left, a spring stretched by $x$ from its natural length by a hanging mass; the elastic force $\vect F_e$ is directed upwards. On the right, the magnitude of the force as a function of the extension: a straight line of slope $k$ as long as Hooke’s law holds, then a curve when the elastic limit is exceeded.
:::

## The dynamometer {#dinamometro}

With the constant known, the spring becomes an instrument for measuring forces. Léo glues a scale in newtons beside the ruler: every centimetre of extension corresponds to about 0.25 N. The dynamometer calibrated in this way measures forces on any planet, because Hooke’s law depends only on the spring. If Léo wants to use it to measure masses, instead, he has to divide the force by the local gravity: calibrated in kilograms with the planet’s gravity, it would show wrong values on Earth.

The workshop dynamometer, calibrated on Earth, shows the problem well. With the half-kilogram mass hung on, on Earth Léo’s spring would stretch by about {{xe|1}} cm; on the planet it stretches by about {{xp|1}} cm. A dynamometer with a scale in kilograms calibrated on Earth would show here about 467 grams instead of 500. The force measured is right; its translation into mass is not.

## Two springs together {#combinazioni}

Léo also tries combining two equal springs, each with the constant measured. Hung one below the other, in series, the two springs carry the same mass and are stretched by the same force, the weight of the mass: each one stretches as much as it would by itself, and the total extension doubles. The pair in series behaves like a single spring with half the constant. Side by side, in parallel, the two springs share the load: each one carries half the weight, stretches by half as much, and the pair behaves like a spring with twice the constant.

The two rules also hold for different springs. In parallel the constants are added, $k = k_1 + k_2$, because the forces add up for the same extension. In series the inverses are added, $1/k = 1/k_1 + 1/k_2$, because the extensions add up for the same force. The softer spring dominates the series, and the stiffer one dominates the parallel.

The suspensions of the workshop’s rovers use both combinations. The four springs of the wheels work in parallel, and together carry the weight of the rover; the tyre of each wheel, which in its turn is compressed like a spring, works in series with the suspension spring. Yusuf uses the two rules to choose the replacement springs: a more heavily loaded rover, with the same ground clearance, needs springs that are stiffer in proportion to the load.

## What may go wrong {#errori}

Three mistakes are frequent. The first is reading the position while the mass is still oscillating: the spring then passes through positions higher and lower than that of equilibrium. It is best to wait until it stops, or to read the mean position of the oscillations. The second is forgetting the weight of the spring itself and of the hook, which stretches the spring even before the masses are hung on: for this reason the extension is measured with respect to the initial position, without masses, instead of with respect to the length of the spring lying on the table. The third is loading the spring too much. Léo, out of curiosity, hangs on a mass of one kilogram: the spring stretches by almost forty centimetres and, once the mass has been removed, stays half a centimetre longer. It has gone beyond its elastic limit, and the spring, for future measurements, has to be calibrated again.

## Check questions {#controllo}

::: esercizio An unknown mass [base]
With the spring of constant {{k1|1}} N/m, a hanging stone produces an extension of 12.3 cm on the planet. What is its mass?
>>> soluzione
The force is $24.95 \times 0.123 \approx 3.07$ N; the mass is $3.07/{{g|2}} \approx {{mm|3}}$ kg.
:::

::: esercizio Two springs [medio]
Two equal springs, each of constant 25 N/m, support a mass together, side by side. What is the constant of the system? And if they were hung one below the other?
>>> soluzione
Side by side, each one carries half the weight with the same extension: the overall constant is 50 N/m. One below the other, each one carries the whole weight and stretches as if it were alone, and the total extension doubles: the overall constant is 12.5 N/m.
:::
