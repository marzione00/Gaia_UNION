---
id: m07
titolo: From Coulomb to Gauss
sottotitolo: Proof, in the shade of a travertine arch, of Gauss’s law starting from Coulomb’s law with the idea of solid angle, followed by the theorem of the spherical shell and by the direct calculation of the field of a charged plane, and concluded with the argument by which a zero field inside a charged sphere is the most sensitive test of the inverse-square law
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:arco
concetti: Gauss's law; Coulomb's law; flux of the electric field; field of symmetric distributions; superposition principle; line integrals and integral theorems
fonti: Book of the galaxy, chapter “Charges and the electric field”, paragraphs “Deriving Gauss’s law from Coulomb’s” and “Line integrals, fluxes and integral theorems”
---
## The arch {#arco}

The Arcus Dada is a vault of travertine spanning a stream, an hour’s walk from {{colonia}}, built up over thousands of years by the warm water that drips there and leaves its limestone. Akosua Boateng sits down there with Nicola Barbieri, who wants to see how one goes from Coulomb’s law to Gauss’s law. Akosua proceeds in four steps in her notebook.

## First step: the solid angle {#angolo}

A plane angle measures how wide a fan of rays opens from a point: in radians, it is the length of the arc that the fan cuts on a circle of radius $r$, divided by $r$. The full angle is $2\pi$.

A solid angle measures how wide a cone of rays opens in space. It is defined in the same way: it is the area that the cone cuts on a sphere of radius $r$ centred on the vertex, divided by $r^2$. It is measured in steradians, and the solid angle of the whole of space is $4\pi$, because the whole sphere has area $4\pi r^2$.

If a small piece of surface $dA$, at a distance $r$ from the vertex, is tilted, only its projection perpendicular to the direction of the vertex counts: the solid angle it subtends is $d\Omega = dA\cos\theta/r^2$, where $\theta$ is the angle between the perpendicular to the small piece and the direction of the vertex.

## Second step: the flux of a charge {#flusso}

Let us take a point charge $q$ and any closed surface that encloses it. The field of the charge at a point of the surface is radial, with magnitude $kq/r^2$. Its flux through a small piece $dA$ is

$$d\Phi = E\,dA\cos\theta = \frac{q}{4\pi\varepsilon_0}\,\frac{dA\cos\theta}{r^2} = \frac{q}{4\pi\varepsilon_0}\,d\Omega.$$

Here is the decisive point: the factor $1/r^2$ of the field cancels exactly with the factor $r^2$ of the solid angle. The flux through a small piece depends only on the solid angle under which the charge sees it, whatever its distance. Adding up over the whole closed surface, the solid angles give $4\pi$, and the total flux is

$$\Phi = \frac{q}{4\pi\varepsilon_0} \times 4\pi = \frac{q}{\varepsilon_0},$$

whatever the shape of the surface.

If the charge is outside the surface, every cone that starts from it cuts the surface an even number of times, entering and leaving. The pieces cut on entering and those cut on leaving subtend the same solid angle, with fluxes of opposite sign, and the total flux is zero.

## Third step: many charges {#molte}

For a set of charges, the field is the sum of the fields of each, by the superposition principle, and the flux is the sum of the fluxes. Each charge inside contributes $q_i/\varepsilon_0$, each charge outside contributes zero. The result is Gauss’s law:

$$\oint \vec{E}\cdot d\vec{A} = \frac{Q_\text{int}}{\varepsilon_0}.$$

For a continuous distribution of charge, the sum becomes an integral of the charge density over the enclosed volume. The divergence theorem then turns the flux into a volume integral of the divergence of the field, and the law in local form, $\nabla\cdot\vec{E} = \rho/\varepsilon_0$, follows by comparing the two integrals over volumes as small as we like.

## Fourth step: the spherical shell {#guscio}

Now a famous consequence. A thin spherical shell, of radius $R$, carries a charge $Q$ spread uniformly. Inside the shell, at any point, what is the field?

With Gauss’s law the answer is immediate. By symmetry the field, if there is one, is radial and has the same magnitude over every concentric sphere. A sphere of radius $r < R$ encloses zero charge, and so the flux is zero: $E \cdot 4\pi r^2 = 0$, that is $E = 0$. Inside the shell the field is zero everywhere, even far from the centre.

The result can also be understood directly, with Coulomb. From an interior point, two opposite cones with the same small solid angle cut two small pieces out of the shell. The more distant piece is larger, in proportion to the square of its distance, and carries more charge; but its field is weaker, in proportion to the inverse of the square of the distance. The two things balance exactly, and the fields of the two pieces cancel. Outside the shell, on the other hand, a sphere of radius $r > R$ encloses all the charge, and the field is that of a point charge $Q$ at the centre.

## The most sensitive test {#prova}

The cancellation inside the shell depends on the exponent 2 in Coulomb’s law. If the force fell as $1/r^{2+\delta}$, with $\delta$ differing from zero by even the slightest amount, the two opposite pieces would no longer balance completely, and inside a charged shell there would be a small field.

This offers a far more precise way of testing Coulomb’s law than any direct measurement of the force between two charges: charge a hollow conducting sphere and look for a field, or a charge, inside it. Henry Cavendish did the experiment in the 1770s, finding that the exponent differed from 2 by less than one fiftieth; he did not publish it, and his results were rediscovered by Maxwell a century later. Modern experiments based on the same principle have shown that the exponent is 2 with a precision of many decimal places.

## A check with the plane {#piano}

To finish, Akosua shows that Gauss’s law and Coulomb’s law give the same result even when a field is computed directly. An infinite plane with charge density $\sigma$ is divided into concentric rings around the foot of the perpendicular from the measuring point, at a distance $z$. A ring of radius $s$ and thickness $ds$ carries a charge $\sigma\,2\pi s\,ds$; by symmetry, only the component of its field perpendicular to the plane survives, which is the field of the ring multiplied by $z/\sqrt{s^2+z^2}$. Adding up all the rings,

$$E = \frac{\sigma z}{2\varepsilon_0}\int_0^\infty \frac{s\,ds}{(s^2+z^2)^{3/2}} = \frac{\sigma z}{2\varepsilon_0}\cdot\frac{1}{z} = \frac{\sigma}{2\varepsilon_0}.$$

It is the value that Gauss’s law gives in one line with a small box. The two methods, one local and one global, tell of the same physics.

## Summary {#riassunto}

The flux of the field of a point charge through a small piece of surface is proportional to the solid angle under which the charge sees it, because the factor $1/r^2$ of the field cancels with the $r^2$ of the solid angle. Adding up over a closed surface gives $q/\varepsilon_0$ if the charge is inside, zero if it is outside; with superposition we arrive at Gauss’s law. It follows that inside a charged spherical shell the field is zero, and outside it is that of a point charge at the centre. The cancellation inside the shell holds only if the force falls exactly with the square of the distance, and it offers the most precise test of Coulomb’s law. The direct calculation of the field of a plane confirms Gauss’s result.

## Check questions {#controllo}

::: esercizio The solid angle of a face [base]
A charge is at the centre of a cube. What fraction of the total flux passes through one face?
>>> soluzione
By symmetry the six faces subtend the same solid angle, $4\pi/6$: each is crossed by a sixth of the flux, $q/(6\varepsilon_0)$.
:::

::: esercizio The charge at the corner [medio]
A point charge is exactly at a vertex of a cube. What fraction of its flux passes through the cube?
>>> soluzione
Eight equal cubes around the vertex would surround it completely, and by symmetry each receives an eighth of the flux: $q/(8\varepsilon_0)$.
:::

::: esercizio The shell with a hole [avanzato]
A small hole is made in a charged spherical shell. Is the field at the centre still zero? If not, where does it point?
>>> soluzione
No: the contribution of the charge of the hole is missing, which previously cancelled that of the opposite piece. The field at the centre is that of a charge equal to the one removed from the hole, but of opposite sign, placed in the hole: for a positive shell it points towards the hole.
:::
