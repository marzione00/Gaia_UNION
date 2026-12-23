---
id: m08
titolo: Five misunderstandings in the Ispa greenhouses
sottotitolo: Common errors examined among the benches of an abandoned greenhouse, where a magnet passed over the structures, the switches of the heaters and the sacks of fertiliser corrects five mistaken ideas about magnetic poles, metals, the Curie temperature, paramagnetism and the displacement current
tipo: errore
livello: base
minuti: 25
luogo: sito:serre-abbandonate
concetti: Gauss's law for magnetism; displacement current; paramagnetism and Curie's law; ferromagnetism and domains; hysteresis and Curie temperature
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, paragraphs “Gauss’s law for magnetism”, “Induced magnetic fields and displacement current”, “Paramagnetism and Curie’s law”, “Ferromagnetism, domains and hysteresis” and “Common mistakes”
---
## A greenhouse to dismantle {#serra}

The Ispa greenhouses were abandoned when the colony moved its crops to Neca, closer to the water mains. What remains are the frames, the benches, the heated mats for the seedlings and a store of tools and fertilisers. Rinaldo Sfondrini has to decide what to salvage, and brings with him Gioele Albertini and a neodymium magnet tied to a cord, his favourite instrument for a first inventory. Along the way, every object the magnet touches becomes the occasion to correct a misunderstanding.

## First misunderstanding: poles like charges {#poli}

On the floor of the store there are old magnetic labels, strips of rubber loaded with ferrite powder, broken into many fragments. Gioele thinks he can separate north from south by cutting a strip in half. Rinaldo lets him try: every fragment attracts the magnet on one side and repels it on the other, whatever its length. Electric charges exist in isolation; magnetic poles, so far, always in pairs. The flux of the magnetic field through any closed surface is zero, and a broken magnet gives other complete magnets.

## Second misunderstanding: all metals are attracted {#metalli}

The frames of the greenhouse are of aluminium, the irrigation pipes of copper, the taps of stainless steel. The magnet hangs limp in front of all three. Gioele is surprised by the steel, which contains mostly iron. Rinaldo explains that the stainless steel used for taps and sinks has a crystal structure, called austenitic, in which the atoms of iron, nickel and chromium are arranged so that their magnetic moments stay disordered: to a magnet it is almost indifferent, except where it has been bent or hammered. Aluminium is weakly paramagnetic, copper weakly diamagnetic, and their responses are millions of times weaker than that of iron. A magnet visibly attracts only ferromagnetic materials: iron and many of its steels, nickel, cobalt, some alloys and some oxides such as magnetite and the ferrites.

Rinaldo adds that in recycling plants aluminium and copper, ignored by a magnet at rest, are separated precisely with magnets, but in motion. A rotor covered with magnets spinning fast under a conveyor belt induces in the pieces of metal eddy currents, which by Lenz’s law oppose the variation of the field and throw the pieces away from the belt; plastic and glass, which are insulators, fall straight down. This is induction, and the magnetism of the material has little to do with it.

## Third misunderstanding: beyond the threshold, silence {#curie}

The heated mats for the seedlings have a curious switch. A ferrite pellet is attracted by a small magnet and keeps a contact closed; when the soil goes above 35 degrees, the ferrite reaches its Curie temperature, loses its spontaneous magnetisation and lets go of the magnet, and the contact opens. Many rice cookers use the same principle, with a ferrite that loses its magnetism a little above a hundred degrees.

Gioele sums up: above the Curie temperature the ferrite becomes non-magnetic. Rinaldo corrects him. Above the threshold the spontaneous magnetisation of the domains disappears, and the material becomes paramagnetic: it still responds to an external field, weakly and in proportion to the field. This is why the switch works; the force between magnet and pellet goes from strong to weak, weak enough to let the spring of the contact act, without vanishing.

## Fourth misunderstanding: paramagnetism is a weak ferromagnetism {#para}

In the store there is a sack of iron sulphate, the fertiliser that greens the leaves. Gioele brings the magnet close to a green crystal and notices an extremely slight attraction; then he brings it close to a nail, which leaps onto it. Both contain iron: why such a difference? Rinaldo distinguishes the two behaviours. In both the iron atoms have magnetic moments. In the sulphate the moments are independent, separated by many other atoms, and an external field aligns them only in small part, against thermal agitation: this is **paramagnetism**. In the nail the exchange interaction spontaneously aligns neighbouring moments within the domains, and an external field has only to orient the domains: this is **ferromagnetism**. The difference between the two is one of nature, as well as of strength.

## Fifth misunderstanding: the current that jumps between the plates {#spostamento}

The last object is a soil moisture sensor, a fork with two facing plates that form a capacitor: the water in the soil changes its capacitance. The sensor works with a high-frequency alternating voltage, and Gioele remembers from the module on the Rapa station that a displacement current flows between the plates. He concludes that the charges pass from one plate to the other through the soil. Rinaldo stops him: if that were so, the sensor would be measuring the conduction of the soil, a different quantity. The plates are coated with insulating plastic, and the charges go back and forth only in the wires. Between the plates the electric field changes, and the displacement current $\varepsilon_0\,d\Phi_E/dt$ is the name of that change, which produces a magnetic field as a current would.

## What remains {#bilancio}

Rinaldo closes the inventory with a list: the aluminium frames and the copper pipes go back to the foundry, the stainless-steel taps to the workshop, the ferrite switches to the store at Neca. Gioele goes home with five corrections written in his notebook: poles always come in pairs; only ferromagnets are strongly attracted; above the Curie temperature a ferromagnet becomes paramagnetic and goes on responding; paramagnetism and ferromagnetism differ in spontaneous alignment; the displacement current is a changing electric field, with no charges being displaced.

## Check questions {#controllo}

::: esercizio The magnet on the cord [base]
Which of these objects does a magnet attract strongly: an iron nail, a sheet of aluminium, a copper coin, a nickel washer?
>>> soluzione
The iron nail and the nickel washer, which are ferromagnetic. Aluminium and copper respond millions of times more weakly.
:::

::: esercizio Above the threshold [medio]
Above the Curie temperature the susceptibility of a ferromagnet is roughly inversely proportional to the difference $T-T_C$. If at 50 K above the threshold it is 0.010, what is it at 100 K above?
>>> soluzione
When the difference is doubled, the susceptibility is halved: about 0.005. The material still responds, in a paramagnetic way.
:::

::: esercizio The soil sensor [avanzato]
The plates of the sensor form a capacitance of 20 pF and receive an alternating voltage of 3.0 V in amplitude at 100 MHz. What is the amplitude of the displacement current between the plates, and how many charges cross the space between them?
>>> soluzione
The amplitude is $2\pi fCV=2\pi\times10^8\times2.0\times10^{-11}\times3.0\approx3.8\times10^{-2}$ A, about 38 mA, equal to that in the wires. In the space between the plates no charge passes.
:::
