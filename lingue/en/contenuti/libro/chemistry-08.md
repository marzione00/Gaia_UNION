---
unit: chemistry-08
titolo: Molecular geometry and VSEPR
sottotitolo: From the Lewis structure to the shape in space, and to polarity
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §10-7, 11-1, 11-3, 11-4
---

## Before you start {#apertura}

Water vapour, carbon dioxide and sulfur dioxide come out of the fumaroles of the volcanic planet. The station needs to know which of these molecules are polar, because polar molecules dissolve more easily in the droplets of water in the clouds and are carried down to the ground with the rain. To know that, it must first know their shape. The chemical formula says which atoms there are and how many; their arrangement in space has to be worked out separately. Carbon dioxide is linear and water is bent, although both have one central atom and two atoms bonded to it.

The shape of a molecule decides many of its properties: the polarity, and hence the solubility and the boiling temperature; the way the molecule fits into a crystal or into the active site of an enzyme; the way it absorbs radiation. This chapter presents a simple and surprisingly effective model for predicting the shape of molecules with one central atom, the valence shell electron pair repulsion model, known by its initials as **VSEPR**. It then links shape to polarity and to hybrid orbitals, and shows where the model begins to go wrong.

::: obiettivi
- count the electron groups around a central atom starting from the Lewis structure;
- associate with two, three, four, five and six groups the arrangement that keeps them furthest apart;
- distinguish the arrangement of the electron groups from the shape of the molecule, and predict the effect of lone pairs on bond angles;
- predict the shape of molecules with multiple bonds, with unpaired electrons and with more than eight electrons around the central atom;
- decide whether a molecule is polar by adding the dipoles of its bonds;
- describe bonds with the hybrid orbitals $sp$, $sp^2$ and $sp^3$;
- recognise the limits of the model, in particular in the hydrides of the elements of the third period.
:::

The chapter uses the Lewis structures, the polarity of bonds and the $\sigma$ and $\pi$ bonds of the chapter [Covalent bonding and bond energy](unit:chemistry-07). The polarity of molecules will be the main tool of the next chapter, [Intermolecular forces](unit:chemistry-09).

## The VSEPR model {#vsepr}

The idea of the model is simple. Around the central atom of a molecule there are some regions where the valence electrons are concentrated: the pairs of the bonds with the neighbouring atoms and the lone pairs. These regions repel one another, because they contain charges of the same sign and because the Pauli principle prevents electrons with the same spin from occupying the same region of space. They therefore arrange themselves around the central atom so as to be as far apart as possible.

Each region is called an **electron group**, or electron domain. There are three rules for counting them.

- Each atom bonded to the central atom counts as one group, whatever the order of the bond: a double or triple bond occupies a single direction in space, and counts as one group exactly like a single bond.
- Each lone pair on the central atom counts as one group.
- A single unpaired electron on the central atom, as in radicals, also counts as one group, which however repels less than a pair.

The shape of the molecule is described with a compact notation: $\mathrm{AX}_m\mathrm{E}_n$, where $\mathrm{A}$ is the central atom, $m$ the number of bonded atoms and $n$ the number of lone pairs. Water, with two hydrogen atoms and two lone pairs on the oxygen, is an $\mathrm{AX_2E_2}$ molecule; ammonia is $\mathrm{AX_3E}$; methane $\mathrm{AX_4}$.

The model was proposed in 1940 by Nevil Sidgwick and Herbert Powell, in Oxford, and developed in 1957 by Ronald Gillespie and Ronald Nyholm, in London. The model does without quantum mechanics and any calculation; to apply it the Lewis structure and a little geometry are enough.

## The basic arrangements {#disposizioni}

For two, three, four, five and six groups there is an arrangement that keeps them at the maximum distance from one another. They are the same arrangements obtained by tying inflated balloons together at the knot: two balloons line up, three arrange themselves in a triangle, four point to the vertices of a tetrahedron.

::: figura disposizioni
{"w":660,"h":486,"items":[{"t":"line","p":[102,110,63,110],"c":"ax","w":2.2},{"t":"line","p":[128,110,167,110],"c":"ax","w":2.2},{"t":"circle","p":[53,110,10],"c":"ax"},{"t":"text","p":[53,114.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[177,110,10],"c":"ax"},{"t":"text","p":[177,114.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[115,110,13],"c":"body"},{"t":"text","p":[115,114.5],"s":"A","c":"ax","size":12},{"t":"text","p":[115,194],"s":"2 groups","c":"ax","size":12},{"t":"text","p":[115,210],"s":"linear","c":"force2","size":12},{"t":"text","p":[115,226],"s":"180°","c":"muted","size":11},{"t":"line","p":[330,97,330,58],"c":"ax","w":2.2},{"t":"line","p":[318.7,116.5,285,136],"c":"ax","w":2.2},{"t":"line","p":[341.3,116.5,375,136],"c":"ax","w":2.2},{"t":"circle","p":[330,48,10],"c":"ax"},{"t":"text","p":[330,52.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[276.3,141,10],"c":"ax"},{"t":"text","p":[276.3,145.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[383.7,141,10],"c":"ax"},{"t":"text","p":[383.7,145.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[330,110,13],"c":"body"},{"t":"text","p":[330,114.5],"s":"A","c":"ax","size":12},{"t":"text","p":[330,194],"s":"3 groups","c":"ax","size":12},{"t":"text","p":[330,210],"s":"trigonal planar","c":"force2","size":12},{"t":"text","p":[330,226],"s":"120°","c":"muted","size":11},{"t":"line","p":[545,97,545,54.9],"c":"ax","w":2.2},{"t":"line","p":[532.7,114.2,492.5,127.9],"c":"ax","w":2.2},{"t":"poly","pts":[[550.9,121.6],[562,154.2],[570.9,149.7]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"line","p":[557.9,111.5,588.4,115],"c":"ax","w":2,"dash":true},{"t":"circle","p":[545,44.9,10],"c":"ax"},{"t":"text","p":[545,49.4],"s":"X","c":"ax","size":11},{"t":"circle","p":[483,131.1,10],"c":"ax"},{"t":"text","p":[483,135.6],"s":"X","c":"ax","size":11},{"t":"circle","p":[571,160.8,10],"c":"ax"},{"t":"text","p":[571,165.3],"s":"X","c":"ax","size":11},{"t":"circle","p":[598.3,116.2,10],"c":"ax"},{"t":"text","p":[598.3,120.7],"s":"X","c":"ax","size":11},{"t":"circle","p":[545,110,13],"c":"body"},{"t":"text","p":[545,114.5],"s":"A","c":"ax","size":12},{"t":"text","p":[545,194],"s":"4 groups","c":"ax","size":12},{"t":"text","p":[545,210],"s":"tetrahedral","c":"force2","size":12},{"t":"text","p":[545,226],"s":"109.5°","c":"muted","size":11},{"t":"line","p":[220,332,220,289.9],"c":"ax","w":2.2},{"t":"line","p":[220,358,220,400.1],"c":"ax","w":2.2},{"t":"line","p":[207,345,168,345],"c":"ax","w":2.2},{"t":"poly","pts":[[230.8,352.2],[255.4,374.6],[261,366.3]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"line","p":[230.8,337.8,258.2,319.5],"c":"ax","w":2,"dash":true},{"t":"circle","p":[220,279.9,10],"c":"ax"},{"t":"text","p":[220,284.4],"s":"X","c":"ax","size":11},{"t":"circle","p":[220,410.1,10],"c":"ax"},{"t":"text","p":[220,414.6],"s":"X","c":"ax","size":11},{"t":"circle","p":[158,345,10],"c":"ax"},{"t":"text","p":[158,349.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[266.5,376,10],"c":"ax"},{"t":"text","p":[266.5,380.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[266.5,314,10],"c":"ax"},{"t":"text","p":[266.5,318.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[220,345,13],"c":"body"},{"t":"text","p":[220,349.5],"s":"A","c":"ax","size":12},{"t":"text","p":[220,441],"s":"5 groups","c":"ax","size":12},{"t":"text","p":[220,457],"s":"trigonal bipyramid","c":"force2","size":12},{"t":"text","p":[220,473],"s":"90° e 120°","c":"muted","size":11},{"t":"line","p":[440,332,440,289.9],"c":"ax","w":2.2},{"t":"line","p":[440,358,440,400.1],"c":"ax","w":2.2},{"t":"line","p":[427,345,388,345],"c":"ax","w":2.2},{"t":"line","p":[453,345,492,345],"c":"ax","w":2.2},{"t":"poly","pts":[[429.5,352.6],[400.5,367.3],[406.4,375.4]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"line","p":[450.5,337.4,476.5,318.6],"c":"ax","w":2,"dash":true},{"t":"circle","p":[440,279.9,10],"c":"ax"},{"t":"text","p":[440,284.4],"s":"X","c":"ax","size":11},{"t":"circle","p":[440,410.1,10],"c":"ax"},{"t":"text","p":[440,414.6],"s":"X","c":"ax","size":11},{"t":"circle","p":[378,345,10],"c":"ax"},{"t":"text","p":[378,349.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[502,345,10],"c":"ax"},{"t":"text","p":[502,349.5],"s":"X","c":"ax","size":11},{"t":"circle","p":[395.4,377.2,10],"c":"ax"},{"t":"text","p":[395.4,381.7],"s":"X","c":"ax","size":11},{"t":"circle","p":[484.6,312.8,10],"c":"ax"},{"t":"text","p":[484.6,317.3],"s":"X","c":"ax","size":11},{"t":"circle","p":[440,345,13],"c":"body"},{"t":"text","p":[440,349.5],"s":"A","c":"ax","size":12},{"t":"text","p":[440,441],"s":"6 groups","c":"ax","size":12},{"t":"text","p":[440,457],"s":"octahedral","c":"force2","size":12},{"t":"text","p":[440,473],"s":"90°","c":"muted","size":11}]}
---
The five arrangements of the electron groups around a central atom $\mathrm{A}$. The bonds drawn as wedges come out of the plane of the page towards the viewer, the dashed ones go behind the page.
:::

- **Two groups** arrange themselves on opposite sides of the central atom, with an angle of $180^\circ$: the arrangement is **linear**.
- **Three groups** arrange themselves in a plane, at the vertices of an equilateral triangle, at $120^\circ$ from one another: **trigonal planar** arrangement.
- **Four groups** point towards the vertices of a regular tetrahedron with the central atom at the centre: **tetrahedral** arrangement, with angles of $109.5^\circ$. It is the most important arrangement in chemistry, because it is that of the carbon atom with four single bonds and of all atoms that respect the octet with single bonds and lone pairs only.
- **Five groups** form a **trigonal bipyramid**: three groups in an equatorial plane, at $120^\circ$, and two on the perpendicular axis, above and below, at $90^\circ$ to the first. The two positions are different from each other. The **axial** positions have three neighbours at $90^\circ$, the **equatorial** ones only two.
- **Six groups** point towards the vertices of an **octahedron**, and all the angles between neighbouring groups are $90^\circ$. The six positions are equivalent.

::: approfondimento The angle of the tetrahedron
The value $109.5^\circ$ is obtained with a cube. We put the central atom at the centre of the cube and the four groups at four vertices chosen so that no two of them lie on the same edge: for example the vertices $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$ and $(-1,-1,1)$, with the centre at the origin. The four points form a regular tetrahedron. The angle between two directions is obtained from the scalar product:
$$\cos\theta=\frac{(1,1,1)\cdot(1,-1,-1)}{\sqrt3\,\sqrt3}=\frac{1-1-1}{3}=-\frac13,$$
and therefore $\theta=\arccos(-1/3)\simeq109.47^\circ$. The same calculation, repeated for any other pair of vertices, gives the same result: the four directions are perfectly equivalent.
:::

## Lone pairs and the shape of the molecule {#coppie-solitarie}

The arrangement of the electron groups and the shape of the molecule are two different things. The shape is described by looking only at the position of the nuclei, which is what is measured by diffraction or by spectroscopy; the lone pairs are invisible to the measurement and remain outside the description, though they contribute to determining it.

Methane, ammonia and water all have four electron groups around the central atom, arranged approximately at the vertices of a tetrahedron. In methane all four groups are bonds with hydrogen atoms, and the molecule is a tetrahedron. In ammonia one group is a lone pair: the three hydrogen atoms and the nitrogen form a **trigonal pyramid**, with the nitrogen at the apex. In water two groups are lone pairs, and the three nuclei form a **bent**, V-shaped molecule.

::: figura angoli
{"w":640,"h":250,"items":[{"t":"line","p":[99.4,99.5,70.8,119.7],"c":"ax","w":2.2},{"t":"line","p":[120.6,99.5,149.2,119.7],"c":"ax","w":2.2},{"t":"poly","pts":[[103.6,80.7],[93.3,52.2],[84.6,57.2]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"line","p":[117,81,132.6,56.4],"c":"ax","w":2,"dash":true},{"t":"circle","p":[62.6,125.5,10],"c":"ax"},{"t":"text","p":[62.6,130],"s":"H","c":"ax","size":11},{"t":"circle","p":[157.4,125.5,10],"c":"ax"},{"t":"text","p":[157.4,130],"s":"H","c":"ax","size":11},{"t":"circle","p":[84,46,10],"c":"ax"},{"t":"text","p":[84,50.5],"s":"H","c":"ax","size":11},{"t":"circle","p":[138,48,10],"c":"ax"},{"t":"text","p":[138,52.5],"s":"H","c":"ax","size":11},{"t":"circle","p":[110,92,13],"c":"body"},{"t":"text","p":[110,96.5],"s":"C","c":"ax","size":12},{"t":"arc","p":[110,92],"r":26,"a":[-144.735,-35.265],"c":"force2"},{"t":"text","p":[110,188],"s":"109.5°","c":"force2","size":13},{"t":"text","p":[110,210],"s":"CH₄","c":"ax","size":13},{"t":"text","p":[110,228],"s":"no lone pairs","c":"muted","size":11},{"t":"line","p":[309.6,99.8,281.5,120.7],"c":"ax","w":2.2},{"t":"line","p":[330.4,99.8,358.5,120.7],"c":"ax","w":2.2},{"t":"poly","pts":[[313.6,80.7],[303.3,52.2],[294.6,57.2]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"poly","pts":[[342.5,56.6],[344.4,58.3],[345.6,60.6],[346.2,63.6],[346.2,66.9],[345.4,70.5],[344.1,74.1],[342.2,77.7],[339.8,80.9],[337.1,83.7],[334.1,85.8],[331.1,87.3],[328.2,88],[325.5,87.9],[323.2,86.9],[321.4,85.2],[320.2,82.9],[319.5,79.9],[319.6,76.6],[320.3,73],[321.7,69.4],[323.6,65.8],[326,62.6],[328.7,59.8],[331.7,57.7],[334.7,56.2],[337.6,55.5],[340.2,55.6]],"c":"force","w":1.6,"close":true,"dash":true},{"t":"circle","p":[331.2,66,2.4],"c":"force"},{"t":"circle","p":[338.8,70.8,2.4],"c":"force"},{"t":"circle","p":[273.5,126.6,10],"c":"ax"},{"t":"text","p":[273.5,131.1],"s":"H","c":"ax","size":11},{"t":"circle","p":[366.5,126.6,10],"c":"ax"},{"t":"text","p":[366.5,131.1],"s":"H","c":"ax","size":11},{"t":"circle","p":[294,46,10],"c":"ax"},{"t":"text","p":[294,50.5],"s":"H","c":"ax","size":11},{"t":"circle","p":[320,92,13],"c":"body"},{"t":"text","p":[320,96.5],"s":"N","c":"ax","size":12},{"t":"arc","p":[320,92],"r":26,"a":[-143.335,-36.665],"c":"force2"},{"t":"text","p":[320,188],"s":"106.7°","c":"force2","size":13},{"t":"text","p":[320,210],"s":"NH₃","c":"ax","size":13},{"t":"text","p":[320,228],"s":"1 lone pair","c":"muted","size":11},{"t":"line","p":[519.7,100,492.1,121.4],"c":"ax","w":2.2},{"t":"line","p":[540.3,100,567.9,121.4],"c":"ax","w":2.2},{"t":"poly","pts":[[509.3,55.4],[511.7,54.6],[514.4,54.6],[517.2,55.5],[520.2,57.1],[523,59.4],[525.6,62.3],[527.8,65.7],[529.5,69.3],[530.7,73],[531.2,76.6],[531.1,80],[530.3,82.9],[529,85.2],[527,86.8],[524.7,87.6],[522,87.6],[519.1,86.7],[516.2,85.1],[513.4,82.8],[510.8,79.9],[508.6,76.5],[506.9,72.9],[505.7,69.2],[505.2,65.6],[505.3,62.2],[506.1,59.3],[507.4,57]],"c":"force","w":1.6,"close":true},{"t":"circle","p":[512.3,69.8,2.4],"c":"force"},{"t":"circle","p":[520.1,65.4,2.4],"c":"force"},{"t":"poly","pts":[[552.5,56.6],[554.4,58.3],[555.6,60.6],[556.2,63.6],[556.2,66.9],[555.4,70.5],[554.1,74.1],[552.2,77.7],[549.8,80.9],[547.1,83.7],[544.1,85.8],[541.1,87.3],[538.2,88],[535.5,87.9],[533.2,86.9],[531.4,85.2],[530.2,82.9],[529.5,79.9],[529.6,76.6],[530.3,73],[531.7,69.4],[533.6,65.8],[536,62.6],[538.7,59.8],[541.7,57.7],[544.7,56.2],[547.6,55.5],[550.2,55.6]],"c":"force","w":1.6,"close":true,"dash":true},{"t":"circle","p":[541.2,66,2.4],"c":"force"},{"t":"circle","p":[548.8,70.8,2.4],"c":"force"},{"t":"circle","p":[484.1,127.5,10],"c":"ax"},{"t":"text","p":[484.1,132],"s":"H","c":"ax","size":11},{"t":"circle","p":[575.9,127.5,10],"c":"ax"},{"t":"text","p":[575.9,132],"s":"H","c":"ax","size":11},{"t":"circle","p":[530,92,13],"c":"body"},{"t":"text","p":[530,96.5],"s":"O","c":"ax","size":12},{"t":"arc","p":[530,92],"r":26,"a":[-142.24,-37.76],"c":"force2"},{"t":"text","p":[530,188],"s":"104.5°","c":"force2","size":13},{"t":"text","p":[530,210],"s":"H₂O","c":"ax","size":13},{"t":"text","p":[530,228],"s":"2 lone pairs","c":"muted","size":11}]}
---
Methane, ammonia and water. The four electron groups always have an arrangement close to the tetrahedral one; the lone pairs, drawn as lobes, occupy more space than the bonds and squeeze the angle between the remaining bonds.
:::

The measured angles differ: $109.5^\circ$ in methane, $106.7^\circ$ in ammonia, $104.5^\circ$ in water. The model explains the difference with an additional hypothesis. A bonding pair is attracted by two nuclei and is concentrated in the region between them; a lone pair is attracted by a single nucleus, and spreads out around the central atom, occupying more space. The repulsions therefore follow the order

$$\text{lone–lone}>\text{lone–bond}>\text{bond–bond},$$

and each lone pair pushes the neighbouring bonds slightly closer together.

::: metodo Predicting the shape of a molecule with the VSEPR model
1. Write the Lewis structure of the molecule or ion.
2. Count the electron groups around the central atom: bonded atoms plus lone pairs, with each multiple bond counted as one group.
3. Choose the arrangement that corresponds to the number of groups: linear, trigonal planar, tetrahedral, trigonal bipyramidal, octahedral.
4. Place the lone pairs in the positions in which they interfere least with the other groups.
5. Describe the shape by looking only at the positions of the atoms.
6. Correct the angles taking account of lone pairs and multiple bonds, which repel more than single bonding pairs.
:::

## Five and six electron groups {#cinque-sei}

The elements of the third period and beyond can have five or six groups around the central atom, as we saw in the previous chapter. With five groups and no lone pairs we obtain the trigonal bipyramid of phosphorus pentachloride, $\mathrm{PCl_5}$; with six groups the octahedron of sulfur hexafluoride, $\mathrm{SF_6}$. In phosphorus pentachloride the axial bonds are longer than the equatorial ones, because the axial groups are more crowded, with three neighbours at $90^\circ$ instead of two.

When some groups are lone pairs, in the trigonal bipyramid it matters where they go. Lone pairs choose the equatorial positions, where they have only two neighbours at $90^\circ$. Three shapes arise from this rule.

- With one lone pair, $\mathrm{AX_4E}$, we obtain a **seesaw** shape, as in sulfur tetrafluoride, $\mathrm{SF_4}$. The two axial bonds, pushed by the lone pair, form an angle of $173^\circ$ instead of $180^\circ$; the two equatorial bonds, $102^\circ$ instead of $120^\circ$.
- With two lone pairs, $\mathrm{AX_3E_2}$, the molecule is **T-shaped**, like chlorine trifluoride, $\mathrm{ClF_3}$, with angles of about $87.5^\circ$ between the equatorial bond and the axial ones.
- With three lone pairs, $\mathrm{AX_2E_3}$, the three pairs occupy the whole equatorial plane and the two bonded atoms lie on the axis: the molecule is **linear**, like xenon difluoride, $\mathrm{XeF_2}$, and the triiodide ion, $\mathrm{I_3^-}$.

In the octahedron all the positions are equivalent, and the first lone pair can go anywhere. With one lone pair, $\mathrm{AX_5E}$, we obtain a **square pyramid**, as in bromine pentafluoride, $\mathrm{BrF_5}$. The second lone pair takes the position opposite the first, at $180^\circ$, and the $\mathrm{AX_4E_2}$ molecule is **square planar**, like xenon tetrafluoride, $\mathrm{XeF_4}$.

::: figura forme
{"w":660,"h":486,"items":[{"t":"line","p":[110,99,110,56.9],"c":"ax","w":2.2},{"t":"line","p":[110,125,110,167.1],"c":"ax","w":2.2},{"t":"line","p":[97,112,58,112],"c":"ax","w":2.2},{"t":"poly","pts":[[120.8,119.2],[145.4,141.6],[151,133.3]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"poly","pts":[[140,92],[140.8,93.9],[140.9,96.1],[140.3,98.5],[139.2,101],[137.4,103.5],[135.1,105.8],[132.5,107.8],[129.6,109.5],[126.6,110.7],[123.6,111.4],[120.8,111.5],[118.4,111.1],[116.4,110.1],[115,108.7],[114.2,106.8],[114.1,104.6],[114.6,102.2],[115.8,99.7],[117.6,97.2],[119.8,94.9],[122.5,92.9],[125.4,91.2],[128.4,90],[131.4,89.3],[134.1,89.2],[136.6,89.6],[138.5,90.6]],"c":"force","w":1.6,"close":true,"dash":true},{"t":"circle","p":[128.3,94.4,2.4],"c":"force"},{"t":"circle","p":[133.3,101.9,2.4],"c":"force"},{"t":"circle","p":[110,46.9,10],"c":"ax"},{"t":"text","p":[110,51.4],"s":"F","c":"ax","size":11},{"t":"circle","p":[110,177.1,10],"c":"ax"},{"t":"text","p":[110,181.6],"s":"F","c":"ax","size":11},{"t":"circle","p":[48,112,10],"c":"ax"},{"t":"text","p":[48,116.5],"s":"F","c":"ax","size":11},{"t":"circle","p":[156.5,143,10],"c":"ax"},{"t":"text","p":[156.5,147.5],"s":"F","c":"ax","size":11},{"t":"circle","p":[110,112,13],"c":"body"},{"t":"text","p":[110,116.5],"s":"S","c":"ax","size":12},{"t":"text","p":[110,208],"s":"SF₄ · 1 lone pair","c":"ax","size":12},{"t":"text","p":[110,224],"s":"seesaw","c":"force2","size":12},{"t":"line","p":[330,99,330,56.9],"c":"ax","w":2.2},{"t":"line","p":[330,125,330,167.1],"c":"ax","w":2.2},{"t":"line","p":[317,112,278,112],"c":"ax","w":2.2},{"t":"poly","pts":[[360,132],[358.5,133.4],[356.6,134.4],[354.1,134.8],[351.4,134.7],[348.4,134],[345.4,132.8],[342.5,131.1],[339.8,129.1],[337.6,126.8],[335.8,124.3],[334.6,121.8],[334.1,119.4],[334.2,117.2],[335,115.3],[336.4,113.9],[338.4,112.9],[340.8,112.5],[343.6,112.6],[346.6,113.3],[349.6,114.5],[352.5,116.2],[355.1,118.2],[357.4,120.5],[359.2,123],[360.3,125.5],[360.9,127.9],[360.8,130.1]],"c":"force","w":1.6,"close":true},{"t":"circle","p":[353.3,122.1,2.4],"c":"force"},{"t":"circle","p":[348.3,129.6,2.4],"c":"force"},{"t":"poly","pts":[[360,92],[360.8,93.9],[360.9,96.1],[360.3,98.5],[359.2,101],[357.4,103.5],[355.1,105.8],[352.5,107.8],[349.6,109.5],[346.6,110.7],[343.6,111.4],[340.8,111.5],[338.4,111.1],[336.4,110.1],[335,108.7],[334.2,106.8],[334.1,104.6],[334.6,102.2],[335.8,99.7],[337.6,97.2],[339.8,94.9],[342.5,92.9],[345.4,91.2],[348.4,90],[351.4,89.3],[354.1,89.2],[356.6,89.6],[358.5,90.6]],"c":"force","w":1.6,"close":true,"dash":true},{"t":"circle","p":[348.3,94.4,2.4],"c":"force"},{"t":"circle","p":[353.3,101.9,2.4],"c":"force"},{"t":"circle","p":[330,46.9,10],"c":"ax"},{"t":"text","p":[330,51.4],"s":"F","c":"ax","size":11},{"t":"circle","p":[330,177.1,10],"c":"ax"},{"t":"text","p":[330,181.6],"s":"F","c":"ax","size":11},{"t":"circle","p":[268,112,10],"c":"ax"},{"t":"text","p":[268,116.5],"s":"F","c":"ax","size":11},{"t":"circle","p":[330,112,13],"c":"body"},{"t":"text","p":[330,116.5],"s":"Cl","c":"ax","size":12},{"t":"text","p":[330,208],"s":"ClF₃ · 2 lone pairs","c":"ax","size":12},{"t":"text","p":[330,224],"s":"a T","c":"force2","size":12},{"t":"line","p":[550,99,550,56.9],"c":"ax","w":2.2},{"t":"line","p":[550,125,550,167.1],"c":"ax","w":2.2},{"t":"poly","pts":[[514,112],[514.4,110],[515.5,108.1],[517.3,106.4],[519.6,105],[522.5,103.9],[525.7,103.2],[529,103],[532.3,103.2],[535.5,103.9],[538.4,105],[540.7,106.4],[542.5,108.1],[543.6,110],[544,112],[543.6,114],[542.5,115.9],[540.7,117.6],[538.4,119],[535.5,120.1],[532.3,120.8],[529,121],[525.7,120.8],[522.5,120.1],[519.6,119],[517.3,117.6],[515.5,115.9],[514.4,114]],"c":"force","w":1.6,"close":true},{"t":"circle","p":[525,116.5,2.4],"c":"force"},{"t":"circle","p":[525,107.5,2.4],"c":"force"},{"t":"poly","pts":[[580,132],[578.5,133.4],[576.6,134.4],[574.1,134.8],[571.4,134.7],[568.4,134],[565.4,132.8],[562.5,131.1],[559.8,129.1],[557.6,126.8],[555.8,124.3],[554.6,121.8],[554.1,119.4],[554.2,117.2],[555,115.3],[556.4,113.9],[558.4,112.9],[560.8,112.5],[563.6,112.6],[566.6,113.3],[569.6,114.5],[572.5,116.2],[575.1,118.2],[577.4,120.5],[579.2,123],[580.3,125.5],[580.9,127.9],[580.8,130.1]],"c":"force","w":1.6,"close":true},{"t":"circle","p":[573.3,122.1,2.4],"c":"force"},{"t":"circle","p":[568.3,129.6,2.4],"c":"force"},{"t":"poly","pts":[[580,92],[580.8,93.9],[580.9,96.1],[580.3,98.5],[579.2,101],[577.4,103.5],[575.1,105.8],[572.5,107.8],[569.6,109.5],[566.6,110.7],[563.6,111.4],[560.8,111.5],[558.4,111.1],[556.4,110.1],[555,108.7],[554.2,106.8],[554.1,104.6],[554.6,102.2],[555.8,99.7],[557.6,97.2],[559.8,94.9],[562.5,92.9],[565.4,91.2],[568.4,90],[571.4,89.3],[574.1,89.2],[576.6,89.6],[578.5,90.6]],"c":"force","w":1.6,"close":true,"dash":true},{"t":"circle","p":[568.3,94.4,2.4],"c":"force"},{"t":"circle","p":[573.3,101.9,2.4],"c":"force"},{"t":"circle","p":[550,46.9,10],"c":"ax"},{"t":"text","p":[550,51.4],"s":"F","c":"ax","size":11},{"t":"circle","p":[550,177.1,10],"c":"ax"},{"t":"text","p":[550,181.6],"s":"F","c":"ax","size":11},{"t":"circle","p":[550,112,13],"c":"body"},{"t":"text","p":[550,116.5],"s":"Xe","c":"ax","size":12},{"t":"text","p":[550,208],"s":"XeF₂ · 3 lone pairs","c":"ax","size":12},{"t":"text","p":[550,224],"s":"linear","c":"force2","size":12},{"t":"line","p":[220,339,220,296.9],"c":"ax","w":2.2},{"t":"poly","pts":[[220,388],[218,387.6],[216.1,386.5],[214.4,384.7],[213,382.4],[211.9,379.5],[211.2,376.3],[211,373],[211.2,369.7],[211.9,366.5],[213,363.6],[214.4,361.3],[216.1,359.5],[218,358.4],[220,358],[222,358.4],[223.9,359.5],[225.6,361.3],[227,363.6],[228.1,366.5],[228.8,369.7],[229,373],[228.8,376.3],[228.1,379.5],[227,382.4],[225.6,384.7],[223.9,386.5],[222,387.6]],"c":"force","w":1.6,"close":true},{"t":"circle","p":[224.5,377,2.4],"c":"force"},{"t":"circle","p":[215.5,377,2.4],"c":"force"},{"t":"line","p":[207,352,168,352],"c":"ax","w":2.2},{"t":"line","p":[233,352,272,352],"c":"ax","w":2.2},{"t":"poly","pts":[[209.5,359.6],[180.5,374.3],[186.4,382.4]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"line","p":[230.5,344.4,256.5,325.6],"c":"ax","w":2,"dash":true},{"t":"circle","p":[220,286.9,10],"c":"ax"},{"t":"text","p":[220,291.4],"s":"F","c":"ax","size":11},{"t":"circle","p":[158,352,10],"c":"ax"},{"t":"text","p":[158,356.5],"s":"F","c":"ax","size":11},{"t":"circle","p":[282,352,10],"c":"ax"},{"t":"text","p":[282,356.5],"s":"F","c":"ax","size":11},{"t":"circle","p":[175.4,384.2,10],"c":"ax"},{"t":"text","p":[175.4,388.7],"s":"F","c":"ax","size":11},{"t":"circle","p":[264.6,319.8,10],"c":"ax"},{"t":"text","p":[264.6,324.3],"s":"F","c":"ax","size":11},{"t":"circle","p":[220,352,13],"c":"body"},{"t":"text","p":[220,356.5],"s":"Br","c":"ax","size":12},{"t":"text","p":[220,448],"s":"BrF₅ · 1 lone pair","c":"ax","size":12},{"t":"text","p":[220,464],"s":"square pyramid","c":"force2","size":12},{"t":"poly","pts":[[440,316],[442,316.4],[443.9,317.5],[445.6,319.3],[447,321.6],[448.1,324.5],[448.8,327.7],[449,331],[448.8,334.3],[448.1,337.5],[447,340.4],[445.6,342.7],[443.9,344.5],[442,345.6],[440,346],[438,345.6],[436.1,344.5],[434.4,342.7],[433,340.4],[431.9,337.5],[431.2,334.3],[431,331],[431.2,327.7],[431.9,324.5],[433,321.6],[434.4,319.3],[436.1,317.5],[438,316.4]],"c":"force","w":1.6,"close":true},{"t":"circle","p":[435.5,327,2.4],"c":"force"},{"t":"circle","p":[444.5,327,2.4],"c":"force"},{"t":"poly","pts":[[440,388],[438,387.6],[436.1,386.5],[434.4,384.7],[433,382.4],[431.9,379.5],[431.2,376.3],[431,373],[431.2,369.7],[431.9,366.5],[433,363.6],[434.4,361.3],[436.1,359.5],[438,358.4],[440,358],[442,358.4],[443.9,359.5],[445.6,361.3],[447,363.6],[448.1,366.5],[448.8,369.7],[449,373],[448.8,376.3],[448.1,379.5],[447,382.4],[445.6,384.7],[443.9,386.5],[442,387.6]],"c":"force","w":1.6,"close":true},{"t":"circle","p":[444.5,377,2.4],"c":"force"},{"t":"circle","p":[435.5,377,2.4],"c":"force"},{"t":"line","p":[427,352,388,352],"c":"ax","w":2.2},{"t":"line","p":[453,352,492,352],"c":"ax","w":2.2},{"t":"poly","pts":[[429.5,359.6],[400.5,374.3],[406.4,382.4]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"line","p":[450.5,344.4,476.5,325.6],"c":"ax","w":2,"dash":true},{"t":"circle","p":[378,352,10],"c":"ax"},{"t":"text","p":[378,356.5],"s":"F","c":"ax","size":11},{"t":"circle","p":[502,352,10],"c":"ax"},{"t":"text","p":[502,356.5],"s":"F","c":"ax","size":11},{"t":"circle","p":[395.4,384.2,10],"c":"ax"},{"t":"text","p":[395.4,388.7],"s":"F","c":"ax","size":11},{"t":"circle","p":[484.6,319.8,10],"c":"ax"},{"t":"text","p":[484.6,324.3],"s":"F","c":"ax","size":11},{"t":"circle","p":[440,352,13],"c":"body"},{"t":"text","p":[440,356.5],"s":"Xe","c":"ax","size":12},{"t":"text","p":[440,448],"s":"XeF₄ · 2 lone pairs","c":"ax","size":12},{"t":"text","p":[440,464],"s":"square planar","c":"force2","size":12}]}
---
Shapes that derive from the trigonal bipyramid, above, and from the octahedron, below, when some positions are occupied by lone pairs. In the bipyramid the lone pairs always lie in the equatorial plane.
:::

| notation | groups | shape | example |
|---|---|---|---|
| $\mathrm{AX_2}$ | $2$ | linear | $\mathrm{CO_2}$ |
| $\mathrm{AX_3}$ | $3$ | trigonal planar | $\mathrm{BF_3}$ |
| $\mathrm{AX_2E}$ | $3$ | bent | $\mathrm{SO_2}$ |
| $\mathrm{AX_4}$ | $4$ | tetrahedral | $\mathrm{CH_4}$ |
| $\mathrm{AX_3E}$ | $4$ | pyramidal | $\mathrm{NH_3}$ |
| $\mathrm{AX_2E_2}$ | $4$ | bent | $\mathrm{H_2O}$ |
| $\mathrm{AX_5}$ | $5$ | trigonal bipyramid | $\mathrm{PCl_5}$ |
| $\mathrm{AX_4E}$ | $5$ | seesaw | $\mathrm{SF_4}$ |
| $\mathrm{AX_3E_2}$ | $5$ | a T | $\mathrm{ClF_3}$ |
| $\mathrm{AX_2E_3}$ | $5$ | linear | $\mathrm{XeF_2}$ |
| $\mathrm{AX_6}$ | $6$ | octahedral | $\mathrm{SF_6}$ |
| $\mathrm{AX_5E}$ | $6$ | square pyramid | $\mathrm{BrF_5}$ |
| $\mathrm{AX_4E_2}$ | $6$ | square planar | $\mathrm{XeF_4}$ |

Xenon compounds have a special place in this story. Until 1962 the noble gases were considered incapable of forming compounds. In that year Neil Bartlett, in Vancouver, obtained a compound of xenon with platinum hexafluoride, and within a few months $\mathrm{XeF_2}$ and $\mathrm{XeF_4}$ were prepared. The linear shape of the first and the square planar one of the second, measured soon afterwards, coincided with the predictions of the VSEPR model, which in those years was coming into common use.

## Multiple bonds and unpaired electrons {#multipli}

A multiple bond counts as a single group. In carbon dioxide the carbon has two double bonds and no lone pairs: two groups, linear molecule. In the carbonate ion, $\mathrm{CO_3^{2-}}$, the carbon has three oxygen atoms bonded to it and no lone pairs: three groups, trigonal planar ion with angles of $120^\circ$, as the three equivalent resonance structures require. In hydrogen cyanide, $\mathrm{H{-}C{\equiv}N}$, the carbon has two groups, and the molecule is linear.

Sulfur dioxide, the third gas of the fumaroles, has $18$ valence electrons. In the Lewis structure the sulfur forms a double bond with one oxygen, a single one with the other, and keeps a lone pair; two equivalent resonance structures make the two bonds equal. Around the sulfur there are three groups, two atoms and one lone pair: the arrangement is trigonal, the $\mathrm{AX_2E}$ molecule is bent, with an angle of about $119^\circ$. Ozone, $\mathrm{O_3}$, with the same number of valence electrons, has the same shape and an angle of $116.8^\circ$.

The electrons of a multiple bond occupy more space than those of a single bond, and repel more. In formaldehyde, $\mathrm{H_2C{=}O}$, the carbon has three groups, but the angle between the two bonds with hydrogen is slightly less than $120^\circ$, because the double bond with the oxygen pushes the two single bonds towards each other.

::: esempio Three angles for a single formula
The nitronium ion, $\mathrm{NO_2^+}$, nitrogen dioxide, $\mathrm{NO_2}$, and the nitrite ion, $\mathrm{NO_2^-}$, have the same atoms and differ by one electron from one to the next. The measured $\mathrm{O{-}N{-}O}$ angles are $180^\circ$, $134^\circ$ and $115^\circ$. Explain them with the VSEPR model.

The nitronium ion has $16$ valence electrons, like carbon dioxide: two double bonds and no unshared electrons on the nitrogen, hence two groups and a linear shape. Nitrogen dioxide has one electron more, which remains unpaired on the nitrogen: three groups, one of which consists of a single electron. The arrangement is approximately trigonal; the single electron repels less than a pair, and the angle opens to $134^\circ$, well beyond $120^\circ$. The nitrite ion has a complete lone pair on the nitrogen, which repels more than the bonds: the angle closes to $115^\circ$.
:::

## Molecules with several central atoms {#piu-centri}

Many molecules, and all those of organic chemistry, have more than one central atom. The model is applied to each one separately, and the overall shape is the composition of the local shapes.

In ethane, $\mathrm{H_3C{-}CH_3}$, each carbon has four groups, and the bonds around each one are tetrahedral. In ethylene, $\mathrm{H_2C{=}CH_2}$, each carbon has three groups, with a trigonal arrangement; the $\pi$ bond of the double bond, as we saw in the previous chapter, prevents rotation, and all six atoms lie in the same plane. In acetylene, $\mathrm{HC{\equiv}CH}$, each carbon has two groups, and the four atoms are aligned.

In methanol, $\mathrm{CH_3OH}$, the carbon has four groups, all of them bonds, and a tetrahedral arrangement; the oxygen too has four groups, two bonds and two lone pairs, and the $\mathrm{C{-}O{-}H}$ angle is bent as in water. In a protein, each atom of carbon, nitrogen and oxygen has its own local geometry, and the three-dimensional shape of the whole chain, on which the function of the protein depends, is built up from these geometries.

## Shape and polarity {#polarita}

The polarity of a bond depends on the difference in electronegativity of the two atoms, introduced in the chapter [Periodicity and effective charge](unit:chemistry-05). A molecule is **polar** if it has a permanent dipole moment, that is, if the centre of the positive charges does not coincide with that of the negative charges. Every polar bond has a dipole of its own, directed along the bond; the dipole moment of the molecule is, as a first approximation, the **vector sum** of the dipoles of the bonds, to which the contribution of the lone pairs is added.

::: figura dipoli
{"w":660,"h":236,"items":[{"t":"line","p":[64,106,97,106],"c":"ax","w":2},{"t":"line","p":[64,114,97,114],"c":"ax","w":2},{"t":"line","p":[123,106,156,106],"c":"ax","w":2},{"t":"line","p":[123,114,156,114],"c":"ax","w":2},{"t":"circle","p":[54,110,10],"c":"ax"},{"t":"text","p":[54,114.5],"s":"O","c":"ax","size":11},{"t":"circle","p":[166,110,10],"c":"ax"},{"t":"text","p":[166,114.5],"s":"O","c":"ax","size":11},{"t":"circle","p":[110,110,13],"c":"body"},{"t":"text","p":[110,114.5],"s":"C","c":"ax","size":12},{"t":"arrow","p":[102,80,58,80],"c":"force4","w":2.4,"head":8},{"t":"arrow","p":[118,80,162,80],"c":"force4","w":2.4,"head":8},{"t":"text","p":[110,162],"s":"CO₂ linear","c":"ax","size":12},{"t":"text","p":[110,180],"s":"μ = 0","c":"force2","size":13},{"t":"line","p":[320,99,320,74],"c":"ax","w":2.2},{"t":"circle","p":[320,64,10],"c":"ax"},{"t":"text","p":[320,68.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[336,96,336,68],"c":"force4","w":2.4,"head":8},{"t":"line","p":[308.7,118.5,287.1,131],"c":"ax","w":2.2},{"t":"circle","p":[278.4,136,10],"c":"ax"},{"t":"text","p":[278.4,140.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[298.1,106.1,273.9,120.1],"c":"force4","w":2.4,"head":8},{"t":"line","p":[331.3,118.5,352.9,131],"c":"ax","w":2.2},{"t":"circle","p":[361.6,136,10],"c":"ax"},{"t":"text","p":[361.6,140.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[325.9,133.9,350.1,147.9],"c":"force4","w":2.4,"head":8},{"t":"circle","p":[320,112,13],"c":"body"},{"t":"text","p":[320,116.5],"s":"B","c":"ax","size":12},{"t":"text","p":[320,172],"s":"BF₃ trigonal","c":"ax","size":12},{"t":"text","p":[320,190],"s":"μ = 0","c":"force2","size":13},{"t":"line","p":[519.7,94,493.6,114.2],"c":"ax","w":2.2},{"t":"circle","p":[485.7,120.3,10],"c":"ax"},{"t":"text","p":[485.7,124.8],"s":"H","c":"ax","size":11},{"t":"arrow","p":[483.8,104.1,510.4,83.5],"c":"force4","w":2.4,"head":8},{"t":"line","p":[540.3,94,566.4,114.2],"c":"ax","w":2.2},{"t":"circle","p":[574.3,120.3,10],"c":"ax"},{"t":"text","p":[574.3,124.8],"s":"H","c":"ax","size":11},{"t":"arrow","p":[576.2,104.1,549.6,83.5],"c":"force4","w":2.4,"head":8},{"t":"circle","p":[530,86,13],"c":"body"},{"t":"text","p":[530,90.5],"s":"O","c":"ax","size":12},{"t":"arrow","p":[530,156,530,106],"c":"force2","w":3,"head":10},{"t":"text","p":[530,172],"s":"H₂O bent","c":"ax","size":12},{"t":"text","p":[530,190],"s":"μ = 1.85 D","c":"force2","size":13},{"t":"text","p":[330,222],"s":"red arrows: bond dipoles, towards the negative end","c":"muted","size":11}]}
---
The dipoles of the bonds, in red, and their sum. In carbon dioxide and in boron trifluoride the dipoles cancel out by symmetry; in water the bent shape leaves a resultant dipole moment, in blue, directed towards the oxygen.
:::

In carbon dioxide the two carbon-oxygen bonds are polar, but the two dipoles are equal and opposite, because the molecule is linear: the sum is zero, and the molecule is non-polar. The same happens in boron trifluoride, trigonal, in methane and carbon tetrachloride, tetrahedral, in sulfur hexafluoride, octahedral: in all symmetrical arrangements with equal outer atoms, the dipoles of the bonds compensate for one another. In water the two dipoles form an angle of $104.5^\circ$, and their sum is directed along the bisector: water has a dipole moment of $1.85\un{D}$. Sulfur dioxide, which is bent, has a moment of $1.63\un{D}$.

The station on the volcanic planet thus has the answer it was looking for. Water vapour and sulfur dioxide are polar, carbon dioxide is non-polar. At equal partial pressure, water dissolves more than thirty times more sulfur dioxide than carbon dioxide; part of the dissolved gas then reacts with the water itself, and the rain that passes through the plume of a volcano becomes acidic.

::: esempio The dipole of a bond in water
The dipole moment of water is $1.85\un{D}$ and the bond angle $104.5^\circ$. Assuming that the moment of the molecule is the sum of the dipoles of the two bonds, calculate the dipole of each $\mathrm{O{-}H}$ bond.

The two dipoles, of magnitude $\mu_\mathrm{OH}$, each form an angle of $52.25^\circ$ with the bisector. The components perpendicular to the bisector cancel out, the parallel ones add up:
$$\mu=2\,\mu_\mathrm{OH}\cos52.25^\circ,$$
from which $\mu_\mathrm{OH}=1.85/1.224\simeq1.51\un{D}$. The value in reality also includes the contribution of the lone pairs of the oxygen, which the additive model attributes to the bonds.
:::

A molecule with a symmetrical arrangement can be polar if the outer atoms are different. Methane and carbon tetrachloride are non-polar; chloromethane, dichloromethane and chloroform, in which some hydrogen atoms are replaced by chlorine atoms, are polar, because the dipoles of the $\mathrm{C{-}H}$ and $\mathrm{C{-}Cl}$ bonds are different and do not compensate for one another.

::: figura clorometani
{"w":660,"h":246,"items":[{"t":"text","p":[330,22],"s":"dipole moment (D)","c":"ax","size":12},{"t":"text","p":[150,56],"s":"CH₄","c":"ax","size":13,"a":"end"},{"t":"line","p":[160,42,160,64],"c":"force2","w":2},{"t":"text","p":[166,58],"s":"0.00","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,92],"s":"CH₃Cl","c":"ax","size":13,"a":"end"},{"t":"rect","p":[160,78,378,22],"c":"force2","r":1},{"t":"text","p":[544,94],"s":"1.89","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,128],"s":"CH₂Cl₂","c":"ax","size":13,"a":"end"},{"t":"rect","p":[160,114,320,22],"c":"force2","r":1},{"t":"text","p":[486,130],"s":"1.60","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,164],"s":"CHCl₃","c":"ax","size":13,"a":"end"},{"t":"rect","p":[160,150,208,22],"c":"force2","r":1},{"t":"text","p":[374,166],"s":"1.04","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,200],"s":"CCl₄","c":"ax","size":13,"a":"end"},{"t":"line","p":[160,186,160,208],"c":"force2","w":2},{"t":"text","p":[166,202],"s":"0.00","c":"ax","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"the two regular tetrahedra, CH₄ and CCl₄, have zero moment","c":"muted","size":11}]}
---
Dipole moments of the chlorinated derivatives of methane. The five molecules all have a tetrahedral arrangement around the carbon; only the two with four equal outer atoms are non-polar.
:::

Lone pairs give a contribution that can add to or subtract from that of the bonds. Ammonia and nitrogen trifluoride have the same pyramidal shape. In ammonia nitrogen is more electronegative than hydrogen, the dipoles of the bonds point towards the nitrogen, in the same direction as the contribution of the lone pair, and the moment is $1.47\un{D}$. In nitrogen trifluoride fluorine is more electronegative than nitrogen, the dipoles of the bonds point downwards, in the opposite direction to that of the lone pair, and the moment is reduced to $0.23\un{D}$, although the $\mathrm{N{-}F}$ bonds are more polar than the $\mathrm{N{-}H}$ bonds.

::: nota A non-polar gas that absorbs infrared
Carbon dioxide, non-polar at equilibrium, absorbs the infrared radiation emitted by the Earth’s surface, while nitrogen and oxygen are transparent to it. The reason is vibration. When the molecule bends, the dipoles of the two bonds stop compensating for each other, and a dipole appears that oscillates at the frequency of the vibration; an oscillating dipole absorbs and emits electromagnetic radiation of the same frequency. For the bending of carbon dioxide the corresponding wavelength is about $15\un{\mu m}$, close to the maximum of the Earth’s thermal emission. Homonuclear diatomic molecules, such as $\mathrm{N_2}$ and $\mathrm{O_2}$, have a single vibration, the stretching of the bond, which always leaves the dipole at zero.
:::

::: quotidiano The microwave oven
A microwave oven fills its chamber with radiation at $2.45\un{GHz}$, with a wavelength of about $12\un{cm}$. The electric field of the radiation reverses billions of times per second, and water molecules, which are polar, tend to rotate to follow it. In the liquid the rotations are hindered by collisions with the neighbouring molecules, and the energy absorbed is transformed into thermal agitation. Foods heat up because they contain water; a dry glass or ceramic plate, which contains no molecules free to rotate, stays almost cold, and heats up only by contact with the food.
:::

## Hybrid orbitals {#ibridi}

The VSEPR model predicts shapes without saying anything about orbitals. Valence bond theory, introduced in the previous chapter, must instead explain the same shapes with the overlap of atomic orbitals, and at once meets a difficulty. Carbon, with configuration $1s^2\,2s^2\,2p^2$, has only two unpaired electrons, in the $2p$ orbitals, which are perpendicular to each other. If it formed bonds with these orbitals, it should form two of them at $90^\circ$; methane has instead four equivalent bonds at $109.5^\circ$.

The solution proposed by Pauling in 1931 is **hybridisation**. The orbitals of a single atom can be combined with one another, like waves, and the combinations are still possible orbitals for the atom. The $s$ and $p$ orbitals are those of the hydrogen atom described in the chapter [Atomic levels and spectra](unit:chemistry-04). Combining the $2s$ orbital and the three $2p$ orbitals of carbon we obtain four equivalent **$sp^3$ hybrid orbitals**, each with a large lobe directed towards a vertex of a tetrahedron. Each hybrid contains one quarter $s$ character and three quarters $p$ character. By promoting one electron from the $2s$ orbital to the empty $2p$ one, carbon has four unpaired electrons, one per hybrid, and can form four equivalent $\sigma$ bonds with four hydrogen atoms. The energy spent on the promotion is more than offset by the two extra bonds.

::: figura ibridi
{"w":660,"h":240,"items":[{"t":"poly","pts":[[110,96],[109.8,93.9],[109.3,92.1],[108.4,90.5],[107.2,88.9],[105.7,87.5],[103.9,86.2],[101.8,85],[99.5,84],[96.9,83.1],[94.1,82.3],[91.2,81.8],[88.2,81.3],[85.1,81.1],[82,81],[78.9,81.1],[75.8,81.3],[72.8,81.8],[69.9,82.3],[67.1,83.1],[64.5,84],[62.2,85],[60.1,86.2],[58.3,87.5],[56.8,88.9],[55.6,90.5],[54.7,92.1],[54.2,93.9],[54,96],[54,96],[54.2,98.1],[54.7,99.9],[55.6,101.5],[56.8,103.1],[58.3,104.5],[60.1,105.8],[62.2,107],[64.5,108],[67.1,108.9],[69.9,109.7],[72.8,110.2],[75.8,110.7],[78.9,110.9],[82,111],[85.1,110.9],[88.2,110.7],[91.2,110.2],[94.1,109.7],[96.9,108.9],[99.5,108],[101.8,107],[103.9,105.8],[105.7,104.5],[107.2,103.1],[108.4,101.5],[109.3,99.9],[109.8,98.1],[110,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[110,96],[110.2,98.1],[110.7,99.9],[111.6,101.5],[112.8,103.1],[114.3,104.5],[116.1,105.8],[118.2,107],[120.5,108],[123.1,108.9],[125.9,109.7],[128.8,110.2],[131.8,110.7],[134.9,110.9],[138,111],[141.1,110.9],[144.2,110.7],[147.2,110.2],[150.1,109.7],[152.9,108.9],[155.5,108],[157.8,107],[159.9,105.8],[161.7,104.5],[163.2,103.1],[164.4,101.5],[165.3,99.9],[165.8,98.1],[166,96],[166,96],[165.8,93.9],[165.3,92.1],[164.4,90.5],[163.2,88.9],[161.7,87.5],[159.9,86.2],[157.8,85],[155.5,84],[152.9,83.1],[150.1,82.3],[147.2,81.8],[144.2,81.3],[141.1,81.1],[138,81],[134.9,81.1],[131.8,81.3],[128.8,81.8],[125.9,82.3],[123.1,83.1],[120.5,84],[118.2,85],[116.1,86.2],[114.3,87.5],[112.8,88.9],[111.6,90.5],[110.7,92.1],[110.2,93.9],[110,96]],"c":"force2","w":1.8,"close":true},{"t":"circle","p":[110,96,4],"c":"ax"},{"t":"text","p":[110,188],"s":"sp","c":"force2","size":13},{"t":"text","p":[110,206],"s":"two hybrids at 180°","c":"muted","size":11},{"t":"text","p":[110,224],"s":"BeCl₂, CO₂, C₂H₂","c":"ax","size":11},{"t":"poly","pts":[[330,96],[332.1,95.8],[333.9,95.3],[335.5,94.4],[337.1,93.2],[338.5,91.7],[339.8,89.9],[341,87.8],[342,85.5],[342.9,82.9],[343.7,80.1],[344.2,77.2],[344.7,74.2],[344.9,71.1],[345,68],[344.9,64.9],[344.7,61.8],[344.2,58.8],[343.7,55.9],[342.9,53.1],[342,50.5],[341,48.2],[339.8,46.1],[338.5,44.3],[337.1,42.8],[335.5,41.6],[333.9,40.7],[332.1,40.2],[330,40],[330,40],[327.9,40.2],[326.1,40.7],[324.5,41.6],[322.9,42.8],[321.5,44.3],[320.2,46.1],[319,48.2],[318,50.5],[317.1,53.1],[316.3,55.9],[315.8,58.8],[315.3,61.8],[315.1,64.9],[315,68],[315.1,71.1],[315.3,74.2],[315.8,77.2],[316.3,80.1],[317.1,82.9],[318,85.5],[319,87.8],[320.2,89.9],[321.5,91.7],[322.9,93.2],[324.5,94.4],[326.1,95.3],[327.9,95.8],[330,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[330,96],[328.8,94.3],[327.5,93],[325.9,92],[324.1,91.3],[322,90.8],[319.8,90.6],[317.4,90.6],[314.9,90.9],[312.2,91.4],[309.4,92.1],[306.6,93],[303.8,94.2],[301,95.5],[298.3,97],[295.6,98.7],[293,100.4],[290.6,102.3],[288.4,104.2],[286.4,106.3],[284.6,108.3],[283.1,110.4],[281.9,112.5],[281,114.5],[280.4,116.5],[280.1,118.4],[280.2,120.3],[280.6,122.1],[281.5,124],[281.5,124],[282.7,125.7],[284.1,127],[285.6,128],[287.4,128.7],[289.5,129.2],[291.7,129.4],[294.1,129.4],[296.6,129.1],[299.3,128.6],[302.1,127.9],[304.9,127],[307.7,125.8],[310.5,124.5],[313.3,123],[315.9,121.3],[318.5,119.6],[320.9,117.7],[323.1,115.8],[325.1,113.7],[326.9,111.7],[328.4,109.6],[329.6,107.5],[330.5,105.5],[331.1,103.5],[331.4,101.6],[331.3,99.7],[330.9,97.9],[330,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[330,96],[329.1,97.9],[328.7,99.7],[328.6,101.6],[328.9,103.5],[329.5,105.5],[330.4,107.5],[331.6,109.6],[333.1,111.7],[334.9,113.7],[336.9,115.8],[339.1,117.7],[341.5,119.6],[344.1,121.3],[346.7,123],[349.5,124.5],[352.3,125.8],[355.1,127],[357.9,127.9],[360.7,128.6],[363.4,129.1],[365.9,129.4],[368.3,129.4],[370.5,129.2],[372.6,128.7],[374.4,128],[375.9,127],[377.3,125.7],[378.5,124],[378.5,124],[379.4,122.1],[379.8,120.3],[379.9,118.4],[379.6,116.5],[379,114.5],[378.1,112.5],[376.9,110.4],[375.4,108.3],[373.6,106.3],[371.6,104.2],[369.4,102.3],[367,100.4],[364.4,98.7],[361.7,97],[359,95.5],[356.2,94.2],[353.4,93],[350.6,92.1],[347.8,91.4],[345.1,90.9],[342.6,90.6],[340.2,90.6],[338,90.8],[335.9,91.3],[334.1,92],[332.5,93],[331.2,94.3],[330,96]],"c":"force2","w":1.8,"close":true},{"t":"circle","p":[330,96,4],"c":"ax"},{"t":"text","p":[330,188],"s":"sp²","c":"force2","size":13},{"t":"text","p":[330,206],"s":"three hybrids at 120°","c":"muted","size":11},{"t":"text","p":[330,224],"s":"BF₃, C₂H₄","c":"ax","size":11},{"t":"poly","pts":[[550,96],[552.1,95.8],[553.9,95.3],[555.5,94.4],[557.1,93.2],[558.5,91.7],[559.8,89.9],[561,87.8],[562,85.5],[562.9,82.9],[563.7,80.1],[564.2,77.2],[564.7,74.2],[564.9,71.1],[565,68],[564.9,64.9],[564.7,61.8],[564.2,58.8],[563.7,55.9],[562.9,53.1],[562,50.5],[561,48.2],[559.8,46.1],[558.5,44.3],[557.1,42.8],[555.5,41.6],[553.9,40.7],[552.1,40.2],[550,40],[550,40],[547.9,40.2],[546.1,40.7],[544.5,41.6],[542.9,42.8],[541.5,44.3],[540.2,46.1],[539,48.2],[538,50.5],[537.1,53.1],[536.3,55.9],[535.8,58.8],[535.3,61.8],[535.1,64.9],[535,68],[535.1,71.1],[535.3,74.2],[535.8,77.2],[536.3,80.1],[537.1,82.9],[538,85.5],[539,87.8],[540.2,89.9],[541.5,91.7],[542.9,93.2],[544.5,94.4],[546.1,95.3],[547.9,95.8],[550,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550,96],[549.1,94.1],[548,92.6],[546.6,91.3],[545,90.3],[543.1,89.5],[540.9,88.9],[538.6,88.5],[536,88.3],[533.3,88.3],[530.4,88.5],[527.5,89],[524.5,89.6],[521.5,90.4],[518.6,91.4],[515.6,92.6],[512.8,93.9],[510.1,95.3],[507.6,96.8],[505.3,98.4],[503.2,100.2],[501.3,101.9],[499.7,103.7],[498.5,105.6],[497.5,107.5],[496.9,109.3],[496.7,111.2],[496.8,113],[497.3,115],[497.3,115],[498.2,117],[499.3,118.5],[500.7,119.7],[502.4,120.8],[504.3,121.6],[506.4,122.2],[508.8,122.6],[511.3,122.8],[514.1,122.7],[516.9,122.5],[519.8,122.1],[522.8,121.4],[525.8,120.6],[528.8,119.6],[531.7,118.5],[534.5,117.2],[537.2,115.8],[539.7,114.2],[542.1,112.6],[544.2,110.9],[546,109.1],[547.6,107.3],[548.9,105.5],[549.8,103.6],[550.4,101.7],[550.7,99.9],[550.5,98],[550,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550,96],[548.6,97.5],[547.6,99.1],[546.9,100.8],[546.5,102.8],[546.5,104.9],[546.7,107.1],[547.2,109.4],[548,111.9],[549,114.4],[550.3,116.9],[551.8,119.5],[553.5,122],[555.3,124.5],[557.4,126.9],[559.5,129.2],[561.7,131.3],[564.1,133.3],[566.4,135.1],[568.8,136.7],[571.2,138],[573.5,139],[575.8,139.8],[578,140.3],[580,140.5],[582,140.4],[583.8,139.9],[585.5,139.1],[587.2,137.9],[587.2,137.9],[588.6,136.4],[589.6,134.8],[590.3,133],[590.6,131.1],[590.7,129],[590.4,126.8],[589.9,124.5],[589.2,122],[588.1,119.5],[586.9,117],[585.4,114.4],[583.7,111.9],[581.8,109.4],[579.8,107],[577.7,104.7],[575.4,102.6],[573.1,100.6],[570.7,98.8],[568.4,97.2],[566,95.9],[563.7,94.8],[561.4,94.1],[559.2,93.6],[557.1,93.4],[555.2,93.5],[553.4,94],[551.7,94.7],[550,96]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550,96],[549.9,98.1],[550.3,99.9],[551,101.7],[552,103.3],[553.3,104.9],[555,106.4],[556.9,107.8],[559.2,109.1],[561.6,110.3],[564.2,111.3],[567.1,112.2],[570,113],[573.1,113.6],[576.2,114],[579.3,114.3],[582.4,114.4],[585.4,114.3],[588.4,114],[591.2,113.6],[593.9,113],[596.3,112.2],[598.5,111.3],[600.5,110.2],[602.1,108.9],[603.5,107.5],[604.5,106],[605.3,104.2],[605.7,102.2],[605.7,102.2],[605.7,100.1],[605.4,98.3],[604.7,96.5],[603.7,94.8],[602.3,93.3],[600.7,91.8],[598.7,90.4],[596.5,89.1],[594.1,87.9],[591.4,86.9],[588.6,86],[585.6,85.2],[582.6,84.6],[579.5,84.2],[576.4,83.9],[573.3,83.8],[570.2,83.9],[567.3,84.2],[564.4,84.6],[561.8,85.2],[559.4,86],[557.2,86.9],[555.2,88],[553.5,89.3],[552.2,90.7],[551.1,92.2],[550.4,93.9],[550,96]],"c":"muted","w":1.8,"close":true,"dash":true},{"t":"circle","p":[550,96,4],"c":"ax"},{"t":"text","p":[550,188],"s":"sp³","c":"force2","size":13},{"t":"text","p":[550,206],"s":"four hybrids at 109.5°","c":"muted","size":11},{"t":"text","p":[550,224],"s":"CH₄, NH₃, H₂O","c":"ax","size":11}]}
---
The three families of hybrid orbitals of carbon and the other elements of the second period, with the angles between the main lobes and some molecules that use them. The dashed lobe of the $sp^3$ hybridisation lies behind the plane of the page.
:::

The other two types of hybrids are obtained by mixing the $s$ orbital with a smaller number of $p$ orbitals.

- **$sp^2$ hybrids**: the $s$ orbital and two $p$ orbitals form three hybrids in a plane, at $120^\circ$; the third $p$ orbital remains perpendicular to the plane. This is the hybridisation of boron in $\mathrm{BF_3}$ and of carbon in ethylene. In ethylene each carbon uses the three hybrids to form three $\sigma$ bonds, two with hydrogen and one with the other carbon, and the remaining $p$ orbital for the $\pi$ bond.
- **$sp$ hybrids**: the $s$ orbital and one $p$ orbital form two opposite hybrids, at $180^\circ$; two perpendicular $p$ orbitals remain. This is the hybridisation of carbon in acetylene and in carbon dioxide. In acetylene the two hybrids form the $\sigma$ bonds, and the two $p$ orbitals of each carbon form the two $\pi$ bonds of the triple bond.

Hybridisation is chosen on the basis of the geometry, and the geometry comes first: from the VSEPR model or from measurement. Four electron groups correspond to $sp^3$ hybrids, even when some are lone pairs, as in ammonia and water; three groups to $sp^2$ hybrids; two groups to $sp$ hybrids. For five and six groups hybrids that included $d$ orbitals were once used, called $sp^3d$ and $sp^3d^2$; modern calculations have shown that the $d$ orbitals take little part in these bonds, and their description requires molecular orbitals extended over several atoms.

::: storia Tetrahedral carbon
In 1874, almost a century before the VSEPR model, two young chemists, the Dutchman Jacobus van ’t Hoff, who was twenty-two, and the Frenchman Joseph Le Bel, independently proposed that the four bonds of carbon point towards the vertices of a tetrahedron. They deduced it from an apparently remote fact: some substances exist in two forms that rotate the plane of polarised light in opposite directions. With a tetrahedral carbon bonded to four different groups two molecules can be built that are mirror images of each other and cannot be superposed, like the right hand and the left; with a planar carbon this would not be possible. The German chemist Hermann Kolbe judged the idea an unfounded fantasy and attacked it harshly in an article of 1877. The tetrahedral shape was confirmed by X-ray diffraction in the first decades of the twentieth century, and in 1901 van ’t Hoff received the first Nobel Prize in Chemistry, for other research.
:::

## When the model goes wrong {#limiti}

The VSEPR model works very well for the elements of the second period, but already shows its limits in the third. Silane, $\mathrm{SiH_4}$, is tetrahedral like methane. Phosphine, $\mathrm{PH_3}$, and hydrogen sulfide, $\mathrm{H_2S}$, however, have bond angles of $93.3^\circ$ and $92.1^\circ$, much narrower than those of ammonia and water and close to the right angle between two $p$ orbitals.

::: figura idruri
{"w":660,"h":272,"items":[{"t":"axes","o":[90,236],"x":[470,""],"y":[170,""],"sx":170,"sy":6,"xt":[],"yt":[[5,"90"],[15,"100"],[25,"110"]]},{"t":"text","p":[52,40],"s":"bond angle (°)","c":"ax","size":12,"a":"start"},{"t":"line","p":[91,89.2,532,89.2],"c":"force3","w":1.2,"dash":true},{"t":"text","p":[532,83.2],"s":"tetrahedron","c":"force3","size":11,"a":"end"},{"t":"plot","o":[90,236],"sx":170,"sy":6,"pts":[[0.5,24.47],[1.4,21.67],[2.3,19.48]],"c":"force2","w":2.2},{"t":"plot","o":[90,236],"sx":170,"sy":6,"pts":[[0.5,24.47],[1.4,8.3],[2.3,7.1]],"c":"force","w":2.2},{"t":"circle","p":[175,89.2,5],"c":"force2"},{"t":"circle","p":[328,106,5],"c":"force2"},{"t":"circle","p":[481,119.1,5],"c":"force2"},{"t":"circle","p":[175,89.2,5],"c":"force"},{"t":"circle","p":[328,186.2,5],"c":"force"},{"t":"circle","p":[481,193.4,5],"c":"force"},{"t":"text","p":[175,77.2],"s":"CH₄ and SiH₄ 109.5°","c":"ax","size":11},{"t":"text","p":[328,128],"s":"NH₃  106.7°","c":"force2","size":11},{"t":"text","p":[328,206.2],"s":"PH₃  93.3°","c":"force","size":11},{"t":"text","p":[481,141.1],"s":"H₂O  104.5°","c":"force2","size":11},{"t":"text","p":[481,213.4],"s":"H₂S  92.1°","c":"force","size":11},{"t":"text","p":[175,256],"s":"0 lone pairs","c":"muted","size":11},{"t":"text","p":[328,256],"s":"1 lone pair","c":"muted","size":11},{"t":"text","p":[481,256],"s":"2 lone pairs","c":"muted","size":11},{"t":"text","p":[300,40],"s":"second period","c":"force2","size":12,"a":"start"},{"t":"text","p":[300,58],"s":"third period","c":"force","size":12,"a":"start"}]}
---
Bond angles of the hydrides of the second period, in blue, and of the third period, in yellow, as a function of the number of lone pairs on the central atom. For the second period the decrease is gradual; in the third the angle collapses close to $90^\circ$ as soon as a lone pair appears.
:::

The model predicts that a lone pair slightly narrows the angles; it does not predict that it narrows them by sixteen degrees. The explanation requires orbitals. In the atoms of the third period the $3s$ and $3p$ orbitals are larger and more diffuse than those of the second, the difference in energy between them counts more with respect to the energy gained by hybridisation, and the overlap with the $1s$ orbital of hydrogen is effective even with almost purely $p$ orbitals. Phosphorus and sulfur then use almost $p$ orbitals for their bonds, at about $90^\circ$, and leave the $s$ orbital almost entirely to the lone pair.

::: approfondimento The s character of a hybrid
A hybrid made of an $s$ orbital and of $p$ orbitals can be written as $s+\sqrt\lambda\,p$, where $\lambda$ measures the weight of the $p$ orbitals; the fraction of $s$ character is $1/(1+\lambda)$. For two equivalent hybrids of the same atom, orthogonality imposes a simple relation with the angle $\theta$ between their directions, known as Coulson’s relation:
$$\cos\theta=-\frac1\lambda.$$
For $\lambda=1$, $2$ and $3$ we recover the $sp$, $sp^2$ and $sp^3$ hybrids, with angles of $180^\circ$, $120^\circ$ and $109.5^\circ$.

Applied to water, with $\theta=104.5^\circ$, the relation gives $\cos\theta\simeq-0.250$, that is, $\lambda\simeq4$: the hybrids used for the bonds have $20\%$ of $s$ character, less than an $sp^3$ hybrid, and the lone pairs take the rest. For phosphine, with $\theta=93.3^\circ$, we obtain $\lambda\simeq17$, and the $s$ character of the bonds falls to about $5\%$. The measured angles thus become an indirect measurement of the composition of the bonding orbitals.
:::

## How the shape of a molecule is measured {#misure}

The geometries quoted in this chapter have been measured with three families of techniques. In **X-ray diffraction** by a crystal, the diffraction pattern reveals the distribution of the electrons in the unit cell, and from this the positions of the atoms; it is the method used for solid molecules and for large biological molecules. In **gas-phase electron diffraction** a beam of electrons passes through the vapour, and the diffraction pattern gives the distances between all the pairs of atoms of isolated molecules. In **rotational spectroscopy**, polar molecules absorb microwaves at frequencies that depend on their moments of inertia; from the moments of inertia of several isotopic species bond lengths and angles are derived with a precision of fractions of a picometre and hundredths of a degree.

The measurements confirm the qualitative predictions of the VSEPR model for the great majority of molecules with one central atom. The precise values of the angles, instead, require the quantum calculation of the electronic structure, which today reproduces the measured geometries to within a few tenths of a degree.

## Common mistakes {#errori}

::: errore The shape drawn on paper
The Lewis structure indicates which atoms are bonded and how the electrons are distributed; the shape has to be worked out separately. Writing water as $\mathrm{H{-}O{-}H}$ on one line leaves its angle undetermined, which is $104.5^\circ$.
:::

::: errore Lone pairs in the shape
Ammonia has four electron groups arranged as a tetrahedron, yet the molecule is a trigonal pyramid. The shape is described with the positions of the atoms; the lone pairs determine it, without being part of it.
:::

::: errore A double bond counts double
In the VSEPR model a double or triple bond counts as a single group, because its electrons occupy a single direction. Carbon dioxide has two groups around the carbon, and this is why it is linear.
:::

::: errore Tetrahedral, therefore non-polar
A tetrahedral molecule is non-polar only if the four outer atoms are equal. Chloroform, $\mathrm{CHCl_3}$, is tetrahedral and has a dipole moment of $1.04\un{D}$.
:::

::: errore Hybridisation as the cause of the shape
Hybridisation is a description consistent with the shape, chosen after the shape is known. Methane is tetrahedral because of the repulsions between the electron pairs and the overall energy of the molecule; $sp^3$ hybrids are the language with which valence bond theory describes that result.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- The VSEPR model counts the electron groups around the central atom, bonded atoms and lone pairs, and arranges them at the maximum distance from one another.
- Two, three, four, five and six groups give linear, trigonal planar, tetrahedral, trigonal bipyramidal and octahedral arrangements; the angle of the tetrahedron is $\arccos(-1/3)\simeq109.5^\circ$.
- The shape of the molecule is described with the positions of the atoms alone; the notation $\mathrm{AX}_m\mathrm{E}_n$ sums up the number of bonded atoms and of lone pairs.
- Lone pairs repel more than bonding pairs and narrow the angles: $109.5^\circ$ in methane, $106.7^\circ$ in ammonia, $104.5^\circ$ in water.
- In the trigonal bipyramid lone pairs occupy the equatorial positions; in the octahedron the second takes the position opposite the first.
- A multiple bond counts as one group, but repels more than a single bond; an unpaired electron repels less than a pair.
- The dipole moment of a molecule is the vector sum of the dipoles of the bonds and of the lone pairs; symmetrical molecules with equal outer atoms are non-polar.
- The hybrid orbitals $sp$, $sp^2$ and $sp^3$ describe $\sigma$ bonds in agreement with the linear, trigonal and tetrahedral arrangements.
- In the hydrides of the third period the angles come close to $90^\circ$, because the bonds use almost purely $p$ orbitals.
:::

## Glossary {#glossario}

- **VSEPR model**: model that predicts the shape of molecules by assuming that the electron groups around the central atom arrange themselves at the maximum distance from one another.
- **Electron group**: region around the central atom occupied by a bond, single or multiple, by a lone pair or by an unpaired electron.
- **Arrangement of the groups**: geometry of the electron groups around the central atom, including the lone pairs.
- **Molecular shape**: geometry defined by the positions of the nuclei alone.
- **Bond angle**: angle between two bonds that start from the same atom.
- **Axial position** and **equatorial position**: the two non-equivalent positions of the trigonal bipyramid; the first on the axis, the second in the perpendicular plane.
- **Polar molecule**: molecule with a permanent dipole moment different from zero.
- **Vector sum**: sum that takes account of the directions of the vectors, as well as of their magnitudes.
- **Hybridisation**: combination of atomic orbitals of the same atom to form equivalent orbitals oriented in the directions of the bonds.
- **Hybrid orbital $sp^3$, $sp^2$, $sp$**: orbitals formed by the $s$ orbital with three, two or one $p$ orbital, directed at $109.5^\circ$, $120^\circ$ and $180^\circ$.
- **Gas-phase electron diffraction**: technique that derives the distances between the atoms of isolated molecules from the scattering of a beam of electrons.
- **Rotational spectroscopy**: study of the absorption of microwaves by polar molecules, from which the moments of inertia and the geometry are derived.

## Exercises {#esercizi}

Useful data: Pauling electronegativities H $2.20$, B $2.04$, C $2.55$, N $3.04$, O $3.44$, F $3.98$, S $2.58$, Cl $3.16$.

::: esercizio Counting groups [base]
Predict the arrangement of the electron groups and the shape of $\mathrm{SiCl_4}$, $\mathrm{PF_3}$, $\mathrm{OF_2}$, $\mathrm{BCl_3}$ and gaseous beryllium chloride, $\mathrm{BeCl_2}$.
>>> soluzione
$\mathrm{SiCl_4}$: four groups, all of them bonds, tetrahedral shape. $\mathrm{PF_3}$: four groups, one lone, trigonal pyramid. $\mathrm{OF_2}$: four groups, two lone, bent molecule. $\mathrm{BCl_3}$: three groups, none lone, trigonal planar. $\mathrm{BeCl_2}$: two groups, linear.
:::

::: esercizio Ordering angles [base]
Order the species $\mathrm{NH_4^+}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$ and $\mathrm{CH_4}$ by increasing $\mathrm{H{-}X{-}H}$ angle, and give reasons for the order.
>>> soluzione
The ammonium ion and methane have four bonds and no lone pairs: tetrahedral angle, $109.5^\circ$. Ammonia, with one lone pair, has a smaller angle, $106.7^\circ$; water, with two, an even smaller one, $104.5^\circ$. The increasing order is therefore $\mathrm{H_2O}<\mathrm{NH_3}<\mathrm{NH_4^+}=\mathrm{CH_4}$.
:::

::: esercizio Polar or non-polar [base]
Establish which of the molecules $\mathrm{CCl_4}$, $\mathrm{CHCl_3}$, $\mathrm{CO_2}$, $\mathrm{SO_2}$, $\mathrm{BF_3}$ and $\mathrm{NH_3}$ are polar.
>>> soluzione
The non-polar ones are $\mathrm{CCl_4}$, tetrahedral with four equal atoms, $\mathrm{CO_2}$, linear, and $\mathrm{BF_3}$, trigonal planar: in all of them the dipoles of the bonds compensate for one another. The polar ones are $\mathrm{CHCl_3}$, with different outer atoms, $\mathrm{SO_2}$, bent, and $\mathrm{NH_3}$, pyramidal.
:::

::: esercizio Multiple bonds [base]
Predict the shape of $\mathrm{HCN}$, $\mathrm{H_2CO}$, $\mathrm{CO_3^{2-}}$ and $\mathrm{SO_3}$.
>>> soluzione
$\mathrm{HCN}$: the carbon has two groups, one single bond and one triple, and the molecule is linear. $\mathrm{H_2CO}$: three groups around the carbon, trigonal planar molecule. $\mathrm{CO_3^{2-}}$ and $\mathrm{SO_3}$: three groups and no lone pairs on the central atom, trigonal planar species with angles of $120^\circ$.
:::

::: esercizio Recognising the hybridisation [base]
State the hybridisation of carbon in $\mathrm{CH_4}$, $\mathrm{C_2H_4}$, $\mathrm{C_2H_2}$ and $\mathrm{CO_2}$, and that of nitrogen in $\mathrm{NH_3}$.
>>> soluzione
Carbon is $sp^3$ in methane, with four groups; $sp^2$ in ethylene, with three; $sp$ in acetylene and carbon dioxide, with two. The nitrogen of ammonia has four groups, one of them lone, and is $sp^3$.
:::

::: esercizio Beyond the octet [medio]
Write the notation $\mathrm{AX}_m\mathrm{E}_n$ and predict the shape of $\mathrm{PF_5}$, $\mathrm{SF_4}$, $\mathrm{ICl_4^-}$, $\mathrm{IF_5}$ and $\mathrm{I_3^-}$.
>>> soluzione
$\mathrm{PF_5}$: $\mathrm{AX_5}$, trigonal bipyramid. $\mathrm{SF_4}$: the sulfur has $6$ valence electrons, four in the bonds and two in a lone pair, $\mathrm{AX_4E}$, seesaw. $\mathrm{ICl_4^-}$: the iodine has $7+1=8$ electrons, four in the bonds and two lone pairs, $\mathrm{AX_4E_2}$, square planar. $\mathrm{IF_5}$: $\mathrm{AX_5E}$, square pyramid. $\mathrm{I_3^-}$: the central iodine has two bonds and three lone pairs, $\mathrm{AX_2E_3}$, linear.
:::

::: esercizio Three angles for sulfur [medio]
The molecules $\mathrm{SO_2}$, $\mathrm{SO_3}$ and the sulfite ion, $\mathrm{SO_3^{2-}}$, have sulfur as the central atom. Predict their shape and estimate the $\mathrm{O{-}S{-}O}$ angles.
>>> soluzione
$\mathrm{SO_2}$: three groups, one lone, bent molecule with an angle slightly less than $120^\circ$; the measured value is about $119^\circ$. $\mathrm{SO_3}$: three groups, none lone, trigonal planar with angles of $120^\circ$. $\mathrm{SO_3^{2-}}$: $26$ valence electrons, three bonds and one lone pair on the sulfur, $\mathrm{AX_3E}$, trigonal pyramid with angles smaller than the tetrahedral angle.
:::

::: esercizio The dipole of the ammonia bond [medio]
Ammonia has a dipole moment of $1.47\un{D}$ and an $\mathrm{H{-}N{-}H}$ angle of $106.7^\circ$. Each bond forms with the axis of the pyramid an angle $\alpha$ such that $\cos\alpha\simeq0.377$. Calculate the dipole of each $\mathrm{N{-}H}$ bond on the hypothesis that the moment of the molecule is the sum of the dipoles of the bonds alone, and discuss the hypothesis.
>>> soluzione
The components perpendicular to the axis cancel out by symmetry, those along the axis add up: $\mu=3\,\mu_\mathrm{NH}\cos\alpha$, from which $\mu_\mathrm{NH}=1.47/(3\times0.377)\simeq1.30\un{D}$. The value is overestimated, because the lone pair of the nitrogen contributes to the moment in the same direction as the bonds, and the model attributes its contribution to the bonds as well.
:::

::: esercizio The angle of the tetrahedron [medio]
Verify, with the scalar product, that the directions from the centre of a cube towards the vertices $(-1,1,-1)$ and $(-1,-1,1)$ form an angle of $109.5^\circ$. Then calculate the angle between the direction $(1,1,1)$ and the direction opposite to $(-1,-1,1)$, that is, $(1,1,-1)$.
>>> soluzione
The scalar product is $1-1-1=-1$ and the magnitudes $\sqrt3$: $\cos\theta=-1/3$, $\theta\simeq109.47^\circ$. For the second pair the scalar product is $1+1-1=1$, $\cos\theta=1/3$, and the angle is the supplementary one, $70.5^\circ$.
:::

::: esercizio Ammonia and nitrogen trifluoride [medio]
Ammonia and nitrogen trifluoride have the same shape, yet their dipole moments are $1.47$ and $0.23\un{D}$. Explain the difference with the electronegativities and with the contribution of the lone pair.
>>> soluzione
In ammonia the dipoles of the bonds point towards the nitrogen, more electronegative than hydrogen by $0.84$, and add to the contribution of the lone pair, directed the same way. In nitrogen trifluoride the dipoles of the bonds point towards the fluorine, more electronegative than nitrogen by $0.94$, that is, the opposite way to the lone pair; the two contributions almost cancel out.
:::

::: esercizio The s character of bonds [avanzato]
With Coulson’s relation, $\cos\theta=-1/\lambda$, calculate the fraction of $s$ character, $1/(1+\lambda)$, of the bonding hybrids in ammonia, $106.7^\circ$, in phosphine, $93.3^\circ$, and in hydrogen sulfide, $92.1^\circ$. How much $s$ character remains for the lone pair of ammonia?
>>> soluzione
Ammonia: $\cos\theta\simeq-0.287$, $\lambda\simeq3.49$, $s$ character about $22\%$ for each of the three bonds. Phosphine: $\cos\theta\simeq-0.058$, $\lambda\simeq17$, about $5\%$. Hydrogen sulfide: $\cos\theta\simeq-0.037$, $\lambda\simeq27$, about $3.5\%$. In ammonia the three bonds together use about $67\%$ of the $s$ orbital, and the lone pair the remaining $33\%$, more than an $sp^3$ hybrid.
:::

::: esercizio An additive model for the chloromethanes [avanzato]
Assuming that the dipole moment of the chloromethanes is the vector sum of $\mathrm{C{-}Cl}$ bond dipoles, all equal, of magnitude $\mu_0$, and neglecting the $\mathrm{C{-}H}$ bonds, calculate the moments predicted for $\mathrm{CH_3Cl}$, $\mathrm{CH_2Cl_2}$ and $\mathrm{CHCl_3}$ in units of $\mu_0$. Compare the ratios with the measured ones, $1.89$, $1.60$ and $1.04\un{D}$.
>>> soluzione
For $\mathrm{CH_3Cl}$ the moment is $\mu_0$. For $\mathrm{CH_2Cl_2}$ the two dipoles form an angle of $109.5^\circ$, and the sum is $2\mu_0\cos54.75^\circ\simeq1.15\,\mu_0$. For $\mathrm{CHCl_3}$ the sum of the three dipoles is equal and opposite to the fourth vector of the tetrahedron, and is $\mu_0$. The model therefore predicts ratios of $1:1.15:1$, while the measurements give $1:0.85:0.55$. The model fails because the $\mathrm{C{-}H}$ bonds have a dipole of their own, and because each chlorine atom modifies the electron distribution of the other bonds.
:::

::: esercizio Three dichloroethylenes [avanzato]
The formula $\mathrm{C_2H_2Cl_2}$ corresponds to three compounds with a carbon-carbon double bond: 1,1-dichloroethylene, with the two chlorines on the same carbon, and the two 1,2-dichloroethylenes, with one chlorine on each carbon, on the same side of the double bond or on opposite sides. One of the three has zero dipole moment. Which one? Why do the two 1,2-dichloroethylenes not transform into each other at room temperature?
>>> soluzione
The molecules are planar, with angles close to $120^\circ$ around each carbon. In the isomer with the chlorines on opposite sides the two $\mathrm{C{-}Cl}$ dipoles are parallel and opposite, and the same holds for the two $\mathrm{C{-}H}$: the moment is zero. The other two are polar. To transform one 1,2-dichloroethylene into the other we would have to rotate one carbon by $180^\circ$ around the double bond, breaking the $\pi$ bond, and the energy needed, hundreds of kilojoules per mole, is much greater than the thermal energy available at room temperature.
:::

::: esercizio Where the lone pair goes [avanzato]
In sulfur tetrafluoride the lone pair could occupy an axial or an equatorial position of the trigonal bipyramid. Count, in the two cases, how many groups lie at $90^\circ$ to the lone pair, and explain the choice observed. Which position do the three lone pairs of the ion $\mathrm{I_3^-}$ occupy?
>>> soluzione
In an axial position the lone pair would have three bonds at $90^\circ$, the three equatorial ones; in an equatorial position it has two, the two axial ones, while the other two equatorial ones are at $120^\circ$. The repulsions at $90^\circ$ are the most intense, and the lone pair chooses the equatorial position. In the ion $\mathrm{I_3^-}$ the three lone pairs occupy the three equatorial positions, at $120^\circ$ to one another, and the two bonded atoms lie on the axis: the ion is linear.
:::

::: esercizio Water and hydrogen sulfide [avanzato]
Hydrogen sulfide has a dipole moment of $0.97\un{D}$ and a bond angle of $92.1^\circ$. Calculate the dipole of each $\mathrm{S{-}H}$ bond with the additive model used for water, and compare it with that of the $\mathrm{O{-}H}$ bond, $1.51\un{D}$. Is the ratio between the two consistent with the differences in electronegativity?
>>> soluzione
With $\mu=2\,\mu_\mathrm{SH}\cos46.05^\circ$ we obtain $\mu_\mathrm{SH}=0.97/1.388\simeq0.70\un{D}$, less than half that of the $\mathrm{O{-}H}$ bond. The differences in electronegativity are $0.38$ for $\mathrm{S{-}H}$ and $1.24$ for $\mathrm{O{-}H}$, a ratio of about one to three. The dipole of the bond decreases less than the difference in electronegativity, because the $\mathrm{S{-}H}$ bond is longer and because the contribution of the lone pairs of sulfur, attributed to the bonds by the model, is different from that of oxygen.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 10-7, 11-1, 11-3 and 11-4. The numerical data come from the following sources.

1. Gas-phase bond angles and lengths ($\mathrm{CH_4}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$, $\mathrm{PH_3}$, $\mathrm{H_2S}$, $\mathrm{SO_2}$, $\mathrm{O_3}$, $\mathrm{NO_2}$, $\mathrm{SF_4}$, $\mathrm{ClF_3}$): molecular structure tables of the CRC Handbook of Chemistry and Physics and NIST Computational Chemistry Comparison and Benchmark Database, experimental data section; angle of the nitrite ion from R. J. Gillespie and I. Hargittai, *The VSEPR Model of Molecular Geometry*, Allyn and Bacon, 1991.
2. Dipole moments: CRC Handbook of Chemistry and Physics. Electronegativity: Pauling scale in the revision of A. L. Allred (1961).
3. Henry’s law constants for sulfur dioxide and carbon dioxide: R. Sander, Atmospheric Chemistry and Physics 23 (2023) 10901.
4. For the history and the model: J. H. van ’t Hoff (1874) and J. A. Le Bel (1874); N. V. Sidgwick and H. M. Powell, Proc. R. Soc. A 176 (1940) 153; R. J. Gillespie and R. S. Nyholm, Q. Rev. Chem. Soc. 11 (1957) 339; L. Pauling, J. Am. Chem. Soc. 53 (1931) 1367; C. A. Coulson, *Valence*, Oxford University Press, 1952; N. Bartlett, Proc. Chem. Soc. (1962) 218.
