---
id: m14
titolo: The bend on the mine road
sottotitolo: A design case on the tightest bend of the mine road, among centripetal force, banking, mud and side wind, with three solutions compared
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: centripetal force; banked curves; static friction and the threshold of sliding; inclined plane and resolution of forces; constraint reactions; quadratic drag
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Dynamics of circular motion” and “Inclined plane”; design of the mine road, harbour archive of {{colonia}}; invented data for the case, with friction coefficients typical of tyres on wet rock and on mud
c-v: 25/3.6
c-fc: 12000*(25/3.6)^2/40
c-vfl: sqrt(0.3*g*40)
c-vflk: sqrt(0.3*g*40)*3.6
c-th: atan((25/3.6)^2/(40*g))*180/pi
c-vb: sqrt(40*g*(sin(atan((25/3.6)^2/(40*g)))+0.3*cos(atan((25/3.6)^2/(40*g))))/(cos(atan((25/3.6)^2/(40*g)))-0.3*sin(atan((25/3.6)^2/(40*g)))))
c-vbk: sqrt(40*g*(sin(atan((25/3.6)^2/(40*g)))+0.3*cos(atan((25/3.6)^2/(40*g))))/(cos(atan((25/3.6)^2/(40*g)))-0.3*sin(atan((25/3.6)^2/(40*g)))))*3.6
c-fm: 0.3*12000*g
c-fw: 0.5*pPa*0.029/(8.314*T)*15*10^2
c-vw: sqrt(2*0.3*12000*g/(pPa*0.029/(8.314*T)*15))
c-fw8: 0.5*pPa*0.029/(8.314*T)*15*8^2
---
## The bend at the spur {#curva}

The road that connects the harbour of {{colonia}} with the working mine, on the inland plateau, climbs along a valley and, half-way, goes round a spur of rock with a tight bend, 40 metres in radius. Every day the ore lorries, twelve tonnes fully loaded, go round the bend at an expected speed of 25 kilometres per hour, about {{v|2}} m/s. The bend is flat, and in the rainy season the basalt surface is covered with a fine mud that reduces the coefficient of static friction of the tyres to about 0.3. In one year, three lorries went off the road on that bend, fortunately without anyone being hurt.

Farida Nazari has to propose a change. The case follows her reasoning: what holds a lorry on a bend, what changes with banking, and what no banking can solve.

## What holds the lorry on the bend {#centripeta}

A lorry going round a bend at constant speed has an acceleration directed towards the centre of the bend, of magnitude $v^2/r$. By the second law, the resultant of the forces on the lorry must be directed towards the centre and equal to $m\,v^2/r$: it is the centripetal force. On a flat bend the lorry is acted on by its weight, the normal force of the road and the friction of the tyres; the weight and the normal force are vertical, and balance. The only horizontal force is the friction, and it falls to it to supply the whole centripetal force.

At {{v|2}} m/s, for a lorry of twelve tonnes, the centripetal force is about {{fc|0}} N. The friction is static, because the tyres roll without sliding sideways, and can reach at most $\mu_s\, m g$, about {{fm|0}} N on mud. At the expected speed there is an ample margin. The maximum speed, beyond which friction is no longer enough, is obtained by equating the centripetal force to the threshold of the friction, $v_{max} = \sqrt{\mu_s\, g\, r}$, about {{vfl|1}} m/s, that is about {{vflk|0}} km/h. The mass of the lorry disappears from the result: an empty lorry and a loaded one have the same maximum speed.

## First solution: banking {#sopraelevazione}

The classic solution is to incline the road towards the inside of the bend. On a road banked at an angle $\theta$, the normal force is perpendicular to the inclined surface, and so has a horizontal component directed towards the centre. The normal force contributes to the centripetal force, and friction has to supply a smaller part of it.

There is a speed for which the normal force is enough by itself, and friction is not needed at all. Splitting the normal force, the vertical component balances the weight and the horizontal one supplies the centripetal force:

$$ N\cos\theta = m g , \qquad N\sin\theta = \frac{m v^2}{r} \qquad\Rightarrow\qquad \tan\theta = \frac{v^2}{r\, g} . $$

For the expected speed of 25 km/h and a radius of 40 m, the angle is about {{th|1}} degrees. At that speed the lorry would go round the bend even on a road of perfectly smooth ice. At different speeds friction goes back to work, inwards if the lorry goes faster, outwards if it goes more slowly. With the banking of {{th|1}} degrees and the mud, the maximum speed rises to about {{vb|1}} m/s, about {{vbk|0}} km/h, against the {{vflk|0}} of the flat bend.

Banking has a limit at the low end. A lorry standing on the bend, because of a breakdown, tends to slide inwards down the slope, and static friction holds it only if the tangent of the angle stays smaller than the coefficient. With an angle of {{th|1}} degrees, the tangent is about 0.13, much less than 0.3: the stationary lorry stays in its place even on mud.

## The problem that remains: the wind {#vento}

The report on the accidents, however, contains a detail that changes the picture: in all three cases a strong wind was blowing from the valley, striking the lorries from the side. In the planet’s dense air, a side wind of 10 m/s, on a side of about 15 square metres with a drag coefficient close to 1, pushes the lorry with about {{fw|0}} N. It is more than twice the centripetal force, and slightly exceeds the whole threshold of the friction on mud.

The calculation shows that, on mud, a lorry standing on a flat road begins to slide sideways with winds above about {{vw|1}} m/s, whatever the bend. Banking helps little: it inclines the road by a few degrees, and the push of the wind stays almost horizontal. If the wind blows from the inside of the bend towards the outside, it adds to the demand for centripetal force; if it blows from the outside, it is subtracted, but a slow or stationary lorry, on a banked road, would be pushed inwards. In both cases the road by itself is not enough.

## Second solution: a windbreak {#frangivento}

A windbreak wall along the side of the bend exposed to the valley reduces the speed of the wind on the road. A solid wall as high as the lorries protects the stretch immediately behind it well, but creates eddies that, some tens of metres away, produce irregular gusts; a perforated wall, with about half of its surface open, slows the wind down more uniformly. Farida estimates that a perforated wall reduces the wind on the road to about half. The force, which grows with the square of the velocity, falls to a quarter: for a valley wind of 10 m/s, from about {{fw|0}} N to about a quarter of that value.

## Third solution: a closing rule {#regola}

The third measure costs little and always works: closing the bend to lorries when the valley wind exceeds a threshold. The weather station already has an anemometer on the ridge. With the windbreak and the banking, Farida proposes setting the threshold at 8 m/s on the unprotected stretch, where the wind pushes a lorry with about {{fw8|0}} N, leaving a sufficient margin compared with the friction available on mud.

## The proposal {#proposta}

The final design combines the three solutions: banking of {{th|0}} degrees, a perforated windbreak wall on the valley side, closure of the bend with a valley wind above 8 m/s and mud. None of the three, by itself, would have prevented all three accidents. Banking solves the problem of the centripetal force, the windbreak and the rule that of the wind, which on the planet, with its dense air, weighs more than the bend itself.

## Questions for discussion {#domande}

::: esercizio The dry bend [base]
With the road dry, the coefficient of static friction of the tyres on basalt is about 0.7. What maximum speed does the flat bend allow?
>>> soluzione
$v_{max} = \sqrt{0.7 \times {{g|2}} \times 40} \approx 15.9$ m/s, about 57 km/h.
:::

::: esercizio Banking for fast lorries [medio]
If the bend were taken at 40 km/h, what banking angle would make friction superfluous? What problem would that angle create for a lorry standing on mud?
>>> soluzione
$\tan\theta = (40/3.6)^2/(40 \times {{g|2}}) \approx 0.34$, that is about 19 degrees. The tangent exceeds the coefficient of 0.3: a lorry standing on mud would slide towards the inside of the bend.
:::
