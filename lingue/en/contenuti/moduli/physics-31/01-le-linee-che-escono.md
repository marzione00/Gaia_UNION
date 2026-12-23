---
id: m01
titolo: The lines that go out
sottotitolo: Field chapter in the school of the settlement, where a metal sphere charged by an electrostatic machine makes hair stand on end and a field meter reads the electric field at every point of the room, to understand what the flux of a field through a surface is, why the flux through a closed surface depends only on the charge enclosed and how Coulomb’s law is found again from this idea
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: flux of a field; Gauss's law; global electric circuit
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraphs “Before you start”, “The flux of a field”, “Gauss’s law” and “Common mistakes”
c-sg: 8.854e-12*120*1e9
c-qt: 8.854e-12*120*4*pi*(R*1000)^2/1e5
---
## The sphere and the hair {#sfera}

To the school of {{colonia}} Lucía Ibarra has brought an old electrostatic machine: a rubber belt that, as it turns, carries charges onto a hollow metal sphere as large as a ball. Viola Sartirana rests her hand on the sphere before the machine starts, and after a few seconds her hair rises and spreads out like a sunburst. Lucía explains to her that the sphere and her body have been charged with the same charge, and that each hair, charged like the others, moves away from its neighbours. Then she turns on a small instrument with a toothed vane, a field meter, and carries it around the room: near the sphere it reads tens of thousands of volts per metre, two metres away a few hundred. The electric field fills all the space around the sphere, and falls with distance.

## Field lines {#linee}

To represent a field, physicists draw its lines: curves that at every point have the direction of the field, and are the closer together the more intense the field is. The field lines of an isolated positive charge start from the charge and move away in all directions, like the spines of a sea urchin; those of a negative charge arrive at it from all directions. For a uniformly charged sphere the lines leave the surface straight, perpendicular to it, and thin out as they move away: at twice the distance the same number of lines crosses a sphere of four times the area, and the field is four times weaker. It is the inverse-square law seen through lines.

## The flux {#flusso}

Lucía asks Viola to imagine a ring held in front of a jet of water. The amount of water that passes through the ring every second depends on the speed of the water, on the area of the ring and on its orientation: it is greatest when the ring is perpendicular to the jet, zero when it is parallel, in between in the other cases. The flux of a field through a surface generalises this idea. For a flat surface of area $A$ in a uniform field $\vec E$ the flux is

$$\Phi = EA\cos\theta,$$

with $\theta$ the angle between the direction of the field and the perpendicular to the surface. In terms of lines, the flux counts how many lines cross the surface. For a curved surface or a non-uniform field the surface is divided into many small, almost flat pieces, and the fluxes of all of them are added up.

## Closed surfaces {#chiuse}

Things become interesting with closed surfaces, which enclose a volume, like the surface of a sphere, of a cube or of a bag. By convention the perpendicular is taken pointing outwards, and the flux is counted as positive where the lines go out and negative where they come in. Lucía draws on the board two imaginary bags near a positive charge. The first encloses the charge: all its lines cross it on their way out, and the flux is positive. The second is beside the charge without containing it: the lines that come in on one side go out on the other, and the total flux is zero, even though an intense field crosses the bag.

::: figura libro-flusso
{"w":760,"h":290,"items":[{"t":"arrow","p":[40,60,330,60],"c":"force2","w":1.6,"head":7},{"t":"arrow","p":[40,90,330,90],"c":"force2","w":1.6,"head":7},{"t":"arrow","p":[40,120,330,120],"c":"force2","w":1.6,"head":7},{"t":"arrow","p":[40,150,330,150],"c":"force2","w":1.6,"head":7},{"t":"arrow","p":[40,180,330,180],"c":"force2","w":1.6,"head":7},{"t":"arrow","p":[40,210,330,210],"c":"force2","w":1.6,"head":7},{"t":"arrow","p":[40,240,330,240],"c":"force2","w":1.6,"head":7},{"t":"text","p":[60,40],"s":"uniform field E","c":"force2","size":11,"a":"start"},{"t":"line","p":[138.4,76.3,241.6,223.7],"c":"body","w":5},{"t":"arrow","p":[190,150,247.3,109.8],"c":"force","w":2.4,"head":9},{"t":"text","p":[253.3,105.8],"s":"n","c":"force","size":13,"a":"start"},{"t":"text","p":[230,160],"s":"θ","c":"force","size":12,"a":"start"},{"t":"text","p":[190,275],"s":"Φ = E A cos θ","c":"ax","size":12},{"t":"arrow","p":[574,150,685,150],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[572.9,155.4,675.5,197.8],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[569.9,159.9,648.4,238.4],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[565.4,162.9,607.8,265.5],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[560,164,560,275],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[554.6,162.9,512.2,265.5],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[550.1,159.9,471.6,238.4],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[547.1,155.4,444.5,197.8],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[546,150,435,150],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[547.1,144.6,444.5,102.2],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[550.1,140.1,471.6,61.6],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[554.6,137.1,512.2,34.5],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[560,136,560,25],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[565.4,137.1,607.8,34.5],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[569.9,140.1,648.4,61.6],"c":"force2","w":1.2,"head":6},{"t":"arrow","p":[572.9,144.6,675.5,102.2],"c":"force2","w":1.2,"head":6},{"t":"circle","p":[560,150,9],"c":"force4"},{"t":"text","p":[560,154],"s":"+","c":"ax","size":12},{"t":"poly","pts":[[620,150],[619.7,156.3],[618.7,162.5],[617.1,168.5],[614.8,174.4],[612,180],[608.5,185.3],[604.6,190.1],[600.1,194.6],[595.3,198.5],[590,202],[584.4,204.8],[578.5,207.1],[572.5,208.7],[566.3,209.7],[560,210],[553.7,209.7],[547.5,208.7],[541.5,207.1],[535.6,204.8],[530,202],[524.7,198.5],[519.9,194.6],[515.4,190.1],[511.5,185.3],[508,180],[505.2,174.4],[502.9,168.5],[501.3,162.5],[500.3,156.3],[500,150],[500.3,143.7],[501.3,137.5],[502.9,131.5],[505.2,125.6],[508,120],[511.5,114.7],[515.4,109.9],[519.9,105.4],[524.7,101.5],[530,98],[535.6,95.2],[541.5,92.9],[547.5,91.3],[553.7,90.3],[560,90],[566.3,90.3],[572.5,91.3],[578.5,92.9],[584.4,95.2],[590,98],[595.3,101.5],[600.1,105.4],[604.6,109.9],[608.5,114.7],[612,120],[614.8,125.6],[617.1,131.5],[618.7,137.5],[619.7,143.7],[620,150]],"c":"force","w":1.8,"dash":true},{"t":"text","p":[520,80],"s":"encloses q","c":"force","size":10,"a":"end"},{"t":"poly","pts":[[655,130],[695,130],[695,170],[655,170]],"close":true,"c":"accent","w":1.8,"dash":true},{"t":"text","p":[675,192],"s":"zero flux","c":"accent","size":10}]}
---
On the left, a plane surface in a uniform field: the flux is $EA\cos\theta$ and is greatest when the normal $\vec n$ is parallel to the field. On the right, a point charge with its field lines and two closed surfaces: the lines pass through the surface that encloses the charge, while they enter and leave the surface that does not enclose it, with zero total flux.
:::

## Gauss’s law {#gauss}

For a point charge $q$ at the centre of a sphere of radius $r$, the field on the sphere is $q/(4\pi\varepsilon_0 r^2)$ and is perpendicular to the surface at every point. The flux is the field multiplied by the area of the sphere:

$$\Phi = \frac{q}{4\pi\varepsilon_0 r^2}\cdot 4\pi r^2 = \frac{q}{\varepsilon_0}.$$

The radius has disappeared: the area grows as $r^2$ exactly as much as the field decreases. Viola notes that the result stays the same whatever sphere is chosen, and Lucía adds that it stays the same for surfaces of different shape too: any closed surface, deformed at will, provided it encloses the charge, is crossed by all its lines, and the flux is always $q/\varepsilon_0$. By adding up the contributions of many charges we obtain Gauss’s law, named after the German mathematician Carl Friedrich Gauss: the flux of the electric field through any closed surface is equal to the total charge enclosed divided by $\varepsilon_0$,

$$\varepsilon_0\oint \vec E \cdot d\vec A = q_{\text{int}},$$

where $\varepsilon_0 = 8.854 \times 10^{-12}$ coulombs squared per newton and per square metre is the permittivity of free space. Charges outside the surface contribute zero flux, because their lines come in and go out.

## Why shape does not count {#forma}

Viola wants to understand better why a deformed surface gives the same flux as a sphere. Lucía suggests that she imagine a narrow cone with its tip on the charge, which cuts out a small piece of the surface. If the piece is at twice the distance, the cone cuts it with an area four times as large, but the field there is four times weaker, and the product stays the same. If the piece is tilted relative to the field, its area is larger than that of the cross-section of the cone, but the factor $\cos\theta$ reduces it exactly to the cross-section. Each cone therefore carries the same flux, whatever the shape of the surface that cuts it, and the sum over all the cones that fill the space around the charge always gives $q/\varepsilon_0$. If the charge is outside the surface, each cone cuts it twice, once going in and once coming out, with equal and opposite fluxes, and the total is zero. The argument works only because the field falls exactly as the inverse square of the distance: with any other law the flux would depend on the shape.

## From Gauss to Coulomb {#coulomb}

Gauss’s law contains the same physics as Coulomb’s law, and Lucía shows Viola how to find it again. For a point charge symmetry requires the field to be radial and equal at all points at the same distance. On a Gaussian sphere of radius $r$ the flux is therefore $E \cdot 4\pi r^2$, and Gauss’s law gives

$$E = \frac{q}{4\pi\varepsilon_0 r^2}.$$

A charge $q'$ placed at that distance feels the force $q'E$, which is Coulomb’s law. Gauss’s law, though, becomes a powerful tool when the charges are distributed with a symmetry: a surface is chosen on which the field is constant, and the field is obtained with one division instead of with a sum of infinitely many contributions.

## Lines that are born and die {#nascono}

One consequence of the law concerns field lines. A closed surface without charges has zero flux: as many lines come in as go out. The lines of the electric field can therefore begin only on positive charges and end only on negative ones, and in the empty space between charges they go on without interruption. Viola looks at the drawing of the charged sphere and asks where the lines that leave the sphere end. Lucía points to the floor, the walls, the furniture, Viola’s own body: on the surfaces of the room induced negative charges accumulate, and there the lines end.

## Inside the sphere {#dentro}

Before leaving, Lucía makes a test that anticipates many of the lessons to come. She slips the field meter, tied to an insulating rod, through an opening in the hollow sphere of the electrostatic machine, while the machine turns and the sphere is being charged. Outside, the instrument reads tens of thousands of volts per metre; inside the sphere, the reading falls almost to zero. Viola is amazed, and Lucía invites her to use the law she has just learned: a spherical Gaussian surface drawn inside the hollow sphere, with no charges within it, has zero flux, and by symmetry the field must be zero at every point of it. All the charge is on the outer surface of the sphere, and its lines go outwards. It is the principle of the Faraday cage, which protects anyone inside a metal shell.

## The field of clear air {#aria}

Lucía takes Viola onto the terrace of the school and turns on the field meter in the open. On a clear day the instrument reads about 120 volts per metre, with the field pointing downwards. Gauss’s law says at once what this means. An imaginary flat box, with one face just below the surface of the ground, where the field is zero, and one face just above, where it is $E$, encloses the charge of the ground over that stretch. The flux is $-EA$, and the charge is $q = -\varepsilon_0 EA$: the ground carries a negative charge density of about {{sg|2}} billionths of a coulomb per square metre. Multiplying by the surface of the planet we obtain a total charge of about {{qt|1}} × 10⁵ coulombs, negative. Under a thundercloud, instead, the same instrument reads thousands of volts per metre, often in the opposite direction, because the base of the cloud is negatively charged and draws positive charges onto the ground beneath. The ground and the upper atmosphere, which is positively charged, form an enormous spherical capacitor, which the planet’s thunderstorms keep charged.

## Summary {#riassunto}

The electric field is represented with lines, close together where the field is intense. The flux through a flat surface is $EA\cos\theta$ and counts the lines that cross it; for a closed surface it is taken as positive where the lines go out. For a point charge the flux through a sphere is $q/\varepsilon_0$ whatever the radius, and the same holds for any closed surface that encloses the charge: it is Gauss’s law, $\varepsilon_0\oint\vec E\cdot d\vec A = q_{\text{int}}$, with zero flux for the charges outside. With symmetry the law gives Coulomb’s law back. Lines are born on positive charges and die on negative ones. The fair-weather field, about 120 V/m, reveals through Gauss’s law the negative charge of the planet’s ground.

## Check questions {#controllo}

::: esercizio The tilted ring [base]
A ring of 0.20 m² is in a uniform field of 500 V/m, with its perpendicular tilted by 60° from the field. What is the flux?
>>> soluzione
$\Phi = 500 \times 0.20 \times \cos 60° = 50$ V·m.
:::

::: esercizio The cube with the charge [medio]
A charge of 2.0 nC is at the centre of a cube. What is the flux through the whole cube, and through one face alone?
>>> soluzione
The total flux is $q/\varepsilon_0 = 2.0 \times 10^{-9}/8.854 \times 10^{-12} \approx 226$ V·m; by symmetry each face receives a sixth of it, about 38 V·m.
:::

::: esercizio The field of the sphere [avanzato]
The sphere of the electrostatic machine has a radius of 15 cm and carries a charge of 0.50 µC. What is the field on its surface and 2.0 m from the centre?
>>> soluzione
On the surface $E = q/(4\pi\varepsilon_0 R^2) \approx 8.99 \times 10^{9} \times 5.0 \times 10^{-7}/0.0225 \approx 2.0 \times 10^{5}$ V/m; at 2.0 m about $8.99 \times 10^{9} \times 5.0 \times 10^{-7}/4.0 \approx 1.1 \times 10^{3}$ V/m.
:::
