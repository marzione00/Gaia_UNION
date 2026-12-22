---
id: m11
titolo: The focus of reflectors
sottotitolo: [sottotitolo] A dialogue in the abandoned greenhouses, among lamps that consumed more energy than the harvest was worth, on the shape of their reflectors: the parabola as the locus of the points equidistant from a focus and a directrix, the position of the lamp and the completion of the square that finds vertex and focus
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:serre-abbandonate
concetti: parabola, focus and directrix; reduction to canonical form; geometric locus; distance between two points; distance of a point from a line
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Parabola: equidistanza da punto e retta” and “Riduzione delle coniche alla forma canonica”; the dialogue is invented
c-fl: flux
---
## The scene {#scena}

The Domus vitreae Arne were abandoned six years ago, after a parasitic fungus had destroyed three harvests in a row. The flux of the star, {{fl|2}} times that which the Earth receives from the Sun, made it necessary to light the crops with lamps, and the energy cost more than the harvest. The frames are broken, and a few plants of the old crops have gone wild again.

Isotta Vannucci, the grower of the Domus vitreae Orara, wants to recover the reflectors of the lamps for the greenhouses of {{colonia}}. They are shiny metal shells, 40 centimetres wide and 10 deep. With her are Ludmilla Ghislieri and Fulvio Gherardesca, who is carrying a ruler and a notebook.

## The dialogue {#dialogo}

**Isotta.** The new lamps are smaller than the old ones. If I mount them in these reflectors, where do I have to put the point of light so that the light goes straight down onto the plants?

**Ludmilla.** At the focus of the reflector, if the reflector is a parabola. Fulvio, what is a parabola?

**Fulvio.** The locus of the points equidistant from a fixed point, the focus, and from a fixed line, the directrix. With the focus at $(0,p)$ and the directrix $y=-p$, the equation is $x^2=4py$.

**Ludmilla.** Where does it come from?

**Fulvio.** A point $P(x,y)$ is at distance $\sqrt{x^2+(y-p)^2}$ from the focus and at distance $|y+p|$ from the directrix. The two distances are positive or zero, and equating the squares leaves the condition equivalent, that is $x^2+y^2-2py+p^2=y^2+2py+p^2$. What is left is $x^2=4py$.

**Isotta.** And my reflector? How do I know where the focus is?

**Ludmilla.** Let us put the vertex, the lowest point of the shell, at the origin, with the $y$ axis pointing upwards. The rim is 40 centimetres wide, so the points of the rim have $x=\pm20$, and they are 10 centimetres up.

**Fulvio.** Then the point $(20,10)$ lies on the parabola: $400=4p\cdot10$, so $p=10$. The focus is 10 centimetres above the vertex.

**Isotta.** Right at the height of the rim. Strange.

**Ludmilla.** It depends on the measurements of this reflector, four times as wide as it is deep. A deeper reflector would have its focus below the rim, a flatter one above. In general, for a shell of width $L$ and depth $h$, the point $(L/2,h)$ gives $L^2/4=4ph$, that is $p=L^2/(16h)$.

**Isotta.** And why does the light come out parallel from the focus?

**Ludmilla.** It is the most famous property of the parabola. At every point of the curve, the tangent forms equal angles with the line that goes to the focus and with the line parallel to the axis. A ray that starts from the focus and hits the reflector is reflected at an angle equal to the angle of incidence, and so it comes out parallel to the axis. It works the other way round too: rays that arrive parallel to the axis are all concentrated at the focus. This is why parabolic aerials pick up weak signals.

**Fulvio.** What if Isotta puts the lamp a little lower than the focus?

**Ludmilla.** The reflected rays spread out, and the light is scattered over a larger area. If she puts it higher, the rays cross in front of the reflector and then spread out. In both cases the lighting is less uniform. With the new lamps, which are small, the position of the focus matters even more.

**Isotta.** In the register of the old greenhouses I found something else. Beside the reflectors an equation was written: $y=\tfrac1{40}x^2-x+10$. Is it the same reflector?

**Ludmilla.** Let us see. Fulvio, complete the square.

**Fulvio.** I take out $\tfrac1{40}$: $y=\tfrac1{40}(x^2-40x)+10$. Inside the bracket I add and subtract 400: $y=\tfrac1{40}\big((x-20)^2-400\big)+10=\tfrac1{40}(x-20)^2$. The vertex is at $(20,0)$.

**Ludmilla.** And the distance between vertex and focus?

**Fulvio.** With the form $y=a(x-h)^2+k$ we have $p=1/(4a)$. Here $a=\tfrac1{40}$, so $p=10$. It is the same reflector, only with the origin shifted by 20 centimetres: the draughtsman had put the origin on the left-hand rim instead of at the vertex.

**Isotta.** Then the focus is at $(20,10)$ in his system, and the directrix is the line $y=-10$.

**Ludmilla.** Exactly. The form of the equation depends on the position of the axes, while the parabola, the focus and the directrix stay the same. Completing the square serves precisely to recover the canonical form, the one that shows vertex and focus at once.

**Isotta.** In the storeroom there are also reflectors in the shape of a spherical cap, easier to make. Do they work in the same way?

**Ludmilla.** Near the vertex they do, at the edges they do not. Fulvio, take a circle that passes through the vertex, with its centre on the axis at a height of 20 centimetres, twice $p$. What is $y$ when $x=10$?

**Fulvio.** The circle is $x^2+(y-20)^2=400$, and the lower part is $y=20-\sqrt{400-x^2}$. With $x=10$ it comes to $20-\sqrt{300}\approx2.68$ centimetres. The parabola gives $100/40=2.5$. The difference is less than two millimetres.

**Ludmilla.** And with $x=20$, at the rim of the reflector?

**Fulvio.** The circle gives $20-\sqrt0=20$ centimetres, the parabola 10. Twice as much.

**Ludmilla.** There is the reason. Near the vertex a spherical cap of radius $2p$ almost coincides with the parabola, and sends the rays back towards a point at distance $p$ from the vertex. Far from the axis the two curves separate, and the rays reflected by the cap miss the focus. This is why telescopes with a spherical mirror use mirrors that are shallow compared with their width, or else add a correcting lens.

**Isotta.** So for a reflector four times as wide as it is deep the real parabola is needed.

**Ludmilla.** That’s right. A much flatter reflector, for example twenty times as wide as it is deep, could be replaced with a cap with a small error. Yours is too deep.

**Fulvio.** The colony’s branching aerials, then, use the parabola the other way round: they collect the parallel rays that arrive from far away and send them to the focus, where the receiver is.

**Ludmilla.** It is the same property read in the other direction. The rays that arrive parallel to the axis are all reflected towards the focus, and the signal is concentrated.

## What remains {#bilancio}

The parabola is the locus of the points equidistant from a focus and from a directrix, and with its vertex at the origin it has equation $x^2=4py$. The measurements of a reflector, width and depth, determine $p$ and therefore the position of the focus. The reflection property explains why the light of a lamp placed at the focus comes out parallel to the axis. An equation of the form $y=ax^2+bx+c$ is brought to the canonical form by completing the square, and the distance between vertex and focus is $1/(4a)$. Isotta takes away twelve reflectors, and a mark on the rim of each one shows the height of the focus.

## Check questions {#controllo}

::: esercizio [blocco] A deeper reflector [avanzato]
A parabolic reflector is 40 cm wide and 20 cm deep. At what height above the vertex is the focus? Is it above or below the rim?
>>> soluzione
With $p=L^2/(16h)=1600/320=5$ cm, the focus is 5 cm above the vertex, below the rim, which is at 20 cm. The deeper the reflector, the further inside the shell the focus lies.
:::

::: esercizio [blocco] Vertex and focus [avanzato]
Find the vertex, focus and directrix of the parabola $y=x^2-6x+11$.
>>> soluzione
Completing the square: $y=(x-3)^2+2$, with vertex $(3,2)$. With $a=1$, $p=1/4$: the focus is $(3;2.25)$ and the directrix $y=1.75$.
:::

::: esercizio [blocco] The definition [avanzato]
Check that the point $(20,10)$ is equidistant from the focus $(0,10)$ and from the directrix $y=-10$ of the parabola $x^2=40y$.
>>> soluzione
The distance from the focus is $\sqrt{400+0}=20$. The distance from the directrix is $|10-(-10)|=20$. The two distances are equal, as the definition requires.
:::
