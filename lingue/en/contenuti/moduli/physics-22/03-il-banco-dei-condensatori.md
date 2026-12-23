---
id: m03
titolo: The capacitor bank
sottotitolo: Field chapter at the outpost at the foot of the escarpment, where a goods lift raises the containers of the mine and gives back energy when it lowers them, on capacitance, on the parallel-plate capacitor, on capacitors in series and in parallel, on stored energy and its density, on dielectrics, on polarisation, on the displacement field and on dielectric strength
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: capacity; parallel-plate capacitor; capacitors in series and in parallel; energy of the capacitor; energy density of the electric field; dielectrics and dielectric constant; polarisation and displacement field; dielectric strength and discharge in gases
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraphs “Potential, conductors, capacitance and dielectrics” and “Energy stored in a capacitor”; for the double-layer cells, the data sheets of the manufacturers of 3000-farad supercapacitors
c-mgh: 1e4*g*80/1e6
---
## The Solten goods lift {#montacarichi}

The Solten outpost stands at the foot of the escarpment that separates the colony’s plateau from the plain of the mines. A goods lift on inclined rails carries containers full of ore up a height of eighty metres, and brings the empty ones back down. Each ascent of a ten-tonne container requires, against the gravity of the planet, an energy of about {{mgh|1}} megajoules; each descent gives back almost as much, because the motor of the lift, as it brakes the load, works as a generator.

Nkechi Eze shows Elisa Lombardi where that energy ends up: in a refrigerated cabinet, inside the hull of the outpost, eight hundred aluminium cylinders as large as a bottle are connected to each other by copper bars. They are supercapacitors, and in a few seconds they accumulate the energy of the descent and give it back to the next ascent. The colony’s batteries store much more energy per kilogram, but they charge more slowly and wear out after a few thousand cycles; capacitors withstand hundreds of thousands of rapid cycles.

## What capacitance is {#capacita}

A capacitor is made of two conductors, the plates, separated by an insulator. When it is connected to a generator, one of the plates becomes charged with $+Q$ and the other with $-Q$, and a potential difference $V$ is set up between the two. If the charge doubles the field between the plates doubles, and with it the potential difference: charge and voltage are proportional. The ratio between the two is the capacitance,

$$C = \frac{Q}{V},$$

which depends only on the shape and position of the conductors and on the material that separates them. It is measured in farads: one farad is one coulomb per volt. Alessandro Volta, who in the years around 1780 studied the relation between the quantity of electricity and the voltage, introduced the very terms capacity and tension.

## The parallel-plate capacitor {#piano}

The simplest capacitor is made of two flat plates of area $A$, parallel, at a distance $d$ much smaller than their size. The charges spread uniformly over the inner faces with density $\sigma = Q/A$, and Gauss’s law gives a uniform field between the plates

$$E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}.$$

The potential difference is $V = Ed$, and therefore

$$C = \frac{\varepsilon_0 A}{d}.$$

The capacitance grows with the area and decreases with the distance. Two plates of one square metre, one millimetre apart, with air between them, have a capacitance of just 8.9 nanofarads. To build a parallel-plate capacitor of one farad with the same gap between the plates, plates of more than a hundred square kilometres would be needed, a square with sides of over ten kilometres. The farad is an enormous unit, and the cylinders in Nkechi’s cabinet, which are worth three thousand each, must resort to a trick that we shall see later.

## In series and in parallel {#serie}

A single cylinder withstands at most 2.7 volts. To work at higher voltages capacitors must be connected in series, one after the other. In series each capacitor carries the same charge, because the facing plates of two neighbouring capacitors form an insulated conductor, initially neutral; the voltages add up, and the equivalent capacitance satisfies

$$\frac{1}{C_{\text{series}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots$$

Connected in parallel, that is with the corresponding plates joined together, capacitors all have the same voltage, the charges add up, and the capacitances add up:

$$C_{\text{parallel}} = C_1 + C_2 + \dots$$

In the cabinet of the outpost the eight hundred cylinders form four rows of two hundred in series, and the four rows are connected in parallel. Each row withstands $200 \cdot 2.7 = 540$ V and has a capacitance of $3000/200 = 15$ F; the four rows together make 60 F at 540 V.

## Stored energy {#energia}

Charging a capacitor costs work, because each new charge must be pushed against the potential difference created by those already there. When the plate carries the charge $q$, the voltage is $q/C$, and bringing one more charge $\mathrm{d}q$ requires $\mathrm{d}W = (q/C)\,\mathrm{d}q$. Adding up from zero to the final charge $Q$ we obtain the [energy of the capacitor](unit:physics-22#g-energia):

$$U = \int_0^Q \frac{q}{C}\,\mathrm{d}q = \frac{Q^2}{2C} = \frac{1}{2}CV^2 = \frac{1}{2}QV.$$

The factor of one half is a reminder that the voltage grows during charging: the first charges pass free, the last pay the full voltage. A cylinder of 3000 F at 2.7 V contains about 11 kJ, that is 3 watt-hours; the whole bank, with 60 F at 540 V, about 8.7 MJ, as much as one ascent of the lift needs. A lithium-ion battery with the same energy would save more than nine tenths of the mass: the cylinders weigh half a kilo each and store about 6 watt-hours per kilogram, batteries around 200.

## The energy lies in the field {#densita}

The energy of a capacitor can be attributed to the field between the plates. In the parallel-plate capacitor, substituting $C = \varepsilon_0 A/d$ and $V = Ed$,

$$U = \frac{1}{2}\varepsilon_0 E^2 \,(Ad),$$

where $Ad$ is the volume occupied by the field. The energy density of the electric field is therefore

$$u = \frac{1}{2}\varepsilon_0 E^2.$$

The result, proved here for a particular case, holds in general: wherever there is an electric field there is energy, in proportion to the square of the field. The air of Earth withstands about three million volts per metre before becoming a conductor, and at that field the energy density is only 40 joules per cubic metre. If the dense air of the planet bore a field seven times as great, the density would grow by a factor of almost fifty, to about 2 kJ per cubic metre: an air capacitor remains in any case a very poor store of energy.

## Dielectrics {#dielettrici}

In 1837 Michael Faraday filled the space between the plates of a spherical capacitor with shellac, sulphur or glass, and found that, at the same voltage, the capacitor took in more charge than with air. The ratio between the capacitance with the insulator and that with a vacuum is the relative permittivity $\varepsilon_r$ of the material:

$$C = \varepsilon_r \varepsilon_0 \frac{A}{d}.$$

For air $\varepsilon_r$ exceeds unity by a few ten-thousandths; for plastics it is between 2 and 4, for glass between 4 and 10, for water about 80 at room temperature and about 60 at the mean temperature of the planet.

The reason lies in the molecules of the insulator. In an electric field every molecule is slightly deformed, with the positive charges pushed along the field and the negative ones the opposite way, and molecules that already have a dipole, like those of water, tend to orient themselves. The insulator is polarised. In its interior the charges of neighbouring dipoles compensate each other, but on the two faces next to the plates there remains a layer of bound charges of opposite sign to those of the plates, which reduces the field. For the same free charge on the plates, the field in the insulator becomes $E_0/\varepsilon_r$, the voltage falls in the same proportion and the capacitance grows.

## The displacement field {#spostamento}

The polarisation $\vec P$ is the dipole moment per unit volume of the insulator, and the density of the bound charges on its surface is $\sigma_b = \vec P \cdot \hat n$. In Gauss’s law two kinds of charge then appear: the free ones, which can be brought and taken away with a wire, and the bound ones, which depend on the field itself. It is convenient to separate them by defining the [displacement field](unit:physics-22#s-7-3)

$$\vec D = \varepsilon_0 \vec E + \vec P, \qquad \oint \vec D \cdot \mathrm{d}\vec A = Q_{\text{free}}.$$

The flux of $\vec D$ depends only on the free charges. In the parallel-plate capacitor $D = \sigma$, the density of free charge on the plates, with or without the insulator. In linear, isotropic materials $\vec P$ is proportional to $\vec E$ and $\vec D = \varepsilon_r \varepsilon_0 \vec E$; the relation holds only for these materials, and in a crystal or in an insulator subjected to very strong fields it becomes more complicated.

## The trick of supercapacitors {#doppio-strato}

The cylinders of the outpost use two devices together. The plates are made of activated carbon, a spongy material that offers more than a thousand square metres of surface per gram. The insulator is replaced by a layer of ions of the electrolyte that settles against the surface of the carbon, less than a nanometre from the charges of the plate. An enormous area and a minute distance give capacitances of thousands of farads, at a price: above 2.7 volts the electrolyte decomposes. The data sheets also set a maximum working temperature of around 65 degrees, and this is why the cabinet is refrigerated: the air of the planet, at {{Tc|0}} degrees, would ruin them in a short time.

## Dielectric strength {#rigidita}

Every insulator withstands a maximum field, its dielectric strength, beyond which electrons are torn from the atoms and the insulator is punctured. For the air of Earth in ordinary conditions the strength is about 3 MV/m; for the plastic films of power capacitors, several hundred MV/m. The maximum voltage of a capacitor is the product of the dielectric strength and the thickness of the insulator, and its maximum energy per unit volume grows with the square of the strength. In gases the strength depends on the density, and in the air of the planet it is much greater than on Earth: a subject that the colony has measured with care ever since the first expedition.

## Summary {#riassunto}

Capacitance is the ratio between the charge and the voltage of a capacitor; for the parallel-plate capacitor it is $\varepsilon_0 A/d$. In parallel the capacitances add up, in series their inverses add up. The energy of a capacitor is $\frac12 CV^2$, and it can be attributed to the field with the density $\frac12\varepsilon_0E^2$. An insulator between the plates is polarised, reduces the field for the same charge and multiplies the capacitance by the relative permittivity. The displacement field $\vec D$ has a flux that depends only on the free charges. The dielectric strength sets the maximum field that an insulator withstands.

## Check questions {#controllo}

::: esercizio The capacitance of two plates [base]
Two plates of 0.50 m² are 2.0 mm apart in a vacuum. What is the capacitance? And with a plastic of relative permittivity 2.5 between them?
>>> soluzione
$C = 8.854 \times 10^{-12} \cdot 0.50/0.0020 \approx 2.2$ nF; with the plastic $2.5$ times as much, about $5.5$ nF.
:::

::: esercizio Three capacitors in series [medio]
Three capacitors of 6, 3 and 2 µF are connected in series at 12 V. What is the equivalent capacitance, and what charge does each carry?
>>> soluzione
$1/C = 1/6 + 1/3 + 1/2 = 1$, so $C = 1$ µF. In series the charge is the same for all: $Q = CV = 12$ µC.
:::

::: esercizio Voltage doubled [medio]
A charged capacitor is disconnected from the generator and the distance between its plates is doubled. What happens to the charge, to the voltage and to the energy?
>>> soluzione
The charge stays the same, the capacitance halves, the voltage doubles and the energy $Q^2/2C$ doubles: the work done to pull apart the plates, which attract each other, ends up in the energy of the field.
:::

::: esercizio The layer of ions [avanzato]
If the layer of ions of a supercapacitor behaved like a parallel-plate capacitor with $\varepsilon_r = 10$ and $d = 0.5$ nm, what capacitance would one square metre of surface have?
>>> soluzione
$C = 10 \cdot 8.854 \times 10^{-12}/0.5 \times 10^{-9} \approx 0.18$ F per square metre: with a thousand square metres per gram we reach hundreds of farads per gram of carbon.
:::
