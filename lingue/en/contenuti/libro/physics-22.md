---
unit: physics-22
titolo: Electric potential and energy
sottotitolo: Potential, conductors, capacitance and dielectrics
volume: Physics volume
fonte: Dispensa di fisica, section 7.3 and materials from sections 7.11
origine: dispensa
---
## Before you start {#apertura}

A conveyor moves small charges between zones at different potential. The voltage gives the energy transferred per unit of charge; to calculate the energy transferred the value of the charge is needed too, and the sign of the result depends on the sign of the charge and on the direction of the displacement.

The chapter deals with electric potential and potential energy, conductors in equilibrium, capacitance, capacitors and dielectrics. The sections added for the site develop the link between field and potential, equipotential surfaces and the energy stored in a capacitor. The chapter assumes the [electric field](unit:physics-21) and prepares for [circuits](unit:physics-23).

## Potential, conductors, capacitance and dielectrics {#s-7-3}

::: nota For those who go on to university
Some parts of this section use tools of university courses, such as partial derivatives and differential operators. For secondary school the laws, the examples and their meanings are enough; derivations with these tools can be skipped.
:::

In electrostatics the work of the field along a closed path is zero. For a point charge we check directly that

$$\int_A^B\vect E\cdot\dd\vect l$$

depends only on the end points; by superposition, the same holds for static distributions. In local form,

$$\nabla\times\vect E=\vect0.$$

In a simply connected region, an irrotational field can be written as the gradient of a scalar:

::: legge Definition of the potential
$$\vect E=-\nabla V,
\qquad
V(B)-V(A)=-\int_A^B\vect E\cdot\dd\vect l.$$
:::

The minus sign expresses the fact that the field points towards decreasing values of the potential. The potential energy of a charge $q$ is $U=qV$.

Substituting $\vect E=-\nabla V$ into the local form of Gauss’s law gives

$$-\nabla^2V=\frac{\rho}{\varepsilon_0},$$

that is,

::: legge Poisson and Laplace equations
$$\nabla^2V=-\frac{\rho}{\varepsilon_0},
\qquad
\nabla^2V=0\quad\text{if }\rho=0.$$
:::

### Conductors in electrostatic equilibrium {#conduttori-in-equilibrio-elettrostatico}

In a conductor the free charges move until the force on them vanishes. At equilibrium, therefore, the electric field inside the material is zero and the whole conductor has the same potential. Three useful facts follow.

- The excess charge lies on the outer surface: inside, a net charge would produce a field.
- Just outside the surface the field is perpendicular to it and is $E=\sigma/\varepsilon_0$, where $\sigma$ is the charge per unit of area; at sharp points, where the surface is more curved, $\sigma$ and the field grow, and that is where sparks jump.
- An empty cavity inside a conductor has zero field whatever happens outside: this is the Faraday cage, which protects the passengers of a car struck by lightning.

### Capacitors in series and in parallel, dielectrics {#condensatori-in-serie-e-in-parallelo-dielettrici}

Two capacitors in parallel have the same voltage and their charges add up; in series they have the same charge and their voltages add up. The equivalent capacitances follow

::: legge Equivalent capacitances
$$\text{parallel: } C=C_1+C_2,
\qquad
\text{series: } \frac1C=\frac1{C_1}+\frac1{C_2}.$$
:::

An insulator placed between the plates becomes polarised and reduces the field between them for the same charge: the capacitance grows by a factor $\kappa$, the relative dielectric constant of the material, also written $\varepsilon_r$. For a parallel-plate capacitor filled with a dielectric

$$C=\kappa\,\varepsilon_0\frac{A}{d}.$$

For example, $\kappa$ is about 2.1 for Teflon and about 80 for water; with Teflon between its plates a capacitor of $10\un{pF}$ becomes one of about $21\un{pF}$.

### Capacitance and energy: derivation {#capacita-ed-energia-derivazione}

To charge a capacitor slowly, when the charge already present is $q$, the potential is $V(q)=q/C$. The elementary work supplied by the external agent is

$$\dd W=V(q)\,\dd q=\frac{q}{C}\dd q.$$

Integrating from $0$ to $Q$,

$$U=\int_0^Q\frac{q}{C}\dd q=\frac{Q^2}{2C}
=\frac12QV=\frac12CV^2.$$

For an ideal parallel-plate capacitor, $E=V/d$ and $C=\varepsilon_0A/d$; therefore

$$U=\frac12\varepsilon_0E^2(Ad).$$

The volume between the plates is $Ad$, so the energy density is

::: legge Electric energy density in a vacuum
$$u_E=\frac12\varepsilon_0E^2.$$
:::

### Polarisation and displacement field {#polarizzazione-e-campo-di-spostamento}

The polarisation $\vect P$ is the electric dipole moment per unit of volume. A non-uniform polarisation is equivalent to bound charges

$$\rho_b=-\nabla\cdot\vect P,
\qquad
\sigma_b=\vect P\cdot\vers n.$$

Gauss’s law for the total field is

$$\nabla\cdot\vect E=\frac{\rho_f+\rho_b}{\varepsilon_0}
=\frac{\rho_f-\nabla\cdot\vect P}{\varepsilon_0}.$$

Moving the polarisation term to the left we obtain

$$\nabla\cdot(\varepsilon_0\vect E+\vect P)=\rho_f.$$

We therefore define

::: legge Electric displacement field
$$\vect D=\varepsilon_0\vect E+\vect P,
\qquad
\nabla\cdot\vect D=\rho_f,
\qquad
\oiint\vect D\cdot\dd\vect A=Q_{f,\mathrm{int}}.$$
:::

The relation $\vect D=\varepsilon\vect E$ is constitutive and holds only for linear, isotropic, local media. In general $\vect D$ can depend on the history of the field, on the frequency and on the crystallographic direction.

## Work of the field and potential energy {#g-lavoro}

In a uniform electric field $\vect E$, a charge $q$ that moves by $d$ in the direction of the field receives from the field the work $W=qEd$. The work of the electrostatic force is independent of the path. The force is therefore conservative, like the weight in a uniform gravitational field, and admits a potential energy with $\Delta U=-W$. The **potential** is the potential energy per unit of charge, $V=U/q$, and the potential difference between two points is

$$\Delta V=V_B-V_A=-\int_A^B\vect E\cdot\dd\vect s,$$

which in a uniform field reduces to $\Delta V=-Ed$ along the field lines. A point charge $Q$ generates the potential $V(r)=kQ/r$, with the zero reference at infinity; two point charges at a distance $r$ have potential energy $U=kq_1q_2/r$, positive if they repel each other and negative if they attract each other.

::: esempio An accelerated electron
An electron starts from rest and crosses a potential difference of $1.0\un{kV}$. The field does the work $W=e\Delta V=1.602\times10^{-19}\cdot1.0\times10^{3}\un{J}=1.6\times10^{-16}\un{J}$, which becomes kinetic energy:
$$v=\sqrt{\frac{2e\Delta V}{m_e}}=\sqrt{\frac{2\cdot1.602\times10^{-16}}{9.109\times10^{-31}}}\un{m/s}\simeq1.9\times10^{7}\un{m/s}.$$
The speed is about $6\%$ of that of light, and classical mechanics still gives a good approximation.
:::

## From the potential to the field {#g-gradiente}

The potential is obtained from the field by an integral; the field is obtained from the potential by a derivative. In one dimension $E_x=-\dd V/\dd x$; in space

$$\vect E=-\nabla V.$$

The field points where the potential decreases most rapidly, and its magnitude is greater where the equipotential surfaces are closer together. On an equipotential surface moving a charge requires no work, so the field is perpendicular to the surface at every point. The surface of a conductor in equilibrium is equipotential: if it were otherwise, the free charges would move.

::: figura equipotenziali
{"w":480,"h":350,"items":[{"t":"poly","pts":[[390,172],[389.4,185.1],[387.7,198],[384.9,210.8],[381,223.3],[375.9,235.4],[369.9,247],[362.9,258],[354.9,268.4],[346.1,278.1],[336.4,286.9],[326,294.9],[315,301.9],[303.4,307.9],[291.3,313],[278.8,316.9],[266,319.7],[253.1,321.4],[240,322],[226.9,321.4],[214,319.7],[201.2,316.9],[188.7,313],[176.6,307.9],[165,301.9],[154,294.9],[143.6,286.9],[133.9,278.1],[125.1,268.4],[117.1,258],[110.1,247],[104.1,235.4],[99,223.3],[95.1,210.8],[92.3,198],[90.6,185.1],[90,172],[90.6,158.9],[92.3,146],[95.1,133.2],[99,120.7],[104.1,108.6],[110.1,97],[117.1,86],[125.1,75.6],[133.9,65.9],[143.6,57.1],[154,49.1],[165,42.1],[176.6,36.1],[188.7,31],[201.2,27.1],[214,24.3],[226.9,22.6],[240,22],[253.1,22.6],[266,24.3],[278.8,27.1],[291.3,31],[303.4,36.1],[315,42.1],[326,49.1],[336.4,57.1],[346.1,65.9],[354.9,75.6],[362.9,86],[369.9,97],[375.9,108.6],[381,120.7],[384.9,133.2],[387.7,146],[389.4,158.9]],"close":true,"c":"muted","dash":true,"w":1.4},{"t":"poly","pts":[[315,172],[314.7,178.5],[313.9,185],[312.4,191.4],[310.5,197.7],[308,203.7],[305,209.5],[301.4,215],[297.5,220.2],[293,225],[288.2,229.5],[283,233.4],[277.5,237],[271.7,240],[265.7,242.5],[259.4,244.4],[253,245.9],[246.5,246.7],[240,247],[233.5,246.7],[227,245.9],[220.6,244.4],[214.3,242.5],[208.3,240],[202.5,237],[197,233.4],[191.8,229.5],[187,225],[182.5,220.2],[178.6,215],[175,209.5],[172,203.7],[169.5,197.7],[167.6,191.4],[166.1,185],[165.3,178.5],[165,172],[165.3,165.5],[166.1,159],[167.6,152.6],[169.5,146.3],[172,140.3],[175,134.5],[178.6,129],[182.5,123.8],[187,119],[191.8,114.5],[197,110.6],[202.5,107],[208.3,104],[214.3,101.5],[220.6,99.6],[227,98.1],[233.5,97.3],[240,97],[246.5,97.3],[253,98.1],[259.4,99.6],[265.7,101.5],[271.7,104],[277.5,107],[283,110.6],[288.2,114.5],[293,119],[297.5,123.8],[301.4,129],[305,134.5],[308,140.3],[310.5,146.3],[312.4,152.6],[313.9,159],[314.7,165.5]],"close":true,"c":"muted","dash":true,"w":1.4},{"t":"poly","pts":[[290,172],[289.8,176.4],[289.2,180.7],[288.3,184.9],[287,189.1],[285.3,193.1],[283.3,197],[281,200.7],[278.3,204.1],[275.4,207.4],[272.1,210.3],[268.7,213],[265,215.3],[261.1,217.3],[257.1,219],[252.9,220.3],[248.7,221.2],[244.4,221.8],[240,222],[235.6,221.8],[231.3,221.2],[227.1,220.3],[222.9,219],[218.9,217.3],[215,215.3],[211.3,213],[207.9,210.3],[204.6,207.4],[201.7,204.1],[199,200.7],[196.7,197],[194.7,193.1],[193,189.1],[191.7,184.9],[190.8,180.7],[190.2,176.4],[190,172],[190.2,167.6],[190.8,163.3],[191.7,159.1],[193,154.9],[194.7,150.9],[196.7,147],[199,143.3],[201.7,139.9],[204.6,136.6],[207.9,133.7],[211.3,131],[215,128.7],[218.9,126.7],[222.9,125],[227.1,123.7],[231.3,122.8],[235.6,122.2],[240,122],[244.4,122.2],[248.7,122.8],[252.9,123.7],[257.1,125],[261.1,126.7],[265,128.7],[268.7,131],[272.1,133.7],[275.4,136.6],[278.3,139.9],[281,143.3],[283.3,147],[285.3,150.9],[287,154.9],[288.3,159.1],[289.2,163.3],[289.8,167.6]],"close":true,"c":"muted","dash":true,"w":1.4},{"t":"text","p":[393,118.7],"s":"V","sub":"3","c":"muted","size":13,"i":true,"a":"start"},{"t":"text","p":[322.5,144.3],"s":"V","sub":"2","c":"muted","size":13,"i":true,"a":"start"},{"t":"text","p":[299,152.9],"s":"V","sub":"1","c":"muted","size":13,"i":true,"a":"start"},{"t":"arrow","p":[262.2,181.2,398.9,237.8],"c":"force","w":2},{"t":"arrow","p":[249.2,194.2,305.8,330.9],"c":"force","w":2},{"t":"arrow","p":[230.8,194.2,174.2,330.9],"c":"force","w":2},{"t":"arrow","p":[217.8,181.2,81.1,237.8],"c":"force","w":2},{"t":"arrow","p":[217.8,162.8,81.1,106.2],"c":"force","w":2},{"t":"arrow","p":[230.8,149.8,174.2,13.1],"c":"force","w":2},{"t":"arrow","p":[249.2,149.8,305.8,13.1],"c":"force","w":2},{"t":"arrow","p":[262.2,162.8,398.9,106.2],"c":"force","w":2},{"t":"circle","p":[240,172,15],"c":"force4","s":"+"},{"t":"text","p":[470,30],"s":"field lines","c":"force","size":13,"a":"end"},{"t":"text","p":[470,335],"s":"equipotential surfaces","c":"muted","size":13,"a":"end"}]}
---
Positive point charge: radial field lines and three equipotential surfaces with $V_1-V_2=V_2-V_3$. Since $V\propto1/r$, for equal steps of potential the surfaces thin out on moving away from the charge, where the field is weaker.
:::

For a point charge the equipotential surfaces are concentric spheres. The radii in the figure are in the ratio $1:1.5:3$, so the potentials are in the ratio $3:2:1$ and the differences between consecutive surfaces are equal. The space between the surfaces grows with distance because the field decreases as $1/r^2$.

## The electronvolt {#g-elettronvolt}

Atomic and particle physics use as a unit of energy the **electronvolt**, the energy gained by an elementary charge that crosses a potential difference of one volt:

$$1\un{eV}=1.602{,}176{,}634\times10^{-19}\un{J}.$$

The value is exact, because since 2019 the elementary charge has had a value fixed by definition in the International System. Chemical bond energies are a few electronvolts; the photons of visible light, between about $380$ and $750\un{nm}$, carry between about $3.3$ and $1.7\un{eV}$; the electron of the previous example has a kinetic energy of $1.0\un{keV}$.

## Energy stored in a capacitor {#g-energia}

Charging a capacitor requires work, because every new charge must be carried against the potential difference created by the charges already present. When the plate holds the charge $q$, the potential difference is $q/C$ and transferring $\dd q$ costs $\dd W=(q/C)\dd q$. Adding up from the uncharged capacitor to the final charge $Q$:

$$U=\int_0^Q\frac{q}{C}\,\dd q=\frac{Q^2}{2C}=\frac12CV^2=\frac12QV.$$

The factor $1/2$ is a reminder that during charging the potential difference grows from zero to its final value. A capacitor of $100\un{\mu F}$ at $12\un{V}$ stores $7.2\un{mJ}$; one of $330\un{\mu F}$ in a camera flash, charged to $300\un{V}$, about $15\un{J}$, released in a very short time.

The energy can be attributed to the electric field itself. In the parallel-plate capacitor $C=\varepsilon_0A/d$ and $V=Ed$, so $U=\tfrac12\varepsilon_0E^2\,(Ad)$: the energy per unit of volume of the field is

$$u=\tfrac12\varepsilon_0E^2.$$

With $E=3\times10^{6}\un{V/m}$, the field above which dry air becomes a conductor in ordinary conditions, we obtain about $40\un{J/m^3}$.

::: esercizio Potential difference between two plates [base]
Between two parallel plates $5.0\un{mm}$ apart there is a uniform field of $2.4\times10^{4}\un{V/m}$. Calculate the potential difference and the work done by the field on a proton that goes from the positive plate to the negative one.
>>> soluzione
$\Delta V=Ed=2.4\times10^{4}\cdot5.0\times10^{-3}\un{V}=120\un{V}$. The proton moves in the direction of the field and receives the work $W=e\Delta V=1.602\times10^{-19}\cdot120\un{J}\simeq1.9\times10^{-17}\un{J}$, that is, $120\un{eV}$.
:::

::: esercizio Energy of two charges [medio]
Two charges of $+2.0\un{\mu C}$ and $-3.0\un{\mu C}$ are $0.30\un{m}$ apart. Calculate the potential energy of the system and the work needed to move them apart to infinite distance.
>>> soluzione
$U=kq_1q_2/r=8.99\times10^{9}\cdot(2.0\times10^{-6})(-3.0\times10^{-6})/0.30\un{J}\simeq-0.18\un{J}$. To separate them an external work of $0.18\un{J}$ must be supplied, because the final energy is zero.
:::

::: esercizio Capacitor and battery [medio]
A capacitor of $47\un{\mu F}$ is charged to $9.0\un{V}$. Calculate the charge and the energy stored. If the voltage doubles, how do they change?
>>> soluzione
$Q=CV=47\times10^{-6}\cdot9.0\un{C}\simeq4.2\times10^{-4}\un{C}$; $U=\tfrac12CV^2=\tfrac12\cdot47\times10^{-6}\cdot81\un{J}\simeq1.9\un{mJ}$. When the voltage doubles the charge doubles and the energy becomes four times as large.
:::

## Glossary {#glossario}

- **Electric potential**: Potential energy per unit of charge; in electrostatics it satisfies $\vect E=-\nabla V$.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Potential, conductors and dielectrics {#potenziale-conduttori-e-dielettrici}

::: esercizio Potential of three charges [base]
Three charges are placed at the vertices of an equilateral triangle of side $a=0.20\un{m}$: $q_1=q_2=2.0\un{nC}$ and $q_3=-1.0\un{nC}$. Find the potential at the centre, at a distance $a/\sqrt3$ from every vertex.

![](fig/physics-22-01.svg "237x189")
>>> soluzione
**Scalar sum.**  $V=k_e(q_1+q_2+q_3)/(a/\sqrt3)$.

**Calculation.**  $V=(8.99\times10^9)(3.0\times10^{-9})/(0.20/\sqrt3)\simeq234\un{V}$.
:::

::: esercizio Work to move a charge [medio]
A charge $q=5.0\un{nC}$ is moved slowly from a point at $V_A=120\un{V}$ to a point at $V_B=-40\un{V}$. Calculate the change in potential energy and the work of the external agent.

![](fig/physics-22-02.svg "245x145")
>>> soluzione
**Energy.**  $\Delta U=q(V_B-V_A)=5.0\times10^{-9}(-160)=-8.0\times10^{-7}\un{J}$.

**Slow process.**  Without a change in kinetic energy, $W_{\mathrm ext}=\Delta U=-0.80\un{\mu J}$. The field does the opposite, positive work.
:::

::: esercizio Capacitance of an isolated sphere [base]
An isolated conducting sphere of radius $R=8.0\un{cm}$ is in a vacuum. Find the capacitance and the charge needed to bring it to $V=15\un{kV}$.

![](fig/physics-22-03.svg "178x100")
>>> soluzione
**Capacitance.**  $C=4\pi\varepsilon_0R=4\pi(8.854\times10^{-12})(0.080)\simeq8.90\un{pF}$.

**Charge.**  $Q=CV\simeq(8.90\times10^{-12})(1.5\times10^4)=1.34\times10^{-7}\un{C}$.
:::

::: esercizio Parallel-plate capacitor [avanzato]
Two plates of area $A=0.020\un{m^2}$ are separated by $d=1.0\un{mm}$ in a vacuum and connected to $V=200\un{V}$. Calculate the capacitance, the charge and the energy.

![](fig/physics-22-04.svg "203x169")
>>> soluzione
**Capacitance.**  $C=\varepsilon_0A/d=(8.854\times10^{-12})(0.020)/(10^{-3})=177\un{pF}$.

**Charge.**  $Q=CV=35.4\un{nC}$.

**Energy.**  $U=\tfrac12CV^2\simeq3.54\un{\mu J}$.
:::

::: esercizio Capacitors in series [medio]
Two capacitors $C_1=3.0\un{\mu F}$ and $C_2=6.0\un{\mu F}$ are in series with a battery of $12\un{V}$. Find the equivalent capacitance, the charge and the voltages.

![](fig/physics-22-05.svg "215x112")
>>> soluzione
**Equivalent.**  $C_{eq}=C_1C_2/(C_1+C_2)=2.0\un{\mu F}$.

**Common charge.**  $Q=C_{eq}V=24\un{\mu C}$.

**Voltages.**  $V_1=Q/C_1=8.0\un{V}$ and $V_2=Q/C_2=4.0\un{V}$.
:::

::: esercizio Dielectric with the battery connected [base]
A parallel-plate capacitor stays connected to an ideal battery while it is filled with a dielectric of relative constant $\varepsilon_r=4$. How do $C$, $Q$, $V$ and $U$ change?

![](fig/physics-22-06.svg "228x154")
>>> soluzione
**Constraint.**  The battery keeps $V$ constant.

**Changes.**  $C'=4C$, $Q'=C'V=4Q$ and $U'=\tfrac12C'V^2=4U$. The additional energy comes from the generator during the transfer of charge.
:::

::: esercizio Dielectric in an isolated capacitor [base]
Repeat the previous problem after disconnecting the capacitor from the battery before inserting the dielectric.

![](fig/physics-22-07.svg "153x143")
>>> soluzione
**Constraint.**  The free charge on the plates stays $Q$.

**Changes.**  $C'=4C$, $V'=Q/C'=V/4$ and $U'=Q^2/(2C')=U/4$. The decrease in energy corresponds to the mechanical work done by the field, which attracts the dielectric.
:::

::: esercizio Electrostatic pressure [medio]
Between two large plates in a vacuum the field is $E=2.0\times10^{6}\un{V/m}$. Estimate the energy density and the attractive pressure.

![](fig/physics-22-08.svg "182x114")
>>> soluzione
**Density.**  $u_E=\tfrac12\varepsilon_0E^2=0.5(8.854\times10^{-12})(4.0\times10^{12})\simeq17.7\un{J/m^3}$.

**Pressure.**  For ideal plates the pressure has the same numerical value: $p\simeq17.7\un{Pa}$.
:::

### Summary problems: electromagnetism and optics {#problemi-di-sintesi-elettromagnetismo-e-ottica}

::: esercizio Potential of a point charge [medio]
Calculate the potential at $0.08\un{m}$ from a charge $q=4\times10^{-9}\un{C}$, with zero at infinity.
>>> soluzione
**Potential.**  $V=kq/r=449\un{V}$. The potential is a scalar; it needs no direction.
:::

::: esercizio Capacitor with plane plates [avanzato]
A capacitor in a vacuum has area $0.02\un{m^2}$, separation $0.001\un{m}$ and voltage $120\un{V}$. Calculate the capacitance and the energy.
>>> soluzione
**Capacitance.**  $C=\varepsilon_0A/d=1.77\times10^{-10}\un{F}$.

**Energy.**  $U=\tfrac12CV^2=1.28\times10^{-6}\un{J}$.
:::

::: esercizio Dielectric in an isolated capacitor [avanzato]
An isolated capacitor of capacitance $2\times10^{-9}\un{F}$ carries charge $6\times10^{-9}\un{C}$. A dielectric with $\kappa=4$ is inserted. Calculate the energy before and after.
>>> soluzione
**Constant charge.**  $C'=\kappa C$.

$$U_i=\frac{Q^2}{2C}=9.00\times10^{-9}\un{J},\qquad
U_f=\frac{Q^2}{2\kappa C}=2.25\times10^{-9}\un{J}.$$

The decrease corresponds to the mechanical work done by the electric forces on the dielectric.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (section 7.3 and materials from sections 7.11), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.
