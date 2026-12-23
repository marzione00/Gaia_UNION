---
id: m11
titolo: The heated gloves
sottotitolo: A dialogue in the abandoned greenhouses between the suit technician and the student, who wants warmer gloves for the night shifts and does not know whether he needs a thicker or a thinner heating wire, and discovers with her that the answer depends on what stays fixed, the voltage or the current, and why heat is concentrated where the resistance is greater
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:serre-abbandonate
concetti: power and Joule effect; Ohm's law and resistance; resistors in series and in parallel; resistivity and its dependence on temperature; electromotive force and internal resistance
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Power and the Joule effect” and “Resistors in series and in parallel”; the dialogue is invented
---
## The scene {#scena}

The Marva greenhouses were closed years ago, when the village built the larger domes of Paora, and since then they have been depressurised and as freezing as the plain. Under the empty beds, though, there remain the heating mats that kept the soil of the crops warm, long insulated wires laid out in a zigzag. Ingvild Haugen has come to recover them to build new heaters for the suits, and Pietro Sartori, who spent the previous night working outdoors with numb fingers, has a precise request.

## The dialogue {#dialogo}

**Pietro.** The gloves of my suit don’t heat enough. If I put a thicker heating wire in them, one that carries more current, would they heat more?

**Ingvild.** It depends on one thing you have left out: what stays fixed when you change the wire. The glove circuit is fed by the battery of the suit, which gives twenty-four volts. With the voltage fixed, the power is $V^2/R$. A thicker wire has a smaller resistance, and so it develops more heat.

**Pietro.** So I was right.

**Ingvild.** In this case yes, but for the right reason: less resistance, more current, and the current grows more than the resistance falls. Today each glove has a wire of 72 ohms. At 24 volts a third of an ampere passes, and the power is $24^2/72 = 8$ watts per glove. With a wire of 36 ohms the current doubles and so does the power: 16 watts.

**Pietro.** Then why don’t we put in a one-ohm wire and have boiling hands?

**Ingvild.** For three reasons. The first: at 24 volts a one-ohm wire would carry 24 amperes, and it would dissipate 576 watts, enough to burn the glove and the hand. The second: the battery of the suit has an internal resistance, and with large currents part of the voltage falls inside it; the power would move from the glove to the battery. The third: the battery contains a limited energy. With 16 watts per glove instead of 8, the reserve for heating the hands lasts half as long.

**Pietro.** So there is a happy medium. And if the suit had a circuit that kept the current fixed, instead of the voltage?

**Ingvild.** Then the opposite would be true. At fixed current the power is $RI^2$, and a wire with greater resistance, thinner or longer, heats more. This is why the question “thick wire or thin wire” has no answer until we say which quantity the generator imposes. Batteries, like that of the suit, more or less impose the voltage.

**Pietro.** One thing doesn’t add up, though. In the greenhouse mat the wire is all the same, and yet I remember that the old growers here used to find hotter spots.

**Ingvild.** Come and see. This stretch has been joined: someone repaired a break by twisting the two ends together and covering them with tape. The joint has a slightly higher resistance than the wire, because the contact between the ends is imperfect. In the wire, in series, the current is the same everywhere, and the power $RI^2$ is concentrated where the resistance is greater: in the joint.

**Pietro.** And the hotter it gets, the more its resistance grows.

**Ingvild.** Exactly, for metals the resistivity grows with temperature, and the joint gets hotter still. In a suit a spot like that can burn the padding. This is why in my gloves the wires are soldered, never twisted, and every joint is measured.

**Pietro.** Another idea. I have two gloves. What if I connected them in series, one after the other, instead of separately to the battery?

**Ingvild.** Let us do the sum with the 72-ohm wires. In parallel, each directly on the battery, they receive 24 volts each and dissipate 8 watts each, 16 in all. In series they form a single resistance of 144 ohms, the current goes down to a sixth of an ampere, and the total power becomes $24^2/144 = 4$ watts, two per glove. Connecting them in series would reduce the heat to a quarter.

**Pietro.** And if the wire of one glove breaks?

**Ingvild.** In parallel the other glove goes on heating. In series both go cold, because the circuit is broken. For a suit used at forty degrees below zero, I prefer parallel.

**Pietro.** Last question. In the cold the wire resists less, right? So it heats more when it is needed.

**Ingvild.** A little. Between twenty degrees and forty below zero the resistance of a copper wire falls by almost a quarter, and at fixed voltage the power would grow by almost a third. Heating wires, however, are made of alloys such as nickel-chromium, whose resistivity changes very little with temperature, precisely so that the heater gives the same power in all conditions. It is another design choice.

**Pietro.** And where is it best to put the wire inside the glove? Do I spread it evenly over the whole hand?

**Ingvild.** The fingers lose more heat than the palm, because they are thin and have a lot of surface compared with their volume. It is best to give them more power. With a single wire in series the current is the same everywhere, and the power per centimetre depends on the resistance per centimetre: in the fingers we use a stretch of thinner wire, or more closely packed, which has a greater resistance per unit length and so heats more for the same current.

**Pietro.** It’s the same effect as the joint, but on purpose.

**Ingvild.** Exactly, with the difference that the thin stretch is designed to withstand that heat and spreads it over a few centimetres. A well-made heater puts the power where it is needed, and keeps it under control with a temperature sensor that cuts off the circuit if the fingers go above forty degrees.

## What remains {#bilancio}

For a heater the power is $V^2/R$ if the voltage is fixed and $RI^2$ if the current is fixed: at fixed voltage a wire of smaller resistance heats more, at fixed current one of greater resistance. Currents that are too large are limited by the internal resistance of the battery, by safety and by the energy available. In a wire in series the power is concentrated where the resistance is greater, for example in an imperfect joint, which can overheat. Two equal heaters in series dissipate a quarter of the power they dissipate in parallel.

## Check questions {#controllo}

::: esercizio The power of the glove [base]
What current and what power does a glove with a 48 Ω wire fed at 24 V have?
>>> soluzione
$I = 24/48 = 0.5$ A; $P = 24 \cdot 0.5 = 12$ W.
:::

::: esercizio How long the battery lasts [medio]
The battery’s reserve for the gloves is 100 Wh. How long does it last with two 8 W gloves and with two 16 W ones?
>>> soluzione
$100/16 \approx 6.3$ hours in the first case, $100/32 \approx 3.1$ hours in the second.
:::

::: esercizio The joint [medio]
A 72 Ω wire two metres long contains a joint of 0.5 Ω, and carries a third of an ampere. How much power is concentrated in the joint, and how much in one centimetre of wire?
>>> soluzione
In the joint $P = 0.5 \cdot (1/3)^2 \approx 0.056$ W. One centimetre of wire is $72/200 = 0.36$ Ω and dissipates about 0.040 W. The joint, a few millimetres long, receives more power than a whole centimetre of wire, and becomes hotter.
:::
