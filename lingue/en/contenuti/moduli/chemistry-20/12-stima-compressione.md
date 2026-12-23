---
id: m12
titolo: How much compression pays off
sottotitolo: An estimate of the gain and of the cost, and the point where they meet
tipo: stima
livello: applica
minuti: 40
luogo: raro:camini
concetti: change of total pressure; operating conditions; pressure constant; trade-off between yield and speed; Haber-Bosch process
fonti: M. Appl, Ammonia, Wiley-VCH, 1999, chapter 3; O. Levenspiel, Chemical Reaction Engineering, 3rd edition, Wiley, 1999, chapter 5; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 2D; Book of the galaxy, chapter “Disturbing the equilibrium”, section “Compressing and expanding”
c-patm: pBar
---

## The question {#domanda}

Mateo Arrieta has to decide whether to take the ammonia reactor from a hundred and twenty to a hundred and eighty bars. The decision requires two numbers: how much is gained in yield and how much it costs in energy and in steel.

The estimate is made in half a page, and the module works it out in full because it is the model of all decisions of this kind.

## The gain in yield {#guadagno}

With the method of the module on pressure, at 450 degrees the fraction of ammonia at equilibrium is 20.0 per cent at a hundred and twenty bars and 25.8 per cent at a hundred and eighty.

The gain of 5.8 points translates into production less directly, because the plant recycles. With recycling, what counts is the number of passes needed to convert a given quantity of fresh gas, and that number is inversely proportional to the conversion per pass.

Going from 20.0 to 25.8 per cent, the passes needed fall in the ratio 20.0 to 25.8, that is, by twenty-two per cent. With the same capacity of the recycle compressor, the production of ammonia therefore grows by twenty-nine per cent.

## The cost in energy {#energia}

The work of isothermal compression is

$$W = nRT\ln\frac{p_2}{p_1} ,$$

and for the fresh gas the ratio goes from $120/{{patm|1}}$ to $180/{{patm|1}}$, that is, from 2.72 to 4.08. The logarithm goes from 1.00 to 1.41, so the work of compressing the fresh gas grows by forty-one per cent.

The recycle gas, which circulates at an almost constant pressure, only has to overcome the pressure drops, and its consumption grows in proportion to the volumetric flow, which at a higher pressure is smaller. The consumption of the recycle compressor therefore falls by about thirty per cent.

The overall balance, calculated on the plant, gives an increase in energy consumption of nine per cent against an increase in production of twenty-nine. The specific consumption per tonne of ammonia improves by sixteen per cent.

## The cost in steel {#acciaio}

The thickness of the wall of a cylindrical vessel under pressure grows in proportion to the pressure, according to Mariotte’s formula:

$$t = \frac{p\,r}{\sigma} ,$$

where $r$ is the inner radius and $\sigma$ the allowable stress of the material at the working temperature.

For the station’s reactor, with an inner radius of 0.60 metres and a steel with an allowable stress of 80 megapascals at 450 degrees, the thickness at a hundred and twenty bars is $1.2\times10^7 \times 0.60/8.0\times10^7 = 0.090$ metres, that is, nine centimetres. At a hundred and eighty bars it becomes 13.5 centimetres.

The mass of the shell grows in proportion to the thickness, hence by fifty per cent. For a reactor with a useful length of three metres, the mass goes from 9.8 to 14.8 tonnes, and the five extra tonnes of special steel require four months of production from the station’s steelworks.

## The meeting point {#incontro}

The final sum compares the value of the additional production with the cost of the investment, expressed in the unit that the station uses for these decisions, that is, equivalent kilowatt-hours.

The additional production is 2.2 tonnes of ammonia per day. Attributing to each tonne the value of the transport avoided, that is, 4,200 kilowatt-hours, one obtains 9,200 kilowatt-hours per day.

The investment costs 5 tonnes of special steel at 2,100 kilowatt-hours per tonne, that is, 10,500 kilowatt-hours, plus the machining, estimated at 6,000: 16,500 in all.

The payback time is therefore 16,500 divided by 9,200, that is, less than two days of additional production.

## The check that changes the answer {#controllo}

A result as favourable as this calls for a check, and the check finds two flaws.

The first concerns the value attributed to the product. The transport avoided holds only for the share of ammonia that is actually exported, and the three planets supplied absorb a fixed quantity of it, already covered. The additional production, beyond that share, is worth as much as its local use in the greenhouses, that is, a tenth: 920 kilowatt-hours per day instead of 9,200.

The second concerns the cost of the steel. The five tonnes required have to be produced here, and they occupy the station’s steelworks for four months. In those four months the works does not produce the two vessels that the contact plant has on its programme, and putting them off has a cost that the energy sum does not see.

Once the balance has been redone with the correct value of the product, the energy payback takes eighteen days, which is still favourable. The decision, however, shifts to different ground: from whether it pays to compress to where those four months of steelmaking yield more, here or at the contact plant.

The meeting decided to put it off. The reactor for a hundred and eighty bars is on the programme for the following year, after the acid vessels.

## The lesson {#lezione}

The notebook reports the episode as an example of an estimate in which the technical numbers were right and the decision lay elsewhere.

The gains in yield, the costs in energy and the wall thicknesses had been calculated correctly. The value attributed to the additional product was wrong, because it assumed an unlimited demand, and the real cost was a productive capacity contested between two departments, which no formula contains.

Mateo points out to the technicians that the chemical part of these decisions is checked with the tables, the economic part with somebody who knows the demand, and the remaining part in a meeting. The mistake is almost always after the first.

## Questions {#esercizi}

::: esercizio The gain in passes [medio]
If the conversion per pass rises from 20.0 to 25.8 per cent, by how much does the number of passes needed fall?
>>> soluzione
By the ratio between the two conversions: $1 - 20.0/25.8 = 0.225$, that is, by twenty-two per cent. With the same recycle capacity the production grows by twenty-nine per cent.
:::

::: esercizio The thickness of the wall [medio]
With an inner radius of 0.60 metres and an allowable stress of 80 megapascals, calculate the thickness required at 180 bars.
>>> soluzione
$t = p r/\sigma = 1.8\times10^7 \times 0.60/8.0\times10^7 = 0.135$ metres, that is, 13.5 centimetres.
:::

::: esercizio The wrong number [avanzato]
In the episode, which number was wrong and how would it have been discovered earlier?
>>> soluzione
The value attributed to the additional ammonia, calculated on the transport avoided as if the whole production could be exported. It would have been discovered by asking the planets supplied what quantity they absorb, that is, by verifying the demand before calculating the revenue.
:::

::: esercizio The specific consumption [avanzato]
With an increase in consumption of nine per cent and in production of twenty-nine, by how much does the consumption per tonne improve?
>>> soluzione
The ratio becomes $1.09/1.29 = 0.845$, that is, the specific consumption falls by sixteen per cent.
:::
