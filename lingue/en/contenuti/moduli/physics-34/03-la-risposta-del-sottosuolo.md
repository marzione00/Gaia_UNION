---
id: m03
titolo: The answer of the subsoil
sottotitolo: Field chapter at the Nemo outpost, where two magnetometers, one on the ground and one on a satellite, record together the oscillations of the field carried by the stellar wind, to understand that a changing magnetic field creates an electric field with closed lines even without wires, how the currents induced in a conducting body respond according to Lenz’s law and how this response revealed the ocean of Europa and makes it possible to look inside a planet
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: induced electric fields; Lenz's law; induction sounding; motional electromotive force; Faraday's law
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Induced electric fields” and “Induction in the Jovian system”; for the Moon, the works of Dyal and Parkin on the magnetometers of Apollo and Explorer 35 and that of Hood and colleagues on the data of Lunar Prospector, published in 1999
c-dsk: sqrt(2/(4*pi*1e-7*1e-2*2*pi/1000))/1000
c-dsk2: sqrt(2/(4*pi*1e-7*1e-2*2*pi/10))/1000
---
## Two magnetometers {#magnetometri}

The Nemo outpost is an isolated dome on a basalt plateau, two days by rover from {{colonia}}, far from any current produced by the colony. Yuki Hasegawa has installed a magnetometer there in a small shaft dug into the rock, and a second magnetometer circles the planet on a small satellite. Matilde Rovelli accompanies her for a week. The planet has no magnetic field of its own, and the two instruments record the field carried by the stellar wind: a few tens of nanotesla, constantly changing in direction and strength, with oscillations lasting from a few seconds to many hours. Yuki shows Matilde the two traces one over the other. They look very much alike, with one difference: on the ground the fast oscillations of the horizontal component are a little wider. The planet, Yuki says, answers.

## An electric field without charges {#indotto}

To understand the answer, Yuki goes back to Faraday’s law. In a loop at rest, crossed by a changing magnetic field, an electromotive force appears. Something must be pushing the charges along the loop, and the loop is at rest: the push comes from an **induced electric field**, which the varying magnetic field produces in space even without the loop. The law can be written in general form

$$\oint\vec E\cdot d\vec s = -\frac{d\Phi_B}{dt}:$$

the circulation of the electric field along any closed line is equal to the rate at which the magnetic flux through the line changes, with a minus sign. The lines of this field are closed, like those of a vortex, and for a field of this kind the potential loses its meaning, because going round a closed line one comes back to the starting point with a work different from zero. In a circular region of radius $R$ where a uniform field changes at the rate $dB/dt$, the induced electric field at a distance $r$ from the centre is $(r/2)\,dB/dt$, and it grows on moving away from the centre.

## The currents in the rock {#correnti}

If the region where the field changes holds a material that conducts, the induced electric field drives currents in it, called eddy currents or Foucault currents. By Lenz’s law those currents produce a field that opposes the variation of the external field. Under the surface of {{pianeta}}, when the field of the wind changes quickly, the currents induced in the conducting layers create a response field that pushes the variations back outwards. At the surface it adds to the external field in the horizontal component and reduces it in the vertical one. This is what the magnetometer in the shaft sees. The satellite, in orbit, measures the field that arrives; the shaft measures the field that arrives plus the answer of the planet. From the comparison of the two Yuki works out how well the subsoil conducts and at what depth.

## The depth you choose {#profondita}

The secret of the method, Yuki explains, is the frequency. An oscillating field penetrates into a conductor to a characteristic depth, called the penetration depth,

$$\delta = \sqrt{\frac{2}{\mu_0\sigma\omega}},$$

with $\sigma$ the conductivity and $\omega$ the angular frequency of the oscillation. Fast oscillations stay near the surface, slow ones go deep. In a rock with a conductivity of one hundredth of a siemens per metre, an oscillation with a period of ten seconds penetrates for about {{dsk2|0}} kilometres, one with a period of a thousand seconds for about {{dsk|0}}. By analysing separately the oscillations of different periods, Yuki obtains the conductivity at different depths, like a doctor who changes the wavelength of an ultrasound scan.

## What lies under Nemo {#nemo}

After months of recordings, the result is surprising. Down to about twenty kilometres the rock conducts very little, as expected of a cold, dry basalt. Between about 20 and 30 kilometres down there is a layer with a conductivity of a few siemens per metre, a thousand times greater, which only a salty liquid can explain: water rich in salts, kept liquid by the internal heat of the planet, trapped in the porous rock. Further down the conductivity drops again, and towards the centre it grows once more, the sign of a metallic core. Matilde looks at the graph in silence, then asks whether the water under her feet could harbour life. Yuki answers that induction says the water is there, salty and liquid; to know what it contains they will have to drill.

## The currents in the grids {#reti}

Matilde asks whether the same induced field can do damage. Yuki tells her that on Earth, during the strongest magnetic storms, the field at the ground changes by hundreds of nanotesla in a few minutes, and the electric field induced in the ground reaches a few volts per kilometre. A power line hundreds of kilometres long, earthed at both ends, closes an enormous circuit, and almost steady currents flow in it that saturate the transformers. On {{pianeta}}, with no magnetic field of its own and no magnetosphere to soften the variations, the field of the wind reaches the ground directly, and the colony has built its grid short and earthed at a single point, so that no long circuit can pick up those currents.

## The ocean of Europa {#europa}

The same question was asked, on Earth, by the scientists of the Galileo probe, in orbit around Jupiter from 1995. Jupiter’s field has its axis tilted by about 10 degrees with respect to the axis of rotation, and the field that sweeps over Europa changes direction with a period of about 11 hours, the time Jupiter takes to turn with respect to the moon. Between 1996 and 2000 Galileo’s magnetometer, on several flybys, measured near Europa a field that changed direction following Jupiter’s field, like that of an induced dipole opposing the variation. The flyby of January 2000 was planned so that the Jovian field would point the opposite way to that of the earlier flybys, and Europa’s field reversed as predicted. Ice conducts too little: the most natural explanation is a layer of salty water, at least a few kilometres thick, beneath the crust. Similar measurements point to oceans inside Callisto and Ganymede as well, and the Europa Clipper probe, expected in the Jovian system in 2030, will repeat the measurement with many flybys at several frequencies, just as Yuki does with the oscillations of the wind.

::: figura libro-europa
{"w":760,"h":290,"items":[{"t":"circle","p":[380,150,92],"c":"muted"},{"t":"circle","p":[380,150,80],"c":"force2"},{"t":"circle","p":[380,150,64],"c":"body"},{"t":"text","p":[380,180],"s":"rocky interior","c":"ax","size":10},{"t":"text","p":[480,58],"s":"ice","c":"ax","size":10,"a":"start"},{"t":"text","p":[484,90],"s":"salty ocean","c":"force2","size":10,"a":"start"},{"t":"arrow","p":[40,60,170,60],"c":"force","w":2,"head":8},{"t":"arrow","p":[40,105,170,105],"c":"force","w":2,"head":8},{"t":"arrow","p":[40,195,170,195],"c":"force","w":2,"head":8},{"t":"arrow","p":[40,240,170,240],"c":"force","w":2,"head":8},{"t":"text","p":[40,40],"s":"variable component of Jupiter’s field","c":"force","size":10,"a":"start"},{"t":"poly","pts":[[369.2,242.6],[371.3,243.3],[373.4,243.8],[375.6,244.2],[377.8,244.4],[380,244.5],[382.2,244.4],[384.4,244.2],[386.6,243.8],[388.7,243.3],[390.8,242.6]],"c":"accent","w":1.4,"dash":true},{"t":"poly","pts":[[369.2,57.4],[371.3,56.7],[373.4,56.2],[375.6,55.8],[377.8,55.6],[380,55.5],[382.2,55.6],[384.4,55.8],[386.6,56.2],[388.7,56.7],[390.8,57.4]],"c":"accent","w":1.4,"dash":true},{"t":"poly","pts":[[332.5,230.2],[333.1,233.5],[333.9,236.7],[334.8,239.9],[336,243],[337.2,246.1],[338.7,249],[340.2,251.8],[341.9,254.6],[343.8,257.1],[345.8,259.6],[347.9,261.9],[350.1,264.1],[352.5,266.1],[354.9,267.9],[357.5,269.6],[360.1,271.1],[362.8,272.4],[365.6,273.5],[368.4,274.4],[371.3,275.1],[374.2,275.6],[377.1,275.9],[380,276],[382.9,275.9],[385.8,275.6],[388.7,275.1],[391.6,274.4],[394.4,273.5],[397.2,272.4],[399.9,271.1],[402.5,269.6],[405.1,267.9],[407.5,266.1],[409.9,264.1],[412.1,261.9],[414.2,259.6],[416.2,257.1],[418.1,254.6],[419.8,251.8],[421.3,249],[422.8,246.1],[424,243],[425.2,239.9],[426.1,236.7],[426.9,233.5],[427.5,230.2]],"c":"accent","w":1.4,"dash":true},{"t":"poly","pts":[[332.5,69.8],[333.1,66.5],[333.9,63.3],[334.8,60.1],[336,57],[337.2,53.9],[338.7,51],[340.2,48.2],[341.9,45.4],[343.8,42.9],[345.8,40.4],[347.9,38.1],[350.1,35.9],[352.5,33.9],[354.9,32.1],[357.5,30.4],[360.1,28.9],[362.8,27.6],[365.6,26.5],[368.4,25.6],[371.3,24.9],[374.2,24.4],[377.1,24.1],[380,24],[382.9,24.1],[385.8,24.4],[388.7,24.9],[391.6,25.6],[394.4,26.5],[397.2,27.6],[399.9,28.9],[402.5,30.4],[405.1,32.1],[407.5,33.9],[409.9,35.9],[412.1,38.1],[414.2,40.4],[416.2,42.9],[418.1,45.4],[419.8,48.2],[421.3,51],[422.8,53.9],[424,57],[425.2,60.1],[426.1,63.3],[426.9,66.5],[427.5,69.8]],"c":"accent","w":1.4,"dash":true},{"t":"arrow","p":[420,150,340,150],"c":"accent","w":2.4,"head":9},{"t":"text","p":[570,260],"s":"induced field, opposite sense","c":"accent","size":10,"a":"start"}]}
---
Induction in a salty ocean. Jupiter’s field striking Europa has a component that changes sense every half rotation period of the planet; the currents induced in the conducting layer produce a response field that opposes the change, according to Lenz’s law. The field measured near the moon is the sum of the two.
:::

## The Moon and its core {#luna}

The method of the two magnetometers, one that measures the external field and one that measures the field on the ground, was used for the first time on the Moon. The Explorer 35 satellite, in lunar orbit from July 1967, measured the field of the solar wind; the magnetometer left by the astronauts of Apollo 12, in November 1969, measured the field at the surface. The comparison gave a conductivity that grows with depth, from the almost insulating rock of the surface to much greater values hundreds of kilometres down, where the rock is hotter. In 1998 the Lunar Prospector probe measured the induced field while the Moon was crossing the tail of the Earth’s magnetosphere, where the external field changes sharply: the analysis, published in 1999, indicated a metallic core with a radius of about 340 kilometres, with an uncertainty of about a hundred.

## The circuit of Io {#io}

Yuki tells Matilde about the most spectacular case of induction in the Solar System. Io, Jupiter’s volcanic moon, travels along its orbit where Jupiter’s field is about 2 microtesla. The plasma of the magnetosphere turns with Jupiter, once every ten hours, and overtakes Io at about 57 kilometres per second. With respect to the plasma, Io is a conductor 3640 kilometres wide that cuts across the field lines, and between its two sides a motional electromotive force $B\ell v$ of about 400 thousand volts appears. The field lines, along which the plasma conducts well, close the circuit through Jupiter’s upper atmosphere: currents estimated in millions of amperes flow, and light above Jupiter’s poles an auroral spot that follows Io along its orbit.

## Summary {#riassunto}

A changing magnetic field produces an induced electric field, even without conductors, with closed lines and circulation equal to $-d\Phi_B/dt$; such a field admits no potential. In a conducting material the induced field drives eddy currents, which by Lenz’s law produce a field opposite to the variation. Oscillations of different period penetrate to different depths $\delta = \sqrt{2/(\mu_0\sigma\omega)}$, and by comparing the external field with that at the ground one works out the conductivity of the subsoil at various depths. In this way Galileo revealed the ocean of Europa, the magnetometers of Apollo and Explorer 35 the conductivity of the Moon and Lunar Prospector its core; in this way Yuki found salty water under Nemo. Io, cutting across Jupiter’s field, generates about 400 kV.

## Check questions {#controllo}

::: esercizio The induced field [base]
In a circular region the uniform magnetic field grows by 0.50 T/s. What is the induced electric field 10 cm from the centre?
>>> soluzione
$E = (r/2)\,dB/dt = 0.050\times0.50 = 0.025$ V/m.
:::

::: esercizio The penetration depth [medio]
In salty water with a conductivity of 3.0 S/m, how far does an oscillation with a period of 100 s penetrate? And one with a period of 11 hours, like that of Jupiter’s field on Europa?
>>> soluzione
With $T = 100$ s one has $\omega \approx 0.0628$ rad/s and $\delta = \sqrt{2/(4\pi\times10^{-7}\times3.0\times0.0628)} \approx 2.9$ km. With 11 hours, about 39,600 s, $\omega \approx 1.59\times10^{-4}$ rad/s and $\delta \approx 58$ km.
:::

::: esercizio The electromotive force of Io [avanzato]
Check the value of about 400 kV for Io, with a field of 2.0 µT, a relative speed of 57 km/s and a diameter of 3640 km. What current would flow with a total circuit resistance of 0.1 Ω?
>>> soluzione
$\mathcal E = B\ell v = 2.0\times10^{-6}\times3.64\times10^{6}\times5.7\times10^{4} \approx 4.1\times10^{5}$ V. With 0.1 Ω the current would be about $4\times10^{6}$ A, millions of amperes, as estimated.
:::
