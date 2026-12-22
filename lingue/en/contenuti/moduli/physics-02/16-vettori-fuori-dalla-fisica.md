---
id: m16
titolo: Vectors outside physics
sottotitolo: The trails of a hexapod, the polarity of a water molecule and the north recorded in rocks, read with the same sum of arrows
tipo: ponte
livello: applica
minuti: 35
luogo: minore:ossa
concetti: sum and difference of vectors; displacement and distance travelled; magnitude, line of action and direction; Cartesian components; magnetic field and Lorentz force; trigonometry and radians
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraph “From the real world to the vector model”; E. A. Codling, M. J. Plank and S. Benhamou, Random walk models in biology, Journal of the Royal Society Interface 5 (2008) 813; L. Pauling, The Nature of the Chemical Bond (1939); R. F. Butler, Paleomagnetism: Magnetic Domains to Geologic Terranes (1992); the observations on the planet are invented
c-si: 9/42
c-rw: 0.4*sqrt(100)
c-mh: 1.85/(2*cos(52.25*pi/180))
c-il: atan(2*tan(30*pi/180))*180/pi
c-lt: atan(tan(50*pi/180)/2)*180/pi
---
## Bones and tracks {#ossa}

In a hollow sheltered from the wind, to the west of the colony, the biologists have found a small graveyard of bones: light skeletons of hexapods, the commonest six-legged animals of the planet. Around them, on the crust of hardened sand, remain the trails of the living hexapods that come to rummage among the bones in search of mineral salts. One of the colony’s biologists studies the trails, a chemist analyses the salts, a geologist measures the magnetism of the rocks of the hollow. Without having agreed on it, all three use vectors.

## The trails of the hexapods {#piste}

The biologist follows a hexapod with a position receiver for ten minutes and records its trail, a winding route among the cushion bushes. The length of the trail, measured by adding the stretches between one position and the next, is 42 metres; the displacement between the starting point and the arrival point is 9 metres. The ratio between the magnitude of the displacement and the distance travelled is called the straightness index, and is about {{si|2}}. It is the same ratio that the first chapter of the planet used for the tracks of the caravans, with a different name.

Ecologists use the index to distinguish behaviours. An animal heading for a distant goal, like a nest or a pool, has an index close to one; an animal looking for food in a rich area has a low index, because it turns and comes back on itself. The hexapod of the hollow, with an index of around two tenths, is searching.

The comparison with a model helps to interpret the number. If an animal took a hundred steps of 40 centimetres each, every one in a completely random direction, the distance travelled would be 40 metres. The final displacement, the sum of a hundred randomly oriented vectors, would instead have a typical magnitude of about $0.4 \times \sqrt{100} = {{rw|0}}$ metres. The result comes from the scalar product: the square of the magnitude of the sum is the sum of all the scalar products between the steps, and for independent steps the mixed products have zero mean, because the cosine of a random angle is zero on average. Only the squares of the single steps remain, a hundred times 0.16 square metres. The hexapod, with 9 metres of displacement on 42 of trail, moves more than twice as far as a completely random walker with the same length of trail, which would get on average about 4 metres away: its turns are not independent, and successive steps tend to keep the direction. Ecologists call this model a correlated random walk.

## The water molecule {#acqua}

The chemist who studies the salts of the hollow has to dissolve them in water, and reminds his colleagues why water dissolves salts so well. In a water molecule the oxygen attracts the electrons of the two bonds more than the hydrogen atoms do, and every oxygen-hydrogen bond becomes a small electric dipole, with a negative part towards the oxygen and a positive one towards the hydrogen. The dipole moment of a bond is a vector, directed along the bond. The dipole moment of the whole molecule is the vector sum of the moments of the bonds.

Geometry decides the result. In carbon dioxide, a linear molecule, the two carbon-oxygen bonds are polar but opposite, and their moments cancel: the molecule as a whole has zero dipole moment. In water the two bonds make an angle of about 104.5 degrees, and their moments add like the sides of a parallelogram. The measured moment of the molecule is about 1.85 debye, the unit used in chemistry for dipole moments. Each bond contributes with its component along the bisector of the angle, that is with the cosine of half the angle, 52.25 degrees; the moment of each bond is therefore about $1.85/(2\cos 52.25^\circ) \approx {{mh|2}}$ debye.

A polar molecule orients its own dipole towards ions of opposite charge, and a crowd of water molecules surrounds every ion of the salt and detaches it from the crystal. Methane, with four bonds arranged at the vertices of a tetrahedron, has a total moment of zero by symmetry, and dissolves salts badly. The question “is this molecule polar?” is, at bottom, the question “is the sum of these vectors zero?”.

## The north recorded in the rocks {#paleomagnetismo}

The geologist of the hollow works on an ancient lava flow that crops out at the edge. When the lava cooled, the tiny grains of magnetite it contains became magnetised in the direction of the planet’s magnetic field of that time, and that direction has stayed fixed in the rock. With a laboratory magnetometer the geologist measures the magnetisation vector of oriented samples, taken with a core drill and marked with their direction on the ground.

The vector is described with two angles, the same as those of a total station. The declination is the angle on the horizontal plane between the horizontal component of the vector and geographic north; the inclination is the angle between the vector and the horizontal plane. For a field generated by a dipole aligned with the axis of rotation, the inclination $I$ depends only on the latitude $\lambda$ of the place, according to the relation

$$ \tan I = 2\tan\lambda . $$

At the equator the field is horizontal, at the poles it is vertical. At 30 degrees of latitude the inclination is about {{il|1}} degrees. Conversely, a measured inclination of 50 degrees indicates that the rock formed at a latitude of about {{lt|1}} degrees. On Earth this relation has allowed the path of the continents to be reconstructed: rocks of the same age, collected on different continents, indicate different poles, and the poles coincide again only if the continents are brought back together.

On {{pianeta}} the geologist finds that the oldest flows have magnetisations reversed with respect to the recent ones: the planet’s magnetic field, like the Earth’s, has reversed its polarity several times. The auroras seen from the colony show that the field is still active today.

## The common thread {#filo}

The three stories use the same tools. The straightness index compares the magnitude of a sum of vectors with the sum of the magnitudes. The dipole moment of a molecule is a vector sum in which geometry decides whether the contributions strengthen or cancel one another. The magnetisation of a rock is a vector described with two angles, and its inclination is linked to the latitude by trigonometry. A biologist, a chemist and a geologist who meet in front of the bones of the hollow have a language in common.

## Check questions {#controllo}

::: esercizio The ammonia molecule [medio]
Ammonia has three nitrogen-hydrogen bonds arranged like the edges of a pyramid, each inclined at about 68° to the axis of the pyramid. If each bond has a dipole moment of 1.3 debye, what is the moment of the molecule?
>>> soluzione
The components perpendicular to the axis cancel by symmetry. The components along the axis remain: $3 \times 1.3\cos 68^\circ \approx 3 \times 1.3 \times 0.375 \approx 1.5$ debye, close to the measured value of about 1.47 debye.
:::

::: esercizio A thousand random steps [base]
A hexapod takes 1000 steps of 0.4 m in completely random directions. What is the distance travelled, and what typical displacement is expected?
>>> soluzione
The distance travelled is 400 m; the typical displacement is $0.4\sqrt{1000} \approx 12.6$ m. The displacement grows like the square root of the number of steps, much more slowly than the distance.
:::
