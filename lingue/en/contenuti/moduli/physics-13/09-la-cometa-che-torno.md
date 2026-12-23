---
id: m09
titolo: The comet that came back
sottotitolo: How Edmond Halley understood that three comets of different centuries were the same body on an elongated orbit, how three French calculators corrected the prediction for the attraction of Jupiter and of Saturn and how, on Christmas night 1758, a Saxon farmer saw it come back
tipo: scoperta
livello: base
minuti: 35
luogo: minore:grotta
concetti: Kepler's laws; Kepler's third law; elliptic, parabolic and hyperbolic orbits; perturbations and the three-body problem; orbital period
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “Kepler’s three laws” and “Perturbations, three bodies and Lagrange points”; E. Halley, Astronomiae cometicae synopsis (Oxford, 1705); Nature 119 (1927), 412, historical note on the perihelion passage of 1759; Encyclopaedia Britannica, entry “Halley’s Comet”
c-ah: 75.5^(2/3)
c-qh: 0.586
c-qa: 2*75.5^(2/3)-0.586
---
## The well of light {#grotta}

On the side of the oldest crater near {{colonia}} there opens a cave that the settlers use as a shelter from meteorite showers: a natural lava tunnel, deep and dark, with an opening in its vault through which a round patch of black sky can be seen. Adaeze Okafor takes Dmitri Volkov there during a safety drill, and while they wait for the end of the alarm they watch the stars pass across the opening. A comet of the colony’s system, expected next year, has already been calculated by the observatory. Dmitri asks how it is possible to know when a body will come back that is seen only for a few weeks every few decades. Adaeze tells him the story of the first comet whose return was predicted.

## Three comets in one {#halley}

At the end of the seventeenth century comets were still mysterious objects, which appeared and vanished without a rule. Edmond Halley, an English astronomer and a friend of Newton, set about collecting the observations of the comets of the past and calculating their orbits with the method that Newton had developed in the Principia. Having found a way of deriving an orbit from a few positions, Halley calculated two dozen of them. He realised that three, those of 1531, of 1607 and of 1682, had almost identical orbits, with the same plane, the same perihelion and the same direction of travel. The intervals between the appearances were about 76 and 75 years.

Halley concluded that it was the same comet, on an extremely elongated ellipse that brought it near the Sun every three quarters of a century, and in 1705 he published the prediction: the comet would come back at the end of 1758 or at the beginning of 1759. He added that the difference between the intervals, about a year, could be due to the attraction of the planets, and in particular of Jupiter, near which the comet had passed. Halley died in 1742, knowing that he would not see the return.

## The orbit of the comet {#orbita}

With Kepler’s third law, Dmitri obtains the dimensions of the orbit. A period of about 75.5 years corresponds to a semi-major axis of about {{ah|1}} astronomical units, the cube root of the square of the period. The perihelion of the comet is at about {{qh|2}} astronomical units from the Sun, inside the orbit of Venus; the aphelion, twice the semi-major axis minus the perihelion, at about {{qa|1}} astronomical units, beyond the orbit of Neptune. The eccentricity is close to one: a long, narrow ellipse, on which the comet spends decades very far away and slow and a few weeks near the Sun and fast, as the second law requires.

## The calculation of the three {#calcolo}

When the return was drawing near, the French mathematician Alexis Clairaut decided to do better than Halley: to calculate exactly how much Jupiter and Saturn would delay the comet on its last turn. It was a three-body problem, and the three bodies, here, were really four: the Sun, the comet and the two giant planets. Without a general formula, the only way was numerical calculation: following the comet step by step along its orbit, adding at every step the small attractions of the planets. Clairaut worked for months with the astronomer Joseph Lalande and with the calculator Nicole-Reine Lepaute, from morning to evening.

In November 1758 Clairaut announced the result to the Académie des sciences: Jupiter and Saturn would delay the comet by about 618 days compared with an unperturbed orbit, and the perihelion passage would fall around 13 April 1759, with an uncertainty of one month. Clairaut himself warned that the uncertainty came above all from the masses of the planets, which were poorly known, and from the approximations of the calculation.

## Christmas night {#natale}

On the evening of 25 December 1758 Johann Georg Palitzsch, a Saxon farmer with a passion for astronomy, saw with his telescope a nebulous patch in the region of the sky where the comet was expected. It was the comet. It passed perihelion on 13 March 1759, a month before Clairaut’s date, within the announced uncertainty. It was the first time that a body other than a planet showed itself to be in orbit around the Sun according to a predicted law, and the news went round Europe: comets, long considered omens, turned out to be celestial bodies like the others, obedient to Newton’s gravitation. The comet took the name of Halley.

## What changed {#cambio}

The return of the comet was one of the most spectacular proofs of universal gravitation, and it also showed the value of perturbations. Kepler’s law by itself, with its fixed ellipses, would have been wrong by almost two years; Newton’s law, applied to all the bodies together, was wrong by one month. Clairaut’s method, following a body step by step and adding the attractions of all the others, is the same with which today the computers of the base predict the orbits of the two moons, of the satellites and of comets. Adaeze concludes that the calculation of the comet expected next year was done in just this way, and that Dmitri will be able to check it when the comet appears, as Palitzsch did.

## The comet today {#oggi}

Halley’s comet has come back three more times after 1759, and every return has added something. In 1986 it was the first comet visited by a flotilla of probes: the European probe Giotto, on the night between 13 and 14 March, passed about six hundred kilometres from the nucleus and photographed it, discovering a dark, irregular body, about fifteen kilometres long, from which jets of gas and dust were coming out. The orbit is a very elongated ellipse, travelled in the opposite direction to that of the planets, with the perihelion closer to the Sun than the orbit of Venus and the aphelion beyond that of Neptune. The next perihelion passage is expected in the summer of 2061, and the calculations that predict it still follow Clairaut’s method, with the attractions of all the planets added step by step and with one more correction that Clairaut did not know of: the push of the jets of gas, which bring the return of the comet forward or put it back by a few days.

## Check questions {#controllo}

::: esercizio The semi-major axis from the period [base]
A comet has a period of 125 years. What is the semi-major axis of its orbit around the Sun?
>>> soluzione
$a = T^{2/3} = 125^{2/3} = 25$ astronomical units.
:::

::: esercizio The aphelion [medio]
With a semi-major axis of 25 astronomical units and a perihelion of 1 astronomical unit, what is the aphelion? And the eccentricity?
>>> soluzione
Aphelion $= 2a - q = 49$ astronomical units. Eccentricity $e = 1 - q/a = 0.96$.
:::

::: esercizio Jupiter’s delay [medio]
Why did Clairaut have to take Jupiter and Saturn into account and could he neglect the Earth?
>>> soluzione
Because Jupiter has more than three hundred times the mass of the Earth and Saturn almost a hundred times, and the comet had passed relatively close to Jupiter: their effect on the orbit was much greater.
:::
