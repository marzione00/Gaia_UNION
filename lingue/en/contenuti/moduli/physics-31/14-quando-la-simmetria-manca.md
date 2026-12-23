---
id: m14
titolo: When symmetry is missing
sottotitolo: Limits discussed in the abandoned tunnels of the Rael mine, where a geophysicist and an engineer list the cases in which Gauss’s law stays true but stops being a tool for calculation, those in which a planet is not a sphere, those in which a Faraday cage lets fields through and those in which the inverse-square law itself is put to the test
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: Gauss's law; Gauss's law for gravity; conductors and Faraday cage; mass and structure of planets; dielectrics
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraphs “Gauss’s law”, “Charged conductors”, “The mass of planets and their interior” and “Common mistakes”
c-qq: (2*pi/(dayH*3600))^2*(R*1000)^3/(g*(R*1000)^2)*1000
c-bulge: (2*pi/(dayH*3600))^2*(R*1000)^3/(g*(R*1000)^2)*R
c-dh: dayH
---
## The Rael tunnels {#gallerie}

The Rael mine was closed when its seam ran out, and the tunnels have stayed empty, a few hours by rover from {{colonia}}. Ruggero Bellandi and Amaranta Celli take Viola Sartirana there to recover an old gravimeter and some of the expedition’s capacitors, and along the way they set her an unusual exercise: to list the cases in which Gauss’s law, which Viola has been using for weeks, stops helping.

## True, but of no use {#inutile}

The first limit does not concern the truth of the law, which holds for any closed surface and any distribution of charge. It concerns its usefulness. The law says what the flux is, that is a sum of the field over the whole surface; to obtain the field at a point, a surface is needed on which the field is constant, and this happens only when symmetry requires it. For a uniformly charged cube, for a disc or for a wire of finite length the symmetry is insufficient: the law stays true, but the field has to be calculated by adding up the contributions of all the charges, with Coulomb’s law, or with a computer.

The simple formulas too hold only far from the edges. The field of a charged plane is constant as long as the distance from the plane is much smaller than its dimensions; near the edge of a finite plate, the field bends and weakens. Between the plates of a real capacitor the field is uniform at the centre and spreads out at the edges, and the formula $\varepsilon_0 A/d$ is the more precise the smaller the distance is compared with the plates.

## The flattened planet {#schiacciato}

Ruggero moves on to gravity. A rotating planet departs from a sphere: rotation flattens it at the poles and widens it at the equator. The comparison between the centrifugal force at the equator and gravity is measured by the number $q = \omega^2R^3/(GM)$, where $\omega$ is the angular velocity of rotation. For Earth it is about 3.5 thousandths, and its equatorial radius exceeds the polar one by about 21 kilometres. For the planet, which rotates in {{dh|1}} hours, $q$ is about {{qq|1}} thousandths, almost double that of Earth, and the equatorial bulge should be some tens of kilometres, about {{bulge|0}} kilometres according to the simplest estimate. On a flattened planet the field changes from one point to another of the spherical Gaussian surface, and gravity at the poles is stronger than at the equator, because the poles are closer to the centre and because the centrifugal force is missing there. On Earth the difference is about half a percentage point, from 9.78 metres per second squared at the equator to 9.83 at the poles.

The orbits of probes measure precisely these departures from spherical symmetry, and this is why they say something about the interior: a planet with its mass concentrated at the centre is flattened less than a uniform one at the same speed of rotation.

## The cage that lets things through {#gabbia}

Amaranta takes the floor on conductors. The theorem that makes the field inside a Faraday cage zero holds for static or slow electric fields, when the charges of the conductor have time to redistribute themselves. For fields that oscillate very quickly things are different: the charges follow the field only in a thin layer of the surface, the skin depth, and a sheet thinner than that layer lets part of the field through. A copper cage stops radio waves well, but a constant magnetic field, like that of the planet, passes through it unhindered. To screen slow magnetic fields special magnetic materials are needed, alloys of nickel and iron, which gather the lines of the magnetic field and divert them around the space to be protected.

A second condition concerns the openings. A mesh screens waves with a wavelength much greater than its holes and lets shorter ones through, like light through the door of a microwave oven. A telephone wrapped in aluminium foil stops receiving, but a telephone inside a cage with wide meshes goes on doing so.

## The dielectric that gives way {#cede}

Capacitors too have a limit. A dielectric withstands a maximum field, beyond which it breaks down: electrons are torn from the molecules, a discharge passes through the material and damages it. Earth’s air gives way at about three million volts per metre, polyethylene film at a few hundred million, but with defects and air bubbles much sooner. The energy density of a capacitor, $\tfrac12\kappa\varepsilon_0 E^2$, is therefore limited by the maximum field of the dielectric, and this is why ordinary capacitors store little energy compared with batteries. Many dielectrics, moreover, stop being linear when the field grows, and their relative permittivity changes with the field.

## The inverse square put to the test {#prova}

Ruggero ends with the deepest limit. The whole of Gauss’s law rests on the fact that the field falls exactly as the inverse square of the distance. For the electric field experiments with concentric shells have confirmed it with extraordinary precision. For gravity the checks are more difficult, because gravity between laboratory objects is extremely weak. The most sensitive torsion balances, like those of the Eöt-Wash group at the University of Washington, have tested Newton’s law down to distances of a few tens of micrometres, without finding deviations. At the opposite scales, in the extremely intense fields near neutron stars and black holes, Newton’s gravity gives way to general relativity, and Gauss’s law for gravity stays valid only as an approximation.

## Summary {#riassunto}

Gauss’s law always holds, but it serves to calculate the field only when symmetry makes the field constant on the surface; the formulas of the plane and of the capacitor hold far from the edges. A rotating planet is flattened: for the planet the ratio $q = \omega^2R^3/(GM)$ is about 6 thousandths, almost double that of Earth, and gravity at the poles exceeds that at the equator. A Faraday cage screens slow electric fields and waves longer than its meshes, but lets through constant magnetic fields and shorter waves. Dielectrics give way beyond a maximum field, which limits the energy of capacitors. The inverse square is verified with extremely high precision for the electric field and down to tens of micrometres for gravity, which in intense fields follows general relativity.

## Check questions {#controllo}

::: esercizio The finite plane [base]
A charged square plate has a side of 1 m. Up to what distance from its centre do you expect the formula of the infinite plane to be a good approximation?
>>> soluzione
As long as the distance is much smaller than the side, a few centimetres: at distances comparable with the side the plate no longer looks infinite and the field falls.
:::

::: esercizio Earth’s number [medio]
Calculate $q = \omega^2R^3/(GM)$ for Earth, with a sidereal day of 86,164 s, $R = 6.378 \times 10^{6}$ m and $GM = 3.986 \times 10^{14}$ m³/s².
>>> soluzione
$\omega = 2\pi/86{,}164 \approx 7.29 \times 10^{-5}$ rad/s, and $q = (7.29 \times 10^{-5})^2 \times (6.378 \times 10^{6})^3/3.986 \times 10^{14} \approx 3.5 \times 10^{-3}$.
:::

::: esercizio The greatest energy [avanzato]
A polyethylene film capacitor, with $\kappa = 2.3$, works with a maximum field of 200 MV/m. How much energy does it store at most per cubic metre of dielectric, and how much per kilogram, with a density of 920 kg/m³?
>>> soluzione
$u = \tfrac12 \times 2.3 \times 8.854 \times 10^{-12} \times (2 \times 10^{8})^2 \approx 4.1 \times 10^{5}$ J/m³, that is about 440 J/kg: some thousand times less than a lithium battery.
:::
