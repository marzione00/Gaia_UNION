---
id: m04
titolo: The catalase of potatoes
sottotitolo: Measuring an enzyme with a graduated cylinder and a stopwatch
tipo: esperimento
livello: base
minuti: 50
luogo: sito:serre
concetti: enzyme; active site; denaturation; turnover number; catalyst
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §6.5; D. C. Harris, Quantitative Chemical Analysis, 10th ed., ch. 19; Book of the galaxy, chapter “Energy, enzymes and catalysis”, section “An experiment: the catalase of the potato”
c-gr: g/9.81
---

The greenhouses of {{colonia}} produce three tonnes of potatoes per harvest, and the rejects of the sorting serve the enzymology lesson that Ilse Brandt gives twice a season.

Catalase is the most convenient enzyme a colony can have: abundant, robust, and its product is a gas that is measured with a cylinder.

## The reaction {#reazione}

Catalase decomposes hydrogen peroxide into water and oxygen.

$$2\,\mathrm{H_2O_2} \longrightarrow 2\,\mathrm{H_2O} + \mathrm{O_2}$$

The reaction is strongly exergonic, with a standard Gibbs energy of about minus 103 kilojoules per mole of peroxide, and without a catalyst it proceeds slowly.

The enzyme accelerates it by an enormous factor: its turnover number reaches ten million molecules per second per enzyme molecule, among the highest values known.

| Condition | Half-life of the peroxide at 1% |
|---|---|
| pure solution, in the dark, 20 °C | months |
| with traces of iron | days |
| with a grain of manganese dioxide | minutes |
| with potato catalase | seconds |

The last row is the reason for the lesson: the effect is visible to the naked eye and is measured with elementary instruments.

## The apparatus {#apparecchio}

The set-up fits on a bench and uses what the greenhouses have.

| Component | Function |
|---|---|
| 100 mL flask with a pierced stopper | reaction vessel |
| rubber tube | carries the gas to the cylinder |
| 250 mL graduated cylinder upside down in water | collects and measures the oxygen |
| stopwatch | measures the times |
| balance reading to 0.01 g | weighs the potato discs |
| water thermostat | fixes the temperature |

Weigh potato discs of constant thickness, put them in the flask with twenty millilitres of peroxide at one per cent, close the stopper and read the volume of gas at intervals of ten seconds.

## The data of a session {#dati}

The table reports the session of this year’s class, with two grams of potato at twenty degrees.

| Time (s) | Volume of oxygen (mL) |
|---|---|
| 0 | 0 |
| 10 | 11 |
| 20 | 21 |
| 30 | 29 |
| 40 | 36 |
| 60 | 46 |
| 90 | 55 |
| 120 | 60 |
| 180 | 64 |
| 240 | 65 |

The initial rate is read from the slope in the first twenty seconds, about 1.1 millilitres per second.

The final volume, sixty-five millilitres, corresponds to the peroxide consumed in full: twenty millilitres at one per cent contain 0.2 grams of peroxide, that is,

$$n = \frac{0.200}{34.01} = 5.88\times10^{-3} \ \text{mol} ,$$

which give half of that amount as oxygen, that is, $2.94\times10^{-3}$ moles.

At twenty degrees and at the pressure of the greenhouse, 101 kilopascals, the expected volume is

$$V = \frac{nRT}{p} = \frac{2.94\times10^{-3} \times 8.314 \times 293}{1.01\times10^{5}} = 7.09\times10^{-5} \ \text{m}^3 ,$$

that is, 70.9 millilitres.

The measured value, sixty-five, is ninety-two per cent of the expected one, and the gap is explained by the oxygen dissolved in the water of the cylinder and by the dead volume of the tube.

## The variants {#varianti}

The lesson continues with four variants, one per group.

| Variant | What changes | Expected result |
|---|---|---|
| double amount of potato | more enzyme | initial rate doubled, final volume equal |
| potato boiled for five minutes | denatured enzyme | no visible reaction |
| peroxide doubled | more substrate | final volume doubled, initial rate little different |
| at 40 °C | higher temperature | higher initial rate, then a fall |

The third row is the one that teaches most, because it reveals saturation: if the enzyme is already saturated at one per cent, doubling the substrate does not change the initial rate.

The data of the class give, for the third variant, an initial rate of 1.2 millilitres per second against 1.1, that is, an increase of nine per cent in response to a doubling of the concentration.

The enzyme is therefore almost saturated, and the Michaelis constant turns out to be much smaller than the concentration used.

## The calculation of the constant {#km}

An estimate follows from the two points.

With $v_1 = 1.1$ at concentration $c$ and $v_2 = 1.2$ at concentration $2c$, the ratio of the rates is

$$\frac{v_2}{v_1} = \frac{2c(K_m + c)}{c(K_m + 2c)} = 1.09 ,$$

from which, solving,

$$2K_m + 2c = 1.09 K_m + 2.18 c \quad \Longrightarrow \quad K_m = 0.20 \, c .$$

With an initial concentration of peroxide at one per cent, that is, 0.294 moles per litre, the constant comes out at about 59 millimoles per litre.

The literature value for catalase is of the order of tens of millimoles per litre, so the estimate of the class, obtained with a cylinder and a stopwatch, falls in the right range.

Brandt uses this result as the closing, because it shows that a kinetic quantity can be measured with elementary instruments as long as the design of the experiment is correct.

## Questions {#esercizi}

::: esercizio The boiled potato [base]
Why does the boiled potato produce no oxygen?
>>> soluzione
Because heat breaks the weak bonds that keep the protein folded, the enzyme is denatured and the active site loses the necessary geometry. The reaction remains possible from the energy point of view and, without a catalyst, proceeds too slowly to be visible.
:::

::: esercizio The expected volume [medio]
With 30 mL of peroxide at 1 per cent, what volume of oxygen is expected at 20 degrees and 101 kPa?
>>> soluzione
The mass of peroxide is 0.30 grams, that is, $8.82\times10^{-3}$ moles, which give $4.41\times10^{-3}$ moles of oxygen. The volume is $4.41\times10^{-3} \times 8.314 \times 293/1.01\times10^{5} = 1.06\times10^{-4}$ cubic metres, that is, 106 millilitres.
:::

::: esercizio The design that is missing [avanzato]
The lesson measures the initial rate at two concentrations. Which checks would be needed for a reliable estimate of the Michaelis constant?
>>> soluzione
At least six concentrations are needed, spread over two orders of magnitude around the expected value, because two points near the saturated regime give an estimate dominated by the error. It is also necessary to verify that the rate read is really initial, that is, measured before the substrate is appreciably consumed, and for catalase this means reading in the first five seconds instead of in the first twenty.
:::
