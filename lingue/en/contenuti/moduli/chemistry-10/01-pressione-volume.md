---
id: m01
titolo: Pressure, volume and temperature
sottotitolo: What pressure is and how it is measured under an air sixteen times denser than the Earth’s, and how the laws of Boyle, Charles and Avogadro come together in the equation of state of ideal gases, in the airlocks of {{colonia}}
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: pressure and its units; Boyle's law; Charles's law and absolute temperature; Avogadro's law and molar volume; ideal gas equation of state; orders of magnitude
fonti: R. Boyle, A Defence of the Doctrine Touching the Spring and Weight of the Air, London, 1662; J. L. Gay-Lussac, Recherches sur la dilatation des gaz et des vapeurs, Annales de chimie 43 (1802) 137-175; A. Avogadro, Essai d’une manière de déterminer les masses relatives des molécules élémentaires des corps, Journal de physique 73 (1811) 58-76; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, chapter 6; Book of the galaxy, chapter “Gases and the gaseous state”, sections from “Pressure” to “The equation of state of ideal gases”
c-hg: pPa/(13595*g)
c-hw: pPa/(1000*g)
c-vm: 8.314*T/pPa*1000
c-rap: pBar/1.01325
---
## The airlock {#camera}

Every morning, before going out with his team, Hamid Rostami passes through the main airlock of {{colonia}}. It is a steel room with two doors: one opens onto the colony’s corridors, where the pressure is kept close to the Earth’s, the other onto the outside, where the air of {{pianeta}} pushes with a pressure of about {{pBar|1}} bars. The two doors never open together. When the team is inside, closed in the rigid suits that keep the colony’s pressure within, a compressor slowly brings the pressure of the chamber from the inner value to the outer one, in some twenty minutes; on the way back, a pump takes it down again. On the chamber’s panel a pressure gauge, a thermometer and a volume meter record every passage in the airlock register. This chapter explains the laws that link those three numbers.

## What pressure is {#pressione}

Pressure is the force exerted perpendicularly on a surface, divided by the area of the surface:

$$P = \frac{F}{A} .$$

In the International System it is measured in pascals, one newton per square metre, a small unit. In practice one uses the kilopascal and the bar, which is a hundred thousand pascals and has been the standard pressure of chemistry since 1982. The standard atmosphere, the average pressure of the Earth’s air at sea level, is 101,325 pascals, that is, 1.013 bars or 760 millimetres of mercury.

The pressure of a gas arises from the impacts of its molecules against the walls of the container. On the outer door of the airlock, one metre wide and two high, the air of {{pianeta}} pushes with a force of about three million newtons, the weight of three hundred tonnes on Earth. This is why the door is opened only when the pressure is the same on both sides.

## Absolute pressure and relative pressure {#relativa}

On the panel of the airlock there are two pressure gauges, and newcomers often confuse them. The first measures the absolute pressure, with respect to a vacuum: it shows about one bar in the corridors and about {{pBar|0}} bars outside. The second measures the gauge pressure, that is, the difference between the pressure of the chamber and that of the corridors: it shows zero when the inner door can be opened, and about {{pBar|0}} minus one when the outer one can. Everyday instruments, such as the gauges of cylinders and tyres, almost always measure gauge pressure. In the gas laws, however, absolute pressure is always needed: a gas at zero gauge pressure has the same pressure as its surroundings, far from none at all.

## The barometer {#barometro}

In 1644 Evangelista Torricelli filled with mercury a tube closed at one end and turned it upside down in a basin of mercury: the column went down and stopped at about 76 centimetres, held up by the pressure of the air on the basin. The pressure of a column of liquid of density $\rho$ and height $h$ is $\rho g h$. On {{pianeta}}, with a gravity of about {{g|2}} metres per second squared and a pressure sixteen times greater, a mercury barometer would need a column of about {{hg|1}} metres, and a water one of about {{hw|0}} metres. The weather station in fact uses electronic barometers, with a thin silicon membrane that is deformed under pressure.

::: figura libro-barometro
{"w":560,"h":336,"items":[{"t":"rect","p":[150,250,260,50],"c":"muted","r":4},{"t":"rect","p":[256,60,48,212],"c":"muted","r":2},{"t":"rect","p":[258,118,44,180],"c":"force2","r":1},{"t":"rect","p":[152,262,256,36],"c":"force2","r":2},{"t":"poly","pts":[[254,58],[306,58],[306,272],[254,272]],"close":true,"c":"ax","w":2},{"t":"text","p":[280,92],"s":"vacuum","c":"ax","size":12},{"t":"arrow","p":[370,196,370,256],"c":"force","w":2.4,"head":9},{"t":"text","p":[370,170],"s":"atmospheric","c":"force","size":12},{"t":"text","p":[370,186],"s":"pressure","c":"force","size":12},{"t":"line","p":[232,118,232,262],"c":"ax","w":1.4},{"t":"line","p":[224,118,240,118],"c":"ax","w":1.4},{"t":"line","p":[224,262,240,262],"c":"ax","w":1.4},{"t":"text","p":[222,182],"s":"760 mm","c":"ax","size":13,"a":"end"},{"t":"text","p":[222,200],"s":"at sea level","c":"muted","size":11,"a":"end"},{"t":"text","p":[280,322],"s":"mercury","c":"force2","size":12}]}
---
Torricelli’s barometer. The pressure of the atmosphere on the surface of the mercury in the bowl supports a column about $760\un{mm}$ high; above the column there is a vacuum.
:::

## Boyle’s law {#boyle}

In 1662 Robert Boyle studied how the volume of a fixed quantity of air varies with the pressure. He found that, at constant temperature, the volume is inversely proportional to the pressure:

$$PV = \text{constant}, \qquad P_1V_1 = P_2V_2 .$$

Hamid sees its effects every day. A closed plastic bag, full of air at the colony’s pressure, goes limp when the airlock rises to the outside pressure: its volume is reduced about {{rap|0}} times. On the way back, the same bag swells again. A bag filled outside and brought in, on the other hand, bursts: this is why the teams never bring back sealed containers without venting them.

## Charles’s law and absolute zero {#charles}

A gas heated at constant pressure expands. Around 1787 Jacques Charles, and in 1802 Joseph Louis Gay-Lussac, measured that at constant pressure the volume grows linearly with the temperature, and that the lines of all gases, extended downwards, reach zero volume at the same temperature, $-273.15$ degrees. No gas gets there, because it condenses first; but that temperature has a precise meaning: it is absolute zero. In the Kelvin scale, proposed by William Thomson in 1848, the temperature is obtained from the Celsius one by adding 273.15, and Charles’s law becomes a proportionality:

$$\frac{V}{T} = \text{constant} .$$

In the same way, at constant volume, the pressure is proportional to the absolute temperature. The teams’ cylinders, left in the light of the white star, warm up and their pressure rises; the register allows for it, and the safety valves are set accordingly. The same effect can be seen with the sounding balloons of the weather station: a balloon inflated in the morning, when the air is cool, grows taut in the hottest hours and goes limp in the evening. Between 10 and 30 degrees the absolute temperature grows by about 7 per cent, and the volume of the balloon grows by as much, if the pressure stays the same.

::: figura libro-charles
{"w":640,"h":300,"items":[{"t":"line","p":[60,250,600,250],"c":"ax","w":1.6},{"t":"arrow","p":[360,262,360,40],"c":"ax","w":1.6,"head":9},{"t":"text","p":[368,46],"s":"volume (L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"temperature (°C)","c":"ax","size":13,"a":"end"},{"t":"line","p":[140,250,140,255],"c":"ax","w":1.2},{"t":"text","p":[140,270],"s":"−200","c":"muted","size":12},{"t":"line","p":[250,250,250,255],"c":"ax","w":1.2},{"t":"text","p":[250,270],"s":"−100","c":"muted","size":12},{"t":"line","p":[360,250,360,255],"c":"ax","w":1.2},{"t":"text","p":[360,270],"s":"0","c":"muted","size":12},{"t":"line","p":[470,250,470,255],"c":"ax","w":1.2},{"t":"text","p":[470,270],"s":"100","c":"muted","size":12},{"t":"line","p":[580,250,580,255],"c":"ax","w":1.2},{"t":"text","p":[580,270],"s":"200","c":"muted","size":12},{"t":"line","p":[355,204,360,204],"c":"ax","w":1.2},{"t":"text","p":[351,208],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,158,360,158],"c":"ax","w":1.2},{"t":"text","p":[351,162],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,112,360,112],"c":"ax","w":1.2},{"t":"text","p":[351,116],"s":"30","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,66,360,66],"c":"ax","w":1.2},{"t":"text","p":[351,70],"s":"40","c":"muted","size":12,"a":"end"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,18.5537233],[200,39.3398799]],"c":"force2","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,18.5537233]],"c":"force2","w":1.6,"dash":true},{"t":"text","p":[588,73],"s":"1 bar","c":"force2","size":12,"a":"start"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,9.2768617],[200,19.6699399]],"c":"force3","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,9.2768617]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[588,163.5],"s":"2 bar","c":"force3","size":12,"a":"start"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,4.6384308],[200,9.83497]],"c":"force","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,4.6384308]],"c":"force","w":1.6,"dash":true},{"t":"text","p":[588,208.8],"s":"4 bar","c":"force","size":12,"a":"start"},{"t":"circle","p":[59.5,250,5],"c":"force4"},{"t":"text","p":[59.5,270],"s":"−273.15","c":"force4","size":12},{"t":"text","p":[150,60],"s":"solid part: measurements","c":"muted","size":11},{"t":"text","p":[150,76],"s":"dashed: extrapolation","c":"muted","size":11}]}
---
Volume of one mole of ideal gas as a function of temperature, at three different pressures. The extended lines all meet at the same point, at $-273.15\,^\circ\mathrm{C}$; no real gas gets that far, because it condenses first.
:::

## Avogadro’s law {#avogadro}

In 1811 Amedeo Avogadro proposed that equal volumes of different gases, at the same temperature and pressure, contain the same number of molecules. The volume of a mole of gas, the molar volume, is therefore the same for all ideal gases under the same conditions: 22.7 litres at zero degrees and one bar, 24.8 litres at 25 degrees and one bar. Outdoors on {{pianeta}}, at the average temperature and at the pressure of the air, a mole of gas occupies barely {{vm|2}} litres. The same volume contains the same number of molecules of hydrogen, nitrogen or carbon dioxide, even though their masses are extremely different: what counts is the number of particles striking the walls, and their chemical nature weighs very little.

## How much the planet’s air weighs {#peso}

So small a molar volume has a consequence that the teams feel every time they go out. In a cubic metre of outside air there are about six hundred and fifty moles of gas, sixteen times more than in a cubic metre of the Earth’s air. If that air were made mostly of nitrogen, like the Earth’s, a cubic metre would weigh almost nineteen kilograms: walking in the open means displacing a fluid sixteen times denser than the Earth’s air, and the wind, even when slow, pushes with the force of a gale. The colony’s leaf-shaped platforms, wide and thin, are designed to exploit this push.

## The equation of state {#stato}

The three laws come together in a single relation. The volume is proportional to the amount and to the absolute temperature, and inversely proportional to the pressure:

$$PV = nRT ,$$

with the gas constant $R = 8.314$ joules per mole per kelvin, that is, 0.08314 litre bars per mole per kelvin. A gas that obeys this equation exactly is called ideal. No real gas does so at every pressure and temperature, but at pressures of a few bars and at temperatures well above the boiling point the deviations are smaller than one per cent. At sixteen bars, as in the air of {{pianeta}}, they begin to be felt, and the third chapter deals with them.

For a fixed quantity of gas passing from one state to another, the equation gives

$$\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2} ,$$

which contains the three laws as particular cases. It is the relation Hamid uses most often.

## A sum from the register {#registro}

The register of an ordinary day gives an example. The airlock has a volume of thirty cubic metres. At the start it contains air from the colony at 1.0 bar and 20 degrees; the compressor brings it to 16.0 bars by mixing it with filtered outside air, at the same temperature. How many moles of gas does the chamber contain at the end? With $PV = nRT$, $n = 16.0\cdot10^5 \times 30/(8.314 \times 293) \approx 19{,}700$ moles, sixteen times the initial 1230. During the compression, however, the thermometer rises by a few degrees, because compressing a gas warms it; and the pressure settles only when the chamber has cooled. This is why Hamid always waits two minutes before opening the door.

## The units in the register {#unita}

The register uses the bar for all pressures, the kelvin for temperatures in calculations and degrees Celsius for those read on thermometers, the cubic metre for the volumes of the chambers and the litre for those of the cylinders. Hamid insists with new technicians on two conversions, which put right almost all the mistakes: add 273.15 to the degrees Celsius before using a gas law, and remember that one bar is a hundred kilopascals and one cubic metre a thousand litres. With the gas constant written as 0.08314 litre bars per mole per kelvin, pressures in bars and volumes in litres can be used directly, without going through the pascal.

## Questions {#esercizi}

::: esercizio The bag [base]
A bag contains 2.0 litres of air at 1.0 bar. What volume does it occupy at 16.0 bars, at the same temperature?
>>> soluzione
$V_2 = P_1V_1/P_2 = 1.0 \times 2.0/16.0 = 0.125$ litres, an eighth of a litre.
:::

::: esercizio The cylinder in the sun [base]
A cylinder at 200 bars and 20 degrees is left in the sun and reaches 50 degrees. What pressure does it reach, if the volume does not change?
>>> soluzione
$P_2 = 200 \times 323/293 \approx 220$ bars. The temperature must always be in kelvins.
:::
