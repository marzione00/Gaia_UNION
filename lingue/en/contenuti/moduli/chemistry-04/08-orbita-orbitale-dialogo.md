---
id: m08
titolo: How does it get from one lobe to the other?
sottotitolo: A night in a tent during an expedition on {{pianeta}}, a question about the p orbital and a discussion of what it means to say where an electron is
tipo: dialogo
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: shape and nodes of orbitals; wave function and probability density; uncertainty principle; Bohr model
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 8; R. P. Feynman, R. B. Leighton, M. Sands, The Feynman Lectures on Physics, volume III, Addison-Wesley, 1965, chapter 2; Book of the galaxy, chapter “Atomic levels and spectra”, sections “The uncertainty principle” and “The shape of orbitals”, box “The orbital as a trajectory”
---
## The scene {#scena}

The expedition’s camp is pitched on a plateau two days’ march from {{colonia}}. The night of {{pianeta}} is long, and after supper the common tent becomes an improvised classroom. Irene, in her first year of chemistry, has the book open in front of her at the figure of the orbitals. Raffaele Gentile, who accompanies the students, and Marisol Valdés, who has come to set up a portable telescope, listen to her question.

## The dialogue {#dialogo}

**Irene.** There’s something I don’t understand. The $2p_z$ orbital has two lobes, one above and one below the nucleus, and in the middle a plane where the probability of finding the electron is zero. So how does the electron get from one lobe to the other, if it can’t cross that plane?

**Raffaele.** It’s one of the best questions you can ask about an orbital, and the answer is that the question assumes something false. It assumes that the electron follows a road, and that the road has to cross the plane.

**Irene.** But it must pass somewhere. If it’s above now and a moment later it’s below...

**Marisol.** That’s the point. Who says it’s above now? The wave function doesn’t say where the electron is; it says what results a measurement of the position would give, and with what probability. If you measure, you find it in one lobe or the other, with equal probability, and never on the plane. Between one measurement and the next the theory assigns no position to the electron, and so no path.

**Irene.** So the electron is in both lobes at once?

**Raffaele.** That isn’t right either, if you picture it as a little ball split in two. The $2p_z$ state is a single state, with a probability distribution that has two lobes. It’s the whole object, that state, that has the shape you see in the figure. Think of a guitar string vibrating in its second mode: there’s a still point in the middle, and nobody asks how the vibration gets from the left half to the right.

**Irene.** But the string is made of something that moves. The electron is a particle.

**Marisol.** The electron behaves like a particle when it’s detected: it always arrives whole, at one point. Between one detection and the next it behaves like a wave. In the two-slit experiment each electron leaves a single point on the screen, and yet the distribution of the points shows the fringes of a wave that has gone through both openings.

**Irene.** All right, but then why does the book still draw Bohr’s orbits? The poster in the station has them too.

**Raffaele.** Because the Bohr model got the energies right, and for hydrogen it got them exactly right. It got everything else wrong: the orbits, the speeds, even the angular momentum of the ground state, which for quantum mechanics is zero. But something of the orbits survives. In the $1s$ the most probable distance from the nucleus is the Bohr radius itself, 52.9 picometres.

**Irene.** So the electron is there, at that distance?

**Marisol.** It’s there more often than elsewhere, if by “often” you mean how frequently you find it in repeated measurements. But within the Bohr radius you find it only about one time in three; the average distance is one and a half times the Bohr radius; and there’s a small but non-zero probability of finding it ten radii away. The surface the book draws encloses ninety per cent of the probability: it’s a choice of convenience, and the atom has no edge.

**Irene.** And why doesn’t the electron fall onto the nucleus? The nucleus attracts it, after all.

**Raffaele.** Here the uncertainty principle comes to our aid. If the electron were confined to a tiny region around the nucleus, its momentum would be very uncertain, and so on average very large: it would have an enormous kinetic energy. Getting closer to the nucleus gains potential energy and costs kinetic energy. If you write the total energy with an estimate of this kind, the kinetic part as $\hbar^2/(2m_er^2)$ and the potential part as $-e^2/(4\pi\varepsilon_0r)$, and look for the radius that makes it smallest...

**Irene.** ...I find the Bohr radius?

**Raffaele.** You find exactly $a_0$, and an energy of $-13.6$ electronvolts. It’s an estimate, and it matches the exact result through a lucky combination of the numerical factors. But it says the important thing: the atom is stable because a confined electron can’t stand still.

**Irene.** So the shape of the orbital is a kind of compromise between the nucleus that attracts and the electron that won’t let itself be squeezed.

**Marisol.** A good summary. And the nodes are the price of climbing in energy: every extra node is an extra oscillation of the wave function, and that means more kinetic energy.

**Irene.** Then I can cross out the question about how it gets from one lobe to the other.

**Raffaele.** You can transform it. Instead of asking what road the electron takes, ask what results the measurements would give. That’s the question quantum mechanics knows how to answer, and with a precision no other theory has ever reached.

## What the dialogue has shown {#bilancio}

The dialogue touches the most delicate point of atomic theory: the passage from trajectory to probability. Irene’s question makes sense in a world of macroscopic objects and loses its sense for an electron in an atom, because the uncertainty principle rules out the existence of a trajectory. What remains well defined are the probabilities of the results of measurements, and on them rest the shape of the orbitals, the nodes, the most probable and average distances. The dialogue also shows that an old model can survive in one detail, such as the Bohr radius, after being superseded as a whole.

## Questions {#esercizi}

::: esercizio Raffaele’s estimate [avanzato]
Write the energy $E(r) = \hbar^2/(2m_er^2) - e^2/(4\pi\varepsilon_0r)$, differentiate with respect to $r$ and find the radius that makes it smallest. What is the energy at that point?
>>> soluzione
The derivative vanishes for $r = 4\pi\varepsilon_0\hbar^2/(m_ee^2) = a_0$. Substituting, the energy is $-e^2/(8\pi\varepsilon_0a_0) \approx -13.6$ electronvolts.
:::

::: esercizio Where it is not found [medio]
At which points is the probability of finding the electron of a $2s$ orbital zero? And of a $2p_x$?
>>> soluzione
In the $2s$, on a sphere of radius $2a_0$, the radial node. In the $2p_x$, on the $yz$ plane, the angular node that passes through the nucleus.
:::

::: esercizio The surface drawn [base]
Irene proposes to draw the $1s$ orbital with a sphere that encloses one hundred per cent of the probability, “so that it’s complete”. Why does the proposal not work? What changes if ninety-nine per cent is chosen in place of ninety?
>>> soluzione
The probability density decreases with distance without ever vanishing, and a sphere enclosing all the probability would have to have an infinite radius. Going from ninety to ninety-nine per cent the sphere widens, from about 2.7 to about 4.2 Bohr radii, and the figure changes scale without changing shape.
:::
