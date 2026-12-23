---
id: m04
titolo: The vanes and the blades of ice
sottotitolo: Analogy built among the blades of ice of a field of penitentes, where a meadow of weather vanes in the wind becomes a model of paramagnetism and, once each vane is tied to its neighbours, of ferromagnetism, with domains, hysteresis and the temperature at which the ties break
tipo: analogia
livello: base
minuti: 25
luogo: raro:penitenti
concetti: paramagnetism and Curie's law; ferromagnetism and domains; hysteresis and Curie temperature
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, paragraphs “Paramagnetism and Curie’s law” and “Ferromagnetism, domains and hysteresis”
c-kt: 8.617e-5*T
c-rap: 8.617e-5*T/1.16e-4
---
## A field of blades {#lame}

The Paenitentes Corsil are a field of ice blades up to a couple of metres tall, in a sheltered hollow south of the colony. They form where the light of the star makes the ice sublimate unevenly: the hollows deepen, the crests remain, and in the end the field becomes a forest of thin blades, all leaning the same way, towards the point of the sky where the star passes at noon. Gioele Albertini, visiting with Amparo Carrasco, says they look like so many aligned compass needles. Amparo takes him at his word and proposes an analogy, on condition that they build it carefully and say at the end where it stops working.

## A meadow of vanes {#banderuole}

Imagine a meadow with thousands of weather vanes, each free to turn on its pivot. The wind represents the magnetic field, and the vanes the magnetic moments of the atoms of a material. The irregular gusts, which push each vane in random directions, represent thermal agitation: the higher the temperature, the more violent the gusts.

With a light wind and strong gusts, the vanes swing in every direction and only on average point downwind a little more often. If the wind doubles, their preference doubles; if the gusts double, it is halved. When the wind drops, the meadow at once becomes disordered again and the preference disappears. This is the behaviour of a **paramagnet**. The magnetisation, that is the average alignment of the moments, is proportional to the field and inversely proportional to the temperature, as Pierre Curie established in 1895 by measuring many substances: it is **Curie’s law**. Only with a very strong wind, or with hardly any gusts, do almost all the vanes point downwind, and the magnetisation approaches saturation.

## Vanes tied to one another {#legate}

Now let each vane be tied to its neighbours with light springs, which push it to point the same way as the others. Even without wind, neighbouring vanes come to an agreement, and the meadow divides into zones where all of them point the same way. Each zone has a direction of its own, chosen by chance, and the average over the whole meadow is almost zero. This is the picture of the **magnetic domains** of a **ferromagnet**, such as any piece of iron: each domain is magnetised to the full, but the domains are oriented at random and the piece, taken as a whole, barely attracts a paper clip.

When the wind comes, the zones already pointing downwind expand at the expense of the others, because the vanes on the boundary go over one by one to the favoured side. With a stronger wind the zones that are left also turn all together. The meadow becomes one large aligned zone: the material is magnetised to saturation, with an alignment enormously stronger than that of the free vanes, because the springs make thousands of vanes work together.

When the wind falls, the springs hold many zones still in the new direction, and the meadow stays largely aligned. This is the **residual magnetisation**, which makes a magnet of an iron needle. To disorder it one needs a contrary wind of a certain strength, the **coercive field**. The path of the meadow, from disorder to saturation, to the residue, to the contrary wind, forms the **hysteresis loop**: the state of the meadow depends on its history as well as on the wind of the moment.

One can also vary the pivot. If the vanes turn on stiff pivots, which offer friction, the meadow resists for a long time before changing orientation and keeps well the one it has acquired: the loop is wide, like that of the magnetically hard materials of which permanent magnets are made. If the pivots are well oiled, the meadow follows the wind readily and forgets quickly: the loop is narrow, like that of the soft materials used for transformer cores, which at every turn of the loop waste little energy.

Gioele looks at the boundary between two zones of the imaginary meadow and realises that it is blurred: along a strip, the vanes turn a little at a time from the direction of one zone to that of the other, because the springs prevent abrupt jumps between neighbours. In iron too the boundary between two domains, called a wall, is a band a few tens of nanometres wide, about a hundred atoms, in which the moments turn gradually. When an external field makes a domain grow, the wall moves; a defect of the crystal, such as a foreign atom or a grain boundary, can hold it back, and the field has to grow further to tear it away. Walls held back by defects are one of the reasons why the hysteresis loop has a width.

## The gusts that break the springs {#curie}

There is one last ingredient. If the gusts become violent enough, they shake the vanes harder than the springs can hold them, and the zones dissolve. Above that threshold the meadow goes back to behaving like a meadow of free vanes, that is like a paramagnet. The threshold is the **Curie temperature**: 1043 kelvins for iron, 1388 for cobalt, a mere 293 for gadolinium.

The blades of Corsil offer the last piece of the analogy. They formed under the light of a certain season and keep their tilt even when, as the months go by, the star moves across the sky: they preserve the memory of the orientation in which they were born. To change it one must make them vanish and grow again. A rock does the same: above the Curie temperature it loses its memory, and as it cools it records the field of the new moment.

## Where the analogy stops {#limiti}

Amparo asks Gioele to look for the weak points. The first concerns the vanes: they can point in any direction, while the magnetic moment of an electron, measured along a field, takes only two values, as the experiment of Stern and Gerlach showed. The second concerns the springs. The magnetic forces between neighbouring atoms are too weak to align the moments at room temperature; what ties them is the exchange interaction, a quantum effect explained by Werner Heisenberg in 1928, linked to the way in which neighbouring electrons arrange themselves. The third concerns diamagnetism, present in all matter: no vane turns against the wind, while the electrons of every atom, under a field, react with a small opposite moment. The analogy describes order and disorder well; the reason why the moments and the springs exist must be sought in quantum mechanics.

## Check questions {#controllo}

::: esercizio Double wind, half the gusts [base]
A paramagnetic salt follows Curie’s law. By how much does its magnetisation change if the field doubles and the absolute temperature is halved?
>>> soluzione
The magnetisation is proportional to $B/T$, so it becomes $2/(1/2)=4$ times greater.
:::

::: esercizio The wind and the gusts of the planet [medio]
In a field of 1 T the energy difference between an aligned moment $\mu_B$ and an opposite one is about $1.16\times10^{-4}$ eV. What is $kT$ at the average temperature of the planet, {{T|0}} K, and how many times greater is it than that difference? Use $k=8.617\times10^{-5}$ eV/K.
>>> soluzione
$kT\approx8.617\times10^{-5}\times{{T|0}}\approx{{kt|4}}$ eV, about {{rap|0}} times the energy difference: the gusts beat the wind by far.
:::

::: esercizio The gadolinium washer [avanzato]
A gadolinium washer, with a Curie temperature of 293 K, is brought close to a magnet in the open, at {{T|0}} K, and then in a laboratory at 300 K. In which of the two cases is it strongly attracted?
>>> soluzione
In the open the temperature is below that of Curie, the washer is ferromagnetic and is strongly attracted. At 300 K it is above the threshold, it is paramagnetic, and the attraction is much weaker.
:::
