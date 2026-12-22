---
unit: physics-21
titolo: Charges and the electric field
sottotitolo: Charge, Coulomb’s law, field and flux
volume: Physics volume
fonte: Dispensa di fisica, sections 0.31-0.32, 7.1-7.2 and materials from sections 7.11
origine: dispensa
---
## Before you start {#apertura}

A small test charge explores the space around a positive source. The force that it receives depends on the test charge too, while the electric field describes the space around the source and stays the same when the probe changes.

The chapter explains why a local theory of interactions is needed, then deals with electric charge, Coulomb’s law, the electric field, field lines and flux. From the mathematical part of the course notes come partial derivatives, gradient, divergence and curl, line integrals and integral theorems, which serve to write the laws of the field in compact form. [Electric potential](unit:physics-22) is the next topic.

## From forces to the field: why a local theory is needed {#s-7-1}

Classical electromagnetism unifies phenomena that at first sight seem distinct: the attraction between charges, the current in a wire, the deflection of a compass, induction in a coil and the propagation of light. The unity of the theory goes beyond gathering four equations. It consists in stating that space possesses, at every point and at every instant, two physical fields, $\vect E$ and $\vect B$, able to carry energy and momentum and to act locally on matter.

Coulomb’s law correctly describes the electrostatic force, yet an instantaneous force law at a distance cannot be the foundation of a theory compatible with a finite speed of propagation. Faraday replaced the purely geometrical image of action at a distance with that of lines of force; Maxwell turned this intuition into a dynamical theory and showed that disturbances of the fields propagate with speed

$$c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}.$$

The value coincides with the speed of light: light is therefore a solution of the electromagnetic equations, already contained in the theory.

::: storia A collective construction instead of an isolated discovery
Coulomb quantified the electrostatic force; Ørsted discovered the magnetic action of a current; Ampère organised quantitatively the link between currents and magnetism; Faraday discovered induction and built the physical language of lines of force. Maxwell recognised that Ampère’s magnetostatic law is incompatible with the conservation of charge in varying phenomena, introduced the displacement current and obtained a wave theory of light  [1](#fonti). Hertz verified experimentally the existence of electromagnetic waves. The modern vector form of the equations was developed later, mostly by Heaviside and Gibbs.
:::

::: nota What is assumed
We shall treat charge and current as continuous densities and the fields as sufficiently regular functions. This model is excellent on scales much larger than atomic ones. Where there are charged surfaces, ideal wires or sharp interfaces, the local equations must be interpreted region by regular region and integrated across small volumes or circuits to obtain the jump conditions.
:::

## Electric charge, force and field {#s-7-2}

Electric charge is an additive, conserved scalar quantity. Its SI unit is the coulomb and the elementary charge has the exact value

$$e=1.602176634\times10^{-19}\un{C}.$$

For two point charges at rest, $q_1$ at $\vect r_1$ and $q_2$ at $\vect r_2$, we set

$$\vect R=\vect r_2-\vect r_1,\qquad R=|\vect R|,\qquad \vers R=\frac{\vect R}{R}.$$

The force on $q_2$ is

::: legge Coulomb’s law in a vacuum
$$\vect F_{1\to2}=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{R^2}\vers R
=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{R^3}\vect R.$$
:::

### From the superposition principle to the field {#dal-principio-di-sovrapposizione-al-campo}

A body becomes charged by rubbing, when two different materials exchange electrons; by contact, on touching a body already charged; by induction, when a charged body brought close to a conductor moves its free charges without touching it. In conductors, such as metals, a part of the electrons moves freely; in insulators, such as glass and plastic, the charges stay where they were put.

With several charges, the force on one charge is the vector sum of the forces that each of the others would exert alone: this is the superposition principle, confirmed by experience. To describe the action of a set of charges without referring to whatever undergoes it, a positive, small test charge $q$ is used, one that does not move the others.

::: definizione Electric field
The electric field at a point is the force on a positive test charge divided by the charge:
$$\vect E=\frac{\vect F}{q}.$$
It is measured in newtons per coulomb, $\un{N/C}$, equivalent to volts per metre, $\un{V/m}$.
:::

A point charge $Q$ produces at a distance $r$ a field of magnitude $E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{|Q|}{r^2}$, directed away from the charge if $Q>0$ and towards the charge if $Q<0$. The field of several charges is the vector sum of their fields. Field lines make this sum visible: at every point they are tangent to $\vect E$, they start from positive charges and arrive at negative ones, and they are closer together where the field is more intense. Two lines never cross, because at every point the field has a single direction.

::: esempio Two charges on the same axis
Two charges $q_1=+2.0\un{\mu C}$ and $q_2=+2.0\un{\mu C}$ are $0.20\un{m}$ from each other. At the midpoint the two fields have the same magnitude and opposite directions, and the total field is zero. At a point of the axis $0.10\un{m}$ from $q_2$, on the side opposite to $q_1$, the fields have the same direction:
$$E=8.99\times10^9\left(\frac{2.0\times10^{-6}}{0.30^2}+\frac{2.0\times10^{-6}}{0.10^2}\right)\approx2.0\times10^{6}\un{N/C}.$$
:::

### Deriving Gauss’s law from Coulomb’s {#derivazione-della-legge-di-gauss-da-coulomb}

Consider a point charge $Q$ and a surface element $\dd A$ at a distance $r$.

If $\theta$ is the angle between the outward normal and the radial direction, the elementary flux is

$$\dd\Phi_E=\vect E\cdot\dd\vect A
=\frac{Q}{4\pi\varepsilon_0r^2}\cos\theta\,\dd A.$$

The quantity

$$\dd\Omega=\frac{\cos\theta\,\dd A}{r^2}$$

is the oriented solid angle subtended by the element seen from the charge. It follows that

$$\dd\Phi_E=\frac{Q}{4\pi\varepsilon_0}\dd\Omega.$$

A closed surface seen from an internal point subtends the total solid angle $4\pi$; if the charge is outside, the incoming and outgoing contributions cancel. Therefore

$$\oiint_{\partial V}\vect E\cdot\dd\vect A=
\begin{cases}
Q/\varepsilon_0,&Q\text{ internal},\\
0,&Q\text{ external}.
\end{cases}$$

By superposition, the result extends to any distribution:

::: legge Gauss’s law: integral form
$$\oiint_{\partial V}\vect E\cdot\dd\vect A=\frac{Q_{\mathrm{int}}}{\varepsilon_0}.$$
:::

The law always holds, and it is useful for calculating the field only when symmetry lets us know the direction and magnitude of $\vect E$ on the chosen surface.

Applying the divergence theorem,

$$\oiint_{\partial V}\vect E\cdot\dd\vect A
=\int_V\nabla\cdot\vect E\,\dd V,
\qquad
Q_{\mathrm{int}}=\int_V\rho\,\dd V.$$

Since the equality holds for every arbitrary volume,

::: legge Gauss’s law: local form
$$\nabla\cdot\vect E=\frac{\rho}{\varepsilon_0}.$$
:::

The passage from an integral relation to a local one is more than a change of notation: it requires sufficient regularity of the fields and states that the charge density is the pointwise source of the divergence of the field.

::: approfondimento Case study: field of a uniform spherical distribution
For a sphere of radius $R$ and uniform density $\rho$, symmetry requires $\vect E=E(r)\vers r$. For $r<R$,

$$E(r)4\pi r^2=\frac{\rho(4\pi r^3/3)}{\varepsilon_0},
\qquad
E(r)=\frac{\rho r}{3\varepsilon_0}.$$

For $r>R$,

$$E(r)=\frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}.$$

The field is continuous at the surface if there is no ideal surface charge; its derivative changes because the volume density changes.
:::

## Several variables: partial derivatives, gradient, divergence and curl {#s-0-31}

::: nota For those who go on to university
This section uses tools of university courses, such as partial derivatives, operators and integrals over lines and surfaces. The course of the unit and its tests do without them: the section can be read later on, or skipped.
:::

A physical quantity can depend on several variables. The temperature in a room is a scalar field $T(x,y,z,t)$; atmospheric pressure depends on position and time; internal energy can depend on volume, temperature and number of particles.

The partial derivative measures the variation with respect to one variable while the others are kept fixed:

$$\frac{\partial f}{\partial x}
=\lim_{\Delta x\to0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}.$$

For $f(x,y)=x^2y+3y$,

$$\frac{\partial f}{\partial x}=2xy,
\qquad
\frac{\partial f}{\partial y}=x^2+3.$$

The **gradient** of a scalar field is the vector

$$\nabla f=
\frac{\partial f}{\partial x}\vers i+
\frac{\partial f}{\partial y}\vers j+
\frac{\partial f}{\partial z}\vers k.$$

It points in the direction of fastest growth; its magnitude is the maximum rate of growth per unit of distance. The directional derivative along a unit vector $\vers u$ is

$$D_{\vers u}f=\nabla f\cdot\vers u.$$

For a vector field $\vect F=(F_x,F_y,F_z)$, the **divergence**

$$\nabla\cdot\vect F=
\frac{\partial F_x}{\partial x}+
\frac{\partial F_y}{\partial y}+
\frac{\partial F_z}{\partial z}$$

measures locally the tendency of the field to leave a small volume. The **curl**

$$\nabla\times\vect F$$

measures the local circulation. In electromagnetism these operations make it possible to express in local form the laws of Gauss, Faraday and Ampère-Maxwell.

::: approfondimento Fields on a grid
In a simulation or on a weather map, the field is known only at the nodes of a grid. Partial derivatives are estimated by comparing neighbouring cells. For example,

$$\frac{\partial T}{\partial x}(x_i,y_j)
\simeq\frac{T_{i+1,j}-T_{i-1,j}}{2\Delta x}.$$

Gradient, divergence and curl can therefore be calculated without assuming that data are available at every point.
:::

## Line integrals, fluxes and integral theorems {#s-0-32}

::: nota For those who go on to university
This section uses tools of university courses, such as partial derivatives, operators and integrals over lines and surfaces. The course of the unit and its tests do without them: the section can be read later on, or skipped.
:::

An ordinary integral accumulates a function along an interval. For vector fields we must also specify the path or the surface over which the accumulation takes place. The **line integral** of a field along an oriented curve $C$ is

$$\int_C \vect F\cdot\dd\vect r.$$

In mechanics it represents the work of a force along a trajectory; in electromagnetism it can represent a circulation. The dot product selects, at every point, the component of the field tangent to the path.

The **flux** through an oriented surface $S$ is

$$\iint_S \vect F\cdot\vers n\,\dd S,$$

where $\vers n$ is the unit normal chosen. The flux measures how much field crosses the surface: it is positive where the field has a component in the same direction as the normal and negative where it crosses it in the opposite direction.

Two theorems link the local and the global descriptions. Gauss’s divergence theorem states that

$$\oiint_{\partial V}\vect F\cdot\vers n\,\dd S
=
\iiint_V \nabla\cdot\vect F\,\dd V.$$

The flux through the closed surface $\partial V$ coincides with the sum of the local sources contained in the volume. Stokes’ theorem states that

$$\oint_{\partial S}\vect F\cdot\dd\vect r
=
\iint_S(\nabla\times\vect F)\cdot\vers n\,\dd S.$$

The circulation along the boundary is therefore linked to the local rotation distributed over the surface. These results are more than formulas for calculation: they explain why the integral and differential forms of Maxwell’s laws describe the same physical content, provided that the field and the region have the regularity required.

::: approfondimento Flux over a subdivided surface
If a surface is represented by small cells of area $\Delta S_i$, the flux is estimated with

$$\Phi\simeq\sum_i \vect F_i\cdot\vers n_i\,\Delta S_i.$$

The orientation of the cell determines the contribution: it is small when the surface is almost parallel to the field and greatest in magnitude when it is almost perpendicular.
:::

## Case studies and experimental activities {#casi}

### Experimental activity: qualitative mapping of an electric field {#attivita-sperimentale-mappatura-qualitativa-di-un-campo-elet}

**Aim.**  to reconstruct equipotential lines and the direction of the field in a two-dimensional geometry.

**Materials or data.**  conductive paper or a teaching electrolytic tank, a low-voltage direct-current supply, a voltmeter and insulated probes.

**Procedure.**

1. arrange two electrodes and apply a moderate potential difference;
2. measure points with the same potential and trace the equipotential lines;
3. estimate the direction of $\vect E$ as the normal to the equipotential lines and its magnitude from their spacing;
4. compare plane and point geometries and one with a conducting screen.

**Check and discussion.**  distinguish the real three-dimensional field from the two-dimensional model; discuss the resistance of the medium and the disturbance introduced by the probes.

**Safety.**  use only extra-low-voltage teaching power supplies and never the mains.

## Glossary {#glossario}

- **Divergence**: Differential operation that measures the local balance of a vector field leaving a small volume.
- **Flux**: Integral of the normal component of a vector field across an oriented surface.
- **Gradient**: Vector of the partial derivatives of a scalar field; it indicates the direction of fastest growth.
- **Curl**: Differential operation that measures the local circulation of a vector field.
- **Electric field**: Vector field that assigns the force per unit of positive test charge. In electrostatics it is the negative gradient of the potential.
- **Electric flux**: Surface integral $\int\vect E\cdot\dd\vect A$; for a closed surface it is linked to the internal charge by Gauss’s law.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Charges, field and Gauss’s law {#cariche-campo-e-legge-di-gauss}

::: esercizio Force between two charges [base]
Two charges $q_1=3.0\un{\mu C}$ and $q_2=-2.0\un{\mu C}$ are $0.40\un{m}$ apart. Calculate the magnitude and direction of the force on $q_2$.

![](fig/physics-21-01.svg "237x71")
>>> soluzione
**Magnitude.**  $F=k_e|q_1q_2|/r^2=(8.99\times10^9)(6.0\times10^{-12})/0.16\simeq0.337\un{N}$.

**Direction.**  The charges have opposite signs: the force on $q_2$ is directed towards $q_1$.
:::

::: esercizio Field at the midpoint [base]
Two equal charges $q=4.0\un{nC}$ are placed at $x=\pm0.15\un{m}$. Find the field at the midpoint and the potential, choosing $V(\infty)=0$.

![](fig/physics-21-02.svg "246x56")
>>> soluzione
**Field.**  The two contributions have equal magnitudes and opposite directions: $\vect E(O)=\vect0$.

**Potential.**  The potential is a scalar: $V=2k_eq/r=2(8.99\times10^9)(4.0\times10^{-9})/0.15\simeq479\un{V}$.
:::

::: esercizio Point of zero field [base]
Two positive charges $q_1=1.0\un{nC}$ and $q_2=4.0\un{nC}$ are $d=0.60\un{m}$ apart. Find the point of the segment at which the field is zero.

![](fig/physics-21-03.svg "242x75")
>>> soluzione
**Equality of the magnitudes.**  $q_1/x^2=q_2/(d-x)^2$.

**Solution.**  $(d-x)/x=\sqrt{q_2/q_1}=2$, so $d=3x$ and $x=0.20\un{m}$ from $q_1$.
:::

::: esercizio Dipole on its axis [medio]
A dipole has charges $\pm q$ with $q=2.0\un{nC}$ separated by $d=4.0\un{mm}$. Estimate the field on the axis at a distance $r=0.30\un{m}$ from the centre using the far-field approximation.

![](fig/physics-21-04.svg "240x74")
>>> soluzione
**Dipole moment.**  $p=qd=(2.0\times10^{-9})(4.0\times10^{-3})=8.0\times10^{-12}\un{C\,m}$.

**Far axial field.**  $E\simeq(1/4\pi\varepsilon_0)2p/r^3=(8.99\times10^9)(1.6\times10^{-11})/0.027\simeq5.33\un{N/C}$, in the direction of $\vect p$.
:::

::: esercizio Charged ring on its axis [base]
A ring of radius $R=0.10\un{m}$ carries total charge $Q=20\un{nC}$. Calculate the field on the axis at $z=0.10\un{m}$ from the centre.

![](fig/physics-21-05.svg "233x50")
>>> soluzione
**Axial formula.**  $E_z=k_eQz/(z^2+R^2)^{3/2}$.

**Calculation.**  $E_z=(8.99\times10^9)(20\times10^{-9})(0.10)/(0.02)^{3/2}\simeq6.36\times10^{3}\un{N/C}$.
:::

::: esercizio Charge at the centre of a cube [medio]
A charge $Q=6.0\un{nC}$ is at the centre of a cube. Find the total electric flux and the flux through a single face.

![](fig/physics-21-06.svg "131x131")
>>> soluzione
**Gauss.**  $\Phi_{\mathrm tot}=Q/\varepsilon_0=(6.0\times10^{-9})/(8.854\times10^{-12})\simeq678\un{N\,m^2/C}$.

**Symmetry.**  The six faces are equivalent: $\Phi_{\mathrm face}=\Phi_{\mathrm tot}/6\simeq113\un{N\,m^2/C}$.
:::

::: esercizio Field of an infinite wire [base]
A very long straight wire has linear density $\lambda=3.0\un{nC/m}$. Calculate $E$ at a distance $r=5.0\un{cm}$.

![](fig/physics-21-07.svg "215x170")
>>> soluzione
**Cylindrical surface.**  $E(2\pi rL)=\lambda L/\varepsilon_0$.

**Calculation.**  $E=\lambda/(2\pi\varepsilon_0r)=(3.0\times10^{-9})/[2\pi(8.854\times10^{-12})(0.050)]\simeq1.08\times10^{3}\un{N/C}$.
:::

::: esercizio Field of an infinite plane [medio]
A large insulating sheet carries a uniform surface density $\sigma=8.0\un{nC/m^2}$. Estimate the field far from the edges.

![](fig/physics-21-08.svg "214x170")
>>> soluzione
**Gaussian pillbox.**  The flux crosses two faces: $2EA=\sigma A/\varepsilon_0$.

**Calculation.**  $E=\sigma/(2\varepsilon_0)=8.0\times10^{-9}/[2(8.854\times10^{-12})]\simeq452\un{N/C}$ on each side, normal to the plane.
:::

### Several variables: partial derivatives, gradient, divergence and curl {#piu-variabili-derivate-parziali-gradiente-divergenza-e-rotor}

::: esercizio Direction of growth of the temperature [avanzato]
On a plate the temperature is

$$T(x,y)=20\,{}^\circ\mathrm{C}
+\left(2\,{}^\circ\mathrm{C}\right)x
-\left(1\,{}^\circ\mathrm{C}\right)y^2,$$

with $x,y$ in metres. Calculate the gradient at the point $P=(1,2)$, the direction of fastest growth and the rate of change along the unit vector $\vers u=(3/5,4/5)$.

![](fig/physics-21-09.svg "349x272")
>>> soluzione
**Partial derivatives.**

$$\frac{\partial T}{\partial x}=2\,{}^\circ\mathrm{C},
\qquad
\frac{\partial T}{\partial y}=-2\left(1\,{}^\circ\mathrm{C}\right)y.$$

**Gradient at $P$.**

$$\nabla T(1,2)=(2,-4)\,\mathrm{°C}.$$

**Direction of fastest growth.**  The associated unit vector is

$$\vers n=\frac{(2,-4)}{\sqrt{20}}
=\left(\frac1{\sqrt5},-\frac2{\sqrt5}\right).$$

**Directional derivative.**

$$D_{\vers u}T=\nabla T\cdot\vers u
=2\frac35+(-4)\frac45
=-2.0\,\mathrm{°C}.$$

Along $\vers u$ the temperature decreases by about $2\,\mathrm{°C}$ per metre.
:::

::: esercizio Source, sink or incompressible flow? [avanzato]
In the plane the following fields are given

$$\vect F_1=(2x,2y),
\qquad
\vect F_2=(-y,x),
\qquad
\vect F_3=(x,-y).$$

Calculate the divergence and the $z$ component of the curl of each field and describe their behaviour qualitatively.

![](fig/physics-21-10.svg "323x111")
>>> soluzione
**First field.**

$$\nabla\cdot\vect F_1=\frac{\partial(2x)}{\partial x}+\frac{\partial(2y)}{\partial y}=4,$$

$$(\nabla\times\vect F_1)_z=\frac{\partial(2y)}{\partial x}-\frac{\partial(2x)}{\partial y}=0.$$

It is a source field, without local rotation.

**Second field.**

$$\nabla\cdot\vect F_2=0+0=0,
\qquad
(\nabla\times\vect F_2)_z=\frac{\partial x}{\partial x}-\frac{\partial(-y)}{\partial y}=2.$$

It is a rotational field with zero divergence.

**Third field.**

$$\nabla\cdot\vect F_3=1-1=0,
\qquad
(\nabla\times\vect F_3)_z=0-0=0.$$

The field expands along $x$ and contracts along $y$, while its net local balance and its rotation are zero.
:::

### Line integrals, fluxes and integral theorems {#integrali-di-linea-flussi-e-teoremi-integrali}

::: esercizio Radial flux and Gauss’s theorem [avanzato]
In the three-dimensional field

$$\vect F(\vect r)=\alpha\vect r,$$

with $\alpha$ constant, calculate the outgoing flux through a sphere of radius $R$ centred at the origin. Check the result both directly on the surface and by means of the divergence theorem. If $\vect F$ represents a physical quantity, $\alpha$ has the unit of the field divided by a length.

![](fig/physics-21-11.svg "253x201")
>>> soluzione
**Direct calculation on the sphere.**  On the surface $r=R$, the field is

$$\vect F=\alpha R\vers n.$$

Therefore $\vect F\cdot\vers n=\alpha R$, constant over the whole sphere.

**Area of the surface.**

$$\Phi=\oiint_S\alpha R\,\dd S
=\alpha R(4\pi R^2)
=4\pi\alpha R^3.$$

**Divergence of the field.**  In Cartesian coordinates, $\vect F=(\alpha x,\alpha y,\alpha z)$, so

$$\nabla\cdot\vect F=\alpha+\alpha+\alpha=3\alpha.$$

**Gauss’s theorem.**

$$\Phi=\iiint_V3\alpha\,\dd V
=3\alpha\left(\frac43\pi R^3\right)
=4\pi\alpha R^3.$$

The two procedures agree. The result grows as $R^3$ because the volume source $\nabla\cdot\vect F$ is uniform throughout the sphere.
:::

### Summary problems: electromagnetism and optics {#problemi-di-sintesi-elettromagnetismo-e-ottica}

::: esercizio Coulomb attraction between opposite charges [avanzato]
Two charges $q_1=2.0\un{\mu C}$ and $q_2=-5.0\un{\mu C}$ are $0.30\un{m}$ apart. Calculate the magnitude and nature of the force.
>>> soluzione
**Coulomb.**  $F=k|q_1q_2|/r^2=0.999\un{N}$.

**Direction.**  The charges have opposite signs, so the force is attractive along the line joining them.
:::

::: esercizio Field at the midpoint of two charges [medio]
Two positive charges $3.0\,\mu\mathrm{C}$ and $1.0\,\mu\mathrm{C}$ are separated by $0.40\un{m}$. Calculate the field at the midpoint.
>>> soluzione
**Directions.**  The two fields are opposite. The field of the larger charge prevails.

$$E=k\frac{(3.0-1.0)\times10^{-6}}{(0.20)^2}=4.49\times10^{5}\un{N/C}.$$

The direction is from the $3\,\mu\mathrm{C}$ charge towards the $1\,\mu\mathrm{C}$ one.
:::

::: esercizio Field outside a charged sphere [medio]
A conducting sphere carries charge $8\times10^{-9}\un{C}$. Calculate the field $0.12\un{m}$ from the centre, outside it.
>>> soluzione
**Gauss.**  By symmetry $E(4\pi r^2)=Q/\varepsilon_0$.

**Result.**  $E=4993\un{N/C}$, radial and outward.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 0.31-0.32, 7.1-7.2 and materials from sections 7.11), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. J. C. Maxwell, “A Dynamical Theory of the Electromagnetic Field”, *Philosophical Transactions of the Royal Society of London*, vol. 155, 1865, pp. 459–512, doi: 10.1098/rstl.1865.0008.
