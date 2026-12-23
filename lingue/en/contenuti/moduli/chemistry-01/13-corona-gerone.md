---
id: m13
titolo: Hiero's crown and Galileo's little balance
sottotitolo: Vitruvius’s story, its problems of measurement and the solution proposed by a young Galileo
tipo: scoperta
livello: base
minuti: 30
luogo: sito:rovine
concetti: Archimedes' principle; definition of density; density of mixtures; measuring the density of solids and liquids; uncertainty and significant figures
fonti: Vitruvius, De architectura, book IX, preface, paragraphs 9-12; G. Galilei, La bilancetta (1586), in Le Opere di Galileo Galilei, Edizione Nazionale, volume I, Barbèra, Florence, 1890; C. Rorres, The Golden Crown, pages on the work of Archimedes of the Courant Institute of Mathematical Sciences, New York University
c-vg: 1000/19.32
c-vc: 800/19.32+200/10.49
c-dv: vc-vg
c-dh: dv/(pi*10^2)*10
c-rc: 1000/vc
---
## A story told two centuries later {#racconto}

Among the ruins of an old abandoned mining settlement near {{colonia}}, Agnese Corvino has brought her class to see the remains of an assay laboratory, where the first prospectors checked the metals they extracted. On the wall there is still an inscription traced by hand by one of them: “Eureka”. It is the occasion for telling the most famous story about density, and for checking whether it stands up to the test of numbers.

The story comes to us from Marcus Vitruvius Pollio, a Roman architect who wrote *De architectura* in the first century BC, almost two hundred years after the death of Archimedes. In the preface to the ninth book Vitruvius tells that Hiero, king of Syracuse, had entrusted to a craftsman a quantity of gold, carefully weighed, to make a votive crown of it. The crown delivered had the right weight, but the king suspected that the craftsman had replaced part of the gold with silver. He asked Archimedes to discover the truth without damaging the offering. Archimedes, getting into a full bathtub, noticed that the water overflowed in proportion to the volume of his immersed body, and ran home shouting “Eureka”, I have found it.

According to Vitruvius, Archimedes then took a mass of gold and one of silver, each equal to that of the crown, and immersed them one at a time in a vessel full to the brim, measuring the water that had to be added to fill it again. The silver made more water overflow than the gold, because for the same weight it occupies more volume. The crown made more water overflow than the mass of gold: it contained silver, and the craftsman was found out.

## What we really know {#fonti}

The story has several historical problems. Vitruvius writes long after the events and does not cite his source. In the works of Archimedes that have come down to us, including the treatise *On Floating Bodies*, the crown is absent. The scene of the bath has every appearance of an anecdote built to make a discovery memorable. Historians consider it possible that Archimedes really did test a crown for Hiero, and uncertain how he did it. The story, however, has one indisputable merit: it poses a precise problem of measurement, which can be checked with numbers.

## The test of numbers {#numeri}

Suppose that the crown has a mass of one kilogram, and that the craftsman replaced two hundred grams of gold with two hundred grams of silver. Gold has a density of 19.32 grams per cubic centimetre, silver of 10.49. A pure gold crown would occupy {{vg|2}} cubic centimetres; the fraudulent crown occupies

$$V = \frac{800}{19.32} + \frac{200}{10.49} \approx {{vc|2}}\un{cm^3} ,$$

with an average density of {{rc|2}} grams per cubic centimetre. The difference in volume is {{dv|2}} cubic centimetres, less than two teaspoons.

A crown has a diameter of about twenty centimetres, and the vessel in which it is to be immersed must be at least that wide. In a vessel with an opening twenty centimetres in diameter, a difference of {{dv|1}} cubic centimetres of water corresponds to a difference in level of about {{dh|2}} millimetres. Measuring a difference in level of this order at the rim of a full vessel, where surface tension makes the water bulge into a convex cap and where a few drops stay on the crown when it is taken out, is a hopeless undertaking. The method described by Vitruvius is correct in principle and almost unusable in practice.

## La bilancetta {#bilancetta}

In 1586 a twenty-two-year-old Galileo reached the same conclusion and wrote a short treatise, *La bilancetta*, the little balance, which remained in manuscript and was published after his death. Galileo found the method of the overflowing vessel crude, unworthy of Archimedes, and proposed reconstructing the procedure that Archimedes must have followed by using the principle that bears his name. His little balance is a hydrostatic balance: the crown is hung from one arm and balanced in air with a counterweight of pure gold of equal mass; then both are immersed in water. The crown, which has more volume, receives a greater buoyant force, and the balance tilts towards the gold.

The numbers explain why Galileo’s method works. In water the fraudulent crown loses the weight of about {{vc|1}} grams of water, the gold counterweight of about {{vg|1}}. The difference, about {{dv|1}} grams, upsets a good balance conspicuously: a sixteenth-century goldsmith’s balance easily detected differences of a fraction of a gram. The method turns a difference in volume, small and hard to see, into a difference in force, which the balance amplifies. Galileo added to the arm of his balance a wire wound in a spiral, with turns of constant diameter, to measure the position of the counterweight by counting the turns: an ingenious way of obtaining reproducible readings.

## What history teaches {#lezione}

The story of the crown sums up three ideas of the chapter on density. The first is that density recognises a substance without destroying it: for the same mass, a greater volume gives away a less dense material. The second is that an alloy has a density intermediate between those of its components, which can be calculated, for gold and silver, with the rule of additive volumes. The third concerns measurement: two methods based on the same principle can have very different sensitivities, and the choice of method counts as much as the principle. The passage from the overflowing vessel to the little balance is an early example of an idea that today guides the whole of metrology, the conversion of a quantity that is hard to measure into an easier one.

## Check questions {#controllo}

::: esercizio A more cautious craftsman [base]
If the craftsman had replaced just 50 grams of gold with silver, what difference in volume would Archimedes have had to reveal?
>>> soluzione
The difference in volume is proportional to the mass replaced: $50 \times (1/10.49 - 1/19.32) \approx 2.2$ cubic centimetres, a quarter of the one calculated for 200 grams. With the overflowing vessel it would be invisible; with the little balance it corresponds to a difference of about 2.2 grams, still measurable.
:::

::: esercizio The narrower vessel [medio]
Why would a narrower vessel make the difference in level more visible? Can a narrow vessel be used for the crown?
>>> soluzione
For the same volume of water displaced, the difference in level is inversely proportional to the cross-section of the vessel. A narrow vessel would amplify the difference, but the crown, some twenty centimetres wide, would not go through its mouth. This is the geometrical limit that the balance gets round.
:::
