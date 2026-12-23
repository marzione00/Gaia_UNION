---
id: m09
titolo: Why hybrids open beyond ninety degrees
sottotitolo: The proof of Coulson’s relation between the angle of two hybrid orbitals and their s character, with its consequences for water, for the heavy hydrides and for the strained ring of cyclopropane
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: hybrid orbitals; s character and Coulson's relation; tetrahedral angle; limits of the VSEPR model; lone pairs and bond angles
fonti: C. A. Coulson, Valence, 2nd edition, Oxford University Press, 1961, chapter 8; C. A. Coulson, W. E. Moffitt, The properties of certain strained hydrocarbons, Philosophical Magazine 40 (1949) 1-35; H. A. Bent, An appraisal of valence-bond structures and hybridization in compounds of the first-row elements, Chemical Reviews 61 (1961) 275-311; Book of the galaxy, chapter “Molecular geometry and VSEPR”, box “The s character of a hybrid”
---
## The problem {#problema}

In an old abandoned prefabricated hut on the edge of the volcanic region, which the teams use as a shelter during ash storms, Lin Yuhan has written the relation $\cos\theta = -1/\lambda$ on a blackboard still hanging on the wall, and beneath it the question that Tuulikki Saarinen’s older students had asked her: where does it come from? This module reconstructs the proof, which requires only two properties of atomic orbitals and a scalar product.

## The ingredients {#ingredienti}

Two facts are needed. The first: the $s$ and $p$ orbitals of one and the same atom are orthogonal, that is, the integral of their product over all space is zero, and each is normalised, with the integral of its square equal to one. The second: a $p$ orbital can point in any direction. If $\mathbf{u}$ is a unit vector, the orbital $p_{\mathbf{u}} = u_x\,p_x + u_y\,p_y + u_z\,p_z$ is a $p$ orbital directed along $\mathbf{u}$, and the integral of the product of two $p$ orbitals directed along $\mathbf{u}$ and $\mathbf{v}$ is $\mathbf{u}\cdot\mathbf{v} = \cos\theta$, where $\theta$ is the angle between the two directions.

## The hybrid {#ibrido}

A hybrid directed along $\mathbf{u}$ is written

$$h = N\,(s + \sqrt{\lambda}\,p_{\mathbf{u}}) ,$$

where the number $\lambda$ measures how much the $p$ orbital weighs with respect to the $s$ orbital. Normalisation requires the integral of $h^2$ to be one. Since $s$ and $p_{\mathbf{u}}$ are orthogonal and normalised, the cross term vanishes and there remains

$$N^2\,(1 + \lambda) = 1, \qquad N^2 = \frac{1}{1 + \lambda} .$$

The $s$ character of the hybrid, that is, the fraction of its density due to the $s$ orbital, is therefore $1/(1+\lambda)$, and the $p$ character is $\lambda/(1+\lambda)$.

## Orthogonality {#ortogonalita}

Two hybrids of the same atom, meant for two different bonds, must be orthogonal to each other, otherwise they would partly describe the same region and the same electron. Take two equivalent hybrids, with the same $\lambda$, directed along $\mathbf{u}$ and $\mathbf{v}$:

$$\int h_1 h_2 = N^2 \left(1 + \lambda\,\mathbf{u}\cdot\mathbf{v}\right) = N^2\,(1 + \lambda\cos\theta) = 0 .$$

The mixed products between $s$ and $p$ vanish by orthogonality; the product of the two $s$ is one, that of the two $p$ is $\cos\theta$. Coulson’s relation follows:

$$\cos\theta = -\frac{1}{\lambda} .$$

If the two hybrids have different weights, $\lambda_1$ and $\lambda_2$, the same calculation gives $\cos\theta = -1/\sqrt{\lambda_1\lambda_2}$.

## The checks {#verifiche}

For four equivalent hybrids, the single $s$ orbital is divided into equal parts: each has $s$ character equal to a quarter, that is, $\lambda = 3$, and $\cos\theta = -1/3$, the angle of the tetrahedron. For three equivalent hybrids, $s$ character equal to a third, $\lambda = 2$, $\cos\theta = -1/2$, that is, 120 degrees. For two, $\lambda = 1$ and 180 degrees. The relation recovers the three families of hybrids.

There is a second constraint worth writing down: the sum of the $s$ characters of all the hybrids of an atom is one, because the atom has only one $s$ orbital to distribute. In water, where the angle of 104.5 degrees gives $\lambda \simeq 4$ and an $s$ character of 20 per cent for each bonding hybrid, the two bonds use 40 per cent of the $s$ orbital; the two lone pairs share the remaining 60 per cent.

::: figura libro-ibridi
{"w":660,"h":240,"items":[{"t":"poly","pts":[[110,96],[109.8,93.9],[109.3,92.1],[108.4,90.5],[107.2,88.9],[105.7,87.5],[103.9,86.2],[101.8,85],[99.5,84],[96.9,83.1],[94.1,82.3],[91.2,81.8],[88.2,81.3],[85.1,81.1],[82,81],[78.9,81.1],[75.8,81.3],[72.8,81.8],[69.9,82.3],[67.1,83.1],[64.5,84],[62.2,85],[60.1,86.2],[58.3,87.5],[56.8,88.9],[55.6,90.5],[54.7,92.1],[54.2,93.9],[54,96],[54,96],[54.2,98.1],[54.7,99.9],[55.6,101.5],[56.8,103.1],[58.3,104.5],[60.1,105.8],[62.2,107],[64.5,108],[67.1,108.9],[69.9,109.7],[72.8,110.2],[75.8,110.7],[78.9,110.9],[82,111],[85.1,110.9],[88.2,110.7],[91.2,110.2],[94.1,109.7],[96.9,108.9],[99.5,108],[101.8,107],[103.9,105.8],[105.7,104.5],[107.2,103.1],[108.4,101.5],[109.3,99.9],[109.8,98.1],[110,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[110,96],[110.2,98.1],[110.7,99.9],[111.6,101.5],[112.8,103.1],[114.3,104.5],[116.1,105.8],[118.2,107],[120.5,108],[123.1,108.9],[125.9,109.7],[128.8,110.2],[131.8,110.7],[134.9,110.9],[138,111],[141.1,110.9],[144.2,110.7],[147.2,110.2],[150.1,109.7],[152.9,108.9],[155.5,108],[157.8,107],[159.9,105.8],[161.7,104.5],[163.2,103.1],[164.4,101.5],[165.3,99.9],[165.8,98.1],[166,96],[166,96],[165.8,93.9],[165.3,92.1],[164.4,90.5],[163.2,88.9],[161.7,87.5],[159.9,86.2],[157.8,85],[155.5,84],[152.9,83.1],[150.1,82.3],[147.2,81.8],[144.2,81.3],[141.1,81.1],[138,81],[134.9,81.1],[131.8,81.3],[128.8,81.8],[125.9,82.3],[123.1,83.1],[120.5,84],[118.2,85],[116.1,86.2],[114.3,87.5],[112.8,88.9],[111.6,90.5],[110.7,92.1],[110.2,93.9],[110,96]],"c":"force2","w":1.8,"close":true},{"t":"circle","p":[110,96,4],"c":"ax"},{"t":"text","p":[110,188],"s":"sp","c":"force2","size":13},{"t":"text","p":[110,206],"s":"two hybrids at 180°","c":"muted","size":11},{"t":"text","p":[110,224],"s":"BeCl₂, CO₂, C₂H₂","c":"ax","size":11},{"t":"poly","pts":[[330,96],[332.1,95.8],[333.9,95.3],[335.5,94.4],[337.1,93.2],[338.5,91.7],[339.8,89.9],[341,87.8],[342,85.5],[342.9,82.9],[343.7,80.1],[344.2,77.2],[344.7,74.2],[344.9,71.1],[345,68],[344.9,64.9],[344.7,61.8],[344.2,58.8],[343.7,55.9],[342.9,53.1],[342,50.5],[341,48.2],[339.8,46.1],[338.5,44.3],[337.1,42.8],[335.5,41.6],[333.9,40.7],[332.1,40.2],[330,40],[330,40],[327.9,40.2],[326.1,40.7],[324.5,41.6],[322.9,42.8],[321.5,44.3],[320.2,46.1],[319,48.2],[318,50.5],[317.1,53.1],[316.3,55.9],[315.8,58.8],[315.3,61.8],[315.1,64.9],[315,68],[315.1,71.1],[315.3,74.2],[315.8,77.2],[316.3,80.1],[317.1,82.9],[318,85.5],[319,87.8],[320.2,89.9],[321.5,91.7],[322.9,93.2],[324.5,94.4],[326.1,95.3],[327.9,95.8],[330,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[330,96],[328.8,94.3],[327.5,93],[325.9,92],[324.1,91.3],[322,90.8],[319.8,90.6],[317.4,90.6],[314.9,90.9],[312.2,91.4],[309.4,92.1],[306.6,93],[303.8,94.2],[301,95.5],[298.3,97],[295.6,98.7],[293,100.4],[290.6,102.3],[288.4,104.2],[286.4,106.3],[284.6,108.3],[283.1,110.4],[281.9,112.5],[281,114.5],[280.4,116.5],[280.1,118.4],[280.2,120.3],[280.6,122.1],[281.5,124],[281.5,124],[282.7,125.7],[284.1,127],[285.6,128],[287.4,128.7],[289.5,129.2],[291.7,129.4],[294.1,129.4],[296.6,129.1],[299.3,128.6],[302.1,127.9],[304.9,127],[307.7,125.8],[310.5,124.5],[313.3,123],[315.9,121.3],[318.5,119.6],[320.9,117.7],[323.1,115.8],[325.1,113.7],[326.9,111.7],[328.4,109.6],[329.6,107.5],[330.5,105.5],[331.1,103.5],[331.4,101.6],[331.3,99.7],[330.9,97.9],[330,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[330,96],[329.1,97.9],[328.7,99.7],[328.6,101.6],[328.9,103.5],[329.5,105.5],[330.4,107.5],[331.6,109.6],[333.1,111.7],[334.9,113.7],[336.9,115.8],[339.1,117.7],[341.5,119.6],[344.1,121.3],[346.7,123],[349.5,124.5],[352.3,125.8],[355.1,127],[357.9,127.9],[360.7,128.6],[363.4,129.1],[365.9,129.4],[368.3,129.4],[370.5,129.2],[372.6,128.7],[374.4,128],[375.9,127],[377.3,125.7],[378.5,124],[378.5,124],[379.4,122.1],[379.8,120.3],[379.9,118.4],[379.6,116.5],[379,114.5],[378.1,112.5],[376.9,110.4],[375.4,108.3],[373.6,106.3],[371.6,104.2],[369.4,102.3],[367,100.4],[364.4,98.7],[361.7,97],[359,95.5],[356.2,94.2],[353.4,93],[350.6,92.1],[347.8,91.4],[345.1,90.9],[342.6,90.6],[340.2,90.6],[338,90.8],[335.9,91.3],[334.1,92],[332.5,93],[331.2,94.3],[330,96]],"c":"force2","w":1.8,"close":true},{"t":"circle","p":[330,96,4],"c":"ax"},{"t":"text","p":[330,188],"s":"sp²","c":"force2","size":13},{"t":"text","p":[330,206],"s":"three hybrids at 120°","c":"muted","size":11},{"t":"text","p":[330,224],"s":"BF₃, C₂H₄","c":"ax","size":11},{"t":"poly","pts":[[550,96],[552.1,95.8],[553.9,95.3],[555.5,94.4],[557.1,93.2],[558.5,91.7],[559.8,89.9],[561,87.8],[562,85.5],[562.9,82.9],[563.7,80.1],[564.2,77.2],[564.7,74.2],[564.9,71.1],[565,68],[564.9,64.9],[564.7,61.8],[564.2,58.8],[563.7,55.9],[562.9,53.1],[562,50.5],[561,48.2],[559.8,46.1],[558.5,44.3],[557.1,42.8],[555.5,41.6],[553.9,40.7],[552.1,40.2],[550,40],[550,40],[547.9,40.2],[546.1,40.7],[544.5,41.6],[542.9,42.8],[541.5,44.3],[540.2,46.1],[539,48.2],[538,50.5],[537.1,53.1],[536.3,55.9],[535.8,58.8],[535.3,61.8],[535.1,64.9],[535,68],[535.1,71.1],[535.3,74.2],[535.8,77.2],[536.3,80.1],[537.1,82.9],[538,85.5],[539,87.8],[540.2,89.9],[541.5,91.7],[542.9,93.2],[544.5,94.4],[546.1,95.3],[547.9,95.8],[550,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550,96],[549.1,94.1],[548,92.6],[546.6,91.3],[545,90.3],[543.1,89.5],[540.9,88.9],[538.6,88.5],[536,88.3],[533.3,88.3],[530.4,88.5],[527.5,89],[524.5,89.6],[521.5,90.4],[518.6,91.4],[515.6,92.6],[512.8,93.9],[510.1,95.3],[507.6,96.8],[505.3,98.4],[503.2,100.2],[501.3,101.9],[499.7,103.7],[498.5,105.6],[497.5,107.5],[496.9,109.3],[496.7,111.2],[496.8,113],[497.3,115],[497.3,115],[498.2,117],[499.3,118.5],[500.7,119.7],[502.4,120.8],[504.3,121.6],[506.4,122.2],[508.8,122.6],[511.3,122.8],[514.1,122.7],[516.9,122.5],[519.8,122.1],[522.8,121.4],[525.8,120.6],[528.8,119.6],[531.7,118.5],[534.5,117.2],[537.2,115.8],[539.7,114.2],[542.1,112.6],[544.2,110.9],[546,109.1],[547.6,107.3],[548.9,105.5],[549.8,103.6],[550.4,101.7],[550.7,99.9],[550.5,98],[550,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550,96],[548.6,97.5],[547.6,99.1],[546.9,100.8],[546.5,102.8],[546.5,104.9],[546.7,107.1],[547.2,109.4],[548,111.9],[549,114.4],[550.3,116.9],[551.8,119.5],[553.5,122],[555.3,124.5],[557.4,126.9],[559.5,129.2],[561.7,131.3],[564.1,133.3],[566.4,135.1],[568.8,136.7],[571.2,138],[573.5,139],[575.8,139.8],[578,140.3],[580,140.5],[582,140.4],[583.8,139.9],[585.5,139.1],[587.2,137.9],[587.2,137.9],[588.6,136.4],[589.6,134.8],[590.3,133],[590.6,131.1],[590.7,129],[590.4,126.8],[589.9,124.5],[589.2,122],[588.1,119.5],[586.9,117],[585.4,114.4],[583.7,111.9],[581.8,109.4],[579.8,107],[577.7,104.7],[575.4,102.6],[573.1,100.6],[570.7,98.8],[568.4,97.2],[566,95.9],[563.7,94.8],[561.4,94.1],[559.2,93.6],[557.1,93.4],[555.2,93.5],[553.4,94],[551.7,94.7],[550,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550,96],[549.9,98.1],[550.3,99.9],[551,101.7],[552,103.3],[553.3,104.9],[555,106.4],[556.9,107.8],[559.2,109.1],[561.6,110.3],[564.2,111.3],[567.1,112.2],[570,113],[573.1,113.6],[576.2,114],[579.3,114.3],[582.4,114.4],[585.4,114.3],[588.4,114],[591.2,113.6],[593.9,113],[596.3,112.2],[598.5,111.3],[600.5,110.2],[602.1,108.9],[603.5,107.5],[604.5,106],[605.3,104.2],[605.7,102.2],[605.7,102.2],[605.7,100.1],[605.4,98.3],[604.7,96.5],[603.7,94.8],[602.3,93.3],[600.7,91.8],[598.7,90.4],[596.5,89.1],[594.1,87.9],[591.4,86.9],[588.6,86],[585.6,85.2],[582.6,84.6],[579.5,84.2],[576.4,83.9],[573.3,83.8],[570.2,83.9],[567.3,84.2],[564.4,84.6],[561.8,85.2],[559.4,86],[557.2,86.9],[555.2,88],[553.5,89.3],[552.2,90.7],[551.1,92.2],[550.4,93.9],[550,96]],"c":"muted","w":1.8,"close":true,"dash":true},{"t":"circle","p":[550,96,4],"c":"ax"},{"t":"text","p":[550,188],"s":"sp³","c":"force2","size":13},{"t":"text","p":[550,206],"s":"four hybrids at 109.5°","c":"muted","size":11},{"t":"text","p":[550,224],"s":"CH₄, NH₃, H₂O","c":"ax","size":11}]}
---
The three families of hybrid orbitals of carbon and the other elements of the second period, with the angles between the main lobes and some molecules that use them. The dashed lobe of the $sp^3$ hybridisation lies behind the plane of the page.
:::

## The main consequence {#novanta}

Since $\lambda$ is positive, $\cos\theta$ is always negative, and the angle between two equivalent hybrids formed from $s$ and $p$ orbitals is always larger than 90 degrees. When the $s$ character tends to zero, $\lambda$ grows without limit and the angle approaches 90 degrees from above. It is exactly what is observed in the hydrides of the third, fourth and fifth periods, with angles of 93, 92 and 91 degrees: the bonds use almost pure $p$ orbitals, and the angle approaches the lower limit the relation allows.

## What it says and what it leaves open {#portata}

Coulson’s relation links two quantities, the angle and the $s$ character, without saying which of the two is the cause of the other. In a real molecule the angle is measured, and the $s$ character is deduced from it; or else the energy of the molecule is calculated for various compositions of the hybrids, and the lowest is found, which fixes both the angle and the $s$ character. The relation holds for hybrids formed only from $s$ and $p$ orbitals of the same shell; it does not hold for bent bonds, in which the hybrids do not point towards the bound atoms, nor for elements in which $d$ orbitals take part in the bonds.

## Two different pairs {#coppie-diverse}

The proof says how much $s$ character is left for the lone pairs of water, but leaves its distribution between the two free. The commonest drawing shows them as two identical ears, each with 30 per cent $s$ character. Measurements suggest a different description. The photoelectron spectrum of water, which measures the energy needed to tear the electrons from the various orbitals, shows two distinct bands attributed to the lone pairs, at about 12.6 and 14.7 electronvolts. One pair occupies a pure $p$ orbital, perpendicular to the plane of the molecule; the other an orbital rich in $s$ character, in the plane, pointing away from the hydrogens. The two descriptions, identical ears or different pairs, give the same total electron density, because they are different combinations of the same orbitals; for the energy of the single electrons the second is the correct one.

## Bent’s rule {#bent}

In 1961 Henry Bent summed up many data in one rule: an atom directs more $p$ character towards the more electronegative substituents and keeps more $s$ character in the orbitals directed towards the less electronegative substituents or towards the lone pairs. By Coulson’s relation, more $p$ character means narrower angles. The rule explains why in nitrogen trifluoride the angle, 102.2 degrees, is smaller than in ammonia, and why in fluoromethane the angle between the bonds with hydrogen widens beyond that of the tetrahedron.

## The strained ring {#ciclopropano}

The relation has a surprising consequence for cyclopropane, $\mathrm{C_3H_6}$, a ring molecule with three carbon atoms at the corners of an equilateral triangle. The angles between the carbon nuclei are 60 degrees, much less than 90. No pair of hybrids of $s$ and $p$ can point at 60 degrees. In 1949 Charles Coulson and William Moffitt concluded that the hybrids of the bonds between carbons point outside the triangle, forming an angle of about 104 degrees with each other, and that the bonds are bent like bananas: the electron density gathers off the line joining the nuclei. The overlap of the orbitals is smaller than in a normal bond, and the ring is strained: cyclopropane releases about 115 kilojoules per mole more energy than expected when it opens, and reacts with a readiness unusual in a saturated hydrocarbon.

## Questions {#esercizi}

::: esercizio What is left for the pairs [avanzato]
In ammonia the angle is 106.7 degrees. Calculate the $s$ character of each bonding hybrid and what is left for the lone pair.
>>> soluzione
$\cos 106.7^\circ \simeq -0.287$, so $\lambda \simeq 3.48$ and the $s$ character is about 22 per cent for each of the three bonds, 67 per cent in all. The lone pair is left with about 33 per cent.
:::

::: esercizio Different hybrids [avanzato]
Two hybrids with $\lambda_1 = 2$ and $\lambda_2 = 3$ form what angle, if they are orthogonal?
>>> soluzione
$\cos\theta = -1/\sqrt{6} \approx -0.408$, that is, $\theta \approx 114$ degrees.
:::
