---
id: m06
titolo: The slowness of electrons
sottotitolo: Estimate at the entrance to the mine, fed by an aluminium line five kilometres long, of the speed at which the electrons advance in the cable, of the time a single electron would take to arrive from the village, of the mobile charge that the cable contains and of the energy that the line loses on the way in the cold of the planet
tipo: stima
livello: applica
minuti: 35
luogo: sito:miniera
concetti: drift velocity; electric current and current density; resistivity and its dependence on temperature; power and Joule effect; Ohm's law and resistance
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Current and the local conservation of charge” and “Resistance and resistivity”
c-tt: 5000/1.73e-5/(year*86400)
c-ra: 2.65*(1+0.0040*(Tc-20))
c-rl: ra*1e-8*1e4/1.2e-4
c-pl: 3600*ra*1e-8*1e4/1.2e-4/1000
c-pp: 100*3600*ra*1e-8*1e4/1.2e-4/180000
---
## The mine line {#linea}

The Moora mine lies five kilometres from the village, beyond a row of dune crests. Energy reaches it through a buried line: two aluminium conductors with a cross-section of 120 mm² each, running parallel beneath the regolith, one for the outward journey of the current and one for its return. In working hours the line carries 60 amperes at 3000 volts, 180 kilowatts for the pumps, the crushers and the conveyor belts.

At the entrance to the mine Pietro Sartori looks at the panel where the line arrives and asks Aigerim Nurlanova how long the electrons that left the village take to get there. Aigerim suggests that he estimate it himself, with three numbers.

## How many free electrons {#densita}

The first number is the density of the conduction electrons in aluminium. A cubic metre of aluminium weighs 2700 kilograms, and one mole weighs 27 grams: in a cubic metre there are $10^5$ moles, that is about $6 \times 10^{28}$ atoms. Each aluminium atom gives up three electrons to conduction, and the density of the free electrons is therefore

$$n \approx 1.8 \times 10^{29}\ \text{m}^{-3},$$

more than twice that of copper.

## The drift velocity {#deriva}

The second number is the cross-section of the conductor, $A = 1.2 \times 10^{-4}$ m², the third the current, 60 A. From the relation $I = nAev_d$:

$$v_d = \frac{I}{nAe} = \frac{60}{1.8 \times 10^{29} \cdot 1.2 \times 10^{-4} \cdot 1.602 \times 10^{-19}}\ \text{m/s} \approx 1.7 \times 10^{-5}\ \text{m/s}.$$

Seventeen thousandths of a millimetre per second: in one hour an electron advances by about six centimetres.

## The journey of an electron {#viaggio}

To cover the five kilometres of the line, at that speed, an electron would take

$$t = \frac{5000\ \text{m}}{1.7 \times 10^{-5}\ \text{m/s}} \approx 2.9 \times 10^8\ \text{s},$$

more than nine Earth years, about {{tt|1}} years of the planet. The mine, naturally, receives energy from the instant the line is closed. The energy travels in the electromagnetic field that surrounds the conductors, and the electrons moving inside the cable at the mine are those that were already there. A pipe full of water gives the same impression: when the tap is opened, the water that comes out is the nearest, pushed by a pressure that has been transmitted along the whole pipe.

The estimate holds for a direct-current line, like this one. In lines carrying alternating current at 50 cycles per second the electrons oscillate back and forth by a fraction of a micrometre, and an electron that left the power station always stays one step away from its starting point.

## The speed of the signal {#segnale}

If the electrons are so slow, Pietro wants to know how much time passes between the instant when Aigerim closes the switch in the village and the one when the motors of the mine receive the voltage. What propagates is the electric field, which travels along the conductors guided by their presence. In a buried cable, with insulation around the conductors, the speed of propagation is a fraction of the speed of light, usually between a half and two thirds depending on the relative permittivity of the insulation. With two thirds of the speed of light, five kilometres are covered in

$$t \approx \frac{5000}{2 \times 10^8}\ \text{s} = 25\ \mu\text{s},$$

twenty-five millionths of a second. The ratio between the time of an electron and the time of the signal is about $10^{13}$: ten thousand billion. For the village grid the twenty-five microseconds are negligible, and the line can be treated as a circuit in which the voltage changes at the same instant everywhere. For a signal that varies millions of times a second, like that of the aerials, the same line would instead be many wavelengths long, and the model of the simple circuit would no longer hold.

::: esercizio The signal and the electron [base]
How long does the signal take to travel along a 30 km line at two thirds of the speed of light?
>>> soluzione
$t = 30{,}000/2 \times 10^8 = 1.5 \times 10^{-4}$ s, that is 150 µs.
:::

## A sea of charge {#carica}

The slowness of the electrons has their number as its counterpart. One conductor of the line has a volume of $1.2 \times 10^{-4} \cdot 5000 = 0.6$ cubic metres, and contains free electrons with a total charge of

$$Q = neAL \approx 1.8 \times 10^{29} \cdot 1.602 \times 10^{-19} \cdot 0.6\ \text{C} \approx 1.7 \times 10^{10}\ \text{C},$$

an enormous charge, perfectly balanced by that of the positive ions of the lattice. To let 60 coulombs per second through it is enough to shift this sea of charge by a tiny amount.

The disorder is enormous too. The conduction electrons of aluminium move, for quantum reasons that Sommerfeld’s model makes clear, at speeds of about two million metres per second in random directions. The drift is a ripple on that motion: about a hundred-billionth of the typical speed.

## How much the line loses {#perdite}

Aigerim adds one last estimate, the one that interests her most. The path of the current is ten kilometres long, there and back. At 20 degrees aluminium has a resistivity of $2.65 \times 10^{-8}$ Ω·m, which with a temperature coefficient of about 0.0040 per degree goes down to about {{ra|2}} × 10⁻⁸ Ω·m at the mean temperature of the planet, {{Tc|0}} degrees. The resistance of the line, $R = \rho L/A$, is about {{rl|2}} Ω, and with 60 amperes the power dissipated is $RI^2 \approx$ {{pl|1}} kW, {{pp|1}}% of the 180 kW carried. If the line worked at 300 volts instead of 3000, the same power would need 600 amperes, and the losses would grow a hundredfold, exceeding the power to be carried: this is why energy travels at high voltage.

## The comparison with water {#acqua}

Pietro tries to translate the numbers into a familiar image. If in the water pipe of the village, which has a cross-section of a few square centimetres, the water advanced at the drift velocity of the electrons of the line, it would take almost half a day to fill a glass. The mine line instead carries 180 kilowatts, the power of ninety two-kilowatt heaters, with electrons that move a few centimetres an hour. The secret lies in the number of the carriers and in the size of their total charge: an immense sea that shifts by a tiny amount is enough to carry an enormous energy, because the energy travels in the field that pushes it.

## Summary {#riassunto}

In aluminium there are about $1.8 \times 10^{29}$ free electrons per cubic metre. In a line of 120 mm² carrying 60 A they drift at less than two hundredths of a millimetre per second, and they would take years to cover five kilometres; the energy arrives at once because it travels in the field, and the cable is already full of electrons. The mobile charge contained in the cable is billions of coulombs, and the drift is minute compared with the disordered motion of the electrons. The mine line loses by the Joule effect a few per cent of the power, thanks to the high voltage and to the low resistivity of aluminium in the cold.

## Check questions {#controllo}

::: esercizio Copper in place of aluminium [base]
With a copper conductor of the same cross-section and the same current, would the drift velocity be greater or smaller, and by how much?
>>> soluzione
Copper has $n \approx 8.5 \times 10^{28}$ m⁻³, about half: the drift velocity would be about double, $3.7 \times 10^{-5}$ m/s.
:::

::: esercizio Twice the cross-section [base]
How do the drift velocity and the losses change if the cross-section of the conductors doubles, for the same current?
>>> soluzione
The drift velocity halves, the resistance halves, and with the same current the losses $RI^2$ halve as well.
:::

::: esercizio The oscillation [medio]
In an alternating line at 50 Hz the drift velocity oscillates with an amplitude of $1.7 \times 10^{-5}$ m/s. By roughly how much does an electron move at most?
>>> soluzione
In half a period, 0.01 s, with an average speed of the order of two thirds of the amplitude, the electron moves by about $10^{-7}$ m, a tenth of a micrometre.
:::
