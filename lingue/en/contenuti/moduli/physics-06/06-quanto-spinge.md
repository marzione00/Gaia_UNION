---
id: m06
titolo: How hard it pushes
sottotitolo: From the almost impalpable desert wind to the impact of a meteorite and to the star that holds the planet, a scale of forces estimated with the second law and a few hypotheses
tipo: stima
livello: applica
minuti: 30
luogo: minore:meteorite
concetti: second law of dynamics; force as interaction; resistance of the medium; weight and mass; force as a vector and resultant
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “Second law: force, mass and acceleration” and “The forces you will meet most often”; the estimates for the planet use the data of its record
c-rh: pPa*0.031/(8.314*T)
c-qw: 0.5*rh*20^2
c-fw: 1.2*qw*2
c-fe: 1.2*0.5*1.2*20^2*2
c-fm: 1*5000^2/(2*0.5)
c-gc: 6.674e-11*70*70/1
c-ms: M
c-vo: 2*pi*a*1.496e11/(year*86400)
c-fs: ms*vo^2/(a*1.496e11)
c-th: 20000*g/1000
c-td: 20000*(g+100^2/(2*1000))/1000
---
## A meteorite in the sand {#meteorite}

On the plain to the east of the plateau, the children of the colony found an iron meteorite as big as a mandarin, half buried in the hard ground, at the centre of a small hollow. Léo Marchand wonders with what force it struck the ground. The question is difficult to measure and easy to estimate, with the second law and a hypothesis about the distance in which the meteorite stopped. From there the group widens the question to a scale of forces, from the smallest that the colony knows to the largest.

## The impact {#urto}

The meteorite has a mass of about one kilogram, perhaps a little more. The planet’s atmosphere, which is very thin, braked it little: let us suppose that it arrived at the ground at about five kilometres per second. It stopped while digging the hollow, in a distance of about half a metre. If the deceleration were constant, the relation between velocity and distance would give an acceleration $v^2/(2d)$, and the second law an average force

$$ F = m\,\frac{v^2}{2d} \approx {{fm}}\ \mathrm{N} , $$

tens of millions of newtons, applied for a fraction of a thousandth of a second. It is an enormous force for an object of one kilogram, and it is the reason why the iron of the meteorite was deformed and the ground around it melted into small drops of glass. Every hypothesis of the estimate may be wrong by a factor of two or three, but the order of magnitude is robust.

## The wind that hardly pushes {#vento}

At the opposite extreme, among the forces that the colony meets every day, there is that of the wind on the solar panels. The force of the air on a surface exposed to the wind grows with the density of the air and with the square of the speed of the wind. The planet’s air has a pressure of a few hundredths of the Earth’s and a high temperature, and its density is about {{rh|3}} kilograms per cubic metre, less than a tenth of that of the Earth’s air at sea level. A wind of 20 m/s, a strong gust, produces on the surface a pressure of about $\tfrac12 \rho v^2 \approx {{qw|0}}$ pascals. On a panel of two square metres, with a shape coefficient of about 1.2, the force is about {{fw|0}} N, the weight of a couple of bottles of water.

On Earth, the same wind on the same panel would push with about {{fe|0}} N, the weight of an adult. It is the reason why the colony’s panels are fixed with light supports, and why desert storms are feared for the sand they carry more than for the force of the wind.

## Everyday forces {#quotidiane}

Between the two extremes there are the forces that the settlers know with their bodies. A person pushing a heavy trolley exerts a few hundred newtons; a mechanic tightening a bolt with a long spanner, a few hundred newtons at the end of the spanner. The weight of a person of seventy kilograms, on the planet, is about 640 newtons. The workshop winch pulls rovers with two thousand newtons; the motor of a rover on a climb pushes with a few thousand. The ropes that hold the cage of the mine withstand tens of thousands of newtons.

## The shuttle that comes down from orbit {#navetta}

Another large force, which the colony sees almost every month, is the thrust of the engines of the supply shuttle when it lands on the pad. The shuttle, fully loaded, has a mass of about twenty tonnes. To stay suspended in mid-air, motionless above the pad, the engines have to balance its weight: the thrust is $m\,g$, about {{th|0}} kN, almost two hundred thousand newtons.

The descent requires more. The shuttle arrives above the colony at about a hundred metres per second and has to stop within one kilometre of height. Supposing a constant deceleration, the relation between velocity and distance gives $a = v^2/(2d)$, five metres per second squared, and the second law, written with the positive direction upwards, gives a thrust $m\,(g + a)$, about {{td|0}} kN. The planet’s thin atmosphere brakes the shuttle very little, and almost all the work falls to the engines: on a planet with a dense atmosphere, a parachute would do a large part of the braking.

## Tiny forces {#minuscole}

Below the threshold of the wind on the panels there are forces that nobody feels. Two settlers of seventy kilograms, sitting a metre apart, attract each other by gravity with a force of about {{gc}} N: less than a millionth of a newton. It is universal gravitation, which acts between all bodies that have mass, but which becomes important only when at least one of the two bodies has an enormous mass, like a planet. At the end of the eighteenth century Henry Cavendish managed to measure forces of this order between lead spheres, with a torsion balance shut in a room to avoid draughts.

## Gigantic forces {#gigantesche}

At the top of the scale there is the force with which the star attracts the planet. A direct measurement is impossible, and it is estimated with the second law from the motion of the planet. The planet, with a mass of about {{ms}} kilograms, travels along an almost circular orbit of {{a|3}} astronomical units in {{year|1}} Earth days, at about {{vo|0}} m/s. Its centripetal acceleration is $v^2/r$, and the force that produces it is mass times acceleration:

$$ F = M\,\frac{v^2}{r} \approx {{fs}}\ \mathrm{N} . $$

It is the force of gravity of the star on the planet, and by the third law also that of the planet on the star.

## The scale {#scala}

Between the attraction of two settlers and that of the star on the planet there are about thirty orders of magnitude. The second law serves to estimate them all in the same way: we estimate a mass, we estimate an acceleration, and we multiply. Sometimes the acceleration is obtained from a velocity and a stopping distance, as for the meteorite; sometimes from an orbit, as for the planet; sometimes from the equilibrium with another known force, as for weight. The same equation, $F = ma$, connects a panel vibrating in the wind with a planet revolving around its star.

## Check questions {#controllo}

::: esercizio A slower meteorite [base]
If the meteorite had arrived at 2 km/s and had stopped in 0.2 m, what would the average force have been?
>>> soluzione
$F = 1 \times 2000^2/(2 \times 0.2) = 10^7$ N, ten million newtons.
:::

::: esercizio The panel on Earth and here [medio]
How many times weaker is the push of the wind on the panel on the planet, compared with the Earth, for the same wind? On what quantity does the ratio depend?
>>> soluzione
The ratio is about ${{fe|0}}/{{fw|0}} \approx 17$. It depends only on the ratio between the densities of the air, because speed, area and shape coefficient are the same.
:::
