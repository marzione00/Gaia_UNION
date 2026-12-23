---
id: m01
titolo: What a thermometer measures
sottotitolo: Field chapter on temperature, from the colony’s airlock, where a thermometer passes from the air of the modules to the freezing air of the planet, to the zeroth law that makes every measurement possible, from the Celsius, Kelvin and Fahrenheit scales to the absolute zero suggested by gases, as far as the expansion of the pipelines that lengthen and shorten between day and night
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: temperature and the zeroth law; temperature scales; thermal expansion; ideal gas equation; gas laws
fonti: Book of the galaxy, chapter “Ideal gases”, paragraphs “System, surroundings and state”, “Temperature and the zeroth law” and “Thermal expansion and the response of instruments”
c-tk: T
c-tf: 1.8*(T-273.15)+32
c-dl: 12e-6*120*50*100
c-da: 23e-6*120*50*100
---
## A thermometer in the airlock {#camera}

Every module of {{colonia}} communicates with the outside through an airlock, a small room with two doors that never open together. When a settler goes out, the airlock is emptied of its air, which goes back into the module’s tanks; when the settler comes back in, it is filled again. Oluwaseun Adeyemi, in his first week of work with Defne Kaya, has hung three different thermometers on the wall of the airlock: a liquid thermometer, in a narrow glass tube, an electronic thermometer with a platinum probe and a small gas thermometer made with a bottle and a pressure gauge. He wants to see how they respond when the airlock passes from the air of the modules, at about twenty degrees, to that of the planet, at {{Tc|0}} degrees.

The first thing that he notices is the time. When the airlock is emptied and the outer door opens, the freezing air comes in slowly, because it is extremely thin; the three thermometers begin to go down, but each at its own rate. The platinum probe, small and thin, goes down in a few seconds; the liquid thermometer in a few tens of seconds; the bottle of the gas thermometer, large and thick, in several minutes. But in the end, after a quarter of an hour, the three thermometers all read the same temperature.

## What a thermometer measures {#principio}

A thermometer measures its own temperature. It is a trivial remark, but it contains the fundamental idea. When two bodies at different temperatures are put into contact, the hotter one gives energy to the colder one until the two reach the same temperature and the net exchange stops: they are in thermal equilibrium. A thermometer, put into contact with a body, reaches equilibrium with it, and its reading then also indicates the temperature of the body.

For the method to work we need a property of nature that the physicists of the nineteenth century used without stating it, and that was formulated explicitly only in the 1930s, after the first three laws of thermodynamics; this is why it is called the [zeroth law](unit:physics-18#s-6-3). If two bodies are each in thermal equilibrium with a third body, then they are in thermal equilibrium with each other. The third body is the thermometer. Thanks to the zeroth law we can compare two distant objects that have never come into contact: if the thermometer reads the same value for both, on being put into contact they would exchange no energy.

Temperature is therefore the quantity that decides thermal equilibrium and the spontaneous direction of the exchange of energy: from the body at the higher temperature to the one at the lower temperature. Heat, instead, is the energy that passes from one body to another because of the difference in temperature. A body possesses internal energy, and heat is the energy in transit between two bodies.

## Why the thermometers go down at different rates {#tempi}

Oluwaseun understands the first phenomenon observed. Every thermometer has to exchange energy with the air until its temperature equals that of the air, and the time needed depends on how much energy it has to give up and on how quickly it manages to do so. The platinum probe has a tiny mass and a surface that is large compared with its mass; the glass bottle has a large mass and a surface that is small compared with its volume. The bottle takes longer.

In the planet’s air, so thin, the exchange is even slower than on Earth, because the molecules that strike the thermometer are few. Defne points out to him a related effect, very important for people who work outside: a thermometer exposed to the light of the star is heated by radiation more than the thin air manages to cool it, and it reads a temperature higher than that of the air. To measure the temperature of the planet’s air the thermometer has to be kept in the shade and ventilated.

The thermometer, moreover, disturbs what it measures. A warm probe dipped into a little cold water warms it slightly before reaching equilibrium, and the temperature read is that of the system formed by water and probe. For a glass of water the effect is negligible; for a drop it matters.

## The scales {#scale}

To give temperature a number a scale is needed. The first scales were built by choosing two phenomena that always happen at the same temperature, the fixed points, and dividing the interval between them into equal parts. In 1742 the Swedish astronomer Anders Celsius proposed a scale with a hundred degrees between the melting of ice and the boiling of water at atmospheric pressure; in its original version water boiled at zero and ice melted at a hundred, and the scale was reversed shortly after his death. About twenty years earlier, the instrument maker Daniel Fahrenheit had built reliable mercury thermometers, with a scale on which ice melts at 32 degrees and water boils at 212; it is still used in the United States. The average temperature of the planet, {{Tc|0}} degrees Celsius, is about {{tf|0}} degrees Fahrenheit.

The scale used by physics is another, the absolute or Kelvin scale, from the name of the British physicist William Thomson, Lord Kelvin, who proposed it in 1848. Its degrees have the same size as Celsius degrees, but its zero coincides with absolute zero, the lowest possible temperature, about 273 degrees below the Celsius zero:

$$T\,(\text{K}) = t\,(°\text{C}) + 273.15.$$

The average temperature of the planet is therefore about {{tk|1}} kelvins. In the Kelvin scale the degree symbol is omitted: we say “225 kelvins”, and we write 225 K.

## The zero suggested by gases {#zero}

Absolute zero is not an arbitrary choice like the Celsius zero. It is suggested by the behaviour of gases. Oluwaseun sees it with his gas thermometer: the bottle is closed, full of air, and the gauge measures the pressure of the air in the bottle. If the bottle is heated the pressure grows, if it is cooled the pressure falls, and it does so regularly: at constant volume, the pressure of a gas grows in proportion to the temperature. If the measured pressures are plotted on a graph as a function of the Celsius temperature, the points lie on a straight line, and by extending the line to zero pressure we always arrive at the same point, about −273 °C, whatever the gas and whatever the quantity of gas in the bottle.

The French physicist Guillaume Amontons, at the beginning of the eighteenth century, had already realised that at a very low temperature the pressure of a gas would vanish. The Kelvin scale makes the proportionality direct: at constant volume, the pressure of a rarefied gas is proportional to the absolute temperature. For this reason in the gas laws the temperature must always be written in kelvins, and one of the simplest checks of a calculation with gases is making sure that no temperature has been left in degrees Celsius.

## The thermometer as an instrument {#strumenti}

Every thermometer makes use of a property that changes with temperature. The liquid thermometer uses the expansion of the liquid in the bulb, which rises in a thin tube. The resistance thermometer uses the electrical resistance of a platinum wire, which grows with temperature in a very regular way. The gas thermometer uses the pressure of a gas at constant volume, and is the closest to the absolute scale: this is why for a century it was the reference instrument of laboratories. Thermocouples use the voltage that forms between two different metals welded together; infrared thermometers measure the radiation emitted by a surface.

Different instruments, calibrated at the same fixed points, may deviate a little between one fixed point and another, because the properties that they use do not all vary in the same way. Oluwaseun sees this in the airlock: at {{Tc|0}} degrees, the liquid thermometer and the platinum probe differ by a few tenths of a degree. The international convention today fixes the scale with a series of fixed points and of reference instruments, chosen so that the temperature measured approximates the thermodynamic temperature as closely as possible.

## Expansion {#dilatazione}

Almost all bodies lengthen when their temperature grows. For a rod of length $L$, for changes in temperature that are not too large, the elongation is proportional to the length and to the change in temperature:

$$\Delta L = \alpha\,L\,\Delta T,$$

where $\alpha$ is the coefficient of linear expansion, a property of the material: about twelve millionths per kelvin for steel, twenty-three for aluminium, less than one for quartz glass. The volume grows in a similar way, with a coefficient of volume expansion that for a solid is about three times the linear one.

On the planet expansion is a daily problem. The thin air holds back little heat, and between day and night the temperature of the ground changes by tens of degrees. A steel pipeline 120 metres long, connecting two modules, with a variation of 50 kelvins between day and night lengthens and shortens by about {{dl|1}} centimetres; an aluminium one, by about {{da|1}}. For this reason the pipelines in the open have bellows joints, which absorb the expansion without breaking. Railway tracks and bridges on Earth have expansion joints for the same reason.

Water is an exception. Between zero and four degrees Celsius, as it warms up, it contracts instead of expanding, and at four degrees it has its greatest density. On freezing, then, it expands by almost a tenth. It is the reason why ice floats, why lakes freeze from the surface and why a pipe full of water that freezes may burst.

## Summary {#riassunto}

A thermometer measures its own temperature, and indicates it as the temperature of a body when it has reached thermal equilibrium with it. The zeroth law states that two bodies in equilibrium with a third are in equilibrium with each other, and makes it possible to compare temperatures. Temperature decides the direction of the spontaneous exchange of energy; heat is the energy exchanged because of a difference in temperature. The Celsius and Fahrenheit scales use arbitrary fixed points; the Kelvin scale starts from absolute zero, suggested by the behaviour of gases, and is to be used in all the gas laws. Bodies expand with temperature in proportion to their length and to the change in temperature, with the exception of water near four degrees.

## Check questions {#controllo}

::: esercizio Three thermometers and a glass [base]
A liquid thermometer and a platinum probe, which have been in the same glass of water for a long time, both read 18 °C. What can be said, by the zeroth law, about the water and the two instruments?
>>> soluzione
Each thermometer is in thermal equilibrium with the water; by the zeroth law the two thermometers are in equilibrium with each other, and the common temperature, 18 °C, is also that of the water.
:::

::: esercizio From Celsius to Kelvin [base]
Express in kelvins the melting temperature of ice, that of a module at 21 °C and the average temperature of the planet.
>>> soluzione
273.15 K, 294.15 K and about {{tk|1}} K.
:::

::: esercizio The aluminium pipeline [medio]
An aluminium pipeline 40 m long goes from the temperature of the night, −75 °C, to that of midday, −20 °C. By how much does it lengthen, with $\alpha = 23 \times 10^{-6}$ K⁻¹?
>>> soluzione
$\Delta L = 23 \times 10^{-6} \times 40 \times 55 \approx 0.051$ m, about 5 cm.
:::

::: esercizio The thermometer in the sun [medio]
Why does a thermometer exposed to the light of the star, in the open on the planet, read a temperature higher than that of the air, more so than it would on Earth?
>>> soluzione
The thermometer absorbs the radiation of the star and reaches equilibrium between the energy received by radiation and the energy given up to the air. Thin air, with few molecules, takes energy from it very slowly, and equilibrium is established at a temperature higher than that of the air.
:::
